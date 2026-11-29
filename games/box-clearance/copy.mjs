export const routes = {en:'en','zh-Hant':'zh-tw','zh-Hans':'zh-cn',ja:'ja',ko:'ko',es:'es','pt-BR':'pt-br',fr:'fr',de:'de',it:'it',ru:'ru',hi:'hi',ar:'ar'};
const identity = {
  "en": [
    "Box Clearance",
    "Football goalkeeper game",
    "Slide to the drop marker and send incoming crosses out through the open wing."
  ],
  "zh-Hant": [
    "禁區解圍",
    "足球守門員遊戲",
    "滑到來球落點，把傳中球撥向空出的邊路。"
  ],
  "zh-Hans": [
    "禁区解围",
    "足球守门员游戏",
    "滑到来球落点，把传中球拨向空出的边路。"
  ],
  "ja": [
    "ゴール前クリア",
    "サッカーのキーパーゲーム",
    "落下地点に移動し、クロスを空いたサイドへはじこう。"
  ],
  "ko": [
    "골문 앞 걷어내기",
    "축구 골키퍼 게임",
    "낙하지점으로 이동해 크로스를 빈 측면으로 쳐내세요."
  ],
  "es": [
    "Despeje en el Área",
    "Juego de portería de fútbol",
    "Muévete al punto de caída y despeja los centros por el lado libre."
  ],
  "pt-BR": [
    "Corte na Área",
    "Jogo de goleiro de futebol",
    "Vá até a marca de queda e espalme o cruzamento para o lado livre."
  ],
  "fr": [
    "Dégagement dans la surface",
    "Jeu de gardien de football",
    "Rejoins le point de chute et repousse les centres vers le côté libre."
  ],
  "de": [
    "Rettung im Strafraum",
    "Fußball-Torwartspiel",
    "Rücke zur Landemarkierung und lenke Flanken zur freien Seite ab."
  ],
  "it": [
    "Rinvio in Area",
    "Gioco da portiere di calcio",
    "Raggiungi il punto di caduta e respingi i cross verso il lato libero."
  ],
  "ru": [
    "Вынос из штрафной",
    "Футбольная игра за вратаря",
    "Сместись к точке падения и отбей навес на свободный фланг."
  ],
  "hi": [
    "पेनल्टी क्षेत्र से बचाव",
    "फ़ुटबॉल गोलकीपर खेल",
    "गेंद के गिरने के निशान तक खिसकें और उसे खाली किनारे की ओर मोड़ें।"
  ],
  "ar": [
    "إبعاد الكرة",
    "لعبة حارس مرمى كرة القدم",
    "تحرّك إلى علامة سقوط الكرة وأبعد العرضية نحو الجهة المفتوحة."
  ]
};
const pick = index => Object.fromEntries(Object.entries(identity).map(([locale,row]) => [locale,row[index]]));
export const titles = pick(0);
export const types = pick(1);
export const descriptions = pick(2);

