(function(){"use strict";const current=document.currentScript;if(!current)return;const narrowText=document.createElement("style");narrowText.textContent=`
    @media (max-width: 520px) {
      body[data-wp-game-id="animal-echo-orchard"] #battleScreen #echoPhaseHelp,
      body[data-wp-game-id="animal-echo-orchard"] #battleScreen #echoPhaseTitle {
        overflow-wrap: anywhere;
        white-space: normal;
        line-height: 1.2;
        min-width: 0;
      }
      body[data-wp-game-id="animal-echo-orchard"] #battleScreen .echo-phase {
        min-height: min-content;
      }
    }`,document.head.append(narrowText);const base=new URL("game-v10-base.js?v=v79-bc40161474fc&wp-media=37a52e3042a48d73",current.src).href,adapter=new URL("interface-9-adapter.js?v=i10-03a5fc41ad95&wp-media=bcad3cf08822726a",current.src).href;if(document.readyState==="loading"){document.write(`<script src="${base}"><\/script><script src="${adapter}"><\/script>`);return}const load=src=>new Promise((resolve,reject)=>{const script=document.createElement("script");script.src=src,script.async=!1,script.onload=resolve,script.onerror=reject,document.body.append(script)});load(base).then(()=>load(adapter)).catch(error=>console.error("Orchard I9 interface failed to load.",error))})();function mountEchoRewardNotice(){const result=document.querySelector("#resultScreen");if(!result||!document.body)return;const place=()=>{const notice=document.querySelector('body > .wpb-toast[data-wpb-reward-game="animal-echo-orchard"]');notice&&result.insertBefore(notice,result.querySelector(".result-actions"))};new MutationObserver(place).observe(document.body,{childList:!0}),place()}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",mountEchoRewardNotice,{once:!0}):mountEchoRewardNotice();
