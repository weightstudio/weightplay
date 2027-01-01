import {stripRootLocaleHandoff} from '../../scripts/lib/root-locale-handoff.mjs?wp-media=895876081b06074a';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import {identity, routes, words} from './copy.mjs?wp-media=fa807f4386e42d66';

const id = 'quake-scope', origin = 'https://weightplay.com';
const sandbox = {window:{}};
for (const file of ['lobby-data.js?wp-media=895876081b06074a','game-title-registry.js?wp-media=895876081b06074a']) {
  vm.runInNewContext(readFileSync(new URL('../../src/' + file, import.meta.url),'utf8'),sandbox);
}
const {games} = sandbox.window.WONDER_LOBBY;
const registry = sandbox.window.WEIGHTPLAY_GAME_TITLES;
const story = JSON.parse(readFileSync(new URL('../../games/quake-scope/docs/spec/files/newsroom-draft.json', import.meta.url),'utf8')).item.news;
const game = games.find(record => record.id === id);
const publicGame = game?.status === 'playable' && !game.internalOnly && !game.internalTrial;
const image = origin + '/games/' + id + '/assets/cover.webp?wp-media=895876081b06074a';
const url = (locale, gameId = id) => origin + '/' + routes[locale] + '/games/' + gameId + '/';
const escape = value => String(value).replace(/[&<>"']/g, char => ({
  '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;',
})[char]);

function meta(locale, title) {
  const [name,genre,description] = identity[locale], w = words[locale];
  const canonical = url(locale);
  const video = publicGame && game.previewVideo ? new URL(game.previewVideo,origin + '/').href : null;
  const faq = [[w.field,w.goal],[w.wide,w.rules],[w.readings,w.finish]];
  const schema = {'@context':'https://schema.org','@graph':[
    {'@type':'VideoGame',name,url:canonical,description,image,inLanguage:locale,genre,
      gamePlatform:'Web browser',isAccessibleForFree:true,publisher:{'@type':'Organization',name:'WeightStudio',url:origin}},
    {'@type':'FAQPage',inLanguage:locale,mainEntity:faq.map(([name,text]) => ({
      '@type':'Question',name,acceptedAnswer:{'@type':'Answer',text},
    }))},
  ]};
  const og = {site_name:'WeightPlay',title,description,url:canonical,image,type:'website'};
  if (video) Object.assign(og,{video,'video:type':'video/webm'});
  return [
    '<title data-runtime-localize="off">' + escape(title) + '</title>',
    '<meta name="description" content="' + escape(description) + '">',
    '<meta name="robots" content="' + (publicGame ? 'index,follow' : 'noindex,nofollow,noarchive') + '">',
    '<link rel="canonical" href="' + canonical + '">',
    ...Object.keys(routes).map(key => '<link rel="alternate" hreflang="' + key + '" href="' + url(key) + '">'),
    '<link rel="alternate" hreflang="x-default" href="' + url('en') + '">',
    ...Object.entries(og).map(([key,val]) => '<meta property="og:' + key + '" content="' + escape(val) + '">'),
    ...Object.entries({card:'summary_large_image',title,description,image}).map(([key,val]) =>
      '<meta name="twitter:' + key + '" content="' + escape(val) + '">'),
    '<script type="application/ld+json">' + JSON.stringify(schema).replaceAll('<','\u003c') + '</script>',
  ].join('\n');
}

function extraGuide(locale) {
  const [,headline,standfirst,reported,adaptation] = story[locale];
  const links = ['silicon-shift','lunar-relay','frostvalve-works'].flatMap(gameId => {
    const row = games.find(record => record.id === gameId && record.status === 'playable' && !record.internalOnly);
    const name = registry[gameId]?.[locale], poster = row?.art?.background?.replace(/^\//,'');
    if (!name || !poster) return [];
    return ['<a class="game-info-related-card" data-wp-related-id="' + gameId + '" href="/' + routes[locale] +
      '/games/' + gameId + '/"><span class="game-info-related-poster"><img src="/' + escape(poster) +
      '" alt="" loading="lazy" width="96" height="96"></span><span class="game-info-related-copy"><strong>' +
      escape(name) + '</strong></span></a>'];
  }).join('');
  return '<article class="game-info-section"><h3>' + escape(headline) + '</h3><p>' + escape(standfirst) +
    ' ' + escape(reported) + '</p><p>' + escape(adaptation) + '</p></article>' +
    '<section class="game-info-section game-info-related-section" data-wp-guide-related-interface="9"><h3>' +
    escape(words[locale].related) + '</h3><div class="game-info-related-cards">' + links + '</div></section>';
}

export function renderEntry(locale) {
  const w = words[locale], [name,genre,description] = identity[locale];
  if (registry[id]?.[locale] !== name) throw Error('Unregistered locale ' + locale);
  const title = name + ' – ' + genre + ' | WeightPlay';
  return stripRootLocaleHandoff(readFileSync(new URL('index.html',import.meta.url),'utf8'))
    .replace(/<html lang="[^"]+" dir="[^"]+"/,'<html lang="' + locale + '" dir="' + (locale === 'ar' ? 'rtl' : 'ltr') + '"')
    .replace(/<head(?: [^>]*)?>/,'<head data-wp-search-copy="2.0" data-wp-search-locale="' + locale +
      '" data-wp-search-title="' + escape(title) + '" data-wp-search-name="' + escape(name) + '">')
    .replace(/<article\b(?=[^>]*\bdata-wp-intro-faq(?:\s|>|=))[^>]*>[\s\S]*?<\/article>/i,'')
    .replace(/<!-- metadata:start -->[\s\S]*?<!-- metadata:end -->/,() =>
      '<!-- metadata:start -->\n' + meta(locale,title) + '\n<!-- metadata:end -->')
    .replace(/<!-- guide:start -->[\s\S]*?<!-- guide:end -->/,() =>
      '<!-- guide:start -->\n' + extraGuide(locale) + '\n<!-- guide:end -->')
    .replace(/(<h1 id="gameTitle"[^>]*>)[^<]*/,(_,head) => head + escape(name))
    .replace(/(<p id="description"[^>]*>)[^<]*/,(_,head) => head + escape(description))
    .replace(/(id="mainReturn" href=")[^"]*/,(_,head) => head + '/' + routes[locale] + '/' + (publicGame ? '' : '?preview=1'))
    .replace(/(id="cover"[^>]* alt=")[^"]*/,(_,head) => head + escape(name))
    .replace(/(data-word="([^"]+)"[^>]*>)[^<]*(?=<)/g,(_,head,key) => head + escape(w[key]))
    .replace(/(data-aria-word="([^"]+)" aria-label=")[^"]*/g,(_,head,key) => head + escape(w[key]))
    .replace(publicGame ? / data-(?:wp-)?internal-only="[^"]*"/g : /$^/g,'');
}

export function renderGuide(locale) {
  const html = renderEntry(locale);
  const start = html.indexOf('<section id="guideContent"');
  const end = html.indexOf('</section>',html.indexOf('<!-- guide:end -->'));
  return html.slice(start,end + '</section>'.length);
}
