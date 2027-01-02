"use strict";
const LANG=(()=>{let l="";try{l=(JSON.parse(localStorage.getItem("reglages")||"{}")||{}).lang}catch(e){}return l==="fr"||l==="en"?l:(navigator.languages||[navigator.language||"fr"]).some(x=>/^fr/i.test(x))?"fr":"en"})();
const EN={},ENMISS=new Set(),LOCALE=LANG==="en"?"en-GB":"fr-FR";
document.documentElement.lang=LANG;
function tx(s,...v){const a=typeof s==="string"?[s]:s;
  if(LANG==="en"){const k=a.reduce((x,y,i)=>x+"{"+(i-1)+"}"+y),e=EN[k];if(typeof e==="function")return e(...v);if(e!=null)return e.replace(/\{(\d)\}/g,(m,i)=>v[i]);ENMISS.add(k)}
  return a.reduce((x,y,i)=>x+v[i-1]+y)}
function tPage(root){if(LANG!=="en")return;const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
  while(w.nextNode()){const n=w.currentNode,s=n.data.trim();if(s&&/[a-zà-ÿ]{2}/i.test(s)&&!/^(SCRIPT|STYLE)$/.test(n.parentNode.nodeName))n.data=n.data.replace(s,()=>tx(n.parentNode.dataset.tx||s))}
  for(const a of ["title","placeholder","aria-label","alt"])for(const e of root.querySelectorAll("["+a+"]")){const s=e.getAttribute(a);if(/[a-zà-ÿ]{2}/i.test(s))e.setAttribute(a,tx(s))}}
document.write('<script id="opjs" async src="'+(LANG==="en"?"assets/js/openings-en.js?v=fdf76ba5":"assets/js/openings.js?v=da14b71d")+'"><\/script>'+(LANG==="en"?'<script defer src="assets/js/en.js?v=2f216a0b"><\/script>':""));
