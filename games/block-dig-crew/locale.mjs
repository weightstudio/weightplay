export const ROUTES={en:'en','zh-Hant':'zh-tw','zh-Hans':'zh-cn',ja:'ja',ko:'ko',es:'es','pt-BR':'pt-br',fr:'fr',de:'de',it:'it',ru:'ru',hi:'hi',ar:'ar'};
export const LOCALES=Object.keys(ROUTES);
const EN={
  start:'Start',resume:'Continue',help:'How to dig',back:'Back',close:'Close',cancel:'Cancel',confirm:'Confirm',
  lands:'Lands',surveys:'Surveys',tools:'Tools',bag:'Gem bag',talents:'Talents',collection:'Collection',
  coins:'Coins',level:'Dig level',xp:'Dig experience',points:'Talent points',count:'Count',slot:'Tool {n}',
  meadow:'Sunrise Meadow',hills:'Red Clay Hills',cave:'Crystal Cavern',lava:'Ember Mine',sky:'Sky Ruins',
  meadowInfo:'Soft turf and the first traces of quartz.',hillsInfo:'Warm clay with more green gems.',
  caveInfo:'Blue crystals grow between slate blocks.',lavaInfo:'Ruby seams run through the hot rock.',
  skyInfo:'A lost relic waits among the floating ruins.',
  spoon:'Spoon',shovel:'Hand shovel',steel:'Iron shovel',pick:'Pickaxe',drill:'Power drill',
  quartz:'Quartz',emerald:'Green crystal',sapphire:'Sapphire',ruby:'Ruby',prism:'Rainbow crystal',relic:'Sky compass',
  ready:'Ready',cooling:'Cooling down',locked:'Locked · Dig level {n}',surveyLocked:'Complete the previous survey',
  cleared:'Completed',survey:'Survey {n}',chapter:'Chapter {n}',yield:'Land yield ×{n}',freeDig:'Free digging',
  buy:'Buy tool',upgrade:'Upgrade',upgradeAll:'Upgrade affordable tools',evolve:'Evolve',maxTools:'Tool limit reached',
  maxLevel:'Maximum level',notEnough:'You need more coins.',noUpgrade:'No tools can be upgraded with your current coins.',
  unavailable:'This action is unavailable.',cost:'Cost: {n} coins',power:'Coins per dig',delay:'Cooldown',
  area:'Nearby tools add a seam bonus.',rarity:'Higher chance of valuable gems.',automatic:'Digs while you play.',
  tierRequirement:'Requires tool level {n}',upgradeCount:'Tools upgraded: {n}',sale:'Sell',sellKind:'Sell this kind',sellAll:'Sell all',
  sellQuote:'Sell {n} gems for {value} coins?',sellDone:'Sold {n} gems for {value} coins.',
  capacity:'Slots: {n} / 30',overflow:'Held in reserve: {n}',overflowHit:'Bag full. Gem moved to reserve.',
  odds:'Gem chances',dropOdds:'Gem drop: {n}%',conditional:'Gem mix after a drop',perTool:'Chances by tool and land',
  reset:'Reset talents',resetQuote:'Spend {n} coins and recover all {points} points?',needs:'Requires {name}',
  wealth:'Wealth',handling:'Tools',hunting:'Treasure',auto:'Automation',
  gold:'Gold seams',double:'Double strike',chain:'Sweep streak',cool:'Fast hands',sweep:'Wide edge',discount:'Workshop',
  find:'Gem sense',quality:'Prism eye',trade:'Gem broker',startAuto:'Clockwork arm',speedAuto:'Faster gears',autoDouble:'Lucky gears',
  goldInfo:'+5% coin yield per rank.',doubleInfo:'+5 percentage points to double coins per rank.',
  chainInfo:'+5% per rank for every four quick manual digs, up to four steps.',
  coolInfo:'−3% cooldown per rank.',sweepInfo:'+10% per rank to the iron shovel’s nearby seam bonus.',
  discountInfo:'−7% tool upgrade cost per rank.',findInfo:'+1.2 percentage points to gem drops per rank.',
  qualityInfo:'Shifts quartz weight to greener and rarer gems. See Gem chances.',
  tradeInfo:'+10% gem sale value per rank.',startAutoInfo:'Start one ready tool every 30 seconds; −4 seconds per extra rank.',
  speedAutoInfo:'−3 seconds between automatic digs per rank.',autoDoubleInfo:'+7 percentage points to double coins on automatic digs per rank.',
  collectionBonus:'Each discovery adds +1% coin yield permanently.',unknown:'Undiscovered',found:'Discovered',
  flag:'Expedition pennant',flagInfo:'A permanent brass pennant flies at the edge of your lands.',flagPrice:'{n} diamonds',owned:'Owned',
  motion:'Reduce motion',on:'On',off:'Off',retry:'Retry',next:'Next survey',done:'Survey complete!',
  earned:'First clear: +{n} coins',repeat:'Replay complete · dig earnings saved',doubleHit:'Double!',relicHit:'Sky compass found!',
  skyOdds:'Sky compass: 0.9% per dig until found, guaranteed by dig 120 here.',
  saveRead:'This save could not be read. The original is still here. Try reading it again.',
  saveWrite:'Could not save. Your coins and items have not changed.',saveStale:'Another tab updated this game. The latest progress is loaded.',
  renderFail:'3D could not start. Retry or return to Lands.',
  hintMouse:'Move the mouse over the spoon.',hintTouch:'Slide your finger over the spoon, or tap it.',
  hintKeys:'You can also focus a tool and press Enter.',hintBuy:'Dig 50 coins, then buy another tool in Tools.',
  hintUpgrade:'Upgrade a tool. Open the bag to see gems and sell them.',hintTalent:'Spend your first point in Talents.',
  skip:'Skip tutorial',showTutorial:'Show tutorial',online:'Automatic digging runs only while this screen is open and visible.',
  target:'Survey goal',sample:'Dig on the marked patch',alternate:'Alternate the highlighted tools',
  seam:'Dig the marked seams in order',cap:'Break the cap and sample the core',route:'Sample each land in order',
  chill:'Cool the marked patch, then dig',anchor:'Anchor the marked island, then dig',
  coolPatch:'Use coolant',anchorPatch:'Set anchor',toolTarget:'Use the highlighted tool',missionProgress:'Survey progress',
  guide:'Game guide',goal:'Goal',how:'How to play',rules:'Controls and rules',finish:'Progress and feedback',
  goalBody:'Build your digging crew and uncover gems across five lands.',
  howBody:'Sweep across ready tools to dig, then spend coins on tools and upgrades.',
  rulesBody:'Hover with a mouse, slide or tap with touch, or focus a tool and press Enter. Each tool moves and cools down independently.',
  finishBody:'Coins are saved as you dig. Raise your digging level to unlock new lands. Finish a survey to unlock the next survey. You can revisit any land you have unlocked.',
  faq:'Frequently asked questions',faqQ:'Do tools dig while I’m away?',faqA:'No. Clockwork talents and drills work while you are in the game.',
  related:'Related games',description:'Sweep over tools, uncover gems and build your own digging crew.',
};
const ZH={
  start:'開始遊戲',resume:'繼續遊戲',help:'挖掘教學',back:'返回',close:'關閉',cancel:'取消',confirm:'確認',
  lands:'土地',surveys:'勘探委託',tools:'工具',bag:'寶石背包',talents:'天賦',collection:'收藏圖鑑',
  coins:'金幣',level:'挖寶等級',xp:'挖寶經驗',points:'天賦點',count:'數量',slot:'工具 {n}',
  meadow:'晨光草地',hills:'紅土山丘',cave:'水晶洞窟',lava:'熔岩礦區',sky:'天空遺跡',
  meadowInfo:'柔軟草皮下藏著最初的石英。',hillsInfo:'暖紅黏土下有更多綠晶。',caveInfo:'藍晶在板岩縫中生長。',
  lavaInfo:'灼熱岩層裡有紅寶石礦脈。',skyInfo:'浮島廢墟裡遺落了一件古物。',
  spoon:'湯匙',shovel:'小鏟子',steel:'鐵鏟',pick:'礦鎬',drill:'機械鑽頭',
  quartz:'石英',emerald:'綠晶',sapphire:'藍寶石',ruby:'紅寶石',prism:'彩虹晶',relic:'天空羅盤',
  ready:'可挖掘',cooling:'冷卻中',locked:'未解鎖 · 挖寶等級 {n}',surveyLocked:'先完成上一項委託',
  cleared:'已完成',survey:'委託 {n}',chapter:'第 {n} 章',yield:'土地收益 ×{n}',freeDig:'自由挖掘',
  buy:'購買工具',upgrade:'升級',upgradeAll:'一鍵升級可負擔的工具',evolve:'進化',maxTools:'工具數量已達上限',
  maxLevel:'已達最高等級',notEnough:'金幣不足。',noUpgrade:'目前沒有可負擔的工具升級。',
  unavailable:'目前無法執行。',cost:'花費：{n} 金幣',power:'每次挖掘金幣',delay:'冷卻',
  area:'鄰近工具可觸發礦脈加成。',rarity:'較容易挖出高價寶石。',automatic:'遊玩期間會自動挖掘。',
  tierRequirement:'需要工具等級 {n}',upgradeCount:'已升級 {n} 把工具',sale:'售出 1 個',sellKind:'出售此類全部',sellAll:'一鍵出售',
  sellQuote:'出售 {n} 顆寶石，共得 {value} 金幣？',sellDone:'已出售 {n} 顆寶石，獲得 {value} 金幣。',
  capacity:'格數：{n} / 30',overflow:'暫存：{n} 顆',overflowHit:'背包滿了。寶石已移到暫存區。',
  odds:'寶石機率',dropOdds:'寶石掉落率：{n}%',conditional:'掉落後的稀有度分布',perTool:'各工具與土地的實際機率',
  reset:'重置天賦',resetQuote:'花費 {n} 金幣並取回全部 {points} 點？',needs:'需要先學習 {name}',
  wealth:'財富',handling:'工具',hunting:'尋寶',auto:'自動',
  gold:'金脈',double:'雙倍敲擊',chain:'連續挖掘',cool:'快手',sweep:'寬鏟',discount:'工坊',
  find:'寶石直覺',quality:'稜晶之眼',trade:'寶石商人',startAuto:'發條臂',speedAuto:'快轉齒輪',autoDouble:'幸運齒輪',
  goldInfo:'每級金幣收益 +5%。',doubleInfo:'每級雙倍金幣機率 +5 個百分點。',
  chainInfo:'每連續手動挖四次，每級 +5%；最多疊四次。',coolInfo:'每級工具冷卻 −3%。',
  sweepInfo:'每級鐵鏟的鄰近礦脈加成 +10%。',discountInfo:'每級工具升級費用 −7%。',
  findInfo:'每級寶石掉落率 +1.2 個百分點。',qualityInfo:'把石英的部分權重移給較稀有的寶石，詳見寶石機率。',
  tradeInfo:'每級寶石售價 +10%。',startAutoInfo:'每 30 秒啟動一把可用工具；往後每級縮短 4 秒。',
  speedAutoInfo:'每級自動挖掘間隔 −3 秒。',autoDoubleInfo:'每級自動挖掘雙倍機率 +7 個百分點。',
  collectionBonus:'每種首次發現都會永久增加 1% 金幣收益。',unknown:'未發現',found:'已發現',
  flag:'挖寶團旗',flagInfo:'永久的黃銅團旗會飄在你挖掘的土地邊緣。',flagPrice:'{n} 顆鑽石',owned:'已擁有',
  motion:'減少動態效果',on:'開啟',off:'關閉',retry:'重試',next:'下一項委託',done:'委託完成！',
  earned:'首次完成：+{n} 金幣',repeat:'重玩完成 · 挖掘所得已儲存',doubleHit:'雙倍！',relicHit:'找到天空羅盤！',
  skyOdds:'天空羅盤：找到前每次挖掘有 0.9% 機率，在此挖第 120 次必定取得。',
  saveRead:'無法讀取存檔。原始資料仍在，請嘗試重新讀取。',
  saveWrite:'無法儲存，金幣與物品未變更。',saveStale:'另一個分頁已更新遊戲，已載入最新進度。',
  renderFail:'無法啟動 3D。請重試或返回土地。',
  hintMouse:'用滑鼠滑過湯匙。',hintTouch:'手指滑過湯匙，或輕觸一下。',hintKeys:'也可將焦點移至工具，再按 Enter。',
  hintBuy:'挖到 50 金幣後，到工具面板買第二把。',hintUpgrade:'升級工具，再到背包看看寶石與售價。',hintTalent:'到天賦樹花掉第一點。',
  skip:'跳過教學',showTutorial:'重開教學',online:'自動挖掘只會在這個畫面開啟且可見時運作。',
  target:'委託目標',sample:'挖掘標記地塊',alternate:'交替使用高亮工具',seam:'依序挖掘標記礦脈',
  cap:'破開岩殼，挖取晶核',route:'依序採集各地樣本',chill:'先冷凝標記地塊，再挖掘',
  anchor:'先錨定標記浮島，再挖掘',coolPatch:'使用冷凝瓶',anchorPatch:'設下牽引錨',
  toolTarget:'請使用高亮工具',missionProgress:'委託進度',
  guide:'遊戲指南',goal:'遊戲目標',how:'怎麼玩',rules:'操作與規則',finish:'進度與回饋',
  goalBody:'組成挖寶隊伍，探索五張土地並挖出寶石。',howBody:'滑過可用的工具挖掘，再花金幣增購和升級工具。',
  rulesBody:'滑鼠移入、手指滑動或輕觸均可挖掘；鍵盤將焦點移到工具後按 Enter。各工具會分別移位與冷卻。',
  finishBody:'挖到的金幣會立即儲存。提升挖寶等級可解鎖新土地；完成一項勘探委託會開啟下一項。已解鎖的土地可以隨時回訪。',
  faq:'常見問題',faqQ:'離線時工具也會挖嗎？',faqA:'不會。發條天賦與鑽頭只在遊玩時挖掘。',
  related:'相關遊戲',description:'滑過工具挖出寶石，養成自己的挖寶團。',
};
export const WORDS={en:EN,'zh-Hant':ZH};
export function locale(){
  const route=location.pathname.split('/')[1];
  return Object.keys(ROUTES).find(key=>ROUTES[key]===route) || (WORDS[document.documentElement.lang]?document.documentElement.lang:'en');
}
export const word=(lang,key,fields={})=>(WORDS[lang]?.[key]??EN[key]??key).replace(/\{(\w+)\}/g,(_,name)=>String(fields[name]??''));
export const landKeys=['meadow','hills','cave','lava','sky'];
export const tierKeys=['spoon','shovel','steel','pick','drill'];

