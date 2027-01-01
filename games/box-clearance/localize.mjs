import {stripRootLocaleHandoff} from '../../scripts/lib/root-locale-handoff.mjs?wp-media=57f68cb2d776d745';
import fs from 'node:fs';
import vm from 'node:vm';
import {descriptions, routes, titles, types, words} from './copy.mjs?wp-media=036de47a70c30d61';

const id = 'box-clearance';
const origin = 'https://weightplay.com';
const sandbox = {window:{}};
for (const file of ['lobby-data.js?wp-media=57f68cb2d776d745','game-title-registry.js?wp-media=57f68cb2d776d745']) {
  vm.runInNewContext(fs.readFileSync(new URL('../../src/' + file,import.meta.url),'utf8'),sandbox);
}
const games = sandbox.window.WONDER_LOBBY.games;
const registry = sandbox.window.WEIGHTPLAY_GAME_TITLES;
const publicGame = games.find(entry => entry.id === id);
const released = publicGame?.status === 'playable' && !publicGame.internalOnly && !publicGame.internalTrial;
const story = JSON.parse(fs.readFileSync(new URL('../../games/box-clearance/docs/spec/files/newsroom-draft.json',import.meta.url),'utf8')).item.news;
const image = origin + '/games/' + id + '/assets/cover.webp?wp-media=57f68cb2d776d745';
const urlFor = locale => origin + '/' + routes[locale] + '/games/' + id + '/';
const esc = value => String(value).replace(/[&<>"']/g,character => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[character]);
function faq(text) {
  return [['move','goal'],['hold','rules'],['rounds','finish']].map(([q,a]) => [text[q],text[a]]);
}
function metadata(locale, title) {
  const url = urlFor(locale), description = descriptions[locale];
  const schema = {'@context':'https://schema.org','@graph':[
    {'@type':'VideoGame',name:titles[locale],url,description,image,inLanguage:locale,genre:types[locale],
      gamePlatform:'Web browser',isAccessibleForFree:true,publisher:{'@type':'Organization',name:'WeightStudio',url:origin}},
    {'@type':'FAQPage',inLanguage:locale,mainEntity:faq(words[locale]).map(([name,text]) =>
      ({'@type':'Question',name,acceptedAnswer:{'@type':'Answer',text}}))},
  ]};
  const og = {site_name:'WeightPlay',title,description,url,image,type:'website'};
  if (released && publicGame.previewVideo) {
    Object.assign(og,{video:new URL(publicGame.previewVideo,origin+'/').href,'video:type':'video/webm'});
  }
  return [
    '<title data-runtime-localize="off">'+esc(title)+'</title>',
    '<meta name="description" content="'+esc(description)+'">',
    '<meta name="robots" content="'+(released ? 'index,follow' : 'noindex,nofollow,noarchive')+'">',
    '<link rel="canonical" href="'+url+'">',
    ...Object.keys(routes).map(key => '<link rel="alternate" hreflang="'+key+'" href="'+urlFor(key)+'">'),
    '<link rel="alternate" hreflang="x-default" href="'+urlFor('en')+'">',
    ...Object.entries(og).map(([key,value]) => '<meta property="og:'+key+'" content="'+esc(value)+'">'),
    ...Object.entries({card:'summary_large_image',title,description,image}).map(([key,value]) =>
      '<meta name="twitter:'+key+'" content="'+esc(value)+'">'),
    '<script type="application/ld+json">'+JSON.stringify(schema).replaceAll('<','\\u003c')+'</script>',
  ].join('\n');
}
function gameGuide(locale) {
  const wordsHere = words[locale], article = story[locale];
  const sections = faq(wordsHere).map(([heading,body]) =>
    '<article class="game-info-section"><h3>'+esc(heading)+'</h3><p data-wp-intro-faq-source>'+esc(body)+'</p></article>');
  const cards = ['animal-penalty-cup','touchline-tails','meadow-touchdown'].flatMap(gameId => {
    const related = games.find(record => record.id === gameId && record.status === 'playable' && !record.internalOnly);
    const title = registry[gameId]?.[locale], art = related?.art?.background;
    return title && art ? [
      '<a class="game-info-related-card" data-wp-related-id="'+gameId+'" href="/'+routes[locale]+'/games/'+gameId+'/">'+
      '<span class="game-info-related-poster"><img src="/'+esc(art.replace(/^\//,''))+'" alt="" loading="lazy" width="96" height="96"></span>'+
      '<span class="game-info-related-copy"><strong>'+esc(title)+'</strong></span></a>',
    ] : [];
  });
  return [...sections,'<article class="game-info-section"><h3>'+esc(article[1])+'</h3><p>'+esc(article[3])+'</p><p>'+esc(article[4])+'</p></article>',
    '<section class="game-info-section game-info-related-section" data-wp-guide-related-interface="9"><h3>'+
    esc(wordsHere.related)+'</h3><div class="game-info-related-cards">'+cards.join('')+'</div></section>',
  ].join('\n');
}
export function renderEntry(locale) {
  const text = words[locale];
  if (!text || registry[id]?.[locale] !== titles[locale]) throw Error('Unregistered locale '+locale);
  const title = titles[locale]+' – '+types[locale]+' | WeightPlay';
  return stripRootLocaleHandoff(fs.readFileSync(new URL('index.html',import.meta.url),'utf8'))
    .replace(/<html lang="[^"]+" dir="[^"]+"/, '<html lang="'+locale+'" dir="'+(locale === 'ar' ? 'rtl' : 'ltr')+'"')
    .replace(/<head(?: [^>]*)?>/,'<head data-wp-search-copy="2.0" data-wp-search-locale="'+locale+
      '" data-wp-search-title="'+esc(title)+'" data-wp-search-name="'+esc(titles[locale])+'">')
    .replace(/<!-- metadata:start -->[\s\S]*?<!-- metadata:end -->/,() =>
      '<!-- metadata:start -->\n'+metadata(locale,title)+'\n<!-- metadata:end -->')
    .replace(/<!-- guide:start -->[\s\S]*?<!-- guide:end -->/,() =>
      '<!-- guide:start -->\n'+gameGuide(locale)+'\n<!-- guide:end -->')
    .replace(/(<h1 id="gameTitle"[^>]*>)[^<]*/,(_,start) => start+esc(titles[locale]))
    .replace(/(<p id="description"[^>]*>)[^<]*/,(_,start) => start+esc(descriptions[locale]))
    .replace(/(id="mainReturn" href=")[^"]*/,(_,start) => start+'/'+routes[locale]+'/'+(released ? 'topics/' : '?preview=1'))
    .replace(/(id="cover"[^>]* alt=")[^"]*/,(_,start) => start+esc(titles[locale]))
    .replace(/(data-word="([^"]+)"[^>]*>)[^<]*(?=<)/g,(_,start,key) => start+esc(text[key]))
    .replace(/(data-aria-word="([^"]+)" aria-label=")[^"]*/g,(_,start,key) => start+esc(text[key]))
    .replace(released ? / data-(?:wp-)?internal-only="[^"]*"/g : /$^/g,'');
}
export function renderGuide(locale) {
  const html = renderEntry(locale);
  const start = html.indexOf('<section id="guideContent"');
  const end = html.indexOf('</section>',html.indexOf('<!-- guide:end -->'));
  return html.slice(start,end+'</section>'.length);
}
