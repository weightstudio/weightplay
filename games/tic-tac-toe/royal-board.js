(function(){"use strict";const root=document.querySelector("#battleScreen .board");if(!root)return;const wrap=root.parentElement;function flowers(points){return points.map(([x,y,r])=>`<g transform="translate(${x} ${y}) scale(${r})">
   <path d="M0 3 Q-5 17 1 28 M-2 15 Q-14 6 -15 13 Q-9 21 -2 18 M0 20 Q10 10 14 13 Q10 21 0 24" fill="#749a4b" stroke="#44663c" stroke-width="1.5"/>
   <g fill="#f0a078" stroke="#a95846" stroke-width="1.2">
   <ellipse cy="-6" rx="4.8" ry="7"/><ellipse cx="6" cy="-2" rx="7" ry="4.8" transform="rotate(-25 6 -2)"/>
   <ellipse cx="4" cy="5" rx="4.8" ry="7" transform="rotate(-35 4 5)"/><ellipse cx="-5" cy="5" rx="4.8" ry="7" transform="rotate(35 -5 5)"/>
   <ellipse cx="-7" cy="-2" rx="7" ry="4.8"/></g><circle r="3.7" fill="#ffe099"/></g>`).join("")}function lanterns(points){return points.map(([x,y,s])=>`<g transform="translate(${x} ${y}) scale(${s})">
   <path d="M0-110V-22" stroke="#77543e" stroke-width="3"/>
   <ellipse class="tic-lantern-halo" rx="40" ry="48" fill="url(#tic-lantern-halo)"/>
   <path d="M-12-20Q-28-10-18 12Q0 25 18 12Q28-10 12-20Z" fill="url(#tic-lantern)" stroke="#9c4b31" stroke-width="2"/>
   <path d="M-8-18Q-16 0-8 17M8-18Q16 0 8 17" fill="none" stroke="#f6ac54" stroke-width="2"/>
   <path d="M-11-22H11V-17H-11ZM-10 16H10V21H-10Z" fill="#d4a456" stroke="#795039" stroke-width="2"/>
   <path d="M0 21V32m-4 0h8l2 12h-12Z" fill="#c45738" stroke="#86412d" stroke-width="2"/>
  </g>`).join("")}const rivals=`<g class="tic-garden-rivals" stroke-linejoin="round">
  <g transform="translate(19 280)">
   <ellipse cx="104" cy="276" rx="101" ry="19" fill="#172e39" opacity=".65"/>
   <path d="M38 213Q15 239 26 270Q41 282 72 270L92 229M116 224Q115 259 141 273Q171 280 182 260L160 218" fill="url(#tic-panda-dark)" stroke="#283542" stroke-width="5"/>
   <path d="M47 107Q16 134 28 205Q36 248 99 250Q162 249 177 202Q183 145 145 112Z" fill="url(#tic-panda-dark)" stroke="#293642" stroke-width="5"/>
   <ellipse cx="108" cy="179" rx="58" ry="65" fill="url(#tic-panda-light)"/>
   <path d="M37 128Q72 150 162 209L171 190Q91 134 51 112Z" fill="#a74e3b" stroke="#e3a454" stroke-width="3"/>
   <path d="M40 210Q93 228 164 207L164 222Q93 244 43 226Z" fill="#9b4335" stroke="#e5ad58" stroke-width="3"/>
   <g fill="none" stroke="#efba69" stroke-width="2" opacity=".85"><path d="M50 126l8 13 11-1 7 12 11-1 8 13 11-1 8 13 11-1 8 13 10-1 9 12M48 218Q104 236 157 215"/></g>
   <g transform="rotate(-12 31 155)" stroke="#68452b" stroke-width="3"><path d="M25 69H34V248H25Z" fill="#b99a50"/><path d="M23 97h13m-13 37h13m-13 43h13m-13 39h13" stroke="#e8c16e"/><path d="M29 237v14l-6 12h13l-5-12" fill="#bf6041"/></g>
   <circle cx="66" cy="34" r="22" fill="url(#tic-panda-dark)" stroke="#293642" stroke-width="4"/>
   <circle cx="147" cy="29" r="20" fill="url(#tic-panda-dark)" stroke="#293642" stroke-width="4"/>
   <path d="M38 74Q35 26 91 19Q152 12 170 62Q188 113 130 132Q75 150 44 110Z" fill="url(#tic-panda-light)" stroke="#38404a" stroke-width="4"/>
   <ellipse cx="83" cy="74" rx="19" ry="24" transform="rotate(25 83 74)" fill="#33333a"/>
   <ellipse cx="140" cy="68" rx="16" ry="22" transform="rotate(-20 140 68)" fill="#33333a"/>
   <g fill="#f5dfbd"><ellipse cx="88" cy="73" rx="7" ry="10"/><ellipse cx="143" cy="67" rx="6" ry="9"/></g>
   <g fill="#342a2c"><ellipse cx="90" cy="74" rx="4" ry="7"/><ellipse cx="145" cy="68" rx="4" ry="6"/></g>
   <path d="M113 87Q128 82 134 90L126 99Q119 98 113 87Z" fill="#493538"/>
   <path d="M110 104Q122 116 135 102" fill="none" stroke="#9e6046" stroke-width="3" stroke-linecap="round"/>
   <g fill="none" stroke="#fff1ce" stroke-width="2.5" stroke-linecap="round" opacity=".8"><path d="M48 67Q49 39 80 32M95 29q18-5 35 0M63 112l10 7"/></g>
   <g fill="#fff7df"><circle cx="91" cy="70" r="2"/><circle cx="146" cy="64" r="2"/></g>
   <g fill="none" stroke-linecap="round">
  <g stroke="#b9b2a0" stroke-width="1.8" opacity=".8">
   <path d="M48 53l8-9m-5 17 6-10m12-16 11-5m-4 11 13-7m6-7 12-2m20 5 13 3m-8 4 13 6M48 91l7 8m-3-2 8 10m4 2 10 7m60-12 13-9m-8 13 10-8"/>
  </g>
  <g stroke="#777988" stroke-width="2" opacity=".9"><path d="M41 151l-7 13m9-7-5 13m12 10 7-9m98-22 13 13m-6-7 10 12M44 248l15 8m-18-1 13 8m89-14 16 8m-13-1 12 8"/></g>
  <path d="M56 133Q97 162 151 192" stroke="#ffd889" stroke-width="2" opacity=".9"/>
  <g stroke="#b78957" stroke-width="1.5"><path d="M88 148l-5 9m14-3-5 10m14-4-5 10m15-4-5 10m15-4-5 10"/></g>
 </g>
   <path d="M39 142Q17 148 20 180Q24 199 47 194L66 169Q61 143 39 142Z" fill="url(#tic-panda-dark)" stroke="#303844" stroke-width="4"/>
   <path d="M149 143Q167 146 183 162L197 162Q211 174 195 188Q166 190 151 174Z" fill="url(#tic-panda-dark)" stroke="#303844" stroke-width="4"/>
  </g>
  <g transform="translate(1184 270) scale(-1 1)">
   <ellipse cx="108" cy="285" rx="103" ry="19" fill="#172e39" opacity=".65"/>
   <path d="M135 215Q193 214 198 148Q226 214 184 252Q162 268 125 251Z" fill="url(#tic-fox)" stroke="#8f4930" stroke-width="4"/>
   <path d="M197 148Q209 170 209 190L196 182 185 193Q195 174 197 148Z" fill="#ffe1a0"/>
   <path d="M53 209L40 268Q37 283 65 283L86 232M113 218L119 269Q129 286 153 273L151 211" fill="url(#tic-fox-dark)" stroke="#593c36" stroke-width="5"/>
   <path d="M56 112Q27 148 38 212Q72 247 143 229Q166 201 153 147L128 111Z" fill="url(#tic-fox)" stroke="#8b4931" stroke-width="4"/>
   <path d="M70 128Q50 168 78 206Q103 209 116 153Z" fill="#f4cf8d"/>
   <path d="M47 113Q80 143 142 116L153 135Q100 161 42 133Z" fill="#268b93" stroke="#75c9ba" stroke-width="3"/>
   <path d="M137 120Q173 96 198 111L180 120 204 132Q167 129 143 140Z" fill="#267781" stroke="#65b6ad" stroke-width="3"/>
   <g fill="none" stroke="#e1b667" stroke-width="2"><path d="M53 127l10 5 9-5 10 6 10-5 10 5 10-6 10 3 10-7M151 123l8-5 7 4 8-6"/></g>
   <path d="M39 65L30 7Q59 16 74 43Q103 32 125 44L151 8Q164 35 153 70L171 91Q148 128 98 132Q49 128 30 98Z" fill="url(#tic-fox)" stroke="#80452f" stroke-width="4"/>
   <path d="M38 19L47 55 66 44Z M148 21L132 48 150 54Z" fill="#673f36"/>
   <path d="M31 86Q56 94 77 79Q87 91 101 94Q122 88 151 79L169 92Q143 123 98 126Q51 121 31 86Z" fill="#f8d298"/>
   <g fill="#402d2b"><ellipse cx="69" cy="72" rx="7" ry="11"/><ellipse cx="125" cy="70" rx="7" ry="11"/><path d="M88 94Q98 87 109 94L99 103Z"/></g>
   <g fill="#fff0c7"><circle cx="71" cy="68" r="2.5"/><circle cx="127" cy="66" r="2.5"/></g>
   <path d="M86 108Q99 119 113 105" fill="none" stroke="#a75e42" stroke-width="3" stroke-linecap="round"/>
   <g fill="none" stroke="#ffe3a9" stroke-width="2.5" stroke-linecap="round"><path d="M47 51l-7-22M77 46q19-8 37-1M42 96l20 8m84-8-18 8M164 211q24-13 30-37"/></g>
   <g fill="none" stroke-linecap="round">
  <g stroke="#ffd18b" stroke-width="2" opacity=".9"><path d="M43 60l10-9m-4 12 11-10m18-5 13-4m-9 9 15-5m16 0 11 3m-8 2 13 4M38 90l13 6m-8-2 14 7m-9-2 12 8m78-20 15-4m-13 9 16-5M169 218l17-13m-14 18 17-15"/></g>
  <g stroke="#a96036" stroke-width="1.7"><path d="M58 99l12 8m-6-6 13 10m44 0 13-9m-8 11 14-10M68 174l7 14m-3-10 9 16m48 12 10 12m-7-5 9 12"/></g>
  <path d="M49 123Q88 151 142 127" stroke="#a2d4c2" stroke-width="2"/>
 </g>
   <path d="M48 146Q32 143 22 159L9 168Q-1 185 15 192Q40 192 58 170Z" fill="url(#tic-fox-dark)" stroke="#79452e" stroke-width="4"/>
  </g>
 </g>`,pandaStart=rivals.indexOf('<g transform="translate(19 280)">'),foxStart=rivals.indexOf('<g transform="translate(1184 270) scale(-1 1)">'),portraits=[rivals.slice(pandaStart,foxStart).replace("translate(19 280)","translate(0 0)").replace('<path d="M149 143','<path class="tic-rival-gesture" d="M149 143'),rivals.slice(foxStart,rivals.lastIndexOf("</g>")).replace("translate(1184 270) scale(-1 1)","translate(210 0) scale(-1 1)").replace('<path d="M48 146','<path class="tic-rival-gesture" d="M48 146')],rivalNames={en:["Panda","Fox"],"zh-Hant":["熊貓","狐狸"],"zh-Hans":["熊猫","狐狸"],ja:["パンダ","キツネ"],ko:["판다","여우"],es:["Panda","Zorro"],"pt-BR":["Panda","Raposa"],fr:["Panda","Renard"],de:["Panda","Fuchs"],it:["Panda","Volpe"],ru:["Панда","Лиса"],hi:["पांडा","लोमड़ी"],ar:["باندا","ثعلب"]},landscape=`<svg class="tic-garden-scene tic-garden-wide" viewBox="0 0 1200 640" preserveAspectRatio="none" aria-hidden="true" focusable="false">
 <defs><linearGradient id="tic-meadow" x2="0" y2="1"><stop stop-color="#234d68"/><stop offset=".52" stop-color="#255d68"/><stop offset="1" stop-color="#26364c"/></linearGradient>
 <linearGradient id="tic-pond" x2=".2" y2="1"><stop stop-color="#62aaab"/><stop offset="1" stop-color="#28546c"/></linearGradient>
 <radialGradient id="tic-sun"><stop stop-color="#ffe8a3" stop-opacity=".9"/><stop offset="1" stop-color="#e9b75d" stop-opacity="0"/></radialGradient>
 <radialGradient id="tic-lantern-halo"><stop stop-color="#ffc674" stop-opacity=".8"/><stop offset="1" stop-color="#ef9754" stop-opacity="0"/></radialGradient>
 <linearGradient id="tic-lantern" x2="1" y2=".3"><stop stop-color="#a94730"/><stop offset=".5" stop-color="#ffb74f"/><stop offset="1" stop-color="#c15431"/></linearGradient>
 <linearGradient id="tic-panda-dark" x2="1" y2="1"><stop stop-color="#596071"/><stop offset=".5" stop-color="#343443"/><stop offset="1" stop-color="#202737"/></linearGradient>
 <radialGradient id="tic-panda-light" cx=".35" cy=".25" r=".8"><stop stop-color="#fff0c6"/><stop offset=".6" stop-color="#e4c598"/><stop offset="1" stop-color="#b48b69"/></radialGradient>
 <linearGradient id="tic-fox" x2="1" y2="1"><stop stop-color="#ffb14d"/><stop offset=".48" stop-color="#d66a2f"/><stop offset="1" stop-color="#8d3e2c"/></linearGradient>
 <linearGradient id="tic-fox-dark" x2="1" y2="1"><stop stop-color="#a85a36"/><stop offset="1" stop-color="#493039"/></linearGradient>
 </defs>
 <path fill="url(#tic-meadow)" d="M0 0H1200V640H0Z"/>
 <path fill="#4b697b" d="M0 170Q115 97 270 150T590 133T930 118T1200 100V330H0Z"/>
 <path fill="#315768" d="M0 230Q125 169 275 205T600 182T940 200T1200 165V372H0Z"/>
 <path fill="#3b6261" d="M0 307Q140 248 310 293T680 269T990 280T1200 242V640H0Z"/>
 <path fill="url(#tic-pond)" stroke="#4e7150" stroke-width="5" d="M0 375Q86 316 240 364T378 512Q240 600 0 560Z"/>
 <g fill="none" stroke="#b2c7a0" stroke-width="3" opacity=".65"><path d="M12 421q57-15 112 0m-76 35q65-14 124 0m-150 55q55-11 100-2m60-118q32-6 57 0"/></g>
 <g fill="#7d8360" stroke="#465f45" stroke-width="3"><ellipse cx="65" cy="476" rx="27" ry="9"/><ellipse cx="130" cy="463" rx="23" ry="8"/><ellipse cx="197" cy="455" rx="24" ry="8"/></g>
 <g stroke="#426246" stroke-width="7" fill="none" stroke-linecap="round"><path d="M15 357Q30 174 47 21M37 357Q64 172 78 5M64 346Q92 196 122 37"/></g>
 <g fill="#628a48" stroke="#385c3b" stroke-width="2"><path d="M48 100q-36-17-45-48 39 3 45 48m13 45q31-36 67-35-25 33-67 35M87 90q30-35 69-37-28 35-69 37M31 210q-26-20-30-53 29 12 30 53m48 11q32-39 70-39-25 35-70 39"/></g>
 <g transform="translate(1015 170)">
 <path d="M-24 174H175L159 153H-8Z" fill="#536146" stroke="#374b3c" stroke-width="4"/>
 <path d="M3 150V42H151V150Z" fill="#a2784b" stroke="#584c35" stroke-width="5"/>
 <path d="M15 137V58H139V137Z" fill="#d9a85f"/>
 <g fill="#72533b"><path d="M30 49h10v101H30zm42 0h10v101H72zm46 0h10v101h-10z"/></g>
 <path d="M-24 49Q5 39 22 15Q80 28 134 15Q150 38 179 49L163 59H-10Z" fill="#405b4b" stroke="#31483a" stroke-width="5"/>
 <path d="M-8 46Q42 37 73 28T161 46" fill="none" stroke="#829675" stroke-width="3"/>
 </g>
 <path d="M856 535q143-66 344-25v130H843Z" fill="#48693d"/>
 <g fill="#6f8057" stroke="#40553d" stroke-width="3"><ellipse cx="924" cy="547" rx="26" ry="9"/><ellipse cx="978" cy="531" rx="24" ry="8"/><ellipse cx="1034" cy="522" rx="25" ry="8"/></g>
 ${flowers([[24,577,.9],[52,594,1.1],[90,574,.8],[1092,524,1.1],[1133,547,1.2],[1177,513,.9],[1160,592,1.2],[1075,584,.8]])}
 <g class="tic-garden-depth">
  <g fill="#203c42" opacity=".35"><path d="M0 570Q112 548 221 577L241 591Q104 570 0 600Z"/><path d="M949 574Q1080 545 1200 565V594Q1088 570 946 594Z"/></g>
  <g fill="none" stroke="#a7a47a" stroke-width="2" opacity=".65">
   <path d="M0 605Q92 585 184 606T364 618M11 619Q94 601 169 618M846 618Q996 583 1200 608M954 624Q1077 602 1200 619"/>
   <path d="M33 600l-8 17m57-23-4 16m64-13 4 16m857-16-8 19m67-23 2 18m73-15 7 17"/>
  </g>
  ${flowers([[13,552,.8],[35,562,.7],[1169,546,.8],[1191,561,.7]])}
 </g>
 <g class="tic-garden-glow" fill="url(#tic-sun)"><ellipse cx="100" cy="300" rx="190" ry="260"/><ellipse cx="1092" cy="270" rx="200" ry="260"/></g>
 <g fill="#613d58" stroke="#49344d" stroke-width="3">
  <path d="M0 0H330Q317 17 287 15Q272 35 248 21Q231 44 204 24Q179 43 150 23Q117 49 95 27Q62 49 38 27Q13 42 0 33Z"/>
  <path d="M1200 0H908Q919 20 947 17Q967 38 991 24Q1010 45 1033 28Q1067 44 1087 26Q1123 44 1143 23Q1175 41 1200 33Z"/>
 </g>
 <g fill="none" stroke="#b97973" stroke-width="3" opacity=".8"><path d="M8 12q31 17 63 4m13 8q38 4 55-11m33 4q23 12 49-5m728 4q28 13 50-2m24 2q30 13 58-3m36 4q36 13 67-5"/></g>
 <g fill="none" stroke="#c09b6d" stroke-width="2" opacity=".7">
  <path d="M8 546q82 24 159 10m-151 14q74 19 144 10m-120 18q63 13 130 5M1040 603q72-14 160 0m-130 16q68-10 130 0"/>
  <path d="M1029 222h124m-112 8h100m-95 8h91m-85 8h79M1040 258h98m-87 0v38m14-38v38m14-38v38m14-38v38m14-38v38m14-38v38"/>
 </g>
 </svg>`,shortRivals=`<svg class="tic-garden-scene tic-short-panda" viewBox="0 270 225 320" preserveAspectRatio="xMidYMax meet" aria-hidden="true" focusable="false">${rivals}</svg>
 <svg class="tic-garden-scene tic-short-fox" viewBox="965 260 235 330" preserveAspectRatio="xMidYMax meet" aria-hidden="true" focusable="false">${rivals}</svg>`,rivalScene=`<svg class="tic-garden-scene tic-garden-rivals-scene" viewBox="0 0 1200 640" preserveAspectRatio="xMidYMax meet" aria-hidden="true" focusable="false">${rivals}</svg>`,lanternScene=`<svg class="tic-garden-scene tic-garden-lanterns-scene" viewBox="0 0 1200 640" preserveAspectRatio="xMidYMin meet" aria-hidden="true" focusable="false">${lanterns([[180,65,1.05],[1020,70,1.05],[1110,110,.75],[270,100,.7]])}</svg>`,portrait=`<svg class="tic-garden-scene tic-garden-narrow" viewBox="0 0 400 640" preserveAspectRatio="none" aria-hidden="true" focusable="false">
 <defs>
 <linearGradient id="tic-narrow-panda-dark" x2="1" y2="1"><stop stop-color="#596071"/><stop offset=".5" stop-color="#343443"/><stop offset="1" stop-color="#202737"/></linearGradient>
 <radialGradient id="tic-narrow-panda-light" cx=".35" cy=".25" r=".8"><stop stop-color="#fff0c6"/><stop offset=".6" stop-color="#e4c598"/><stop offset="1" stop-color="#b48b69"/></radialGradient>
 <linearGradient id="tic-narrow-fox" x2="1" y2="1"><stop stop-color="#ffb14d"/><stop offset=".48" stop-color="#d66a2f"/><stop offset="1" stop-color="#8d3e2c"/></linearGradient>
 <linearGradient id="tic-narrow-fox-dark" x2="1" y2="1"><stop stop-color="#a85a36"/><stop offset="1" stop-color="#493039"/></linearGradient>
 <linearGradient id="tic-narrow-ground" x2="0" y2="1"><stop stop-color="#819d5c"/><stop offset=".5" stop-color="#537a48"/><stop offset="1" stop-color="#294b38"/></linearGradient>
 <linearGradient id="tic-narrow-hill" x2=".2" y2="1"><stop stop-color="#a4b984"/><stop offset=".48" stop-color="#6c9560"/><stop offset="1" stop-color="#3e6a4d"/></linearGradient>
 <linearGradient id="tic-narrow-stone" x2=".3" y2="1"><stop stop-color="#d1b77d"/><stop offset=".55" stop-color="#8e8c61"/><stop offset="1" stop-color="#5c7450"/></linearGradient>
 <radialGradient id="tic-narrow-sun"><stop stop-color="#ffe8a3" stop-opacity=".9"/><stop offset="1" stop-color="#e9b75d" stop-opacity="0"/></radialGradient></defs>
 <path fill="url(#tic-narrow-ground)" d="M0 0H400V640H0Z"/>
 <path fill="url(#tic-narrow-hill)" d="M0 80Q65 27 145 69T290 53T400 54V147H0Z"/>
 <path fill="url(#tic-narrow-hill)" d="M0 109Q90 65 203 108T400 89V155H0Z"/>
 <g transform="translate(265 19) scale(.65)"><path d="M0 90h175l-15-20H15Z" fill="#536146"/><path d="M25 72V28h123v44Z" fill="#c09658" stroke="#665039" stroke-width="5"/><path d="M-5 35Q18 24 33 5Q86 18 130 5Q145 24 170 35L155 43H8Z" fill="#405b4b" stroke="#31483a" stroke-width="4"/><path d="M45 40v32m44-32v32m42-32v32" stroke="#76543b" stroke-width="9"/></g>
 <g fill="none" stroke="#46663e" stroke-width="6"><path d="M9 140Q22 63 37 4m-7 138Q47 52 66 2"/></g>
 <g fill="#83a34d"><path d="M31 61Q2 43 1 20q25 10 30 41m15 8q24-31 58-30-22 27-58 30M21 106q-21-19-20-41 22 14 20 41"/></g>
 <g fill="none" stroke="#c3d29a" stroke-width="1.5" opacity=".65">
  <path d="M3 98q38-18 72-10m-43 15q42-15 79-6m17-18q46-13 86-3m-57 8q38-8 70-2"/>
 </g>
 <g transform="translate(265 19) scale(.65)" fill="none" stroke="#a7a578" stroke-width="2">
  <path d="M4 32q31-6 43-17m-24 21q32-7 45-18m-19 20q26-8 39-19m-10 19q26-8 34-19m-7 19q20-6 24-12"/>
  <path d="M32 62h103m-96 12h91m-83 9h79" opacity=".6"/>
 </g>
 <path fill="#6b874b" d="M0 500Q85 470 191 505T400 488V640H0Z"/>
 <path fill="#548b70" stroke="#3d6e58" stroke-width="3" d="M0 549Q75 515 168 549T400 538V601Q282 630 161 593T0 618Z"/>
 <g fill="url(#tic-narrow-stone)" stroke="#55634b" stroke-width="1.5">
  <path d="M4 605l23-8 26 5-8 8-28 3Z M53 599l20-6 24 4-8 9-30 1Z M113 601l18-6 21 5-8 8-25-1Z M263 610l22-7 25 5-10 8-28 1Z M312 601l23-7 26 5-9 9-30 1Z M359 595l18-5 22 4-8 9-24 1Z"/>
 </g>
 <g stroke="#a4c295" stroke-width="2" fill="none"><path d="M12 563q40-10 78 0m66 9q43-8 82 0m47 12q48-10 92-2"/></g>
 <g fill="#8b9167" stroke="#4d6344" stroke-width="2"><ellipse cx="70" cy="590" rx="18" ry="7"/><ellipse cx="111" cy="600" rx="17" ry="6"/></g>
 ${flowers([[20,617,.8],[46,624,.8],[295,613,.8],[332,620,1],[371,601,.9]])}
 <g class="tic-garden-glow" fill="url(#tic-narrow-sun)"><ellipse cx="310" cy="70" rx="115" ry="95"/><ellipse cx="190" cy="570" rx="200" ry="85"/></g>
 </svg>`,portraitRivals=`<svg class="tic-garden-scene tic-garden-portrait-rivals" viewBox="0 0 400 640" preserveAspectRatio="xMidYMin meet" aria-hidden="true" focusable="false">
 <g transform="translate(79 8) scale(.36)">${portraits[0].replaceAll("url(#tic-","url(#tic-narrow-")}</g>
 <g transform="translate(210 8) scale(.36)">${portraits[1].replaceAll("url(#tic-","url(#tic-narrow-")}</g>
 </svg>`;wrap?.insertAdjacentHTML("afterbegin",landscape+lanternScene+rivalScene+shortRivals+portrait+portraitRivals);const art=document.createElement("div");art.className="tic-scene-art",art.setAttribute("aria-hidden","true"),art.innerHTML='<div class="tic-scene-banner"></div><div class="tic-pond-inlay"></div>',wrap?.append(art),document.body.classList.add("tic-royal-board"),document.body.dataset.gameVersion=document.body.dataset.wpGameVersion;let previous=[],lastActor=-1,actedAt=0;function syncRivalPortraits(current){const rail=document.querySelector("#battleScreen .tabletop-turn-rail");if(!rail)return;const added=current.find((mark,i)=>(mark==="X"||mark==="O")&&mark!==previous[i]);added?(lastActor=added==="X"?0:1,actedAt=performance.now()):current.every(mark=>!mark)&&(lastActor=-1);const names=rivalNames[document.documentElement.lang]||rivalNames.en,elapsed=performance.now()-actedAt;[...rail.querySelectorAll(":scope > span")].forEach((slot,index)=>{if(index>1)return;const mark=index===0?"X":"O";if(slot.setAttribute("aria-label",names[index]+" · "+mark),slot.title=names[index]+" · "+mark,!slot.querySelector(".tic-turn-portrait")){slot.textContent="";const prefix="tic-portrait-"+index+"-",art2=portraits[index].replaceAll("url(#tic-","url(#"+prefix),defs=`<defs>
     <linearGradient id="${prefix}panda-dark" x2="1" y2="1"><stop stop-color="#596071"/><stop offset=".5" stop-color="#343443"/><stop offset="1" stop-color="#202737"/></linearGradient>
     <radialGradient id="${prefix}panda-light" cx=".35" cy=".25" r=".8"><stop stop-color="#fff0c6"/><stop offset=".6" stop-color="#e4c598"/><stop offset="1" stop-color="#b48b69"/></radialGradient>
     <linearGradient id="${prefix}fox" x2="1" y2="1"><stop stop-color="#ffb14d"/><stop offset=".48" stop-color="#d66a2f"/><stop offset="1" stop-color="#8d3e2c"/></linearGradient>
     <linearGradient id="${prefix}fox-dark" x2="1" y2="1"><stop stop-color="#a85a36"/><stop offset="1" stop-color="#493039"/></linearGradient>
    </defs>`;slot.insertAdjacentHTML("afterbegin",`<svg class="tic-turn-portrait" viewBox="0 0 210 200" aria-hidden="true" focusable="false">${defs}${art2}</svg>`),slot.insertAdjacentHTML("beforeend",`<b class="tic-turn-mark" aria-hidden="true">${mark}</b>`)}const acting=index===lastActor&&elapsed<320;slot.classList.toggle("tic-rival-acting",acting),slot.style.setProperty("--tic-gesture-delay",-Math.min(elapsed,320)+"ms")})}function decorate(){const cells=[...root.querySelectorAll(".tic-cell")],current=cells.map(cell=>cell.textContent.trim());syncRivalPortraits(current),cells.forEach((cell,index)=>{const mark=current[index];if(!(mark!=="X"&&mark!=="O")&&(cell.dataset.piece=mark,document.body.dataset.screen==="battle"&&previous[index]!==mark&&(cell.classList.add("tic-piece-arrival"),!matchMedia("(prefers-reduced-motion: reduce)").matches&&!matchMedia("(forced-colors: active)").matches))){const impact=document.createElement("span");impact.className="tic-placement-impact",impact.dataset.mark=mark,impact.setAttribute("aria-hidden","true"),impact.addEventListener("animationend",()=>impact.remove(),{once:!0}),cell.append(impact)}}),previous=current}function clearArrivals(){root.querySelectorAll(".tic-placement-impact").forEach(node=>node.remove()),root.querySelectorAll(".tic-piece-arrival").forEach(cell=>cell.classList.remove("tic-piece-arrival"))}root.addEventListener("animationend",event=>{event.animationName==="tic-garden-place"&&event.target.closest(".tic-cell")?.classList.remove("tic-piece-arrival")}),document.addEventListener("visibilitychange",()=>{document.hidden&&clearArrivals()}),window.addEventListener("pagehide",clearArrivals),window.addEventListener("weightplay:interaction-state",()=>{window.WeightPlayTicUiClock?.active||clearArrivals()});let connected=!1,pageHidden=!1;const active=()=>!pageHidden&&(document.body.dataset.screen==="result"||document.body.dataset.screen==="battle"&&window.WeightPlayTicUiClock?.active===!0),observer=new MutationObserver(records=>{records.length&&connected&&active()&&decorate()});function sync(){const enabled=active();enabled!==connected&&(connected=enabled,enabled?(observer.observe(root,{childList:!0}),decorate()):observer.disconnect())}window.WeightPlayTicBoardPresentation=Object.freeze({sync}),window.addEventListener("weightplay:shell-sync",sync),window.addEventListener("weightplay:interaction-state",sync),document.addEventListener("visibilitychange",sync),window.addEventListener("blur",sync),window.addEventListener("focus",sync),window.addEventListener("pagehide",()=>{pageHidden=!0,sync()}),window.addEventListener("pageshow",()=>{pageHidden=!1,sync()}),sync()})();
