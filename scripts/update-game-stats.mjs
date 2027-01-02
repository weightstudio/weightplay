import crypto from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";
import vm from "node:vm";

const root = process.cwd();
const statsPath = path.join(root, "src", "game-stats.json");
const reportPath = path.join(root, "docs", "analytics-latest-report.md");
const propertyId = process.env.GA4_PROPERTY_ID || "";
const clientEmail = process.env.GA4_CLIENT_EMAIL || "";
const privateKey = (process.env.GA4_PRIVATE_KEY || "").replace(/\\n/g, "\n");
const sitePathPrefix = process.env.GA4_SITE_PATH_PREFIX ?? "";
const lookbackDays = Math.max(1, Number(process.env.GA4_LOOKBACK_DAYS || 7) || 7);

function base64Url(input) {
  return Buffer.from(input).toString("base64").replace(/=/g, "").replace(/\+/g, "-").replace(/\//g, "_");
}

async function readLobbyGames() {
  const code = await fs.readFile(path.join(root, "src", "lobby-data.js"), "utf8");
  const sandbox = { window: {} };
  vm.runInNewContext(code, sandbox, { filename: "lobby-data.js" });
  return (sandbox.window.WONDER_LOBBY?.games || []).filter((game) => game.status === "playable");
}

function gameSlug(game) {
  const match = String(game.href || "").match(/games\/([^/]+)/);
  return match ? match[1] : game.id;
}

function findGameByPath(games, pagePath) {
  const normalized = pagePath.replace(/\/index\.html$/, "/");
  return games.find((game) => {
    const slug = gameSlug(game);
    return normalized.includes(`/games/${slug}/`) || normalized.endsWith(`/games/${slug}`);
  });
}

async function createAccessToken() {
  const now = Math.floor(Date.now() / 1000);
  const header = base64Url(JSON.stringify({ alg: "RS256", typ: "JWT" }));
  const claim = base64Url(
    JSON.stringify({
      iss: clientEmail,
      scope: "https://www.googleapis.com/auth/analytics.readonly",
      aud: "https://oauth2.googleapis.com/token",
      iat: now,
      exp: now + 3600,
    }),
  );
  const unsigned = `${header}.${claim}`;
  const signature = crypto.createSign("RSA-SHA256").update(unsigned).sign(privateKey);
  const assertion = `${unsigned}.${base64Url(signature)}`;
  const response = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion,
    }),
  });
  if (!response.ok) throw new Error(`OAuth token request failed: ${response.status} ${await response.text()}`);
  const data = await response.json();
  return data.access_token;
}

export function reportRequestBody(startDate, { eventName = "page_view", gamePagesOnly = true, sitePathPrefix = "" } = {}) {
  const filters = [
    {
      filter: {
        fieldName: "eventName",
        stringFilter: {
          matchType: "EXACT",
          value: eventName,
          caseSensitive: true,
        },
      },
    },
  ];
  if (gamePagesOnly) {
    filters.push({
      filter: {
        fieldName: "pagePath",
        stringFilter: {
          matchType: "CONTAINS",
          value: `${sitePathPrefix}/games/`,
          caseSensitive: false,
        },
      },
    });
  }
  return {
    dateRanges: [{ startDate, endDate: "today" }],
    ...(gamePagesOnly ? { dimensions: [{ name: "pagePath" }] } : {}),
    metrics: [{ name: "eventCount" }, { name: "activeUsers" }],
    dimensionFilter: { andGroup: { expressions: filters } },
    limit: 100000,
    offset: 0,
  };
}

async function runReport(accessToken, startDate, { eventName = "page_view", gamePagesOnly = true } = {}) {
  const pageSize = 100000;
  const rows = [];
  let offset = 0;
  let mergedReport = null;

  while (true) {
    const response = await fetch(`https://analyticsdata.googleapis.com/v1beta/properties/${propertyId}:runReport`, {
      method: "POST",
      headers: {
        authorization: `Bearer ${accessToken}`,
        "content-type": "application/json",
      },
      body: JSON.stringify({
        ...reportRequestBody(startDate, { eventName, gamePagesOnly, sitePathPrefix }),
        limit: pageSize,
        offset,
      }),
    });
    if (!response.ok) throw new Error(`GA4 report request failed: ${response.status} ${await response.text()}`);
    const page = await response.json();
    if (!mergedReport) mergedReport = { ...page, rows };
    const pageRows = Array.isArray(page.rows) ? page.rows : [];
    rows.push(...pageRows);
    offset += pageRows.length;
    const rowCount = Number(page.rowCount || 0);
    if (pageRows.length === 0 || offset >= rowCount) break;
  }

  return mergedReport || { rows: [], rowCount: 0 };
}