const keys = 'start rounds gear help back resume retry next redo soon left right move cue flight hold rebound clear miss early win loss short tooMany saved saveFail practice base quick steady soft brass equip equipped buy cancel confirm diamonds noFunds locked goal rules finish related answers team'.split(' ');
const localized = {
  "en":"Play|Rounds|Kit|How to play|Back|Resume|Retry|Next round|Replay tutorial|Coming soon|Left clearance|Right clearance|Move keeper|Cross incoming|Ball in flight|Choose a wing|Second ball|Cleared|Goal conceded|Wait for the ball|Drill complete|Drill lost|Too few clearances.|Too many goals conceded.|Progress saved|Could not save|Practice round|Match gloves|Quick gloves|Hold gloves|Cushion gloves|Copper-trim kit|Equip|Equipped|Buy|Cancel|Confirm|Diamonds|Not enough diamonds.|Clear round {n}|Drag the keeper into the white ring. Arrow keys also move the keeper.|Choose the unblocked wing as the ball arrives. Use the buttons or A and D. A blocked clearance can return across goal.|Clear enough crosses to advance. Miss fewer for more stars. The standard gloves can clear every round.|Related games|Common questions|Training area",
  "zh-Hant":"開始|關卡|裝備|玩法說明|返回|繼續|重試|下一關|重播教學|敬請期待|向左解圍|向右解圍|移動守門員|準備傳中|球在空中|選擇邊路|二次來球|成功解圍|漏進一球|等球接近|訓練完成|訓練失敗|解圍次數不足。|漏球太多。|已儲存進度|無法儲存|練習場|標準手套|快出手套|穩接手套|緩衝手套|銅線球衣|裝備|已裝備|購買|取消|確認|鑽石|鑽石不足。|通過第 {n} 關|把守門員拖進白色落點圈。也可用方向鍵橫移。|球到時，選沒有封堵的邊路。可按下方按鈕或 A、D 鍵。被擋的球可能彈回門前。|達到解圍目標就能晉級。漏球越少，星等越高。標準手套可通過全關。|相關遊戲|常見問題|訓練球場",
  "zh-Hans":"开始|关卡|装备|玩法说明|返回|继续|重试|下一关|重播教程|敬请期待|向左解围|向右解围|移动守门员|准备传中|球在空中|选择边路|二次来球|成功解围|漏进一球|等球接近|训练完成|训练失败|解围次数不足。|漏球太多。|已保存进度|无法保存|练习场|标准手套|快出手套|稳接手套|缓冲手套|铜线球衣|装备|已装备|购买|取消|确认|钻石|钻石不足。|通过第 {n} 关|把守门员拖进白色落点圈。也可用方向键横移。|球到时，选择没有封堵的边路。可以按下方按钮或 A、D 键。被挡的球可能弹回门前。|达到解围目标即可晋级。漏球越少，星等越高。标准手套可通过全关。|相关游戏|常见问题|训练球场",
  "ja":"スタート|ラウンド|装備|遊び方|戻る|再開|リトライ|次のラウンド|チュートリアルを再生|近日公開|左へクリア|右へクリア|キーパーを動かす|クロス予告|ボールが飛来中|サイドを選ぶ|こぼれ球|クリア成功|失点|ボールを待つ|練習成功|練習失敗|クリア数が足りません。|失点が多すぎます。|進行状況を保存しました|保存できませんでした|練習ラウンド|標準グローブ|早出しグローブ|キャッチグローブ|緩衝グローブ|銅縁ユニフォーム|装備する|装備中|購入|キャンセル|確定|ダイヤ|ダイヤが足りません。|ラウンド {n} をクリア|白いリングまでキーパーをドラッグ。矢印キーでも横に動けます。|ボールが来たら、空いているサイドをボタンか A・D キーで選びます。弾かれたボールは戻ってくることがあります。|必要数をクリアして先へ。失点が少ないほど星が増えます。全ラウンドを標準装備でクリアできます。|関連ゲーム|よくある質問|練習場",
  "ko":"시작|라운드|장비|플레이 방법|뒤로|계속|다시 시도|다음 라운드|튜토리얼 다시 보기|곧 공개|왼쪽으로 걷어내기|오른쪽으로 걷어내기|골키퍼 이동|크로스 예고|공이 날아오는 중|측면 선택|되돌아온 공|걷어내기 성공|실점|공이 올 때까지 기다리세요|훈련 완료|훈련 실패|걷어내기 횟수가 부족합니다.|실점이 너무 많습니다.|진행 저장됨|저장하지 못했습니다|연습 라운드|기본 장갑|빠른 장갑|캐치 장갑|완충 장갑|구리 장식 유니폼|장착|장착됨|구매|취소|확인|다이아몬드|다이아몬드가 부족합니다.|{n} 라운드 완료|골키퍼를 흰 원으로 끌어가세요. 방향키로도 움직일 수 있습니다.|공이 오면 버튼이나 A, D로 열린 측면을 고르세요. 막힌 공은 다시 골문 앞으로 올 수 있습니다.|목표 횟수만큼 걷어내면 다음 라운드가 열립니다. 실점이 적을수록 별이 많습니다. 기본 장갑으로 모든 라운드를 깰 수 있습니다.|관련 게임|자주 묻는 질문|훈련장",
  "es":"Jugar|Rondas|Equipo|Cómo jugar|Volver|Continuar|Reintentar|Siguiente ronda|Repetir el tutorial|Próximamente|Despejar a la izquierda|Despejar a la derecha|Mover al portero|Centro inminente|Balón en el aire|Elige un lado|Segundo balón|Despejado|Gol encajado|Espera al balón|Entrenamiento completado|Entrenamiento fallido|Faltan despejes.|Demasiados goles encajados.|Progreso guardado|No se pudo guardar|Ronda de práctica|Guantes básicos|Guantes rápidos|Guantes de agarre|Guantes amortiguadores|Uniforme ribeteado en cobre|Equipar|Equipado|Comprar|Cancelar|Confirmar|Diamantes|No tienes suficientes diamantes.|Supera la ronda {n}|Arrastra al portero hasta el círculo blanco. Las flechas también lo desplazan.|Cuando llegue el balón, elige el lado libre con los botones o con A y D. Un despeje bloqueado puede regresar.|Cumple la meta de despejes. Encaja menos goles para ganar más estrellas. Puedes superar todas las rondas con los guantes básicos.|Juegos relacionados|Preguntas frecuentes|Campo de entrenamiento",
  "pt-BR":"Jogar|Rodadas|Equipamento|Como jogar|Voltar|Continuar|Tentar de novo|Próxima rodada|Repetir tutorial|Em breve|Afastar à esquerda|Afastar à direita|Mover o goleiro|Cruzamento chegando|Bola no ar|Escolha um lado|Segunda bola|Bola afastada|Gol sofrido|Espere a bola|Treino concluído|Treino perdido|Faltaram defesas.|Você sofreu gols demais.|Progresso salvo|Não foi possível salvar|Rodada de prática|Luvas padrão|Luvas rápidas|Luvas de encaixe|Luvas amortecedoras|Uniforme com friso de cobre|Equipar|Equipado|Comprar|Cancelar|Confirmar|Diamantes|Diamantes insuficientes.|Passe da rodada {n}|Arraste o goleiro até o círculo branco. As setas também movem o goleiro.|Quando a bola chegar, escolha a lateral livre com o botão ou as teclas A e D. Uma bola bloqueada pode voltar.|Alcance a meta de defesas. Sofra menos gols para ganhar mais estrelas. Todas as rodadas podem ser vencidas com as luvas padrão.|Jogos relacionados|Perguntas frequentes|Campo de treino",
  "fr":"Jouer|Manches|Équipement|Comment jouer|Retour|Reprendre|Réessayer|Manche suivante|Revoir le tutoriel|Bientôt disponible|Dégager à gauche|Dégager à droite|Déplacer le gardien|Centre imminent|Ballon en l’air|Choisir un côté|Deuxième ballon|Ballon dégagé|But encaissé|Attends le ballon|Entraînement réussi|Entraînement perdu|Pas assez de dégagements.|Trop de buts encaissés.|Progression sauvegardée|Échec de la sauvegarde|Manche d’entraînement|Gants standard|Gants rapides|Gants de prise|Gants amortisseurs|Tenue à liseré cuivre|Équiper|Équipé|Acheter|Annuler|Confirmer|Diamants|Tu n’as pas assez de diamants.|Réussis la manche {n}|Glisse le gardien jusqu’au cercle blanc. Les flèches permettent aussi de le déplacer.|À l’arrivée du ballon, choisis le côté libre avec les boutons ou A et D. Un renvoi bloqué peut revenir devant le but.|Atteins l’objectif de dégagements. Moins tu encaisses, plus tu gagnes d’étoiles. Les gants standard suffisent pour toutes les manches.|Jeux associés|Questions fréquentes|Terrain d’entraînement",
  "de":"Spielen|Runden|Ausrüstung|Spielanleitung|Zurück|Fortsetzen|Erneut versuchen|Nächste Runde|Tutorial wiederholen|Demnächst|Nach links klären|Nach rechts klären|Torwart bewegen|Flanke kommt|Ball in der Luft|Seite wählen|Zweiter Ball|Ball geklärt|Gegentor|Warte auf den Ball|Training geschafft|Training verloren|Zu wenige Klärungen.|Zu viele Gegentore.|Fortschritt gespeichert|Speichern fehlgeschlagen|Übungsrunde|Standardhandschuhe|Schnelle Handschuhe|Fanghandschuhe|Polsterhandschuhe|Trikot mit Kupfernaht|Ausrüsten|Ausgerüstet|Kaufen|Abbrechen|Bestätigen|Diamanten|Nicht genug Diamanten.|Schaffe Runde {n}|Ziehe den Torwart in den weißen Kreis. Du kannst auch die Pfeiltasten nutzen.|Wähle bei Ankunft des Balls per Taste oder A und D die freie Seite. Ein geblockter Ball kann zurückspringen.|Erreiche die geforderte Zahl an Klärungen. Weniger Gegentore bringen mehr Sterne. Die Standardhandschuhe genügen für alle Runden.|Ähnliche Spiele|Häufige Fragen|Trainingsplatz",
  "it":"Gioca|Round|Equipaggiamento|Come giocare|Indietro|Riprendi|Riprova|Round successivo|Ripeti il tutorial|In arrivo|Respingi a sinistra|Respingi a destra|Sposta il portiere|Cross in arrivo|Palla in volo|Scegli un lato|Secondo pallone|Palla respinta|Gol subito|Aspetta il pallone|Allenamento completato|Allenamento perso|Respinte insufficienti.|Troppi gol subiti.|Progressi salvati|Salvataggio non riuscito|Round di pratica|Guanti standard|Guanti rapidi|Guanti da presa|Guanti ammortizzanti|Divisa con bordi in rame|Equipaggia|Equipaggiato|Compra|Annulla|Conferma|Diamanti|Diamanti insufficienti.|Supera il round {n}|Trascina il portiere nel cerchio bianco. Puoi spostarlo anche con le frecce.|Quando arriva il pallone, scegli il lato libero con i pulsanti o con A e D. Un rinvio bloccato può tornare in area.|Raggiungi l’obiettivo di respinte. Meno gol subisci, più stelle ottieni. I guanti standard bastano per tutti i round.|Giochi correlati|Domande frequenti|Campo di allenamento",
  "ru":"Играть|Раунды|Экипировка|Как играть|Назад|Продолжить|Повторить|Следующий раунд|Повторить обучение|Скоро|Отбить влево|Отбить вправо|Двигать вратаря|Готовится навес|Мяч в полёте|Выбери фланг|Подбор|Мяч отбит|Гол пропущен|Дождись мяча|Упражнение выполнено|Упражнение не пройдено|Мало выносов.|Слишком много пропущенных мячей.|Прогресс сохранён|Сбой сохранения|Тренировочный раунд|Обычные перчатки|Быстрые перчатки|Цепкие перчатки|Мягкие перчатки|Форма с медной окантовкой|Надеть|Надето|Купить|Отмена|Подтвердить|Алмазы|Не хватает алмазов.|Пройди раунд {n}|Перетащи вратаря в белый круг. Можно двигаться и клавишами со стрелками.|Когда мяч подлетит, выбери свободный фланг кнопкой или клавишами A и D. Блокированный мяч может отскочить обратно.|Сделай нужное число выносов. Чем меньше пропустишь, тем больше звёзд. Обычных перчаток хватит на все раунды.|Похожие игры|Частые вопросы|Тренировочное поле",
  "hi":"खेलें|दौर|उपकरण|कैसे खेलें|वापस|जारी रखें|फिर कोशिश करें|अगला दौर|प्रशिक्षण दोहराएँ|जल्द आ रहा है|बाईं ओर मोड़ें|दाईं ओर मोड़ें|गोलकीपर खिसकाएँ|क्रॉस आ रहा है|गेंद हवा में है|किनारा चुनें|लौटी गेंद|गेंद बाहर|गोल हो गया|गेंद के पास आने का इंतज़ार करें|अभ्यास पूरा|अभ्यास असफल|बचाव कम रहे।|बहुत अधिक गोल हुए।|प्रगति सहेजी गई|सहेजना विफल रहा|अभ्यास दौर|सामान्य दस्ताने|तेज़ दस्ताने|पकड़ वाले दस्ताने|गद्देदार दस्ताने|ताँबे की किनारी वाली वर्दी|पहनें|पहना हुआ|खरीदें|रद्द करें|पुष्टि करें|हीरे|पर्याप्त हीरे नहीं हैं।|दौर {n} पूरा करें|गोलकीपर को सफेद घेरे में खींचें। तीर कुंजियों से भी हिला सकते हैं।|गेंद पास आए तो बटन या A और D से खुला किनारा चुनें। रोकी गई गेंद लौट सकती है।|ज़रूरी बचाव करके आगे बढ़ें। कम गोल होने पर अधिक सितारे मिलते हैं। सामान्य दस्तानों से सभी दौर पूरे हो सकते हैं।|संबंधित खेल|आम सवाल|अभ्यास का मैदान",
  "ar":"العب|الجولات|المعدات|طريقة اللعب|رجوع|متابعة|إعادة المحاولة|الجولة التالية|إعادة التدريب|قريبًا|أبعد يسارًا|أبعد يمينًا|حرّك الحارس|عرضية قادمة|الكرة في الهواء|اختر جهة|كرة مرتدة|تم الإبعاد|دخلت الكرة المرمى|انتظر اقتراب الكرة|اكتمل التدريب|لم ينجح التدريب|عدد الإبعادات غير كافٍ.|تلقيت أهدافًا كثيرة.|حُفظ التقدم|تعذّر الحفظ|جولة تدريبية|قفازات عادية|قفازات سريعة|قفازات للإمساك|قفازات مبطنة|زي بحواف نحاسية|تجهيز|مجهز|شراء|إلغاء|تأكيد|ألماس|لا يوجد ألماس كافٍ.|أكمل الجولة {n}|اسحب الحارس إلى الدائرة البيضاء. يمكنك التحرك بمفاتيح الأسهم أيضًا.|عند اقتراب الكرة اختر الجهة المفتوحة بالأزرار أو بالمفتاحين A وD. قد ترتد الكرة المصدودة إلى المرمى.|حقق العدد المطلوب من الإبعادات للتقدم. كلما قلّ ما تتلقاه من أهداف زادت نجومك. القفازات العادية تكفي لجميع الجولات.|ألعاب مرتبطة|أسئلة شائعة|ملعب التدريب",
};
const wind = {"en":"Wind shifts the drop","zh-Hant":"陣風改變落點","zh-Hans":"阵风改变落点","ja":"風で落下地点がずれる","ko":"바람에 낙하지점이 바뀜","es":"El viento cambia la caída","pt-BR":"O vento muda a queda","fr":"Le vent déplace la chute","de":"Wind verschiebt die Landestelle","it":"Il vento sposta la caduta","ru":"Ветер меняет точку падения","hi":"हवा से गिरने की जगह बदलती है","ar":"الرياح تغيّر موضع السقوط"};
export const words = Object.fromEntries(Object.entries(localized).map(([locale,line]) =>
  [locale,{...Object.fromEntries(line.split('|').map((value,index) => [keys[index],value])),wind:wind[locale]}]));
