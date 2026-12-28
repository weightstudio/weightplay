(()=>{const arcs={ja:"初飛行|横風|動くリング|荷物の順序|ランタンと天候|熟練",ko:"첫 비행|측풍|움직이는 고리|소포 순서|등불과 날씨|숙련",es:"Primer vuelo|Viento cruzado|Anillos móviles|Orden de paquetes|Faroles y clima|Dominio","pt-BR":"Primeiro voo|Vento lateral|Anéis móveis|Ordem dos pacotes|Lanterna e clima|Domínio",fr:"Premier envol|Vent latéral|Anneaux mobiles|Ordre des colis|Fanal et météo|Maîtrise",de:"Erster Flug|Seitenwind|Bewegliche Ringe|Paketreihenfolge|Laternenwetter|Meisterschaft",it:"Primo volo|Vento laterale|Anelli mobili|Ordine dei pacchi|Lanterna e meteo|Maestria",ru:"Первый полёт|Боковой ветер|Подвижные кольца|Порядок посылок|Погода и фонарь|Мастерство",hi:"पहली उड़ान|आड़ी हवा|चलते छल्ले|पार्सल का क्रम|लालटेन और मौसम|निपुणता"},rows=Object.fromEntries(Object.entries({ja:`両方の荷物を集め、ランタンを目指そう。|輪を握って振り子の勢いをつけ、次の輪へ向けて離そう。|最初の配達で滑らかなロープ移動を学んだ。
低い雲の曲がり角の前に上の荷物を取ろう。|風は穏やか。上の荷物を取って次の輪へ移ろう。|荷物の配置が上のルートを教えてくれる。
中央の輪で広い隙間を越えよう。|安全なルートは低い雲の上にある。|広いルートでは落ち着きが役立つ。
トゲの手前で上下どちらの輪を使うか選ぼう。|高度を変えても勢いを保とう。|航路を選ぶ必要が出てきた。
全荷物を集め、完全な一回のスイングを決めて配達しよう。|チェックポイント：ランタンの前でロープにつかまり一回転分の揺れを完成させよう。|最初のチェックポイントで操作の大切さを学んだ。
最初に離す前に横風に逆らおう。|飛行中も突風で航路が変わる。|横風が天候の章の始まりだ。
交互に吹く突風の間で二度の離す動作を合わせよう。|ランタンを追わず、輪の位置を読もう。|速さよりリズムが勝る。
高い荷物まで上がり、航路に戻ろう。|高い荷物の方が地面のトゲより安全だ。|高度の計画が役立った。
動くランタンに向かいながら広く散った荷物を集めよう。|目的地が動くので柔軟に近づこう。|動く目標で最後の判断が変わる。
突風の周期を越えて動くランタンに届けよう。|チェックポイント：風が安定するまで待って離そう。|輪だけでなく空の動きも読めるようになった。
最初の動く輪が通り過ぎた後につかもう。|動く輪には短いつかみ方が有効だ。|輪にも独自のリズムがある。
二つの動く輪を切り替えよう。|飛び移る前に支点を見よう。|動きそのものがルート選択になる。
動く足場に沿って荷物を集めよう。|最後の輪のために予備の経路を残そう。|出口に向けて勢いを残そう。
トゲに触れず動く支点をつなごう。|次の輪が飛行線を横切るときに離そう。|滑らかなリレーで空中を保てる。
最後の動く輪に近づく前に一度スイングを完成させよう。|チェックポイント：スイングを決めれば安全に終えられる。|動きを極めれば混乱もタイミングに変わる。
印の順に荷物を集めよう。|順番を飛ばした荷物は数えられない。航路を計画しよう。|航路に配送順が加わった。
上から下の順で荷物を取ろう。|取りやすそうな荷物を先に取らないように。|順番で最適な航路が変わる。
横風の中で三つの荷物を仕分けよう。|配送順を意識して航路を組もう。|正確さが得点を守る。
トゲの門を越えて最後の荷物に届こう。|最後の印のために一度離す動作を残そう。|最後の荷物が出口への航路を変える。
全荷物を順に集め、スイングしてから届けよう。|チェックポイント：順序もスイングも重要だ。|配送表をこなす準備が整った。
潮のように漂うランタンに近づこう。|出発位置でなく現在のランタンを狙おう。|目的地自体が動き始めた。
動く輪を抜け、狭く動くランタンへ向かおう。|光が上がったら上の航路を使おう。|航路と目的地が影響し合う。
突風の波を越えて全荷物を集めよう。|嵐の波では早く離すと危険だ。|待つことで安全な間が生まれる。
長い荷物の列を遠くのランタンへ運ぼう。|最後の接近では高度を保とう。|持久力も操作の一つだ。
ランタンの漂いを読み、完全なスイングを決めよう。|チェックポイント：ランタンが航路に戻ったときだけ離そう。|終点を予測できるようになった。
突風、動く輪、順番付き荷物を組み合わせよう。|これまでの全機構が有効だ。|熟練は全体の計画から始まる。
最後の荷物のために安全に離す動作を残そう。|最短の航路が最速とは限らない。|優れた配達員は選択肢を残す。
嵐の波の中で動く支点をつなごう。|輪と風の両方のリズムを見よう。|二つのリズムが一つの航路になる。
配送順を守り、漂うランタンへ向かおう。|完成したスイングで最後の角度を整えよう。|最後の飛行は実力で勝ち取る。
全コースで完全なスイングを決め、全荷物を届けよう。|最終チェックポイント：全システムが作動中。|配達完了。再挑戦して速度を極めよう。`,ko:`두 소포를 모아 등불을 향하세요.|고리를 잡고 흔들림을 키운 뒤 다음 고리 쪽으로 놓으세요.|첫 배달에서 부드러운 밧줄 이동을 배웠습니다.
낮은 구름 모퉁이 전에 위쪽 소포를 챙기세요.|바람은 약합니다. 위쪽 소포를 챙기고 다음 고리로 이동하세요.|소포 배치가 높은 경로를 알려 줍니다.
가운데 고리로 넓은 틈을 건너세요.|안전한 경로는 낮은 구름 위에 있습니다.|넓은 경로에서는 인내가 보상받습니다.
가시 앞에서 위쪽이나 아래쪽 고리를 고르세요.|높이를 바꿀 때도 속도를 유지하세요.|이제 비행 경로를 선택해야 합니다.
모든 소포를 모으고 완전한 흔들기를 한 뒤 배달하세요.|체크포인트: 등불 전에 밧줄을 잡고 한 번 완전히 흔드세요.|첫 체크포인트에서 제어도 배달의 일부임을 배웠습니다.
처음 놓기 전에 측풍에 대응하세요.|비행 중 돌풍이 경로를 바꿉니다.|측풍으로 날씨 이야기가 시작됩니다.
번갈아 부는 돌풍 사이에 두 번 놓을 때를 맞추세요.|등불을 쫓지 말고 고리 위치를 읽으세요.|속도보다 리듬이 중요합니다.
높은 소포까지 올라갔다가 경로로 돌아오세요.|높은 소포가 바닥 가시보다 안전합니다.|높이 계획이 도움이 됩니다.
등불이 움직이는 동안 넓게 흩어진 소포를 모으세요.|목적지가 움직이니 유연하게 접근하세요.|움직이는 목표가 마지막 판단을 바꿉니다.
돌풍 주기를 지나 움직이는 등불에 배달하세요.|체크포인트: 바람이 안정될 때까지 기다렸다 놓으세요.|이제 고리뿐 아니라 하늘도 읽을 수 있습니다.
첫 움직이는 고리가 지나간 뒤 잡으세요.|움직이는 고리는 짧게 잡는 편이 좋습니다.|고리에도 고유한 리듬이 있습니다.
두 움직이는 고리 사이를 오가세요.|뛰어들기 전에 고리 위치를 살피세요.|움직임 자체가 경로 선택이 됩니다.
움직이는 발판을 따라 소포를 모으세요.|마지막 고리를 위한 예비 경로를 남기세요.|탈출을 위해 속도를 아끼세요.
가시에 닿지 않고 움직이는 고리를 연결하세요.|다음 고리가 비행선을 지날 때 놓으세요.|매끄러운 연결이 공중 이동을 이어 줍니다.
마지막 움직이는 고리에 접근하기 전에 한 번 완전히 흔드세요.|체크포인트: 익숙한 흔들기로 안전한 끝길을 여세요.|움직임을 익히면 혼란도 타이밍이 됩니다.
표시된 순서대로 소포를 모으세요.|순서를 건너뛴 소포는 인정되지 않습니다. 경로를 짜세요.|이제 배송 명세서가 생겼습니다.
위쪽 소포부터 아래쪽 소포 순으로 모으세요.|눈앞의 매력적인 소포를 먼저 잡지 마세요.|순서가 최적 경로를 바꿉니다.
측풍을 맞으며 소포 세 개를 분류하세요.|명세서 순서를 염두에 두고 계획하세요.|정확함이 점수를 지킵니다.
가시 문을 지나 마지막 소포에 도착하세요.|마지막 표시를 위해 놓기 동작을 한 번 남겨 두세요.|마지막 소포가 출구 경로를 바꿉니다.
명세서를 모두 채우고 흔든 뒤 배달하세요.|체크포인트: 순서와 흔들기가 모두 중요합니다.|진정한 배달원을 위한 명세서가 준비됐습니다.
조수처럼 떠다니는 등불에 접근하세요.|시작점이 아닌 현재 등불 위치를 겨냥하세요.|목적지 자체가 살아 움직입니다.
움직이는 고리를 지나 좁게 움직이는 등불로 가세요.|빛이 올라갈 때 위쪽 경로를 쓰세요.|경로와 목적지가 서로 영향을 줍니다.
돌풍의 파동을 지나 모든 소포를 모으세요.|폭풍이 몰릴 때 일찍 놓으면 위험합니다.|기다리면 안전한 순간이 생깁니다.
긴 소포 행렬을 먼 등불까지 옮기세요.|마지막 접근에서 높이를 유지하세요.|지구력도 제어의 한 형태입니다.
등불의 흐름을 읽고 완전한 흔들기를 해내세요.|체크포인트: 등불이 경로로 돌아올 때만 놓으세요.|이제 배달원이 끝점을 예측할 수 있습니다.
돌풍, 움직이는 고리, 순서 있는 소포를 함께 다루세요.|앞선 모든 장치가 작동합니다.|숙련은 완전한 계획에서 시작됩니다.
마지막 소포를 위해 안전하게 놓는 동작을 남기세요.|최단 경로가 항상 가장 빠르지는 않습니다.|좋은 배달원은 선택지를 남깁니다.
폭풍 속에서 움직이는 고리를 연결하세요.|고리와 바람의 리듬을 함께 살피세요.|두 리듬이 하나의 경로가 됩니다.
순서대로 명세서를 완성하고 떠다니는 등불로 가세요.|완전한 흔들기로 마지막 각도를 잡으세요.|마지막 비행은 실력으로 얻는 것입니다.
전 코스에서 완전한 흔들기를 한 뒤 모든 소포를 배달하세요.|최종 체크포인트: 모든 장치가 작동합니다.|배달 완료! 속도를 더 익히려면 다시 도전하세요.`,es:`Recoge ambos paquetes y apunta al farol.|Sujeta un anillo, toma impulso y suelta hacia el siguiente.|La primera entrega enseña a desplazarse con la cuerda.
Recoge el paquete alto antes del giro bajo.|El viento es suave; recoge el paquete alto y estabilízate en el siguiente anillo.|La colocación de los paquetes enseña la ruta alta.
Cruza la brecha por el anillo central.|La ruta segura está sobre la nube baja.|Una ruta amplia premia la paciencia.
Elige un anillo alto o bajo antes de las puntas.|Conserva el impulso al cambiar de altura.|Ahora debes elegir un carril.
Recoge todos los paquetes y completa un balanceo antes de entregar.|Control: sujétate para completar un balanceo antes del farol.|El primer control demuestra que dominar la cuerda también importa.
Contrarresta el viento lateral antes de soltar por primera vez.|Las ráfagas cambian tu ruta durante el vuelo.|El viento lateral inicia el capítulo del clima.
Sincroniza dos sueltas entre ráfagas alternas.|No persigas el farol; lee los anillos.|El ritmo vence a la velocidad bruta.
Sube al paquete alto y vuelve a la ruta.|El paquete alto es más seguro que las puntas del suelo.|Planear la altura da resultado.
Recoge los paquetes dispersos mientras el farol se mueve.|El destino se desplaza; mantén una aproximación flexible.|Un objetivo móvil cambia la decisión final.
Cruza un ciclo de ráfagas y entrega al farol móvil.|Control: espera una ráfaga estable antes de soltar.|Ya puedes leer el cielo además de los anillos.
Atrapa el primer anillo móvil tras su barrido.|Los anillos móviles premian las sujeciones breves.|Los anillos tienen su propio ritmo.
Alterna entre dos anillos móviles.|Observa el anclaje antes de lanzarte.|El movimiento se convierte en una elección de ruta.
Recoge paquetes sobre la plataforma móvil.|Guarda una ruta de reserva para el último anillo.|Conserva impulso para salir.
Encadena anclajes móviles sin tocar las puntas.|Suelta cuando el siguiente anillo cruce tu trayectoria.|Un relevo limpio te mantiene en el aire.
Completa un balanceo antes del último anillo móvil.|Control: un balanceo dominado abre el final seguro.|Dominar el movimiento convierte el caos en ritmo.
Recoge los paquetes en el orden marcado.|Un paquete adelantado no cuenta; planifica la ruta.|La ruta ahora tiene una lista de entrega.
Sigue el orden de arriba hacia abajo.|No agarres primero el paquete tentador.|El orden cambia la mejor ruta.
Clasifica tres paquetes mientras el viento te empuja.|Ten presente la secuencia de la lista.|La precisión protege la puntuación.
Llega al último paquete tras la puerta de puntas.|Reserva una suelta para la última marca.|El último paquete cambia la salida.
Completa la lista y balancéate antes de entregar.|Control: importan tanto el orden como el balanceo.|La lista está lista para un verdadero mensajero.
Acércate al farol que deriva con la marea.|Apunta a la posición actual del farol, no a la inicial.|El propio destino cobra vida.
Pasa por anillos móviles hacia el estrecho farol en movimiento.|Usa la ruta alta cuando suba el brillo.|La ruta y el destino ya interactúan.
Cruza pulsos de ráfagas y recoge todos los paquetes.|Las pulsaciones de tormenta castigan las sueltas tempranas.|La paciencia crea un momento seguro.
Lleva una larga línea de paquetes al farol lejano.|Mantén la altura en la aproximación final.|La resistencia también es control.
Lee la deriva del farol y completa un balanceo.|Control: suelta solo cuando el farol vuelva a tu carril.|El mensajero ya puede anticipar el final.
Combina ráfagas, anillos móviles y paquetes ordenados.|Todas las mecánicas anteriores están activas.|El dominio empieza con un plan completo.
Reserva una suelta segura para el último paquete.|La ruta más corta no siempre es la más rápida.|Un buen mensajero conserva opciones.
Encadena anclajes móviles durante un pulso de tormenta.|Observa el ritmo de los anillos y del viento.|Dos ritmos forman una sola ruta.
Completa la lista ordenada y acércate al farol móvil.|Usa un balanceo dominado para ajustar el ángulo final.|El último vuelo se gana con habilidad.
Entrega todos los paquetes tras un balanceo completo por el circuito.|Control final: todos los sistemas están activos.|Entrega completada; repite para perfeccionar tu velocidad.`,"pt-BR":`Pegue os dois pacotes e mire na lanterna.|Segure um anel, ganhe balanço e solte na direção do próximo.|A primeira entrega ensina a usar bem a corda.
Pegue o pacote alto antes da curva baixa.|O vento é leve; pegue o pacote alto e firme-se no próximo anel.|A disposição dos pacotes ensina a rota alta.
Atravesse a abertura pelo anel central.|A rota segura passa acima da nuvem baixa.|Uma rota ampla recompensa a paciência.
Escolha um anel alto ou baixo antes dos espinhos.|Mantenha o impulso ao mudar de altura.|Agora é preciso escolher uma faixa.
Pegue todos os pacotes e complete um balanço antes da entrega.|Ponto de controle: prenda a corda para um balanço completo antes da lanterna.|O primeiro ponto mostrou que controle também faz parte da entrega.
Contrarie o vento lateral antes de soltar pela primeira vez.|As rajadas mudam sua rota durante o voo.|O vento lateral inicia o capítulo do clima.
Sincronize duas solturas entre rajadas alternadas.|Não persiga a lanterna; observe os anéis.|O ritmo vence a velocidade bruta.
Suba até o pacote alto e volte à rota.|O pacote alto é mais seguro que os espinhos no chão.|Planejar a altura vale a pena.
Pegue os pacotes espalhados enquanto a lanterna se move.|O destino se desloca; mantenha a aproximação flexível.|Um alvo móvel muda a decisão final.
Atravesse um ciclo de rajadas e entregue na lanterna móvel.|Ponto de controle: espere o vento estabilizar antes de soltar.|Agora você lê o céu além dos anéis.
Pegue o primeiro anel móvel após sua passagem.|Anéis móveis favorecem uma pegada curta.|Os anéis têm seu próprio ritmo.
Alterne entre dois anéis móveis.|Observe a âncora antes de se lançar.|O movimento agora define a rota.
Pegue pacotes ao longo da plataforma móvel.|Guarde uma rota reserva para o último anel.|Poupe impulso para a saída.
Conecte âncoras móveis sem tocar nos espinhos.|Solte quando o próximo anel cruzar sua trajetória.|Um revezamento limpo mantém você no ar.
Complete um balanço antes do último anel móvel.|Ponto de controle: um balanço dominado abre a saída segura.|Dominar o movimento transforma caos em ritmo.
Pegue os pacotes na ordem marcada.|Um pacote fora de ordem não conta; planeje a rota.|A rota agora tem uma lista de entrega.
Siga a ordem de cima para baixo.|Não pegue primeiro o pacote mais tentador.|A ordem muda a melhor rota.
Classifique três pacotes enquanto o vento empurra de lado.|Tenha a sequência da lista em mente.|A precisão protege a pontuação.
Chegue ao último pacote após o portão de espinhos.|Guarde uma soltura para a última marca.|O último pacote muda a saída.
Complete a lista e balance antes de entregar.|Ponto de controle: ordem e balanço importam.|A lista está pronta para um verdadeiro entregador.
Aproxime-se da lanterna que deriva com a maré.|Mire na posição atual da lanterna, não na inicial.|O próprio destino ganha vida.
Passe pelos anéis móveis rumo à lanterna estreita em movimento.|Use a rota alta quando o brilho subir.|A rota e o destino agora interagem.
Atravesse pulsos de rajadas e pegue todos os pacotes.|Rajadas de tempestade castigam solturas precoces.|A paciência cria uma janela segura.
Leve uma longa linha de pacotes até a lanterna distante.|Mantenha a altura na aproximação final.|Resistência também é controle.
Leia o movimento da lanterna e complete um balanço.|Ponto de controle: solte só quando a lanterna voltar à sua faixa.|O entregador já prevê a chegada.
Combine rajadas, anéis móveis e pacotes ordenados.|Todas as mecânicas anteriores estão ativas.|O domínio começa com um plano completo.
Reserve uma soltura segura para o último pacote.|A rota mais curta nem sempre é a mais rápida.|Um bom entregador preserva opções.
Conecte âncoras móveis durante um pulso de tempestade.|Observe o ritmo dos anéis e do vento.|Dois ritmos formam uma só rota.
Complete a lista em ordem e aproxime-se da lanterna móvel.|Use um balanço dominado para ajustar o ângulo final.|O último voo se conquista com habilidade.
Entregue todos os pacotes após um balanço completo pelo circuito.|Ponto de controle final: todos os sistemas estão ativos.|Entrega concluída; repita para aperfeiçoar a velocidade.`,fr:`Ramassez les deux colis et visez le fanal.|Saisissez un anneau, prenez de l’élan puis lâchez vers le suivant.|La première livraison enseigne à bien manier la corde.
Prenez le colis en hauteur avant le virage bas.|Le vent est faible ; prenez le colis haut puis stabilisez-vous au prochain anneau.|Le placement des colis indique la voie haute.
Franchissez le grand écart par l’anneau central.|La voie sûre passe au-dessus du nuage bas.|Un trajet large récompense la patience.
Choisissez un anneau haut ou bas avant les pointes.|Gardez votre élan en changeant de hauteur.|Il faut désormais choisir sa voie.
Ramassez tous les colis et réussissez un balancement complet avant la livraison.|Jalon : accrochez-vous pour un balancement complet avant le fanal.|Le premier jalon montre que la maîtrise compte aussi.
Compensez le vent latéral avant le premier lâcher.|Les rafales changent votre trajectoire en vol.|Le vent latéral ouvre le chapitre météo.
Synchronisez deux lâchers entre les rafales alternées.|Ne poursuivez pas le fanal ; observez les anneaux.|Le rythme l’emporte sur la vitesse brute.
Montez au colis haut puis revenez sur la trajectoire.|Le colis haut est plus sûr que les pointes au sol.|Prévoir la hauteur porte ses fruits.
Ramassez les colis dispersés pendant que le fanal bouge.|La destination dérive ; gardez une approche souple.|Une cible mobile change la dernière décision.
Traversez un cycle de rafales et livrez au fanal mobile.|Jalon : attendez un vent stable avant de lâcher.|Vous savez lire le ciel autant que les anneaux.
Saisissez le premier anneau mobile après son passage.|Les anneaux mobiles favorisent les prises brèves.|Les anneaux ont leur propre rythme.
Passez entre deux anneaux mobiles.|Observez le point d’ancrage avant de vous lancer.|Le mouvement devient un choix de trajet.
Ramassez les colis le long de la plateforme mobile.|Gardez une trajectoire de réserve pour le dernier anneau.|Conservez de l’élan pour sortir.
Enchaînez les ancrages mobiles sans toucher les pointes.|Lâchez quand le prochain anneau croise votre trajectoire.|Un relais fluide vous maintient en l’air.
Réussissez un balancement avant le dernier anneau mobile.|Jalon : un balancement maîtrisé ouvre une sortie sûre.|La maîtrise du mouvement transforme le chaos en rythme.
Ramassez les colis dans l’ordre indiqué.|Un colis pris trop tôt ne compte pas ; planifiez votre trajet.|Le trajet a maintenant une liste de livraison.
Suivez l’ordre des colis du haut vers le bas.|Ne prenez pas d’abord le colis le plus tentant.|L’ordre change le meilleur trajet.
Triez trois colis sous la poussée du vent latéral.|Gardez en tête l’ordre de la liste.|La précision protège le score.
Atteignez le dernier colis après la porte à pointes.|Gardez un lâcher pour la dernière marque.|Le dernier colis change la sortie.
Terminez la liste puis balancez-vous avant de livrer.|Jalon : l’ordre et le balancement comptent tous deux.|La liste est prête pour un vrai coursier.
Approchez du fanal qui dérive avec la marée.|Visez sa position actuelle, pas son point de départ.|La destination elle-même prend vie.
Traversez les anneaux mobiles vers le fanal mobile étroit.|Prenez la voie haute quand la lumière monte.|Trajet et destination interagissent désormais.
Traversez les pulsations des rafales et prenez tous les colis.|Les rafales de tempête punissent les lâchers précoces.|La patience crée une fenêtre sûre.
Portez une longue série de colis jusqu’au fanal lointain.|Gardez votre hauteur dans l’approche finale.|L’endurance est aussi une forme de maîtrise.
Lisez la dérive du fanal puis réussissez un balancement complet.|Jalon : lâchez seulement quand le fanal revient sur votre voie.|Le coursier peut désormais prévoir l’arrivée.
Combinez rafales, anneaux mobiles et colis ordonnés.|Toutes les mécaniques précédentes sont actives.|La maîtrise commence par un plan complet.
Réservez un lâcher sûr pour le dernier colis.|Le trajet le plus court n’est pas toujours le plus rapide.|Un bon coursier garde des options.
Enchaînez les ancrages mobiles pendant une pulsation de tempête.|Observez le rythme des anneaux et celui du vent.|Deux rythmes forment un seul trajet.
Terminez la liste dans l’ordre et approchez du fanal mobile.|Utilisez un balancement maîtrisé pour régler l’angle final.|Le dernier vol se gagne par la maîtrise.
Livrez tous les colis après un balancement complet sur le parcours.|Jalon final : tous les systèmes sont actifs.|Livraison terminée ; recommencez pour perfectionner votre vitesse.`,de:`Sammle beide Pakete und ziele auf die Laterne.|Halte einen Ring fest, hole Schwung und lass zum nächsten los.|Die erste Lieferung lehrt den sauberen Umgang mit dem Seil.
Hol das obere Paket vor der tiefen Kurve.|Der Wind ist schwach; hol das obere Paket und stabilisiere dich am nächsten Ring.|Die Paketführung zeigt den oberen Weg.
Überquere die breite Lücke am mittleren Ring.|Der sichere Weg liegt über der tiefen Wolke.|Eine weite Route belohnt Geduld.
Wähle vor den Spitzen einen hohen oder tiefen Ring.|Behalte beim Höhenwechsel den Schwung.|Jetzt musst du eine Flugbahn wählen.
Sammle alle Pakete und vollende vor der Lieferung einen Schwung.|Kontrollpunkt: Halte dich vor der Laterne für einen ganzen Schwung fest.|Der erste Kontrollpunkt zeigt, wie wichtig Kontrolle ist.
Gleiche den Seitenwind vor dem ersten Loslassen aus.|Böen ändern deine Flugbahn.|Der Seitenwind eröffnet das Wetterkapitel.
Stimme zweimaliges Loslassen auf die wechselnden Böen ab.|Jage nicht der Laterne nach; beobachte die Ringe.|Rhythmus schlägt bloßes Tempo.
Steig zum oberen Paket und kehre zur Route zurück.|Das obere Paket ist sicherer als die Spitzen am Boden.|Die Höhenplanung zahlt sich aus.
Sammle die verstreuten Pakete, während die Laterne wandert.|Das Ziel driftet; bleib beim Anflug flexibel.|Ein bewegliches Ziel ändert die letzte Entscheidung.
Durchquere einen Böenzyklus und liefere an die bewegliche Laterne.|Kontrollpunkt: Warte vor dem Loslassen auf stabilen Wind.|Jetzt liest du auch den Himmel, nicht nur die Ringe.
Fang den ersten beweglichen Ring nach seiner Bewegung.|Bewegliche Ringe belohnen kurzes Festhalten.|Die Ringe haben ihren eigenen Rhythmus.
Wechsle zwischen zwei beweglichen Ringen.|Beobachte den Anker, bevor du dich festlegst.|Bewegung wird zur Routenentscheidung.
Sammle Pakete entlang der beweglichen Plattform.|Bewahre einen Ausweichweg zum letzten Ring.|Spare Schwung für den Ausgang.
Verbinde bewegliche Anker, ohne die Spitzen zu berühren.|Lass los, wenn der nächste Ring deine Flugbahn kreuzt.|Ein sauberer Wechsel hält dich in der Luft.
Vollende vor dem letzten beweglichen Ring einen Schwung.|Kontrollpunkt: Ein beherrschter Schwung öffnet den sicheren Ausgang.|Beherrschte Bewegung macht aus Chaos Timing.
Sammle die Pakete in der markierten Reihenfolge.|Ein zu früh genommenes Paket zählt nicht; plane die Route.|Die Route hat jetzt eine Lieferliste.
Folge der Reihenfolge von oben nach unten.|Nimm nicht zuerst das verlockende Paket.|Die Reihenfolge ändert die beste Route.
Sortiere drei Pakete bei Seitenwind.|Behalte die Reihenfolge der Liste im Kopf.|Präzision schützt die Punktzahl.
Erreiche das letzte Paket hinter dem Spitzentor.|Spare ein Loslassen für die letzte Markierung.|Das letzte Paket verändert den Ausgang.
Vervollständige die Liste und schwinge vor der Lieferung.|Kontrollpunkt: Reihenfolge und Schwung zählen.|Die Liste ist bereit für einen echten Kurier.
Nähere dich der mit der Tide driftenden Laterne.|Ziele auf ihre aktuelle Position, nicht den Startpunkt.|Das Ziel selbst wird lebendig.
Passiere bewegliche Ringe zur schmalen beweglichen Laterne.|Nutze den oberen Weg, wenn das Licht steigt.|Route und Ziel beeinflussen sich nun.
Durchquere die Böen und sammle alle Pakete.|Sturmböen bestrafen frühes Loslassen.|Geduld schafft ein sicheres Zeitfenster.
Trage eine lange Reihe Pakete zur fernen Laterne.|Halte beim letzten Anflug die Höhe.|Ausdauer ist auch eine Form von Kontrolle.
Lies die Bewegung der Laterne und vollende einen Schwung.|Kontrollpunkt: Lass nur los, wenn die Laterne auf deine Bahn zurückkehrt.|Der Kurier kann nun das Ende vorhersagen.
Kombiniere Böen, bewegliche Ringe und geordnete Pakete.|Alle bisherigen Mechaniken sind aktiv.|Meisterschaft beginnt mit einem vollständigen Plan.
Spare ein sicheres Loslassen für das letzte Paket.|Der kürzeste Weg ist nicht immer der schnellste.|Gute Kuriere halten sich Optionen offen.
Verbinde bewegliche Anker während einer Sturmböe.|Beobachte den Rhythmus der Ringe und des Windes.|Zwei Rhythmen werden zu einer Route.
Erfülle die Liste in Reihenfolge und nähere dich der driftenden Laterne.|Nutze einen beherrschten Schwung für den letzten Winkel.|Den letzten Flug muss man sich verdienen.
Liefere nach einem vollständigen Schwung durch den Kurs alle Pakete.|Letzter Kontrollpunkt: Alle Systeme sind aktiv.|Lieferung abgeschlossen; spiele erneut, um dein Tempo zu meistern.`,it:`Raccogli entrambi i pacchi e punta alla lanterna.|Afferra un anello, prendi slancio e lascia verso il prossimo.|La prima consegna insegna a usare bene la corda.
Prendi il pacco in alto prima della curva bassa.|Il vento è debole; prendi il pacco alto e stabilizzati al prossimo anello.|La disposizione dei pacchi indica la via alta.
Attraversa il grande varco con l’anello centrale.|La via sicura passa sopra la nube bassa.|Una via ampia premia la pazienza.
Scegli un anello alto o basso prima delle punte.|Mantieni lo slancio quando cambi quota.|Ora devi scegliere una corsia.
Raccogli tutti i pacchi e completa un’oscillazione prima della consegna.|Punto di controllo: agganciati per un’oscillazione completa prima della lanterna.|Il primo controllo mostra quanto conta il controllo della corda.
Compensa il vento laterale prima del primo rilascio.|Le raffiche cambiano la traiettoria in volo.|Il vento laterale apre il capitolo del meteo.
Sincronizza due rilasci tra raffiche alternate.|Non inseguire la lanterna; osserva gli anelli.|Il ritmo batte la velocità pura.
Sali al pacco alto e torna sulla traiettoria.|Il pacco alto è più sicuro delle punte a terra.|Pianificare la quota ripaga.
Raccogli i pacchi sparsi mentre la lanterna si sposta.|La destinazione deriva; mantieni flessibile l’approccio.|Un bersaglio mobile cambia l’ultima scelta.
Attraversa un ciclo di raffiche e consegna alla lanterna mobile.|Controllo: attendi un vento stabile prima di lasciare.|Ora sai leggere il cielo oltre agli anelli.
Afferra il primo anello mobile dopo il suo passaggio.|Gli anelli mobili favoriscono prese brevi.|Gli anelli hanno un ritmo proprio.
Passa tra due anelli mobili.|Osserva l’ancoraggio prima di lanciarti.|Il movimento diventa una scelta di percorso.
Raccogli i pacchi lungo la piattaforma mobile.|Conserva una via di riserva per l’ultimo anello.|Risparmia slancio per l’uscita.
Collega gli ancoraggi mobili senza toccare le punte.|Lascia quando il prossimo anello incrocia la traiettoria.|Un passaggio pulito ti tiene in aria.
Completa un’oscillazione prima dell’ultimo anello mobile.|Controllo: un’oscillazione padroneggiata apre l’uscita sicura.|Il movimento controllato trasforma il caos in ritmo.
Raccogli i pacchi nell’ordine indicato.|Un pacco anticipato non conta; pianifica la via.|La via ora ha una lista di consegna.
Segui l’ordine dall’alto verso il basso.|Non prendere prima il pacco più invitante.|L’ordine cambia il percorso migliore.
Ordina tre pacchi mentre il vento spinge di lato.|Tieni a mente la sequenza della lista.|La precisione protegge il punteggio.
Raggiungi l’ultimo pacco dopo il cancello di punte.|Conserva un rilascio per l’ultimo segno.|L’ultimo pacco cambia l’uscita.
Completa la lista e oscilla prima di consegnare.|Controllo: contano sia l’ordine sia l’oscillazione.|La lista è pronta per un vero corriere.
Avvicinati alla lanterna che deriva con la marea.|Mira alla sua posizione attuale, non a quella iniziale.|La destinazione stessa prende vita.
Passa tra anelli mobili verso la stretta lanterna in movimento.|Usa la via alta quando la luce sale.|Percorso e destinazione ora interagiscono.
Attraversa le pulsazioni del vento e raccogli tutti i pacchi.|Le raffiche della tempesta puniscono i rilasci precoci.|La pazienza crea un momento sicuro.
Porta una lunga fila di pacchi alla lanterna lontana.|Mantieni la quota nell’ultimo approccio.|Anche la resistenza è controllo.
Leggi la deriva della lanterna e completa un’oscillazione.|Controllo: lascia solo quando la lanterna torna sulla tua via.|Il corriere ora può prevedere l’arrivo.
Combina raffiche, anelli mobili e pacchi ordinati.|Tutte le meccaniche precedenti sono attive.|La maestria inizia da un piano completo.
Conserva un rilascio sicuro per l’ultimo pacco.|La via più breve non è sempre la più rapida.|Un buon corriere conserva le opzioni.
Collega gli ancoraggi mobili durante una pulsazione di tempesta.|Osserva il ritmo degli anelli e del vento.|Due ritmi diventano un percorso.
Completa la lista in ordine e avvicinati alla lanterna mobile.|Usa un’oscillazione controllata per regolare l’angolo finale.|L’ultimo volo si conquista con abilità.
Consegna tutti i pacchi dopo un’oscillazione completa sul percorso.|Controllo finale: tutti i sistemi sono attivi.|Consegna completata; riprova per perfezionare la velocità.`,ru:`Собери обе посылки и лети к фонарю.|Удерживай кольцо, набери размах и отпусти к следующему.|Первая доставка учит плавно обращаться с тросом.
Возьми верхнюю посылку перед низким поворотом.|Ветер слабый; возьми верхнюю посылку и выровняйся у следующего кольца.|Расположение посылок подсказывает верхний путь.
Пересечь широкий разрыв поможет среднее кольцо.|Безопасный путь проходит над низким облаком.|Широкий маршрут награждает за терпение.
Выбери верхнее или нижнее кольцо перед шипами.|Сохраняй скорость при смене высоты.|Теперь нужно выбрать полосу полёта.
Собери все посылки и сделай полный размах перед доставкой.|Контрольная точка: удерживай трос для полного размаха перед фонарём.|Первая контрольная точка показала, что управление важно для доставки.
Компенсируй боковой ветер перед первым отпусканием.|Порывы меняют траекторию в полёте.|Боковой ветер открывает главу о погоде.
Подстрой два отпускания под чередующиеся порывы.|Не гонись за фонарём, следи за кольцами.|Ритм важнее грубой скорости.
Поднимись к верхней посылке и вернись на маршрут.|Верхняя посылка безопаснее шипов на земле.|Планирование высоты окупается.
Собери разбросанные посылки, пока фонарь движется.|Цель смещается; подходи гибко.|Движущаяся цель меняет последнее решение.
Пройди цикл порывов и доставь груз к движущемуся фонарю.|Контрольная точка: дождись ровного ветра перед отпусканием.|Теперь ты читаешь не только кольца, но и небо.
Поймай первое подвижное кольцо после его прохода.|Подвижные кольца лучше брать ненадолго.|У колец свой ритм.
Переключайся между двумя подвижными кольцами.|Следи за точкой крепления перед прыжком.|Движение стало частью выбора пути.
Собери посылки вдоль движущейся платформы.|Оставь запасной путь к последнему кольцу.|Сохрани разгон для выхода.
Соединяй подвижные крепления, не касаясь шипов.|Отпускай, когда следующее кольцо пересечёт траекторию.|Чистая передача удерживает тебя в воздухе.
Сделай полный размах перед последним подвижным кольцом.|Контрольная точка: освоенный размах откроет безопасный выход.|Умение управлять движением превращает хаос в точный расчёт.
Собери посылки в отмеченном порядке.|Ранняя посылка не засчитается; спланируй путь.|У маршрута появился список доставки.
Бери посылки сверху вниз по порядку.|Не хватай заманчивую посылку первой.|Порядок меняет лучший маршрут.
Рассортируй три посылки под боковым ветром.|Держи порядок списка в уме.|Точность бережёт счёт.
Доберись до последней посылки за воротами из шипов.|Оставь одно отпускание для последней отметки.|Последняя посылка меняет выход.
Заверши список и сделай размах перед доставкой.|Контрольная точка: важны и порядок, и размах.|Список готов для настоящего курьера.
Приблизься к фонарю, дрейфующему с приливом.|Целься в текущее положение фонаря, а не в начальное.|Сама цель ожила.
Пройди подвижные кольца к узкому движущемуся фонарю.|Когда свет поднимается, выбирай верхний путь.|Маршрут и цель теперь влияют друг на друга.
Пройди волны порывов и собери все посылки.|Штормовые порывы наказывают за раннее отпускание.|Терпение создаёт безопасное окно.
Неси длинную цепочку посылок к дальнему фонарю.|Сохраняй высоту на финальном подходе.|Выносливость тоже требует контроля.
Проследи за фонарём и сделай полный размах.|Контрольная точка: отпускай лишь когда фонарь вернётся на твою полосу.|Курьер теперь может предвидеть финиш.
Сочетай порывы, подвижные кольца и порядок посылок.|Все прежние механики активны.|Мастерство начинается с полного плана.
Оставь безопасное отпускание для последней посылки.|Кратчайший путь не всегда самый быстрый.|Хороший курьер сохраняет варианты.
Соединяй подвижные крепления во время штормового порыва.|Следи за ритмом колец и ветра.|Два ритма складываются в один маршрут.
Заверши список по порядку и подойди к дрейфующему фонарю.|Выставь последний угол освоенным размахом.|Последний полёт заслуживают мастерством.
Доставь все посылки после полного размаха на трассе.|Последняя контрольная точка: все системы активны.|Доставка завершена; повтори ради лучшей скорости.`,hi:`दोनों पार्सल इकट्ठे करें और लालटेन की ओर जाएँ।|एक छल्ला पकड़ें, झूले का वेग बनाएँ और अगले छल्ले की ओर छोड़ें।|पहली डिलीवरी रस्सी से सहज उड़ना सिखाती है।
नीचे के मोड़ से पहले ऊँचा पार्सल लें।|हवा हल्की है; ऊँचा पार्सल लेकर अगले छल्ले पर स्थिर हों।|पार्सल की जगह ऊँचा रास्ता सिखाती है।
बीच के छल्ले से चौड़ा अंतर पार करें।|सुरक्षित रास्ता नीचे के बादल के ऊपर है।|चौड़ा रास्ता धैर्य का फल देता है।
काँटों से पहले ऊँचा या नीचा छल्ला चुनें।|ऊँचाई बदलते समय गति बनाए रखें।|अब उड़ान की राह चुननी होगी।
सभी पार्सल लें और पहुँचाने से पहले पूरा झूला लगाएँ।|चेकपॉइंट: लालटेन से पहले रस्सी पकड़कर पूरा झूला लगाएँ।|पहले चेकपॉइंट ने सिखाया कि नियंत्रण भी डिलीवरी का हिस्सा है।
पहली बार छोड़ने से पहले आड़ी हवा का असर सँभालें।|उड़ान में तेज़ झोंके रास्ता बदलते हैं।|आड़ी हवा से मौसम का अध्याय शुरू होता है।
बारी-बारी के झोंकों के बीच दो बार छोड़ने का समय चुनें।|लालटेन के पीछे न भागें; छल्लों की चाल देखें।|लय केवल तेज़ी से बेहतर है।
ऊँचे पार्सल तक चढ़ें और रास्ते पर लौटें।|ऊँचा पार्सल ज़मीन के काँटों से सुरक्षित है।|ऊँचाई की योजना काम आती है।
लालटेन के चलते समय दूर-दूर रखे पार्सल लें।|मंज़िल खिसक रही है; उसके पास जाने में लचीलापन रखें।|चलता लक्ष्य आखिरी फ़ैसला बदलता है।
झोंकों का एक चक्र पार कर चलती लालटेन तक पहुँचें।|चेकपॉइंट: छोड़ने से पहले हवा स्थिर होने दें।|अब आप छल्लों के साथ आसमान भी पढ़ सकते हैं।
पहले चलते छल्ले के गुजरने के बाद उसे पकड़ें।|चलते छल्लों को थोड़ी देर पकड़ना बेहतर है।|छल्लों की अपनी लय है।
दो चलते छल्लों के बीच बदलें।|कूदने से पहले पकड़ने की जगह देखें।|अब गति भी रास्ते का चुनाव तय करती है।
चलते मंच के साथ पार्सल लें।|आखिरी छल्ले के लिए दूसरा रास्ता बचाएँ।|बाहर निकलने के लिए गति बचाएँ।
काँटों को छुए बिना चलते छल्लों को जोड़ें।|अगला छल्ला उड़ान की राह काटे तब छोड़ें।|सही तालमेल आपको हवा में रखता है।
आखिरी चलते छल्ले से पहले पूरा झूला लगाएँ।|चेकपॉइंट: सही झूला सुरक्षित निकास खोलता है।|गति पर पकड़ से अव्यवस्था भी सही समय में बदलती है।
पार्सल चिह्नित क्रम में लें।|पहले लिया गया अगला पार्सल नहीं गिना जाएगा; रास्ता तय करें।|अब रास्ते की डिलीवरी सूची है।
ऊपर से नीचे के क्रम में पार्सल लें।|लुभावना पार्सल पहले न लें।|क्रम से सबसे अच्छा रास्ता बदलता है।
आड़ी हवा के बीच तीन पार्सल क्रम में लें।|सूची का क्रम ध्यान में रखें।|सटीकता अंक बचाती है।
काँटों के द्वार के बाद आखिरी पार्सल तक पहुँचें।|अंतिम निशान के लिए एक बार छोड़ना बचाएँ।|आखिरी पार्सल निकास बदलता है।
पूरी सूची लेकर डिलीवरी से पहले झूला लगाएँ।|चेकपॉइंट: क्रम और झूला दोनों ज़रूरी हैं।|सूची असली संदेशवाहक के लिए तैयार है।
ज्वार की तरह बहती लालटेन के पास जाएँ।|लालटेन की मौजूदा जगह पर निशाना लगाएँ, शुरुआती जगह पर नहीं।|मंज़िल खुद चलने लगी है।
चलते छल्लों से सँकरी चलती लालटेन तक जाएँ।|रोशनी ऊपर उठे तो ऊँचा रास्ता लें।|रास्ता और मंज़िल अब एक दूसरे को प्रभावित करते हैं।
तेज़ झोंकों की लहरें पार कर सभी पार्सल लें।|तूफ़ानी झोंकों में जल्दी छोड़ना भारी पड़ता है।|धैर्य से सुरक्षित मौका मिलता है।
पार्सलों की लंबी कतार दूर की लालटेन तक ले जाएँ।|अंतिम पहुँच में ऊँचाई बनाए रखें।|सहनशक्ति भी नियंत्रण का एक रूप है।
लालटेन का बहाव समझें और पूरा झूला लगाएँ।|चेकपॉइंट: लालटेन आपकी राह में लौटे तभी छोड़ें।|अब संदेशवाहक अंत का अनुमान लगा सकता है।
झोंकों, चलते छल्लों और क्रमबद्ध पार्सल को साथ सँभालें।|पिछले सभी तरीके सक्रिय हैं।|निपुणता पूरी योजना से शुरू होती है।
आखिरी पार्सल के लिए एक सुरक्षित बार छोड़ना बचाएँ।|सबसे छोटा रास्ता हमेशा सबसे तेज़ नहीं होता।|अच्छा संदेशवाहक अपने विकल्प बचाता है।
तूफ़ान की लहर में चलते छल्लों को जोड़ें।|छल्लों और हवा दोनों की लय देखें।|दो लय मिलकर एक रास्ता बनाती हैं।
सूची क्रम से पूरी करें और बहती लालटेन के पास जाएँ।|अंतिम कोण के लिए साधा हुआ झूला लगाएँ।|आखिरी उड़ान कौशल से अर्जित होती है।
पूरे मार्ग पर पूरा झूला लगाने के बाद सभी पार्सल पहुँचाएँ।|अंतिम चेकपॉइंट: सभी प्रणालियाँ सक्रिय हैं।|डिलीवरी पूरी; गति में महारत के लिए फिर खेलें।`}).map(([locale,body])=>{const lines=body.split(`
`).map(line=>line.split("|"));if(lines.length!==30||lines.some(line=>line.length!==3))throw new Error("CLOUDHOOK_STAGE_COPY_"+locale);const chapters=arcs[locale].split("|");return[locale,lines.map(([objective,warning,result],index)=>[chapters[Math.floor(index/5)],"",objective,warning,result])]}));window.CloudhookStageCopy=rows})();
