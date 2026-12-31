// BEGIN generated from src/lobby-data.js?wp-media=2d6c0e799bda3827 audiences.tabletopGameIds; run scripts/sync-tabletop-classification.mjs?wp-media=b72011ecbc28dcec
if (!window.__weightPlayTabletopGameIds) window.__weightPlayTabletopGameIds = new Set(["klondike-solitaire","spider-solitaire","freecell-solitaire","pyramid-solitaire","tripeaks-solitaire","golf-solitaire","yukon-solitaire","hearts","spades","gin-rummy","crazy-eights","cribbage","go-fish","war","speed","old-maid","casino","checkers","tic-tac-toe","peg-solitaire","reversi","four-in-a-row","chess","mahjong-solitaire","hearthloop","perchweave","harbor-stacks"]);
// END generated tabletop classification
// BEGIN generated from src/lobby-data.js?wp-media=2d6c0e799bda3827 audiences.castleBlockRewardExcludedGameIds; run scripts/sync-tabletop-classification.mjs?wp-media=b72011ecbc28dcec
if (!window.__weightPlayCastleBlockRewardExcludedGameIds) window.__weightPlayCastleBlockRewardExcludedGameIds = new Set(["animal-crownfall"]);
// END generated Castle Block reward exclusions
(function(){
"use strict";
if(window.WeightPlayCastle?.builderVersion===13)return;
const STORE="weightplayCastleV1",BUILD="weightplayBlockWorldBuilderV3",PREVIOUSBUILD="weightplayBlockWorldBuilderV2",OLDERBUILD="weightplayBlockWorldBuilderV1",LEGACYBUILD="weightplayCastleBuilderV1",DAILY="weightplayDailyReward";
// Every writer of STORE and BUILD, including the analytics fallback, uses this lock.
let castleJournalCache=null;
window.addEventListener("storage",event=>{
 if(event.key===null||event.key?.startsWith("weightplayCastleReceiptV1:")||event.key?.startsWith("weightplayCastleObservationV1:"))castleJournalCache=null;
});
// Receipts are immutable per identity. Keeping them after folding prevents a
// construction rollback or an older STORE write from deleting a reward.
// Receipts are immutable per identity. Keeping them after folding prevents a
// construction rollback or an older STORE write from deleting a reward.
// Receipts are immutable per identity. Keeping them after folding prevents a
// construction rollback or an older STORE write from deleting a reward.
// Receipts are immutable per identity. Keeping them after folding prevents a
// construction rollback or an older STORE write from deleting a reward.
function castleJournal(){
 const receipt="weightplayCastleReceiptV1:",observation="weightplayCastleObservationV1:";
 const valid=(g,c)=>typeof g==="string"&&typeof c==="string"&&/^[a-z0-9][a-z0-9-]{0,63}$/i.test(g)&&/^[a-z0-9][a-z0-9._-]{0,63}$/i.test(c);
 const observedLegacy=new Set(["animal-bus-jam","animal-folded-field","animal-skybridge-rivals","shadow-wolf"]);
 const legacy=new Set(["animal-bus-jam","animal-carnival-claw","animal-dawn-shutters","animal-echo-orchard","animal-folded-field","animal-skybridge-rivals","shadow-wolf"]);
 function scan(fresh=false){
  const length=localStorage.length;
  if(!Number.isSafeInteger(length)||length<0)throw Error("invalid storage");
  if(!fresh&&castleJournalCache?.length===length)return castleJournalCache;
  castleJournalCache=null;
  const receipts=new Map(),observed=new Map();
  for(let i=0;i<length;i++){
   const key=localStorage.key(i);
   if(key==null)throw Error("storage changed");
   const prefix=key.startsWith(receipt)?receipt:key.startsWith(observation)?observation:null;
   if(!prefix)continue;
   const [g,c,stampKey,token,...extra]=key.slice(prefix.length).split(":");
   const stamp=Number(localStorage.getItem(key));
   if(extra.length||!valid(g,c)||!Number.isSafeInteger(stamp)||stamp<=0||
      ((stampKey!==undefined||token!==undefined)&&(!token||!/^[a-z0-9]+$/.test(token)||Number(stampKey)!==stamp)))throw Error("invalid receipt");
   const list=prefix===receipt?receipts:observed,id=g+":"+c,prior=list.get(id);
   if(!prior||stamp<prior[2]||(stamp===prior[2]&&key<prior[3]))list.set(id,[g,c,stamp,key]);
  }
  if(localStorage.length!==length)throw Error("storage changed");
  const sort=items=>[...items.values()].sort((a,b)=>a[2]-b[2]||a[3].localeCompare(b[3],"en"));
  return castleJournalCache={length,receipts:sort(receipts),observed:sort(observed)};
 }
 function entries(prefix){const data=scan();return prefix===receipt?data.receipts:data.observed}
 function write(prefix,g,c){
  if(!valid(g,c))throw Error("invalid receipt");
  const find=()=>entries(prefix).find(([a,b])=>a===g&&b===c);
  if(find())return false;
  const journal=scan(true);
  const latest=[...journal.receipts,...journal.observed].reduce((n,item)=>Math.max(n,item[2]),0);
  const stamp=Math.max(Date.now(),latest+1),token=Math.random().toString(36).slice(2)+Math.random().toString(36).slice(2);
  if(!Number.isSafeInteger(stamp)||stamp<=0||!token)throw Error("invalid receipt");
  const key=prefix+g+":"+c+":"+stamp+":"+token;
  try{localStorage.setItem(key,String(stamp))}catch(error){if(localStorage.getItem(key)!==String(stamp))throw error}finally{castleJournalCache=null}
  if(localStorage.getItem(key)!==String(stamp))throw Error("unconfirmed receipt");
  return find()?.[3]===key;
 }
 function merge(s,fresh=false){
  const {receipts,observed}=scan(fresh);
  const result={...s,completions:{...s.completions},badges:[...s.badges],legacyClearObservations:{...s.legacyClearObservations}};
  const seen=new Map();
  for(const [g,c] of Object.entries(result.legacyClearObservations))seen.set(g,new Set([c]));
  for(const [g,c] of observed){
   if(seen.has(g))continue;
   seen.set(g,new Set([c]));result.legacyClearObservations[g]=c;
  }
  const times=new Map(receipts.map(([g,c,stamp])=>[g+":"+c,stamp]));
  const byGame=new Map();
  for(const [g,c] of receipts){if(!byGame.has(g))byGame.set(g,[]);byGame.get(g).push(c)}
  const add=(g,c)=>{
   const key=g+":"+c;
   if(Object.hasOwn(result.completions,key))return;
   result.completions[key]=times.get(key);
   if(!result.badges.includes(g))result.badges.push(g);
   result.ownedBlocks++;result.castleMaterials++;
   if(!Number.isSafeInteger(result.ownedBlocks)||!Number.isSafeInteger(result.castleMaterials))throw Error("invalid balance");
  };
  for(const [g,ids] of byGame){
   if(!legacy.has(g.toLowerCase())){for(const c of ids)add(g,c);continue}
   const generic=g+":first-completion",prefix=g+":stage-";
   const oldGeneric=Object.hasOwn(s.completions,generic);
   const oldStages=Object.keys(s.completions).some(key=>key.startsWith(prefix));
   const stages=ids.filter(c=>/^stage-[1-9][0-9]*$/.test(c));
   const hasGeneric=oldGeneric||(!oldStages&&ids.includes("first-completion"));
   if(hasGeneric&&!oldGeneric)add(g,"first-completion");
   let ignored=seen.get(g);
   if(observedLegacy.has(g.toLowerCase())&&hasGeneric&&!ignored&&stages.some(c=>!Object.hasOwn(s.completions,g+":"+c))){
    const first=stages.find(c=>!Object.hasOwn(s.completions,g+":"+c));
    ignored=new Set([first]);seen.set(g,ignored);result.legacyClearObservations[g]=first;
   }
   for(const c of ids){
    if(c==="first-completion")continue;
    if(ignored?.has(c))continue;
    add(g,c);
   }
  }
  if(!Object.keys(result.legacyClearObservations).length)delete result.legacyClearObservations;
  return result;
 }
 function settle(base,g,c,observeOnly=false){
  const s=merge(base,true),key=g+":"+c;
  if(Object.hasOwn(s.completions,key))return{credited:false,reason:"already-claimed",store:s};
  if(legacy.has(g.toLowerCase())){
   const generic=g+":first-completion",prefix=g+":stage-";
   if(c==="first-completion"&&Object.keys(s.completions).some(id=>id.startsWith(prefix)))
    return{credited:false,reason:"ambiguous-legacy-completion",store:s};
   if(/^stage-[1-9][0-9]*$/.test(c)&&Object.hasOwn(s.completions,generic)){
    const previous=s.legacyClearObservations?.[g];
    if(observedLegacy.has(g.toLowerCase())&&!previous&&observeOnly){
     write(observation,g,c);
     return{credited:false,reason:"legacy-clear-observed",store:merge(s)};
    }
    if(observedLegacy.has(g.toLowerCase())&&previous===c)
     return{credited:false,reason:"legacy-clear-observed",store:s};
   }
  }
  if(observeOnly)return{credited:false,reason:"observation-only",store:s};
  const written=write(receipt,g,c);
  if(!written)return{credited:false,reason:"already-claimed",store:merge(s)};
  const after=merge(s);
  if(!Object.hasOwn(after.completions,key))return{credited:false,reason:"legacy-clear-observed",store:after};
  return{credited:true,amount:1,currency:"castle-block",store:after};
 }
 return {merge,settle};
}
function withCastleLock(action){
 if(!globalThis.navigator?.locks?.request)return Promise.reject(Error("WEB_LOCKS_REQUIRED"));
 return navigator.locks.request("weightplay-castle-v1",()=>{castleJournalCache=null;return action()});
}
// Notice claims are serialized separately so synchronous game APIs remain usable.
const scheduleCastleNotice=window.__weightPlayScheduleCastleNotice ||= (g,c,notify)=>{
 const pending=window.__weightPlayCastleQueuedNotices ||= new Map();
 const entry={dismissed:false},list=pending.get(g)||new Set();
 list.add(entry);pending.set(g,list);
 const finish=()=>{list.delete(entry);if(!list.size)pending.delete(g)};
 if(!globalThis.navigator?.locks?.request){finish();return}
 void navigator.locks.request("weightplay-castle-v1",()=>{
  const key="weightplayCastleNoticesV1",id=g+":"+c;
  const saved=JSON.parse(localStorage.getItem(key)||"{}");
  if(!saved||typeof saved!=="object"||Array.isArray(saved)||Object.hasOwn(saved,id))return;
  saved[id]=true;
  const raw=JSON.stringify(saved);localStorage.setItem(key,raw);
  if(localStorage.getItem(key)!==raw)return;
  notify(entry.dismissed);
 }).catch(()=>{}).finally(finish);
};
function lockedCastleAction(action,failure){
 return async(...args)=>{try{return await withCastleLock(()=>action(...args))}catch{return{...failure,reason:"storage-unavailable"}}};
}
const REWARD=1,LEGACY=5,BOARD=11,MAXY=16,MAXBLOCKS=2048,FOV=.88;
const worldLevels=[{required:0,radius:6},{required:12,radius:7},{required:36,radius:8},{required:80,radius:9},{required:150,radius:10},{required:260,radius:11}];
const materials=[
{id:"stone",level:1,color:0xb9aa91,pattern:"brick"},{id:"wood",level:1,color:0x9a6136,pattern:"wood"},{id:"roof",level:1,color:0x247b78,pattern:"roof"},{id:"glass",level:1,color:0x74d8e6,pattern:"glass"},
{id:"brick",level:2,color:0xc57350,pattern:"brick"},{id:"leaf",level:2,color:0x478b67,pattern:"leaf"},{id:"sand",level:2,color:0xe6ca85,pattern:"grain"},{id:"granite",level:2,color:0x8d8b90,pattern:"grain"},
{id:"gold",level:3,color:0xe4b957,pattern:"metal"},{id:"marble",level:3,color:0xe8e1d6,pattern:"vein"},{id:"obsidian",level:3,color:0x413457,pattern:"rune"},{id:"ice",level:3,color:0xb8edfa,pattern:"vein"},
{id:"crystal",level:4,color:0xbfa7f0,pattern:"facet"},{id:"copper",level:4,color:0xb97554,pattern:"metal"},{id:"moss",level:4,color:0x687e4e,pattern:"moss"},{id:"lava",level:4,color:0x63382b,pattern:"lava"},
{id:"aurora",level:5,color:0x529c96,pattern:"aurora"},{id:"star",level:5,color:0x356285,pattern:"star"},{id:"void",level:5,color:0x3d305c,pattern:"void"},{id:"pearl",level:5,color:0xe1cddb,pattern:"pearl"},
{id:"galaxy",level:6,color:0x30375e,pattern:"galaxy"},{id:"prism",level:6,color:0xa0d7d2,pattern:"prism"},{id:"solar",level:6,color:0xe5973d,pattern:"solar"},{id:"ancient",level:6,color:0x69867b,pattern:"ancient"}
];
function worldLevel(s=read()){return Math.max(1,Math.min(worldLevels.length,clean(s.worldLevel)||s.buildings.length))}
function landRadius(s=read()){return worldLevels[worldLevel(s)-1].radius}
function landSize(level){return worldLevels[level-1].radius*2+1}
function nextWorldLevel(s=read()){const level=worldLevel(s);return level<worldLevels.length?{level:level+1,...worldLevels[level]}:null}
function ownedBlocks(s=read()){return clean(s.ownedBlocks)}
const buildings=[{id:"gate",cost:12},{id:"bridge",cost:24},{id:"garden",cost:42},{id:"tower",cost:72},{id:"observatory",cost:120}];
const daily=[5,8,12,18,25,35];
const L={
en:{title:"Block World",intro:"Clear stages, collect blocks, and build your own castle.",blocks:"Blocks",daily:"Daily",claim:"Claim {n} diamonds",claimed:"Claimed today",next:"Next building",build:"Build",need:"Need {n} more",free:"Free Build",stone:"Stone",roof:"Roof",wood:"Wood",glass:"Glass",place:"Place",remove:"Remove",layer:"Layer",rotate:"Drag to rotate · wheel/pinch to zoom",clear:"Stage reward! +{n} block",visit:"Open castle",badges:"Game badges",full:"Block limit reached",occupied:"That space is occupied",support:"Build from the ground up",save:"Unable to save",done:"Built",level:"Castle Lv.{n}"},
"zh-Hant":{title:"方塊世界",intro:"闖關收集方塊，在方塊地板上打造自己的城堡。",blocks:"方塊",daily:"每日可領",claim:"領取 {n} 顆鑽石",claimed:"今日已領",next:"下一座建築",build:"建造",need:"還差 {n}",free:"自由建造",stone:"石材",roof:"屋瓦",wood:"木材",glass:"玻璃",place:"放置",remove:"回收",layer:"高度",rotate:"拖曳旋轉 · 滾輪／雙指縮放",clear:"關卡獎勵！獲得 {n} 個方塊",visit:"前往城堡",badges:"遊戲徽章",full:"方塊數量已達上限",occupied:"這個位置已被占用",support:"請由地面往上堆疊",save:"無法儲存",done:"已建造",level:"城堡 Lv.{n}"},
"zh-Hans":{title:"方块世界",intro:"闯关收集方块，在方块地板上打造自己的城堡。",blocks:"方块",daily:"每日可领",claim:"领取 {n} 颗钻石",claimed:"今日已领",next:"下一座建筑",build:"建造",need:"还差 {n}",free:"自由建造",stone:"石材",roof:"屋瓦",wood:"木材",glass:"玻璃",place:"放置",remove:"回收",layer:"高度",rotate:"拖动旋转 · 滚轮／双指缩放",clear:"关卡奖励！获得 {n} 个方块",visit:"前往城堡",badges:"游戏徽章",full:"方块数量已达上限",occupied:"这个位置已被占用",support:"请从地面向上堆叠",save:"无法保存",done:"已建造",level:"城堡 Lv.{n}"},
ja:{title:"ブロックワールド",intro:"ステージでブロックを集め、自分だけのお城を作ろう。",blocks:"ブロック",daily:"毎日",claim:"ダイヤを{n}個受け取る",claimed:"今日は受取済み",next:"次の建物",build:"建てる",need:"あと{n}",free:"自由建築",stone:"石",roof:"屋根",wood:"木",glass:"ガラス",place:"置く",remove:"回収",layer:"高さ",rotate:"ドラッグで回転・ホイール/ピンチでズーム",clear:"ステージ報酬！ブロック +{n}",visit:"お城を見る",badges:"ゲームバッジ",full:"ブロック上限です",occupied:"その場所は使用中です",support:"地面から積んでください",save:"保存できません",done:"完成",level:"お城 Lv.{n}"},
ko:{title:"블록 월드",intro:"스테이지에서 블록을 모아 나만의 성을 지으세요.",blocks:"블록",daily:"매일",claim:"다이아 {n}개 받기",claimed:"오늘 받음",next:"다음 건물",build:"건설",need:"{n}개 더 필요",free:"자유 건설",stone:"석재",roof:"지붕",wood:"목재",glass:"유리",place:"놓기",remove:"회수",layer:"높이",rotate:"드래그 회전 · 휠/핀치 줌",clear:"스테이지 보상! 블록 +{n}",visit:"성 보기",badges:"게임 배지",full:"블록 한도입니다",occupied:"이미 사용 중인 칸입니다",support:"바닥부터 쌓아 주세요",save:"저장할 수 없습니다",done:"완성",level:"성 Lv.{n}"},
es:{title:"Mundo de Bloques",intro:"Supera fases, consigue bloques y construye tu castillo.",blocks:"Bloques",daily:"Diario",claim:"Recibir {n} diamantes",claimed:"Recibido hoy",next:"Siguiente edificio",build:"Construir",need:"Faltan {n}",free:"Construcción libre",stone:"Piedra",roof:"Tejado",wood:"Madera",glass:"Vidrio",place:"Colocar",remove:"Reciclar",layer:"Altura",rotate:"Arrastra para girar · rueda/pellizco para zoom",clear:"¡Recompensa! +{n} bloque",visit:"Ver castillo",badges:"Insignias",full:"Límite de bloques",occupied:"Ese espacio está ocupado",support:"Construye desde el suelo",save:"No se pudo guardar",done:"Construido",level:"Castillo Nv.{n}"},
"pt-BR":{title:"Mundo de Blocos",intro:"Vença fases, junte blocos e construa seu castelo.",blocks:"Blocos",daily:"Diário",claim:"Receber {n} diamantes",claimed:"Recebido hoje",next:"Próxima construção",build:"Construir",need:"Faltam {n}",free:"Construção livre",stone:"Pedra",roof:"Telhado",wood:"Madeira",glass:"Vidro",place:"Colocar",remove:"Reciclar",layer:"Altura",rotate:"Arraste para girar · roda/pinça para zoom",clear:"Recompensa! +{n} bloco",visit:"Ver castelo",badges:"Emblemas",full:"Limite de blocos",occupied:"Esse espaço está ocupado",support:"Construa a partir do chão",save:"Não foi possível salvar",done:"Construído",level:"Castelo Nv.{n}"},
fr:{title:"Monde de Blocs",intro:"Terminez des niveaux, gagnez des blocs et construisez votre château.",blocks:"Blocs",daily:"Quotidien",claim:"Recevoir {n} diamants",claimed:"Reçu aujourd’hui",next:"Prochain bâtiment",build:"Construire",need:"Encore {n}",free:"Construction libre",stone:"Pierre",roof:"Toit",wood:"Bois",glass:"Verre",place:"Placer",remove:"Recycler",layer:"Hauteur",rotate:"Glissez pour tourner · molette/pincement pour zoomer",clear:"Récompense ! +{n} bloc",visit:"Voir le château",badges:"Badges",full:"Limite de blocs",occupied:"Cet espace est occupé",support:"Construisez depuis le sol",save:"Enregistrement impossible",done:"Construit",level:"Château Niv.{n}"},
de:{title:"Blockwelt",intro:"Schließe Level ab, sammle Blöcke und baue dein Schloss.",blocks:"Blöcke",daily:"Täglich",claim:"{n} Diamanten abholen",claimed:"Heute abgeholt",next:"Nächstes Gebäude",build:"Bauen",need:"Noch {n}",free:"Freies Bauen",stone:"Stein",roof:"Dach",wood:"Holz",glass:"Glas",place:"Platzieren",remove:"Recyceln",layer:"Höhe",rotate:"Ziehen zum Drehen · Rad/Pinch zum Zoomen",clear:"Levelbelohnung! +{n} Block",visit:"Schloss ansehen",badges:"Abzeichen",full:"Blocklimit erreicht",occupied:"Dieser Platz ist belegt",support:"Vom Boden aus bauen",save:"Speichern nicht möglich",done:"Gebaut",level:"Schloss Lv.{n}"},
it:{title:"Mondo di Blocchi",intro:"Completa i livelli, raccogli blocchi e costruisci il tuo castello.",blocks:"Blocchi",daily:"Giornaliero",claim:"Ricevi {n} diamanti",claimed:"Già ricevuto",next:"Prossimo edificio",build:"Costruisci",need:"Ne mancano {n}",free:"Costruzione libera",stone:"Pietra",roof:"Tetto",wood:"Legno",glass:"Vetro",place:"Posiziona",remove:"Ricicla",layer:"Altezza",rotate:"Trascina per ruotare · rotella/pizzico per zoom",clear:"Premio! +{n} blocco",visit:"Visita il castello",badges:"Distintivi",full:"Limite blocchi",occupied:"Spazio occupato",support:"Costruisci dal terreno",save:"Impossibile salvare",done:"Costruito",level:"Castello Lv.{n}"},
ru:{title:"Мир блоков",intro:"Проходи уровни, собирай блоки и строй свой замок.",blocks:"Блоки",daily:"Ежедневно",claim:"Получить {n} алмазов",claimed:"Сегодня получено",next:"Следующая постройка",build:"Построить",need:"Нужно ещё {n}",free:"Свободная стройка",stone:"Камень",roof:"Крыша",wood:"Дерево",glass:"Стекло",place:"Поставить",remove:"Вернуть",layer:"Высота",rotate:"Тяните для вращения · колесо/щипок для масштаба",clear:"Награда! +{n} блок",visit:"Открыть замок",badges:"Значки",full:"Лимит блоков",occupied:"Место занято",support:"Стройте от земли",save:"Не удалось сохранить",done:"Построено",level:"Замок ур.{n}"},
hi:{title:"ब्लॉक की दुनिया",intro:"स्तर पूरे करें, ब्लॉक जुटाएँ और अपना किला बनाएँ।",blocks:"ब्लॉक",daily:"रोज़",claim:"{n} हीरे लें",claimed:"आज ले लिए",next:"अगली इमारत",build:"बनाएँ",need:"{n} और चाहिए",free:"मुक्त निर्माण",stone:"पत्थर",roof:"छत",wood:"लकड़ी",glass:"काँच",place:"रखें",remove:"वापस लें",layer:"ऊँचाई",rotate:"खींचकर घुमाएँ · व्हील/पिंच से ज़ूम",clear:"इनाम! +{n} ब्लॉक",visit:"किला देखें",badges:"बैज",full:"ब्लॉक सीमा पूरी",occupied:"यह जगह भरी है",support:"ज़मीन से ऊपर बनाएँ",save:"सहेजा नहीं जा सका",done:"बन गया",level:"किला स्तर {n}"},
ar:{title:"عالم المكعبات",intro:"أكمل المراحل واجمع المكعبات وابنِ قلعتك الخاصة.",blocks:"مكعبات",daily:"يومي",claim:"استلم {n} ألماسة",claimed:"تم الاستلام اليوم",next:"المبنى التالي",build:"ابنِ",need:"ينقصك {n}",free:"بناء حر",stone:"حجر",roof:"سقف",wood:"خشب",glass:"زجاج",place:"ضع",remove:"استرجع",layer:"الارتفاع",rotate:"اسحب للتدوير · عجلة/ضم للتكبير",clear:"مكافأة! +{n} مكعب",visit:"افتح القلعة",badges:"الشارات",full:"بلغت حد المكعبات",occupied:"المكان مشغول",support:"ابنِ من الأرض",save:"تعذّر الحفظ",done:"مبني",level:"القلعة، المستوى {n}"}};
const editorCopy={
en:["Edit castle","Done","Welcome Gate","Starlight Bridge","Moon Garden","Sun Tower","Sky Observatory"],
"zh-Hant":["編輯城堡","完成編輯","迎賓城門","星光石橋","月光花園","日光塔","觀星台"],
"zh-Hans":["编辑城堡","完成编辑","迎宾城门","星光石桥","月光花园","日光塔","观星台"],
ja:["お城を編集","編集を終了","歓迎の門","星明かりの橋","月明かりの庭","陽光の塔","星見台"],
ko:["성 편집","편집 완료","환영의 문","별빛 다리","달빛 정원","햇빛 탑","별 관측대"],
es:["Editar castillo","Terminar","Puerta de Bienvenida","Puente Estelar","Jardín Lunar","Torre del Sol","Observatorio"],
"pt-BR":["Editar castelo","Concluir","Portão de Boas-vindas","Ponte Estelar","Jardim Lunar","Torre do Sol","Observatório"],
fr:["Modifier le château","Terminer","Porte d’accueil","Pont des étoiles","Jardin lunaire","Tour du Soleil","Observatoire"],
de:["Schloss bearbeiten","Fertig","Willkommenstor","Sternenbrücke","Mondgarten","Sonnenturm","Sternwarte"],
it:["Modifica castello","Fine","Porta di Benvenuto","Ponte stellato","Giardino Lunare","Torre del Sole","Osservatorio"],
ru:["Изменить замок","Готово","Приветственные ворота","Звёздный мост","Лунный сад","Солнечная башня","Обсерватория"],
hi:["किला संपादित करें","पूरा हुआ","स्वागत द्वार","तारों का पुल","चाँद का बगीचा","सूर्य मीनार","तारा वेधशाला"],
ar:["تعديل القلعة","إنهاء التعديل","بوابة الترحيب","جسر النجوم","حديقة القمر","برج الشمس","مرصد النجوم"]
};
for(const [language,values] of Object.entries(editorCopy)) ["edit","close","gate","bridge","garden","tower","observatory"].forEach((key,i)=>L[language][key]=values[i]);
const touchCopy={
en:["Tap a block face, then tap a material to build.","Tap a material to build on the highlighted face."],
"zh-Hant":["先點方塊表面，再點建材圖片來加蓋。","點建材圖片，就會蓋在亮起的那一面。"],
"zh-Hans":["先点方块表面，再点建材图片来加盖。","点建材图片，就会盖在亮起的那一面。"],
ja:["ブロックの面をタップし、素材をタップして建てよう。","素材をタップすると光った面に置けます。"],
ko:["블록 면을 누른 뒤 재료 그림을 눌러 지으세요.","재료를 누르면 빛나는 면에 블록을 놓습니다."],
es:["Toca una cara y luego un material para construir.","Toca un material para colocarlo en la cara iluminada."],
"pt-BR":["Toque numa face e depois num material para construir.","Toque num material para colocá-lo na face iluminada."],
fr:["Touchez une face, puis un matériau pour construire.","Touchez un matériau pour le poser sur la face éclairée."],
de:["Tippe auf eine Blockfläche und dann auf ein Material.","Tippe auf ein Material, um an der markierten Fläche zu bauen."],
it:["Tocca una faccia, poi un materiale per costruire.","Tocca un materiale per posarlo sulla faccia illuminata."],
ru:["Нажмите на грань блока, затем на материал.","Выберите материал для подсвеченной грани."],
hi:["ब्लॉक की सतह चुनें, फिर बनाने के लिए सामग्री चुनें।","चमकती सतह पर बनाने के लिए सामग्री चुनें।"],
ar:["المس وجه كتلة، ثم المس مادة للبناء.","المس مادة لوضعها على الوجه المضيء."]
};
for(const [language,values] of Object.entries(touchCopy)){L[language].pickFace=values[0];L[language].faceReady=values[1]}
const constructionCopy={"en":["Choose a face within the building area.","Blocks must stay connected to the ground or castle."],"zh-Hant":["請選擇建造範圍內的方塊表面。","方塊必須連接地面或城堡，回收後也不能懸空。"],"zh-Hans":["请选择建造范围内的方块表面。","方块必须连接地面或城堡，回收后也不能悬空。"],"ja":["建築範囲内の面を選んでください。","ブロックは地面やお城につなげてください。回収後も浮かせられません。"],"ko":["건설 영역 안의 면을 선택하세요.","블록은 바닥이나 성에 연결되어야 하며 회수 후에도 떠 있으면 안 됩니다."],"es":["Elige una cara dentro de la zona de construcción.","Los bloques deben seguir conectados al suelo o al castillo."],"pt-BR":["Escolha uma face dentro da área de construção.","Os blocos devem continuar ligados ao chão ou ao castelo."],"fr":["Choisissez une face dans la zone de construction.","Les blocs doivent rester reliés au sol ou au château."],"de":["Wähle eine Fläche innerhalb des Baubereichs.","Blöcke müssen mit dem Boden oder Schloss verbunden bleiben."],"it":["Scegli una faccia nella zona di costruzione.","I blocchi devono restare collegati al terreno o al castello."],"ru":["Выберите грань в пределах зоны строительства.","Блоки должны оставаться соединёнными с землёй или замком."],"hi":["निर्माण क्षेत्र के अंदर एक सतह चुनें।","ब्लॉक ज़मीन या किले से जुड़े रहने चाहिए।"],"ar":["اختر وجهاً داخل منطقة البناء.","يجب أن تبقى الكتل متصلة بالأرض أو القلعة."]};
for(const [language,values] of Object.entries(constructionCopy)){L[language].invalid=values[0];L[language].support=values[1]}
// Editor-only mascot controls follow the same thirteen-locale runtime dictionary.
const lionCopy={
en:["Lion","Place lion","Tap a ground tile or block top, then press Place lion.","Tap Leo to edit him.","Wiggle","Roll","Proud pose","Face","Remove lion"],
"zh-Hant":["獅子","放置獅子","先點地板或方塊頂面，再按「放置獅子」。","點選雷歐來編輯。","扭屁股","打滾","得意擺姿勢","朝向","移除獅子"],
"zh-Hans":["狮子","放置狮子","先点地板或方块顶面，再按“放置狮子”。","点选雷欧来编辑。","扭屁股","打滚","得意摆姿势","朝向","移除狮子"],
ja:["ライオン","ライオンを置く","地面かブロックの上を選んでから「ライオンを置く」を押してね。","レオをタップして編集。","お尻ふり","ごろごろ","得意なポーズ","向き","ライオンを外す"],
ko:["사자","사자 배치","바닥이나 블록 윗면을 선택한 뒤 사자 배치를 누르세요.","레오를 눌러 편집하세요.","엉덩이 흔들기","구르기","멋진 포즈","방향","사자 제거"],
es:["León","Colocar león","Toca el suelo o la parte superior de un bloque y luego Colocar león.","Toca a Leo para editarlo.","Menear","Rodar","Pose orgullosa","Orientación","Quitar león"],
"pt-BR":["Leão","Colocar leão","Toque no chão ou no topo de um bloco e depois em Colocar leão.","Toque em Leo para editar.","Rebolar","Rolar","Pose orgulhosa","Direção","Remover leão"],
fr:["Lion","Placer le lion","Touchez le sol ou le dessus d’un bloc, puis Placer le lion.","Touchez Léo pour le modifier.","Se dandiner","Rouler","Pose fière","Orientation","Retirer le lion"],
de:["Löwe","Löwen platzieren","Tippe auf den Boden oder eine Blockoberseite und dann auf Löwen platzieren.","Tippe auf Leo zum Bearbeiten.","Wackeln","Rollen","Stolze Pose","Ausrichtung","Löwen entfernen"],
it:["Leone","Posiziona il leone","Tocca il terreno o la cima di un blocco, poi Posiziona il leone.","Tocca Leo per modificarlo.","Scodinzola","Rotola","Posa fiera","Direzione","Rimuovi il leone"],
ru:["Лев","Поставить льва","Выберите землю или верх блока, затем нажмите «Поставить льва».","Нажмите на Лео для настройки.","Виляние","Кувырок","Гордая поза","Поворот","Убрать льва"],
hi:["शेर","शेर रखें","ज़मीन या ब्लॉक का ऊपरी हिस्सा चुनें, फिर शेर रखें दबाएँ।","लियो को बदलने के लिए उस पर टैप करें।","मटकना","लुढ़कना","शानदार मुद्रा","दिशा","शेर हटाएँ"],
ar:["أسد","ضع الأسد","اختر الأرض أو سطح مكعب، ثم اضغط وضع الأسد.","المس ليو لتعديله.","تمايل","تدحرج","وقفة فخر","الاتجاه","أزل الأسد"]
};
for(const [language,values] of Object.entries(lionCopy)) ["lion","lionPlace","lionPlaceHint","lionSelectHint","lionWiggle","lionRoll","lionProud","lionFace","lionRemove"].forEach((key,i)=>L[language][key]=values[i]);
const worldCopy={"en":{"title":"Block World","intro":"Clear stages, collect blocks and build your world.","edit":"Edit world","level":"World Lv.{n}","upgrade":"Upgrade","upgradeTitle":"World upgrade","upgraded":"World upgraded!","land":"Land","owned":"Stage blocks","available":"Available","unlocks":"New styles","unlockAt":"Unlocks at Lv.{n}","maxLevel":"Maximum level","brick":"Brick","gold":"Gold","crystal":"Crystal","leaf":"Leaves","cancel":"Cancel","confirm":"Upgrade now","progressHint":"Placed blocks count too; upgrading spends no blocks.","visit":"Open world"},"zh-Hant":{"title":"方塊世界","intro":"闖關收集方塊，打造你的世界。","edit":"編輯世界","level":"世界 Lv.{n}","upgrade":"升級","upgradeTitle":"世界升級","upgraded":"世界升級了！","land":"土地","owned":"闖關方塊","available":"可用方塊","unlocks":"解鎖造型","unlockAt":"Lv.{n} 解鎖","maxLevel":"已達最高等級","brick":"紅磚","gold":"黃金","crystal":"水晶","leaf":"樹葉","cancel":"取消","confirm":"確認升級","progressHint":"已放置也計入；升級不消耗方塊。","visit":"前往世界"},"zh-Hans":{"title":"方块世界","intro":"闯关收集方块，打造你的世界。","edit":"编辑世界","level":"世界 Lv.{n}","upgrade":"升级","upgradeTitle":"世界升级","upgraded":"世界升级了！","land":"土地","owned":"闯关方块","available":"可用方块","unlocks":"解锁造型","unlockAt":"Lv.{n} 解锁","maxLevel":"已达最高等级","brick":"红砖","gold":"黄金","crystal":"水晶","leaf":"树叶","cancel":"取消","confirm":"确认升级","progressHint":"已放置也计入；升级不消耗方块。","visit":"前往世界"},"ja":{"title":"ブロックワールド","intro":"ステージでブロックを集め、自分の世界を作ろう。","edit":"世界を編集","level":"世界 Lv.{n}","upgrade":"レベルアップ","upgradeTitle":"世界のレベルアップ","upgraded":"世界がレベルアップ！","land":"土地","owned":"ステージのブロック","available":"使用可能","unlocks":"新しい種類","unlockAt":"Lv.{n}で解放","maxLevel":"最高レベル","brick":"レンガ","gold":"金","crystal":"クリスタル","leaf":"葉","cancel":"キャンセル","confirm":"レベルアップする","progressHint":"置いたブロックも数えます。レベルアップでは消費しません。","visit":"世界を見る"},"ko":{"title":"블록 월드","intro":"스테이지에서 블록을 모아 나만의 세상을 만드세요.","edit":"월드 편집","level":"월드 Lv.{n}","upgrade":"레벨 업","upgradeTitle":"월드 레벨 업","upgraded":"월드 레벨 업 완료!","land":"땅","owned":"스테이지 블록","available":"사용 가능","unlocks":"새로운 모양","unlockAt":"Lv.{n}에 해제","maxLevel":"최고 레벨","brick":"벽돌","gold":"금","crystal":"수정","leaf":"잎","cancel":"취소","confirm":"레벨 업 확인","progressHint":"배치한 블록도 포함하며 레벨 업에 블록을 쓰지 않습니다.","visit":"월드 보기"},"es":{"title":"Mundo de Bloques","intro":"Supera fases, recoge bloques y crea tu mundo.","edit":"Editar mundo","level":"Mundo Nv.{n}","upgrade":"Mejorar","upgradeTitle":"Mejora del mundo","upgraded":"¡Mundo mejorado!","land":"Terreno","owned":"Bloques de fases","available":"Disponibles","unlocks":"Nuevos estilos","unlockAt":"Se desbloquea en Nv.{n}","maxLevel":"Nivel máximo","brick":"Ladrillo","gold":"Oro","crystal":"Cristal","leaf":"Hojas","cancel":"Cancelar","confirm":"Confirmar mejora","progressHint":"Los bloques colocados cuentan; mejorar no gasta bloques.","visit":"Abrir mundo"},"pt-BR":{"title":"Mundo de Blocos","intro":"Vença fases, reúna blocos e crie seu mundo.","edit":"Editar mundo","level":"Mundo Nv.{n}","upgrade":"Evoluir","upgradeTitle":"Evolução do mundo","upgraded":"Mundo evoluído!","land":"Terreno","owned":"Blocos de fases","available":"Disponíveis","unlocks":"Novos estilos","unlockAt":"Libera no Nv.{n}","maxLevel":"Nível máximo","brick":"Tijolo","gold":"Ouro","crystal":"Cristal","leaf":"Folhas","cancel":"Cancelar","confirm":"Confirmar evolução","progressHint":"Blocos colocados contam; evoluir não gasta blocos.","visit":"Abrir mundo"},"fr":{"title":"Monde de Blocs","intro":"Terminez des niveaux, collectez des blocs et créez votre monde.","edit":"Modifier le monde","level":"Monde Niv.{n}","upgrade":"Améliorer","upgradeTitle":"Amélioration du monde","upgraded":"Monde amélioré !","land":"Terrain","owned":"Blocs de niveaux","available":"Disponibles","unlocks":"Nouveaux styles","unlockAt":"Débloqué au Niv.{n}","maxLevel":"Niveau maximum","brick":"Brique","gold":"Or","crystal":"Cristal","leaf":"Feuilles","cancel":"Annuler","confirm":"Confirmer","progressHint":"Les blocs posés comptent ; améliorer ne consomme aucun bloc.","visit":"Ouvrir le monde"},"de":{"title":"Blockwelt","intro":"Schließe Level ab, sammle Blöcke und baue deine Welt.","edit":"Welt bearbeiten","level":"Welt Lv.{n}","upgrade":"Aufwerten","upgradeTitle":"Welt aufwerten","upgraded":"Welt aufgewertet!","land":"Land","owned":"Level-Blöcke","available":"Verfügbar","unlocks":"Neue Stile","unlockAt":"Ab Lv.{n}","maxLevel":"Höchste Stufe","brick":"Ziegel","gold":"Gold","crystal":"Kristall","leaf":"Blätter","cancel":"Abbrechen","confirm":"Aufwertung bestätigen","progressHint":"Platzierte Blöcke zählen mit; Aufwerten verbraucht keine Blöcke.","visit":"Welt öffnen"},"it":{"title":"Mondo di Blocchi","intro":"Completa i livelli, raccogli blocchi e crea il tuo mondo.","edit":"Modifica mondo","level":"Mondo Lv.{n}","upgrade":"Migliora","upgradeTitle":"Miglioramento del mondo","upgraded":"Mondo migliorato!","land":"Terreno","owned":"Blocchi dei livelli","available":"Disponibili","unlocks":"Nuovi stili","unlockAt":"Si sblocca al Lv.{n}","maxLevel":"Livello massimo","brick":"Mattone","gold":"Oro","crystal":"Cristallo","leaf":"Foglie","cancel":"Annulla","confirm":"Conferma","progressHint":"I blocchi posizionati contano; migliorare non consuma blocchi.","visit":"Apri mondo"},"ru":{"title":"Мир блоков","intro":"Проходите уровни, собирайте блоки и стройте свой мир.","edit":"Изменить мир","level":"Мир ур.{n}","upgrade":"Улучшить","upgradeTitle":"Улучшение мира","upgraded":"Мир улучшен!","land":"Земля","owned":"Блоки за уровни","available":"Доступно","unlocks":"Новые виды","unlockAt":"Откроется на ур.{n}","maxLevel":"Максимальный уровень","brick":"Кирпич","gold":"Золото","crystal":"Кристалл","leaf":"Листва","cancel":"Отмена","confirm":"Подтвердить","progressHint":"Размещённые блоки учитываются; улучшение не тратит блоки.","visit":"Открыть мир"},"hi":{"title":"ब्लॉक की दुनिया","intro":"स्तर पूरे करें, ब्लॉक जुटाएँ और अपनी दुनिया बनाएँ।","edit":"दुनिया संपादित करें","level":"दुनिया स्तर {n}","upgrade":"स्तर बढ़ाएँ","upgradeTitle":"दुनिया का स्तर बढ़ाएँ","upgraded":"दुनिया का स्तर बढ़ गया!","land":"ज़मीन","owned":"स्तर से मिले ब्लॉक","available":"उपलब्ध","unlocks":"नई शैलियाँ","unlockAt":"स्तर {n} पर खुलेगा","maxLevel":"अधिकतम स्तर","brick":"ईंट","gold":"सोना","crystal":"क्रिस्टल","leaf":"पत्तियाँ","cancel":"रद्द करें","confirm":"पुष्टि करें","progressHint":"रखे हुए ब्लॉक भी गिने जाते हैं; स्तर बढ़ाने में ब्लॉक खर्च नहीं होते।","visit":"दुनिया देखें"},"ar":{"title":"عالم المكعبات","intro":"أكمل المراحل واجمع المكعبات وابنِ عالمك.","edit":"تعديل العالم","level":"العالم، المستوى {n}","upgrade":"ترقية","upgradeTitle":"ترقية العالم","upgraded":"تمت ترقية العالم!","land":"الأرض","owned":"مكعبات المراحل","available":"المتاح","unlocks":"أشكال جديدة","unlockAt":"يُفتح في المستوى {n}","maxLevel":"أقصى مستوى","brick":"طوب","gold":"ذهب","crystal":"بلّور","leaf":"أوراق","cancel":"إلغاء","confirm":"تأكيد الترقية","progressHint":"المكعبات الموضوعة تُحسب أيضاً؛ الترقية لا تستهلك مكعبات.","visit":"افتح العالم"}};
for(const [language,values] of Object.entries(worldCopy))Object.assign(L[language],values);
const worldSupport={"en":"Attach to the ground or another block.","zh-Hant":"請連接地面或其他方塊。","zh-Hans":"请连接地面或其他方块。","ja":"地面か他のブロックにつなげてください。","ko":"바닥이나 다른 블록에 연결하세요.","es":"Conecta al suelo o a otro bloque.","pt-BR":"Conecte ao chão ou a outro bloco.","fr":"Reliez au sol ou à un autre bloc.","de":"Mit dem Boden oder einem anderen Block verbinden.","it":"Collega al terreno o a un altro blocco.","ru":"Соедините с землёй или другим блоком.","hi":"ज़मीन या किसी अन्य ब्लॉक से जोड़ें।","ar":"صل بالأرض أو بكتلة أخرى."};
for(const [language,value] of Object.entries(worldSupport))L[language].support=value;
const catalogCopy={"en":{"sand":"Sandstone","granite":"Granite","marble":"Marble","obsidian":"Obsidian","ice":"Ice","copper":"Copper","moss":"Moss stone","lava":"Lava","aurora":"Aurora","star":"Starlight","void":"Void","pearl":"Pearl","galaxy":"Galaxy","prism":"Prism","solar":"Solar","ancient":"Ancient runes","levelInfo":"Level guide","levelLabel":"Level","dailyIncome":"Daily diamonds"},"zh-Hant":{"sand":"砂岩","granite":"花崗岩","marble":"大理石","obsidian":"黑曜石","ice":"冰晶","copper":"銅礦","moss":"苔石","lava":"熔岩","aurora":"極光","star":"星紋","void":"虛空","pearl":"珍珠","galaxy":"星河","prism":"稜彩","solar":"日耀","ancient":"古代符文","levelInfo":"升級資訊","levelLabel":"等級","dailyIncome":"每日鑽石"},"zh-Hans":{"sand":"砂岩","granite":"花岗岩","marble":"大理石","obsidian":"黑曜石","ice":"冰晶","copper":"铜矿","moss":"苔石","lava":"熔岩","aurora":"极光","star":"星纹","void":"虚空","pearl":"珍珠","galaxy":"星河","prism":"棱彩","solar":"日耀","ancient":"古代符文","levelInfo":"升级信息","levelLabel":"等级","dailyIncome":"每日钻石"},"ja":{"sand":"砂岩","granite":"花崗岩","marble":"大理石","obsidian":"黒曜石","ice":"氷晶","copper":"銅","moss":"苔石","lava":"溶岩","aurora":"オーロラ","star":"星模様","void":"虚空","pearl":"真珠","galaxy":"銀河","prism":"プリズム","solar":"太陽","ancient":"古代のルーン","levelInfo":"レベル情報","levelLabel":"レベル","dailyIncome":"毎日のダイヤ"},"ko":{"sand":"사암","granite":"화강암","marble":"대리석","obsidian":"흑요석","ice":"얼음 결정","copper":"구리","moss":"이끼 돌","lava":"용암","aurora":"오로라","star":"별무늬","void":"공허","pearl":"진주","galaxy":"은하","prism":"프리즘","solar":"태양","ancient":"고대 룬","levelInfo":"레벨 정보","levelLabel":"레벨","dailyIncome":"일일 다이아"},"es":{"sand":"Arenisca","granite":"Granito","marble":"Mármol","obsidian":"Obsidiana","ice":"Hielo","copper":"Cobre","moss":"Piedra musgosa","lava":"Lava","aurora":"Aurora","star":"Estrellas","void":"Vacío","pearl":"Perla","galaxy":"Galaxia","prism":"Prisma","solar":"Solar","ancient":"Runas antiguas","levelInfo":"Guía de niveles","levelLabel":"Nivel","dailyIncome":"Diamantes diarios"},"pt-BR":{"sand":"Arenito","granite":"Granito","marble":"Mármore","obsidian":"Obsidiana","ice":"Gelo","copper":"Cobre","moss":"Pedra com musgo","lava":"Lava","aurora":"Aurora","star":"Estrelas","void":"Vazio","pearl":"Pérola","galaxy":"Galáxia","prism":"Prisma","solar":"Solar","ancient":"Runas antigas","levelInfo":"Guia de níveis","levelLabel":"Nível","dailyIncome":"Diamantes diários"},"fr":{"sand":"Grès","granite":"Granit","marble":"Marbre","obsidian":"Obsidienne","ice":"Glace","copper":"Cuivre","moss":"Pierre moussue","lava":"Lave","aurora":"Aurore","star":"Étoiles","void":"Néant","pearl":"Perle","galaxy":"Galaxie","prism":"Prisme","solar":"Solaire","ancient":"Runes anciennes","levelInfo":"Guide des niveaux","levelLabel":"Niveau","dailyIncome":"Diamants quotidiens"},"de":{"sand":"Sandstein","granite":"Granit","marble":"Marmor","obsidian":"Obsidian","ice":"Eis","copper":"Kupfer","moss":"Moosstein","lava":"Lava","aurora":"Polarlicht","star":"Sternenmuster","void":"Leere","pearl":"Perle","galaxy":"Galaxie","prism":"Prisma","solar":"Sonne","ancient":"Alte Runen","levelInfo":"Stufenübersicht","levelLabel":"Stufe","dailyIncome":"Tägliche Diamanten"},"it":{"sand":"Arenaria","granite":"Granito","marble":"Marmo","obsidian":"Ossidiana","ice":"Ghiaccio","copper":"Rame","moss":"Pietra muschiosa","lava":"Lava","aurora":"Aurora","star":"Stelle","void":"Vuoto","pearl":"Perla","galaxy":"Galassia","prism":"Prisma","solar":"Solare","ancient":"Rune antiche","levelInfo":"Guida ai livelli","levelLabel":"Livello","dailyIncome":"Diamanti giornalieri"},"ru":{"sand":"Песчаник","granite":"Гранит","marble":"Мрамор","obsidian":"Обсидиан","ice":"Лёд","copper":"Медь","moss":"Мшистый камень","lava":"Лава","aurora":"Сияние","star":"Звёзды","void":"Пустота","pearl":"Жемчуг","galaxy":"Галактика","prism":"Призма","solar":"Солнце","ancient":"Древние руны","levelInfo":"Таблица уровней","levelLabel":"Уровень","dailyIncome":"Алмазы в день"},"hi":{"sand":"बलुआ पत्थर","granite":"ग्रेनाइट","marble":"संगमरमर","obsidian":"ओब्सीडियन","ice":"बर्फ़","copper":"ताँबा","moss":"काई वाला पत्थर","lava":"लावा","aurora":"ध्रुवीय ज्योति","star":"तारे","void":"शून्य","pearl":"मोती","galaxy":"आकाशगंगा","prism":"प्रिज़्म","solar":"सौर","ancient":"प्राचीन प्रतीक","levelInfo":"स्तर की जानकारी","levelLabel":"स्तर","dailyIncome":"रोज़ के हीरे"},"ar":{"sand":"حجر رملي","granite":"غرانيت","marble":"رخام","obsidian":"سبج","ice":"جليد","copper":"نحاس","moss":"حجر طحلبي","lava":"حمم","aurora":"شفق","star":"نجوم","void":"فراغ","pearl":"لؤلؤ","galaxy":"مجرة","prism":"موشور","solar":"شمسي","ancient":"رموز قديمة","levelInfo":"دليل المستويات","levelLabel":"المستوى","dailyIncome":"ألماس يومي"}};
for(const [language,values] of Object.entries(catalogCopy))Object.assign(L[language],values);
const balanceCopy={"en":"Diamonds","zh-Hant":"鑽石","zh-Hans":"钻石","ja":"ダイヤ","ko":"다이아","es":"Diamantes","pt-BR":"Diamantes","fr":"Diamants","de":"Diamanten","it":"Diamanti","ru":"Алмазы","hi":"हीरे","ar":"ألماس"};
for(const [language,value] of Object.entries(balanceCopy))L[language].diamondBalance=value;
const turnCopy={"en":["Rotate block","Rotation: {n}°"],"zh-Hant":["方塊轉向","轉向 {n}°"],"zh-Hans":["方块转向","转向 {n}°"],"ja":["ブロックを回転","向き：{n}°"],"ko":["블록 회전","방향: {n}°"],"es":["Girar bloque","Giro: {n}°"],"pt-BR":["Girar bloco","Rotação: {n}°"],"fr":["Tourner le bloc","Rotation : {n}°"],"de":["Block drehen","Drehung: {n}°"],"it":["Ruota blocco","Rotazione: {n}°"],"ru":["Повернуть блок","Поворот: {n}°"],"hi":["ब्लॉक घुमाएँ","दिशा: {n}°"],"ar":["تدوير الكتلة","الدوران: {n}°"]};
for(const [language,values] of Object.entries(turnCopy)){L[language].turn=values[0];L[language].turned=values[1]}
const alias={"zh-tw":"zh-Hant","zh-hant":"zh-Hant","zh-cn":"zh-Hans","zh-hans":"zh-Hans","pt-br":"pt-BR"};
const seg={en:"en","zh-Hant":"zh-tw","zh-Hans":"zh-cn",ja:"ja",ko:"ko",es:"es","pt-BR":"pt-br",fr:"fr",de:"de",it:"it",ru:"ru",hi:"hi",ar:"ar"};
function loc(){const x=window.WonderI18n?.actualLocale?.()||document.documentElement.lang||"en";return L[x]?x:(alias[String(x).toLowerCase()]||"en")}
function t(k,v={}){return (L[loc()][k]||L.en[k]||k).replace(/\{(\w+)\}/g,(_,n)=>String(v[n]??""))}
const clean=n=>Math.max(0,Math.floor(Number(n)||0));
function empty(){return{version:2,worldSchema:1,worldLevel:1,ownedBlocks:0,castleMaterials:0,completions:{},badges:[],buildings:["hall"]}}
function normBuildings(v,legacy=false){const a=Array.isArray(v)?v:[];if(legacy){const old=["tower","garden","library","observatory","gate"].filter(x=>a.includes(x)).length;return["hall",...buildings.slice(0,old).map(x=>x.id)]}const s=new Set(a.map(x=>x==="library"?"bridge":x));return["hall",...buildings.map(x=>x.id).filter(x=>s.has(x))]}
// Keep the reward store's version 2 readable by game tabs using the previous runtime.
function readBase(){try{const s=JSON.parse(localStorage.getItem(STORE)||"null");if(!s||![1,2,3].includes(s.version))return empty();const legacyBuildings=normBuildings(s.buildings,s.version===1),castleMaterials=s.castleMaterials==null?Math.floor(clean(s.starSand)/LEGACY):clean(s.castleMaterials),completions=s.completions&&typeof s.completions==="object"&&!Array.isArray(s.completions)?{...s.completions}:{};let builder=null;try{builder=JSON.parse(localStorage.getItem(BUILD)||localStorage.getItem(PREVIOUSBUILD)||localStorage.getItem(OLDERBUILD)||localStorage.getItem(LEGACYBUILD)||"null")}catch{}let owned=clean(s.ownedBlocks);if(s.worldSchema!==1&&s.version!==3){if(builder?.version===2&&builder.worldLevel){owned=clean(builder.ownedBlocks)+Math.max(0,Object.keys(completions).length-clean(builder.creditedCount))}else{const placed=Array.isArray(builder?.blocks)?builder.blocks.filter(b=>b&&b.source!=="starter").length:0;owned=Math.max(Object.keys(completions).length,castleMaterials+placed+buildings.filter(b=>legacyBuildings.includes(b.id)).reduce((n,b)=>n+b.cost,0))}}return{...s,...(s.legacyClearObservations==null?{}:{legacyClearObservations:s.legacyClearObservations}),version:2,worldSchema:1,worldLevel:Math.max(1,Math.min(6,Math.max(clean(s.worldLevel),clean(builder?.worldLevel),legacyBuildings.length))),ownedBlocks:owned,castleMaterials,completions,badges:Array.isArray(s.badges)?[...new Set(s.badges.filter(x=>typeof x==="string"))]:[],buildings:legacyBuildings}}catch{return empty()}}
function read(){try{return castleJournal().merge(readBase())}catch{return{...empty(),available:false}}}

function storeWritable(){try{const old=JSON.parse(localStorage.getItem(STORE)||"null");return !old||[1,2,3].includes(old.version)}catch{return false}}
function save(s){if(s.available===false||!storeWritable())return false;try{localStorage.setItem(STORE,JSON.stringify(s));window.dispatchEvent(new Event("weightplay:castle-updated"));return true}catch{return false}}
// A starter house uses only four level-one materials and complete unit cubes.
function starterBlocks(){const blocks=[];const add=(x,y,z,type)=>blocks.push({id:`starter-${blocks.length}`,type,x,y,z,source:"starter"});for(let y=0;y<2;y++)for(let x=-2;x<=2;x++)for(let z=-3;z<=1;z++)if((Math.abs(x)===2||z===-3||z===1)&&!(x===0&&z===1)){add(x,y,z,y===1&&z===1&&Math.abs(x)===1?"glass":(Math.abs(x)===2&&Math.abs(z+1)===2?"wood":"stone"))}for(let layer=0;layer<3;layer++)for(let x=-2+layer;x<=2-layer;x++)for(let z=-3+layer;z<=1-layer;z++)add(x,2+layer,z,"roof");return blocks}
function normalizeStarter(b,s){if(b.presetRevision===2)return false;let changed=false;const pending=[];b.blocks=b.blocks.map(block=>{if(block.source!=="starter")return block;changed=true;const m=materials.find(m=>m.id===block.type),type=m?.level===1?block.type:(["gold","leaf","copper"].includes(block.type)?"wood":"stone"),unit={...block,type};delete unit.color;if(block.size?.some(v=>Math.abs(v-.94)>.001)){unit.x=Math.round(block.x);unit.y=Math.max(0,Math.round(block.y));unit.z=Math.round(block.z);delete unit.size;pending.push(unit);return null}delete unit.size;return unit}).filter(Boolean);for(const unit of pending){if(b.blocks.some(other=>overlaps(voxelBox(unit),voxelBox(other))))s.castleMaterials++;else b.blocks.push(unit)}b.presetRevision=2;return changed}
const otterCopy={
en:["Sea otter","Wave","Float","Bubble play","Tap a ground tile or block top, then tap a character icon."],
"zh-Hant":["海獺","揮手","漂浮","玩泡泡","先點地板或方塊頂面，再點角色圖示。"],
"zh-Hans":["海獭","挥手","漂浮","玩泡泡","先点地板或方块顶面，再点角色图标。"],
ja:["ラッコ","手を振る","ぷかぷか","泡あそび","地面かブロックの上を選んでから、キャラクターのアイコンをタップ。"],
ko:["해달","손 흔들기","둥실둥실","거품 놀이","바닥이나 블록 윗면을 누른 뒤 캐릭터 아이콘을 누르세요."],
es:["Nutria marina","Saludar","Flotar","Jugar con burbujas","Toca el suelo o la parte superior de un bloque y luego un icono de personaje."],
"pt-BR":["Lontra-marinha","Acenar","Flutuar","Brincar com bolhas","Toque no chão ou no topo de um bloco e depois no ícone de um personagem."],
fr:["Loutre de mer","Saluer","Flotter","Jouer avec les bulles","Touchez le sol ou le dessus d’un bloc, puis l’icône d’un personnage."],
de:["Seeotter","Winken","Schweben","Blasenspiel","Tippe auf den Boden oder eine Blockoberseite und dann auf ein Charaktersymbol."],
it:["Lontra marina","Saluta","Galleggia","Gioca con le bolle","Tocca il terreno o la cima di un blocco, poi l’icona di un personaggio."],
ru:["Калан","Помахать","Плавать","Играть с пузырями","Нажмите на землю или верх блока, затем на значок персонажа."],
hi:["समुद्री ऊदबिलाव","हाथ हिलाएँ","तैरें","बुलबुलों से खेलें","ज़मीन या ब्लॉक का ऊपरी हिस्सा चुनें, फिर पात्र का आइकन दबाएँ।"],
ar:["قضاعة بحرية","تلويح","طفو","اللعب بالفقاعات","المس الأرض أو أعلى كتلة، ثم المس رمز الشخصية."]
};
for(const [language,values] of Object.entries(otterCopy)) ["otter","otterWave","otterFloat","otterBubble","characterPlaceHint"].forEach((key,i)=>L[language][key]=values[i]);
const resetCopy={
en:["Rebuild all","Clear this world?","Remove all buildings and characters and recover {n} blocks. Your level, land, diamonds and progress are kept.","Clear and recover","Recovered {n} blocks. Ready to rebuild!","The layout changed. Close this window and try again.","Double-click a block to recover it."],
"zh-Hant":["全部重改","要全部重改嗎？","清空所有建築與角色，收回 {n} 個方塊。等級、土地、鑽石與闖關進度會保留。","清空並收回","已收回 {n} 個方塊，可以重新建造了！","建築已變更，請關閉視窗後重新操作。","滑鼠雙擊方塊即可回收。"],
"zh-Hans":["全部重建","要全部重建吗？","清空所有建筑与角色，收回 {n} 个方块。等级、土地、钻石与闯关进度会保留。","清空并收回","已收回 {n} 个方块，可以重新建造了！","建筑已变更，请关闭窗口后重新操作。","鼠标双击方块即可回收。"],
ja:["すべて作り直す","すべて消しますか？","建物とキャラクターをすべて外し、ブロックを{n}個回収します。レベル・土地・ダイヤ・進行状況は残ります。","消して回収","ブロックを{n}個回収しました。作り直せます！","配置が変わりました。閉じてからやり直してください。","ブロックをダブルクリックすると回収できます。"],
ko:["모두 다시 짓기","모두 지울까요?","모든 건물과 캐릭터를 치우고 블록 {n}개를 회수합니다. 레벨, 땅, 다이아몬드와 진행 상황은 유지됩니다.","지우고 회수","블록 {n}개를 회수했어요. 다시 지을 수 있어요!","배치가 변경됐어요. 창을 닫고 다시 시도하세요.","블록을 더블 클릭하면 회수됩니다."],
es:["Reconstruir todo","¿Vaciar este mundo?","Retira todos los edificios y personajes y recupera {n} bloques. Conservas nivel, terreno, diamantes y progreso.","Vaciar y recuperar","¡Recuperaste {n} bloques! Puedes reconstruir.","La construcción cambió. Cierra esta ventana e inténtalo de nuevo.","Haz doble clic en un bloque para recuperarlo."],
"pt-BR":["Reconstruir tudo","Limpar este mundo?","Remova todas as construções e personagens e recupere {n} blocos. Seu nível, terreno, diamantes e progresso serão mantidos.","Limpar e recuperar","Você recuperou {n} blocos. Pode reconstruir!","A construção mudou. Feche esta janela e tente novamente.","Clique duas vezes em um bloco para recuperá-lo."],
fr:["Tout reconstruire","Vider ce monde ?","Retirez tous les bâtiments et personnages et récupérez {n} blocs. Niveau, terrain, diamants et progression sont conservés.","Vider et récupérer","{n} blocs récupérés. Vous pouvez reconstruire !","La construction a changé. Fermez cette fenêtre et réessayez.","Double-cliquez sur un bloc pour le récupérer."],
de:["Alles neu bauen","Diese Welt leeren?","Entferne alle Gebäude und Figuren und erhalte {n} Blöcke zurück. Level, Land, Diamanten und Fortschritt bleiben erhalten.","Leeren und zurückholen","{n} Blöcke zurückerhalten. Du kannst neu bauen!","Der Aufbau hat sich geändert. Schließe dieses Fenster und versuche es erneut.","Doppelklicke auf einen Block, um ihn zurückzuholen."],
it:["Ricostruisci tutto","Svuotare questo mondo?","Rimuovi edifici e personaggi e recupera {n} blocchi. Livello, terreno, diamanti e progressi restano salvati.","Svuota e recupera","Hai recuperato {n} blocchi. Puoi ricostruire!","La costruzione è cambiata. Chiudi la finestra e riprova.","Fai doppio clic su un blocco per recuperarlo."],
ru:["Перестроить всё","Очистить этот мир?","Уберите все здания и персонажей и верните {n} блоков. Уровень, земля, алмазы и прогресс сохранятся.","Очистить и вернуть","Возвращено {n} блоков. Можно строить заново!","Постройка изменилась. Закройте окно и попробуйте снова.","Дважды щёлкните блок, чтобы вернуть его."],
hi:["सब फिर से बनाएँ","यह दुनिया खाली करें?","सभी इमारतें और पात्र हटाकर {n} ब्लॉक वापस लें। स्तर, ज़मीन, हीरे और प्रगति सुरक्षित रहेंगे।","खाली करके वापस लें","{n} ब्लॉक वापस मिल गए। फिर से बना सकते हैं!","निर्माण बदल गया है। यह विंडो बंद करके फिर कोशिश करें।","ब्लॉक वापस लेने के लिए उस पर डबल क्लिक करें।"],
ar:["إعادة بناء الكل","إفراغ هذا العالم؟","أزل كل المباني والشخصيات واستعد {n} كتلة. سيبقى المستوى والأرض والماس والتقدم محفوظاً.","إفراغ واستعادة","استعدت {n} كتلة. يمكنك البناء من جديد!","تغير البناء. أغلق النافذة وحاول مجدداً.","انقر نقراً مزدوجاً على كتلة لاستعادتها."]
};
for(const [language,values] of Object.entries(resetCopy)) ["resetAll","resetTitle","resetBody","resetConfirm","resetDone","resetStale","doubleClickHint"].forEach((key,i)=>L[language][key]=values[i]);
const selectionCopy={
 en:["Connected blocks","Apply","Focus selection","Preview"],
 "zh-Hant":["相連同材","套用","聚焦選取物","預覽"],
 "zh-Hans":["相连同材","应用","聚焦所选物","预览"],
 ja:["同じ素材のまとまり","適用","選択に注目","プレビュー"],
 ko:["연결된 같은 재료","적용","선택 영역 확대","미리 보기"],
 es:["Bloques unidos","Aplicar","Enfocar selección","Vista previa"],
 "pt-BR":["Blocos ligados","Aplicar","Focar seleção","Prévia"],
 fr:["Blocs reliés","Appliquer","Centrer la sélection","Aperçu"],
 de:["Verbundene Blöcke","Anwenden","Auswahl zentrieren","Vorschau"],
 it:["Blocchi uniti","Applica","Centra selezione","Anteprima"],
 ru:["Смежные блоки","Применить","В фокусе","Просмотр"],
 hi:["जुड़े हुए ब्लॉक","लागू करें","चयन पर फ़ोकस","झलक"],
 ar:["كتل متصلة","تطبيق","تركيز على التحديد","معاينة"]
};
for(const [language,values] of Object.entries(selectionCopy))["group","apply","focus","preview"].forEach((key,i)=>L[language][key]=values[i]);
const workshopCopy={
 en:["Replace","Cabin","Undo","Redo","Fit view","Select a block, then a material. No cost.","Tap open ground to preview a cabin.","Recover a block or try Replace.","Zoom in","Zoom out"],
 "zh-Hant":["換材","小屋","復原","重做","全景","點方塊再選建材，不消耗庫存。","點空地預覽小屋，再按放置。","先回收方塊，或選「換材」。","放大","縮小"],
 "zh-Hans":["换材","小屋","撤销","重做","全景","点方块再选建材，不消耗库存。","点空地预览小屋，再按放置。","先回收方块，或选「换材」。","放大","缩小"],
 ja:["張り替え","小屋","元に戻す","やり直す","全体表示","ブロックと素材を選んで無料で張り替え。","空き地に触れて小屋を確認します。","ブロックを回収するか張り替えましょう。","拡大","縮小"],
 ko:["교체","오두막","실행 취소","다시 실행","전체 보기","블록과 재료를 선택해 무료로 바꿔요.","빈 땅을 눌러 오두막을 미리 보세요.","블록을 회수하거나 교체하세요.","확대","축소"],
 es:["Cambiar","Cabaña","Deshacer","Rehacer","Vista general","Elige un bloque y otro material sin coste.","Toca terreno libre para ver la cabaña.","Recupera un bloque o usa Cambiar.","Acercar","Alejar"],
 "pt-BR":["Trocar","Cabana","Desfazer","Refazer","Visão geral","Escolha um bloco e outro material sem custo.","Toque no terreno livre para ver a cabana.","Recupere um bloco ou use Trocar.","Ampliar","Reduzir"],
 fr:["Remplacer","Chalet","Annuler","Rétablir","Vue globale","Choisis un bloc puis un matériau sans frais.","Touche un terrain libre pour voir le chalet.","Récupère un bloc ou choisis Remplacer.","Zoom avant","Zoom arrière"],
 de:["Ersetzen","Hütte","Rückgängig","Wiederholen","Gesamtansicht","Wähle Block und Material. Der Tausch ist gratis.","Tippe auf freien Boden für die Vorschau.","Hole einen Block zurück oder wähle Ersetzen.","Vergrößern","Verkleinern"],
 it:["Cambia","Baita","Annulla","Ripeti","Vista intera","Scegli un blocco e un materiale senza costi.","Tocca un terreno libero per vedere la baita.","Recupera un blocco o scegli Cambia.","Ingrandisci","Riduci"],
 ru:["Замена","Домик","Отменить","Повторить","Общий вид","Выбери блок и материал. Замена бесплатна.","Нажми на свободный участок для просмотра.","Верни блок или выбери замену.","Приблизить","Отдалить"],
 hi:["बदलें","झोपड़ी","पूर्ववत करें","फिर करें","पूरा दृश्य","बिना खर्च के ब्लॉक और सामग्री चुनें।","झोपड़ी देखने के लिए खाली जगह पर टैप करें।","ब्लॉक वापस लें या बदलें।","बड़ा करें","छोटा करें"],
 ar:["استبدال","كوخ","تراجع","إعادة","عرض كامل","اختر مكعبًا ثم مادة بديلة مجانًا.","المس أرضًا خالية لمعاينة الكوخ.","استرجع مكعبًا أو اختر الاستبدال.","تكبير","تصغير"]
};
for(const [language,values] of Object.entries(workshopCopy))["replace","cabin","undo","redo","fit","replaceHint","cabinHint","noStock","zoomIn","zoomOut"].forEach((key,i)=>L[language][key]=values[i]);
const LION_ACTIONS=["wiggle","roll","proud"],LION_ACTION_ICONS={wiggle:"↝",roll:"⤿",proud:"✦"};
const CHARACTER_TYPES=["lion","otter"],CHARACTERS={lion:{actions:LION_ACTIONS,icons:LION_ACTION_ICONS,image:"/assets/lobby-thumbs/w480/assets__weightplay-character-boom-mane-lion-block-v1.webp?wp-media=f3107340e5ad257a"},otter:{actions:["wave","float","bubble"],icons:{wave:"↝",float:"≈",bubble:"◇"},image:"/assets/lobby-thumbs/w480/assets__weightplay-character-bubble-fin-otter-block-v1.webp?wp-media=202e121ec233a7d7"}};
function normalizeCharacter(kind,value){if(!CHARACTER_TYPES.includes(kind)||!value||!Number.isInteger(value.x)||!Number.isInteger(value.z)||Math.abs(value.x)>BOARD||Math.abs(value.z)>BOARD)return null;const actions=CHARACTERS[kind].actions;return{x:value.x,y:Number.isFinite(value.y)&&value.y>=0&&value.y<=MAXY+1?Math.round(value.y*100)/100:0,z:value.z,rotation:clean(value.rotation)%4,action:actions.includes(value.action)?value.action:actions[0]}}
function normalizeLion(value){return normalizeCharacter("lion",value)}
const LION_SCALE=.6;
function lionCollider(x,y,z){return{center:[x,y+.8,z],size:[1.16,1.65,1.16]}}
function characterCollider(kind,value){if(kind==="lion")return lionCollider(value.x,value.y,value.z);const yaw=value.rotation*Math.PI/2;return{center:[value.x-.12*Math.sin(yaw),value.y+.79,value.z-.12*Math.cos(yaw)],size:value.rotation%2?[1.55,1.58,1.12]:[1.12,1.58,1.55]}}
function placedCharacters(b){return CHARACTER_TYPES.filter(kind=>b[kind]).map(kind=>({kind,...b[kind]}))}
function lionSupport(b,x,y,z){if(y===0)return true;return b.blocks.some(q=>{const box=voxelBox(q);return Math.abs(box.center[0]-x)<.25&&Math.abs(box.center[2]-z)<.25&&box.size[0]>=.74&&box.size[2]>=.74&&Math.abs(box.center[1]+box.size[1]/2-y)<.015})}
function characterCellFree(b,kind,value){const box=characterCollider(kind,value);return !b.blocks.some(q=>overlaps(voxelBox(q),box))&&!placedCharacters(b).some(other=>other.kind!==kind&&overlaps(characterCollider(other.kind,other),box))}
function lionTarget(hit){if(!hit||hit.normal?.[1]!==1||!["ground","block"].includes(hit.kind))return null;const x=hit.kind==="ground"?hit.x:hit.center[0],z=hit.kind==="ground"?hit.z:hit.center[2],y=hit.kind==="ground"?0:Math.round((hit.center[1]+hit.size[1]/2)*100)/100;return Number.isInteger(x)&&Number.isInteger(z)?{x,y,z}:null}
function setCharacter(kind,change){if(!CHARACTER_TYPES.includes(kind))return{saved:false,reason:"invalid"};const b=readBuild();if(b.available===false)return{saved:false,reason:"storage-unavailable"};if(change){const value=normalizeCharacter(kind,change);if(!value||Math.abs(value.x)>landRadius()||Math.abs(value.z)>landRadius())return{saved:false,reason:"invalid"};if(!lionSupport(b,value.x,value.y,value.z))return{saved:false,reason:"support"};if(!characterCellFree(b,kind,value))return{saved:false,reason:"occupied"};b[kind]=value}else b[kind]=null;return commitConstruction(b,read())?{saved:true,kind,character:b[kind]}:{saved:false,reason:"storage-unavailable"}}
function characterSelection(kind,value){return{kind,...value,...characterCollider(kind,value),normal:[0,1,0]}}

function readBuild(){try{const x=JSON.parse(localStorage.getItem(BUILD)||localStorage.getItem(PREVIOUSBUILD)||localStorage.getItem(OLDERBUILD)||localStorage.getItem(LEGACYBUILD)||"null"),arr=Array.isArray(x?.blocks)?x.blocks:[];if(x&&![1,2].includes(x.version))return{version:2,blocks:[],available:false};if(x?.version===2){const seen=new Set();return{version:2,presetRevision:clean(x.presetRevision),worldLevel:clean(x.worldLevel),ownedBlocks:clean(x.ownedBlocks),creditedCount:clean(x.creditedCount),lion:normalizeLion(x.lion),otter:normalizeCharacter("otter",x.otter),blocks:arr.filter(b=>b&&typeof b.id==="string"&&materials.some(m=>m.id===b.type)&&[b.x,b.y,b.z].every(Number.isFinite)&&Math.abs(b.x)<=BOARD+1&&Math.abs(b.z)<=BOARD+1&&b.y>=-1&&b.y<MAXY&&(!b.size||(Array.isArray(b.size)&&b.size.length===3&&b.size.every(v=>Number.isFinite(v)&&v>0&&v<=3)))&&!seen.has(b.id)&&seen.add(b.id)).slice(0,MAXBLOCKS)}}const seen=new Set(),legacy=arr.filter(b=>b&&["stone","roof","wood","glass"].includes(b.type)&&[b.x,b.y,b.z].every(Number.isInteger)&&Math.abs(b.x)<=6&&Math.abs(b.z)<=6&&b.y>=0&&b.y<8&&!seen.has(`${b.x},${b.y},${b.z}`)&&seen.add(`${b.x},${b.y},${b.z}`)).slice(0,256).map((b,i)=>({...b,id:`legacy-${i}`,source:"earned"}));return{version:2,presetRevision:2,lion:null,otter:null,blocks:[...starterBlocks(),...legacy]}}catch{return{version:2,blocks:[],available:false}}}

// Rewards need a reliable snapshot: read() intentionally falls back for display,
// but its empty fallback cannot safely be used as the basis of a credit.
function creditSnapshot(){
 const record=x=>x!==null&&typeof x==="object"&&!Array.isArray(x);
 const number=x=>x==null||((typeof x==="number"||typeof x==="string")&&x!==""&&Number.isFinite(Number(x))&&Number(x)>=0&&Number(x)<=Number.MAX_SAFE_INTEGER);
 const snapshot=[],get=key=>{const raw=localStorage.getItem(key);snapshot.push([key,raw]);return raw};
 const raw=get(STORE),saved=raw===null?null:JSON.parse(raw);
 if(raw!==null&&(!record(saved)||![1,2,3].includes(saved.version)||(saved.worldSchema!=null&&saved.worldSchema!==1)))throw Error("invalid castle store");
 if(saved&&(![saved.castleMaterials,saved.starSand,saved.ownedBlocks,saved.worldLevel].every(number)||(saved.completions!=null&&(!record(saved.completions)||Object.values(saved.completions).some(v=>!v)))||(saved.badges!=null&&(!Array.isArray(saved.badges)||saved.badges.some(v=>typeof v!=="string")))||(saved.buildings!=null&&(!Array.isArray(saved.buildings)||saved.buildings.some(v=>typeof v!=="string")))||((saved.worldSchema===1||saved.version===3)&&saved.ownedBlocks==null)))throw Error("invalid castle data");
 let builder=null;
 for(const key of [BUILD,PREVIOUSBUILD,OLDERBUILD,LEGACYBUILD]){const value=get(key);if(value!==null){builder=JSON.parse(value);if(!record(builder)||![1,2].includes(builder.version)||![builder.worldLevel,builder.ownedBlocks,builder.creditedCount].every(number)||(builder.blocks!=null&&!Array.isArray(builder.blocks)))throw Error("invalid builder data");break}}
 // A builder without its receipt ledger cannot prove which rewards were claimed.
 if(!saved&&builder)throw Error("missing castle ledger");
 if(!saved)return{store:castleJournal().merge(empty(),true),snapshot};
 const legacyBuildings=normBuildings(saved.buildings,saved.version===1),castleMaterials=saved.castleMaterials==null?Math.floor(clean(saved.starSand)/LEGACY):clean(saved.castleMaterials),completions=saved.completions?{...saved.completions}:{};
 let owned=clean(saved.ownedBlocks);
 if(saved.worldSchema!==1&&saved.version!==3){if(builder?.version===2&&builder.worldLevel)owned=clean(builder.ownedBlocks)+Math.max(0,Object.keys(completions).length-clean(builder.creditedCount));else{const placed=Array.isArray(builder?.blocks)?builder.blocks.filter(b=>b&&b.source!=="starter").length:0;owned=Math.max(Object.keys(completions).length,castleMaterials+placed+buildings.filter(b=>legacyBuildings.includes(b.id)).reduce((n,b)=>n+b.cost,0))}}
 const store={...saved,version:2,worldSchema:1,worldLevel:Math.max(1,Math.min(6,Math.max(clean(saved.worldLevel),clean(builder?.worldLevel),legacyBuildings.length))),ownedBlocks:owned,castleMaterials,completions,badges:Array.isArray(saved.badges)?[...new Set(saved.badges)]:[],buildings:legacyBuildings};
 if(!Number.isSafeInteger(store.ownedBlocks)||!Number.isSafeInteger(store.castleMaterials))throw Error("invalid castle balance");
 return{store:castleJournal().merge(store,true),snapshot};
}
// Replayed wins may prove current progress but can never authorize a payment.
// Keep the check and observation inside the same snapshot as normal settlement.
function observeLegacyClear(gameId,stageId){
 if(!Number.isSafeInteger(stageId)||stageId<1)return{credited:false,reason:"invalid"};
 return creditFirstClear(gameId,"stage-"+stageId,true);
}
function creditFirstClear(gameId,completionId="first-completion",observeOnly=false){
 const g=String(gameId||"").trim();
 if(["animal-bus-jam","animal-folded-field","animal-skybridge-rivals","shadow-wolf"].includes(g.toLowerCase()))
  return withCastleLock(()=>creditFirstClearLocked(g,completionId,observeOnly))
   .catch(()=>({credited:false,reason:"storage-unavailable"}));
 return creditFirstClearLocked(g,completionId,observeOnly);
}
function creditFirstClearLocked(gameId,completionId,observeOnly){
 const g=String(gameId||"").trim(),c=String(completionId||"first-completion").trim();
 if(window.__weightPlayTabletopGameIds.has(g.toLowerCase()))return{credited:false,reason:"tabletop-excluded"};
 if(window.__weightPlayCastleBlockRewardExcludedGameIds.has(g.toLowerCase()))return{credited:false,reason:"game-reward-excluded"};
 if(!/^[a-z0-9][a-z0-9-]{0,63}$/i.test(g)||!/^[a-z0-9][a-z0-9._-]{0,63}$/i.test(c))return{credited:false,reason:"invalid"};
 if(["stage-endless","stage-infinite","stage-survival","endless","infinite","survival"].includes(c.toLowerCase()))return{credited:false,reason:"non-stage-clear"};
 let result;try{
  const {store,snapshot}=creditSnapshot();
  if(snapshot.some(([key,value])=>localStorage.getItem(key)!==value))return{credited:false,reason:"storage-unavailable"};
  result=castleJournal().settle(store,g,c,observeOnly);
 }catch{return{credited:false,reason:"storage-unavailable"}}
 if(!result.credited)return result;
 scheduleCastleNotice(g,c,silent=>{
  window.dispatchEvent(new Event("weightplay:castle-updated"));
  window.WonderAnalytics?.track?.("castle_first_clear_reward",{game_id:g,completion_id:c,reward_amount:1,reward_type:"castle_block"});
  window.dispatchEvent(new CustomEvent("weightplay:castle-reward",{detail:{gameId:g,completionId:c,amount:1,currency:"castle-block",silent}}));
 });
 return result;
}
function upgradeWorld(expectedLevel){const s=read(),next=nextWorldLevel(s);if(!next)return{upgraded:false,reason:"max-level"};if(expectedLevel!=null&&Number(expectedLevel)!==next.level)return{upgraded:false,reason:"stale"};if(ownedBlocks(s)<next.required)return{upgraded:false,reason:"not-enough",required:next.required,store:s};const previous=worldLevel(s);s.worldLevel=next.level;s.buildings=["hall",...buildings.slice(0,next.level-1).map(b=>b.id)];return save(s)?{upgraded:true,previous,level:next.level,store:s}:{upgraded:false,reason:"storage-unavailable"}}
function build(){const z=upgradeWorld();return{...z,built:z.upgraded}}
function voxelBox(b){const size=b.size||[.94,.94,.94];return{center:[b.x,b.y+.47,b.z],size:clean(b.rotation)%2?[size[2],size[1],size[0]]:size}}
function overlaps(a,b){return a.center.every((v,i)=>Math.abs(v-b.center[i])<(a.size[i]+b.size[i])/2-.06)}
function touches(a,b){return a.center.some((v,axis)=>{const gap=Math.abs(v-b.center[axis])-(a.size[axis]+b.size[axis])/2;return gap>=-.08&&gap<=.2&&a.center.every((q,i)=>i===axis||Math.abs(q-b.center[i])<(a.size[i]+b.size[i])/2-.16)})}
function commitConstruction(b,s,restoring=false){const previous=!restoring&&UI?.edit?readBuild():null;if(s.available===false||!storeWritable()||b.available===false)return false;b.worldLevel=worldLevel(s);b.ownedBlocks=ownedBlocks(s);b.creditedCount=Object.keys(s.completions).length;let oldBuild,oldStore,ready=false;try{oldBuild=localStorage.getItem(BUILD);oldStore=localStorage.getItem(STORE);ready=true;localStorage.setItem(STORE,JSON.stringify(s));localStorage.setItem(BUILD,JSON.stringify(b))}catch{if(ready)for(const [key,value] of [[STORE,oldStore],[BUILD,oldBuild]])try{value==null?localStorage.removeItem(key):localStorage.setItem(key,value)}catch{}return false}rememberLayout(previous,b);window.dispatchEvent(new Event("weightplay:castle-updated"));return true}
// Undo stores only local layout snapshots. Never roll back earnings, unlocks or claims.
const undoStack=[],redoStack=[];
function rememberLayout(before,after){
 if(!UI?.edit||!before||before.available===false)return;
 const signature=layoutSignature(after);
 if(signature===layoutSignature(before))return;
 undoStack.push({layout:before,signature});
 if(undoStack.length>24)undoStack.shift();
 redoStack.length=0;
}
function restoreLayout(reverse){
 const from=reverse?redoStack:undoStack,to=reverse?undoStack:redoStack;
 const entry=from.at(-1),current=readBuild(),store=read();
 if(!entry||current.available===false||entry.signature!==layoutSignature(current)){
  undoStack.length=redoStack.length=0;UI.status=t("resetStale");return;
 }
 const delta=current.blocks.length-entry.layout.blocks.length;
 if(store.castleMaterials+delta<0){UI.status=t("need",{n:-delta-store.castleMaterials});return}
 store.castleMaterials+=delta;
 if(!commitConstruction(entry.layout,store,true)){UI.status=t("save");return}
 from.pop();to.push({layout:current,signature:layoutSignature(entry.layout)});
 UI.selection=null;UI.status=t(reverse?"redo":"undo")+" ✓";
}
// Each cabin is composed entirely of ordinary level-one, removable unit blocks.
function cabinPlan(x,z,rotation){
 const cells=[];
 const add=(dx,y,dz,type)=>{
  for(let i=0;i<rotation;i++)[dx,dz]=[dz,-dx];
  cells.push({x:x+dx,y,z:z+dz,type,rotation,source:"earned"});
 };
 for(let dx=-1;dx<=1;dx++)for(let dz=-1;dz<=1;dz++){
  if((dx||dz)&&(dx!==0||dz!==1)){
   add(dx,0,dz,dx&&dz?"wood":"stone");
   add(dx,1,dz,dx&&dz?"wood":"glass");
  }
  add(dx,2,dz,"roof");
  if(!dx)add(dx,3,dz,"roof");
 }
 return cells;
}
const cabinCost=cabinPlan(0,0,0).length;
// Flood only through matching face-neighbours. Never collect diagonal or isolated decorations.
function paintPlan(b){
 const first=b.blocks.find(block=>block.id===UI.selection?.id);
 if(!first)return {cells:[],cost:0,hint:t("replaceHint")};
 const byPosition=new Map(b.blocks.filter(q=>q.type===first.type&&!q.size).map(q=>[[q.x,q.y,q.z].join(),q]));
 const ids=new Set([first.id]),queue=[first];
 for(const q of queue){
  if(q.size)continue;
  for(const step of [-1,1]){
   for(const key of [[q.x+step,q.y,q.z],[q.x,q.y+step,q.z],[q.x,q.y,q.z+step]]){
    const neighbour=byPosition.get(key.join());
    if(neighbour&&!ids.has(neighbour.id)){queue.push(neighbour);ids.add(neighbour.id)}
   }
  }
 }
 const type=UI.paintType||first.type;
 return {cells:[],cost:0,ids,type,signature:layoutSignature(b),changed:type!==first.type,
  hint:t("preview")+" · "+t(first.type)+" → "+t(type)+" × "+ids.size};
}
function applyPaint(){
 const plan=UI.plan,b=readBuild(),s=read();
 if(!plan.changed||!plan.ids||!materials.some(m=>m.id===plan.type&&m.level<=worldLevel(s)))return;
 if(plan.signature!==layoutSignature(b)){UI.status=t("resetStale");return}
 for(const block of b.blocks)if(plan.ids.has(block.id))block.type=plan.type;
 if(!commitConstruction(b,s)){UI.status=t("save");return}
 UI.status="✓ "+t(plan.type)+" × "+plan.ids.size;
 UI.selection.type=plan.type;UI.paintType=null;UI.group=false;
}
function preview(b,s){
 const selected=UI.selection,rotation=clean(UI.toolRotation)%4;
 if(CHARACTERS[selected?.kind])return {cells:[],cost:0,hint:t(selected.kind)};
 if(UI.mode==="replace"&&UI.group)return paintPlan(b);
 if(UI.mode==="replace")return {cells:[],cost:0,hint:t("replaceHint")};
 const cabin=UI.mode==="cabin",cost=cabin?cabinCost:1;
 const target=cabin?(selected?.kind==="ground"?faceTarget(selected):null):faceTarget(selected);
 if(!target)return {cells:[],cost,hint:t(cabin?"cabinHint":s.castleMaterials?"pickFace":"noStock")};
 const cells=cabin?cabinPlan(target.x,target.z,rotation):[{...target,type:UI.type,rotation,source:"earned"}];
 let reason;
 for(const cell of cells){
  reason=placementError(cell,b,s,cabin);
  if(reason)break;
 }
 if(!reason&&b.blocks.length+cost>MAXBLOCKS)reason="full";
 if(!reason&&s.castleMaterials<cost)reason="not-enough";
 const hint=reason==="not-enough"?(cabin?t("need",{n:cost-s.castleMaterials}):t("noStock")):reason?constructionError(reason):t(cabin?"cabin":"faceReady");
 return {cells,cost,hint,reason};
}
function buildCabin(){
 const b=readBuild(),s=read(),plan=preview(b,s);
 if(!plan.cells.length||plan.reason){UI.status=plan.hint;return}
 const stamp=Date.now().toString(36)+"-"+Math.random().toString(36).slice(2,9);
 b.blocks.push(...plan.cells.map((cell,i)=>({...cell,id:"cabin-"+stamp+"-"+i})));
 s.castleMaterials-=plan.cost;
 if(!commitConstruction(b,s)){UI.status=t("save");return}
 UI.selection=null;UI.status="✓ "+t("cabin")+" −"+plan.cost;
}
function replaceMaterial(type){
 const b=readBuild(),block=b.blocks.find(q=>q.id===UI.selection?.id);
 if(!block){UI.status=t("replaceHint");return}
 if(block.type===type){UI.status=t(type);return}
 block.type=type;
 if(!commitConstruction(b,read())){UI.status=t("save");return}
 UI.selection.type=type;UI.status="✓ "+t(type);
}
function placementError({x,y,z},b,s,connectedPlan=false){
 if(![x,y,z].every(Number.isFinite)||Math.abs(x)>landRadius(s)||Math.abs(z)>landRadius(s)||y<0||y>=MAXY)return "invalid";
 if(b.available===false)return "storage-unavailable";
 const box=voxelBox({x,y,z});
 if(b.blocks.some(q=>overlaps(box,voxelBox(q)))||placedCharacters(b).some(value=>overlaps(box,characterCollider(value.kind,value))))return "occupied";
 if(y>0&&!connectedPlan&&!b.blocks.some(q=>touches(box,voxelBox(q))))return "support";
}
function place(type,x,y,z,rotation=0){const s=read(),material=materials.find(m=>m.id===type);if(!material||![x,y,z].every(Number.isFinite)||Math.abs(x)>landRadius(s)||Math.abs(z)>landRadius(s)||y<0||y>=MAXY)return{placed:false,reason:"invalid"};if(worldLevel(s)<material.level)return{placed:false,reason:"locked",level:material.level};const b=readBuild(),reason=placementError({x,y,z},b,s);if(reason)return{placed:false,reason};if(b.blocks.length>=MAXBLOCKS)return{placed:false,reason:"full"};if(s.castleMaterials<1)return{placed:false,reason:"not-enough"};const id=`block-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,9)}`;b.blocks.push({id,type,x,y,z,rotation:clean(rotation)%4,source:"earned"});s.castleMaterials--;return commitConstruction(b,s)?{placed:true,id,store:s,builder:b}:{placed:false,reason:"storage-unavailable"}}
// Recover exactly one selected voxel. Neighbouring voxels stay in place.
function remove(x,y,z){const b=readBuild();if(b.available===false)return{removed:false,reason:"storage-unavailable"};const i=typeof x==="string"?b.blocks.findIndex(q=>q.id===x):b.blocks.findIndex(q=>q.x===x&&q.y===y&&q.z===z);if(i<0)return{removed:false,reason:"invalid"};const removed=b.blocks[i];if(placedCharacters(b).some(value=>{const box=voxelBox(removed);return value.y>0&&Math.abs(box.center[0]-value.x)<.25&&Math.abs(box.center[2]-value.z)<.25&&Math.abs(box.center[1]+box.size[1]/2-value.y)<.015}))return{removed:false,reason:"occupied"};b.blocks.splice(i,1);const s=read();s.castleMaterials++;return commitConstruction(b,s)?{removed:true,store:s}:{removed:false,reason:"storage-unavailable"}}
function layoutSignature(b){return JSON.stringify({blocks:b.blocks,lion:b.lion||null,otter:b.otter||null})}
function resetWorld(expected){const b=readBuild();if(b.available===false)return{reset:false,reason:"storage-unavailable"};if(expected!=null&&expected!==layoutSignature(b))return{reset:false,reason:"stale"};const recovered=b.blocks.length,s=read();b.blocks=[];b.lion=null;b.otter=null;s.castleMaterials+=recovered;return commitConstruction(b,s)?{reset:true,recovered,store:s}:{reset:false,reason:"storage-unavailable"}}
function turnBlock(id){const b=readBuild();if(b.available===false)return{rotated:false,reason:"storage-unavailable"};const block=b.blocks.find(q=>q.id===id);if(!block)return{rotated:false,reason:"invalid"};const before=voxelBox(block);block.rotation=(clean(block.rotation)+1)%4;const after=voxelBox(block);if(before.size.some((v,i)=>v!==after.size[i])&&b.blocks.some(q=>q.id!==id&&overlaps(after,voxelBox(q))))return{rotated:false,reason:"occupied"};if(placedCharacters(b).some(value=>!lionSupport(b,value.x,value.y,value.z)||overlaps(after,characterCollider(value.kind,value))))return{rotated:false,reason:"occupied"};return commitConstruction(b,read())?{rotated:true,rotation:block.rotation,block}:{rotated:false,reason:"storage-unavailable"}}
function initializeWorld(){try{const builder=JSON.parse(localStorage.getItem(BUILD)||"null"),store=JSON.parse(localStorage.getItem(STORE)||"null");if(store&&![1,2,3].includes(store.version))return false;if(builder?.version===2&&builder.worldLevel&&builder.presetRevision===2&&store?.worldSchema===1)return true;const b=readBuild(),s=read();if(b.available===false)return false;normalizeStarter(b,s);return commitConstruction(b,s)}catch{return false}}
function dailyDiamonds(s=read()){return daily[worldLevel(s)-1]}
function dailyDiamondBonus(s=read()){return dailyDiamonds(s)-daily[0]}
function dailyRewardState(){const d=new Date(),today=`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;try{const old=localStorage.getItem(DAILY),s=JSON.parse(old||"{}")||{};return{today,old,s,claimedToday:s.lastClaimDate===today||!!window.WeightPlayWallet?.read?.().rewards?.["lobby-daily:"+today],available:true,amount:dailyDiamonds()}}catch{return{today,claimedToday:false,available:false,amount:dailyDiamonds()}}}
function claimNow(){
 const wallet=window.WeightPlayWallet;
 if(wallet?.withTransaction&&!wallet.inTransaction())return wallet.withTransaction("lobby-daily",claimNow);
 const r=dailyRewardState();if(r.claimedToday)return{claimed:false,reason:"already-claimed"};
 if(!r.available||!wallet?.creditOnce)return{claimed:false,reason:"storage-unavailable"};
 let result;try{result=wallet.creditOnce("lobby-daily:"+r.today,r.amount)}catch{return{claimed:false,reason:"storage-unavailable"}}
 // The wallet receipt is authoritative if this legacy display cache cannot save.
 try{localStorage.setItem(DAILY,JSON.stringify({...r.s,lastClaimDate:r.today,totalClaims:clean(r.s.totalClaims)+1}))}catch{}
 window.WeightPlayAudio?.play?.("feedback.success");render();return{claimed:!result.alreadyClaimed,amount:result.receipt.amount}
}
async function claimDailyReward(){try{return navigator.locks?.request?await navigator.locks.request("weightplay-daily-reward",claimNow):claimNow()}catch{return{claimed:false,reason:"storage-unavailable"}}}
// A game with committed shared Result feedback may dismiss its duplicate notice.
// Keep ownership of the notice markup here; never dismiss another game's reward.
function dismissRewardNotice(gameId){const id=String(gameId||"").trim();if(!id)return 0;let removed=0;for(const entry of window.__weightPlayCastleQueuedNotices?.get(id)||[])entry.dismissed=true;const pending=window.__weightPlayCastlePendingNotices,waiting=pending?.get(id);if(waiting){for(const ready of waiting){window.removeEventListener("weightplay:castle-ready",ready);removed++}pending.delete(id)}for(const notice of document.querySelectorAll(".wpb-toast")){if(notice.dataset.wpbRewardGame!==id)continue;notice.remove();removed++}return removed}
const api=Object.freeze({key:STORE,builderKey:BUILD,builderVersion:13,rewardPerClear:1,read,readBuilder:readBuild,creditFirstClear,observeLegacyClear,dismissRewardNotice,build:lockedCastleAction(build,{built:false,upgraded:false}),upgradeWorld:lockedCastleAction(upgradeWorld,{upgraded:false}),worldLevel,ownedBlocks,landSize,placeBlock:lockedCastleAction(place,{placed:false}),removeBlock:lockedCastleAction(remove,{removed:false}),rotateBlock:lockedCastleAction(turnBlock,{rotated:false}),setCharacter:lockedCastleAction(setCharacter,{saved:false}),resetWorld:lockedCastleAction(resetWorld,{reset:false}),dailyDiamondBonus,dailyDiamonds,dailyRewardState,claimDailyReward,refresh:()=>render()});window.WeightPlayCastle=api;

const CUBE="/assets/weightplay-block-world-cube-v1.svg?v=20260930-publish-path-v2";
// The same small original pixel patterns power inventory icons and scene surfaces.
function tint(hex,amount){const c=color(hex);return c.map(v=>Math.max(0,Math.min(255,Math.round(v*255*amount))))}
function surfacePixels(m){const pixels=[];for(let y=0;y<8;y++)for(let x=0;x<8;x++){const hash=(x*17+y*31+x*y*7)%23;let hex=m.color,shade=.9+hash/115;switch(m.pattern){
case "brick":if(y%4===0||(x+(y<4?0:2))%4===0)shade=.64;break;
case "wood":shade=x%3===0?.7:1+(y%3)*.035;break;
case "roof":shade=y%3===0?.63:((x+Math.floor(y/3))%4===0?.83:1.1);break;
case "glass":if(x===0||y===0||x===7||y===7||x+y===6)hex=0xd9fcff;break;
case "leaf":shade=hash<7?.7:hash>17?1.32:1;break;
case "grain":shade=hash<5?.72:hash>17?1.25:1;break;
case "metal":shade=x===0||y===0||x===7||y===7?.68:x===1||y===1?1.3:1;if(x===5&&y===2)hex=0xfff4c3;break;
case "vein":if((x+y*2)%7===0)shade=.72;else if((x-y+8)%8===0)hex=m.id==="ice"?0xf1ffff:0xffffff;break;
case "rune":if((x===2&&y>1&&y<6)||(y===2&&x>1&&x<6)||(x===5&&y>2&&y<6))hex=0xa58bd7;break;
case "facet":hex=x+y<7?(x>y?0xdad4ff:0xafa0e1):(x>y?0x8069bf:0xc7b7f0);shade=1;break;
case "moss":hex=y<3&&hash>6?0x9aac5e:m.color;shade=hash<5?.7:1;break;
case "lava":if((x+y)%5===0||((x-y+8)%6===0))hex=hash%2?0xffb33f:0xf27028;else shade=.7;break;
case "aurora":hex=[0x69d9b4,0x58b9cc,0x9e86db,0x78caac][(y+Math.floor(x/3))%4];shade=1;break;
case "star":if((x===3&&y>1&&y<6)||(y===3&&x>1&&x<6))hex=0xffed9e;else if(hash===3)hex=0xa8d7f4;break;
case "void":{const d=Math.max(Math.abs(x-3.5),Math.abs(y-3.5));hex=d<1.5?0x201e39:d<2.5?0xb176c5:m.color;break}
case "pearl":hex=[0xf0dfdb,0xc7e6df,0xd3c7ea,0xf3ebd3][(Math.floor(x/2)+Math.floor(y/2))%4];shade=1;break;
case "galaxy":hex=hash<2?0xf4e7c1:Math.abs(y-x/2-2)<1.5?0x8870b0:m.color;break;
case "prism":hex=[0xe48893,0xf0c769,0x8bceb2,0x72bcd9,0xb499da][Math.floor((x+y)/3)%5];shade=1;break;
case "solar":hex=x===3||x===4||y===3||y===4?0xffed9c:hash<7?0xbf6735:m.color;break;
case "ancient":if((x===2&&y>1&&y<6)||(y===5&&x>1&&x<6)||(x===5&&y>1&&y<4))hex=0xdfca89;else if(hash<5)hex=0x3d5b55;break;
}pixels.push(tint(hex,shade))}return pixels}
const SURFACES=Object.fromEntries(materials.map(m=>[m.id,surfacePixels(m)]));
const MATERIAL_ATLAS=(()=>{const width=materials.length*8,data=new Uint8Array(width*8*4);materials.forEach((m,index)=>SURFACES[m.id].forEach((rgb,p)=>{const x=p%8,y=7-Math.floor(p/8),offset=(y*width+index*8+x)*4;data.set([...rgb,255],offset)}));return{width,data}})();
const MATERIAL_IMAGES=Object.fromEntries(materials.map(({id})=>{const c=document.createElement("canvas");c.width=c.height=96;const g=c.getContext("2d");if(!g)return[id,CUBE];const sides=[[[48,8],[88,30],[48,52],[8,30]],[[8,30],[48,52],[48,92],[8,70]],[[48,52],[88,30],[88,70],[48,92]]],at=(q,u,v)=>[q[0][0]+(q[1][0]-q[0][0])*u+(q[3][0]-q[0][0])*v,q[0][1]+(q[1][1]-q[0][1])*u+(q[3][1]-q[0][1])*v];sides.forEach((q,face)=>{for(let y=0;y<8;y++)for(let x=0;x<8;x++){g.fillStyle=`rgb(${SURFACES[id][y*8+x].map(v=>Math.min(255,Math.round(v*[1.12,.94,.73][face]))).join(",")})`;g.beginPath();[at(q,x/8,y/8),at(q,(x+1)/8,y/8),at(q,(x+1)/8,(y+1)/8),at(q,x/8,(y+1)/8)].forEach(([px,py],i)=>i?g.lineTo(px,py):g.moveTo(px,py));g.closePath();g.fill()}g.strokeStyle="#09242b99";g.lineWidth=1;g.beginPath();q.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.stroke()});return[id,c.toDataURL("image/png")]}));

const css=`
#weightplayCastle.wpb{order:16;margin:16px 0;padding:16px;border:2px solid #668f95;border-radius:10px;color:#f5f7ec;background:linear-gradient(145deg,#173f49,#0c2934);box-shadow:0 8px 0 #071d26}
.wpb *{box-sizing:border-box}.wpb-head,.wpb-row,.wpb-actions,.wpb-buildbar,.wpb-daily{display:flex;align-items:center;gap:10px}.wpb-head{justify-content:space-between}.wpb-title h2{margin:2px 0;font-size:clamp(26px,4vw,40px)}.wpb-title p{margin:4px 0;color:#b7d0d3}
.wpb-wallet-row{display:flex;align-items:center;gap:18px;flex-wrap:wrap;margin-top:10px}.wpb-resource{display:inline-flex;align-items:center;gap:6px;font-size:20px;min-width:0}.wpb-resource img{display:block;width:25px;height:auto}.wpb-resource strong{font-size:20px;overflow-wrap:anywhere}.wpb-wallet-row>button{margin-inline-start:auto}.wpb-sr{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}

.wpb-main{display:grid;grid-template-columns:minmax(0,1.45fr) minmax(250px,.55fr);gap:12px;margin-top:12px}.wpb-scene{position:relative;min-height:420px;border:2px solid #527b84;border-radius:10px;overflow:hidden;background:radial-gradient(circle at 50% 35%,#2b6169,#143944 65%,#0b2731)}.wpb-scene canvas{display:block;width:100%;height:100%;min-height:420px;touch-action:none}.wpb-note{pointer-events:none;position:absolute;top:10px;left:10px;padding:5px 8px;border-radius:6px;background:#071f29aa;color:#e7f4ef;font-size:12px}
.wpb-side{display:flex;flex-direction:column;gap:10px}.wpb-card{padding:13px;border:2px solid #456f79;border-radius:10px;background:linear-gradient(145deg,#214c56,#153640);box-shadow:0 4px 0 #071f29}.wpb-card h3{margin:0 0 8px;color:#ffd36c}.wpb-price{display:flex;align-items:center;gap:7px;font-weight:900;color:#ffe09a}.wpb-price img{width:25px}.wpb-progress{height:9px;border-radius:8px;background:#0b2730;overflow:hidden;margin:10px 0}.wpb-progress i{display:block;height:100%;background:linear-gradient(90deg,#f0b749,#ffe18b)}
.wpb-btn{min-height:42px;padding:8px 12px;border:2px solid #ffe4a0;border-radius:8px;color:#352510;background:linear-gradient(#ffdd7e,#e6a23d);box-shadow:0 3px 0 #80521c;font:inherit;font-weight:900;cursor:pointer}.wpb-btn:disabled{opacity:1;cursor:not-allowed;background:#ddc78b;color:#655438;border-color:#bda66b;box-shadow:none;filter:none}.wpb-btn.alt{border-color:#72949b;color:#eaf4f1;background:#173c46;box-shadow:0 3px 0 #071f29}.wpb-btn.sel{outline:3px solid #ffd36c}
.wpb-builder{display:grid;gap:8px}.wpb-mats{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}.wpb-mats button{padding:7px 4px}.wpb-status{min-height:20px;color:#ffd988;font-weight:700}.wpb-badges{margin-top:12px;padding-top:10px;border-top:1px solid #456f79;color:#bad0d4}
.wpb-character-row{margin-bottom:3px}.wpb-character-placed{position:absolute;right:3px;bottom:1px;color:#ffe09a;font-size:12px;pointer-events:none}.wpb-character-action{min-width:44px;min-height:44px;padding:3px!important;font-size:24px!important}.wpb-character-action.sel{background:#355b60}
.wpb-toast{position:fixed;z-index:10020;left:50%;bottom:max(4px,calc(env(safe-area-inset-bottom) + 4px));transform:translateX(-50%);display:flex;align-items:center;gap:10px;width:min(520px,calc(100% - 28px));padding:12px;border:2px solid #e2bd63;border-radius:10px;background:#fff2c9;color:#352b1b;box-shadow:0 10px 35px #0005;font-weight:900;pointer-events:none}.wpb-toast img{width:38px}.wpb-toast a{display:inline-flex;align-items:center;justify-content:center;box-sizing:border-box;min-width:44px;min-height:44px;margin-inline-start:auto;color:#315b50;pointer-events:auto}.wpb-toast a:focus-visible{outline:3px solid #315b50;outline-offset:2px;border-radius:2px}
@media(max-width:760px){#weightplayCastle.wpb{padding:11px}.wpb-main{grid-template-columns:1fr}.wpb-scene,.wpb-scene canvas{min-height:330px}.wpb-head{align-items:flex-start}.wpb-title h2{font-size:27px}.wpb-mats{grid-template-columns:repeat(2,1fr)}}@media(max-width:390px){.wpb-scene,.wpb-scene canvas{min-height:280px}.wpb-btn{padding:7px 9px;font-size:13px}}
/* Compact preview; editing controls occupy only the explicitly opened dialog. */
#weightplayCastle.wpb{border-radius:4px}.wpb-btn{min-height:44px;border-radius:4px;appearance:none;-webkit-appearance:none;-webkit-text-fill-color:currentColor}.wpb-btn.alt:disabled{background:#1a3740;color:#a7bbb9;border-color:#546e72;box-shadow:none}.wpb-wallet-row .wpb-btn.is-claimed:disabled{background:#254d4c;color:#c8e6d8;border-color:#638c7e;box-shadow:none}.wpb-btn:focus-visible{outline:3px solid #a8f0fa;outline-offset:3px}
.wpb-main{grid-template-columns:minmax(0,1fr)}.wpb-side{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center}.wpb-upgrade{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:4px 12px;padding:10px 12px;border-radius:4px}.wpb-upgrade h3{font-size:12px;margin:0}.wpb-upgrade>strong{grid-column:1;font-size:18px}.wpb-upgrade .wpb-price{grid-column:2;grid-row:1 / span 2;font-size:14px}.wpb-upgrade .wpb-progress{grid-column:1;margin:3px 0;height:6px}.wpb-upgrade>small{grid-column:1;font-size:12px}.wpb-upgrade .wpb-actions{grid-column:2;grid-row:3 / span 2;justify-content:flex-end}.wpb-edit-entry{display:flex;align-items:center;justify-content:center;gap:10px;min-height:50px;max-width:100%}
.wpb-scene{min-height:340px;border-radius:4px}.wpb-scene canvas{height:340px;min-height:0}.wpb-gem{display:inline-block;width:22px;height:22px;flex:0 0 22px;clip-path:polygon(25% 0,75% 0,100% 35%,50% 100%,0 35%);background:conic-gradient(from 45deg at 50% 35%,#d5fcff,#168ab3,#68e5f2,#e8ffff,#299fc5)}
.wpb-editor{width:min(1100px,calc(100% - 24px));max-width:none;max-height:calc(100dvh - 24px);margin:auto;padding:16px;border:2px solid #638d93;border-radius:4px;background:#12343e;color:#f5f7ec;overflow:auto;overscroll-behavior:contain;box-shadow:0 16px 60px #0009}.wpb-editor::backdrop{background:#03151ee0}.wpb-editor-head{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:12px}.wpb-editor-head h2{margin:0;font-size:22px;color:#ffe09a}.wpb-editor .wpb-main{margin:0;grid-template-columns:minmax(0,1.4fr) minmax(260px,.6fr);align-items:start}.wpb-editor .wpb-side{display:flex}.wpb-editor .wpb-side>section{width:100%}.wpb-editor .wpb-scene canvas{height:420px}.wpb-editor .wpb-mats{grid-template-columns:repeat(4,minmax(0,1fr))}.wpb-editor .wpb-builder{order:-1;padding:10px}.wpb-touch-help{margin:0;font-size:13px;color:#bad0d4;line-height:1.5}.wpb-mats .wpb-material{padding:4px;min-width:0;display:grid;place-items:center}.wpb-material img{display:block;width:min(64px,100%);height:auto;aspect-ratio:1;object-fit:contain;pointer-events:none}.wpb-material.sel{background:#355b60}.wpb-material{position:relative}.wpb-material.is-locked{opacity:.65;outline:none}.wpb-material.is-locked img{filter:grayscale(.9)}.wpb-material-lock{position:absolute;inset:auto 0 1px;background:#09262ee6;font-size:11px;line-height:20px;color:#e3ecec}.wpb-editor-stock{display:flex;align-items:center;gap:6px;color:#ffe09a}.wpb-editor-stock img{width:22px;height:auto}.wpb-progress-help{grid-column:1 / -1;margin:4px 0 0;font-size:11px;color:#bad0d4;line-height:1.4}.wpb-upgrade-dialog{width:min(440px,calc(100% - 24px));max-height:calc(100dvh - 24px);overflow:auto;overscroll-behavior:contain;background:#12343e;color:#f5f7ec;border:2px solid #d6bd72;border-radius:6px;padding:18px;box-shadow:0 18px 70px #000a}.wpb-upgrade-dialog::backdrop{background:#03151ee0}.wpb-upgrade-dialog h2{margin:0;font-size:22px;color:#ffe09a}.wpb-upgrade-level{margin:12px 0;font-size:24px;font-weight:900}.wpb-upgrade-level span{color:#ffd36c}.wpb-upgrade-benefits{display:grid;gap:10px}.wpb-upgrade-benefits>div{display:grid;grid-template-columns:24px minmax(0,1fr);gap:4px 8px;align-items:center;border:1px solid #456f79;background:#173f49;padding:10px;border-radius:4px}.wpb-upgrade-benefits strong{grid-column:2;color:#ffe09a;direction:ltr;font-size:19px}.wpb-upgrade-dialog h3{font-size:14px;margin:14px 0 6px}.wpb-unlocks{display:flex;gap:8px;margin-bottom:12px}.wpb-unlocks img{width:58px;height:58px}.wpb-dialog-actions{display:flex;justify-content:flex-end;gap:8px;flex-wrap:wrap;margin-top:12px}.wpb-editor .wpb-scene{position:sticky;top:0}.wpb-builder{border-radius:4px}.wpb-status:empty{display:none}.wpb-scene.is-growing{animation:wpb-grow .9s ease-out}@keyframes wpb-grow{0%{filter:brightness(.8);transform:translateY(4px)}40%{filter:brightness(1.25);transform:translateY(-2px)}100%{filter:brightness(1);transform:translateY(0)}}
@media(max-width:760px){.wpb-side{grid-template-columns:minmax(0,1fr)}.wpb-edit-entry{width:100%}.wpb-scene{min-height:0}.wpb-scene canvas{height:300px;min-height:0}.wpb-editor{padding:10px}.wpb-editor-head h2{font-size:19px}.wpb-editor .wpb-main{grid-template-columns:minmax(0,1fr);gap:10px}.wpb-editor .wpb-scene{position:relative;min-height:0}.wpb-editor .wpb-scene canvas{height:clamp(200px,38dvh,320px);min-height:0}.wpb-editor .wpb-note{max-width:calc(100% - 20px);font-size:11px}.wpb-editor .wpb-btn{min-height:44px}.wpb-title h2{font-size:26px}.wpb-title p{font-size:13px}.wpb-card{min-width:0}.wpb-editor-head .wpb-btn{max-width:55%;white-space:normal}}
.wpb-level-guide{margin-top:12px;border-top:1px solid #456f79;padding-top:10px}.wpb-level-guide summary{color:#ffe09a;cursor:pointer;min-height:44px;display:list-item;align-content:center;font-weight:700}.wpb-level-guide table{width:100%;border-collapse:collapse;table-layout:fixed;font-size:14px}.wpb-level-guide th,.wpb-level-guide td{padding:8px 4px;text-align:center;border-bottom:1px solid #456f7966;overflow-wrap:anywhere}.wpb-level-guide thead img{width:22px;height:auto;vertical-align:middle}.wpb-level-guide thead .wpb-gem{vertical-align:middle}.wpb-level-guide tbody .is-current{background:#274e55;color:#ffe09a}.wpb-level-guide tbody th{font-weight:700}.wpb-wallet-row .wpb-gem{margin:0}@media(max-width:390px){.wpb-wallet-row{gap:12px}.wpb-wallet-row>button{font-size:12px;padding:7px 8px}.wpb-resource,.wpb-resource strong{font-size:18px}.wpb-level-guide table{font-size:13px}}
/* Keep the viewport and feedback slot stable while selecting or placing materials. */
.wpb-editor{box-sizing:border-box;width:min(1440px,calc(100vw - 16px));height:min(900px,calc(100svh - 16px));max-height:calc(100svh - 16px);padding:12px;overflow:hidden}.wpb-editor[open]{display:grid;grid-template-rows:auto minmax(0,1fr)}.wpb-editor-head{margin:0 0 10px;min-height:44px}.wpb-editor .wpb-main{min-height:0;height:100%;grid-template-columns:minmax(0,1fr) minmax(320px,360px);align-items:stretch}.wpb-editor .wpb-scene{position:relative;box-sizing:border-box;min-width:0;min-height:0;height:100%;overflow:hidden}.wpb-editor .wpb-scene canvas{height:100%;min-height:0}.wpb-editor .wpb-side{min-height:0;height:100%;overflow:auto;scrollbar-gutter:stable;overscroll-behavior:contain}.wpb-editor .wpb-side>section{flex-shrink:0;box-sizing:border-box}.wpb-editor .wpb-mats{grid-template-columns:repeat(6,minmax(0,1fr));gap:5px}.wpb-editor .wpb-material{height:52px;min-height:44px;padding:2px;box-sizing:border-box}.wpb-editor .wpb-material img{width:min(46px,100%);height:auto}.wpb-editor .wpb-buildbar{display:flex;gap:8px;flex-wrap:wrap}.wpb-editor .wpb-status,.wpb-editor .wpb-status:empty{display:block;box-sizing:border-box;height:40px;min-height:40px;overflow:auto;overscroll-behavior:contain;line-height:20px}.wpb-editor .wpb-buildbar [data-a="turn"]{min-width:84px;direction:ltr}.wpb-editor .wpb-buildbar [data-a="turn"] span{font-size:24px;vertical-align:middle}
@media(max-width:760px){.wpb-editor .wpb-main{grid-template-columns:minmax(0,1fr);grid-template-rows:minmax(0,1.1fr) minmax(0,.9fr);gap:10px}.wpb-editor .wpb-scene canvas{height:100%;min-height:0}.wpb-editor .wpb-material{height:52px}.wpb-editor .wpb-note{max-width:calc(100% - 20px)}}
@media(max-width:360px){.wpb-editor .wpb-mats{grid-template-columns:repeat(5,minmax(0,1fr))}}
.wpb-reset-entry{margin-inline-start:auto;border-color:#b18c79!important;color:#f5d4c6!important}.wpb-danger{border-color:#ffbc9e;background:linear-gradient(#e8a37f,#c67d60)}.wpb-reset-dialog p{line-height:1.6;overflow-wrap:anywhere}

.wpb-editor .wpb-mats[hidden]{display:none!important}
.wpb-editor .wpb-poses,.wpb-editor .wpb-paint{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}
.wpb-editor .wpb-paint{grid-template-columns:repeat(2,minmax(0,1fr))}
.wpb-editor .wpb-poses .wpb-btn,.wpb-editor .wpb-paint .wpb-btn{min-width:0;overflow-wrap:anywhere;line-height:1.2;font-size:14px!important;padding:4px}
.wpb-editor .wpb-poses [aria-pressed=true],.wpb-editor .wpb-paint [aria-pressed=true]{color:#ffecb8;border-color:#ffda89;box-shadow:inset 0 -3px #f0b85e;background:#275f63}
.wpb-editor .wpb-modes{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}
.wpb-editor .wpb-modes button{padding:5px;font-size:14px;line-height:1.2;overflow-wrap:anywhere}
.wpb-editor .wpb-modes button[aria-pressed=true],.wpb-editor .wpb-material.sel{border-color:#ffd887;background:#275f63;color:#fff2c9;box-shadow:inset 0 -3px #f0b85e}
.wpb-editor .wpb-editor-stock{padding:1px 4px;gap:6px}
.wpb-editor .wpb-status{margin-inline-start:4px;flex:1;color:#c6ebe6;font-size:13px;line-height:19px;}
.wpb-editor .wpb-buildbar{gap:6px}
.wpb-editor .wpb-tool,.wpb-editor .wpb-buildbar .wpb-btn{min-width:44px;min-height:44px;padding:4px 8px;font-size:14px}
.wpb-editor .wpb-tool{font-size:23px;line-height:1}
.wpb-editor .wpb-buildbar .wpb-tool{font-size:23px}
.wpb-editor .wpb-btn:disabled{opacity:.62}
.wpb-editor .wpb-scene canvas:focus-visible{outline:3px solid #ffdb82;outline-offset:-4px}
.wpb-editor .wpb-buildbar [data-a=turn]{min-width:70px;display:flex;align-items:center;justify-content:center;gap:3px}
.wpb-editor [data-a=remove]{flex:1;overflow-wrap:anywhere}
.wpb-editor .wpb-camera{position:absolute;display:flex;gap:6px;inset-inline-end:8px;bottom:9px}
.wpb-editor .wpb-camera .wpb-btn{background:#12343ee8;border:1px solid #87c5bd;box-shadow:0 2px #062128}
.wpb-editor .wpb-scene{background:radial-gradient(ellipse at 50% 18%,#43878a,#184853 63%,#0c2d36)}
.wpb-editor .wpb-build-cabin img{width:20px;vertical-align:middle}
.wpb-editor .wpb-builder{align-content:start;min-width:0;padding:9px}
.wpb-editor .wpb-material{height:48px}
.wpb-editor .wpb-character-row{margin-bottom:0;display:flex;align-items:center;gap:8px}
.wpb-editor .wpb-character-row .wpb-material{width:48px}
.wpb-editor .wpb-character-row .wpb-reset-entry{font-size:13px;padding:6px;max-width:55%;overflow-wrap:anywhere}
.wpb-editor .wpb-material.sel{outline-offset:0}
.wpb-editor .wpb-mats button:focus-visible,.wpb-editor .wpb-btn:focus-visible{outline:3px solid white;outline-offset:1px}
@media(max-width:760px){.wpb-editor{padding:8px}.wpb-editor .wpb-builder{padding:6px;gap:6px}.wpb-editor .wpb-main{grid-template-rows:minmax(0,1fr) minmax(0,1fr)}.wpb-editor .wpb-side{scrollbar-gutter:auto}.wpb-editor .wpb-editor-head{gap:5px;margin-bottom:5px}.wpb-editor .wpb-editor-head h2{font-size:17px}.wpb-editor .wpb-editor-head button{font-size:13px}.wpb-editor .wpb-note{font-size:11px}}
@media(max-height:490px) and (min-width:560px){.wpb-editor{padding:6px}.wpb-editor .wpb-main{grid-template-columns:minmax(0,1fr) minmax(280px,37%);grid-template-rows:minmax(0,1fr)}.wpb-editor .wpb-mats{grid-template-columns:repeat(5,minmax(0,1fr))}.wpb-editor .wpb-builder{padding:5px;gap:6px}.wpb-editor .wpb-editor-head{margin-bottom:4px}.wpb-editor .wpb-note{inset:4px auto auto 4px;font-size:10px}}
@media(max-width:345px){.wpb-editor .wpb-status{font-size:12px}.wpb-editor .wpb-buildbar .wpb-btn{padding:3px}}
@media(prefers-reduced-motion:no-preference){.wpb-editor .wpb-btn:active:not(:disabled){transform:translateY(2px)}.wpb-editor .wpb-status{animation:wpb-reveal .2s ease-out}@keyframes wpb-reveal{from{transform:translateY(3px);opacity:.45}}}
/* The whole construction surface leaves normal flow in Cards & Board. */
#weightplayCastle[hidden]{display:none!important}
@media(prefers-reduced-motion:reduce){.wpb-scene.is-growing{animation:none}}
`;const st=document.createElement("style");st.textContent=css;document.head.append(st);

function mat4(){return new Float32Array(16)}function ident(o){o.fill(0);o[0]=o[5]=o[10]=o[15]=1;return o}
function mul(o,a,b){const r=new Float32Array(16);for(let c=0;c<4;c++)for(let r0=0;r0<4;r0++)r[c*4+r0]=a[r0]*b[c*4]+a[4+r0]*b[c*4+1]+a[8+r0]*b[c*4+2]+a[12+r0]*b[c*4+3];o.set(r);return o}
function perspective(o,fovy,asp,n,f){const q=1/Math.tan(fovy/2);o.fill(0);o[0]=q/asp;o[5]=q;o[10]=(f+n)/(n-f);o[11]=-1;o[14]=2*f*n/(n-f);return o}
function look(o,e,c,u=[0,1,0]){let zx=e[0]-c[0],zy=e[1]-c[1],zz=e[2]-c[2],zl=Math.hypot(zx,zy,zz);zx/=zl;zy/=zl;zz/=zl;let xx=u[1]*zz-u[2]*zy,xy=u[2]*zx-u[0]*zz,xz=u[0]*zy-u[1]*zx,xl=Math.hypot(xx,xy,xz);xx/=xl;xy/=xl;xz/=xl;const yx=zy*xz-zz*xy,yy=zz*xx-zx*xz,yz=zx*xy-zy*xx;ident(o);o[0]=xx;o[1]=yx;o[2]=zx;o[4]=xy;o[5]=yy;o[6]=zy;o[8]=xz;o[9]=yz;o[10]=zz;o[12]=-(xx*e[0]+xy*e[1]+xz*e[2]);o[13]=-(yx*e[0]+yy*e[1]+yz*e[2]);o[14]=-(zx*e[0]+zy*e[1]+zz*e[2]);return o}
const faces=[[[0,0,1],[0,0,1],[1,0,1],[1,1,1],[0,0,1],[1,1,1],[0,1,1]],[[0,0,-1],[1,0,0],[0,0,0],[0,1,0],[1,0,0],[0,1,0],[1,1,0]],[[1,0,0],[1,0,1],[1,0,0],[1,1,0],[1,0,1],[1,1,0],[1,1,1]],[[-1,0,0],[0,0,0],[0,0,1],[0,1,1],[0,0,0],[0,1,1],[0,1,0]],[[0,1,0],[0,1,1],[1,1,1],[1,1,0],[0,1,1],[1,1,0],[0,1,0]],[[0,-1,0],[0,0,0],[1,0,0],[1,0,1],[0,0,0],[1,0,1],[0,0,1]]];
function color(hex){return[((hex>>16)&255)/255,((hex>>8)&255)/255,(hex&255)/255]}
class Scene{
constructor(canvas){this.c=canvas;this.gl=canvas.getContext("webgl",{antialias:true,alpha:true});if(!this.gl)throw Error("WebGL");this.active=true;this.mode=UI?.edit?"editor":"overview";this.yaw=.52;this.pitch=this.mode==="editor"?.62:.5;this.zoom=20;this.target=[0,1,0];this.autoCamera=true;this.needsFit=true;this.ptr=new Map();this.started=performance.now();this.lastFrame=0;this.reducedMotion=matchMedia("(prefers-reduced-motion: reduce)");this.init();this.bind();this.draw();this.observer=new ResizeObserver(()=>this.draw());this.observer.observe(canvas);if(placedCharacters(readBuild()).length&&!this.reducedMotion.matches)this.animate()}
shader(t,s){const g=this.gl,x=g.createShader(t);g.shaderSource(x,s);g.compileShader(x);if(!g.getShaderParameter(x,g.COMPILE_STATUS))throw Error(g.getShaderInfoLog(x));return x}
init(){const g=this.gl,v=this.shader(g.VERTEX_SHADER,'attribute vec3 p,n,c;attribute vec2 uv;attribute float textured;uniform mat4 m;varying mediump vec3 vc;varying mediump vec2 vuv;varying mediump float vt,light;void main(){light=.60+.40*max(dot(normalize(n),normalize(vec3(.5,1.,.35))),0.);vc=c*light;vuv=uv;vt=textured;gl_Position=m*vec4(p,1.);}'),f=this.shader(g.FRAGMENT_SHADER,'precision mediump float;uniform sampler2D atlas;varying mediump vec3 vc;varying mediump vec2 vuv;varying mediump float vt,light;void main(){gl_FragColor=vec4(mix(vc,texture2D(atlas,vuv).rgb*light,vt),1.);}');this.pr=g.createProgram();g.attachShader(this.pr,v);g.attachShader(this.pr,f);g.linkProgram(this.pr);g.deleteShader(v);g.deleteShader(f);if(!g.getProgramParameter(this.pr,g.LINK_STATUS))throw Error(g.getProgramInfoLog(this.pr));this.buf=g.createBuffer();this.ap=g.getAttribLocation(this.pr,"p");this.an=g.getAttribLocation(this.pr,"n");this.ac=g.getAttribLocation(this.pr,"c");this.au=g.getAttribLocation(this.pr,"uv");this.at=g.getAttribLocation(this.pr,"textured");this.um=g.getUniformLocation(this.pr,"m");this.us=g.getUniformLocation(this.pr,"atlas");this.texture=g.createTexture();g.bindTexture(g.TEXTURE_2D,this.texture);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,MATERIAL_ATLAS.width,8,0,g.RGBA,g.UNSIGNED_BYTE,MATERIAL_ATLAS.data);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.NEAREST);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MAG_FILTER,g.NEAREST);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE);g.enable(g.DEPTH_TEST);g.enable(g.CULL_FACE);g.clearColor(0,0,0,0)}
cube(a,x,y,z,w,h,d,col,meta={kind:"structure"}){const rotation=meta.kind==="block"?clean(meta.rotation)%4:0,turn=(px,pz)=>rotation===1?[pz,-px]:rotation===2?[-px,-pz]:rotation===3?[-pz,px]:[px,pz];this.boxes?.push({...meta,center:[x,y,z],size:rotation%2?[d,h,w]:[w,h,d]});const index=meta.kind==="block"?materials.findIndex(m=>m.id===meta.type):-1;for(const F of faces){const n=F[0],[nx,nz]=turn(n[0],n[2]);for(const P of F.slice(1)){const [px,pz]=turn((P[0]-.5)*w,(P[2]-.5)*d),u=n[0]?P[2]:P[0],v=n[1]?P[2]:P[1],tu=(Math.max(0,index)*8+.5+u*7)/MATERIAL_ATLAS.width,tv=(.5+v*7)/8;a.push(x+px,y+(P[1]-.5)*h,z+pz,nx,n[1],nz,...col,tu,tv,index>=0?1:0)}}}

camera(){const cp=Math.cos(this.pitch),sp=Math.sin(this.pitch),sy=Math.sin(this.yaw),cy=Math.cos(this.yaw),out=[sy*cp,sp,cy*cp];return{eye:this.target.map((v,i)=>v+out[i]*this.zoom),out,right:[cy,0,-sy],up:[-sy*sp,cp,-cy*sp]}}
fitCamera(){const radius=landRadius(),blocks=readBuild().blocks,lo=[Infinity,Infinity,Infinity],hi=[-Infinity,-Infinity,-Infinity],points=[];const corners=(center,size)=>{for(const x of [-1,1])for(const y of [-1,1])for(const z of [-1,1])points.push(center.map((v,i)=>v+[x,y,z][i]*size[i]/2))};corners([0,-.31,0],[radius*2+2,.62,radius*2+2]);for(const b of blocks){const box=voxelBox(b);box.center.forEach((v,i)=>{lo[i]=Math.min(lo[i],v-box.size[i]/2);hi[i]=Math.max(hi[i],v+box.size[i]/2)});corners(box.center,box.size)}for(const value of placedCharacters(readBuild())){const box=characterCollider(value.kind,value);corners(box.center,box.size)}this.target=blocks.length?[(lo[0]+hi[0])*.2,Math.max(.5,Math.min(5,(lo[1]+hi[1])*.32)),(lo[2]+hi[2])*.2]:[0,.4,0];const pose=this.camera(),tanV=Math.tan(FOV/2),tanH=tanV*this.c.width/this.c.height,dot=(a,b)=>a.reduce((n,v,i)=>n+v*b[i],0);let distance=8;for(const p of points){const v=p.map((q,i)=>q-this.target[i]);distance=Math.max(distance,dot(v,pose.out)+Math.max(Math.abs(dot(v,pose.right))/tanH,Math.abs(dot(v,pose.up))/tanV))}this.zoom=Math.min(140,distance*1.055)}

geometry(){this.boxes=[];const a=[],s=read(),b=readBuild(),radius=landRadius(s),tileA=color(0x438579),tileB=color(0x376f69);for(let x=-radius;x<=radius;x++)for(let z=-radius;z<=radius;z++)this.cube(a,x,-.11,z,.94,.22,.94,(x+z)&1?tileA:tileB,{kind:"ground",x,z});this.cube(a,0,-.42,0,radius*2+2,.4,radius*2+2,color(0x805d35),{kind:"base"});for(const block of b.blocks){
 const paint=UI?.edit&&UI.plan?.ids?.has(block.id);
 this.voxel(a,paint?{...block,type:UI.plan.type}:block);
}if(b.lion)this.lion(a,b.lion);if(b.otter)this.otter(a,b.otter);if(UI?.edit&&UI.selection){const selected=UI.selection;const live=this.boxes.find(box=>box.kind===selected.kind&&(selected.id?box.id===selected.id:box.center.every((v,i)=>Math.abs(v-selected.center[i])<.001)));if(live&&!CHARACTERS[selected.kind]){
 this.highlight(a,{...live,normal:selected.normal});
 const plan=UI.plan;
 if(plan?.cells.length)this.outline(a,plan);
}else if(!live)UI.selection=null}return new Float32Array(a)}
voxel(a,b){const box=voxelBox(b),col=materials.find(m=>m.id===b.type)?.color||0xb9aa91;this.cube(a,...box.center,...(b.size||[.94,.94,.94]),color(col),{kind:"block",...b})}
// Original cuboid rig inspired by the homepage art: stepped flaming mane, square face,
// cream muzzle, red cape, paw medallion and bright-tipped tail. +Z is Leo's face.
lion(a,lion){const animated=!this.reducedMotion.matches,t=animated?(performance.now()-this.started)/1000:0,wiggle=lion.action==="wiggle"&&animated,roll=lion.action==="roll"&&animated,proud=lion.action==="proud"&&animated;
 const spin=roll?t*2.8:0,lean=roll?spin:proud?.12:0,drop=roll?Math.abs(Math.sin(spin))*.85+(1-Math.cos(spin))*.4:0,sway=wiggle?Math.sin(t*8)*.16:0,bob=wiggle?Math.abs(Math.sin(t*8))*.07:proud?Math.abs(Math.sin(t*2))*.04:0;
 const yaw=lion.rotation*Math.PI/2,cy=Math.cos(yaw),sy=Math.sin(yaw),cr=Math.cos(lean),sr=Math.sin(lean);
 const part=(x,y,z,w,h,d,hex,group="body")=>{const vertices=[];this.cube(vertices,x+(group==="body"?sway:0),y+(group==="head"&&proud?.12:0),z,w,h,d,color(hex),{kind:"detail"});for(let i=0;i<vertices.length;i+=12){let px=vertices[i],py=vertices[i+1]-.85,pz=vertices[i+2];const rx=px*cr-py*sr,ry=px*sr+py*cr;vertices[i]=lion.x+(rx*cy+pz*sy)*LION_SCALE;vertices[i+1]=lion.y+(ry+.85+bob+drop)*LION_SCALE;vertices[i+2]=lion.z+(-rx*sy+pz*cy)*LION_SCALE;const nx=vertices[i+3],ny=vertices[i+4],nz=vertices[i+5];vertices[i+3]=(nx*cr-ny*sr)*cy+nz*sy;vertices[i+4]=nx*sr+ny*cr;vertices[i+5]=-(nx*cr-ny*sr)*sy+nz*cy}a.push(...vertices)};
 // Contact paws, tunic, cape and the curled tipped tail.
 for(const x of [-.4,.4]){part(x,.28,.28,.34,.56,.42,0xe9a02d);part(x,.11,.48,.42,.2,.42,0xffd883);part(x,.19,-.45,.34,.38,.4,0xd88c22)}
 part(0,.83,-.12,1.02,.86,.82,0xe4a02a);part(0,1.03,-.55,1.18,.82,.16,0xa8242b);part(0,.85,-.68,1.38,.72,.14,0xc82f34);
 for(const x of [-.67,.67]){part(x,1.01,.02,.27,.72,.35,0xe4a02a);part(x,1.12,.24,.33,.34,.3,0xffcf6e)}
 part(0,1.12,.37,.54,.32,.12,0xffe29e);part(0,1.16,.45,.29,.28,.12,0x653314);part(0,1.11,.53,.16,.11,.07,0xffd261);
 for(const x of [-.095,-.032,.032,.095])part(x,1.23,.53,.045,.045,.07,0xffd261);
 part(0,.55,-.75,.19,.18,.63,0xd68a1d);part(.12,.7,-1.05,.18,.17,.35,0xe7a02a);part(.21,.81,-1.2,.3,.3,.28,0xffb526);
 // Mane is built from offset orange/gold blocks around a central square face.
 part(0,1.79,.18,1.35,1.28,.73,0xe47a15,"head");
 for(const x of [-.74,.74])for(const y of [1.38,1.82,2.22])part(x,y,.19,.31,.36,.54,(y===1.82?0xf59919:0xffb02a),"head");
 for(const x of [-.54,-.18,.18,.54]){part(x,2.43,.15,.39,.3,.51,x<0?0xffbe2b:0xf18412,"head");part(x,1.24,.18,.35,.26,.48,0xc9600e,"head")}
 part(0,1.77,.63,.99,.91,.22,0xffc035,"head");
 for(const x of [-.3,.3]){part(x,1.89,.77,.21,.27,.08,0xfff2d1,"head");part(x,1.88,.82,.13,.2,.045,0x422319,"head");part(x,2.1,.79,.28,.09,.09,0x734023,"head")}
 part(0,1.59,.79,.69,.33,.23,0xffe1a2,"head");part(0,1.66,.94,.29,.13,.1,0x6d3b25,"head");part(0,1.47,.92,.28,.035,.03,0x713a23,"head");
 if(proud)part(-.91,1.42,.5,.3,.26,.38,0xffdc83);
 this.boxes.push({kind:"lion",...lionCollider(lion.x,lion.y,lion.z),...lion});
 }
// Bubble Fin Nori: square goggles, teal explorer coat, cream box muzzle,
// coral charm and small cubic water tools match the approved character art.
otter(a,value){const animated=!this.reducedMotion.matches,t=animated?(performance.now()-this.started)/1000:0,wave=value.action==="wave"&&animated,float=value.action==="float"&&animated,bubble=value.action==="bubble"&&animated,yaw=value.rotation*Math.PI/2,cy=Math.cos(yaw),sy=Math.sin(yaw),lean=float?Math.sin(t*1.8)*.09:0,cr=Math.cos(lean),sr=Math.sin(lean),bob=animated?Math.sin(t*(float?1.8:2.5))*(float?.055:.018):0;
 const part=(x,y,z,w,h,d,hex,group="body")=>{const vertices=[];if(group==="paw"&&wave)y+=Math.sin(t*5)*.15;this.cube(vertices,x,y,z,w,h,d,color(hex),{kind:"detail"});for(let i=0;i<vertices.length;i+=12){const px=vertices[i],py=vertices[i+1]-.8,pz=vertices[i+2],rx=px*cr-py*sr,ry=px*sr+py*cr;vertices[i]=value.x+(rx*cy+pz*sy)*.6;vertices[i+1]=value.y+(ry+.8+bob)*.6;vertices[i+2]=value.z+(-rx*sy+pz*cy)*.6;const nx=vertices[i+3],ny=vertices[i+4],nz=vertices[i+5];vertices[i+3]=(nx*cr-ny*sr)*cy+nz*sy;vertices[i+4]=nx*sr+ny*cr;vertices[i+5]=-(nx*cr-ny*sr)*sy+nz*cy}a.push(...vertices)};
 const brown=0x98613f,cream=0xffe4b6,teal=0x218b95,light=0x55cbd1;
 for(const x of [-.32,.32]){part(x,.23,0,.35,.46,.4,brown);part(x,.1,.2,.43,.2,.55,0xb87849);part(x,.09,.45,.38,.16,.1,0xd79963)}
 part(0,.81,-.08,.83,1.03,.68,brown);part(0,.76,.3,.51,.73,.15,cream);
 for(const x of [-.44,.44]){part(x,.97,-.04,.23,.85,.78,teal);part(x,.56,.17,.24,.18,.74,light)}
 part(0,1.23,-.43,1.03,.26,.15,teal);part(0,1.19,.32,.7,.16,.14,light);
 for(const x of [-.64,.64]){part(x,1.05,.1,.34,.55,.42,teal);part(x,1.07,.32,.36,.11,.4,cream);part(x,1.13,.48,.3,.25,.3,brown,x<0?"paw":"body")}
 for(let i=0;i<4;i++)part(.27-i*.18,1.15-i*.17,.41,.2,.2,.08,0x925434);
 part(0,.8,.49,.14,.39,.07,0xf47556);part(0,.79,.5,.33,.1,.09,0xffa177);part(.12,.88,.5,.08,.21,.08,0xf47556);
 // Tail steps back and up; the turquoise end carries orbiting square water tools.
 part(0,.35,-.62,.31,.26,.57,brown);part(.12,.44,-.98,.35,.28,.4,0xb5784c);part(.19,.62,-1.18,.35,.39,.27,teal);part(.19,.82,-1.19,.25,.16,.25,cream);
 part(0,1.85,.07,1.03,.97,.7,brown);for(const x of [-.62,.62]){part(x,2.12,.06,.27,.34,.34,0xae744d);part(x,2.13,.25,.14,.2,.09,0xe1ab76)}
 for(const x of [-.29,.29]){part(x,1.89,.47,.25,.34,.1,0xfff3db);part(x,1.86,.53,.14,.22,.04,0x133b40);part(x-.025,1.93,.56,.045,.075,.02,0xffffff);part(x,1.58,.52,.4,.24,.18,cream)}
 part(0,1.61,.58,.56,.22,.21,cream);part(0,1.74,.71,.22,.13,.12,0x41302a);part(0,1.47,.58,.26,.09,.04,0x73452e);
 part(0,2.18,.02,1.15,.13,.81,teal);
 for(const x of [-.3,.3]){part(x,2.25,.47,.53,.42,.15,0xeac15f);part(x,2.25,.56,.38,.28,.06,0x299fcc);part(x-.07,2.3,.6,.12,.09,.025,0xb6f8ff)}
 part(0,2.25,.48,.12,.14,.17,teal);
 for(let i=0;i<3;i++){const phase=t*1.7+i*2.1,r=bubble?.23:.14,x=-.66+Math.cos(phase)*r,y=1.55+Math.sin(phase)*r,z=.58+Math.sin(phase*.7)*r;part(x,y,z,.12,.12,.12,0x5bd8ec);part(x-.02,y+.025,z+.065,.05,.045,.015,0xe1ffff)}
 part(.22,.98,-1.22,.14,.14,.14,0x71e1ee);
 this.boxes.push({kind:"otter",...value,...characterCollider("otter",value)});
}
animate(){if(this.disposed||!this.active||!placedCharacters(readBuild()).length||this.reducedMotion.matches)return;this.raf=requestAnimationFrame(now=>{this.raf=null;if(this.disposed||!this.active)return;if(now-this.lastFrame>40&&document.visibilityState==="visible"&&placedCharacters(readBuild()).length&&!this.reducedMotion.matches){this.lastFrame=now;this.draw()}this.animate()})}

setActive(active){if(this.disposed||this.active===active)return;this.active=active;cancelAnimationFrame(this.raf);this.raf=null;for(const id of this.ptr.keys()){if(this.c.hasPointerCapture(id))this.c.releasePointerCapture(id)}this.ptr.clear();this.lastPinch=0;if(active){this.draw();if(placedCharacters(readBuild()).length&&!this.reducedMotion.matches)this.animate()}}

resize(){const g=this.gl,d=Math.min(devicePixelRatio||1,1.7),w=Math.max(1,Math.floor(this.c.clientWidth*d)),h=Math.max(1,Math.floor(this.c.clientHeight*d));if(this.c.width!==w||this.c.height!==h){this.c.width=w;this.c.height=h;if(this.autoCamera)this.needsFit=true}g.viewport(0,0,w,h)}
draw(){if(this.disposed||!this.active)return;const g=this.gl;this.resize();if(this.needsFit){this.fitCamera();this.needsFit=false}const ar=this.c.width/this.c.height,eye=this.camera().eye,P=mat4(),V=mat4(),M=mat4();perspective(P,FOV,ar,.1,300);look(V,eye,this.target);mul(M,P,V);const data=this.geometry();g.bindBuffer(g.ARRAY_BUFFER,this.buf);g.bufferData(g.ARRAY_BUFFER,data,g.DYNAMIC_DRAW);g.clear(g.COLOR_BUFFER_BIT|g.DEPTH_BUFFER_BIT);g.useProgram(this.pr);const S=48;for(const [loc,off,size] of [[this.ap,0,3],[this.an,3,3],[this.ac,6,3],[this.au,9,2],[this.at,11,1]]){g.enableVertexAttribArray(loc);g.vertexAttribPointer(loc,size,g.FLOAT,false,S,off*4)}g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,this.texture);g.uniform1i(this.us,0);g.uniformMatrix4fv(this.um,false,M);g.drawArrays(g.TRIANGLES,0,data.length/12)}
outline(a,plan){
 const col=color(plan.reason?0xff654c:0x75ffdb);
 for(const cell of plan.cells){
  const center=[cell.x,cell.y+.47,cell.z],r=.48;
  for(let axis=0;axis<3;axis++)for(const q of [-r,r])for(const v of [-r,r]){
   const p=[...center],size=[.048,.048,.048];
   p[(axis+1)%3]+=q;p[(axis+2)%3]+=v;size[axis]=1;
   this.cube(a,...p,...size,col,{kind:"detail"});
  }
 }
}
highlight(a,hit){const face=faces.find(f=>f[0].every((v,i)=>v===hit.normal[i]));if(!face)return;for(const p of face.slice(1)){const point=p.map((v,i)=>hit.center[i]+(v-.5)*hit.size[i]+hit.normal[i]*.012);a.push(...point,...hit.normal,1,.78,.16,0,0,0)}}
pick(clientX,clientY){const rect=this.c.getBoundingClientRect();if(!rect.width||!rect.height)return null;const norm=v=>{const d=Math.hypot(...v);return v.map(x=>x/d)},cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],origin=this.camera().eye,forward=norm(this.target.map((v,i)=>v-origin[i])),right=norm(cross(forward,[0,1,0])),up=cross(right,forward),x=((clientX-rect.left)/rect.width*2-1)*Math.tan(FOV/2)*(this.c.width/this.c.height),y=(1-(clientY-rect.top)/rect.height*2)*Math.tan(FOV/2),direction=norm(forward.map((v,i)=>v+x*right[i]+y*up[i]));let best=null,distance=Infinity;
// Pick the whole ground cell, including the decorative grooves between tiles.
if(direction[1]<0){
 const d=-origin[1]/direction[1],x=Math.round(origin[0]+d*direction[0]),z=Math.round(origin[2]+d*direction[2]);
 if(d>=0&&Math.abs(x)<=landRadius()&&Math.abs(z)<=landRadius()){
  distance=d;best={kind:"ground",x,z,normal:[0,1,0],center:[x,-.11,z],size:[.94,.22,.94]};
 }
}
for(const box of this.boxes||[]){if(["base","detail","ground"].includes(box.kind))continue;let near=-Infinity,far=Infinity,normal=[0,0,0],valid=true;for(let axis=0;axis<3;axis++){const low=box.center[axis]-box.size[axis]/2,high=box.center[axis]+box.size[axis]/2;if(Math.abs(direction[axis])<1e-8){if(origin[axis]<low||origin[axis]>high){valid=false;break}continue}const a=(low-origin[axis])/direction[axis],b=(high-origin[axis])/direction[axis],entry=Math.min(a,b);if(entry>near){near=entry;normal=[0,0,0];normal[axis]=direction[axis]>0?-1:1}far=Math.min(far,Math.max(a,b));if(far<Math.max(near,0)){valid=false;break}}if(valid&&near>=0&&near<distance){distance=near;best={...box,normal}}}return best}
bind(){const c=this.c;
this.releasePointers=()=>{
 for(const id of this.ptr.keys())if(c.hasPointerCapture(id))c.releasePointerCapture(id);
 this.ptr.clear();this.lastPinch=0;if(UI)UI.mouseTap=null;
};
window.addEventListener("blur",this.releasePointers);
c.addEventListener("pointerdown",e=>{if(!this.active||e.button!==0||this.ptr.size>=2)return;c.setPointerCapture(e.pointerId);this.ptr.set(e.pointerId,{x:e.clientX,y:e.clientY,sx:e.clientX,sy:e.clientY,tap:true});if(this.ptr.size>1){for(const p of this.ptr.values())p.tap=false;const p=[...this.ptr.values()];this.lastPinch=Math.hypot(p[0].x-p[1].x,p[0].y-p[1].y)}});
c.addEventListener("pointermove",e=>{if(!this.active)return;const old=this.ptr.get(e.pointerId);if(!old)return;const now={...old,x:e.clientX,y:e.clientY};if(Math.hypot(now.x-now.sx,now.y-now.sy)>7){now.tap=false;if(UI)UI.mouseTap=null;}this.ptr.set(e.pointerId,now);if(this.ptr.size===1&&!now.tap){this.autoCamera=false;this.yaw-=(now.x-old.x)*.008;this.pitch=Math.max(.2,Math.min(1.15,this.pitch+(now.y-old.y)*.006))}else if(this.ptr.size===2){this.autoCamera=false;const p=[...this.ptr.values()],d=Math.hypot(p[0].x-p[1].x,p[0].y-p[1].y);if(d>1&&this.lastPinch>1)this.zoom=Math.max(6,Math.min(140,this.zoom*this.lastPinch/d));this.lastPinch=d}this.draw()});
const end=(e,cancel=false)=>{if(!this.active)return;const p=this.ptr.get(e.pointerId),tap=!cancel&&p?.tap&&this.ptr.size===1&&Math.hypot(e.clientX-p.sx,e.clientY-p.sy)<=7;this.ptr.delete(e.pointerId);if(this.ptr.size<2)this.lastPinch=0;if(!tap&&UI)UI.mouseTap=null;if(tap&&UI?.edit){const hit=this.pick(e.clientX,e.clientY),last=UI.mouseTap,now=performance.now(),double=UI.mode==="place"&&e.pointerType==="mouse"&&hit?.kind==="block"&&last?.id===hit.id&&now-last.time<=450&&Math.hypot(e.clientX-last.x,e.clientY-last.y)<=7;UI.mouseTap=e.pointerType==="mouse"&&hit?.kind==="block"&&!double?{id:hit.id,time:now,x:e.clientX,y:e.clientY}:null;UI.selection=hit;if(CHARACTERS[hit?.kind])UI.mode="place";if(double){void lockedCastleAction(remove,{removed:false})(hit.id).then(z=>{if(!UI)return;if(z.removed)UI.selection=null;UI.status=z.removed?"✓ "+t("remove")+" +1":constructionError(z.reason);render()})}else UI.status=CHARACTERS[hit?.kind]?t(hit.kind):"";render()}};
c.addEventListener("pointerup",e=>end(e));c.addEventListener("pointercancel",e=>end(e,true));c.addEventListener("lostpointercapture",e=>{this.ptr.delete(e.pointerId);if(this.ptr.size<2)this.lastPinch=0});
c.addEventListener("wheel",e=>{if(!this.active)return;e.preventDefault();if(UI)UI.mouseTap=null;this.autoCamera=false;this.zoom=Math.max(6,Math.min(140,this.zoom*Math.exp(Math.max(-120,Math.min(120,e.deltaY))*.0015)));this.draw()},{passive:false});
c.addEventListener("keydown",e=>{if(!this.active)return;if(!["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","+","-","=","Enter"].includes(e.key))return;e.preventDefault();if(UI)UI.mouseTap=null;this.autoCamera=false;if(e.key==="ArrowLeft")this.yaw-=.15;if(e.key==="ArrowRight")this.yaw+=.15;if(e.key==="ArrowUp")this.pitch=Math.min(1.15,this.pitch+.08);if(e.key==="ArrowDown")this.pitch=Math.max(.2,this.pitch-.08);if(["+","=","-"].includes(e.key))this.zoom=Math.max(6,Math.min(140,this.zoom+(e.key==="-"?2:-2)));this.draw();if(e.key==="Enter"&&UI?.edit){const r=c.getBoundingClientRect();UI.selection=this.pick(r.left+r.width/2,r.top+r.height/2);if(CHARACTERS[UI.selection?.kind])UI.mode="place";UI.status="";render();document.querySelector(".wpb-editor canvas")?.focus({preventScroll:true})}})
}

dispose(){window.removeEventListener("blur",this.releasePointers);this.disposed=true;cancelAnimationFrame(this.raf);this.observer?.disconnect();this.ptr.clear();try{this.gl.deleteBuffer(this.buf);this.gl.deleteTexture(this.texture);this.gl.deleteProgram(this.pr);this.gl.getExtension("WEBGL_lose_context")?.loseContext()}catch{}}
}

let UI=null,scene=null,midnight,editorOverflow=null,worldHallNeedsRender=false;
function worldHallActive(){return !document.body.matches('.general-lobby-page[data-game-hall]:not([data-game-hall="games"])')}
function syncWorldHall(){
 const m=document.querySelector("#weightplayCastle");if(!m)return;
 const active=worldHallActive(),returnFocus=!active&&m.contains(document.activeElement);
 if(!active){
  if(UI?.edit||UI?.upgrade||UI?.reset){
   UI.edit=false;UI.upgrade=null;UI.reset=null;UI.mouseTap=null;
   m.querySelectorAll("dialog[open]").forEach(dialog=>dialog.close());
   editorScroll(false);worldHallNeedsRender=true;
  }
  scene?.setActive(false);
 }
 m.inert=!active;m.hidden=!active;
 if(returnFocus)document.querySelector(`[data-hall-tab="${document.body.dataset.gameHall}"]`)?.focus({preventScroll:true});
 if(active){if(worldHallNeedsRender){worldHallNeedsRender=false;render()}else scene?.setActive(true)}
}
function editorScroll(open){if(open&&editorOverflow===null){editorOverflow={overflow:document.documentElement.style.overflow,y:window.scrollY};document.documentElement.style.overflow="hidden"}else if(!open&&editorOverflow!==null){document.documentElement.style.overflow=editorOverflow.overflow;window.scrollTo({top:editorOverflow.y,behavior:"instant"});editorOverflow=null}}
function closeEditor(){if(!UI)return;UI.edit=false;UI.reset=null;UI.mouseTap=null;UI.status="";render();document.querySelector('[data-a="edit"]')?.focus({preventScroll:true})}
function icon(){return `<img src="${CUBE}" alt="">`}
// Keep half-grid legacy roof/bridge faces aligned; normal unit blocks still attach one grid step away.
function faceTarget(hit){if(!hit||CHARACTERS[hit.kind])return null;if(hit.kind==="ground")return hit.normal[1]===1?{x:hit.x,y:0,z:hit.z}:null;const coordinates=hit.center.map((v,i)=>Math.round((v-(i===1?.47:0)+hit.normal[i]*(hit.size[i]/2+.53))*100)/100);return{x:coordinates[0],y:coordinates[1],z:coordinates[2]}}
function constructionError(reason,level){return t(reason==="locked"?"unlockAt":["full","occupied","support","invalid"].includes(reason)?reason:reason==="not-enough"?"need":"save",{n:level||1})}
function characterActions(){const kind=UI.selection?.kind,value=CHARACTERS[kind]&&readBuild()[kind];if(!value)return"";return CHARACTERS[kind].actions.map(action=>{const label=t(kind+action[0].toUpperCase()+action.slice(1));return`<button class="wpb-btn alt wpb-character-action ${value.action===action?"sel":""}" data-a="character-action" data-action="${action}" title="${label}" aria-label="${label}" aria-pressed="${value.action===action}"><span aria-hidden="true">${CHARACTERS[kind].icons[action]}</span> ${label}</button>`}).join("")}
function materialImage(id){return `<img src="${MATERIAL_IMAGES[id]}" alt="" width="96" height="96" draggable="false">`}
function upgradeCard(s){const next=nextWorldLevel(s),owned=ownedBlocks(s),level=worldLevel(s);return `<section class="wpb-card wpb-upgrade"><h3>${t("level",{n:level})}</h3><strong>${next?t("level",{n:next.level}):t("maxLevel")}</strong><div class="wpb-price">${icon()}<span>${owned}${next?` / ${next.required}`:""}</span></div>${next?`<div class="wpb-progress"><i style="width:${Math.min(100,owned/next.required*100)}%"></i></div><small>${owned<next.required?t("need",{n:next.required-owned}):t("owned")}</small><div class="wpb-actions"><button class="wpb-btn" data-a="upgrade" ${owned<next.required?"disabled":""}>${t("upgrade")}</button></div>`:""}<p class="wpb-progress-help">${t("progressHint")}</p></section>`}
function levelGuide(s){return `<details class="wpb-level-guide" ${UI.infoOpen?"open":""}><summary>${t("levelInfo")}</summary><table><caption class="wpb-sr">${t("levelInfo")}</caption><thead><tr><th scope="col">${t("levelLabel")}</th><th scope="col" title="${t("owned")}" aria-label="${t("owned")}">${icon()}</th><th scope="col" title="${t("dailyIncome")}" aria-label="${t("dailyIncome")}"><span class="wpb-gem" aria-hidden="true"></span></th><th scope="col">${t("land")}</th></tr></thead><tbody>${worldLevels.map((entry,i)=>`<tr class="${worldLevel(s)===i+1?"is-current":""}"><th scope="row">Lv.${i+1}</th><td>${entry.required}</td><td>${daily[i]}</td><td><bdi>${landSize(i+1)}×${landSize(i+1)}</bdi></td></tr>`).join("")}</tbody></table></details>`}
function upgradeDialog(){const u=UI.upgrade;if(!u)return "";const unlocked=materials.filter(m=>m.level>u.before&&m.level<=u.after);return `<dialog class="wpb-upgrade-dialog" aria-labelledby="wpbUpgradeTitle"><h2 id="wpbUpgradeTitle">${t(u.completed?"upgraded":"upgradeTitle")}</h2><div class="wpb-upgrade-level">Lv.${u.before} <span aria-hidden="true">→</span> Lv.${u.after}</div><div class="wpb-upgrade-benefits"><div><span class="wpb-gem" aria-hidden="true"></span><span>${t("dailyIncome")}</span><strong>${daily[u.before-1]} → ${daily[u.after-1]}</strong></div><div><span aria-hidden="true">▦</span><span>${t("land")}</span><strong>${landSize(u.before)}×${landSize(u.before)} → ${landSize(u.after)}×${landSize(u.after)}</strong></div></div><h3>${t("unlocks")}</h3><div class="wpb-unlocks">${unlocked.map(m=>`<div title="${t(m.id)}" aria-label="${t(m.id)}">${materialImage(m.id)}</div>`).join("")}</div><p class="wpb-touch-help">${t("progressHint")}</p><p class="wpb-status" role="status">${u.error||""}</p><div class="wpb-dialog-actions">${u.completed?"":`<button class="wpb-btn alt" data-a="dismiss-upgrade">${t("cancel")}</button>`}<button class="wpb-btn" data-a="${u.completed?"dismiss-upgrade":"confirm-upgrade"}">${t(u.completed?"close":"confirm")}</button></div></dialog>`}
function resetDialog(){const pending=UI.reset;if(!pending)return"";return`<dialog class="wpb-upgrade-dialog wpb-reset-dialog" aria-labelledby="wpbResetTitle" aria-describedby="wpbResetDescription"><h2 id="wpbResetTitle">${t("resetTitle")}</h2><p id="wpbResetDescription">${t("resetBody",{n:pending.count})}</p><p class="wpb-status" role="status">${pending.error||""}</p><div class="wpb-dialog-actions"><button class="wpb-btn alt" data-a="cancel-reset" autofocus>${t("cancel")}</button><button class="wpb-btn wpb-danger" data-a="confirm-reset">${t("resetConfirm")}</button></div></dialog>`}
function dismissReset(){UI.reset=null;render();document.querySelector('.wpb-editor [data-a="reset"]')?.focus({preventScroll:true})}
function toolButton(a,glyph,disabled=false){
 return `<button type="button" class="wpb-btn alt wpb-tool" data-a="${a}" title="${t(a)}" aria-label="${t(a)}" ${disabled?"disabled":""}><span aria-hidden="true">${glyph}</span></button>`;
}
function tools(){
 const selected=UI.selection,actor=CHARACTERS[selected?.kind],editable=actor||selected?.kind==="block";
 const angle=editable&&UI.mode!=="cabin"?selected.rotation:UI.toolRotation;
 return `<div class="wpb-buildbar">
  ${toolButton("undo","↶",!undoStack.length)}${toolButton("redo","↷",!redoStack.length)}
  <button class="wpb-btn alt" data-a="turn" title="${t(actor?"lionFace":"turn")}" aria-label="${t(actor?"lionFace":"turn")}"><span aria-hidden="true">⟳</span> ${clean(angle)%4*90}°</button>
  <button class="wpb-btn alt" data-a="remove" ${editable?"":"disabled"}>${t("remove")}</button>
 </div>
 ${actor?`<div class="wpb-poses">${characterActions()}</div>`:""}`;
}
function modes(s){
 const mode=UI.mode||"place",plan=UI.plan;
 return `<div class="wpb-modes">${["place","replace","cabin"].map(k=>`<button class="wpb-btn alt" data-a="mode" data-type="${k}" aria-pressed="${mode===k}">${t(k)}</button>`).join("")}</div>
 <div class="wpb-editor-stock">${icon()} <strong dir="ltr">${s.castleMaterials}${plan.cells.length&&!plan.reason?" → "+(s.castleMaterials-plan.cost):""}</strong>
 <span role="status" class="wpb-status" aria-live="polite">${UI.status||plan.hint}</span></div>
 ${mode==="replace"?`<div class="wpb-paint"><button class="wpb-btn alt" data-a="group" aria-pressed="${!!UI.group}">${UI.group?"✓ ":""}${t("group")}</button><button class="wpb-btn" data-a="apply" ${plan.changed?"":"disabled"}>${t("apply")}${plan.ids?" × "+plan.ids.size:""}</button></div>`:""}
 ${tools()}
 ${mode==="cabin"?`<button class="wpb-btn wpb-build-cabin" data-a="build-cabin" ${plan.reason||!plan.cells.length?"disabled":""}>${t("place")} · ${t("cabin")} ${icon()} × ${cabinCost}</button>`:""}`;
}
function render(){
 const m=document.querySelector("#weightplayCastle");if(!m)return;
 // Hidden refreshes defer their scene work until Game World returns.
 if(!worldHallActive()){worldHallNeedsRender=true;syncWorldHall();return}
 m.hidden=false;m.inert=false;worldHallNeedsRender=false;
 const mode=UI?.edit?"editor":"overview",camera=scene?.mode===mode?{yaw:scene.yaw,pitch:scene.pitch,zoom:scene.zoom,target:[...scene.target],autoCamera:scene.autoCamera,needsFit:scene.needsFit}:null,active=document.activeElement?.dataset||{},scroll=document.querySelector(".wpb-editor .wpb-side")?.scrollTop||0;
 if(UI&&(UI.mode!=="replace"||UI.selection?.kind!=="block"))UI.paintType=null;
 if(!UI){UI={type:"stone",selection:null,edit:false,status:"",upgrade:null,toolRotation:0,infoOpen:false};m.className="wpb"}
 const s=read(),r=dailyRewardState(),w=window.WeightPlayWallet?.read?.()||{diamonds:0},level=worldLevel(s);m.dir=loc()==="ar"?"rtl":"ltr";
 UI.plan=UI.edit?preview(readBuild(),s):null;
 m.innerHTML=`<div class="wpb-head"><div class="wpb-title"><small>WEIGHTPLAY</small><h2 id="wpCastleTitle" data-runtime-localize="off">${t("title")}</h2><p>${t("intro")}</p></div></div>
 <div class="wpb-wallet-row"><span class="wpb-resource" title="${t("diamondBalance")}" aria-label="${t("diamondBalance")} ${w.diamonds}"><span class="wpb-gem" aria-hidden="true"></span><strong>${w.diamonds}</strong></span><span class="wpb-resource" title="${t("available")}" aria-label="${t("available")} ${s.castleMaterials}">${icon()}<strong>${s.castleMaterials}</strong></span><button class="wpb-btn ${r.claimedToday?"is-claimed":""}" data-a="claim" ${r.claimedToday||!r.available||!window.WeightPlayWallet?"disabled":""}>${r.claimedToday?t("claimed"):t("claim",{n:r.amount})}</button></div>
 ${UI.edit?`<dialog class="wpb-editor" aria-labelledby="wpbEditorTitle"><header class="wpb-editor-head"><h2 id="wpbEditorTitle">${t("edit")}</h2><button class="wpb-btn alt" data-a="close" autofocus>${t("close")} ×</button></header>`:""}<div class="wpb-main"><div class="wpb-scene ${UI.growing>Date.now()?"is-growing":""}"><canvas aria-label="${t("title")}" title="${UI.edit?t("doubleClickHint"):t("title")}" tabindex="0"></canvas><div class="wpb-note">${t("level",{n:level})} · ${landSize(level)}×${landSize(level)} · ${t("rotate")}</div>${UI.edit?`<div class="wpb-camera">${UI.selection?.center?toolButton("focus","◎"):""}${toolButton("zoomOut","−")}${toolButton("fit","⌖")}${toolButton("zoomIn","+")}</div>`:""}</div>
 <div class="wpb-side">${upgradeCard(s)}
 ${UI.edit?`<section class="wpb-card wpb-builder">${modes(s)}<div class="wpb-mats wpb-character-row">${CHARACTER_TYPES.map(kind=>`<button class="wpb-btn alt wpb-material ${UI.selection?.kind===kind?"sel":""}" data-a="character" data-type="${kind}" title="${t(kind)}" aria-label="${t(kind)}" aria-pressed="${UI.selection?.kind===kind}"><img src="${CHARACTERS[kind].image}" alt="" width="96" height="96" draggable="false">${readBuild()[kind]?`<span class="wpb-character-placed" aria-hidden="true">✓</span>`:""}</button>`).join("")}<button class="wpb-btn alt wpb-reset-entry" data-a="reset" aria-haspopup="dialog" ${!readBuild().blocks.length&&!placedCharacters(readBuild()).length?"disabled":""}>${t("resetAll")}</button></div><div class="wpb-mats" ${UI.mode==="cabin"?"hidden":""}>${materials.map(({id,level:required})=>{const locked=level<required;return `<button class="wpb-btn alt wpb-material ${(UI.mode==="replace"?(UI.group?UI.plan.type:UI.selection?.type):UI.type)===id&&!CHARACTERS[UI.selection?.kind]?"sel":""} ${locked?"is-locked":""}" data-a="mat" data-type="${id}" title="${t(id)}${locked?` · ${t("unlockAt",{n:required})}`:""}" aria-label="${t(id)}${locked?` · ${t("unlockAt",{n:required})}`:""}" aria-disabled="${locked}">${materialImage(id)}${locked?`<span class="wpb-material-lock"><span aria-hidden="true">🔒</span> Lv.${required}</span>`:""}</button>`}).join("")}</div></section>`:`<button class="wpb-btn wpb-edit-entry" data-a="edit" aria-haspopup="dialog">${t("edit")} <span aria-hidden="true">▦</span></button>`}</div></div>${UI.edit?"</dialog>":""}<div class="wpb-badges">${t("owned")} <strong>${ownedBlocks(s)}</strong> · ${t("land")} ${landSize(level)}×${landSize(level)}</div>${levelGuide(s)}${upgradeDialog()}${resetDialog()}`;
 editorScroll(UI.edit||!!UI.upgrade||!!UI.reset);const guide=m.querySelector(".wpb-level-guide");guide?.addEventListener("toggle",()=>{UI.infoOpen=guide.open});
 const dialog=m.querySelector(".wpb-editor");
 if(dialog){dialog.showModal();dialog.querySelector(".wpb-side").scrollTop=scroll;dialog.addEventListener("cancel",e=>{e.preventDefault();closeEditor()});dialog.addEventListener("click",e=>{if(e.target!==dialog)return;const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeEditor()});const target=[...dialog.querySelectorAll("[data-a]")].find(x=>x.dataset.a===active.a&&x.dataset.type===active.type&&x.dataset.action===active.action);target?.focus({preventScroll:true})}
 const upgrade=m.querySelector(".wpb-upgrade-dialog:not(.wpb-reset-dialog)");if(upgrade){upgrade.showModal();upgrade.addEventListener("cancel",e=>{e.preventDefault();dismissUpgrade()});upgrade.querySelector(`[data-a="${UI.upgrade.completed?"dismiss-upgrade":"confirm-upgrade"}"]`)?.focus({preventScroll:true})}
 const reset=m.querySelector(".wpb-reset-dialog");if(reset){reset.showModal();reset.addEventListener("cancel",e=>{e.preventDefault();dismissReset()});reset.querySelector('[data-a="cancel-reset"]')?.focus({preventScroll:true})}
 // Keep the renderer, camera and character clock alive through toolbar changes.
 if(camera&&!scene.gl.isContextLost()){
  scene.setActive(true);
  m.querySelector("canvas").replaceWith(scene.c);
  scene.draw();
  if(!scene.raf&&placedCharacters(readBuild()).length&&!scene.reducedMotion.matches)scene.animate();
 }else{
  scene?.dispose();try{scene=new Scene(m.querySelector("canvas"));if(camera){Object.assign(scene,camera);scene.draw()}}catch{scene=null}
 }
 const handleClick=async e=>{if(!worldHallActive())return;const q=e.target.closest("[data-a]");if(!q||q.disabled)return;const a=q.dataset.a;UI.mouseTap=null;
 if(a==="mode"){
  UI.group=false;UI.paintType=null;UI.mode=q.dataset.type;UI.status="";if(UI.mode==="cabin"&&UI.selection?.kind!=="ground")UI.selection=null;render();return
 }
 if(a==="group"){UI.group=!UI.group;UI.paintType=null;UI.status="";render();return}
 if(a==="apply"){applyPaint();render();return}
 if(a==="focus"&&scene&&UI.selection?.center){
  scene.autoCamera=false;scene.needsFit=false;scene.target=[...UI.selection.center];scene.zoom=6;
  if(CHARACTERS[UI.selection.kind]){scene.pitch=.32;scene.yaw=clean(UI.selection.rotation)*Math.PI/2+.35}
  scene.draw();return
 }
 if(a==="build-cabin"){if(UI.mode==="cabin")buildCabin();render();return}
 if(a==="undo"||a==="redo"){restoreLayout(a==="redo");render();return}
 if(["zoomIn","zoomOut","fit"].includes(a)&&scene){
  if(a==="fit"){scene.autoCamera=true;scene.needsFit=true;scene.yaw=.52;scene.pitch=.62}
  else{scene.autoCamera=false;scene.zoom=Math.max(6,Math.min(140,scene.zoom*(a==="zoomIn"?.8:1.25)))}
  scene.draw();return
 }
 if(a==="reset"&&UI.edit){const b=readBuild();if(b.available===false){UI.status=t("save");render();return}UI.reset={signature:layoutSignature(b),count:b.blocks.length};render();return}
 if(a==="cancel-reset"){dismissReset();return}
 if(a==="confirm-reset"&&UI.reset){const z=resetWorld(UI.reset.signature);if(z.reset){UI.reset=null;UI.selection=null;UI.status=t("resetDone",{n:z.recovered});if(scene?.autoCamera)scene.needsFit=true}else UI.reset.error=t(z.reason==="stale"?"resetStale":"save");render();return}
 if(a==="edit"){UI.group=false;UI.paintType=null;UI.edit=true;UI.mode="place";UI.selection=null;UI.status="";render();return}
 if(a==="close"){closeEditor();return}
 if(a==="claim"){const z=await claimDailyReward();UI.status=z.claimed?"✓":t("save");render();return}
 if(a==="upgrade"){const current=read(),next=nextWorldLevel(current);if(next&&ownedBlocks(current)>=next.required){UI.upgrade={before:worldLevel(current),after:next.level,completed:false};render()}return}
 if(a==="dismiss-upgrade"){dismissUpgrade();return}
 if(a==="confirm-upgrade"&&UI.upgrade&&!UI.upgrade.completed){const pending=UI.upgrade,z=upgradeWorld(pending.after);if(z.upgraded){UI.upgrade={...pending,completed:true};UI.growing=Date.now()+900;if(scene?.autoCamera)scene.needsFit=true}else UI.upgrade={...pending,error:z.reason==="not-enough"?t("need",{n:Math.max(0,z.required-ownedBlocks(z.store))}):t("save")};render();return}
 if(a==="character"){UI.mode="place";const kind=q.dataset.type;if(!CHARACTERS[kind])return;const current=readBuild()[kind],target=lionTarget(UI.selection);if(target){const z=setCharacter(kind,{...target,rotation:current?.rotation||0,action:current?.action||CHARACTERS[kind].actions[0]});if(z.saved)UI.selection=characterSelection(kind,z.character);UI.status=z.saved?"":constructionError(z.reason)}else if(current){UI.selection=characterSelection(kind,current);UI.status=""}else UI.status=t("characterPlaceHint");render();return}
 if(a==="character-action"){const kind=UI.selection?.kind,current=readBuild()[kind];if(!CHARACTERS[kind]||!current||!CHARACTERS[kind].actions.includes(q.dataset.action))return;const z=setCharacter(kind,{...current,action:q.dataset.action});if(z.saved)UI.selection=characterSelection(kind,z.character);UI.status=z.saved?t(kind+q.dataset.action[0].toUpperCase()+q.dataset.action.slice(1)):constructionError(z.reason);render();return}
 if(a==="mat"){const material=materials.find(m=>m.id===q.dataset.type);if(!material)return;if(worldLevel()<material.level){UI.status=t("unlockAt",{n:material.level});render();return}UI.type=material.id;if(UI.mode==="replace"){if(UI.group){UI.paintType=UI.type;UI.status=""}else replaceMaterial(UI.type);render();return}const selected=UI.selection,target=faceTarget(selected);if(!selected){UI.status=t("pickFace");render();return}if(!target){UI.status=t("invalid");render();return}const rotation=clean(UI.toolRotation)%4,z=place(UI.type,target.x,target.y,target.z,rotation);if(z.placed)UI.selection={kind:"block",id:z.id,type:UI.type,...target,rotation,...voxelBox({...target,rotation}),normal:selected.normal};UI.status=z.placed?"✓ "+t(UI.type)+" −1":z.reason==="not-enough"?t("noStock"):constructionError(z.reason,z.level);render();return}
 if(a==="turn"){if(UI.mode==="cabin"&&!CHARACTERS[UI.selection?.kind]){UI.toolRotation=(clean(UI.toolRotation)+1)%4;UI.status="";render();return}if(CHARACTERS[UI.selection?.kind]){const kind=UI.selection.kind,current=readBuild()[kind];if(!current)return;const z=setCharacter(kind,{...current,rotation:(current.rotation+1)%4});if(z.saved)UI.selection=characterSelection(kind,z.character);UI.status=z.saved?"":constructionError(z.reason)}else if(UI.selection?.kind==="block"){const z=turnBlock(UI.selection.id);if(z.rotated){UI.toolRotation=z.rotation;UI.selection={...UI.selection,...z.block,...voxelBox(z.block)};UI.status=t("turned",{n:z.rotation*90})}else UI.status=constructionError(z.reason)}else{UI.toolRotation=(clean(UI.toolRotation)+1)%4;UI.status=t("turned",{n:UI.toolRotation*90})}render();return}
 if(a==="remove"&&CHARACTERS[UI.selection?.kind]){const z=setCharacter(UI.selection.kind,null);if(z.saved)UI.selection=null;UI.status=z.saved?"":constructionError(z.reason);render();return}
 if(a==="remove"&&UI.selection?.kind==="block"){const z=remove(UI.selection.id);if(z.removed)UI.selection=null;UI.status=z.removed?"✓ "+t("remove")+" +1":constructionError(z.reason);render()}
 };
 m.onclick=e=>{
  const a=e.target.closest("[data-a]")?.dataset.a;
  if(["apply","build-cabin","undo","redo","confirm-reset","confirm-upgrade","character","character-action","mat","turn","remove"].includes(a)){
   void withCastleLock(()=>handleClick(e)).catch(()=>{if(UI){UI.status=t("save");render()}});
  }else void handleClick(e);
 };
}
function dismissUpgrade(){UI.upgrade=null;render();const scope=UI.edit?document.querySelector(".wpb-editor"):document.querySelector("#weightplayCastle");(scope?.querySelector('[data-a="upgrade"]:not(:disabled)')||scope?.querySelector(UI.edit?'[data-a="close"]':'[data-a="edit"]'))?.focus({preventScroll:true})}

function schedule(){clearTimeout(midnight);if(!document.querySelector("#weightplayCastle"))return;const n=new Date(),d=new Date(n.getFullYear(),n.getMonth(),n.getDate()+1);midnight=setTimeout(()=>{render();schedule()},d-n+150)}
async function mount(){const old=document.querySelector("#weightplayCastle"),dailyNode=document.querySelector("#dailyReward");if(!old&&!dailyNode)return;const m=old||document.createElement("section");if(!old){m.id="weightplayCastle";dailyNode.after(m)}document.querySelector("#lobbyAccountStrip")?.remove();dailyNode?.remove();let ready=false;try{ready=await withCastleLock(initializeWorld)}catch{}if(!ready){UI=UI||{type:"stone",selection:null,edit:false,status:""};UI.status=t("save");m.className="wpb"}render();schedule();if(location.hash==="#castle")m.scrollIntoView({block:"start"})}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",mount,{once:true});else mount();
window.addEventListener("weightplay:castle-updated",()=>{if(document.querySelector("#weightplayCastle"))render()});
window.addEventListener("weightplay:hall-change",syncWorldHall);
window.addEventListener("weightplay:game-completed",e=>{const d=e.detail||{},o=String(d.outcome||"").toLowerCase();if(d.cleared===false||d.success===false||d.won===false||["fail","failed","loss","lose","defeat"].includes(o))return;const g=d.gameId||location.pathname.match(/\/games\/([^/]+)/)?.[1];if(!g)return;const raw=d.stageId??d.stage_id??d.levelId??d.level_id??d.stage??d.level,txt=(typeof raw==="string"||typeof raw==="number")?String(raw).trim():"",id=d.completionId??(txt?(txt.toLowerCase().startsWith("stage-")?txt:`stage-${txt.toLowerCase().replace(/[^a-z0-9._-]+/g,"-").slice(0,54)}`):"first-completion");void api.creditFirstClear(g,id)});
function placeRewardNotice(n){
 const link=n.querySelector("a"),controls=[...document.querySelectorAll("button,a[href],input,select,textarea,[role=button]")].filter(el=>!n.contains(el)&&!el.disabled&&el.getClientRects().length);
 const overlaps=(a,b)=>a.left<b.right&&a.right>b.left&&a.top<b.bottom&&a.bottom>b.top;
 link.style.pointerEvents="none";
 const hits=rect=>controls.reduce((area,el)=>{
  const r=el.getBoundingClientRect();if(!overlaps(rect,r))return area;
  const x=(Math.max(rect.left,r.left)+Math.min(rect.right,r.right))/2,y=(Math.max(rect.top,r.top)+Math.min(rect.bottom,r.bottom))/2;
  return area+(el.contains(document.elementFromPoint(x,y))?(Math.min(rect.right,r.right)-Math.max(rect.left,r.left))*(Math.min(rect.bottom,r.bottom)-Math.max(rect.top,r.top)):0);
 },0);
 let best=null;
 for(const edge of ["bottom","top"])for(const side of ["center","left","right"]){
  n.style.top=edge==="top"?"max(4px, env(safe-area-inset-top))":"auto";
  n.style.bottom=edge==="bottom"?"max(4px, calc(env(safe-area-inset-bottom) + 4px))":"auto";
  n.style.left=side==="left"?"14px":side==="right"?"calc(100% - 14px)":"50%";
  n.style.transform=side==="left"?"none":side==="right"?"translateX(-100%)":"translateX(-50%)";
  const score=hits(link.getBoundingClientRect())*1000+hits(n.getBoundingClientRect());
  if(!best||score<best.score)best={edge,side,score};
 }
 n.style.top=best.edge==="top"?"max(4px, env(safe-area-inset-top))":"auto";
 n.style.bottom=best.edge==="bottom"?"max(4px, calc(env(safe-area-inset-bottom) + 4px))":"auto";
 n.style.left=best.side==="left"?"14px":best.side==="right"?"calc(100% - 14px)":"50%";
 n.style.transform=best.side==="left"?"none":best.side==="right"?"translateX(-100%)":"translateX(-50%)";
 // The least-overlapping position keeps the castle link available to pointer and keyboard users.
 link.style.pointerEvents="auto";
}
window.addEventListener("weightplay:castle-reward",e=>{
 if(e.detail?.silent||document.querySelector("#weightplayCastle"))return;
 document.querySelectorAll(".wpb-toast").forEach(x=>x.remove());
 const n=document.createElement("div");n.className="wpb-toast";n.dataset.wpbRewardGame=String(e.detail?.gameId||"");n.setAttribute("role","status");
 n.innerHTML=`${icon()}<span>${t("clear",{n:e.detail?.amount||1})}</span><a href="/${seg[loc()]}/#castle">${t("visit")}</a>`;
 document.body.append(n);const place=()=>{if(n.isConnected)placeRewardNotice(n)};place();
 window.addEventListener("resize",place);
 setTimeout(()=>{window.removeEventListener("resize",place);n.remove()},6500);
});
window.addEventListener("wonder:locale-change",()=>render());window.addEventListener("storage",e=>{if([STORE,BUILD,PREVIOUSBUILD,OLDERBUILD,LEGACYBUILD,DAILY,"weightplayWallet"].includes(e.key)||e.key?.startsWith("weightplayCastleReceiptV1:")||e.key?.startsWith("weightplayCastleObservationV1:")||e.key==null)render()});window.addEventListener("pagehide",()=>{scene?.dispose();scene=null;editorScroll(false);clearTimeout(midnight)});window.addEventListener("pageshow",()=>{render();schedule()});
window.dispatchEvent(new Event("weightplay:castle-ready"));
})();