export const kitDetails = {
  "en": [
    "Standard catch and clearance.",
    "Select a wing earlier while the ball is in flight.",
    "Hold the ball longer while you decide.",
    "Keeps blocked second balls closer to the first catch.",
    "Permanent copper trim, with the same play rules."
  ],
  "zh-Hant": [
    "標準的接球與解圍。",
    "傳中飛行時可提早選邊。",
    "接球後可持球更久再決定。",
    "擋回的球更靠近第一次接球位置。",
    "永久銅色滾邊，玩法規則相同。"
  ],
  "zh-Hans": [
    "标准的接球与解围。",
    "传中飞行时可以提早选边。",
    "接球后可以持球更久再决定。",
    "挡回的球更靠近第一次接球的位置。",
    "永久铜色滚边，玩法规则相同。"
  ],
  "ja": [
    "標準のキャッチとクリア。",
    "飛来中から早めにサイドを選べます。",
    "キャッチ後に長く持てます。",
    "こぼれ球が最初の位置近くに戻ります。",
    "恒久的な銅の縁取り。プレイのルールは同じです。"
  ],
  "ko": [
    "기본 캐치와 걷어내기.",
    "공이 날아올 때 측면을 더 일찍 고릅니다.",
    "공을 잡은 뒤 더 오래 보유합니다.",
    "막힌 공이 처음 잡은 곳 근처로 돌아옵니다.",
    "영구 구리 장식. 플레이 규칙은 같습니다."
  ],
  "es": [
    "Recepción y despeje estándar.",
    "Permite elegir lado antes durante el vuelo.",
    "Da más tiempo para decidir con el balón en las manos.",
    "El balón bloqueado vuelve más cerca de la primera recepción.",
    "Ribete de cobre permanente. Las reglas se mantienen."
  ],
  "pt-BR": [
    "Defesa e afastamento padrão.",
    "Escolha a lateral mais cedo com a bola no ar.",
    "Segure a bola por mais tempo antes de decidir.",
    "O rebote volta mais perto do primeiro encaixe.",
    "Friso de cobre permanente. As regras continuam iguais."
  ],
  "fr": [
    "Prise et dégagement standard.",
    "Choisis plus tôt un côté pendant le vol du ballon.",
    "Garde le ballon plus longtemps avant de décider.",
    "Le deuxième ballon revient plus près de la première prise.",
    "Liseré cuivre permanent. Les règles restent les mêmes."
  ],
  "de": [
    "Standard beim Fangen und Klären.",
    "Wähle die Seite früher, solange der Ball fliegt.",
    "Halte den Ball länger, um dich zu entscheiden.",
    "Geblockte Bälle bleiben näher am ersten Fangpunkt.",
    "Dauerhafte Kupfernaht mit unveränderten Spielregeln."
  ],
  "it": [
    "Presa e rinvio standard.",
    "Scegli il lato prima, con la palla ancora in volo.",
    "Tieni la palla più a lungo prima di decidere.",
    "Il rimbalzo resta vicino alla prima presa.",
    "Bordi in rame permanenti. Le regole restano uguali."
  ],
  "ru": [
    "Обычные ловля и вынос.",
    "Выбирай фланг раньше, пока мяч летит.",
    "Держи мяч дольше, чтобы выбрать фланг.",
    "Мяч от блока вернётся ближе к месту приёма.",
    "Постоянная медная отделка. Правила прежние."
  ],
  "hi": [
    "सामान्य पकड़ और बचाव।",
    "गेंद हवा में रहते पहले किनारा चुन सकते हैं।",
    "पकड़ने के बाद निर्णय लेने को अधिक समय मिलता है।",
    "रोकी गई गेंद पहले बचाव के पास लौटती है।",
    "ताँबे की किनारी स्थायी है। खेल के नियम वही हैं।"
  ],
  "ar": [
    "إمساك وإبعاد اعتياديان.",
    "اختر الجهة أبكر بينما الكرة في الهواء.",
    "احتفظ بالكرة مدة أطول قبل أن تقرر.",
    "ترتد الكرة المصدودة قرب موضع الإمساك الأول.",
    "حواف نحاسية دائمة بقواعد اللعب نفسها."
  ]
};