export function emptyStats(games, source = "pending", { updatedAt = new Date().toISOString(), windowDays = lookbackDays } = {}) {
  return {
    updatedAt,
    source,
    metric: "game_start",
    windowDays,
    totals: {
      plays7d: 0,
      playsTotal: 0,
      users7d: 0,
      pageViews7d: 0,
      pageViewsTotal: 0,
      lobbyVisits7d: 0,
      lobbyVisitsTotal: 0,
      lobbyUsers7d: 0,
    },
    games: Object.fromEntries(
      games.map((game) => [
        game.id,
        {
          plays7d: 0,
          playsTotal: 0,
          users7d: 0,
          pageViews7d: 0,
          pageViewsTotal: 0,
          rank7d: null,
          rankTotal: null,
        },
      ]),
    ),
  };
}

export function addRows(stats, games, rows = [], field, userField) {
  for (const row of rows) {
    const pagePath = row.dimensionValues?.[0]?.value || "";
    const game = findGameByPath(games, pagePath);
    if (!game) continue;
    const views = Number(row.metricValues?.[0]?.value || 0);
    const users = Number(row.metricValues?.[1]?.value || 0);
    stats.games[game.id][field] += views;
    if (userField) stats.games[game.id][userField] = Math.max(stats.games[game.id][userField], users);
  }
}

export function rankStats(stats) {
  const ranked = Object.entries(stats.games)
    .sort((a, b) => b[1].plays7d - a[1].plays7d || b[1].playsTotal - a[1].playsTotal || a[0].localeCompare(b[0]));
  ranked.forEach(([id, value], index) => {
    value.rank7d = value.plays7d > 0 ? index + 1 : null;
    stats.games[id] = value;
  });
  [...ranked]
    .sort((a, b) => b[1].playsTotal - a[1].playsTotal || b[1].plays7d - a[1].plays7d || a[0].localeCompare(b[0]))
    .forEach(([id, value], index) => {
      value.rankTotal = value.playsTotal > 0 ? index + 1 : null;
      stats.games[id] = value;
    });
  stats.totals.plays7d = ranked.reduce((sum, [, value]) => sum + value.plays7d, 0);
  stats.totals.playsTotal = ranked.reduce((sum, [, value]) => sum + value.playsTotal, 0);
  stats.totals.users7d = ranked.reduce((sum, [, value]) => sum + value.users7d, 0);
}

export function buildStats(games, {
  source = "ga4",
  updatedAt = new Date().toISOString(),
  windowDays = lookbackDays,
  recentStarts = [],
  totalStarts = [],
  recentPageViews = [],
  totalPageViews = [],
  recentLobby = { rows: [] },
  totalLobby = { rows: [] },
} = {}) {
  const stats = emptyStats(games, source, { updatedAt, windowDays });
  addRows(stats, games, recentStarts, "plays7d", "users7d");
  addRows(stats, games, totalStarts, "playsTotal");
  addRows(stats, games, recentPageViews, "pageViews7d");
  addRows(stats, games, totalPageViews, "pageViewsTotal");
  rankStats(stats);
  const lobby7d = aggregateMetrics(recentLobby);
  const lobbyTotal = aggregateMetrics(totalLobby);
  stats.totals.pageViews7d = Object.values(stats.games).reduce((sum, game) => sum + game.pageViews7d, 0);
  stats.totals.pageViewsTotal = Object.values(stats.games).reduce((sum, game) => sum + game.pageViewsTotal, 0);
  stats.totals.lobbyVisits7d = lobby7d.count;
  stats.totals.lobbyVisitsTotal = lobbyTotal.count;
  stats.totals.lobbyUsers7d = lobby7d.users;
  return stats;
}

