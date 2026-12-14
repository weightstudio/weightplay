/* Tabletop collection V1: lobby-only renderer registered with WeightPlayCollections. */
(() => {
  "use strict";

  const locales = ["en", "zh-Hant", "zh-Hans", "ja", "ko", "es", "pt-BR", "fr", "de", "it", "ru", "hi", "ar"];
  const text = {
    en: { title:"Tabletop Curio Cabinet", intro:"Collect a few keepsakes by completing different tabletop games.", empty:"No keepsakes unlocked yet. Finish a different tabletop game to begin your cabinet.", progress:"Distinct tabletop games completed", locked:"Locked", owned:"In your cabinet", equipped:"Equipped", equip:"Equip", display:"Display only", trophy:"Cabinet trophy", close:"Close", cardback:"Card back", table:"Table theme", trophyDesc:"A little cabinet trophy celebrating your tabletop collection.", back1:"Midnight Lattice", back1d:"Deep blue enamel and fine brass lines for your cards.", back2:"Persimmon Bloom", back2d:"Warm persimmon petals on a soft ivory card back.", table1:"Walnut Study", table1d:"A calm walnut surface with a subtle woven edge.", table2:"Moonlit Jade", table2d:"Cool jade felt beneath a quiet moonlit trim." },
    "zh-Hant": { title:"棋室收藏櫃", intro:"完成不同的棋牌遊戲，收集幾件紀念品。", empty:"尚未解鎖收藏。完成另一款棋牌遊戲即可開始收藏。", progress:"已完成的不同棋牌遊戲", locked:"尚未解鎖", owned:"已收藏", equipped:"使用中", equip:"裝備", display:"僅供展示", trophy:"收藏櫃獎盃", close:"關閉", cardback:"牌背", table:"桌面主題", trophyDesc:"一座小獎盃，紀念你的棋牌收藏。", back1:"午夜格紋", back1d:"深藍琺瑯與細緻黃銅線條牌背。", back2:"柿色花影", back2d:"柔和象牙白底上的暖柿色花瓣。", table1:"胡桃木書房", table1d:"沉穩胡桃木桌面，配上低調編織邊框。", table2:"月映翡翠", table2d:"清涼翡翠綠桌氈，襯著月色邊飾。" },
    "zh-Hans": { title:"棋室收藏柜", intro:"完成不同的棋牌游戏，收集几件纪念品。", empty:"尚未解锁收藏。完成另一款棋牌游戏即可开始收藏。", progress:"已完成的不同棋牌游戏", locked:"未解锁", owned:"已收藏", equipped:"使用中", equip:"装备", display:"仅供展示", trophy:"收藏柜奖杯", close:"关闭", cardback:"牌背", table:"桌面主题", trophyDesc:"一座小奖杯，纪念你的棋牌收藏。", back1:"午夜格纹", back1d:"深蓝珐琅与精致黄铜线条牌背。", back2:"柿色花影", back2d:"柔和象牙白底上的暖柿色花瓣。", table1:"胡桃木书房", table1d:"沉稳胡桃木桌面，配上低调编织边框。", table2:"月映翡翠", table2d:"清凉翡翠绿桌毡，衬着月色边饰。" },
    ja: { title:"テーブルゲームの飾り棚", intro:"異なるテーブルゲームを遊んで、記念品を集めましょう。", empty:"まだコレクションはありません。別のテーブルゲームを完了すると始められます。", progress:"完了した異なるテーブルゲーム", locked:"未解除", owned:"所持中", equipped:"装備中", equip:"装備する", display:"展示専用", trophy:"コレクションのトロフィー", close:"閉じる", cardback:"カード裏面", table:"テーブルテーマ", trophyDesc:"テーブルゲームのコレクションを記念する小さなトロフィー。", back1:"真夜中の格子", back1d:"深い青のエナメルに真鍮の細線をあしらったカード裏面。", back2:"柿色の花びら", back2d:"柔らかな象牙色に温かな柿色の花びら。", table1:"ウォールナットの書斎", table1d:"落ち着いた木目に控えめな織り縁。", table2:"月明かりの翡翠", table2d:"静かな月色の縁取りを添えた翡翠色のフェルト。" },
    ko: { title:"테이블 게임 진열장", intro:"서로 다른 테이블 게임을 완료하고 기념품을 모아 보세요.", empty:"아직 해금한 수집품이 없습니다. 다른 테이블 게임을 완료해 시작하세요.", progress:"완료한 서로 다른 테이블 게임", locked:"잠김", owned:"보유 중", equipped:"장착 중", equip:"장착", display:"전시 전용", trophy:"진열장 트로피", close:"닫기", cardback:"카드 뒷면", table:"테이블 테마", trophyDesc:"테이블 게임 컬렉션을 기념하는 작은 트로피입니다.", back1:"한밤의 격자", back1d:"짙은 푸른 에나멜과 섬세한 황동 선의 카드 뒷면.", back2:"감빛 꽃잎", back2d:"부드러운 아이보리 바탕에 따뜻한 감빛 꽃잎.", table1:"월넛 서재", table1d:"은은한 직조 테두리를 두른 차분한 월넛 표면.", table2:"달빛 비취", table2d:"고요한 달빛 장식 아래 놓인 시원한 비취색 펠트." },
    es: { title:"Vitrina de juegos de mesa", intro:"Completa distintos juegos de mesa para reunir recuerdos.", empty:"Aún no tienes objetos. Completa otro juego de mesa para empezar.", progress:"Juegos de mesa distintos completados", locked:"Bloqueado", owned:"En tu vitrina", equipped:"Equipado", equip:"Equipar", display:"Solo decorativo", trophy:"Trofeo de vitrina", close:"Cerrar", cardback:"Reverso de cartas", table:"Tema de mesa", trophyDesc:"Un pequeño trofeo para celebrar tu colección de mesa.", back1:"Celosía de medianoche", back1d:"Esmalte azul profundo con finas líneas de latón.", back2:"Flor de caqui", back2d:"Pétalos cálidos de caqui sobre marfil suave.", table1:"Estudio de nogal", table1d:"Superficie serena de nogal con borde tejido discreto.", table2:"Jade lunar", table2d:"Fieltro verde jade bajo un tranquilo ribete lunar." },
    "pt-BR": { title:"Vitrine de jogos de mesa", intro:"Conclua jogos de mesa diferentes para colecionar lembranças.", empty:"Você ainda não desbloqueou itens. Conclua outro jogo de mesa para começar.", progress:"Jogos de mesa diferentes concluídos", locked:"Bloqueado", owned:"Na sua vitrine", equipped:"Equipado", equip:"Equipar", display:"Apenas para exibição", trophy:"Troféu da vitrine", close:"Fechar", cardback:"Verso das cartas", table:"Tema da mesa", trophyDesc:"Um pequeno troféu para celebrar sua coleção de jogos de mesa.", back1:"Trama da meia-noite", back1d:"Esmalte azul profundo com linhas finas de latão.", back2:"Flor de caqui", back2d:"Pétalas quentes de caqui sobre marfim suave.", table1:"Escritório de nogueira", table1d:"Superfície serena de nogueira com borda trançada discreta.", table2:"Jade ao luar", table2d:"Feltro verde-jade sob um contorno tranquilo de luar." },
    fr: { title:"Vitrine des jeux de table", intro:"Terminez différents jeux de table pour collectionner des souvenirs.", empty:"Aucun objet débloqué. Terminez un autre jeu de table pour commencer.", progress:"Jeux de table différents terminés", locked:"Verrouillé", owned:"Dans votre vitrine", equipped:"Équipé", equip:"Équiper", display:"Décoratif uniquement", trophy:"Trophée de vitrine", close:"Fermer", cardback:"Dos de carte", table:"Thème de table", trophyDesc:"Un petit trophée qui célèbre votre collection de jeux de table.", back1:"Treillis de minuit", back1d:"Émail bleu profond et fines lignes de laiton.", back2:"Fleur de kaki", back2d:"Pétales chaleureux couleur kaki sur ivoire doux.", table1:"Bureau en noyer", table1d:"Surface paisible en noyer et bordure tissée discrète.", table2:"Jade au clair de lune", table2d:"Feutrine jade fraîche sous une bordure au clair de lune." },
    de: { title:"Vitrine für Tischspiele", intro:"Schließe verschiedene Tischspiele ab und sammle Erinnerungsstücke.", empty:"Noch nichts freigeschaltet. Schließe ein anderes Tischspiel ab, um anzufangen.", progress:"Abgeschlossene verschiedene Tischspiele", locked:"Gesperrt", owned:"In deiner Vitrine", equipped:"Ausgerüstet", equip:"Ausrüsten", display:"Nur zur Ausstellung", trophy:"Vitrinenpokal", close:"Schließen", cardback:"Kartenrückseite", table:"Tischmotiv", trophyDesc:"Ein kleiner Pokal als Erinnerung an deine Tischspielsammlung.", back1:"Mitternachtsgeflecht", back1d:"Tiefblaues Emaille mit feinen Messinglinien.", back2:"Kakiblüte", back2d:"Warme Kakiblütenblätter auf sanftem Elfenbein.", table1:"Walnusszimmer", table1d:"Ruhige Walnussoberfläche mit dezent gewebtem Rand.", table2:"Mondjade", table2d:"Kühler Jadefilz mit stiller Einfassung im Mondlicht." },
    it: { title:"Vetrina dei giochi da tavolo", intro:"Completa giochi da tavolo diversi per raccogliere ricordi.", empty:"Non hai ancora sbloccato oggetti. Completa un altro gioco da tavolo per iniziare.", progress:"Giochi da tavolo diversi completati", locked:"Bloccato", owned:"Nella tua vetrina", equipped:"Equipaggiato", equip:"Equipaggia", display:"Solo da esposizione", trophy:"Trofeo da vetrina", close:"Chiudi", cardback:"Dorso delle carte", table:"Tema del tavolo", trophyDesc:"Un piccolo trofeo per celebrare la tua collezione da tavolo.", back1:"Trama di mezzanotte", back1d:"Smalto blu profondo con sottili linee in ottone.", back2:"Fiore di cachi", back2d:"Petali color cachi su un morbido fondo avorio.", table1:"Studio in noce", table1d:"Superficie tranquilla in noce con bordo intrecciato discreto.", table2:"Giada lunare", table2d:"Feltro verde giada sotto un sobrio bordo lunare." },
    ru: { title:"Коллекционная витрина", intro:"Завершайте разные настольные игры и собирайте памятные вещи.", empty:"Пока ничего не открыто. Завершите другую настольную игру, чтобы начать.", progress:"Завершено разных настольных игр", locked:"Закрыто", owned:"В коллекции", equipped:"Надето", equip:"Использовать", display:"Только для показа", trophy:"Трофей витрины", close:"Закрыть", cardback:"Рубашка карты", table:"Тема стола", trophyDesc:"Небольшой трофей в честь вашей коллекции настольных игр.", back1:"Полуночная решётка", back1d:"Глубокая синяя эмаль с тонкими латунными линиями.", back2:"Цветок хурмы", back2d:"Тёплые лепестки хурмы на мягком цвете слоновой кости.", table1:"Ореховый кабинет", table1d:"Спокойная ореховая поверхность с неброской тканой каймой.", table2:"Лунный нефрит", table2d:"Прохладный нефритовый фетр под тихой лунной окантовкой." },
    hi: { title:"टेबलटॉप संग्रह अलमारी", intro:"अलग-अलग टेबलटॉप खेल पूरे करके यादगार चीज़ें जुटाएँ।", empty:"अभी कोई वस्तु अनलॉक नहीं हुई। शुरुआत के लिए कोई दूसरा टेबलटॉप खेल पूरा करें।", progress:"पूरे किए गए अलग-अलग टेबलटॉप खेल", locked:"लॉक है", owned:"संग्रह में", equipped:"सुसज्जित", equip:"लगाएँ", display:"केवल प्रदर्शन हेतु", trophy:"अलमारी ट्रॉफी", close:"बंद करें", cardback:"कार्ड का पिछला भाग", table:"टेबल थीम", trophyDesc:"आपके टेबलटॉप संग्रह की याद में एक छोटी ट्रॉफी।", back1:"मध्यरात्रि जाली", back1d:"गहरे नीले इनामेल पर पीतल की महीन रेखाएँ।", back2:"ख़ुरमा पुष्प", back2d:"मुलायम हाथीदाँत रंग पर गर्म ख़ुरमा पंखुड़ियाँ।", table1:"अखरोट कक्ष", table1d:"शांत अखरोट की सतह और हल्की बुनी किनारी।", table2:"चाँदनी जेड", table2d:"शांत चाँदनी किनारी के नीचे ठंडी जेड रंग की मेज़।" },
    ar: { title:"خزانة مقتنيات ألعاب الطاولة", intro:"أكمل ألعاب طاولة مختلفة واجمع تذكارات صغيرة.", empty:"لم تُفتح أي مقتنيات بعد. أكمل لعبة طاولة مختلفة لتبدأ.", progress:"ألعاب طاولة مختلفة مكتملة", locked:"مقفل", owned:"في خزانتك", equipped:"مجهز", equip:"تجهيز", display:"للعرض فقط", trophy:"كأس الخزانة", close:"إغلاق", cardback:"ظهر البطاقات", table:"سمة الطاولة", trophyDesc:"كأس صغير للاحتفاء بمجموعتك من ألعاب الطاولة.", back1:"شبكة منتصف الليل", back1d:"مينا أزرق داكن وخطوط نحاسية دقيقة.", back2:"زهرة الكاكي", back2d:"بتلات كاكي دافئة على خلفية عاجية ناعمة.", table1:"غرفة الجوز", table1d:"سطح جوز هادئ بحافة منسوجة رقيقة.", table2:"يشم ضوء القمر", table2d:"لباد يشمي بارد تحت حافة هادئة مضاءة بالقمر." }
  };

  const localized = key => Object.fromEntries(locales.map(l => [l, text[l][key]]));
  const items = [
    { id:"tabletop:cardback-midnight-lattice", type:"cardBack", unlock:{kind:"uniqueGames",count:1}, name:localized("back1"), description:localized("back1d") },
    { id:"tabletop:cardback-persimmon-bloom", type:"cardBack", unlock:{kind:"uniqueGames",count:3}, name:localized("back2"), description:localized("back2d") },
    { id:"tabletop:table-walnut-study", type:"table", unlock:{kind:"uniqueGames",count:2}, name:localized("table1"), description:localized("table1d") },
    { id:"tabletop:table-moonlit-jade", type:"table", unlock:{kind:"uniqueGames",count:4}, name:localized("table2"), description:localized("table2d") },
    { id:"tabletop:trophy-curio-cabinet", type:"displayOnly", unlock:{kind:"uniqueGames",count:5}, name:localized("trophy"), description:localized("trophyDesc") }
  ];

  // The inventory contract retains its original order. Walk the shelf by unlock threshold.
  const shelf = [...items].sort((a,b) => a.unlock.count - b.unlock.count);
  const copy = {
    en:["Next","Preview","Unfinished","Completed","Previous","Next","Could not save. Try again.","Cabinet complete"],
    "zh-Hant":["下一件","預覽","未完成","已完成","上一頁","下一頁","儲存失敗，請再試一次。","全數收藏"],
    "zh-Hans":["下一件","预览","未完成","已完成","上一页","下一页","保存失败，请重试。","全部集齐"],
    ja:["次の報酬","試着","未クリア","クリア済み","前のページ","次のページ","保存できません。もう一度お試しください。","すべて収集済み"],
    ko:["다음 보상","미리보기","미완료","완료","이전 페이지","다음 페이지","저장하지 못했습니다. 다시 시도하세요.","수집 완료"],
    es:["Siguiente","Vista previa","Pendientes","Completados","Anterior","Siguiente","No se pudo guardar. Inténtalo de nuevo.","Colección completa"],
    "pt-BR":["Próximo","Prévia","Pendentes","Concluídos","Anterior","Próxima","Não foi possível salvar. Tente novamente.","Coleção completa"],
    fr:["À suivre","Aperçu","À finir","Terminés","Page précédente","Page suivante","Échec de la sauvegarde. Réessayez.","Collection complète"],
    de:["Als Nächstes","Vorschau","Offen","Abgeschlossen","Vorherige Seite","Nächste Seite","Speichern fehlgeschlagen. Bitte erneut versuchen.","Sammlung komplett"],
    it:["Prossimo","Anteprima","Da finire","Completati","Indietro","Avanti","Salvataggio non riuscito. Riprova.","Collezione completa"],
    ru:["Далее","Просмотр","Осталось","Пройдено","Назад","Вперёд","Не удалось сохранить. Повторите попытку.","Коллекция собрана"],
    hi:["अगला","झलक","बाकी","पूरे हुए","पिछला पृष्ठ","अगला पृष्ठ","सेव नहीं हुआ। फिर कोशिश करें।","संग्रह पूरा हुआ"],
    ar:["التالي","معاينة","غير مكتملة","مكتملة","السابق","التالي","تعذر الحفظ. حاول مجددًا.","اكتملت المجموعة"]
  };
  const tools = {
    en:["Find a game","Reset preview","No matches"],
    "zh-Hant":["搜尋遊戲","重設試搭","查無遊戲"],
    "zh-Hans":["搜索游戏","重置搭配","未找到游戏"],
    ja:["ゲームを検索","試着をリセット","該当なし"],
    ko:["게임 검색","미리보기 초기화","검색 결과 없음"],
    es:["Buscar juego","Restablecer vista previa","Sin resultados"],
    "pt-BR":["Buscar jogo","Redefinir prévia","Nenhum resultado"],
    fr:["Rechercher un jeu","Réinitialiser l’aperçu","Aucun résultat"],
    de:["Spiel suchen","Vorschau zurücksetzen","Keine Treffer"],
    it:["Cerca gioco","Ripristina anteprima","Nessun risultato"],
    ru:["Найти игру","Сбросить примерку","Ничего не найдено"],
    hi:["गेम खोजें","पूर्वावलोकन रीसेट करें","कोई परिणाम नहीं"],
    ar:["ابحث عن لعبة","إعادة ضبط المعاينة","لا توجد نتائج"]
  };
  const style = `
    .wpc-tabletop,.wpc-tabletop *{box-sizing:border-box}
    .wpc-tabletop{font:500 15px/1.42 system-ui,sans-serif;color:#263e34;background:#faf6e9;overflow-wrap:anywhere;--pad:clamp(12px,2.7vw,24px);padding:0 var(--pad) var(--pad)}
    .wpc-tabletop :is(p,h2,h3){margin:0;line-height:1.35;color:inherit}
    .wpc-tabletop :is(button,a){touch-action:manipulation;min-height:44px;cursor:pointer;font:inherit;font-weight:700;color:inherit;transition:box-shadow .16s,transform .16s}
    .wpc-tabletop button{padding:6px 12px;border-radius:10px;border:1px solid #b8c4b9;background:#fffdf7}
    .wpc-tabletop :is(button,a):focus-visible{outline:3px solid #bd671c;outline-offset:2px}
    .wpc-tabletop :is(button:enabled,a):active{transform:scale(.96)}
    .wpc-tabletop button:disabled{opacity:.6;cursor:default}
    .wpc-tabletop__head,.wpc-tabletop__row,.wpc-tabletop__pages{display:flex;align-items:center;justify-content:space-between;gap:8px}
    .wpc-tabletop__head{position:sticky;top:0;z-index:2;margin-inline:calc(-1 * var(--pad));padding:10px var(--pad);background:#163f36;color:#fff4d9;box-shadow:0 3px 0 #d3ae6b}
    .wpc-tabletop__head h2{font-size:clamp(19px,4vw,26px)}
    .wpc-tabletop .wpc-tabletop__close{color:#fff7e2;background:#215246;border-color:#7da590;flex:none;max-width:42%}
    .wpc-tabletop__head strong{color:#ffe3a8;white-space:nowrap;direction:ltr;margin-inline-end:auto}
    .wpc-tabletop__intro{font-size:14px;padding:16px 0 8px}
    .wpc-tabletop__row{font-size:14px;flex-wrap:wrap;margin:0 0 10px;color:#556b5e}
    .wpc-tabletop__row b{color:#82541a}
    .wpc-tabletop__grid{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:clamp(5px,1.5vw,12px)}
    .wpc-tabletop .wpc-tabletop__item{display:grid;grid-template-rows:auto 1fr;justify-items:center;align-items:center;gap:6px;padding:6px 4px;min-width:0;border:2px solid #dbd3c1;font-size:13px;scroll-margin-top:82px}
    .wpc-tabletop .wpc-tabletop__item[aria-pressed=true]{border-color:#24715b;background:#e4f4e9;box-shadow:inset 0 0 0 1px #24715b}
    .wpc-tabletop__item[data-equipped=true] .wpc-tabletop__status{color:#12624b}
    .wpc-tabletop__sample{width:92%;height:54px;display:grid;place-items:center;border-radius:6px}
    .wpc-tabletop__sample img{height:100%;max-width:100%;object-fit:contain}
    .wpc-tabletop__sample[data-kind=cardBack]{width:38px;border:2px solid #fff8ec;box-shadow:0 0 0 1px #bb9458}
    .wpc-tabletop__sample[data-kind=table]{border-radius:50%;border:2px solid #ba9c61}
    .wpc-tabletop [data-pattern="1"]{background:repeating-linear-gradient(45deg,#162746 0 7px,#d5b66b 7px 9px,#21395d 9px 16px)}
    .wpc-tabletop [data-pattern="3"]{background:radial-gradient(circle at 50% 50%,#f1bd78 0 13%,transparent 14%),repeating-conic-gradient(#f7ead4 0 18deg,#c76b48 18deg 36deg)}
    .wpc-tabletop [data-pattern="2"]{background:repeating-linear-gradient(0deg,#4e301e 0 8px,#67452d 8px 10px,#51331f 10px 18px)}
    .wpc-tabletop [data-pattern="4"]{background:radial-gradient(ellipse at 50% 38%,#25756a,#145044 70%,#b79a62 72%,#173f37 77%)}
    .wpc-tabletop__detail{display:grid;grid-template-columns:40% 1fr;align-items:center;gap:16px;margin:14px 0 0;padding:14px;background:#fffcf5;border:1px solid #dbd3c1;border-radius:14px}
    .wpc-tabletop__preview{position:relative;isolation:isolate;overflow:hidden;display:grid;place-items:center;background:#1b5349;border:2px solid #c3a16a;border-radius:12px;min-height:158px;align-self:stretch}
    .wpc-tabletop__preview img{width:min(76%,118px);height:auto}
    .wpc-tabletop__card{position:absolute;height:65%;max-height:106px;aspect-ratio:5/7;border:3px solid #fff7eb;box-shadow:0 0 0 1px #d3ae6b,0 4px 8px #0005;border-radius:7px;background:#20394a;transform:translateX(var(--shift)) rotate(var(--turn));animation:wpc-deal .25s ease-out both}
    @keyframes wpc-deal{from{transform:translateY(28%) rotate(-10deg);opacity:.5}}
    .wpc-tabletop__detail h3{font-size:18px;line-height:1.3;margin-block:5px}
    .wpc-tabletop__detail small{color:#815622;font-weight:700}
    .wpc-tabletop__detail p{font-size:14px;color:#536a5a}
    .wpc-tabletop .wpc-tabletop__equip,.wpc-tabletop .wpc-tabletop__filter[aria-pressed=true]{background:#22644e;color:#fff;border-color:#22644e}
    .wpc-tabletop .wpc-tabletop__equip{margin-top:10px;min-width:106px}
    .wpc-tabletop__detail strong{display:block;margin-top:8px;font-size:14px;color:#19664e}
    .wpc-tabletop__live:not(:empty){margin-top:8px;padding:7px 12px;background:#e5efde;border-radius:8px}
    .wpc-tabletop__live[data-error=true]{background:#ffede2;color:#8e2911}
    .wpc-tabletop__pages{margin:12px 0;flex-wrap:wrap}
    .wpc-tabletop__find{display:flex;gap:6px;margin:0 0 10px}
    .wpc-tabletop__find input{min-width:0;flex:1;border-radius:12px;border:1px solid #91a99d;padding:8px 12px;background:#fffefa;color:#163f36;font:500 16px system-ui;min-height:44px;scroll-margin-top:88px}
    .wpc-tabletop__find input:focus-visible{outline:3px solid #bd671c}
    .wpc-tabletop__find input::-webkit-search-cancel-button{display:none}
    .wpc-tabletop__find button{min-width:44px;font-size:20px}
    .wpc-tabletop__detail>div{min-width:0}
    .wpc-tabletop__detail button{max-width:100%}
    .wpc-tabletop .wpc-tabletop__reset{display:block;width:100%;padding:4px;font-size:14px;margin-top:6px;color:#195642}
    .wpc-tabletop__detail .wpc-tabletop__preview{min-height:135px}
    .wpc-tabletop__item[data-draft=true]{box-shadow:inset 0 -5px #b97525}
    .wpc-tabletop__item[data-draft=true] .wpc-tabletop__sample{outline:2px dashed #b97525;outline-offset:2px}
    .wpc-tabletop__live:not(:empty){animation:wpc-saved .48s ease-out}
    @keyframes wpc-saved{from{background:#ffda86;transform:translateY(-4px)}}
    .wpc-tabletop__preview img{animation:wpc-lift .32s ease-out}
    @keyframes wpc-lift{from{opacity:.5;transform:translateY(10px) scale(.83)}}
    .wpc-tabletop__games a{animation:wpc-show .18s ease-out}
    @keyframes wpc-show{from{opacity:.5;transform:translateY(4px)}}
    .wpc-tabletop__pages div{display:flex;align-items:center;gap:6px;margin-inline-start:auto;direction:ltr;font-size:13px}
    .wpc-tabletop__pages button{min-width:44px;font-size:14px;padding-inline:9px;scroll-margin-top:82px}
    .wpc-tabletop__pages div button{font-size:22px}
    .wpc-tabletop__games{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:9px}
    .wpc-tabletop__games a{display:flex;align-items:center;gap:8px;text-decoration:none;border-radius:10px;padding:6px;background:#fffdf7;border:1px solid #d9d2c1;scroll-margin-top:82px}
    .wpc-tabletop__games img{width:64px;aspect-ratio:1;object-fit:cover;border-radius:7px}
    .wpc-tabletop__item .wpc-tabletop__status{direction:ltr;unicode-bidi:isolate}
    @media(hover:hover){.wpc-tabletop :is(button:enabled,a):hover{box-shadow:0 3px 9px #2d4c3930;border-color:#31795f}}
    @media(max-width:660px){
      .wpc-tabletop__games a{flex-direction:column;text-align:center;font-size:13px}
      .wpc-tabletop__games img{width:100%;max-width:100px}
      .wpc-tabletop__detail{grid-template-columns:37% 1fr;gap:10px;padding:10px}
      .wpc-tabletop__preview{min-height:115px}
      .wpc-tabletop__card{height:auto;width:38%;max-width:68px}
      .wpc-tabletop__item .wpc-tabletop__status{font-size:12px}
      .wpc-tabletop__head strong{font-size:13px}
      .wpc-tabletop__sample{height:44px}
      .wpc-tabletop__sample[data-kind=cardBack]{width:30px}
    }
    @media(max-width:340px){.wpc-tabletop .wpc-tabletop__item{padding-inline:2px}.wpc-tabletop__detail{grid-template-columns:34% 1fr}}
    @media(prefers-reduced-motion:reduce){.wpc-tabletop *{transition:none!important;animation:none!important}.wpc-tabletop :is(button:enabled,a):active{transform:none}}
    @media(forced-colors:active){.wpc-tabletop button[aria-pressed=true]{outline:2px solid Highlight;outline-offset:-5px}.wpc-tabletop [data-pattern]{forced-color-adjust:none}}
  `;
  const node = (tag, part, value) => {
    const el = document.createElement(tag);
    if (part) el.className = "wpc-tabletop__" + part;
    if (value != null) el.textContent = value;
    return el;
  };
  const button = (part, value, action) => {
    const el = node("button", part, value);
    el.type = "button";
    el.addEventListener("click", action);
    return el;
  };
  function trophy() {
    const img = node("img");
    img.src = "/Assets/game-icons/trophy.webp?wp-media=1f5fb70d6860bab9";
    img.alt = "";
    img.width = img.height = 64;
    return img;
  }
  function decorateEntry(entry, {locale, state}) {
    const control = entry.querySelector("button");
    if (!control) return;
    const t = text[locale] || text.en;
    const count = Math.min(state.eventGames.length, items.length);
    const label = control.children[1], emblem = control.firstElementChild;
    if (!label || !emblem) return;
    if (!emblem.querySelector("img")) {
      const icon = trophy();
      icon.width = icon.height = 40;
      emblem.replaceChildren(icon);
    }
    label.textContent = t.title + " · " + count + "/" + items.length;
    control.setAttribute("aria-label", label.textContent);
  }

  function gameShelf(host, locale, completed, view) {
    const lobby = window.WONDER_LOBBY;
    if (!lobby || !window.WonderI18n?.localizedPath) return;
    const registry = new Map(lobby.games.map(g => [g.id, g]));
    const general = new Set(lobby.audiences.generalGameIds);
    const games = lobby.audiences.tabletopGameIds.map(id => registry.get(id)).filter(g =>
      g?.status === "playable" && general.has(g.id) && !g.internalOnly && /^[a-z0-9-]+$/.test(g.id));
    if (!games.length) return;
    function title(game) {
      const name = window.WEIGHTPLAY_GAME_TITLES?.[game.id] || game.title;
      return name?.[locale] || window.WonderI18n.getLocalized(name);
    }
    const normalize = str => str.normalize("NFKC").toLocaleLowerCase(locale).replace(/[\s-]+/g,"");
    const groups = [games.filter(g => !completed.has(g.id)), games.filter(g => completed.has(g.id))];
    const [, , unfinished, done, prev, next] = copy[locale];
    view.group ??= groups[0].length ? 0 : 1;
    view.page ??= 0;
    const find = node("div","find"), search = node("input");
    search.type = "search";
    search.placeholder = tools[locale][0];
    search.setAttribute("aria-label", search.placeholder);
    search.value = view.query || "";
    const clear = button("clear","×",() => {
      search.value = "";
      update();
      search.focus({preventScroll:true});
    });
    clear.setAttribute("aria-label",search.placeholder+" ×");
    function update() {
      view.query = search.value;
      view.page = 0;
      show();
    }
    search.addEventListener("input",update);
    search.addEventListener("keydown",event => {
      if (event.key === "Escape" && search.value && !event.isComposing) {
        event.preventDefault();
        event.stopPropagation();
        clear.click();
      }
    });
    find.append(search,clear);
    const controls = node("div","pages"), pager = node("div"), counter = node("span");
    const list = node("div","games");
    const filters = [unfinished,done].map((title,i) => {
      const b = button("filter", title + " · " + groups[i].length, () => { view.group = i; view.page = 0; show(); });
      b.disabled = !groups[i].length;
      return b;
    });
    const back = button("prev","‹", () => { view.page--; show(); });
    const forward = button("next","›", () => { view.page++; show(); });
    back.setAttribute("aria-label", prev);
    forward.setAttribute("aria-label", next);
    counter.setAttribute("aria-live","polite");
    pager.append(back,counter,forward);
    controls.append(...filters,pager);
    host.append(controls,find,list);
    function show() {
      const q = normalize(search.value);
      clear.hidden = !search.value;
      const results = groups.map(group => group.filter(g => !q || normalize(title(g)).includes(q) || normalize(g.id).includes(q)));
      filters.forEach((b,i) => {
        b.setAttribute("aria-pressed",String(i === view.group));
        b.textContent = [unfinished,done][i] + " · " + results[i].length;
      });
      const active = results[view.group], pages = Math.ceil(active.length/3);
      const page = view.page = Math.max(0,Math.min(view.page,pages-1));
      const focused = document.activeElement;
      back.disabled = page === 0;
      forward.disabled = page >= pages - 1;
      if (focused === forward && forward.disabled) back.focus({preventScroll:true});
      if (focused === back && back.disabled) forward.focus({preventScroll:true});
      counter.textContent = pages ? (page + 1) + " / " + pages : tools[locale][2];
      list.replaceChildren();
      for (const game of active.slice(page*3,page*3+3)) {
        const link = node("a");
        link.href = window.WonderI18n.localizedPath(locale, "/games/" + game.id + "/");
        link.dataset.wpTabletopGameId = game.id;
        const src = game.art?.background;
        if (src) {
          const img = node("img");
          img.alt = "";
          img.src = window.WEIGHTPLAY_INTERFACE7_POSTER_DELIVERIES?.["/" + src.replace(/^\/+/, "")] || src;
          link.append(img);
        }
        link.append(node("span",null,title(game)));
        list.append(link);
      }
    }
    show();
  }

  // A successful save re-renders the collection through the host. Restore only
  // the originating selection, never a saved preview or an unconfirmed theme.
  const pending = new WeakMap();
  function render(root, ctx) {
    if (!root) return;
    const loc = locales.includes(ctx.locale) ? ctx.locale : "en", t = text[loc];
    const [next, previewLabel, , , , , failed, full] = copy[loc];
    const state = ctx.state || {}, completed = new Set(state.eventGames || []);
    const count = ctx.progress ?? completed.size, owned = new Set(ctx.unlockedIds);
    const equipped = state.equipped || {};
    const nextItem = shelf.find(i => !owned.has(i.id));
    const restored = pending.get(root), view = restored?.view || {};
    const draft = new Map();
    pending.delete(root);
    const css = node("style",null,style), shell = node("section");
    shell.className = "wpc-tabletop";
    shell.dir = ctx.rtl || loc === "ar" ? "rtl" : "ltr";
    shell.setAttribute("aria-label",t.title);
    const header = node("div","head");
    header.append(node("h2",null,t.title),node("strong",null,owned.size + " / " + items.length),
      button("close",t.close,() => ctx.onClose()));
    const row = node("div","row");
    row.append(node("span",null,t.progress + " · " + count),node("b",null,nextItem ? next + " · " + nextItem.name[loc] : full));
    const grid = node("div","grid"), detail = node("div","detail"), live = node("div","live");
    live.setAttribute("role","status");
    live.setAttribute("data-wpc-live","");
    const kind = item => item.type === "cardBack" ? t.cardback : item.type === "table" ? t.table : t.display;
    const selected = item => item.type !== "displayOnly" && owned.has(item.id) && equipped[item.type] === item.id;
    const tabs = shelf.map(item => {
      const have = owned.has(item.id), using = selected(item);
      const tab = button("item",null,() => {
        if (pending.has(root)) return;
        if (item.type !== "displayOnly") {
          if (using) draft.delete(item.type);
          else draft.set(item.type,item);
        }
        preview(item);
      });
      tab.dataset.equipped = String(using);
      const swatch = node("span","sample");
      swatch.dataset.pattern = item.unlock.count;
      swatch.dataset.kind = item.type;
      if (item.type === "displayOnly") swatch.append(trophy());
      const ratio = count + "/" + item.unlock.count;
      const status = using ? t.equipped : have ? t.owned : t.locked + " " + ratio;
      tab.setAttribute("aria-label",[previewLabel,item.name[loc],kind(item),status].join(" · "));
      tab.title = item.name[loc];
      tab.append(swatch,node("span","status", using ? "✓ " + t.equipped : have ? "✓ " + item.unlock.count : ratio));
      return tab;
    });
    grid.append(...tabs);
    shell.append(header,node("p","intro",t.intro),row,grid,detail,live);
    root.replaceChildren(css,shell);
    function preview(item, initial = false) {
      const using = selected(item), have = owned.has(item.id);
      const display = item.type === "displayOnly";
      tabs.forEach((tab,i) => {
        tab.setAttribute("aria-pressed",String(shelf[i] === item));
        tab.dataset.draft = String(draft.get(shelf[i].type) === shelf[i]);
      });
      const surface = node("div","preview"), info = node("div");
      surface.setAttribute("aria-hidden","true");
      const pattern = type => item.type === type ? item : draft.get(type) || items.find(i => i.type === type && selected(i));
      surface.dataset.pattern = pattern("table")?.unlock.count || "";
      if (item.type === "displayOnly") surface.append(trophy());
      else for (const side of [-1,0,1]) {
        const card = node("span","card");
        card.style.setProperty("--turn",side*14+"deg");
        card.style.setProperty("--shift",side*51+"%");
        card.dataset.pattern = pattern("cardBack")?.unlock.count || "";
        surface.append(card);
      }
      info.append(node("small",null,previewLabel+" · "+kind(item)),node("h3",null,item.name[loc]),node("p",null,item.description[loc]));
      const changes = initial && !using && !display ? [item] : Array.from(draft.values());
      const locked = changes.find(i => !owned.has(i.id));
      const composition = changes.map(i => i.name[loc]).join(" + ");
      const frame = node("div");
      frame.append(surface);
      if (draft.size) {
        frame.append(button("reset",tools[loc][1],() => {
          if (pending.has(root)) return;
          draft.clear();
          const current = shelf.find(selected) || shelf[0];
          preview(current,true);
          tabs[shelf.indexOf(current)].focus({preventScroll:true});
        }));
      }
      if (!display && changes.some(i => i !== item)) {
        info.append(node("strong",null,composition));
      }
      if (changes.length && !locked && !display) {
        const save = button("equip",t.equip,async () => {
          if (pending.has(root)) return;
          save.disabled = true;
          const transaction = {item,view,composition};
          pending.set(root,transaction);
          let ok = false;
          try { ok = await ctx.onEquip(Object.fromEntries(changes.map(i => [i.type,i.id]))); }
          catch { /* Storage may be unavailable. Leave the selection unchanged. */ }
          if (pending.get(root) === transaction) pending.delete(root);
          if (!ok && shell.isConnected) {
            live.textContent = failed;
            live.dataset.error = "true";
            save.disabled = false;
            save.focus({preventScroll:true});
          }
        });
        save.setAttribute("aria-label",t.equip+" · "+composition);
        info.append(save);
      } else {
        const blocked = display ? !have && item : locked;
        info.append(node("strong",null,blocked ? t.locked+" · "+count+"/"+blocked.unlock.count : "✓ "+(using?t.equipped:t.owned)));
      }
      detail.replaceChildren(frame,info);
      live.textContent = "";
      live.dataset.error = "false";
    }
    preview(restored?.item || shelf.find(selected) || shelf.find(i => owned.has(i.id)) || nextItem || shelf.at(-1), true);
    if (restored && selected(restored.item)) {
      tabs[shelf.indexOf(restored.item)].focus({preventScroll:true});
      live.textContent = restored.composition + " · " + t.equipped;
    }
    const populate = () => { if (shell.isConnected) gameShelf(shell,loc,completed,view); };
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded",populate,{once:true});
    else populate();
  }
  const registration = {id:"tabletop",items,render,decorateEntry};
  function register() {
    const api = window.WeightPlayCollections;
    if (api?.register) {
      window.removeEventListener?.("WeightPlayCollectionsReady",register);
      api.register(registration);
    }
  }
  if (window.WeightPlayCollections?.register) register();
  else window.addEventListener("WeightPlayCollectionsReady",register);
})();