const crewKeys=['crew','workshop','workers','hire','learnTalent','crewOff','crewLevel','crewStats','workerStats','crewTotal'];
const crewRows={
  en:'Mining crew|Auto workshop|Hired miners|Hire miner|Spend 1 point|Tools still dig by hand. Drills and learned talents can dig on their own.|Unlocks at dig level {n}.|Every tool digs every {s} s · auto coin bonus +{n}%|Each miner: {n} base coins every {s} s|Crew haul {n}',
  'zh-Hant':'自動挖寶隊|自動工坊|受雇礦工|雇用礦工|花費 1 點|目前以手動為主，已解鎖的自動天賦和鑽頭仍會挖掘。|挖寶等級 {n} 解鎖。|全隊每 {s} 秒各挖一次 · 自動金幣 +{n}%|每位礦工每 {s} 秒挖出基礎金幣 {n} 枚|隊伍挖出 {n}',
  'zh-Hans':'自动挖宝队|自动工坊|受雇矿工|雇用矿工|花费 1 点|目前以手动为主，已解锁的自动天赋和钻头仍会挖掘。|挖宝等级 {n} 解锁。|全队每 {s} 秒各挖一次 · 自动金币 +{n}%|每位矿工每 {s} 秒挖出基础金币 {n} 枚|队伍挖出 {n}',
  ja:'採掘チーム|自動工房|雇用した鉱夫|鉱夫を雇う|1ポイント使う|基本は手動採掘です。解放済みの才能とドリルは自動で掘ります。|採掘レベル{n}で解放。|全道具が{s}秒ごとに採掘・自動コイン +{n}%|鉱夫1人につき{s}秒ごとに基本コイン{n}枚|チーム収益 {n}',
  ko:'채굴 팀|자동 작업장|고용한 광부|광부 고용|1점 사용|기본은 수동 채굴입니다. 해금한 재능과 드릴은 자동으로 채굴합니다.|채굴 레벨 {n}에서 해금됩니다.|모든 도구가 {s}초마다 채굴 · 자동 코인 +{n}%|광부 한 명당 {s}초마다 기본 코인 {n}개|팀 채굴량 {n}',
  es:'Equipo minero|Taller automático|Mineros contratados|Contratar minero|Gastar 1 punto|Se excava a mano. Los taladros y talentos aprendidos pueden excavar solos.|Se desbloquea en el nivel de excavación {n}.|Cada herramienta excava cada {s} s · monedas automáticas +{n}%|Cada minero: {n} monedas base cada {s} s|Botín del equipo {n}',
  'pt-BR':'Equipe de mineração|Oficina automática|Mineiros contratados|Contratar mineiro|Gastar 1 ponto|A escavação é manual. Brocas e talentos aprendidos podem escavar sozinhos.|Desbloqueia no nível de escavação {n}.|Cada ferramenta escava a cada {s} s · moedas automáticas +{n}%|Cada mineiro: {n} moedas base a cada {s} s|Coleta da equipe {n}',
  fr:'Équipe de minage|Atelier automatique|Mineurs engagés|Engager un mineur|Dépenser 1 point|Creusez à la main. Les foreuses et les talents appris peuvent creuser seuls.|Disponible au niveau de fouille {n}.|Chaque outil creuse toutes les {s} s · pièces automatiques +{n} %|Par mineur : {n} pièces de base toutes les {s} s|Butin de l’équipe {n}',
  de:'Grabtrupp|Automatikwerkstatt|Angeheuerte Bergleute|Bergarbeiter anheuern|1 Punkt ausgeben|Gegraben wird von Hand. Bohrer und erlernte Talente können selbst graben.|Ab Grabstufe {n} verfügbar.|Jedes Werkzeug gräbt alle {s} s · automatische Münzen +{n} %|Pro Bergarbeiter: {n} Basismünzen alle {s} s|Truppbeute {n}',
  it:'Squadra di scavo|Officina automatica|Minatori assunti|Assumi minatore|Spendi 1 punto|Lo scavo è manuale. Le trivelle e i talenti appresi possono scavare da soli.|Si sblocca al livello di scavo {n}.|Ogni attrezzo scava ogni {s} s · monete automatiche +{n}%|Ogni minatore: {n} monete base ogni {s} s|Bottino squadra {n}',
  ru:'Бригада|Автомастерская|Наёмные шахтёры|Нанять шахтёра|Потратить 1 очко|Копайте вручную. Буры и изученные таланты могут копать сами.|Открывается на уровне раскопок {n}.|Каждый инструмент копает раз в {s} с · автомонеты +{n}%|Каждый шахтёр: {n} базовых монет раз в {s} с|Добыча бригады {n}',
  hi:'खनन दल|स्वचालित कार्यशाला|नियुक्त खनिक|खनिक रखें|1 अंक खर्च करें|खुदाई हाथ से होती है। ड्रिल और सीखी हुई प्रतिभाएँ अपने आप खोद सकती हैं।|खुदाई स्तर {n} पर खुलता है।|हर औज़ार हर {s} सेकंड में खोदता है · स्वचालित सिक्के +{n}%|हर खनिक: हर {s} सेकंड में {n} मूल सिक्के|दल की कमाई {n}',
  ar:'فريق التعدين|ورشة الحفر الآلي|عمال المناجم|وظّف عامل منجم|أنفق نقطة واحدة|الحفر يدوي. تستطيع المثاقب والمواهب المكتسبة الحفر تلقائيًا.|يُفتح عند مستوى الحفر {n}.|تحفر كل أداة كل {s} ث · عملات الحفر الآلي +{n}٪|لكل عامل {n} عملة أساسية كل {s} ث|حصيلة الفريق {n}',
};
const crewRules={
  en:'The crew works while free digging is visible. Every 4 automatic digs earn 1 XP.',
  'zh-Hant':'挖寶隊只在自由挖掘畫面可見時工作。每 4 次自動挖掘獲得 1 點經驗。',
  'zh-Hans':'挖宝队只在自由挖掘画面可见时工作。每 4 次自动挖掘获得 1 点经验。',
  ja:'チームは自由採掘画面の表示中に働きます。自動採掘4回で経験値1を得ます。',
  ko:'자유 채굴 화면이 보일 때만 팀이 일합니다. 자동 채굴 4회마다 경험치 1을 얻습니다.',
  es:'El equipo trabaja mientras la excavación libre está visible. Cada 4 excavaciones automáticas dan 1 XP.',
  'pt-BR':'A equipe trabalha enquanto a escavação livre está visível. Cada 4 escavações automáticas rendem 1 XP.',
  fr:'L’équipe travaille tant que la fouille libre est visible. Toutes les 4 fouilles automatiques rapportent 1 XP.',
  de:'Der Trupp arbeitet, solange freies Graben sichtbar ist. Je 4 automatische Grabungen geben 1 EP.',
  it:'La squadra lavora quando lo scavo libero è visibile. Ogni 4 scavi automatici danno 1 PE.',
  ru:'Бригада работает, пока открыт экран свободных раскопок. Каждые 4 автокопки дают 1 очко опыта.',
  hi:'दल तभी काम करता है जब खुली खुदाई का दृश्य दिख रहा हो। हर 4 स्वचालित खुदाइयों पर 1 अनुभव अंक मिलता है।',
  ar:'يعمل الفريق عندما تكون شاشة الحفر الحر ظاهرة. كل 4 حفريات آلية تمنح نقطة خبرة واحدة.',
};
const crewTalents={
  en:'With the workshop active, extra Clockwork ranks give +5% auto coins each and extra Quick gears ranks cut tool intervals by 5% each.',
  'zh-Hant':'工坊啟用後，發條每多 1 級，自動金幣 +5%；快轉齒輪每多 1 級，工具間隔縮短 5%。',
  'zh-Hans':'工坊启用后，发条每多 1 级，自动金币 +5%；快转齿轮每多 1 级，工具间隔缩短 5%。',
  ja:'工房の稼働後は、ぜんまいの追加ランクごとに自動コイン +5%、高速ギアの追加ランクごとに道具間隔 −5%。',
  ko:'작업장이 가동되면 태엽 추가 등급마다 자동 코인 +5%, 고속 기어 추가 등급마다 도구 간격 −5%.',
  es:'Con el taller activo, cada rango adicional de cuerda da +5% de monedas automáticas y cada rango extra de engranajes reduce el intervalo un 5%.',
  'pt-BR':'Com a oficina ativa, cada nível extra de corda dá +5% de moedas automáticas e cada nível extra de engrenagem reduz o intervalo em 5%.',
  fr:'Avec l’atelier actif, chaque rang supplémentaire de ressort donne +5 % de pièces automatiques et chaque rang d’engrenage réduit l’intervalle de 5 %.',
  de:'Bei aktiver Werkstatt bringt jeder zusätzliche Feder-Rang +5 % Automatikmünzen und jeder zusätzliche Zahnrad-Rang senkt das Werkzeugintervall um 5 %.',
  it:'Con l’officina attiva, ogni grado extra di carica dà +5% di monete automatiche e ogni grado extra degli ingranaggi riduce l’intervallo del 5%.',
  ru:'При активной мастерской каждый дополнительный ранг механизма даёт +5% автомонет, а ранг шестерён сокращает интервал на 5%.',
  hi:'कार्यशाला चालू होने पर घड़ी की हर अतिरिक्त श्रेणी से स्वचालित सिक्के 5% बढ़ते हैं और गियर की हर अतिरिक्त श्रेणी से अंतराल 5% घटता है।',
  ar:'عند تشغيل الورشة تمنح كل رتبة إضافية للزنبرك +5٪ من العملات الآلية، وتقلّل كل رتبة إضافية للتروس الفاصل 5٪.',
};