function aggregateMetrics(report = {}) {
  const row = report.rows?.[0];
  return {
    count: Number(row?.metricValues?.[0]?.value || 0),
    users: Number(row?.metricValues?.[1]?.value || 0),
  };
}

async function writeReport(stats, games, note = "", sync = null) {
  try {
    await fs.access(path.dirname(reportPath));
  } catch {
    return;
  }
  await fs.writeFile(reportPath, buildAnalyticsReport(stats, games, note, sync), "utf8");
}

export function buildAnalyticsReport(stats, games, note = "", sync = null) {
  const startsArePrimary = stats.metric === "game_start";
  const pageViews7d = Number(stats.totals?.pageViews7d ?? (!startsArePrimary ? stats.totals?.plays7d : 0)) || 0;
  const pageViewsTotal = Number(stats.totals?.pageViewsTotal ?? (!startsArePrimary ? stats.totals?.playsTotal : 0)) || 0;
  const lines = [
    "# Analytics Latest Report",
    "",
    `Updated: ${stats.updatedAt}`,
    `Source: ${stats.source}`,
    `Metric: ${stats.metric || "game_page_view"}`,
    ...(sync ? [`Sync status: ${sync.status}`, `Sync checked at: ${sync.checkedAt}`] : []),
    `Window: Last ${stats.windowDays} days`,
    `Page views: ${pageViews7d} in 7d, ${pageViewsTotal} total`,
    `Lobby visits: ${stats.totals?.lobbyVisits7d || 0} in 7d, ${stats.totals?.lobbyVisitsTotal || 0} total`,
    "",
    "## Top Games",
    "",
  ];
  const ranked = [...games].sort((a, b) => {
    const aStats = stats.games[a.id] || {};
    const bStats = stats.games[b.id] || {};
    return startsArePrimary ? (bStats.plays7d || 0) - (aStats.plays7d || 0)
      : (Number(bStats.pageViews7d ?? bStats.plays7d) || 0) - (Number(aStats.pageViews7d ?? aStats.plays7d) || 0);
  });
  for (const game of ranked.slice(0, 10)) {
    const gameStats = stats.games[game.id] || {};
    const starts7d = startsArePrimary ? Number(gameStats.plays7d || 0) : 0;
    const startsTotal = startsArePrimary ? Number(gameStats.playsTotal || 0) : 0;
    const views7d = Number(gameStats.pageViews7d ?? (!startsArePrimary ? gameStats.plays7d : 0)) || 0;
    const viewsTotal = Number(gameStats.pageViewsTotal ?? (!startsArePrimary ? gameStats.playsTotal : 0)) || 0;
    lines.push(`- ${game.id}: ${starts7d} game starts in 7d, ${startsTotal} total game starts; ${views7d} page views in 7d, ${viewsTotal} total page views`);
  }
  if (note) {
    lines.push("", "## Note", "", note);
  }
  return `${lines.join("\n")}\n`;
}

// Read only public, revision-pinned GitHub data. No token or GA credentials travel here.
async function publicGithub(endpoint) {
  const result = await fetch("https://api.github.com/repos/weightstudio/weightplay/" + endpoint,
    { redirect: "error", signal: AbortSignal.timeout(15000) });
  if (!result.ok) throw new Error("Publish verification failed: HTTP " + result.status);
  return result.json();
}

