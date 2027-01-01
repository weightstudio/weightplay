(() => {
  "use strict";
  const TABLETOP_TURN_COPY = {
    en: ['Your turn', 'Opponent thinking'], 'zh-Hant': ['輪到你操作', '對手思考中'], 'zh-Hans': ['轮到你操作', '对手思考中'],
    ja: ['あなたの番', '相手が思考中'], ko: ['내 차례', '상대가 생각 중'], es: ['Tu turno', 'El rival está pensando'],
    'pt-BR': ['Sua vez', 'O rival está pensando'], fr: ['À vous de jouer', 'L’adversaire réfléchit'], de: ['Du bist dran', 'Gegner überlegt'],
    it: ['Tocca a te', 'L’avversario sta pensando'], ru: ['Ваш ход', 'Соперник думает'], hi: ['आपकी बारी', 'प्रतिद्वंद्वी सोच रहा है'], ar: ['دورك', 'الخصم يفكر'],
  };


  const LOCALES = [
    ["en", "English"], ["zh-Hant", "繁體中文"], ["zh-Hans", "简体中文"], ["ja", "日本語"],
    ["ko", "한국어"], ["es", "Español"], ["pt-BR", "Português"], ["fr", "Français"],
    ["de", "Deutsch"], ["it", "Italiano"], ["ru", "Русский"], ["hi", "हिन्दी"], ["ar", "العربية"],
  ];

  const TITLES = {
    en: { tetris: "Tetris", snake: "Snake", "tic-tac-toe": "Tic-Tac-Toe", chess: "Chess", checkers: "Checkers", "mahjong-solitaire": "Mahjong Solitaire", wordle: "Wordle", hangman: "Hangman", breakout: "Breakout", pong: "Pong" },
    "zh-Hant": { tetris: "俄羅斯方塊", snake: "貪食蛇", "tic-tac-toe": "井字棋", chess: "西洋棋", checkers: "西洋跳棋", "mahjong-solitaire": "麻將接龍", wordle: "Wordle 猜字", hangman: "猜字吊人", breakout: "打磚塊", pong: "乒乓球" },
    "zh-Hans": { tetris: "俄罗斯方块", snake: "贪吃蛇", "tic-tac-toe": "井字棋", chess: "国际象棋", checkers: "西洋跳棋", "mahjong-solitaire": "麻将接龙", wordle: "Wordle 猜词", hangman: "猜词吊人", breakout: "打砖块", pong: "乒乓球" },
    ja: { tetris: "テトリス", snake: "スネーク", "tic-tac-toe": "三目並べ", chess: "チェス", checkers: "チェッカー", "mahjong-solitaire": "麻雀ソリティア", wordle: "Wordle", hangman: "ハングマン", breakout: "ブロック崩し", pong: "卓球" },
    ko: { tetris: "테트리스", snake: "스네이크", "tic-tac-toe": "틱택토", chess: "체스", checkers: "체커", "mahjong-solitaire": "마작 솔리테어", wordle: "Wordle", hangman: "행맨", breakout: "벽돌깨기", pong: "퐁" },
    es: { tetris: "Tetris", snake: "Serpiente", "tic-tac-toe": "Tres en raya", chess: "Ajedrez", checkers: "Damas", "mahjong-solitaire": "Mahjong solitario", wordle: "Wordle", hangman: "Ahorcado", breakout: "Rompe ladrillos", pong: "Pong" },
    "pt-BR": { tetris: "Tetris", snake: "Snake", "tic-tac-toe": "Jogo da velha", chess: "Xadrez", checkers: "Damas", "mahjong-solitaire": "Paciência Mahjong", wordle: "Wordle", hangman: "Forca", breakout: "Quebra-blocos", pong: "Pong" },
    fr: { tetris: "Tetris", snake: "Snake", "tic-tac-toe": "Morpion", chess: "Échecs", checkers: "Dames", "mahjong-solitaire": "Mahjong solitaire", wordle: "Wordle", hangman: "Pendu", breakout: "Casse-briques", pong: "Pong" },
    de: { tetris: "Tetris", snake: "Schlange", "tic-tac-toe": "Drei gewinnt", chess: "Schach", checkers: "Dame", "mahjong-solitaire": "Mahjong-Solitär", wordle: "Wordle", hangman: "Galgenmännchen", breakout: "Brick Breaker", pong: "Pong" },
    it: { tetris: "Tetris", snake: "Snake", "tic-tac-toe": "Tris", chess: "Scacchi", checkers: "Dama", "mahjong-solitaire": "Mahjong solitario", wordle: "Wordle", hangman: "Impiccato", breakout: "Arkanoid", pong: "Pong" },
    ru: { tetris: "Тетрис", snake: "Змейка", "tic-tac-toe": "Крестики-нолики", chess: "Шахматы", checkers: "Шашки", "mahjong-solitaire": "Маджонг-солitaire", wordle: "Wordle", hangman: "Виселица", breakout: "Арканоид", pong: "Понг" },
    hi: { tetris: "टेट्रिस", snake: "स्नेक", "tic-tac-toe": "टिक-टैक-टो", chess: "शतरंज", checkers: "चेकर्स", "mahjong-solitaire": "माहजोंग सॉलिटेयर", wordle: "Wordle", hangman: "हैंगमैन", breakout: "ब्रेकआउट", pong: "पोंग" },
    ar: { tetris: "تتريس", snake: "الثعبان", "tic-tac-toe": "إكس-أو", chess: "الشطرنج", checkers: "الداما", "mahjong-solitaire": "ماجونغ سوليتير", wordle: "Wordle", hangman: "الرجل المشنوق", breakout: "كسر الطوب", pong: "بونغ" },
  };

  const COPY = {
    en: { eyebrow: "Popular Games Collection", tagline: "A polished owner-preview arcade with ten distinct classics.", objective: "Objective", start: "Start Game", hint: "Hint", restart: "Restart", retry: "Play again", home: "Back to main", language: "Language", ready: "Ready when you are.", round: "Round", score: "Score", moves: "Moves", best: "Best", success: "You cleared it!", failure: "Round over", successCopy: "The complete player loop reached a natural Result.", failureCopy: "The challenge ended. Review the hint and try again.", left: "Left", right: "Right", up: "Up", down: "Down", rotate: "Rotate", drop: "Drop", submit: "Submit", serve: "Serve", select: "Select", clearLines: "Place pieces and clear 4 lines.", eatFood: "Guide the snake to 6 pieces of food.", tic: "Place three marks in a row before the rival.", chess: "Complete the three-move checkmate sprint.", checkers: "Capture every rival piece in a complete 8×8 match.", mahjong: "Match every open pair of tiles.", wordle: "Find the five-letter word in six tries.", hangman: "Reveal the hidden word before six misses.", breakout: "Clear every brick with controlled shots.", pong: "Win five rallies with the paddle.", correct: "Correct!", matched: "Pair matched.", remaining: "Remaining", next: "Next", choose: "Choose a control", used: "Used", alreadyUsed: "Already used", misses: "Misses" },
    "zh-Hant": { eyebrow: "熱門遊戲合集", tagline: "十款玩法各異的經典遊戲，集中在一個精緻的試玩街機。", objective: "目標", start: "開始遊戲", hint: "提示", restart: "重新開始", retry: "再玩一次", home: "返回主頁", language: "語言", ready: "準備好了就開始。", round: "回合", score: "分數", moves: "步數", best: "最佳", success: "完成挑戰！", failure: "回合結束", successCopy: "完整玩家流程自然抵達結果畫面。", failureCopy: "挑戰結束了，查看提示後再試一次。", left: "左移", right: "右移", up: "上移", down: "下移", rotate: "旋轉", drop: "落下", submit: "提交", serve: "發球", select: "選擇", clearLines: "放置方塊並消除 4 行。", eatFood: "引導蛇吃到 6 個食物。", tic: "在對手前連成三格。", chess: "完成三步將殺挑戰。", checkers: "在完整 8×8 對局中吃掉所有對手棋子。", mahjong: "配對所有可用的牌。", wordle: "在六次內猜出五字母單字。", hangman: "在六次失誤前猜出隱藏單字。", breakout: "用控制好的發球清除所有磚塊。", pong: "用球拍贏下五個回合。", correct: "正確！", matched: "配對成功。", remaining: "剩餘", next: "下一個", choose: "選擇操作", used: "已用", misses: "失誤" },
    "zh-Hans": { eyebrow: "热门游戏合集", tagline: "十款玩法各异的经典游戏，集中在一个精致的试玩街机。", objective: "目标", start: "开始游戏", hint: "提示", restart: "重新开始", retry: "再玩一次", home: "返回主页", language: "语言", ready: "准备好了就开始。", round: "回合", score: "分数", moves: "步数", best: "最佳", success: "完成挑战！", failure: "回合结束", successCopy: "完整玩家流程自然抵达结果画面。", failureCopy: "挑战结束了，查看提示后再试一次。", left: "左移", right: "右移", up: "上移", down: "下移", rotate: "旋转", drop: "落下", submit: "提交", serve: "发球", select: "选择", clearLines: "放置方块并消除 4 行。", eatFood: "引导蛇吃到 6 个食物。", tic: "在对手前连成三格。", chess: "完成三步将杀挑战。", checkers: "在完整 8×8 对局中吃掉所有对手棋子。", mahjong: "配对所有可用的牌。", wordle: "在六次内猜出五字母单词。", hangman: "在六次失误前猜出隐藏单词。", breakout: "用控制好的发球清除所有砖块。", pong: "用球拍赢下五个回合。", correct: "正确！", matched: "配对成功。", remaining: "剩余", next: "下一个", choose: "选择操作", used: "已用", misses: "失误" },
    ja: { eyebrow: "人気ゲームコレクション", tagline: "異なる遊び方を持つ10本の名作を楽しめる試遊アーケードです。", objective: "目標", start: "ゲーム開始", hint: "ヒント", restart: "リスタート", retry: "もう一度", home: "メインへ", language: "言語", ready: "準備ができたら始めましょう。", round: "ラウンド", score: "スコア", moves: "手数", best: "ベスト", success: "クリア！", failure: "ラウンド終了", successCopy: "プレイヤーの一連の流れが結果画面まで到達しました。", failureCopy: "挑戦終了。ヒントを確認して再挑戦しましょう。", left: "左", right: "右", up: "上", down: "下", rotate: "回転", drop: "落とす", submit: "決定", serve: "サーブ", select: "選択", clearLines: "ブロックを置いて4行消します。", eatFood: "ヘビで食べ物を6個食べます。", tic: "相手より先に3つ並べます。", chess: "3手のメイトスプリントを完成させます。", checkers: "8×8の完全対局で相手の駒をすべて取ります。", mahjong: "すべての開いた牌をペアにします。", wordle: "6回以内に5文字の単語を当てます。", hangman: "6回間違える前に隠れた単語を当てます。", breakout: "ショットで全てのブロックを消します。", pong: "ラケットで5ラリー勝ちます。", correct: "正解！", matched: "ペア成立。", remaining: "残り", next: "次", choose: "操作を選択", used: "使用済み", misses: "ミス" },
    ko: { eyebrow: "인기 게임 컬렉션", tagline: "서로 다른 재미를 가진 클래식 10종을 즐기는 프리뷰 아케이드입니다.", objective: "목표", start: "게임 시작", hint: "힌트", restart: "다시 시작", retry: "다시 플레이", home: "메인으로", language: "언어", ready: "준비되면 시작하세요.", round: "라운드", score: "점수", moves: "이동", best: "최고", success: "클리어했습니다!", failure: "라운드 종료", successCopy: "전체 플레이 흐름이 자연스럽게 결과에 도달했습니다.", failureCopy: "도전이 끝났습니다. 힌트를 보고 다시 시도하세요.", left: "왼쪽", right: "오른쪽", up: "위", down: "아래", rotate: "회전", drop: "내리기", submit: "제출", serve: "서브", select: "선택", clearLines: "블록을 놓고 4줄을 지우세요.", eatFood: "뱀으로 먹이 6개를 먹으세요.", tic: "상대보다 먼저 세 칸을 잇습니다.", chess: "세 수 체크메이트 스프린트를 완료하세요.", checkers: "완전한 8×8 대국에서 상대 말을 모두 잡으세요.", mahjong: "열린 타일의 모든 쌍을 맞추세요.", wordle: "6번 안에 다섯 글자 단어를 맞추세요.", hangman: "6번 틀리기 전에 단어를 맞추세요.", breakout: "조준한 샷으로 모든 벽돌을 깨세요.", pong: "패들로 5번의 랠리를 이기세요.", correct: "정답!", matched: "짝이 맞았습니다.", remaining: "남음", next: "다음", choose: "조작 선택", used: "사용됨", misses: "실수" },
    es: { eyebrow: "Colección de juegos populares", tagline: "Un arcade de prueba con diez clásicos y diez formas distintas de jugar.", objective: "Objetivo", start: "Empezar", hint: "Pista", restart: "Reiniciar", retry: "Jugar otra vez", home: "Volver al inicio", language: "Idioma", ready: "Cuando estés listo, empieza.", round: "Ronda", score: "Puntuación", moves: "Movimientos", best: "Mejor", success: "¡Desafío superado!", failure: "Ronda terminada", successCopy: "El recorrido completo llegó a un Resultado natural.", failureCopy: "El reto terminó. Mira la pista y vuelve a intentarlo.", left: "Izquierda", right: "Derecha", up: "Arriba", down: "Abajo", rotate: "Girar", drop: "Soltar", submit: "Enviar", serve: "Saque", select: "Elegir", clearLines: "Coloca piezas y elimina 4 líneas.", eatFood: "Guía la serpiente para comer 6 piezas.", tic: "Alinea tres marcas antes que el rival.", chess: "Completa el sprint de mate en tres jugadas.", checkers: "Captura todas las fichas rivales en una partida completa de 8×8.", mahjong: "Empareja todas las fichas abiertas.", wordle: "Encuentra la palabra de cinco letras en seis intentos.", hangman: "Revela la palabra antes de seis fallos.", breakout: "Rompe todos los ladrillos con tiros controlados.", pong: "Gana cinco rallies con la pala.", correct: "¡Correcto!", matched: "Pareja encontrada.", remaining: "Restantes", next: "Siguiente", choose: "Elige un control", used: "Usada", misses: "Fallos" },
    "pt-BR": { eyebrow: "Coleção de jogos populares", tagline: "Um arcade de teste com dez clássicos e dez formas diferentes de jogar.", objective: "Objetivo", start: "Começar", hint: "Dica", restart: "Reiniciar", retry: "Jogar novamente", home: "Voltar ao início", language: "Idioma", ready: "Quando estiver pronto, comece.", round: "Rodada", score: "Pontuação", moves: "Movimentos", best: "Melhor", success: "Desafio concluído!", failure: "Rodada encerrada", successCopy: "O fluxo completo chegou naturalmente ao Resultado.", failureCopy: "O desafio terminou. Veja a dica e tente de novo.", left: "Esquerda", right: "Direita", up: "Cima", down: "Baixo", rotate: "Girar", drop: "Soltar", submit: "Enviar", serve: "Saque", select: "Escolher", clearLines: "Coloque peças e limpe 4 linhas.", eatFood: "Guie a cobra para comer 6 alimentos.", tic: "Faça três marcas em linha antes do rival.", chess: "Complete o sprint de xeque-mate em três lances.", checkers: "Capture todas as peças rivais em uma partida completa de 8×8.", mahjong: "Combine todos os pares de peças abertas.", wordle: "Descubra a palavra de cinco letras em seis tentativas.", hangman: "Revele a palavra antes de seis erros.", breakout: "Quebre todos os blocos com tiros controlados.", pong: "Vença cinco ralis com a raquete.", correct: "Correto!", matched: "Par encontrado.", remaining: "Restantes", next: "Próximo", choose: "Escolha um controle", used: "Usada", misses: "Erros" },
    fr: { eyebrow: "Collection de jeux populaires", tagline: "Un arcade de prévisualisation avec dix classiques aux règles différentes.", objective: "Objectif", start: "Commencer", hint: "Indice", restart: "Recommencer", retry: "Rejouer", home: "Retour à l'accueil", language: "Langue", ready: "Commencez quand vous êtes prêt.", round: "Manche", score: "Score", moves: "Coups", best: "Meilleur", success: "Défi réussi !", failure: "Manche terminée", successCopy: "Le parcours complet atteint naturellement le résultat.", failureCopy: "Le défi est terminé. Consultez l'indice et réessayez.", left: "Gauche", right: "Droite", up: "Haut", down: "Bas", rotate: "Tourner", drop: "Lâcher", submit: "Valider", serve: "Service", select: "Choisir", clearLines: "Placez les pièces et effacez 4 lignes.", eatFood: "Guidez le serpent vers 6 aliments.", tic: "Alignez trois marques avant l'adversaire.", chess: "Terminez le sprint de mat en trois coups.", checkers: "Capturez tous les pions adverses dans une partie complète sur 8×8.", mahjong: "Associez toutes les tuiles ouvertes.", wordle: "Trouvez le mot de cinq lettres en six essais.", hangman: "Trouvez le mot avant six erreurs.", breakout: "Cassez toutes les briques avec des tirs précis.", pong: "Gagnez cinq échanges avec la raquette.", correct: "Correct !", matched: "Paire trouvée.", remaining: "Restant", next: "Suivant", choose: "Choisir une commande", used: "Utilisée", misses: "Erreurs" },
    de: { eyebrow: "Beliebte Spielesammlung", tagline: "Eine Vorschau-Spielhalle mit zehn Klassikern und unterschiedlichen Regeln.", objective: "Ziel", start: "Spiel starten", hint: "Tipp", restart: "Neustart", retry: "Nochmal spielen", home: "Zur Startseite", language: "Sprache", ready: "Wenn du bereit bist, geht es los.", round: "Runde", score: "Punkte", moves: "Züge", best: "Bestwert", success: "Geschafft!", failure: "Runde beendet", successCopy: "Der vollständige Spielablauf erreichte ein natürliches Ergebnis.", failureCopy: "Die Herausforderung ist vorbei. Nutze den Tipp und versuche es erneut.", left: "Links", right: "Rechts", up: "Oben", down: "Unten", rotate: "Drehen", drop: "Fallen lassen", submit: "Absenden", serve: "Aufschlag", select: "Auswählen", clearLines: "Lege Steine und lösche 4 Reihen.", eatFood: "Führe die Schlange zu 6 Futterstücken.", tic: "Lege drei Zeichen vor dem Gegner in eine Reihe.", chess: "Schließe den Drei-Züge-Matt-Sprint ab.", checkers: "Schlage alle gegnerischen Steine in einer vollständigen 8×8-Partie.", mahjong: "Finde Paare für alle offenen Steine.", wordle: "Finde das Wort aus fünf Buchstaben in sechs Versuchen.", hangman: "Löse das Wort vor sechs Fehlern.", breakout: "Zerstöre alle Steine mit kontrollierten Schüssen.", pong: "Gewinne fünf Ballwechsel mit dem Schläger.", correct: "Richtig!", matched: "Paar gefunden.", remaining: "Übrig", next: "Nächster", choose: "Steuerung wählen", used: "Benutzt", misses: "Fehler" },
    it: { eyebrow: "Raccolta di giochi popolari", tagline: "Un arcade in anteprima con dieci classici e regole diverse.", objective: "Obiettivo", start: "Inizia", hint: "Suggerimento", restart: "Ricomincia", retry: "Gioca ancora", home: "Torna alla home", language: "Lingua", ready: "Inizia quando sei pronto.", round: "Round", score: "Punteggio", moves: "Mosse", best: "Migliore", success: "Sfida completata!", failure: "Round terminato", successCopy: "Il percorso completo è arrivato naturalmente al risultato.", failureCopy: "La sfida è terminata. Guarda il suggerimento e riprova.", left: "Sinistra", right: "Destra", up: "Su", down: "Giù", rotate: "Ruota", drop: "Lascia", submit: "Invia", serve: "Servizio", select: "Scegli", clearLines: "Posiziona i pezzi e cancella 4 righe.", eatFood: "Guida il serpente a 6 cibi.", tic: "Allinea tre simboli prima dell'avversario.", chess: "Completa lo sprint di matto in tre mosse.", checkers: "Cattura tutte le pedine avversarie in una partita completa 8×8.", mahjong: "Abbina tutte le tessere libere.", wordle: "Trova la parola di cinque lettere in sei tentativi.", hangman: "Scopri la parola prima di sei errori.", breakout: "Rompi tutti i mattoni con tiri controllati.", pong: "Vinci cinque scambi con la racchetta.", correct: "Corretto!", matched: "Coppia trovata.", remaining: "Rimanenti", next: "Successivo", choose: "Scegli un comando", used: "Usata", misses: "Errori" },
    ru: { eyebrow: "Коллекция популярных игр", tagline: "Аркада-предпросмотр с десятью классиками и разными правилами.", objective: "Цель", start: "Начать игру", hint: "Подсказка", restart: "Начать заново", retry: "Играть снова", home: "На главную", language: "Язык", ready: "Начинайте, когда готовы.", round: "Раунд", score: "Счёт", moves: "Ходы", best: "Рекорд", success: "Готово!", failure: "Раунд завершён", successCopy: "Полный игровой цикл естественно дошёл до результата.", failureCopy: "Испытание завершено. Посмотрите подсказку и попробуйте снова.", left: "Влево", right: "Вправо", up: "Вверх", down: "Вниз", rotate: "Повернуть", drop: "Уронить", submit: "Отправить", serve: "Подача", select: "Выбрать", clearLines: "Размещайте фигуры и очистите 4 линии.", eatFood: "Проведите змейку к 6 яблокам.", tic: "Соберите три знака в ряд раньше соперника.", chess: "Выполните матовый спринт за три хода.", checkers: "Возьмите все шашки соперника в полной партии на доске 8×8.", mahjong: "Сопоставьте все открытые пары плиток.", wordle: "Угадайте слово из пяти букв за шесть попыток.", hangman: "Откройте слово до шести ошибок.", breakout: "Разбейте все блоки точными ударами.", pong: "Выиграйте пять розыгрышей ракеткой.", correct: "Верно!", matched: "Пара найдена.", remaining: "Осталось", next: "Следующий", choose: "Выберите действие", used: "Использована", misses: "Ошибки" },
    hi: { eyebrow: "लोकप्रिय खेल संग्रह", tagline: "दस अलग नियमों वाले क्लासिक खेलों का प्रीव्यू आर्केड।", objective: "लक्ष्य", start: "खेल शुरू करें", hint: "संकेत", restart: "फिर शुरू करें", retry: "फिर खेलें", home: "मुख्य पृष्ठ", language: "भाषा", ready: "तैयार हों तो शुरू करें।", round: "राउंड", score: "स्कोर", moves: "चालें", best: "सर्वश्रेष्ठ", success: "चुनौती पूरी!", failure: "राउंड समाप्त", successCopy: "पूरा खेल स्वाभाविक रूप से परिणाम तक पहुँचा।", failureCopy: "चुनौती खत्म हुई। संकेत देखें और फिर कोशिश करें।", left: "बायाँ", right: "दायाँ", up: "ऊपर", down: "नीचे", rotate: "घुमाएँ", drop: "गिराएँ", submit: "जमा करें", serve: "सर्व", select: "चुनें", clearLines: "ब्लॉक रखकर 4 पंक्तियाँ साफ करें।", eatFood: "साँप को 6 भोजन तक पहुँचाएँ।", tic: "प्रतिद्वंद्वी से पहले तीन निशान मिलाएँ।", chess: "तीन चालों की मात चुनौती पूरी करें।", checkers: "पूरे 8×8 मुकाबले में प्रतिद्वंद्वी के सभी मोहरे पकड़ें।", mahjong: "सभी खुले टाइल जोड़े मिलाएँ।", wordle: "छह प्रयासों में पाँच अक्षरों का शब्द खोजें।", hangman: "छह गलतियों से पहले छिपा शब्द खोलें।", breakout: "नियंत्रित शॉट से सभी ईंटें तोड़ें।", pong: "पैडल से पाँच रैलियाँ जीतें।", correct: "सही!", matched: "जोड़ी मिल गई।", remaining: "बाकी", next: "अगला", choose: "नियंत्रण चुनें", used: "उपयोग हुआ", misses: "गलतियाँ" },
    ar: { eyebrow: "مجموعة الألعاب الشائعة", tagline: "أركيد تجريبي يضم عشر ألعاب كلاسيكية بقواعد مختلفة.", objective: "الهدف", start: "ابدأ اللعبة", hint: "تلميح", restart: "إعادة البدء", retry: "العب مجدداً", home: "العودة للرئيسية", language: "اللغة", ready: "ابدأ عندما تكون مستعداً.", round: "الجولة", score: "النقاط", moves: "الحركات", best: "الأفضل", success: "اكتمل التحدي!", failure: "انتهت الجولة", successCopy: "وصلت دورة اللعب الكاملة إلى النتيجة بشكل طبيعي.", failureCopy: "انتهى التحدي. راجع التلميح وحاول مجدداً.", left: "يسار", right: "يمين", up: "أعلى", down: "أسفل", rotate: "تدوير", drop: "إسقاط", submit: "إرسال", serve: "إرسال الكرة", select: "اختيار", clearLines: "ضع القطع وامسح 4 صفوف.", eatFood: "وجّه الثعبان إلى 6 أطعمة.", tic: "كوّن ثلاثة رموز متتالية قبل الخصم.", chess: "أكمل تحدي كش مات في ثلاث نقلات.", checkers: "التقط كل قطع الخصم في مباراة كاملة على رقعة 8×8.", mahjong: "طابق كل أزواج البلاطات المفتوحة.", wordle: "اعثر على الكلمة ذات الخمسة أحرف خلال ست محاولات.", hangman: "اكشف الكلمة قبل ستة أخطاء.", breakout: "حطّم كل الطوب بتسديدات متحكم بها.", pong: "اربح خمس تبادلات بالمضرب.", correct: "صحيح!", matched: "تم العثور على زوج.", remaining: "المتبقي", next: "التالي", choose: "اختر تحكماً", used: "مستخدم", misses: "الأخطاء" },
  };
  const CHECKERS_META_DESCRIPTION = {
    en: "Play a complete Checkers match with mandatory captures, multi-jumps, kings, and a responsive 8×8 board.",
    "zh-Hant": "在響應式 8×8 棋盤上進行完整西洋跳棋對局，包含強制吃子、連跳與升王。",
    "zh-Hans": "在响应式 8×8 棋盘上进行完整西洋跳棋对局，包含强制吃子、连跳与升王。",
    ja: "8×8のレスポンシブ盤で、強制取り・連続ジャンプ・キング昇格を含むチェッカーを最後まで遊べます。",
    ko: "반응형 8×8 보드에서 강제 잡기, 연속 점프, 킹 승격이 포함된 체커 한 판을 끝까지 플레이하세요.",
    es: "Juega una partida completa de damas en un tablero adaptable de 8×8, con capturas obligatorias, saltos múltiples y coronación.",
    "pt-BR": "Jogue uma partida completa de damas em um tabuleiro responsivo 8×8, com capturas obrigatórias, saltos múltiplos e coroação.",
    fr: "Jouez une partie complète de dames sur un plateau 8×8 adaptatif, avec prises obligatoires, rafles et promotion.",
    de: "Spiele eine vollständige Damepartie auf einem responsiven 8×8-Brett mit Schlagzwang, Mehrfachsprüngen und Damen.",
    it: "Gioca una partita completa a dama su una tavola 8×8 adattiva, con prese obbligatorie, salti multipli e promozione.",
    ru: "Сыграйте полную партию в шашки на адаптивной доске 8×8 с обязательным взятием, сериями прыжков и дамками.",
    hi: "8×8 अनुकूल बोर्ड पर अनिवार्य कैप्चर, लगातार छलाँग और किंग पदोन्नति के साथ पूरा चेकर्स मैच खेलें।",
    ar: "العب مباراة داما كاملة على لوحة 8×8 متجاوبة مع الأخذ الإجباري والقفزات المتعددة والترقية إلى ملك.",
  };
  const PUBLIC_CHESS_SHELL_COPY = {
    en: { eyebrow: "Public Play", tagline: "A focused three-move chess sprint with visible choices and a complete result." },
    "zh-Hant": { eyebrow: "公開遊玩", tagline: "用清楚可見的選擇完成三步將殺衝刺，並走完完整結果流程。" },
    "zh-Hans": { eyebrow: "公开游玩", tagline: "用清晰可见的选择完成三步将杀冲刺，并走完完整结果流程。" },
    ja: { eyebrow: "公開プレイ", tagline: "見える選択で3手のメイトスプリントを進み、結果まで遊べます。" },
    ko: { eyebrow: "공개 플레이", tagline: "보이는 선택으로 세 수 체크메이트 스프린트를 완료하고 결과까지 진행하세요." },
    es: { eyebrow: "Juego público", tagline: "Completa un sprint de mate en tres jugadas con decisiones visibles y un resultado completo." },
    "pt-BR": { eyebrow: "Jogo público", tagline: "Complete um sprint de xeque-mate em três lances com escolhas visíveis e um resultado completo." },
    fr: { eyebrow: "Jeu public", tagline: "Terminez un sprint de mat en trois coups avec des choix visibles et un résultat complet." },
    de: { eyebrow: "Öffentlich spielbar", tagline: "Schließe einen Drei-Züge-Matt-Sprint mit sichtbaren Entscheidungen bis zum Ergebnis ab." },
    it: { eyebrow: "Gioco pubblico", tagline: "Completa uno sprint di matto in tre mosse con scelte visibili e un risultato completo." },
    ru: { eyebrow: "Открытая игра", tagline: "Выполните матовый спринт за три хода с понятными выборами и полным результатом." },
    hi: { eyebrow: "सार्वजनिक खेल", tagline: "स्पष्ट विकल्पों के साथ तीन चालों की मात चुनौती पूरी करें और पूरा परिणाम देखें।" },
    ar: { eyebrow: "لعب عام", tagline: "أكمل تحدي كش مات في ثلاث نقلات بخيارات واضحة ونتيجة كاملة." },
  };
  const publicChessShellCopy = (game, locale) => {
    if (game.type !== "chess") return null;
    const robots = document.querySelector('meta[name="robots"]')?.content;
    return robots === "index,follow" ? (PUBLIC_CHESS_SHELL_COPY[locale] || PUBLIC_CHESS_SHELL_COPY.en) : null;
  };
  const PUBLIC_PONG_SHELL_COPY = {
    en: { eyebrow: "Public Play", tagline: "A focused five-rally paddle challenge with clear timing choices and a complete result." },
    "zh-Hant": { eyebrow: "公開遊玩", tagline: "在五次回合的球拍挑戰中做出清楚的時機選擇，完成完整結果流程。" },
    "zh-Hans": { eyebrow: "公开游玩", tagline: "在五次回合的球拍挑战中做出清晰的时机选择，完成完整结果流程。" },
    ja: { eyebrow: "公開プレイ", tagline: "明確なタイミング判断で5ラリーに挑み、結果まで遊べる集中型パドルチャレンジです。" },
    ko: { eyebrow: "공개 플레이", tagline: "분명한 타이밍 선택으로 다섯 번의 랠리에 도전하고 결과까지 진행하세요." },
    es: { eyebrow: "Juego público", tagline: "Supera cinco rallies con decisiones claras de tiempo y llega a un resultado completo." },
    "pt-BR": { eyebrow: "Jogo público", tagline: "Vença cinco ralis com escolhas claras de tempo e complete todo o resultado." },
    fr: { eyebrow: "Jeu public", tagline: "Relevez cinq échanges avec des choix de timing clairs jusqu'au résultat complet." },
    de: { eyebrow: "Öffentlich spielbar", tagline: "Meistere fünf Ballwechsel mit klaren Timing-Entscheidungen bis zum vollständigen Ergebnis." },
    it: { eyebrow: "Gioco pubblico", tagline: "Vinci cinque scambi con scelte di tempo chiare e completa l'intero risultato." },
    ru: { eyebrow: "Открытая игра", tagline: "Выиграйте пять розыгрышей с понятным выбором времени и дойдите до полного результата." },
    hi: { eyebrow: "सार्वजनिक खेल", tagline: "समय के स्पष्ट विकल्पों के साथ पाँच रैलियाँ जीतें और पूरा परिणाम देखें।" },
    ar: { eyebrow: "لعب عام", tagline: "اربح خمس تبادلات بخيارات توقيت واضحة وشاهد النتيجة الكاملة." },
  };
  const publicPongShellCopy = (game, locale) => {
    if (game.type !== "pong") return null;
    const robots = document.querySelector('meta[name="robots"]')?.content;
    return robots === "index,follow" ? (PUBLIC_PONG_SHELL_COPY[locale] || PUBLIC_PONG_SHELL_COPY.en) : null;
  };
  const checkersMetaDescription = (locale) => CHECKERS_META_DESCRIPTION[locale] || "";
  const BREAKOUT_META_DESCRIPTION = {
    en: "Owner preview: choose from 30 Breakout stages and clear each lane with controlled shots. Not released publicly.",
    "zh-Hant": "擁有者試玩：從 30 個打磚塊關卡選擇路線，以受控發球清除每條路線；目前尚未公開發行。",
    "zh-Hans": "所有者试玩：从 30 个打砖块关卡选择路线，用受控发球清除每条路线；目前尚未公开发布。",
    ja: "オーナープレビュー：30ステージから選び、操作したショットで各レーンを消します。一般公開はしていません。",
    ko: "소유자 프리뷰: 30개 브레이크아웃 스테이지에서 선택해 조준한 서브로 각 레인을 깨세요. 아직 공개 출시되지 않았습니다.",
    es: "Vista previa para el propietario: elige entre 30 fases de Rompe ladrillos y despeja cada carril con tiros controlados. Aún no está publicado.",
    "pt-BR": "Prévia para o proprietário: escolha entre 30 fases de Quebra-blocos e limpe cada faixa com tiros controlados. Ainda não foi publicado.",
    fr: "Aperçu propriétaire : choisissez parmi 30 stages et cassez chaque voie avec des tirs maîtrisés. Le jeu n’est pas publié.",
    de: "Besitzer-Vorschau: Wähle aus 30 Brick-Breaker-Stufen und räume jede Spalte mit kontrollierten Schüssen. Noch nicht öffentlich.",
    it: "Anteprima per il proprietario: scegli tra 30 livelli e libera ogni corsia con tiri controllati. Non è ancora pubblicato.",
    ru: "Превью для владельца: выберите один из 30 этапов и очистите линии управляемыми ударами. Игра ещё не опубликована.",
    hi: "मालिक का प्रीव्यू: 30 ब्रेकआउट चरणों में से चुनें और नियंत्रित शॉट से हर लेन साफ़ करें। गेम अभी सार्वजनिक नहीं है।",
    ar: "معاينة للمالك: اختر من 30 مرحلة لكسر الطوب ونظّف كل مسار بتسديدات متحكم بها. لم تُنشر اللعبة للعامة بعد.",
  };
  const BREAKOUT_GAME_VERSION = "v20";
  const TETRIS_GAME_VERSION = "v26";
  const SNAKE_GAME_VERSION = "v37";
  const WORDLE_GAME_VERSION = "v24";
  const PONG_TARGET_LANES = [2, 4, 1, 5, 0];
  const pongTargetForRally = (rally) => PONG_TARGET_LANES[Math.max(0, Math.min(PONG_TARGET_LANES.length - 1, rally))];
  const pongLanePosition = (lane) => Math.max(17, Math.min(82, Number(lane) * 13 + 17));
  const breakoutMetaDescription = (locale) => BREAKOUT_META_DESCRIPTION[locale] || "";
  const CHECKERS_UI = {
    en: { tagline: "A complete match with real choices on every turn.", objective: "Capture every rival piece or leave the rival without a legal move.", main: "Select one of your gold pieces, then choose a highlighted diagonal square. Captures are mandatory; chained jumps continue automatically.", yourTurn: "Your turn: select a gold piece.", choose: "Choose a highlighted destination.", capture: "A capture is available and must be played.", continueCapture: "Continue the capture chain with the same piece.", aiTurn: "Rival is choosing a move…", invalid: "That square is not a legal move.", selected: "Piece selected. Choose a highlighted destination.", captured: "Piece captured. Your turn continues when another jump is available.", promoted: "Your piece reached the far row and became a king.", aiMoved: "Rival moved. Your turn.", hint: "Hint: select the pulsing piece, then a highlighted destination.", winTitle: "You win!", lossTitle: "Rival wins", drawTitle: "Match drawn", winCopy: "You removed the rival's last legal option.", lossCopy: "You have no pieces or legal moves remaining.", drawCopy: "The move limit was reached with neither side eliminated.", board: "Checkers board", human: "your piece", humanKing: "your king", ai: "rival piece", aiKing: "rival king", empty: "empty", target: "legal destination", selectable: "selectable" },
    "zh-Hant": { tagline: "每一回合都要真正判斷的完整對局。", objective: "吃掉所有對手棋子，或讓對手無合法步可走。", main: "先選金色棋子，再選高亮的斜向格。可以吃子時必須吃；可連跳時會要求繼續。", yourTurn: "你的回合：選擇一枚金色棋子。", choose: "選擇高亮的目的地。", capture: "目前可以吃子，必須走吃子步。", continueCapture: "同一枚棋子還能吃子，請繼續連跳。", aiTurn: "對手正在選擇走法……", invalid: "這一格不是合法走法。", selected: "已選棋子，請選擇高亮目的地。", captured: "已吃掉棋子；若仍可跳吃，回合會繼續。", promoted: "棋子抵達底線並升變為王。", aiMoved: "對手已走棋，輪到你。", hint: "提示：先點會閃動的棋子，再點高亮目的地。", winTitle: "你獲勝！", lossTitle: "對手獲勝", drawTitle: "本局和棋", winCopy: "你已讓對手沒有棋子或合法走法。", lossCopy: "你已沒有棋子或合法走法。", drawCopy: "已達回合上限，雙方皆未被淘汰。", board: "西洋跳棋棋盤", human: "你的棋子", humanKing: "你的王", ai: "對手棋子", aiKing: "對手的王", empty: "空格", target: "合法目的地", selectable: "可選擇" },
    "zh-Hans": { tagline: "每一回合都要真正判断的完整对局。", objective: "吃掉所有对手棋子，或让对手无合法步可走。", main: "先选金色棋子，再选高亮的斜向格。可以吃子时必须吃；可连跳时会要求继续。", yourTurn: "你的回合：选择一枚金色棋子。", choose: "选择高亮的目的地。", capture: "目前可以吃子，必须走吃子步。", continueCapture: "同一枚棋子还能吃子，请继续连跳。", aiTurn: "对手正在选择走法……", invalid: "这一格不是合法走法。", selected: "已选棋子，请选择高亮目的地。", captured: "已吃掉棋子；若仍可跳吃，回合会继续。", promoted: "棋子到达底线并升变为王。", aiMoved: "对手已走棋，轮到你。", hint: "提示：先点会闪动的棋子，再点高亮目的地。", winTitle: "你获胜！", lossTitle: "对手获胜", drawTitle: "本局和棋", winCopy: "你已让对手没有棋子或合法走法。", lossCopy: "你已没有棋子或合法走法。", drawCopy: "已达回合上限，双方皆未被淘汰。", board: "西洋跳棋棋盘", human: "你的棋子", humanKing: "你的王", ai: "对手棋子", aiKing: "对手的王", empty: "空格", target: "合法目的地", selectable: "可选择" },
    ja: { tagline: "毎手に本当の判断がある完全な対局。", objective: "相手の駒をすべて取るか、合法手をなくします。", main: "金色の駒を選び、強調された斜めのマスを選びます。取れるときは必ず取り、連続ジャンプも続けます。", yourTurn: "あなたの手番：金色の駒を選択。", choose: "強調された移動先を選択。", capture: "取れる駒があります。取る手が必須です。", continueCapture: "同じ駒で連続ジャンプを続けてください。", aiTurn: "相手が考えています…", invalid: "そのマスへは移動できません。", selected: "駒を選択しました。移動先を選んでください。", captured: "駒を取りました。次も取れる場合は手番が続きます。", promoted: "最終列に到達しキングになりました。", aiMoved: "相手が動きました。あなたの手番です。", hint: "ヒント：点滅する駒を選び、強調された移動先を選びます。", winTitle: "勝利！", lossTitle: "相手の勝利", drawTitle: "引き分け", winCopy: "相手の駒または合法手をなくしました。", lossCopy: "あなたの駒または合法手がなくなりました。", drawCopy: "手数上限に達しました。", board: "チェッカー盤", human: "自分の駒", humanKing: "自分のキング", ai: "相手の駒", aiKing: "相手のキング", empty: "空き", target: "合法な移動先", selectable: "選択可能" },
    ko: { tagline: "매 턴 실제 선택이 있는 완전한 대국입니다.", objective: "상대 말을 모두 잡거나 합법적인 수를 없애세요.", main: "금색 말을 선택한 뒤 강조된 대각선 칸을 고르세요. 잡을 수 있으면 반드시 잡고 연속 점프도 이어집니다.", yourTurn: "내 차례: 금색 말을 선택하세요.", choose: "강조된 목적지를 선택하세요.", capture: "잡을 수 있는 말이 있어 잡기가 필수입니다.", continueCapture: "같은 말로 연속 잡기를 계속하세요.", aiTurn: "상대가 수를 고르는 중…", invalid: "합법적인 수가 아닙니다.", selected: "말을 선택했습니다. 목적지를 고르세요.", captured: "말을 잡았습니다. 추가 점프가 있으면 계속합니다.", promoted: "끝줄에 도착해 킹이 되었습니다.", aiMoved: "상대가 이동했습니다. 내 차례입니다.", hint: "힌트: 반짝이는 말을 누른 뒤 강조된 목적지를 누르세요.", winTitle: "승리!", lossTitle: "상대 승리", drawTitle: "무승부", winCopy: "상대의 말이나 합법적인 수를 모두 없앴습니다.", lossCopy: "남은 말이나 합법적인 수가 없습니다.", drawCopy: "수 제한에 도달했습니다.", board: "체커 보드", human: "내 말", humanKing: "내 킹", ai: "상대 말", aiKing: "상대 킹", empty: "빈칸", target: "합법 목적지", selectable: "선택 가능" },
    es: { tagline: "Una partida completa con decisiones reales en cada turno.", objective: "Captura todas las fichas rivales o deja al rival sin movimientos legales.", main: "Elige una ficha dorada y luego una casilla diagonal resaltada. Las capturas son obligatorias y los saltos encadenados continúan.", yourTurn: "Tu turno: elige una ficha dorada.", choose: "Elige un destino resaltado.", capture: "Hay una captura disponible y es obligatoria.", continueCapture: "Continúa la cadena con la misma ficha.", aiTurn: "El rival está eligiendo…", invalid: "Esa casilla no es un movimiento legal.", selected: "Ficha elegida. Elige un destino resaltado.", captured: "Ficha capturada; sigue saltando si hay otra captura.", promoted: "Tu ficha llegó al fondo y fue coronada.", aiMoved: "El rival movió. Tu turno.", hint: "Pista: elige la ficha que pulsa y luego un destino resaltado.", winTitle: "¡Ganaste!", lossTitle: "Gana el rival", drawTitle: "Empate", winCopy: "Dejaste al rival sin fichas o movimientos legales.", lossCopy: "No te quedan fichas o movimientos legales.", drawCopy: "Se alcanzó el límite de movimientos.", board: "Tablero de damas", human: "tu ficha", humanKing: "tu dama", ai: "ficha rival", aiKing: "dama rival", empty: "vacía", target: "destino legal", selectable: "seleccionable" },
    "pt-BR": { tagline: "Uma partida completa com decisões reais a cada turno.", objective: "Capture todas as peças rivais ou deixe o rival sem jogadas legais.", main: "Escolha uma peça dourada e depois uma casa diagonal destacada. Capturas são obrigatórias e saltos em sequência continuam.", yourTurn: "Sua vez: escolha uma peça dourada.", choose: "Escolha um destino destacado.", capture: "Há uma captura disponível e ela é obrigatória.", continueCapture: "Continue a sequência com a mesma peça.", aiTurn: "O rival está escolhendo…", invalid: "Essa casa não é uma jogada legal.", selected: "Peça escolhida. Selecione um destino destacado.", captured: "Peça capturada; continue se houver outro salto.", promoted: "Sua peça chegou ao fim e virou dama.", aiMoved: "O rival jogou. Sua vez.", hint: "Dica: toque na peça pulsante e depois no destino destacado.", winTitle: "Você venceu!", lossTitle: "O rival venceu", drawTitle: "Empate", winCopy: "O rival ficou sem peças ou jogadas legais.", lossCopy: "Você ficou sem peças ou jogadas legais.", drawCopy: "O limite de jogadas foi atingido.", board: "Tabuleiro de damas", human: "sua peça", humanKing: "sua dama", ai: "peça rival", aiKing: "dama rival", empty: "vazia", target: "destino legal", selectable: "selecionável" },
    fr: { tagline: "Une partie complète avec de vrais choix à chaque tour.", objective: "Prenez tous les pions adverses ou privez l’adversaire de coup légal.", main: "Choisissez un pion doré puis une case diagonale surlignée. Les prises sont obligatoires et les rafles continuent.", yourTurn: "À vous : choisissez un pion doré.", choose: "Choisissez une destination surlignée.", capture: "Une prise est disponible et obligatoire.", continueCapture: "Continuez la rafle avec le même pion.", aiTurn: "L’adversaire choisit…", invalid: "Cette case n’est pas un coup légal.", selected: "Pion sélectionné. Choisissez une destination.", captured: "Pion pris ; continuez si une autre prise est possible.", promoted: "Votre pion a atteint le fond et devient une dame.", aiMoved: "L’adversaire a joué. À vous.", hint: "Indice : choisissez le pion animé puis une destination surlignée.", winTitle: "Victoire !", lossTitle: "Victoire adverse", drawTitle: "Partie nulle", winCopy: "L’adversaire n’a plus de pion ou de coup légal.", lossCopy: "Vous n’avez plus de pion ou de coup légal.", drawCopy: "La limite de coups est atteinte.", board: "Damier", human: "votre pion", humanKing: "votre dame", ai: "pion adverse", aiKing: "dame adverse", empty: "vide", target: "destination légale", selectable: "sélectionnable" },
    de: { tagline: "Eine vollständige Partie mit echten Entscheidungen in jedem Zug.", objective: "Schlage alle gegnerischen Steine oder nimm dem Gegner jeden legalen Zug.", main: "Wähle einen goldenen Stein und dann ein markiertes Diagonalfeld. Schlagzüge sind Pflicht; Mehrfachsprünge werden fortgesetzt.", yourTurn: "Du bist am Zug: Wähle einen goldenen Stein.", choose: "Wähle ein markiertes Zielfeld.", capture: "Ein Schlag ist möglich und muss gespielt werden.", continueCapture: "Setze die Schlagfolge mit demselben Stein fort.", aiTurn: "Der Gegner wählt…", invalid: "Dieses Feld ist kein legaler Zug.", selected: "Stein gewählt. Wähle ein Zielfeld.", captured: "Stein geschlagen; springe weiter, falls möglich.", promoted: "Dein Stein erreichte die letzte Reihe und wurde zur Dame.", aiMoved: "Der Gegner hat gezogen. Du bist dran.", hint: "Tipp: Wähle den pulsierenden Stein und dann das markierte Ziel.", winTitle: "Gewonnen!", lossTitle: "Gegner gewinnt", drawTitle: "Unentschieden", winCopy: "Der Gegner hat keine Steine oder legalen Züge mehr.", lossCopy: "Du hast keine Steine oder legalen Züge mehr.", drawCopy: "Das Zuglimit wurde erreicht.", board: "Damebrett", human: "dein Stein", humanKing: "deine Dame", ai: "gegnerischer Stein", aiKing: "gegnerische Dame", empty: "leer", target: "legales Ziel", selectable: "wählbar" },
    it: { tagline: "Una partita completa con scelte reali a ogni turno.", objective: "Cattura tutte le pedine rivali o lascia il rivale senza mosse legali.", main: "Scegli una pedina dorata e poi una casella diagonale evidenziata. Le prese sono obbligatorie e i salti multipli continuano.", yourTurn: "Tocca a te: scegli una pedina dorata.", choose: "Scegli una destinazione evidenziata.", capture: "È disponibile una presa ed è obbligatoria.", continueCapture: "Continua la sequenza con la stessa pedina.", aiTurn: "Il rivale sta scegliendo…", invalid: "Quella casella non è una mossa legale.", selected: "Pedina scelta. Seleziona una destinazione.", captured: "Pedina catturata; continua se c’è un altro salto.", promoted: "La pedina ha raggiunto il fondo ed è diventata dama.", aiMoved: "Il rivale ha mosso. Tocca a te.", hint: "Suggerimento: scegli la pedina pulsante e poi una destinazione evidenziata.", winTitle: "Hai vinto!", lossTitle: "Vince il rivale", drawTitle: "Pareggio", winCopy: "Il rivale non ha più pedine o mosse legali.", lossCopy: "Non hai più pedine o mosse legali.", drawCopy: "È stato raggiunto il limite di mosse.", board: "Damiera", human: "tua pedina", humanKing: "tua dama", ai: "pedina rivale", aiKing: "dama rivale", empty: "vuota", target: "destinazione legale", selectable: "selezionabile" },
    ru: { tagline: "Полная партия с настоящим выбором в каждом ходу.", objective: "Снимите все шашки соперника или лишите его допустимых ходов.", main: "Выберите золотую шашку, затем подсвеченное поле по диагонали. Взятие обязательно, серии прыжков продолжаются.", yourTurn: "Ваш ход: выберите золотую шашку.", choose: "Выберите подсвеченное поле.", capture: "Есть обязательное взятие.", continueCapture: "Продолжите серию той же шашкой.", aiTurn: "Соперник выбирает ход…", invalid: "На это поле ходить нельзя.", selected: "Шашка выбрана. Выберите поле.", captured: "Шашка снята; продолжайте, если возможно ещё взятие.", promoted: "Шашка дошла до последнего ряда и стала дамкой.", aiMoved: "Соперник походил. Ваш ход.", hint: "Подсказка: выберите пульсирующую шашку, затем подсвеченное поле.", winTitle: "Вы победили!", lossTitle: "Победил соперник", drawTitle: "Ничья", winCopy: "У соперника не осталось шашек или допустимых ходов.", lossCopy: "У вас не осталось шашек или допустимых ходов.", drawCopy: "Достигнут предел ходов.", board: "Доска для шашек", human: "ваша шашка", humanKing: "ваша дамка", ai: "шашка соперника", aiKing: "дамка соперника", empty: "пусто", target: "допустимое поле", selectable: "можно выбрать" },
    hi: { tagline: "हर चाल में असली चुनाव वाला पूरा मैच।", objective: "प्रतिद्वंद्वी के सभी मोहरे लें या उसकी सभी वैध चालें रोकें।", main: "सुनहरा मोहरा चुनें, फिर चमकता तिरछा खाना। कैप्चर अनिवार्य है और लगातार छलाँग जारी रहती है।", yourTurn: "आपकी चाल: सुनहरा मोहरा चुनें।", choose: "चमकता लक्ष्य चुनें।", capture: "कैप्चर उपलब्ध है और अनिवार्य है।", continueCapture: "उसी मोहरे से अगला कैप्चर करें।", aiTurn: "प्रतिद्वंद्वी चाल चुन रहा है…", invalid: "यह वैध चाल नहीं है।", selected: "मोहरा चुना गया। लक्ष्य चुनें।", captured: "मोहरा लिया गया; अगला कैप्चर हो तो जारी रखें।", promoted: "मोहरा अंतिम पंक्ति पर पहुँचकर किंग बन गया।", aiMoved: "प्रतिद्वंद्वी चला। अब आपकी चाल।", hint: "संकेत: धड़कता मोहरा चुनें, फिर चमकता लक्ष्य।", winTitle: "आप जीते!", lossTitle: "प्रतिद्वंद्वी जीता", drawTitle: "मैच ड्रॉ", winCopy: "प्रतिद्वंद्वी के पास मोहरा या वैध चाल नहीं बची।", lossCopy: "आपके पास मोहरा या वैध चाल नहीं बची।", drawCopy: "चाल सीमा पूरी हुई।", board: "चेकर्स बोर्ड", human: "आपका मोहरा", humanKing: "आपका किंग", ai: "प्रतिद्वंद्वी मोहरा", aiKing: "प्रतिद्वंद्वी किंग", empty: "खाली", target: "वैध लक्ष्य", selectable: "चुनने योग्य" },
    ar: { tagline: "مباراة كاملة بقرارات حقيقية في كل دور.", objective: "التقط كل قطع الخصم أو اتركه بلا حركة قانونية.", main: "اختر قطعة ذهبية ثم مربعاً قطرياً مميزاً. الأخذ إجباري وتستمر القفزات المتعددة.", yourTurn: "دورك: اختر قطعة ذهبية.", choose: "اختر وجهة مميزة.", capture: "هناك أخذ متاح ويجب تنفيذه.", continueCapture: "تابع سلسلة الأخذ بالقطعة نفسها.", aiTurn: "الخصم يختار حركة…", invalid: "هذا المربع ليس حركة قانونية.", selected: "تم اختيار القطعة. اختر الوجهة.", captured: "تم أخذ قطعة؛ تابع إن توفرت قفزة أخرى.", promoted: "وصلت قطعتك إلى الصف الأخير وأصبحت ملكاً.", aiMoved: "تحرك الخصم. دورك الآن.", hint: "تلميح: اختر القطعة النابضة ثم الوجهة المميزة.", winTitle: "فزت!", lossTitle: "فاز الخصم", drawTitle: "تعادل", winCopy: "لم يبق للخصم قطع أو حركات قانونية.", lossCopy: "لم يبق لديك قطع أو حركات قانونية.", drawCopy: "تم بلوغ حد الحركات.", board: "لوحة الداما", human: "قطعتك", humanKing: "ملكك", ai: "قطعة الخصم", aiKing: "ملك الخصم", empty: "فارغ", target: "وجهة قانونية", selectable: "قابل للاختيار" },
  };
  const CHECKERS_GAME_VERSION = "v26";
  const TIC_TAC_TOE_GAME_VERSION = "v42";
  const WORDLE_LENGTH_ERROR = { en: "Enter 5 letters.", "zh-Hant": "請輸入 5 個字母。", "zh-Hans": "请输入 5 个字母。", ja: "5文字入力してください。", ko: "글자 5개를 입력하세요.", es: "Introduce 5 letras.", "pt-BR": "Digite 5 letras.", fr: "Saisissez 5 lettres.", de: "Gib 5 Buchstaben ein.", it: "Inserisci 5 lettere.", ru: "Введите 5 букв.", hi: "5 अक्षर दर्ज करें।", ar: "أدخل 5 أحرف." };
  const WORDLE_CELL_COPY = {
    en: { board: "Guess board", hit: "Correct position", near: "Present elsewhere", miss: "Not in word", format: (row, column, letter, state) => `Row ${row}, position ${column}: ${letter ? `letter ${letter}, ${state}` : "empty"}` },
    "zh-Hant": { board: "猜字盤", hit: "位置正確", near: "字母在其他位置", miss: "不在單字中", format: (row, column, letter, state) => `第${row}行第${column}格：${letter ? `字母${letter}，${state}` : "空白"}` },
    "zh-Hans": { board: "猜字盘", hit: "位置正确", near: "字母在其他位置", miss: "不在单词中", format: (row, column, letter, state) => `第${row}行第${column}格：${letter ? `字母${letter}，${state}` : "空白"}` },
    ja: { board: "推測ボード", hit: "位置が正しい", near: "別の位置にあります", miss: "単語にありません", format: (row, column, letter, state) => `${row}行${column}列：${letter ? `文字${letter}、${state}` : "空白"}` },
    ko: { board: "추측 보드", hit: "위치가 맞습니다", near: "다른 위치에 있습니다", miss: "단어에 없습니다", format: (row, column, letter, state) => `${row}행 ${column}번째 칸: ${letter ? `문자 ${letter}, ${state}` : "빈칸"}` },
    es: { board: "Tablero de intentos", hit: "Posición correcta", near: "Está en otra posición", miss: "No está en la palabra", format: (row, column, letter, state) => `Fila ${row}, posición ${column}: ${letter ? `letra ${letter}, ${state}` : "vacía"}` },
    "pt-BR": { board: "Tabuleiro de tentativas", hit: "Posição correta", near: "Está em outra posição", miss: "Não está na palavra", format: (row, column, letter, state) => `Linha ${row}, posição ${column}: ${letter ? `letra ${letter}, ${state}` : "vazia"}` },
    fr: { board: "Grille des essais", hit: "Bonne position", near: "Présente ailleurs", miss: "Absente du mot", format: (row, column, letter, state) => `Ligne ${row}, position ${column} : ${letter ? `lettre ${letter}, ${state}` : "vide"}` },
    de: { board: "Tippbrett", hit: "Richtige Position", near: "An anderer Stelle vorhanden", miss: "Nicht im Wort", format: (row, column, letter, state) => `Zeile ${row}, Position ${column}: ${letter ? `Buchstabe ${letter}, ${state}` : "leer"}` },
    it: { board: "Tabellone dei tentativi", hit: "Posizione corretta", near: "Presente in un'altra posizione", miss: "Non è nella parola", format: (row, column, letter, state) => `Riga ${row}, posizione ${column}: ${letter ? `lettera ${letter}, ${state}` : "vuota"}` },
    ru: { board: "Поле попыток", hit: "Буква на своём месте", near: "Буква есть в другом месте", miss: "Буквы нет в слове", format: (row, column, letter, state) => `Строка ${row}, позиция ${column}: ${letter ? `буква ${letter}, ${state}` : "пусто"}` },
    hi: { board: "अनुमान बोर्ड", hit: "सही स्थान", near: "दूसरे स्थान पर मौजूद", miss: "शब्द में नहीं", format: (row, column, letter, state) => `पंक्ति ${row}, स्थान ${column}: ${letter ? `अक्षर ${letter}, ${state}` : "खाली"}` },
    ar: { board: "لوحة التخمينات", hit: "الموضع صحيح", near: "موجود في موضع آخر", miss: "ليس في الكلمة", format: (row, column, letter, state) => `الصف ${row}، الموضع ${column}: ${letter ? `الحرف ${letter}، ${state}` : "فارغ"}` },
  };
  const wordleCellLabel = (locale, row, column, letter, tone) => {
    const labels = WORDLE_CELL_COPY[locale] || WORDLE_CELL_COPY.en;
    return labels.format(row, column, letter, tone ? labels[tone] : "");
  };
  const wordleEscape = (value) => String(value).replace(/[&<>"']/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[character]));
  const WORDLE_WORDS = [
    { target: "BRAVE", wordKey: "brave" }, { target: "OCEAN", wordKey: "ocean" },
    { target: "PLANT", wordKey: "plant" }, { target: "MUSIC", wordKey: "music" },
    { target: "TIGER", wordKey: "tiger" }, { target: "CLOUD", wordKey: "cloud" },
  ];
  const WORDLE_HINT_COPY = {
    en: (letter) => `Hint: The word starts with ${letter}.`, "zh-Hant": (letter) => `提示：這個單字以 ${letter} 開頭。`, "zh-Hans": (letter) => `提示：这个单词以 ${letter} 开头。`,
    ja: (letter) => `ヒント：単語は ${letter} で始まります。`, ko: (letter) => `힌트: 단어는 ${letter}(으)로 시작합니다.`, es: (letter) => `Pista: la palabra empieza por ${letter}.`,
    "pt-BR": (letter) => `Dica: a palavra começa com ${letter}.`, fr: (letter) => `Indice : le mot commence par ${letter}.`, de: (letter) => `Tipp: Das Wort beginnt mit ${letter}.`,
    it: (letter) => `Suggerimento: la parola inizia con ${letter}.`, ru: (letter) => `Подсказка: слово начинается с ${letter}.`, hi: (letter) => `संकेत: शब्द ${letter} से शुरू होता है।`, ar: (letter) => `تلميح: تبدأ الكلمة بالحرف ${letter}.`,
  };
  const WORDLE_RESULT_COPY = {
    en: (word) => `Word: ${word}. Play again gives you a new puzzle.`, "zh-Hant": (word) => `答案：${word}。再玩一次會換一個新謎題。`, "zh-Hans": (word) => `答案：${word}。再玩一次会换一个新谜题。`,
    ja: (word) => `答え：${word}。もう一度遊ぶと新しい問題になります。`, ko: (word) => `정답: ${word}. 다시 플레이하면 새 문제가 나옵니다.`, es: (word) => `Palabra: ${word}. Juega otra vez para recibir un nuevo acertijo.`,
    "pt-BR": (word) => `Palavra: ${word}. Jogue novamente para receber um novo desafio.`, fr: (word) => `Mot : ${word}. Rejouez pour obtenir une nouvelle énigme.`, de: (word) => `Wort: ${word}. Spiele erneut für ein neues Rätsel.`,
    it: (word) => `Parola: ${word}. Rigioca per ricevere un nuovo enigma.`, ru: (word) => `Слово: ${word}. Сыграйте снова, чтобы получить новую загадку.`, hi: (word) => `शब्द: ${word}। नई पहेली पाने के लिए फिर खेलें।`, ar: (word) => `الكلمة: ${word}. العب مجدداً لتحصل على لغز جديد.`,
  };
  const WORDLE_LEAVE_COPY = {
    en: { title: "Leave this round?", text: "Continue keeps your draft. Returning to main ends this attempt.", continue: "Continue", leave: "Return to main" },
    "zh-Hant": { title: "要離開這回合嗎？", text: "繼續會保留目前草稿。返回主頁會結束這次嘗試。", continue: "繼續", leave: "返回主頁" },
    "zh-Hans": { title: "要离开这一回合吗？", text: "继续会保留当前草稿。返回主页会结束这次尝试。", continue: "继续", leave: "返回主页" },
    ja: { title: "このラウンドを離れますか？", text: "続行すると現在の下書きを保持します。メインへ戻ると今回の試行を終了します。", continue: "続行", leave: "メインへ戻る" },
    ko: { title: "이 라운드를 나갈까요?", text: "계속하면 현재 초안을 유지합니다. 메인으로 돌아가면 이번 시도가 끝납니다.", continue: "계속", leave: "메인으로" },
    es: { title: "¿Salir de esta ronda?", text: "Continuar conserva tu borrador. Volver al inicio termina este intento.", continue: "Continuar", leave: "Volver al inicio" },
    "pt-BR": { title: "Sair desta rodada?", text: "Continuar mantém seu rascunho. Voltar ao início encerra esta tentativa.", continue: "Continuar", leave: "Voltar ao início" },
    fr: { title: "Quitter cette manche ?", text: "Continuer conserve ton brouillon. Retourner à l’accueil termine cet essai.", continue: "Continuer", leave: "Retour à l’accueil" },
    de: { title: "Diese Runde verlassen?", text: "Weiter behält deinen Entwurf. Die Rückkehr zur Startseite beendet diesen Versuch.", continue: "Weiter", leave: "Zur Startseite" },
    it: { title: "Vuoi lasciare questo round?", text: "Continua per mantenere la bozza. Tornare alla home termina questo tentativo.", continue: "Continua", leave: "Torna alla home" },
    ru: { title: "Выйти из этого раунда?", text: "Продолжение сохранит текущий черновик. Возврат на главную завершит эту попытку.", continue: "Продолжить", leave: "На главную" },
    hi: { title: "इस राउंड से बाहर निकलें?", text: "जारी रखने पर आपका मौजूदा ड्राफ्ट रहेगा। मुख्य पृष्ठ पर लौटने से यह कोशिश समाप्त होगी।", continue: "जारी रखें", leave: "मुख्य पृष्ठ पर" },
    ar: { title: "هل تريد مغادرة هذه الجولة؟", text: "تُبقي المتابعة المسودة الحالية. العودة إلى الرئيسية تنهي هذه المحاولة.", continue: "متابعة", leave: "العودة إلى الرئيسية" },
  };
  const HANGMAN_ALREADY_USED = { en: "Already used", "zh-Hant": "已經使用", "zh-Hans": "已经使用", ja: "使用済み", ko: "이미 사용함", es: "Ya usada", "pt-BR": "Já usada", fr: "Déjà utilisée", de: "Bereits verwendet", it: "Già usata", ru: "Уже использована", hi: "पहले ही उपयोग किया गया", ar: "مستخدم بالفعل" };
  const tetrisProgressCopy = (locale, lines = 0) => `${window.WPTetrisCopy(locale).lines}: ${lines}`;
  const tetrisLineClearCopy = tetrisProgressCopy;
  const tetrisHintCopy = (locale) => window.WPTetrisCopy(locale).instructions;

  const HANGMAN_HINT_COPY = {
    en: (length) => `Hint: The word has ${length} letters.`,
    "zh-Hant": (length) => `提示：這個單字有 ${length} 個字母。`,
    "zh-Hans": (length) => `提示：这个单词有 ${length} 个字母。`,
    ja: (length) => `ヒント：単語は${length}文字です。`,
    ko: (length) => `힌트: 단어는 ${length}글자입니다.`,
    es: (length) => `Pista: la palabra tiene ${length} letras.`,
    "pt-BR": (length) => `Dica: a palavra tem ${length} letras.`,
    fr: (length) => `Indice : le mot compte ${length} lettres.`,
    de: (length) => `Tipp: Das Wort hat ${length} Buchstaben.`,
    it: (length) => `Suggerimento: la parola ha ${length} lettere.`,
    ru: (length) => `Подсказка: в слове ${length} букв.`,
    hi: (length) => `संकेत: शब्द में ${length} अक्षर हैं।`,
    ar: (length) => `تلميح: الكلمة تتكون من ${length} أحرف.`,
  };
  const HANGMAN_WORDS = [
    { target: "PUZZLE", theme: "puzzle" },
    { target: "JUNGLE", theme: "habitat" },
    { target: "PLANET", theme: "space" },
    { target: "CASTLE", theme: "place" },
    { target: "ORANGE", theme: "food" },
    { target: "ROCKET", theme: "vehicle" },
  ];
  const HANGMAN_THEME_COPY = {
    en: { puzzle: "Theme: games and riddles.", habitat: "Theme: a wild habitat.", space: "Theme: outer space.", place: "Theme: a historic place.", food: "Theme: food.", vehicle: "Theme: a vehicle." },
    "zh-Hant": { puzzle: "主題：遊戲與謎題。", habitat: "主題：野生棲地。", space: "主題：外太空。", place: "主題：歷史場所。", food: "主題：食物。", vehicle: "主題：交通工具。" },
    "zh-Hans": { puzzle: "主题：游戏与谜题。", habitat: "主题：野生栖息地。", space: "主题：外太空。", place: "主题：历史场所。", food: "主题：食物。", vehicle: "主题：交通工具。" },
    ja: { puzzle: "テーマ：ゲームと謎。", habitat: "テーマ：野生の生息地。", space: "テーマ：宇宙。", place: "テーマ：歴史的な場所。", food: "テーマ：食べ物。", vehicle: "テーマ：乗り物。" },
    ko: { puzzle: "주제: 게임과 수수께끼.", habitat: "주제: 야생 서식지.", space: "주제: 우주.", place: "주제: 역사적인 장소.", food: "주제: 음식.", vehicle: "주제: 탈것." },
    es: { puzzle: "Tema: juegos y acertijos.", habitat: "Tema: un hábitat salvaje.", space: "Tema: el espacio exterior.", place: "Tema: un lugar histórico.", food: "Tema: comida.", vehicle: "Tema: un vehículo." },
    "pt-BR": { puzzle: "Tema: jogos e enigmas.", habitat: "Tema: um habitat selvagem.", space: "Tema: o espaço sideral.", place: "Tema: um lugar histórico.", food: "Tema: comida.", vehicle: "Tema: um veículo." },
    fr: { puzzle: "Thème : jeux et énigmes.", habitat: "Thème : un habitat sauvage.", space: "Thème : l’espace.", place: "Thème : un lieu historique.", food: "Thème : nourriture.", vehicle: "Thème : un véhicule." },
    de: { puzzle: "Thema: Spiele und Rätsel.", habitat: "Thema: ein wilder Lebensraum.", space: "Thema: Weltraum.", place: "Thema: ein historischer Ort.", food: "Thema: Essen.", vehicle: "Thema: ein Fahrzeug." },
    it: { puzzle: "Tema: giochi ed enigmi.", habitat: "Tema: un habitat selvatico.", space: "Tema: lo spazio.", place: "Tema: un luogo storico.", food: "Tema: cibo.", vehicle: "Tema: un veicolo." },
    ru: { puzzle: "Тема: игры и загадки.", habitat: "Тема: дикая среда обитания.", space: "Тема: космос.", place: "Тема: историческое место.", food: "Тема: еда.", vehicle: "Тема: транспорт." },
    hi: { puzzle: "विषय: खेल और पहेलियाँ।", habitat: "विषय: वन्य आवास।", space: "विषय: अंतरिक्ष।", place: "विषय: ऐतिहासिक स्थान।", food: "विषय: भोजन।", vehicle: "विषय: वाहन।" },
    ar: { puzzle: "الموضوع: الألعاب والألغاز.", habitat: "الموضوع: موطن بري.", space: "الموضوع: الفضاء الخارجي.", place: "الموضوع: مكان تاريخي.", food: "الموضوع: الطعام.", vehicle: "الموضوع: مركبة." },
  };
  const HANGMAN_RESULT_COPY = {
    en: (word) => `Word: ${word}. Play again gives you a new word.`,
    "zh-Hant": (word) => `答案：${word}。再玩一次會換一個新單字。`, "zh-Hans": (word) => `答案：${word}。再玩一次会换一个新单词。`,
    ja: (word) => `答え：${word}。もう一度遊ぶと新しい単語になります。`, ko: (word) => `정답: ${word}. 다시 플레이하면 새 단어가 나옵니다.`,
    es: (word) => `Palabra: ${word}. Juega otra vez para recibir una palabra nueva.`, "pt-BR": (word) => `Palavra: ${word}. Jogue novamente para receber uma palavra nova.`,
    fr: (word) => `Mot : ${word}. Rejouez pour obtenir un nouveau mot.`, de: (word) => `Wort: ${word}. Spiele erneut für ein neues Wort.`,
    it: (word) => `Parola: ${word}. Rigioca per ricevere una nuova parola.`, ru: (word) => `Слово: ${word}. Сыграйте снова, чтобы получить новое слово.`,
    hi: (word) => `शब्द: ${word}। नया शब्द पाने के लिए फिर खेलें।`, ar: (word) => `الكلمة: ${word}. العب مجدداً لتحصل على كلمة جديدة.`,
  };
  const MAHJONG_LAYOUTS = [
    { key: "crosswind", tiles: ["A", "D", "B", "E", "C", "F", "D", "A", "F", "C", "E", "B"] },
    { key: "spiral", tiles: ["C", "A", "E", "B", "F", "D", "B", "E", "D", "C", "A", "F"] },
    { key: "bridge", tiles: ["F", "C", "A", "D", "B", "E", "C", "F", "E", "B", "D", "A"] },
    { key: "orbit", tiles: ["B", "E", "D", "A", "F", "C", "A", "D", "C", "F", "E", "B"] },
    { key: "ribbon", tiles: ["E", "B", "F", "C", "A", "D", "C", "E", "D", "A", "B", "F"] },
    { key: "lantern", tiles: ["D", "F", "C", "E", "B", "A", "E", "B", "A", "D", "F", "C"] },
  ];
  const MAHJONG_MASTERY_LAYOUT = {
    key: "mastery-grid",
    tiles: ["A", "D", "B", "E", "C", "F", "D", "A", "F", "C", "E", "B", "C", "F", "A", "E", "B", "D", "F", "A", "E", "C", "D", "B"],
  };
  const MAHJONG_MASTERY_COPY = {
    en: { button: "Try 12-pair mastery", result: "Optional mastery cleared: 12 pairs completed. Play again for a new search." },
    "zh-Hant": { button: "挑戰 12 對進階局", result: "進階局完成：已配對 12 對。再玩一次開始新的搜尋。" },
    "zh-Hans": { button: "挑战 12 对进阶局", result: "进阶局完成：已配对 12 对。再玩一次开始新的搜索。" },
    ja: { button: "12ペアの熟練ラウンド", result: "熟練ラウンドをクリア：12組を完成しました。もう一度で新しい探索を始めます。" },
    ko: { button: "12쌍 숙련 라운드", result: "숙련 라운드 완료: 12쌍을 맞췄습니다. 다시 플레이하면 새 탐색이 시작됩니다." },
    es: { button: "Probar dominio de 12 pares", result: "Dominio superado: completaste 12 pares. Juega otra vez para buscar de nuevo." },
    "pt-BR": { button: "Tentar domínio de 12 pares", result: "Domínio concluído: você combinou 12 pares. Jogue novamente para buscar de novo." },
    fr: { button: "Essayer la maîtrise à 12 paires", result: "Maîtrise réussie : 12 paires terminées. Rejouez pour une nouvelle recherche." },
    de: { button: "12-Paare-Meisterrunde", result: "Meisterrunde geschafft: 12 Paare gefunden. Spiele erneut für eine neue Suche." },
    it: { button: "Prova la maestria da 12 coppie", result: "Maestria completata: hai trovato 12 coppie. Gioca ancora per una nuova ricerca." },
    ru: { button: "Испытать мастерство: 12 пар", result: "Мастерство подтверждено: найдено 12 пар. Сыграйте снова для нового поиска." },
    hi: { button: "12 जोड़ियों का महारत राउंड", result: "महारत राउंड पूरा: 12 जोड़ियाँ मिल गईं। नई खोज के लिए फिर खेलें।" },
    ar: { button: "جرّب جولة إتقان من 12 زوجاً", result: "اكتملت جولة الإتقان: طابقت 12 زوجاً. العب مجدداً لبدء بحث جديد." },
  };
  const MAHJONG_RESULT_COPY = {
    en: "Board cleared. Play again reshuffles the tile positions.",
    "zh-Hant": "牌面已清空。再玩一次會重新排列牌的位置。", "zh-Hans": "牌面已清空。再玩一次会重新排列牌的位置。",
    ja: "牌面をクリアしました。もう一度遊ぶと牌の配置が変わります。", ko: "보드를 모두 비웠습니다. 다시 플레이하면 타일 위치가 바뀝니다.",
    es: "Tablero despejado. Juega otra vez para cambiar las posiciones de las fichas.", "pt-BR": "Tabuleiro limpo. Jogue novamente para mudar as posições das peças.",
    fr: "Plateau vidé. Rejouez pour changer la position des tuiles.", de: "Brett geräumt. Spiele erneut mit neu angeordneten Steinen.",
    it: "Tavola completata. Rigioca per cambiare la posizione delle tessere.", ru: "Поле очищено. Сыграйте снова с новым расположением плиток.",
    hi: "बोर्ड साफ़ हो गया। टाइलों की नई जगहों के लिए फिर खेलें।", ar: "تم إخلاء اللوحة. العب مجدداً لتغيير مواقع البلاطات.",
  };
  const HANGMAN_MISS_COPY = {
    en: (letter, misses) => `${letter}: Miss ${misses}/6. Try another unused letter.`,
    "zh-Hant": (letter, misses) => `${letter}：答錯 ${misses}/6 次，請換一個未使用的字母。`,
    "zh-Hans": (letter, misses) => `${letter}：答错 ${misses}/6 次，请换一个未使用的字母。`,
    ja: (letter, misses) => `${letter}：不正解 ${misses}/6 回。未使用の文字を選びます。`,
    ko: (letter, misses) => `${letter}: 오답 ${misses}/6회입니다. 사용하지 않은 글자를 선택하세요.`,
    es: (letter, misses) => `${letter}: fallo ${misses}/6. Elige otra letra sin usar.`,
    "pt-BR": (letter, misses) => `${letter}: erro ${misses}/6. Escolha outra letra não usada.`,
    fr: (letter, misses) => `${letter} : erreur ${misses}/6. Choisissez une lettre non utilisée.`,
    de: (letter, misses) => `${letter}: Fehler ${misses}/6. Wähle einen unbenutzten Buchstaben.`,
    it: (letter, misses) => `${letter}: errore ${misses}/6. Scegli un'altra lettera non usata.`,
    ru: (letter, misses) => `${letter}: ошибка ${misses}/6. Выберите другую неиспользованную букву.`,
    hi: (letter, misses) => `${letter}: ${misses}/6 गलतियाँ। कोई नया अक्षर चुनें।`,
    ar: (letter, misses) => `${letter}: الخطأ ${misses}/6. اختر حرفاً آخر غير مستخدم.`,
  };

  const BREAKOUT_STAGE_TOTAL = 30;
  const BREAKOUT_STAGE_PATTERNS = ["full", "checker", "staggered", "gate", "zigzag"];
  const breakoutStageNumber = (stage) => Math.max(1, Math.min(BREAKOUT_STAGE_TOTAL, Number(stage) || 1));
  const breakoutRowsForStage = (stage) => Math.min(5, 2 + Math.floor((breakoutStageNumber(stage) - 1) / 8));
  const breakoutPatternForStage = (stage) => BREAKOUT_STAGE_PATTERNS[Math.min(BREAKOUT_STAGE_PATTERNS.length - 1, Math.floor((breakoutStageNumber(stage) - 1) / 6))];
  const breakoutWrappedMask = (start, width) => Array.from({ length: 6 }, (_, column) => ((column - start + 6) % 6) < width).reduce((mask, active, column) => mask | (active ? (1 << column) : 0), 0);
  const breakoutPatternMaskForRow = (stage, row, rows) => {
    const phase = (breakoutStageNumber(stage) - 1) % 6;
    const pattern = breakoutPatternForStage(stage);
    if (pattern === "full") return 0b111111;
    if (pattern === "checker") return ((row + phase) % 2) ? 0b010101 : 0b101010;
    if (pattern === "staggered") return breakoutWrappedMask(phase + row * 2, 4);
    if (pattern === "gate") return row === 0 || row === rows - 1 ? 0b111111 : breakoutWrappedMask(phase + 1, 4);
    return breakoutWrappedMask(phase + (row % 2) * 3, 4);
  };
  const breakoutBricksForStage = (stage) => {
    const rows = breakoutRowsForStage(stage);
    return Array.from({ length: rows }, (_, row) => breakoutPatternMaskForRow(stage, row, rows)).flatMap((mask) => Array.from({ length: 6 }, (_, column) => Boolean(mask & (1 << column))));
  };
  const breakoutBrickCountForStage = (stage) => breakoutBricksForStage(stage).filter(Boolean).length;
  const BREAKOUT_MAIN_COPY = {
    en: { summary: "Read the target lane, move the paddle, and serve.", progressLabel: "Progress", progress: "30 stages · 6 lanes.", stageKicker: "Stage selection", stageTitle: "Choose a stage", stageHint: "Select a stage to begin the campaign.", stageLabel: (n) => `Stage ${n}`, stageProgress: (n) => `Stage ${n} of 30`, stages: "Stages", back: "Back to main" },
    "zh-Hant": { summary: "讀取目標路線、移動球板並發球。", progressLabel: "進度", progress: "30 關卡・6 路線。", stageKicker: "關卡選擇", stageTitle: "選擇關卡", stageHint: "選擇關卡開始這段路線。", stageLabel: (n) => `第 ${n} 關`, stageProgress: (n) => `第 ${n} / 30 關`, stages: "關卡", back: "返回主頁" },
    "zh-Hans": { summary: "读取目标路线、移动球板并发球。", progressLabel: "进度", progress: "30 关卡・6 路线。", stageKicker: "关卡选择", stageTitle: "选择关卡", stageHint: "选择关卡开始这段路线。", stageLabel: (n) => `第 ${n} 关`, stageProgress: (n) => `第 ${n} / 30 关`, stages: "关卡", back: "返回主页" },
    ja: { summary: "目標レーンを読み、パドルを動かしてサーブします。", progressLabel: "進捗", progress: "30ステージ・6レーン。", stageKicker: "ステージ選択", stageTitle: "ステージを選択", stageHint: "ステージを選んでキャンペーンを開始します。", stageLabel: (n) => `ステージ ${n}`, stageProgress: (n) => `ステージ ${n} / 30`, stages: "ステージ", back: "メインへ戻る" },
    ko: { summary: "목표 레인을 읽고 패들을 움직여 서브하세요.", progressLabel: "진행", progress: "30 스테이지 · 6 레인.", stageKicker: "스테이지 선택", stageTitle: "스테이지 선택", stageHint: "스테이지를 선택해 캠페인을 시작하세요.", stageLabel: (n) => `스테이지 ${n}`, stageProgress: (n) => `스테이지 ${n} / 30`, stages: "스테이지", back: "메인으로" },
    es: { summary: "Lee el carril objetivo, mueve la pala y saca.", progressLabel: "Progreso", progress: "30 fases · 6 carriles.", stageKicker: "Selección de fase", stageTitle: "Elige una fase", stageHint: "Selecciona una fase para comenzar la campaña.", stageLabel: (n) => `Fase ${n}`, stageProgress: (n) => `Fase ${n} de 30`, stages: "Fases", back: "Volver al inicio" },
    "pt-BR": { summary: "Leia a faixa-alvo, mova a raquete e saque.", progressLabel: "Progresso", progress: "30 fases · 6 faixas.", stageKicker: "Seleção de fase", stageTitle: "Escolha uma fase", stageHint: "Selecione uma fase para iniciar a campanha.", stageLabel: (n) => `Fase ${n}`, stageProgress: (n) => `Fase ${n} de 30`, stages: "Fases", back: "Voltar ao início" },
    fr: { summary: "Lisez la voie cible, déplacez la raquette et servez.", progressLabel: "Progression", progress: "30 stages · 6 voies.", stageKicker: "Sélection de stage", stageTitle: "Choisir un stage", stageHint: "Sélectionnez un stage pour commencer la campagne.", stageLabel: (n) => `Stage ${n}`, stageProgress: (n) => `Stage ${n} sur 30`, stages: "Stages", back: "Retour à l’accueil" },
    de: { summary: "Lies die Zielspalte, bewege das Paddle und schlage auf.", progressLabel: "Fortschritt", progress: "30 Stufen · 6 Spalten.", stageKicker: "Stufenauswahl", stageTitle: "Stufe wählen", stageHint: "Wähle eine Stufe für den Kampagnenstart.", stageLabel: (n) => `Stufe ${n}`, stageProgress: (n) => `Stufe ${n} von 30`, stages: "Stufen", back: "Zurück zum Start" },
    it: { summary: "Leggi la corsia bersaglio, muovi la racchetta e servi.", progressLabel: "Progressi", progress: "30 livelli · 6 corsie.", stageKicker: "Selezione livello", stageTitle: "Scegli un livello", stageHint: "Seleziona un livello per iniziare la campagna.", stageLabel: (n) => `Livello ${n}`, stageProgress: (n) => `Livello ${n} di 30`, stages: "Livelli", back: "Torna alla schermata principale" },
    ru: { summary: "Прочитайте цель, переместите ракетку и подайте.", progressLabel: "Прогресс", progress: "30 этапов · 6 линий.", stageKicker: "Выбор этапа", stageTitle: "Выберите этап", stageHint: "Выберите этап, чтобы начать кампанию.", stageLabel: (n) => `Этап ${n}`, stageProgress: (n) => `Этап ${n} из 30`, stages: "Этапы", back: "На главную" },
    hi: { summary: "लक्ष्य लेन पढ़ें, पैडल चलाएँ और सर्व करें।", progressLabel: "प्रगति", progress: "30 चरण · 6 लेन।", stageKicker: "चरण चयन", stageTitle: "चरण चुनें", stageHint: "अभियान शुरू करने के लिए चरण चुनें।", stageLabel: (n) => `चरण ${n}`, stageProgress: (n) => `चरण ${n} / 30`, stages: "चरण", back: "मुख्य पृष्ठ पर लौटें" },
    ar: { summary: "اقرأ المسار المستهدف، حرّك المضرب ثم أرسل.", progressLabel: "التقدم", progress: "30 مرحلة · 6 مسارات.", stageKicker: "اختيار المرحلة", stageTitle: "اختر مرحلة", stageHint: "اختر مرحلة لبدء الحملة.", stageLabel: (n) => `المرحلة ${n}`, stageProgress: (n) => `المرحلة ${n} من 30`, stages: "المراحل", back: "العودة إلى الرئيسية" },
  };
  const breakoutMainCopy = (locale) => BREAKOUT_MAIN_COPY[locale] || BREAKOUT_MAIN_COPY.en;
  const BREAKOUT_CAMPAIGN_KEY = "weightplay_breakout_campaign_v18";
  const BREAKOUT_FLOW_COPY = {
    en: { ready: "Ready", locked: "Locked", cleared: "Cleared", progress: (stage, unlocked) => `Stage ${stage} of ${BREAKOUT_STAGE_TOTAL} · ${unlocked} unlocked`, lockedHint: "Clear the previous stage to unlock this one.", resultWin: "Stage cleared", resultLoss: "Stage ended", stages: "Stages", next: "Next stage", replay: "Replay", leaveTitle: "Leave this stage?", leaveText: (stage, shots, score) => `Stage ${stage} · ${shots} shots · ${score} points. Leaving ends this run; progress is saved only when you clear a stage.`, continue: "Continue playing", returnStages: "Return to Stages" },
    "zh-Hant": { ready: "可開始", locked: "未解鎖", cleared: "已通關", progress: (stage, unlocked) => `第 ${stage} / ${BREAKOUT_STAGE_TOTAL} 關・已解鎖 ${unlocked} 關`, lockedHint: "先通過前一關即可解鎖。", resultWin: "關卡完成", resultLoss: "本局結束", stages: "關卡", next: "下一關", replay: "再玩一次", leaveTitle: "要離開此關嗎？", leaveText: (stage, shots, score) => `第 ${stage} 關・已發球 ${shots} 次・${score} 分。離開會結束本局；通關後才會保存進度。`, continue: "繼續遊玩", returnStages: "返回關卡" },
    "zh-Hans": { ready: "可开始", locked: "未解锁", cleared: "已通关", progress: (stage, unlocked) => `第 ${stage} / ${BREAKOUT_STAGE_TOTAL} 关・已解锁 ${unlocked} 关`, lockedHint: "先通过上一关即可解锁。", resultWin: "关卡完成", resultLoss: "本局结束", stages: "关卡", next: "下一关", replay: "再玩一次", leaveTitle: "要离开此关吗？", leaveText: (stage, shots, score) => `第 ${stage} 关・已发球 ${shots} 次・${score} 分。离开会结束本局；通关后才会保存进度。`, continue: "继续游玩", returnStages: "返回关卡" },
    ja: { ready: "挑戦可能", locked: "未解放", cleared: "クリア済み", progress: (stage, unlocked) => `ステージ ${stage} / ${BREAKOUT_STAGE_TOTAL}・${unlocked} 解放`, lockedHint: "前のステージをクリアすると解放されます。", resultWin: "ステージクリア", resultLoss: "プレイ終了", stages: "ステージ", next: "次のステージ", replay: "もう一度", leaveTitle: "このステージを離れますか？", leaveText: (stage, shots, score) => `ステージ ${stage}・サーブ ${shots} 回・${score} 点。このプレイは終了します。クリア時のみ進行状況が保存されます。`, continue: "プレイを続ける", returnStages: "ステージ選択へ" },
    ko: { ready: "도전 가능", locked: "잠김", cleared: "완료", progress: (stage, unlocked) => `스테이지 ${stage} / ${BREAKOUT_STAGE_TOTAL} · ${unlocked}개 해제`, lockedHint: "이전 스테이지를 완료하면 열립니다.", resultWin: "스테이지 완료", resultLoss: "플레이 종료", stages: "스테이지", next: "다음 스테이지", replay: "다시 하기", leaveTitle: "스테이지를 나갈까요?", leaveText: (stage, shots, score) => `스테이지 ${stage} · 서브 ${shots}회 · ${score}점. 나가면 이번 플레이가 끝나며, 완료한 스테이지만 진행 상황에 저장됩니다.`, continue: "계속 플레이", returnStages: "스테이지로 돌아가기" },
    es: { ready: "Disponible", locked: "Bloqueada", cleared: "Superada", progress: (stage, unlocked) => `Fase ${stage} de ${BREAKOUT_STAGE_TOTAL} · ${unlocked} desbloqueadas`, lockedHint: "Supera la fase anterior para desbloquearla.", resultWin: "Fase superada", resultLoss: "Partida terminada", stages: "Fases", next: "Siguiente fase", replay: "Repetir", leaveTitle: "¿Salir de esta fase?", leaveText: (stage, shots, score) => `Fase ${stage} · ${shots} saques · ${score} puntos. Al salir termina la partida; el progreso se guarda al superar una fase.`, continue: "Seguir jugando", returnStages: "Volver a las fases" },
    "pt-BR": { ready: "Disponível", locked: "Bloqueada", cleared: "Concluída", progress: (stage, unlocked) => `Fase ${stage} de ${BREAKOUT_STAGE_TOTAL} · ${unlocked} desbloqueadas`, lockedHint: "Conclua a fase anterior para desbloquear esta.", resultWin: "Fase concluída", resultLoss: "Partida encerrada", stages: "Fases", next: "Próxima fase", replay: "Jogar novamente", leaveTitle: "Sair desta fase?", leaveText: (stage, shots, score) => `Fase ${stage} · ${shots} saques · ${score} pontos. Sair encerra esta partida; o progresso é salvo ao concluir uma fase.`, continue: "Continuar jogando", returnStages: "Voltar às fases" },
    fr: { ready: "Disponible", locked: "Verrouillé", cleared: "Terminé", progress: (stage, unlocked) => `Stage ${stage} sur ${BREAKOUT_STAGE_TOTAL} · ${unlocked} débloqués`, lockedHint: "Terminez le stage précédent pour le débloquer.", resultWin: "Stage terminé", resultLoss: "Partie terminée", stages: "Stages", next: "Stage suivant", replay: "Rejouer", leaveTitle: "Quitter ce stage ?", leaveText: (stage, shots, score) => `Stage ${stage} · ${shots} services · ${score} points. Quitter termine la partie ; la progression est enregistrée après un stage réussi.`, continue: "Continuer à jouer", returnStages: "Retour aux stages" },
    de: { ready: "Bereit", locked: "Gesperrt", cleared: "Geschafft", progress: (stage, unlocked) => `Stufe ${stage} von ${BREAKOUT_STAGE_TOTAL} · ${unlocked} freigeschaltet`, lockedHint: "Schließe die vorherige Stufe ab, um sie freizuschalten.", resultWin: "Stufe geschafft", resultLoss: "Runde beendet", stages: "Stufen", next: "Nächste Stufe", replay: "Erneut spielen", leaveTitle: "Diese Stufe verlassen?", leaveText: (stage, shots, score) => `Stufe ${stage} · ${shots} Aufschläge · ${score} Punkte. Beim Verlassen endet diese Runde; Fortschritt wird nach einem Abschluss gespeichert.`, continue: "Weiterspielen", returnStages: "Zurück zu den Stufen" },
    it: { ready: "Disponibile", locked: "Bloccato", cleared: "Completato", progress: (stage, unlocked) => `Livello ${stage} di ${BREAKOUT_STAGE_TOTAL} · ${unlocked} sbloccati`, lockedHint: "Completa il livello precedente per sbloccarlo.", resultWin: "Livello completato", resultLoss: "Partita terminata", stages: "Livelli", next: "Livello successivo", replay: "Rigioca", leaveTitle: "Vuoi lasciare questo livello?", leaveText: (stage, shots, score) => `Livello ${stage} · ${shots} servizi · ${score} punti. Uscendo la partita termina; i progressi si salvano completando un livello.`, continue: "Continua a giocare", returnStages: "Torna ai livelli" },
    ru: { ready: "Доступен", locked: "Закрыт", cleared: "Пройден", progress: (stage, unlocked) => `Этап ${stage} из ${BREAKOUT_STAGE_TOTAL} · открыто: ${unlocked}`, lockedHint: "Пройдите предыдущий этап, чтобы открыть этот.", resultWin: "Этап пройден", resultLoss: "Игра завершена", stages: "Этапы", next: "Следующий этап", replay: "Сыграть снова", leaveTitle: "Покинуть этот этап?", leaveText: (stage, shots, score) => `Этап ${stage} · подач: ${shots} · очки: ${score}. Выход завершит игру; прогресс сохраняется после прохождения этапа.`, continue: "Продолжить игру", returnStages: "К этапам" },
    hi: { ready: "उपलब्ध", locked: "बंद", cleared: "पूरा", progress: (stage, unlocked) => `चरण ${stage} / ${BREAKOUT_STAGE_TOTAL} · ${unlocked} खुले`, lockedHint: "इसे खोलने के लिए पिछला चरण पूरा करें।", resultWin: "चरण पूरा", resultLoss: "खेल समाप्त", stages: "चरण", next: "अगला चरण", replay: "फिर खेलें", leaveTitle: "इस चरण से बाहर जाएँ?", leaveText: (stage, shots, score) => `चरण ${stage} · ${shots} सर्व · ${score} अंक। बाहर जाने पर यह खेल समाप्त होगा; प्रगति चरण पूरा करने पर सहेजी जाती है।`, continue: "खेल जारी रखें", returnStages: "चरणों पर लौटें" },
    ar: { ready: "متاحة", locked: "مقفلة", cleared: "مكتملة", progress: (stage, unlocked) => `المرحلة ${stage} من ${BREAKOUT_STAGE_TOTAL} · المفتوح ${unlocked}`, lockedHint: "أكمل المرحلة السابقة لفتح هذه المرحلة.", resultWin: "اكتملت المرحلة", resultLoss: "انتهت الجولة", stages: "المراحل", next: "المرحلة التالية", replay: "العب مجدداً", leaveTitle: "هل تريد مغادرة هذه المرحلة؟", leaveText: (stage, shots, score) => `المرحلة ${stage} · الإرسال ${shots} · النقاط ${score}. المغادرة تنهي الجولة؛ يُحفظ التقدم بعد إكمال المرحلة.`, continue: "تابع اللعب", returnStages: "العودة إلى المراحل" },
  };
  const breakoutFlowCopy = (locale) => BREAKOUT_FLOW_COPY[locale] || BREAKOUT_FLOW_COPY.en;
  const BREAKOUT_SHOTS_LABEL = { en: "Shots", "zh-Hant": "發球次數", "zh-Hans": "发球次数", ja: "サーブ回数", ko: "서브 횟수", es: "Saques", "pt-BR": "Saques", fr: "Services", de: "Aufschläge", it: "Servizi", ru: "Подачи", hi: "सर्व", ar: "الإرسالات" };
  const breakoutShotsLabel = (locale) => BREAKOUT_SHOTS_LABEL[locale] || BREAKOUT_SHOTS_LABEL.en;
  const readBreakoutProgress = () => {
    let progress = { highestUnlocked: 1, cleared: [] };
    try {
      const saved = JSON.parse(localStorage.getItem(BREAKOUT_CAMPAIGN_KEY) || "null");
      if (saved && typeof saved === "object") {
        const highest = Number(saved.highestUnlocked);
        const cleared = Array.isArray(saved.cleared) ? saved.cleared.map(Number).filter((stage) => Number.isInteger(stage) && stage >= 1 && stage <= BREAKOUT_STAGE_TOTAL) : [];
        progress = { highestUnlocked: Math.max(1, Math.min(BREAKOUT_STAGE_TOTAL, Number.isInteger(highest) ? highest : 1)), cleared: [...new Set(cleared)].sort((a, b) => a - b) };
      }
    } catch {}
    return progress;
  };
  const saveBreakoutClear = (stage) => {
    const progress = readBreakoutProgress();
    const cleared = Math.max(1, Math.min(BREAKOUT_STAGE_TOTAL, Number(stage) || 1));
    progress.cleared = [...new Set([...progress.cleared, cleared])].sort((a, b) => a - b);
    progress.highestUnlocked = Math.max(progress.highestUnlocked, Math.min(BREAKOUT_STAGE_TOTAL, cleared + 1));
    try { localStorage.setItem(BREAKOUT_CAMPAIGN_KEY, JSON.stringify(progress)); } catch {}
    return progress;
  };
  const BREAKOUT_BRICK_LABEL = {
    en: "bricks", "zh-Hant": "磚塊", "zh-Hans": "砖块", ja: "ブロック", ko: "벽돌", es: "ladrillos", "pt-BR": "blocos", fr: "briques", de: "Steine", it: "mattoni", ru: "блоков", hi: "ईंटें", ar: "لبنات",
  };
  const breakoutBrickLabel = (locale) => BREAKOUT_BRICK_LABEL[locale] || BREAKOUT_BRICK_LABEL.en;
  const BREAKOUT_SOUND_COPY = {
    en: { sound: "Sound", soundOn: "On", soundOff: "Off" },
    "zh-Hant": { sound: "音效", soundOn: "開啟", soundOff: "關閉" },
    "zh-Hans": { sound: "音效", soundOn: "开启", soundOff: "关闭" },
    ja: { sound: "サウンド", soundOn: "オン", soundOff: "オフ" },
    ko: { sound: "소리", soundOn: "켜기", soundOff: "끄기" },
    es: { sound: "Sonido", soundOn: "Activado", soundOff: "Desactivado" },
    "pt-BR": { sound: "Som", soundOn: "Ativado", soundOff: "Desativado" },
    fr: { sound: "Son", soundOn: "Activé", soundOff: "Désactivé" },
    de: { sound: "Ton", soundOn: "An", soundOff: "Aus" },
    it: { sound: "Audio", soundOn: "Attivo", soundOff: "Disattivato" },
    ru: { sound: "Звук", soundOn: "Вкл.", soundOff: "Выкл." },
    hi: { sound: "ध्वनि", soundOn: "चालू", soundOff: "बंद" },
    ar: { sound: "الصوت", soundOn: "تشغيل", soundOff: "إيقاف" },
  };
  const BREAKOUT_PROMISE = {
    en: "Choose a stage, align the paddle, and clear every brick with deliberate shots.",
    "zh-Hant": "選擇關卡、對準球板，用精準發球清除所有磚塊。",
    "zh-Hans": "选择关卡、对准球板，用精准发球清除所有砖块。",
    ja: "ステージを選び、パドルを合わせ、狙ったショットですべてのブロックを消します。",
    ko: "스테이지를 고르고 패들을 맞춘 뒤 정확한 서브로 모든 벽돌을 깨세요.",
    es: "Elige una fase, alinea la pala y rompe todos los ladrillos con tiros precisos.",
    "pt-BR": "Escolha uma fase, alinhe a raquete e quebre todos os blocos com tiros precisos.",
    fr: "Choisissez un stage, alignez la raquette et cassez chaque brique avec des tirs précis.",
    de: "Wähle eine Stufe, richte das Paddle aus und zerstöre alle Steine mit gezielten Schüssen.",
    it: "Scegli un livello, allinea la racchetta e rompi tutti i mattoni con tiri precisi.",
    ru: "Выберите этап, выровняйте ракетку и разбейте все блоки точными ударами.",
    hi: "एक चरण चुनें, पैडल मिलाएँ और सटीक सर्व से सभी ईंटें तोड़ें।",
    ar: "اختر مرحلة، حاذِ المضرب وحطّم كل اللبنات بتسديدات دقيقة.",
  };

  const BREAKOUT_AIM_COPY = {
    en: (column) => `Aim column ${column}: Serve will hit the highlighted brick.`,
    "zh-Hant": (column) => `瞄準第 ${column} 欄：發球會擊中標示的磚塊。`,
    "zh-Hans": (column) => `瞄准第 ${column} 列：发球会击中标记的砖块。`,
    ja: (column) => `第${column}列を狙う：サーブで強調されたブロックに当たります。`,
    ko: (column) => `${column}번 열 조준: 서브가 강조된 벽돌을 칩니다.`,
    es: (column) => `Apunta a la columna ${column}: el saque golpeará el ladrillo destacado.`,
    "pt-BR": (column) => `Mire a coluna ${column}: o saque atingirá o bloco destacado.`,
    fr: (column) => `Visez la colonne ${column} : le service touchera la brique mise en évidence.`,
    de: (column) => `Ziele auf Spalte ${column}: Der Aufschlag trifft den markierten Stein.`,
    it: (column) => `Mira la colonna ${column}: il servizio colpirà il mattone evidenziato.`,
    ru: (column) => `Цель — столбец ${column}: подача попадёт в выделенный блок.`,
    hi: (column) => `स्तंभ ${column} पर निशाना लगाएँ: सर्व हाइलाइट की गई ईंट पर लगेगा।`,
    ar: (column) => `صوّب نحو العمود ${column}: ستصيب الإرسالية اللبنة المميزة.`,
  };
  const BREAKOUT_EMPTY_COPY = {
    en: (column) => `Column ${column} is clear — move the paddle before serving.`,
    "zh-Hant": (column) => `第 ${column} 欄已清空——發球前先移動球拍。`,
    "zh-Hans": (column) => `第 ${column} 列已清空——发球前先移动球拍。`,
    ja: (column) => `第${column}列は空です。サーブの前にパドルを動かしましょう。`,
    ko: (column) => `${column}번 열은 비었습니다. 서브하기 전에 패들을 옮기세요.`,
    es: (column) => `La columna ${column} está vacía: mueve la pala antes de sacar.`,
    "pt-BR": (column) => `A coluna ${column} está vazia — mova a raquete antes de sacar.`,
    fr: (column) => `La colonne ${column} est vide : déplacez la raquette avant de servir.`,
    de: (column) => `Spalte ${column} ist frei – bewege das Paddle vor dem Aufschlag.`,
    it: (column) => `La colonna ${column} è vuota: sposta la racchetta prima del servizio.`,
    ru: (column) => `Столбец ${column} пуст — перед подачей переместите ракетку.`,
    hi: (column) => `स्तंभ ${column} खाली है—सर्व करने से पहले पैडल चलाएँ।`,
    ar: (column) => `العمود ${column} فارغ — حرّك المضرب قبل الإرسال.`,
  };
  const BREAKOUT_MISS_COPY = {
    en: (column, shots, nextColumn, direction) => `No brick cleared — shot ${shots} used. Column ${column} is clear; next target: column ${nextColumn}. Move ${direction} before serving.`,
    "zh-Hant": (column, shots, nextColumn, direction) => `沒有清除磚塊——已使用第 ${shots} 次射擊。第 ${column} 欄已清空；下一個目標：第 ${nextColumn} 欄。發球前${direction}。`,
    "zh-Hans": (column, shots, nextColumn, direction) => `没有清除砖块——已使用第 ${shots} 次射击。第 ${column} 列已清空；下一个目标：第 ${nextColumn} 列。发球前${direction}。`,
    ja: (column, shots, nextColumn, direction) => `ブロックは消えませんでした（${shots}ショット）。${column}列は空です。次の目標は${nextColumn}列。サーブ前に${direction}へ移動しましょう。`,
    ko: (column, shots, nextColumn, direction) => `${shots}번째 서브에서 벽돌을 깨지 못했습니다. ${column}번 열이 비었습니다. 다음 목표는 ${nextColumn}번 열입니다. 서브 전에 ${direction}으로 이동하세요.`,
    es: (column, shots, nextColumn, direction) => `No rompiste ningún ladrillo: tiro ${shots}. La columna ${column} está vacía; próximo objetivo: columna ${nextColumn}. Muévete ${direction} antes de sacar.`,
    "pt-BR": (column, shots, nextColumn, direction) => `Nenhum bloco foi quebrado — tiro ${shots}. A coluna ${column} está vazia; próximo alvo: coluna ${nextColumn}. Mova para ${direction} antes de sacar.`,
    fr: (column, shots, nextColumn, direction) => `Aucune brique cassée — tir ${shots}. La colonne ${column} est vide ; prochaine cible : colonne ${nextColumn}. Déplacez-vous ${direction} avant de servir.`,
    de: (column, shots, nextColumn, direction) => `Kein Stein getroffen – Schuss ${shots}. Spalte ${column} ist frei; nächstes Ziel: Spalte ${nextColumn}. Bewege dich vor dem Aufschlag nach ${direction}.`,
    it: (column, shots, nextColumn, direction) => `Nessun mattone colpito: tiro ${shots}. La colonna ${column} è vuota; prossimo bersaglio: colonna ${nextColumn}. Spostati a ${direction} prima del servizio.`,
    ru: (column, shots, nextColumn, direction) => `Блок не разбит — удар ${shots}. Столбец ${column} пуст; следующая цель — столбец ${nextColumn}. Перед подачей двигайтесь ${direction}.`,
    hi: (column, shots, nextColumn, direction) => `कोई ईंट नहीं टूटी—शॉट ${shots}। स्तंभ ${column} खाली है; अगला लक्ष्य स्तंभ ${nextColumn} है। सर्व से पहले ${direction} जाएँ।`,
    ar: (column, shots, nextColumn, direction) => `لم تُحطّم أي لبنة — التسديدة ${shots}. العمود ${column} فارغ؛ الهدف التالي هو العمود ${nextColumn}. تحرّك نحو ${direction} قبل الإرسال.`,
  };
  const BREAKOUT_ROUTE_COPY = {
    en: (column, nextColumn, direction) => `Column ${column} is clear — next target: column ${nextColumn}. Move ${direction} before serving.`,
    "zh-Hant": (column, nextColumn, direction) => `第 ${column} 欄已清空——下一個目標是第 ${nextColumn} 欄。發球前向${direction}移動。`,
    "zh-Hans": (column, nextColumn, direction) => `第 ${column} 列已清空——下一个目标是第 ${nextColumn} 列。发球前向${direction}移动。`,
    ja: (column, nextColumn, direction) => `第${column}列は空です。次の目標は第${nextColumn}列。サーブ前に${direction}へ移動しましょう。`,
    ko: (column, nextColumn, direction) => `${column}번 열이 비었습니다. 다음 목표는 ${nextColumn}번 열입니다. 서브 전에 ${direction}으로 이동하세요.`,
    es: (column, nextColumn, direction) => `La columna ${column} está vacía: el siguiente objetivo es la columna ${nextColumn}. Muévete ${direction} antes de sacar.`,
    "pt-BR": (column, nextColumn, direction) => `A coluna ${column} está vazia — o próximo alvo é a coluna ${nextColumn}. Mova para ${direction} antes de sacar.`,
    fr: (column, nextColumn, direction) => `La colonne ${column} est vide : la prochaine cible est la colonne ${nextColumn}. Déplacez-vous ${direction} avant de servir.`,
    de: (column, nextColumn, direction) => `Spalte ${column} ist frei – nächstes Ziel: Spalte ${nextColumn}. Bewege dich vor dem Aufschlag nach ${direction}.`,
    it: (column, nextColumn, direction) => `La colonna ${column} è vuota: il prossimo bersaglio è la colonna ${nextColumn}. Spostati a ${direction} prima del servizio.`,
    ru: (column, nextColumn, direction) => `Столбец ${column} пуст — следующая цель: столбец ${nextColumn}. Перед подачей двигайтесь ${direction}.`,
    hi: (column, nextColumn, direction) => `स्तंभ ${column} खाली है—अगला लक्ष्य स्तंभ ${nextColumn} है। सर्व से पहले ${direction} जाएँ।`,
    ar: (column, nextColumn, direction) => `العمود ${column} فارغ — الهدف التالي هو العمود ${nextColumn}. تحرّك نحو ${direction} قبل الإرسال.`,
  };
  const BREAKOUT_RESULT_GOAL_COPY = {
    en: (stage, bricks, shots) => shots > bricks ? `Stage ${stage} cleared. You used ${shots} shots. Rematch goal: clear all ${bricks} bricks in ${shots - 1} shots or fewer.` : `Stage ${stage} cleared. You used ${shots} shots. Rematch goal: clear all ${bricks} bricks in ${shots} shots or fewer.`,
    "zh-Hant": (stage, bricks, shots) => shots > bricks ? `第 ${stage} 關完成。本局用了 ${shots} 次射擊。再玩目標：用不超過 ${shots - 1} 次射擊清除全部 ${bricks} 塊磚。` : `第 ${stage} 關完成。本局用了 ${shots} 次射擊。再玩目標：用不超過 ${shots} 次射擊清除全部 ${bricks} 塊磚。`,
    "zh-Hans": (stage, bricks, shots) => shots > bricks ? `第 ${stage} 关完成。本局用了 ${shots} 次射击。重玩目标：用不超过 ${shots - 1} 次射击清除全部 ${bricks} 块砖。` : `第 ${stage} 关完成。本局用了 ${shots} 次射击。重玩目标：用不超过 ${shots} 次射击清除全部 ${bricks} 块砖。`,
    ja: (stage, bricks, shots) => shots > bricks ? `ステージ${stage}をクリア。${shots}ショットでした。リプレイ目標：${shots - 1}ショット以内で${bricks}個すべてを消しましょう。` : `ステージ${stage}をクリア。${shots}ショットでした。リプレイ目標：${shots}ショット以内で${bricks}個すべてを消しましょう。`,
    ko: (stage, bricks, shots) => shots > bricks ? `${stage} 스테이지 클리어. ${shots}샷을 사용했습니다. 다시 플레이 목표: ${shots - 1}샷 이하로 벽돌 ${bricks}개를 모두 깨세요.` : `${stage} 스테이지 클리어. ${shots}샷을 사용했습니다. 다시 플레이 목표: ${shots}샷 이하로 벽돌 ${bricks}개를 모두 깨세요.`,
    es: (stage, bricks, shots) => shots > bricks ? `Fase ${stage} superada. Usaste ${shots} tiros. Meta de revancha: rompe los ${bricks} ladrillos en ${shots - 1} tiros o menos.` : `Fase ${stage} superada. Usaste ${shots} tiros. Meta de revancha: rompe los ${bricks} ladrillos en ${shots} tiros o menos.`,
    "pt-BR": (stage, bricks, shots) => shots > bricks ? `Fase ${stage} concluída. Você usou ${shots} tiros. Meta da revanche: quebre os ${bricks} blocos com ${shots - 1} tiros ou menos.` : `Fase ${stage} concluída. Você usou ${shots} tiros. Meta da revanche: quebre os ${bricks} blocos com ${shots} tiros ou menos.`,
    fr: (stage, bricks, shots) => shots > bricks ? `Stage ${stage} réussi. Vous avez utilisé ${shots} tirs. Objectif de revanche : cassez les ${bricks} briques en ${shots - 1} tirs ou moins.` : `Stage ${stage} réussi. Vous avez utilisé ${shots} tirs. Objectif de revanche : cassez les ${bricks} briques en ${shots} tirs ou moins.`,
    de: (stage, bricks, shots) => shots > bricks ? `Stufe ${stage} geschafft. Du hast ${shots} Schüsse gebraucht. Rematch-Ziel: Zerstöre alle ${bricks} Steine mit höchstens ${shots - 1} Schüssen.` : `Stufe ${stage} geschafft. Du hast ${shots} Schüsse gebraucht. Rematch-Ziel: Zerstöre alle ${bricks} Steine mit höchstens ${shots} Schüssen.`,
    it: (stage, bricks, shots) => shots > bricks ? `Livello ${stage} completato. Hai usato ${shots} tiri. Obiettivo rivincita: rompi tutti i ${bricks} mattoni in ${shots - 1} tiri o meno.` : `Livello ${stage} completato. Hai usato ${shots} tiri. Obiettivo rivincita: rompi tutti i ${bricks} mattoni in ${shots} tiri o meno.`,
    ru: (stage, bricks, shots) => shots > bricks ? `Этап ${stage} пройден. Вы использовали ${shots} выстрелов. Цель реванша: разбейте все ${bricks} блоков за ${shots - 1} выстрелов или меньше.` : `Этап ${stage} пройден. Вы использовали ${shots} выстрелов. Цель реванша: разбейте все ${bricks} блоков за ${shots} выстрелов или меньше.`,
    hi: (stage, bricks, shots) => shots > bricks ? `चरण ${stage} पूरा। आपने ${shots} शॉट लगाए। दोबारा खेलने का लक्ष्य: ${bricks} ईंटें ${shots - 1} या कम शॉट में तोड़ें।` : `चरण ${stage} पूरा। आपने ${shots} शॉट लगाए। दोबारा खेलने का लक्ष्य: ${bricks} ईंटें ${shots} या कम शॉट में तोड़ें।`,
    ar: (stage, bricks, shots) => shots > bricks ? `اكتملت المرحلة ${stage}. استخدمت ${shots} تسديدة. هدف الإعادة: حطّم كل اللبنات وعددها ${bricks} في ${shots - 1} تسديدة أو أقل.` : `اكتملت المرحلة ${stage}. استخدمت ${shots} تسديدة. هدف الإعادة: حطّم كل اللبنات وعددها ${bricks} في ${shots} تسديدة أو أقل.`,
  };
  const breakoutResultGoalCopy = (locale, shots, stage = 1, brickCount = null) => {
    const renderedBrickCount = brickCount || document.querySelector("#board .brick-board")?.dataset.brickCount;
    const safeBricks = Math.max(1, Number(renderedBrickCount) || 12);
    const safeShots = Math.max(safeBricks, Number(shots) || safeBricks);
    return (BREAKOUT_RESULT_GOAL_COPY[locale] || BREAKOUT_RESULT_GOAL_COPY.en)(Math.max(1, Number(stage) || 1), safeBricks, safeShots);
  };
  const TETRIS_RESULT_TARGET_COPY = {
    en: (moves) => moves > 8 ? `Next-round mastery target: clear 4 lines in ${moves - 1} moves or fewer.` : "Next-round mastery target: repeat this clean 8-move sprint.",
    "zh-Hant": (moves) => moves > 8 ? `本局用了 ${moves} 步。下一局精進目標：用不超過 ${moves - 1} 步消除 4 行。` : "本局用 8 步完成。下一局精進目標：再次完成這場乾淨的 8 步短局。",
    "zh-Hans": (moves) => moves > 8 ? `本局用了 ${moves} 步。下一局精进目标：用不超过 ${moves - 1} 步消除 4 行。` : "本局用 8 步完成。下一局精进目标：再次完成这场干净的 8 步短局。",
    ja: (moves) => moves > 8 ? `${moves}手でした。次のマスタリー目標：4行を${moves - 1}手以内で消しましょう。` : "8手で完了。次のマスタリー目標：このクリーンな8手スプリントを再現しましょう。",
    ko: (moves) => moves > 8 ? `${moves}수를 사용했습니다. 다음 숙련 목표: ${moves - 1}수 이하로 4줄을 지우세요.` : "8수로 완료했습니다. 다음 숙련 목표: 이 깔끔한 8수 스프린트를 재현하세요.",
    es: (moves) => moves > 8 ? `Usaste ${moves} movimientos. Meta de dominio: elimina 4 líneas en ${moves - 1} movimientos o menos.` : "Completaste 8 movimientos. Meta de dominio: repite este sprint limpio de 8 movimientos.",
    "pt-BR": (moves) => moves > 8 ? `Você usou ${moves} movimentos. Meta de domínio: limpe 4 linhas em ${moves - 1} movimentos ou menos.` : "Você concluiu em 8 movimentos. Meta de domínio: repita este sprint limpo de 8 movimentos.",
    fr: (moves) => moves > 8 ? `Vous avez utilisé ${moves} coups. Objectif de maîtrise : effacez 4 lignes en ${moves - 1} coups ou moins.` : "Vous avez terminé en 8 coups. Objectif de maîtrise : reproduisez ce sprint propre de 8 coups.",
    de: (moves) => moves > 8 ? `Du hast ${moves} Züge gebraucht. Meisterziel: Lösche 4 Reihen in höchstens ${moves - 1} Zügen.` : "Du hast 8 Züge gebraucht. Meisterziel: Wiederhole diesen sauberen 8-Züge-Sprint.",
    it: (moves) => moves > 8 ? `Hai usato ${moves} mosse. Obiettivo di maestria: elimina 4 righe in ${moves - 1} mosse o meno.` : "Hai completato 8 mosse. Obiettivo di maestria: ripeti questo sprint pulito di 8 mosse.",
    ru: (moves) => moves > 8 ? `Вы использовали ${moves} ходов. Цель мастерства: очистите 4 линии за ${moves - 1} ходов или меньше.` : "Вы завершили за 8 ходов. Цель мастерства: повторите этот чистый спринт из 8 ходов.",
    hi: (moves) => moves > 8 ? `आपने ${moves} चालें चलीं। महारत लक्ष्य: 4 पंक्तियाँ ${moves - 1} या कम चालों में साफ़ करें।` : "आपने 8 चालों में पूरा किया। महारत लक्ष्य: इस साफ़ 8-चाल वाले स्प्रिंट को दोहराएँ।",
    ar: (moves) => moves > 8 ? `استخدمت ${moves} نقلة. هدف الإتقان التالي: امسح 4 صفوف في ${moves - 1} نقلة أو أقل.` : "اكتملت الجولة في 8 نقلات. هدف الإتقان التالي: كرّر هذه الجولة النظيفة من 8 نقلات.",
  };
  const tetrisResultTargetCopy = (locale, moves) => (TETRIS_RESULT_TARGET_COPY[locale] || TETRIS_RESULT_TARGET_COPY.en)(Math.max(8, Number(moves) || 8));

  const TIC_CELL_COPY = {
    en: { row: "Row", column: "column", empty: "empty", winning: "winning line" },
    "zh-Hant": { row: "列", column: "欄", empty: "空白", winning: "勝利連線" },
    "zh-Hans": { row: "行", column: "列", empty: "空白", winning: "获胜连线" },
    ja: { row: "行", column: "列", empty: "空き", winning: "勝利ライン" },
    ko: { row: "행", column: "열", empty: "비어 있음", winning: "승리 줄" },
    es: { row: "Fila", column: "columna", empty: "vacía", winning: "línea ganadora" },
    "pt-BR": { row: "Linha", column: "coluna", empty: "vazia", winning: "linha vencedora" },
    fr: { row: "Ligne", column: "colonne", empty: "vide", winning: "ligne gagnante" },
    de: { row: "Reihe", column: "Spalte", empty: "leer", winning: "Gewinnlinie" },
    it: { row: "Riga", column: "colonna", empty: "vuota", winning: "linea vincente" },
    ru: { row: "Строка", column: "столбец", empty: "пусто", winning: "победная линия" },
    hi: { row: "पंक्ति", column: "स्तंभ", empty: "खाली", winning: "विजयी पंक्ति" },
    ar: { row: "الصف", column: "العمود", empty: "فارغة", winning: "خط الفوز" },
  };

  const CHESS_CELL_COPY = {
    en: { row: "Row", column: "column", empty: "empty square", blackRook: "black rook", blackPawn: "black pawn", blackKing: "black king", whitePawn: "white pawn", whiteKing: "white king", target: "target square" },
    "zh-Hant": { row: "第", column: "欄", empty: "空白格", blackRook: "黑車", blackPawn: "黑兵", blackKing: "黑王", whitePawn: "白兵", whiteKing: "白王", target: "目前目標格" },
    "zh-Hans": { row: "第", column: "列", empty: "空白格", blackRook: "黑车", blackPawn: "黑兵", blackKing: "黑王", whitePawn: "白兵", whiteKing: "白王", target: "当前目标格" },
    ja: { row: "行", column: "列", empty: "空きマス", blackRook: "黒いルーク", blackPawn: "黒いポーン", blackKing: "黒いキング", whitePawn: "白いポーン", whiteKing: "白いキング", target: "現在の目標マス" },
    ko: { row: "행", column: "열", empty: "빈 칸", blackRook: "검은 룩", blackPawn: "검은 폰", blackKing: "검은 킹", whitePawn: "흰 폰", whiteKing: "흰 킹", target: "현재 목표 칸" },
    es: { row: "Fila", column: "columna", empty: "casilla vacía", blackRook: "torre negra", blackPawn: "peón negro", blackKing: "rey negro", whitePawn: "peón blanco", whiteKing: "rey blanco", target: "casilla objetivo" },
    "pt-BR": { row: "Linha", column: "coluna", empty: "casa vazia", blackRook: "torre preta", blackPawn: "peão preto", blackKing: "rei preto", whitePawn: "peão branco", whiteKing: "rei branco", target: "casa-alvo" },
    fr: { row: "Ligne", column: "colonne", empty: "case vide", blackRook: "tour noire", blackPawn: "pion noir", blackKing: "roi noir", whitePawn: "pion blanc", whiteKing: "roi blanc", target: "case cible" },
    de: { row: "Reihe", column: "Spalte", empty: "leeres Feld", blackRook: "schwarzer Turm", blackPawn: "schwarzer Bauer", blackKing: "schwarzer König", whitePawn: "weißer Bauer", whiteKing: "weißer König", target: "Zielfeld" },
    it: { row: "Riga", column: "colonna", empty: "casella vuota", blackRook: "torre nera", blackPawn: "pedone nero", blackKing: "re nero", whitePawn: "pedone bianco", whiteKing: "re bianco", target: "casella obiettivo" },
    ru: { row: "Строка", column: "столбец", empty: "пустая клетка", blackRook: "чёрная ладья", blackPawn: "чёрная пешка", blackKing: "чёрный король", whitePawn: "белая пешка", whiteKing: "белый король", target: "целевая клетка" },
    hi: { row: "पंक्ति", column: "स्तंभ", empty: "खाना खाली है", blackRook: "काला रुख", blackPawn: "काला प्यादा", blackKing: "काला राजा", whitePawn: "सफेद प्यादा", whiteKing: "सफेद राजा", target: "लक्षित खाना" },
    ar: { row: "الصف", column: "العمود", empty: "مربع فارغ", blackRook: "رخ أسود", blackPawn: "بيدق أسود", blackKing: "ملك أسود", whitePawn: "بيدق أبيض", whiteKing: "ملك أبيض", target: "مربع الهدف" },
  };

  const CHESS_PIECE_LABELS = { "♜": "blackRook", "♟": "blackPawn", "♚": "blackKing", "♙": "whitePawn", "♔": "whiteKing" };

  const TIC_RIVAL_REPLY_COPY = {
    en: (row, column) => `Rival O answered in row ${row}, column ${column}. Your turn.`,
    "zh-Hant": (row, column) => `對手 O 落在第 ${row} 列、第 ${column} 欄。輪到你了。`,
    "zh-Hans": (row, column) => `对手 O 落在第 ${row} 行、第 ${column} 列。轮到你了。`,
    ja: (row, column) => `相手のOが${row}行${column}列に入りました。あなたの番です。`,
    ko: (row, column) => `상대 O가 ${row}행 ${column}열에 놓였습니다. 이제 당신의 차례입니다.`,
    es: (row, column) => `El rival puso O en la fila ${row}, columna ${column}. Es tu turno.`,
    "pt-BR": (row, column) => `O rival colocou O na linha ${row}, coluna ${column}. É sua vez.`,
    fr: (row, column) => `L'adversaire a placé O à la ligne ${row}, colonne ${column}. À vous de jouer.`,
    de: (row, column) => `Der Gegner setzte O in Reihe ${row}, Spalte ${column}. Du bist dran.`,
    it: (row, column) => `L'avversario ha messo O nella riga ${row}, colonna ${column}. Tocca a te.`,
    ru: (row, column) => `Соперник поставил O в строку ${row}, столбец ${column}. Теперь ваш ход.`,
    hi: (row, column) => `प्रतिद्वंद्वी ने O को पंक्ति ${row}, स्तंभ ${column} में रखा। अब आपकी चाल है।`,
    ar: (row, column) => `وضع الخصم O في الصف ${row} والعمود ${column}. دورك الآن.`,
  };

  const TIC_OUTCOME_COPY = {
    en: { winTitle: "Three in a row!", winCopy: "You completed a line before the rival.", lossTitle: "Rival wins", lossCopy: "The rival completed a line first. Replay and block the threat.", drawTitle: "Draw", drawCopy: "The board is full with no winning line. Replay to try a new route." },
    "zh-Hant": { winTitle: "三格連線！", winCopy: "你在對手之前完成了連線。", lossTitle: "對手獲勝", lossCopy: "對手先完成連線。再玩一次並及早封鎖威脅。", drawTitle: "平手", drawCopy: "棋盤已滿，雙方都沒有連線。再玩一次嘗試新路線。" },
    "zh-Hans": { winTitle: "三格连线！", winCopy: "你在对手之前完成了连线。", lossTitle: "对手获胜", lossCopy: "对手先完成连线。再玩一次并及时封锁威胁。", drawTitle: "平局", drawCopy: "棋盘已满，双方都没有连线。再玩一次尝试新路线。" },
    ja: { winTitle: "3つ並びました！", winCopy: "相手より先にラインを完成させました。", lossTitle: "相手の勝ち", lossCopy: "相手が先にラインを完成させました。もう一度、脅威を早めに防ぎましょう。", drawTitle: "引き分け", drawCopy: "勝利ラインがないまま盤面が埋まりました。別の手順でもう一度挑戦しましょう。" },
    ko: { winTitle: "세 칸 완성!", winCopy: "상대보다 먼저 한 줄을 완성했습니다.", lossTitle: "상대 승리", lossCopy: "상대가 먼저 한 줄을 완성했습니다. 다시 플레이해 위협을 미리 막아 보세요.", drawTitle: "무승부", drawCopy: "승리 줄 없이 보드가 가득 찼습니다. 다른 수로 다시 도전하세요." },
    es: { winTitle: "¡Tres en raya!", winCopy: "Completaste una línea antes que el rival.", lossTitle: "Gana el rival", lossCopy: "El rival completó una línea primero. Repite y bloquea la amenaza.", drawTitle: "Empate", drawCopy: "El tablero está lleno y no hay línea ganadora. Repite con otra ruta." },
    "pt-BR": { winTitle: "Três em linha!", winCopy: "Você completou uma linha antes do rival.", lossTitle: "O rival venceu", lossCopy: "O rival completou uma linha primeiro. Jogue de novo e bloqueie a ameaça.", drawTitle: "Empate", drawCopy: "O tabuleiro está cheio e ninguém formou uma linha. Tente outra rota." },
    fr: { winTitle: "Trois alignés !", winCopy: "Vous avez complété une ligne avant l’adversaire.", lossTitle: "L’adversaire gagne", lossCopy: "L’adversaire a complété une ligne en premier. Rejouez et bloquez la menace.", drawTitle: "Match nul", drawCopy: "La grille est pleine sans ligne gagnante. Rejouez avec une autre approche." },
    de: { winTitle: "Drei in einer Reihe!", winCopy: "Du hast vor dem Gegner eine Reihe vervollständigt.", lossTitle: "Der Gegner gewinnt", lossCopy: "Der Gegner hatte zuerst eine Reihe. Spiele erneut und blockiere die Gefahr.", drawTitle: "Unentschieden", drawCopy: "Das Feld ist voll, ohne Gewinnreihe. Versuche beim nächsten Spiel einen anderen Weg." },
    it: { winTitle: "Tris!", winCopy: "Hai completato una linea prima dell’avversario.", lossTitle: "Vince l’avversario", lossCopy: "L’avversario ha completato per primo una linea. Riprova e blocca la minaccia.", drawTitle: "Pareggio", drawCopy: "Il tabellone è pieno senza una linea vincente. Riprova con una strategia diversa." },
    ru: { winTitle: "Три в ряд!", winCopy: "Вы собрали линию раньше соперника.", lossTitle: "Соперник победил", lossCopy: "Соперник первым собрал линию. Сыграйте снова и заблокируйте угрозу.", drawTitle: "Ничья", drawCopy: "Поле заполнено, но победной линии нет. Попробуйте другой путь." },
    hi: { winTitle: "तीन की पंक्ति!", winCopy: "आपने प्रतिद्वंद्वी से पहले एक पंक्ति पूरी की।", lossTitle: "प्रतिद्वंद्वी जीता", lossCopy: "प्रतिद्वंद्वी ने पहले पंक्ति पूरी की। फिर खेलें और खतरे को रोकें।", drawTitle: "बराबरी", drawCopy: "बोर्ड भर गया और कोई विजयी पंक्ति नहीं बनी। नई चालों के साथ फिर खेलें।" },
    ar: { winTitle: "ثلاثة على خط واحد!", winCopy: "أكملت خطاً قبل الخصم.", lossTitle: "فاز الخصم", lossCopy: "أكمل الخصم خطاً أولاً. أعد اللعب وامنع التهديد مبكراً.", drawTitle: "تعادل", drawCopy: "امتلأت اللوحة بلا خط فائز. أعد اللعب وجرّب مساراً جديداً." },
  };

  const TIC_LINES = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6],
  ];
  const ticWinningLine = (cells, mark) => TIC_LINES.find((line) => line.every((index) => cells[index] === mark)) || [];
  const ticRivalMove = (cells) => {
    const empty = cells.map((cell, index) => cell ? -1 : index).filter((index) => index >= 0);
    const completesLine = (mark, index) => {
      const candidate = [...cells];
      candidate[index] = mark;
      return ticWinningLine(candidate, mark).length === 3;
    };
    return empty.find((index) => completesLine("O", index))
      ?? empty.find((index) => completesLine("X", index))
      ?? [4, 0, 8, 2, 6, 1, 3, 5, 7].find((index) => !cells[index])
      ?? -1;
  };

  const MAHJONG_TILE_COPY = {
    en: { tile: "Tile", position: "position", open: "open", selected: "selected" },
    "zh-Hant": { tile: "麻將牌", position: "位置", open: "可選", selected: "已選取" },
    "zh-Hans": { tile: "麻将牌", position: "位置", open: "可选", selected: "已选择" },
    ja: { tile: "牌", position: "位置", open: "選択可能", selected: "選択済み" },
    ko: { tile: "타일", position: "위치", open: "선택 가능", selected: "선택됨" },
    es: { tile: "Ficha", position: "posición", open: "libre", selected: "seleccionada" },
    "pt-BR": { tile: "Peça", position: "posição", open: "livre", selected: "selecionada" },
    fr: { tile: "Tuile", position: "position", open: "libre", selected: "sélectionnée" },
    de: { tile: "Stein", position: "Position", open: "frei", selected: "ausgewählt" },
    it: { tile: "Tessera", position: "posizione", open: "libera", selected: "selezionata" },
    ru: { tile: "Плитка", position: "позиция", open: "свободна", selected: "выбрана" },
    hi: { tile: "टाइल", position: "स्थान", open: "खुली", selected: "चुनी गई" },
    ar: { tile: "بلاطة", position: "الموضع", open: "مفتوحة", selected: "محددة" },
  };
  const MAHJONG_MISMATCH_COPY = {
    en: (tile) => `These tiles do not match. ${tile} stays selected; choose its matching ${tile}.`,
    "zh-Hant": (tile) => `這兩張牌不相同。已保留 ${tile} 牌，請選擇另一張 ${tile} 牌。`,
    "zh-Hans": (tile) => `这两张牌不相同。已保留 ${tile} 牌，请选择另一张 ${tile} 牌。`,
    ja: (tile) => `この2枚は一致しません。${tile}を選択したまま、もう1枚の${tile}を選びましょう。`,
    ko: (tile) => `두 타일이 일치하지 않습니다. ${tile}을(를) 선택한 채 같은 ${tile}을(를) 고르세요.`,
    es: (tile) => `Estas fichas no coinciden. ${tile} queda seleccionada; elige otra ${tile}.`,
    "pt-BR": (tile) => `Estas peças não combinam. ${tile} continua selecionada; escolha outra ${tile}.`,
    fr: (tile) => `Ces tuiles ne correspondent pas. ${tile} reste sélectionnée ; choisissez une autre ${tile}.`,
    de: (tile) => `Diese Steine passen nicht zusammen. ${tile} bleibt ausgewählt; wähle einen weiteren ${tile}.`,
    it: (tile) => `Queste tessere non corrispondono. ${tile} resta selezionata; scegli un’altra ${tile}.`,
    ru: (tile) => `Эти плитки не совпадают. Плитка ${tile} остаётся выбранной; выберите ещё одну ${tile}.`,
    hi: (tile) => `ये टाइलें मेल नहीं खातीं। ${tile} चुनी हुई है; दूसरी ${tile} चुनें।`,
    ar: (tile) => `هاتان البلاطتان غير متطابقتين. ستبقى ${tile} محددة؛ اختر ${tile} أخرى.`,
  };

  const CATALOG = {
    tetris: { icon: "▦", type: "tetris", objective: "clearLines" }, snake: { icon: "◉", type: "snake", objective: "eatFood" }, "tic-tac-toe": { icon: "✕◯", type: "tic", objective: "tic" },
    chess: { icon: "♞", type: "chess", objective: "chess" }, checkers: { icon: "●", type: "checkers", objective: "checkers" }, "mahjong-solitaire": { icon: "🀄", type: "mahjong", objective: "mahjong" },
    wordle: { icon: "W", type: "wordle", objective: "wordle" }, hangman: { icon: "A", type: "hangman", objective: "hangman" }, breakout: { icon: "▤", type: "breakout", objective: "breakout" }, pong: { icon: "⊙", type: "pong", objective: "pong" },
  };
  const SNAKE_GRID_SIZE = 10;
  const SNAKE_TICK_MS = 360;
  const SNAKE_COPY = {
    en: { run: (n) => `Run ${n}`, goal: (n) => `Milestone: ${n} food`, nextGoal: (n) => `Next milestone: ${n} food`, collected: (n) => `Food collected: ${n}`, milestone: (n) => `Mastery milestone: ${n} food reached — +20 bonus. Next: ${n + 2} food. Keep going!` },
    "zh-Hant": { run: (n) => `第 ${n} 局`, goal: (n) => `里程碑：${n} 個食物`, nextGoal: (n) => `下一個里程碑：${n} 個食物`, collected: (n) => `已收集食物：${n}`, milestone: (n) => `掌握里程碑：已達成 ${n} 個食物，獲得 20 分獎勵。下一個目標：${n + 2} 個，繼續前進！` },
    "zh-Hans": { run: (n) => `第 ${n} 局`, goal: (n) => `里程碑：${n} 个食物`, nextGoal: (n) => `下一个里程碑：${n} 个食物`, collected: (n) => `已收集食物：${n}`, milestone: (n) => `掌握里程碑：已达成 ${n} 个食物，获得 20 分奖励。下一个目标：${n + 2} 个，继续前进！` },
    ja: { run: (n) => `ラン ${n}`, goal: (n) => `目標：食べ物 ${n} 個`, nextGoal: (n) => `次の目標：食べ物 ${n} 個`, collected: (n) => `食べ物：${n} 個`, milestone: (n) => `マスタリー目標達成：食べ物${n}個、ボーナス20点！次は${n + 2}個です。続けましょう。` },
    ko: { run: (n) => `${n}번째 런`, goal: (n) => `목표: 먹이 ${n}개`, nextGoal: (n) => `다음 목표: 먹이 ${n}개`, collected: (n) => `먹이 수집: ${n}`, milestone: (n) => `숙련 마일스톤 달성: 먹이 ${n}개, 보너스 20점! 다음 목표는 ${n + 2}개입니다. 계속하세요.` },
    es: { run: (n) => `Partida ${n}`, goal: (n) => `Meta: ${n} alimentos`, nextGoal: (n) => `Siguiente meta: ${n} alimentos`, collected: (n) => `Alimentos: ${n}`, milestone: (n) => `Hito de dominio: ${n} alimentos alcanzados. ¡+20 de bonus! Siguiente: ${n + 2}.` },
    "pt-BR": { run: (n) => `Partida ${n}`, goal: (n) => `Meta: ${n} alimentos`, nextGoal: (n) => `Próxima meta: ${n} alimentos`, collected: (n) => `Alimentos: ${n}`, milestone: (n) => `Marco de domínio: ${n} alimentos alcançados. Bônus de 20! Próxima meta: ${n + 2}. Continue!` },
    fr: { run: (n) => `Partie ${n}`, goal: (n) => `Objectif : ${n} nourritures`, nextGoal: (n) => `Prochain objectif : ${n} nourritures`, collected: (n) => `Nourritures : ${n}`, milestone: (n) => `Palier de maîtrise : ${n} nourritures atteintes. Bonus de 20 ! Prochain objectif : ${n + 2}. Continuez !` },
    de: { run: (n) => `Lauf ${n}`, goal: (n) => `Ziel: ${n} Futter`, nextGoal: (n) => `Nächstes Ziel: ${n} Futter`, collected: (n) => `Futter gesammelt: ${n}`, milestone: (n) => `Meilenstein geschafft: ${n} Futter. +20 Bonus! Nächstes Ziel: ${n + 2}. Weiter!` },
    it: { run: (n) => `Partita ${n}`, goal: (n) => `Traguardo: ${n} cibi`, nextGoal: (n) => `Prossimo traguardo: ${n} cibi`, collected: (n) => `Cibi raccolti: ${n}`, milestone: (n) => `Traguardo di maestria: ${n} cibi raggiunti. Bonus di 20! Prossimo: ${n + 2}. Continua!` },
    ru: { run: (n) => `Забег ${n}`, goal: (n) => `Цель: ${n} ед. еды`, nextGoal: (n) => `Следующая цель: ${n} ед. еды`, collected: (n) => `Еда собрана: ${n}`, milestone: (n) => `Мастерство подтверждено: ${n} ед. еды. Бонус 20! Следующая цель: ${n + 2}. Продолжайте!` },
    hi: { run: (n) => `रन ${n}`, goal: (n) => `लक्ष्य: ${n} भोजन`, nextGoal: (n) => `अगला लक्ष्य: ${n} भोजन`, collected: (n) => `भोजन एकत्र: ${n}`, milestone: (n) => `${n} भोजन का महारत लक्ष्य पूरा। 20 बोनस! अगला लक्ष्य: ${n + 2}। जारी रखें!` },
    ar: { run: (n) => `الجولة ${n}`, goal: (n) => `الهدف: ${n} طعام`, nextGoal: (n) => `الهدف التالي: ${n} طعام`, collected: (n) => `الطعام المجموع: ${n}`, milestone: (n) => `إنجاز إتقان: اكتمل جمع ${n} من الطعام. مكافأة 20! الهدف التالي: ${n + 2}. استمر!` },
  };
  const SNAKE_MODE_COPY = {
    en: { open: "Open grid", gates: "Gate grid", orbit: "Orbit grid" }, "zh-Hant": { open: "開放棋盤", gates: "星門棋盤", orbit: "軌道棋盤" }, "zh-Hans": { open: "开放棋盘", gates: "星门棋盘", orbit: "轨道棋盘" }, ja: { open: "オープングリッド", gates: "ゲートグリッド", orbit: "軌道グリッド" }, ko: { open: "열린 격자", gates: "게이트 격자", orbit: "궤도 격자" }, es: { open: "Cuadrícula abierta", gates: "Cuadrícula de portales", orbit: "Cuadrícula orbital" }, "pt-BR": { open: "Grade aberta", gates: "Grade de portais", orbit: "Grade orbital" }, fr: { open: "Grille ouverte", gates: "Grille à portails", orbit: "Grille orbitale" }, de: { open: "Offenes Raster", gates: "Tor-Raster", orbit: "Orbit-Raster" }, it: { open: "Griglia aperta", gates: "Griglia di varchi", orbit: "Griglia orbitale" }, ru: { open: "Открытая сетка", gates: "Сетка с вратами", orbit: "Орбитальная сетка" }, hi: { open: "खुली ग्रिड", gates: "गेट ग्रिड", orbit: "कक्षा ग्रिड" }, ar: { open: "شبكة مفتوحة", gates: "شبكة البوابات", orbit: "شبكة المدار" },
  };
  const SNAKE_MODE_PREVIEW = {
    en: { open: "Open grid: no obstacle cells. Choose your first direction.", gates: "Gate grid: glowing obstacle cells are forbidden route boundaries. Choose your first direction.", orbit: "Orbit grid: glowing obstacle cells are forbidden route boundaries. Choose your first direction." },
    "zh-Hant": { open: "開放棋盤：沒有障礙格。選擇第一個方向開始。", gates: "星門棋盤：發光障礙格是不可進入的路線邊界。選擇第一個方向開始。", orbit: "軌道棋盤：發光障礙格是不可進入的路線邊界。選擇第一個方向開始。" },
    "zh-Hans": { open: "开放棋盘：没有障碍格。选择第一个方向开始。", gates: "星门棋盘：发光障碍格是不可进入的路线边界。选择第一个方向开始。", orbit: "轨道棋盘：发光障碍格是不可进入的路线边界。选择第一个方向开始。" },
    ja: { open: "オープングリッド：障害物はありません。最初の方向を選んで始めます。", gates: "ゲートグリッド：光る障害物は入れないルート境界です。最初の方向を選んで始めます。", orbit: "軌道グリッド：光る障害物は入れないルート境界です。最初の方向を選んで始めます。" },
    ko: { open: "열린 격자: 장애물 칸이 없습니다. 첫 방향을 선택해 시작하세요.", gates: "게이트 격자: 빛나는 장애물 칸은 들어갈 수 없는 경로 경계입니다. 첫 방향을 선택해 시작하세요.", orbit: "궤도 격자: 빛나는 장애물 칸은 들어갈 수 없는 경로 경계입니다. 첫 방향을 선택해 시작하세요." },
    es: { open: "Cuadrícula abierta: no hay obstáculos. Elige tu primera dirección.", gates: "Cuadrícula de portales: las casillas brillantes son límites prohibidos. Elige tu primera dirección.", orbit: "Cuadrícula orbital: las casillas brillantes son límites prohibidos. Elige tu primera dirección." },
    "pt-BR": { open: "Grade aberta: não há obstáculos. Escolha sua primeira direção.", gates: "Grade de portais: as casas brilhantes são limites proibidos. Escolha sua primeira direção.", orbit: "Grade orbital: as casas brilhantes são limites proibidos. Escolha sua primeira direção." },
    fr: { open: "Grille ouverte : aucune case obstacle. Choisissez votre première direction.", gates: "Grille à portails : les cases lumineuses sont des limites interdites. Choisissez votre première direction.", orbit: "Grille orbitale : les cases lumineuses sont des limites interdites. Choisissez votre première direction." },
    de: { open: "Offenes Raster: keine Hinderniszellen. Wähle deine erste Richtung.", gates: "Tor-Raster: Leuchtende Hinderniszellen sind verbotene Routengrenzen. Wähle deine erste Richtung.", orbit: "Orbit-Raster: Leuchtende Hinderniszellen sind verbotene Routengrenzen. Wähle deine erste Richtung." },
    it: { open: "Griglia aperta: nessuna cella ostacolo. Scegli la prima direzione.", gates: "Griglia di varchi: le celle luminose sono confini vietati. Scegli la prima direzione.", orbit: "Griglia orbitale: le celle luminose sono confini vietati. Scegli la prima direzione." },
    ru: { open: "Открытая сетка: препятствий нет. Выберите первое направление.", gates: "Сетка с вратами: светящиеся клетки — запретные границы маршрута. Выберите первое направление.", orbit: "Орбитальная сетка: светящиеся клетки — запретные границы маршрута. Выберите первое направление." },
    hi: { open: "खुली ग्रिड: कोई बाधा वाले खाने नहीं हैं। पहली दिशा चुनें।", gates: "गेट ग्रिड: चमकते बाधा वाले खाने मार्ग की निषिद्ध सीमा हैं। पहली दिशा चुनें।", orbit: "कक्षा ग्रिड: चमकते बाधा वाले खाने मार्ग की निषिद्ध सीमा हैं। पहली दिशा चुनें।" },
    ar: { open: "شبكة مفتوحة: لا توجد خلايا عوائق. اختر اتجاهك الأول.", gates: "شبكة البوابات: خلايا العوائق المضيئة حدود مسار ممنوعة. اختر اتجاهك الأول.", orbit: "شبكة المدار: خلايا العوائق المضيئة حدود مسار ممنوعة. اختر اتجاهك الأول." },
  };
  const SNAKE_DELTAS = { left: [-1, 0], right: [1, 0], up: [0, -1], down: [0, 1] };
  const SNAKE_OPPOSITE = { left: "right", right: "left", up: "down", down: "up" };
  const snakeTrailForDirection = (direction) => {
    const [dx, dy] = SNAKE_DELTAS[direction] || SNAKE_DELTAS.up;
    const head = Math.floor(SNAKE_GRID_SIZE / 2) * SNAKE_GRID_SIZE + Math.floor(SNAKE_GRID_SIZE / 2);
    return [0, 1, 2].map((step) => head - (dx * step) - (dy * SNAKE_GRID_SIZE * step));
  };
  const SNAKE_INSTRUCTION = {
    en: "Choose a direction, steer to food, wrap at the edges, and avoid your tail and obstacles.",
    "zh-Hant": "點擊棋盤或選擇方向開始，再轉向吃食物，從邊界穿到對面並避開自己的身體與障礙格。",
    "zh-Hans": "点击棋盘或选择方向开始，再转向吃食物，从边界穿到对面并避开自己的身体与障碍格。",
    ja: "盤面をタップするか方向を選んで開始し、食べ物へ曲がり、端から反対側へ回って体と障害物を避けましょう。",
    ko: "보드를 탭하거나 방향을 선택해 시작한 뒤 먹이를 향해 틀고, 가장자리에서 반대편으로 넘어가며 몸과 장애물 칸을 피하세요.",
    es: "Toca el tablero o elige una dirección para empezar; luego ve hacia la comida, cruza los bordes y evita tu cola y las casillas de obstáculo.",
    "pt-BR": "Toque no tabuleiro ou escolha uma direção para começar; depois vá à comida, atravesse as bordas e evite sua cauda e as casas de obstáculo.",
    fr: "Touchez le plateau ou choisissez une direction pour commencer, puis visez la nourriture, traversez les bords et évitez votre queue et les cases obstacles.",
    de: "Tippe auf das Spielfeld oder wähle eine Richtung zum Start; lenke dann zum Futter, wechsle über den Rand auf die andere Seite und meide Schwanz und Hinderniszellen.",
    it: "Tocca la griglia o scegli una direzione per iniziare; poi guida il serpente al cibo, attraversa i bordi ed evita coda e celle ostacolo.",
    ru: "Нажмите на поле или выберите направление, чтобы начать; затем ведите змейку к еде, переходите через край на противоположную сторону и избегайте хвоста и препятствий.",
    hi: "शुरू करने के लिए बोर्ड पर टैप करें या दिशा चुनें; फिर भोजन की ओर मुड़ें, किनारे से दूसरी ओर निकलें और पूँछ व बाधा वाले खाने से बचें।",
    ar: "اضغط على اللوحة أو اختر اتجاهاً للبدء، ثم وجّه الثعبان إلى الطعام واعبر الحواف لتظهر في الجهة المقابلة وتجنب ذيله وخلايا العوائق.",
  };
  const SNAKE_READY = {
    en: "Tap the board or choose a direction to start.",
    "zh-Hant": "點擊棋盤或選擇方向開始。",
    "zh-Hans": "点击棋盘或选择方向开始。",
    ja: "盤面をタップするか方向を選んで開始します。",
    ko: "보드를 탭하거나 방향을 선택해 시작하세요.",
    es: "Toca el tablero o elige una dirección para empezar.",
    "pt-BR": "Toque no tabuleiro ou escolha uma direção para começar.",
    fr: "Touchez le plateau ou choisissez une direction pour commencer.",
    de: "Tippe auf das Spielfeld oder wähle eine Richtung zum Start.",
    it: "Tocca la griglia o scegli una direzione per iniziare.",
    ru: "Нажмите на поле или выберите направление, чтобы начать.",
    hi: "शुरू करने के लिए बोर्ड पर टैप करें या दिशा चुनें।",
    ar: "اضغط على اللوحة أو اختر اتجاهاً للبدء.",
  };
  const SNAKE_OBSTACLE_CUE = {
    en: "Obstacle cells mark the route boundary. Do not enter the glowing cells.",
    "zh-Hant": "障礙格是路線邊界，請勿進入發光格。",
    "zh-Hans": "障碍格是路线边界，请勿进入发光格。",
    ja: "障害物のマスはルートの境界です。光るマスには入らないでください。",
    ko: "장애물 칸은 경로의 경계입니다. 빛나는 칸에 들어가지 마세요.",
    es: "Las casillas de obstáculo marcan el límite de la ruta. No entres en las casillas brillantes.",
    "pt-BR": "As casas de obstáculo marcam o limite da rota. Não entre nas casas brilhantes.",
    fr: "Les cases obstacles marquent la limite du parcours. N’entrez pas dans les cases lumineuses.",
    de: "Hinderniszellen markieren die Routengrenze. Betritt die leuchtenden Zellen nicht.",
    it: "Le celle ostacolo segnano il confine del percorso. Non entrare nelle celle luminose.",
    ru: "Клетки-препятствия обозначают границу маршрута. Не заходите на светящиеся клетки.",
    hi: "बाधा वाले खाने मार्ग की सीमा बताते हैं। चमकते खानों में प्रवेश न करें।",
    ar: "تحدد خلايا العوائق حدود المسار. لا تدخل الخلايا المضيئة.",
  };
  const SNAKE_ROUTE_CUE = {
    en: { status: "New food appeared — plan your first turn.", cell: "New food target — plan your first turn." },
    "zh-Hant": { status: "新食物已出現：先規劃第一個轉向。", cell: "新食物目標：先規劃第一個轉向。" },
    "zh-Hans": { status: "新食物已出现：先规划第一个转向。", cell: "新食物目标：先规划第一个转向。" },
    ja: { status: "新しい食べ物が出ました。最初の曲がり方を考えましょう。", cell: "新しい食べ物です。最初の曲がり方を考えましょう。" },
    ko: { status: "새 먹이가 나타났습니다. 첫 번째 방향 전환을 계획하세요.", cell: "새 먹이 목표입니다. 첫 번째 방향 전환을 계획하세요." },
    es: { status: "Apareció comida nueva: planifica tu primer giro.", cell: "Nuevo objetivo de comida: planifica tu primer giro." },
    "pt-BR": { status: "Uma nova comida apareceu: planeje sua primeira curva.", cell: "Novo alvo de comida: planeje sua primeira curva." },
    fr: { status: "Une nouvelle nourriture apparaît : prévoyez votre premier virage.", cell: "Nouvelle cible : prévoyez votre premier virage." },
    de: { status: "Neues Futter ist da – plane deinen ersten Richtungswechsel.", cell: "Neues Futterziel – plane deinen ersten Richtungswechsel." },
    it: { status: "È comparso un nuovo cibo: pianifica la prima curva.", cell: "Nuovo obiettivo: pianifica la prima curva." },
    ru: { status: "Появилась новая еда — спланируйте первый поворот.", cell: "Новая цель — спланируйте первый поворот." },
    hi: { status: "नया भोजन दिखाई दिया है—पहली दिशा बदलने की योजना बनाएँ।", cell: "नया भोजन लक्ष्य—पहली दिशा बदलने की योजना बनाएँ।" },
    ar: { status: "ظهر طعام جديد — خطط لمنعطفك الأول.", cell: "هدف طعام جديد — خطط لمنعطفك الأول." },
  };
  // WP_SNAKE_TEXT_GROWTH_140_START
  const SNAKE_TEXT_GROWTH_140 = {"en":{"description":"Steer a growing snake across a grid, collect food, and plan around your trail and the Gate or Orbit obstacles. The edges wrap, and each run keeps going until a collision.","tagline":"Collect food, leave room to turn, and route around visible obstacles."},"zh-Hant":{"description":"在格線上引導逐漸變長的蛇收集食物，並繞開蛇身與 Gate、Orbit 障礙。棋盤邊緣會接到對側；撞上障礙或自身軌跡才會結束本局。","tagline":"收集食物、預留轉彎空間，並繞過看得見的障礙。"},"zh-Hans":{"description":"在格线上引导逐渐变长的蛇收集食物，并绕开蛇身与 Gate、Orbit 障碍。棋盘边缘会接到对侧；撞上障碍或自身轨迹才会结束本局。","tagline":"收集食物、预留转弯空间，并绕过看得见的障碍。"},"ja":{"description":"グリッドで成長するヘビを動かして餌を集め、体とGate／Orbitの障害マスを避けます。盤面の端は反対側につながり、障害マスか自分の体に当たるとランが終了します。","tagline":"餌を集め、曲がる余地を残し、見える障害を避けましょう。"},"ko":{"description":"격자에서 자라나는 뱀을 조종해 먹이를 모으고 몸통과 Gate·Orbit 장애물을 피하세요. 보드 가장자리는 반대편으로 이어지며, 장애물이나 자신의 몸에 닿으면 런이 끝납니다.","tagline":"먹이를 모으고 회전 공간을 남겨 보이는 장애물을 피하세요."},"es":{"description":"Guía una serpiente que crece por una cuadrícula, recoge comida y evita su rastro y los obstáculos de Gate u Orbit. Los bordes conectan con el lado opuesto; una colisión termina la partida.","tagline":"Recoge comida, deja espacio para girar y rodea los obstáculos visibles."},"pt-BR":{"description":"Guie uma cobra que cresce pela grade, colete comida e evite o próprio rastro e os obstáculos de Gate ou Orbit. As bordas levam ao lado oposto; uma colisão encerra a partida.","tagline":"Colete comida, deixe espaço para virar e desvie dos obstáculos visíveis."},"fr":{"description":"Guide un serpent qui grandit sur une grille, ramasse la nourriture et évite sa trace ainsi que les obstacles Gate ou Orbit. Les bords rejoignent le côté opposé ; une collision termine la partie.","tagline":"Ramasse la nourriture, garde de la place pour tourner et évite les obstacles visibles."},"de":{"description":"Steuere eine wachsende Schlange über ein Raster, sammle Futter und weiche der eigenen Spur sowie Hindernissen in Gate oder Orbit aus. Die Ränder führen zur Gegenseite; eine Kollision beendet den Lauf.","tagline":"Sammle Futter, lass Platz zum Abbiegen und umfahre sichtbare Hindernisse."},"it":{"description":"Guida un serpente che cresce sulla griglia, raccogli cibo ed evita la scia e gli ostacoli delle modalità Gate e Orbit. I bordi portano al lato opposto; una collisione termina la partita.","tagline":"Raccogli cibo, lascia spazio per svoltare ed evita gli ostacoli visibili."},"ru":{"description":"Веди растущую змейку по сетке, собирай еду и обходи свой след и препятствия режимов Gate и Orbit. Края поля ведут на противоположную сторону; столкновение завершает забег.","tagline":"Собирай еду, оставляй место для поворота и объезжай видимые препятствия."},"hi":{"description":"ग्रिड पर बढ़ते साँप को चलाएँ, भोजन लें और अपनी पूँछ तथा Gate या Orbit की बाधाओं से बचें। किनारे दूसरी ओर जुड़ते हैं; बाधा या अपने शरीर से टकराने पर रन समाप्त होता है।","tagline":"भोजन लें, मोड़ने की जगह छोड़ें और दिखने वाली बाधाओं से बचें।"},"ar":{"description":"وجّه ثعباناً يزداد طولاً على شبكة، واجمع الطعام وتجنّب مسارك وعوائق Gate أو Orbit. تصل الحواف بالجهة المقابلة؛ وتنتهي الجولة عند الاصطدام بعائق أو بالجسم.","tagline":"اجمع الطعام واترك مساحة للانعطاف وتجاوز العوائق الظاهرة."}};
  // WP_SNAKE_TEXT_GROWTH_140_END
  const SNAKE_SHELL_COPY = {
    en: { tagline: "Collect food, leave room to turn, and route around visible obstacles.", battleBack: "Back to main", mainBack: "Back to WeightPlay", leaveTitle: "Leave this run?", leaveText: "Leaving ends the current run. Your saved Best score stays on this device.", continueRun: "Continue playing", returnMain: "Return to Main" },
    "zh-Hant": { tagline: "收集食物、預留轉彎空間，並繞過看得見的障礙。", battleBack: "返回主頁", mainBack: "返回 WeightPlay", leaveTitle: "要離開這場遊戲嗎？", leaveText: "離開後會結束目前這一局；此裝置已保存的最佳分數會保留。", continueRun: "繼續遊玩", returnMain: "返回主頁" },
    "zh-Hans": { tagline: "收集食物、预留转弯空间，并绕过看得见的障碍。", battleBack: "返回主页", mainBack: "返回 WeightPlay", leaveTitle: "要离开这场游戏吗？", leaveText: "离开后会结束当前这一局；此设备已保存的最佳分数会保留。", continueRun: "继续游戏", returnMain: "返回主页" },
    ja: { tagline: "餌を集め、曲がる余地を残し、見える障害を避けましょう。", battleBack: "メインへ戻る", mainBack: "WeightPlayへ戻る", leaveTitle: "このランを終了しますか？", leaveText: "終了すると現在のランは終わります。この端末に保存されたベストスコアは残ります。", continueRun: "プレイを続ける", returnMain: "メインに戻る" },
    ko: { tagline: "먹이를 모으고 회전 공간을 남겨 보이는 장애물을 피하세요.", battleBack: "메인으로", mainBack: "WeightPlay로 돌아가기", leaveTitle: "이 플레이를 종료할까요?", leaveText: "나가면 현재 플레이가 종료됩니다. 이 기기에 저장된 최고 점수는 유지됩니다.", continueRun: "계속 플레이", returnMain: "메인으로 돌아가기" },
    es: { tagline: "Recoge comida, deja espacio para girar y rodea los obstáculos visibles.", battleBack: "Volver al inicio", mainBack: "Volver a WeightPlay", leaveTitle: "¿Salir de esta partida?", leaveText: "Al salir terminará la partida actual. Tu mejor puntuación guardada seguirá en este dispositivo.", continueRun: "Seguir jugando", returnMain: "Volver al inicio" },
    "pt-BR": { tagline: "Colete comida, deixe espaço para virar e desvie dos obstáculos visíveis.", battleBack: "Voltar ao início", mainBack: "Voltar ao WeightPlay", leaveTitle: "Sair desta partida?", leaveText: "Ao sair, a partida atual terminará. Sua melhor pontuação salva continuará neste dispositivo.", continueRun: "Continuar jogando", returnMain: "Voltar ao início" },
    fr: { tagline: "Ramasse la nourriture, garde de la place pour tourner et évite les obstacles visibles.", battleBack: "Retour à l’accueil", mainBack: "Retour à WeightPlay", leaveTitle: "Quitter cette partie ?", leaveText: "Quitter mettra fin à la partie en cours. Votre meilleur score enregistré restera sur cet appareil.", continueRun: "Continuer à jouer", returnMain: "Retourner à l’accueil" },
    de: { tagline: "Sammle Futter, lass Platz zum Abbiegen und umfahre sichtbare Hindernisse.", battleBack: "Zur Startseite", mainBack: "Zurück zu WeightPlay", leaveTitle: "Dieses Spiel verlassen?", leaveText: "Beim Verlassen endet der aktuelle Lauf. Dein gespeicherter Bestwert bleibt auf diesem Gerät erhalten.", continueRun: "Weiterspielen", returnMain: "Zum Hauptmenü" },
    it: { tagline: "Raccogli cibo, lascia spazio per svoltare ed evita gli ostacoli visibili.", battleBack: "Torna alla home", mainBack: "Torna a WeightPlay", leaveTitle: "Vuoi lasciare questa partita?", leaveText: "Uscendo, la partita attuale terminerà. Il tuo record salvato resterà su questo dispositivo.", continueRun: "Continua a giocare", returnMain: "Torna al menu" },
    ru: { tagline: "Собирай еду, оставляй место для поворота и объезжай видимые препятствия.", battleBack: "На главную", mainBack: "Вернуться в WeightPlay", leaveTitle: "Выйти из этой игры?", leaveText: "Выход завершит текущую игру. Сохранённый рекорд останется на этом устройстве.", continueRun: "Продолжить игру", returnMain: "На главную" },
    hi: { tagline: "भोजन लें, मोड़ने की जगह छोड़ें और दिखने वाली बाधाओं से बचें।", battleBack: "मुख्य पृष्ठ", mainBack: "WeightPlay पर वापस जाएँ", leaveTitle: "क्या इस खेल से बाहर जाएँ?", leaveText: "बाहर जाने पर मौजूदा खेल समाप्त हो जाएगा। इस डिवाइस पर सहेजा गया सर्वश्रेष्ठ स्कोर बना रहेगा।", continueRun: "खेल जारी रखें", returnMain: "मुख्य पृष्ठ पर लौटें" },
    ar: { tagline: "اجمع الطعام واترك مساحة للانعطاف وتجاوز العوائق الظاهرة.", battleBack: "العودة إلى الرئيسية", mainBack: "العودة إلى WeightPlay", leaveTitle: "هل تريد مغادرة هذه الجولة؟", leaveText: "ستُنهي المغادرة الجولة الحالية. ستبقى أفضل نتيجة محفوظة على هذا الجهاز.", continueRun: "متابعة اللعب", returnMain: "العودة إلى الرئيسية" },
  };
  const PONG_SHELL_COPY = {
    en: { battleBack: "Back to main", mainBack: "Back to WeightPlay", settings: "Settings", objective: "Objective", sound: "Sound", soundOn: "On", soundOff: "Off", progress: "Win five rallies with deliberate moves." },
    "zh-Hant": { battleBack: "返回主頁", mainBack: "返回 WeightPlay", settings: "設定", objective: "目標", sound: "音效", soundOn: "開啟", soundOff: "關閉", progress: "用精準移動贏下五個回合。" },
    "zh-Hans": { battleBack: "返回主页", mainBack: "返回 WeightPlay", settings: "设置", objective: "目标", sound: "音效", soundOn: "开启", soundOff: "关闭", progress: "用精准移动赢下五个回合。" },
    ja: { battleBack: "メインへ戻る", mainBack: "WeightPlayへ戻る", settings: "設定", objective: "目標", sound: "サウンド", soundOn: "オン", soundOff: "オフ", progress: "慎重に動いて5ラリーに勝ちます。" },
    ko: { battleBack: "메인으로", mainBack: "WeightPlay로 돌아가기", settings: "설정", objective: "목표", sound: "소리", soundOn: "켜기", soundOff: "끄기", progress: "신중하게 움직여 다섯 랠리를 이기세요." },
    es: { battleBack: "Volver al inicio", mainBack: "Volver a WeightPlay", settings: "Ajustes", objective: "Objetivo", sound: "Sonido", soundOn: "Activado", soundOff: "Desactivado", progress: "Gana cinco rallies con movimientos precisos." },
    "pt-BR": { battleBack: "Voltar ao início", mainBack: "Voltar ao WeightPlay", settings: "Configurações", objective: "Objetivo", sound: "Som", soundOn: "Ativado", soundOff: "Desativado", progress: "Vença cinco ralis com movimentos deliberados." },
    fr: { battleBack: "Retour à l’accueil", mainBack: "Retour à WeightPlay", settings: "Paramètres", objective: "Objectif", sound: "Son", soundOn: "Activé", soundOff: "Désactivé", progress: "Gagnez cinq échanges avec des mouvements précis." },
    de: { battleBack: "Zur Startseite", mainBack: "Zurück zu WeightPlay", settings: "Einstellungen", objective: "Ziel", sound: "Ton", soundOn: "An", soundOff: "Aus", progress: "Gewinne fünf Ballwechsel mit gezielten Zügen." },
    it: { battleBack: "Torna alla home", mainBack: "Torna a WeightPlay", settings: "Impostazioni", objective: "Obiettivo", sound: "Audio", soundOn: "Attivo", soundOff: "Disattivato", progress: "Vinci cinque scambi con mosse deliberate." },
    ru: { battleBack: "На главную", mainBack: "Вернуться в WeightPlay", settings: "Настройки", objective: "Цель", sound: "Звук", soundOn: "Вкл.", soundOff: "Выкл.", progress: "Выиграйте пять розыгрышей точными движениями." },
    hi: { battleBack: "मुख्य पृष्ठ", mainBack: "WeightPlay पर वापस जाएँ", settings: "सेटिंग", objective: "लक्ष्य", sound: "ध्वनि", soundOn: "चालू", soundOff: "बंद", progress: "सधे हुए कदमों से पाँच रैलियाँ जीतें।" },
    ar: { battleBack: "العودة إلى الرئيسية", mainBack: "العودة إلى WeightPlay", settings: "الإعدادات", objective: "الهدف", sound: "الصوت", soundOn: "مفعّل", soundOff: "متوقف", progress: "اربح خمسة تبادلات بحركات مدروسة." },
  };
  const WORDLE_SHELL_COPY = {
    en: { settings: "Settings", language: "Language", sound: "Sound", soundOn: "On", soundOff: "Off", battleBack: "Back to main", mainBack: "Back to WeightPlay", progressLabel: "Deck", progress: "Six puzzles · Play again advances." },
    "zh-Hant": { settings: "設定", language: "語言", sound: "音效", soundOn: "開啟", soundOff: "關閉", battleBack: "返回主頁", mainBack: "返回 WeightPlay", progressLabel: "題庫", progress: "六個謎題・再玩一次會前進。" },
    "zh-Hans": { settings: "设置", language: "语言", sound: "音效", soundOn: "开启", soundOff: "关闭", battleBack: "返回主页", mainBack: "返回 WeightPlay", progressLabel: "题库", progress: "六个谜题·再玩一次会前进。" },
    ja: { settings: "設定", language: "言語", sound: "サウンド", soundOn: "オン", soundOff: "オフ", battleBack: "メインへ戻る", mainBack: "WeightPlayへ戻る", progressLabel: "デッキ", progress: "6問のデッキ・もう一度で次へ。" },
    ko: { settings: "설정", language: "언어", sound: "소리", soundOn: "켜기", soundOff: "끄기", battleBack: "메인으로", mainBack: "WeightPlay로 돌아가기", progressLabel: "퍼즐 묶음", progress: "6개 퍼즐 · 다시 플레이하면 다음으로." },
    es: { settings: "Ajustes", language: "Idioma", sound: "Sonido", soundOn: "Activado", soundOff: "Desactivado", battleBack: "Volver al inicio", mainBack: "Volver a WeightPlay", progressLabel: "Colección", progress: "Seis puzles · Jugar otra vez avanza." },
    "pt-BR": { settings: "Configurações", language: "Idioma", sound: "Som", soundOn: "Ativado", soundOff: "Desativado", battleBack: "Voltar ao início", mainBack: "Voltar ao WeightPlay", progressLabel: "Coleção", progress: "Seis quebra-cabeças · jogar novamente avança." },
    fr: { settings: "Paramètres", language: "Langue", sound: "Son", soundOn: "Activé", soundOff: "Désactivé", battleBack: "Retour à l’accueil", mainBack: "Retour à WeightPlay", progressLabel: "Série", progress: "Six puzzles · Rejouer avance." },
    de: { settings: "Einstellungen", language: "Sprache", sound: "Ton", soundOn: "An", soundOff: "Aus", battleBack: "Zur Startseite", mainBack: "Zurück zu WeightPlay", progressLabel: "Reihe", progress: "Sechs Rätsel · Nochmal spielt das nächste." },
    it: { settings: "Impostazioni", language: "Lingua", sound: "Audio", soundOn: "Attivo", soundOff: "Disattivato", battleBack: "Torna alla home", mainBack: "Torna a WeightPlay", progressLabel: "Serie", progress: "Sei rompicapi · Gioca ancora per avanzare." },
    ru: { settings: "Настройки", language: "Язык", sound: "Звук", soundOn: "Вкл.", soundOff: "Выкл.", battleBack: "На главную", mainBack: "Вернуться в WeightPlay", progressLabel: "Набор", progress: "Шесть загадок · «Играть снова» ведёт дальше." },
    hi: { settings: "सेटिंग", language: "भाषा", sound: "ध्वनि", soundOn: "चालू", soundOff: "बंद", battleBack: "मुख्य पृष्ठ", mainBack: "WeightPlay पर वापस जाएँ", progressLabel: "पहेली सेट", progress: "छह पहेलियाँ · फिर खेलने पर अगली पहेली।" },
    ar: { settings: "الإعدادات", language: "اللغة", sound: "الصوت", soundOn: "مفعّل", soundOff: "متوقف", battleBack: "العودة إلى الرئيسية", mainBack: "العودة إلى WeightPlay", progressLabel: "مجموعة الألغاز", progress: "ستة ألغاز · اللعب مجدداً ينقلك إلى التالي." },
  };
  const syncWordleShellLocale = () => {
    if (document.body?.dataset.gameId !== "wordle") return;
    const locale = document.documentElement.lang || "en";
    const ui = WORDLE_SHELL_COPY[locale] || WORDLE_SHELL_COPY.en;
    const setLabel = (selector, label) => {
      const node = document.querySelector(selector);
      if (!node) return;
      node.setAttribute("aria-label", label);
      node.setAttribute("title", label);
    };
    setLabel("[data-wp-return='main']", ui.mainBack);
    setLabel("[data-wp-return='battle']", ui.battleBack);
    setLabel("#audioMenuBtn", ui.settings);
    setLabel("#battleUtilityBtn", ui.settings);
    document.querySelector("#audioPopover")?.setAttribute("aria-label", ui.settings);
    const settingsTitle = document.querySelector(".settings-title");
    if (settingsTitle) settingsTitle.textContent = ui.settings;
    const languageLabel = document.querySelector("#languageLabel");
    if (languageLabel) languageLabel.textContent = ui.language;
    const localeSelect = document.querySelector("#localeSelect");
    if (localeSelect) localeSelect.setAttribute("aria-label", ui.language);
    const soundButton = document.querySelector("#soundBtn[data-sound-toggle]");
    if (soundButton) {
      const enabled = soundButton.getAttribute("aria-pressed") !== "false";
      soundButton.textContent = `${ui.sound}: ${enabled ? ui.soundOn : ui.soundOff}`;
    }
    const progress = document.querySelector("[data-wp-main-progress]");
    if (progress && window.WPWordleUI?.paintMain) {
      // Wordle's I9 progress row is game-owned localized collection data.
      // Keep the shared legacy shell from repainting its stale static copy.
      window.WPWordleUI.paintMain(locale);
    } else if (progress) {
      const label = progress.querySelector("strong");
      const value = progress.querySelector("span");
      if (label) label.textContent = ui.progressLabel;
      if (value) value.textContent = ui.progress;
    }
  };
  window.addEventListener("wonder:locale-change", syncWordleShellLocale);
  setTimeout(syncWordleShellLocale, 0);
  const syncPongShellLocale = () => {
    if (document.body?.dataset.gameId !== "pong") return;
    const locale = document.documentElement.lang || "en";
    const copy = PONG_SHELL_COPY[locale] || PONG_SHELL_COPY.en;
    const setLabel = (selector, label) => {
      const node = document.querySelector(selector);
      if (!node) return;
      node.setAttribute("aria-label", label);
      node.setAttribute("title", label);
    };
    setLabel('[data-wp-return="battle"]', copy.battleBack);
    setLabel('[data-wp-return="main"]', copy.mainBack);
    setLabel("#audioMenuBtn", copy.settings);
    setLabel("#battleUtilityBtn", copy.settings);
    document.querySelector("#audioPopover")?.setAttribute("aria-label", copy.settings);
    const settingsTitle = document.querySelector(".settings-title");
    if (settingsTitle) settingsTitle.textContent = copy.settings;
    const soundButton = document.querySelector("#soundBtn[data-sound-toggle]");
    if (soundButton) {
      const enabled = soundButton.getAttribute("aria-pressed") !== "false";
      soundButton.textContent = `${copy.sound}: ${enabled ? copy.soundOn : copy.soundOff}`;
    }
    const progress = document.querySelector("[data-wp-main-progress]");
    if (progress) {
      const label = progress.querySelector("strong");
      const value = progress.querySelector("span");
      if (label) label.textContent = copy.objective;
      if (value) value.textContent = copy.progress;
    }
  };
  const normalizePongMainOrder = () => {
    if (document.body?.dataset.gameId !== "pong") return;
    const panel = document.querySelector("#mainScreen .main-panel");
    const poster = panel?.querySelector(":scope > .preview-art");
    if (panel && poster && panel.firstElementChild !== poster) panel.prepend(poster);
  };
  window.addEventListener("wonder:locale-change", syncPongShellLocale);
  setTimeout(syncPongShellLocale, 0);
  const SNAKE_OBJECTIVE = {
    en: "Guide the snake to food and keep moving.",
    "zh-Hant": "引導蛇吃食物並持續前進。",
    "zh-Hans": "引导蛇吃食物并持续前进。",
    ja: "ヘビを食べ物へ導き、進み続けます。",
    ko: "뱀을 먹이로 이끌고 계속 이동하세요.",
    es: "Guía la serpiente hacia la comida y sigue avanzando.",
    "pt-BR": "Guie a cobra até a comida e continue avançando.",
    fr: "Guidez le serpent vers la nourriture et continuez d’avancer.",
    de: "Führe die Schlange zum Futter und bleibe in Bewegung.",
    it: "Guida il serpente verso il cibo e continua a muoverti.",
    ru: "Ведите змейку к еде и продолжайте двигаться.",
    hi: "साँप को भोजन तक ले जाएँ और चलते रहें।",
    ar: "وجّه الثعبان نحو الطعام واستمر في الحركة.",
  };
  const chooseSnakeFood = (trail, obstacles = []) => {
    const occupied = new Set([...trail, ...obstacles]);
    const free = Array.from({ length: SNAKE_GRID_SIZE * SNAKE_GRID_SIZE }, (_, index) => index).filter((index) => !occupied.has(index));
    return free.length ? free[Math.floor(Math.random() * free.length)] : -1;
  };
  const snakeInstruction = (locale) => SNAKE_INSTRUCTION[locale] || SNAKE_INSTRUCTION.en;
  const snakeCopy = (locale, keyName, value) => {
    const localized = SNAKE_COPY[locale] || SNAKE_COPY.en;
    const fallback = SNAKE_COPY.en[keyName];
    const formatter = localized[keyName] || fallback;
    return typeof formatter === "function" ? formatter(value) : formatter;
  };
  const snakeModeLabel = (locale, mode) => (SNAKE_MODE_COPY[locale] || SNAKE_MODE_COPY.en)[mode] || SNAKE_MODE_COPY.en.open;
  const snakeModePreview = (locale, mode) => (SNAKE_MODE_PREVIEW[locale] || SNAKE_MODE_PREVIEW.en)[mode] || SNAKE_MODE_PREVIEW.en.open;
  const snakeModeForRun = (runNumber) => ["open", "gates", "orbit"][(Math.max(1, runNumber) - 1) % 3];
  const snakeObstaclesForMode = (mode) => mode === "gates" ? [10, 53] : mode === "orbit" ? [18, 45] : [];
  const snakeGoalForRun = (runNumber) => 3 + Math.min(2, Math.max(0, runNumber - 1));

  const randomLocale = () => {
    try { return localStorage.getItem("weightPlayLocale") || "en"; } catch { return "en"; }
  };
  const key = (gameId) => `weightplay_popular_${gameId}_best`;
  const readBestScore = (gameId) => { try { return Number(localStorage.getItem(key(gameId)) || 0); } catch { return 0; } };
  const copy = (locale, k) => { const localized = COPY[locale] || COPY.en; if (k === "ready" && document.body?.dataset.gameId === "breakout") return breakoutMainCopy(locale).summary; if (k === "eatFood" && document.body?.dataset.gameId === "snake") return SNAKE_OBJECTIVE[locale] || SNAKE_OBJECTIVE.en; return localized[k]; };
  const breakoutAimCopy = (locale, column) => (BREAKOUT_AIM_COPY[locale] || BREAKOUT_AIM_COPY.en)(column);
  const breakoutEmptyCopy = (locale, column) => (BREAKOUT_EMPTY_COPY[locale] || BREAKOUT_EMPTY_COPY.en)(column);
  const breakoutMissCopy = (locale, column, shots, nextColumn, direction) => (BREAKOUT_MISS_COPY[locale] || BREAKOUT_MISS_COPY.en)(column, shots, nextColumn, direction);
  const breakoutRouteTargetIndex = (state) => {
    const currentColumn = Math.max(0, Math.min(5, Number(state.paddle) || 0));
    return state.bricks
      .map((brick, index) => ({ brick, index, distance: Math.abs((index % 6) - currentColumn) }))
      .filter((entry) => entry.brick)
      .sort((a, b) => a.distance - b.distance || a.index - b.index)[0]?.index ?? -1;
  };
  const breakoutRouteCopy = (locale, column, nextColumn, direction) => (BREAKOUT_ROUTE_COPY[locale] || BREAKOUT_ROUTE_COPY.en)(column, nextColumn, direction);
  const breakoutStateCopy = (locale, state) => {
    const targetIndex = breakoutTargetIndex(state);
    if (targetIndex >= 0) return breakoutAimCopy(locale, state.paddle + 1);
    const routeIndex = breakoutRouteTargetIndex(state);
    if (routeIndex < 0) return breakoutEmptyCopy(locale, state.paddle + 1);
    const currentColumn = state.paddle + 1;
    const nextColumn = (routeIndex % 6) + 1;
    const direction = copy(locale, nextColumn < currentColumn ? "left" : "right");
    return breakoutRouteCopy(locale, currentColumn, nextColumn, direction);
  };
  const breakoutMissStateCopy = (locale, state) => {
    const routeIndex = breakoutRouteTargetIndex(state);
    if (routeIndex < 0) return breakoutEmptyCopy(locale, state.paddle + 1);
    const currentColumn = state.paddle + 1;
    const nextColumn = (routeIndex % 6) + 1;
    const direction = copy(locale, nextColumn < currentColumn ? "left" : "right");
    return breakoutMissCopy(locale, currentColumn, state.shots, nextColumn, direction);
  };
  const breakoutTargetIndex = (state) => {
    const desiredColumn = Math.max(0, Math.min(5, Number(state.paddle) || 0));
    return state.bricks.findIndex((brick, index) => brick && index % 6 === desiredColumn);
  };
  const wordleLengthError = (locale) => WORDLE_LENGTH_ERROR[locale] || WORDLE_LENGTH_ERROR.en;
  const wordleHint = (locale, letter) => (WORDLE_HINT_COPY[locale] || WORDLE_HINT_COPY.en)(letter);
  const hangmanAlreadyUsed = (locale) => HANGMAN_ALREADY_USED[locale] || HANGMAN_ALREADY_USED.en;
  const hangmanHint = (locale, length, theme = "puzzle") => `${(HANGMAN_HINT_COPY[locale] || HANGMAN_HINT_COPY.en)(length)} ${(HANGMAN_THEME_COPY[locale] || HANGMAN_THEME_COPY.en)[theme]}`;
  const hangmanMiss = (locale, letter, misses) => (HANGMAN_MISS_COPY[locale] || HANGMAN_MISS_COPY.en)(letter, misses);
  const checkersCopy = (locale, keyName) => (CHECKERS_UI[locale] || CHECKERS_UI.en)[keyName];
  const CHECKERS_TURN_COPY = {
    en: ({ human, rival, points }) => `You moved ${human}; +${points} activity points. Rival moved ${rival}. Your turn.`,
    "zh-Hant": ({ human, rival, points }) => `你走了 ${human}；行動分 +${points}。對手走了 ${rival}，輪到你。`,
    "zh-Hans": ({ human, rival, points }) => `你走了 ${human}；行动分 +${points}。对手走了 ${rival}，轮到你。`,
    ja: ({ human, rival, points }) => `あなたは ${human}、行動点 +${points}。相手は ${rival}。あなたの番です。`,
    ko: ({ human, rival, points }) => `내 수 ${human}, 행동 점수 +${points}. 상대 수 ${rival}. 내 차례입니다.`,
    es: ({ human, rival, points }) => `Moviste ${human}; +${points} puntos de acción. El rival movió ${rival}. Tu turno.`,
    "pt-BR": ({ human, rival, points }) => `Você moveu ${human}; +${points} pontos de ação. O rival moveu ${rival}. Sua vez.`,
    fr: ({ human, rival, points }) => `Vous avez joué ${human} ; +${points} points d’action. L’adversaire a joué ${rival}. À vous.`,
    de: ({ human, rival, points }) => `Du hast ${human} gezogen; +${points} Aktionspunkte. Der Gegner zog ${rival}. Du bist dran.`,
    it: ({ human, rival, points }) => `Hai mosso ${human}; +${points} punti azione. Il rivale ha mosso ${rival}. Tocca a te.`,
    ru: ({ human, rival, points }) => `Ваш ход: ${human}; +${points} очков действия. Ход соперника: ${rival}. Теперь вы.`,
    hi: ({ human, rival, points }) => `आपने ${human} चला; +${points} चाल अंक। प्रतिद्वंद्वी ने ${rival} चला। अब आपकी बारी।`,
    ar: ({ human, rival, points }) => `حركتك ${human}؛ +${points} نقطة حركة. حركة الخصم ${rival}. دورك الآن.`,
  };
  const checkersMoveLabel = (move) => {
    if (!move) return "—";
    const engine = window.WPCheckersEngine;
    const cell = (index) => `${engine.rowOf(index) + 1},${engine.columnOf(index) + 1}`;
    return `${cell(move.from)}→${cell(move.to)}${move.captured >= 0 ? ` ×${cell(move.captured)}` : ""}${move.promoted ? " ★" : ""}`;
  };
  const checkersTurnSummary = (locale, state) => (CHECKERS_TURN_COPY[locale] || CHECKERS_TURN_COPY.en)({
    human: checkersMoveLabel(state.lastMoves?.human),
    rival: checkersMoveLabel(state.lastMoves?.ai),
    points: state.lastMoves?.human?.points || 0,
  });
  const checkersLegalMoves = (state) => window.WPCheckersEngine.getLegalMoves(
    state.checkersBoard,
    window.WPCheckersEngine.HUMAN,
    state.forcedFrom,
  );
  const checkersStatusCopy = (locale, state) => {
    if (state.turn === window.WPCheckersEngine.AI) return checkersCopy(locale, "aiTurn");
    if (state.forcedFrom >= 0) return checkersCopy(locale, "continueCapture");
    const moves = checkersLegalMoves(state);
    if (moves.some((move) => move.captured >= 0)) return checkersCopy(locale, "capture");
    return state.selected >= 0 ? checkersCopy(locale, "choose") : checkersCopy(locale, "yourTurn");
  };
  const checkersCellLabel = (locale, index, piece, target, selectable) => {
    const engine = window.WPCheckersEngine;
    const row = engine.rowOf(index) + 1;
    const column = engine.columnOf(index) + 1;
    const pieceKey = piece
      ? piece.player === engine.HUMAN
        ? (piece.king ? "humanKing" : "human")
        : (piece.king ? "aiKing" : "ai")
      : "empty";
    return `${row}, ${column}: ${checkersCopy(locale, pieceKey)}${target ? `, ${checkersCopy(locale, "target")}` : ""}${selectable ? `, ${checkersCopy(locale, "selectable")}` : ""}`;
  };
  const title = (locale, gameId) => window.WEIGHTPLAY_GAME_TITLES?.[gameId]?.[locale]
    || (TITLES[locale] || TITLES.en)[gameId];
  const ticCellLabel = (locale, index, cell, winning = false) => {
    const labels = TIC_CELL_COPY[locale] || TIC_CELL_COPY.en;
    const row = Math.floor(index / 3) + 1;
    const column = (index % 3) + 1;
    const base = `${labels.row} ${row}, ${labels.column} ${column}, ${cell || labels.empty}`;
    return winning && labels.winning ? `${base}, ${labels.winning}` : base;
  };
  const chessCellLabel = (locale, index, piece, target = false) => {
    const labels = CHESS_CELL_COPY[locale] || CHESS_CELL_COPY.en;
    const row = Math.floor(index / 4) + 1;
    const column = (index % 4) + 1;
    const pieceLabel = labels[CHESS_PIECE_LABELS[piece]] || labels.empty;
    const base = `${labels.row} ${row}, ${labels.column} ${column}, ${pieceLabel}`;
    return target ? `${base}, ${labels.target}` : base;
  };
  const ticRivalReplyCopy = (locale, index) => {
    const row = Math.floor(index / 3) + 1;
    const column = (index % 3) + 1;
    return (TIC_RIVAL_REPLY_COPY[locale] || TIC_RIVAL_REPLY_COPY.en)(row, column);
  };
  const mahjongTileLabel = (locale, index, tile, selected) => {
    const labels = MAHJONG_TILE_COPY[locale] || MAHJONG_TILE_COPY.en;
    return `${labels.tile} ${tile}, ${labels.position} ${index + 1}, ${selected ? labels.selected : labels.open}`;
  };
  const makeState = (type) => {
    const state = { type, score: 0, moves: 0, done: false, success: false, message: "", tone: "", messageKey: "", mismatchTile: "" };
    if (type === "tetris") Object.assign(state, window.WPTetrisEngine.create());
    if (type === "snake") Object.assign(state, { started: false, food: 0, foodCell: 45, direction: "up", trail: snakeTrailForDirection("up"), runNumber: 1, goalFood: 3, modeKey: "open", obstacles: [], milestoneReached: false, milestoneCueActive: false, foodFlashCell: -1, foodCueCell: -1 });
    if (type === "tic") Object.assign(state, { cells: Array(9).fill(""), playerMoves: 0, aiMoves: 0, winningCells: [], rivalCell: -1, outcome: "" });
    if (type === "chess") Object.assign(state, { step: 0 });
    if (type === "checkers") {
      if (!window.WPCheckersEngine) throw new Error("Checkers engine is missing.");
      Object.assign(state, {
        checkersBoard: window.WPCheckersEngine.createInitialBoard(),
        turn: window.WPCheckersEngine.HUMAN,
        selected: -1,
        hintSource: -1,
        forcedFrom: -1,
        captures: { human: 0, ai: 0 },
        lastMoves: { human: null, ai: null },
        outcome: "",
        noProgressTurns: 0,
        step: 0,
      });
    }
    if (type === "mahjong") Object.assign(state, window.WPMahjong.create(MAHJONG_LAYOUTS[0].key));
    if (type === "wordle") Object.assign(state, { guesses: [], target: WORDLE_WORDS[0].target, wordKey: WORDLE_WORDS[0].wordKey });
    if (type === "hangman") Object.assign(state, { target: "PUZZLE", theme: "puzzle", letters: [], misses: 0 });
    if (type === "breakout") Object.assign(state, { stage: 1, pattern: breakoutPatternForStage(1), brickCount: breakoutBrickCountForStage(1), bricks: breakoutBricksForStage(1), shots: 0, paddle: 2 });
    if (type === "pong") Object.assign(state, { rallies: 0, paddle: 2, pongTarget: pongTargetForRally(0) });
    return state;
  };

  // Hangman v8 keeps its deterministic word runtime but upgrades the legacy
  // collection markup to the governed General Interface 6 shell.  The
  // localized route generator intentionally starts from the compact canonical
  // page, so this narrowly-scoped DOM adapter is shared by every route.
  const ensureHangmanInterface6 = (root) => {
    if (document.body?.dataset.gameId !== "hangman") return;
    const header = root.querySelector(".arcade-header");
    if (header) {
      header.classList.add("main-header");
      const heading = header.querySelector(":scope > div");
      heading?.classList.add("main-header-copy");
      const localePicker = header.querySelector(".locale-picker");
      if (!header.querySelector("[data-wp-return='main']")) {
        const returnLink = document.createElement("a");
        returnLink.className = "main-return";
        returnLink.href = "/";
        returnLink.dataset.wpReturn = "main";
        returnLink.setAttribute("aria-label", "Back to WeightPlay");
        returnLink.innerHTML = '<span aria-hidden="true">←</span><img src="../../assets/weightplay-logo.png.webp?wp-media=0f32dfd518c884aa" alt="">';
        const settings = document.createElement("div");
        settings.className = "settings-control";
        settings.innerHTML = '<button id="audioMenuBtn" class="header-icon-btn" type="button" aria-label="Settings" aria-expanded="false" aria-controls="audioPopover">⚙</button><div id="audioPopover" class="settings-popover is-hidden" role="group" aria-label="Settings" hidden><strong class="settings-title">Settings</strong><button id="soundBtn" class="settings-row" type="button" data-sound-toggle="true" aria-pressed="true">Sound: On</button><label class="settings-row"><span id="languageLabel">Language</span></label></div>';
        const languageLabel = settings.querySelector("label");
        const select = localePicker?.querySelector("select");
        if (select) {
          select.setAttribute("aria-label", "Language");
          languageLabel?.append(select);
        }
        localePicker?.remove();
        header.replaceChildren(returnLink, heading || document.createElement("div"), settings);
      }
    }
    const main = root.querySelector("#mainScreen");
    if (main) {
      main.classList.add("main-screen");
      const mainCopy = main.querySelector(".main-copy");
      const instruction = mainCopy?.querySelector("p:not(#objective)");
      if (instruction && !instruction.id) instruction.id = "mainInstruction";
      if (mainCopy && !mainCopy.querySelector("[data-wp-main-progress]")) {
        const progress = document.createElement("div");
        progress.className = "main-progress";
        progress.dataset.wpMainProgress = "";
        progress.setAttribute("role", "status");
        progress.setAttribute("aria-live", "polite");
        progress.innerHTML = "<strong></strong><span></span>";
        (instruction || mainCopy.querySelector("#objective"))?.insertAdjacentElement("afterend", progress);
      }
      const poster = main.querySelector(".preview-art img");
      if (poster) {
        poster.classList.add("cover");
        poster.alt = "Hangman game artwork";
      }
    }
    const upgradeBattle = (screen, reserve = true) => {
      if (!screen) return;
      screen.classList.add(screen.id === "battleScreen" ? "battle-screen" : "result-screen");
      let canvas = screen.querySelector("[data-wp-logical-battle-canvas]");
      const panel = screen.querySelector(".arcade-panel");
      if (!panel) return;
      if (!canvas) {
        canvas = document.createElement("div");
        canvas.className = "battle-canvas";
        canvas.dataset.wpLogicalBattleCanvas = "";
        screen.insertBefore(canvas, screen.firstChild);
        canvas.append(panel);
      }
      if (screen.id === "battleScreen") {
        const top = panel.querySelector(".battle-top");
        if (top && !top.querySelector("[data-wp-return='battle']")) {
          const back = document.createElement("button");
          back.type = "button";
          back.className = "battle-back";
          back.dataset.wpReturn = "battle";
          back.setAttribute("aria-label", "Back to main");
          back.title = "Back to main";
          back.textContent = "←";
          top.prepend(back);
        }
        if (top && !top.querySelector("[data-wp-battle-utility]")) {
          const utility = document.createElement("button");
          utility.type = "button";
          utility.className = "battle-utility";
          utility.dataset.wpBattleUtility = "true";
          utility.setAttribute("aria-label", "Settings");
          utility.title = "Settings";
          utility.textContent = "⚙";
          top.append(utility);
        }
      }
      if (reserve && !screen.querySelector(".battle-ad-reserve")) {
        const adReserve = document.createElement("div");
        adReserve.className = "battle-ad-reserve";
        adReserve.dataset.wpBattlePhysicalReserve = "";
        adReserve.setAttribute("aria-hidden", "true");
        screen.append(adReserve);
      }
    };
    if (game.type !== "breakout") {
      upgradeBattle(root.querySelector("#battleScreen"));
      upgradeBattle(root.querySelector("#resultScreen"));
    }
    const settingsButton = root.querySelector("#audioMenuBtn");
    const settingsPopover = root.querySelector("#audioPopover");
    if (settingsButton && settingsPopover && !settingsButton.dataset.wpBound) {
      const setSettingsOpen = (open) => {
        settingsPopover.hidden = !open;
        settingsPopover.classList.toggle("is-hidden", !open);
        settingsButton.setAttribute("aria-expanded", String(open));
      };
      settingsButton.addEventListener("click", () => setSettingsOpen(settingsPopover.hidden));
      document.addEventListener("pointerdown", (event) => {
        if (!settingsPopover.hidden && !settingsPopover.contains(event.target) && event.target !== settingsButton) setSettingsOpen(false);
      });
      document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && !settingsPopover.hidden) {
          setSettingsOpen(false);
          settingsButton.focus({ preventScroll: true });
        }
      });
      settingsButton.dataset.wpBound = "true";
    }
  };

  function mount(gameId, { sharedFrame = false } = {}) {
  /* WP-GAME-ANALYTICS-ADAPTER */
  // Only replayable lifecycle signals live here; all metrics/timers/GA4 stay shared.
  const __wpMeasurement = { screen: null, roundKey: null, started: false, ended: false, restart: false, outcome: "complete" };
  const __wpReadMeasurement = () => ({ ...__wpMeasurement,
    started: __wpMeasurement.started && (game.type !== "snake" || state.started === true),
    keyboardKeys: ["snake", "tetris", "breakout", "pong"].includes(game.type)
      ? ["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","a","A","d","D","w","W","s","S"," ","Enter"] : [],
    screen: ((__wpMeasurement.screen) === "battle" && (__wpMeasurement.ended || state?.done)) ? null : (__wpMeasurement.screen), ended: Boolean(__wpMeasurement.ended || state?.done), outcome: state?.done ? (state.outcome || (state.success ? "win" : "lose")) : __wpMeasurement.outcome,
    paused: Boolean(state?.paused || state?.suspended || game?.paused || game?.suspended), node: els.battle,
    activityMode: "input", idleSeconds: 300
  });
  function __wpNotifyMeasurement() { try { window.WonderAnalytics?.game?.observeState(__wpReadMeasurement); } catch { /* Optional telemetry. */ } }
  // Explicit authored replay actions count only when a new round was actually created.
  function __wpReplayStart(action) {
    const previous = __wpMeasurement.roundKey, value = action();
    if (__wpMeasurement.roundKey !== previous) { __wpMeasurement.restart = true; __wpNotifyMeasurement(); }
    return value;
  }
  window.addEventListener("weightplay:analytics-ready", __wpNotifyMeasurement);
  __wpNotifyMeasurement();

    const game = CATALOG[gameId];
    if (!game) throw new Error(`Unknown popular game: ${gameId}`);
    document.body.dataset.gameId = gameId;
    if (game.type === "tetris") document.body.dataset.gameVersion = TETRIS_GAME_VERSION;
    if (game.type === "snake") document.body.dataset.gameVersion = SNAKE_GAME_VERSION;
    if (game.type === "breakout") document.body.dataset.gameVersion = BREAKOUT_GAME_VERSION;
    if (game.type === "tic") document.body.dataset.gameVersion = TIC_TAC_TOE_GAME_VERSION;
    if (game.type === "hangman") document.body.dataset.gameVersion = "v11";
    if (game.type === "mahjong") document.body.dataset.gameVersion = window.WPMahjong.gameVersion;
    if (game.type === "checkers") document.body.dataset.gameVersion = CHECKERS_GAME_VERSION;
    if (game.type === "wordle") document.body.dataset.gameVersion = WORDLE_GAME_VERSION;
    if (game.type === "pong") document.body.dataset.gameVersion = "v9";
    if (game.type === "wordle") syncWordleShellLocale();
    if (game.type === "pong") { normalizePongMainOrder(); syncPongShellLocale(); }
    const root = document.querySelector("#popularArcade");
    if (!root) throw new Error("Popular game root is missing.");
    if (game.type === "hangman") {
      const preview = root.querySelector(".preview-art");
      if (preview && !preview.querySelector("img")) {
        preview.textContent = "";
        const image = document.createElement("img");
        image.src = document.documentElement.dataset.wpEntryPoster || "/assets/interface7-redrawn/hangman.webp?wp-media=92dfbd28d0d12440";
        image.alt = "";
        image.width = 1254;
        image.height = 1254;
        image.decoding = "async";
        preview.append(image);
      }
    }
    ensureHangmanInterface6(root);
    if (["hangman", "checkers", "mahjong"].includes(game.type)) {
      const panel = root.querySelector("#mainScreen .main-panel");
      const preview = panel?.querySelector(":scope > .preview-art");
      const mainCopy = panel?.querySelector(":scope > .main-copy");
      const summary = mainCopy?.querySelector("#objective");
      const legacyInstruction = mainCopy?.querySelector("#mainInstruction, p:not(#objective)");
      const legacyProgress = mainCopy?.querySelector("[data-wp-main-progress]");
      if (panel && preview && mainCopy) {
        // Direct Main-to-Battle games use the same governed entrance sequence
        // as the V6 template, without inventing Stage progress or repeating
        // the objective in legacy helper cards.
        if (panel.firstElementChild !== preview) panel.prepend(preview);
        summary?.classList.add("main-summary");
        if (legacyInstruction && legacyInstruction !== summary) legacyInstruction.hidden = true;
        if (legacyProgress) legacyProgress.hidden = true;
      }
    }
    if (game.type === "wordle") {
      const preview = root.querySelector(".preview-art");
      if (preview && !preview.querySelector("img")) {
        preview.textContent = "";
        const image = document.createElement("img");
        image.src = document.documentElement.dataset.wpEntryPoster || "/assets/interface7-redrawn/wordle.webp?wp-media=4f66fbed7f4ef698";
        image.alt = "";
        image.width = 1254;
        image.height = 1254;
        image.decoding = "async";
        preview.append(image);
      }
    }
    // Snake, Checkers, and Tetris own complete 13-locale shells and guides.
    // Keep the generic runtime translator from re-translating freshly rendered
    // copy using the previous route locale during an in-place language switch.
    if (["snake", "checkers", "tetris"].includes(game.type)) {
      root.dataset.runtimeLocalize = "off";
      document.body.dataset.runtimeLocalize = "off";
    }
    const routeLocale = document.documentElement.lang;
    // Every localized route owns its first interactive locale. Falling back to
    // the previous browser preference here made Tetris (and the other popular
    // games) repaint an `/ar/` shell as English before the player interacted.
    let locale = COPY[routeLocale] ? routeLocale : randomLocale();
    if (!COPY[locale]) locale = "en";
    let state = makeState(game.type);
    let actionLesson = null, lessonMove = null;
    const teachingCopy = (index) => window.WPArcadeTeachingCopy(locale, index);
    let hangmanRoundIndex = 0;
    let mahjongRoundIndex = 0;
    let wordleRoundIndex = 0;
    const CHECKERS_LEAVE_COPY = {
      en: { title: "Leave this match?", text: "Your current board position, move history, and unfinished match will be discarded. Saved best scores are not affected.", continue: "Continue Playing", main: "Return to Main" },
      "zh-Hant": { title: "要離開這場對局嗎？", text: "目前棋盤、走棋紀錄與未完成對局會被捨棄；已儲存的最佳成績不受影響。", continue: "繼續遊玩", main: "返回主畫面" },
      "zh-Hans": { title: "要离开这场对局吗？", text: "当前棋盘、走棋记录与未完成对局会被丢弃；已保存的最佳成绩不受影响。", continue: "继续游戏", main: "返回主界面" },
      ja: { title: "この対局を終了しますか？", text: "現在の盤面、手順履歴、未完了の対局は破棄されます。保存済みのベストスコアには影響しません。", continue: "プレイを続ける", main: "メインへ戻る" },
      ko: { title: "이 대국에서 나갈까요?", text: "현재 보드 위치, 수 기록, 완료되지 않은 대국이 사라집니다. 저장된 최고 점수는 유지됩니다.", continue: "계속 플레이", main: "메인으로 돌아가기" },
      es: { title: "¿Salir de esta partida?", text: "Se descartarán la posición actual, el historial de movimientos y la partida sin terminar. Tus mejores puntuaciones guardadas no cambiarán.", continue: "Seguir jugando", main: "Volver al inicio" },
      "pt-BR": { title: "Sair desta partida?", text: "A posição atual, o histórico de jogadas e a partida inacabada serão descartados. As melhores pontuações salvas não serão alteradas.", continue: "Continuar jogando", main: "Voltar ao início" },
      fr: { title: "Quitter cette partie ?", text: "La position actuelle, l’historique des coups et la partie inachevée seront perdus. Les meilleurs scores enregistrés restent inchangés.", continue: "Continuer à jouer", main: "Retour à l’accueil" },
      de: { title: "Diese Partie verlassen?", text: "Die aktuelle Stellung, der Zugverlauf und die unfertige Partie werden verworfen. Gespeicherte Bestwerte bleiben erhalten.", continue: "Weiterspielen", main: "Zurück zum Hauptmenü" },
      it: { title: "Uscire da questa partita?", text: "La posizione attuale, la cronologia delle mosse e la partita incompleta verranno scartate. I record salvati non cambieranno.", continue: "Continua a giocare", main: "Torna alla schermata principale" },
      ru: { title: "Выйти из этой партии?", text: "Текущая позиция, история ходов и незавершённая партия будут сброшены. Сохранённые рекорды не изменятся.", continue: "Продолжить игру", main: "На главный экран" },
      hi: { title: "इस मैच से बाहर जाएँ?", text: "मौजूदा बोर्ड स्थिति, चालों का इतिहास और अधूरा मैच हटा दिए जाएँगे। सहेजे गए सर्वश्रेष्ठ स्कोर बने रहेंगे।", continue: "खेल जारी रखें", main: "मुख्य स्क्रीन पर लौटें" },
      ar: { title: "هل تريد مغادرة هذه المباراة؟", text: "سيتم تجاهل وضع اللوحة الحالي وسجل النقلات والمباراة غير المكتملة، بينما تبقى أفضل النتائج المحفوظة كما هي.", continue: "متابعة اللعب", main: "العودة إلى الرئيسية" },
    };
    const CHECKERS_INTERFACE_VERSION = "7";
    let checkersAiTimer = null;
    let lastInputType = "unknown";
    const viewportBucket = () => {
      const width = Math.max(1, window.innerWidth || document.documentElement.clientWidth || 1);
      const height = Math.max(1, window.innerHeight || document.documentElement.clientHeight || 1);
      if (height <= 430) return "short-landscape";
      if (width <= 480) return "phone";
      if (width <= 900) return height > width ? "tablet-portrait" : "tablet-landscape";
      return height > width ? "desktop-portrait" : "desktop-landscape";
    };
    const trackCheckers = (eventName, details = {}) => {
      if (game.type !== "checkers") return;
      try {
        window.WonderAnalytics?.track?.(eventName, {
          game_id: "checkers",
          game_version: CHECKERS_GAME_VERSION,
          interface_version: CHECKERS_INTERFACE_VERSION,
          locale,
          viewport_bucket: viewportBucket(),
          input_type: lastInputType,
          step: Number(state?.moves || 0),
          ...details,
        });
      } catch {
        // Measurement must never interrupt the owner-preview game.
      }
    };
    const noteInput = (event) => {
      if (game.type !== "checkers") return;
      lastInputType = event?.detail === 0
        ? "keyboard"
        : event?.pointerType === "touch"
          ? "touch"
          : event?.pointerType === "mouse"
            ? "mouse"
            : "pointer";
    };
    document.addEventListener("pointerdown", noteInput, { capture: true });
    document.addEventListener("keydown", noteInput, { capture: true });
    const createSnakeLeaveDialog = () => {
      if (game.type !== "snake") return null;
      const dialog = document.createElement("dialog");
      dialog.id = "snakeLeaveDialog";
      dialog.className = "snake-leave-dialog";
      dialog.setAttribute("aria-labelledby", "snakeLeaveTitle");
      dialog.setAttribute("aria-describedby", "snakeLeaveText");
      dialog.dataset.wpBattleSubstate = "leave-confirmation";
      const title = document.createElement("h2");
      title.id = "snakeLeaveTitle";
      const text = document.createElement("p");
      text.id = "snakeLeaveText";
      const actions = document.createElement("div");
      actions.className = "snake-leave-actions";
      const continueButton = document.createElement("button");
      continueButton.id = "snakeLeaveContinue";
      continueButton.type = "button";
      continueButton.className = "primary";
      const mainButton = document.createElement("button");
      mainButton.id = "snakeLeaveMain";
      mainButton.type = "button";
      mainButton.className = "secondary";
      actions.append(continueButton, mainButton);
      dialog.append(title, text, actions);
      (document.querySelector("#battleScreen") || document.body).append(dialog);
      return { dialog, title, text, continueButton, mainButton };
    };
    const snakeLeave = createSnakeLeaveDialog();
    const els = {
      title: document.querySelector("#gameTitle"), tagline: document.querySelector("#gameTagline"), eyebrow: document.querySelector("#eyebrow"), locale: document.querySelector("#localeSelect"),
      main: document.querySelector("#mainScreen"), stage: document.querySelector("#stageScreen"), stageRail: document.querySelector("#stageRail"), stageTab: document.querySelector("#stageTabButton"), stageBack: document.querySelector("#stageBackBtn"), stageTitle: document.querySelector("#stageTitle"), stageHint: document.querySelector("#stageScreen .stage-browse-hint"), stageProgress: document.querySelector("#stageProgressText"), battle: document.querySelector("#battleScreen"), battlePanel: document.querySelector("#battleScreen .battle-panel"), result: document.querySelector("#resultScreen"), board: document.querySelector("#board"), controls: document.querySelector("#controls"),
      message: document.querySelector("#gameMessage"), objective: document.querySelector("#objective"), instruction: document.querySelector("#mainInstruction"), resultTitle: document.querySelector("#resultTitle"), resultCopy: document.querySelector("#resultCopy"), resultStats: document.querySelector("#resultStats"), resultGoal: document.querySelector("#resultGoal"), resultStages: document.querySelector("#resultStagesBtn"), nextStage: document.querySelector("#nextStageBtn"), breakoutLeaveDialog: document.querySelector("#breakoutLeaveDialog"), breakoutLeaveTitle: document.querySelector("#breakoutLeaveTitle"), breakoutLeaveText: document.querySelector("#breakoutLeaveText"), breakoutLeaveContinue: document.querySelector("#breakoutLeaveContinue"), breakoutLeaveStages: document.querySelector("#breakoutLeaveStages"), leaveModal: document.querySelector("#leaveModal"), leaveTitle: document.querySelector("#leaveTitle"), leaveText: document.querySelector("#leaveText"), leaveContinue: document.querySelector("#leaveContinue"), leaveMain: document.querySelector("#leaveMain"), snakeLeave,
      round: document.querySelector("#roundLabel"), start: document.querySelector("#startBtn"), retry: document.querySelector("#retryBtn"), mastery: document.querySelector("#masteryBtn"), home: document.querySelector("#homeBtn"), hint: document.querySelector("#hintBtn"), restart: document.querySelector("#restartBtn"),
    };
    if (game.type === "mahjong") {
      document.querySelectorAll("[data-wp-battle-physical-reserve]").forEach((node) => node.setAttribute("data-wp-general-reserve", ""));
    }
    // Tetris is a real continuous run, isolated from the other arcade rules.
    const tetrisText = () => window.WPTetrisCopy(locale);
    let tetrisTimer = null;
    let tetrisGrid = null;
    let tetrisDialog = null;
    let tetrisDialogReturnFocus = null;
    let tetrisGuideLocale = null;
    const stopTetrisTimer = () => { window.clearTimeout(tetrisTimer); tetrisTimer = null; };
    const scheduleTetris = () => {
      stopTetrisTimer();
      if (game.type !== "tetris" || state.done || state.paused || document.hidden || document.body.dataset.screen !== "battle") return;
      tetrisTimer = window.setTimeout(() => {
        tetrisTimer = null;
        action("tick");
        scheduleTetris();
      }, window.WPTetrisEngine.interval(state));
    };
    const closeTetrisDialog = () => {
      (__wpNotifyMeasurement(), tetrisDialog?.close());
      els.battle.querySelector(".battle-panel").inert = false;
      (__wpNotifyMeasurement(), state.paused = false);
      tetrisDialogReturnFocus?.focus({ preventScroll: true });
      scheduleTetris();
    };
    const openTetrisDialog = (reason = "pause") => {
      if (game.type !== "tetris" || state.done || document.body.dataset.screen !== "battle" || tetrisDialog?.open) return;
      (__wpNotifyMeasurement(), state.paused = true);
      stopTetrisTimer();
      if (!tetrisDialog) {
        tetrisDialog = document.createElement("dialog");
        tetrisDialog.className = "tetris-dialog";
        (__wpNotifyMeasurement(), tetrisDialog.setAttribute("aria-labelledby", "tetrisPauseTitle"));
        els.battle.querySelector(".battle-canvas").append(tetrisDialog);
        tetrisDialog.addEventListener("cancel", (event) => { event.preventDefault(); closeTetrisDialog(); });
      }
      tetrisDialogReturnFocus = document.activeElement;
      tetrisDialog.innerHTML = `<h2 id="tetrisPauseTitle"></h2><p></p><button class="primary" data-tetris-resume></button><button class="secondary" data-tetris-leave></button>`;
      tetrisDialog.querySelector("h2").textContent = reason === "restart" ? tetrisText().restart : tetrisText().paused;
      tetrisDialog.querySelector("p").textContent = tetrisText().leave;
      const resume = tetrisDialog.querySelector("[data-tetris-resume]");
      resume.textContent = tetrisText().resume;
      resume.addEventListener("click", closeTetrisDialog);
      const leave = tetrisDialog.querySelector("[data-tetris-leave]");
      leave.textContent = copy(locale, reason === "restart" ? "restart" : "home");
      leave.addEventListener("click", () => {
        closeTetrisDialog(); stopTetrisTimer();
        if (reason === "restart") __wpReplayStart(() => start("restart"));
        else { show("main"); state = makeState(game.type); render(); }
      });
      els.battle.querySelector(".battle-panel").inert = true;
      (__wpNotifyMeasurement(), tetrisDialog.showModal());
      resume.focus();
    };
    const renderTetrisResult = () => {
      const bestKey = "weightplay_tetris_classic_v16_best";
      let best = state.score;
      try { best = Math.max(state.score, Number(localStorage.getItem(bestKey)) || 0); localStorage.setItem(bestKey, String(best)); } catch {}
      els.result.dataset.outcome = "loss";
      els.resultTitle.textContent = copy(locale, "failure");
      els.resultCopy.textContent = tetrisText().failure;
      els.resultGoal.textContent = tetrisText().saved;
      (__wpNotifyMeasurement(), els.resultGoal.hidden = false);
      els.resultStats.innerHTML = [[copy(locale,"score"),state.score],[tetrisText().lines,state.lines],[copy(locale,"best"),best]]
        .map(([label,value]) => `<span class="stat tetris-result-stat"><span class="stat-label">${label}</span><strong>${value}</strong></span>`).join("");
    };
    const renderTetris = () => {
      const engine = window.WPTetrisEngine, ui = tetrisText();
      els.tagline.textContent = ui.tagline;
      els.objective.textContent = ui.objective;
      els.instruction.textContent = ui.instructions;
      const poster = document.querySelector("#mainScreen .preview-art img");
      if (poster) poster.alt = ui.artAlt;
      const progress = document.querySelector("[data-wp-main-progress]");
      if (progress) { progress.querySelector("strong").textContent = ui.tagline; progress.querySelector("span").textContent = ui.saved; }
      const guideRoot = document.querySelector(".game-page-info");
      const guideTitle = guideRoot?.querySelector(".game-info-title h2");
      const guideKicker = guideRoot?.querySelector(".game-info-kicker");
      const guideIntro = guideRoot?.querySelector(".game-info-title p");
      const tetrisHasPublicGuide = document.body.dataset.wpPublicRelease === "true"
        || document.querySelector('meta[name="robots"]')?.content === "index,follow";
      if (tetrisHasPublicGuide) {
        // Keep the indexed first paint. In-place language changes must use the
        // same locale-owned copy as the generator, without changing metadata.
        if (guideRoot && tetrisGuideLocale !== locale) {
          if (tetrisGuideLocale === null) {
            const publicDescription = document.querySelector('meta[name="description"]')?.content?.trim();
            if (guideIntro && publicDescription) guideIntro.textContent = publicDescription;
          } else {
            guideRoot.setAttribute("aria-label", ui.aria);
            if (guideKicker) guideKicker.textContent = ui.kicker;
            if (guideTitle) guideTitle.textContent = els.title.textContent;
            if (guideIntro) guideIntro.textContent = ui.intro;
            const guideTags = [...(guideRoot.querySelectorAll(".game-info-tags > span") || [])];
            (ui.tags || []).forEach((tag, index) => {
              if (guideTags[index]) guideTags[index].textContent = tag;
            });
            const facts = [...guideRoot.querySelectorAll(".game-info-fact")];
            [[ui.gameplay, ui.gameplayValue], [ui.genre, ui.genreValue]].forEach(([label, value], index) => {
              const fact = facts[index];
              if (fact?.querySelector("span")) fact.querySelector("span").textContent = label;
              if (fact?.querySelector("strong")) fact.querySelector("strong").textContent = value;
            });
            const sections = [...guideRoot.querySelectorAll(".game-info-sections > .game-info-section")];
            [[ui.how, `${ui.objective} ${ui.instructions}`], [ui.progressTitle, ui.progressText],
              [ui.playerTitle || ui.saveQuestion, ui.playerText || ui.saved], [ui.designTitle, ui.designText]
            ].forEach(([heading, text], index) => {
              const section = sections[index];
              if (section?.querySelector("h3")) section.querySelector("h3").textContent = heading;
              if (section?.querySelector("p")) section.querySelector("p").textContent = text;
            });
            const faqSection = sections.find(section => section.querySelector("dl"));
            if (faqSection) {
              faqSection.querySelector("h3").textContent = ui.faq;
              const entries = [[ui.roundEndQuestion, ui.roundEndAnswer], [ui.lineQuestion, ui.lineAnswer],
                [ui.saveQuestion, ui.saved], [ui.controlsQuestion, ui.controlsAnswer],
                [ui.previewQuestion, ui.previewAnswer], ...(ui.extraFaq || [])];
              faqSection.querySelector("dl").replaceChildren(...entries.map(([question, answer]) => {
                const item = document.createElement("div"), dt = document.createElement("dt"), dd = document.createElement("dd");
                dt.textContent = question; dd.textContent = answer; item.append(dt, dd); return item;
              }));
            }
            const relatedSection = sections.find(section => section.querySelector(".game-info-related"));
            if (relatedSection) {
              relatedSection.querySelector("h3").textContent = ui.relatedTitle;
              relatedSection.querySelector("p").textContent = ui.relatedIntro;
              const segment = ({ "zh-Hant": "zh-tw", "zh-Hans": "zh-cn", "pt-BR": "pt-br" })[locale] || locale;
              [...relatedSection.querySelectorAll(".game-info-related-card")].forEach((card, index) => {
                const related = ui.related?.[index];
                if (!related) return;
                card.setAttribute("href", `/${segment}/games/${related[0]}/`);
                card.querySelector(".game-info-related-copy strong").textContent = related[1];
                card.querySelector(".game-info-related-copy > span").textContent = related[2];
              });
            }
          }
          // Never rebuild the Guide on each falling-block render.
          tetrisGuideLocale = locale;
        }
      } else {
        if (guideRoot) guideRoot.setAttribute("aria-label", ui.aria);
        if (guideKicker) guideKicker.textContent = ui.kicker;
        if (guideTitle) guideTitle.textContent = els.title.textContent;
        if (guideIntro) guideIntro.textContent = ui.intro;
        const facts = [...(guideRoot?.querySelectorAll(".game-info-fact") || [])];
        [[ui.gameplay, ui.gameplayValue], [ui.genre, ui.genreValue]].forEach(([label, value], index) => {
          const fact = facts[index];
          if (!fact) return;
          fact.querySelector("span")?.replaceChildren(document.createTextNode(label));
          fact.querySelector("strong")?.replaceChildren(document.createTextNode(value));
        });
        const sections = [...(guideRoot?.querySelectorAll(".game-info-sections .game-info-section") || [])];
        const guideSection = sections[0];
        const guide = guideSection?.querySelector("p");
        if (guideSection?.querySelector("h3")) guideSection.querySelector("h3").textContent = ui.how;
        if (guide) guide.textContent = `${ui.objective} ${ui.instructions}`;
        const faqSection = sections[sections.length - 1];
        if (faqSection?.querySelector("h3")) faqSection.querySelector("h3").textContent = ui.faq;
        const faqList = faqSection?.querySelector("dl");
        if (faqList) {
          const entries = [[ui.roundEndQuestion, ui.roundEndAnswer], [ui.saveQuestion, ui.saved]];
          faqList.replaceChildren(...entries.map(([question, answer]) => {
            const item = document.createElement("div");
            const questionNode = document.createElement("dt");
            const answerNode = document.createElement("dd");
            questionNode.textContent = question;
            answerNode.textContent = answer;
            item.append(questionNode, answerNode);
            return item;
          }));
        }
      }
      const homeLabel = copy(locale, "home");
      document.querySelector("#battleBackBtn")?.setAttribute("aria-label",homeLabel);
      document.querySelector("#battleBackBtn")?.setAttribute("title",homeLabel);
      document.querySelector(".main-return")?.setAttribute("aria-label",homeLabel);
      document.querySelector(".main-return")?.setAttribute("title",homeLabel);
      document.querySelector("#audioMenuBtn")?.setAttribute("aria-label",ui.settings);
      document.querySelector("#audioPopover")?.setAttribute("aria-label",ui.settings);
      const settingsTitle = document.querySelector(".settings-title");
      if (settingsTitle) settingsTitle.textContent = ui.settings;
      const languageLabel = document.querySelector("#languageLabel");
      if (languageLabel) languageLabel.textContent = ui.language;
      const localeSelect = document.querySelector("#localeSelect");
      if (localeSelect) localeSelect.setAttribute("aria-label", ui.language);
      const soundButton = document.querySelector("#soundBtn[data-sound-toggle]");
      if (soundButton) {
        const soundLabel = `${ui.sound}: ${soundButton.getAttribute("aria-pressed") !== "false" ? ui.soundOn : ui.soundOff}`;
        soundButton.textContent = soundLabel;
        soundButton.setAttribute("aria-label", soundLabel);
        soundButton.title = soundLabel;
      }
      els.round.textContent = `${copy(locale,"score")}: ${state.score} · ${ui.lines}: ${state.lines} · ${ui.level}: ${state.level}`;
      state.message = state.paused ? ui.paused : state.messageKey === "tetrisHint" ? ui.instructions : `${ui.lines}: ${state.lines} · ${ui.level}: ${state.level}`;
      if (!tetrisGrid) {
        els.board.innerHTML = `<div class="tetris-next" aria-live="off"><span></span><div class="tetris-next-grid" aria-hidden="true">${"<i></i>".repeat(16)}</div></div><div class="grid-board tetris-grid" role="img">${Array.from({length:200},(_,i) => `<span class="grid-cell" data-cell="${i}"></span>`).join("")}</div>`;
        tetrisGrid = els.board.querySelector(".tetris-grid");
        els.controls.innerHTML = `<div class="control-row">${button("←","left")}${button("↻","rotate")}${button("→","right")}${button("↓","down")}${button("⤓","drop","primary")}</div>`;
      }
      const active = new Set((state.over ? [] : engine.cells(state)).map(({x,y}) => y*10+x));
      const landing = engine.landingY(state);
      const ghost = new Set(landing === null || state.over ? [] : engine.cells(state,{y:landing}).map(({x,y}) => y*10+x));
      const settled = new Map(state.blocks.map((b) => [b.y*10+b.x,b.pieceIndex]));
      tetrisGrid.dataset.pieceShape = engine.SHAPES[state.pieceIndex].key;
      tetrisGrid.dataset.activeCells = [...active].join(",");
      tetrisGrid.dataset.settledCells = [...settled.keys()].join(",");
      tetrisGrid.dataset.lines = String(state.lines);
      tetrisGrid.setAttribute("aria-label", `${ui.tagline}: ${ui.lines} ${state.lines}, ${ui.level} ${state.level}`);
      [...tetrisGrid.children].forEach((cell,i) => {
        cell.className = `grid-cell${settled.has(i) ? " filled" : ""}${active.has(i) ? " active" : ""}${ghost.has(i) && !active.has(i) && !settled.has(i) ? " ghost" : ""}`;
        cell.dataset.piece = String(active.has(i) ? state.pieceIndex : settled.get(i) ?? "");
      });
      const next = engine.SHAPES[state.queue[0]];
      els.board.querySelector(".tetris-next > span").textContent = `${ui.next}: ${next.key}`;
      const nextCells = new Set(next.cells.map(([x,y]) => y*4+x));
      [...els.board.querySelectorAll(".tetris-next-grid i")].forEach((cell,i) => { cell.classList.toggle("filled",nextCells.has(i)); });
      const labels = {left:copy(locale,"left"),right:copy(locale,"right"),rotate:copy(locale,"rotate"),down:ui.soft,drop:ui.hard};
      [...els.controls.querySelectorAll("button")].forEach((control) => { control.setAttribute("aria-label",labels[control.dataset.action]); control.title = labels[control.dataset.action]; });
      const utility = document.querySelector("#pauseBtn");
      if (utility) { utility.textContent = "Ⅱ"; utility.setAttribute("aria-label",ui.pause); utility.title = ui.pause; }
    };
    const tetrisSettingsButton = game.type === "tetris" ? document.querySelector("#audioMenuBtn") : null;
    const tetrisSettingsPopover = game.type === "tetris" ? document.querySelector("#audioPopover") : null;
    const tetrisSoundButton = game.type === "tetris" ? document.querySelector("#soundBtn[data-sound-toggle]") : null;
    if (tetrisSettingsButton && tetrisSettingsPopover) {
      const setSettingsOpen = (open) => {
        tetrisSettingsPopover.hidden = !open;
        tetrisSettingsPopover.classList.toggle("is-hidden", !open);
        tetrisSettingsButton.setAttribute("aria-expanded", String(open));
      };
      tetrisSettingsButton.addEventListener("click", () => setSettingsOpen(tetrisSettingsPopover.hidden));
      document.addEventListener("pointerdown", (event) => {
        if (!tetrisSettingsPopover.hidden && !tetrisSettingsPopover.contains(event.target) && event.target !== tetrisSettingsButton) setSettingsOpen(false);
      });
      document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && !tetrisSettingsPopover.hidden) {
          setSettingsOpen(false);
          tetrisSettingsButton.focus({ preventScroll: true });
        }
      });
    }
    tetrisSoundButton?.addEventListener("click", () => {
      const enabled = tetrisSoundButton.getAttribute("aria-pressed") !== "true";
      tetrisSoundButton.setAttribute("aria-pressed", String(enabled));
      const ui = tetrisText();
      const soundLabel = `${ui.sound}: ${enabled ? ui.soundOn : ui.soundOff}`;
      tetrisSoundButton.textContent = soundLabel;
      tetrisSoundButton.setAttribute("aria-label", soundLabel);
      tetrisSoundButton.title = soundLabel;
    });
    const wordleSettingsButton = game.type === "wordle" ? document.querySelector("#audioMenuBtn") : null;
    const wordleSettingsPopover = game.type === "wordle" ? document.querySelector("#audioPopover") : null;
    const wordleSoundButton = game.type === "wordle" ? document.querySelector("#soundBtn[data-sound-toggle]") : null;
    if (wordleSettingsButton && wordleSettingsPopover) {
      const setSettingsOpen = (open) => {
        wordleSettingsPopover.hidden = !open;
        wordleSettingsPopover.classList.toggle("is-hidden", !open);
        wordleSettingsButton.setAttribute("aria-expanded", String(open));
      };
      wordleSettingsButton.addEventListener("click", () => setSettingsOpen(wordleSettingsPopover.hidden));
      document.addEventListener("pointerdown", (event) => {
        if (!wordleSettingsPopover.hidden && !wordleSettingsPopover.contains(event.target) && event.target !== wordleSettingsButton) setSettingsOpen(false);
      });
      document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && !wordleSettingsPopover.hidden) {
          setSettingsOpen(false);
          wordleSettingsButton.focus({ preventScroll: true });
        }
      });
    }
    wordleSoundButton?.addEventListener("click", () => {
      const enabled = wordleSoundButton.getAttribute("aria-pressed") !== "true";
      wordleSoundButton.setAttribute("aria-pressed", String(enabled));
      const soundCopy = WORDLE_SHELL_COPY[locale] || WORDLE_SHELL_COPY.en;
      wordleSoundButton.textContent = `${soundCopy.sound}: ${enabled ? soundCopy.soundOn : soundCopy.soundOff}`;
    });
    const breakoutSettingsButton = game.type === "breakout" ? document.querySelector("#audioMenuBtn") : null;
    const breakoutSettingsPopover = game.type === "breakout" ? document.querySelector("#audioPopover") : null;
    const breakoutSoundButton = game.type === "breakout" ? document.querySelector("#soundBtn[data-sound-toggle]") : null;
    if (breakoutSettingsButton && breakoutSettingsPopover) {
      const setSettingsOpen = (open) => {
        breakoutSettingsPopover.hidden = !open;
        breakoutSettingsPopover.classList.toggle("is-hidden", !open);
        breakoutSettingsButton.setAttribute("aria-expanded", String(open));
      };
      breakoutSettingsButton.addEventListener("click", () => setSettingsOpen(breakoutSettingsPopover.hidden));
      document.addEventListener("pointerdown", (event) => {
        if (!breakoutSettingsPopover.hidden && !breakoutSettingsPopover.contains(event.target) && event.target !== breakoutSettingsButton) setSettingsOpen(false);
      });
      document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && !breakoutSettingsPopover.hidden) {
          setSettingsOpen(false);
          breakoutSettingsButton.focus({ preventScroll: true });
        }
      });
    }
    breakoutSoundButton?.addEventListener("click", () => {
      const enabled = breakoutSoundButton.getAttribute("aria-pressed") !== "true";
      breakoutSoundButton.setAttribute("aria-pressed", String(enabled));
      const soundCopy = BREAKOUT_SOUND_COPY[locale] || BREAKOUT_SOUND_COPY.en;
      const soundLabel = `${soundCopy.sound}: ${enabled ? soundCopy.soundOn : soundCopy.soundOff}`;
      breakoutSoundButton.textContent = soundLabel;
      breakoutSoundButton.setAttribute("aria-label", soundLabel);
      breakoutSoundButton.title = soundLabel;
    });
    const mahjongSettingsButton = game.type === "mahjong" ? document.querySelector("#audioMenuBtn") : null;
    const mahjongSettingsPopover = game.type === "mahjong" ? document.querySelector("#audioPopover") : null;
    const mahjongSoundButton = game.type === "mahjong" ? document.querySelector("#soundBtn[data-sound-toggle]") : null;
    if (mahjongSettingsButton && mahjongSettingsPopover) {
      const setSettingsOpen = (open) => {
        mahjongSettingsPopover.hidden = !open;
        mahjongSettingsPopover.classList.toggle("is-hidden", !open);
        mahjongSettingsButton.setAttribute("aria-expanded", String(open));
      };
      mahjongSettingsButton.addEventListener("click", () => setSettingsOpen(mahjongSettingsPopover.hidden));
      document.addEventListener("pointerdown", (event) => {
        if (!mahjongSettingsPopover.hidden && !mahjongSettingsPopover.contains(event.target) && event.target !== mahjongSettingsButton) setSettingsOpen(false);
      });
      document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && !mahjongSettingsPopover.hidden) {
          setSettingsOpen(false);
          mahjongSettingsButton.focus({ preventScroll: true });
        }
      });
    }
    mahjongSoundButton?.addEventListener("click", () => {
      const enabled = mahjongSoundButton.getAttribute("aria-pressed") !== "true";
      mahjongSoundButton.setAttribute("aria-pressed", String(enabled));
      mahjongSoundButton.textContent = `${copy(locale, "sound") || "Sound"}: ${enabled ? "On" : "Off"}`;
    });
    const pongSettingsButton = game.type === "pong" ? document.querySelector("#audioMenuBtn") : null;
    const pongSettingsPopover = game.type === "pong" ? document.querySelector("#audioPopover") : null;
    const pongSoundButton = game.type === "pong" ? document.querySelector("#soundBtn[data-sound-toggle]") : null;
    if (pongSettingsButton && pongSettingsPopover) {
      const setSettingsOpen = (open) => {
        pongSettingsPopover.hidden = !open;
        pongSettingsPopover.classList.toggle("is-hidden", !open);
        pongSettingsButton.setAttribute("aria-expanded", String(open));
      };
      pongSettingsButton.addEventListener("click", () => setSettingsOpen(pongSettingsPopover.hidden));
      document.addEventListener("pointerdown", (event) => {
        if (!pongSettingsPopover.hidden && !pongSettingsPopover.contains(event.target) && event.target !== pongSettingsButton) setSettingsOpen(false);
      });
      document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && !pongSettingsPopover.hidden) {
          setSettingsOpen(false);
          pongSettingsButton.focus({ preventScroll: true });
        }
      });
    }
    pongSoundButton?.addEventListener("click", () => {
      const enabled = pongSoundButton.getAttribute("aria-pressed") !== "true";
      pongSoundButton.setAttribute("aria-pressed", String(enabled));
      const soundCopy = PONG_SHELL_COPY[locale] || PONG_SHELL_COPY.en;
      pongSoundButton.textContent = `${soundCopy.sound}: ${enabled ? soundCopy.soundOn : soundCopy.soundOff}`;
    });
    let tetrisFocusedControl = null;
    const rememberTetrisFocus = (event) => {
      if (game.type !== "tetris") return;
      tetrisFocusedControl = event.target?.closest?.("button, input, select, textarea") || null;
    };
    document.addEventListener("focusin", rememberTetrisFocus, { capture: true });
    document.addEventListener("pointerdown", (event) => {
      if (game.type === "tetris" && !event.target?.closest?.("button, input, select, textarea")) tetrisFocusedControl = null;
    }, { capture: true });
    if (!els.instruction) {
      const legacyInstruction = [...document.querySelectorAll(".main-copy > p")].find((node) => !node.id);
      if (legacyInstruction) legacyInstruction.hidden = true;
      els.instruction = document.createElement("p");
      els.instruction.id = "mainInstruction";
      els.instruction.className = "tagline";
      els.objective.insertAdjacentElement("afterend", els.instruction);
    }

    els.locale.innerHTML = LOCALES.map(([value, label]) => `<option value="${value}">${label}</option>`).join("");
    els.locale.value = locale;
    const syncCheckersShellContract = () => {
      if (game.type !== "checkers") return;
      const ui = CHECKERS_UI[locale] || CHECKERS_UI.en;
      const progress = document.querySelector("[data-wp-main-progress]");
      if (progress) {
        const label = progress.querySelector("strong");
        const value = progress.querySelector("span");
        if (label) label.textContent = copy(locale, "objective");
        if (value) value.textContent = ui.objective;
      }
      const settings = document.querySelector("#audioMenuBtn");
      const popover = document.querySelector("#audioPopover");
      const sound = document.querySelector("#soundBtn[data-sound-toggle]");
      if (settings) {
        settings.setAttribute("aria-label", copy(locale, "settings") || "Settings");
        settings.title = copy(locale, "settings") || "Settings";
      }
      if (popover) popover.setAttribute("aria-label", copy(locale, "settings") || "Settings");
      const titleNode = document.querySelector(".settings-title");
      if (titleNode) titleNode.textContent = copy(locale, "settings") || "Settings";
      if (sound) sound.textContent = `${copy(locale, "sound") || "Sound"}: ${sound.getAttribute("aria-pressed") !== "false" ? (copy(locale, "soundOn") || "On") : (copy(locale, "soundOff") || "Off")}`;
      document.querySelector("#localeSelect")?.setAttribute("aria-label", copy(locale, "language"));
    };
    window.addEventListener("wonder:locale-change", syncCheckersShellContract);
    setTimeout(syncCheckersShellContract, 0);
    if (game.type === "checkers") {
      const settings = document.querySelector("#audioMenuBtn");
      const popover = document.querySelector("#audioPopover");
      const sound = document.querySelector("#soundBtn[data-sound-toggle]");
      const setSettingsOpen = (open) => {
        if (!popover || !settings) return;
        popover.hidden = !open;
        popover.classList.toggle("is-hidden", !open);
        settings.setAttribute("aria-expanded", String(open));
      };
      settings?.addEventListener("click", () => setSettingsOpen(Boolean(popover?.hidden)));
      sound?.addEventListener("click", () => {
        const enabled = sound.getAttribute("aria-pressed") !== "true";
        sound.setAttribute("aria-pressed", String(enabled));
        syncCheckersShellContract();
      });
      document.addEventListener("pointerdown", (event) => {
        if (popover && !popover.hidden && !popover.contains(event.target) && event.target !== settings) setSettingsOpen(false);
      });
      document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && popover && !popover.hidden) {
          setSettingsOpen(false);
          settings?.focus({ preventScroll: true });
        }
      });
    }
    const persistLocale = () => {
      locale = els.locale.value;
      window.WonderI18n?.setLocale?.(locale, { navigate: false, dispatch: false });
      // Popular-game routes own their in-place locale switch. Keep the
      // document language/direction and the Guide runtime on the same event so
      // static localized first paint and dynamic selector changes cannot drift.
      document.documentElement.lang = locale;
      document.documentElement.dir = locale === "ar" ? "rtl" : "ltr";
      window.dispatchEvent(new CustomEvent("wonder:locale-change", { detail: { locale } }));
      try { localStorage.setItem("weightPlayLocale", locale); } catch {}
      if (game.type === "snake") {
        if (state.messageKey === "hintObjective") state.message = `${copy(locale, "hint")}: ${copy(locale, game.objective)}`;
        else if (state.messageKey === "snakeReady") state.message = SNAKE_READY[locale] || SNAKE_READY.en;
        else if (state.messageKey === "snakeObstacleCue") state.message = SNAKE_OBSTACLE_CUE[locale] || SNAKE_OBSTACLE_CUE.en;
        else if (state.messageKey === "snakeModePreview") state.message = snakeModePreview(locale, state.modeKey);
        else if (state.messageKey === "snakeFoodRoute") state.message = (SNAKE_ROUTE_CUE[locale] || SNAKE_ROUTE_CUE.en).status;
        else if (state.messageKey === "snakeRunning") state.message = snakeInstruction(locale);
        else if (state.messageKey === "snakeFood") state.message = snakeCopy(locale, "collected", state.food);
        else if (state.messageKey === "snakeMilestone") state.message = snakeCopy(locale, "milestone", state.food);
      }
      if (game.type === "checkers") {
        const messageKeys = {
          checkersInvalid: "invalid",
          checkersSelected: "selected",
          checkersCaptured: "captured",
          checkersPromoted: "promoted",
          checkersAiMoved: "aiMoved",
          checkersHint: "hint",
        };
        state.message = state.messageKey === "checkersTurnSummary"
          ? checkersTurnSummary(locale, state)
          : messageKeys[state.messageKey]
          ? checkersCopy(locale, messageKeys[state.messageKey])
          : document.body.dataset.screen === "battle"
            ? checkersStatusCopy(locale, state)
            : state.message;
      }
      if (game.type === "wordle" && state.messageKey === "wordleHint") state.message = wordleHint(locale, state.target[0]);
      if (game.type === "wordle" && state.messageKey === "ready") state.message = copy(locale, "ready");
      if (game.type === "hangman") {
        if (state.messageKey === "hangmanHint") state.message = hangmanHint(locale, state.target.length, state.theme);
        else if (state.messageKey === "hangmanMiss") state.message = hangmanMiss(locale, state.lastLetter, state.misses);
        else if (state.messageKey === "hangmanUsed") state.message = `${state.lastLetter}: ${hangmanAlreadyUsed(locale)}`;
      }
      if (game.type === "mahjong" && state.messageKey?.startsWith("mj:")) state.message = window.WPMahjong.copy(locale)[state.messageKey.slice(3)] || window.WPMahjong.copy(locale).rule;
      if (game.type === "mahjong" && state.messageKey === "mahjongMismatch") {
        state.message = window.WPMahjong.copy(locale).mismatch;
      }
      if (game.type === "tetris" && state.messageKey === "tetrisLineClear") {
        state.message = tetrisLineClearCopy(locale, state.lines);
      }
      if (game.type === "tetris" && state.messageKey === "tetrisProgress") {
        state.message = tetrisProgressCopy(locale, state.lines);
      }
      if (game.type === "tetris" && state.messageKey === "tetrisHint") {
        state.message = tetrisHintCopy(locale, state);
      }
      if (game.type === "breakout" && state.messageKey === "breakoutAim") {
        const targetIndex = breakoutTargetIndex(state);
        state.message = targetIndex >= 0 ? breakoutAimCopy(locale, state.paddle + 1) : breakoutEmptyCopy(locale, state.paddle + 1);
      } else if (game.type === "breakout" && state.messageKey === "breakoutMiss") {
        state.message = breakoutMissStateCopy(locale, state);
      } else if (game.type === "breakout" && state.messageKey === "breakoutRoute") {
        state.message = breakoutStateCopy(locale, state);
      }
      renderShell();
      if (game.type === "breakout" && document.body.dataset.screen === "stage") renderStage();
      if (document.body.dataset.screen === "result") renderResult();
      render();
    };
    els.locale.addEventListener("change", persistLocale);
    const announce = (message, tone = "", messageKey = "") => { state.message = message; state.tone = tone; state.messageKey = messageKey; if (!actionLesson?.active && !els.message.classList.contains('arcade-action-lesson')) els.message.textContent = message; els.message.dataset.tone = tone; };
    const renderBreakoutResult = () => {
      if (game.type !== "breakout") return;
      const flow = breakoutFlowCopy(locale);
      const ui = breakoutMainCopy(locale);
      const stage = state.stage || 1;
      const progress = readBreakoutProgress();
      const best = readBestScore(gameId);
      els.resultTitle.textContent = `${ui.stageLabel(stage)} · ${state.success ? flow.resultWin : flow.resultLoss}`;
      els.resultCopy.textContent = copy(locale, state.success ? "successCopy" : "failureCopy");
      els.result.dataset.outcome = state.success ? "win" : "loss";
      els.resultStats.innerHTML = [[copy(locale, "score"), state.score], [breakoutShotsLabel(locale), state.shots], [copy(locale, "best"), Math.max(best, state.score)]]
        .map(([label, value]) => `<span class="stat breakout-result-stat"><span class="stat-label">${label}</span><strong>${value}</strong></span>`).join("");
      if (els.resultGoal) {
        els.resultGoal.hidden = false;
        els.resultGoal.textContent = breakoutResultGoalCopy(locale, state.shots, stage);
      }
      if (els.resultStages) { els.resultStages.hidden = false; els.resultStages.textContent = flow.stages; }
      if (els.nextStage) {
        els.nextStage.hidden = false;
        els.nextStage.textContent = flow.next;
        els.nextStage.disabled = stage >= BREAKOUT_STAGE_TOTAL || stage + 1 > progress.highestUnlocked;
        els.nextStage.setAttribute("aria-disabled", String(els.nextStage.disabled));
      }
      if (els.retry) { els.retry.hidden = false; els.retry.textContent = flow.replay; }
      if (els.home) els.home.hidden = true;
    };
    const show = (screen) => {
      if (screen !== "battle") actionLesson?.stop();
      const breakoutResult = game.type === "breakout" && screen === "result";
      const checkersResult = game.type === "checkers" && screen === "result";
      const battleResult = breakoutResult || checkersResult || (sharedFrame && game.type === "snake" && screen === "result");
      const targetScene = screen === "result" ? "battle" : screen;
      const previousScene = document.body.dataset.screen;
      const sceneRoots = { main: els.main, stage: els.stage, battle: els.battle };
      const targetSceneRoot = game.type === "breakout" ? sceneRoots[targetScene] : null;
      const outgoingScene = game.type === "breakout" && sceneRoots[previousScene] && previousScene !== targetScene ? sceneRoots[previousScene] : null;
      const leavingBreakoutResult = game.type === "breakout" && document.body.hasAttribute("data-wp-result-active") && screen !== "result";
      if (targetSceneRoot) {
        window.clearTimeout(targetSceneRoot._wpBreakoutExitTimer);
        delete targetSceneRoot._wpBreakoutExitTimer;
        delete targetSceneRoot.dataset.wpBreakoutLeaving;
        targetSceneRoot.style.removeProperty("z-index");
      }
      if (outgoingScene) {
        window.clearTimeout(outgoingScene._wpBreakoutExitTimer);
        outgoingScene.dataset.wpBreakoutLeaving = "";
        outgoingScene.inert = true;
        outgoingScene.setAttribute("aria-hidden", "true");
        outgoingScene.style.setProperty("z-index", "60", "important");
        outgoingScene._wpBreakoutExitTimer = window.setTimeout(() => {
          if (document.body.dataset.screen === previousScene) return;
          outgoingScene.hidden = true;
          delete outgoingScene.dataset.wpBreakoutLeaving;
          outgoingScene.style.removeProperty("z-index");
          delete outgoingScene._wpBreakoutExitTimer;
        }, 170);
      }
      if (leavingBreakoutResult) {
        window.clearTimeout(els.result._wpBreakoutExitTimer);
        els.result.inert = true;
        els.result.dataset.wpBreakoutLeaving = "";
        window.WPBreakoutI9Frame?.animateResultExit();
        els.result._wpBreakoutExitTimer = window.setTimeout(() => {
          if (!els.result.hasAttribute("data-wp-breakout-leaving")) return;
          els.result.hidden = true;
          els.result.inert = false;
          delete els.result.dataset.wpBreakoutLeaving;
          document.body.removeAttribute("data-wp-result-active");
          if (els.battlePanel) els.battlePanel.hidden = false;
          delete els.result._wpBreakoutExitTimer;
        }, 170);
      } else if (game.type === "breakout" && els.result) {
        window.clearTimeout(els.result._wpBreakoutExitTimer);
        delete els.result._wpBreakoutExitTimer;
        delete els.result.dataset.wpBreakoutLeaving;
      }
      els.main.hidden = screen !== "main" && outgoingScene !== els.main;
      if (els.stage) els.stage.hidden = screen !== "stage" && outgoingScene !== els.stage;
      els.battle.hidden = screen !== "battle" && !battleResult && outgoingScene !== els.battle;
      (__wpNotifyMeasurement(), els.result.hidden = screen !== "result" && !leavingBreakoutResult);
      if (game.type === "breakout") {
        if (els.battlePanel) els.battlePanel.hidden = breakoutResult || leavingBreakoutResult;
        els.result.inert = leavingBreakoutResult;
        if (!leavingBreakoutResult) document.body.toggleAttribute("data-wp-result-active", breakoutResult);
        if (breakoutResult && state.success) saveBreakoutClear(state.stage);
        if (breakoutResult) renderBreakoutResult();
        if (breakoutResult) window.WPBreakoutI9Frame?.animateResult();
      }
      if (game.type === "checkers") {
        els.result?.setAttribute("data-wp-battle-substate", "result");
        if (els.battlePanel) {
          els.battlePanel.hidden = checkersResult;
          els.battlePanel.inert = checkersResult;
        }
        document.body.toggleAttribute("data-wp-result-active", checkersResult);
      }
      document.body.dataset.screen = battleResult ? "battle" : screen;
      if (game.type === "breakout") {
        window.dispatchEvent(new CustomEvent("weightplay:breakout-screen", {
          detail: { screen: battleResult ? "battle" : screen, exiting: outgoingScene ? previousScene : null },
        }));
      }
      if (game.type === "snake") document.querySelectorAll(".game-page-info").forEach((guide) => { guide.hidden = screen !== "main"; });
      document.documentElement.classList.toggle("popular-checkers-active", game.type === "checkers" && screen !== "main");
      document.documentElement.classList.toggle("popular-tic-tac-toe-active", game.type === "tic" && screen !== "main");
      document.documentElement.classList.toggle("popular-breakout-active", game.type === "breakout" && screen !== "main");
      document.documentElement.classList.toggle("popular-chess-active", game.type === "chess" && screen !== "main");
      window.dispatchEvent(new Event("weightplay:shell-sync"));
      if (game.type === "tetris" && screen !== "main") window.scrollTo({ top: 0, left: 0, behavior: "auto" });
      if (game.type === "breakout" && screen !== "main") window.scrollTo({ top: 0, left: 0, behavior: "auto" });
      { const __wpNextScreen = ({main:"main",stage:"stage",battle:"battle"})[screen] ?? null;
        if (["result"].includes(screen) && __wpMeasurement.started && !__wpMeasurement.ended) { __wpMeasurement.ended = true; __wpMeasurement.outcome = "complete"; }
        else if (true && (__wpNextScreen === "main" || __wpNextScreen === "stage") && __wpMeasurement.screen === "battle" && __wpMeasurement.started && !__wpMeasurement.ended) { __wpMeasurement.ended = true; __wpMeasurement.outcome = "abandon"; }
        __wpMeasurement.screen = __wpNextScreen; __wpNotifyMeasurement(); }
    };
    let snakeTimer = null;
    const ticUiClock = game.type === "tic" ? window.WeightPlayTicUiClock : null;
    let ticResultTimer = null;
    let ticResultMinimumTimer = null;
    let ticReplyTimer = null;
    const stopCheckersAiTimer = () => { if (checkersAiTimer) { window.clearTimeout(checkersAiTimer); checkersAiTimer = null; } };
    const stopTicResultTimer = () => {
      if (ticResultTimer !== null) { (ticUiClock || window).clearTimeout(ticResultTimer); ticResultTimer = null; }
      if (ticResultMinimumTimer !== null) { (ticUiClock || window).clearTimeout(ticResultMinimumTimer); ticResultMinimumTimer = null; }
    };
    const awaitTicWinningPresentation = () => {
      const completed = state, clock = ticUiClock || window;
      const complete = () => {
        stopTicResultTimer();
        if (state !== completed || !completed.done || document.body.dataset.screen !== "battle") return;
        renderResult(); show("result");
      };
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce), (forced-colors: active)").matches;
      if (reduced) {
        ticResultTimer = clock.setTimeout(complete, 0);
        return;
      }
      // Require the winning cells to finish and retain a pausable reading
      // interval. The bounded fallback also covers missing CSS animations.
      let minimumElapsed = false, animationFinished = false;
      const maybeComplete = () => {
        if (minimumElapsed && animationFinished && state === completed) complete();
      };
      const animations = [...document.querySelectorAll("#battleScreen .tic-cell.winning")]
        .flatMap(cell => typeof cell.getAnimations === "function" ? cell.getAnimations() : []);
      Promise.allSettled(animations.map(animation => animation.finished)).then(() => {
        animationFinished = true;
        maybeComplete();
      });
      ticResultMinimumTimer = clock.setTimeout(() => {
        ticResultMinimumTimer = null;
        minimumElapsed = true;
        maybeComplete();
      }, 600);
      ticResultTimer = clock.setTimeout(complete, 1200);
    };
    const stopTicReplyTimer = () => { if (state) state.ticThinking = false; if (ticReplyTimer) { (ticUiClock || window).clearTimeout(ticReplyTimer); ticReplyTimer = null; } };
    let checkersLeaveDialog = null;
    let checkersLeaveReturnFocus = null;
    let checkersResumeAi = false;
    const checkersLeaveUi = () => CHECKERS_LEAVE_COPY[locale] || CHECKERS_LEAVE_COPY.en;
    const closeCheckersLeaveDialog = (restoreFocus = true, resumeAi = true) => {
      if (!checkersLeaveDialog?.open) return;
      checkersLeaveDialog.close();
      if (els.battlePanel) els.battlePanel.inert = false;
      const shouldResumeAi = checkersResumeAi && resumeAi && !state.done;
      checkersResumeAi = false;
      if (restoreFocus) checkersLeaveReturnFocus?.focus({ preventScroll: true });
      checkersLeaveReturnFocus = null;
      if (shouldResumeAi) runCheckersAi();
    };
    const openCheckersLeaveDialog = () => {
      if (game.type !== "checkers" || state.done || checkersLeaveDialog?.open) return;
      const ui = checkersLeaveUi();
      checkersResumeAi = Boolean(checkersAiTimer);
      stopCheckersAiTimer();
      if (!checkersLeaveDialog) {
        checkersLeaveDialog = document.createElement("dialog");
        checkersLeaveDialog.className = "checkers-leave-dialog";
        checkersLeaveDialog.dataset.wpBattleSubstate = "leave-confirm";
        checkersLeaveDialog.setAttribute("aria-labelledby", "checkersLeaveTitle");
        checkersLeaveDialog.innerHTML = '<div class="checkers-leave-card"><h2 id="checkersLeaveTitle"></h2><p data-checkers-leave-copy></p><div class="checkers-leave-actions"><button type="button" class="primary" data-checkers-continue></button><button type="button" class="secondary" data-checkers-main></button></div></div>';
        els.battle.querySelector(".battle-canvas")?.append(checkersLeaveDialog);
        checkersLeaveDialog.addEventListener("cancel", (event) => {
          event.preventDefault();
          closeCheckersLeaveDialog(true, true);
        });
        checkersLeaveDialog.querySelector("[data-checkers-continue]")?.addEventListener("click", () => closeCheckersLeaveDialog(true, true));
        checkersLeaveDialog.querySelector("[data-checkers-main]")?.addEventListener("click", () => {
          closeCheckersLeaveDialog(false, false);
          trackCheckers("main_return", { from: "battle_confirmed" });
          show("main");
          state = makeState(game.type);
          render();
          els.start?.focus({ preventScroll: true });
        });
        checkersLeaveDialog.addEventListener("keydown", (event) => {
          if (event.key !== "Tab") return;
          const buttons = [...checkersLeaveDialog.querySelectorAll("button:not(:disabled)")];
          if (!buttons.length) return;
          const first = buttons[0], last = buttons[buttons.length - 1];
          if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
          else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
        });
      }
      checkersLeaveDialog.querySelector("#checkersLeaveTitle").textContent = ui.title;
      checkersLeaveDialog.querySelector("[data-checkers-leave-copy]").textContent = ui.text;
      checkersLeaveDialog.querySelector("[data-checkers-continue]").textContent = ui.continue;
      checkersLeaveDialog.querySelector("[data-checkers-main]").textContent = ui.main;
      checkersLeaveReturnFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      if (els.battlePanel) els.battlePanel.inert = true;
      checkersLeaveDialog.showModal();
      checkersLeaveDialog.querySelector("[data-checkers-continue]")?.focus({ preventScroll: true });
    };
    let snakeFlashTimer = null;
    let snakeRouteCueTimer = null;
    let snakeMilestoneTimer = null;
    const stopSnakeTimer = () => { if (snakeTimer) { window.clearTimeout(snakeTimer); snakeTimer = null; } if (snakeFlashTimer) { window.clearTimeout(snakeFlashTimer); snakeFlashTimer = null; } if (snakeRouteCueTimer) { window.clearTimeout(snakeRouteCueTimer); snakeRouteCueTimer = null; } if (snakeMilestoneTimer) { window.clearTimeout(snakeMilestoneTimer); snakeMilestoneTimer = null; } };
    const nextSnakeRunNumber = () => {
      const runKey = `${key(gameId)}_runs`;
      let runNumber = 0;
      try { runNumber = Number(localStorage.getItem(runKey) || 0) + 1; localStorage.setItem(runKey, String(runNumber)); } catch { runNumber = 1; }
      return Math.max(1, runNumber);
    };
    const snakeTickMs = () => Math.max(180, SNAKE_TICK_MS - state.food * 20);
    const snakeGoalLabel = () => state.milestoneReached ? snakeCopy(locale, "nextGoal", state.goalFood + 2) : snakeCopy(locale, "goal", state.goalFood);
    let breakoutLeaveReturnFocus = null;
    const closeBreakoutLeaveDialog = (restoreFocus = true) => {
      if (els.breakoutLeaveDialog?.open) els.breakoutLeaveDialog.close();
      if (els.battlePanel) els.battlePanel.inert = false;
      if (restoreFocus) breakoutLeaveReturnFocus?.focus({ preventScroll: true });
      breakoutLeaveReturnFocus = null;
    };
    const openBreakoutLeaveDialog = () => {
      if (game.type !== "breakout" || state.done || !els.breakoutLeaveDialog || els.breakoutLeaveDialog.open) return;
      const ui = breakoutFlowCopy(locale);
      if (els.breakoutLeaveTitle) els.breakoutLeaveTitle.textContent = ui.leaveTitle;
      if (els.breakoutLeaveText) els.breakoutLeaveText.textContent = ui.leaveText(state.stage || 1, state.shots || 0, state.score || 0);
      if (els.breakoutLeaveContinue) els.breakoutLeaveContinue.textContent = ui.continue;
      if (els.breakoutLeaveStages) els.breakoutLeaveStages.textContent = ui.returnStages;
      breakoutLeaveReturnFocus = document.activeElement;
      if (els.battlePanel) els.battlePanel.inert = true;
      els.breakoutLeaveDialog.showModal(); window.WPBreakoutI9Frame?.animateOverlay(els.breakoutLeaveDialog);
      els.breakoutLeaveContinue?.focus({ preventScroll: true });
    };
    const startBreakoutStage = (stage = 1) => {
      const requestedStage = Math.max(1, Math.min(BREAKOUT_STAGE_TOTAL, Number(stage) || 1));
      if (requestedStage > readBreakoutProgress().highestUnlocked) {
        announce(breakoutFlowCopy(locale).lockedHint, "", "breakoutStageLocked");
        openBreakoutStages();
        return false;
      }
      stopTetrisTimer(); stopSnakeTimer(); stopTicResultTimer(); stopTicReplyTimer(); stopCheckersAiTimer();
      state = makeState("breakout");
      state.stage = requestedStage;
      state.pattern = breakoutPatternForStage(state.stage);
      state.brickCount = breakoutBrickCountForStage(state.stage);
      state.bricks = breakoutBricksForStage(state.stage);
      show("battle");
      __wpMeasurement.roundKey = {}; __wpMeasurement.restart = false; __wpMeasurement.started = true; __wpMeasurement.ended = false; __wpMeasurement.outcome = "complete"; __wpMeasurement.screen = "battle"; __wpNotifyMeasurement();
      announce(breakoutStateCopy(locale, state), "", "breakoutAim");
      render();
      els.message?.focus({ preventScroll: true });
      return true;
    };
    const openBreakoutStages = () => {
      stopTetrisTimer(); stopSnakeTimer(); stopTicResultTimer(); stopTicReplyTimer(); stopCheckersAiTimer();
      state = makeState("breakout");
      state.stage = readBreakoutProgress().highestUnlocked;
      show("stage");
      renderStage();
      render();
    };
    const start = (entry = "start") => { actionLesson?.stop(); stopTetrisTimer(); stopSnakeTimer(); stopTicResultTimer(); stopTicReplyTimer(); stopCheckersAiTimer(); const previousHangman = game.type === "hangman" ? { target: state.target, theme: state.theme } : null; const previousMahjongKey = game.type === "mahjong" ? state.layoutKey : ""; const previousMahjongDepth = game.type === "mahjong" ? state.depth : "standard"; const previousWordle = game.type === "wordle" ? { target: state.target, wordKey: state.wordKey } : null; state = makeState(game.type); if (game.type === "hangman") { const round = entry === "restart" && previousHangman ? previousHangman : HANGMAN_WORDS[hangmanRoundIndex++ % HANGMAN_WORDS.length]; Object.assign(state, round); } if (game.type === "mahjong") { const mastery = entry === "mastery" || (entry === "restart" && previousMahjongDepth === "mastery"); const layout = mastery ? MAHJONG_MASTERY_LAYOUT : entry === "restart" && previousMahjongKey ? MAHJONG_LAYOUTS.find((candidate) => candidate.key === previousMahjongKey) || MAHJONG_LAYOUTS[0] : MAHJONG_LAYOUTS[mahjongRoundIndex++ % MAHJONG_LAYOUTS.length]; state.tiles = [...layout.tiles]; state.layoutKey = layout.key; state.depth = mastery ? "mastery" : "standard"; state.targetPairs = mastery ? 12 : 6; Object.assign(state, window.WPMahjong.create(state.layoutKey, state.depth)); } if (game.type === "wordle") { const word = entry === "restart" && previousWordle ? previousWordle : WORDLE_WORDS[wordleRoundIndex++ % WORDLE_WORDS.length]; Object.assign(state, word); } if (game.type === "snake") { state.runNumber = nextSnakeRunNumber(); state.goalFood = snakeGoalForRun(state.runNumber); state.modeKey = snakeModeForRun(state.runNumber); state.obstacles = snakeObstaclesForMode(state.modeKey); state.foodCell = chooseSnakeFood(state.trail, state.obstacles); } show("battle"); trackCheckers("game_start", { entry }); const snakeModeCue = game.type === "snake" ? snakeModePreview(locale, state.modeKey) : ""; const breakoutReadyCue = game.type === "breakout" ? breakoutStateCopy(locale, state) : ""; const tetrisReadyCue = game.type === "tetris" ? tetrisProgressCopy(locale, state.lines) : ""; announce(game.type === "snake" ? snakeModeCue : game.type === "checkers" ? checkersStatusCopy(locale, state) : game.type === "breakout" ? breakoutReadyCue : game.type === "tetris" ? tetrisReadyCue : game.type === "mahjong" ? window.WPMahjong.copy(locale).step : copy(locale, "ready"), "", game.type === "snake" ? "snakeModePreview" : game.type === "breakout" ? "breakoutAim" : game.type === "tetris" ? "tetrisProgress" : game.type === "mahjong" ? "mj:step" : "ready"); render();
    __wpMeasurement.roundKey = {}; __wpMeasurement.restart = false; __wpMeasurement.started = true; __wpMeasurement.ended = false; __wpMeasurement.outcome = "complete"; __wpMeasurement.screen = "battle"; __wpNotifyMeasurement();
    beginActionLesson();
};
    const renderGenericResult = () => { if (game.type === "tetris") { renderTetrisResult(); return; } const best = readBestScore(gameId); const ticOutcome = TIC_OUTCOME_COPY[locale] || TIC_OUTCOME_COPY.en; const masteryCopy = MAHJONG_MASTERY_COPY[locale] || MAHJONG_MASTERY_COPY.en; const checkersOutcome = game.type === "checkers" ? state.outcome || (state.success ? "win" : "loss") : ""; els.resultTitle.textContent = game.type === "checkers" ? checkersCopy(locale, `${checkersOutcome}Title`) : game.type === "tic" && state.outcome ? ticOutcome[`${state.outcome}Title`] : state.success ? copy(locale, "success") : copy(locale, "failure"); const baseCopy = game.type === "checkers" ? checkersCopy(locale, `${checkersOutcome}Copy`) : game.type === "tic" && state.outcome ? ticOutcome[`${state.outcome}Copy`] : state.success ? copy(locale, "successCopy") : copy(locale, "failureCopy"); els.resultCopy.textContent = game.type === "wordle" ? `${baseCopy} ${(WORDLE_RESULT_COPY[locale] || WORDLE_RESULT_COPY.en)(state.target)}` : game.type === "hangman" ? `${baseCopy} ${(HANGMAN_RESULT_COPY[locale] || HANGMAN_RESULT_COPY.en)(state.target)}` : game.type === "mahjong" ? `${baseCopy} ${state.depth === "mastery" ? masteryCopy.result : `${MAHJONG_RESULT_COPY[locale] || MAHJONG_RESULT_COPY.en} ${masteryCopy.button}.`}` : baseCopy; els.result.dataset.outcome = game.type === "checkers" ? checkersOutcome : game.type === "tic" ? state.outcome : state.success ? "win" : "loss"; els.resultStats.innerHTML = `<span class="stat">${copy(locale, "score")}<strong>${state.score}</strong></span><span class="stat">${copy(locale, "moves")}<strong>${state.moves}</strong></span><span class="stat">${copy(locale, "best")}<strong>${Math.max(best, state.score)}</strong></span>`; if (els.resultGoal) { (__wpNotifyMeasurement(), els.resultGoal.hidden = !["breakout", "tetris"].includes(game.type)); if (game.type === "breakout") els.resultGoal.textContent = breakoutResultGoalCopy(locale, state.shots, state.stage || 1); if (game.type === "tetris") els.resultGoal.textContent = tetrisResultTargetCopy(locale, state.moves); } if (els.mastery) { els.mastery.hidden = game.type !== "mahjong" || !state.success || state.depth === "mastery"; els.mastery.textContent = masteryCopy.button; } };
    const renderResult = () => {
      renderGenericResult();
      if (game.type === "snake") window.WPSnakeFeedback?.render(els, state.snakeCollision, locale);
    };
    const finish = (success) => { if (state.done) return; stopTetrisTimer(); stopSnakeTimer(); stopTicResultTimer(); stopTicReplyTimer(); stopCheckersAiTimer(); state.done = true; state.success = success; state.score = success ? Math.max(state.score, state.moves * 10 + 100) : state.score; const best = readBestScore(gameId); if ((game.type === "snake" || success) && state.score > best) { try { localStorage.setItem(key(gameId), String(state.score)); } catch {} } if (game.type === "breakout" && success) { const completedState = state; render(); window.setTimeout(() => { if (state !== completedState || !completedState.done || document.body.dataset.screen !== "battle") return; renderResult(); show("result"); }, 230); __wpMeasurement.ended = true; __wpMeasurement.outcome = "win"; if (__wpMeasurement.screen === "battle") __wpMeasurement.screen = null; __wpNotifyMeasurement(); return; } if (game.type === "checkers") trackCheckers("match_result", { outcome: state.outcome, score: state.score }); if (game.type === "tic" && (state.winningCells?.length === 3 || state.outcome === "draw")) { show("battle"); awaitTicWinningPresentation(); return; } renderResult(); show("result");
    __wpMeasurement.ended = true; __wpMeasurement.outcome = (success ? "win" : "lose"); if (__wpMeasurement.screen === "battle") __wpMeasurement.screen = null; __wpNotifyMeasurement();
};
    const snakeSharedSettingsOpen = () => sharedFrame && Boolean(document.querySelector("#battleScreen .wp-frame-popover:not([hidden])"));
    const moveSnake = () => {
      if (game.type !== "snake" || state.done || !state.started || snakeSharedSettingsOpen()) return;
      const [dx, dy] = SNAKE_DELTAS[state.direction];
      const head = state.trail[0];
      const headX = head % SNAKE_GRID_SIZE;
      const headY = Math.floor(head / SNAKE_GRID_SIZE);
      const nextX = (headX + dx + SNAKE_GRID_SIZE) % SNAKE_GRID_SIZE;
      const nextY = (headY + dy + SNAKE_GRID_SIZE) % SNAKE_GRID_SIZE;
      const next = nextY * SNAKE_GRID_SIZE + nextX;
      state.moves += 1;
      const eats = next === state.foodCell;
      const hitsBody = state.trail.includes(next) && !(next === state.trail[state.trail.length - 1] && !eats);
      const hitsObstacle = state.obstacles.includes(next);
      if (hitsBody || hitsObstacle) {
        state.trail = [next, ...state.trail];
        state.snakeCollision = {
          kind: hitsObstacle ? "obstacle" : "body", cell: next,
          trail: [...state.trail], obstacles: [...state.obstacles], foodCell: state.foodCell,
        };
        finish(false);
        return;
      }
      state.trail = [next, ...state.trail];
      if (eats) {
        state.food += 1;
        state.foodFlashCell = next;
        if (!state.milestoneReached && state.food >= state.goalFood) {
          state.milestoneReached = true;
          state.milestoneCueActive = true;
          announce(snakeCopy(locale, "milestone", state.food), "good", "snakeMilestone");
          if (snakeMilestoneTimer) window.clearTimeout(snakeMilestoneTimer);
          snakeMilestoneTimer = window.setTimeout(() => {
            snakeMilestoneTimer = null;
            state.milestoneCueActive = false;
            if (state.messageKey === "snakeMilestone") {
              state.message = snakeInstruction(locale);
              state.messageKey = "snakeRunning";
              state.tone = "";
            }
            if (!state.done) render();
          }, 1800);
        } else {
          announce(snakeCopy(locale, "collected", state.food), "good", "snakeFood");
        }
        state.score = state.food * 10 + (state.milestoneReached ? 20 : 0);
        state.foodCell = chooseSnakeFood(state.trail, state.obstacles);
        state.foodCueCell = state.foodCell;
        if (state.messageKey !== "snakeMilestone") {
          announce((SNAKE_ROUTE_CUE[locale] || SNAKE_ROUTE_CUE.en).status, "", "snakeFoodRoute");
        }
        if (snakeFlashTimer) window.clearTimeout(snakeFlashTimer);
        snakeFlashTimer = window.setTimeout(() => { state.foodFlashCell = -1; if (!state.done) render(); }, 520);
        if (snakeRouteCueTimer) window.clearTimeout(snakeRouteCueTimer);
        snakeRouteCueTimer = window.setTimeout(() => {
          snakeRouteCueTimer = null;
          state.foodCueCell = -1;
          if (state.messageKey === "snakeFoodRoute") {
            state.message = snakeInstruction(locale);
            state.messageKey = "snakeRunning";
            state.tone = "";
          }
          if (!state.done) render();
        }, 1100);
      }
      else state.trail.pop();
      render();
    };
    const scheduleSnakeTick = () => { if (game.type === "snake" && state.started && !state.done && !actionLesson?.active && !snakeSharedSettingsOpen()) snakeTimer = window.setTimeout(() => { moveSnake(); scheduleSnakeTick(); }, snakeTickMs()); };
    const beginSnake = (direction = state.direction) => {
      if (game.type !== "snake" || state.done || state.started || actionLesson?.active) return;
      state.direction = direction;
      // The ready screen lets the player choose any of the four directions.
      // Rotate the short starting trail to match that first choice so a
      // valid-looking Down tap cannot immediately drive into the body that
      // was rendered for the default Up direction.
      state.trail = snakeTrailForDirection(direction);
      if (state.trail.includes(state.foodCell)) state.foodCell = chooseSnakeFood(state.trail, state.obstacles);
      state.started = true;
      announce(snakeInstruction(locale), "", "snakeRunning");
      render();
      scheduleSnakeTick();
      __wpNotifyMeasurement();
    };
    const settleCheckers = (nextPlayer) => {
      const engine = window.WPCheckersEngine;
      const winner = engine.winner(state.checkersBoard, nextPlayer);
      if (winner) {
        state.outcome = winner === engine.HUMAN ? "win" : "loss";
        finish(winner === engine.HUMAN);
        return true;
      }
      if (state.noProgressTurns >= 80) {
        state.outcome = "draw";
        finish(false);
        return true;
      }
      return false;
    };
    const runCheckersAi = () => {
      const engine = window.WPCheckersEngine;
      state.turn = engine.AI;
      state.selected = -1;
      state.forcedFrom = -1;
      announce(checkersCopy(locale, "aiTurn"), "", "checkersAiTurn");
      render();
      checkersAiTimer = window.setTimeout(() => {
        checkersAiTimer = null;
        let forcedFrom = -1;
        let madeMove = false;
        while (!state.done) {
          const move = engine.chooseAiMove(state.checkersBoard, forcedFrom);
          if (!move) break;
          const result = engine.applyMove(state.checkersBoard, move);
          state.lastMoves.ai = { ...move, promoted: result.promoted };
          state.checkersBoard = result.board;
          state.moves += 1;
          state.step += 1;
          madeMove = true;
          if (result.captured) state.captures.ai += 1;
          state.noProgressTurns = result.captured || result.promoted ? 0 : state.noProgressTurns + 1;
          trackCheckers("move_selected", { actor: "ai", from: move.from, to: move.to, capture: result.captured, promoted: result.promoted });
          if (result.promoted) break;
          const nextCaptures = result.captured ? engine.getLegalMoves(state.checkersBoard, engine.AI, move.to) : [];
          if (!nextCaptures.length) break;
          forcedFrom = move.to;
        }
        if (!madeMove) {
          state.outcome = "win";
          finish(true);
          return;
        }
        if (settleCheckers(engine.HUMAN)) return;
        state.turn = engine.HUMAN;
        state.selected = -1;
        state.forcedFrom = -1;
        announce(checkersTurnSummary(locale, state), "", "checkersTurnSummary");
        render();
      }, 700);
    };
    const action = (name, value) => {
      if (state.done) return;
      if (actionLesson?.active) {
        if (game.type === "tic" && (name !== "cell" || value !== lessonMove)) return;
        if (game.type === "checkers" && (name !== "checkers-cell" || !lessonMove || ![lessonMove.from, lessonMove.to].includes(value))) return;
        if (game.type === "snake") {
          const required = actionLesson.stepId === "steer" ? "up" : "right";
          if (name !== required || els.snakeLeave?.dialog.open || snakeSharedSettingsOpen() || document.hidden) return;
          const before = state.trail[0], food = state.food; state.direction = name; state.started = true; moveSnake();
          if (actionLesson.stepId === "steer" && state.trail[0] !== before) actionLesson.accept("steer", {accepted:true});
          else if (actionLesson.stepId === "food" && state.food > food) actionLesson.accept("food", {accepted:true});
          render(); return;
        }
      }
      if (game.type === "tic" && (state.ticThinking || name !== "cell" || !Number.isInteger(value) || value < 0 || value >= state.cells.length || state.cells[value] !== "")) return;
      if (game.type === "hangman" && name === "letter" && state.letters.includes(value)) { state.focusLetter = value; state.lastLetter = value; announce(`${value}: ${hangmanAlreadyUsed(locale)}`, "warn", "hangmanUsed"); render(); return; }
      if (game.type === "snake") {
        if (!["left", "right", "up", "down"].includes(name)) return;
        if (!state.started) { beginSnake(name); return; }
        if (SNAKE_OPPOSITE[state.direction] === name) { announce(`${copy(locale, "hint")}: ${copy(locale, "choose")} ${copy(locale, name)}`, "warn", "hintObjective"); render(); return; }
        state.foodCueCell = -1;
        if (snakeRouteCueTimer) { window.clearTimeout(snakeRouteCueTimer); snakeRouteCueTimer = null; }
        state.direction = name;
        if (state.messageKey !== "snakeMilestone") {
          state.message = "";
          state.messageKey = "";
          state.tone = "";
        }
        render();
        return;
      }
      if (game.type === "checkers") {
        const engine = window.WPCheckersEngine;
        if (name !== "checkers-cell" || state.turn !== engine.HUMAN || !Number.isInteger(value) || value < 0 || value >= state.checkersBoard.length) return;
        const legalMoves = checkersLegalMoves(state);
        const piece = state.checkersBoard[value];
        const sourceMoves = legalMoves.filter((move) => move.from === value);
        if (piece?.player === engine.HUMAN && sourceMoves.length) {
          state.selected = value;
          state.hintSource = -1;
          announce(checkersCopy(locale, "selected"), "", "checkersSelected");
          trackCheckers("piece_selected", { cell: value });
          render();
          return;
        }
        const selectedMove = legalMoves.find((move) => move.from === state.selected && move.to === value);
        if (!selectedMove) {
          announce(checkersCopy(locale, "invalid"), "warn", "checkersInvalid");
          render();
          return;
        }
        const result = engine.applyMove(state.checkersBoard, selectedMove);
        const points = (result.captured ? 60 : 15) + (result.promoted ? 40 : 0);
        state.lastMoves.human = { ...selectedMove, promoted: result.promoted, points };
        if (actionLesson?.active) { actionLesson.accept(actionLesson.stepId, {accepted:true}); lessonMove = null; }
        state.hintSource = -1;
        state.checkersBoard = result.board;
        state.moves += 1;
        state.step += 1;
        state.score += points;
        if (result.captured) state.captures.human += 1;
        state.noProgressTurns = result.captured || result.promoted ? 0 : state.noProgressTurns + 1;
        trackCheckers("move_selected", { actor: "human", from: selectedMove.from, to: selectedMove.to, capture: result.captured, promoted: result.promoted });
        if (settleCheckers(engine.AI)) return;
        const chainedCaptures = result.captured && !result.promoted
          ? engine.getLegalMoves(state.checkersBoard, engine.HUMAN, selectedMove.to)
          : [];
        if (chainedCaptures.length) {
          state.forcedFrom = selectedMove.to;
          state.selected = selectedMove.to;
          announce(checkersCopy(locale, "continueCapture"), "good", "checkersCaptured");
          render();
          return;
        }
        state.selected = -1;
        state.forcedFrom = -1;
        if (result.promoted) announce(checkersCopy(locale, "promoted"), "good", "checkersPromoted");
        runCheckersAi();
        return;
      }
      if (game.type === "tetris") {
        if (state.paused || document.querySelector('.tetris-dialog[open]')) return;
        window.WPTetrisEngine.step(state, name);
        announce(`${tetrisText().lines}: ${state.lines} · ${tetrisText().level}: ${state.level}`, state.cleared ? "good" : "", state.cleared ? "tetrisLineClear" : "tetrisProgress");
        if (state.over) finish(false);
        if (name === "drop") scheduleTetris();
        render();
        return;
      }
      state.moves += 1;
      if (game.type === "tic") {
        if (name === "cell" && state.cells[value] === "") {
          stopTicReplyTimer();
          state.rivalCell = -1;
          state.message = "";
          state.messageKey = "";
          state.tone = "";
          state.cells[value] = "X";
          window.WeightPlayAudio?.play("board.move", { ticMark: "X" });
          state.playerMoves += 1;
          if (actionLesson?.active) actionLesson.accept(actionLesson.stepId, {accepted:true});
          state.score += 20;
          const playerLine = ticWinningLine(state.cells, "X");
          if (playerLine.length === 3) {
            state.winningCells = playerLine;
            state.outcome = "win";
            finish(true);
          } else if (state.cells.every(Boolean)) {
            state.outcome = "draw";
            finish(false);
          } else {
            // Paint X alone, then give the opponent a visible decision beat.
            const round = state;
            state.ticThinking = true;
            render();
            ticReplyTimer = (ticUiClock || window).setTimeout(() => {
              ticReplyTimer = null;
              if (state !== round || state.done) return;
              const rivalMove = ticRivalMove(state.cells);
              state.ticThinking = false;
              if (rivalMove < 0) { render(); return; }
              state.cells[rivalMove] = "O";
              window.WeightPlayAudio?.play("board.move", { ticMark: "O" });
              state.aiMoves += 1;
              state.rivalCell = rivalMove;
              const rivalLine = ticWinningLine(state.cells, "O");
              if (rivalLine.length === 3) {
                state.winningCells = rivalLine; state.outcome = "loss"; finish(false);
              } else if (state.cells.every(Boolean)) {
                state.outcome = "draw"; finish(false);
              } else {
                announce(ticRivalReplyCopy(locale, rivalMove), "good", "ticRivalReply");
              }
              render();
            }, 700);
          }
        }
      } else if (game.type === "chess") { if (name === "move") { state.step += 1; state.score += 30; if (state.step >= 3) finish(true); }
      } else if (game.type === "mahjong") { if (name === "tile" && state.tiles[value]) { const response = window.WPMahjong.select(state, value, locale); announce(response.text, response.tone || "", response.key || ""); if (state.matched >= state.targetPairs) { state.focusTile = -1; finish(true); } }
      } else if (game.type === "wordle") { if (name === "submit") { const inputNode = document.querySelector("#wordInput"); const input = String(state.draft || inputNode?.value || "").trim().toUpperCase(); if (!/^[A-Z]{5}$/.test(input)) { state.moves -= 1; announce(window.WPWordleUI.copy(locale)[8], "warn"); inputNode?.focus(); return; } state.guesses.push(input); state.draft = ""; state.score += input === state.target ? 100 : 10; if (input === state.target) finish(true); else if (state.guesses.length >= 6) finish(false); else announce(window.WPWordleUI.copy(locale)[9], ""); }
      } else if (game.type === "hangman") { if (name === "letter") { state.letters.push(value); state.focusLetter = value; state.lastLetter = value; if (!state.target.includes(value)) { state.misses += 1; if (state.misses < 6) announce(hangmanMiss(locale, value, state.misses), "warn", "hangmanMiss"); } else state.score += 15; if ([...state.target].every((letter) => state.letters.includes(letter))) finish(true); else if (state.misses >= 6) finish(false); }
      } else if (game.type === "breakout") { if (name === "left") state.paddle = Math.max(0, state.paddle - 1); if (name === "right") state.paddle = Math.min(5, state.paddle + 1); if (["left", "right"].includes(name)) { state.message = ""; state.messageKey = ""; state.tone = ""; } if (name === "fire") { state.shots += 1; const index = breakoutTargetIndex(state); state.lastShotOutcome = index >= 0 ? "hit" : "miss"; if (index >= 0) { state.bricks[index] = false; state.score += 20; state.message = ""; state.messageKey = ""; state.tone = ""; if (state.bricks.every((brick) => !brick)) finish(true); } else announce(breakoutMissStateCopy(locale, state), "warn", "breakoutMiss"); }
      } else if (game.type === "pong") {
        if (name === "left") state.paddle = Math.max(0, state.paddle - 1);
        if (name === "right") state.paddle = Math.min(5, state.paddle + 1);
        if (["left", "right"].includes(name)) { state.message = ""; state.messageKey = ""; state.tone = ""; }
        if (name === "serve") {
          const aligned = state.paddle === state.pongTarget;
          const settledRally = state.rallies + 1;
          state.rallies = settledRally;
          if (aligned) state.score += 25;
          state.message = "";
          state.messageKey = aligned ? "pongHit" : "pongMiss";
          state.tone = aligned ? "good" : "warn";
          if (settledRally >= 5) finish(aligned && state.score === 125);
          else state.pongTarget = pongTargetForRally(settledRally);
        }
      }
      render();
    };
    const hint = () => { if (game.type === "mahjong") { state.hintPair = window.WPMahjong.pairs(state)[0] || []; announce(window.WPMahjong.copy(locale).hint, "warn", "mj:hint"); render(); return; } if (game.type === "wordle") announce(wordleHint(locale, state.target[0]), "warn", "wordleHint"); else if (game.type === "hangman") { state.moves += 1; announce(hangmanHint(locale, state.target.length, state.theme), "warn", "hangmanHint"); } else if (game.type === "mahjong") announce(`${copy(locale, "hint")}: match identical symbols.`, "warn"); else if (game.type === "tetris") announce(tetrisHintCopy(locale, state), "warn", "tetrisHint"); else if (game.type === "checkers") { const move = checkersLegalMoves(state)[0]; if (move) state.hintSource = move.from; announce(checkersCopy(locale, "hint"), "warn", "checkersHint"); } else announce(`${copy(locale, "hint")}: ${copy(locale, game.objective)}`, "warn", game.type === "snake" ? "hintObjective" : ""); render(); };
    const shell = () => {
      const searchTitle = document.head.dataset.wpSearchLocale === locale ? document.head.dataset.wpSearchTitle : "";
      if (!searchTitle && game.type === "snake") { const growthCopy = SNAKE_TEXT_GROWTH_140[locale] || SNAKE_TEXT_GROWTH_140.en; document.querySelectorAll('meta[name="description"], meta[property="og:description"], meta[name="twitter:description"]').forEach((meta) => meta.setAttribute("content", growthCopy.description)); const schemaScript = [...document.querySelectorAll('script[type="application/ld+json"]')].find((node) => { try { return JSON.parse(node.textContent)?.["@type"] === "VideoGame"; } catch { return false; } }); if (schemaScript) { try { const schema = JSON.parse(schemaScript.textContent); schema.description = growthCopy.description; schemaScript.textContent = JSON.stringify(schema); } catch {} } } const publicShell = publicChessShellCopy(game, locale) || publicPongShellCopy(game, locale); const shellEyebrow = publicShell?.eyebrow || copy(locale, "eyebrow"); const shellTagline = publicShell?.tagline || (game.type === "snake" ? (SNAKE_TEXT_GROWTH_140[locale] || SNAKE_TEXT_GROWTH_140.en).tagline : game.type === "checkers" ? checkersCopy(locale, "tagline") : copy(locale, "tagline")); document.documentElement.lang = locale; document.documentElement.dir = locale === "ar" ? "rtl" : "ltr"; document.title = searchTitle || `${title(locale, gameId)} | WeightPlay`; if (!searchTitle && game.type === "checkers") document.querySelector('meta[name="description"]')?.setAttribute("content", checkersMetaDescription(locale)); if (!searchTitle && game.type === "breakout") document.querySelector('meta[name="description"]')?.setAttribute("content", breakoutMetaDescription(locale)); els.eyebrow.textContent = shellEyebrow; els.title.textContent = (searchTitle && document.head.dataset.wpSearchName) || title(locale, gameId); els.tagline.textContent = shellTagline; els.objective.innerHTML = `<strong>${copy(locale, "objective")}:</strong> ${game.type === "checkers" ? checkersCopy(locale, "objective") : copy(locale, game.objective)}`; els.instruction.textContent = game.type === "snake" ? snakeInstruction(locale) : game.type === "checkers" ? checkersCopy(locale, "main") : copy(locale, "ready"); const progress = document.querySelector("[data-wp-main-progress]"); if (progress && game.type === "snake") { progress.querySelector("strong").textContent = copy(locale, "objective"); progress.querySelector("span").textContent = SNAKE_OBJECTIVE[locale] || SNAKE_OBJECTIVE.en; } if (progress && game.type === "hangman") { const label = progress.querySelector("strong"); const value = progress.querySelector("span"); if (label) label.textContent = copy(locale, "objective"); if (value) value.textContent = copy(locale, game.objective); } const legacyLanguageLabel = document.querySelector("#languageLabel"); if (legacyLanguageLabel) legacyLanguageLabel.textContent = copy(locale, "language"); document.querySelector("#footerText").textContent = `${title(locale, gameId)} · ${shellEyebrow}`; if (["snake", "checkers", "tetris"].includes(game.type)) { const shellCopy = SNAKE_SHELL_COPY[locale] || SNAKE_SHELL_COPY.en; document.querySelector('[data-wp-return="battle"]')?.setAttribute("aria-label", shellCopy.battleBack); document.querySelector('[data-wp-return="battle"]')?.setAttribute("title", shellCopy.battleBack); document.querySelector('[data-wp-return="main"]')?.setAttribute("aria-label", shellCopy.mainBack); document.querySelector('[data-wp-return="main"]')?.setAttribute("title", shellCopy.mainBack); } };
    const button = (label, name, extra = "", attributes = "") => `<button type="button" class="control ${extra}" data-action="${name}"${attributes}>${label}</button>`;
    const renderBoard = () => {
      if (game.type === "snake" && !state.done) window.WPSnakeFeedback?.clear(els);
      if (game.type === "snake") window.WPSnakeVisual?.render(state, locale);
      if (game.type === "snake") { const foodCell = state.foodCell; const routeCueCell = state.foodCueCell; const routeCueLabel = (SNAKE_ROUTE_CUE[locale] || SNAKE_ROUTE_CUE.en).cell; const cells = Array.from({ length: SNAKE_GRID_SIZE * SNAKE_GRID_SIZE }, (_, i) => `<span class="grid-cell ${state.trail.includes(i) ? "filled" : ""} ${i === state.trail[0] ? "snake-head" : ""} ${i === foodCell ? "food" : ""} ${i === routeCueCell ? "food-route-cue" : ""} ${state.obstacles.includes(i) ? "obstacle" : ""} ${i === state.foodFlashCell ? "food-hit" : ""}" data-cell="${i}"${state.obstacles.includes(i) ? ` aria-label="${snakeModeLabel(locale, state.modeKey)}"` : ""}${i === routeCueCell ? ` aria-label="${routeCueLabel}" data-food-route-cue="true"` : ""}></span>`).join(""); els.board.innerHTML = `<div class="grid-board snake-grid ${state.milestoneReached ? "milestone-pulse" : ""} ${state.milestoneCueActive ? "milestone-cue" : ""}" role="grid" aria-label="${snakeModeLabel(locale, state.modeKey)}" data-grid-size="${SNAKE_GRID_SIZE}" data-tick-ms="${snakeTickMs()}" data-head-cell="${state.trail[0]}" data-food-cell="${foodCell}" data-food-route-cue-cell="${routeCueCell}" data-food-count="${state.food}" data-score="${state.score}" data-run="${state.runNumber}" data-mode="${state.modeKey}" data-mode-label="${snakeModeLabel(locale, state.modeKey)}" data-obstacles="${state.obstacles.join(",")}" data-goal-food="${state.goalFood}" data-milestone-reached="${state.milestoneReached}" data-milestone-cue="${state.milestoneCueActive}" data-direction="${state.direction}" data-moves="${state.moves}" data-trail="${state.trail.join(",")}">${cells}</div>`; if (els.controls.dataset.snakeLocale !== locale) { els.controls.innerHTML = `<div class="control-row">${button(copy(locale, "up"), "up", "", " data-wp-primary-action=\"up\"")}</div><div class="control-row">${button(copy(locale, "left"), "left", "", " data-wp-primary-action=\"left\"")}${button(copy(locale, "down"), "down", "", " data-wp-primary-action=\"down\"")}${button(copy(locale, "right"), "right", "", " data-wp-primary-action=\"right\"")}</div>`; els.controls.dataset.snakeLocale = locale; } return; }
      if (game.type === "tetris") {
        renderTetris();
        return;
      } else if (game.type === "tic") { els.board.innerHTML = `<div class="tic-board" data-winning-count="${state.winningCells?.length || 0}" data-outcome="${state.outcome}">${state.cells.map((cell, i) => { const winning = state.winningCells?.includes(i); const rivalReply = state.rivalCell === i; return `<button class="tic-cell${winning ? " winning" : ""}${rivalReply ? " rival-reply" : ""}" data-action="cell" data-wp-primary-action="cell" data-value="${i}"${winning ? " data-winning-cell=\"true\"" : ""}${rivalReply ? " data-rival-reply=\"true\"" : ""} aria-label="${ticCellLabel(locale, i, cell, winning)}"${cell || state.done || state.ticThinking ? " disabled" : ""}>${cell}</button>`; }).join("")}</div>`; els.controls.innerHTML = `<div class="control-row">${button(copy(locale, "hint"), "hint")}</div>`;
      } else if (game.type === "chess") { const pieces = ["♜", "♟", "", "♚", "", "♙", "", "", "", "", "♙", "", "", "", "", "♔"]; els.board.innerHTML = `<div class="chess-board" role="group" aria-label="${copy(locale, "chess")}">${pieces.map((piece, i) => { const target = i === 6 + state.step; return `<button class="chess-cell ${target ? "target" : ""}" data-action="move" data-cell="${i}"${target ? " data-target=\"true\"" : ""} aria-label="${chessCellLabel(locale, i, piece, target)}">${piece}</button>`; }).join("")}</div>`; els.controls.innerHTML = `<div class="control-row">${button(`${copy(locale, "select")} ${state.step + 1}`, "move", "primary")}</div>`;
      } else if (game.type === "checkers") { const engine = window.WPCheckersEngine; const legalMoves = state.turn === engine.HUMAN ? checkersLegalMoves(state) : []; const selectableSources = new Set(legalMoves.map((move) => move.from)); const selectedMoves = legalMoves.filter((move) => move.from === state.selected); const targetCells = new Set(selectedMoves.map((move) => move.to)); const lastHuman = state.lastMoves.human; const lastAi = state.lastMoves.ai; const cells = state.checkersBoard.map((piece, i) => { const row = engine.rowOf(i); const column = engine.columnOf(i); const dark = (row + column) % 2 === 1; const target = targetCells.has(i); const selectable = selectableSources.has(i); const selected = state.selected === i; const hinted = state.hintSource === i; const humanFrom = lastHuman?.from === i; const humanTo = lastHuman?.to === i; const aiFrom = lastAi?.from === i; const aiTo = lastAi?.to === i; const captured = lastHuman?.captured === i || lastAi?.captured === i; const classes = ["checker-cell", dark ? "dark" : "light", target ? "target" : "", selectable ? "selectable" : "", selected ? "selected" : "", hinted ? "hinted" : "", humanFrom ? "last-human-from" : "", humanTo ? "last-human-to" : "", aiFrom ? "last-ai-from" : "", aiTo ? "last-ai-to" : "", captured ? "last-captured" : ""].filter(Boolean).join(" "); const pieceClass = piece ? `checker-piece ${piece.player === engine.AI ? "enemy" : "player"} ${piece.king ? "king" : ""}` : ""; const contents = piece ? `<span class="${pieceClass}" aria-hidden="true">${piece.king ? "★" : ""}</span>` : ""; const interactive = dark && (selectable || target || piece?.player === engine.HUMAN); const label = checkersCellLabel(locale, i, piece, target, selectable); return interactive ? `<button type="button" class="${classes}" data-cell="${i}" data-action="checkers-cell" data-value="${i}"${target ? " data-target=\"true\"" : ""}${selectable ? " data-selectable=\"true\"" : ""} aria-label="${label}" aria-pressed="${selected}">${contents}</button>` : `<div class="${classes}" data-cell="${i}" aria-label="${label}" role="gridcell">${contents}</div>`; }).join(""); els.board.innerHTML = `<div class="checkers-board" role="grid" aria-label="${checkersCopy(locale, "board")}" data-turn="${state.turn}" data-human-pieces="${state.checkersBoard.filter((piece) => piece?.player === engine.HUMAN).length}" data-ai-pieces="${state.checkersBoard.filter((piece) => piece?.player === engine.AI).length}" data-human-captures="${state.captures.human}" data-ai-captures="${state.captures.ai}" data-last-human="${checkersMoveLabel(lastHuman)}" data-last-ai="${checkersMoveLabel(lastAi)}">${cells}</div>`; els.controls.innerHTML = "";
      } else if (game.type === "mahjong") { els.board.innerHTML = window.WPMahjong.render(state, locale); els.controls.innerHTML = `<div class="control-row"><span class="round-label" role="status" aria-live="polite" aria-atomic="true">${copy(locale, "remaining")}: ${state.targetPairs - state.matched}</span></div>`;
      } else if (game.type === "wordle") { window.WPWordleUI.render({state, locale, board: els.board, controls: els.controls, submit: () => action("submit")});
      } else if (game.type === "hangman") { const word = [...state.target].map((letter) => state.letters.includes(letter) ? letter : "_ ").join(""); els.board.innerHTML = `<div class="hangman-word" data-word-key="${state.theme}" style="font-size:clamp(2rem,8vw,4rem);letter-spacing:.2em;text-align:center">${word}</div><p class="round-label">${copy(locale, "misses")}: ${state.misses}/6</p>`; els.controls.innerHTML = `<div class="letters">${"ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").map((letter) => { const used = state.letters.includes(letter); return `<button class="letter ${used ? "used" : ""}" data-action="letter" data-value="${letter}" aria-pressed="${used}" aria-label="${used ? `${letter}, ${hangmanAlreadyUsed(locale)}` : letter}">${letter}</button>`; }).join("")}</div>`;
      } else if (game.type === "breakout") {
        const targetIndex = breakoutTargetIndex(state);
        const targetColumn = state.paddle;
        const aimCopy = targetIndex >= 0 ? breakoutAimCopy(locale, targetColumn + 1) : breakoutStateCopy(locale, state);
        const routeIndex = targetIndex >= 0 ? -1 : breakoutRouteTargetIndex(state);
        const brickCount = state.brickCount || breakoutBrickCountForStage(state.stage);
        const existingBoard = els.board.querySelector(".brick-board");
        const reuseBoard = existingBoard?._wpBreakoutState === state && existingBoard.children.length === state.bricks.length;
        const board = reuseBoard ? existingBoard : document.createElement("div");
        if (!reuseBoard) {
          board.className = "brick-board wp-breakout-board-entering";
          board._wpBreakoutState = state;
          board.replaceChildren(...state.bricks.map((brick, index) => {
            const node = document.createElement("span");
            node.className = "brick" + (brick ? "" : " cleared") + (index === targetIndex ? " target" : "");
            node.dataset.index = String(index);
            return node;
          }));
          els.board.replaceChildren(board);
          window.requestAnimationFrame(() => window.requestAnimationFrame(() => {
            if (board.isConnected) board.classList.remove("wp-breakout-board-entering");
          }));
        }
        Object.assign(board.dataset, {
          stage: String(state.stage || 1),
          stageTotal: String(BREAKOUT_STAGE_TOTAL),
          stagePattern: String(state.pattern || breakoutPatternForStage(state.stage)),
          brickCount: String(brickCount),
          shotColumn: String(targetColumn + 1),
          shotCount: String(state.shots),
          laneState: targetIndex >= 0 ? "armed" : "clear",
          routeTargetColumn: routeIndex >= 0 ? String((routeIndex % 6) + 1) : "",
          shotOutcome: state.lastShotOutcome || "none",
        });
        state.bricks.forEach((remaining, index) => {
          const node = board.children[index];
          const wasCleared = node.classList.contains("cleared");
          if (!remaining && !wasCleared) {
            node.classList.add("cleared", "is-clearing");
            const settleClear = (event) => {
              if (event && (event.target !== node || event.propertyName !== "opacity")) return;
              if (node.isConnected) node.classList.remove("is-clearing");
              node.removeEventListener("transitionend", settleClear);
            };
            node.addEventListener("transitionend", settleClear);
            window.setTimeout(() => settleClear(), 260);
          } else if (remaining && wasCleared) {
            node.classList.remove("cleared", "is-clearing");
          }
          const isTarget = index === targetIndex;
          node.classList.toggle("target", isTarget);
          if (isTarget) {
            node.dataset.shotTarget = "true";
            node.setAttribute("aria-label", aimCopy);
          } else {
            delete node.dataset.shotTarget;
            node.removeAttribute("aria-label");
          }
        });
        if (state.lastShotOutcome === "miss" && board._wpBreakoutLastMissShot !== state.shots) {
          board._wpBreakoutLastMissShot = state.shots;
          board._wpBreakoutMissAnimation?.cancel();
          const reduce = Boolean(window.matchMedia?.("(prefers-reduced-motion: reduce)").matches);
          const animation = board.animate?.(
            reduce
              ? [{ opacity: 0.86 }, { opacity: 1 }]
              : [{ filter: "brightness(1)" }, { filter: "brightness(1.22)" }, { filter: "brightness(1)" }],
            { duration: reduce ? 90 : 180, easing: "ease-out" },
          );
          if (animation) {
            board._wpBreakoutMissAnimation = animation;
            animation.onfinish = () => {
              if (board._wpBreakoutMissAnimation === animation) board._wpBreakoutMissAnimation = null;
            };
          }
        }
        els.controls.innerHTML = "<div class=\"control-row\">" +
          button(copy(locale, "left"), "left") + button(copy(locale, "right"), "right") +
          button(copy(locale, "serve"), "fire", "primary") + "</div>";
        if (state.done) els.controls.querySelectorAll("button").forEach((control) => { control.disabled = true; });

      } else if (game.type === "pong") { const targetPosition = pongLanePosition(state.pongTarget); const settledRally = ["pongHit", "pongMiss"].includes(state.messageKey); const visibleRally = settledRally ? state.rallies : Math.min(state.rallies + 1, 5); els.board.innerHTML = `<div class="pong-board" data-pong-rally="${visibleRally}" data-pong-target-lane="${state.pongTarget}" data-pong-paddle-lane="${state.paddle}"><span class="pong-ball" style="left:${targetPosition}%" aria-hidden="true"></span><span class="pong-paddle" style="left:${pongLanePosition(state.paddle)}%" aria-hidden="true"></span></div>`; els.controls.innerHTML = `<div class="control-row">${button(copy(locale, "left"), "left")}${button(copy(locale, "serve"), "serve", "primary")}${button(copy(locale, "right"), "right")}</div>`; }
    };
    let breakoutStageController = null;
    let breakoutStageConfig = null;
    const breakoutStageContext = { ui: null, flow: null, progress: null, selected: 1 };
    const renderStage = () => {
      if (game.type !== "breakout" || !els.stageRail) return;
      const ui = breakoutMainCopy(locale);
      const flow = breakoutFlowCopy(locale);
      const progress = readBreakoutProgress();
      const selected = Math.max(1, Math.min(progress.highestUnlocked, Number(state.stage) || progress.highestUnlocked));
      Object.assign(breakoutStageContext, { ui, flow, progress, selected });
      state.stage = selected;
      if (els.stageTitle) els.stageTitle.textContent = ui.stageTitle;
      if (els.stageHint) els.stageHint.textContent = ui.stageHint;
      if (els.stageProgress) els.stageProgress.textContent = flow.progress(selected, progress.highestUnlocked);
      if (els.stageTab) els.stageTab.textContent = ui.stages;
      els.stageRail.setAttribute("aria-label", ui.stages);
      if (!breakoutStageConfig) {
        if (!window.WPBreakoutStageConfig?.create) throw new Error("Breakout requires its localized I9 stage records.");
        breakoutStageConfig = window.WPBreakoutStageConfig.create({
          context: breakoutStageContext,
          readProgress: readBreakoutProgress,
          rowsForStage: breakoutRowsForStage,
          bricksForStage: breakoutBrickCountForStage,
          brickLabel: () => breakoutBrickLabel(locale),
        });
      }
      if (!breakoutStageController) {
        if (!window.WPBreakoutI9Frame?.stageUI?.mount) throw new Error("Breakout requires the shared I9 Stage frame.");
        breakoutStageController = window.WPBreakoutI9Frame.stageUI.mount({
          config: breakoutStageConfig,
          selected: selected - 1,
          onSelect: (index) => {
            const next = index + 1;
            breakoutStageContext.selected = next;
            state.stage = next;
            if (els.stageProgress) els.stageProgress.textContent = breakoutStageContext.flow.progress(next, readBreakoutProgress().highestUnlocked);
          },
          onStart: (index) => startBreakoutStage(index + 1),
        });
      } else breakoutStageController.refresh(selected - 1);
    };
    let snakePointerActionUntil = 0;
    const runActionNode = (node) => { if (!node || node.disabled) return; if (node.dataset.action === "hint") { hint(); return; } const value = node.dataset.action === "letter" ? node.dataset.value : node.dataset.value === undefined ? undefined : Number(node.dataset.value); action(node.dataset.action, value); };
    const handleActionClick = (event) => { const node = event.target?.closest?.("[data-action]"); if (!node || (!els.controls.contains(node) && !els.board.contains(node)) || node.disabled) return; if (game.type === "snake" && performance.now() < snakePointerActionUntil) return; runActionNode(node); };
    const syncTabletopTurn = () => {
      if (!["tic", "checkers"].includes(game.type)) return;
      const ai = game.type === "tic" ? state.ticThinking : state.turn === window.WPCheckersEngine.AI;
      let rail = els.round.querySelector(".tabletop-turn-rail");
      if (!rail) {
        rail = document.createElement("div"); rail.className = "tabletop-turn-rail";
        rail.setAttribute("role", "status"); rail.setAttribute("aria-live", "polite");
        rail.setAttribute("data-runtime-localize", "off");
        els.round.title = els.round.textContent;
        els.round.textContent = "";
        els.round.append(rail);
      }
      const labels = TABLETOP_TURN_COPY[locale] || TABLETOP_TURN_COPY.en;
      const marks = game.type === "tic" ? ["X", "O"] : ["●", "○"];
      rail.dataset.turn = ai ? "2" : "1";
      rail.innerHTML = `<span class="${!ai ? "is-current" : ""}">1P · ${marks[0]}</span><strong>${labels[ai ? 1 : 0]}</strong><span class="${ai ? "is-current" : ""}">2P · ${marks[1]} · AI</span>`;
    };
    const render = () => {
      if (game.type === "breakout") {
        const ui = breakoutMainCopy(locale);
        window.WPBreakoutI9Frame?.updateBattleStats({
          stage: ui.stageLabel(state.stage || 1),
          score: `${copy(locale, "score")}: ${state.score}`,
          moves: `${copy(locale, "moves")}: ${state.moves}`,
        });
      } else if (els.round) {
        els.round.textContent = game.type === "snake" ? `${snakeCopy(locale, "run", state.runNumber)} · ${snakeModeLabel(locale, state.modeKey)} · ${snakeGoalLabel()} · ${copy(locale, "score")}: ${state.score} · ${copy(locale, "moves")}: ${state.moves}` : `${copy(locale, "round")} · ${copy(locale, "score")}: ${state.score} · ${copy(locale, "moves")}: ${state.moves}`;
      }
      renderBoard(); syncTabletopTurn(); syncActionLesson(); const defaultMessage = game.type === "checkers" ? checkersStatusCopy(locale, state) : game.type === "snake" ? (state.started ? snakeInstruction(locale) : (SNAKE_READY[locale] || SNAKE_READY.en)) : game.type === "breakout" ? breakoutStateCopy(locale, state) : copy(locale, "ready"); const liveMessage = game.type === "tic" && state.messageKey === "ticRivalReply" && state.rivalCell >= 0 ? ticRivalReplyCopy(locale, state.rivalCell) : state.message; if (!actionLesson?.active && !els.message.classList.contains('arcade-action-lesson')) els.message.textContent = liveMessage || defaultMessage; els.message.dataset.tone = state.tone; els.message.dataset.messageKey = state.messageKey || ""; if (game.type === "mahjong") { if (state.messageKey === "mahjongMismatch") els.message.dataset.mahjongMismatch = "true"; else delete els.message.dataset.mahjongMismatch; } if (game.type === "mahjong" && document.body.dataset.screen === "battle" && state.focusTile >= 0) { const focusTarget = els.board.querySelector(`[data-action="tile"][data-value="${state.focusTile}"]`); if (focusTarget) focusTarget.focus(); state.focusTile = -1; } if (game.type === "hangman" && document.body.dataset.screen === "battle" && state.focusLetter) { const focusTarget = els.controls.querySelector(`[data-action="letter"][data-value="${state.focusLetter}"]`); if (focusTarget) focusTarget.focus(); state.focusLetter = ""; } };
    let snakePointerStart = null;
    els.board.addEventListener("pointerdown", (event) => { if (game.type === "snake" && document.body.dataset.screen === "battle") snakePointerStart = { x: event.clientX, y: event.clientY }; });
    els.board.addEventListener("pointerup", (event) => { if (game.type !== "snake" || document.body.dataset.screen !== "battle") return; const startPoint = snakePointerStart; snakePointerStart = null; if (!startPoint) return; const deltaX = event.clientX - startPoint.x; const deltaY = event.clientY - startPoint.y; if (Math.max(Math.abs(deltaX), Math.abs(deltaY)) < 18) { beginSnake(); return; } action(Math.abs(deltaX) > Math.abs(deltaY) ? (deltaX > 0 ? "right" : "left") : (deltaY > 0 ? "down" : "up")); });
    els.board.addEventListener("pointercancel", () => { snakePointerStart = null; });
    els.controls.addEventListener("pointerdown", (event) => {
      if (game.type !== "snake" || event.button !== undefined && event.button !== 0) return;
      const node = event.target?.closest?.("[data-action]");
      if (!node || !els.controls.contains(node) || node.disabled) return;
      event.preventDefault();
      snakePointerActionUntil = performance.now() + (event.pointerType === "touch" ? 800 : 120);
      runActionNode(node);
    });
    els.controls.addEventListener("click", handleActionClick);
    els.board.addEventListener("click", handleActionClick);
    const syncTetrisShellChrome = () => {
      if (game.type !== "tetris") return;
      const ui = tetrisText();
      els.eyebrow.textContent = ui.kicker;
      els.tagline.textContent = ui.tagline;
      els.objective.textContent = ui.objective;
      els.instruction.textContent = ui.instructions;
      const progress = document.querySelector("[data-wp-main-progress]");
      if (progress) {
        progress.querySelector("strong").textContent = ui.tagline;
        progress.querySelector("span").textContent = ui.saved;
      }
      document.querySelector("#footerText").textContent = `${title(locale, gameId)} · ${ui.tagline}`;
    };
    const syncWordleLeaveDialog = () => {
      if (game.type !== "wordle" || !els.leaveModal) return;
      const c = WORDLE_LEAVE_COPY[locale] || WORDLE_LEAVE_COPY.en;
      if (els.leaveTitle) els.leaveTitle.textContent = c.title;
      if (els.leaveText) els.leaveText.textContent = c.text;
      if (els.leaveContinue) els.leaveContinue.textContent = c.continue;
      if (els.leaveMain) els.leaveMain.textContent = c.leave;
    };
    const syncSnakeLeaveDialog = () => {
      if (game.type !== "snake" || !els.snakeLeave) return;
      const c = SNAKE_SHELL_COPY[locale] || SNAKE_SHELL_COPY.en;
      els.snakeLeave.title.textContent = c.leaveTitle;
      els.snakeLeave.text.textContent = c.leaveText;
      els.snakeLeave.continueButton.textContent = c.continueRun;
      els.snakeLeave.mainButton.textContent = c.returnMain;
    };
    const openSnakeLeaveDialog = () => {
      if (game.type !== "snake" || state.done || !state.started || !els.snakeLeave?.dialog) return false;
      if (snakeTimer) { window.clearTimeout(snakeTimer); snakeTimer = null; }
      __wpNotifyMeasurement();
      syncSnakeLeaveDialog();
      if (!els.snakeLeave.dialog.open) els.snakeLeave.dialog.showModal();
      els.snakeLeave.continueButton.focus({ preventScroll: true });
      return true;
    };
    const resumeSnakeRun = () => {
      if (els.snakeLeave?.dialog.open) els.snakeLeave.dialog.close();
      __wpNotifyMeasurement();
      render();
      if (game.type === "snake" && state.started && !state.done) scheduleSnakeTick();
      document.querySelector('[data-wp-return="battle"]')?.focus({ preventScroll: true });
    };
    const returnSnakeToMain = () => {
      if (els.snakeLeave?.dialog.open) els.snakeLeave.dialog.close();
      stopSnakeTimer();
      __wpNotifyMeasurement();
      show("main");
      state = makeState(game.type);
      render();
      els.start?.focus({ preventScroll: true });
    };
    const renderShell = () => { shell(); if (game.type === "wordle") { const c = window.WPWordleUI.copy(locale); els.objective.textContent = c[0]; els.instruction.textContent = c[1]; els.objective.dataset.runtimeLocalize = "off"; els.instruction.dataset.runtimeLocalize = "off"; syncWordleLeaveDialog(); } syncSnakeLeaveDialog(); syncTetrisShellChrome(); els.start.textContent = copy(locale, "start"); els.hint.textContent = copy(locale, "hint"); els.restart.textContent = copy(locale, "restart"); els.retry.textContent = copy(locale, "retry"); if (els.home) els.home.textContent = copy(locale, "home"); if (els.mastery) els.mastery.textContent = (MAHJONG_MASTERY_COPY[locale] || MAHJONG_MASTERY_COPY.en).button; const progress = document.querySelector("[data-wp-main-progress]"); if (progress && game.type === "mahjong") { const label = progress.querySelector("strong"); const value = progress.querySelector("span"); if (label) label.textContent = copy(locale, "objective"); if (value) value.textContent = copy(locale, game.objective); } if (game.type === "breakout") { const ui = breakoutMainCopy(locale); const label = progress?.querySelector("strong"); const value = progress?.querySelector("span"); if (label) label.textContent = ui.progressLabel; if (value) value.textContent = ui.progress; } if (game.type === "mahjong") window.WPMahjong.decorate(els, locale); };
    els.start.addEventListener("click", () => game.type === "breakout" ? openBreakoutStages() : start("start")); els.retry.addEventListener("click", () => { trackCheckers("replay", { from: "result" }); if (game.type === "breakout") startBreakoutStage(state.stage || 1); else __wpReplayStart(() => start("retry")); }); if (els.mastery) els.mastery.addEventListener("click", () => start("mastery")); els.home?.addEventListener("click", () => { trackCheckers("main_return", { from: "result" }); stopSnakeTimer(); stopTicResultTimer(); stopCheckersAiTimer(); if (game.type === "breakout") { show("stage"); renderStage(); render(); } else { show("main"); state = makeState(game.type); render(); } }); els.hint.addEventListener("click", hint); els.restart.addEventListener("click", () => game.type === "breakout" ? startBreakoutStage(state.stage || 1) : __wpReplayStart(() => start("restart")));
    els.breakoutLeaveDialog?.addEventListener("cancel", (event) => { event.preventDefault(); closeBreakoutLeaveDialog(); });
    els.breakoutLeaveContinue?.addEventListener("click", () => closeBreakoutLeaveDialog());
    els.breakoutLeaveStages?.addEventListener("click", () => {
      closeBreakoutLeaveDialog(false);
      openBreakoutStages();
      els.stageRail?.querySelector('[aria-current="page"]')?.focus({ preventScroll: true });
    });
    els.resultStages?.addEventListener("click", () => {
      if (game.type !== "breakout") return;
      openBreakoutStages();
      els.stageRail?.querySelector('[aria-current="page"]')?.focus({ preventScroll: true });
    });
    els.nextStage?.addEventListener("click", () => {
      if (game.type === "breakout" && !els.nextStage.disabled) startBreakoutStage((state.stage || 1) + 1);
    });
    els.leaveContinue?.addEventListener("click", () => { (__wpNotifyMeasurement(), els.leaveModal.hidden = true); render(); document.querySelector("#battleBackBtn")?.focus({ preventScroll: true }); });
    els.leaveMain?.addEventListener("click", () => { (__wpNotifyMeasurement(), els.leaveModal.hidden = true); show("main"); state = makeState(game.type); render(); els.start?.focus({ preventScroll: true }); });
    if (game.type === "snake") document.addEventListener("visibilitychange", () => { if (document.hidden && document.body.dataset.screen === "battle") openSnakeLeaveDialog(); });
    // The explicit shared-Frame adopter uses the common Settings lifecycle.
    // Stop only movement; settlement, finite feedback and native Leave retain
    // their existing owners. Legacy/default callers keep their prior behavior.
    window.addEventListener("weightplay:interaction-state", () => {
      if (!sharedFrame || game.type !== "snake" || document.body.dataset.screen !== "battle") return;
      if (snakeTimer) { window.clearTimeout(snakeTimer); snakeTimer = null; }
      if (!snakeSharedSettingsOpen() && !els.snakeLeave?.dialog.open && !document.hidden && state.started && !state.done) scheduleSnakeTick();
    });
    els.snakeLeave?.dialog.addEventListener("cancel", (event) => { event.preventDefault(); resumeSnakeRun(); });
    els.snakeLeave?.continueButton.addEventListener("click", resumeSnakeRun);
    els.snakeLeave?.mainButton.addEventListener("click", returnSnakeToMain);
    document.addEventListener("keydown", (event) => {
      if (game.type !== "breakout" || document.body.dataset.screen !== "battle" || els.breakoutLeaveDialog?.open || ![" ", "Enter"].includes(event.key)) return;
      const focusedControl = event.target?.closest?.("button, a, input, select, textarea, [role='button']");
      if (focusedControl?.getClientRects().length) return;
      event.preventDefault();
      event.stopImmediatePropagation();
      action("fire");
    });
    document.addEventListener("keydown", (event) => { if (game.type === "tetris" || document.body.dataset.screen !== "battle" || (game.type === "breakout" && els.breakoutLeaveDialog?.open)) return; if (game.type === "wordle" && els.leaveModal && !els.leaveModal.hidden && event.key === "Escape") { event.preventDefault(); (__wpNotifyMeasurement(), els.leaveModal.hidden = true); document.querySelector("#battleBackBtn")?.focus({ preventScroll: true }); return; } if (game.type === "snake" && (els.snakeLeave?.dialog.open || snakeSharedSettingsOpen())) return; if (game.type === "snake" && !state.started && [" ", "Enter"].includes(event.key)) { event.preventDefault(); beginSnake(); return; } const visibleTetrisControl = tetrisFocusedControl?.isConnected && tetrisFocusedControl.getClientRects().length ? tetrisFocusedControl : null; if (game.type === "tetris" && event.key === " " && visibleTetrisControl) { event.preventDefault(); visibleTetrisControl.click(); return; } const map = { ArrowLeft: "left", ArrowRight: "right", ArrowUp: "up", ArrowDown: "down", a: "left", A: "left", d: "right", D: "right", w: "up", W: "up", s: "down", S: "down", " ": "drop" }; if (map[event.key] && ["tetris", "snake", "breakout", "pong"].includes(game.type)) { event.preventDefault(); action(map[event.key]); } });
    const battleBack = document.querySelector('[data-wp-return="battle"]');
    if (game.type === "snake") battleBack?.addEventListener("click", (event) => {
      if (state.done || !state.started || state.moves <= 0 || typeof els.snakeLeave?.dialog?.showModal !== "function") return;
      event.preventDefault();
      event.stopImmediatePropagation();
      openSnakeLeaveDialog();
    }, true);
    if (game.type === "breakout") battleBack?.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopImmediatePropagation();
      openBreakoutLeaveDialog();
    }, true);
    battleBack?.addEventListener("click", (event) => {
      if (game.type === "wordle" && !state.done && els.leaveModal) {
        event.preventDefault(); event.stopImmediatePropagation();
        (__wpNotifyMeasurement(), els.leaveModal.hidden = false);
        syncWordleLeaveDialog(); els.leaveContinue?.focus({ preventScroll: true }); return;
      }
      if (game.type === "checkers" && !state.done && (state.moves > 0 || state.step > 0 || checkersAiTimer)) {
        event.preventDefault(); event.stopImmediatePropagation();
        openCheckersLeaveDialog();
        return;
      }
      trackCheckers("main_return", { from: "battle" });
      stopSnakeTimer(); stopTicResultTimer(); stopCheckersAiTimer();
      if (game.type === "breakout") { show("stage"); renderStage(); render(); }
      else { show("main"); state = makeState(game.type); render(); }
    });
    els.stageBack?.addEventListener("click", () => { if (game.type !== "breakout") return; stopSnakeTimer(); stopTicResultTimer(); stopCheckersAiTimer(); show("main"); state = makeState(game.type); render(); });
    if (game.type === "tetris") {
      window.addEventListener("weightplay:shell-sync", scheduleTetris);
      document.addEventListener("visibilitychange", () => { if (document.hidden) openTetrisDialog(); });
      window.addEventListener("blur", () => openTetrisDialog());
      window.addEventListener("pagehide", stopTetrisTimer);
      window.addEventListener("pageshow", () => {
        if (document.body.dataset.screen === "battle") openTetrisDialog();
      });
      // Capture before the shared legacy restart/return handlers can discard a run.
      [document.querySelector("#battleBackBtn"),els.restart,document.querySelector("#pauseBtn")].forEach((node) => {
        node?.addEventListener("click", (event) => { event.preventDefault(); event.stopImmediatePropagation(); openTetrisDialog(node === els.restart ? "restart" : "pause"); }, true);
      });
      document.addEventListener("keydown", (event) => {
        if (document.body.dataset.screen !== "battle") return;
        if (tetrisDialog?.open) return;
        const map = {ArrowLeft:"left",ArrowRight:"right",ArrowUp:"rotate",ArrowDown:"down",a:"left",d:"right",w:"rotate",s:"down"," ":"drop"};
        const command = map[event.key];
        // Outside the board controls, preserve native Space/Enter button semantics.
        const nativeButton = event.target.closest?.("button") && !els.controls.contains(event.target);
        if (command && !(event.key === " " && nativeButton)) {
          event.preventDefault();
          if (!event.repeat || !["rotate","drop"].includes(command)) action(command);
        }
        if (["p","P","Escape"].includes(event.key)) { event.preventDefault(); openTetrisDialog(); }
      });
    }
    window.addEventListener("weightplay:breakout-frame-ready", () => {
      if (game.type === "breakout") render();
    });
    function syncActionLesson() {
      if (!actionLesson) return;
      if (!actionLesson.active) { els.message.classList.remove('arcade-action-lesson'); if(game.type==='snake')els.controls.querySelectorAll('[data-action]').forEach(b=>b.disabled=false); return; }
      els.message.classList.add('arcade-action-lesson');
      if (game.type === 'tic') {
        lessonMove = actionLesson.stepId === 'place' ? 4 : [2,6,8,0,1,3,5,7].find(i => !state.cells[i]);
        els.board.querySelectorAll('[data-action="cell"]').forEach(b => { if (!state.cells[Number(b.dataset.value)]) b.disabled = state.ticThinking || state.done || Number(b.dataset.value) !== lessonMove; });
      } else if (game.type === 'checkers') {
        if (state.turn === window.WPCheckersEngine.HUMAN) lessonMove ||= checkersLegalMoves(state)[0];
        else lessonMove = null;
        els.board.querySelectorAll('button[data-action="checkers-cell"]').forEach(b => { b.disabled = !lessonMove || ![lessonMove.from,lessonMove.to].includes(Number(b.dataset.value)); });
      } else if (game.type === 'snake') {
        const expected = actionLesson.stepId === 'steer' ? 'up' : 'right';
        els.controls.querySelectorAll('[data-action]').forEach(b => { b.disabled = b.dataset.action !== expected; });
      }
      actionLesson.refresh();
    }
    function beginActionLesson(replay = false) {
      if (!actionLesson || (!replay && actionLesson.hasCompleted())) return;
      lessonMove = null;
      if (game.type === 'snake') { stopSnakeTimer(); state.trail = snakeTrailForDirection('up'); state.direction = 'up'; state.started = false; state.obstacles = []; state.modeKey = 'open'; state.foodCell = 46; state.foodCueCell = 46; }
      render(); els.message.textContent=''; actionLesson.start({replay}); syncActionLesson();
    }
    if (['snake','tic','checkers'].includes(game.type)) {
      const ids = game.type === 'snake' ? ['steer','food'] : game.type === 'tic' ? ['place','reply'] : ['move','reply'];
      const copyIndex = game.type === 'snake' ? 6 : game.type === 'tic' ? 2 : 4;
      const target = () => game.type === 'snake' ? els.controls.querySelector(`[data-action="${actionLesson.stepId === 'steer' ? 'up' : 'right'}"]`) : game.type === 'tic' ? els.board.querySelector(`[data-value="${lessonMove}"]`) : lessonMove ? els.board.querySelector(`[data-cell="${state.selected === lessonMove.from ? lessonMove.to : lessonMove.from}"]`) : els.board;
      actionLesson = window.WeightPlayTutorial.createActionGuide({gameId,revision:1,host:els.message,
        steps:ids.map((id,index) => ({id,title:()=>teachingCopy(1),instruction:()=>teachingCopy(copyIndex+index),target})),
        onStep:syncActionLesson,
        onComplete:()=>{ els.message.classList.remove('arcade-action-lesson'); els.controls.querySelectorAll('[data-action]').forEach(b=>b.disabled=false); render(); if(game.type==='snake') scheduleSnakeTick(); }
      });
      const replayButton = document.createElement('button'); replayButton.type='button'; replayButton.id='arcadeReplayTutorial'; replayButton.className='secondary'; replayButton.dataset.wpFrameAction='secondary'; replayButton.textContent=teachingCopy(0);
      replayButton.addEventListener('click',()=>{start('tutorial'); if(!actionLesson.active)beginActionLesson(true);});
      const installReplay=()=>{const guide=document.querySelector('.game-page-info .game-info-sections, [data-wp-game-guide] .game-info-sections, .game-page-info, [data-wp-game-guide]');if(guide&&!replayButton.isConnected)guide.prepend(replayButton);};
      if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',installReplay,{once:true});else installReplay();
      window.addEventListener('load',installReplay,{once:true});
    }
    renderShell(); show("main"); render();

  if (__wpMeasurement.screen === null && !__wpMeasurement.started) { __wpMeasurement.screen = "main"; __wpNotifyMeasurement(); }
}

  window.WPPopularArcade = { mount, catalog: CATALOG, locales: LOCALES };
})();
