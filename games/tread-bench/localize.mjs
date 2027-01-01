import {stripRootLocaleHandoff} from '../../scripts/lib/root-locale-handoff.mjs?wp-media=1691610bb65eabc9';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import {descriptions, routes, titles, types, words} from './copy.mjs?wp-media=5d0d5adb6ea45ef9';

const id = 'tread-bench';
const origin = 'https://weightplay.com';
const sandbox = {window:{}};
for (const file of ['lobby-data.js?wp-media=1691610bb65eabc9','game-title-registry.js?wp-media=1691610bb65eabc9']) {
  vm.runInNewContext(readFileSync(new URL('../../src/' + file, import.meta.url),'utf8'),sandbox);
}
const games = sandbox.window.WONDER_LOBBY.games;
const registry = sandbox.window.WEIGHTPLAY_GAME_TITLES;
const story = JSON.parse(readFileSync(new URL('../../games/tread-bench/docs/spec/files/newsroom-draft.json',import.meta.url),'utf8')).item.news;
const game = games.find(record => record.id === id);
const publicGame = game?.status === 'playable' && !game.internalOnly && !game.internalTrial;
const cover = origin + '/games/' + id + '/assets/cover.webp?wp-media=1691610bb65eabc9';
const urlFor = locale => origin + '/' + routes[locale] + '/games/' + id + '/';
const escape = value => String(value).replace(/[&<>"']/g, char => ({
  '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;',
})[char]);
const faq = text => [[text.load,text.goal],[text.heat,text.rules],[text.phase,text.finish]];

function metadata(locale, title) {
  const url = urlFor(locale);
  const description = descriptions[locale];
  const video = publicGame && game.previewVideo ? new URL(game.previewVideo,origin + '/').href : null;
  const schema = {'@context':'https://schema.org','@graph':[
    {'@type':'VideoGame',name:titles[locale],url,description,image:cover,inLanguage:locale,genre:types[locale],
      gamePlatform:'Web browser',isAccessibleForFree:true,publisher:{'@type':'Organization',name:'WeightStudio',url:origin}},
    {'@type':'FAQPage',inLanguage:locale,mainEntity:faq(words[locale]).map(([name,text]) =>
      ({'@type':'Question',name,acceptedAnswer:{'@type':'Answer',text}}))},
  ]};
  const og = {site_name:'WeightPlay',title,description,url,image:cover,type:'website'};
  if (video) Object.assign(og,{video,'video:type':'video/webm'});
  return [
    '<title data-runtime-localize="off">' + escape(title) + '</title>',
    '<meta name="description" content="' + escape(description) + '">',
    '<meta name="robots" content="' + (publicGame ? 'index,follow' : 'noindex,nofollow,noarchive') + '">',
    '<link rel="canonical" href="' + url + '">',
    ...Object.keys(routes).map(key => '<link rel="alternate" hreflang="' + key + '" href="' + urlFor(key) + '">'),
    '<link rel="alternate" hreflang="x-default" href="' + urlFor('en') + '">',
    ...Object.entries(og).map(([key,value]) => '<meta property="og:' + key + '" content="' + escape(value) + '">'),
    ...Object.entries({card:'summary_large_image',title,description,image:cover})
      .map(([key,value]) => '<meta name="twitter:' + key + '" content="' + escape(value) + '">'),
    '<script type="application/ld+json">' + JSON.stringify(schema).replaceAll('<','\\u003c') + '</script>',
  ].join('\n');
}
function guide(locale) {
  const text = words[locale];
  const cards = ['hill-route-bus','torque-grove','axle-circuit'].flatMap(gameId => {
    const related = games.find(record => record.id === gameId && record.status === 'playable' && !record.internalOnly);
    const title = registry[gameId]?.[locale], image = related?.art?.background?.replace(/^\//,'');
    if (!title || !image) return [];
    return ['<a class="game-info-related-card" data-wp-related-id="' + gameId + '" href="/' + routes[locale] + '/games/' + gameId + '/">'
      + '<span class="game-info-related-poster"><img src="/' + escape(image) + '" alt="" loading="lazy" width="96" height="96"></span>'
      + '<span class="game-info-related-copy"><strong>' + escape(title) + '</strong></span></a>'];
  }).join('');
  return '<section class="game-info-section game-info-related-section" data-wp-guide-related-interface="9"><h3>' +
    escape(text.related) + '</h3><div class="game-info-related-cards">' + cards + '</div></section>';
}
export function renderEntry(locale) {
  const text = words[locale];
  if (!text || registry[id]?.[locale] !== titles[locale]) throw Error('Unregistered locale ' + locale);
  const title = titles[locale] + ' – ' + types[locale] + ' | WeightPlay';
  return stripRootLocaleHandoff(readFileSync(new URL('index.html',import.meta.url),'utf8'))
    .replace(/<html lang="[^"]+" dir="[^"]+"/,'<html lang="' + locale + '" dir="' + (locale === 'ar' ? 'rtl' : 'ltr') + '"')
    .replace(/<head(?: [^>]*)?>/,'<head data-wp-search-copy="2.0" data-wp-search-locale="' + locale +
      '" data-wp-search-title="' + escape(title) + '" data-wp-search-name="' + escape(titles[locale]) + '">')
    .replace(/<!-- metadata:start -->[\s\S]*?<!-- metadata:end -->/,() =>
      '<!-- metadata:start -->\n' + metadata(locale,title) + '\n<!-- metadata:end -->')
    .replace(/<!-- guide:start -->[\s\S]*?<!-- guide:end -->/,() =>
      '<!-- guide:start -->\n' + guide(locale) + '\n<!-- guide:end -->')
    .replace(/(<h1 id="gameTitle"[^>]*>)[^<]*/,(_,start) => start + escape(titles[locale]))
    .replace(/(<p id="description"[^>]*>)[^<]*/,(_,start) => start + escape(descriptions[locale]))
    .replace(/(id="mainReturn" href=")[^"]*/,(_,start) => start + '/' + routes[locale] + '/' + (publicGame ? '' : '?preview=1'))
    .replace(/(id="cover"[^>]* alt=")[^"]*/,(_,start) => start + escape(titles[locale]))
    .replace(/(data-word="([^"]+)"[^>]*>)[^<]*(?=<)/g,(_,start,key) => start + escape(text[key]))
    .replace(/(data-aria-word="([^"]+)" aria-label=")[^"]*/g,(_,start,key) => start + escape(text[key]))
    .replace(/(data-tread-context="(\d)"[^>]*>)[^<]*/g,(_,start,index) => start + escape(story[locale][Number(index)]))
    .replace(publicGame ? / data-(?:wp-)?internal-only="[^"]*"/g : /$^/g,'');
}
export function renderGuide(locale) {
  const html = renderEntry(locale);
  const start = html.indexOf('<section id="guideContent"');
  const end = html.indexOf('</section>',html.indexOf('<!-- guide:end -->'));
  return html.slice(start,end+'</section>'.length);
}