export async function verifiedPublish(previous, read = publicGithub, now = Date.now()) {
  const requireProof = (ok, label) => {
    if (!ok) throw new Error("Unverified Publish ranking: " + label);
  };
  const [commit] = await read("commits?sha=main&path=src/game-stats.json&per_page=1");
  const parent = commit?.parents?.[0]?.sha;
  requireProof(/^[0-9a-f]{40}$/.test(commit?.sha) && /^[0-9a-f]{40}$/.test(parent)
    && commit.parents.length===1 && commit.commit.message.trim()==="Update game stats"
    && commit.commit.author.name==="WeightPlay Bot", "commit");
  const {workflow_runs:runs} = await read("actions/workflows/update-game-stats.yml/runs?event=schedule&head_sha="+parent);
  const run = runs.find(r=>r.head_sha===parent && r.head_branch==="main" && r.event==="schedule"
    && r.status==="completed" && r.conclusion==="success" && Number.isSafeInteger(r.id));
  requireProof(run,"scheduled workflow");
  const {jobs,total_count} = await read("actions/runs/"+run.id+"/jobs");
  requireProof(jobs.length===total_count && jobs.every(j=>j.run_id===run.id && j.conclusion==="success")
    && jobs.some(j=>j.name==="update-game-stats" && ["Update GA4 game stats","Commit updated stats"]
      .every(name=>j.steps.some(step=>step.name===name && step.conclusion==="success"))), "jobs");
  const file = await read("contents/src/game-stats.json?ref="+commit.sha);
  requireProof(file.type==="file" && file.encoding==="base64" && file.size<=1048576, "file");
  const bytes = Buffer.from(file.content,"base64");
  requireProof(bytes.length===file.size && crypto.createHash("sha1").update("blob "+bytes.length+"\0")
    .update(bytes).digest("hex")===file.sha, "blob");
  const stats = JSON.parse(bytes);
  const when = Date.parse(stats.updatedAt);
  requireProof(when>=Date.parse(run.run_started_at) && when<=Date.parse(run.updated_at)
    && when<=now && when>=now-36*3600000 && (!previous?.updatedAt || when>=Date.parse(previous.updatedAt)), "freshness");
  requireProof(stats.source==="ga4" && stats.metric==="game_start" && stats.windowDays===7
    && stats.games && Object.keys(stats.games).length>0 && stats.totals, "schema");
  const count = n=>Number.isSafeInteger(n) && n>=0;
  for (const [id,row] of Object.entries(stats.games)) {
    requireProof(/^[a-z0-9]+(-[a-z0-9]+)*$/.test(id) && row &&
      ["plays7d","playsTotal","users7d","pageViews7d","pageViewsTotal"].every(k=>count(row[k])), "game");
  }
  const ranked = structuredClone(stats);
  rankStats(ranked);
  requireProof(["plays7d","playsTotal","users7d","pageViews7d","pageViewsTotal","lobbyVisits7d",
    "lobbyVisitsTotal","lobbyUsers7d"].every(k=>count(stats.totals[k]) && stats.totals[k]===ranked.totals[k])
    && Object.entries(stats.games).every(([id,row])=>row.rank7d===ranked.games[id].rank7d
      && row.rankTotal===ranked.games[id].rankTotal), "totals or ranking");
  return {stats,bytes,commit:commit.sha,run:run.id};
}

