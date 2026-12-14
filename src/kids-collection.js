/* Kids collection: a small, self-contained sticker album for the lobby. */
(() => {
  'use strict';

  const locales = ['en', 'zh-Hant', 'zh-Hans', 'ja', 'ko', 'es', 'pt-BR', 'fr', 'de', 'it', 'ru', 'hi', 'ar'];
  const text = (en, zhHant, zhHans, ja, ko, es, ptBR, fr, de, it, ru, hi, ar) =>
    Object.fromEntries(locales.map((locale, i) => [locale, [en, zhHant, zhHans, ja, ko, es, ptBR, fr, de, it, ru, hi, ar][i]]));

  const items = [
    { id: 'kids:sticker:fox', type: 'sticker', art: 'fox', emoji: '🦊', unlock: { kind: 'uniqueGames', count: 1 }, name: text('Clever Fox','聰明狐狸','聪明狐狸','かしこいキツネ','영리한 여우','Zorro listo','Raposa esperta','Renard malin','Schlauer Fuchs','Volpe furba','Хитрая лиса','चतुर लोमड़ी','الثعلب الذكي'), description: text('A curious fox for your album.','把好奇的小狐狸貼進貼紙冊。','把好奇的小狐狸贴进贴纸册。','好奇なキツネをアルバムに貼ろう。','호기심 많은 여우를 앨범에 붙여요.','Un zorro curioso para tu álbum.','Uma raposa curiosa para o seu álbum.','Un renard curieux pour votre album.','Ein neugieriger Fuchs für dein Album.','Una volpe curiosa per il tuo album.','Любознательная лисичка для альбома.','एल्बम के लिए जिज्ञासु लोमड़ी।','ثعلب فضولي لدفترك.') },
    { id: 'kids:sticker:panda', type: 'sticker', art: 'panda', emoji: '🐼', unlock: { kind: 'uniqueGames', count: 2 }, name: text('Bamboo Panda','竹林熊貓','竹林熊猫','たけのこパンダ','대나무 판다','Panda de bambú','Panda do bambu','Panda bambou','Bambuspanda','Panda di bambù','Панда и бамбук','बाँस वाला पांडा','باندا الخيزران'), description: text('A gentle panda who loves exploring.','愛探索的溫柔熊貓。','爱探索的温柔熊猫。','探検が好きなおだやかなパンダ。','탐험을 좋아하는 다정한 판다.','Un panda tranquilo al que le encanta explorar.','Um panda tranquilo que adora explorar.','Un panda doux qui adore explorer.','Ein sanfter Panda, der gern entdeckt.','Un panda gentile che ama esplorare.','Добрая панда, которая любит исследовать.','खोज करना पसंद करने वाला प्यारा पांडा।','باندا لطيفة تحب الاستكشاف.') },
    { id: 'kids:sticker:turtle', type: 'sticker', art: 'turtle', emoji: '🐢', unlock: { kind: 'uniqueGames', count: 3 }, name: text('Sunny Turtle','陽光小龜','阳光小龟','おひさまカメ','햇살 거북이','Tortuga soleada','Tartaruga solar','Tortue ensoleillée','Sonnenschildkröte','Tartaruga solare','Солнечная черепашка','धूप वाला कछुआ','السلحفاة المشمسة'), description: text('A tiny traveler taking it slow.','慢慢旅行的小小旅人。','慢慢旅行的小小旅人。','のんびり旅する小さな子。','천천히 여행하는 작은 친구.','Una pequeña viajera sin prisa.','Uma pequena viajante sem pressa.','Une petite voyageuse qui prend son temps.','Eine kleine Reisende ganz in Ruhe.','Una piccola viaggiatrice senza fretta.','Маленькая путешественница, которая не спешит.','धीरे-धीरे घूमने वाला नन्हा यात्री।','مسافرة صغيرة تستمتع بالتمهل.') },
    { id: 'kids:sticker:whale', type: 'sticker', art: 'whale', emoji: '🐳', unlock: { kind: 'uniqueGames', count: 4 }, name: text('Cloud Whale','雲朵鯨魚','云朵鲸鱼','くものクジラ','구름 고래','Ballena nube','Baleia-nuvem','Baleine nuage','Wolkenwal','Balena nuvola','Кит-облачко','बादल व्हेल','حوت الغيمة'), description: text('A happy whale floating through the sky.','在天空悠游的快樂鯨魚。','在天空悠游的快乐鲸鱼。','空を泳ぐごきげんなクジラ。','하늘을 헤엄치는 즐거운 고래.','Una ballena feliz que flota por el cielo.','Uma baleia feliz flutuando pelo céu.','Une baleine joyeuse qui flotte dans le ciel.','Ein fröhlicher Wal, der durch den Himmel schwebt.','Una balena felice che fluttua nel cielo.','Весёлый кит плывёт по небу.','आसमान में तैरती खुश व्हेल।','حوت سعيد يسبح في السماء.') },
    { id: 'kids:sticker:penguin', type: 'sticker', art: 'penguin', emoji: '🐧', unlock: { kind: 'uniqueGames', count: 5 }, name: text('Little Penguin','小企鵝','小企鹅','ちびペンギン','꼬마 펭귄','Pingüino pequeño','Pinguim pequenino','Petit pingouin','Kleiner Pinguin','Pinguino piccolo','Маленький пингвин','नन्हा पेंगुइन','بطريق صغير'), description: text('A brave little friend ready for a new page.','勇敢的小夥伴，準備好迎接新的一頁。','勇敢的小伙伴，准备好迎接新的一页。','新しいページに進む勇敢な友だち。','새 페이지로 갈 준비가 된 용감한 친구.','Un pequeño amigo valiente listo para otra página.','Um amiguinho corajoso pronto para outra página.','Un petit ami courageux prêt pour une nouvelle page.','Ein mutiger kleiner Freund für die nächste Seite.','Un piccolo amico coraggioso pronto per una nuova pagina.','Смелый малыш готов к новой странице.','नए पन्ने के लिए तैयार बहादुर दोस्त।','صديق شجاع صغير مستعد لصفحة جديدة.') },
    { id: 'kids:decor:meadow', type: 'page-decoration', emoji: '🌼', unlock: { kind: 'uniqueGames', count: 2 }, name: text('Meadow Page','花草草原頁','花草草原页','お花畑のページ','꽃밭 페이지','Página de pradera','Página do prado','Page prairie','Wiesenseite','Pagina del prato','Луговая страница','फूलों वाला पन्ना','صفحة المرج'), description: text('A sunny meadow page for your album.','把貼紙放在陽光花草頁上。','把贴纸放在阳光花草页上。','アルバムを明るい草原にしよう。','앨범을 산뜻한 꽃밭으로 꾸며요.','Una página de pradera soleada.','Uma página de pradaria ensolarada.','Une page de prairie ensoleillée.','Eine sonnige Wiesenseite.','Una pagina di prato soleggiata.','Солнечная страница с лугом.','एल्बम के लिए धूप वाला फूलों का मैदान।','صفحة مرج مشمسة لدفترك.') },
    { id: 'kids:decor:stars', type: 'page-decoration', emoji: '⭐', unlock: { kind: 'uniqueGames', count: 4 }, name: text('Starry Page','星星夜空頁','星星夜空页','ほしぞらページ','별빛 페이지','Página estrellada','Página estrelada','Page étoilée','Sternenseite','Pagina stellata','Звёздная страница','तारों वाला पन्ना','صفحة مرصعة بالنجوم') , description: text('A dreamy starry background for one page.','為頁面換上夢幻星空。','为页面换上梦幻星空。','ページを夢の星空にしよう。','페이지를 꿈같은 별빛으로 꾸며요.','Un fondo estrellado para una página.','Um fundo estrelado para uma página.','Un fond étoilé pour une page.','Ein verträumter Sternenhimmel für eine Seite.','Uno sfondo stellato per una pagina.','Звёздный фон для одной страницы.','एक पन्ने के लिए तारों भरी पृष्ठभूमि।','خلفية نجوم حالمة لصفحة واحدة.') }
  ];

  const copy = {
    en: { title:'My Animal Sticker Album', subtitle:'Explore games, collect animal friends, and make each page yours.', page:'Page', previous:'Previous page', next:'Next page', remove:'Remove selected sticker', done:'Done', owned:'Your stickers', all:'Sticker shelf', place:'Tap a sticker, then tap the page to place it.', empty:'Your album is ready. Choose a sticker to begin!', locked:'Complete {n} different kids’ games to unlock.', progress:'{n} different games explored', added:'Sticker placed.', removed:'Sticker removed.', selected:'{name} selected. Tap a spot on the page.', decor:'Page style', select:'Choose', onPage:'On page', lock:'Locked', saved:'Saved automatically', instruction:'Drag stickers to move them. Select one and press Delete to remove it.' },
    'zh-Hant': { title:'我的動物貼紙冊', subtitle:'探索遊戲、收集動物朋友，打造自己的頁面。', page:'頁', previous:'上一頁', next:'下一頁', remove:'移除選取貼紙', done:'完成', owned:'我的貼紙', all:'貼紙架', place:'點選貼紙，再點頁面放置。', empty:'貼紙冊準備好了，選一張貼紙開始吧！', locked:'完成 {n} 款不同的兒童遊戲即可解鎖。', progress:'已探索 {n} 款不同遊戲', added:'貼紙已放好。', removed:'貼紙已移除。', selected:'已選取{name}，點一下頁面放置。', decor:'頁面風格', select:'選擇', onPage:'在本頁', lock:'尚未解鎖', saved:'自動儲存', instruction:'拖曳貼紙移動。選取貼紙後按 Delete 可移除。' },
    'zh-Hans': { title:'我的动物贴纸册', subtitle:'探索游戏、收集动物朋友，打造自己的页面。', page:'页', previous:'上一页', next:'下一页', remove:'移除选中贴纸', done:'完成', owned:'我的贴纸', all:'贴纸架', place:'点选贴纸，再点页面放置。', empty:'贴纸册准备好了，选一张贴纸开始吧！', locked:'完成 {n} 款不同的儿童游戏即可解锁。', progress:'已探索 {n} 款不同游戏', added:'贴纸已放好。', removed:'贴纸已移除。', selected:'已选中{name}，点一下页面放置。', decor:'页面风格', select:'选择', onPage:'在本页', lock:'尚未解锁', saved:'自动保存', instruction:'拖动贴纸移动。选中贴纸后按 Delete 可移除。' },
    ja: { title:'どうぶつシールアルバム', subtitle:'ゲームを探検して動物のお友だちを集め、自分のページを作ろう。', page:'ページ', previous:'前のページ', next:'次のページ', remove:'選んだシールをはがす', done:'できた', owned:'持っているシール', all:'シール棚', place:'シールを選んでからページをタップ。', empty:'アルバムの準備ができたよ。シールを選ぼう！', locked:'キッズゲームを違う種類で{n}個遊ぶと解除。', progress:'違うゲームを{n}個探検したよ', added:'シールを貼ったよ。', removed:'シールをはがしたよ。', selected:'{name}を選択中。ページをタップしてね。', decor:'ページのデザイン', select:'選ぶ', onPage:'このページ', lock:'ロック中', saved:'自動保存', instruction:'シールをドラッグして移動。選んでDeleteキーではがせるよ。' },
    ko: { title:'동물 스티커 앨범', subtitle:'게임을 탐험하고 동물 친구를 모아 나만의 페이지를 꾸며요.', page:'페이지', previous:'이전 페이지', next:'다음 페이지', remove:'선택한 스티커 떼기', done:'완료', owned:'내 스티커', all:'스티커 선반', place:'스티커를 고른 뒤 페이지를 눌러 붙여요.', empty:'앨범이 준비됐어요. 스티커를 골라 시작해요!', locked:'서로 다른 키즈 게임 {n}개를 완료하면 열려요.', progress:'서로 다른 게임 {n}개 탐험', added:'스티커를 붙였어요.', removed:'스티커를 떼었어요.', selected:'{name} 선택됨. 페이지를 눌러 붙여요.', decor:'페이지 꾸미기', select:'선택', onPage:'이 페이지', lock:'잠김', saved:'자동 저장됨', instruction:'스티커를 끌어 옮겨요. 선택 후 Delete 키로 떼어요.' },
    es: { title:'Mi álbum de pegatinas animales', subtitle:'Explora juegos, reúne amigos animales y crea cada página a tu gusto.', page:'Página', previous:'Página anterior', next:'Página siguiente', remove:'Quitar pegatina seleccionada', done:'Listo', owned:'Mis pegatinas', all:'Colección', place:'Elige una pegatina y toca la página para colocarla.', empty:'¡Tu álbum está listo! Elige una pegatina para empezar.', locked:'Completa {n} juegos infantiles diferentes para desbloquear.', progress:'Has explorado {n} juegos diferentes', added:'Pegatina colocada.', removed:'Pegatina quitada.', selected:'{name} seleccionada. Toca la página para colocarla.', decor:'Estilo de página', select:'Elegir', onPage:'En esta página', lock:'Bloqueada', saved:'Guardado automáticamente', instruction:'Arrastra las pegatinas para moverlas. Selecciona una y pulsa Suprimir para quitarla.' },
    'pt-BR': { title:'Meu álbum de figurinhas de animais', subtitle:'Explore jogos, reúna amigos animais e crie cada página do seu jeito.', page:'Página', previous:'Página anterior', next:'Próxima página', remove:'Remover figurinha selecionada', done:'Pronto', owned:'Minhas figurinhas', all:'Coleção', place:'Escolha uma figurinha e toque na página para colocar.', empty:'Seu álbum está pronto. Escolha uma figurinha para começar!', locked:'Complete {n} jogos infantis diferentes para desbloquear.', progress:'{n} jogos diferentes explorados', added:'Figurinha colocada.', removed:'Figurinha removida.', selected:'{name} selecionada. Toque na página para colocar.', decor:'Estilo da página', select:'Escolher', onPage:'Nesta página', lock:'Bloqueada', saved:'Salvo automaticamente', instruction:'Arraste para mover. Selecione uma figurinha e pressione Delete para remover.' },
    fr: { title:'Mon album d’autocollants animaux', subtitle:'Explorez les jeux, collectionnez des amis animaux et créez vos pages.', page:'Page', previous:'Page précédente', next:'Page suivante', remove:'Retirer l’autocollant sélectionné', done:'Terminé', owned:'Mes autocollants', all:'Collection', place:'Choisissez un autocollant, puis touchez la page pour le poser.', empty:'Votre album est prêt. Choisissez un autocollant pour commencer !', locked:'Terminez {n} jeux enfants différents pour débloquer.', progress:'{n} jeux différents explorés', added:'Autocollant posé.', removed:'Autocollant retiré.', selected:'{name} sélectionné. Touchez la page pour le poser.', decor:'Style de page', select:'Choisir', onPage:'Sur cette page', lock:'Verrouillé', saved:'Enregistré automatiquement', instruction:'Faites glisser les autocollants pour les déplacer. Sélectionnez-en un puis appuyez sur Suppr pour le retirer.' },
    de: { title:'Mein Tier-Stickeralbum', subtitle:'Entdecke Spiele, sammle Tierfreunde und gestalte jede Seite selbst.', page:'Seite', previous:'Vorherige Seite', next:'Nächste Seite', remove:'Ausgewählten Sticker entfernen', done:'Fertig', owned:'Meine Sticker', all:'Sammlung', place:'Sticker auswählen und zum Platzieren auf die Seite tippen.', empty:'Dein Album ist bereit. Such dir einen Sticker aus!', locked:'Schließe {n} verschiedene Kinderspiele ab, um es freizuschalten.', progress:'{n} verschiedene Spiele entdeckt', added:'Sticker platziert.', removed:'Sticker entfernt.', selected:'{name} ausgewählt. Tippe zum Platzieren auf die Seite.', decor:'Seitendesign', select:'Auswählen', onPage:'Auf dieser Seite', lock:'Gesperrt', saved:'Automatisch gespeichert', instruction:'Ziehe Sticker zum Verschieben. Wähle einen aus und drücke Entf zum Entfernen.' },
    it: { title:'Il mio album di adesivi animali', subtitle:'Esplora i giochi, raccogli amici animali e crea le tue pagine.', page:'Pagina', previous:'Pagina precedente', next:'Pagina successiva', remove:'Rimuovi adesivo selezionato', done:'Fatto', owned:'I miei adesivi', all:'Collezione', place:'Scegli un adesivo e tocca la pagina per posarlo.', empty:'Il tuo album è pronto. Scegli un adesivo per iniziare!', locked:'Completa {n} giochi per bambini diversi per sbloccarlo.', progress:'{n} giochi diversi esplorati', added:'Adesivo posato.', removed:'Adesivo rimosso.', selected:'{name} selezionato. Tocca la pagina per posarlo.', decor:'Stile della pagina', select:'Scegli', onPage:'In questa pagina', lock:'Bloccato', saved:'Salvato automaticamente', instruction:'Trascina gli adesivi per spostarli. Selezionane uno e premi Canc per rimuoverlo.' },
    ru: { title:'Мой альбом звериных наклеек', subtitle:'Исследуй игры, собирай друзей-зверят и оформляй страницы по-своему.', page:'Страница', previous:'Предыдущая страница', next:'Следующая страница', remove:'Убрать выбранную наклейку', done:'Готово', owned:'Мои наклейки', all:'Коллекция', place:'Выбери наклейку и коснись страницы, чтобы её разместить.', empty:'Альбом готов. Выбери наклейку, чтобы начать!', locked:'Заверши {n} разных детских игр, чтобы открыть.', progress:'Исследовано разных игр: {n}', added:'Наклейка размещена.', removed:'Наклейка убрана.', selected:'Выбрано: {name}. Коснись страницы, чтобы разместить.', decor:'Стиль страницы', select:'Выбрать', onPage:'На этой странице', lock:'Закрыто', saved:'Сохранено автоматически', instruction:'Перетаскивай наклейки. Выбери наклейку и нажми Delete, чтобы убрать.' },
    hi: { title:'मेरा जानवरों वाला स्टिकर एल्बम', subtitle:'खेलों को खोजें, जानवर मित्र जुटाएँ और हर पन्ना अपने ढंग से सजाएँ।', page:'पन्ना', previous:'पिछला पन्ना', next:'अगला पन्ना', remove:'चुना हुआ स्टिकर हटाएँ', done:'हो गया', owned:'मेरे स्टिकर', all:'संग्रह', place:'स्टिकर चुनें, फिर पन्ने पर टैप करके लगाएँ।', empty:'आपका एल्बम तैयार है। शुरू करने के लिए स्टिकर चुनें!', locked:'खोलने के लिए {n} अलग-अलग बच्चों के खेल पूरे करें।', progress:'{n} अलग-अलग खेल खोजे', added:'स्टिकर लगा दिया।', removed:'स्टिकर हटा दिया।', selected:'{name} चुना गया। लगाने के लिए पन्ने पर टैप करें।', decor:'पन्ने की सजावट', select:'चुनें', onPage:'इस पन्ने पर', lock:'बंद', saved:'अपने आप सहेजा गया', instruction:'स्टिकर खिसकाने के लिए खींचें। चुनकर Delete दबाएँ तो हट जाएगा।' },
    ar: { title:'ألبوم ملصقات الحيوانات', subtitle:'استكشف الألعاب واجمع أصدقاء الحيوانات وزيّن صفحاتك كما تحب.', page:'صفحة', previous:'الصفحة السابقة', next:'الصفحة التالية', remove:'إزالة الملصق المحدد', done:'تم', owned:'ملصقاتي', all:'المجموعة', place:'اختر ملصقًا ثم المس الصفحة لوضعه.', empty:'ألبومك جاهز. اختر ملصقًا لتبدأ!', locked:'أكمل {n} ألعاب أطفال مختلفة لفتحه.', progress:'استكشفت {n} ألعاب مختلفة', added:'تم وضع الملصق.', removed:'تمت إزالة الملصق.', selected:'تم اختيار {name}. المس الصفحة لوضعه.', decor:'زينة الصفحة', select:'اختيار', onPage:'في هذه الصفحة', lock:'مغلق', saved:'حُفظ تلقائيًا', instruction:'اسحب الملصقات لتحريكها. حدّد ملصقًا واضغط Delete لإزالته.' }
  };

  const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c]));
  const labels = {
    lineUp:text('Group photo','排好合照','排好合照','集合写真','단체 사진','Foto de grupo','Foto em grupo','Photo de groupe','Gruppenfoto','Foto di gruppo','Общее фото','समूह फ़ोटो','صورة جماعية'),
    drag:text('Drag a sticker here or tap it, then tap the page.','把貼紙拖來，或點貼紙再點頁面。','把贴纸拖来，或点贴纸再点页面。','ここにドラッグするか、シールとページを順にタップ。','스티커를 끌거나 스티커와 페이지를 차례로 눌러요.','Arrastra una pegatina o toca la pegatina y la página.','Arraste um adesivo ou toque nele e na página.','Glisse un autocollant ou touche-le puis touche la page.','Sticker hierher ziehen oder erst Sticker, dann Seite antippen.','Trascina un adesivo o tocca prima l’adesivo e poi la pagina.','Перетащи наклейку или нажми на неё, а затем на страницу.','स्टिकर खींचें या पहले स्टिकर, फिर पेज पर टैप करें।','اسحب الملصق أو انقر عليه ثم على الصفحة.'),
    undo:text('Undo','復原','撤销','元に戻す','실행 취소','Deshacer','Desfazer','Annuler','Rückgängig','Annulla','Отменить','पूर्ववत करें','تراجع'),
    redo:text('Redo','重做','重做','やり直す','다시 실행','Rehacer','Refazer','Rétablir','Wiederholen','Ripeti','Повторить','फिर करें','إعادة'),
    rotate:text('Tilt sticker','旋轉貼紙','旋转贴纸','シールを回す','스티커 돌리기','Girar pegatina','Girar adesivo','Tourner','Sticker drehen','Ruota adesivo','Повернуть','स्टिकर घुमाएँ','تدوير الملصق'),
    try:text('Try another game','找新遊戲','找新游戏','別のゲームで遊ぶ','새 게임 찾기','Probar otro juego','Experimentar outro jogo','Découvrir un jeu','Neues Spiel entdecken','Prova un altro gioco','Новая игра','नया खेल आज़माएँ','جرّب لعبة أخرى'),
    retry:text('Save again','重新儲存','重新保存','再保存','다시 저장','Volver a guardar','Salvar novamente','Réessayer','Erneut speichern','Salva di nuovo','Сохранить ещё раз','फिर से सहेजें','حاول الحفظ مجددًا'),
    error:text('Not saved','尚未儲存','尚未保存','未保存','저장 안 됨','Sin guardar','Não salvo','Non enregistré','Nicht gespeichert','Non salvato','Не сохранено','सहेजा नहीं गया','لم يتم الحفظ'),
    plain:text('Plain page','空白頁','空白页','無地','기본 페이지','Página lisa','Página lisa','Page unie','Leere Seite','Pagina vuota','Пустая страница','सादा पन्ना','صفحة فارغة'),
    hint:text('Drag to move or use the arrow keys.','拖曳或按方向鍵移動。','拖动或按方向键移动。','ドラッグか矢印キーで移動。','드래그하거나 방향키로 움직여요.','Arrastra o usa las flechas.','Arraste ou use as setas.','Fais glisser ou utilise les flèches.','Ziehen oder Pfeiltasten nutzen.','Trascina o usa le frecce.','Перетащи или нажми стрелки.','खींचें या तीर कुंजियाँ दबाएँ।','اسحب أو استخدم مفاتيح الأسهم.'),
  };
  function decorateEntry(entry,{locale,state}) {
    if (!entry.querySelector('.kca-lobby-style')) {
      const style=document.createElement('style');
      style.className='kca-lobby-style';
      style.textContent=`.kids-lobby-page .lobby-shell>p:has(a[href*="/categories/kids-puzzles/"]){order:10;margin:14px auto}
.kids-lobby-page .lobby-shell>p a[href*="/categories/kids-puzzles/"]{color:#255452;background:#fffdf5;display:inline-flex;align-items:center;min-height:44px;padding:6px 16px;border-radius:16px;font-weight:750}
.kids-lobby-page .kids-age-filter{margin:4px 0 10px;grid-template-columns:1.27fr repeat(3,minmax(0,1fr))}
.kids-lobby-page .kids-age-filter .filter-copy{min-width:0;overflow-wrap:anywhere}
.kids-lobby-page .kids-age-filter button.active{background:#226956;color:white;border-color:#faffde;box-shadow:0 4px 0 #134c40}
.kids-lobby-page .kids-age-filter button.active :is(.filter-label,.filter-hint){color:white}
.kids-lobby-page .kids-age-filter button:not([data-age-filter=all]) .filter-label{font-size:19px;font-weight:900}
.kids-lobby-page .kids-age-filter button{min-height:48px}
.kids-lobby-page .kids-age-filter .filter-hint{font-size:11px}
.kids-lobby-page .kids-back-link{min-height:44px;white-space:normal;line-height:1.12}
.kids-lobby-page .kids-lobby-hero .lobby-kicker{display:none}
.kids-lobby-page .kids-lobby-hero .lobby-hero-copy{top:63px}
.kids-lobby-page .kids-lobby-hero .brand-lockup{padding:3px 7px;border-radius:12px;width:max-content;max-width:100%;background:#0b354564}
.kids-lobby-page .kids-age-filter button:not([data-age-filter=all]) .filter-label{direction:ltr;unicode-bidi:isolate}
@media (max-height:500px) and (min-width:660px){
  .kids-lobby-page .kids-lobby-hero .lobby-hero-copy{top:59px}
  .kids-lobby-page.lobby-page .kids-lobby-hero .sound-toggle{right:118px!important;top:8px!important;bottom:auto!important}
}
.kids-lobby-page #gameGrid .game-card-body{min-height:52px;padding:6px 9px}
.kids-lobby-page #gameGrid .game-card .game-card-play-tag{display:none!important}
.kids-lobby-page #gameGrid .game-card .favorite-toggle{min-width:44px;min-height:44px}
.kids-lobby-page #gameGrid .game-card:focus-visible{outline:4px solid #216052;outline-offset:2px}
.kids-lobby-page [data-weightplay-collection-entry=kids]{order:2;margin:0 0 10px!important}
.kids-lobby-page [data-weightplay-collection-entry=kids]>button{min-height:58px!important;padding:5px 12px!important;gap:10px!important;background:linear-gradient(105deg,#fffdf0,#fff1c3)!important;border:2px solid #fffefa!important;border-radius:16px!important;color:#604621!important;box-shadow:0 3px #e7bf78!important;cursor:pointer}
.kids-lobby-page [data-weightplay-collection-entry=kids]>button:active{transform:translateY(2px)}
.kids-lobby-page .kca-emblem{flex:0 0 42px!important;height:42px!important;background:#fff!important;overflow:hidden}
.kids-lobby-page .kca-emblem img{width:100%;height:100%;object-fit:contain}
.kids-lobby-page .kca-count{display:flex;align-items:center;gap:4px;direction:ltr;font-size:15px;font-weight:850;color:#68451d}
.kids-lobby-page .kca-track{display:flex;gap:3px;direction:ltr;margin-bottom:2px}
.kids-lobby-page .kca-track i{width:8px;height:8px;border-radius:50%;border:1px solid #a48553;background:#fff}
.kids-lobby-page .kca-track i.earned{background:#198055;border-color:#105c39}
.kids-lobby-page .kca-count{flex-direction:column;line-height:1.1;gap:3px}
.kids-lobby-page .kca-emblem{background:#ffedc4 url('/assets/animal-word-trails-clue-cards.webp?wp-media=1f5fb70d6860bab9') 33.333% 0/400% 300%!important;border:2px solid white}
.kids-lobby-page .kca-emblem[data-animal=panda]{background:#ffdeaa!important}
.kids-lobby-page .kca-emblem[data-animal=turtle]{background-position:100% 100%!important}
.kids-lobby-page .kca-emblem[data-animal=whale]{background-position:66.667% 50%!important}
.kids-lobby-page .kca-emblem[data-animal=penguin]{background-position:66.667% 100%!important}
.kids-lobby-page .kca-entryTitle{min-width:0;overflow-wrap:anywhere;font-size:clamp(14px,3vw,18px)}
@media(max-width:440px){
  .kids-lobby-page .lobby-shell{padding-inline:8px}
  .kids-lobby-page .kids-lobby-hero{height:143px}
  .kids-lobby-page .kids-lobby-hero .lobby-kicker{display:none}
  .kids-lobby-page .kids-lobby-hero .lobby-hero-copy{top:62px}
  .kids-lobby-page .kids-lobby-hero .lobby-mascot{display:none}
  .kids-lobby-page .kids-age-filter button[data-age-filter=all] .filter-label{font-size:12px;white-space:normal;line-height:1.1}
  .kids-lobby-page .kids-age-filter button{padding-inline:1px}
  .kids-lobby-page .kids-age-filter .filter-hint{font-size:10px;overflow-wrap:anywhere;white-space:normal}
  .kids-lobby-page .lobby-shell>.library-tabs button{font-size:12px;overflow-wrap:anywhere}
}
@media (min-width:660px) and (max-height:500px){
  .kids-lobby-page .lobby-shell{display:grid;grid-template-columns:1.2fr 1fr;column-gap:10px}
  .kids-lobby-page .lobby-shell>*{grid-column:1/-1}
  .kids-lobby-page .lobby-shell>.kids-age-filter,.kids-lobby-page .lobby-shell>.lobby-search-row{grid-column:1}
  .kids-lobby-page .lobby-shell>[data-weightplay-collection-entry=kids],.kids-lobby-page .lobby-shell>.library-tabs{grid-column:2}
  .kids-lobby-page [data-weightplay-collection-entry=kids]>button{height:100%;min-height:48px!important;padding-block:2px!important}
  .kids-lobby-page .kca-entryTitle{font-size:14px}
}`;
      entry.append(style);
    }
    const button=entry.querySelector('button'), [emblem,title]=button.children;
    const count=Math.min(5,new Set(state.eventGames).size);
    title.classList.add('kca-entryTitle');
    title.textContent=(copy[locale]||copy.en).title;
    emblem.classList.add('kca-emblem');
    const animal=items.filter(i=>i.type==='sticker')[Math.max(0,count-1)];
    emblem.dataset.animal=animal.art;
    emblem.innerHTML=animal.art==='panda'?'<img src="/assets/weightplay-character-drum-belly-panda-block-v1.webp?wp-media=1f5fb70d6860bab9" alt="">':'';
    let meter=button.querySelector('.kca-count');
    if(!meter){
      meter=document.createElement('bdi');
      meter.className='kca-count';
      meter.setAttribute('aria-hidden','true');
      meter.innerHTML='<span class="kca-track"></span><span></span>';
      button.lastElementChild.before(meter);
    }
    meter.firstElementChild.innerHTML=Array.from({length:5},(_,i)=>'<i class="'+(i<count?'earned':'')+'"></i>').join('');
    meter.lastElementChild.textContent=count+'/5';
    button.setAttribute('aria-label',title.textContent+' · '+count+'/5');
  }
  const register = () => {
    if (!window.WeightPlayCollections || typeof window.WeightPlayCollections.register !== 'function') return false;
    window.WeightPlayCollections.register({
      id: 'kids', items, decorateEntry,
      render(root,ctx){
        const locale=locales.includes(ctx.locale)?ctx.locale:'en';
        const t=k=>copy[locale][k]||labels[k]?.[locale]||copy.en[k];
        const rtl=ctx.rtl||locale==='ar';
        const state=ctx.state||{};
        const cleared=new Set(state.eventGames||[]);
        const byId=new Map(items.map(i=>[i.id,i]));
        const owned=new Set(ctx.unlockedIds||items.filter(i=>cleared.size>=i.unlock.count).map(i=>i.id));
        const animals=items.filter(i=>i.type==='sticker');
        const total=animals.filter(i=>owned.has(i.id)).length;
        const next=animals.find(i=>!owned.has(i.id));
        const clone=pages=>pages.map(p=>({...p,stickers:p.stickers.map(s=>({...s}))}));
        let pages=clone(state.layout?.pages||['meadow','stars'].map(pageId=>({pageId,stickers:[],decorationId:null})));
        let current=0,selected=null,drag=null,revision=0;
        const page=()=>pages[current];
        const onPage=id=>page().stickers.find(s=>s.itemId===id);
        const art=i=>'<span class="kca-art kca-art-'+i.art+'" aria-hidden="true">'+(i.art==='panda'?'<img draggable="false" src="/assets/weightplay-character-drum-belly-panda-block-v1.webp?wp-media=1f5fb70d6860bab9" alt="">':'')+'</span>';
        const lock=i=>t('locked').replace('{n}',i.unlock.count);
        const progress=i=>'<bdi dir="ltr">'+Math.min(cleared.size,i.unlock.count)+'/'+i.unlock.count+'</bdi>';
        const button=(id,title,symbol)=>'<button type="button" data-action="'+id+'" title="'+esc(title)+'" aria-label="'+esc(title)+'">'+symbol+'</button>';
        const shelf=animals.map(i=>{
          const can=owned.has(i.id),name=i.name[locale];
          return '<button class="kca-card '+(can?'unlocked':'locked')+'" data-item="'+i.id+'" type="button" '+(can?'':'disabled')+' aria-label="'+esc(can?name:name+' · '+lock(i))+'" title="'+esc(can?i.description[locale]:lock(i))+'"><span class="kca-icon">'+art(i)+(can?'<bdi hidden class="kca-used">✓</bdi>':progress(i))+'</span><span class="kca-name">'+esc(name)+'</span></button>';
        }).join('');
        const decor=[null,...items.filter(i=>i.type==='page-decoration')].map(i=>{
          const can=!i||owned.has(i.id),name=i?i.name[locale]:t('plain'),label=esc(can?name:name+' · '+lock(i));
          return '<button type="button" data-decoration="'+(i?.id||'')+'" title="'+label+'" aria-label="'+label+'" '+(can?'':'disabled')+'><span>'+(can?(i?.emoji||'□'):progress(i))+'</span></button>';
        }).join('');
        root.innerHTML=`<style>.kca{font:600 14px/1.35 system-ui,sans-serif;--ink:#283d5d;color:var(--ink);border:3px solid #fff;padding:clamp(10px,2vw,20px);background:linear-gradient(140deg,#fff8db,#fffef8 40%,#f2f8fd);border-radius:20px;display:grid;gap:10px;min-width:0;overflow-wrap:anywhere}
.kca *{box-sizing:border-box}
.kca [hidden]{display:none!important}
.kca button,.kca a{font:inherit;color:inherit;touch-action:manipulation;cursor:pointer}
.kca button{border:1px solid #e9d5ae;min-height:44px;min-width:44px;background:#fff;border-radius:14px;box-shadow:0 3px #e7d8b7;font-weight:800;padding:5px}
.kca button:disabled{cursor:default;box-shadow:none;background:#eeeeea;border-color:#e2e2dc;color:#637285}
.kca button:not(:disabled):active:not(.kca-sticker){transform:translateY(2px);box-shadow:none}
.kca :is(button,a,div):focus-visible{outline:3px solid #2367c2;outline-offset:1px}
.kca-head,.kca-boardrow,.kca-tools,.kca-style,.kca-footer,.kca-next{display:flex;align-items:center;gap:6px}
.kca-head,.kca-boardrow,.kca-footer{justify-content:space-between}
.kca-title{margin:0;font-size:clamp(16px,3vw,23px);color:#2c405e;line-height:1.15}
.kca .kca-close{font-size:14px;background:#23674e;border-color:#185037;color:white;box-shadow:0 3px #164930;padding-inline:12px;flex:none;max-width:40%}
.kca-boardrow{justify-content:center}
.kca-boardrow button{font-size:25px;line-height:1}
.kca-boardrow button[data-action=prev]{margin-inline-start:0}
.kca-pageno{font-weight:850;text-align:center;min-width:64px}
.kca-tools{margin-inline-start:auto;flex-wrap:wrap;justify-content:end;gap:4px}
.kca-tools button{font-size:22px;line-height:1}
.kca-work{min-width:0;display:grid;gap:9px;align-content:start}
.kca-page{container-type:size;position:relative;overflow:hidden;isolation:isolate;height:clamp(210px,33dvh,370px);border:4px solid #fff;border-radius:17px;background:radial-gradient(#91c8ca 1px,transparent 1px) 0 0/16px 16px,#ddf4ef;box-shadow:0 2px 8px #25475a36;touch-action:none}
.kca-page[data-decoration="kids:decor:meadow"],.kca-style button[data-decoration="kids:decor:meadow"]{background:#ade098 url('/assets/animal-honey-shield-background-block-meadow-v1.webp?wp-media=1f5fb70d6860bab9') center/cover}
.kca-page[data-decoration="kids:decor:stars"],.kca-style button[data-decoration="kids:decor:stars"]{background:#333a80 url('/assets/animal-starlight-trails-bg.webp?wp-media=1f5fb70d6860bab9') center/cover}
.kca .kca-sticker{position:absolute;display:grid;place-items:center;width:clamp(44px,min(22cqw,29cqh),100px);aspect-ratio:3/4;min-height:0;padding:0;border:none;background:none;box-shadow:none;cursor:grab;touch-action:none;user-select:none;transform:translate(-50%,-50%) rotate(var(--rotation,0deg));z-index:1}
.kca-sticker.is-selected{z-index:2}
.kca-sticker.is-selected .kca-art,.kca-card[aria-pressed=true] .kca-art{outline:3px solid #ffbd30;outline-offset:0}
.kca-sticker.is-drag{z-index:3;cursor:grabbing;filter:drop-shadow(0 10px 5px #12213a61);opacity:.91}
.kca-sticker.is-drop .kca-art{animation:kca-stick .26s ease-out}
@keyframes kca-stick{0%{transform:scale(1.13)}55%{transform:scale(.93)}100%{transform:scale(1)}}
.kca-art{display:block;width:100%;height:100%;overflow:hidden;border:3px solid #fff;border-radius:18%;background:#ffedc4 url('/assets/animal-word-trails-clue-cards.webp?wp-media=1f5fb70d6860bab9') 33.333% 0/400% 300%;box-shadow:0 3px 6px #20315945;pointer-events:none}
.kca-art-whale{background-position:66.667% 50%}.kca-art-penguin{background-position:66.667% 100%}.kca-art-turtle{background-position:100% 100%}
.kca-art-panda{background:#ffdeaa;display:grid;place-items:center}.kca-art-panda img{width:100%;height:100%;object-fit:contain}
.kca-prompt{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:7px;text-align:center;pointer-events:none}
.kca-prompt .kca-art{width:62px;height:82px;transform:rotate(-9deg)}
.kca-prompt strong{font-size:14px;max-width:90%;background:#fffdf1eb;padding:6px 12px;border-radius:13px;text-wrap:balance}
.kca-style{gap:6px;flex-wrap:wrap}
.kca-style button{width:55px;height:44px;color:#173f53;font-size:16px;position:relative;background-color:#ddf4ef}
.kca-style button:disabled{filter:grayscale(.7)}
.kca-style button span{display:inline-block;border-radius:12px;padding:2px 4px;background:#fff;direction:ltr;font-size:12px}
.kca-style button[aria-pressed=true]{outline:3px solid #eaa30c}
.kca-style .kca-danger{width:auto;max-width:100%;padding:4px 8px;margin-inline-start:auto;background:#ffe7e4;color:#88272b;font-size:13px}
.kca-shelf{padding:10px;background:#f1ebff;border-radius:17px;min-width:0;display:grid;gap:10px;align-content:start}
.kca-shelf h3{margin:0;display:flex;align-items:center;justify-content:space-between;font-size:15px;font-weight:850;color:#493762}
.kca-cards{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:clamp(5px,1.7vw,10px)}
.kca .kca-card{position:relative;display:grid;align-content:start;gap:5px;min-width:0;padding:0;background:none;border:none;box-shadow:none}
.kca .kca-card.unlocked .kca-icon{touch-action:none;cursor:grab;user-select:none}
.kca .kca-floating{position:fixed;pointer-events:none;width:56px;height:74px;z-index:10;transform:translate(-50%,-70%) rotate(-6deg);opacity:.9}
.kca-page.is-target{outline:3px solid #168458;outline-offset:-3px}
.kca .kca-lineup{background:#23674e;border-color:#185037;color:#fff;box-shadow:0 2px #164930;font-size:13px;padding-inline:10px;max-width:58%}
.kca .kca-shelf h3{gap:6px}
.kca-shelf h3 bdi{margin-inline-end:auto}
.kca.is-empty .kca-boardrow,.kca.is-empty .kca-style{display:none}
.kca.is-empty .kca-page{height:clamp(124px,23dvh,200px);touch-action:pan-y}
.kca.is-empty .kca-prompt{flex-direction:row;padding:10px}
.kca.is-empty .kca-prompt .kca-art{flex:none}
.kca.is-empty [data-next]{grid-row:1}
.kca-card .kca-icon{position:relative;aspect-ratio:3/4;width:100%;display:block}
.kca-card .kca-art{width:100%;height:100%;border-width:2px}
.kca-card:disabled .kca-art{filter:grayscale(.85);opacity:.7}
.kca-card .kca-name{text-align:center;font-size:12px;line-height:1.2;overflow-wrap:anywhere}
.kca-card bdi{position:absolute;inset:auto 0 2px;margin:auto;background:#293c5d;color:white;width:max-content;min-width:22px;border-radius:14px;padding:1px 4px;font-size:12px}
.kca-card bdi.kca-used{background:#21674e}
.kca .kca-next{border:2px solid #b9dfcb;border-radius:14px;padding:7px;background:white;text-decoration:none;color:#235944;font-size:13px;gap:10px}
.kca-next img{width:50px;height:50px;border-radius:9px;object-fit:cover}
.kca-next b{display:block;font-size:14px}.kca-next span{flex:1;min-width:0}
.kca-footer{gap:6px;font-size:12px;color:#4b5c75;flex-wrap:wrap}
.kca-footer [data-saved]{font-weight:800;color:#206449}.kca-footer [data-retry]{color:#9d2931}
@media(max-width:365px){.kca{padding:8px;gap:8px}.kca-tools{gap:2px}.kca-boardrow{gap:3px;flex-wrap:wrap}.kca-pageno{min-width:44px}.kca-style button{width:44px}.kca-shelf{padding:6px}.kca-card .kca-name{font-size:11px}}
@media(min-width:710px){
 .kca{grid-template-columns:minmax(0,1fr) minmax(218px,32%);gap:14px}
 .kca-head,.kca-footer{grid-column:1/-1}.kca-page{height:clamp(236px,49dvh,420px)}
 .kca-cards{grid-template-columns:repeat(3,minmax(0,1fr))}.kca-shelf{padding:13px}
}
@media(max-height:510px) and (min-width:640px){
 .kca{grid-template-columns:minmax(0,1fr) minmax(220px,36%);gap:6px;padding:7px}
 .kca-head,.kca-footer{grid-column:1/-1}.kca-page{height:clamp(154px,45dvh,218px)}
 .kca-shelf{padding:8px;gap:8px}.kca-cards{grid-template-columns:repeat(5,minmax(0,1fr));gap:5px}
 .kca-work{gap:7px}.kca .kca-close{min-height:44px}
}
@media(prefers-reduced-motion:reduce){.kca .kca-sticker .kca-art{animation:none}}
</style>
          <section class="kca${total?'':' is-empty'}" dir="${rtl?'rtl':'ltr'}" aria-label="${esc(t('title'))}">
            <header class="kca-head"><h2 class="kca-title">${esc(t('title'))}</h2><button type="button" class="kca-close wpc-kids__close" data-action="close">${esc(t('done'))}</button></header>
            <div class="kca-work">
              <div class="kca-boardrow">${button('prev',t('previous'),rtl?'›':'‹')}<div class="kca-pageno" aria-live="polite"></div>${button('next',t('next'),rtl?'‹':'›')}
                <div class="kca-tools">${button('undo',t('undo'),'↶')}${button('redo',t('redo'),'↷')}${button('rotate',t('rotate'),'⟳')}</div>
              </div>
              <div class="kca-page" role="group" tabindex="0" aria-label="${esc(t('page'))}" aria-describedby="kcaHint"></div>
              <div class="kca-style" role="group" aria-label="${esc(t('decor'))}">${decor}<button type="button" class="kca-danger" data-action="remove">${esc(t('remove'))}</button></div>
            </div>
            <section class="kca-shelf"><h3>${esc(t('all'))}<bdi dir="ltr">${total}/${animals.length}</bdi>${total>1?'<button type="button" class="kca-lineup" data-action="lineup">'+esc(t('lineUp'))+'</button>':''}</h3>
              <div class="kca-cards" data-stickers>${shelf}</div><div data-next></div>
            </section>
            <div class="kca-footer"><span id="kcaHint" role="status" data-live></span><span data-saved role="status"></span><button type="button" data-retry hidden>${esc(t('retry'))}</button></div>
          </section>`;
        // The shared dialog reuses its content node on every visit. Bind only to this instance.
        const shell=root.querySelector('.kca'),get=s=>shell.querySelector(s);
        root.parentElement.scrollTop=0;
        const board=get('.kca-page'),live=get('[data-live]'),saved=get('[data-saved]'),retry=get('[data-retry]');
        const action=id=>get('[data-action="'+id+'"]');
        const say=text=>{live.textContent=text;};
        const undo=[],redo=[];
        if(next){
          const prompt=get('[data-next]');
          prompt.textContent=lock(next);
          // Only offer an uncompleted game from the currently visible, age-filtered Kids grid.
          const match=[...document.querySelectorAll('#gameGrid > .game-card.playable[data-status="playable"]')].find(card=>card.getClientRects().length&&!cleared.has(card.dataset.gameId));
          const game=window.WONDER_LOBBY?.games.find(g=>g.id===match?.dataset.gameId&&g.status==='playable'&&!g.internalOnly);
          if(game?.href){
            const dest=new URL(game.href,document.baseURI),image=match.querySelector('.game-card-fg');
            if(dest.origin===location.origin&&dest.pathname.endsWith('/games/'+game.id+'/')){
              const link=document.createElement('a');
              link.href=window.WonderI18n?.localizedPath(locale,dest.pathname)||dest.pathname;
              link.className='kca-next';link.dataset.wpKidsGameId=game.id;
              link.innerHTML='<span>'+(total?esc(lock(next)):'')+'<b>'+esc(t('try'))+' · '+esc(match.querySelector('h2')?.textContent)+'</b></span>'+(rtl?'‹':'›');
              if(image){const img=document.createElement('img');img.src=image.currentSrc||image.src;img.alt='';link.prepend(img);}
              prompt.replaceChildren(link);
            }
          }
        }else get('[data-next]').hidden=true;
        const snapshot=()=>({pages:clone(pages),current,selected});
        const persist=async()=>{
          const version=++revision;
          if(document.activeElement===retry)board.focus({preventScroll:true});
          retry.hidden=true;saved.textContent='…';
          let ok=false;
          try{ok=await ctx.onLayout({pages:clone(pages)});}catch{/* unavailable storage */}
          if(version!==revision||!shell.isConnected)return;
          saved.textContent=ok?'✓ '+t('saved'):t('error');
          retry.hidden=!!ok;
        };
        const update=()=>{
          const activeButton=document.activeElement;
          shell.querySelectorAll('[data-item]').forEach(b=>{
            b.setAttribute('aria-pressed',String(selected===b.dataset.item));
            const used=b.querySelector('.kca-used');if(used)used.hidden=!onPage(b.dataset.item);
          });
          board.querySelectorAll('[data-sticker]').forEach(b=>{
            const active=selected===b.dataset.sticker;b.classList.toggle('is-selected',active);b.setAttribute('aria-pressed',String(active));
          });
          shell.querySelectorAll('button[data-decoration]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.decoration===(page().decorationId||''))));
          action('remove').disabled=action('rotate').disabled=!onPage(selected);
          action('undo').disabled=!undo.length;action('redo').disabled=!redo.length;
          // Disabling the last Undo, Redo or Remove loses the dialog's key events.
          if(shell.contains(activeButton)&&activeButton.disabled)board.focus({preventScroll:true});
        };
        const position=(el,x,y)=>{
          el.style.left='clamp(14%,'+x+'%,86%)';
          el.style.top='clamp(23%,'+y+'%,77%)';
        };
        const draw=(drop=null)=>{
          const focus=board.contains(document.activeElement)&&document.activeElement.dataset.sticker;
          board.dataset.decoration=page().decorationId||'';
          get('.kca-pageno').setAttribute('aria-label',t('page')+' '+(current+1)+' / '+pages.length);
          get('.kca-pageno').innerHTML='<bdi dir="ltr">'+(current+1)+' / '+pages.length+'</bdi>';
          board.innerHTML=page().stickers.length?'':'<div class="kca-prompt">'+(!total?art(next):'')+'<strong>'+esc(total?t('drag'):lock(next))+'</strong></div>';
          for(const s of page().stickers){
            const i=byId.get(s.itemId);if(!i||!owned.has(i.id))continue;
            const el=document.createElement('button');
            el.type='button';el.className='kca-sticker';el.dataset.sticker=i.id;
            el.setAttribute('aria-label',i.name[locale]+' · '+t('onPage'));
            position(el,s.x,s.y);el.style.setProperty('--rotation',(s.rotation||0)+'deg');
            el.innerHTML=art(i);board.append(el);
            if(drop===i.id)el.classList.add('is-drop');
            if(focus===i.id)el.focus({preventScroll:true});
          }
          if(focus&&!onPage(focus))board.focus({preventScroll:true});
          update();
        };
        function commit(change,message,drop=null){
          const before=snapshot();
          change();undo.push({before,after:snapshot()});if(undo.length>32)undo.shift();redo.length=0;
          draw(drop);say(message);void persist();
        }
        function restore(from,to,label){
          if(!from.length)return;
          const step=from.pop(),state=from===undo?step.before:step.after;
          to.push(step);pages=clone(state.pages);current=state.current;selected=state.selected;
          draw();say(t(label));void persist();
        }
        const clamp=(v,min,max)=>Math.max(min,Math.min(max,v));
        function place(id,x,y){
          if(!owned.has(id))return;
          x=clamp(x,14,86);y=clamp(y,23,77);
          const old=onPage(id);
          if(old&&Math.abs(old.x-x)<.1&&Math.abs(old.y-y)<.1)return;
          commit(()=>{
            selected=id;
            const s=old||{itemId:id,rotation:0};
            if(old)page().stickers.splice(page().stickers.indexOf(s),1);
            page().stickers.push(Object.assign(s,{x,y}));
          },t('added'),id);
          window.WeightPlayAudio?.play('board.move');
        }
        function remove(){
          if(!onPage(selected))return;
          commit(()=>{page().stickers=page().stickers.filter(s=>s.itemId!==selected);selected=null;},t('removed'));
        }
        const select=id=>{
          selected=id;update();
          say(!id?t('place'):onPage(id)?t('hint'):t('selected').replace('{name}',byId.get(id).name[locale]));
        };
        shell.addEventListener('click',e=>{
          const b=e.target.closest('button');if(!b||b.disabled||drag)return;
          const id=b.dataset.action;
          if(id==='close'){ctx.onClose();return;}
          if(b===retry){void persist();return;}
          if(id==='prev'||id==='next'){
            current=(current+(id==='prev'?-1:1)+pages.length)%pages.length;
            selected=null;draw();say(total?t('place'):lock(next));return;
          }
          if(id==='undo')return restore(undo,redo,id);
          if(id==='redo')return restore(redo,undo,id);
          if(id==='remove')return remove();
          if(id==='lineup'){
            // Fit both rows inside the printable area, keeping each page independent.
            const friends=animals.filter(i=>owned.has(i.id));
            const top=friends.length===2?2:Math.ceil(friends.length/2);
            const group=friends.map((i,index)=>{
              const first=index<top,columns=first?top:friends.length-top;
              const x=50+((first?index:index-top)-(columns-1)/2)*30;
              return {itemId:i.id,x,y:friends.length===2?50:first?27:73,rotation:x<50?-6:x>50?6:0};
            });
            if(JSON.stringify(group)===JSON.stringify(page().stickers))return;
            commit(()=>{page().stickers=group;selected=null;},t('lineUp'));
            board.querySelectorAll('[data-sticker]').forEach(el=>el.classList.add('is-drop'));
            window.WeightPlayAudio?.play('board.move');
            return;
          }
          if(id==='rotate'){
            const s=onPage(selected);
            if(s)commit(()=>{s.rotation=s.rotation>=20?-20:(s.rotation||0)+10;},t('rotate'),selected);
            return;
          }
          if(b.hasAttribute('data-decoration')){
            const decoration=b.dataset.decoration||null;
            if(page().decorationId!==decoration)commit(()=>{page().decorationId=decoration;},decoration?byId.get(decoration).name[locale]:t('plain'));
            return;
          }
          if(b.dataset.item)return select(selected===b.dataset.item?null:b.dataset.item);
          if(b.dataset.sticker)select(b.dataset.sticker);
        });
        const cancel=()=>{
          if(!drag)return;
          const {el,entry,controller,ghost}=drag;drag=null;controller.abort();
          ghost?.remove();board.classList.remove('is-target');
          if(el){position(el,entry.x,entry.y);el.classList.remove('is-drag');}
          update();
        };
        shell.addEventListener('pointerdown',e=>{
          if(drag||!e.isPrimary||e.button!==0)return;
          const tray=e.target.closest('.kca-icon')?.closest('.unlocked');
          if(!tray&&!board.contains(e.target))return;
          const el=e.target.closest('[data-sticker]'),id=tray?.dataset.item||el?.dataset.sticker||selected;
          if(!id)return;
          const entry=onPage(id),rect=board.getBoundingClientRect();
          const controller=new AbortController(),options={signal:controller.signal};
          drag={pointer:e.pointerId,id,el,tray,entry,rect,x:e.clientX,y:e.clientY,controller};
          window.addEventListener('blur',cancel,options);
          window.addEventListener('resize',cancel,options);
          window.addEventListener('popstate',cancel,options);
          document.addEventListener('visibilitychange',cancel,options);
          (tray||board).setPointerCapture(e.pointerId);
          if(el)select(id);
        });
        const coords=e=>{
          const {rect,el,entry,x,y}=drag;
          return [el?entry.x+(e.clientX-x)*100/rect.width:(e.clientX-rect.left)*100/rect.width,
            el?entry.y+(e.clientY-y)*100/rect.height:(e.clientY-rect.top)*100/rect.height];
        };
        const inside=(e,r)=>e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom;
        shell.addEventListener('pointermove',e=>{
          if(drag?.pointer!==e.pointerId||(!drag.el&&!drag.tray))return;
          if(Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<5&&!drag.moved)return;
          drag.moved=true;
          if(drag.tray){
            if(!drag.ghost){
              drag.ghost=drag.tray.querySelector('.kca-art').cloneNode(true);
              drag.ghost.classList.add('kca-floating');shell.append(drag.ghost);
            }
            drag.ghost.style.left=e.clientX+'px';drag.ghost.style.top=e.clientY+'px';
            board.classList.toggle('is-target',inside(e,drag.rect));
          }else{
            drag.el.classList.add('is-drag');position(drag.el,...coords(e));
          }
        });
        shell.addEventListener('pointerup',e=>{
          if(drag?.pointer!==e.pointerId)return;
          const {id,rect,el,moved,tray}=drag;
          if(tray&&moved){
            // Captured pointer releases also produce a click on the source button.
            const swallow=ev=>{if(ev.detail){ev.stopPropagation();ev.preventDefault();}};
            tray.addEventListener('click',swallow,{once:true});
            setTimeout(()=>tray.removeEventListener('click',swallow),0);
          }
          if(!inside(e,rect)||el&&!moved)return cancel();
          const point=coords(e);cancel();place(id,...point);
        });
        for(const type of ['lostpointercapture','pointercancel'])shell.addEventListener(type,e=>{if(drag?.pointer===e.pointerId)cancel();});
        shell.addEventListener('keydown',e=>{
          if(drag||e.altKey||e.metaKey||e.ctrlKey)return;
          if(e.key==='Delete'||e.key==='Backspace'){e.preventDefault();remove();return;}
          if(!selected||!board.contains(e.target))return;
          const s=onPage(selected);
          if(e.target===board&&(e.key==='Enter'||e.key===' ')){e.preventDefault();if(!s)place(selected,50,50);else select(null);return;}
          const dir={ArrowLeft:[-5,0],ArrowRight:[5,0],ArrowDown:[0,5],ArrowUp:[0,-5]}[e.key];
          if(dir&&s){e.preventDefault();place(selected,s.x+dir[0],s.y+dir[1]);}
        });
        draw();say(total?t('place'):t('progress').replace('{n}',cleared.size));
      }
    });
    return true;
  };
  if (!register()) document.addEventListener('DOMContentLoaded', register, { once: true });
})();