// Each row is a complete authored locale in the same order as the base catalog.
// Validate both key count and interpolation tokens at module initialization.
const catalogKeys=Object.keys(EN);
const fields=text=>[...text.matchAll(/\{(\w+)\}/g)].map(m=>m[1]).sort().join(',');
function add(code,rows){
  const entries=rows.trim().split('\n').flatMap(row=>row.split('|'));
  if(entries.length!==catalogKeys.length)throw Error(code+' has '+entries.length+' / '+catalogKeys.length+' translations');
  WORDS[code]=Object.fromEntries(catalogKeys.map((key,i)=>{
    if(!entries[i]||fields(entries[i])!==fields(EN[key]))throw Error(code+': '+key+' fields');
    return [key,entries[i]];
  }));
}
add('zh-Hans',`
开始游戏|继续游戏|挖掘教学|返回|关闭|取消|确认|土地|勘探委托|工具|宝石背包|天赋
收藏图鉴|金币|挖宝等级|挖宝经验|天赋点|数量|工具 {n}|晨光草地|红土山丘|水晶洞窟|熔岩矿区|天空遗迹
柔软草皮下藏着最初的石英。|暖红黏土下有更多绿晶。|蓝晶在板岩缝中生长。|灼热岩层里有红宝石矿脉。|浮岛废墟里遗落了一件古物。|汤匙|小铲子|铁铲|矿镐|机械钻头|石英|绿晶
蓝宝石|红宝石|彩虹晶|天空罗盘|可挖掘|冷却中|未解锁 · 挖宝等级 {n}|先完成上一项委托|已完成|委托 {n}|第 {n} 章|土地收益 ×{n}
自由挖掘|购买工具|升级|一键升级可负担的工具|进化|工具数量已达上限|已达最高等级|金币不足。|目前没有可负担的工具升级。|目前无法执行。|花费：{n} 金币|每次挖掘金币
冷却|邻近工具可触发矿脉加成。|更容易挖出高价宝石。|游玩期间会自动挖掘。|需要工具等级 {n}|已升级 {n} 把工具|售出 1 个|出售此类全部|一键出售|出售 {n} 颗宝石，共得 {value} 金币？|已出售 {n} 颗宝石，获得 {value} 金币。|格数：{n} / 30
暂存：{n} 颗|背包满了。宝石已移到暂存区。|宝石概率|宝石掉落率：{n}%|掉落后的稀有度分布|各工具与土地的实际概率|重置天赋|花费 {n} 金币并取回全部 {points} 点？|需要先学习 {name}|财富|工具|寻宝
自动|金脉|双倍敲击|连续挖掘|快手|宽铲|工坊|宝石直觉|棱晶之眼|宝石商人|发条臂|快转齿轮
幸运齿轮|每级金币收益 +5%。|每级双倍金币概率 +5 个百分点。|每连续手动挖四次，每级 +5%；最多叠四次。|每级工具冷却 −3%。|每级铁铲的邻近矿脉加成 +10%。|每级工具升级费用 −7%。|每级宝石掉落率 +1.2 个百分点。|把石英的部分权重移给较稀有的宝石，详见宝石概率。|每级宝石售价 +10%。|每 30 秒启动一把可用工具；往后每级缩短 4 秒。|每级自动挖掘间隔 −3 秒。
每级自动挖掘双倍概率 +7 个百分点。|每种首次发现都永久增加 1% 金币收益。|未发现|已发现|挖宝团旗|永久的黄铜团旗会飘在你挖掘的土地边缘。|{n} 颗钻石|已拥有|减少动态效果|开启|关闭|重试
下一项委托|委托完成！|首次完成：+{n} 金币|重玩完成 · 挖掘所得已保存|双倍！|找到天空罗盘！|天空罗盘：找到前每次挖掘有 0.9% 概率，在此挖第 120 次必定获得。|无法读取存档。原始数据仍在，请尝试重新读取。|无法保存，金币与物品未变更。|另一个标签页已更新游戏，已载入最新进度。|无法启动 3D。请重试或返回土地。|用鼠标滑过汤匙。
手指滑过汤匙，或轻触一下。|也可将焦点移至工具，再按 Enter。|挖到 50 金币后，到工具面板买第二把。|升级工具，再到背包看看宝石与售价。|到天赋树花掉第一点。|跳过教学|重开教学|自动挖掘只会在这个画面打开且可见时运作。|委托目标|挖掘标记地块|交替使用高亮工具|依次挖掘标记矿脉
破开岩壳，挖取晶核|依次采集各地样本|先冷凝标记地块，再挖掘|先锚定标记浮岛，再挖掘|使用冷凝瓶|设下牵引锚|请使用高亮工具|委托进度|游戏指南|游戏目标|怎么玩|操作与规则
进度与反馈|组成挖宝队伍，探索五张土地并挖出宝石。|滑过可用的工具挖掘，再花金币增购和升级工具。|鼠标移入、手指滑动或轻触均可挖掘；键盘将焦点移到工具后按 Enter。各工具会分别移位与冷却。|挖到的金币会立即保存。提升挖宝等级可解锁新土地；完成一项勘探委托会开启下一项。已解锁的土地可以随时返回。|常见问题|离线时工具也会挖吗？|不会。发条天赋与钻头只在游玩时挖掘。|相关游戏|滑过工具挖出宝石，养成自己的挖宝团。
`);
add('ja',`
はじめる|つづきから|掘り方|戻る|閉じる|キャンセル|決定|土地|調査依頼|道具|宝石袋|才能
図鑑|コイン|発掘レベル|発掘経験値|才能ポイント|個数|道具 {n}|朝日の草原|赤土の丘|水晶の洞窟|溶岩の鉱山|空の遺跡
やわらかな芝の下に石英が眠る。|赤い粘土には緑の結晶が多い。|粘板岩の間に青い結晶が育つ。|熱い岩にルビーの鉱脈が走る。|浮島の遺跡に失われた遺物がある。|スプーン|小さなシャベル|鉄のシャベル|つるはし|電動ドリル|石英|緑の結晶
サファイア|ルビー|虹の結晶|空の羅針盤|発掘可能|冷却中|発掘レベル {n} で解放|前の依頼を完了しよう|完了|調査 {n}|第 {n} 章|収益 ×{n}
自由発掘|道具を買う|強化|買える強化を一括実行|進化|道具の上限に到達|最大レベル|コインが足りません。|今のコインで強化できる道具はありません。|今は実行できません。|費用：{n} コイン|一掘りのコイン
冷却時間|近くの道具で鉱脈ボーナスが発生。|高価な宝石が出やすい。|プレイ中に自動で掘る。|道具レベル {n} が必要|{n} 個の道具を強化しました|1個売る|この種類を全部売る|すべて売る|宝石 {n} 個を {value} コインで売りますか？|宝石 {n} 個を売って {value} コインを獲得。|枠：{n} / 30
保管中：{n} 個|袋がいっぱいです。宝石は保管庫へ移しました。|宝石の確率|宝石の出現率：{n}%|出現した宝石の内訳|道具と土地ごとの確率|才能を振り直す|{n} コインを使い、全 {points} ポイントを取り戻しますか？|先に「{name}」が必要|財運|道具|宝探し
自動化|金の鉱脈|ダブルヒット|連続発掘|早業|広い刃|工房|宝石の勘|虹の目|宝石商|ぜんまいアーム|高速ギア
幸運の歯車|レベルごとにコイン収益 +5%。|レベルごとにコイン2倍の確率が5ポイント上昇。|手動で素早く4回掘るごとに、レベルにつき +5%。最大4段階。|レベルごとに冷却時間 −3%。|レベルごとに鉄シャベルの隣接鉱脈ボーナス +10%。|レベルごとに道具の強化費用 −7%。|レベルごとに宝石出現率が1.2ポイント上昇。|石英が減り、珍しい宝石が増える。「宝石の確率」で確認。|レベルごとに宝石の売値 +10%。|30秒ごとに道具1個を起動。追加レベルごとに4秒短縮。|レベルごとに自動発掘の間隔が3秒短縮。
レベルごとに自動発掘のコイン2倍確率が7ポイント上昇。|新発見ごとにコイン収益が永久に +1%。|未発見|発見済み|発掘隊の旗|真ちゅうの旗が土地の端にずっと飾られる。|ダイヤ {n} 個|所持済み|動きを減らす|オン|オフ|再試行
次の調査|調査完了！|初回報酬：+{n} コイン|再調査完了・発掘収益を保存|2倍！|空の羅針盤を発見！|空の羅針盤：未発見なら1回につき0.9%。この土地の120回目で確定。|セーブを読めません。元のデータは残っています。読み直してください。|保存できません。コインや所持品は変わっていません。|別のタブで更新されました。最新の進行を読み込みました。|3Dを起動できません。再試行するか土地へ戻ってください。|マウスをスプーンに重ねよう。
指でスプーンをなぞるかタップしよう。|道具にフォーカスして Enter でも掘れます。|50コインで、道具メニューから2つ目を買おう。|道具を強化し、宝石袋で宝石と売値を見よう。|才能で最初のポイントを使おう。|チュートリアルを飛ばす|チュートリアルを表示|自動発掘はこの画面を表示している間だけ進みます。|調査目標|目印のある地面を掘ろう|光る道具を交互に使おう|目印の鉱脈を順に掘ろう
岩のふたを壊して中身を掘ろう|順に各地の標本を集めよう|目印を冷却してから掘ろう|目印の浮島に錨を下ろして掘ろう|冷却剤を使う|錨を下ろす|光る道具を使おう|調査進行|ゲームガイド|目標|遊び方|操作とルール
進行と反応|発掘隊を育て、5つの土地で宝石を見つけよう。|使える道具をなぞって掘り、コインで道具を買ったり強化したりしよう。|マウスで重ねる、指でなぞるかタップ、または道具にフォーカスして Enter。道具は個別に移動して冷却されます。|掘ったコインはすぐ保存されます。発掘レベルを上げると新しい土地が開き、調査を完了すると次の調査が開きます。解放済みの土地には何度でも戻れます。|よくある質問|遊んでいない間も掘れますか？|いいえ。ぜんまいの才能とドリルはプレイ中だけ動きます。|関連ゲーム|道具をなぞって宝石を掘り、発掘隊を育てよう。
`);
add('ko',`
시작|이어하기|채굴 방법|뒤로|닫기|취소|확인|지역|탐사 의뢰|도구|보석 가방|특성
도감|동전|발굴 레벨|발굴 경험치|특성 포인트|개수|도구 {n}|해돋이 초원|붉은 흙 언덕|수정 동굴|용암 광산|하늘 유적
부드러운 풀밭 아래 첫 석영이 숨어 있어요.|따뜻한 점토에서 초록 수정이 더 많이 나와요.|판암 사이에서 푸른 수정이 자라요.|뜨거운 바위에 루비 광맥이 지나가요.|떠 있는 유적에 잃어버린 유물이 있어요.|숟가락|작은 삽|쇠삽|곡괭이|전동 드릴|석영|초록 수정
사파이어|루비|무지개 수정|하늘 나침반|발굴 가능|재사용 대기 중|발굴 레벨 {n}에 해제|이전 탐사를 완료하세요|완료|탐사 {n}|{n}장|지역 수익 ×{n}
자유 채굴|도구 구매|강화|가능한 도구 모두 강화|진화|도구 한도 도달|최대 레벨|동전이 부족합니다.|지금 가진 동전으로 강화할 도구가 없어요.|지금은 할 수 없어요.|비용: 동전 {n}개|채굴당 동전
재사용 대기|가까운 도구가 광맥 보너스를 더해요.|값비싼 보석을 더 자주 찾아요.|플레이 중 자동으로 채굴해요.|도구 레벨 {n} 필요|도구 {n}개 강화|1개 팔기|이 종류 모두 팔기|모두 팔기|보석 {n}개를 동전 {value}개에 팔까요?|보석 {n}개를 팔아 동전 {value}개를 얻었어요.|칸: {n} / 30
임시 보관: {n}개|가방이 가득 찼어요. 보석을 임시 보관했어요.|보석 확률|보석 획득 확률: {n}%|획득 시 보석 종류별 확률|도구와 지역별 확률|특성 초기화|동전 {n}개로 포인트 {points}개를 모두 돌려받을까요?|먼저 {name} 필요|재물|도구|보물 찾기
자동화|금맥|두 배 타격|연속 채굴|빠른 손|넓은 삽날|작업장|보석 감각|프리즘 눈|보석상|태엽 팔|빠른 톱니
행운의 톱니|등급마다 동전 수익 +5%.|등급마다 동전 두 배 확률 +5%p.|빠른 수동 채굴 4회마다 등급당 +5%, 최대 4단계.|등급마다 대기 시간 −3%.|등급마다 쇠삽의 인접 광맥 보너스 +10%.|등급마다 도구 강화 비용 −7%.|등급마다 보석 획득 확률 +1.2%p.|석영 확률이 줄고 희귀 보석 확률이 높아져요. 보석 확률에서 확인하세요.|등급마다 보석 판매가 +10%.|30초마다 도구 하나가 작동해요. 추가 등급마다 4초 단축.|등급마다 자동 채굴 간격 3초 단축.
등급마다 자동 채굴의 두 배 확률 +7%p.|새 발견마다 동전 수익이 영구히 1% 늘어요.|미발견|발견 완료|발굴단 깃발|영구 황동 깃발이 지역 가장자리에서 펄럭여요.|다이아몬드 {n}개|보유 중|동작 줄이기|켜짐|꺼짐|다시 시도
다음 탐사|탐사 완료!|첫 완료: 동전 +{n}개|재도전 완료 · 채굴 수익 저장됨|두 배!|하늘 나침반 발견!|하늘 나침반: 발견 전 채굴당 0.9%, 이곳에서 120번째에 확정 획득.|저장 데이터를 읽지 못했어요. 원본은 남아 있어요. 다시 읽어 보세요.|저장할 수 없어요. 동전과 아이템은 그대로예요.|다른 탭에서 진행했어요. 최신 데이터를 불러왔어요.|3D를 시작하지 못했어요. 다시 시도하거나 지역으로 돌아가세요.|마우스를 숟가락 위로 움직이세요.
손가락으로 숟가락을 훑거나 누르세요.|도구에 초점을 두고 Enter를 눌러도 돼요.|동전 50개를 캐서 도구 메뉴에서 두 번째 도구를 사세요.|도구를 강화하고 가방에서 보석과 값을 확인하세요.|특성에서 첫 포인트를 사용하세요.|튜토리얼 건너뛰기|튜토리얼 보기|자동 채굴은 이 화면이 보일 때만 작동해요.|탐사 목표|표시된 땅을 파세요|빛나는 도구를 번갈아 쓰세요|표시된 광맥을 순서대로 파세요
겉돌을 깨고 안쪽을 파세요|지역별 표본을 순서대로 모으세요|표시된 땅을 식힌 뒤 파세요|표시된 섬을 고정한 뒤 파세요|냉각제 사용|닻 내리기|빛나는 도구를 사용하세요|탐사 진행|게임 안내|목표|게임 방법|조작과 규칙
진행과 보상|발굴단을 키우고 다섯 지역에서 보석을 찾으세요.|사용 가능한 도구 위를 훑어 채굴하고 동전으로 도구를 사거나 강화하세요.|마우스를 올리거나 손가락으로 훑거나 누르세요. 키보드는 도구에 초점을 두고 Enter를 누르세요. 도구는 각각 이동하고 쉬어요.|채굴한 동전은 즉시 저장됩니다. 채굴 레벨을 올리면 새 지역이 열립니다. 탐사 의뢰를 완료하면 다음 의뢰가 열립니다. 해제한 지역은 언제든 다시 방문할 수 있습니다.|자주 묻는 질문|게임을 꺼도 채굴하나요?|아니요. 태엽 특성과 드릴은 플레이 중에만 작동해요.|관련 게임|도구를 훑어 보석을 캐고 발굴단을 키우세요.
`);
add('es',`
Jugar|Continuar|Cómo excavar|Volver|Cerrar|Cancelar|Confirmar|Tierras|Misiones|Herramientas|Bolsa|Talentos
Colección|Monedas|Nivel de excavación|Experiencia de excavación|Puntos de talento|Cantidad|Herramienta {n}|Prado del Alba|Colinas Rojas|Caverna de Cristal|Mina de Lava|Ruinas del Cielo
El césped esconde las primeras vetas de cuarzo.|La arcilla cálida guarda más gemas verdes.|Los cristales azules crecen entre la pizarra.|El rubí forma vetas en la roca caliente.|Una reliquia perdida espera en las ruinas flotantes.|Cuchara|Pala de mano|Pala de hierro|Pico|Taladro|Cuarzo|Cristal verde
Zafiro|Rubí|Cristal arcoíris|Brújula celeste|Lista|En recarga|Se abre al nivel {n}|Completa la misión anterior|Completada|Misión {n}|Capítulo {n}|Rendimiento ×{n}
Excavación libre|Comprar herramienta|Mejorar|Aplicar mejoras asequibles|Evolucionar|Límite de herramientas alcanzado|Nivel máximo|Te faltan monedas.|No puedes pagar ninguna mejora ahora.|Esta acción no está disponible.|Coste: {n} monedas|Monedas por golpe
Recarga|Las herramientas vecinas dan una bonificación de veta.|Mayor probabilidad de gemas valiosas.|Excava mientras juegas.|Requiere nivel {n} de herramienta|Herramientas mejoradas: {n}|Vender una|Vender este tipo|Vender todo|¿Vender {n} gemas por {value} monedas?|Vendiste {n} gemas por {value} monedas.|Huecos: {n} / 30
En reserva: {n}|Bolsa llena. La gema pasó a la reserva.|Probabilidades|Probabilidad de gema: {n}%|Reparto cuando sale una gema|Probabilidades por herramienta y tierra|Reiniciar talentos|¿Gastar {n} monedas y recuperar los {points} puntos?|Requiere {name}|Riqueza|Herramientas|Tesoros
Automatización|Vetas de oro|Golpe doble|Racha de excavación|Manos rápidas|Filo ancho|Taller|Olfato para gemas|Ojo prismático|Comerciante|Brazo de cuerda|Engranajes rápidos
Engranajes de suerte|+5% de monedas por nivel.|+5 puntos porcentuales de monedas dobles por nivel.|+5% por nivel cada cuatro excavaciones manuales rápidas, hasta cuatro incrementos.|−3% de recarga por nivel.|+10% por nivel a la bonificación de veta de la pala de hierro.|−7% al coste de mejorar herramientas por nivel.|+1,2 puntos porcentuales de probabilidad de gema por nivel.|Reduce la proporción de cuarzo y aumenta la de gemas raras. Consulta las probabilidades.|+10% al precio de venta por nivel.|Activa una herramienta lista cada 30 segundos, 4 segundos menos por nivel adicional.|−3 segundos entre excavaciones automáticas por nivel.
+7 puntos porcentuales de monedas dobles en excavaciones automáticas por nivel.|Cada descubrimiento da un +1% de monedas permanente.|Sin descubrir|Descubierta|Banderín de expedición|Un banderín de latón permanente ondea al borde de tus tierras.|{n} diamantes|En propiedad|Reducir movimiento|Sí|No|Reintentar
Siguiente misión|¡Misión completada!|Primera victoria: +{n} monedas|Repetición completada. Ganancias guardadas.|¡Doble!|¡Brújula celeste encontrada!|Brújula celeste: 0,9% por golpe hasta encontrarla. Garantizada en el golpe 120 en esta tierra.|No se pudo leer la partida. El original sigue intacto. Prueba otra vez.|No se pudo guardar. Tus monedas y objetos no han cambiado.|Otra pestaña actualizó la partida. Se cargó el progreso más reciente.|No se pudo iniciar el 3D. Reintenta o vuelve a Tierras.|Pasa el ratón sobre la cuchara.
Desliza el dedo sobre la cuchara o tócala.|También puedes enfocar una herramienta y pulsar Intro.|Reúne 50 monedas y compra otra herramienta.|Mejora una herramienta y abre la bolsa para ver y vender gemas.|Gasta tu primer punto en Talentos.|Saltar tutorial|Ver tutorial|La excavación automática solo funciona con esta pantalla abierta y visible.|Objetivo de la misión|Excava en la zona marcada|Alterna las herramientas iluminadas|Excava las vetas marcadas en orden
Rompe la capa y extrae el núcleo|Recoge muestras de cada tierra en orden|Enfría la zona marcada y excava|Ancla la isla marcada y excava|Usar refrigerante|Colocar ancla|Usa la herramienta iluminada|Progreso de la misión|Guía del juego|Objetivo|Cómo jugar|Controles y reglas
Progreso y recompensas|Forma una brigada y descubre gemas en cinco tierras.|Pasa sobre las herramientas listas y gasta monedas en comprar y mejorar herramientas.|Pasa el ratón, desliza o toca con el dedo, o enfoca una herramienta y pulsa Intro. Cada herramienta se mueve y recarga por separado.|Las monedas se guardan al excavar. Aumenta tu nivel de excavación para desbloquear nuevos terrenos. Completa una misión para abrir la siguiente. Puedes volver a cualquier terreno desbloqueado.|Preguntas frecuentes|¿Excavan mientras no juego?|No. Los talentos automáticos y los taladros funcionan durante la partida.|Juegos relacionados|Desliza sobre las herramientas, encuentra gemas y amplía tu brigada.
`);
add('pt-BR',`
Jogar|Continuar|Como escavar|Voltar|Fechar|Cancelar|Confirmar|Terras|Missões|Ferramentas|Bolsa|Talentos
Coleção|Moedas|Nível de escavação|Experiência de escavação|Pontos de talento|Quantidade|Ferramenta {n}|Prado da Aurora|Colinas de Argila|Caverna de Cristal|Mina de Lava|Ruínas Celestes
A grama macia esconde os primeiros veios de quartzo.|A argila quente guarda mais gemas verdes.|Cristais azuis crescem entre as placas de ardósia.|Veios de rubi cortam a rocha quente.|Uma relíquia perdida espera nas ruínas flutuantes.|Colher|Pazinha|Pá de ferro|Picareta|Furadeira|Quartzo|Cristal verde
Safira|Rubi|Cristal arco-íris|Bússola celeste|Pronta|Recarregando|Libera no nível {n}|Conclua a missão anterior|Concluída|Missão {n}|Capítulo {n}|Rendimento ×{n}
Escavação livre|Comprar ferramenta|Melhorar|Aplicar melhorias acessíveis|Evoluir|Limite de ferramentas atingido|Nível máximo|Faltam moedas.|Não há melhorias que você possa pagar agora.|Esta ação está indisponível.|Custo: {n} moedas|Moedas por golpe
Recarga|Ferramentas vizinhas dão bônus de veio.|Mais chance de achar gemas valiosas.|Escava enquanto você joga.|Requer nível {n} da ferramenta|Ferramentas melhoradas: {n}|Vender uma|Vender este tipo|Vender tudo|Vender {n} gemas por {value} moedas?|Você vendeu {n} gemas por {value} moedas.|Espaços: {n} / 30
Na reserva: {n}|Bolsa cheia. A gema foi para a reserva.|Chances de gemas|Chance de gema: {n}%|Distribuição ao encontrar uma gema|Chances por ferramenta e terra|Redefinir talentos|Gastar {n} moedas para recuperar todos os {points} pontos?|Requer {name}|Riqueza|Ferramentas|Tesouros
Automação|Veios de ouro|Golpe duplo|Escavação em série|Mãos rápidas|Lâmina larga|Oficina|Faro de gemas|Olho prismático|Mercador|Braço de corda|Engrenagens rápidas
Engrenagens da sorte|+5% de moedas por nível.|+5 pontos percentuais de chance de moedas em dobro por nível.|+5% por nível a cada quatro escavações manuais rápidas, até quatro incrementos.|−3% no tempo de recarga por nível.|+10% por nível ao bônus de veio da pá de ferro.|−7% no custo de melhorar ferramentas por nível.|+1,2 ponto percentual de chance de gema por nível.|Diminui a proporção de quartzo e aumenta a de gemas raras. Confira as chances de gemas.|+10% no preço de venda de gemas por nível.|Ativa uma ferramenta pronta a cada 30 segundos, menos 4 segundos por nível extra.|−3 segundos entre escavações automáticas por nível.
+7 pontos percentuais de chance de dobro na escavação automática por nível.|Cada descoberta rende +1% de moedas para sempre.|Não descoberta|Descoberta|Bandeira de expedição|Uma bandeira permanente de latão tremula na borda das suas terras.|{n} diamantes|Adquirida|Reduzir movimento|Ligado|Desligado|Tentar novamente
Próxima missão|Missão concluída!|Primeira conclusão: +{n} moedas|Repetição concluída. Ganhos salvos.|Dobro!|Bússola celeste encontrada!|Bússola celeste: 0,9% por golpe até encontrá-la. Garantida no 120º golpe aqui.|Não foi possível ler o jogo salvo. O original foi preservado. Tente ler de novo.|Não foi possível salvar. Suas moedas e itens não mudaram.|Outra aba atualizou o jogo. O progresso mais recente foi carregado.|Não foi possível iniciar o 3D. Tente novamente ou volte a Terras.|Passe o mouse sobre a colher.
Deslize o dedo sobre a colher ou toque nela.|Você também pode focar uma ferramenta e apertar Enter.|Junte 50 moedas e compre outra ferramenta.|Melhore uma ferramenta e abra a bolsa para ver e vender gemas.|Use o primeiro ponto em Talentos.|Pular tutorial|Mostrar tutorial|A escavação automática só funciona com esta tela aberta e visível.|Objetivo da missão|Escave o ponto marcado|Alterne as ferramentas destacadas|Escave os veios marcados em ordem
Quebre a crosta e retire o núcleo|Colete amostras de cada terra na ordem|Resfrie o ponto marcado e escave|Ancore a ilha marcada e escave|Usar refrigerante|Lançar âncora|Use a ferramenta destacada|Progresso da missão|Guia do jogo|Objetivo|Como jogar|Controles e regras
Progresso e recompensas|Monte sua equipe e descubra gemas em cinco terras.|Passe sobre ferramentas prontas para escavar e gaste moedas em compras e melhorias.|Passe o mouse, deslize ou toque com o dedo, ou foque uma ferramenta e aperte Enter. Cada ferramenta muda de lugar e recarrega separadamente.|As moedas são salvas ao escavar. Aumente seu nível de escavação para liberar novos terrenos. Conclua uma missão para abrir a próxima. Você pode voltar a qualquer terreno liberado.|Perguntas frequentes|As ferramentas escavam enquanto estou fora?|Não. Talentos automáticos e furadeiras só funcionam durante o jogo.|Jogos relacionados|Passe sobre as ferramentas, encontre gemas e cresça sua equipe.
`);
add('fr',`
Jouer|Continuer|Comment creuser|Retour|Fermer|Annuler|Confirmer|Terrains|Missions|Outils|Sac|Talents
Collection|Pièces|Niveau de fouille|Expérience de fouille|Points de talent|Quantité|Outil {n}|Prairie de l’Aube|Collines rouges|Caverne de cristal|Mine de lave|Ruines célestes
Le gazon cache les premiers filons de quartz.|L’argile chaude contient plus de gemmes vertes.|Des cristaux bleus poussent entre les plaques d’ardoise.|Des veines de rubis traversent la roche chaude.|Une relique perdue attend dans les ruines flottantes.|Cuillère|Petite pelle|Pelle en fer|Pioche|Foreuse|Quartz|Cristal vert
Saphir|Rubis|Cristal arc-en-ciel|Boussole céleste|Prêt|En recharge|Se débloque au niveau {n}|Terminez la mission précédente|Terminée|Mission {n}|Chapitre {n}|Rendement ×{n}
Fouille libre|Acheter un outil|Améliorer|Améliorer les outils abordables|Faire évoluer|Limite d’outils atteinte|Niveau maximal|Il vous manque des pièces.|Aucune amélioration à votre portée pour le moment.|Action indisponible.|Coût : {n} pièces|Pièces par coup
Recharge|Les outils voisins donnent un bonus de filon.|Plus de chances de trouver des gemmes de valeur.|Creuse pendant que vous jouez.|Outil de niveau {n} requis|Outils améliorés : {n}|Vendre une gemme|Vendre ce type|Tout vendre|Vendre {n} gemmes pour {value} pièces ?|{n} gemmes vendues pour {value} pièces.|Places : {n} / 30
En réserve : {n}|Sac plein. La gemme a rejoint la réserve.|Chances de gemmes|Chance de gemme : {n} %|Répartition lorsqu’une gemme apparaît|Chances par outil et par terrain|Réinitialiser les talents|Dépenser {n} pièces et récupérer les {points} points ?|Nécessite {name}|Fortune|Outils|Trésors
Automatisation|Filons d’or|Coup double|Fouilles en série|Main rapide|Lame large|Atelier|Instinct des gemmes|Œil prismatique|Négociant|Bras mécanique|Engrenages rapides
Engrenages chanceux|+5 % de pièces par niveau.|+5 points de probabilité de pièces doubles par niveau.|+5 % par niveau tous les quatre coups manuels rapides, quatre paliers maximum.|−3 % de recharge par niveau.|+10 % par niveau au bonus de filon de la pelle en fer.|−7 % au coût d’amélioration par niveau.|+1,2 point de probabilité de trouver une gemme par niveau.|Réduit la part du quartz et augmente celle des gemmes rares. Consultez les chances de gemmes.|+10 % au prix de vente des gemmes par niveau.|Active un outil prêt toutes les 30 secondes, 4 secondes de moins par niveau supplémentaire.|−3 secondes entre les fouilles automatiques par niveau.
+7 points de probabilité de pièces doubles en fouille automatique par niveau.|Chaque découverte ajoute définitivement +1 % de pièces.|Inconnue|Découverte|Fanion d’expédition|Un fanion permanent en laiton flotte au bord de vos terrains.|{n} diamants|Acquis|Réduire les animations|Oui|Non|Réessayer
Mission suivante|Mission terminée !|Première réussite : +{n} pièces|Mission rejouée. Gains sauvegardés.|Double !|Boussole céleste trouvée !|Boussole céleste : 0,9 % par coup jusqu’à sa découverte, garantie au 120e coup ici.|Impossible de lire la sauvegarde. L’original est intact. Relancez la lecture.|Échec de la sauvegarde. Vos pièces et objets n’ont pas changé.|Un autre onglet a modifié la partie. La progression la plus récente a été chargée.|La 3D n’a pas démarré. Réessayez ou revenez aux terrains.|Passez la souris sur la cuillère.
Glissez le doigt sur la cuillère ou touchez-la.|Vous pouvez aussi sélectionner un outil et appuyer sur Entrée.|Ramassez 50 pièces et achetez un deuxième outil.|Améliorez un outil, puis ouvrez le sac pour voir et vendre des gemmes.|Dépensez votre premier point de talent.|Passer le tutoriel|Afficher le tutoriel|Les outils automatiques ne creusent que quand cet écran est ouvert et visible.|Objectif de la mission|Creusez la zone marquée|Alternez les outils en surbrillance|Creusez les filons marqués dans l’ordre
Brisez la croûte et extrayez le cœur|Prélevez les échantillons dans l’ordre|Refroidissez la zone marquée avant de creuser|Ancrez l’île marquée avant de creuser|Utiliser le liquide de refroidissement|Jeter l’ancre|Utilisez l’outil en surbrillance|Progression de la mission|Guide du jeu|Objectif|Comment jouer|Commandes et règles
Progression et récompenses|Formez votre brigade et découvrez des gemmes sur cinq terrains.|Survolez les outils prêts à creuser, puis dépensez des pièces pour acheter et améliorer des outils.|Survolez à la souris, glissez ou touchez du doigt, ou sélectionnez un outil et appuyez sur Entrée. Chaque outil se déplace et se recharge séparément.|Les pièces sont sauvegardées dès la fouille. Augmentez votre niveau de fouille pour débloquer de nouveaux terrains. Terminez une mission pour débloquer la suivante. Vous pouvez revenir sur tout terrain déjà ouvert.|Questions fréquentes|Les outils creusent-ils en mon absence ?|Non. Les talents d’automatisation et les foreuses fonctionnent pendant la partie.|Jeux similaires|Survolez les outils, déterrez des gemmes et développez votre brigade.
`);
add('de',`
Spielen|Fortsetzen|So gräbst du|Zurück|Schließen|Abbrechen|Bestätigen|Gebiete|Aufträge|Werkzeuge|Beutel|Talente
Sammlung|Münzen|Grabstufe|Graberfahrung|Talentpunkte|Anzahl|Werkzeug {n}|Morgenwiese|Rote Lehmhügel|Kristallhöhle|Lavamiene|Himmelsruinen
Unter der weichen Grasnarbe liegt Quarz.|Im warmen Lehm finden sich mehr grüne Kristalle.|Blaue Kristalle wachsen zwischen Schieferplatten.|Rubinadern ziehen sich durch das heiße Gestein.|In den schwebenden Ruinen wartet ein verlorenes Relikt.|Löffel|Handschaufel|Eisenschaufel|Spitzhacke|Bohrer|Quarz|Grüner Kristall
Saphir|Rubin|Regenbogenkristall|Himmelskompass|Bereit|Lädt auf|Ab Grabstufe {n}|Schließe den vorigen Auftrag ab|Abgeschlossen|Auftrag {n}|Kapitel {n}|Ertrag ×{n}
Freies Graben|Werkzeug kaufen|Verbessern|Bezahlbare Verbesserungen anwenden|Weiterentwickeln|Werkzeuglimit erreicht|Höchste Stufe|Du brauchst mehr Münzen.|Für deine Münzen ist gerade keine Verbesserung verfügbar.|Diese Aktion ist nicht verfügbar.|Kosten: {n} Münzen|Münzen pro Schlag
Abklingzeit|Benachbarte Werkzeuge geben einen Aderbonus.|Mehr Chancen auf wertvolle Edelsteine.|Gräbt, während du spielst.|Werkzeugstufe {n} nötig|Verbesserte Werkzeuge: {n}|Einen verkaufen|Diese Sorte verkaufen|Alles verkaufen|{n} Edelsteine für {value} Münzen verkaufen?|{n} Edelsteine für {value} Münzen verkauft.|Plätze: {n} / 30
In Reserve: {n}|Beutel voll. Der Edelstein liegt in der Reserve.|Edelsteinchancen|Edelsteinchance: {n} %|Verteilung bei einem Fund|Chancen je Werkzeug und Gebiet|Talente zurücksetzen|{n} Münzen ausgeben und alle {points} Punkte zurückholen?|Benötigt {name}|Reichtum|Werkzeuge|Schatzsuche
Automatik|Goldadern|Doppelschlag|Grabserie|Schnelle Hände|Breite Klinge|Werkstatt|Edelsteingespür|Prismenblick|Edelsteinhändler|Uhrwerkarm|Schnelle Zahnräder
Glückszahnräder|+5 % Münzertrag je Rang.|+5 Prozentpunkte Chance auf doppelte Münzen je Rang.|+5 % je Rang pro vier schnelle manuelle Schläge, bis zu vier Stufen.|−3 % Abklingzeit je Rang.|+10 % zum Aderbonus der Eisenschaufel je Rang.|−7 % Werkzeugkosten beim Verbessern je Rang.|+1,2 Prozentpunkte Edelsteinchance je Rang.|Verringert den Quarzanteil und erhöht den Anteil seltener Steine. Siehe Edelsteinchancen.|+10 % Verkaufspreis je Rang.|Startet alle 30 Sekunden ein freies Werkzeug, 4 Sekunden kürzer je weiterem Rang.|−3 Sekunden zwischen automatischen Schlägen je Rang.
+7 Prozentpunkte Doppelchance bei automatischen Schlägen je Rang.|Jede Entdeckung erhöht den Münzertrag dauerhaft um 1 %.|Unentdeckt|Entdeckt|Expeditionswimpel|Ein dauerhafter Messingwimpel weht am Rand deiner Gebiete.|{n} Diamanten|In Besitz|Bewegung reduzieren|An|Aus|Erneut versuchen
Nächster Auftrag|Auftrag geschafft!|Erster Abschluss: +{n} Münzen|Wiederholt. Erträge gespeichert.|Doppelt!|Himmelskompass gefunden!|Himmelskompass: 0,9 % pro Schlag bis zum Fund, spätestens beim 120. Schlag hier.|Spielstand konnte nicht gelesen werden. Das Original bleibt erhalten. Versuche erneut zu laden.|Speichern fehlgeschlagen. Münzen und Gegenstände bleiben unverändert.|Ein anderer Tab hat das Spiel aktualisiert. Der neueste Stand wurde geladen.|3D konnte nicht starten. Versuche es erneut oder kehre zu den Gebieten zurück.|Bewege die Maus über den Löffel.
Streiche mit dem Finger über den Löffel oder tippe ihn an.|Du kannst ein Werkzeug fokussieren und Enter drücken.|Sammle 50 Münzen und kaufe ein zweites Werkzeug.|Verbessere ein Werkzeug. Im Beutel kannst du Edelsteine sehen und verkaufen.|Vergib deinen ersten Punkt unter Talente.|Einführung überspringen|Einführung anzeigen|Automatisches Graben läuft nur, solange dieser Bildschirm offen und sichtbar ist.|Auftragsziel|Grabe auf dem markierten Feld|Wechsle zwischen den leuchtenden Werkzeugen|Grabe die markierten Adern der Reihe nach
Brich die Kruste und hole den Kern|Sammle die Proben der Gebiete der Reihe nach|Kühle das markierte Feld und grabe dort|Verankere die markierte Insel und grabe dort|Kühlmittel einsetzen|Anker setzen|Nutze das leuchtende Werkzeug|Auftragsfortschritt|Spielanleitung|Ziel|So spielst du|Steuerung und Regeln
Fortschritt und Rückmeldung|Stelle deinen Grabtrupp auf und finde Edelsteine in fünf Gebieten.|Streiche über freie Werkzeuge und kaufe oder verbessere sie mit Münzen.|Bewege die Maus darüber, streiche oder tippe mit dem Finger oder fokussiere ein Werkzeug und drücke Enter. Jedes Werkzeug bewegt sich und lädt für sich auf.|Münzen werden beim Graben gespeichert. Steigere deine Grabungsstufe, um neue Gebiete freizuschalten. Schließe einen Erkundungsauftrag ab, um den nächsten Auftrag zu öffnen. Du kannst jedes freigeschaltete Gebiet erneut besuchen.|Häufige Fragen|Graben Werkzeuge in meiner Abwesenheit?|Nein. Uhrwerktalente und Bohrer arbeiten nur während des Spiels.|Ähnliche Spiele|Streiche über Werkzeuge, finde Edelsteine und baue deinen Trupp aus.
`);
add('it',`
Gioca|Continua|Come scavare|Indietro|Chiudi|Annulla|Conferma|Terre|Missioni|Attrezzi|Sacca|Talenti
Collezione|Monete|Livello di scavo|Esperienza di scavo|Punti talento|Quantità|Attrezzo {n}|Prato dell’Alba|Colline Rosse|Grotta di Cristallo|Miniera di Lava|Rovine Celesti
L’erba soffice nasconde i primi filoni di quarzo.|L’argilla calda contiene più gemme verdi.|Cristalli blu crescono tra le lastre di ardesia.|Vene di rubino attraversano la roccia calda.|Una reliquia perduta aspetta tra le rovine fluttuanti.|Cucchiaio|Paletta|Pala di ferro|Piccone|Trapano|Quarzo|Cristallo verde
Zaffiro|Rubino|Cristallo arcobaleno|Bussola celeste|Pronto|In ricarica|Si apre al livello {n}|Completa la missione precedente|Completata|Missione {n}|Capitolo {n}|Ricavo ×{n}
Scavo libero|Compra attrezzo|Potenzia|Applica i potenziamenti accessibili|Evolvi|Limite di attrezzi raggiunto|Livello massimo|Non hai abbastanza monete.|Non puoi permetterti alcun potenziamento ora.|Azione non disponibile.|Costo: {n} monete|Monete per colpo
Ricarica|Gli attrezzi vicini danno un bonus di vena.|Più probabilità di gemme preziose.|Scava mentre giochi.|Richiede un attrezzo al livello {n}|Attrezzi potenziati: {n}|Vendi una gemma|Vendi questo tipo|Vendi tutto|Vendere {n} gemme per {value} monete?|Hai venduto {n} gemme per {value} monete.|Spazi: {n} / 30
In riserva: {n}|Sacca piena. La gemma è in riserva.|Probabilità gemme|Probabilità di gemma: {n}%|Distribuzione dopo un ritrovamento|Probabilità per attrezzo e terra|Reimposta talenti|Spendere {n} monete e recuperare tutti i {points} punti?|Richiede {name}|Ricchezza|Attrezzi|Tesori
Automazione|Vene d’oro|Colpo doppio|Serie di scavi|Mani veloci|Lama larga|Officina|Fiuto per gemme|Occhio prismatico|Mercante|Braccio a molla|Ingranaggi rapidi
Ingranaggi fortunati|+5% di monete per livello.|+5 punti percentuali di probabilità di monete doppie per livello.|+5% per livello ogni quattro scavi manuali rapidi, fino a quattro incrementi.|−3% alla ricarica per livello.|+10% per livello al bonus di vena della pala di ferro.|−7% al costo di potenziamento per livello.|+1,2 punti percentuali di probabilità di gemma per livello.|Riduce il quarzo e aumenta le gemme più rare. Vedi le probabilità.|+10% al prezzo di vendita delle gemme per livello.|Attiva un attrezzo pronto ogni 30 secondi, 4 in meno per livello aggiuntivo.|−3 secondi fra gli scavi automatici per livello.
+7 punti percentuali di monete doppie negli scavi automatici per livello.|Ogni scoperta aggiunge per sempre +1% di monete.|Non scoperta|Scoperta|Bandiera della spedizione|Una bandiera permanente di ottone sventola ai bordi delle tue terre.|{n} diamanti|Posseduta|Riduci movimento|Sì|No|Riprova
Missione successiva|Missione completata!|Primo completamento: +{n} monete|Ripetizione completata. Guadagni salvati.|Doppio!|Bussola celeste trovata!|Bussola celeste: 0,9% a colpo fino al ritrovamento, garantita al 120º colpo in questa terra.|Impossibile leggere il salvataggio. L’originale è intatto. Riprova a leggerlo.|Salvataggio non riuscito. Monete e oggetti non sono cambiati.|Un’altra scheda ha aggiornato il gioco. È stato caricato il progresso più recente.|Impossibile avviare il 3D. Riprova o torna alle Terre.|Passa il mouse sopra il cucchiaio.
Scorri con il dito sul cucchiaio o toccalo.|Puoi anche selezionare un attrezzo e premere Invio.|Raccogli 50 monete e compra un secondo attrezzo.|Potenzia un attrezzo e apri la sacca per vedere e vendere le gemme.|Spendi il primo punto nei Talenti.|Salta il tutorial|Mostra il tutorial|Lo scavo automatico funziona solo con questa schermata aperta e visibile.|Obiettivo della missione|Scava nel punto segnato|Alterna gli attrezzi illuminati|Scava le vene segnate in ordine
Rompi la crosta ed estrai il nucleo|Raccogli campioni di ogni terra in ordine|Raffredda il punto segnato e scava|Ancora l’isola segnata e scava|Usa refrigerante|Getta l’ancora|Usa l’attrezzo illuminato|Progresso della missione|Guida di gioco|Obiettivo|Come giocare|Comandi e regole
Progressi e ricompense|Forma una squadra e scopri gemme in cinque terre.|Passa sugli attrezzi pronti e usa le monete per comprarli e potenziarli.|Passa il mouse, scorri o tocca con un dito, oppure seleziona un attrezzo e premi Invio. Ogni attrezzo si sposta e si ricarica da solo.|Le monete vengono salvate mentre scavi. Aumenta il livello di scavo per sbloccare nuovi terreni. Completa una missione per aprire la successiva. Puoi tornare in qualsiasi terreno già sbloccato.|Domande frequenti|Gli attrezzi scavano mentre sono via?|No. I talenti automatici e i trapani funzionano durante il gioco.|Giochi simili|Passa sugli attrezzi, trova gemme e fai crescere la squadra.
`);
add('ru',`
Играть|Продолжить|Как копать|Назад|Закрыть|Отмена|Подтвердить|Земли|Задания|Инструменты|Сумка|Таланты
Коллекция|Монеты|Уровень добычи|Опыт добычи|Очки талантов|Количество|Инструмент {n}|Луг Рассвета|Рыжие холмы|Хрустальная пещера|Лавовая шахта|Небесные руины
Мягкий дёрн скрывает первые жилы кварца.|В тёплой глине больше зелёных кристаллов.|Между слоями сланца растут синие кристаллы.|Рубиновые жилы пронизывают горячий камень.|В парящих руинах ждёт потерянная реликвия.|Ложка|Совок|Железная лопата|Кирка|Бур|Кварц|Зелёный кристалл
Сапфир|Рубин|Радужный кристалл|Небесный компас|Готово|Перезарядка|Откроется на уровне {n}|Завершите предыдущее задание|Выполнено|Задание {n}|Глава {n}|Доход ×{n}
Свободная добыча|Купить инструмент|Улучшить|Применить доступные улучшения|Развить|Достигнут предел инструментов|Максимальный уровень|Не хватает монет.|Сейчас нет улучшений по средствам.|Действие недоступно.|Цена: {n} монет|Монет за удар
Перезарядка|Соседние инструменты дают бонус жилы.|Выше шанс ценных самоцветов.|Копает во время игры.|Нужен уровень инструмента {n}|Улучшено инструментов: {n}|Продать один|Продать этот вид|Продать всё|Продать {n} самоцветов за {value} монет?|Продано {n} самоцветов за {value} монет.|Ячейки: {n} / 30
В резерве: {n}|Сумка полна. Самоцвет отправлен в резерв.|Шансы самоцветов|Шанс найти самоцвет: {n}%|Распределение после находки|Шансы по инструменту и земле|Сбросить таланты|Потратить {n} монет и вернуть все очки ({points})?|Требуется «{name}»|Богатство|Инструменты|Сокровища
Автоматика|Золотые жилы|Двойной удар|Серия ударов|Ловкие руки|Широкий край|Мастерская|Чутьё на камни|Призматический глаз|Торговец камнями|Заводная рука|Быстрые шестерни
Счастливые шестерни|+5% монет за ранг.|+5 процентных пунктов к шансу двойных монет за ранг.|+5% за ранг каждые четыре быстрых ручных удара, до четырёх ступеней.|−3% времени перезарядки за ранг.|+10% к бонусу жилы железной лопаты за ранг.|−7% стоимости улучшения за ранг.|+1,2 процентного пункта к шансу самоцвета за ранг.|Кварц встречается реже, редкие камни чаще. См. шансы самоцветов.|+10% к цене продажи за ранг.|Запускает готовый инструмент каждые 30 секунд, на 4 секунды чаще за следующий ранг.|−3 секунды между автоударами за ранг.
+7 процентных пунктов к шансу удвоения при автоударе за ранг.|Каждая находка навсегда прибавляет 1% к доходу монет.|Не открыто|Открыто|Флаг экспедиции|Постоянный латунный вымпел развевается на краю ваших земель.|Алмазы: {n}|Уже есть|Уменьшить движение|Вкл.|Выкл.|Повторить
Следующее задание|Задание выполнено!|Первое выполнение: +{n} монет|Повтор завершён, доход сохранён.|Вдвое!|Найден небесный компас!|Небесный компас: 0,9% за удар до находки, гарантирован на 120-м ударе здесь.|Не удалось прочитать сохранение. Исходные данные на месте. Попробуйте ещё раз.|Сохранение не удалось. Монеты и предметы не изменились.|Игра обновлена в другой вкладке. Загружен последний прогресс.|Не удалось запустить 3D. Повторите попытку или вернитесь к землям.|Проведите мышью над ложкой.
Проведите пальцем над ложкой или коснитесь её.|Можно выбрать инструмент и нажать Enter.|Добудьте 50 монет и купите второй инструмент.|Улучшите инструмент и откройте сумку, чтобы увидеть и продать камни.|Потратьте первое очко в талантах.|Пропустить обучение|Показать обучение|Автодобыча работает, только пока этот экран открыт и виден.|Цель задания|Копайте в отмеченном месте|Чередуйте подсвеченные инструменты|Копайте отмеченные жилы по порядку
Разбейте корку и извлеките ядро|Соберите образцы земель по порядку|Охладите отмеченное место и копайте|Закрепите отмеченный остров и копайте|Применить охлаждение|Поставить якорь|Возьмите подсвеченный инструмент|Ход задания|Руководство|Цель|Как играть|Управление и правила
Прогресс и награды|Соберите артель и найдите самоцветы в пяти землях.|Проводите по готовым инструментам и тратьте монеты на покупки и улучшения.|Наведите мышь, проведите пальцем или коснитесь. С клавиатуры выберите инструмент и нажмите Enter. Каждый инструмент перемещается и перезаряжается отдельно.|Монеты сохраняются во время раскопок. Повышайте уровень добычи, чтобы открывать новые земли. Завершайте задание, чтобы открыть следующее. На открытые земли можно возвращаться.|Частые вопросы|Инструменты копают, пока меня нет?|Нет. Автоматика и буры работают только во время игры.|Похожие игры|Проводите по инструментам, добывайте самоцветы и развивайте артель.
`);
add('hi',`
खेलें|जारी रखें|खुदाई कैसे करें|वापस|बंद करें|रद्द करें|पुष्टि करें|ज़मीनें|सर्वेक्षण|औज़ार|रत्नों की थैली|प्रतिभाएँ
संग्रह|सिक्के|खुदाई स्तर|खुदाई अनुभव|प्रतिभा अंक|संख्या|औज़ार {n}|सूर्योदय का मैदान|लाल मिट्टी की पहाड़ियाँ|स्फटिक गुफ़ा|लावा खदान|आकाश के खंडहर
मुलायम घास के नीचे स्फटिक की पहली नसें हैं।|गर्म मिट्टी में हरे रत्न अधिक हैं।|स्लेट के बीच नीले स्फटिक उगते हैं।|गर्म पत्थर में माणिक की नसें हैं।|तैरते खंडहरों में एक खोई निशानी है।|चम्मच|छोटी कुदाली|लोहे का फावड़ा|गैंती|बिजली की ड्रिल|स्फटिक|हरा स्फटिक
नीलम|माणिक|इंद्रधनुषी स्फटिक|आकाशी दिशा-सूचक|तैयार|फिर से तैयार हो रहा है|स्तर {n} पर खुलेगा|पिछला सर्वेक्षण पूरा करें|पूरा हुआ|सर्वेक्षण {n}|अध्याय {n}|कमाई ×{n}
मुक्त खुदाई|औज़ार खरीदें|सुधारें|सभी सस्ते सुधार करें|रूप बदलें|औज़ारों की सीमा पूरी|अधिकतम स्तर|और सिक्के चाहिए।|अभी किसी औज़ार के सुधार के लिए पर्याप्त सिक्के नहीं हैं।|यह काम अभी नहीं हो सकता।|लागत: {n} सिक्के|हर खुदाई के सिक्के
तैयारी का समय|पास के औज़ार नस का बोनस देते हैं।|कीमती रत्न मिलने की संभावना अधिक।|खेल के दौरान अपने आप खोदता है।|औज़ार का स्तर {n} चाहिए|सुधारे गए औज़ार: {n}|एक बेचें|इस तरह के सभी बेचें|सब बेचें|{n} रत्न {value} सिक्कों में बेचें?|{n} रत्न {value} सिक्कों में बिके।|स्थान: {n} / 30
अलग रखे: {n}|थैली भरी है। रत्न अलग रख दिया गया।|रत्न की संभावनाएँ|रत्न की संभावना: {n}%|रत्न मिलने पर किस्मों का अनुपात|औज़ार और ज़मीन के हिसाब से संभावना|प्रतिभाएँ रीसेट करें|{n} सिक्के देकर सभी {points} अंक वापस लें?|पहले {name} चाहिए|धन|औज़ार|ख़ज़ाने
स्वचालन|सोने की नसें|दोहरा वार|लगातार खुदाई|तेज़ हाथ|चौड़ी धार|कार्यशाला|रत्न की पहचान|प्रिज़्म नज़र|रत्न व्यापारी|घड़ी वाला हाथ|तेज़ गियर
भाग्यशाली गियर|हर स्तर पर सिक्कों की कमाई +5%।|हर स्तर पर दुगुने सिक्कों की संभावना +5 प्रतिशत अंक।|हर चार तेज़ हाथ की खुदाइयों पर प्रति स्तर +5%, अधिकतम चार बार।|हर स्तर पर तैयारी का समय −3%।|हर स्तर पर लोहे के फावड़े का नस बोनस +10%।|हर स्तर पर सुधार की लागत −7%।|हर स्तर पर रत्न मिलने की संभावना +1.2 प्रतिशत अंक।|स्फटिक कम और दुर्लभ रत्न अधिक मिलते हैं। रत्न की संभावनाएँ देखें।|हर स्तर पर रत्न की बिक्री +10%।|हर 30 सेकंड में एक तैयार औज़ार चलता है। हर अतिरिक्त स्तर पर 4 सेकंड कम।|हर स्तर पर स्वचालित खुदाई का अंतर 3 सेकंड कम।
स्वचालित खुदाई में हर स्तर पर दुगुने सिक्कों की संभावना +7 प्रतिशत अंक।|हर नई खोज से सिक्कों की कमाई हमेशा के लिए 1% बढ़ती है।|अभी नहीं मिला|मिल गया|अभियान का झंडा|पीतल का स्थायी झंडा आपकी ज़मीनों के किनारे लहराता है।|{n} हीरे|आपके पास है|हल्की ऐनिमेशन|चालू|बंद|फिर कोशिश करें
अगला सर्वेक्षण|सर्वेक्षण पूरा!|पहली सफलता: +{n} सिक्के|दोबारा पूरा। खुदाई की कमाई सहेजी गई।|दुगुना!|आकाशी दिशा-सूचक मिला!|आकाशी दिशा-सूचक: मिलने तक हर खुदाई में 0.9%, यहाँ 120वीं खुदाई तक पक्का।|सहेजा खेल पढ़ा नहीं जा सका। मूल डेटा सुरक्षित है। दोबारा पढ़ें।|सहेजा नहीं जा सका। सिक्के और सामान नहीं बदले।|दूसरे टैब ने खेल बदला। नवीनतम प्रगति लोड हो गई।|3D शुरू नहीं हुआ। दोबारा कोशिश करें या ज़मीनों पर लौटें।|माउस चम्मच के ऊपर ले जाएँ।
उंगली चम्मच पर फेरें या उसे छुएँ।|औज़ार चुनकर Enter भी दबा सकते हैं।|50 सिक्के खोदें और दूसरा औज़ार खरीदें।|औज़ार सुधारें और रत्न देखने या बेचने के लिए थैली खोलें।|पहला अंक प्रतिभाओं में खर्च करें।|सीखना छोड़ें|फिर से सीखें|स्वचालित खुदाई केवल इस स्क्रीन के खुले और दिखने पर चलती है।|सर्वेक्षण का लक्ष्य|निशान वाली जगह खोदें|चमकते औज़ार बारी-बारी से चलाएँ|निशान वाली नसें क्रम से खोदें
परत तोड़कर भीतर का हिस्सा निकालें|हर ज़मीन का नमूना क्रम से लें|निशान वाली जगह ठंडी करके खोदें|निशान वाले द्वीप को बाँधकर खोदें|शीतलक लगाएँ|लंगर लगाएँ|चमकता औज़ार चलाएँ|सर्वेक्षण की प्रगति|खेल की जानकारी|लक्ष्य|कैसे खेलें|नियंत्रण और नियम
प्रगति और पुरस्कार|अपना दल बनाएँ और पाँच ज़मीनों में रत्न खोजें।|तैयार औज़ारों पर फेरकर खोदें और सिक्कों से उन्हें खरीदें या सुधारें।|माउस ले जाएँ, उंगली फेरें या छुएँ, या औज़ार चुनकर Enter दबाएँ। हर औज़ार अलग से जगह बदलता है और तैयार होता है।|खुदाई के दौरान सिक्के सहेजे जाते हैं। नई ज़मीन खोलने के लिए खुदाई का स्तर बढ़ाएँ। अगला सर्वेक्षण खोलने के लिए मौजूदा सर्वेक्षण पूरा करें। खुली ज़मीनों पर आप फिर जा सकते हैं।|अक्सर पूछे जाने वाले सवाल|क्या मेरे जाने पर भी खुदाई होती है?|नहीं। स्वचालित प्रतिभाएँ और ड्रिल खेल के दौरान काम करती हैं।|मिलते-जुलते खेल|औज़ारों पर उंगली फेरें, रत्न खोजें और अपना दल बढ़ाएँ।
`);
add('ar',`
ابدأ|تابع|طريقة الحفر|رجوع|إغلاق|إلغاء|تأكيد|الأراضي|مهام المسح|الأدوات|الحقيبة|المواهب
المجموعة|العملات|مستوى التنقيب|خبرة التنقيب|نقاط المواهب|العدد|الأداة {n}|مرج الشروق|تلال الطين الأحمر|كهف البلّور|منجم الحمم|أطلال السماء
يخفي العشب اللين عروق الكوارتز الأولى.|في الطين الدافئ جواهر خضراء أكثر.|تنمو البلّورات الزرقاء بين صفائح الأردواز.|تمتد عروق الياقوت الأحمر في الصخر الحار.|أثر مفقود ينتظر في الأطلال العائمة.|ملعقة|مجرفة صغيرة|مجرفة حديدية|معول|مثقاب آلي|كوارتز|بلّور أخضر
ياقوت أزرق|ياقوت أحمر|بلّور قوس قزح|بوصلة السماء|جاهزة|في فترة الانتظار|تُفتح عند المستوى {n}|أكمل المهمة السابقة|مكتملة|المهمة {n}|الفصل {n}|العائد ×{n}
حفر حر|شراء أداة|ترقية|تطبيق الترقيات المتاحة|تطوير الأداة|بلغت حد الأدوات|أقصى مستوى|تحتاج إلى عملات أكثر.|لا يمكنك تحمّل تكلفة أي ترقية الآن.|هذا الإجراء غير متاح.|التكلفة: {n} عملة|عملات لكل ضربة
فترة الانتظار|تمنح الأدوات المجاورة مكافأة العرق.|فرصة أعلى لاستخراج جواهر ثمينة.|يحفر أثناء اللعب.|يتطلب المستوى {n} للأداة|الأدوات التي رُقّيت: {n}|بيع جوهرة|بيع هذا النوع|بيع الكل|هل تبيع {n} جوهرة مقابل {value} عملة؟|بعت {n} جوهرة مقابل {value} عملة.|الخانات: {n} / 30
في الاحتياط: {n}|الحقيبة ممتلئة. نُقلت الجوهرة إلى الاحتياط.|احتمالات الجواهر|فرصة ظهور جوهرة: {n}٪|توزيع الأنواع عند ظهور جوهرة|الاحتمالات حسب الأداة والأرض|إعادة ضبط المواهب|هل تنفق {n} عملة وتسترد كل النقاط وعددها {points}؟|يتطلب {name}|الثروة|الأدوات|الكنوز
الأتمتة|عروق الذهب|ضربة مزدوجة|سلسلة الحفر|يد سريعة|نصل عريض|ورشة|حاسة الجواهر|عين المنشور|تاجر الجواهر|ذراع آلية|تروس سريعة
تروس الحظ|زيادة عائد العملات 5٪ لكل رتبة.|زيادة احتمال مضاعفة العملات 5 نقاط مئوية لكل رتبة.|زيادة 5٪ لكل رتبة بعد كل أربع حفرات يدوية سريعة، حتى أربع دفعات.|خفض فترة الانتظار 3٪ لكل رتبة.|زيادة مكافأة العرق للمجرفة الحديدية 10٪ لكل رتبة.|خفض تكلفة ترقية الأدوات 7٪ لكل رتبة.|زيادة فرصة ظهور جوهرة 1٫2 نقطة مئوية لكل رتبة.|يقلّ الكوارتز وتزداد الجواهر النادرة. راجع احتمالات الجواهر.|زيادة سعر بيع الجواهر 10٪ لكل رتبة.|تشغّل أداة جاهزة كل 30 ثانية، وأقل بأربع ثوانٍ لكل رتبة إضافية.|تقل مدة الانتظار بين الحفرات الآلية ثلاث ثوانٍ لكل رتبة.
زيادة احتمال المضاعفة في الحفر الآلي 7 نقاط مئوية لكل رتبة.|كل اكتشاف يزيد عائد العملات 1٪ بشكل دائم.|غير مكتشفة|مكتشفة|راية البعثة|راية نحاسية دائمة ترفرف على حافة أراضيك.|{n} ألماسة|مملوكة|تقليل الحركة|مفعّل|متوقف|أعد المحاولة
المهمة التالية|اكتملت المهمة!|الإنجاز الأول: +{n} عملة|اكتملت الإعادة وحُفظت عوائد الحفر.|ضعف العائد!|عثرت على بوصلة السماء!|بوصلة السماء: فرصة 0٫9٪ في كل ضربة حتى العثور عليها، ومضمونة في الضربة رقم 120 هنا.|تعذّرت قراءة الحفظ. البيانات الأصلية باقية. أعد القراءة.|تعذّر الحفظ. لم تتغير عملاتك أو أغراضك.|حدّثت علامة تبويب أخرى اللعبة. حُمّل آخر تقدّم.|تعذّر تشغيل العرض ثلاثي الأبعاد. أعد المحاولة أو ارجع إلى الأراضي.|مرّر الفأرة فوق الملعقة.
مرّر إصبعك فوق الملعقة أو المسها.|يمكنك أيضاً تحديد أداة والضغط على Enter.|اجمع 50 عملة واشترِ أداة ثانية.|رقِّ أداة وافتح الحقيبة لرؤية الجواهر وبيعها.|أنفق أول نقطة في المواهب.|تخطّي التعليم|عرض التعليم|يعمل الحفر الآلي فقط عندما تكون هذه الشاشة مفتوحة ومرئية.|هدف المهمة|احفر في البقعة المعلَّمة|بدّل بين الأدوات المضيئة|احفر العروق المعلَّمة بالترتيب
اكسر الغطاء واستخرج القلب|خذ عيّنات الأراضي بالترتيب|برّد البقعة المعلَّمة ثم احفر|ثبّت الجزيرة المعلَّمة ثم احفر|استخدم سائل التبريد|ضع المرساة|استخدم الأداة المضيئة|تقدّم المهمة|دليل اللعبة|الهدف|طريقة اللعب|التحكم والقواعد
التقدّم والمكافآت|كوّن فرقتك واكتشف الجواهر في خمس أراضٍ.|مرّر فوق الأدوات الجاهزة للحفر، وأنفق العملات لشراء الأدوات وترقيتها.|مرّر الفأرة أو حرّك إصبعك أو المس الأداة، أو حدّد أداة واضغط Enter. تتحرّك كل أداة وتستعيد جاهزيتها على حدة.|تُحفظ العملات أثناء الحفر. ارفع مستوى الحفر لفتح أراضٍ جديدة. أكمل مهمة استطلاع لفتح المهمة التالية. يمكنك العودة إلى أي أرض فتحتها.|الأسئلة الشائعة|هل تحفر الأدوات وأنا غائب؟|لا. تعمل مواهب الأتمتة والمثاقب أثناء اللعب فقط.|ألعاب مشابهة|مرّر فوق الأدوات لاستخراج الجواهر وتطوير فرقتك.
`);