async function main() {
  const games = await readLobbyGames();
  const requireFresh = process.argv.includes("--require-fresh");
  if (!games.length) throw new Error("No playable lobby games loaded; keeping the previous stats.");
  if (!propertyId || !clientEmail || !privateKey) {
    const localMain = !process.env.GITHUB_ACTIONS && process.argv.includes("--local-main")
      && path.basename(root)==="WeightPlay";
    if (requireFresh && (localMain || process.env.GITHUB_REPOSITORY==="TsengKuoYu/WeightPlay")
        && process.argv.includes("--allow-verified-publish")) {
      const prior = await fs.readFile(statsPath,"utf8");
      const proof = await verifiedPublish(JSON.parse(prior));
      if (await fs.readFile(statsPath,"utf8")!==prior) throw new Error("Stats changed while verifying Publish");
      const note = "Public ranking from weightstudio/weightplay@" + proof.commit +
        " (run " + proof.run + "). Main GA4 credentials missing. Private behavior report pending.";
      console.warn("::warning::"+note);
      await fs.writeFile(statsPath,proof.bytes);
      await writeReport(proof.stats,games,note,{status:"publish-fallback",checkedAt:new Date().toISOString()});
      if (process.env.GITHUB_OUTPUT) await fs.appendFile(process.env.GITHUB_OUTPUT,"fallback=true\n");
      return;
    }
    if (requireFresh) throw new Error("Missing GA4 configuration. Check the three repository secrets.");
    const note =
      "GA4 secrets are not configured yet. Add GA4_PROPERTY_ID, GA4_CLIENT_EMAIL, and GA4_PRIVATE_KEY to enable automatic public game stats.";
    try {
      const existing = JSON.parse(await fs.readFile(statsPath, "utf8"));
      if (existing?.games && Object.keys(existing.games).length > 0) {
        console.warn("GA4 secrets are not configured. Keeping existing game stats and refreshing the diagnostic report.");
        await writeReport(existing, games, note, { status: "missing-credentials", checkedAt: new Date().toISOString() });
        return;
      }
    } catch {
      // A missing stats file is handled by writing the initial pending version below.
    }
    const stats = emptyStats(games, "pending");
    await fs.writeFile(statsPath, `${JSON.stringify(stats, null, 2)}\n`, "utf8");
    await writeReport(stats, games, note, { status: "missing-credentials", checkedAt: new Date().toISOString() });
    return;
  }

  try {
    const accessToken = await createAccessToken();
    const recentStarts = await runReport(accessToken, `${lookbackDays}daysAgo`, { eventName: "game_start" });
    const totalStarts = await runReport(accessToken, "2020-01-01", { eventName: "game_start" });
    const recentPageViews = await runReport(accessToken, `${lookbackDays}daysAgo`, { eventName: "page_view" });
    const totalPageViews = await runReport(accessToken, "2020-01-01", { eventName: "page_view" });
    const recentLobby = await runReport(accessToken, `${lookbackDays}daysAgo`, { eventName: "lobby_ready", gamePagesOnly: false });
    const totalLobby = await runReport(accessToken, "2020-01-01", { eventName: "lobby_ready", gamePagesOnly: false });
    const stats = buildStats(games, {
      source: "ga4",
      windowDays: lookbackDays,
      recentStarts: recentStarts.rows,
      totalStarts: totalStarts.rows,
      recentPageViews: recentPageViews.rows,
      totalPageViews: totalPageViews.rows,
      recentLobby,
      totalLobby,
    });
    await fs.writeFile(statsPath, `${JSON.stringify(stats, null, 2)}\n`, "utf8");
    await writeReport(stats, games, "", { status: "success", checkedAt: new Date().toISOString() });
    // Reuse the authenticated token. Detailed reports never enter public assets.
    if (process.env.GA4_BEHAVIOR_REPORT_PATH) {
      try {
        const { exportGameBehaviorReport } = await import("./lib/game-behavior-report.mjs");
        await exportGameBehaviorReport({
          retentionInputPath: process.env.GA4_RETENTION_INPUT_PATH || "",
          propertyId, accessToken, games, root,
          outputPath: process.env.GA4_BEHAVIOR_REPORT_PATH,
          days: Number(process.env.GA4_BEHAVIOR_DAYS || 30),
        });
      } catch (error) {
        console.warn(`Detailed game analytics not updated: ${error.message}. Previous detail report retained.`);
      }
    }
  } catch (error) {
    if (requireFresh) {
      // Never persist OAuth or Analytics response bodies to the public repository.
      const status = String(error?.message).match(/request failed: (\d{3})\b/)?.[1];
      throw new Error(`GA4 stats refresh failed${status ? " (HTTP " + status + ")" : ""}. No update should be committed.`);
    }
    const message = error instanceof Error ? error.message : String(error);
    const note = [
      `GA4 sync failed at ${new Date().toISOString()}.`,
      "",
      "The workflow kept the previous public game stats instead of failing the deployment.",
      "Check GA4_PROPERTY_ID, GA4_CLIENT_EMAIL, GA4_PRIVATE_KEY, Analytics Data API access, and GA4 property permissions.",
      "",
      "Error:",
      message,
    ].join("\n");
    console.warn(note);
    try {
      const existing = JSON.parse(await fs.readFile(statsPath, "utf8"));
      await writeReport(existing, games, note, { status: "failed", checkedAt: new Date().toISOString() });
    } catch {
      const stats = emptyStats(games, "ga4-error");
      await fs.writeFile(statsPath, `${JSON.stringify(stats, null, 2)}\n`, "utf8");
      await writeReport(stats, games, note, { status: "failed", checkedAt: new Date().toISOString() });
    }
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
  });
}
