(function(){"use strict";const t=document.currentScript;if(!t)return;const r=document.createElement("style");r.textContent=`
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
    }`,document.head.append(r);const c=new URL("game-v10-base.js?v=v42-83a499188536&wp-media=d04fe4549fdc9b07",t.src).href,n=new URL("interface-9-adapter.js?v=i10-03a5fc41ad95&wp-media=6d82daeeb64a54b5",t.src).href;if(document.readyState==="loading"){document.write(`<script src="${c}"><\/script><script src="${n}"><\/script>`);return}const o=a=>new Promise((d,i)=>{const e=document.createElement("script");e.src=a,e.async=!1,e.onload=d,e.onerror=i,document.body.append(e)});o(c).then(()=>o(n)).catch(a=>console.error("Orchard I9 interface failed to load.",a))})();