const faq=[
  ['How can I find rarer gems?','Try the Crystal Cavern for sapphires or the Ember Mine for rubies. See each tool’s chances in the Gem bag.','Can I revisit an earlier land?','Yes. Open Lands to revisit any unlocked island. Tools, coins and discoveries follow you.'],
  ['怎麼找到更稀有的寶石？','到水晶洞窟找藍寶石，或到熔岩礦區找紅寶石。背包能查看各工具的機率。','能回到早先的土地嗎？','可以。從土地選擇回到任何已解鎖的島，工具、金幣與圖鑑都會保留。'],
  ['怎么找到更稀有的宝石？','到水晶洞窟找蓝宝石，或到熔岩矿区找红宝石。背包能查看各工具的概率。','能回到早先的土地吗？','可以。从土地选择返回任一已解锁的岛，工具、金币和图鉴都会保留。'],
  ['珍しい宝石はどう探しますか？','サファイアなら水晶の洞窟、ルビーなら溶岩の鉱山へ。道具ごとの確率は宝石袋で確認できます。','前の土地に戻れますか？','はい。「土地」から解放した島に戻れます。道具、コイン、図鑑は引き継がれます。'],
  ['희귀한 보석은 어떻게 찾나요?','사파이어는 수정 동굴에서, 루비는 용암 광산에서 찾아보세요. 가방에서 도구별 확률을 확인할 수 있어요.','이전 지역으로 돌아갈 수 있나요?','네. 지역에서 해제한 섬에 다시 갈 수 있어요. 도구, 동전, 도감은 유지돼요.'],
  ['¿Cómo encuentro gemas más raras?','Busca zafiros en la Caverna de Cristal y rubíes en la Mina de Lava. Consulta las probabilidades de cada herramienta en la Bolsa.','¿Puedo volver a una tierra anterior?','Sí. En Tierras puedes volver a cualquier isla abierta y conservar las herramientas, monedas y hallazgos.'],
  ['Como encontro gemas mais raras?','Procure safiras na Caverna de Cristal e rubis na Mina de Lava. Veja as chances de cada ferramenta na Bolsa.','Posso voltar a uma terra anterior?','Sim. Abra Terras para voltar a uma ilha liberada. Você mantém ferramentas, moedas e descobertas.'],
  ['Comment trouver des gemmes plus rares ?','Cherchez les saphirs dans la Caverne de cristal et les rubis dans la Mine de lave. Le Sac affiche les chances de chaque outil.','Puis-je revenir à un terrain précédent ?','Oui. Ouvrez Terrains pour retourner sur une île débloquée. Vous gardez vos outils, pièces et découvertes.'],
  ['Wie finde ich seltenere Edelsteine?','Suche Saphire in der Kristallhöhle und Rubine in der Lavamiene. Im Beutel stehen die Chancen deiner Werkzeuge.','Kann ich frühere Gebiete wieder besuchen?','Ja. Unter Gebiete kannst du jede freigeschaltete Insel besuchen. Werkzeuge, Münzen und Funde bleiben erhalten.'],
  ['Come trovo gemme più rare?','Cerca gli zaffiri nella Grotta di Cristallo e i rubini nella Miniera di Lava. Nella sacca trovi le probabilità di ciascun attrezzo.','Posso tornare in una terra precedente?','Sì. Da Terre puoi tornare su ogni isola aperta. Attrezzi, monete e scoperte si conservano.'],
  ['Как найти более редкие самоцветы?','Ищите сапфиры в Хрустальной пещере, а рубины в Лавовой шахте. В сумке указаны шансы каждого инструмента.','Можно вернуться в прежнюю землю?','Да. В списке земель выберите любой открытый остров. Инструменты, монеты и находки сохраняются.'],
  ['दुर्लभ रत्न कैसे मिलेंगे?','नीलम के लिए स्फटिक गुफ़ा और माणिक के लिए लावा खदान जाएँ। थैली में हर औज़ार की संभावना देखें।','क्या मैं पिछली ज़मीन पर लौट सकता हूँ?','हाँ। ज़मीनों की सूची से कोई भी खुला द्वीप चुनें। औज़ार, सिक्के और खोजें साथ रहेंगी।'],
  ['كيف أجد جواهر أندر؟','ابحث عن الياقوت الأزرق في كهف البلّور والأحمر في منجم الحمم. تعرض الحقيبة فرص كل أداة.','هل يمكنني العودة إلى أرض سابقة؟','نعم. افتح قائمة الأراضي للعودة إلى أي جزيرة مفتوحة. ستحتفظ بالأدوات والعملات والاكتشافات.'],
];
for(const [i,code] of LOCALES.entries()){
  const [oddsQ,oddsA,replayQ,replayA]=faq[i];
  Object.assign(WORDS[code],{oddsQ,oddsA,replayQ,replayA});
}

for(const code of LOCALES){
  const entries=crewRows[code].split('|'), base=crewRows.en.split('|');
  if(entries.length!==crewKeys.length)throw Error(code+': crew translations');
  crewKeys.forEach((key,i)=>{
    if(!entries[i]||fields(entries[i])!==fields(base[i]))throw Error(code+': '+key+' fields');
    WORDS[code][key]=entries[i];
  });
  WORDS[code].crewRules=crewRules[code];
  WORDS[code].crewTalents=crewTalents[code];
}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
// Canonical localized-route writer calls this in Node; the browser only
// consumes the data above. The existing entry file owns the shared markup.
export function renderEntry(code){
  const fs=process.getBuiltinModule('fs'),vm=process.getBuiltinModule('vm');
  const source=fs.readFileSync(new URL('./index.html',import.meta.url),'utf8');
  const context=vm.createContext({window:{}});
  for(const f of ['game-title-registry.js?wp-media=4de1d81bdd15c99a','lobby-data.js?wp-media=4de1d81bdd15c99a'])vm.runInContext(fs.readFileSync(new URL('../../src/'+f,import.meta.url),'utf8'),context,{timeout:2500});
  const id='block-dig-crew',games=context.window.WONDER_LOBBY.games;
  const title=context.window.WEIGHTPLAY_GAME_TITLES[id][code], own=games.find(g=>g.id===id);
  const route=ROUTES[code],base='/games/'+id+'/',url='https://weightplay.com/'+route+base;
  const publicMode=own.status==='playable'&&!own.internalOnly;
  const dict=WORDS[code],desc=dict.description,tags=[own.type[code],dict.freeDig,dict.bag];
  const links=[...Object.entries(ROUTES),['x-default','en']].map(([lang,slug])=>
    '<link rel="alternate" hreflang="'+lang+'" href="https://weightplay.com/'+slug+base+'">').join('\n');
  const schema=JSON.stringify({'@context':'https://schema.org','@type':'VideoGame',name:title,description:desc,url,inLanguage:code,
    genre:tags,gamePlatform:'Web browser',operatingSystem:'Web browser',playMode:'SinglePlayer',isAccessibleForFree:true,
    audience:{'@type':'PeopleAudience',audienceType:'General'},
    image:'https://weightplay.com'+base+'art/cover.webp?wp-media=3f306af43fe278bc',publisher:{'@type':'Organization',name:'WeightPlay'}}).replaceAll('<','\\u003c');
  let html=source.replace(/(<html[^>]* lang=")[^"]+("[^>]* dir=")[^"]+(")/,(_,a,b,c)=>a+code+b+(code==='ar'?'rtl':'ltr')+c)
    .replace(/<script data-wp-locale-route>[\s\S]*?<\/script>\s*/g,'')
    .replace(/<title>[^<]*<\/title>/,'<title>'+esc(title)+' | WeightPlay</title>')
    .replace(/<meta name="description" content="[^"]*"/,'<meta name="description" content="'+esc(desc)+'"')
    .replace(/<meta name="robots" content="[^"]*"/,'<meta name="robots" content="'+(publicMode?'index,follow':'noindex,nofollow,noarchive')+'"')
    .replace(/<link rel="alternate" hreflang="[^"]+" href="[^"]+"\s*\/?>\s*/g,'')
    .replace(/<link rel="canonical" href="[^"]+"\s*\/?>/,'<link rel="canonical" href="'+url+'">\n'+links)
    .replace(/(<meta property="og:title" content=")[^"]*"/,(_,a)=>a+esc(title)+'"')
    .replace(/(<meta property="og:description" content=")[^"]*"/,(_,a)=>a+esc(desc)+'"')
    .replace(/(<meta property="og:url" content=")[^"]*"/,(_,a)=>a+url+'"')
    .replace(/(<script[^>]*\bid="gameSchema"[^>]*>)[\s\S]*?<\/script>/,(_,a)=>a+schema+'</script>')
    .replace(/(<h1 id="gameTitle"[^>]*>)[^<]+/,(_,a)=>a+esc(title))
    .replace(/(<img id="cover"[^>]* alt=")[^"]+"/,(_,a)=>a+esc(title)+'"')
    .replace(/(<a id="mainReturn" href=")[^"]+"/,(_,a)=>a+'/'+route+'/'+(publicMode?'':'?preview=1')+'"')
    .replace(/(<[^>]*data-dig-copy="([^"]+)"[^>]*>)[^<]*/g,(_,a,key)=>a+esc(dict[key]))
    .replace(/(<div[^>]*data-dig-tags[^>]*>)[\s\S]*?<\/div>/,(_,a)=>a+tags.map(tag=>'<span>'+esc(tag)+'</span>').join('')+'</div>')
    .replace(/(<button id="(?:stageBack|battleBack)"[^>]*aria-label=")[^"]+"/g,(_,a)=>a+esc(dict.back)+'"')
    .replace(/(<button id="helpBtn"[^>]*aria-label=")[^"]+"/g,(_,a)=>a+esc(dict.help)+'"')
    .replace(/(<section id="arena"[^>]*aria-label=")[^"]+"/g,(_,a)=>a+esc(dict.freeDig)+'"')
    .replace(/ data-internal-only="true"/g,'')
    .replace(/<body\b/,publicMode?'<body':'<body data-internal-only="true"');
  const related=(own.relatedGameRules?.gameIds??[]).flatMap(key=>{
    const game=games.find(g=>g.id===key),name=context.window.WEIGHTPLAY_GAME_TITLES[key]?.[code];
    return game?.status==='playable'&&name?['<a data-related-id="'+key+'" href="/'+route+'/games/'+key+'/">'+esc(name)+'</a>']:[];
  });
  const relatedBlock='<div class="game-info-section game-info-related-section" aria-labelledby="relatedTitle"><h3 id="relatedTitle">'+
    esc(dict.related)+'</h3><div data-wp-guide-related-cards>'+related.join(' ')+'</div></div>';
  html=html.replace(/<div class="game-info(?:-section)?[^"]*\bgame-info-related-section\b[^"]*"[^>]*>[\s\S]*?<\/div>\s*<\/div>/,()=>relatedBlock);
  const require=process.getBuiltinModule('module').createRequire(import.meta.url);
  const {createStaticRelatedGuideNormalizer}=require('../../scripts/lib/static-guide-related-games.mjs?wp-media=4de1d81bdd15c99a');
  const root=process.getBuiltinModule('url').fileURLToPath(new URL('../..',import.meta.url));
  return createStaticRelatedGuideNormalizer(root)(html,id,route).html;
}

const spendFaq=[
 ['Should I buy a tool or upgrade one?','Buy a second tool so you can dig while the spoon cools. Upgrade a favorite to earn more per hit and reach its next evolution.'],
 ['應該增購工具，還是升級？','先買第二把，湯匙冷卻時也能挖。升級常用的工具可提高單次收益，並解鎖下一階進化。'],
 ['应该增购工具，还是升级？','先买第二把，汤匙冷却时也能挖。升级常用的工具可提高单次收益，并解锁下一阶进化。'],
 ['道具を買うか、強化するか？','2つ目を買うとスプーンの冷却中も掘れます。よく使う道具を強化すると収益が増え、進化に近づきます。'],
 ['도구를 살까요, 강화할까요?','두 번째 도구를 사면 숟가락이 쉬는 동안에도 캘 수 있어요. 자주 쓰는 도구를 강화하면 수익이 늘고 다음 진화에 가까워져요.'],
 ['¿Compro una herramienta o mejoro una?','Compra una segunda para excavar mientras se recarga la cuchara. Mejora tu favorita para ganar más por golpe y poder evolucionarla.'],
 ['Compro uma ferramenta ou melhoro uma?','Compre outra para escavar enquanto a colher recarrega. Melhore sua favorita para ganhar mais por golpe e chegar à evolução.'],
 ['Acheter ou améliorer un outil ?','Achetez un deuxième outil pour creuser pendant la recharge de la cuillère. Améliorez votre préféré pour gagner plus par coup et le faire évoluer.'],
 ['Werkzeug kaufen oder verbessern?','Mit einem zweiten Werkzeug kannst du während der Abklingzeit des Löffels weitergraben. Verbessere ein Lieblingswerkzeug für mehr Ertrag und die nächste Entwicklung.'],
 ['Compro o potenzio un attrezzo?','Compra un secondo attrezzo per scavare mentre il cucchiaio si ricarica. Potenzia il preferito per guadagnare di più per colpo e farlo evolvere.'],
 ['Купить инструмент или улучшить старый?','Второй инструмент позволит копать, пока ложка отдыхает. Улучшайте любимый инструмент для большего дохода и следующей ступени развития.'],
 ['औज़ार खरीदूँ या सुधारूँ?','दूसरा औज़ार खरीदें ताकि चम्मच तैयार होते समय भी खोद सकें। अपने पसंदीदा औज़ार को सुधारें ताकि हर वार में अधिक कमाएँ और उसका अगला रूप खोलें।'],
 ['هل أشتري أداة أم أرقّي أخرى؟','اشترِ أداة ثانية لتواصل الحفر أثناء انتظار الملعقة. رقِّ أداتك المفضلة لزيادة عائد الضربة وبلوغ تطويرها التالي.'],
];
for(const [i,code] of LOCALES.entries()) {
  const [spendQ,spendA]=spendFaq[i];
  Object.assign(WORDS[code],{spendQ,spendA});
}
export function renderGuide(code){
  const html=renderEntry(code);
  const start=html.indexOf('<section id="guideContent"');
  const end=html.indexOf('\n </div>\n <section id="stageScreen"',start);
  if(start<0||end<0)throw Error('Game guide markup is missing');
  // Search rendering supplies the platform note in the target locale.
  return html.slice(start,end).replace(/<p\b(?=[^>]*\bdata-wp-game-access=["']2\.0["'])[^>]*>[^<]*<\/p>/gi,'');
}
const lessonCopy=[
  ['Follow the spoon to its new spot and dig again.','Practice dig. Your saved coins and tools stay as they were.','Tool level'],
  ['跟到湯匙的新位置，再挖一次。','練習中；不會變更已存的金幣或工具。','工具等級'],
  ['跟到汤匙的新位置，再挖一次。','练习中；不会更改已保存的金币或工具。','工具等级'],
  ['移動したスプーンを追って、もう一度掘ろう。','練習中。保存済みのコインや道具は変わりません。','道具レベル'],
  ['숟가락이 옮겨간 자리에서 한 번 더 캐세요.','연습 중입니다. 저장된 동전과 도구는 그대로예요.','도구 레벨'],
  ['Sigue la cuchara a su nuevo sitio y excava otra vez.','Estás practicando. Tus monedas y herramientas guardadas no cambian.','Nivel de herramienta'],
  ['Siga a colher até o novo lugar e escave outra vez.','Você está praticando. Suas moedas e ferramentas salvas não mudam.','Nível da ferramenta'],
  ['Suivez la cuillère à sa nouvelle place et creusez encore.','Entraînement : vos pièces et outils sauvegardés restent intacts.','Niveau de l’outil'],
  ['Folge dem Löffel an seinen neuen Platz und grabe erneut.','Übung: Deine gespeicherten Münzen und Werkzeuge bleiben unverändert.','Werkzeugstufe'],
  ['Segui il cucchiaio nella nuova posizione e scava ancora.','Esercitazione: le monete e gli attrezzi salvati non cambiano.','Livello attrezzo'],
  ['Найдите новое место ложки и копните снова.','Это тренировка. Сохранённые монеты и инструменты не изменятся.','Уровень инструмента'],
  ['चम्मच की नई जगह पर जाएँ और फिर खोदें।','यह अभ्यास है। सहेजे सिक्के और औज़ार नहीं बदलेंगे।','औज़ार का स्तर'],
  ['اتبع الملعقة إلى مكانها الجديد واحفر مجدداً.','هذا تدريب. تبقى العملات والأدوات المحفوظة كما هي.','مستوى الأداة'],
];
for(const [i,code] of LOCALES.entries()){
  const [hintAgain,rehearsalInfo,toolLevel]=lessonCopy[i];
  Object.assign(WORDS[code],{hintAgain,rehearsalInfo,toolLevel});
}
const leaveCopy=[
  ['Leave this dig?','Keep digging','Return to the map','Leaving {name} resets this survey. Coins, gems and tool upgrades are saved.'],
  ['離開這次挖掘？','繼續挖掘','返回地圖','離開「{name}」會重置本次勘探。金幣、寶石和工具升級已儲存。'],
  ['离开这次挖掘？','继续挖掘','返回地图','离开“{name}”会重置本次勘探。金币、宝石和工具升级已保存。'],
  ['発掘を中断しますか？','発掘を続ける','地図に戻る','「{name}」を離れると今回の調査がリセットされます。コイン、宝石、道具の強化は保存済みです。'],
  ['이번 채굴을 나갈까요?','계속 채굴','지도로 돌아가기','{name}에서 나가면 이번 탐사가 초기화돼요. 동전, 보석, 도구 강화는 저장돼요.'],
  ['¿Dejar la excavación?','Seguir excavando','Volver al mapa','Salir de {name} reinicia esta misión. Tus monedas, gemas y mejoras se guardan.'],
  ['Sair desta escavação?','Continuar escavando','Voltar ao mapa','Sair de {name} reinicia esta missão. Moedas, gemas e melhorias ficam salvas.'],
  ['Quitter la fouille ?','Continuer à creuser','Revenir à la carte','Quitter {name} réinitialise cette mission. Les pièces, gemmes et améliorations sont sauvegardées.'],
  ['Diese Grabung verlassen?','Weitergraben','Zurück zur Karte','Wenn du {name} verlässt, wird der Auftrag zurückgesetzt. Münzen, Edelsteine und Verbesserungen bleiben erhalten.'],
  ['Lasciare lo scavo?','Continua a scavare','Torna alla mappa','Lasciare {name} azzera la missione. Monete, gemme e potenziamenti sono salvati.'],
  ['Покинуть раскопки?','Продолжить добычу','Вернуться на карту','При выходе из задания «{name}» его ход сбросится. Монеты, самоцветы и улучшения сохранятся.'],
  ['यह खुदाई छोड़ें?','खुदाई जारी रखें','नक्शे पर लौटें','{name} छोड़ने से इस सर्वेक्षण की प्रगति रीसेट होगी। सिक्के, रत्न और सुधार सहेजे गए हैं।'],
  ['أتغادر الحفر؟','واصل الحفر','العودة إلى الخريطة','مغادرة {name} تعيد بدء المهمة. تبقى العملات والجواهر وترقيات الأدوات محفوظة.'],
];
for(const [i,code] of LOCALES.entries()){
  const [leaveTitle,leaveStay,leaveExit,leaveText]=leaveCopy[i];
  Object.assign(WORDS[code],{leaveTitle,leaveStay,leaveExit,leaveText});
}
