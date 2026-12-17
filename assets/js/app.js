"use strict";
if(/Safari\//.test(navigator.userAgent)&&!/Chrome\/|Chromium\/|CriOS\/|Edg\/|Firefox\/|FxiOS\//.test(navigator.userAgent))document.documentElement.classList.add("safari");
const dec1=v=>{const s=(+v).toFixed(1);return s.endsWith(".0")?s.slice(0,-2):s};
const $=s=>document.querySelector(s);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const store={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}}};


const FIG_FULL={K:1,Q:1,R:1,B:1,N:1};
const FR_LET={K:"R",Q:"D",R:"T",B:"F",N:"C"};
function frPromo(s){return s.replace(/=([QRBN])/,(m,c)=>"="+FR_LET[c])}
function figSan(san,color,full){if(S.opt.notation==="let")return esc(frSan(san));const p=san[0];if(!FIG_FULL[p])return esc(frPromo(san));
  return `<i class="fig ${color==="b"?"b":"w"}${p.toLowerCase()}" aria-hidden="true"></i>`+`<span class="sr">${FR_LET[p]}</span>`+esc(frPromo(san.slice(1)))}
function frSan(san){return frPromo(san.replace(/^[KQRBN]/,c=>FR_LET[c]))}

(function(){const P=800;
  const sync=el=>{el.style.animationDelay=`-${performance.now()%P}ms`};
  new MutationObserver(ms=>{for(const m of ms)for(const n of m.addedNodes){if(n.nodeType!==1)continue;
    if(n.classList.contains("spin"))sync(n);n.querySelectorAll&&n.querySelectorAll(".spin").forEach(sync)}})
    .observe(document.documentElement,{childList:true,subtree:true});})();

const MOB_MQ=matchMedia("(max-width:900px) and (max-aspect-ratio:1/1),(max-width:559px)");
function pageTop(){if(scrollY>0)scrollTo({top:0,behavior:"instant"})}
let topAt=-1e9;function mobTop(){if(MOB_MQ.matches){topAt=performance.now();pageTop()}}
function fillSk_(el,html){clearTimeout(el._ft);el.innerHTML=html;el.dataset.sk="1";el.classList.remove("fin")}
function fillIn(el,html){const was=el.dataset.sk==="1";if(!was&&el._h===html)return;el._h=html;el.innerHTML=html;if(was){el.dataset.sk="";el.classList.remove("fin");void el.offsetWidth;el.classList.add("fin");clearTimeout(el._ft);el._ft=setTimeout(()=>el.classList.remove("fin"),400)}}
const SKL=(w,st)=>`<span class="skl" style="width:${w}${st?";"+st:""}"></span>`;
function sklCoach(lines){return `<div class="coach">${COACH_AV}<div class="bub">${lines.map(w=>SKL(w+"%","margin:6px 0")).join("")}</div></div>`}
const SI_PAWN_D="M12 3.73a3.3 3.3 0 0 1 2.3 5.67h.4a1.2 1.2 0 0 1 0 2.4h-.6c.2 2.8 1.2 4.9 3.1 6.1a1.4 1.4 0 0 1 1.1 1.4v1.4a.6.6 0 0 1-.6.6H6.3a.6.6 0 0 1-.6-.6v-1.4a1.4 1.4 0 0 1 1.1-1.4c1.9-1.2 2.9-3.3 3.1-6.1h-.6a1.2 1.2 0 0 1 0-2.4h.4A3.3 3.3 0 0 1 12 3.73z";
const SI={plus:'<path d="M12 5v14M5 12h14"/>',home:'<path d="M3.8 11.3 12 4.4l8.2 6.9M6.3 9.2v10.3h4.2v-5h3v5h4.2V9.2"/>',pin:'<path d="M12 21.2s-6.6-5.7-6.6-11.2a6.6 6.6 0 0 1 13.2 0c0 5.5-6.6 11.2-6.6 11.2zM14.5 10a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0z"/>',
  login:'<path d="M10 3.5h8.5a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H10"/><path d="m11 7.5 4.5 4.5-4.5 4.5"/><path d="M3.5 12H15"/>',
  paste:'<rect x="5" y="4.5" width="14" height="17" rx="2"/><path d="M9 4.5V3.5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v1"/><path d="M9 11h6M9 15h4"/>',
  search:'<path d="M4 10.5a6.5 6.5 0 1 0 13 0a6.5 6.5 0 1 0 -13 0zM15.5 15.5l5 5"/>',
  analyse:'<path d="M4 10.5a6.5 6.5 0 1 0 13 0a6.5 6.5 0 1 0 -13 0zM15.5 15.5l5 5M10.5 7.75v5.5M7.75 10.5h5.5"/>',
  board:'<path class="f" d="M6 2.3H18A3.7 3.7 0 0 1 21.7 6V18A3.7 3.7 0 0 1 18 21.7H6A3.7 3.7 0 0 1 2.3 18V6A3.7 3.7 0 0 1 6 2.3zM6 4.7A1.3 1.3 0 0 0 4.7 6V18A1.3 1.3 0 0 0 6 19.3H18A1.3 1.3 0 0 0 19.3 18V6A1.3 1.3 0 0 0 18 4.7zM7.75 3.5H12V7.75H7.75zM16.25 3.5H18A2.5 2.5 0 0 1 20.5 6V7.75H16.25zM3.5 7.75H7.75V12H3.5zM12 7.75H16.25V12H12zM7.75 12H12V16.25H7.75zM16.25 12H20.5V16.25H16.25zM3.5 16.25H7.75V20.5H6A2.5 2.5 0 0 1 3.5 18zM12 16.25H16.25V20.5H12z"/>',
  puzzle:'<path d="M5 6.5H9V5.5a2.25 2.25 0 0 1 4.5 0v1H17a1 1 0 0 1 1 1V11h1a2.25 2.25 0 0 1 0 4.5h-1v4a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-4h1a2.25 2.25 0 0 0 0-4.5H4V7.5a1 1 0 0 1 1-1z"/>',
  flag:'<path d="M5.5 21V3.5M5.5 4h12.5l-3 4.75 3 4.75H5.5"/>',
  user:'<path d="M7.5 8a4.5 4.5 0 1 0 9 0a4.5 4.5 0 1 0 -9 0zM4 21c.6-4 3.9-6.5 8-6.5s7.4 2.5 8 6.5"/>',
  gear:'<path class="f" fill-rule="evenodd" d="M19.4 13a7.6 7.6 0 0 0 0-2l2.1-1.6-2-3.5-2.5 1a7.5 7.5 0 0 0-1.7-1L15 3.3h-4l-.4 2.6a7.5 7.5 0 0 0-1.7 1l-2.5-1-2 3.5L6.6 11a7.6 7.6 0 0 0 0 2l-2.2 1.6 2 3.5 2.5-1a7.5 7.5 0 0 0 1.7 1l.4 2.6h4l.4-2.6a7.5 7.5 0 0 0 1.7-1l2.5 1 2-3.5zM13 15.5a3.5 3.5 0 1 1 0-7 3.5 3.5 0 0 1 0 7z" transform="translate(-1 0)"/>',
  flip:'<path d="M8 20V4M4 8l4-4 4 4M16 4v16M12 16l4 4 4-4"/>',
  back:'<path d="M20 12H4.5M10.5 6l-6 6 6 6"/>',
  next:'<path d="M4 12h15.5M13.5 6l6 6-6 6"/>',
  chart:'<path d="M3.5 3.5v17h17M7.5 15.5l4-4.5 3 3 5.5-6.5"/>',
  coach:'<path d="M5 4h14a2 2 0 0 1 2 2v9.5a2 2 0 0 1-2 2h-7l-5 3.5v-3.5H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM7.5 9h9M7.5 13h6"/>',
  book:'<path d="M4.5 19V5.5a2.5 2.5 0 0 1 2.5-2.5h12.5v15H7a2.5 2.5 0 0 0 0 5h12.5M9.5 3v7l2.25-1.75L14 10V3"/>',
  close:'<path d="M5.5 5.5l13 13M18.5 5.5l-13 13"/>',
  first:'<path d="M5.5 4.5v15M18.5 4.5l-7.5 7.5 7.5 7.5"/>',
  prev:'<path d="M15.75 4.5 8.25 12l7.5 7.5"/>',
  fwd:'<path d="M8.25 4.5l7.5 7.5-7.5 7.5"/>',
  last:'<path d="M18.5 4.5v15M5.5 4.5l7.5 7.5-7.5 7.5"/>',
  play:'<path class="f" d="M6 5.3v13.4a1.5 1.5 0 0 0 2.3 1.27l10.7-6.7a1.5 1.5 0 0 0 0-2.54L8.3 4.03A1.5 1.5 0 0 0 6 5.3z"/>',
  playpause:'<path class="f pl" d="M6 5.3v13.4a1.5 1.5 0 0 0 2.3 1.27l10.7-6.7a1.5 1.5 0 0 0 0-2.54L8.3 4.03A1.5 1.5 0 0 0 6 5.3z"/><path class="f pa" d="M7 4.5H9A1 1 0 0 1 10 5.5V18.5A1 1 0 0 1 9 19.5H7A1 1 0 0 1 6 18.5V5.5A1 1 0 0 1 7 4.5zM15 4.5H17A1 1 0 0 1 18 5.5V18.5A1 1 0 0 1 17 19.5H15A1 1 0 0 1 14 18.5V5.5A1 1 0 0 1 15 4.5z"/>',
  hint:'<path d="M9.5 18h5M10.5 21h3M12 3a6 6 0 0 0-3.6 10.8c.7.5 1.1 1.3 1.1 2.2h5c0-.9.4-1.7 1.1-2.2A6 6 0 0 0 12 3z"/>',
  star:'<path d="M12 3.5l2.65 5.35 5.85.85-4.25 4.15 1 5.85L12 16.95 6.75 19.7l1-5.85L3.5 9.7l5.85-.85z"/>',
  retry:'<path d="M19.5 12.5A7.5 7.5 0 1 1 17.3 7M18.5 3v4.5H14"/>',
  chev:'<path d="M6 9l6 6 6-6"/>',
  robot:'<path d="M7.5 8H16.5A3 3 0 0 1 19.5 11V17A3 3 0 0 1 16.5 20H7.5A3 3 0 0 1 4.5 17V11A3 3 0 0 1 7.5 8zM12 8V5M11 4a1 1 0 1 0 2 0a1 1 0 1 0 -2 0zM9.5 13v1.5M14.5 13v1.5M2.5 12.5v3M21.5 12.5v3"/>',
  hand:'<path d="M17.5 11V6.5a1.75 1.75 0 0 0-3.5 0M14 10.5V4.75a1.75 1.75 0 0 0-3.5 0v1.5M10.5 10.5V6.25a1.75 1.75 0 0 0-3.5 0V14M17.5 8.5a1.75 1.75 0 0 1 3.5 0V14a7.5 7.5 0 0 1-7.5 7.5h-1.75c-2.6 0-4.2-.8-5.6-2.2l-3.3-3.3a1.8 1.8 0 0 1 2.55-2.55L7 15"/>',
  pawn:'<path class="f" d="M12 3.73a3.3 3.3 0 0 1 2.3 5.67h.4a1.2 1.2 0 0 1 0 2.4h-.6c.2 2.8 1.2 4.9 3.1 6.1a1.4 1.4 0 0 1 1.1 1.4v1.4a.6.6 0 0 1-.6.6H6.3a.6.6 0 0 1-.6-.6v-1.4a1.4 1.4 0 0 1 1.1-1.4c1.9-1.2 2.9-3.3 3.1-6.1h-.6a1.2 1.2 0 0 1 0-2.4h.4A3.3 3.3 0 0 1 12 3.73z"/>',
  eye:'<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12zM9 12a3 3 0 1 0 6 0a3 3 0 1 0 -6 0z"/>',
  undo:'<path d="M9 4.5 4 9.5l5 5M4.5 9.5h9.75a5.5 5.5 0 0 1 0 11H11"/>',
  erase:'<path d="M9 20.5h11M4.6 14.6l9.9-9.9a2 2 0 0 1 2.8 0l2 2a2 2 0 0 1 0 2.8L11.5 17.3a2 2 0 0 1-1.4.6H7.4a2 2 0 0 1-1.4-.6l-1.4-1.4a.95.95 0 0 1 0-1.3zM9.5 9.7l4.8 4.8"/>',
  trash:'<path d="M3.5 6.5h17M9 6.5V4h6v2.5M5.75 6.5l1 14h10.5l1-14M10 11v5.5M14 11v5.5"/>',
  check:'<path d="M4 12.5l5 5L20 6.5"/>',
  out:'<path d="M14 3.5h4.5a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H14M8.5 7.5l-4.5 4.5 4.5 4.5M4.5 12H15"/>',
  ext:'<path d="M14 3.5h6.5V10M20.5 3.5 11 13M18 14v4.5a2 2 0 0 1-2 2H5.5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2H10"/>',
  list:'<path d="M9 6h11.5M9 12h11.5M9 18h11.5M4 6h.01M4 12h.01M4 18h.01"/>',
  down:'<path d="M12 3.5v12M7 10.5l5 5 5-5M4.5 20.5h15"/>',
  up:'<path d="M12 15.5v-12M7 8.5l5-5 5 5M4.5 20.5h15"/>'};
const ico=(k,c)=>`<svg class="ico${c?" "+c:""}" viewBox="0 0 24 24" aria-hidden="true">${SI[k]}</svg>`;
const sti=k=>ico(k,"sti");
document.querySelectorAll("svg[data-i]").forEach(e=>{e.setAttribute("viewBox","0 0 24 24");e.innerHTML=SI[e.dataset.i]});

function fillSk(el,html){el._h=null;return fillSk_(el,html)}
function sbWidth(){const host=$("#panel")||document.body;if(!host)return;const d=document.createElement("div");d.className="pscroll";d.style.cssText="position:absolute;visibility:hidden;left:0;top:0;width:100px;height:40px;overflow-y:scroll;padding:0";d.innerHTML='<div style="height:80px"></div>';host.appendChild(d);const w=Math.max(0,d.offsetWidth-d.clientWidth);d.remove();document.documentElement.style.setProperty("--sbw",w+"px")}
addEventListener("load",sbWidth);addEventListener("resize",sbWidth);setTimeout(sbWidth,0);

const CLS={
  brilliant:{fr:"Brillant",phrase:"est brillant",col:"var(--c-brilliant)",hex:"#26c2a3",txt:"!!"},
  great:{fr:"Excellent",phrase:"est excellent",col:"var(--c-great)",hex:"#749bbf",txt:"!"},
  best:{fr:"Meilleur",phrase:"est le mieux",col:"var(--c-best)",hex:"#81b64c",path:"M12 4.24l2.33 4.84 5.3 0.56 -4 3.63 1.12 5.3L12 15.86l-4.74 2.7 1.12 -5.3 -4 -3.63 5.3 -0.56z"},
  excellent:{fr:"Très bien",phrase:"est très bien",col:"var(--c-excellent)",hex:"#81b64c",path:"M5.4 11.1H7.81V16.75H5.4ZM8.84 11.5Q8.84 11.05 9.17 10.68L12.11 7.33C12.62 6.73 12.88 6.13 12.97 5.44C13.05 4.75 13.57 4.49 14.08 4.66C14.77 4.92 15.11 5.61 15.03 6.47L14.85 8.75Q14.9 9.65 15.65 9.65H17.86C18.42 9.65 18.78 10.1 18.74 10.75Q18.95 15.3 17.55 17.25C17.35 17.55 17.15 17.78 16.75 17.78C14.9 17.78 13.05 16.75 9.85 16.75C9.25 16.75 8.84 16.35 8.84 15.8Z"},
  good:{fr:"Bon",phrase:"est bon",col:"var(--c-good)",hex:"#95b776",stroke:"M6.3 12.2l3.9 3.9 7.6-7.7"},
  book:{fr:"Théorique",phrase:"est un coup théorique",col:"var(--c-book)",hex:"#d5a47d",path:"M5.1 5.9Q8.5 6 11.4 7V18.7Q8.5 17.4 5.1 17.3zM18.9 5.9Q15.5 6 12.6 7V18.7Q15.5 17.4 18.9 17.3z"},
  forced:{fr:"Forcé",phrase:"est forcé",col:"var(--c-forced)",hex:"#97af8b",path:"M5 11h9.2l-3.6-3.6L12 6l6 6-6 6-1.4-1.4 3.6-3.6H5z"},
  inaccuracy:{fr:"Imprécision",phrase:"est une imprécision",col:"var(--c-inacc)",hex:"#f7c631",txt:"?!"},
  mistake:{fr:"Erreur",phrase:"est une erreur",col:"var(--c-mistake)",hex:"#ffa459",txt:"?"},
  miss:{fr:"Manqué",phrase:"est un coup manqué",col:"var(--c-miss)",hex:"#ff7769",stroke:"M7.1 7.1l9.8 9.8M16.9 7.1l-9.8 9.8"},
  blunder:{fr:"Gaffe",phrase:"est une gaffe",col:"var(--c-blunder)",hex:"#fa412d",txt:"??"},
};
const ORDER=["brilliant","great","book","best","excellent","good","inaccuracy","mistake","miss","blunder"];
const _f=n=>+n.toFixed(2);
const gDot=(cx,y,w=3.3)=>`<rect x="${_f(cx-w/2)}" y="${y}" width="${w}" height="${w}" rx=".55"/>`;
const RC=.55;
function rPoly(pts,rnd,rc=RC){const n=pts.length,K=.5523,P=v=>_f(v[0])+" "+_f(v[1]);let d="";
  for(let i=0;i<n;i++){const v=pts[i];if(!rnd[i]){d+=(d?"L":"M")+P(v);continue}
    const a=pts[(i-1+n)%n],b=pts[(i+1)%n],t=(q,l)=>{const dx=q[0]-v[0],dy=q[1]-v[1],m=Math.hypot(dx,dy);return[v[0]+dx/m*l,v[1]+dy/m*l]};
    const pa=rnd[i].a||t(a,rc),pb=rnd[i].b||t(b,rc),ca=[pa[0]+(v[0]-pa[0])*K,pa[1]+(v[1]-pa[1])*K],cb=[pb[0]+(v[0]-pb[0])*K,pb[1]+(v[1]-pb[1])*K];
    d+=(d?"L":"M")+P(pa)+"C"+P(ca)+" "+P(cb)+" "+P(pb)}
  return d+"z"}
function gEx(cx,bw,top=4.3,bot=13.9,dy=16){const t=bw/2,u=bw*.4;
  return `<path d="${rPoly([[cx-t,top],[cx+t,top],[cx+u,bot],[cx-u,bot]],[1,1,1,1])}"/>${gDot(cx,dy)}`}
function gQ(cx,w,sw,dy=16){const r=w,c=8.75,a=-Math.PI/12,b=Math.PI*35/180,f0=Math.PI-a,f1=2*Math.PI+b,x1=cx+r*Math.cos(b),y1=c+r*Math.sin(b),C=[];
  for(let i=0;i<=60;i++){const f=f0+(f1-f0)*i/60;C.push([cx+r*Math.cos(f),c+r*Math.sin(f)])}
  const q=[[x1,y1],[x1-.57*1.3,y1+.82*1.3],[cx,y1+1.6],[cx,y1+2.9]];
  for(let i=1;i<=20;i++){const t=i/20,m=1-t;C.push([0,1].map(k=>m*m*m*q[0][k]+3*m*m*t*q[1][k]+3*m*t*t*q[2][k]+t*t*t*q[3][k]))}
  C.push([cx,14.3]);const h=sw/2,L=[],R=[];
  C.forEach((p,i)=>{const A=C[Math.max(i-1,0)],B=C[Math.min(i+1,C.length-1)],dx=B[0]-A[0],dy=B[1]-A[1],m=Math.hypot(dx,dy),nx=-dy/m*h,ny=dx/m*h;L.push([p[0]+nx,p[1]+ny]);R.push([p[0]-nx,p[1]-ny])});
  const cut=(S,from)=>{let acc=0,k=from?0:S.length-1,st=from?1:-1;for(;;){const nk=k+st,l=Math.hypot(S[nk][0]-S[k][0],S[nk][1]-S[k][1]);if(acc+l>=RC){const t=(RC-acc)/l;return{i:nk,p:[S[k][0]+(S[nk][0]-S[k][0])*t,S[k][1]+(S[nk][1]-S[k][1])*t]}}acc+=l;k=nk}};
  const ls=cut(L,1),le=cut(L,0),rs=cut(R,1),re=cut(R,0);
  const Lm=L.slice(ls.i,le.i+1),Rm=R.slice(rs.i,re.i+1).reverse(),pts=[L[0],...Lm,L[L.length-1],R[R.length-1],...Rm,R[0]],rnd=pts.map(()=>0);
  rnd[0]={a:null,b:ls.p};rnd[Lm.length+1]={a:le.p,b:null};rnd[Lm.length+2]={a:null,b:re.p};rnd[pts.length-1]={a:rs.p,b:null};
  const d=rPoly(pts,rnd.map(x=>x&&{a:x.a||undefined,b:x.b||undefined}));
  return `<path d="${d}"/>${gDot(cx,dy)}`}
const GQ=gQ(0,2.95,3.2),GE=gEx(0,3.6);
function gAt(base,cx,sc){return `<g transform="translate(${cx} 11.7) scale(${sc}) translate(0 -11.7)">${base}</g>`}
const QQL=gAt(GQ,9.05,.86);
function gExB(cx,top=4.2){const t=1.82,u=1.3,bot=13.85;
  return `<path d="${rPoly([[cx-t,top],[cx+t,top],[cx+u,bot],[cx-u,bot]],[{},{},{},{}],.85)}"/><rect x="${_f(cx-1.66)}" y="15.95" width="3.32" height="3.32" rx=".9"/>`}
const GLYPHB={"!":[[12,1]],"!!":[[9.1,.9],[14.9,.9]]};
const _g=n=>+n.toFixed(4);
function iconGlyphBig(k,a){const c=CLS[k];if(!c||!GLYPHB[c.txt])return iconGlyph(k);const d=darken(c.hex),o=a?a.o:.55;
  const x=GLYPHB[c.txt].map(([cx,sc],i)=>{const q=a?a.p[i]:{x:0,y:0,top:4.2};return `<g transform="translate(${_g(q.x)} ${_g(q.y)})">${gAt(gExB(0,q.top),cx,sc)}</g>`}).join("");
  return `<g transform="translate(0 -.25)"><g transform="translate(0 ${_g(o)})" fill="${d}">${x}</g><g fill="#fff">${x}</g></g>`}
const GLYPH={"!":[gAt(GE,12,1)],"!!":[gAt(GE,9.1,.9)+gAt(GE,14.9,.9)],"?":[gAt(GQ,12,1)],"??":[gAt(GQ,14.95,.86),{raw:QQL.replace(/<(path|rect) /g,'<$1 fill="#fa412d" stroke="#fa412d" stroke-width="1.4" stroke-linejoin="round" ')},QQL],"?!":[gAt(GQ,9.4,.8)+gAt(GE,16.1,.8)]};
const darken=h=>"#"+[1,3,5].map(i=>Math.round(parseInt(h.substr(i,2),16)*.58).toString(16).padStart(2,"0")).join("");
function iconGlyph(k){
  const c=CLS[k];if(!c)return"";const d=darken(c.hex),lay=x=>x.raw||`<g transform="translate(0 .75)" fill="${d}">${x.replace(/#fff/g,d)}</g><g fill="#fff">${x}</g>`;
  const parts=c.stroke?[`<path d="${c.stroke}" fill="none" stroke="#fff" stroke-width="3.1" stroke-linecap="butt" stroke-linejoin="miter"/>`]:c.path?[`<path d="${c.path}" fill="#fff"/>`]:GLYPH[c.txt];
  return `<g transform="translate(0 -.375)">${parts.map(lay).join("")}</g>`;
}
function icon(k){
  const c=CLS[k];if(!c)return"";const d=darken(c.hex);
  return `<svg class="cic" viewBox="0 0 24 24" aria-label="${c.fr}"><circle cx="12" cy="12" r="12" fill="${c.hex}"/><g transform="translate(0 .375)">${iconGlyph(k)}</g></svg>`;
}
function iconBoard(k){
  const c=CLS[k];if(!c)return"";const d=darken(c.hex);
  return `<svg viewBox="0 0 24 24" aria-label="${c.fr}"><circle cx="12" cy="12.375" r="11.5" fill="${d}"/><circle cx="12" cy="11.625" r="11.5" fill="${c.hex}"/>${iconGlyph(k)}</svg>`;
}


const ECO=typeof ECO_DATA!=="undefined"?ECO_DATA:{};
let CCM=null;
function ccAt(k){if(!CCM){CCM=new Map();if(typeof CC_RAW!=="undefined"){let prev="";for(const l of CC_RAW.split("\n")){const t=l.split("\t"),u=prev.slice(0,t[1].charCodeAt(0)-48)+t[1].slice(1);prev=u;CCM.set(t[0],[u,+t[2]])}}}const v=CCM.get(k);return v?{slug:v[0],name:CC_NAMES[v[1]]}:null}


const S={game:null,ply:0,flipped:false,ana:null,me:null,anaToken:0,
  var:null,inVar:false,vi:0,retry:null,replay:false,noAnim:false,animMs:0};

const OPT_DEFAULT={autoplay:true,delay:1000,times:false,lines:3,notation:"fig",anim:200,legal:true,theme:"brown",engine:"full",sound:true,volume:80,live:false};
S.opt=Object.assign({},OPT_DEFAULT,(()=>{try{return JSON.parse(store.get("reglages")||"{}")}catch(e){return{}}})());if(S.opt.anim!==0)S.opt.anim=OPT_DEFAULT.anim;
function saveOpt(){store.set("reglages",JSON.stringify(S.opt))}

const SOUNDS=["coup","capture","roque","promotion","echec","mat","illegal"];
const SND={ctx:null,buf:{},gain:null,loading:null};
function sndInit(){if(SND.ctx)return;const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;
  try{SND.ctx=new AC()}catch(e){return}SND.gain=SND.ctx.createGain();SND.gain.connect(SND.ctx.destination);sndVolume();
  SND.loading=Promise.all(SOUNDS.map(n=>fetch(`assets/sounds/${n}.mp3?v=d7749227`).then(r=>r.arrayBuffer()).then(a=>new Promise((ok,ko)=>SND.ctx.decodeAudioData(a,ok,ko))).then(b=>{SND.buf[n]=b}).catch(()=>{})))}
function sndUnlock(){sndInit();if(SND.ctx&&SND.ctx.state!=="running")SND.ctx.resume().catch(()=>{})}
function sndVolume(){if(SND.gain)SND.gain.gain.value=Math.max(0,Math.min(1,(S.opt.volume==null?80:S.opt.volume)/100))}
function playSound(n){if(!S.opt.sound||!n)return;sndInit();if(!SND.ctx)return;
  const go=()=>{const b=SND.buf[n]||SND.buf.coup;if(!b)return;const s=SND.ctx.createBufferSource();s.buffer=b;s.connect(SND.gain);s.start()};
  if(SND.ctx.state!=="running")SND.ctx.resume().then(go,()=>{});else if(SND.buf[n]||SND.buf.coup)go();else SND.loading.then(go)}
function moveSound(m,replay){const s=m&&m.san||"";
  if(s.includes("#"))return replay?"echec":"mat";if(s.includes("+"))return "echec";if(s.includes("="))return "promotion";
  if(/^O-O/.test(s))return "roque";if(s.includes("x"))return "capture";return "coup"}
for(const ev of ["pointerdown","keydown","touchend"])addEventListener(ev,sndUnlock,{capture:true,passive:true});

function sanitizePgn(pgn){
  const lines=pgn.split("\n"),head=[],body=[];
  for(const l of lines){if(/^\s*\[\w+\s+".*"\]\s*$/.test(l)&&!body.length)head.push(l.trim());else body.push(l)}
  let mv=body.join(" ");
  mv=mv.replace(/\{[^}]*\}/g," ").replace(/;[^\n]*/g," ");
  let prev;do{prev=mv;mv=mv.replace(/\([^()]*\)/g," ")}while(mv!==prev);
  mv=mv.replace(/\$\d+/g," ").replace(/\d+\.(\.\.)?/g," ").replace(/\s+/g," ").trim();
  return head.join("\n")+"\n\n"+mv;
}
function parseGame(pgn,meta){meta=meta||{};
  const c=new Chess();
  const clean=pgn.replace(/\r/g,"").trim();
  if(!c.load_pgn(sanitizePgn(clean),{sloppy:true}))throw new Error("PGN illisible");
  const headers=c.header();
  const hist=c.history({verbose:true});
  if(!hist.length)throw new Error("La partie ne contient aucun coup");
  const g=headers.FEN?new Chess(headers.FEN):new Chess();
  const fens=[g.fen()],moves=[];
  for(const m of hist){
    const before=g.fen();
    const legal=g.moves().length;
    g.move({from:m.from,to:m.to,promotion:m.promotion});
    moves.push({san:m.san,from:m.from,to:m.to,piece:m.piece,captured:m.captured,promotion:m.promotion,color:m.color,
      uci:m.from+m.to+(m.promotion||""),fenBefore:before,fenAfter:g.fen(),legal});
    fens.push(g.fen());
  }
  const body=clean.replace(/^\s*\[\w+\s+".*"\]\s*$/gm,"");
  const clocks=[...body.matchAll(/\[%clk\s+([\d:.]+)\]/g)].map(x=>x[1]);
  let opening=null,bookUntil=0;
  for(let i=1;i<fens.length;i++){const k=fens[i].split(" ").slice(0,2).join(" ");if(ECO[k]){opening=ECO[k];if(bookUntil===i-1)bookUntil=i}}
  const cc=!!meta.white||/chess\.com/i.test(headers.Site||"");
  const white=Object.assign({cc},meta.white||{name:headers.White||"Blancs",rating:headers.WhiteElo||""}),black=Object.assign({cc},meta.black||{name:headers.Black||"Noirs",rating:headers.BlackElo||""});
  markBots(headers,white,black);
  return {headers,moves,fens,clocks,opening,bookUntil,white,black,
    result:headers.Result||"*",termination:headers.Termination||"",id:meta.id||clean.length+":"+clean.slice(-40),pgn:clean};
}

function markBots(h,w,b){const vsBot=/\bbots?\b|computer|ordinateur/i.test(h.Event||""),me=ACC.me||(S.me||"").trim().toLowerCase();
  const isMe=p=>!!me&&String(p.name).toLowerCase()===me,tagged=(p,t)=>t==="BOT"||/[-_ ]bot$/i.test(p.name);
  for(const [p,o,t] of [[w,b,h.WhiteTitle],[b,w,h.BlackTitle]]){if(tagged(p,t)||(vsBot&&!isMe(p)&&isMe(o)))p.bot=true}
  if(vsBot){w.cc=b.cc=false;for(const p of [w,b])if(!p.bot&&isMe(p))p.cc=true}
  for(const p of [w,b])if(p.bot)p.cc=false}

function curView(){
  const g=S.game;
  if(S.inVar&&S.var){const V=S.var,k=S.vi;
    return {fen:V.fens[k],last:V.moves[k-1],info:V.info[k-1],pending:V.info[k-1]===undefined,ev:V.evals[k]||null,inVar:true}}
  const p=S.ply;
  return {fen:g?g.fens[p]:new Chess().fen(),last:g&&p>0?g.moves[p-1]:null,info:S.ana&&p>0?S.ana.moves[p-1]||null:p>0&&S.mode==="sandbox"&&S.opt.live?sbInfo(g.moves[p-1]):null,
    ev:S.mode==="game"?(S.ana&&S.ana.evals[p])||null:S.sbEval,inVar:false};
}
function navPly(){return S.inVar&&S.var?S.var.base:S.ply}
function canPlay(){
  if(S.mode==="edit")return false;
  if(S.game&&endState(viewHistory()))return false;
  if(S.mode==="sandbox")return true;
  if(MODES[S.mode])return !!(MODES[S.mode].canPlay&&MODES[S.mode].canPlay());
  return S.mode==="game"&&!!S.ana&&S.ana.done&&!(S.retry&&["judging","ko"].includes(S.retry.state));
}
function step(d){
  stopAuto();
  if(S.inVar){const n=S.vi+d;if(n<1){exitVar();return}if(n>S.var.moves.length)return;S.vi=n;S.sel=null;renderAll();return}
  setPly(S.ply+d);
}
function exitVar(){stopAuto();if(S.var)S.ply=S.var.base;S.inVar=false;S.retry=null;S.sel=null;renderAll()}
function gotoVar(k){stopAuto();if(!S.var)return;S.retry=null;S.inVar=true;S.vi=Math.max(1,Math.min(S.var.moves.length,k));S.sel=null;renderAll()}
function closeVar(){stopAuto();if(S.inVar&&S.var)S.ply=S.var.base;S.var=null;S.inVar=false;S.retry=null;renderAll()}
let autoTimer=null;
function stopAuto(){if(autoTimer){clearTimeout(autoTimer);autoTimer=null}}
function autoplay(){stopAuto();const step=()=>{if(!S.inVar||!S.var||S.vi>=S.var.moves.length){stopAuto();return}S.vi++;renderAll();if(autoTimer)autoTimer=setTimeout(step,fxWait(S.opt.delay||1000))};autoTimer=setTimeout(step,S.opt.delay||1000)}
const repCache=new Map();
function repKey(fen){let k=repCache.get(fen);if(k)return k;const t=fen.split(" ").slice(0,4);if(t[3]!=="-"&&!new Chess(fen).moves({verbose:true}).some(m=>m.flags.includes("e")))t[3]="-";k=t.join(" ");if(repCache.size>5000)repCache.clear();repCache.set(fen,k);return k}
function viewHistory(){const g=S.game;if(!g)return[];if(S.inVar&&S.var)return g.fens.slice(0,S.var.base+1).concat(S.var.fens.slice(1,S.vi+1));return g.fens.slice(0,S.ply+1)}
function isRepetition(fens){if(fens.length<9)return false;const k=repKey(fens[fens.length-1]);let n=0;for(const f of fens)if(repKey(f)===k)n++;return n>=3}
function gameEnd(g){const end=endState(g.fens),last=new Chess(g.fens[g.fens.length-1]);
  let res=g.result&&g.result!=="*"?g.result:!end?"*":end.type==="mate"?(last.turn()==="w"?"0-1":"1-0"):"1/2-1/2";if(res==="*")return null;
  if(end)return {res,txt:end.txt};
  const t=(g.termination||"").toLowerCase(),win=res==="1-0"?"Les Blancs gagnent":res==="0-1"?"Les Noirs gagnent":null;
  const txt=win?(/resign/.test(t)?win+" par abandon.":/on time|time forfeit|timeout/.test(t)?win+" au temps.":/abandon/.test(t)?win+" : partie abandonnée.":/checkmate/.test(t)?win+" par échec et mat.":win+".")
    :/timeout vs insufficient|time.*insufficient/.test(t)?"Nulle : temps écoulé, mais pas assez de matériel pour mater.":/agreement|agreed/.test(t)?"Nulle par accord mutuel.":/repetition/.test(t)?"Triple répétition : partie nulle.":/stalemate/.test(t)?"Pat : partie nulle.":/insufficient/.test(t)?"Matériel insuffisant : partie nulle.":/50|fifty/.test(t)?"Règle des 50 coups : partie nulle.":"Partie nulle.";
  return {res,txt}}
function endState(fens){const fen=fens[fens.length-1],c=new Chess(fen);
  if(c.in_checkmate())return {type:"mate",txt:`Échec et mat. Les ${c.turn()==="w"?"Noirs":"Blancs"} gagnent.`};
  if(c.in_stalemate())return {type:"draw",txt:"Pat : partie nulle."};
  if(c.insufficient_material())return {type:"draw",txt:"Matériel insuffisant : partie nulle."};
  if(isRepetition(fens))return {type:"draw",txt:"Triple répétition : partie nulle."};
  if(+fen.split(" ")[4]>=100)return {type:"draw",txt:"Règle des 50 coups : partie nulle."};
  return null}

const FILES="abcdefgh";
function pieceAt(fen){const rows=fen.split(" ")[0].split("/"),map={};rows.forEach((r,ri)=>{let f=0;for(const ch of r){if(/\d/.test(ch))f+=+ch;else{map[FILES[f]+(8-ri)]=ch;f++}}});return map}
function sqXY(sq){let x=FILES.indexOf(sq[0]),y=8-+sq[1];if(S.flipped){x=7-x;y=7-y}return [x,y]}
let lastRender=null,FX=null;const FXT=1140;
function fxWait(d){const r=FX&&lastRender&&FX.fen===lastRender.fen?FX.t0+FXT-performance.now():0;return r>0?Math.max(d,r+250):d}
function badgeIcon(k){return iconBoard(k).replace(/(<circle[^>]*\/><circle[^>]*\/>)/,'<g filter="url(#bsh)">$1</g>')}
function fxHtml(fx,r,f,st){const c=CLS[fx.cls],eT=r===0,eR=f===7,top=eT?0:-15,cx=eR?79:94,cy=top+21,gs=.65,gy=3,U=24/42,txt=c.fr+"\u00a0!",sh=(y,R=11.5)=>`<circle class="fl" cx="12" cy="${y}" r="${R}"/><rect class="fm" x="11" y="${y-R}" width="2" height="${2*R}"/><circle class="fr" cx="12" cy="${y}" r="${R}"/>`;
  return `<div class="fxo" style="background:${c.hex};${st}"></div><div class="fxt" style="left:${cx}%;top:${cy}%;${st}"><span style="color:${c.hex}">${txt}</span></div><div class="fxp${eT?" edgeT":""}${eR?" edgeR":""}" style="--c:${c.hex};--d:${darken(c.hex)};--dx:${((50-cx)*U).toFixed(3)};--dy:${((50+gy-cy)*U).toFixed(3)};--k:${(gs/.42).toFixed(4)};${st}"><svg viewBox="0 0 24 24"><g class="fxs" filter="url(#bsh)"><g class="fxr">${sh(12.375)}</g><g class="fxf">${sh(11.625)}</g></g></svg><svg class="fxgv" viewBox="0 0 24 24"><g class="fxgl"><g class="fxgb">${iconGlyphBig(fx.cls)}</g><g class="fxgs">${iconGlyph(fx.cls)}</g></g></svg></div>`}
function fxSnap(fp){const sv=fp.querySelector(".fxgv"),g=fp.querySelector(".fxgb"),c=FX&&CLS[FX.cls],spec=c&&GLYPHB[c.txt];if(!sv||!g||!spec)return;
  const z=window.devicePixelRatio||1,v=n=>parseFloat(fp.style.getPropertyValue(n)),H=[v("--dx")+12,v("--dy")+12],k0=v("--k"),f=fp.getBoundingClientRect();
  if(!(f.width>0))return fxDrive(fp,sv,{t:H,s:k0},{t:[12,12],s:1});
  const u=f.width/24,W=Math.max(1,Math.round(f.width)),pick=a=>{const n0=Math.round(a);let b=n0,e=9;for(let d=-2;d<=2;d++){const n=n0+d,q=Math.abs(n*z-Math.round(n*z))+Math.abs(d)*.01;if(q<e){e=q;b=n}}return b};
  const m=n=>{n=Math.max(0,Math.ceil(n));for(let i=0;i<12;i++)if(Math.abs((n+i)*z-Math.round((n+i)*z))<.01)return n+i;return n},R=12*k0+3,U=W/24,x0=m((R-Math.min(H[0],12))*U),x1=m((Math.max(H[0],12)+R-24)*U),y0=m((R-Math.min(H[1],12))*U),y1=m((Math.max(H[1],12)+R-24)*U),BW=W+x0+x1,BH=W+y0+y1;
  document.body.appendChild(sv);sv.setAttribute("viewBox",`${-x0/U} ${-y0/U} ${BW/U} ${BH/U}`);sv.style.cssText=`position:absolute;z-index:9;left:${pick(f.left)-x0+scrollX}px;top:${pick(f.top)-y0+scrollY}px;width:${BW}px;height:${BH}px`;
  const r=sv.getBoundingClientRect(),gx=Math.round((r.left+x0)*64)/64,gy=Math.round((r.top+y0)*64)/64,w=U,sc=spec[0][1],D=Math.max(1,Math.round(3.32*sc*k0*u*z)),k=D/(3.32*sc*u*z),kP=k*u*z,s=k*u/w;
  const T=[(f.left+H[0]*u-gx)/w,(f.top+H[1]*u-gy)/w],X=x=>(gx+(T[0]+s*(x-12))*w)*z,Y=y=>(gy+(T[1]+s*(y-12))*w)*z,fix=(F,t)=>(Math.round(F(t))-F(t))/kP;
  const p=spec.map(([cx,q])=>{const x=fix(X,cx-1.66*q),y=fix(Y,11.45+q*4.25),t=11.45+q*(4.2-11.7)+y;return {x,y,top:4.2+fix(Y,t)/q}});
  g.innerHTML=iconGlyphBig(FX.cls,{o:Math.max(1,Math.round(.55*kP))/kP,p});fxDrive(fp,sv,{t:T,s},{t:[(f.left+12*u-gx)/w,(f.top+12*u-gy)/w],s:u/w})}
function bez(a,b,c,d){const f=(t,p,q)=>3*p*(1-t)*(1-t)*t+3*q*(1-t)*t*t+t*t*t;return x=>{if(x<=0)return 0;if(x>=1)return 1;let lo=0,hi=1,t=x;for(let i=0;i<24;i++){t=(lo+hi)/2;if(f(t,a,c)<x)lo=t;else hi=t}return f(t,b,d)}}
const FXE1=bez(.2,.7,.3,1),FXE2=bez(.6,0,.3,1),FXE3=bez(.4,0,.6,1);let fxRaf=0;
const FXJS=/Chrome\/\d/.test(navigator.userAgent);
function fxDrive(fp,sv,h,e){cancelAnimationFrame(fxRaf);const gl=sv.querySelector(".fxgl"),gb=sv.querySelector(".fxgb"),gs=sv.querySelector(".fxgs"),t0=FX.t0;if(!gl)return;
  const home=()=>{if(sv.parentNode!==fp){sv.style.cssText="";sv.setAttribute("viewBox","0 0 24 24");fp.appendChild(sv)}};
  if(!FXJS&&gl.animate){const T=(t,c)=>`translate(${t[0].toFixed(4)}px,${t[1].toFixed(4)}px) scale(${c.toFixed(5)}) translate(-12px,-12px)`,o={duration:FXT,delay:t0-performance.now(),fill:"both"};
    gl.style.opacity=1;gb.style.opacity="";gs.style.opacity="";
    const an=gl.animate([{offset:0,opacity:0,transform:T(h.t,h.s*.3),easing:"cubic-bezier(.2,.7,.3,1)"},{offset:.18421,opacity:1,transform:T(h.t,h.s)},{offset:.65789,opacity:1,transform:T(h.t,h.s),easing:"cubic-bezier(.6,0,.3,1)"},{offset:1,opacity:1,transform:T(e.t,e.s)}],o);
    gb.animate([{offset:0,opacity:1},{offset:.78,opacity:1},{offset:.9,opacity:0},{offset:1,opacity:0}],o);
    gs.animate([{offset:0,opacity:0},{offset:.66,opacity:0,easing:"cubic-bezier(.4,0,.6,1)"},{offset:.8,opacity:1},{offset:1,opacity:1}],o);
    an.finished.then(()=>{if(fp.isConnected){gl.getAnimations().forEach(x=>x.cancel());gb.getAnimations().forEach(x=>x.cancel());gs.getAnimations().forEach(x=>x.cancel());gl.style.opacity=1;gb.style.opacity=0;gs.style.opacity=1;home()}else if(sv.parentNode===document.body)sv.remove()},()=>{});return}
  const step=()=>{if(!fp.isConnected){if(sv.parentNode===document.body)sv.remove();return}const t=(performance.now()-t0)/FXT;
    if(t>=1){gl.removeAttribute("transform");gl.style.opacity=1;gb.style.opacity=0;gs.style.opacity=1;home();return}
    const a=t<0?0:t<.18421?FXE1(t/.18421):1,E=t<.65789?0:FXE2((t-.65789)/.34211),sc=t<.18421?h.s*(.3+.7*a):h.s+(e.s-h.s)*E,x=h.t[0]+(e.t[0]-h.t[0])*E,y=h.t[1]+(e.t[1]-h.t[1])*E;
    gl.setAttribute("transform",`translate(${x.toFixed(4)} ${y.toFixed(4)}) scale(${sc.toFixed(5)}) translate(-12 -12)`);gl.style.opacity=a;
    gb.style.opacity=t<.78?1:t<.9?(.9-t)/.12:0;gs.style.opacity=t<.66?0:FXE3(Math.min(1,(t-.66)/.14));fxRaf=requestAnimationFrame(step)};step()}
function renderBoard(){
  const v=curView(),fen=v.fen,map=pieceAt(fen),last=v.last;
  const retryHide=S.retry&&S.retry.state==="wait";
  const cls=v.info&&v.info.cls&&!retryHide?v.info.cls:null;
  const play=canPlay(),targets=new Set();let chkSq=null;
  if(play){const c=new Chess(fen);
    if(S.sel&&S.opt.legal)c.moves({square:S.sel,verbose:true}).forEach(m=>targets.add(m.to));
    if(c.in_check()){const k=c.turn()==="w"?"K":"k";chkSq=Object.keys(map).find(s=>map[s]===k)}}
  $("#board").classList.toggle("play",play);
  const userMarks=S.marks&&S.marks.fen===fen?S.marks:null;
  const now=performance.now(),back=lastRender&&lastRender.last&&lastRender.last.fenBefore===fen;
  if(lastRender&&lastRender.fen!==fen&&!back&&!S.replay&&last&&(cls==="brilliant"||cls==="great"))FX={fen,sq:last.to,cls,t0:now+(S.noAnim||!S.opt.anim&&!S.animMs?0:S.animMs||S.opt.anim||180)};
  const fx=FX&&FX.fen===fen&&cls===FX.cls&&last&&last.to===FX.sq?FX:null,fxd=fx?`animation-delay:${Math.max(-FXT,Math.round(fx.t0-now))}ms`:"";
  let h="";
  for(let r=0;r<8;r++)for(let f=0;f<8;f++){
    const file=S.flipped?7-f:f,rank=S.flipped?r+1:8-r,sq=FILES[file]+rank;
    const light=(file+rank)%2===0,hl=last&&(sq===last.from||sq===last.to);
    let inner="";
    const p=map[sq];
    if(p){const k=(p===p.toUpperCase()?"w":"b")+p.toLowerCase();inner+=`<div class="pc sv ${k}"><svg viewBox="0 0 50 50"><use href="#pc-${k}"/></svg></div>`}
    if(f===0)inner+=`<span class="co r">${rank}</span>`;
    if(r===7)inner+=`<span class="co f">${FILES[file]}</span>`;
    if(last&&sq===last.to&&cls)inner+=`<div class="badge${r===0?" edgeT":""}${f===7?" edgeR":""}${fx?" fxb":""}"${fx?` style="${fxd}"`:""}>${badgeIcon(cls)}</div>`;
    if(fx&&sq===fx.sq)inner+=fxHtml(fx,r,f,fxd);
    if(hl&&cls)inner=`<div class="tint" style="background:${CLS[cls].hex}"></div>`+inner;

    if(targets.has(sq))inner+=map[sq]?`<div class="ring"></div>`:`<div class="dot"></div>`;
    if(userMarks&&userMarks.sqs.includes(sq))inner=`<div class="mark"></div>`+inner;
    const corner=(r===0&&f===0?" tl":"")+(r===0&&f===7?" tr":"")+(r===7&&f===0?" bl":"")+(r===7&&f===7?" br":"");
    h+=`<div class="sq${corner} ${light?"l":"d"}${hl&&!cls?" hl":""}${S.sel===sq?" sel":""}" data-sq="${sq}">${inner}</div>`;
  }
  h+=`<svg class="arrows" viewBox="0 0 8 8">${arrowsHtml(v,cls,userMarks)}</svg>`;
  $("#board").innerHTML=h;
  document.querySelectorAll("body>.fxgv").forEach(e=>e.remove());const ft=$("#board").querySelector(".fxt");if(ft){fxSnap(ft.nextElementSibling);const fp=ft.nextElementSibling,w=ft.firstChild.offsetWidth,B=$("#board").clientWidth,q=ft.parentNode,x=q.offsetLeft+parseFloat(ft.style.left)/100*q.offsetWidth,h=w/2,sx=Math.max(0,h-x)-Math.max(0,x+h-B),u=24/fp.offsetWidth;ft.style.setProperty("--sx",sx+"px");ft.style.setProperty("--rw",(11.5/u)+"px");fp.style.setProperty("--x0",(sx*u).toFixed(3));fp.style.setProperty("--L",Math.max(0,h*u-11.5).toFixed(3))}
  if(lastRender&&lastRender.fen!==fen){if(lastRender.last&&lastRender.last.fenBefore===fen)playSound(moveSound(lastRender.last,true));else if(last&&last.fenBefore)playSound(moveSound(last,S.replay))}
  animateMove(lastRender,{fen,last});
  lastRender={fen,last};
}
function animateMove(prev,cur){
  const skip=S.noAnim;S.noAnim=false;
  if(skip||!S.opt.anim&&!S.animMs||!prev||prev.fen===cur.fen)return;
  let mv=null,back=false;
  if(cur.last&&cur.last.fenBefore===prev.fen)mv=cur.last;
  else if(prev.last&&prev.last.fenBefore===cur.fen){mv=prev.last;back=true}
  if(!mv){if(!cur.last)return;mv=cur.last}
  const pairs=[[mv.from,mv.to]];
  if(/^O-O/.test(mv.san)){const r=mv.color==="w"?"1":"8",long=/^O-O-O/.test(mv.san);pairs.push([(long?"a":"h")+r,(long?"d":"f")+r])}
  const ms=S.animMs||S.opt.anim||180;
  S.animating=true;
  if(!back){const pm=pieceAt(prev.fen),fp=pm[mv.from];let cs=null;
    if(pm[mv.to])cs=mv.to;else if(fp&&fp.toLowerCase()==="p"&&mv.from[0]!==mv.to[0])cs=mv.to[0]+mv.from[1];
    const box=cs&&$("#board").querySelector(`[data-sq="${cs}"]`),cp=cs&&pm[cs];
    if(box&&cp){const k=(cp===cp.toUpperCase()?"w":"b")+cp.toLowerCase(),g=document.createElement("div");g.className=`pc sv capd ${k}`;g.style.setProperty("--d",ms+"ms");g.innerHTML=`<svg viewBox="0 0 50 50"><use href="#pc-${k}"/></svg>`;
      const old=box.querySelector(".pc");old?box.insertBefore(g,old):box.appendChild(g);setTimeout(()=>g.remove(),ms)}}
  for(const [a,b] of pairs){
    const from=back?b:a,to=back?a:b,el=$("#board").querySelector(`[data-sq="${to}"] .pc:not(.capd)`);if(!el)continue;
    const [x1,y1]=sqXY(from),[x2,y2]=sqXY(to);
    el.style.transition="none";el.style.zIndex=6;el.style.transform=`translate(${(x1-x2)*100}%,${(y1-y2)*100}%)`;
    el.getBoundingClientRect();
    el.style.transition=`transform ${ms}ms cubic-bezier(.65,0,.35,1)`;el.style.transform="";
    el.addEventListener("transitionend",()=>{el.style.zIndex="";el.style.transition=""},{once:true});
  }
}
function arrowsHtml(v,cls,userMarks){
  let a="";const last=v.last,bu=v.info&&v.info.bestUci;
  const ag=(x,y,c,k)=>`<g data-k="${k}${x}${y}">${arrow(x,y,c)}</g>`;
  if(cls&&bu&&bu!=="(none)"&&bu!==last.uci&&!playedTop(v))a+=ag(bu.slice(0,2),bu.slice(2,4),"rgba(150,190,70,.8)","g");
  const nb=nextBest(v);
  if(nb)a+=ag(nb.slice(0,2),nb.slice(2,4),"rgba(90,170,220,.8)","b");
  if(S.mode==="game"&&S.xarr&&S.xarr.key===viewKey()&&S.tab==="coach"&&(!$("#vReview").hidden||!$("#vSummary").hidden)){const nbx=nb&&nb.slice(0,4);for(const [x,y] of S.xarr.list)if(x+y!==nbx)a+=ag(x,y,XARR_COL,"c")}
  if(userMarks)for(const m of userMarks.arrows)a+=ag(m.slice(0,2),m.slice(2,4),"rgba(255,170,0,.8)","u");
  return a;
}
function syncArrows(){
  const g=$("#board").querySelector("svg.arrows");if(!g)return;
  const v=curView(),cls=v.info&&v.info.cls&&!(S.retry&&S.retry.state==="wait")?v.info.cls:null,h=arrowsHtml(v,cls,S.marks&&S.marks.fen===v.fen?S.marks:null);
  if(g._h===h)return;g._h=h;
  const t=document.createElementNS("http://www.w3.org/2000/svg","g");t.innerHTML=h;const want=new Map([...t.children].map(e=>[e.dataset.k,e]));
  [...g.children].forEach(e=>{if(want.has(e.dataset.k)){want.delete(e.dataset.k);return}
    if(e.dataset.k[0]==="u"){e.remove();return}e.remove()});
  want.forEach(e=>g.appendChild(e));
}
const XARR_COL="rgba(235,97,80,.85)";
function nextBest(v){
  if(S.mode==="sandbox"){if(!S.opt.live)return null;const e=sbEvOf(v.fen);return e&&e.bestUci&&e.bestUci!=="(none)"?e.bestUci:null}
  if(S.mode!=="game"||(S.retry&&S.retry.state==="wait"))return null;
  if(!v.inVar&&!engineTab()&&!(v.info&&v.info.cls==="blunder"))return null;
  const u=liveBest(v);
  return u&&u!=="(none)"?u:null;
}
function arrow(a,b,col){
  const [x1,y1]=sqXY(a),[x2,y2]=sqXY(b);
  const ax=x1+.5,ay=y1+.5,bx=x2+.5,by=y2+.5,dx=bx-ax,dy=by-ay,len=Math.hypot(dx,dy),ux=dx/len,uy=dy/len;
  if((Math.abs(dx)===1&&Math.abs(dy)===2)||(Math.abs(dx)===2&&Math.abs(dy)===1)){
    const longX=Math.abs(dx)===2,cx=longX?bx:ax,cy=longX?ay:by;
    const l1=Math.hypot(cx-ax,cy-ay),vx=(cx-ax)/l1,vy=(cy-ay)/l1,l2=Math.hypot(bx-cx,by-cy),tx=(bx-cx)/l2,ty=(by-cy)/l2;
    const w=.11,hw=.25,hx=bx-tx*.42,hy=by-ty*.42,px=-ty,py=tx,f=n=>n.toFixed(3);
    const shaft=`<polyline points="${f(ax+vx*.2)},${f(ay+vy*.2)} ${f(cx)},${f(cy)} ${f(hx)},${f(hy)}" fill="none" stroke="${col}" stroke-width="${2*w}" stroke-linejoin="miter" stroke-linecap="butt"/>`;
    const head=`<polygon points="${f(hx+px*hw)},${f(hy+py*hw)} ${f(bx-tx*.08)},${f(by-ty*.08)} ${f(hx-px*hw)},${f(hy-py*hw)}" fill="${col}"/>`;
    return shaft+head}
  const hx=bx-ux*.42,hy=by-uy*.42,w=.11,hw=.25,px=-uy,py=ux;
  const sx=ax+ux*.2,sy=ay+uy*.2;
  const pts=[[sx+px*w,sy+py*w],[hx+px*w,hy+py*w],[hx+px*hw,hy+py*hw],[bx-ux*.08,by-uy*.08],[hx-px*hw,hy-py*hw],[hx-px*w,hy-py*w],[sx-px*w,sy-py*w]];
  return `<polygon points="${pts.map(p=>p[0].toFixed(3)+","+p[1].toFixed(3)).join(" ")}" fill="${col}"/>`;
}
function clockAt(color){
  const g=S.game;if(!g||!g.clocks.length)return"";
  const P=navPly();let idx=-1;for(let i=0;i<P;i++)if(g.moves[i].color===color)idx=i;
  if(idx<0){const first=g.moves.findIndex(m=>m.color===color);return first>=0&&g.clocks[first]?fmtClk(g.clocks[first]):""}
  return g.clocks[idx]?fmtClk(g.clocks[idx]):"";
}
function fmtClk(s){const p=s.split(":").map(Number);let t=p.length===3?p[0]*3600+p[1]*60+p[2]:p[0]*60+p[1];const h=Math.floor(t/3600),m=Math.floor(t%3600/60),sec=t%60;
  const ss=t<20?sec.toFixed(1).padStart(4,"0"):String(Math.floor(sec)).padStart(2,"0");return h?`${h}:${String(m).padStart(2,"0")}:${ss}`:`${m}:${ss}`}
function pcCount(fen){const cnt={};for(const ch of fen.split(" ")[0])if(/[a-z]/i.test(ch))cnt[ch]=(cnt[ch]||0)+1;return cnt}
function captured(fen,fen0){
  const cnt=pcCount(fen),c0=fen0&&pcCount(fen0),start={p:8,n:2,b:2,r:2,q:1},out={w:[],b:[]};let mat=0;
  for(const k of ["p","n","b","r","q"]){
    const lostB=Math.max(0,(c0?c0[k]||0:start[k])-(cnt[k]||0)),lostW=Math.max(0,(c0?c0[k.toUpperCase()]||0:start[k])-(cnt[k.toUpperCase()]||0));
    out.w.push([k,lostB]);out.b.push([k,lostW]);
    mat+=VAL[k]*((cnt[k.toUpperCase()]||0)-(cnt[k]||0));
  }
  return {byW:out.w,byB:out.b,mat};
}
const MINI={};for(const c of "wb")for(const k of "pnbrq")MINI[c+k]=`<i class="ci ${c}${k}" aria-hidden="true"></i>`;
function captHtml(list,victimColor,adv){
  const grp=list.filter(([,n])=>n>0).map(([k,n])=>`<span class="grp">${Array.from({length:n},()=>`<span class="cp ${victimColor} k${k}">${MINI[victimColor+k]}</span>`).join("")}</span>`).join("");
  return `<div class="capt">${grp}${adv>0?`<span class="adv">+${adv}</span>`:""}</div>`;
}
function renderPlayers(){
  const g=S.game;
  const W=g?g.white:{name:"Blancs",rating:""},B=g?g.black:{name:"Noirs",rating:""};
  const fen=curView().fen,cap=captured(fen,S.game&&S.game.fens[0]),turn=fen.split(" ")[1];
  const row=(p,c)=>{const ck=clockAt(c);
    const capt=c==="w"?captHtml(cap.byW,"b",cap.mat):captHtml(cap.byB,"w",-cap.mat);
    const d=profOf(p);
    return `<div class="avatar ${c}${p.bot?" bot":""}">${avLetter(p)}${avImg(d)}</div><div class="ptag"><div class="pline">${badgesHtml(d)}<span class="pname"${profTip(p,d)}>${esc(p.name)}</span><span class="prating">${p.rating?"("+esc(p.rating)+")":""}</span>${extrasHtml(d)}</div>${capt}</div>${ck?`<div class="clock ${c}${turn===c?" run":""}">${ck}</div>`:""}`};
  $("#pTop").innerHTML=S.flipped?row(W,"w"):row(B,"b");
  $("#pBot").innerHTML=S.flipped?row(B,"b"):row(W,"w");
}

const MATE=100000;
function scoreToCp(s){return s.type==="mate"?(s.v>0?MATE-s.v*10:-MATE-s.v*10):s.v}
let WPK=0.00368208;
function setLevel(g){const r=[+g.white.rating,+g.black.rating].filter(x=>x>0);const avg=r.length?r.reduce((a,b)=>a+b,0)/r.length:2200;
  WPK=Math.max(0.0012,Math.min(0.00368208,0.0012+0.0000013*avg));
  BSOFT={w:bsoft(g.white.rating),b:bsoft(g.black.rating)}}
function bsoft(x){return +x>0?Math.max(0,Math.min(1,(1500-x)/1000)):0}
let BSOFT={w:0,b:0};
function wpWhite(cp){const c=Math.max(-2000,Math.min(2000,cp));return 1/(1+Math.exp(-WPK*c))}
function fmtEval(e){if(!e)return"0";if(e.mate!=null)return e.mate===0?(e.cp>0?"1-0":"0-1"):"M"+Math.abs(e.mate);const v=Math.sign(e.cp)*Math.round(Math.abs(e.cp)/10)/10;return v===0?"0":(v>0?"+":"")+String(v)}
let EVL=null;
function renderEvalBar(){
  const v=curView(),key=v.fen.split(" ").slice(0,4).join(" "),keep=EVL&&EVL.key===key&&EVL.mode!==S.mode&&!v.inVar,e=keep?EVL.e:v.ev;
  if(!e&&(v.inVar||S.mode!=="sandbox"&&S.ana&&!S.ana.done||EVL&&EVL.key===key))return;
  const bar=$("#evalbar");bar.classList.toggle("flip",S.flipped);
  let w=.5;if(keep)w=EVL.w;else if(e)w=e.mate!=null?(e.cp>0?1:0):Math.max(.04,Math.min(.96,wpWhite(e.cp)));
  EVL={key,mode:keep?EVL.mode:S.mode,e,w};
  $("#evalfill").style.height=(w*100)+"%";
  const txt=e?fmtEval(e).replace(/^[+-]/,""):"0",white=w>=.5;
  const nearBottom=S.flipped?!white:white;
  $("#evalTop").textContent=nearBottom?"":txt;$("#evalBot").textContent=nearBottom?txt:"";
  $("#evalTop").style.color=white?"#302e2b":"#f4f4f4";$("#evalBot").style.color=white?"#302e2b":"#f4f4f4";
  if(S.flipped){$("#evalTop").style.color=white?"#302e2b":"#f4f4f4"}
}

function terminalEval(fen){const c=new Chess(fen);
  if(c.in_checkmate())return {cp:fen.split(" ")[1]==="w"?-MATE:MATE,mate:0,lines:[],pv:[]};
  if(c.in_draw()||c.in_stalemate())return {cp:0,mate:null,lines:[],pv:[]};
  return null}

class Engine{
  constructor(single,st){
    this.single=!!single;this.mt=!single&&!st&&self.crossOriginIsolated===true&&typeof SharedArrayBuffer!=="undefined";
    this.waiters=[];this.q=[];this.cur=null;this.mpv=0;
    this.lite=S.opt.engine==="lite";this.base="assets/engine/stockfish-19"+(this.lite?"-lite":"");
    this.spawn();
  }
  spawn(){
    this.w=new Worker(this.mt||this.single&&self.crossOriginIsolated===true&&typeof SharedArrayBuffer!=="undefined"?this.base+".js":this.base+"-single.js");this.last=performance.now();
    const ch=new MessageChannel();
    ch.port1.onmessage=e=>{const d=e.data;this.last=performance.now();if(this.single&&this.onProgress&&!this.name&&d&&d.percent!=null)this.onProgress(d.percent);if(!this.single&&!this.name&&d&&d.percent!=null&&d.percent<1)engineMsg(`Chargement du moteur… ${Math.floor(d.percent*100)}\u00a0%`)};
    this.w.postMessage({progressPort:ch.port2},[ch.port2]);
    this.w.onmessage=e=>{const l=String(e.data);this.last=performance.now();if(!this.name&&/^(Aborted\(|failed to |CompileError|RuntimeError|LinkError|HTTP \d)/.test(l)){this.w.onerror({message:l});return}
      for(const wt of this.waiters.slice())if(l.startsWith(wt.k)){this.waiters.splice(this.waiters.indexOf(wt),1);wt.r(l)}
      if(this.cur&&!this.restarting)this.onLine(l)};
    this.w.onerror=e=>{if(!this.name){const m=e&&e.message||"erreur du moteur";this.waiters.splice(0).forEach(w=>w.j(new Error(m)))}else this.restart()};
  }
  async restart(){
    if(this.restarting)return;this.restarting=true;
    const j=this.cur;this.cur=null;
    if(j){if(j.aborted||(j.tries=(j.tries||0)+1)>2)j.res(null);else{j.lines={};this.q.unshift(j)}}
    try{this.w.terminate()}catch(e){}
    this.waiters.splice(0).forEach(w=>w.j(new Error("moteur")));
    this.mpv=0;this.fresh=true;this.gen=(this.gen||0)+1;
    try{this.spawn();await this.init()}catch(e){this.restarting=false;for(const k of this.q)k.res(null);this.q=[];if(!this.single)engineMsg("Moteur indisponible",true);return}
    this.restarting=false;if(!this.single)engineInfo();this.pump();
  }
  async ping(){if(this.restarting||!this.name)return;try{this.send("isready");await this.wait("readyok",5000)}catch(e){this.restart()}}
  send(c){this.w.postMessage(c)}
  wait(k,ms=30000){return new Promise((r,j)=>{const wt={k,r,j};this.waiters.push(wt);setTimeout(()=>{const i=this.waiters.indexOf(wt);if(i>=0){this.waiters.splice(i,1);j(new Error("délai dépassé : "+k))}},ms)})}
  async init(){
    const idp=this.wait("id name",900000).catch(()=>null);this.send("uci");
    const dog=setInterval(()=>{if(this.name){clearInterval(dog);return}if(performance.now()-this.last>12000){clearInterval(dog);this.waiters.splice(0).forEach(w=>w.j(new Error("le moteur ne répond pas")))}},3000);
    try{await this.wait("uciok",900000)}finally{clearInterval(dog)}
    this.name=((await idp)||"id name Stockfish 19").slice(8).trim();if(this.lite&&!/lite/i.test(this.name))this.name=this.name.replace(/^(Stockfish \S+)/,"$1 Lite");
    this.threads=this.mt?Math.max(1,Math.min(8,Math.floor((navigator.hardwareConcurrency||2)/2))):1;
    if(this.mt)this.send("setoption name Threads value "+this.threads);
    this.send("setoption name Hash value 64");
    this.send("isready");await this.wait("readyok");
  }
  analyse(fen,depth,mpv=2,live=false,onInfo=null,pos=null,go=null){
    return new Promise(res=>{
      if(live){
        this.q=this.q.filter(j=>{if(j.live){j.res(null);return false}return true});
        if(this.cur&&this.cur.live&&!this.cur.aborted){this.cur.aborted=true;this.send("stop")}
      }
      else if(this.cur&&this.cur.live&&!this.cur.aborted){this.cur.aborted=true;this.send("stop")}
      if(live)this.q.push({fen,depth,mpv,live,res,onInfo});
      else{const i=this.q.findIndex(j=>j.live),j={fen,depth,mpv,live,res,pos,go};if(i<0)this.q.push(j);else this.q.splice(i,0,j)}
      this.pump();
    });
  }
  stop(){for(const j of this.q)j.res(null);this.q=[];if(this.cur&&!this.cur.aborted){this.cur.aborted=true;this.send("stop")}}
  pump(){
    if(this.cur||this.restarting||!this.q.length)return;
    const j=this.cur=this.q.shift();j.lines={};this.last=performance.now();
    if(this.fresh){this.send("ucinewgame");this.fresh=false}
    if(this.mpv!==j.mpv){this.send("setoption name MultiPV value "+j.mpv);this.mpv=j.mpv}
    this.send("position "+(j.pos||"fen "+j.fen));const G=j.go&&typeof j.go==="object"?j.go:{go:j.go};if(G.pre)for(const c of G.pre)this.send(c);this.send(G.go?"go "+G.go:"go depth "+j.depth+(j.live?" movetime 6000":" nodes 2000000"));
  }
  result(j,bm,d){
    const sign=j.fen.split(" ")[1]==="w"?1:-1;
    const conv=L=>L?{cp:scoreToCp(L.score)*sign,mate:L.score.type==="mate"?L.score.v*sign:null,pv:L.pv,depth:L.depth}:null;
    const lines=Object.keys(j.lines).map(Number).sort((a,b)=>a-b).map(k=>j.lines[k]).filter(L=>!d||L.depth===d).map(conv).filter(L=>L&&L.pv.length&&uciToSan(j.fen,L.pv[0]));
    return {best:lines[0]||null,second:lines[1]||null,lines,bestmove:bm||(lines[0]&&lines[0].pv[0])};
  }
  onLine(l){
    const j=this.cur;
    if(l.startsWith("info")&&l.includes(" pv ")&&l.includes(" score ")){
      const t=l.split(" "),g=k=>t[t.indexOf(k)+1];
      const mpv=+(t.includes("multipv")?g("multipv"):1),si=t.indexOf("score");
      j.lines[mpv]={depth:+g("depth"),score:{type:t[si+1],v:+t[si+2]},pv:t.slice(t.indexOf("pv")+1)};
      if(j.onInfo&&!j.aborted&&mpv===j.mpv&&+g("depth")>=8){const now=performance.now();if(!j.lastInfo||now-j.lastInfo>150){j.lastInfo=now;j.onInfo(this.result(j,"",+g("depth")))}}
    }else if(l.startsWith("bestmove")){
      this.cur=null;
      if(j.aborted)j.res(null);
      else{
        j.res(this.result(j,l.split(" ")[1]));
      }
      this.pump();
    }
  }
}
let engine=null,engineReady=null;const STALL=20000;
setInterval(()=>{if(document.hidden)return;const now=performance.now();for(const e of [engine].concat(typeof ANA_POOL!=="undefined"&&ANA_POOL?ANA_POOL.ws:[]))if(e&&e.cur&&!e.restarting&&now-e.last>STALL)e.restart()},2000);
document.addEventListener("visibilitychange",()=>{if(document.hidden)return;for(const e of [engine].concat(ANA_POOL?ANA_POOL.ws:[]))if(e){e.last=performance.now();e.ping()}});
function engineMsg(t,err,quiet){const el=$("#engineState");el.textContent=t;el.style.color=err?"var(--c-miss)":"";el.hidden=!!quiet}
function switchEngine(){
  if(engine){const c=engine.cur;engine.stop();engine.cur=null;engine.w.terminate();if(c)c.res(null);engine.waiters.splice(0).forEach(w=>w.j(new Error("moteur")))}engine=null;engineReady=null;posCache.clear();partial.clear();inflight.clear();
  engineMsg("Chargement du moteur…");
  if(S.game&&S.mode==="game"&&S.ana&&!S.ana.done){analyseGame();return}
  startEngine().then(()=>liveAnalyse()).catch(()=>{});
}
let ENGERR="";
function engineKill(){try{if(typeof ANA_POOL!=="undefined"&&ANA_POOL)anaKill(ANA_POOL)}catch(e){}if(engine)try{engine.w.terminate()}catch(e){}engine=null;engineReady=null}
addEventListener("pagehide",engineKill);
addEventListener("pageshow",e=>{if(e.persisted)startEngine().then(()=>{if(typeof liveAnalyse==="function")liveAnalyse();if(typeof sbEval==="function")sbEval()}).catch(()=>{})});
function enginePurge(){if(!self.caches)return Promise.resolve();return caches.keys().then(ks=>Promise.all(ks.filter(k=>/^engine-/.test(k)).map(k=>caches.delete(k)))).catch(()=>{})}
function startEngine(){
  if(engineReady)return engineReady;
  engineReady=(async()=>{for(let i=0;window.swPending&&i<80;i++)await new Promise(r=>setTimeout(r,50));
    for(let k=0;;k++){engine=new Engine(false,k>=2);try{await engine.init();break}catch(e){try{engine.w.terminate()}catch(_){}ENGERR=String(e&&e.message||e);if(k>=3)throw e;
      engineMsg("Chargement du moteur…");if(k%2===0)await enginePurge();await new Promise(r=>setTimeout(r,1000*(k+1)))}}
    $("#engineState").title="";engineInfo();return engine})()
    .catch(e=>{engineReady=null;engineMsg("Moteur indisponible",true);$("#engineState").title=ENGERR;throw e});
  return engineReady;
}

function engineInfo(){if(!engine||!engine.name)return;
  engineMsg(engine.name.replace(/\s*\b(WASM|Multi-?threaded|Single-?threaded)\b/gi,""))}

const VAL={p:1,n:3,b:3,r:5,q:9,k:0};
function isSacrifice(m){
  const moved=m.promotion||m.piece,pv=VAL[moved];
  if(pv<3)return false;
  const g=new Chess(m.fenAfter);
  const caps=g.moves({verbose:true}).filter(x=>x.to===m.to);
  if(!caps.length)return false;
  caps.sort((a,b)=>VAL[a.piece]-VAL[b.piece]);
  const cap=caps[0];g.move(cap);
  const defended=g.moves({verbose:true}).some(x=>x.to===m.to);
  const net=(m.captured?VAL[m.captured]:0)-pv+(defended?VAL[cap.piece]:0);
  return net<=-2;
}
function hangs(fen,color){const g=new Chess(fen),out=new Set();if(g.turn()===color)return out;
  for(const c of g.moves({verbose:true})){if(!c.captured||VAL[c.captured]<3)continue;const h=new Chess(fen);h.move(c);const def=h.moves({verbose:true}).some(x=>x.to===c.to);
    if(VAL[c.captured]-(def?VAL[c.piece]:0)>=2)out.add(c.to)}return out}
function isSoftSacrifice(m){if(isSacrifice(m))return true;const after=hangs(m.fenAfter,m.color);if(!after.size)return false;
  const t=m.fenBefore.split(" ");t[1]=t[1]==="w"?"b":"w";t[3]="-";let before=new Set();try{before=hangs(t.join(" "),m.color)}catch(e){}
  for(const sq of after)if(sq!==m.to&&!before.has(sq))return true;return false}
function wpMover(e,color){const w=e.mate!=null&&e.mate===0?(e.cp>0?1:0):wpWhite(e.cp);return color==="w"?w:1-w}
function classify(g,evals,i,prevCls){return classifyMove(g.moves[i],evals[i],evals[i+1],prevCls,i<g.bookUntil)}
function classifyMove(m,before,after,prevCls,isBook){
  const bestWp=wpMover(before,m.color),playedWp=m.uci===before.bestUci?bestWp:wpMover(after,m.color);
  const loss=Math.max(0,bestWp-playedWp);
  const accLoss=m.uci===before.bestUci?0:Math.max(0,wpAcc(before,m.color)-wpAcc(after,m.color));
  const out={loss,accLoss,bestWp,playedWp,bestUci:before.bestUci,bestSan:before.bestSan};
  if(isBook){out.cls="book";return out}
  if(m.legal===1){out.cls="forced";return out}
  const mateFor=e=>e&&e.mate!=null&&e.mate!==0?(m.color==="w"?e.mate:-e.mate):null;
  const had=mateFor(before);let capBest=false;
  if(had>0&&m.uci!==before.bestUci){
    const mated=after&&after.mate===0&&(m.color==="w"?after.cp>0:after.cp<0),left=mateFor(after);
    if(mated||(left>0&&left<=had-1)){out.cls="best";return out}
    if(left>0){out.cls=had<=3?"good":"excellent";return out}
    if(had<=3){out.cls=playedWp>=0.9?"good":"miss";return out}
    capBest=true;
  }
  const isBest=m.uci===before.bestUci||loss<0.001&&!(had>0);
  const f=BSOFT[m.color]||0;
  if(loss<=0.02+0.02*f&&playedWp>=0.45&&(bestWp<0.97+0.02*f||(isBest&&before.mate!=null))&&(f>0?isSoftSacrifice(m):isSacrifice(m))){out.cls="brilliant";return out}
  if(isBest&&before.secondWp!=null){
    const gap=bestWp-wpMover({cp:before.secondCp,mate:before.secondMate},m.color);
    const punish=["mistake","blunder","miss"].includes(prevCls);
    const k=BSOFT[m.color]||0;
    if(gap>=0.15-0.02*k&&bestWp<0.97+0.02*k&&(punish||gap>=0.25-0.025*k)&&playedWp>=0.4-0.05*k){out.cls="great";return out}
  }
  if(isBest&&!capBest){out.cls="best";return out}
  if(capBest&&loss<=0.02){out.cls="excellent";return out}
  if(bestWp>=0.97&&playedWp>=0.9){out.cls=loss<=0.02?"excellent":"good";return out}
  if(loss>=0.10&&["mistake","blunder","miss"].includes(prevCls)&&bestWp>=0.55){out.cls="miss";return out}
  out.cls=loss<=0.02?"excellent":loss<=0.05?"good":loss<=0.10?"inaccuracy":loss<=0.20?"mistake":"blunder";
  return out;
}
const PREC={k:0.002907,a:109.443,b:0.108714,q:0.28066,g:0.837708};
function wpAcc(e,color){const w=e.mate===0?(e.cp>0?1:0):1/(1+Math.exp(-PREC.k*Math.max(-2000,Math.min(2000,e.cp))));return color==="w"?w:1-w}
function moveAcc(loss){return Math.max(0,Math.min(100,PREC.a*Math.exp(-PREC.b*loss*100)-(PREC.a-100)))}
function gameAcc(list){if(!list.length)return null;const pm=Math.pow(list.reduce((a,b)=>a+Math.pow(Math.max(b,1),PREC.q),0)/list.length,1/PREC.q);return Math.min(100,100*Math.pow(pm/100,PREC.g))}
function uciToSan(fen,uci){if(!uci||uci==="(none)")return null;const c=new Chess(fen);const m=c.move({from:uci.slice(0,2),to:uci.slice(2,4),promotion:uci[4]||"q"});return m?m.san:null}


const PNAME={p:"pion",n:"cavalier",b:"fou",r:"tour",q:"dame",k:"roi"};
const PART={p:"le pion",n:"le cavalier",b:"le fou",r:"la tour",q:"la dame",k:"le roi"};
const PUN={p:"un pion",n:"un cavalier",b:"un fou",r:"une tour",q:"la dame",k:"le roi"};
const XCACHE=new Map();
function xcache(k,f){if(XCACHE.has(k))return XCACHE.get(k);const v=f();if(XCACHE.size>4000)XCACHE.clear();XCACHE.set(k,v);return v}
const opp=c=>c==="w"?"b":"w";
const rk=t=>t==="k"?100:VAL[t];
const sqI=s=>FILES.indexOf(s[0])+(+s[1]-1)*8,iSq=i=>FILES[i%8]+(1+(i>>3));
function fenBoard(fen){
  const B=new Array(64).fill(null),rows=fen.split(" ")[0].split("/");
  for(let r=0;r<8;r++){let f=0;for(const ch of rows[r]){if(ch>="1"&&ch<="8"){f+=+ch;continue}
    B[(7-r)*8+f]={t:ch.toLowerCase(),c:ch===ch.toLowerCase()?"b":"w"};f++}}
  return B;
}
const KN=[[1,2],[2,1],[2,-1],[1,-2],[-1,-2],[-2,-1],[-2,1],[-1,2]],KG=[[1,0],[1,1],[0,1],[-1,1],[-1,0],[-1,-1],[0,-1],[1,-1]];
const DIAG=[[1,1],[1,-1],[-1,1],[-1,-1]],ORTH=[[1,0],[-1,0],[0,1],[0,-1]];
function targetsFrom(B,i){
  const p=B[i];if(!p)return[];const f=i%8,r=i>>3,out=[];
  const at=(df,dr)=>{const F=f+df,Rr=r+dr;return F>=0&&F<8&&Rr>=0&&Rr<8?Rr*8+F:-1};
  if(p.t==="p"){const d=p.c==="w"?1:-1;for(const df of[-1,1]){const j=at(df,d);if(j>=0)out.push(j)}return out}
  if(p.t==="n"||p.t==="k"){for(const[df,dr]of p.t==="n"?KN:KG){const j=at(df,dr);if(j>=0)out.push(j)}return out}
  const dirs=p.t==="b"?DIAG:p.t==="r"?ORTH:DIAG.concat(ORTH);
  for(const[df,dr]of dirs){let F=f+df,Rr=r+dr;while(F>=0&&F<8&&Rr>=0&&Rr<8){const j=Rr*8+F;out.push(j);if(B[j])break;F+=df;Rr+=dr}}
  return out;
}
function attackMap(fen){
  return xcache("a"+fen,()=>{
    const B=fenBoard(fen),m={w:new Array(64).fill(null),b:new Array(64).fill(null),B};
    for(let i=0;i<64;i++){const p=B[i];if(!p)continue;
      for(const j of targetsFrom(B,i)){const cur=m[p.c][j];if(cur==null||rk(p.t)<rk(cur))m[p.c][j]=p.t}}
    return m;
  });
}
function attacksOf(fen,sq){const M=attackMap(fen),B=M.B,i=sqI(sq),p=B[i];if(!p)return[];
  return targetsFrom(B,i).filter(j=>B[j]&&B[j].c!==p.c).map(j=>({sq:iSq(j),piece:B[j].t}))}
function minAttacker(fen,sq,by){return attackMap(fen)[by][sqI(sq)]}
function defended(fen,sq){const M=attackMap(fen),p=M.B[sqI(sq)];return !!p&&M[p.c][sqI(sq)]!=null}
function hangingPieces(fen,color){
  return xcache("h"+fen+color,()=>{
    const M=attackMap(fen),out=[];
    for(let i=0;i<64;i++){const p=M.B[i];if(!p||p.c!==color||p.t==="k"||p.t==="p")continue;
      const a=M[opp(color)][i];if(!a)continue;
      if(M[color][i]==null||rk(a)<VAL[p.t])out.push({sq:iSq(i),piece:p.t})}
    return out.sort((a,b)=>VAL[b.piece]-VAL[a.piece]);
  });
}
function pinOf(fen,sq){const B=fenBoard(fen),i=sqI(sq),p=B[i];if(!p||!"brq".includes(p.t))return null;
  const dirs=p.t==="b"?DIAG:p.t==="r"?ORTH:DIAG.concat(ORTH);let best=null;
  for(const[df,dr]of dirs){let F=i%8+df,R=(i>>3)+dr,x=null;
    while(F>=0&&F<8&&R>=0&&R<8){const j=R*8+F,q=B[j];if(q){if(q.c===p.c)break;if(!x){if(q.t==="k")break;x={sq:iSq(j),piece:q.t}}else{if(q.t==="k"||VAL[q.t]>VAL[x.piece]&&VAL[q.t]>VAL[p.t]){const c={sq:x.sq,piece:x.piece,behind:{sq:iSq(j),piece:q.t}};if(!best||rk(q.t)>rk(best.behind.piece))best=c}break}}F+=df;R+=dr}}
  return best}
function moveFacts(fen,uci,prevTo){
  return xcache("f"+fen+uci+(prevTo||""),()=>{
    const c=new Chess(fen),mv=c.move({from:uci.slice(0,2),to:uci.slice(2,4),promotion:uci[4]||"q"});
    if(!mv)return null;
    const after=c.fen(),f={san:mv.san,piece:mv.piece,color:mv.color,to:mv.to,from:mv.from,captured:mv.captured||null,
      promo:mv.promotion||null,castle:/O-O/.test(mv.san),check:c.in_check(),mate:c.in_checkmate(),after,recap:!!mv.captured&&mv.to===prevTo};
    if(f.mate)return f;
    if(f.captured){const re=minAttacker(after,mv.to,opp(mv.color));f.gain=VAL[f.captured]-(re&&mv.piece!=="k"?VAL[mv.piece]:0);f.free=!re}
    const tg=mv.piece==="k"?[]:attacksOf(after,mv.to).filter(t=>t.piece==="k"||(VAL[t.piece]>=3&&(VAL[t.piece]>VAL[mv.piece]||!defended(after,t.sq))));
    if(tg.length>=2&&forkSafe(after,mv))f.fork=tg.sort((a,b)=>VAL[b.piece]-VAL[a.piece]+(b.piece==="k")*99-(a.piece==="k")*99).slice(0,2);
    else{const t1=tg.find(t=>t.piece!=="k")||(f.check?attacksOf(after,mv.to).find(t=>t.piece!=="k"&&VAL[t.piece]>=VAL[mv.piece]&&VAL[t.piece]>=3):null);if(t1)f.threat=t1}
    if(!f.fork&&!f.check){const pn=pinOf(after,mv.to);if(pn&&VAL[pn.piece]>=3)f.pin=pn}
    if(!f.fork&&!f.pin){const sk=skewerOf(after,mv.to);if(sk)f.skewer=sk}
    f.disc=discOf(fen,after,mv);
    {const tp=trapOf(after,mv.color);if(tp){const t0=trapOf(flipTo(fen,opp(mv.color)),mv.color);if(!t0||t0.sq!==tp.sq)f.trap=tp}}
    f.hangs=hangingPieces(after,mv.color).filter(h=>VAL[h.piece]>=3);
    return f;
  });
}
function discOf(fen,after,mv){const B0=fenBoard(fen),B1=fenBoard(after);
  for(let i=0;i<64;i++){const p=B1[i];if(!p||p.c!==mv.color||!"brq".includes(p.t)||iSq(i)===mv.to)continue;
    const a0=new Set(targetsFrom(B0,i)),hit=targetsFrom(B1,i).filter(j=>!a0.has(j)&&B1[j]&&B1[j].c!==mv.color&&(B1[j].t==="k"||VAL[B1[j].t]>=3&&(VAL[B1[j].t]>VAL[p.t]||!defended(after,iSq(j)))));
    if(hit.length){const j=hit.sort((a,b)=>rk(B1[b].t)-rk(B1[a].t))[0];return {by:p.t,bySq:iSq(i),piece:B1[j].t,sq:iSq(j)}}}return null}
function skewerOf(fen,sq){const B=fenBoard(fen),i=sqI(sq),p=B[i];if(!p||!"brq".includes(p.t))return null;
  const dirs=p.t==="b"?DIAG:p.t==="r"?ORTH:DIAG.concat(ORTH);
  for(const[df,dr]of dirs){let F=i%8+df,R=(i>>3)+dr,x=null;
    while(F>=0&&F<8&&R>=0&&R<8){const j=R*8+F,q=B[j];if(q){if(q.c===p.c)break;if(!x){if(!(q.t==="k"||VAL[q.t]>VAL[p.t]||q.t==="q"))break;x={sq:iSq(j),piece:q.t}}else{if(q.t!=="k"&&q.t!=="p"&&rk(x.piece)>VAL[q.t]&&(VAL[q.t]>=VAL[p.t]||!defended(fen,iSq(j))))return {front:x,behind:{sq:iSq(j),piece:q.t}};break}}F+=df;R+=dr}}
  return null}
function trapOf(fen,me){return xcache("tr"+fen+me,()=>{const o=opp(me),M=attackMap(fen),B=M.B;if(fen.split(" ")[1]!==o)return null;
  let c=null,mv=null;
  for(let i=0;i<64;i++){const p=B[i];if(!p||p.c!==o||!"nbrq".includes(p.t))continue;const a=M[me][i];if(!a)continue;
    if(M[o][i]!=null&&rk(a)>=VAL[p.t])continue;const sq=iSq(i);
    if(targetsFrom(B,i).some(j=>!(B[j]&&B[j].c===o)&&(M[me][j]==null||rk(M[me][j])>=VAL[p.t]&&M[o][j]!=null)))continue;
    const atk=[];for(let j=0;j<64;j++){const q=B[j];if(q&&q.c===me&&targetsFrom(B,j).includes(i))atk.push(j)}
    if(atk.some(j=>"brq".includes(B[j].t)&&kDist(i,j)>1||M[o][j]!=null))continue;
    if(!c){try{c=new Chess(fen)}catch(e){return null}if(c.in_check())return null;mv=c.moves({verbose:true})}
    const safe=mv.filter(x=>x.from===sq).some(x=>{if(x.captured&&VAL[x.captured]>=VAL[p.t])return true;c.move(x);const hf=c.fen();c.undo();const ma=minAttacker(hf,x.to,me);return !ma||rk(ma)>=VAL[p.t]&&defended(hf,x.to)});
    if(!safe)return {piece:p.t,sq}}return null})}
function flipTo(fen,by){const t=fen.split(" ");if(t[1]===by)return fen;t[1]=by;t[3]="-";return t.join(" ")}
function threatsOf(fen,by){return xcache("t"+fen+by,()=>{const out={mate:null,win:null},B=fenBoard(fen),o=opp(by),M=attackMap(fen);
  let ks=-1,km=-1;for(let i=0;i<64;i++)if(B[i]&&B[i].t==="k"){if(B[i].c===o)ks=i;else km=i}if(ks<0||km<0)return null;
  if(M[by][ks]!=null||M[o][km]!=null)return null;
  let c=null;const tryMv=(f,t)=>{if(!c){try{c=new Chess(flipTo(fen,by))}catch(e){return null}}const p=B[f],promo=p.t==="p"&&((t>>3)===7||(t>>3)===0)?"q":undefined;const x=c.move({from:iSq(f),to:iSq(t),promotion:promo});if(!x)return null;const r={san:x.san,mate:c.in_checkmate(),fen:c.fen()};c.undo();return r};
  for(let i=0;i<64&&!out.mate;i++){const p=B[i];if(!p||p.c!==by||p.t==="k")continue;
    for(const t of targetsFrom(B,i)){if(B[t]&&B[t].c===by)continue;if(p.t==="p"&&!B[t])continue;const B2=B.slice();B2[t]=p;B2[i]=null;
      if(!targetsFrom(B2,t).includes(ks))continue;
      const r=tryMv(i,t);if(r&&r.mate){out.mate=r.san;break}}
    if(p.t==="p"){const d=by==="w"?8:-8,t=i+d;if(t>=0&&t<64&&!B[t]){const r=tryMv(i,t);if(r&&r.mate){out.mate=r.san;break}}}}
  for(const h of hangingPieces(fen,o).concat(hangingPawns(fen,o))){const ti=sqI(h.sq);let best=null;
    for(let j=0;j<64;j++){const q=B[j];if(q&&q.c===by&&targetsFrom(B,j).includes(ti)&&(!best||rk(q.t)<rk(B[best].t)))best=j}
    if(best==null)continue;const r=tryMv(best,ti);if(!r)continue;const re=minAttacker(r.fen,h.sq,o),gain=VAL[h.piece]-(re?VAL[B[best].t]:0);
    if(gain>=2&&(!out.win||gain>out.win.gain))out.win={san:r.san,piece:h.piece,gain,sq:h.sq,from:iSq(best)}}
  return out})}
function hangingPawns(){return[]}
function forkSafe(fen,mv){const a=minAttacker(fen,mv.to,opp(mv.color));return !a||(rk(a)>=VAL[mv.piece]&&defended(fen,mv.to))}
function forkText(f){const [a,b]=f.fork;return `une fourchette sur ${PART[a.piece]} et ${PART[b.piece]}`}
function factPhrase(f,forBest){
  if(!f)return"";
  const v=forBest?"":"";
  if(f.mate)return forBest?"donnait échec et mat":"donne échec et mat";
  if(f.fork)return forBest?`créait ${forkText(f)}`:`crée ${forkText(f)}`;
  if(f.recap)return forBest?`reprenait ${PART[f.captured]}`:`reprend ${PART[f.captured]}`;
  if(f.captured&&f.free&&VAL[f.captured]>=1)return forBest?`gagnait ${PUN[f.captured]}`:`gagne ${PUN[f.captured]}`;
  if(f.captured&&f.gain>=2)return forBest?`gagnait du matériel`:`gagne du matériel`;
  if(f.promo)return forBest?"allait à dame":"va à dame";
  if(f.captured&&f.gain===0)return forBest?`échangeait ${PART[f.piece]==='le pion'?'les pions':PART[f.captured]}`:`échange ${PART[f.piece]==='le pion'&&f.captured==='p'?'les pions':PART[f.captured]}`;
  if(f.captured)return forBest?`prenait ${PUN[f.captured]}`:`prend ${PUN[f.captured]}`;
  if(f.disc&&f.disc.piece==="k"&&!(f.check&&attacksOf(f.after,f.to).some(t=>t.piece==="k")))return forBest?`donnait un échec à la découverte avec ${PART[f.disc.by]}`:`donne un échec à la découverte avec ${PART[f.disc.by]}`;
  if(f.pin)return `${forBest?"clouait":"cloue"} ${PART[f.pin.piece]} ${f.pin.behind.piece==="k"?"devant le roi":"devant "+PART[f.pin.behind.piece]}`;
  if(f.skewer)return `${forBest?"prenait":"prend"} en enfilade ${PART[f.skewer.front.piece]} et ${PART[f.skewer.behind.piece]}`;
  if(f.disc&&(f.check||f.threat&&f.threat.sq!==f.disc.sq))return `${forBest?"créait":"crée"} une double attaque : ${f.check?(forBest?"il donnait échec":"il donne échec"):(forBest?"il visait ":"il vise ")+PART[f.threat.piece]}, et ${PART[f.disc.by]} ${forBest?"visait":"vise"} ${f.disc.piece==="k"?"le roi":PART[f.disc.piece]+" en "+f.disc.sq}`;
  if(f.trap&&f.threat&&f.trap.sq===f.threat.sq)return `${forBest?"attaquait":"attaque"} ${PART[f.threat.piece]}, qui n'${forBest?"avait":"a"} plus aucune case de fuite`;
  if(f.check&&f.threat)return forBest?`donnait échec en attaquant ${PART[f.threat.piece]}`:`donne échec en attaquant ${PART[f.threat.piece]}`;
  if(f.check)return forBest?"donnait échec":"donne échec";
  if(f.disc)return forBest?`ouvrait la ligne ${PDE[f.disc.by]} vers ${PART[f.disc.piece]} adverse`:`ouvre la ligne ${PDE[f.disc.by]} vers ${PART[f.disc.piece]} adverse`;
  if(f.threat){const und=VAL[f.piece]>=VAL[f.threat.piece]&&!defended(f.after,f.threat.sq)?(FEM(f.threat.piece)?" non protégée":" non protégé"):"";return forBest?`attaquait ${PART[f.threat.piece]}`:`attaque ${PART[f.threat.piece]}${und}`}
  if(f.trap)return forBest?`piégeait ${PART[f.trap.piece]} adverse`:`piège ${PART[f.trap.piece]} adverse : ${FEM(f.trap.piece)?"elle":"il"} n'a plus aucune case sûre`;
  return v;
}
function quietPhrase(m,f,ply){
  if(f.castle)return"Le roi est mis à l'abri en roquant.";
  if(f.promo)return"Le pion va à dame.";
  const back=m.color==="w"?"1":"8";
  if(ply<=24&&(m.piece==="n"||m.piece==="b")&&m.from[1]===back)return`Le ${PNAME[m.piece]} sort et se développe.`;
  if(m.piece==="p"&&["d4","e4","d5","e5","c4","c5"].includes(m.to)&&ply<=16)return"Le pion prend sa place au centre.";
  if(m.piece==="p"&&(m.to[1]==="7"&&m.color==="w"||m.to[1]==="2"&&m.color==="b"))return"Le pion n'est plus qu'à une case de la promotion.";
  return"";
}
function evalPhrase(e,color){
  if(!e||(e.mate!=null&&e.mate!==0))return"";
  const a=Math.abs(e.cp),side=e.cp>0?"Les Blancs":"Les Noirs";
  if(a<60)return"La position reste équilibrée.";
  if(a<150)return side+" ont un léger avantage.";
  if(a<400)return side+" ont un net avantage.";
  return side+" ont un avantage décisif.";
}
const XGEN=new Set(),gn=t=>{if(t)XGEN.add(t);return t};
function explainMove(m,info,before,after,ply,prevTo){
  const key=m.fenBefore+m.uci+info.cls+(after&&after.bestUci||"")+(prevTo||"")+":"+lvl(m.color)+":"+ply;
  return xcache("x"+key,()=>explainNow(m,info,before,after,ply,prevTo));
}
const PDE={p:"du pion",n:"du cavalier",b:"du fou",r:"de la tour",q:"de la dame",k:"du roi"};
const PCAP={p:"Le pion",n:"Le cavalier",b:"Le fou",r:"La tour",q:"La dame",k:"Le roi"};
const FEM=t=>t==="r"||t==="q";
const NUM=["","un","deux","trois","quatre","cinq","six","sept","huit"];
function hsh(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
function pick(seed,arr){return arr[(seed>>>0)%arr.length]}
function matOf(fen){const o={w:{p:0,n:0,b:0,r:0,q:0},b:{p:0,n:0,b:0,r:0,q:0}};for(const ch of fen.split(" ")[0]){const t=ch.toLowerCase();if("pnbrq".includes(t))o[ch===t?"b":"w"][t]++}return o}
function piecesTxt(c){const parts=[];for(const t of "qrbnp"){const n=c[t];if(!n)continue;
  if(n===1)parts.push(t==="q"?"la dame":t==="r"?"une tour":t==="b"?"un fou":t==="n"?"un cavalier":"un pion");
  else parts.push(`${NUM[n]||n} ${t==="q"?"dames":t==="r"?"tours":t==="b"?"fous":t==="n"?"cavaliers":"pions"}`)}
  return parts.length>1?parts.slice(0,-1).join(", ")+" et "+parts[parts.length-1]:parts[0]||""}
function matSwing(fen0,fen1,me){const a=matOf(fen0),b=matOf(fen1),o=opp(me),won={},lost={};let wv=0,lv=0;
  for(const t of "pnbrq"){const x=a[o][t]-b[o][t],y=a[me][t]-b[me][t];if(x>0){won[t]=x;wv+=x*VAL[t]}if(y>0){lost[t]=y;lv+=y*VAL[t]}}
  return {won,lost,wv,lv,net:wv-lv}}
function swingTxt(s){
  if(s.net<=0)return"";
  const w=Object.keys(s.won),l=Object.keys(s.lost);
  if(!l.length)return piecesTxt(s.won);
  if(s.won.r===1&&w.length===1&&(s.lost.n===1||s.lost.b===1)&&l.length===1)return"la qualité";
  if(s.net===1)return"un pion";
  if(s.net>=8)return"beaucoup de matériel";
  return`l'équivalent de ${NUM[s.net]||s.net} pions`}
function settle(line,min){let e=Math.min(line.length,min);while(e<line.length&&e<6&&(line[e].captured||/\+/.test(line[e-1].san)||line[e-1].captured&&line[e].to===line[e-1].to))e++;return e}
function lineTxt(line,n){return line.slice(0,Math.min(n,6)).map(x=>x.san).join(" ")}
function povCp(e,me){if(!e)return null;if(e.mate!=null&&e.mate!==0)return (e.mate>0)===(me==="w")?10000:-10000;return me==="w"?e.cp:-e.cp}
function evTxt(e){return fmtEval(e)}
function standing(cp){const a=Math.abs(cp);if(a<50)return"une position équilibrée";if(a<130)return cp>0?"un léger avantage":"un léger désavantage";if(a<300)return cp>0?"un net avantage":"un net désavantage";return cp>0?"un avantage décisif":"une position perdue"}
function sideOf(c){return c==="w"?"les Blancs":"les Noirs"}
function que(s){return /^[aeiouyéh]/i.test(s)?"qu'"+s:"que "+s}
function posTxt(me,cp){const s=standing(cp),sd=sideOf(me);return cp>=50?`${sd} n'ont plus ${que(s)}`:Math.abs(cp)<50?`la position redevient équilibrée`:`${sd} se retrouvent avec ${s}`}
function cap(s){return s?s[0].toUpperCase()+s.slice(1):s}
function hangsNew(fenB,fenA,me,moved){const before=new Set(hangingPieces(fenB,me).map(h=>h.sq));return hangingPieces(fenA,me).filter(h=>VAL[h.piece]>=3&&h.sq!==moved&&before.has(h.sq))}
function savedPieces(fenB,fenA,m){const after=new Set(hangingPieces(fenA,m.color).map(h=>h.sq));return hangingPieces(fenB,m.color).filter(h=>VAL[h.piece]>=3&&!after.has(h.sq===m.from?m.to:h.sq))}
function mateLineTxt(fen,pv,n,k){const L=lineMoves(fen,pv,Math.min(k,6));return L.length?lineTxt(L,6):""}

const RIDEA=["outpost","open","semi","seventh","passed","double","isoOpp","pairWin","dblOpp"];
function explainNow(m,info,before,after,ply,prevTo){
  const cls=info.cls,me=m.color,out=[],seed=hsh(m.fenBefore+m.uci);
  const played=moveFacts(m.fenBefore,m.uci,prevTo);
  if(played&&played.mate)return [pick(seed,["Échec et mat, la partie est terminée.","Et c'est mat : le roi n'a plus aucune case."])];
  if(cls==="book")return ["Un coup connu de la théorie d'ouverture."];
  if(cls==="forced")return ["C'était le seul coup légal."];
  const bestU=info.bestUci&&info.bestUci!=="(none)"&&info.bestUci!==m.uci?info.bestUci:null;
  const best=bestU?moveFacts(m.fenBefore,bestU,prevTo):null;
  const pvB=before&&before.pv&&before.pv[0]===bestU?before.pv:bestU?[bestU]:[];
  const pvA=after&&after.pv&&after.pv.length?after.pv:after&&after.bestUci?[after.bestUci]:[];
  const respL=lineMoves(m.fenAfter,pvA,7),bestL=lineMoves(m.fenBefore,pvB,7);
  const cpB=povCp(before,me),cpA=povCp(after,me);
  const oppMate=after&&after.mate!=null&&after.mate!==0&&((after.mate>0)!==(me==="w"));
  const myMate=after&&after.mate!=null&&after.mate!==0&&!oppMate;
  const hadMate=before&&before.mate!=null&&before.mate!==0&&((before.mate>0)===(me==="w"));
  const bad=BAD_CLS.includes(cls),L=lvl(me),ctx={ply,lvl:L,cpB,gain:played&&played.gain};
  const tipOf=x=>L===0&&x&&x.tip&&!tipSeen(x.k,me,ply)?x.tip:"";
  const bestM=bestL[0]&&bestL[0].uci===bestU?bestL[0]:null;
  const bestIdea=()=>{if(!bestM||oppMate||before&&before.mate!=null||Math.abs(cpB||0)>=600)return null;const I=posIdeas(bestM,{ply,lvl:L,cpB,gain:best&&best.gain}).filter(x=>x.w>=5);return I.length?I[0]:null};
  const bestFollow=()=>{if(!bestM||oppMate)return"";const T=threatsOf(bestM.fenAfter,me);if(T&&T.mate&&!bestM.san.includes("+"))return `menaçait ${T.mate}, échec et mat`;
    return""};
  const bestLine=()=>{if(!bestM||oppMate||bestL.length<3)return"";const nf=moveFacts(bestL[2].fenBefore,bestL[2].uci,bestL[1].to),p2=nf?factPhrase(nf,true):"";
    return p2&&!/^(échangeait|reprenait)/.test(p2)&&!nf.mate?`après ${bestL[1].san}, ${bestL[2].san} ${p2}`:""};
  const replyIdea=r=>{if(!r)return"";const I=posIdeas(r,{ply:ply+1,lvl:lvl(opp(me)),cpB:cpA==null?null:-cpA});const I2=I.filter(x=>RIDEA.includes(x.k));if(!I2.length)return"";I.splice(0,I.length,...I2);const v=I[0].pres.filter(x=>!x.startsWith(r.san));return v.length?pick(seed,v):""};
  const evLine=()=>gn(before&&after&&before.mate==null&&after.mate==null&&Math.abs((cpB||0)-(cpA||0))>=40?`L'évaluation passe de ${evTxt(before)} à ${evTxt(after)}.`:"");

  if(bad){
    const r=respL[0];let refGain="";
    if(oppMate){const n=Math.abs(after.mate),l=mateLineTxt(m.fenAfter,pvA,n,2*n-1);
      out.push(pick(seed,[`Ce coup ouvre la porte à un mat en ${n}${l?` : ${l}`:""}.`,`Grave : l'adversaire a maintenant un mat forcé en ${n}${l?` (${l})`:""}.`]))}
    else if(r){
      const e=settle(respL,2),sw=matSwing(m.fenAfter,respL[e-1].fenAfter,opp(me)),gain=swingTxt(sw);refGain=gain;
      const ign=hangsNew(m.fenBefore,m.fenAfter,me,m.to);
      if(gain&&ign.length&&r.captured&&r.to===ign[0].sq){const h=ign[0];
        out.push(`${PCAP[h.piece]} en ${h.sq} était déjà attaqué${FEM(h.piece)?"e":""}, et ce coup ne ${FEM(h.piece)?"la":"le"} sauve pas : ${r.san} ${FEM(h.piece)?"la":"le"} gagne.`)}
      else if(gain){const rf=moveFacts(m.fenAfter,r.uci,m.to);
        const why=rf&&rf.fork?`, ${forkText(rf)}`:rf&&rf.threat&&!r.captured?`, qui attaque ${PART[rf.threat.piece]}`:"";
        out.push(pick(seed,[`L'adversaire répond ${r.san}${why} : après ${lineTxt(respL,e)}, il gagne ${gain}.`,`La réponse ${r.san}${why}${why?",":""} punit ce coup : au bout de ${lineTxt(respL,e)}, ${sideOf(opp(me))} gagnent ${gain}.`,`${r.san}${why}${why?",":""} est la réfutation : ${lineTxt(respL,e)}, et ${gain} tombe${/^(deux|trois|quatre|l'équivalent)/.test(gain)||/ et /.test(gain)?"nt":""}.`]))}
      else{const rf=moveFacts(m.fenAfter,r.uci,m.to),ph=rf?factPhrase(rf,false):"";
        const st=cpA!=null?posTxt(me,cpA):"";
        const fl=cls==="blunder"||cls==="miss"?[]:posFaults(m,{...ctx,saved:savedPieces(m.fenBefore,m.fenAfter,m).length>0,kingRisk:!!(bestM&&/O-O/.test(bestM.san))||respL.slice(0,3).some(x=>/\+/.test(x.san))}),ri=replyIdea(r);
        if(ph)out.push(`${r.captured?"L'adversaire":"Pas de perte de matériel immédiate, mais l'adversaire"} répond ${r.san}, qui ${ph}${st?`, et ${st}`:""}.`);
        else if(fl.length){out.push(pick(seed,fl[0].txt));if(ri&&fl[0].w<8)out.push(`L'adversaire en profite avec ${r.san} : ${ri[0].toLowerCase()+ri.slice(1)}`);const tp=tipOf(fl[0]);if(tp)out.push(tp)}
        else if(ri)out.push(`L'adversaire en profite avec ${r.san} : ${ri[0].toLowerCase()+ri.slice(1)}`);
        else out.push(pick(seed,[`Pas de perte de matériel immédiate, mais la position se dégrade : après ${lineTxt(respL,Math.min(3,respL.length))}, ${st||"le jeu devient plus difficile"}.`,`Le souci est positionnel : après ${lineTxt(respL,Math.min(3,respL.length))}, ${st||"la position devient moins confortable"}.`]))}
    }
    if(best){
      const e=settle(bestL,1),sw=bestL.length?matSwing(m.fenBefore,bestL[e-1].fenAfter,me):null,gain=sw?swingTxt(sw):"";
      let why="",wg=false;
      if(hadMate&&!myMate)why=`menait au mat en ${Math.abs(before.mate)}${bestL.length>1?` (${lineTxt(bestL,Math.min(2*Math.abs(before.mate)-1,5))})`:""}`;
      else if(gain&&e>1)why=`gagnait ${gain} (${lineTxt(bestL,e)})`;
      else{const f=factPhrase(best,true);if(f)why=f;else{const sv=savedPieces(m.fenBefore,bestL[0]?bestL[0].fenAfter:m.fenBefore,{...m,from:best.from,to:best.to});if(sv.length)why=`mettait ${PART[sv[0].piece]} à l'abri`;else if(info.loss<0.12){const bi=bestIdea();if(bi)why=bi.imp}}}
      if(!why&&cls!=="miss"&&r&&bestM&&r.to!==m.to&&(refGain||oppMate)){let ok=false;try{const c=new Chess(bestM.fenAfter);ok=!!c.move({from:r.from,to:r.to,promotion:r.promotion||"q"})}catch(e){}if(!ok)why=`évitait ${r.san}`}
      if(!why&&info.loss<0.2)why=bestFollow();
      const bl=!why&&info.loss<0.2?bestLine():"";
      if(bl){out.push(cls==="miss"?`L'adversaire venait de se tromper, et ${best.san} en profitait : ${bl}.`:pick(seed>>>3,[`Il fallait ${best.san} : ${bl}.`,`${best.san} était bien meilleur : ${bl}.`]));why="__done"}
      if(why==="__done");else{
      if(!why&&before&&before.mate==null)wg=true,why=cpB>=50?`gardait ${standing(cpB)} (${evTxt(before)})`:cpB>-50?`maintenait l'équilibre (${evTxt(before)})`:`limitait les dégâts (${evTxt(before)})`;
      if(cls==="miss")out.push(`L'adversaire venait de se tromper, et ${best.san} en profitait${why?` : il ${why}`:""}.`);
      else{if(!why)wg=true;const t=pick(seed>>>3,[`Il fallait ${best.san}, qui ${why||"était plus solide"}.`,`${best.san} était bien meilleur : il ${why||"gardait la position en main"}.`,`À la place, ${best.san} ${why||"tenait mieux la position"}.`]);out.push(wg?gn(t):t)}}
    }
    if(out.length<2){const l=evLine();if(l)out.push(l)}
    if(!out.length)out.push(gn("Il y avait mieux dans cette position."));
    return out.filter(Boolean);
  }

  const ph=played?factPhrase(played,false):"";
  const saved=played&&!played.captured?savedPieces(m.fenBefore,m.fenAfter,m):[];
  const r=respL[0],nx=respL[1];
  const nf=nx?moveFacts(r.fenAfter,nx.uci,r.to):null,nph=nf?factPhrase(nf,false):"";
  if(cls==="brilliant"){
    const sac=PART[m.piece];
    if(myMate)out.push(`Le sacrifice ${PDE[m.piece]} est correct : il mène au mat en ${Math.abs(after.mate)}${respL.length?` (${lineTxt(respL,2*Math.abs(after.mate))})`:""}.`);
    else if(respL.length>1&&respL[0].to===m.to){const e=settle(respL,3),sw=matSwing(m.fenBefore,respL[e-1].fenAfter,me);
      out.push(`${cap(sac)} est offert${FEM(m.piece)?"e":""}, et si l'adversaire accepte, la suite ${lineTxt(respL,e)} ${sw.net>=0?"récupère le matériel":"donne une attaque qui compense largement"}.`)}
    else if(respL.length)out.push(`${cap(sac)} reste en prise, mais ${FEM(m.piece)?"la":"le"} prendre serait une erreur : le moteur conseille plutôt ${respL[0].san} à l'adversaire.`)
    else out.push(`Un sacrifice ${PDE[m.piece]} que le moteur valide.`);
    if(cpA!=null)out.push(`${cap(sideOf(me))} obtiennent ${standing(cpA)} (${evTxt(after)}).`);
    return out;
  }
  if(myMate&&!hadMate)out.push(`${m.san} ${ph||"lance l'attaque"}, et il y a désormais un mat en ${Math.abs(after.mate)}${respL.length>1?` : ${lineTxt(respL,2*Math.abs(after.mate))}`:""}.`);
  else if(myMate)out.push(pick(seed,[Math.abs(after.mate)>1?`On continue vers le mat : plus que ${Math.abs(after.mate)} coups.`:"On continue vers le mat : plus qu'un coup.",`La suite forcée vers le mat continue (mat en ${Math.abs(after.mate)}).`]));
  else if(played&&played.captured&&played.recap)out.push(pick(seed,[`${m.san} rétablit l'équilibre matériel en reprenant ${PART[played.captured]}.`,`Reprise logique : ${m.san} récupère ${PART[played.captured]}.`,`${m.san} reprend ${PART[played.captured]}, et l'échange est terminé.`,`${m.san} prend à son tour ${PART[played.captured]} qui venait de capturer.`]));
  else if(played&&played.promo&&!played.captured&&!played.check)out.push(`Le pion arrive au bout et devient ${played.promo==="q"?"une dame":PUN[played.promo]}.`);
  else if(ph)out.push(`${m.san} ${ph}.`);
  else if(saved.length){const sv=saved[0],at=minAttacker(m.fenBefore,sv.sq,opp(me)),mv=sv.sq===m.from;
    out.push(at&&at!=="k"?pick(seed,mv?[`${PCAP[sv.piece]} échappe à l'attaque ${PDE[at]} et trouve une case sûre en ${m.to}.`,`${m.san} met ${PART[sv.piece]} à l'abri de l'attaque ${PDE[at]}.`]:[`${m.san} protège ${PART[sv.piece]} en ${sv.sq}, attaqué${FEM(sv.piece)?"e":""} par ${PART[at]} adverse.`,`${m.san} met ${PART[sv.piece]} à l'abri de l'attaque ${PDE[at]}.`]):`${m.san} met à l'abri ${PART[sv.piece]}, qui était attaqué${FEM(sv.piece)?"e":""}.`)}
  else{const I=posIdeas(m,ctx);if(I.length){out.push(pick(seed,I[0].pres));const tp=tipOf(I[0]);if(tp)out.push(tp)}else{const q=played?gn(quietPhrase(m,played,ply)):"";out.push(q||quietIdea(m,seed,respL))}}
  if((ph||played&&played.recap)&&!myMate&&played&&played.captured){const I=posIdeas(m,ctx).filter(x=>["isoOpp","dblOpp","pairWin","passed","simplify"].includes(x.k));if(I.length)out.push(pick(seed>>>4,I[0].pres))}
  if(!myMate&&played&&!played.check&&!played.mate){const T1=threatsOf(m.fenAfter,me),T0=T1&&(T1.mate||T1.win)?threatsOf(m.fenBefore,me):null;let said=false;
    if(T1&&T1.mate&&!(T0&&T0.mate)){out.push(pick(seed>>>6,[`La menace : ${T1.mate}, et c'est mat.`,`Attention à la menace ${T1.mate}, échec et mat.`,`Il menace maintenant ${T1.mate}, avec mat.`]));said=true}
    if(!said){const O0=threatsOf(m.fenBefore,opp(me));if(O0&&O0.mate){const O1=threatsOf(m.fenAfter,opp(me));if(!(O1&&O1.mate)){out.push(pick(seed>>>6,[`Surtout, il pare la menace de mat ${O0.mate}.`,`Ce coup pare aussi la menace de mat ${O0.mate}.`]));said=true}}}
    if(!said&&T1&&T1.win&&T1.win.gain>=3&&T0&&T1.win.from===m.to&&!(T0.win&&T0.win.sq===T1.win.sq)&&!played.threat&&!played.fork&&!played.disc&&!played.trap)out.push(`Il menace ${T1.win.san}, qui gagnerait ${PUN[T1.win.piece]}.`)}
  if(cls==="great"&&before&&before.secondCp!=null&&before.mate==null){const sc=me==="w"?before.secondCp:-before.secondCp,st=standing(sc),d=Math.abs((cpB||0)-sc);
    if(d>=150&&st!==standing(cpB||0))out.push(pick(seed>>>5,[`Il fallait le trouver : tout autre coup menait à ${st}.`,`Le seul coup qui tient : la meilleure alternative ne laissait ${que(st)}.`,`Coup unique : sans lui, ${sideOf(me)} se retrouvaient avec ${st}.`]))}
  if(!myMate&&r&&nx&&nph&&(cls==="best"||cls==="great"||cls==="excellent"))out.push(pick(seed,[`L'idée : après ${r.san}, ${nx.san} ${nph}.`,`La suite logique est ${r.san} ${nx.san}, qui ${nph}.`,`Si l'adversaire joue ${r.san}, alors ${nx.san} ${nph}.`]));
  if(best&&cls!=="best"&&cls!=="great"){let f=factPhrase(best,true);if(!f){const bi=bestIdea();if(bi)f=bi.imp}if(!f)f=bestFollow();const bl=f?"":bestLine();
    const ev=!f&&before&&after&&before.mate==null&&after.mate==null&&evTxt(before)!==evTxt(after)?` (${evTxt(before)} au lieu de ${evTxt(after)})`:"";
    const t=bl?pick(seed>>>2,[`${best.san} était un peu plus précis : ${bl}.`,`Le moteur préférait ${best.san} : ${bl}.`]):pick(seed>>>2,[`${best.san} était un peu plus précis${f?` : il ${f}`:ev}.`,`Le moteur préférait ${best.san}${f?`, qui ${f}`:ev}.`]);out.push(f||bl?t:gn(t))}
  if(!out.filter(Boolean).length&&oppMate)out.push(gn(`${cap(sideOf(me))} ne peuvent plus éviter le mat (${evTxt(after)}).`));
  if(!out.filter(Boolean).length&&cpA!=null&&!myMate){const st=standing(cpA);
    out.push(gn(Math.abs(cpA)<50?`La position reste équilibrée (${evTxt(after)}).`:cpA>0?`${cap(sideOf(me))} gardent ${st} (${evTxt(after)}).`:`${cap(sideOf(me))} restent avec ${st} (${evTxt(after)}).`))}
  return out.filter(Boolean);
}

function mobAt(fen,sq){const B=fenBoard(fen),i=sqI(sq);return B[i]?targetsFrom(B,i).filter(j=>!B[j]||B[j].c!==B[i].c).length:0}
function quietIdea(m,seed,respL){
  const out=[],B0=fenBoard(m.fenBefore),B1=fenBoard(m.fenAfter);
  if(m.piece!=="p"&&m.piece!=="k"){const a=mobAt(m.fenBefore,m.from),b=mobAt(m.fenAfter,m.to);
    if(b-a>=3)out.push(pick(seed,[`${PCAP[m.piece]} est bien plus ${FEM(m.piece)?"active":"actif"} en ${m.to} : ${b} cases contrôlées au lieu de ${a}.`,`${PCAP[m.piece]} trouve une meilleure case : en ${m.to}, ${FEM(m.piece)?"elle":"il"} rayonne sur ${b} cases (contre ${a} avant).`]))}
  if(!out.length){for(let i=0;i<64;i++){const p=B1[i];if(!p||p.c!==m.color||!"brq".includes(p.t)||iSq(i)===m.to)continue;
    const q=B0[i];if(!q||q.t!==p.t||q.c!==p.c)continue;const g=mobAt(m.fenAfter,iSq(i))-mobAt(m.fenBefore,iSq(i));
    if(g>=3){out.push(`Ce coup ouvre le jeu ${PDE[p.t]} en ${iSq(i)}, qui gagne ${g} cases.`);break}}}
  if(!out.length){const t=attacksOf(m.fenAfter,m.to).filter(x=>x.piece!=="p"&&x.piece!=="k").sort((a,b)=>VAL[b.piece]-VAL[a.piece])[0];
    if(t)out.push(`${m.san} met la pression sur ${PART[t.piece]} en ${t.sq}.`)}
  if(!out.length&&m.piece==="p"){const r=+m.to[1];if(m.color==="w"?r>=5:r<=4)out.push(gn(pick(seed,["Ce pion gagne de l'espace et gêne les pièces adverses.","Une avancée qui prend de l'espace."])))}
  return out[0]||""}

function xArrows(m,info,before,after,ply,prevTo){try{
  const out=[],add=(a,b)=>{if(a&&b&&a!==b&&out.length<3&&!out.some(x=>x[0]===a&&x[1]===b))out.push([a,b])};
  const safe=f=>{if(f.piece==="k")return true;const re=minAttacker(f.after,f.to,opp(f.color));return !re||(VAL[re.piece]>=VAL[f.piece]&&defended(f.after,f.to))};
  const deep=f=>!!f&&(!!f.fork||!!f.pin||!!f.skewer||!!f.disc||!!(f.threat&&safe(f)));
  const tgt=f=>{if(!f)return;if(f.fork)f.fork.forEach(t=>add(f.to,t.sq));else if(f.pin)add(f.to,f.pin.behind.sq);else if(f.skewer){add(f.to,f.skewer.front.sq);add(f.skewer.front.sq,f.skewer.behind.sq)}else if(f.threat&&safe(f))add(f.to,f.threat.sq);if(f.disc)add(f.disc.bySq,f.disc.sq)};
  const cls=info.cls,played=moveFacts(m.fenBefore,m.uci,prevTo);
  if(cls==="book"||cls==="forced")return out;
  const pvA=after&&after.pv&&after.pv.length?after.pv:after&&after.bestUci?[after.bestUci]:[];
  const respL=lineMoves(m.fenAfter,pvA,3),r=respL[0];
  if(BAD_CLS.includes(cls)){if(r){const rf=moveFacts(m.fenAfter,r.uci,m.to),mated=after&&after.mate!=null&&after.mate!==0&&(after.mate>0)!==(m.color==="w");
    if(!mated&&deep(rf)){add(r.from,r.to);tgt(rf)}}return out}
  if(!played||played.mate)return out;
  if(deep(played))tgt(played);
  if(!out.length&&!played.captured){const sv=savedPieces(m.fenBefore,m.fenAfter,m).filter(h=>h.sq!==m.from);const B=fenBoard(m.fenAfter);
    if(sv.length&&targetsFrom(B,sqI(m.to)).includes(sqI(sv[0].sq)))add(m.to,sv[0].sq)}
  return out}catch(e){return[]}}

const PFEM=t=>t==="r"||t==="q";
const PIL=(t,f,m)=>PFEM(t)?f:m;
const relR=(c,i)=>c==="w"?i>>3:7-(i>>3);
const fileL=f=>FILES[f];
function pfeat(fen){return xcache("p"+fen,()=>{
  const B=fenBoard(fen),F={B,K:{w:-1,b:-1},pf:{w:[0,0,0,0,0,0,0,0],b:[0,0,0,0,0,0,0,0]},pawns:{w:[],b:[]},n:{w:{},b:{}},cast:fen.split(" ")[2]||"-"};
  for(let i=0;i<64;i++){const p=B[i];if(!p)continue;F.n[p.c][p.t]=(F.n[p.c][p.t]||0)+1;if(p.t==="k")F.K[p.c]=i;if(p.t==="p"){F.pf[p.c][i%8]++;F.pawns[p.c].push(i)}}
  return F})}
const pcnt=(F,c,t)=>F.n[c][t]||0;
const nonPawn=(F,c)=>pcnt(F,c,"n")*3+pcnt(F,c,"b")*3+pcnt(F,c,"r")*5+pcnt(F,c,"q")*9;
const queensOn=F=>pcnt(F,"w","q")>0&&pcnt(F,"b","q")>0;
const endgame=F=>nonPawn(F,"w")+nonPawn(F,"b")<=26;
function isPassed(F,i,c){const f=i%8,r=i>>3,o=opp(c);
  for(const j of F.pawns[o]){const g=j%8,s=j>>3;if(Math.abs(g-f)<=1&&(c==="w"?s>r:s<r))return false}return true}
function passedSet(F,c){return F.pawns[c].filter(i=>isPassed(F,i,c))}
function isolatedFiles(F,c){const out=[];for(let f=0;f<8;f++)if(F.pf[c][f]&&!(f>0&&F.pf[c][f-1])&&!(f<7&&F.pf[c][f+1]))out.push(f);return out}
function doubledFiles(F,c){const out=[];for(let f=0;f<8;f++)if(F.pf[c][f]>=2)out.push(f);return out}
function pawnCanHit(F,i,by){const f=i%8,r=i>>3;
  for(const j of F.pawns[by]){const g=j%8,s=j>>3;if(Math.abs(g-f)===1&&(by==="w"?s<r:s>r))return true}return false}
function pawnGuards(F,i,c){const f=i%8,r=i>>3,d=c==="w"?-1:1;
  for(const df of[-1,1]){const g=f+df,s=r+d;if(g<0||g>7||s<0||s>7)continue;const q=F.B[s*8+g];if(q&&q.c===c&&q.t==="p")return true}return false}
function isOutpost(F,i,c){const rr=relR(c,i),f=i%8;return rr>=3&&rr<=5&&f>=1&&f<=6&&pawnGuards(F,i,c)&&!pawnCanHit(F,i,opp(c))}
function mob(F,i){const p=F.B[i];return p?targetsFrom(F.B,i).filter(j=>!F.B[j]||F.B[j].c!==p.c).length:0}
function castled(F,c){const k=F.K[c];if(k<0||relR(c,k)!==0)return false;const f=k%8;return f>=6||f<=2}
function hasRights(F,c){return c==="w"?/[KQ]/.test(F.cast):/[kq]/.test(F.cast)}
function shield(F,c){const k=F.K[c];if(k<0)return 0;const kf=k%8,kr=k>>3,d=c==="w"?1:-1;let n=0;
  for(let f=Math.max(0,kf-1);f<=Math.min(7,kf+1);f++)for(const s of[1,2]){const r=kr+d*s;if(r<0||r>7)continue;const q=F.B[r*8+f];if(q&&q.c===c&&q.t==="p"){n++;break}}return n}
function undeveloped(F,c){const r=c==="w"?0:7,out=[];
  for(const [f,t] of [[1,"n"],[6,"n"],[2,"b"],[5,"b"]]){const q=F.B[r*8+f];if(q&&q.c===c&&q.t===t)out.push({t,sq:iSq(r*8+f)})}return out}
function rookFile(F,f,c){const mine=F.pf[c][f],th=F.pf[opp(c)][f];return !mine&&!th?"open":!mine?"semi":null}
function rooksLinked(F,c){const R=[];for(let i=0;i<64;i++){const p=F.B[i];if(p&&p.c===c&&p.t==="r")R.push(i)}
  if(R.length<2)return null;const [a,b]=R;
  if((a>>3)===(b>>3)){for(let j=Math.min(a,b)+1;j<Math.max(a,b);j++)if(F.B[j])return null;return "rank"}
  if(a%8===b%8){for(let j=Math.min(a,b)+8;j<Math.max(a,b);j+=8)if(F.B[j])return null;return "file"}
  return null}
function firstPawnOnFile(F,f,c,by){const d=c==="w"?1:-1;let r=c==="w"?0:7;for(let k=0;k<8;k++,r+=d){const q=F.B[r*8+f];if(q&&q.t==="p"&&q.c===by)return iSq(r*8+f)}return null}
function centerDist(i){const f=i%8,r=i>>3;return Math.max(Math.abs(f-3.5),Math.abs(r-3.5))}
function kDist(a,b){return Math.max(Math.abs(a%8-b%8),Math.abs((a>>3)-(b>>3)))}
function pawnTargets(i,c){const f=i%8,r=(i>>3)+(c==="w"?1:-1),out=[];if(r<0||r>7)return out;for(const g of[f-1,f+1])if(g>=0&&g<8)out.push(r*8+g);return out}
function holes(F,c){const out=new Set();for(let i=0;i<64;i++){const rr=relR(c,i),f=i%8;if(rr<2||rr>3||f<2||f>5)continue;
  const q=F.B[i];if(q&&q.c===c&&q.t==="p")continue;if(!pawnCanHitFrom(F,i,c))out.add(i)}return out}
function pawnCanHitFrom(F,i,c){const f=i%8,r=i>>3;for(const j of F.pawns[c]){const g=j%8,s=j>>3;if(Math.abs(g-f)===1&&(c==="w"?s<r:s>r))return true}return false}
function lvl(color){const g=typeof S!=="undefined"&&S.game,p=g?(color==="w"?g.white:g.black):null,r=p?+p.rating:0;return !r?1:r<1000?0:r<1900?1:2}
function sdn(c){return c==="w"?"les Blancs":"les Noirs"}

function posIdeas(m,ctx){ctx=ctx||{};return xcache("pi"+m.fenBefore+m.uci+JSON.stringify(ctx),()=>posIdeasNow(m,ctx))}
function posIdeasNow(m,ctx){
  const c=m.color,o=opp(c),F0=pfeat(m.fenBefore),F1=pfeat(m.fenAfter),to=sqI(m.to),from=sqI(m.from),t=m.promotion||m.piece,ply=ctx.ply||99,L=ctx.lvl??1,out=[];
  const add=(k,w,pres,imp,tip)=>out.push({k,w,pres,imp,tip});
  const castle=m.piece==="k"&&Math.abs(to%8-from%8)===2;
  if(castle){const long=to%8===2;
    add("castle",9,long?["Le grand roque met le roi à l'abri et amène la tour au centre, sur la colonne d.","Grand roque : le roi part à l'abri et la tour rejoint directement la colonne d."]:["Le roque met le roi à l'abri et fait entrer la tour dans le jeu.","Le roi se met en sécurité, et la tour se rapproche du centre."],long?"mettait le roi à l'abri par le grand roque":"mettait le roi à l'abri en roquant",
      L===0?"Roquer tôt protège le roi et relie les tours : c'est une priorité de l'ouverture.":null);return out}
  const P=PCAP[t],Pl=PART[t];
  if((m.piece==="n"||m.piece==="b")&&relR(c,from)===0&&ply<=30){const left=undeveloped(F1,c),rdy=!castled(F1,c)&&hasRights(F1,c)&&canCastleSoon(F1,c)&&!canCastleSoon(F0,c);
    const ce=centerDist(to)<=1.5;
    add("dev",6,[rdy?`${P} se développe, et le roque devient possible.`:`${P} sort et se développe${ce?" vers le centre":""}.`,rdy?`${m.san} développe ${Pl} et prépare le roque.`:`${m.san} met ${Pl} en jeu${ce?", tourné vers le centre":""}.`],
      rdy?`développait ${Pl} et préparait le roque`:`développait ${Pl}`,
      L===0&&left.length?`Il reste encore ${left.length===1?(left[0].t==="n"?"un cavalier":"un fou"):NUM[left.length]+" pièces mineures"} à sortir avant de lancer des attaques.`:null)}
  if(m.piece==="p"&&!m.captured&&ply<=20&&[27,28,35,36].includes(to)){const ct=pawnTargets(to,c).map(iSq);
    add("center",5,[`Le pion prend sa place au centre et contrôle ${ct.join(" et ")}.`,`${m.san} occupe le centre : ce pion contrôle ${ct.join(" et ")} et gagne de l'espace.`],"occupait le centre",
      L===0?"Occuper le centre avec les pions donne de la place aux pièces.":null)}
  if(m.piece==="r"){const ft=rookFile(F1,to%8,c),fb=rookFile(F0,from%8,c);
    if(ft==="open"&&fb!=="open"&&to%8!==from%8)add("open",6,[`La tour prend la colonne ouverte ${fileL(to%8)}, d'où elle pourra entrer dans le camp adverse.`,`${m.san} : la tour s'empare de la colonne ${fileL(to%8)}, libre de tout pion.`],`prenait la colonne ouverte ${fileL(to%8)}`,
      L===0?"Une colonne ouverte est une autoroute pour les tours.":null);
    else if(ft==="semi"&&!fb&&to%8!==from%8){const tg=firstPawnOnFile(F1,to%8,c,o);add("semi",5,[`La tour se place sur la colonne semi-ouverte ${fileL(to%8)}${tg?` et met la pression sur le pion ${tg}`:""}.`,`${m.san} vise le pion ${tg||fileL(to%8)} par la colonne ${fileL(to%8)}, où les ${c==="w"?"Blancs":"Noirs"} n'ont plus de pion.`],`mettait la tour sur la colonne semi-ouverte ${fileL(to%8)}`)}
    const tr=relR(c,to);if(tr===6&&relR(c,from)!==6){const kk=F1.K[o],pw=F1.pawns[o].filter(i=>relR(c,i)===6).length;
      if(pw>=1||kk>=0&&relR(c,kk)===7)add("seventh",7,[`La tour s'installe en ${c==="w"?"7e":"2e"} rangée, où elle attaque les pions${kk>=0&&relR(c,kk)===7?" et enferme le roi":""}.`,`Tour en ${c==="w"?"7e":"2e"} rangée : elle prend les pions adverses à revers.`],`installait la tour en ${c==="w"?"7e":"2e"} rangée`)}}
  if((m.piece==="r"||m.piece==="q")&&!m.captured){const f=to%8,ft=rookFile(F1,f,c);if(ft){let n=0;for(let r=0;r<8;r++){const q=F1.B[r*8+f];if(q&&q.c===c&&(q.t==="r"||q.t==="q"))n++}
    if(n>=2&&(m.piece==="r"||pcnt(F1,c,"r")))add("double",5,[`Les pièces lourdes se doublent sur la colonne ${fileL(f)} : leur force s'additionne.`,`${m.san} double sur la colonne ${fileL(f)}, qui devient très difficile à défendre.`],`doublait les pièces lourdes sur la colonne ${fileL(f)}`)}}
  if((m.piece==="n"||m.piece==="b")&&isOutpost(F1,to,c)&&!isOutpost(F0,from,c)){
    add("outpost",8,L===2?[`${P} s'installe sur l'avant-poste ${m.to}, hors de portée des pions adverses.`,`${m.san} : un avant-poste idéal, soutenu par un pion et inattaquable par les pions.`]:[`${P} s'installe en ${m.to}, une case forte : un pion ${PIL(t,"la","le")} protège et aucun pion adverse ne peut ${PIL(t,"la","le")} chasser.`,`${m.san} place ${Pl} sur une case idéale : protégé par un pion, impossible à déloger par un pion adverse.`],`installait ${Pl} sur la case forte ${m.to}`)}
  {const p0=new Set(passedSet(F0,c)),p1=passedSet(F1,c),nw=p1.filter(i=>!p0.has(i)&&!(m.piece==="p"&&i===to&&p0.has(from)));
    if(nw.length){const s=iSq(nw[0]);add("passed",8,[`${cap(sdn(c))} obtiennent un pion passé en ${s} : plus aucun pion adverse ne peut l'arrêter.`,`Le pion ${s} devient passé, un atout de plus en plus fort quand les pièces s'échangent.`],`créait un pion passé en ${s}`,
      L===0?"Un pion passé n'a plus de pion adverse devant lui ni sur les colonnes voisines : il faut le pousser.":null)}
    else if(m.piece==="p"&&p0.has(from)&&!m.promotion){const left=c==="w"?7-(to>>3):(to>>3);if(left<=4&&left>=2)add("push",6,[`Le pion passé avance : plus que ${NUM[left]} cases avant la promotion.`,`${m.san} pousse le pion passé, qui devient de plus en plus dangereux.`],"poussait le pion passé")}}
  if(m.captured){const i0=new Set(isolatedFiles(F0,o)),d0=new Set(doubledFiles(F0,o)),ni=isolatedFiles(F1,o).filter(f=>!i0.has(f)),nd=doubledFiles(F1,o).filter(f=>!d0.has(f));
    if(ni.length&&!isolatedFiles(F1,c).filter(f=>!isolatedFiles(F0,c).includes(f)).length){const s=firstPawnOnFile(F1,ni[0],c,o);if(s)add("isoOpp",5,[`Cette prise laisse un pion isolé en ${s} : aucun pion ne pourra plus le protéger.`,`Après cette prise, le pion ${s} se retrouve isolé, une faiblesse durable.`],`isolait le pion ${s}`)}
    if(nd.length)add("dblOpp",4,[`Les pions ${c==="w"?"noirs":"blancs"} sont maintenant doublés sur la colonne ${fileL(nd[0])}.`],`doublait les pions adverses`);
    if(m.captured==="b"&&pcnt(F0,o,"b")===2&&pcnt(F1,c,"b")===2&&m.piece!=="b")add("pairWin",5,[`${cap(sdn(c))} gardent la paire de fous, et ${sdn(o)} la perdent : un atout durable quand la position s'ouvre.`],"privait l'adversaire de la paire de fous");
    if(ctx.cpB!=null&&ctx.cpB>=250&&ctx.gain===0&&VAL[m.captured]>=3)add("simplify",5,[`Avec l'avantage, échanger les pièces rapproche d'une finale gagnante.`,`${cap(sdn(c))} simplifient : chaque échange rend leur avantage plus facile à convertir.`],"simplifiait la position avec l'avantage")}
  if(m.piece==="p"&&!m.captured){const tg=pawnTargets(to,c).filter(j=>{const q=F1.B[j];return q&&q.c===o&&q.t==="p"&&pawnGuards(F1,j,o)});
    if(tg.length)add("break",5,[`${m.san} attaque la chaîne de pions adverse en ${iSq(tg[0])} et cherche à ouvrir des lignes.`,`Une poussée qui s'attaque à la chaîne de pions adverse en ${iSq(tg[0])}.`],`attaquait la chaîne de pions en ${iSq(tg[0])}`)}
  if(m.piece==="p"&&castled(F0,c)&&!m.captured&&relR(c,from)===1&&relR(c,to)===2&&Math.abs(from%8-F0.K[c]%8)<=1&&shield(F0,c)===3&&pcnt(F1,o,"r")+pcnt(F1,o,"q")>0&&(endgame(F1)||!queensOn(F1)||ctx.backRank))
    add("luft",6,["Ce coup donne de l'air au roi : plus de risque de mat du couloir sur la dernière rangée.","Une case de fuite pour le roi, qui ne craint plus le mat du couloir."],"donnait de l'air au roi");
  if(m.piece==="p"&&!m.captured&&!m.promotion){const old=new Set(pawnTargets(from,c)),nw=pawnTargets(to,c).filter(j=>!old.has(j)&&!F1.B[j]&&!F1.pawns[c].some(k=>k!==to&&pawnTargets(k,c).includes(j)));let hit=null;
    for(let j=0;j<64&&!hit;j++){const q=F1.B[j];if(!q||q.c!==o||!"nb".includes(q.t))continue;const tg=targetsFrom(F1.B,j);const s=nw.find(x=>tg.includes(x));if(s!=null)hit={t:q.t,sq:iSq(s)}}
    if(hit)add("deny",5,[`${m.san} empêche le ${PNAME[hit.t]} adverse de venir en ${hit.sq}.`,`${m.san} enlève la case ${hit.sq} au ${PNAME[hit.t]} adverse.`],`empêchait le ${PNAME[hit.t]} adverse de venir en ${hit.sq}`,
      L===0?"Avant d'attaquer, il est souvent utile de retirer des cases aux pièces adverses.":null)}
  if(m.piece==="b"&&!m.captured){const mb=mob(F1,to);if(mb>=5&&[9,14,49,54].includes(to)&&relR(c,from)===0)add("fianchetto",4,[`Le fou prend place sur la grande diagonale, d'où il vise tout le camp adverse.`,`${m.san} : le fou s'installe en fianchetto, braqué sur la grande diagonale.`],"plaçait le fou sur la grande diagonale")}
  if(m.piece==="k"&&endgame(F1)&&!queensOn(F1)){const dc=centerDist(from)-centerDist(to);const pp=passedSet(F1,c).concat(passedSet(F1,o));const dp=pp.length?Math.min(...pp.map(i=>kDist(from,i)))-Math.min(...pp.map(i=>kDist(to,i))):0;
    if(dc>0||dp>0)add("kact",5,[dp>0?"En finale, le roi devient une pièce active : il se rapproche des pions passés.":"En finale, le roi devient une pièce forte : il se rapproche du centre.","Le roi entre dans le jeu, comme il faut le faire en finale.",dp>0?"Le roi marche vers les pions : en finale, c'est lui qui fait la différence.":"Le roi se centralise : en finale, il vaut presque une pièce de plus."],"activait le roi",
      L===0?"En finale, il n'y a plus de danger de mat : le roi doit aller au centre.":null)}
  if(m.piece==="r"&&to%8!==from%8){const f=to%8;for(const side of [c,o]){const pp=passedSet(F1,side).filter(i=>i%8===f);if(!pp.length)continue;const pi=pp[0],behind=side==="w"?(to>>3)<(pi>>3):(to>>3)>(pi>>3);
    let clear=true;for(let r=Math.min(to>>3,pi>>3)+1;r<Math.max(to>>3,pi>>3);r++)if(F1.B[r*8+f])clear=false;
    if(behind&&clear){add("behind",7,side===c?["La tour se place derrière le pion passé : plus il avance, plus elle devient active.","Une tour derrière son pion passé, c'est le bon placement : elle le pousse jusqu'à la promotion."]:["La tour se place derrière le pion passé adverse pour le freiner.","Bon placement : la tour surveille le pion passé adverse par derrière."],side===c?"plaçait la tour derrière le pion passé":"plaçait la tour derrière le pion passé adverse",L===0?"Les tours se placent derrière les pions passés, les siens comme ceux de l'adversaire.":null);break}}}
  if(m.piece==="k"&&nonPawn(F1,"w")+nonPawn(F1,"b")===0){const a=F1.K[c],b=F1.K[o];if(a>=0&&b>=0){const df=Math.abs(a%8-b%8),dr=Math.abs((a>>3)-(b>>3));
    if(df===0&&dr===2||dr===0&&df===2)add("opp",8,["Le roi prend l'opposition : le roi adverse doit céder du terrain.","Opposition ! Face à face avec une case entre eux, c'est l'adversaire qui doit reculer."],"prenait l'opposition",L<=1?"En finale de pions, avoir l'opposition décide souvent du résultat.":null);
    const sq=i=>{if(!isPassed(F1,i,o))return false;const pr=o==="w"?7:0,d=Math.abs(pr-(i>>3)),prom=pr*8+i%8;return kDist(a,prom)<=d};const sq0=i=>{const pr=o==="w"?7:0,d=Math.abs(pr-(i>>3)),prom=pr*8+i%8;return kDist(from,prom)<=d};
    const en=F1.pawns[o].filter(i=>isPassed(F1,i,o)&&sq(i)&&!sq0(i));if(en.length)add("square",8,[`Le roi entre dans le carré du pion ${iSq(en[0])} : il pourra le rattraper avant la promotion.`],"rattrapait le pion passé adverse",L<=1?"La règle du carré permet de savoir d'un coup d'œil si le roi rattrape un pion passé.":null)}}
  if(rooksLinked(F1,c)==="rank"&&!rooksLinked(F0,c)&&m.piece!=="r"&&relR(c,F1.K[c])===0)add("link",4,["Les deux tours sont maintenant reliées et se protègent.","Ce coup relie les tours : le développement est terminé."],"reliait les tours");
  if(m.piece!=="p"&&m.piece!=="k"&&!out.length){const a=mob(F0,from),b=mob(F1,to);
    if(b-a>=3)add("mob",4,[`${P} est bien plus ${PIL(t,"active","actif")} en ${m.to} : ${b} cases contrôlées au lieu de ${a}.`,`${P} trouve une meilleure case : en ${m.to}, ${PIL(t,"elle","il")} rayonne sur ${b} cases (contre ${a} avant).`],`activait ${Pl}`)}
  return out.sort((a,b)=>b.w-a.w)}
function canCastleSoon(F,c){const r=c==="w"?0:7,K=c==="w"?"K":"k",Q=c==="w"?"Q":"q";
  if(F.cast.includes(K)&&!F.B[r*8+5]&&!F.B[r*8+6])return true;
  if(F.cast.includes(Q)&&!F.B[r*8+1]&&!F.B[r*8+2]&&!F.B[r*8+3])return true;return false}

function posFaults(m,ctx){ctx=ctx||{};return xcache("pf"+m.fenBefore+m.uci+JSON.stringify(ctx),()=>posFaultsNow(m,ctx))}
function posFaultsNow(m,ctx){
  const c=m.color,o=opp(c),F0=pfeat(m.fenBefore),F1=pfeat(m.fenAfter),to=sqI(m.to),from=sqI(m.from),t=m.piece,ply=ctx.ply||99,L=ctx.lvl??1,out=[];
  const add=(k,w,txt,tip)=>out.push({k,w,txt,tip});
  const castle=t==="k"&&Math.abs(to%8-from%8)===2;if(castle)return out;
  const heavy=pcnt(F1,o,"q")+pcnt(F1,o,"r")>0;
  if(t==="p"&&castled(F0,c)&&!m.captured&&(queensOn(F1)||pcnt(F1,o,"q"))){const k=F0.K[c];
    if(Math.abs(from%8-k%8)<=1&&(shield(F1,c)<shield(F0,c)||relR(c,to)-relR(c,from)===2))
      add("shield",8,[`Ce coup de pion affaiblit l'abri du roi : les cases autour de lui deviennent plus faciles à attaquer.`,`Le pion ${fileL(from%8)} quitte la protection du roi, et le roque devient une cible.`],L===0?"Tant que la dame adverse est sur l'échiquier, mieux vaut laisser en place les pions devant le roi roqué.":null)}
  if(!castled(F1,c)&&hasRights(F0,c)&&!hasRights(F1,c)&&queensOn(F1)&&(t==="k"||t==="r"))
    add("rights",8,t==="k"?["Le roi bouge sans roquer : il perd le droit de roquer et risque de rester exposé au centre.","En déplaçant le roi, on renonce au roque pour toute la partie."]:["Ce coup de tour fait perdre le droit de roquer : le roi aura du mal à se mettre à l'abri."],
      L===0?"Le roi est plus en sécurité sur le côté, derrière ses pions, après le roque.":null);
  else if(ply>=18&&ctx.kingRisk&&!castled(F1,c)&&queensOn(F1)&&t!=="k"){const k=F1.K[c];if(k>=0&&relR(c,k)<=1&&[3,4].includes(k%8)&&(rookFile(F1,3,c)||rookFile(F1,4,c)))
    add("center",6,["Le roi est toujours au centre alors que des colonnes s'ouvrent : il fallait penser à sa sécurité.","Le roi reste au milieu, sur des lignes qui s'ouvrent : c'est risqué avec les dames encore là."],L===0?"Mieux vaut roquer dans les dix premiers coups.":null)}
  if(t==="q"&&ply<=14&&undeveloped(F0,c).length>=3)
    add("queen",6,["Sortir la dame si tôt lui fait perdre du temps : les pièces adverses vont la chasser en se développant.","La dame part seule à l'aventure alors que les pièces mineures dorment encore."],L===0?"En ouverture, sors d'abord les cavaliers et les fous, la dame ensuite.":null);
  if(t==="p"&&!m.captured&&ply<=16&&[0,1,6,7].includes(from%8)&&undeveloped(F0,c).length>=3&&!((from%8===1||from%8===6)&&relR(c,to)===2))
    add("flank",5,["Un coup de pion sur l'aile alors que les pièces ne sont pas encore sorties : le développement prend du retard.","Ce pion de bord ne participe pas à la bataille du centre, et les pièces attendent toujours."],L===0?"En ouverture, chaque coup doit servir à sortir une pièce ou à prendre le centre.":null);
  if(t==="n"&&[0,7].includes(to%8)&&![0,7].includes(from%8)&&!m.captured&&!endgame(F1)&&mob(F0,from)-mob(F1,to)>=2)
    add("rim",5,[`Un cavalier au bord contrôle peu de cases : ${mob(F1,to)} ici, contre ${mob(F0,from)} avant.`,`« Cavalier au bord, cavalier mort » : en ${m.to}, il n'a plus que ${mob(F1,to)} cases.`],null);
  if(t!=="p"&&t!=="k"&&!m.captured&&!ctx.saved){const a=mob(F0,from),b=mob(F1,to);if(a-b>=4&&b<=3)
    add("passive",4,[`${PCAP[t]} se replie sur une case passive : ${PIL(t,"elle","il")} ne contrôle plus ${b>1?"que "+b+" cases":"qu'une case"}.`,`${PCAP[t]} perd beaucoup d'activité en ${m.to} (${b} case${b>1?"s":""} au lieu de ${a}).`],null)}
  {const i0=new Set(isolatedFiles(F0,c)),d0=new Set(doubledFiles(F0,c)),ni=isolatedFiles(F1,c).filter(f=>!i0.has(f)),nd=doubledFiles(F1,c).filter(f=>!d0.has(f));
    if(nd.length&&m.captured)add("dbl",5,[`Cette prise double les pions sur la colonne ${fileL(nd[0])}, une faiblesse de structure.`],null);
    else if(ni.length&&(t==="p"||m.captured)){const s=firstPawnOnFile(F1,ni[0],c,c);if(s)add("iso",5,[`Le pion ${s} devient isolé : plus aucun pion ne pourra le protéger.`,`Ce coup laisse le pion ${s} isolé, une cible pour toute la partie.`],L===0?"Un pion isolé n'a plus de voisin pour le défendre : les pièces doivent s'en charger.":null)}}
  if(m.captured&&ctx.cpB!=null&&ctx.cpB<=-250&&!(ctx.gain>0)&&VAL[m.captured]>=3&&VAL[m.captured]===VAL[t])add("tradeBehind",5,["Échanger les pièces quand on est en retard rapproche d'une finale perdue : mieux vaut garder du jeu.","Avec moins de matériel, chaque échange facilite la tâche de l'adversaire."],L===0?"Quand on est en retard de matériel, on évite les échanges et on cherche des complications.":null);
  if(m.captured==="n"&&t==="b"&&pcnt(F0,c,"b")===2&&!(ctx.gain>0))add("pair",4,["Ce coup abandonne la paire de fous, qui aurait pu peser dans une position ouverte."],null);
  {const p0=new Set(passedSet(F0,o)),nw=passedSet(F1,o).filter(i=>!p0.has(i));if(nw.length)add("oppPassed",7,[`Ce coup donne un pion passé ${o==="w"?"aux Blancs":"aux Noirs"} en ${iSq(nw[0])}.`,`${cap(sdn(o))} obtiennent un pion passé en ${iSq(nw[0])}, un atout pour la suite.`],null)}
  if(t==="p"&&!m.captured){const F0x=pfeat(m.fenBefore);const cand=pawnTargets(from,c).filter(i=>{const rr=relR(c,i),f=i%8;return rr>=2&&rr<=3&&f>=2&&f<=5&&!F1.B[i]&&!pawnCanHitFrom(F1,i,c)});
    let best=null;for(const i of cand){for(let j=0;j<64;j++){const q=F1.B[j];if(q&&q.c===o&&q.t==="n"&&targetsFrom(F1.B,j).includes(i)){best=i;break}}if(best!=null)break}
    if(best!=null)add("hole",5,[`L'avance du pion laisse la case ${iSq(best)} sans protection de pion : le cavalier adverse peut s'y installer.`,`Ce pion ne couvre plus ${iSq(best)}, et le cavalier adverse peut venir s'y poster sans risque d'être chassé.`],null)}
  return out.sort((a,b)=>b.w-a.w)}
function tipSeen(k,color,ply){const g=typeof S!=="undefined"&&S.game;if(!g)return false;const L=lvl(color);
  for(let i=0;i<Math.min(ply-1,g.moves.length);i++){const m=g.moves[i];if(m.color!==color)continue;const c={ply:i+1,lvl:L};
    const I=posIdeas(m,c);if(I.length&&I[0].k===k&&I[0].tip)return true;const F=posFaults(m,c);if(F.length&&F[0].k===k&&F[0].tip)return true}return false}

const ANA_BOOKD=10,ANA_CHUNK=10,ANA_HELPT=25000;let ANA_POOL=null;
function anaKill(p){if(!p)return;for(const w of p.ws){try{w.stop();w.w.terminate()}catch(e){}w.waiters.splice(0).forEach(x=>x.j(new Error("moteur")))}p.ws=[];if(ANA_POOL===p)ANA_POOL=null}
async function analyseGame(){pageTop();document.querySelectorAll(".pscroll").forEach(e=>e.scrollTop=0);S.expl=null;
  const g=S.game,token=++S.anaToken,depth=+$("#depth").value;batchStop();anaKill(ANA_POOL);
  setLevel(g);rtGame();
  S.ana={evals:[],moves:[],done:false,depth};S.var=null;S.inVar=false;S.retry=null;stopAuto();
  S.replay=false;S.ply=0;S.noAnim=true;
  $("#anaBox").classList.remove("closing");$("#anaBox").style.height="";$("#anaBox").hidden=false;$("#startReview").disabled=true;
  $("#anaStatus").innerHTML='<span class="spin"></span>Chargement du moteur…';
  renderSummary();
  const ck=anaKey(g,depth),hit=anaLoad(ck)||(LIB.get(ck)||{}).evals;
  if(hit){S.ana.evals=hit;libSave(g,hit,depth);for(let i=1;i<g.fens.length;i++){const prev=S.ana.moves[i-2];S.ana.moves[i-1]=classify(g,S.ana.evals,i-1,prev&&prev.cls)}anaFinish(token);return}
  const N=g.fens.length,res=[];let done=0,pre=0,shown=0,fin=null,raf=0,X=0,v=0,last=0;const t0=performance.now(),allDone=new Promise(r=>fin=r);
  const step=i=>{S.ana.evals[i]=res[i];if(i>0){const prev=S.ana.moves[i-2];S.ana.moves[i-1]=classify(g,S.ana.evals,i-1,prev&&prev.cls)}shown=i+1};
  const frame=now=>{raf=0;if(token!==S.anaToken)return;const dt=last?Math.min(.1,(now-last)/1000):0;last=now;
    const el=(now-t0)/1000,rate=Math.max(.5,done/Math.max(.3,el)),gap=pre-1-X,buf=Math.max(1.5,rate*.5);
    const want=pre>=N?Math.max(rate,gap/.9,4):gap<=0?0:rate*Math.min(1.8,Math.max(.25,gap/buf));
    v+=(want-v)*(1-Math.exp(-dt/.22));X=Math.min(pre-1,X+Math.max(0,v)*dt);if(pre>=N&&gap<.02)X=pre-1;
    const before=shown;while(shown<=Math.floor(X+1e-6))step(shown);
    S.ana.gx=X;S.ana.gnext=res[Math.floor(X)+1]||null;
    if(shown!==before){$("#anaStatus").innerHTML=`<span class="spin"></span>Analyse du coup ${Math.max(0,shown-1)} sur ${N-1}…`;
      if(S.replay){S.ply=shown-1;S.animMs=110;renderBoard();renderPlayers()}
      if(S.ply<shown)renderEvalBar();
      renderSummary()}
    renderGraphs();
    if(shown>=N&&X>=N-1){S.ana.gx=null;S.ana.gnext=null;fin();return}
    raf=requestAnimationFrame(frame)};
  const r=await Promise.race([allDone.then(()=>"ok"),anaRun(g,depth,{alive:()=>token===S.anaToken,
    onRes:(i,ev)=>{res[i]=ev;done++;while(pre<N&&res[pre])pre++;if(!raf&&pre>0)raf=requestAnimationFrame(frame)},
    onProgress:pc=>{$("#anaStatus").innerHTML=`<span class="spin"></span>Chargement du moteur d'analyse… ${Math.floor(pc*100)}\u00a0%`}}).then(x=>x==="ok"?allDone.then(()=>"ok"):x)]);
  if(r!=="ok"){cancelAnimationFrame(raf);raf=0}
  if(token!==S.anaToken)return;
  if(r==="nostart"){$("#anaStatus").textContent="Le moteur n'a pas pu démarrer dans ce navigateur.";$("#anaStatus").className="status err";return}
  if(r==="fail"){$("#anaStatus").innerHTML='Le moteur ne répond plus. <button class="linkbtn" id="anaRetry">Relancer l\'analyse</button>';$("#anaStatus").className="status err";$("#anaRetry").onclick=()=>{$("#anaStatus").className="status";analyseGame()};return}
  anaSave(ck,S.ana.evals);libSave(g,S.ana.evals,depth);anaFinish(token);
}

async function anaRun(g,depth,o){
  let eng;try{eng=await startEngine()}catch(e){return "nostart"}
  eng.stop();
  if(!o.alive())return "dead";
  const N=g.fens.length,chunks=[];for(let a=0;a<N;a+=ANA_CHUNK)chunks.push([a,Math.min(N,a+ANA_CHUNK)]);
  const touch=matchMedia("(pointer:coarse)").matches,mem=navigator.deviceMemory||8,K=Math.max(1,Math.min(touch||mem<=4?2:4,(navigator.hardwareConcurrency||2)-1,chunks.length));
  const pool=ANA_POOL={ws:[]};
  let next=0,left=N,fail=false,fin=null;const allDone=new Promise(r=>fin=r);
  const live=()=>o.alive()&&ANA_POOL===pool;
  const run=async w=>{while(!fail&&next<chunks.length&&live()){const [a,b]=chunks[next++];w.fresh=true;let gen=w.gen,redo=0;
    for(let i=a;i<b;i++){if(w.gen!==gen){gen=w.gen;w.fresh=true;if(++redo>2){fail=true;return}i=a}const fen=g.fens[i];let ev=terminalEval(fen)||(isRepetition(g.fens.slice(0,i+1))?{cp:0,mate:null,lines:[],pv:[]}:null);const pos=histPos(g,i);
      if(!ev){const r=await w.analyse(fen,i<g.bookUntil?Math.min(depth,ANA_BOOKD):depth,1,false,null,pos);if(!live())return;if(!r){fail=true;return}ev=toEv(fen,r);
        const m=g.moves[i];
        if(m&&ev.secondWp==null&&ev.bestUci===m.uci&&m.legal>1&&i>=g.bookUntil){const x=wpMover(ev,m.color);
          if(x>=0.4&&x<0.97){const r2=await w.analyse(fen,depth,2,false,null,pos);if(!live())return;if(r2)ev=toEv(fen,r2)}}}
      if(w.gen!==gen){i--;continue}o.onRes(i,ev);if(--left===0)fin()}}};
  let started=0,failRes=null,usedMain=false;const failed=new Promise(r=>failRes=r);
  const join=w=>{started++;if(w===eng&&eng.mt){eng.send("setoption name Threads value 1");usedMain=true}run(w).then(()=>{if(fail||!live())failRes()})};
  const spawn=async()=>{const w=new Engine(true);pool.ws.push(w);
    w.onProgress=pc=>{if(!started&&live()&&o.onProgress)o.onProgress(pc)};
    try{await w.init()}catch(e){return}if(live()&&pool.ws.includes(w))join(w)};
  const fb=setTimeout(()=>{if(!started&&live())join(eng)},ANA_HELPT);
  (async()=>{await spawn();await Promise.all(Array.from({length:K-1},spawn));if(!started&&live()){clearTimeout(fb);join(eng)}})();
  const r=await Promise.race([allDone.then(()=>"ok"),failed.then(()=>live()?"fail":"dead")]);clearTimeout(fb);anaKill(pool);
  if(usedMain){eng.stop();eng.send("setoption name Threads value "+eng.threads);eng.fresh=true}
  return r}
function anaFinish(token){
  anaSoftFallback();S.ana.done=true;S.animMs=0;
  if(S.replay){S.replay=false;S.ply=0;S.noAnim=true}
  $("#startReview").disabled=false;gnavSync(ALLV.find(v=>!$("#"+v).hidden));
  renderAll();
  const box=$("#anaBox");box.style.height=box.offsetHeight+"px";box.offsetHeight;box.classList.add("closing");box.style.height="0px";
  setTimeout(()=>{if(token===S.anaToken&&S.ana&&S.ana.done){box.hidden=true}box.classList.remove("closing");box.style.height=""},380);
}
function anaSoftFallback(){const g=S.game;let ch=false;
  for(const c of ["w","b"]){const p=c==="w"?g.white:g.black;if(+p.rating>0)continue;const r=perfRating(stats(c).acc,null,(c==="w"?g.black:g.white).rating);if(r==null)continue;BSOFT[c]=bsoft(r);if(BSOFT[c]>0)ch=true}
  if(ch)for(let i=1;i<g.fens.length;i++){const prev=S.ana.moves[i-2];S.ana.moves[i-1]=classify(g,S.ana.evals,i-1,prev&&prev.cls)}}
function histPos(g,i){let a=i;while(a>0&&+g.fens[a].split(" ")[4]>0)a--;if(a===i)return null;
  return "fen "+g.fens[a]+" moves "+g.moves.slice(a,i).map(m=>m.uci).join(" ")}
function anaKey(g,depth){let h=2166136261;const t=g.fens.join("|");for(let i=0;i<t.length;i++){h^=t.charCodeAt(i);h=Math.imul(h,16777619)}return "ana:4:"+S.opt.engine+":"+depth+":"+g.fens.length+":"+(h>>>0).toString(36)}
function anaIdx(){try{return JSON.parse(store.get("anaidx")||"[]")}catch(e){return[]}}
function anaLoad(k){try{const v=JSON.parse(store.get(k)||"null");if(!Array.isArray(v))return null;store.set("anaidx",JSON.stringify(anaIdx().filter(x=>x!==k).concat(k)));return v}catch(e){return null}}
function anaSave(k,evals){let idx=anaIdx().filter(x=>x!==k);const v=JSON.stringify(evals);
  for(let n=0;n<40;n++){while(idx.length>=30){try{localStorage.removeItem(idx.shift())}catch(e){}}try{localStorage.setItem(k,v);localStorage.setItem("anaidx",JSON.stringify(idx.concat(k)));return}catch(e){if(!idx.length)return;try{localStorage.removeItem(idx.shift())}catch(x){}}}}

function stats(color){
  const a=S.ana,g=S.game,counts={};ORDER.forEach(k=>counts[k]=0);
  const accs=[];
  a.moves.forEach((mv,i)=>{if(!mv||g.moves[i].color!==color)return;const k=mv.cls==="forced"?"best":mv.cls;counts[k]++;
    accs.push(mv.cls==="book"||mv.cls==="forced"?100:moveAcc(mv.accLoss))});
  return {counts,acc:gameAcc(accs)};
}

const BOT_SVG=`<svg class="botic" viewBox="0 0 24 24" aria-hidden="true" style="overflow:visible"><path style="fill:none;stroke:currentColor;stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round" d="M7.5 8H16.5A3 3 0 0 1 19.5 11V17A3 3 0 0 1 16.5 20H7.5A3 3 0 0 1 4.5 17V11A3 3 0 0 1 7.5 8zM12 8V5M9.5 13v1.5M14.5 13v1.5M2.5 12.5v3M21.5 12.5v3"/><circle cx="12" cy="4" r="1.75" style="fill:currentColor;stroke:none"/></svg>`;
const AV_PAWN=`<svg class="avpawn" viewBox="2.6 3.12 18.8 18.8" aria-hidden="true"><path d="${SI_PAWN_D}"/></svg>`;
function avLetter(p){return p.bot?BOT_SVG:AV_PAWN}
function avatarHtml(p,c,win){return `<div class="pav ${c}${win?" win":""}${p.bot?" bot":""}">${avLetter(p)}${avImg(profOf(p))}</div>`}
function pnHtml(p){const d=profOf(p);return `<span class="pn"${profTip(p,d)}><span class="pnn">${esc(p.name)}</span>${d?flagHtml(d.cc):""}</span>`}
function renderSummary(){
  const g=S.game,a=S.ana;if(!g)return;
  const done=a&&a.done,sw=a?stats("w"):null,sb=a?stats("b"):null;
  const res=g.result,ww=res==="1-0",bw=res==="0-1";
  const box=(v,c)=>`<span class="nbox ${c}">${v}</span>`;
  $("#accBox").innerHTML=
    `<span class="lab"></span>${pnHtml(g.white)}${pnHtml(g.black)}`+
    `<span class="lab">Joueurs</span>${avatarHtml(g.white,"w",ww)}${avatarHtml(g.black,"b",bw)}`+
    `<span class="lab">Précision</span>${box(sw&&sw.acc!=null?dec1(sw.acc):"–","w")}${box(sb&&sb.acc!=null?dec1(sb.acc):"–","b")}`;
  const keys=ORDER;
  $("#counts").innerHTML=keys.map(k=>{const w=sw?sw.counts[k]:"–",b=sb?sb.counts[k]:"–";
    const go=(c,n)=>n>0?` data-k="${k}"${c?` data-c="${c}"`:""}`:"";const any=(sw?sw.counts[k]:0)+(sb?sb.counts[k]:0);
    return `<tr><td class="lab">${CLS[k].fr}</td><td class="n" style="color:${CLS[k].hex}"><span class="hit"${go("w",sw&&sw.counts[k])}>${w}</span></td><td class="ic"><span class="hit"${go("",any)}>${icon(k)}</span></td><td class="n" style="color:${CLS[k].hex}"><span class="hit"${go("b",sb&&sb.counts[k])}>${b}</span></td></tr>`}).join("");
  renderReport(sw,sb);renderSumCoach(sw,sb);
  $("#startReview").disabled=!done;
}
function firstOfClass(k,c){const a=S.ana,g=S.game;if(!a)return -1;
  return a.moves.findIndex((mv,i)=>mv&&(mv.cls==="forced"?"best":mv.cls)===k&&(!c||g.moves[i].color===c))}
function moveNo(i){return Math.floor(i/2)+1+(i%2?"…":".")}
const KEY_CLS=["brilliant","great","inaccuracy","mistake","miss","blunder"];
const BAD_CLS=["inaccuracy","mistake","miss","blunder"];
function coachKeys(){const a=S.ana,g=S.game;if(!a)return[];const out=[];
  if(g.bookUntil>0&&a.moves[g.bookUntil-1])out.push(g.bookUntil-1);
  a.moves.forEach((mv,i)=>{if(mv&&KEY_CLS.includes(mv.cls))out.push(i)});return [...new Set(out)].sort((x,y)=>x-y)}
function listCls(j){const a=S.ana,g=S.game,mv=a&&a.moves[j];if(!mv)return null;
  if(KEY_CLS.includes(mv.cls))return mv.cls;
  if(mv.cls==="book"&&j===g.bookUntil-1)return "book";
  const prev=j>0&&a.moves[j-1];
  if(mv.cls==="best"&&prev&&["mistake","blunder","miss"].includes(prev.cls))return "best";
  return null}
function renderGraphs(){for(const id of ["#graph1","#graph2"])drawGraph($(id))}
function drawGraph(svg){
  const g=S.game,a=S.ana;if(!g)return;
  const N=g.fens.length-1||1,W=600,H=120,pad=4;
  if(!svg.querySelector(".gd")){const id="gc-"+svg.id;
    svg.innerHTML=`<defs><clipPath id="${id}"><rect class="gcr" x="0" y="0" height="${H}" width="0"/></clipPath></defs><rect width="${W}" height="${H}" fill="#403d39"/><g class="gd" clip-path="url(#${id})"></g><line x1="0" x2="${W}" y1="${H/2}" y2="${H/2}" stroke="#8b8987" stroke-width="1" vector-effect="non-scaling-stroke" opacity=".7"/><g class="go"></g>`}
  const yOf=e=>{const w=e.mate!=null?(e.cp>0?1:0):wpWhite(e.cp);return H-(w*(H-2*pad)+pad)};
  const ys=[];if(a)for(let i=0;i<a.evals.length;i++){const e=a.evals[i];if(!e)break;ys.push(yOf(e))}
  const gx=a&&!a.done&&a.gx!=null?a.gx:null;let s="";
  if(ys.length){const pts=ys.map((y,i)=>[i/N*W,y]);
    if(gx!=null&&a.gnext&&gx>ys.length-1){const f=gx-(ys.length-1),y0=ys[ys.length-1],y1=yOf(a.gnext);pts.push([gx/N*W,y0+(y1-y0)*f])}
    let d=`M0 ${H} L0 ${ys[0].toFixed(2)} `;pts.forEach(([x,y])=>d+=`L${x.toFixed(2)} ${y.toFixed(2)} `);d+=`L${pts[pts.length-1][0].toFixed(2)} ${H} Z`;
    s+=`<path d="${d}" fill="#fff"/>`;
  }
  const sx=svg.getBoundingClientRect().width/W||1,sy=svg.getBoundingClientRect().height/H||1;
  const rx=4/sx,ry=4/sy;
  if(a)for(const i of coachKeys()){if(ys[i+1]==null)continue;const k=a.moves[i].cls;
    const q=gx==null?1:Math.max(0,Math.min(1,(gx-(i+1))/1.4)),e=1-Math.pow(1-q,3),z=.35+.65*e;
    s+=`<ellipse cx="${((i+1)/N*W).toFixed(1)}" cy="${ys[i+1].toFixed(1)}" rx="${(rx*z).toFixed(2)}" ry="${(ry*z).toFixed(2)}" fill="${CLS[k].hex}"${q<1?` opacity="${e.toFixed(3)}"`:""}/>`}
  svg.querySelector(".gd").innerHTML=s;
  let o="";const P=navPly(),cx=(P/N*W).toFixed(1);
  if(S.mode==="game"&&!$("#vSummary").contains(svg)&&P>0){const k=a&&a.moves[P-1]&&listCls(P-1);
    o+=`<line x1="${cx}" x2="${cx}" y1="0" y2="${H}" stroke="${k?CLS[k].hex:"#d3d2d1"}" stroke-width="2" vector-effect="non-scaling-stroke"/>`}
  svg.querySelector(".go").innerHTML=o;
  const cr=svg.querySelector(".gcr");cr.setAttribute("width",W+10);cr.style.width="";svg.classList.remove("live")
}
function renderMoves(){
  const g=S.game,a=S.ana,showT=S.opt.times,spent=showT?timeSpent(g):null,onMain=!S.inVar;let h="";
  const maxSpent=spent?Math.max(1,...spent.filter(x=>x!=null)):1;
  const vRowAt=S.var&&S.var.moves.length?Math.floor(S.var.base/2)*2:-1;
  for(let i=0;i<g.moves.length;i+=2){
    const cell=j=>{if(j>=g.moves.length)return"<span></span>";const k=listCls(j);
      return `<button class="mv${onMain&&S.ply===j+1?" cur":""}${S.inVar&&S.var.base===j?" branch":""}${k?" ftint":""}" data-ply="${j+1}" type="button"${k?` style="color:${CLS[k].hex}"`:""}>${k?icon(k):""}<span>${figSan(g.moves[j].san,g.moves[j].color)}</span></button>`};
    const tb=j=>{if(!spent||spent[j]==null)return"";const c=g.moves[j].color;
      return `<span class="tbar ${c}" style="width:${Math.max(2,Math.round(46*Math.sqrt(spent[j]/maxSpent)))}px"></span><span class="tt ${c}">${fmtSpent(spent[j])}</span>`};
    h+=`<div class="mrow${(i/2)%2?" alt":""}${showT?" t":""}"><span class="no">${i/2+1}.</span>${cell(i)}${cell(i+1)}${showT?`<span class="tbars">${tb(i)}${tb(i+1)}</span>`:""}</div>`;
    if(i===vRowAt)h+=varRow();
  }
  const fin=gameEnd(g);if(fin)h+=`<div class="mres">${esc(fin.res.replace("1/2-1/2","½-½"))}<span class="mwhy">${esc(fin.txt)}</span></div>`;
  $("#revNew").hidden=!(onMain?S.ply===g.moves.length:!!(S.var&&S.var.base>=g.moves.length-2));
  const box=$("#moves");box.innerHTML=h;
  const sc=box.closest(".pscroll"),cur=box.querySelector(".cur,.vmv.cur");
  const key=viewKey();if(cur&&key!==lastCenter){lastCenter=key;centerMove(cur,sc,box)}
}
let lastCenter=null;
function centerMove(cur,sc,box){
  const cs=getComputedStyle(document.documentElement),dock=MOB_MQ.matches?(parseFloat(cs.getPropertyValue("--navh"))||0)+(parseFloat(cs.getPropertyValue("--dock"))||0):0;
  const r=cur.getBoundingClientRect(),visB=innerHeight-dock,mid=r.top+r.height/2;
  if(sc&&sc.scrollHeight>sc.clientHeight+1&&/auto|scroll/.test(getComputedStyle(sc).overflowY)){const p=sc.getBoundingClientRect(),d=mid-(p.top+Math.min(p.bottom,visB))/2;if(Math.abs(d)>4)sc.scrollTo({top:sc.scrollTop+d,behavior:"smooth"});return}
  const b=box.getBoundingClientRect();if(b.bottom<=0||b.top>visB/2||performance.now()-topAt<800)return;
  const d=mid-visB/2;if(Math.abs(d)>4)window.scrollBy({top:d,behavior:"smooth"})
}
function curView_visible(id){return !$("#"+id).hidden}
S.tab="coach";
function engineTab(){return S.tab==="engine"&&!$("#vReview").hidden}
function renderTabs(){gnavSync(ALLV.find(v=>!$("#"+v).hidden))
  $("#paneCoach").hidden=S.tab!=="coach";$("#paneEngine").hidden=S.tab!=="engine";$("#vReview").dataset.tab=S.tab;if(S.mode==="game")rtSync()}
function setTab(t){if(S.tab===t)return;S.tab=t;renderAll()}
function renderAll(){
  S.animating=false;renderBoard();renderPlayers();renderEvalBar();
  const tk=++restTok;
  if(S.animating){S.animating=false;requestAnimationFrame(()=>setTimeout(()=>{if(tk===restTok)renderRest()},0))}else renderRest();
}
let restTok=0;
function renderRest(){
  const inGame=S.game&&S.mode==="game";
  if(inGame){
    renderGraphs();
    if(curView_visible("vSummary"))renderSummary();
    if(curView_visible("vReview")){renderTabs();renderMoves();if(engineTab()){renderFeedback();renderLines();renderOpeningRow()}else renderCoach();liveAnalyse()}
  }
}
function setPly(p){if(!S.game)return;if(S.mode!=="game"&&S.mode!=="sandbox"&&Math.max(0,Math.min(S.game.fens.length-1,p))===S.ply)return;stopAuto();if(typeof stopPlay==='function'&&!(playTimer&&p===S.ply+1))stopPlay();S.retry=null;S.inVar=false;S.replay=false;
  S.ply=Math.max(0,Math.min(S.game.fens.length-1,p));S.sel=null;
  renderAll();if(S.mode==="sandbox"){sbStatus();sbEval()}else if(MODES[S.mode]&&MODES[S.mode].ply)MODES[S.mode].ply();if(S.mode==="game")rtSync()}

function show(view){
  const prev=ALLV.find(v=>!$("#"+v).hidden);if(prev===view&&HOMEV.includes(view)){renderAll();return}
  if((view==="vSummary"||view==="vReview")&&HOMEV.includes(prev))S.from=prev;
  if(view!=="vPlay"&&typeof ED!=="undefined"&&ED.on){ED.on=false;ED.tool=null;if(S.mode==="edit"){modeLeave();enterSandbox()}}
  if(HOMEV.includes(view)){S.anaToken++;modeLeave();if(S.mode!=="sandbox")enterSandbox()}
  if(view==="vReview"&&$("#vReview").hidden)S.tab="coach";
  for(const v of ALLV)$("#"+v).hidden=v!==view;
  const hm=HOME.find(h=>h[1]===view);if(hm&&MODES[hm[0]]&&MODES[hm[0]].enter)MODES[hm[0]].enter();
  if(view==="vReview")requestAnimationFrame(()=>fitCbar());
  $("#panel").dataset.view=view;gnavSync(view);
  $("#settings").hidden=true;
  renderAll();rtSync();
}


function mkMove(m,before,after,legal){return {san:m.san,from:m.from,to:m.to,piece:m.piece,captured:m.captured,promotion:m.promotion,color:m.color,
  uci:m.from+m.to+(m.promotion||""),fenBefore:before,fenAfter:after,legal}}
function playUci(fen,uci){const c=new Chess(fen);
  const m=c.move({from:uci.slice(0,2),to:uci.slice(2,4),promotion:uci[4]||undefined});if(!m)return null;const o=mkMove(m,fen,c.fen(),0);let L=null;
  Object.defineProperty(o,"legal",{enumerable:true,configurable:true,get(){if(L==null)L=new Chess(fen).moves().length;return L},set(v){L=v}});return o}
const uciMemo=new Map();
function lineMoves(fen,ucis,max){const out=[];for(const u of (ucis||[]).slice(0,max||99)){const key=fen+"|"+u;let m=uciMemo.get(key);if(m===undefined){m=playUci(fen,u);if(uciMemo.size>20000)uciMemo.clear();uciMemo.set(key,m)}if(!m)break;out.push(Object.defineProperties({},Object.getOwnPropertyDescriptors(m)));fen=m.fenAfter}return out}

const posCache=new Map(),inflight=new Map(),partial=new Map(),stab=new Map();
function posKey(fen){return S.opt.engine+"|"+((S.ana&&S.ana.depth)||14)+"|"+fen}
function toEv(fen,r){const b=r.best,s=r.second;
  return {cp:b?b.cp:0,mate:b?b.mate:null,bestUci:r.bestmove,bestSan:uciToSan(fen,r.bestmove),pv:b?b.pv:[],
    secondCp:s?s.cp:null,secondMate:s?s.mate:null,secondWp:s?1:null,lines:r.lines}}
function evalPos(fen,live,mpv=1){
  const key=posKey(fen),c=posCache.get(key);
  if(c&&(c.mpv||1)>=mpv)return Promise.resolve(c);
  const f=inflight.get(key);
  if(f&&f.mpv>=mpv)return f.p.then(ev=>ev||evalPos(fen,live,mpv));
  const t=terminalEval(fen);if(t){t.mpv=99;posCache.set(key,t);return Promise.resolve(t)}
  const p=(async()=>{try{stab.set(key,{t0:performance.now(),n:0,d:0});if(live)[2500,3500].forEach(t=>setTimeout(()=>stabTick(key,fen),t+20));const eng=await startEngine();const r=await eng.analyse(fen,(S.ana&&S.ana.depth)||14,mpv,!!live,live?pr=>{const ev=toEv(fen,pr);ev.mpv=mpv;ev.stable=stepStab(key,ev);partial.set(key,ev);if(curView().fen===fen&&engineTab()&&!((posCache.get(key)||{}).mpv>=mpv))renderLines()}:null);
    partial.delete(key);if(!r)return null;const ev=toEv(fen,r);ev.mpv=mpv;const old=posCache.get(key);if(!old||(old.mpv||1)<=mpv)posCache.set(key,ev);return ev}catch(e){return null}})();
  const rec={p,mpv};inflight.set(key,rec);p.finally(()=>{if(inflight.get(key)===rec)inflight.delete(key)});
  return p;
}
let liveT=null;
function liveAnalyse(){
  if(!reviewing())return;
  const lines=engineTab();
  if(!lines&&!(S.inVar&&S.var&&!S.var.evals[S.vi]))return;
  clearTimeout(liveT);
  liveT=setTimeout(()=>{const fen=curView().fen;
    evalPos(fen,true,lines?S.opt.lines:1).then(ev=>{if(!ev)return;
      if(S.inVar&&S.var&&S.var.fens[S.vi]===fen&&!S.var.evals[S.vi]){S.var.evals[S.vi]=ev;renderEvalBar();renderBoard();if(!engineTab())renderCoach()}
      if(curView().fen===fen){if(engineTab()){renderLines();renderFeedback()}}})},120);
}
function reviewing(){return S.mode==="game"&&S.ana&&S.ana.done&&!$("#vReview").hidden}

function branchWith(ms,infos,kind){
  if(S.inVar&&S.var){const V=S.var;V.moves.length=S.vi;V.fens.length=S.vi+1;V.evals.length=S.vi+1;V.info.length=S.vi;}
  else S.var={base:S.ply,moves:[],fens:[S.game.fens[S.ply]],evals:[S.ana.evals[S.ply]],info:[],kind};
  const V=S.var,start=V.moves.length;
  ms.forEach((m,k)=>{V.moves.push(m);V.fens.push(m.fenAfter);V.info.push(infos?infos[k]:null)});
  S.inVar=true;S.vi=start+1;S.sel=null;
  setTimeout(()=>judgeRest(V),0);
  return start;
}
function realMove(m){const g=S.game,f=m.fenBefore.split(" ").slice(0,4).join(" ");
  for(let p=0;p<g.moves.length;p++)if(g.moves[p].uci===m.uci&&g.fens[p].split(" ").slice(0,4).join(" ")===f&&S.ana.moves[p])return p;return -1}
async function judgeRest(V){if(V.busy){V.again=true;return}V.busy=true;
  try{do{V.again=false;for(let k=0;k<V.moves.length;k++){if(S.var!==V)return;if(V.info[k]==null)await judgeVar(V,k)}}while(V.again&&S.var===V)}finally{V.busy=false}}
function isBookMove(V,k){
  const m=V.moves[k];if(!ECO[m.fenAfter.split(" ").slice(0,2).join(" ")])return false;
  return k===0?V.base<=S.game.bookUntil:!!(V.info[k-1]&&V.info[k-1].cls==="book");
}
async function judgeVar(V,k){
  const m=V.moves[k],rp=realMove(m);
  if(rp>=0){V.info[k]=S.ana.moves[rp];if(!V.evals[k])V.evals[k]=S.ana.evals[rp];if(!V.evals[k+1])V.evals[k+1]=S.ana.evals[rp+1];if(S.var===V)renderAll();return}
  let before=V.evals[k];
  if(!before||(!before.bestUci&&before.mate!==0)){before=await evalPos(m.fenBefore);if(!before)return;V.evals[k]=before}
  const after=V.evals[k+1]||await evalPos(m.fenAfter);
  if(!after||V.moves[k]!==m)return;
  V.evals[k+1]=after;
  const prev=k>0?V.info[k-1]:(V.base>0?S.ana.moves[V.base-1]:null);
  V.info[k]=classifyMove(m,before,after,prev&&prev.cls,isBookMove(V,k));
  if(S.var===V)renderAll();
}
function reviewTry(m){
  if(S.retry&&S.retry.state==="wait")return retryTry(m);
  S.retry=null;stopAuto();
  if(!S.inVar&&S.game.moves[S.ply]&&S.game.moves[S.ply].uci===m.uci){setPly(S.ply+1);return}
  if(S.inVar&&S.var.moves[S.vi]&&S.var.moves[S.vi].uci===m.uci){gotoVar(S.vi+1);return}
  const k=branchWith([m],[undefined],"user"),V=S.var;
  if(isRepetition(viewHistory()))V.evals[S.vi]={cp:0,mate:null,lines:[],pv:[],mpv:99};
  renderAll();
}
function backOne(){if(S.inVar){if(S.vi>1)S.vi--;else{S.inVar=false;S.ply=S.var.base}}else S.ply=Math.max(0,S.ply-1)}
function showBest(){
  stopAuto();
  if(S.retry){const R=S.retry;S.retry=null;S.inVar=false;S.ply=R.base}
  else backOne();
  const v=curView(),ev=v.ev;if(!ev||!ev.bestUci){renderAll();return}
  const ms=lineMoves(v.fen,ev.pv&&ev.pv.length?ev.pv:[ev.bestUci],10);if(!ms.length){renderAll();return}
  const infos=ms.map((m,k)=>k===0?undefined:null);
  branchWith(ms,infos,"best");
  renderAll();
}
function showFollow(){
  stopAuto();const v=curView(),ev=v.ev;if(!ev||!ev.pv||!ev.pv.length)return;
  const ms=lineMoves(v.fen,ev.pv,10);if(!ms.length)return;
  branchWith(ms,null,"follow");renderAll();if(S.opt.autoplay)autoplay();
}
function playLine(k){
  stopAuto();const v=curView(),ev=posCache.get(posKey(v.fen))||partial.get(posKey(v.fen));if(!ev||!ev.lines[k])return;
  const ms=lineMoves(v.fen,ev.lines[k].pv,12);if(!ms.length)return;
  S.retry=null;branchWith(ms,null,"line");renderAll();
}

function startRetry(){
  stopAuto();if(S.inVar||S.ply<1)return;
  const p=S.ply,m=S.game.moves[p-1];
  S.retry={base:p-1,orig:p,color:m.color,san:m.san,state:"wait",tries:0};
  S.var=null;S.ply=p-1;S.sel=null;renderAll();
}
async function retryTry(m){
  const R=S.retry;
  S.var={base:R.base,moves:[m],fens:[m.fenBefore,m.fenAfter],evals:[S.ana.evals[R.base]],info:[undefined],kind:"retry"};
  S.inVar=true;S.vi=1;R.state="judging";R.try=m.san;renderAll();
  const V=S.var;await judgeVar(V,0);
  if(S.retry!==R||S.var!==V)return;
  const c=V.info[0]&&V.info[0].cls;
  R.state=["brilliant","great","best","excellent","book"].includes(c)?"ok":"ko";R.tries++;renderAll();
  if(R.state==="ko")setTimeout(()=>{if(S.retry===R&&R.state==="ko"){R.state="wait";S.var=null;S.inVar=false;S.ply=R.base;renderAll()}},1400);
}
function cancelRetry(){const R=S.retry;if(!R)return;S.retry=null;S.var=null;S.inVar=false;S.ply=R.orig;renderAll()}
function continueRetry(){const R=S.retry;S.retry=null;S.var=null;S.inVar=false;S.ply=R?R.orig:S.ply;renderAll()}

const COACH_AV=`<div class="av" aria-hidden="true"><svg viewBox="0 0 80 90">
<rect x="6" y="67" width="8" height="14" rx="3" fill="#9aa5b0"/><rect x="66" y="67" width="8" height="14" rx="3" fill="#9aa5b0"/><rect x="12" y="64" width="56" height="32" rx="7" fill="#dfe4e9" stroke="#b3bcc5" stroke-width="2"/><rect x="26" y="71" width="28" height="13" rx="3" fill="#2e3a46"/><circle cx="32" cy="77.5" r="2.2" fill="#62d2f2"/><circle cx="40" cy="77.5" r="2.2" fill="#81b64c"/><circle cx="48" cy="77.5" r="2.2" fill="#e5533d"/><circle cx="18" cy="70" r="1.6" fill="#b3bcc5"/><circle cx="62" cy="70" r="1.6" fill="#b3bcc5"/>
<rect x="34" y="56" width="12" height="10" rx="2" fill="#8c98a4"/>
<path d="M40 19V9" stroke="#7b8792" stroke-width="3" stroke-linecap="round"/><circle cx="40" cy="7.5" r="4.5" fill="#e5533d"/><circle cx="38.6" cy="6.2" r="1.4" fill="#ff9b8a"/>
<rect x="10" y="31" width="7" height="15" rx="3" fill="#9aa5b0"/><rect x="63" y="31" width="7" height="15" rx="3" fill="#9aa5b0"/>
<rect x="15" y="18" width="50" height="42" rx="13" fill="#dfe4e9"/><rect x="15" y="18" width="50" height="42" rx="13" fill="none" stroke="#b3bcc5" stroke-width="2"/>
<rect x="21" y="25" width="38" height="25" rx="8" fill="#2e3a46"/>
<circle cx="32" cy="36" r="4.6" fill="#62d2f2"/><circle cx="48" cy="36" r="4.6" fill="#62d2f2"/><circle cx="33.4" cy="34.6" r="1.4" fill="#e9fbff"/><circle cx="49.4" cy="34.6" r="1.4" fill="#e9fbff"/>
<path d="M34 43.5q6 4 12 0" stroke="#62d2f2" stroke-width="2.4" fill="none" stroke-linecap="round"/>
<circle cx="22" cy="55" r="1.6" fill="#b3bcc5"/><circle cx="58" cy="55" r="1.6" fill="#b3bcc5"/></svg></div>`;
const ICONS={explain:ico("hint"),best:ico("star"),next:ico("next"),resume:ico("play"),retry:ico("retry"),start:ico("play","sti"),back:ico("back")};
function bubble(head,body){return COACH_AV+`<div class="bub">${head?`<div class="head">${head}</div>`:""}${body||""}</div>`}
const cbtn=(act,label,ic,go)=>`<button class="cbtn${go?" go":""}" data-act="${act}" type="button">${ICONS[ic]||""}<span>${label}</span></button>`;
function evChip(e){return e?`<span class="ev${e.cp<0?" neg":""}">${fmtEval(e)}</span>`:""}
function moveHead(m,info,e){const c=CLS[info.cls];return `<span class="ic">${icon(info.cls)}</span><span class="ht">${figSan(m.san,m.color,true)} ${c.phrase}</span>${evChip(e)}`}
function explTxt(m,info,before,after,ply,prevTo){try{return explainMove(m,info,before,after,ply,prevTo)}catch(err){console.warn(err);return[]}}
function hasExpl(...a){return explTxt(...a).some(x=>x&&!XGEN.has(x))}
function comment(m,info,before,after,ply,prevTo){
  let t=explTxt(m,info,before,after,ply,prevTo);
  if(!t.length)t=[CLS[info.cls].fr+"."];
  const fens=[m.fenBefore,m.fenAfter];
  const side=s=>{for(let i=fens.length-1;i>=0;i--){try{const g=new Chess(fens[i]),c=g.turn();if(g.move(s)){fens.push(g.fen());return c}}catch(e){}}return m.color};
  return t.map(x=>esc(x).replace(/\b([KQRBN]?[a-h]?[1-8]?x?[a-h][1-8](=[QRBN])?[+#]?|O-O(-O)?[+#]?)(?![\w])/g,(s)=>`<b>${figSan(s,side(s),true)}</b>`)).join(" ");
}
const sideName=c=>c==="w"?"Blancs":"Noirs";
function viewKey(){return S.inVar&&S.var?"v"+S.var.base+":"+S.vi:"p"+S.ply}
function toggleExplain(){S.expl=S.expl===viewKey()?null:viewKey();renderCoach()}
const TW={},RM_MQ=matchMedia("(prefers-reduced-motion:reduce)");
function typeIn(box,key){
  const st=TW[key]||(TW[key]={raf:0,txt:"",finish:null});
  cancelAnimationFrame(st.raf);st.finish=null;
  const nodes=[];
  const isF=n=>n.nodeType===1&&n.classList.contains("fig");
  box.querySelectorAll(".bub").forEach(b=>b.childNodes.forEach(n=>{if(n.classList&&n.classList.contains("head"))return;if(n.nodeType===3||isF(n)){nodes.push(n);return}const w=document.createTreeWalker(n,NodeFilter.SHOW_TEXT|NodeFilter.SHOW_ELEMENT,{acceptNode:x=>x.nodeType===3||isF(x)?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_SKIP});let t;while(t=w.nextNode())nodes.push(t)}));
  const val=n=>n.nodeType===3?n.data:"\u0001"+n.className;
  const full=nodes.map(val).join(""),old=st.txt;let pre=0;
  while(pre<full.length&&pre<old.length&&full[pre]===old[pre])pre++;
  st.txt=full;
  if(RM_MQ.matches||pre>=full.length)return;
  let off=0;const parts=nodes.filter(n=>val(n).length).map(n=>{const L=val(n).length;if(n.nodeType===1){const p={f:n,o:off,L,c:-1};off+=L;return p}const h=document.createElement("span");h.className="twh";n.after(h);const p={n,h,s:n.data,o:off,L,c:-1};off+=L;return p});
  const show=k=>parts.forEach(p=>{const c=Math.max(0,Math.min(p.L,k-p.o));if(p.c===c)return;p.c=c;if(p.f){p.f.style.visibility=c>0?"":"hidden";return}p.n.data=p.s.slice(0,c);p.h.textContent=p.s.slice(c);if(c===p.s.length)p.h.remove()});
  show(pre);
  const t0=performance.now();
  const step=now=>{const k=pre+Math.floor((now-t0)*.1);show(k);st.raf=k<full.length?requestAnimationFrame(step):0;if(!st.raf)st.finish=null};
  st.raf=requestAnimationFrame(step);
  st.finish=()=>{cancelAnimationFrame(st.raf);st.raf=0;show(full.length);st.finish=null};
}
let coachHtml=null;
function setCoach(html,bar){bar=(bar||[]).filter(Boolean);if(html!==coachHtml){coachHtml=html;$("#coach").innerHTML=html;typeIn($("#coach"),"c")}$("#cbar").innerHTML=(bar||[]).join("");$("#cbar").className="cbar n"+(bar||[]).length;fitCbar()}
function fitCbar(){const c=$("#cbar"),bs=[...c.querySelectorAll(".cbtn")];bs.forEach(b=>{b.style.cssText="";b.querySelectorAll("svg").forEach(i=>i.style.cssText="")});
  if(!bs.length||!bs[0].getClientRects().length)return;const over0=()=>bs.some(b=>b.scrollWidth>b.clientWidth+1)||c.scrollWidth>c.clientWidth+1;if(!over0())return;
  const ic0=bs[0].querySelector("svg"),cs=getComputedStyle(bs[0]),f0=parseFloat(cs.fontSize),p0=parseFloat(cs.paddingLeft),r=ic0?ic0.getBoundingClientRect().width/f0:1.3,gap=parseFloat(getComputedStyle(c).columnGap)||0;
  const need=()=>bs.reduce((t,b)=>t+b.getBoundingClientRect().width,0)+gap*(bs.length-1)>c.clientWidth+.5;
  const set=(fs,icons)=>bs.forEach(b=>{b.style.flex="0 0 auto";b.style.fontSize=fs+"px";b.style.gap=Math.max(4,Math.round(fs*.45))+"px";const pd=Math.max(4,Math.round(p0*fs/f0))+"px";b.style.paddingLeft=b.style.paddingRight=pd;b.querySelectorAll("svg").forEach(i=>{i.style.width=i.style.height=Math.round(fs*r)+"px";i.style.display=icons?"":"none"})});
  let fs=f0;set(fs,true);while(need()&&fs>11){fs-=.5;set(fs,true)}
  if(need()){fs=f0;set(fs,false);while(need()&&fs>10){fs-=.5;set(fs,false)}}
  bs.forEach(b=>{b.style.flex="1 1 auto"})}
addEventListener("resize",()=>fitCbar());
function renderCoach(){S.xarr=null;renderCoach0();syncArrows()}
function renderCoach0(){
  const g=S.game,a=S.ana,R=S.retry,v=curView();
  const nextBtn=()=>S.ply>=g.fens.length-1?"":cbtn("next","Suivant","next",true);
  const open=S.expl===viewKey();
  if(R){
    if(R.state==="wait")return setCoach(bubble("Réessaie",`<p>${R.tries?"Ce n'est pas encore ça. Essaie un autre coup.":`Trouve un meilleur coup que <b>${figSan(R.san,R.color,true)}</b> pour les ${sideName(R.color)}.`}</p>`),
      [cbtn("solution","Solution","best"),cbtn("cancel","Annuler","back")]);
    if(R.state==="judging")return setCoach(bubble(figSan(R.try,R.color,true),`<p><span class="spin"></span>Je regarde ton coup…</p>`),[]);
    const m=v.last,info=v.info;
    if(R.state==="ok")return setCoach(bubble(moveHead(m,info,v.ev),`<p><b>Bien joué !</b> ${info.cls==="best"?"C'est le coup que le moteur voulait.":"Le moteur est d'accord."}</p>`),[cbtn("continue","Continuer","next",true)]);
    return setCoach(bubble(moveHead(m,info,v.ev),`<p>Pas tout à fait. Réessaie !</p>`),[]);
  }
  if(v.inVar){
    const V=S.var,m=v.last,k=S.vi,resume=cbtn("resume","Reprendre","resume",true);
    if(v.pending)return setCoach(bubble(figSan(m.san,m.color,true),`<p><span class="spin"></span>Je regarde ce coup…</p>`),[resume]);
    const end=endState(viewHistory());
    const nxt=end?`<p class="nx"><b>${end.txt}</b></p>`:v.ev&&v.ev.bestSan&&k===V.moves.length?`<p class="nx">Meilleure suite pour les ${sideName(m.color==="w"?"b":"w")} : <b>${figSan(v.ev.bestSan,m.color==="w"?"b":"w",true)}</b></p>`:"";
    if(!v.info){const src=V.kind==="follow"?"Suite proposée par le moteur":V.kind==="best"?"Ligne du meilleur coup":V.kind==="mate"?"Ligne de mat":"Ligne du moteur";
      return setCoach(bubble(`<span class="ht">${figSan(m.san,m.color,true)}</span>${evChip(v.ev)}`,`<p>${src} : coup ${k} sur ${V.moves.length}.</p>${nxt}`),[cbtn("follow","Voir la suite","next"),resume])}
    const info=v.info,bad=BAD_CLS.includes(info.cls)&&info.bestSan&&info.bestUci!==m.uci;
    const xa=[m,info,V.evals[k-1],v.ev,S.var.base+k,k>1?V.moves[k-2].to:(V.base>0?S.game.moves[V.base-1].to:null)],hx=hasExpl(...xa);
    const body=(open&&hx?`<p>${comment(...xa)}</p>`:bestHint(m,info))+nxt;
    S.xarr=hx?{key:viewKey(),list:xArrows(...xa)}:null;
    return setCoach(bubble(moveHead(m,info,v.ev),body),[hx?cbtn("explain","Expliquer","explain"):"",bad?cbtn("best","Meilleur","best"):"",resume].filter(Boolean));
  }
  const ply=S.ply;
  if(ply===0)return setCoach(bubble(`<span class="ht">C'est parti !</span>`,`<p>Clique sur Suivant pour aller de moment clé en moment clé.</p>`),[nextBtn()]);
  const m=g.moves[ply-1],mv=a&&a.moves[ply-1],e=a&&a.evals[ply];
  if(!mv)return setCoach(bubble(`${moveNo(ply-1)} ${figSan(m.san,m.color,true)}`,`<p><span class="spin"></span>En attente de l'analyse…</p>`),[]);
  const lastBook=mv.cls==="book"&&ply===g.bookUntil&&g.opening;
  const card=lastBook?`<div class="opcard"><b>${esc(g.opening.split("|")[1])}</b><span>${esc(g.opening.split("|")[0])}</span></div>`:"";
  const mc=mateCard(ply);
  const xa=[m,mv,a.evals[ply-1],e,ply,ply>1?g.moves[ply-2].to:null],hx=a.done&&mv.cls!=="book"&&mv.cls!=="forced"&&hasExpl(...xa);
  const body=(open&&hx?`<p>${comment(...xa)}</p>`:mc?"":bestHint(m,mv))+card+mc;
  S.xarr=hx?{key:viewKey(),list:xArrows(...xa)}:null;
  let btns;
  if(!a.done)btns=[];
  else if(mv.cls==="book"||mv.cls==="forced")btns=[nextBtn()];
  else btns=[hx?cbtn("explain","Expliquer","explain"):"",BAD_CLS.includes(mv.cls)?cbtn("best","Meilleur","best"):"",nextBtn()];
  setCoach(bubble(moveHead(m,mv,e),body),btns);
}
function bestHint(m,info){return BAD_CLS.includes(info.cls)&&info.bestSan&&info.bestUci!==m.uci?`<p class="bh">Le meilleur coup était <b>${figSan(info.bestSan,m.color,true)}</b>.</p>`:""}
const MATE_MAX=5;
function mateLine(ply){const a=S.ana,g=S.game;if(!a||!a.done||ply<1)return null;
  const ev=a.evals[ply-1],m=g.moves[ply-1];if(!ev||ev.mate==null||ev.mate===0)return null;
  const n=m.color==="w"?ev.mate:-ev.mate;if(n<1||n>MATE_MAX)return null;
  const ms=lineMoves(g.fens[ply-1],ev.pv,2*n-1);
  return ms.length&&ms[ms.length-1].san.endsWith("#")?{n,ms,found:m.uci===ev.bestUci}:null}
function mateCard(ply){const L=mateLine(ply);if(!L)return"";
  let no=+S.game.fens[ply-1].split(" ")[5]||1;
  const grp=[];L.ms.forEach((m,k)=>{let p="";if(m.color==="w")p=`<span class="pn">${no}.</span>`;else if(k===0)p=`<span class="pn">${no}…</span>`;if(m.color==="b")no++;
    const b=`<button class="mm" data-mate="${k}" type="button">${figSan(m.san,m.color,true)}</button>`;grp.push(p+b)});
  const mv=grp.map(x=>`<span class="mp">${x}</span>`).join("");
  return `<div class="matecard"><b>${L.found?"Mat en "+L.n+" trouvé":"Il y avait un mat en "+L.n}</b><div class="ml">${mv}</div></div>`}
function playMate(k){stopAuto();const ply=S.inVar&&S.var&&S.var.kind==="mate"?S.var.base+1:S.ply,L=mateLine(ply);if(!L)return;
  S.retry=null;S.inVar=false;S.var=null;S.ply=ply-1;branchWith(L.ms,null,"mate");S.vi=k+1;renderAll()}
function resumeGame(){stopAuto();const V=S.var;S.retry=null;
  if(V&&V.kind!=="user"){S.inVar=false;S.ply=Math.min(S.game.fens.length-1,V.base+1);S.sel=null;renderAll();return}
  exitVar()}
function nextKey(){
  stopAuto();if(S.retry)S.retry=null;
  if(S.inVar){if(S.vi<S.var.moves.length){S.vi++;renderAll();return}exitVar();return}
  const P=S.ply,k=coachKeys().map(i=>i+1).filter(p=>p>P);
  setPly(k.length?k[0]:Math.min(P+1,S.game.fens.length-1));
}
function fmtLineHtml(fen,ms){let n=+fen.split(" ")[5]||1;return ms.map((m,k)=>{let p="";if(m.color==="w")p=`<span class="pn">${n}.</span>`;else if(k===0)p=`<span class="pn">${n}…</span>`;if(m.color==="b")n++;return `<span class="pg">${p}<span class="pm" data-fen="${m.fenAfter}" data-mv="${m.from}${m.to}">${figSan(m.san,m.color,true)}</span></span>`}).join(" ")}
function markCut(root){root.querySelectorAll(".fpv,.line:not(.open) .pv").forEach(pv=>{const t=pv.getBoundingClientRect().top;pv.querySelectorAll(".pg").forEach(g=>g.classList.toggle("cut",g.getBoundingClientRect().top>t+6))})}
addEventListener("resize",()=>{const a=$("#feedback"),b=$("#lines");if(a)markCut(a);if(b)markCut(b)});
function renderFeedback(){
  const box=$("#feedback"),v=curView();
  if(!v.last||!v.info||!v.info.cls){box.innerHTML="";box.hidden=true;return}
  box.hidden=false;
  const m=v.last,info=v.info,c=CLS[info.cls];
  const before=v.inVar?S.var.evals[S.vi-1]:S.ana.evals[S.ply-1];
  const after=v.ev;
  const chip=e=>`<span class="sc${e&&e.cp<0?" neg":""}">${e?fmtEval(e):""}</span>`;
  let h=`<div class="fbr">${chip(after)}<span class="ic">${icon(info.cls)}</span><span class="fbt ftint" style="color:${c.hex}"><span class="pm" data-fen="${m.fenAfter}" data-mv="${m.from}${m.to}">${figSan(m.san,m.color,true)}</span> ${c.phrase}</span></div>`;
  const top=playedTop(v);
  if(info.bestUci&&info.bestUci!=="(none)"&&info.bestUci!==m.uci&&!top&&before){
    const bm=lineMoves(m.fenBefore,before.pv&&before.pv.length?before.pv:[info.bestUci],24);
    h+=`<div class="fbr best">${chip(before)}<span class="ic">${icon("best")}</span><span class="fbt ftint" style="color:${CLS.best.hex}">${bm[0]?`<span class="pm" data-fen="${bm[0].fenAfter}" data-mv="${bm[0].from}${bm[0].to}">${figSan(info.bestSan,m.color,true)}</span>`:figSan(info.bestSan,m.color,true)} était le mieux</span><span class="fpv">${bm.length>1?fmtLineHtml(bm[1].fenBefore,bm.slice(1)):""}</span></div>`;
  }
  box.innerHTML=h;markCut(box);
}
function openingAt(){const g=S.game,fens=g.fens.slice(0,navPly()+1);if(S.inVar&&S.var)fens.push(...S.var.fens.slice(1,S.vi+1));
  for(let i=fens.length-1;i>0;i--){const k=fens[i].split(" ").slice(0,2).join(" "),o=ECO[k];if(o)return o;const c=ccAt(k);if(c)return "|"+c.name}return null}
function openingUrl(){const g=S.game,B="https://www.chess.com/openings",u=g&&g.headers&&g.headers.ECOUrl;let hu=null;
  if(u&&/^https:\/\/www\.chess\.com\/openings\/(?!Undefined\b)/.test(u)&&!S.inVar){const m=u.match(/-(\d+)\.(\.\.)?[^-]+(-[^-]+)?$/),ep=m?2*m[1]-(m[2]||m[3]?0:1):0;if(S.ply>=Math.max(g.bookUntil,ep))hu=u}
  const fens=g.fens.slice(0,navPly()+1);if(S.inVar&&S.var)fens.push(...S.var.fens.slice(1,S.vi+1));
  for(let i=fens.length-1;i>0;i--){const c=ccAt(fens[i].split(" ").slice(0,2).join(" "));if(c){const cu=B+"/"+c.slug;return hu&&hu.startsWith(cu+"-")?hu:cu}}
  return hu||B}
function renderOpeningRow(){const o=openingAt(),name=o?o.split("|")[1]:null,a=$("#openingLink");
  $("#openingRow").textContent=name||"";$("#openingRow").parentNode.hidden=!name;
  if(name){a.href=openingUrl();a.classList.add("on");a.title="Voir « "+name+" » sur Chess.com"}else{a.removeAttribute("href");a.classList.remove("on");a.removeAttribute("title")}
}

function shownEv(fen){
  const pc=posCache.get(posKey(fen)),pt=partial.get(posKey(fen)),fin=pc&&(pc.mpv||1)>=S.opt.lines?pc:null;
  return {fin,ev:fin||(pt&&pt.lines&&pt.lines.length>=((pc&&pc.lines&&pc.lines.length)||0)?pt:pc)};
}
function stepStab(key,ev){const L=ev.lines&&ev.lines[0];if(!L||!L.pv.length)return false;let s=stab.get(key);
  const t0=s?s.t0:performance.now();if(!s||s.mv!==L.pv[0])s={t0,mv:L.pv[0],n:0,d:0};if(L.depth>s.d){s.n++;s.d=L.depth}stab.set(key,s);
  return stabOk(s,L)}
function stabOk(s,L){const dt=performance.now()-s.t0;return L.depth>=STAB_D&&(s.n>=4||dt>=2500&&s.n>=2||dt>=3500)}
function stabTick(key,fen){const pt=partial.get(key),s=stab.get(key),L=pt&&pt.lines&&pt.lines[0];if(!L||!s||pt.stable||s.mv!==L.pv[0])return;
  if(stabOk(s,L)){pt.stable=true;if(curView().fen===fen&&engineTab()&&!((posCache.get(key)||{}).mpv>=pt.mpv))renderLines()}}
const STAB_D=10;
function liveBest(v){
  const ev=posCache.get(posKey(v.fen));
  if(engineTab()){if(!ev||(ev.mpv||1)<S.opt.lines){const pt=partial.get(posKey(v.fen));return pt&&pt.stable&&(pt.mpv||1)>=S.opt.lines&&pt.lines[0].pv[0]||null}const L=ev.lines&&ev.lines[0];return L&&L.pv&&L.pv[0]||ev.bestUci}
  return ev&&ev.bestUci||v.ev&&v.ev.bestUci;
}
function playedTop(v){
  const info=v.info,m=v.last;if(!info||!m)return false;
  const before=v.inVar?S.var.evals[S.vi-1]:S.mode==="sandbox"?sbEvOf(m.fenBefore):S.ana&&S.ana.evals[S.ply-1],after=v.ev;
  return ["best","brilliant","great","book","forced"].includes(info.cls)||!!(after&&before&&wpMover(after,m.color)>=wpMover(before,m.color));
}
function renderLines(){
  const box=$("#lines");
  if(!S.ana||!S.ana.done){box.hidden=true;return}
  box.hidden=false;
  const v=curView(),end=endState(viewHistory());box.classList.remove("end");
  if(end){box.style.minHeight="";box.classList.add("end");box.innerHTML=`<div class="line muted">${end.txt}</div>`;return}
  const {fin,ev}=shownEv(v.fen),nl=Math.min(S.opt.lines,new Chess(v.fen).moves().length);box.style.minHeight=nl?`${nl*24+(nl-1)*6+8}px`:"";
  const phl=(a,b)=>Array.from({length:Math.max(0,b-a)},(_,j)=>`<div class="line ph"><span class="sc"></span><span class="bar" style="width:${[78,64,71,68,74][a+j]}%;animation-delay:-${Math.round(performance.now()%1200)}ms"></span></div>`).join("");
  if(!ev||!fin&&!(ev.lines&&ev.lines.length)){box.innerHTML=phl(0,nl);return}
  if(!ev.lines||!ev.lines.length){box.classList.add("end");box.innerHTML='<div class="line muted">Fin de partie : plus de coup à jouer.</div>';return}
  if(!S.lineOpen||S.lineOpen.fen!==v.fen)S.lineOpen={fen:v.fen,k:new Set()};
  box.innerHTML=ev.lines.slice(0,S.opt.lines).map((L,k)=>{const open=S.lineOpen.k.has(k),ms=lineMoves(v.fen,L.pv,24);
    return `<button class="line${open?" open":""}" data-k="${k}" type="button"><span class="sc${L.cp<0?" neg":""}">${fmtEval(L)}</span><span class="pv">${fmtLineHtml(v.fen,ms)}</span><span class="dd" title="${open?"Réduire":"Voir toute la ligne"}">${ico("chev")}</span></button>`}).join("")+(fin?"":phl(Math.min(ev.lines.length,nl),nl));
  box.querySelectorAll(".line[data-k]").forEach(b=>{const k=+b.dataset.k,pv=b.querySelector(".pv");
    const t=pv.getBoundingClientRect().top,need=[...pv.querySelectorAll(".pg")].some(g=>g.getBoundingClientRect().top>t+6);
    if(!need){b.querySelector(".dd").remove();b.classList.remove("open");S.lineOpen.k.delete(k)}});
  markCut(box);syncArrows();
}

function varRow(){
  const V=S.var;if(!V||!V.moves.length)return"";
  const parts=V.moves.map((m,k)=>{const j=V.base+k,no=m.color==="w"?`<span class="vno">${Math.floor(j/2)+1}.</span>`:k===0?`<span class="vno">${Math.floor(j/2)+1}…</span>`:"";
    const info=V.info[k],kk=info&&info.cls&&(KEY_CLS.includes(info.cls)||info.cls==="best"&&k===0)?info.cls:null;
    return `${no}<button class="vmv${S.inVar&&S.vi===k+1?" cur":""}${kk?" ftint":""}" data-vi="${k+1}" type="button"${kk?` style="color:${CLS[kk].hex}"`:""}>${kk?icon(kk):""}<span>${figSan(m.san,m.color)}</span></button>`});
  return `<div class="vrow">${parts.join("")}<button class="vclose" data-close="1" type="button" aria-label="Fermer la variante" title="Fermer la variante">${ico("close")}</button></div>`;
}

const COACH_ACTS={best:showBest,retry:startRetry,follow:showFollow,back:exitVar,solution:showBest,cancel:cancelRetry,continue:continueRetry,next:nextKey,explain:toggleExplain,resume:resumeGame};
for(const id of ["#coach","#cbar"])$(id).addEventListener("click",e=>{const b=e.target.closest("[data-act]");if(b)COACH_ACTS[b.dataset.act]()});
$("#coach").addEventListener("click",e=>{if(TW.c&&TW.c.finish&&e.target.closest(".bub"))TW.c.finish();const b=e.target.closest("[data-mate]");if(b)playMate(+b.dataset.mate)});
$("#lines").addEventListener("click",e=>{const b=e.target.closest(".line[data-k]");if(!b)return;const k=+b.dataset.k;
  if(e.target.closest(".dd")){const o=S.lineOpen&&S.lineOpen.k;if(o){o.has(k)?o.delete(k):o.add(k)}renderLines();return}
  playLine(k)});

let pvTip=null,pvCur=null;
function miniBoard(fen,mv){const map=pieceAt(fen),a=mv.slice(0,2),b=mv.slice(2,4);let h="";
  for(let r=0;r<8;r++)for(let f=0;f<8;f++){const file=S.flipped?7-f:f,rank=S.flipped?r+1:8-r,sq=FILES[file]+rank,p=map[sq];
    h+=`<div class="msq ${(file+rank)%2===0?"l":"d"}${sq===a||sq===b?" hl":""}">${p?`<svg viewBox="0 0 50 50"><use href="#pc-${(p===p.toUpperCase()?"w":"b")+p.toLowerCase()}"/></svg>`:""}</div>`}
  return h}
function hidePv(){if(pvTip)pvTip.hidden=true;pvCur=null}
document.addEventListener("pointerover",e=>{
  if(e.pointerType!=="mouse")return;
  const el=e.target.closest&&e.target.closest("#paneEngine .pm[data-fen]");
  if(!el){if(pvCur)hidePv();return}
  if(el===pvCur)return;pvCur=el;
  if(!pvTip){pvTip=document.createElement("div");pvTip.className="pvtip";document.body.appendChild(pvTip)}
  pvTip.innerHTML=miniBoard(el.dataset.fen,el.dataset.mv);pvTip.hidden=false;
  const r=el.getBoundingClientRect(),w=pvTip.offsetWidth,h=pvTip.offsetHeight;
  let x=r.left+r.width/2-w/2,y=r.bottom+10;x=Math.max(12,Math.min(innerWidth-w-12,x));if(y+h>innerHeight-12)y=r.top-h-10;
  pvTip.style.left=x+"px";pvTip.style.top=y+"px"});
document.addEventListener("scroll",hidePv,true);window.addEventListener("blur",hidePv);


function clkSec(s){const p=s.split(":").map(Number);return p.length===3?p[0]*3600+p[1]*60+p[2]:p[0]*60+p[1]}
function timeSpent(g){
  if(g._spent!==undefined)return g._spent;
  const tc=String(g.headers.TimeControl||"").match(/^(\d+)(?:\+(\d+(?:\.\d+)?))?$/);
  if(!tc||!g.clocks.length||g.clocks.length<g.moves.length-1)return g._spent=null;
  const inc=+(tc[2]||0),last={w:+tc[1],b:+tc[1]};
  return g._spent=g.moves.map((m,i)=>{const c=g.clocks[i];if(c==null)return null;const t=clkSec(c),d=Math.max(0,last[m.color]-t+inc);last[m.color]=t;return d});
}
function fmtSpent(s){if(s==null)return"";if(s<10)return dec1(s)+" s";if(s<60)return Math.round(s)+" s";const m=Math.floor(s/60),r=Math.round(s%60);return m+":"+String(r).padStart(2,"0")}

function phaseOf(g,i){
  const pieces=(g.moves[i].fenBefore.split(" ")[0].match(/[nbrqNBRQ]/g)||[]).length;
  if(pieces<=6)return 2;
  return i<Math.max(g.bookUntil,20)?0:1;
}
const PHASES=["Ouverture","Milieu de partie","Finale"];
function phaseAcc(color){
  const g=S.game,a=S.ana,lists=[[],[],[]];
  a.moves.forEach((mv,i)=>{if(!mv||g.moves[i].color!==color)return;lists[phaseOf(g,i)].push(mv.cls==="book"||mv.cls==="forced"?100:moveAcc(mv.accLoss))});
  return lists.map(l=>l.length?gameAcc(l):null);
}
function phaseIcon(acc){return acc==null?null:acc>=85?"best":acc>=75?"excellent":acc>=65?"good":acc>=50?"inaccuracy":acc>=35?"mistake":"blunder"}

const GR={c0:65.725,c1:0.0057765,sa:10.5,sp:500,sp0:700,p0:1400};
function perfRating(acc,real,opp){
  if(acc==null||isNaN(acc))return null;acc=Math.max(0,Math.min(100,+acc));
  const own=+real>0,p=own?+real:+opp>0?+opp:GR.p0,sp=own?GR.sp:GR.sp0,b=GR.c1,k=sp*sp*b/(sp*sp*b*b+GR.sa*GR.sa);
  const r=p+k*(acc-(GR.c0+b*p));
  return Math.max(100,Math.min(3200,Math.round(r/50)*50));
}

function repSide(g){const n=[myName(),S.me].filter(Boolean).map(x=>String(x).toLowerCase()),w=String(g.white.name||"").toLowerCase(),b=String(g.black.name||"").toLowerCase();
  for(const x of n){if(x===w)return "w";if(x===b)return "b"}if(w==="toi")return "w";if(b==="toi")return "b";return S.flipped?"b":"w"}
function renderReport(sw,sb){
  const g=S.game,a=S.ana,box=$("#report");
  if(!a||!a.done){box.innerHTML="";return}
  const me=repSide(g),ca=phaseAcc(me);
  const cell=acc=>{const k=phaseIcon(acc);return k?`<span class="phi">${icon(k)}</span>`:""};
  box.innerHTML=`<tr class="rate"><td class="lab">Classement de la partie</td><td class="n"><span class="nbox w">${perfRating(sw.acc,g.white.rating,g.black.rating)??"–"}</span></td><td></td><td class="n"><span class="nbox b">${perfRating(sb.acc,g.black.rating,g.white.rating)??"–"}</span></td></tr>`+
    `<tr class="rsep"><td colspan="4"></td></tr>`+PHASES.map((p,k)=>ca[k]==null?"":`<tr><td class="lab">${p}</td><td class="n">${cell(ca[k])}</td><td></td><td class="n"><span class="pacc">${dec1(ca[k])}</span></td></tr>`).join("");
}
function summaryText(sw,sb){
  const g=S.game,a=S.ana;
  const last=new Chess(g.fens[g.fens.length-1]);
  const end=endState(g.fens),res=g.result!=="*"?g.result:!end?"*":end.type==="mate"?(last.turn()==="w"?"0-1":"1-0"):"1/2-1/2";
  const win=res==="1-0"?"w":res==="0-1"?"b":null,camp=c=>c==="w"?"Les Blancs":"Les Noirs";
  const phaseName=i=>["l'ouverture","le milieu de partie","la finale"][phaseOf(g,i)];
  let worst=-1,wl=0;a.moves.forEach((mv,i)=>{if(mv&&mv.loss>wl){wl=mv.loss;worst=i}});
  const brill=a.moves.findIndex((mv,i)=>mv&&mv.cls==="brilliant"&&(!win||g.moves[i].color===win));
  if(!win)return res==="1/2-1/2"?"Une partie disputée qui se termine par une nulle.":"La partie n'est pas terminée, mais tu peux déjà en revoir les moments clés.";
  if(brill>=0)return `${camp(win)} ont trouvé un coup brillant dans ${phaseName(brill)} et ont su conclure.`;
  if(worst>=0&&wl>=0.2&&g.moves[worst].color!==win)return `${camp(win)} ont profité d'une grosse erreur dans ${phaseName(worst)} pour l'emporter.`;
  if(worst>=0&&wl>=0.2)return `${camp(win)} ont vacillé dans ${phaseName(worst)}, mais ont fini par gagner.`;
  const lead=a.evals.findIndex((e,i)=>i>0&&e&&(win==="w"?wpWhite(e.cp)>0.7:wpWhite(e.cp)<0.3));
  return lead>=0?`Du bon jeu positionnel a permis aux ${win==="w"?"Blancs":"Noirs"} de prendre l'avantage dans ${phaseName(Math.max(0,lead-1))}.`:`${camp(win)} ont gardé le contrôle tout au long de la partie.`;
}
function renderSumCoach(sw,sb){
  const box=$("#sumCoach");
  const txt=S.ana&&S.ana.done?summaryText(sw,sb):"J'analyse ta partie coup par coup…";
  const h=bubble("",`<p class="one">${esc(txt)}</p>`);
  if(box.dataset.h!==h){box.dataset.h=h;box.innerHTML=h;typeIn(box,"s")}
}

function monthReset(){const m=$("#month");m.innerHTML='<option value="">Mois</option>';m.disabled=true}
const TC={bullet:{fr:"Bullet",i:'<svg viewBox="0 0 24 24"><path d="M5 19l4-9 5 5zM14.5 4.5l5 5-4 4-5-5z" fill="#e3aa24"/></svg>'},
  blitz:{fr:"Blitz",i:'<svg viewBox="0 0 24 24"><path d="M13 2L4 14h6l-1 8 9-12h-6z" fill="#fad541"/></svg>'},
  rapid:{fr:"Rapide",i:'<svg viewBox="0 0 24 24"><circle cx="12" cy="13" r="8" fill="none" stroke="#81b64c" stroke-width="2.4"/><path d="M12 8.5V13l3 2" stroke="#81b64c" stroke-width="2.2" fill="none" stroke-linecap="round"/><rect x="10" y="2" width="4" height="2.4" rx="1" fill="#81b64c"/></svg>'},
  daily:{fr:"Quotidien",i:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="5" fill="#f7c045"/><g stroke="#f7c045" stroke-width="2" stroke-linecap="round"><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9L7 7M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1"/></g></svg>'}};
let archives=[],games=[];
async function getJSON(url){const r=await fetch(url);if(r.status===404)throw Object.assign(new Error("introuvable"),{code:404});if(!r.ok)throw new Error("HTTP "+r.status);return r.json()}
async function loadUser(name){
  name=name.trim().toLowerCase();if(!name)return;
  if(isDemo(name)){showDemo();return}
  S.me=name;store.set("pseudo",name);
  $("#gStatus").className="status";$("#gStatus").innerHTML='<span class="spin"></span>Recherche des parties…';fillSk($("#games"),"");$("#fetchNote").hidden=true;monthReset();
  try{
    const url=`https://api.chess.com/pub/player/${encodeURIComponent(name)}/games/archives`;
    let a;try{a=await getJSON(url)}catch(e){if(e.code!==404)throw e;await new Promise(r=>setTimeout(r,800));
      try{a=await getJSON(url)}catch(e2){if(e2.code!==404)throw e2;let p=null;try{p=await getJSON(`https://api.chess.com/pub/player/${encodeURIComponent(name)}`)}catch(e3){if(e3.code!==404)throw e3}if(p)throw new Error("archives");throw e2}}
    archives=(Array.isArray(a.archives)?a.archives:[]).filter(u=>typeof u==="string"&&/^https:\/\/api\.chess\.com\/pub\/player\/[^/]+\/games\/\d{4}\/\d{2}$/.test(u)).reverse();
    if(!archives.length){$("#games").innerHTML="";$("#gStatus").textContent="Aucune partie trouvée pour ce pseudo.";return}
    $("#month").innerHTML=archives.map((u,i)=>{const m=u.match(/(\d{4})\/(\d{2})$/);const d=new Date(+m[1],+m[2]-1,1);return `<option value="${i}">${d.toLocaleDateString("fr-FR",{month:"short",year:"numeric"})}</option>`}).join("");
    $("#month").disabled=false;
    let found=false;
    const sm=archives.indexOf(store.get("mois:"+name));if(sm>=0){let ok=false;try{ok=await loadMonth(sm,true)}catch(e){}if(ok){$("#month").value=String(sm);return}}
    for(let i=0;i<archives.length;i++){$("#gStatus").innerHTML='<span class="spin"></span>Recherche des parties…';let ok=false;try{ok=await loadMonth(i,true)}catch(e){}if(ok){$("#month").value=String(i);found=true;break}}
    if(!found){$("#games").innerHTML="";$("#gStatus").textContent="Aucune partie publique trouvée pour ce pseudo."}
  }catch(e){$("#games").innerHTML="";
    if(e.code===404){$("#gStatus").className="status err";$("#gStatus").textContent=`Le pseudo « ${name} » n'existe pas sur Chess.com.`;return}
    $("#gStatus").className="status err";$("#gStatus").textContent="Impossible de joindre Chess.com pour le moment.";
    $("#fetchNote").hidden=false;
    $("#fetchNote").innerHTML="Vérifie ta connexion et réessaie, ou colle le PGN d'une partie ci-dessous (sur Chess.com : Partager → PGN → Copier).";
    $("#pgnBox").open=true;
  }
}
const monthCache={};
async function getMonth(url){
  try{return await getJSON(url)}catch(e){}
  try{const r=await fetch(url+"/pgn");if(!r.ok)throw 0;return {games:pgnMonth(await r.text())}}catch(e){throw new Error("mois indisponible")}
}
function pgnMonth(txt){
  return txt.replace(/\r/g,"").split(/\n(?=\[Event )/).filter(s=>/\S/.test(s)).map(pgn=>{
    const h={};pgn.replace(/^\[(\w+) "([^"]*)"\]$/gm,(m,k,v)=>{h[k]=v});
    const [ty,tm]=[(h.EndDate||h.UTCDate||"").replace(/\./g,"-"),h.EndTime||h.UTCTime||"00:00:00"],t=Date.parse(ty+"T"+tm+"Z");
    const tc=h.TimeControl||"",base=+tc.split("+")[0]||0,inc=+tc.split("+")[1]||0,tot=base+40*inc;
    const time_class=/\//.test(tc)?"daily":tot<180?"bullet":tot<600?"blitz":"rapid";
    const res=h.Result,side=w=>res==="1/2-1/2"?"agreed":(res==="1-0")===w?"win":res==="*"?"":"lose";
    return {url:h.Link||"",pgn,end_time:isNaN(t)?0:t/1000,time_class,rules:h.Variant?"variant":"chess",
      white:{username:h.White||"?",rating:h.WhiteElo||"",result:side(true)},black:{username:h.Black||"?",rating:h.BlackElo||"",result:side(false)}}})
}
async function loadMonth(i,skipEmpty){
  $("#gStatus").innerHTML='<span class="spin"></span>Chargement…';if(!monthCache[i])fillSk($("#games"),"");
  const d=monthCache[i]||(monthCache[i]=await getMonth(archives[i]));
  const list=(d.games||[]).filter(x=>x.pgn&&(!x.rules||x.rules==="chess")).sort((a,b)=>b.end_time-a.end_time);
  if(skipEmpty&&!list.length)return false;
  games=list;
  $("#gStatus").textContent=games.length?"":"Aucune partie classique ce mois-ci.";
  const me=S.me;
  fillIn($("#games"),games.map((x,k)=>{
    const meW=x.white.username.toLowerCase()===me,mine=meW?x.white:x.black,opp=meW?x.black:x.white;
    const r=mine.result==="win"?"win":["checkmated","timeout","resigned","lose","abandoned"].includes(mine.result)?"loss":"draw";
    const tc=TC[x.time_class]||TC.rapid;const dt=new Date(x.end_time*1000);
    const ou=profName(opp.username)||"";if(ou)getProfile(ou);const d=PROFD[ou];
    return `<button class="game" data-k="${k}" data-u="${ou}"><span class="tc" title="${tc.fr}">${tc.i}</span><span class="gav ${meW?"b":"w"}">${AV_PAWN}${avImg(d)}</span><span class="who"><div class="gn"><span class="gx1">${badgesHtml(d)}</span><b>${esc(opp.username)}</b> <span class="muted">(${esc(opp.rating)})</span><span class="gx">${extrasHtml(d)}</span></div><div class="meta">${meW?"Blancs":"Noirs"} · ${tc.fr} · ${dt.toLocaleDateString("fr-FR",{day:"numeric",month:"short"})} ${dt.toLocaleTimeString("fr-FR",{hour:"2-digit",minute:"2-digit"})}</div></span><span class="gacc" data-id="${esc(x.url)}"></span><span class="res ${r}">${r==="win"?"G":r==="loss"?"P":"N"}</span></button>`}).join(""));
  batchUi();
  return true;
}
function openGame(pgn,meta,flip){if(S.mode!=="game"&&S.mode!=="sandbox")modeLeave();setNoEval(false);
  try{S.game=parseGame(pgn,meta);S.mode="game";S.sel=null}catch(e){$("#gStatus").className="status err";$("#gStatus").textContent="Partie illisible : "+e.message;return false}
  S.ply=0;S.flipped=!!flip;S.ana=null;loadGameProfiles();
  show("vSummary");analyseGame();return true;
}

(()=>{const g=$("#games");if(!g||!window.ResizeObserver)return;let q=0;const snap=()=>{q=0;const m=g.style.maxHeight;g.style.maxHeight="";const h=g.getBoundingClientRect().height,v=Math.abs(h-Math.round(h))>.01?Math.floor(h)+"px":"";if(v!==m||v)g.style.maxHeight=v},go=()=>{if(!q)q=requestAnimationFrame(snap)};const ro=new ResizeObserver(go);ro.observe(g);for(let p=g.parentElement,k=0;p&&k<3;p=p.parentElement,k++){ro.observe(p);for(const c of p.children)if(c!==g)ro.observe(c)}addEventListener("resize",go);document.addEventListener("toggle",go,true);document.addEventListener("transitionend",go,true)})();

const DEMO_WORDS=["test"];
const DEMO=[
  {w:"Paul Morphy",b:"Duc de Brunswick et comte Isouard",y:"1858",d:"1858.11.02",e:"Opéra de Paris",n:"La partie de l'Opéra",r:"1-0",m:"1.e4 e5 2.Nf3 d6 3.d4 Bg4 4.dxe5 Bxf3 5.Qxf3 dxe5 6.Bc4 Nf6 7.Qb3 Qe7 8.Nc3 c6 9.Bg5 b5 10.Nxb5 cxb5 11.Bxb5+ Nbd7 12.O-O-O Rd8 13.Rxd7 Rxd7 14.Rd1 Qe6 15.Bxd7+ Nxd7 16.Qb8+ Nxb8 17.Rd8#"},
  {w:"Adolf Anderssen",b:"Lionel Kieseritzky",y:"1851",d:"1851.06.21",e:"Londres",n:"L'Immortelle",r:"1-0",m:"1.e4 e5 2.f4 exf4 3.Bc4 Qh4+ 4.Kf1 b5 5.Bxb5 Nf6 6.Nf3 Qh6 7.d3 Nh5 8.Nh4 Qg5 9.Nf5 c6 10.g4 Nf6 11.Rg1 cxb5 12.h4 Qg6 13.h5 Qg5 14.Qf3 Ng8 15.Bxf4 Qf6 16.Nc3 Bc5 17.Nd5 Qxb2 18.Bd6 Bxg1 19.e5 Qxa1+ 20.Ke2 Na6 21.Nxg7+ Kd8 22.Qf6+ Nxf6 23.Be7#"},
  {w:"Adolf Anderssen",b:"Jean Dufresne",y:"1852",d:"1852.??.??",e:"Berlin",n:"La Toujours Jeune",r:"1-0",m:"1.e4 e5 2.Nf3 Nc6 3.Bc4 Bc5 4.b4 Bxb4 5.c3 Ba5 6.d4 exd4 7.O-O d3 8.Qb3 Qf6 9.e5 Qg6 10.Re1 Nge7 11.Ba3 b5 12.Qxb5 Rb8 13.Qa4 Bb6 14.Nbd2 Bb7 15.Ne4 Qf5 16.Bxd3 Qh5 17.Nf6+ gxf6 18.exf6 Rg8 19.Rad1 Qxf3 20.Rxe7+ Nxe7 21.Qxd7+ Kxd7 22.Bf5+ Ke8 23.Bd7+ Kf8 24.Bxe7#"},
  {w:"Donald Byrne",b:"Bobby Fischer",y:"1956",d:"1956.10.17",e:"New York",n:"La partie du siècle",r:"0-1",m:"1.Nf3 Nf6 2.c4 g6 3.Nc3 Bg7 4.d4 O-O 5.Bf4 d5 6.Qb3 dxc4 7.Qxc4 c6 8.e4 Nbd7 9.Rd1 Nb6 10.Qc5 Bg4 11.Bg5 Na4 12.Qa3 Nxc3 13.bxc3 Nxe4 14.Bxe7 Qb6 15.Bc4 Nxc3 16.Bc5 Rfe8+ 17.Kf1 Be6 18.Bxb6 Bxc4+ 19.Kg1 Ne2+ 20.Kf1 Nxd4+ 21.Kg1 Ne2+ 22.Kf1 Nc3+ 23.Kg1 axb6 24.Qb4 Ra4 25.Qxb6 Nxd1 26.h3 Rxa2 27.Kh2 Nxf2 28.Re1 Rxe1 29.Qd8+ Bf8 30.Nxe1 Bd5 31.Nf3 Ne4 32.Qb8 b5 33.h4 h5 34.Ne5 Kg7 35.Kg1 Bc5+ 36.Kf1 Ng3+ 37.Ke1 Bb4+ 38.Kd1 Bb3+ 39.Kc1 Ne2+ 40.Kb1 Nc3+ 41.Kc1 Rc2#"},
  {w:"Garry Kasparov",b:"Veselin Topalov",wr:"2812",br:"2700",y:"1999",d:"1999.01.20",e:"Wijk aan Zee",n:"La plus belle partie de Kasparov",r:"1-0",m:"1.e4 d6 2.d4 Nf6 3.Nc3 g6 4.Be3 Bg7 5.Qd2 c6 6.f3 b5 7.Nge2 Nbd7 8.Bh6 Bxh6 9.Qxh6 Bb7 10.a3 e5 11.O-O-O Qe7 12.Kb1 a6 13.Nc1 O-O-O 14.Nb3 exd4 15.Rxd4 c5 16.Rd1 Nb6 17.g3 Kb8 18.Na5 Ba8 19.Bh3 d5 20.Qf4+ Ka7 21.Rhe1 d4 22.Nd5 Nbxd5 23.exd5 Qd6 24.Rxd4 cxd4 25.Re7+ Kb6 26.Qxd4+ Kxa5 27.b4+ Ka4 28.Qc3 Qxd5 29.Ra7 Bb7 30.Rxb7 Qc4 31.Qxf6 Kxa3 32.Qxa6+ Kxb4 33.c3+ Kxc3 34.Qa1+ Kd2 35.Qb2+ Kd1 36.Bf1 Rd2 37.Rd7 Rxd7 38.Bxc4 bxc4 39.Qxh8 Rd3 40.Qa8 c3 41.Qa4+ Ke1 42.f4 f5 43.Kc1 Rd2 44.Qa7"},
  {w:"Richard Réti",b:"Savielly Tartakower",y:"1910",d:"1910.??.??",e:"Vienne",n:"Le mat éclair de Réti",r:"1-0",m:"1.e4 c6 2.d4 d5 3.Nc3 dxe4 4.Nxe4 Nf6 5.Qd3 e5 6.dxe5 Qa5+ 7.Bd2 Qxe5 8.O-O-O Nxe4 9.Qd8+ Kxd8 10.Bg5+ Kc7 11.Bd8#"},
  {w:"Edward Lasker",b:"George Thomas",y:"1912",d:"1912.10.29",e:"Londres",n:"La chasse au roi",r:"1-0",m:"1.d4 e6 2.Nf3 f5 3.Nc3 Nf6 4.Bg5 Be7 5.Bxf6 Bxf6 6.e4 fxe4 7.Nxe4 b6 8.Ne5 O-O 9.Bd3 Bb7 10.Qh5 Qe7 11.Qxh7+ Kxh7 12.Nxf6+ Kh6 13.Neg4+ Kg5 14.h4+ Kf4 15.g3+ Kf3 16.Be2+ Kg2 17.Rh2+ Kg1 18.Kd2#"},
  {w:"Stepan Levitsky",b:"Frank Marshall",y:"1912",d:"1912.07.20",e:"Breslau",n:"La pluie de pièces d'or",r:"0-1",m:"1.d4 e6 2.e4 d5 3.Nc3 c5 4.Nf3 Nc6 5.exd5 exd5 6.Be2 Nf6 7.O-O Be7 8.Bg5 O-O 9.dxc5 Be6 10.Nd4 Bxc5 11.Nxe6 fxe6 12.Bg4 Qd6 13.Bh3 Rae8 14.Qd2 Bb4 15.Bxf6 Rxf6 16.Rad1 Qc5 17.Qe2 Bxc3 18.bxc3 Qxc3 19.Rxd5 Nd4 20.Qh5 Ref8 21.Re5 Rh6 22.Qg5 Rxh3 23.Rc5 Qg3"},
  {w:"Georg Rotlewi",b:"Akiba Rubinstein",y:"1907",d:"1907.12.26",e:"Łódź",n:"L'immortelle de Rubinstein",r:"0-1",m:"1.d4 d5 2.Nf3 e6 3.e3 c5 4.c4 Nc6 5.Nc3 Nf6 6.dxc5 Bxc5 7.a3 a6 8.b4 Bd6 9.Bb2 O-O 10.Qd2 Qe7 11.Bd3 dxc4 12.Bxc4 b5 13.Bd3 Rd8 14.Qe2 Bb7 15.O-O Ne5 16.Nxe5 Bxe5 17.f4 Bc7 18.e4 Rac8 19.e5 Bb6+ 20.Kh1 Ng4 21.Be4 Qh4 22.g3 Rxc3 23.gxh4 Rd2 24.Qxd2 Bxe4+ 25.Qg2 Rh3"},
  {w:"Deep Blue",b:"Garry Kasparov",br:"2785",y:"1997",d:"1997.05.11",e:"New York",n:"La machine bat le champion",r:"1-0",m:"1.e4 c6 2.d4 d5 3.Nc3 dxe4 4.Nxe4 Nd7 5.Ng5 Ngf6 6.Bd3 e6 7.N1f3 h6 8.Nxe6 Qe7 9.O-O fxe6 10.Bg6+ Kd8 11.Bf4 b5 12.a4 Bb7 13.Re1 Nd5 14.Bg3 Kc8 15.axb5 cxb5 16.Qd3 Bc6 17.Bf5 exf5 18.Rxe7 Bxe7 19.c4"}
];
function demoPgn(x){return `[Event "${x.n}"]\n[Site "${x.e}"]\n[Date "${x.d}"]\n[White "${x.w}"]\n[Black "${x.b}"]\n[Result "${x.r}"]\n`+(x.wr?`[WhiteElo "${x.wr}"]\n`:"")+(x.br?`[BlackElo "${x.br}"]\n`:"")+`\n${x.m} ${x.r}`}
function isDemo(name){return DEMO_WORDS.includes(name.trim().toLowerCase())}
function showDemo(){
  archives=[];games=DEMO.map((x,k)=>({demo:k,pgn:demoPgn(x),white:{username:x.w,rating:x.wr||""},black:{username:x.b,rating:x.br||""},url:"demo-"+k}));
  $("#gStatus").className="status";$("#fetchNote").hidden=true;monthReset();
  $("#gStatus").textContent="";
  $("#games").innerHTML=DEMO.map((x,k)=>{const r=x.r==="1-0"?"w":x.r==="0-1"?"b":"";
    return `<button class="game demo" data-k="${k}"><span class="tc" title="Partie célèbre"><svg viewBox="0 0 24 24"><path d="M12 3l2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.5 6.6 19.5l1.2-6L3.3 9.3l6.1-.7z" fill="#e3aa24"/></svg></span><span class="gav ${r==="b"?"b":"w"}">${AV_PAWN}</span><span class="who"><div class="gn"><b>${esc(x.n)}</b> <span class="muted">${esc(x.y)}</span></div><div class="meta">${esc(x.w)} – ${esc(x.b)} · ${esc(x.r)}</div></span></button>`}).join("");
}

const PROF={},PROFD={},PROF_TTL=864e5,profQ=[];let profRun=0;
const XFLAG={XA:["ic","Îles Canaries"],UK:["gb","Royaume-Uni"],XE:["gb-eng","Angleterre"],XS:["gb-sct","Écosse"],XW:["gb-wls","Pays de Galles"],XB:["es-pv","Pays basque"],XC:["es-ct","Catalogne"],XG:["es-ga","Galice"],XK:["xk","Kosovo"],EU:["eu","Union européenne"],XX:[null,"International"]};
const FLAGS=new Set("ad,ae,af,ag,ai,al,am,ao,aq,ar,arab,as,at,au,aw,ax,az,ba,bb,bd,be,bf,bg,bh,bi,bj,bl,bm,bn,bo,bq,br,bs,bt,bv,bw,by,bz,ca,cc,cd,cefta,cf,cg,ch,ci,ck,cl,cm,cn,co,cp,cr,cu,cv,cw,cx,cy,cz,de,dg,dj,dk,dm,do,dz,eac,ec,ee,eg,eh,er,es,es-ct,es-ga,es-pv,et,eu,fi,fj,fk,fm,fo,fr,ga,gb,gb-eng,gb-nir,gb-sct,gb-wls,gd,ge,gf,gg,gh,gi,gl,gm,gn,gp,gq,gr,gs,gt,gu,gw,gy,hk,hm,hn,hr,ht,hu,ic,id,ie,il,im,in,io,iq,ir,is,it,je,jm,jo,jp,ke,kg,kh,ki,km,kn,kp,kr,kw,ky,kz,la,lb,lc,li,lk,lr,ls,lt,lu,lv,ly,ma,mc,md,me,mf,mg,mh,mk,ml,mm,mn,mo,mp,mq,mr,ms,mt,mu,mv,mw,mx,my,mz,na,nc,ne,nf,ng,ni,nl,no,np,nr,nu,nz,om,pa,pc,pe,pf,pg,ph,pk,pl,pm,pn,pr,ps,pt,pw,py,qa,re,ro,rs,ru,rw,sa,sb,sc,sd,se,sg,sh,sh-ac,sh-hl,sh-ta,si,sj,sk,sl,sm,sn,so,sr,ss,st,sv,sx,sy,sz,tc,td,tf,tg,th,tj,tk,tl,tm,tn,to,tr,tt,tv,tw,tz,ua,ug,um,un,us,uy,uz,va,vc,ve,vg,vi,vn,vu,wf,ws,xk,xx,ye,yt,za,zm,zw".split(","));
let regionNames=null;try{regionNames=new Intl.DisplayNames(["fr"],{type:"region"})}catch(e){}
function profName(n){return /^[A-Za-z0-9_-]{3,25}$/.test(n||"")?n.toLowerCase():null}
function profOf(p){const k=p&&p.cc&&profName(p.name);return k?PROFD[k]||null:null}
function profPump(){while(profRun<2&&profQ.length){const j=profQ.shift();profRun++;
  const go=n=>fetch(`https://api.chess.com/pub/player/${encodeURIComponent(j.k)}`).then(r=>r.ok?r.json():r.status===404||r.status===410?{gone:1}:Promise.reject(r.status)).catch(()=>n<3?new Promise(res=>setTimeout(res,800*2**n)).then(()=>go(n+1)):null);
  go(0).then(x=>{profRun--;j.r(x);profPump()})}}
function getProfile(name){const k=profName(name);if(!k)return Promise.resolve(null);if(PROF[k])return PROF[k];
  let c=null;try{c=JSON.parse(localStorage.getItem("prof:"+k)||"null")}catch(e){}
  if(c&&Date.now()-c.t<PROF_TTL){PROFD[k]=c.d;queueMicrotask(()=>profChanged(k));return PROF[k]=Promise.resolve(c.d)}
  return PROF[k]=new Promise(r=>{profQ.push({k,r});profPump()}).then(j=>{if(!j){setTimeout(()=>{delete PROF[k]},6e4);return null}if(j.gone)return null;
    const cc=(j.country||"").split("/").pop().toUpperCase()||null;
    const d={avatar:AV_RE.test(j.avatar||"")?j.avatar:null,cc,title:j.title||null,status:j.status||null,streamer:!!j.is_streamer,verified:!!j.verified,league:j.league||null,name:j.name||null,url:j.url||null};
    PROFD[k]=d;try{localStorage.setItem("prof:"+k,JSON.stringify({t:Date.now(),d}))}catch(e){}profChanged(k);return d})}
const PSTD={},PST={};
function getStats(name){const k=profName(name);if(!k)return Promise.resolve(null);if(PST[k])return PST[k];
  let c=null;try{c=JSON.parse(localStorage.getItem("pst:"+k)||"null")}catch(e){}
  if(c&&Date.now()-c.t<36e5){PSTD[k]=c.d;return PST[k]=Promise.resolve(c.d)}
  return PST[k]=fetch(`https://api.chess.com/pub/player/${encodeURIComponent(k)}/stats`).then(r=>r.ok?r.json():null).catch(()=>null).then(j=>{if(!j){setTimeout(()=>{delete PST[k]},6e4);return null}
    let best=null;for(const t of ["chess_rapid","chess_blitz","chess_bullet","chess_daily"]){const l=j[t]&&j[t].last;if(l&&+l.rating>0&&(!best||(+l.date||0)>best.date))best={r:+l.rating,date:+l.date||0}}
    const d={r:best?best.r:null};PSTD[k]=d;try{localStorage.setItem("pst:"+k,JSON.stringify({t:Date.now(),d}))}catch(e){}if(typeof stRender==="function")stRender();return d})}
function flagHtml(cc){if(!cc)return"";let f=cc.toLowerCase(),n=null;
  if(XFLAG[cc]){[f,n]=XFLAG[cc]}else{try{n=regionNames&&regionNames.of(cc)}catch(e){}}
  if(!f||!FLAGS.has(f))return"";return `<span class="flag" role="img" aria-label="${esc(n||cc)}" title="${esc(n||cc)}" style="background-image:url(assets/flags/${f}.svg)"></span>`}
const LEAGUE_FR={Wood:"Bois",Stone:"Pierre",Bronze:"Bronze",Silver:"Argent",Crystal:"Cristal",Elite:"Élite",Champion:"Champion",Legend:"Légende"};
function badgesHtml(d){if(!d)return"";let h="";
  if(d.title)h+=`<span class="ttag" title="Titre FIDE">${esc(d.title)}</span>`;
  return h}
function extrasHtml(d){if(!d)return"";let h=flagHtml(d.cc);
  if(d.status==="premium")h+=`<span class="pbadge prem" title="Membre Premium"><svg viewBox="0 0 24 24"><path d="M7 3h10l4 6-9 12L3 9z"/></svg></span>`;
  if(d.status==="staff"||d.status==="mod")h+=`<span class="stag">${d.status==="mod"?"Modérateur":"Staff"}</span>`;
  if(d.verified)h+=`<span class="pbadge ver" title="Compte vérifié"><svg viewBox="0 0 24 24"><path d="M12 2l2.4 2.1 3.2-.3.8 3.1 2.8 1.6-1.2 3 1.2 3-2.8 1.6-.8 3.1-3.2-.3L12 22l-2.4-2.1-3.2.3-.8-3.1-2.8-1.6 1.2-3-1.2-3 2.8-1.6.8-3.1 3.2.3zm-1.2 13.6 5.9-5.9-1.4-1.4-4.5 4.5-2.1-2.1-1.4 1.4z"/></svg></span>`;
  if(d.streamer)h+=`<span class="pbadge str" title="Streamer"><svg viewBox="0 0 24 24"><path d="M12 9.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM7.1 6.3l1.4 1.4a6 6 0 0 0 0 8.6l-1.4 1.4a8 8 0 0 1 0-11.4zm9.8 0a8 8 0 0 1 0 11.4l-1.4-1.4a6 6 0 0 0 0-8.6zM4.2 3.4l1.4 1.4a10 10 0 0 0 0 14.4l-1.4 1.4a12 12 0 0 1 0-17.2zm15.6 0a12 12 0 0 1 0 17.2l-1.4-1.4a10 10 0 0 0 0-14.4z"/></svg></span>`;
  return h}
function profTip(p,d){if(!d)return"";const t=[d.name,d.league?"Ligue "+(LEAGUE_FR[d.league]||d.league):null].filter(Boolean);return t.length?` title="${esc(t.join(" · "))}"`:""}
const AV_OK=new Set();
function avOk(el){AV_OK.add(el.getAttribute("src"));el.classList.add("ok")}
const AV_RE=/^https:\/\/images\.chesscomfiles\.com\//;
function avImg(d){if(!d||!d.avatar||!AV_RE.test(d.avatar))return"";const ok=AV_OK.has(d.avatar);return `<img class="avimg${ok?" ok now":""}" src="${esc(d.avatar)}" alt="" referrerpolicy="no-referrer">`}
document.addEventListener("load",e=>{const t=e.target;if(t.classList&&t.classList.contains("avimg"))avOk(t)},true);
document.addEventListener("error",e=>{const t=e.target;if(t.classList&&t.classList.contains("avimg"))t.remove()},true);
function loadGameProfiles(){const g=S.game;if(!g)return;for(const p of [g.white,g.black])if(p.cc)getProfile(p.name)}
function profChanged(k){
  if(typeof ACC!=="undefined"&&(k===ACC.me||ACC.list.includes(k))){accBtns();accRender()}
  const g=S.game;if(g&&S.mode==="game"&&[g.white,g.black].some(p=>p.cc&&profName(p.name)===k)){renderPlayers();if(!$("#vSummary").hidden)renderSummary()}
  document.querySelectorAll(`#games [data-u="${k}"]`).forEach(el=>{const d=PROFD[k];const a=el.querySelector(".gav");if(a&&d&&d.avatar&&!a.querySelector("img"))a.insertAdjacentHTML("beforeend",avImg(d));const x=el.querySelector(".gx"),y=el.querySelector(".gx1");if(x)x.innerHTML=extrasHtml(d);if(y)y.innerHTML=badgesHtml(d)})}

const ACC={me:null,list:[],busy:false,err:""};
(()=>{try{ACC.list=JSON.parse(store.get("comptes")||"[]")}catch(e){ACC.list=[]}ACC.me=store.get("compte")||null;
  const legacy=(store.get("pseudo")||"").trim().toLowerCase();
  if(!ACC.me&&!store.get("compte:init")&&profName(legacy)){ACC.me=legacy;if(!ACC.list.includes(legacy))ACC.list.push(legacy);store.set("compte",legacy);store.set("comptes",JSON.stringify(ACC.list))}
  store.set("compte:init","1");
  if(ACC.me)for(const k of ["puz","drills"]){const v=store.get(k);if(v&&!store.get(k+":"+ACC.me)){store.set(k+":"+ACC.me,v)}if(v)try{localStorage.removeItem(k)}catch(e){}}})();
function accNom(n){const v=n&&store.get("nom:"+n);return v&&v.toLowerCase()===n?v:n}
function accKey(k){return k+":"+(ACC.me||"_")}
function accAv(name,cls){const d=name&&PROFD[name];if(name)getProfile(name);return `<span class="accav${cls?" "+cls:""}">${name?esc(name[0].toUpperCase()):ico("user")}${avImg(d)}</span>`}
function accBtns(){}
async function accCheck(name){try{const r=await fetch(`https://api.chess.com/pub/player/${encodeURIComponent(name)}`);if(r.status===404)return "none";if(!r.ok)return "net";const j=await r.json();if(j&&typeof j.username==="string"&&j.username.toLowerCase()===name)store.set("nom:"+name,j.username);return j&&j.username?"ok":"net"}catch(e){return "net"}}
async function accLogin(raw){const name=(raw||"").trim().toLowerCase();if(ACC.busy)return;
  if(!profName(name)){ACC.err="Un pseudo Chess.com contient de 3 à 25 lettres, chiffres, - ou _.";accRender();return}
  ACC.busy=true;ACC.err="";accRender();const r=await accCheck(name);ACC.busy=false;
  if(r==="none"){ACC.err=`Le pseudo « ${name} » n'existe pas sur Chess.com.`;accRender();return}
  accSet(name);if(r==="net")ACC.err="Chess.com ne répond pas : ton pseudo n'a pas pu être vérifié, mais ton profil est créé.";accRender()}
function accSet(name){ACC.me=name;if(name&&!ACC.list.includes(name))ACC.list.push(name);
  if(name)store.set("compte",name);else try{localStorage.removeItem("compte")}catch(e){}store.set("comptes",JSON.stringify(ACC.list));
  if(typeof PZ!=="undefined"){PZ.prog=null;PZ.all=null;PZ.cand=null;PZ.cur=null}if(typeof DK!=="undefined")DK.prog=null;
  if(name){$("#username").value=name;store.set("pseudo",name)}accBtns();accRender();
  const v=ALLV.find(x=>!$("#"+x).hidden),hm=HOME.find(h=>h[1]===v);if(hm&&MODES[hm[0]]&&MODES[hm[0]].enter)MODES[hm[0]].enter();if(v==="vGames"&&name&&S.me!==name)loadUser(name)}
function accForget(name){ACC.list=ACC.list.filter(x=>x!==name);for(const k of ["puz","drills"])try{localStorage.removeItem(k+":"+name)}catch(e){}if(ACC.me===name)accSet(null);else{store.set("comptes",JSON.stringify(ACC.list));accRender()}}
function accStats(name){const mine=[...LIB.values()].filter(r=>r.meColor&&(r[r.meColor==="w"?"white":"black"].name||"").toLowerCase()===name);
  let pz={},dk={};try{pz=JSON.parse(store.get("puz:"+name)||"{}");dk=JSON.parse(store.get("drills:"+name)||"{}")}catch(e){}
  return {games:new Set(mine.map(r=>r.id)).size,pzN:Object.values(pz).filter(e=>e.last===1).length,dkN:Object.values(dk).filter(e=>e.ok).length,mine,pz,dk}}
function accExport(){const s=accStats(ACC.me),data={app:"chess-review",v:1,at:new Date().toISOString(),compte:ACC.me,puzzles:s.pz,finales:s.dk,parties:s.mine};
  const url=URL.createObjectURL(new Blob([JSON.stringify(data)],{type:"application/json"})),a=document.createElement("a");a.href=url;a.download=`chess-review-${ACC.me}.json`;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),5000)}
async function accImport(file){let d=null;try{d=JSON.parse(await file.text())}catch(e){}
  if(!d||d.app!=="chess-review"||!profName(d.compte)){ACC.err="Ce fichier n'est pas une sauvegarde Chess Review.";accRender();return}
  const name=d.compte.toLowerCase();let n=0;
  for(const r of Array.isArray(d.parties)?d.parties:[]){if(!r||typeof r.k!=="string"||typeof r.pgn!=="string"||!Array.isArray(r.evals)||!r.sum)continue;if(!LIB.has(r.k)){libFresh(r);LIB.set(r.k,r);await idbPut("games",r);n++}}
  const merge=(k,src,pick)=>{let cur={};try{cur=JSON.parse(store.get(k)||"{}")}catch(e){}if(src&&typeof src==="object")for(const [id,e] of Object.entries(src))if(e&&typeof e==="object"&&(!cur[id]||pick(e,cur[id])))cur[id]=e;store.set(k,JSON.stringify(cur))};
  merge("puz:"+name,d.puzzles,(a,b)=>(a.t||0)>(b.t||0));merge("drills:"+name,d.finales,(a,b)=>(a.ok||0)>(b.ok||0));
  accSet(name);libChanged();ACC.err="";ACC.note=`Sauvegarde importée : ${n} nouvelle${n>1?"s":""} partie${n>1?"s":""} analysée${n>1?"s":""}.`;accRender()}
function accSection(me){return `<div class="sep"></div>`+accInner(me)}
function accInner(me){const others=ACC.list.filter(x=>x!==me);let h="";
  if(me)h+=`<div class="row2"><button class="cbtn" id="accExp" type="button">${sti("down")}Exporter</button><button class="cbtn" id="accImp" type="button">${sti("up")}Importer</button></div>`;
  else h+=`<form class="row accrowf" id="accForm"><input class="field" id="accIn" placeholder="pseudo chess.com" autocomplete="off" spellcheck="false" autocapitalize="off" autocorrect="off" aria-label="Pseudo chess.com"><button class="cbtn go" type="submit"${ACC.busy?" disabled":""}>${ACC.busy?'<span class="spin"></span>':sti("login")+"Connexion"}</button></form>
      
      <button class="cbtn big" id="accImp" type="button">${sti("up")}Importer une sauvegarde</button>`;
  if(ACC.err)h+=`<div class="status err">${esc(ACC.err)}</div>`;if(ACC.note)h+=`<div class="status">${esc(ACC.note)}</div>`;
  if(others.length)h+=`<div class="${me?"sth":"ssec"}">${me?"Changer de profil":"Profils sur cet appareil"}</div><div class="dklist">${others.map(n=>`<div class="accrow"><button class="accsw" type="button" data-sw="${esc(n)}">${accAv(n)}<span>${esc(accNom(n))}</span></button><button class="hb accx" type="button" data-fg="${esc(n)}" aria-label="Oublier ${esc(n)}">${ico("close")}</button></div>`).join("")}</div>`;
  return h+`<input type="file" id="accFile" accept="application/json,.json" hidden>`}
function accBind(root){const on=(id,f)=>{const b=root.querySelector(id);if(b)b.onclick=f};
  on("#accExp",accExport);on("#accImp",()=>root.querySelector("#accFile").click());on("#accOut",()=>{ACC.note="";accSet(null)});
  const fi=root.querySelector("#accFile");if(fi)fi.onchange=e=>{const f=e.target.files[0];if(f)accImport(f)};
  const f=root.querySelector("#accForm");if(f){f.onsubmit=e=>{e.preventDefault();ACC.note="";accLogin(root.querySelector("#accIn").value)}}
  root.querySelectorAll("[data-sw]").forEach(b=>b.onclick=()=>{ACC.err="";ACC.note="";accSet(b.dataset.sw)});
  root.querySelectorAll("[data-fg]").forEach(b=>b.onclick=()=>accForget(b.dataset.fg))}
function accRender(){if($("#vStats")&&!$("#vStats").hidden&&typeof stRender==="function"){const v=$("#accIn")&&$("#accIn").value;stRender();const i=$("#accIn");if(i&&v)i.value=v}}
function accPrompt(txt){return `<div class="coach">${bubble("",`<p class="one">${txt}</p>`)}</div><button class="cbtn go big wide" type="button" data-home-go="stats">${sti("login")}Me connecter avec mon pseudo</button>`}


const HOME=[["games","vGames","Parties",'<path d="M4 4h16v16H4zm2 2v3h3V6zm6 0v3h3V6zM9 9v3h3V9zm6 0v3h3V9zM6 12v3h3v-3zm6 0v3h3v-3zm-3 3v3h3v-3zm6 0v3h3v-3z"/>'],["play","vPlay","Jouer",'<path d="M4 4h16v16H4zm2 2v3h3V6zm6 0v3h3V6zM9 9v3h3V9zm6 0v3h3V9zM6 12v3h3v-3zm6 0v3h3v-3zm-3 3v3h3v-3zm6 0v3h3v-3z"/>'],["puz","vPuz","Puzzles",'<path d="M10 3a2.5 2.5 0 0 1 2.5 2.5V6H16a1 1 0 0 1 1 1v3.5h.5a2.5 2.5 0 0 1 0 5H17V19a1 1 0 0 1-1 1h-3.5v-.5a2.5 2.5 0 0 0-5 0v.5H4a1 1 0 0 1-1-1v-3.5h.5a2.5 2.5 0 0 0 0-5H3V7a1 1 0 0 1 1-1h3.5v-.5A2.5 2.5 0 0 1 10 3z"/>'],["end","vEnd","Finales",'<path d="M5 3h2v18H5zm3 1h11l-2.5 4L19 12H8z"/>'],["stats","vStats","Profil",'<path d="M12 12a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9zm0 2c-4.4 0-8 2.2-8 5v2h16v-2c0-2.8-3.6-5-8-5z"/>']];
const TABS=[["games","Analyser","search"],["play","Jouer","board"],["train","S'entra\u00eener","puzzle"],["stats","Profil","user"]];
const TRAINV=["vPuz","vEnd"];
function tabOf(v){return TRAINV.includes(v)?"train":(HOME.find(h=>h[1]===v)||[])[0]}
const HOMEV=HOME.map(h=>h[1]);
const ALLV=["vGames","vStats","vPuz","vEnd","vPlay","vSummary","vReview"];
const MODES={};
(()=>{
  for(const [k,id] of HOME){const v=$("#"+id);
    const nav=document.createElement("div");nav.className="tabs hnav";nav.setAttribute("role","tablist");
    const t0=tabOf(id);nav.innerHTML=TABS.map(([k2,lab,ic])=>`<button class="tab${k2===t0?" on":""}" data-home-go="${k2}" role="tab" aria-selected="${k2===t0}" type="button">${ico(ic)}<span>${lab}</span></button>`).join("");
    v.insertBefore(nav,v.firstChild);
    if(TRAINV.includes(id)){const sg=document.createElement("div");sg.className="tseg";sg.innerHTML=`<div class="row2" role="tablist">${[["vPuz","Puzzles","puzzle"],["vEnd","Finales","flag"]].map(([w,l,i2])=>`<button type="button" role="tab" data-train="${w}" class="cbtn${w===id?" on":""}" aria-selected="${w===id}">${sti(i2)}${l}</button>`).join("")}</div>`;nav.after(sg)}}
  const old=$("#vReview .tabs"),gn=document.createElement("div");gn.className="tabs hnav gnav";gn.id="gnav";gn.hidden=true;gn.setAttribute("role","tablist");
  gn.innerHTML=`<button class="tab back" id="gBack" type="button" aria-label="Retour">${ico("back")}</button><button class="tab" id="tabSum" type="button" role="tab">${ico("chart")}<span>Bilan</span></button>`;
  for(const b of [...old.querySelectorAll(".tab")]){const sv=b.querySelector("svg"),t=b.textContent.trim();b.innerHTML="";if(sv)b.appendChild(sv);b.insertAdjacentHTML("beforeend",`<span>${t}</span>`);gn.appendChild(b)}
  old.remove();const P=$("#panel");P.insertBefore(gn,P.firstChild)})();
const BACKL={vPlay:"Retour",vStats:"Retour au profil",vPuz:"Retour aux puzzles",vEnd:"Retour aux finales"};
function backTo(){return S.from&&HOMEV.includes(S.from)?S.from:"vGames"}
function gnavSync(v){const g=$("#gnav");if(!g)return;const bt=backTo(),bl=bt==="vPlay"?(typeof PL!=="undefined"&&PL.state!=="setup"?"Retour à la partie":"Retour à l'échiquier"):BACKL[bt]||"Nouvelle partie";const bi=BACKL[backTo()]?"back":"plus";for(const b of [$("#newGame"),$("#revNew .cbtn")])if(b)b.innerHTML=sti(bi)+`<span>${bl}</span>`;const on=v==="vSummary"||v==="vReview";g.hidden=!on;if(!on)return;const done=!!(S.ana&&S.ana.done);
  $("#tabSum").classList.toggle("on",v==="vSummary");$("#tabSum").setAttribute("aria-selected",v==="vSummary");
  for(const [id,t] of [["#tabCoach","coach"],["#tabEngine","engine"]]){const b=$(id),a=v==="vReview"&&S.tab===t;b.classList.toggle("on",a);b.setAttribute("aria-selected",a);b.disabled=!done}}
document.addEventListener("click",e=>{const t=e.target.closest("[data-train]");if(t){store.set("train",t.dataset.train);show(t.dataset.train);return}
  const b=e.target.closest("[data-home-go]");if(!b)return;const g=b.dataset.homeGo;
  if(g==="train"){const cur=ALLV.find(v=>!$("#"+v).hidden);show(TRAINV.includes(cur)?cur:TRAINV.includes(store.get("train"))?store.get("train"):"vPuz");return}
  const h=HOME.find(x=>x[0]===g);if(h)show(h[1])});
function setNoEval(on){document.documentElement.classList.toggle("noeval",!!on)}
function modeLeave(){const m=MODES[S.mode];if(m&&m.leave)m.leave();setNoEval(false)}

function buildSandbox(sans,fen0){
  const g=fen0?new Chess(fen0):new Chess(),fens=[g.fen()],moves=[];
  for(const s of sans){const before=g.fen(),legal=g.moves().length,m=g.move(s);
    moves.push({san:m.san,from:m.from,to:m.to,piece:m.piece,captured:m.captured,promotion:m.promotion,color:m.color,uci:m.from+m.to+(m.promotion||""),fenBefore:before,fenAfter:g.fen(),legal});fens.push(g.fen())}
  let opening=null,bookUntil=0;
  for(let i=1;i<fens.length;i++){const k=fens[i].split(" ").slice(0,2).join(" ");if(ECO[k]){opening=ECO[k];if(bookUntil===i-1)bookUntil=i}}
  const end=endState(fens),result=!end?"*":end.type==="mate"?(g.turn()==="w"?"0-1":"1-0"):"1/2-1/2";
  return {headers:{},moves,fens,clocks:[],opening,bookUntil,white:{name:"Blancs",rating:""},black:{name:"Noirs",rating:""},result,termination:"",id:"sandbox:"+(fen0?fen0+"|":"")+sans.join(" ")};
}
const EVMODES=["sandbox"];
function enterSandbox(){setNoEval(false);S.mode="sandbox";S.ana=null;S.sel=null;S.var=null;S.inVar=false;S.retry=null;stopAuto();
  S.game=buildSandbox(S.sb.sans,S.sb.fen0);S.ply=S.sb.sans.length;S.flipped=false;S.sbEval=null;
  setLevel(S.game);sbStatus();sbEval()}
function sbSet(sans){S.sb.sans=sans;sbKeep();S.game=buildSandbox(sans,S.sb.fen0);S.ply=sans.length;S.sel=null;renderAll();sbStatus();sbEval()}
function sbStatus(){
  const c=new Chess(S.game.fens[S.ply]),side=c.turn()==="w"?"Blancs":"Noirs";let txt;
  const end=endState(S.game.fens.slice(0,S.ply+1));
  const parts=[];if(end)parts.push(end.txt);else if(c.in_check())parts.push(`Les ${side} sont en échec`);
  txt=parts.join(" · ");
  $("#sbStatus").textContent="";$("#sbStatus").hidden=true;
  document.querySelectorAll("[data-sban]").forEach(b=>b.disabled=S.sb.sans.length<2);$("#sbUndo").disabled=S.ply===0;if(typeof plRender==="function"&&S.mode==="sandbox")plRender();
}
function sbPlay(m){
  if(S.sb.sans[S.ply]===m.san){setPly(S.ply+1);return}
  sbSet(S.sb.sans.slice(0,S.ply).concat(m.san));
}
const SBL=new Map();
function sbEvOf(fen){return posCache.get(posKey(fen))||null}
function sbInfo(m){return m?SBL.get(m.fenBefore+"|"+m.uci)||null:null}
async function sbLive(){const g=S.game,p=S.ply,fen=g.fens[p],ok=()=>S.mode==="sandbox"&&S.game===g&&S.ply===p&&S.opt.live;
  const m=p>0?g.moves[p-1]:null;let before=null;
  if(m&&!sbInfo(m)){before=await evalPos(m.fenBefore,true,1);if(!ok())return}
  const after=await evalPos(fen,true,1);if(!ok()||!after)return;
  S.sbEval={cp:after.cp,mate:after.mate};
  if(m&&before&&!sbInfo(m)){const pm=p>1?g.moves[p-2]:null,pi=sbInfo(pm);SBL.set(m.fenBefore+"|"+m.uci,classifyMove(m,before,after,pi&&pi.cls,p<=g.bookUntil))}
  S.noAnim=true;renderEvalBar();renderBoard();syncArrows()}
async function sbEval(){
  if(!EVMODES.includes(S.mode))return;if(S.opt.live){sbLive().catch(()=>{});return}const fen=S.game.fens[S.ply];
  const t=terminalEval(fen)||(isRepetition(S.game.fens.slice(0,S.ply+1))?{cp:0,mate:null,lines:[],pv:[]}:null);if(t){S.sbEval=t;renderEvalBar();return}
  try{const eng=await startEngine();const r=await eng.analyse(fen,16,1,true);if(!r)return;
    if(EVMODES.includes(S.mode)&&S.game.fens[S.ply]===fen){S.sbEval={cp:r.best?r.best.cp:0,mate:r.best?r.best.mate:null};renderEvalBar()}
  }catch(e){}
}
$("#sbUndo").onclick=()=>{if(S.ply>0)sbSet(S.sb.sans.slice(0,S.ply-1))};
$("#sbReset").onclick=()=>{S.sb.fen0=null;PL.fromPos=false;sbSet([])};
document.addEventListener("click",e=>{if(!e.target.closest("[data-sban]"))return;if(S.sb.sans.length<2)return;S.mode="game";S.sel=null;S.game=buildSandbox(S.sb.sans,S.sb.fen0);S.ply=0;S.ana=null;show("vSummary");analyseGame()});

const LIBV=2;let LIBDB=null,LIB=new Map(),LIBREADY=null,LIBOK=false;
function libOpen(){if(LIBDB)return Promise.resolve(LIBDB);return new Promise((res,rej)=>{let q;try{q=indexedDB.open("chessreview",1)}catch(e){rej(e);return}
  q.onupgradeneeded=()=>{const d=q.result;if(!d.objectStoreNames.contains("games"))d.createObjectStore("games",{keyPath:"k"});if(!d.objectStoreNames.contains("pgns"))d.createObjectStore("pgns",{keyPath:"url"});if(!d.objectStoreNames.contains("kv"))d.createObjectStore("kv")};
  q.onsuccess=()=>{LIBDB=q.result;res(LIBDB)};q.onerror=()=>rej(q.error)})}
function idbReq(store,mode,fn){return libOpen().then(d=>new Promise((res,rej)=>{const t=d.transaction(store,mode),s=t.objectStore(store);let out;const r=fn(s);if(r)r.onsuccess=()=>{out=r.result};t.oncomplete=()=>res(out);t.onerror=t.onabort=()=>rej(t.error)}))}
function idbAll(store){return idbReq(store,"readonly",s=>s.getAll()).catch(()=>[])}
function idbPut(store,v,k){return idbReq(store,"readwrite",s=>k===undefined?s.put(v):s.put(v,k)).catch(()=>null)}
function idbGet(store,k){return idbReq(store,"readonly",s=>s.get(k)).catch(()=>null)}
function libLoad(){if(!LIBREADY)LIBREADY=idbAll("games").catch(()=>[]).then(all=>{for(const r of all){libFresh(r);LIB.set(r.k,r)}LIBOK=true;return LIB});return LIBREADY}
function libFresh(r){if(!r||!r.sum||r.sum.v===LIBV||!r.pgn||!Array.isArray(r.evals))return;try{r.sum=gameSummary(libGame(r),r.evals);idbPut("games",r)}catch(e){}}
function myName(){return ACC.me||""}
function hdrTime(h){const d=(h.EndDate||h.UTCDate||h.Date||"").replace(/\./g,"-"),t=h.EndTime||h.UTCTime||"00:00:00",v=Date.parse(d+"T"+t+"Z");return isNaN(v)?0:v}
function hdrTc(h){const tc=h.TimeControl||"",base=+tc.split("+")[0]||0,inc=+tc.split("+")[1]||0,tot=base+40*inc;return !tc||tc==="-"?"":/\//.test(tc)?"daily":tot<180?"bullet":tot<600?"blitz":"rapid"}
function withGame(g,evals,fn){const og=S.game,oa=S.ana,ob=Object.assign({},BSOFT);
  try{S.game=g;S.ana={evals,moves:[],done:true};setLevel(g);for(let i=1;i<g.fens.length;i++){const prev=S.ana.moves[i-2];S.ana.moves[i-1]=classify(g,evals,i-1,prev&&prev.cls)}anaSoftFallback();return fn(S.ana)}
  finally{S.game=og;S.ana=oa;if(og)setLevel(og);Object.assign(BSOFT,ob)}}
function gameSummary(g,evals){return withGame(g,evals,a=>{const side=c=>{const s=stats(c);return {acc:s.acc,counts:s.counts,ph:phaseAcc(c)}};
  return {v:LIBV,w:side("w"),b:side("b"),errs:a.moves.map((m,i)=>m&&["blunder","mistake","miss"].includes(m.cls)?[i,m.cls,+m.loss.toFixed(3)]:null).filter(Boolean)}})}
function libRec(g,evals,depth){const h=g.headers||{},me=myName(),wn=String(g.white.name||""),bn=String(g.black.name||"");
  return {k:anaKey(g,depth),id:g.id,pgn:g.pgn||"",engine:S.opt.engine,depth,at:Date.now(),date:hdrTime(h),tc:hdrTc(h),result:g.result,term:g.termination||"",
    white:{name:wn,rating:g.white.rating||""},black:{name:bn,rating:g.black.rating||""},
    meColor:me&&wn.toLowerCase()===me?"w":me&&bn.toLowerCase()===me?"b":null,opening:g.opening?String(g.opening).split("|").pop():null,evals,sum:gameSummary(g,evals)}}
function libSave(g,evals,depth){if(!g||!g.pgn||String(g.id).startsWith("sandbox:"))return;
  try{const r=libRec(g,evals,depth);LIB.set(r.k,r);idbPut("games",r).then(()=>libChanged())}catch(e){}}
let libSubs=[];function libChanged(){for(const f of libSubs)try{f()}catch(e){}}
function libFor(engine,depth){const out=new Map();for(const r of LIB.values())if(r.engine===engine&&r.depth===depth&&r.id)out.set(r.id,r);return out}
function libMine(){const me=myName();return [...LIB.values()].filter(r=>{if(!me)return false;const c=r.white.name.toLowerCase()===me?"w":r.black.name.toLowerCase()===me?"b":null;r.meColor=c;return !!c})}
function libDedupe(list){const by=new Map();for(const r of list){const k=r.id||r.k,o=by.get(k);if(!o||r.depth>o.depth||r.depth===o.depth&&r.at>o.at)by.set(k,r)}return [...by.values()]}
function libGame(r){return parseGame(r.pgn,{white:r.white,black:r.black,id:r.id})}

const B={tok:0,running:false,list:[],i:0,ok:0,fail:0,ui:null};
function batchStop(){if(!B.running)return;B.tok++;B.running=false;anaKill(ANA_POOL);if(B.ui)B.ui()}
async function batchRun(items,ui){batchStop();const tok=++B.tok,depth=+$("#depth").value;await libLoad();
  const have=libFor(S.opt.engine,depth);
  Object.assign(B,{running:true,list:items.filter(x=>!have.has(x.id)),i:0,ok:0,fail:0,ui,depth});if(ui)ui();
  while(B.i<B.list.length&&tok===B.tok){const x=B.list[B.i];let g=null;try{g=parseGame(x.pgn,x.meta)}catch(e){}
    if(g){const evals=[];const r=await anaRun(g,depth,{alive:()=>tok===B.tok,onRes:(i,ev)=>{evals[i]=ev;B.part=evals.filter(Boolean).length/g.fens.length;if(ui)ui()}});
      if(tok!==B.tok)return;
      if(r==="ok"){libSave(g,evals,depth);B.ok++}else{B.fail++;if(r==="nostart"){B.running=false;if(ui)ui();return}}}else B.fail++;
    B.part=0;B.i++;if(ui)ui()}
  if(tok===B.tok){B.running=false;if(ui)ui()}}
libLoad();
function batchUi(){
  const have=libFor(S.opt.engine,+$("#depth").value),me=myName();
  document.querySelectorAll("#games .gacc").forEach(el=>{const r=have.get(el.dataset.id);let t="";if(r&&r.sum){const c=r.white.name.toLowerCase()===me?"w":r.black.name.toLowerCase()===me?"b":null;const a=c&&r.sum[c].acc;if(a!=null)t=dec1(a)}
    el.textContent=t;el.title=t?"Ta précision dans cette partie":"";el.classList.toggle("on",!!t)});}
libSubs.push(()=>batchUi());
const IMP={name:null,items:null,busy:null};
async function importAll(name,onStep){name=(name||"").trim().toLowerCase();if(!name)throw new Error("pseudo");
  if(IMP.name===name&&IMP.items)return IMP.items;if(IMP.busy&&IMP.name===name)return IMP.busy;IMP.name=name;
  IMP.busy=(async()=>{const a=await getJSON(`https://api.chess.com/pub/player/${encodeURIComponent(name)}/games/archives`);
    const urls=(Array.isArray(a.archives)?a.archives:[]).filter(u=>typeof u==="string"&&/^https:\/\/api\.chess\.com\/pub\/player\/[^/]+\/games\/\d{4}\/\d{2}$/.test(u));
    const now=new Date(),cur=`${now.getUTCFullYear()}/${String(now.getUTCMonth()+1).padStart(2,"0")}`,out=[];let k=0;
    for(const u of urls){k++;if(onStep)onStep(k,urls.length);const old=!u.endsWith(cur);let list=old?await idbGet("kv","m:"+u):null;
      if(!list){try{const d=await getMonth(u);list=(d.games||[]).filter(x=>x.pgn&&(!x.rules||x.rules==="chess")).map(x=>({url:x.url,pgn:x.pgn,end_time:x.end_time,time_class:x.time_class,white:{username:x.white.username,rating:x.white.rating,result:x.white.result},black:{username:x.black.username,rating:x.black.rating,result:x.black.result}}));if(old)idbPut("kv",list,"m:"+u)}catch(e){list=[]}}
      out.push(...list)}
    out.sort((x,y)=>y.end_time-x.end_time);IMP.items=out;IMP.busy=null;return out})();
  try{return await IMP.busy}catch(e){IMP.busy=null;IMP.name=null;throw e}}
function itemOf(x){return {id:x.url,pgn:x.pgn,meta:{white:{name:x.white.username,rating:x.white.rating},black:{name:x.black.username,rating:x.black.rating},id:x.url}}}
function openLib(r){const flip=r.meColor==="b";openGame(r.pgn,{white:r.white,black:r.black,id:r.id},flip)}

const ST={tc:"all",n:0,imp:null};
const TCN={all:"Toutes les cadences",rapid:"Rapide",blitz:"Blitz",bullet:"Bullet",daily:"Quotidien"};
function stScore(r){const c=r.meColor;return r.result==="1/2-1/2"?.5:(r.result==="1-0")===(c==="w")&&r.result!=="*"?1:0}
function stMean(a){a=a.filter(x=>x!=null&&!isNaN(x));return a.length?a.reduce((x,y)=>x+y,0)/a.length:null}
function stData(){const all=libDedupe(libMine()).filter(r=>r.sum&&r.meColor).sort((a,b)=>(a.date||a.at)-(b.date||b.at));
  const tcs=[...new Set(all.map(r=>r.tc).filter(Boolean))];let list=ST.tc==="all"?all:all.filter(r=>r.tc===ST.tc);
  if(ST.n)list=list.slice(-ST.n);return {all,tcs,list}}
function stDate(r){return r.date?new Date(r.date).toLocaleDateString("fr-FR",{day:"numeric",month:"short",year:"2-digit"}):""}
function stOpp(r){return r.meColor==="w"?r.black.name:r.white.name}
const fr1=v=>dec1(v);
function stPhrase(list){const out=[],n=list.length,P=["l'ouverture","le milieu de partie","la finale"],d1=dec1;
  const per=k=>list.reduce((t,r)=>t+(r.sum[r.meColor].counts[k]||0),0)/n,bl=per("blunder"),mi=per("miss");
  if(bl>=.3)out.push(`Priorité : tes gaffes (${d1(bl)} par partie).`);
  if(mi>=.3)out.push(`Tu rates ${d1(mi)} occasion${mi>=1.95?"s":""} par partie.`);
  const ph=[0,1,2].map(p=>stMean(list.map(r=>r.sum[r.meColor].ph[p]))),ok=ph.map((v,i)=>[v,i]).filter(x=>x[0]!=null).sort((a,b)=>a[0]-b[0]);
  if(ok.length>1&&ok[ok.length-1][0]-ok[0][0]>=3)out.push(`Point faible : ${P[ok[0][1]]} (${fr1(ok[0][0])} de précision).`);
  const wa=stMean(list.filter(r=>r.meColor==="w").map(r=>r.sum.w.acc)),ba=stMean(list.filter(r=>r.meColor==="b").map(r=>r.sum.b.acc));
  if(wa!=null&&ba!=null&&Math.abs(wa-ba)>=4)out.push(`Tu joues mieux avec les ${wa>ba?"Blancs":"Noirs"}.`);
  const h=Math.floor(n/2);if(n>=8){const d=stMean(list.slice(h).map(r=>r.sum[r.meColor].acc))-stMean(list.slice(0,h).map(r=>r.sum[r.meColor].acc));if(Math.abs(d)>=1.5)out.push(`Ta précision ${d>0?"progresse":"baisse"} (${d>0?"+":"−"}${fr1(Math.abs(d))} points).`)}
  return out.length?[out.slice(0,2).join(" ")]:out}
function stTick(){const body=$("#stBody");if(!body||$("#vStats").hidden)return;const b=body.querySelector(".batch .bprog i"),t=body.querySelector(".batch .btxt .cnt");
  if(B.running&&B.list.length&&b&&t){b.style.width=(100*(B.i+(B.part||0))/B.list.length).toFixed(1)+"%";t.textContent=`Analyse de la partie ${Math.min(B.i+1,B.list.length)} sur ${B.list.length}…`;return}ST.lastI=B.running?B.i:-1;stRender()}
function stCol(list,c){const L=c?list.filter(r=>r.meColor===c):list;if(!L.length)return null;const me=r=>r.sum[r.meColor];
  const counts={};for(const k of ORDER)counts[k]=L.reduce((t,r)=>t+(me(r).counts[k]||0),0)/L.length;
  return {n:L.length,acc:stMean(L.map(r=>me(r).acc)),win:Math.round(100*stMean(L.map(r=>stScore(r)===1?1:0))),counts,
    ph:[0,1,2].map(p=>stMean(L.map(r=>me(r).ph[p])))}}
function stHead(me){const d=PROFD[me];getStats(me);const st=PSTD[me],elo=st&&st.r?st.r:"";
  return `<div class="prohd">${accAv(me,"big")}<div class="prot"><div class="accn">${esc(accNom(me))}${d?flagHtml(d.cc):""}<a class="extl" href="https://www.chess.com/member/${encodeURIComponent(me)}" target="_blank" rel="noopener noreferrer" aria-label="Voir le profil sur Chess.com" title="Voir le profil sur Chess.com">${ico("ext")}</a><button class="extl accout" id="accOut" type="button" aria-label="Se déconnecter" title="Se déconnecter">${ico("out")}</button></div>${elo?`<div class="prom">Elo ${esc(elo)}</div>`:""}</div></div>`}
function stRender(){const body=$("#stBody"),foot=$("#stFoot");if(!body||$("#vStats").hidden)return;const me=myName();
  if(!me){fillIn(body,accInner(null));accBind(body);foot.innerHTML="";return}
  if(!LIBOK){fillIn(body,`<div class="status"><span class="spin"></span>Chargement de ton profil…</div>`);foot.innerHTML="";return}
  const {all,tcs,list}=stData(),busy=B.running||!!ST.imp;
  foot.innerHTML=`<button class="cbtn go big" id="stGo" type="button"${busy?" disabled":""}>${sti("search")}Analyser mes parties</button>`;
  let h=stHead(me)+stBatchHtml();
  if(busy){fillIn(body,h);stBind();return}
  if(!list.length){fillIn(body,h+`<div class="status">${all.length?"Aucune partie analysée pour ce filtre.":"Aucune partie analysée pour l'instant."}</div>`+(all.length?stFilters(tcs):"")+accSection(me));stBind();accBind(body);return}
  h+=stFilters(tcs);
  const G=stCol(list,null),box=v=>`<span class="nbox w">${v}</span>`;
  h+=`<div class="sumgrid one"><span class="lab">Parties</span>${box(G.n)}<span class="lab">Taux de victoire</span>${box(G.win+" %")}<span class="lab">Précision</span>${box(dec1(G.acc))}</div>`;
  h+=`<div class="sep"></div><table class="counts one">`+ORDER.map(k=>`<tr><td class="lab">${CLS[k].fr}</td><td class="ic">${icon(k)}</td><td class="n" style="color:${CLS[k].hex}">${dec1(G.counts[k])}</td></tr>`).join("")+`</table>`;
  const cell=a=>{const k=phaseIcon(a);return k?`<span class="phi">${icon(k)}</span>`:""};
  h+=`<div class="sep"></div><table class="counts report one">`+PHASES.map((p,i)=>G.ph[i]==null?"":`<tr><td class="lab">${p}</td><td class="ic">${cell(G.ph[i])}</td><td class="n"><span class="pacc">${dec1(G.ph[i])}</span></td></tr>`).join("")+`</table>`;
  fillIn(body,h+accSection(me));stBind();accBind(body)}
function stFilters(tcs){if(tcs.length<2)return "";return `<div class="srow stf1"><span>Cadence</span><select class="field sm" id="stTc" aria-label="Cadence">${["all",...tcs].map(k=>`<option value="${k}"${ST.tc===k?" selected":""}>${TCN[k]||k}</option>`).join("")}</select></div>`}
function stBatchHtml(){if(B.running&&B.list.length){const p=(B.i+(B.part||0))/B.list.length;return `<div class="batch"><div class="btxt"><span class="spin"></span><span class="cnt">Analyse de la partie ${Math.min(B.i+1,B.list.length)} sur ${B.list.length}…</span><button class="linkbtn" id="stStop" type="button">Arrêter</button></div><div class="bprog"><i style="width:${(p*100).toFixed(1)}%"></i></div></div>`}
  if(ST.imp)return `<div class="batch"><div class="btxt"><span class="spin"></span>${esc(ST.imp)}</div></div>`;return ""}
function stBind(){const g=$("#stGo");if(g)g.onclick=stGo;const s=$("#stStop");if(s)s.onclick=()=>batchStop();
  const t=$("#stTc");if(t)t.onchange=()=>{ST.tc=t.value;stRender()};
}
async function stGo(){const me=myName();if(!me)return;ST.imp="Récupération de tes parties sur Chess.com…";stRender();
  let items;try{items=await importAll(me,(k,n)=>{ST.imp=`Récupération de tes parties sur Chess.com… (${k}/${n} mois)`;stRender()})}catch(e){ST.imp=null;stRender();$("#stBody").insertAdjacentHTML("afterbegin",`<div class="status err">Impossible de joindre Chess.com pour le moment.</div>`);return}
  ST.imp=null;const have=libFor(S.opt.engine,+$("#depth").value),todo=items.filter(x=>!have.has(x.url)).slice(0,50);
  if(!todo.length){stRender();return}batchRun(todo.map(itemOf),()=>{stTick();batchUi()})}
MODES.stats={enter(){libLoad().then(stRender);stRender()}};
libSubs.push(()=>stRender());

MODES.games={enter(){const n=ACC.me||store.get("pseudo");if(n&&!S.me&&!isDemo(n)&&!$("#games").children.length)loadUser(n)}};

const PZ={cur:null,prog:null,cand:null,all:null},PZ_MAX=20,PZ_GAME=3;
function pzProg(){if(!PZ.prog)try{PZ.prog=JSON.parse(store.get(accKey("puz"))||"{}")}catch(e){PZ.prog={}}return PZ.prog}
function pzMark(id,ok){const p=pzProg(),e=p[id]||{s:0,f:0};if(ok)e.s++;else e.f++;e.t=Date.now();e.last=ok?1:0;p[id]=e;store.set(accKey("puz"),JSON.stringify(p))}
function pzBuild(){const out=[];
  for(const r of libDedupe(libMine())){if(!r.sum||!r.evals)continue;const me=r.meColor,one=[];
    for(const [i,cls,loss] of r.sum.errs){const col=i%2===0?"w":"b";if(col!==me)continue;const ev=r.evals[i];if(!ev||!ev.bestUci||ev.bestUci==="(none)")continue;
      if(wpMover(ev,me)<.5)continue;const pv=(ev.pv&&ev.pv.length&&ev.pv[0]===ev.bestUci?ev.pv:[ev.bestUci]).slice(0,7);
      one.push({id:r.k+":"+i,k:r.k,i,cls,loss,me,pv,date:r.date||r.at,opp:me==="w"?r.black:r.white,rec:r})}
    out.push(...one.sort((a,b)=>b.loss-a.loss).slice(0,PZ_GAME))}
  out.sort((a,b)=>b.date-a.date||a.i-b.i);PZ.cand=out;pzActive()}
let PZQ=null;
function pzQ(){if(!PZQ)try{PZQ=JSON.parse(store.get("pzq:1")||"{}")}catch(e){PZQ={}}return PZQ}
function pzActive(){const p=pzProg(),q=pzQ(),open=(PZ.cand||[]).filter(x=>{const e=p[x.id];return !(e&&e.last===1)&&q[x.id]!==0});
  PZ.all=open.filter(x=>q[x.id]===1).slice(0,PZ_MAX);
  if(PZ.all.length<PZ_MAX&&open.some(x=>q[x.id]==null))pzVerify()}
async function pzVerify(){if(PZ.busy)return;PZ.busy=true;const q=pzQ();
  try{const eng=await startEngine();
    for(;;){const p=pzProg(),open=(PZ.cand||[]).filter(x=>{const e=p[x.id];return !(e&&e.last===1)&&q[x.id]!==0});
      if(open.filter(x=>q[x.id]===1).length>=PZ_MAX)break;const x=open.find(x=>q[x.id]==null);if(!x)break;
      const fen=pzFen(x),r=await eng.analyse(fen,14,2);if(!r)break;const e=toEv(fen,r),me=x.me,mt=e.mate!=null&&e.mate!==0?(me==="w"?e.mate:-e.mate):null;
      const bw=wpMover(e,me),sw=e.secondCp==null&&e.secondMate==null?0:wpMover({cp:e.secondCp,mate:e.secondMate},me);
      q[x.id]=(mt>0&&mt<=5)||(bw>=.55&&bw-sw>=.15)?1:0;store.set("pzq:1",JSON.stringify(q))}}catch(e){}
  PZ.busy=false;const p=pzProg();PZ.all=(PZ.cand||[]).filter(x=>{const e=p[x.id];return !(e&&e.last===1)&&q[x.id]===1}).slice(0,PZ_MAX);if(!PZ.cur){const w=pzWant();if(w&&!$("#vPuz").hidden)pzLoad(w);else pzRender()}}
function pzSolLen(x){const g=new Chess(pzFen(x));let n=0;for(let k=0;k<x.pv.length;k+=2){const m=g.move({from:x.pv[k].slice(0,2),to:x.pv[k].slice(2,4),promotion:x.pv[k][4]});if(!m)break;n=k+1;
    if(g.in_checkmate()||k+1>=x.pv.length)break;const o=g.move({from:x.pv[k+1].slice(0,2),to:x.pv[k+1].slice(2,4),promotion:x.pv[k+1][4]});if(!o)break;
    const nx=x.pv[k+2];if(!nx||n>=5)break;const t=new Chess(g.fen()),mm=t.move({from:nx.slice(0,2),to:nx.slice(2,4),promotion:nx[4]});if(!mm||!(mm.captured||mm.san.includes("+")||mm.san.includes("#")||mm.promotion))break}
  return n}
function pzFen(x){if(!x.fen){const g=libGame(x.rec);x.fen=g.moves[x.i].fenBefore;x.played=g.moves[x.i];x.g=g}return x.fen}
function pzLoad(x){if(x)mobTop();PZ.cur=x;if(!x){if(S.mode!=="sandbox"){modeLeave();enterSandbox()}S.marks=null;pzRender();renderAll();return}setNoEval(true);
  pzFen(x);x.n=pzSolLen(x);Object.assign(x,{step:0,sans:[],state:"wait",failed:false,info:[],tries:0});
  S.flipped=x.me==="b";S.mode="puz";S.sel=null;S.marks=null;pzSync();S.noAnim=true;pzRender();renderAll()}
function pzResume(){const x=PZ.cur;if(x.state==="judging"||x.state==="ko"){x.sans.pop();x.info.length=x.sans.length;x.state="wait"}
  if(x.state==="reply"){const f=buildSandbox(x.sans,x.fen).fens,m=pzMoveObj(f[f.length-1],x.pv[x.step*2-1]);if(m){x.sans.push(m.san);x.info[x.sans.length-1]=null;x.state="wait"}else x.state="done"}
  setNoEval(true);S.flipped=x.me==="b";S.mode="puz";S.sel=null;pzSync();S.marks=null;if(x.hint&&x.state==="wait"){const u=x.pv[x.step*2];S.marks={fen:S.game.fens[S.ply],sqs:[u.slice(0,2)],arrows:[]}}S.noAnim=true;pzRender();renderAll()}
function pzSync(){const x=PZ.cur;S.game=buildSandbox(x.sans,x.fen);Object.assign(S.game,{white:x.me==="w"?{name:"Toi",rating:""}:x.opp,black:x.me==="b"?{name:"Toi",rating:""}:x.opp});
  S.ply=x.sans.length;S.ana={evals:[],moves:x.info,done:true}}
function pzMoveObj(fen,uci){const c=new Chess(fen);return c.move({from:uci.slice(0,2),to:uci.slice(2,4),promotion:uci[4]||"q"})}
function pzPush(san,cls){const x=PZ.cur;x.sans.push(san);x.info[x.sans.length-1]=cls?{cls}:null;pzSync();renderAll()}
async function pzMove(mv,fenB,fenA){const x=PZ.cur;if(!x||x.state!=="wait")return;const exp=x.pv[x.step*2],uci=mv.from+mv.to+(mv.promotion||"");
  const mate=new Chess(fenA).in_checkmate();
  if(uci===exp||mate){pzPush(mv.san,"best");pzAfterGood();return}
  x.state="judging";pzPush(mv.san,null);pzRender();
  let ok=false;try{const eng=await startEngine();const [a,b]=await Promise.all([eng.analyse(fenB,14,1),eng.analyse(fenA,14,1)]);
    if(a&&b&&PZ.cur===x&&S.mode==="puz"){const be=toEv(fenB,a),af=toEv(fenA,b),pm=playUci(fenB,uci),same=x.step===0&&x.played&&x.played.from+x.played.to+(x.played.promotion||"")===uci;
      const c=pm&&!same?classifyMove(pm,be,af,null,false):null;ok=!!c&&["best","brilliant","great","excellent"].includes(c.cls)&&wpMover(af,x.me)>=.5}}catch(e){}
  if(PZ.cur!==x||S.mode!=="puz")return;
  if(ok){x.info[x.sans.length-1]={cls:"excellent"};x.alt=true;pzSync();x.state="done";if(!x.failed)pzMark(x.id,true);renderAll();pzRender();return}
  x.info[x.sans.length-1]={cls:"miss"};pzSync();renderAll();if(!x.failed)pzMark(x.id,false);x.failed=true;x.tries++;x.state="ko";pzRender();
  setTimeout(()=>{if(PZ.cur!==x||x.state!=="ko"||S.mode!=="puz")return;x.sans.pop();x.info.length=x.sans.length;pzSync();S.noAnim=false;x.state="wait";renderAll();pzRender()},900)}
function pzAfterGood(){const x=PZ.cur;x.step++;
  const g=new Chess(S.game.fens[S.ply]);if(g.in_checkmate()||x.step*2-1>=x.n||!x.pv[x.step*2-1]){x.state="done";if(!x.failed)pzMark(x.id,true);pzRender();renderAll();return}
  x.state="reply";pzRender();
  setTimeout(()=>{if(PZ.cur!==x||S.mode!=="puz")return;const m=pzMoveObj(S.game.fens[S.ply],x.pv[x.step*2-1]);if(!m){x.state="done";pzRender();return}
    pzPush(m.san,null);x.state="wait";pzRender()},450)}
function pzSolution(){const x=PZ.cur;if(!x||x.state==="done"||x.state==="reply"||x.state==="judging")return;if(!x.failed){x.failed=true;pzMark(x.id,false)}
  const m=pzMoveObj(S.game.fens[S.ply],x.pv[x.step*2]);if(!m)return;x.state="show";pzPush(m.san,"best");
  setTimeout(()=>{if(PZ.cur!==x)return;x.state="wait";pzAfterGood()},500)}
function pzHint(){const x=PZ.cur;if(!x||x.state!=="wait")return;x.hint=true;if(!x.failed){x.failed=true;pzMark(x.id,false)}const u=x.pv[x.step*2];S.marks={fen:S.game.fens[S.ply],sqs:[u.slice(0,2)],arrows:[]};renderBoard();pzRender()}
function pzNext(){pzActive();const all=PZ.all||[],i=PZ.cur?all.indexOf(PZ.cur):-1,rest=all.slice(i+1).concat(all.slice(0,Math.max(0,i)));pzLoad(rest.find(x=>pzSt(x)!=="ok")||null)}
function pzSt(x){const e=pzProg()[x.id];return !e?"todo":e.last===1?"ok":"ko"}
function pzLabel(x){return `Contre ${esc(x.opp.name)}<small>${esc(stDate(x.rec))} · coup ${Math.floor(x.i/2)+1}</small>`}
function pzRow(x){const st=pzSt(x);return `<button class="dkrow pzrow" type="button" data-pz="${esc(x.id)}"><span class="dkst">${st==="ok"?icon("best"):st==="ko"?icon("miss"):""}</span><span class="dkt">${pzLabel(x)}</span><span class="dkg" style="color:${CLS[x.cls].hex}">${CLS[x.cls].fr}</span></button>`}
function pzMenu(body,foot){pzActive();if(PZ.busy&&!(PZ.all||[]).length){pzSkel(body,foot);return}const all=PZ.all||[];
  const p=pzProg(),q=pzQ(),done=(PZ.cand||[]).filter(x=>p[x.id]&&p[x.id].last===1).length,wait=(PZ.cand||[]).filter(x=>!(p[x.id]&&p[x.id].last===1)&&q[x.id]!==0).length-all.length;
  const txt=all.length?`Voici tes <b>${all.length}</b> puzzle${all.length>1?"s":""} du moment, tirés de tes erreurs les plus récentes. Chaque puzzle réussi laisse sa place au suivant${wait>0?` (encore <b>${wait}</b> en attente)`:""}.`:done?"Bravo, tu as réussi tous tes puzzles. Analyse de nouvelles parties pour en obtenir d'autres.":"Aucune de tes erreurs récentes ne donne un puzzle assez net. Analyse d'autres parties pour en obtenir.";
  fillIn(body,`<div class="coach">${bubble("",`<p class="one">${txt}</p>`)}</div>`+(all.length?`<div class="dklist">${all.map(pzRow).join("")}</div>`:""));
  const nx=all.find(x=>pzSt(x)!=="ok");foot.innerHTML=nx?`<button class="cbtn go big" id="pzStart" type="button">${pzSt(nx)==="ko"?sti("retry")+"Refaire un puzzle raté":sti("play")+"Commencer"}</button>`:"";
  body.querySelectorAll("[data-pz]").forEach(b=>b.onclick=()=>pzLoad(all.find(x=>x.id===b.dataset.pz)));
  const st=$("#pzStart");if(st)st.onclick=()=>pzLoad(nx)}
function pzSkel(body,foot){fillIn(body,`<div class="status"><span class="spin"></span>Je crée tes puzzles à partir de tes dernières parties…</div>`);foot.innerHTML=""}
function pzRender(){const body=$("#pzBody"),foot=$("#pzFoot");if(!body||$("#vPuz").hidden)return;
  if(!myName()){fillIn(body,accPrompt("Connecte-toi avec ton pseudo Chess.com : je transformerai les erreurs de tes parties analysées en puzzles."));foot.innerHTML="";return}
  if(!PZ.all){pzSkel(body,foot);return}
  if(!(PZ.cand||[]).length){fillIn(body,`<div class="coach">${bubble("",`<p class="one">Aucun puzzle pour l'instant. Ils sont créés à partir des erreurs de tes parties analysées : lance l'analyse de tes parties depuis <b>Profil</b>.</p>`)}</div>`);foot.innerHTML=`<button class="cbtn go big" type="button" data-home-go="stats">${sti("search")}Analyser mes parties</button>`;return}
  const x=PZ.cur;if(!x){pzMenu(body,foot);return}
  const side=x.me==="w"?"Blancs":"Noirs",pl=x.played,all=PZ.all,idx=all.indexOf(x)+1;
  const head=x.state==="done"?`<span class="ic">${icon(x.alt?"excellent":x.failed?"good":"best")}</span><span class="ht">${x.failed?"Puzzle terminé":"Bien joué !"}</span>`
    :x.state==="ko"?`<span class="ic">${icon("miss")}</span><span class="ht">Ce n'est pas ça</span>`
    :x.state==="judging"?`<span class="ht"><span class="spin"></span> Je vérifie ton coup…</span>`
    :`<span class="pzturn ${x.me}"></span><span class="ht">${x.step?"Continue, à toi de jouer":`Trouve le meilleur coup pour les ${side}`}</span>`;
  const msg=x.state==="done"?(x.alt?"Ton coup est aussi bon que celui du moteur.":x.failed?"Tu pourras le refaire plus tard : il est rangé dans « À revoir ».":x.n>1?"Tu as trouvé toute la combinaison.":"C'était le meilleur coup."):x.state==="ko"?"Réessaie, ou demande un indice.":x.hint?"La pièce à jouer est surlignée.":x.n>1&&!x.step?`Solution en ${Math.ceil(x.n/2)} coups.`:"Un seul coup à trouver.";
  const ctx=`Dans cette position, tu avais joué <b>${figSan(pl.san,pl.color,true)}</b>, <span class="pzc" style="color:${CLS[x.cls].hex}">${CLS[x.cls].fr.toLowerCase()}</span>.`;
  const st=x.state,ctl=st==="done"?`<div class="row2"><button class="cbtn" id="pzMenu" type="button">${sti("list")}Tous les puzzles</button><button class="cbtn" id="pzGame" type="button">${sti("eye")}Voir la partie</button></div>`
    :`<div class="row2"><button class="cbtn" id="pzHint" type="button"${st!=="wait"||x.hint?" disabled":""}>${ICONS.explain}Indice</button><button class="cbtn" id="pzSol" type="button"${st!=="wait"?" disabled":""}>${sti("eye")}Solution</button></div>`;
  fillIn(body,`<div class="coach">${bubble(head,`<p>${msg}</p><p class="pzctx">${ctx}</p>`)}</div>${ctl}<div class="dkmeta"><span>${pzLabel(x).replace("<small>"," · ").replace("</small>","")}</span><span>Puzzle ${idx} / ${all.length}</span></div>`);
  foot.innerHTML=st==="done"?`<button class="cbtn go big" id="pzNext" type="button">${sti("next")}Puzzle suivant</button>`:`<button class="cbtn go wide big" id="pzMenu2" type="button">${sti("list")}Tous les puzzles</button>`;
  const on=(id,f)=>{const b=$(id);if(b)b.onclick=f};on("#pzHint",pzHint);on("#pzSol",pzSolution);on("#pzNext",pzNext);on("#pzMenu",()=>pzLoad(null));on("#pzMenu2",()=>pzLoad(null));
  on("#pzGame",()=>{const r=x.rec,ply=x.i;openLib(r);const t=setInterval(()=>{if(S.ana&&S.ana.done&&S.mode==="game"){clearInterval(t);show("vReview");setPly(ply)}},100);setTimeout(()=>clearInterval(t),60000)})}
MODES.puz={enter(){if(PZ.cur&&PZ.all){pzResume();return}if(LIBOK&&!PZ.all&&myName())pzBuild();pzRender();libLoad().then(()=>{if($("#vPuz").hidden)return;pzBuild();pzLoad(pzWant())})},
  leave(){S.ana=null;S.marks=null},canPlay(){const x=PZ.cur;return !!x&&x.state==="wait"&&S.ply===S.game.fens.length-1},move:pzMove,ply(){pzRender()}};

function pzWant(){const w=PZ.want;if(!w||!PZ.all)return null;PZ.want=null;return PZ.all.find(x=>x.id===w)||null}

const PL={elo:Math.round(+(store.get("plElo")||800)/50)*50,side:store.get("plSide")||"w",fromPos:false,on:false,sans:[],fen0:null,me:"w",state:"setup",think:0,result:null};
const PL_LV=[[600,"Débutant"],[1000,"Novice"],[1400,"Intermédiaire"],[1800,"Confirmé"],[2200,"Expert"],[2600,"Maître"],[9999,"Grand maître"]];
const PL_CAL=[[400,791],[500,550],[600,402],[700,304],[800,236],[900,186],[1000,150],[1100,122],[1200,100],[1300,83],[1350,76]];
function plTemp(e){const c=PL_CAL;if(e<=c[0][0])return c[0][1];for(let i=1;i<c.length;i++)if(e<=c[i][0]){const f=(e-c[i-1][0])/(c[i][0]-c[i-1][0]);return Math.exp(Math.log(c[i-1][1])+f*(Math.log(c[i][1])-Math.log(c[i-1][1])))}return c[c.length-1][1]}
function plLevel(e){return PL_LV.find(x=>e<x[0])[1]}
function plBot(){return {name:"Ordinateur",rating:String(PL.elo),bot:true}}
function plSync(){S.game=buildSandbox(PL.sans,PL.fen0);const me={name:"Toi",rating:""};Object.assign(S.game,{white:PL.me==="w"?me:plBot(),black:PL.me==="b"?me:plBot()});S.ply=PL.sans.length;S.ana=null}
function plStart(){PL.fen0=PL.fromPos?plSbFen():null;PL.sans=[];PL.me=PL.side==="r"?(Math.random()<.5?"w":"b"):PL.side;PL.state="play";PL.result=null;PL.tok=(PL.tok||0)+1;
  S.mode="play";setNoEval(true);S.flipped=PL.me==="b";S.sel=null;S.marks=null;plSync();S.noAnim=true;renderAll();plRender();plMaybeBot()}
function plSbFen(){const g=buildSandbox(S.sb.sans,S.sb.fen0);return endState(g.fens)?null:g.fens[g.fens.length-1]}
function plTurn(){return S.game.fens[S.game.fens.length-1].split(" ")[1]}
function plEnd(){const end=endState(S.game.fens);if(!end)return false;PL.state="over";const c=new Chess(S.game.fens[S.game.fens.length-1]);
  PL.result=end.type==="mate"?(c.turn()===PL.me?"loss":"win"):"draw";PL.endTxt=end.txt;plRender();return true}
function plMove(mv){if(PL.state!=="play"||plTurn()!==PL.me)return;PL.sans.push(mv.san);plSync();renderAll();if(!plEnd()){plRender();plMaybeBot()}}
async function plMaybeBot(){if(PL.state!=="play"||plTurn()===PL.me)return;const tok=PL.tok,fen=S.game.fens[S.game.fens.length-1],t0=performance.now();PL.think=1;plRender();
  let uci=null;try{const eng=await startEngine();uci=await plPick(eng,fen)}catch(e){}
  if(tok!==PL.tok||PL.state!=="play")return;
  const wait=Math.max(0,(PL.elo<1500?650:400)+Math.random()*500-(performance.now()-t0));await new Promise(r=>setTimeout(r,wait));
  if(tok!==PL.tok||PL.state!=="play")return;PL.think=0;
  const c=new Chess(fen),m=uci&&c.move({from:uci.slice(0,2),to:uci.slice(2,4),promotion:uci[4]||"q"})||c.move(c.moves()[0]);
  PL.sans.push(m.san);plSync();renderAll();if(!plEnd())plRender()}
async function plPick(eng,fen){const pos=histPos(S.game,S.game.fens.length-1);
  if(PL.elo>=1350){const r=await eng.analyse(fen,30,1,false,null,pos,{go:"movetime "+(PL.elo>=2400?900:600),pre:["setoption name UCI_LimitStrength value true","setoption name UCI_Elo value "+Math.min(3190,PL.elo)]});return r&&r.bestmove}
  const T=plTemp(PL.elo);
  const r=await eng.analyse(fen,6,8,false,null,pos,{go:"depth 6",pre:["setoption name UCI_LimitStrength value false"]});if(!r||!r.lines.length)return r&&r.bestmove;
  const sc=L=>L.mate!=null?(L.mate>0?1e5-L.mate:-1e5-L.mate):L.cp,side=fen.split(" ")[1]==="w"?1:-1,best=Math.max(...r.lines.map(L=>side*sc(L)));
  const ws=r.lines.map(L=>Math.exp(-Math.min(1500,best-side*sc(L))/T));
  if(Math.random()<Math.max(0,(650-PL.elo)/4000)){const c=new Chess(fen),all=c.moves({verbose:true});const m=all[Math.floor(Math.random()*all.length)];return m.from+m.to+(m.promotion||"")}
  let x=Math.random()*ws.reduce((a,b)=>a+b,0);for(let i=0;i<ws.length;i++){x-=ws[i];if(x<=0)return r.lines[i].pv[0]}return r.lines[0].pv[0]}
function plUndo(){if(PL.state!=="play"||PL.think)return;const n=plTurn()===PL.me?2:1;if(PL.sans.length<n)return;PL.sans.splice(-n);PL.tok++;plSync();S.noAnim=false;renderAll();plRender()}
function plResign(){if(PL.state!=="play")return;PL.tok++;PL.state="over";PL.result="loss";PL.endTxt="Tu as abandonné.";PL.think=0;plRender()}
function plPgn(){const h={Event:"Partie contre l'ordinateur",Site:"Chess Review",Date:new Date().toISOString().slice(0,10).replace(/-/g,"."),White:PL.me==="w"?(myName()||"Toi"):"Ordinateur",Black:PL.me==="b"?(myName()||"Toi"):"Ordinateur"};
  const res=PL.state!=="over"?"*":PL.result==="draw"?"1/2-1/2":(PL.result==="win")===(PL.me==="w")?"1-0":"0-1";h.Result=res;if(PL.me==="w"){h.BlackElo=String(PL.elo);h.BlackTitle="BOT"}else{h.WhiteElo=String(PL.elo);h.WhiteTitle="BOT"}
  if(PL.state==="over"&&PL.result==="loss"&&!endState(S.game.fens))h.Termination=(PL.me==="w"?"Ordinateur":"Ordinateur")+" won by resignation";
  if(PL.fen0){h.SetUp="1";h.FEN=PL.fen0}
  const g=PL.fen0?new Chess(PL.fen0):new Chess();for(const s of PL.sans)g.move(s);for(const [k,v] of Object.entries(h))g.header(k,v);return g.pgn()}
function plAnalyse(){const pgn=plPgn(),flip=PL.me==="b";openGame(pgn,null,flip)}
function plRender(){const body=$("#plBody"),foot=$("#plFoot");if(!body||$("#vPlay").hidden)return;$("#sbBox").hidden=PL.state!=="setup"||ED.on;if(ED.on){fillIn(body,edHtml());foot.innerHTML=edFoot();edBind(body,foot);return}
  if(PL.state==="setup"){const canPos=S.sb.sans.length>0||!!S.sb.fen0;
    fillIn(body,`<div class="plset"><div class="plelo"><span class="plv">${PL.elo}</span><span class="pll">${plLevel(PL.elo)}</span></div>
      <input type="range" class="rng" id="plElo" min="400" max="3000" step="1" value="${PL.elo}" aria-label="Niveau de l'ordinateur" style="--p:${((PL.elo-400)/26).toFixed(1)}%">
      <div class="plax"><span>400</span><span>3000</span></div>
      <div class="seg" id="plSide">${[["w","Blancs"],["r","Au hasard"],["b","Noirs"]].map(([v,l])=>`<button type="button" data-v="${v}" class="${PL.side===v?"on":""}"><span class="sw ${v==="r"?"r":v}"></span>${l}</button>`).join("")}</div>
      ${canPos?`<div class="seg two" id="plPos">${[["0","Position de départ","home"],["1","Position actuelle","pin"]].map(([v,l,i])=>`<button type="button" data-v="${v}" class="${+PL.fromPos===+v?"on":""}">${sti(i)}${l}</button>`).join("")}</div>`:""}</div>`);
    foot.innerHTML=`<button class="cbtn go big sban" data-sban type="button"${S.sb.sans.length<2?" disabled":""}>${sti("search")}Analyser la partie</button>`;
    const el=$("#plElo");const pv=body.querySelector(".plv"),pl=body.querySelector(".pll");el.oninput=()=>{const raw=+el.value;PL.elo=Math.round(raw/50)*50;el.style.setProperty("--p",((raw-400)/26).toFixed(2)+"%");pv.textContent=PL.elo;pl.textContent=plLevel(PL.elo)};
    el.onchange=()=>store.set("plElo",String(PL.elo));
    $("#plSide").onclick=e=>{const b=e.target.closest("[data-v]");if(!b)return;PL.side=b.dataset.v;store.set("plSide",PL.side);plRender()};
    const ps=$("#plPos");if(ps)ps.onclick=e=>{const b=e.target.closest("[data-v]");if(!b)return;PL.fromPos=b.dataset.v==="1";plRender()};return}
  const myTurn=plTurn()===PL.me,over=PL.state==="over";
  const head=over?`<span class="ic">${icon(PL.result==="win"?"best":PL.result==="draw"?"good":"blunder")}</span><span class="ht">${PL.result==="win"?"Tu as gagné !":PL.result==="draw"?"Partie nulle":"Tu as perdu"}</span>`
    :PL.think?`<span class="ht"><span class="spin"></span> L'ordinateur réfléchit…</span>`:`<span class="pzturn ${PL.me}"></span><span class="ht">${myTurn?"À toi de jouer":"…"}</span>`;
  const msg=over?`<p>${esc(PL.endTxt||"")} Analyse la partie pour voir tes meilleurs coups et tes erreurs.</p>`:`<p>Ordinateur niveau ${PL.elo} (${plLevel(PL.elo).toLowerCase()}).${new Chess(S.game.fens[S.game.fens.length-1]).in_check()&&myTurn?" <b>Tu es en échec.</b>":""}</p>`;
  const b0=!!(PL.fen0&&PL.fen0.split(" ")[1]==="b"),o=b0?1:0,n0=PL.fen0?+PL.fen0.split(" ")[5]||1:1;let mv="";
  for(let r=0;r*2-o<PL.sans.length;r++){const cell=j=>{if(j<0||j>=PL.sans.length)return"<span></span>";const c=(j+o)%2?"b":"w";return `<button class="mv${S.ply===j+1?" cur":""}" data-ply="${j+1}" type="button"><span>${figSan(PL.sans[j],c)}</span></button>`};
    mv+=`<div class="mrow${r%2?" alt":""}"><span class="no">${n0+r}.</span>${cell(r*2-o)}${cell(r*2-o+1)}</div>`}
  const res=over?(PL.result==="draw"?"½-½":(PL.result==="win")===(PL.me==="w")?"1-0":"0-1"):"";
  if(over)mv+=`<div class="mres">${res}<span class="mwhy">${esc(PL.endTxt||"")}</span></div>`;
  fillIn(body,`<div class="coach">${bubble(head,msg)}</div>${over?"":`<div class="row2 plctl"><button class="cbtn" id="plUndo" type="button"${PL.sans.length<(myTurn?2:1)||PL.think?" disabled":""}>${sti("undo")}Reprendre un coup</button><button class="cbtn" id="plRes" type="button">${sti("flag")}Abandonner</button></div>`}${mv?`<div class="moves plmoves">${mv}</div>`:""}`);
  foot.innerHTML=over?`<button class="cbtn wide big" id="plAgain" type="button">${sti("retry")}Rejouer</button><button class="cbtn go big" id="plAna" type="button"${PL.sans.length<2?" disabled":""}>${sti("search")}Analyser la partie</button>`
    :`<button class="cbtn go big" id="plAna2" type="button"${PL.sans.length<2?" disabled":""}>${sti("search")}Analyser la partie</button>`;
  const on=(id,f)=>{const b=$(id);if(b)b.onclick=f};on("#plUndo",plUndo);on("#plRes",plResign);on("#plAna",plAnalyse);on("#plAna2",plAnalyse);on("#plAgain",()=>{PL.state="setup";PL.tok++;enterSandbox();renderAll();plRender()});
  const cur=body.querySelector(".plmoves .cur");if(cur&&PL.lastCur!==S.ply){PL.lastCur=S.ply;const sc=body.closest(".pscroll"),r=cur.getBoundingClientRect(),q=sc.getBoundingClientRect();if(r.bottom>q.bottom||r.top<q.top)sc.scrollTop+=r.top-q.top-(q.height-r.height)/2}}
$("#plBody").addEventListener("click",e=>{const b=e.target.closest(".mv[data-ply]");if(b&&S.mode==="play")setPly(+b.dataset.ply)});
MODES.play={enter(){if(ED.on&&PL.state==="setup"){edResume();return}if(PL.state!=="setup"){S.mode="play";setNoEval(true);S.flipped=PL.me==="b";S.sel=null;S.marks=null;PL.think=0;plSync();S.noAnim=true;renderAll();plRender();plMaybeBot();return}PL.fromPos=PL.fromPos&&(S.sb.sans.length>0||!!S.sb.fen0);plRender()},
  leave(){PL.tok=(PL.tok||0)+1;PL.think=0;startEngine().then(e=>{e.stop();e.send("setoption name UCI_LimitStrength value false")}).catch(()=>{})},
  canPlay(){return PL.state==="play"&&!PL.think&&plTurn()===PL.me&&S.ply===S.game.fens.length-1},move:plMove,ply(){plRender()}};



$("#plGo").onclick=plStart;

const ED={on:false,map:{},turn:"w",tool:null,err:""};
const ED_START="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1";
const ED_P=["k","q","r","b","n","p"],ED_N={k:"Roi",q:"Dame",r:"Tour",b:"Fou",n:"Cavalier",p:"Pion"};
function edPlace(map){let s="";for(let r=8;r>=1;r--){let e=0;for(const f of FILES){const p=map[f+r];if(p){if(e)s+=e;e=0;s+=p}else e++}if(e)s+=e;if(r>1)s+="/"}return s}
function edCastle(map){let c="";if(map.e1==="K"){if(map.h1==="R")c+="K";if(map.a1==="R")c+="Q"}if(map.e8==="k"){if(map.h8==="r")c+="k";if(map.a8==="r")c+="q"}return c||"-"}
function edFen(map,turn){return `${edPlace(map)} ${turn} ${edCastle(map)} - 0 1`}
function edCheck(map,turn){const v=Object.values(map),n=p=>v.filter(x=>x===p).length;
  if(n("K")!==1||n("k")!==1)return "Il faut exactement un roi de chaque couleur.";
  if(Object.keys(map).some(s=>/[pP]/.test(map[s])&&/[18]/.test(s[1])))return "Un pion ne peut pas être sur la première ou la dernière rangée.";
  for(const [c,up] of [["Blancs",true],["Noirs",false]]){const t=p=>n(up?p.toUpperCase():p),pw=t("p"),ex=Math.max(0,t("q")-1)+Math.max(0,t("r")-2)+Math.max(0,t("b")-2)+Math.max(0,t("n")-2);
    if(pw>8||v.filter(x=>up?x===x.toUpperCase():x===x.toLowerCase()).length>16||ex>8-pw)return `Trop de pièces pour les ${c}.`}
  const ks=Object.keys(map),K=ks.find(s=>map[s]==="K"),k=ks.find(s=>map[s]==="k");
  if(Math.abs(K.charCodeAt(0)-k.charCodeAt(0))<=1&&Math.abs(+K[1]-+k[1])<=1)return "Les deux rois ne peuvent pas être côte à côte.";
  const g=new Chess();if(!g.load(edFen(map,turn==="w"?"b":"w")))return "Position impossible.";
  if(g.in_check())return `Les ${turn==="w"?"Noirs":"Blancs"} sont en échec alors que c'est aux ${turn==="w"?"Blancs":"Noirs"} de jouer.`;
  return ""}
function edOk(fen){const p=fen.split(" ");if(p.length<2||!/^[wb]$/.test(p[1]))return false;const m=pieceAt(fen);return !edCheck(m,p[1])&&edPlace(m)===p[0]}
function edGame(){const fen=edFen(ED.map,ED.turn);return {headers:{},moves:[],fens:[fen],clocks:[],opening:null,bookUntil:0,white:{name:"Blancs",rating:""},black:{name:"Noirs",rating:""},result:"*",termination:"",id:"edit"}}
function edSync(){ED.err=edCheck(ED.map,ED.turn);S.game=edGame();S.ply=0;S.ana=null;S.sel=null;S.noAnim=true;renderAll();plRender()}
function edOpen(){const fen=S.game.fens[S.ply];ED.map=pieceAt(fen);ED.turn=fen.split(" ")[1]||"w";ED.tool=null;ED.on=true;S.mode="edit";setNoEval(true);S.marks=null;S.flipped=false;edSync()}
function edClose(ok){ED.on=false;ED.tool=null;if(ok&&!ED.err){const fen=edFen(ED.map,ED.turn);S.sb.fen0=fen===ED_START?null:fen;S.sb.sans=[];sbKeep();PL.fromPos=!!S.sb.fen0}enterSandbox();S.noAnim=true;renderAll();plRender()}
function edSet(sq,p){if(p)ED.map[sq]=p;else delete ED.map[sq];edSync()}
function edPiece(p,cls){const k=(p===p.toUpperCase()?"w":"b")+p.toLowerCase();return `<div class="pc sv ${k}${cls?" "+cls:""}"><svg viewBox="0 0 50 50"><use href="#pc-${k}"/></svg></div>`}
function edHtml(){const pal=c=>ED_P.map(p=>{const q=c==="w"?p.toUpperCase():p;return `<button type="button" class="edp${ED.tool===q?" on":""}" data-ep="${q}" aria-label="${ED_N[p]} ${c==="w"?"blanc":"noir"}">${edPiece(q)}</button>`}).join("");
  return `<div class="edpal">${pal("w")}${pal("b")}</div>
    <div class="row2"><button class="cbtn${ED.tool==="x"?" on":""}" id="edErase" type="button">${sti("erase")}Gomme</button><button class="cbtn" id="edClear" type="button">${sti("trash")}Vider</button></div>
    <div class="row2"><button class="cbtn${ED.turn==="w"?" on":""}" data-et="w" type="button"><span class="sw w"></span>Trait aux Blancs</button><button class="cbtn${ED.turn==="b"?" on":""}" data-et="b" type="button"><span class="sw b"></span>Trait aux Noirs</button></div>
    <button class="cbtn big edst" id="edStart" type="button">${sti("retry")}Position de départ</button>
    ${ED.err?`<div class="status err">${esc(ED.err)}</div>`:""}`}
function edFoot(){return `<button class="cbtn wide big" id="edCancel" type="button">${sti("close")}Annuler</button><button class="cbtn go big" id="edDone" type="button"${ED.err?" disabled":""}>${sti("check")}Terminer</button>`}
function edBind(body,foot){
  const on=(id,f)=>{const b=$(id);if(b)b.onclick=f};
  on("#edErase",()=>{ED.tool=ED.tool==="x"?null:"x";plRender()});on("#edClear",()=>{ED.map={};edSync()});
  on("#edStart",()=>{ED.map=pieceAt(ED_START);ED.turn="w";edSync()});on("#edCancel",()=>edClose(false));on("#edDone",()=>edClose(true));
  body.querySelectorAll("[data-et]").forEach(b=>b.onclick=()=>{ED.turn=b.dataset.et;edSync()})}
let edErasing=false;
addEventListener("pointermove",e=>{if(!edErasing||S.mode!=="edit"||ED.tool!=="x")return;const sq=sqFromPoint(e.clientX,e.clientY);if(sq&&ED.map[sq])edSet(sq,null)});
for(const t of ["pointerup","pointercancel","blur"])addEventListener(t,()=>{edErasing=false});
const edDrag={p:null,from:null,gh:null,x:0,y:0,moved:false,tool:false};
function edGhost(p,x,y){const size=$("#board").getBoundingClientRect().width/8,k=(p===p.toUpperCase()?"w":"b")+p.toLowerCase(),gh=document.createElement("div");
  gh.className=`pc sv ${k} ghost`;gh.innerHTML=`<svg viewBox="0 0 50 50"><use href="#pc-${k}"/></svg>`;gh.style.width=gh.style.height=size+"px";gh.style.left=x+"px";gh.style.top=y+"px";gh.style.display="none";document.body.appendChild(gh);return gh}
function edPalDown(e,p){if(e.button>0)return;e.preventDefault();Object.assign(edDrag,{p,from:null,gh:edGhost(p,e.clientX,e.clientY),x:e.clientX,y:e.clientY,moved:false,tool:true});document.body.classList.add("grabbing")}
$("#board").addEventListener("pointerdown",e=>{if(S.mode!=="edit")return;e.stopImmediatePropagation();e.preventDefault();if(e.button>0)return;
  const sq=sqFromPoint(e.clientX,e.clientY);if(!sq)return;const cur=ED.map[sq];
  if(ED.tool==="x"){edErasing=true;if(cur)edSet(sq,null);return}
  if(cur){Object.assign(edDrag,{p:cur,from:sq,gh:edGhost(cur,e.clientX,e.clientY),x:e.clientX,y:e.clientY,moved:false,tool:false});document.body.classList.add("grabbing");return}
  if(ED.tool)edSet(sq,ED.tool)},true);
addEventListener("pointermove",e=>{const d=edDrag;if(!d.gh)return;if(!d.moved&&Math.hypot(e.clientX-d.x,e.clientY-d.y)>4){d.moved=true;d.gh.style.display="";if(d.from){const el=$("#board").querySelector(`[data-sq="${d.from}"] .pc`);if(el)el.classList.add("lift")}}
  if(d.moved){d.gh.style.left=e.clientX+"px";d.gh.style.top=e.clientY+"px";setHover(sqFromPoint(e.clientX,e.clientY))}});
addEventListener("pointerup",e=>{const d=edDrag;if(!d.gh)return;d.gh.remove();d.gh=null;document.body.classList.remove("grabbing");setHover(null);
  const to=sqFromPoint(e.clientX,e.clientY);
  if(!d.moved){if(d.tool){ED.tool=ED.tool===d.p?null:d.p;plRender()}else if(ED.tool&&ED.tool!==ED.map[d.from])edSet(d.from,ED.tool);else if(ED.tool)edSet(d.from,null);else renderBoard();return}
  if(d.from)delete ED.map[d.from];if(to)ED.map[to]=d.p;edSync()});
$("#plBody").addEventListener("pointerdown",e=>{const b=e.target.closest("[data-ep]");if(b&&ED.on)edPalDown(e,b.dataset.ep)});
MODES.edit={leave(){if(edDrag.gh){edDrag.gh.remove();edDrag.gh=null;document.body.classList.remove("grabbing")}}};
function edResume(){S.mode="edit";setNoEval(true);S.marks=null;S.flipped=false;edSync()}
$("#edOpen").onclick=edOpen;

const DK_G=[["Mats de base",[
  ["kq","Roi et Dame contre Roi","mate","8/8/8/4k3/8/8/8/3QK3 w - - 0 1","Repousse le roi adverse vers un bord avec ta dame, puis approche ton roi pour mater. Attention au pat."],
  ["kr","Roi et Tour contre Roi","mate","8/8/8/4k3/8/8/8/R3K3 w - - 0 1","Coupe le roi adverse avec ta tour et rapproche ton roi pour le repousser rangée par rangée jusqu'au bord."],
  ["krr","Deux tours contre Roi","mate","8/8/8/4k3/8/8/8/R3K2R w - - 0 1","Le mat de l'escalier : tes tours repoussent le roi une rangée après l'autre, sans l'aide de ton roi."],
  ["kbb","Deux fous contre Roi","mate","8/8/8/4k3/8/8/8/2B1KB2 w - - 0 1","Tes fous côte à côte forment un mur. Repousse le roi dans un coin avec l'aide de ton roi."],
  ["kbn","Fou et Cavalier contre Roi","mate","8/8/8/4k3/8/8/8/1N2KB2 w - - 0 1","Le mat le plus difficile : le roi doit finir dans un coin de la couleur de ton fou, en moins de 50 coups."]]],
 ["Finales de pions",[
  ["kp","Gagner avec un pion","win","4k3/8/4K3/4P3/8/8/8/8 w - - 0 1","Mène ton pion à la promotion. Ton roi passe devant le pion et prend l'opposition."],
  ["kpd","Défendre contre un pion","draw","4k3/8/8/4K3/4P3/8/8/8 b - - 0 1","Tu as les Noirs. Un seul coup tient : prends l'opposition, puis garde ton roi devant le pion. La partie doit finir nulle."],
  ["opp","Gagner l'opposition","win","8/8/3k4/8/8/3K4/3P4/8 w - - 0 1","Ton roi doit passer devant le pion. Garde ton coup de pion en réserve pour reprendre l'opposition au bon moment."],
  ["pt","Le pion de tour","draw","8/8/2k5/8/8/P7/1K6/8 b - - 0 1","Tu as les Noirs. Rejoins le coin devant le pion : contre un pion de tour, le roi adverse ne peut plus te déloger."],
  ["elo","Le pion passé éloigné","win","8/5kp1/8/8/P7/8/5KP1/8 w - - 0 1","Avance ton pion de la colonne a pour attirer le roi adverse, puis va prendre ses pions de l'autre côté."],
  ["perc","La percée","win","7k/ppp5/8/PPP5/8/8/8/7K w - - 0 1","Trois pions contre trois et des rois loin : un sacrifice ouvre la route à l'un de tes pions. Trouve le bon premier coup."]]],
 ["Finales de tours",[
  ["luc","Position de Lucena","win","1K1k4/1P6/8/8/8/8/r7/2R5 w - - 0 1","Fais promouvoir ton pion. Construis le « pont » : ta tour abrite ton roi des échecs adverses."],
  ["phi","Défense Philidor","draw","4k3/R7/1r6/3KP3/8/8/8/8 b - - 0 1","Tu as les Noirs. Garde ta tour sur la 6e rangée. Dès que le pion avance, va donner des échecs par derrière."],
  ["cut","Couper le roi","win","k6r/8/8/8/8/8/3RP3/4K3 w - - 0 1","Le roi adverse est loin du pion : garde-le coupé avec ta tour, puis avance le pion avec ton roi en te protégeant des échecs."],
  ["rb","Tour contre Fou","draw","8/8/3bk3/8/8/8/3RK3/8 b - - 0 1","Tu as les Noirs. Dans le doute, réfugie ton roi dans un coin de la couleur opposée à ton fou : c'est là qu'il est le plus sûr."],
  ["rn","Tour contre Cavalier","draw","8/8/3nk3/8/8/8/3RK3/8 b - - 0 1","Tu as les Noirs. Garde ton cavalier près de ton roi : séparés, ils deviennent des cibles. Évite les coins."]]],
 ["Fous et cavaliers",[
  ["bon","Fou et pion de tour","win","7k/8/6KP/8/8/8/8/2B5 w - - 0 1","Ton fou contrôle la case de promotion : chasse le roi adverse du coin, sans le mettre pat."],
  ["mauv","Le fou de la mauvaise couleur","draw","7k/8/7P/6K1/8/8/8/5B2 b - - 0 1","Tu as les Noirs. Le fou adverse ne contrôle pas la case de promotion : reste dans le coin et la partie sera nulle."],
  ["cav","Cavalier contre pion","draw","k7/8/8/8/8/8/2n3P1/6K1 b - - 0 1","Tu as les Noirs. Ton roi est trop loin : ton cavalier doit arrêter le pion seul, en contrôlant une case devant lui."]]],
 ["Finales de dames",[
  ["qp","Dame contre pion","win","Q7/8/8/8/8/8/1pk5/7K w - - 0 1","Le pion va promouvoir. Donne des échecs pour forcer le roi adverse devant son pion, rapproche ton roi pendant ce temps, puis prends le pion."],
  ["qr","Dame contre Tour","win","4k3/8/8/3r4/8/8/8/Q3K3 w - - 0 1","Repousse le roi adverse avec ta dame et ton roi, puis gagne la tour par une fourchette ou un clouage. Une fois la tour prise, la finale est gagnée."]]]];
const dkMat=(fen,c)=>fen.split(" ")[0].split("").filter(x=>/[pnbrq]/i.test(x)&&(c==="w")===(x===x.toUpperCase())).length;
const DK_L=DK_G.flatMap(g=>g[1].map(([id,t,goal,fen,txt])=>{const me=fen.split(" ")[1];return {id,t,goal,fen,txt,me,opp0:dkMat(fen,me==="w"?"b":"w")}}));
const DK_GOAL={mate:"Objectif : mater",win:"Objectif : gagner",draw:"Objectif : faire nulle"},DK_TAG={mate:"Mat",win:"Gain",draw:"Nulle"},DK_SURV=15;
const DK={cur:null,state:"menu",sans:[],tok:0,think:0,res:null,why:"",hint:null,prog:null};
function dkProg(){if(!DK.prog)try{DK.prog=JSON.parse(store.get(accKey("drills"))||"{}")}catch(e){DK.prog={}}return DK.prog}
function dkMark(id,ok,n){const p=dkProg(),e=p[id]||{ok:0,ko:0};if(ok){e.ok++;if(!e.best||n<e.best)e.best=n}else e.ko++;p[id]=e;store.set(accKey("drills"),JSON.stringify(p))}
function dkSync(){const d=DK.cur,fen=d?d.fen:DK_L[0].fen;S.game=buildSandbox(d?DK.sans:[],fen);const me={name:"Toi",rating:""},bot={name:"Ordinateur",rating:"",bot:true};
  Object.assign(S.game,{white:!d||d.me==="w"?me:bot,black:d&&d.me==="b"?me:bot});S.ply=S.game.fens.length-1;S.ana=null}
function dkTurn(){return S.game.fens[S.game.fens.length-1].split(" ")[1]}
function dkMine(){return DK.sans.length&&DK.cur?Math.ceil(DK.sans.length/2):0}
function dkOpen(d){if(d)mobTop();DK.cur=d;DK.sans=[];DK.tok++;DK.think=0;DK.res=null;DK.why="";DK.hint=null;DK.state=d?"play":"menu";DK.ev=null;DK.promo=false;
  if(!d){if(S.mode!=="sandbox"){modeLeave();enterSandbox()}S.marks=null;renderAll();dkRender();return}
  setNoEval(true);S.mode="end";S.flipped=!!d&&d.me==="b";S.sel=null;S.marks=null;dkSync();S.noAnim=true;renderAll();dkRender();if(d)dkBot()}
function dkFinish(ok,why){DK.state="over";DK.res=ok;DK.why=why;DK.think=0;DK.tok++;dkMark(DK.cur.id,ok,dkMine());dkRender()}
function dkRule(){const d=DK.cur,end=endState(S.game.fens);if(!end)return false;
  if(end.type==="mate"){const c=new Chess(S.game.fens[S.game.fens.length-1]);dkFinish(c.turn()!==d.me,c.turn()!==d.me?"Échec et mat !":"Tu as été maté.");return true}
  if(d.goal==="draw")dkFinish(true,end.txt);else dkFinish(false,end.txt+" Il fallait gagner.");return true}
function dkMove(mv){if(DK.state!=="play"||dkTurn()!==DK.cur.me)return;DK.sans.push(mv.san);DK.hint=null;S.marks=null;dkSync();renderAll();if(dkRule())return;
  const d=DK.cur;if(d.goal==="win"&&mv.promotion){DK.promo=true}
  if(d.goal==="draw"&&dkMine()>=DK_SURV&&DK.ev!=null&&DK.ev>-250){dkFinish(true,`Tu as tenu ${DK_SURV} coups : la position est nulle.`);return}
  dkRender();dkBot()}
async function dkSearch(fen,ms){const eng=await startEngine();return eng.analyse(fen,40,1,false,null,histPos(S.game,S.game.fens.length-1),{go:"movetime "+ms,pre:["setoption name UCI_LimitStrength value false"]})}
async function dkBot(){if(DK.state!=="play"||dkTurn()===DK.cur.me)return;const tok=DK.tok,fen=S.game.fens[S.game.fens.length-1],t0=performance.now(),d=DK.cur;DK.think=1;dkRender();
  let r=null;try{r=await dkSearch(fen,700)}catch(e){}
  if(tok!==DK.tok||DK.state!=="play")return;
  if(r&&r.best){const u=(d.me==="w"?1:-1)*r.best.cp;DK.ev=u;
    if(d.goal==="win"&&u<120){dkFinish(false,"La position n'est plus gagnante.");return}
    if(d.goal==="win"&&DK.promo&&u>=400){dkFinish(true,"Ton pion est devenu une dame : la partie est gagnée.");return}
    if(d.goal==="win"&&d.opp0&&!dkMat(fen,d.me==="w"?"b":"w")&&u>=400){dkFinish(true,"Il ne reste que le roi adverse : la finale est gagnée.");return}
    if(d.goal==="draw"&&u<-300){dkFinish(false,"La position est maintenant perdue.");return}}
  await new Promise(res=>setTimeout(res,Math.max(0,350-(performance.now()-t0))));
  if(tok!==DK.tok||DK.state!=="play")return;DK.think=0;
  const c=new Chess(fen),u=r&&r.bestmove,m=u&&c.move({from:u.slice(0,2),to:u.slice(2,4),promotion:u[4]||"q"})||c.move(c.moves()[0]);
  DK.sans.push(m.san);dkSync();renderAll();if(!dkRule())dkRender()}
async function dkHint(){if(DK.state!=="play"||DK.think||dkTurn()!==DK.cur.me||DK.hint)return;const tok=DK.tok,fen=S.game.fens[S.game.fens.length-1];DK.hint="…";dkRender();
  let r=null;try{r=await dkSearch(fen,900)}catch(e){}
  if(tok!==DK.tok||!r||!r.bestmove||S.game.fens[S.game.fens.length-1]!==fen){DK.hint=null;dkRender();return}
  DK.hint=r.bestmove;S.marks={fen,sqs:[r.bestmove.slice(0,2)],arrows:[]};renderBoard();dkRender()}
function dkRender(){const body=$("#dkBody"),foot=$("#dkFoot");if(!body||$("#vEnd").hidden)return;const p=dkProg(),d=DK.cur;
  if(!d){const done=DK_L.filter(x=>p[x.id]&&p[x.id].ok).length;
    fillIn(body,`<div class="coach">${bubble("",`<p class="one">Entraîne-toi sur les finales essentielles contre l'ordinateur, qui défend au mieux. ${done?`Tu en as réussi <b>${done}</b> sur ${DK_L.length}.`:"Choisis une finale pour commencer."}</p>`)}</div>`+
      DK_G.map(([gt,items])=>`<div class="sth">${gt}</div><div class="dklist">${items.map(([id])=>{const x=DK_L.find(y=>y.id===id),e=p[id];
        return `<button class="dkrow" type="button" data-dk="${id}"><span class="dkst${e&&e.ok?" ok":""}">${e&&e.ok?icon("best"):""}</span><span class="dkt">${x.t}</span><span class="dkg">${DK_TAG[x.goal]}${x.me==="b"?" · Noirs":""}</span></button>`}).join("")}</div>`).join(""));
    const nx=DK_G.flatMap(([,items])=>items.map(([id])=>DK_L.find(y=>y.id===id))).find(x=>x&&!(p[x.id]&&p[x.id].ok));
    foot.innerHTML=nx?`<button class="cbtn go big" id="dkStart" type="button">${sti("play")}Commencer</button>`:"";const ds=$("#dkStart");if(ds)ds.onclick=()=>dkOpen(nx);
    body.querySelectorAll("[data-dk]").forEach(b=>b.onclick=()=>dkOpen(DK_L.find(x=>x.id===b.dataset.dk)));return}
  const over=DK.state==="over",myTurn=dkTurn()===d.me,side=d.me==="w"?"Blancs":"Noirs",n=dkMine(),e=p[d.id];
  const head=over?`<span class="ic">${icon(DK.res?"best":"blunder")}</span><span class="ht">${DK.res?"Finale réussie !":"Finale ratée"}</span>`
    :DK.think?`<span class="ht"><span class="spin"></span> L'ordinateur réfléchit…</span>`
    :`<span class="pzturn ${d.me}"></span><span class="ht">${DK_GOAL[d.goal]} avec les ${side}</span>`;
  const fifty=+S.game.fens[S.game.fens.length-1].split(" ")[4];
  const msg=over?`<p>${esc(DK.why)}${DK.res?` ${n} coup${n>1?"s":""} joué${n>1?"s":""}.`:" Réessaie, ou demande un indice pendant la partie."}</p>`
    :`<p>${d.txt}</p>${DK.hint&&DK.hint!=="…"?`<p class="pzctx">La pièce à jouer est surlignée.</p>`:""}`;
  const meta=`<div class="dkmeta"><span>${d.t}</span><span>Coup ${n||0}${d.goal==="draw"?` / ${DK_SURV}`:d.goal==="mate"&&fifty>=40?` · règle des 50 coups : ${50-Math.floor(fifty/2)} restants`:""}${d.goal==="mate"&&e&&e.best?` · record ${e.best}`:""}</span></div>`;
  const ctl=over?`<div class="row2"><button class="cbtn" id="dkMenu" type="button">${sti("list")}Toutes les finales</button><button class="cbtn" id="dkAgain" type="button">${sti("retry")}Réessayer</button></div>`
    :`<div class="row2"><button class="cbtn" id="dkHint" type="button"${!myTurn||DK.think||DK.hint?" disabled":""}>${DK.hint==="…"?'<span class="spin"></span>':ICONS.explain+"Indice"}</button><button class="cbtn" id="dkAgain" type="button">${sti("retry")}Recommencer</button></div>`;
  fillIn(body,`<div class="coach">${bubble(head,msg)}</div>${ctl}${meta}`);
  foot.innerHTML=over?`<button class="cbtn go big" id="dkNext" type="button">${sti("next")}Finale suivante</button>`:`<button class="cbtn go wide big" id="dkMenu2" type="button">${sti("list")}Toutes les finales</button>`;
  const on=(id,f)=>{const b=$(id);if(b)b.onclick=f};on("#dkHint",dkHint);on("#dkAgain",()=>dkOpen(d));on("#dkMenu",()=>dkOpen(null));on("#dkMenu2",()=>dkOpen(null));
  on("#dkNext",()=>{const i=DK_L.indexOf(d),nx=DK_L.slice(i+1).concat(DK_L.slice(0,i+1)).find(x=>!(p[x.id]&&p[x.id].ok))||DK_L[(i+1)%DK_L.length];dkOpen(nx)})}
MODES.end={enter(){if(DK.cur){const d=DK.cur;setNoEval(true);S.mode="end";S.flipped=d.me==="b";S.sel=null;S.marks=null;DK.think=0;dkSync();S.noAnim=true;renderAll();dkRender();if(DK.state==="play")dkBot();return}dkOpen(null)},
  leave(){DK.tok++;DK.think=0;S.marks=null;startEngine().then(e=>e.stop()).catch(()=>{})},
  canPlay(){return DK.state==="play"&&!DK.think&&!!DK.cur&&dkTurn()===DK.cur.me&&S.ply===S.game.fens.length-1},move:dkMove};

const RT={applying:false,wait:0};
function rtReady(){const go=()=>document.documentElement.classList.remove("boot");if(document.fonts&&document.fonts.status!=="loaded")Promise.race([document.fonts.ready,new Promise(r=>setTimeout(r,400))]).then(go);else go()}
const RT_HOME={vGames:"",vStats:"profil",vPuz:"puzzles",vEnd:"finales",vPlay:"jouer"};
function rtId(g){let h=2166136261;const t=g.fens.join("|");for(let i=0;i<t.length;i++){h^=t.charCodeAt(i);h=Math.imul(h,16777619)}return (h>>>0).toString(36)}
function rtGame(){const g=S.game;if(!g)return;const id=rtId(g);S.gid=id;
  const rec=g.pgn?{pgn:g.pgn,meta:{white:g.white,black:g.black,id:g.id},flip:S.flipped}:{sans:g.moves.map(m=>m.san),fen0:g.fens[0]};rec.t=Date.now();
  idbPut("kv",rec,"open:"+id);let ids=[];try{ids=JSON.parse(store.get("opened")||"[]")}catch(e){}ids=[id,...ids.filter(x=>x!==id)];
  for(const old of ids.slice(30))idbReq("kv","readwrite",s=>s.delete("open:"+old)).catch(()=>{});store.set("opened",JSON.stringify(ids.slice(0,30)));rtSync()}
function rtHash(){const v=ALLV.find(x=>!$("#"+x).hidden);
  if(S.mode==="game"&&S.gid&&(v==="vSummary"||v==="vReview"))return "#/partie/"+S.gid+(v==="vReview"?"/"+S.ply+(S.tab==="engine"?"/analyse":""):"");
  const h=RT_HOME[v];return h?"#/"+h:""}
function rtBase(h){return h.replace(/^(#\/partie\/[^/]+).*$/,"$1")}
function rtSync(){if(RT.applying)return;const h=rtHash(),cur=location.hash;if(h===cur||(!h&&!cur))return;
  const url=location.pathname+location.search+h;try{if(rtBase(h)!==rtBase(cur))history.pushState(null,"",url);else history.replaceState(null,"",url)}catch(e){}}
async function rtApply(){const h=location.hash,m=h.match(/^#\/partie\/([0-9a-z]+)(?:\/(\d+))?(\/analyse)?$/);RT.wait++;const tok=RT.wait;
  if(m){if(S.mode==="game"&&S.gid===m[1]){rtReady();if(m[2]!=null&&S.ana&&S.ana.done){RT.applying=true;if($("#vReview").hidden)show("vReview");S.tab=m[3]?"engine":"coach";setPly(+m[2]);renderAll();RT.applying=false}else if(m[2]==null&&$("#vSummary").hidden){RT.applying=true;show("vSummary");RT.applying=false}return}
    const rec=await idbGet("kv","open:"+m[1]);if(tok!==RT.wait)return;if(!rec){rtSync();show("vGames");rtReady();return}
    RT.applying=true;
    if(rec.pgn)openGame(rec.pgn,rec.meta,rec.flip);else{S.mode="game";S.sel=null;S.game=buildSandbox(rec.sans,rec.fen0&&rec.fen0!==new Chess().fen()?rec.fen0:undefined);S.ply=0;S.ana=null;show("vSummary");analyseGame()}
    const go=()=>{show("vReview");if(m[3])S.tab="engine";setPly(+m[2]);renderAll()};
    if(m[2]!=null&&S.ana&&S.ana.done&&S.mode==="game")go();
    RT.applying=false;rtReady();
    if(m[2]!=null&&$("#vReview").hidden){const id=m[1];const t=setInterval(()=>{if(tok!==RT.wait||S.gid!==id||S.mode!=="game"||$("#vSummary").hidden){clearInterval(t);return}
      if(S.ana&&S.ana.done){clearInterval(t);go()}},120)}
    return}
  const v=Object.keys(RT_HOME).find(k=>RT_HOME[k]&&h==="#/"+RT_HOME[k])||"vGames";RT.applying=true;show(v);RT.applying=false;rtReady()}
addEventListener("popstate",()=>rtApply());
function sbKeep(){try{sessionStorage.setItem("sb",JSON.stringify({sans:S.sb.sans,fen0:S.sb.fen0||null}))}catch(e){}}
function sbRestore(){try{let a=JSON.parse(sessionStorage.getItem("sb")||"[]"),f=null;if(a&&!Array.isArray(a)){f=typeof a.fen0==="string"&&edOk(a.fen0)?a.fen0:null;a=a.sans}if(!Array.isArray(a))a=[];const g=buildSandbox(a,f);S.sb.fen0=f;S.sb.sans=g.moves.map(m=>m.san)}catch(e){S.sb.sans=[];S.sb.fen0=null}}

function rtSnap(){try{sessionStorage.setItem("snap",JSON.stringify({pl:PL.state!=="setup"?{sans:PL.sans,fen0:PL.fen0,me:PL.me,state:PL.state,result:PL.result,elo:PL.elo}:null,ed:ED.on?{map:ED.map,turn:ED.turn}:null,
  dk:DK.cur?{id:DK.cur.id,sans:DK.sans,state:DK.state,res:DK.res,why:DK.why}:null,pz:PZ.cur?PZ.cur.id:null}))}catch(e){}}
addEventListener("pagehide",rtSnap);
function rtUnsnap(){let s=null;try{s=JSON.parse(sessionStorage.getItem("snap")||"null");sessionStorage.removeItem("snap")}catch(e){}if(!s)return;
  try{if(s.pl&&Array.isArray(s.pl.sans))Object.assign(PL,s.pl);
    if(s.ed&&s.ed.map){ED.on=true;ED.map=s.ed.map;ED.turn=s.ed.turn==="b"?"b":"w"}
    if(s.dk){const d=DK_L.find(x=>x.id===s.dk.id);if(d){DK.cur=d;Object.assign(DK,{sans:s.dk.sans||[],state:s.dk.state,res:s.dk.res,why:s.dk.why||""})}}
    if(s.pz)PZ.want=s.pz}catch(e){}}

function tryMove(from,to,promo){
  const v=curView(),c=new Chess(v.fen),legal=c.moves().length;
  const cand=c.moves({square:from,verbose:true}).filter(m=>m.to===to);
  if(!cand.length){if(c.moves({legal:false,verbose:true}).some(m=>m.from===from&&m.to===to))playSound("illegal");return false}
  if(cand.some(m=>m.promotion)&&!promo){askPromo(from,to,cand[0].color);return true}
  const mv=c.move({from,to,promotion:promo||"q"});S.sel=null;
  if(S.mode==="sandbox"){sbPlay(mv);return true}
  if(MODES[S.mode]){MODES[S.mode].move(mv,v.fen,c.fen(),legal);return true}
  if(!$("#vSummary").hidden)show("vReview");
  reviewTry(mkMove(mv,v.fen,c.fen(),legal));return true;
}
function askPromo(from,to,color){
  const ov=document.createElement("div"),[fx,fy]=sqXY(to);ov.className="promo";
  ov.innerHTML=`<div class="${fy?"up":"down"}" style="left:${fx*12.5}%">`+["q","n","r","b"].map(p=>`<button data-p="${p}" aria-label="${{q:"Dame",r:"Tour",b:"Fou",n:"Cavalier"}[p]}"><span class="pc ${color}${p}"></span></button>`).join("")+`<button class="px" aria-label="Annuler">×</button></div>`;
  ov.addEventListener("pointerdown",e=>e.stopPropagation());
  ov.addEventListener("contextmenu",e=>e.preventDefault());
  ov.addEventListener("click",e=>{const b=e.target.closest("button[data-p]");ov.remove();if(b){S.noAnim=true;tryMove(from,to,b.dataset.p)}else{S.sel=null;renderBoard()}});
  $("#board").appendChild(ov);
}
function sqFromPoint(x,y){const r=$("#board").getBoundingClientRect();if(x<r.left||y<r.top||x>=r.right||y>=r.bottom)return null;
  let f=Math.floor((x-r.left)/r.width*8),rk=Math.floor((y-r.top)/r.height*8);if(S.flipped){f=7-f;rk=7-rk}return FILES[f]+(8-rk)}
const drag={sq:null,ghost:null,moved:false,x:0,y:0,ox:0,oy:0};
let hovSq=null;
function setHover(sq){if(sq===hovSq)return;const b=$("#board");
  if(hovSq){const o=b.querySelector(`[data-sq="${hovSq}"]`);if(o)o.classList.remove("hov")}
  hovSq=sq;if(sq){const n=b.querySelector(`[data-sq="${sq}"]`);if(n)n.classList.add("hov")}}
function cancelDrag(){setHover(null);if(drag.ghost){drag.ghost.remove();drag.ghost=null}document.body.classList.remove("grabbing");S.sel=null;S.noAnim=true;renderBoard()}
const rdrag={from:null};
function marks(){const fen=curView().fen;if(!S.marks||S.marks.fen!==fen)S.marks={fen,sqs:[],arrows:[]};return S.marks}
function toggle(list,v){const i=list.indexOf(v);if(i>=0)list.splice(i,1);else list.push(v)}
$("#board").addEventListener("contextmenu",e=>e.preventDefault());
$("#board").addEventListener("pointerdown",e=>{
  if(e.button===2){if(drag.ghost||S.sel){cancelDrag();return}rdrag.from=sqFromPoint(e.clientX,e.clientY);e.preventDefault();return}
  if(e.button>0)return;
  if(S.marks&&(S.marks.sqs.length||S.marks.arrows.length)){S.marks=null;renderBoard()}
  if(!canPlay())return;const sq=sqFromPoint(e.clientX,e.clientY);if(!sq)return;
  const c=new Chess(curView().fen),p=c.get(sq);
  if(S.sel&&S.sel!==sq&&!(p&&p.color===c.turn())){tryMove(S.sel,sq)||(S.sel=null,renderBoard());return}
  if(!p||p.color!==c.turn()){S.sel=null;renderBoard();return}
  const wasSel=S.sel===sq;S.sel=sq;renderBoard();
  const el=$("#board").querySelector(`[data-sq="${sq}"] .pc`);if(!el)return;
  const size=$("#board").getBoundingClientRect().width/8;
  const gh=document.createElement("div");gh.className=el.className+" ghost";gh.innerHTML=el.innerHTML;gh.style.width=gh.style.height=size+"px";let ox=0,oy=0;const touch=!!e.pointerType&&e.pointerType!=="mouse";if(touch){const r=el.getBoundingClientRect();ox=r.left+r.width/2-e.clientX;oy=r.top+r.height/2-e.clientY}
  gh.style.left=e.clientX+ox+"px";gh.style.top=e.clientY+oy+"px";
  if(touch)gh.style.display="none";else el.classList.add("lift");
  document.body.appendChild(gh);document.body.classList.add("grabbing");Object.assign(drag,{sq,ghost:gh,moved:false,x:e.clientX,y:e.clientY,ox,oy,wasSel,el});hovSq=null;setHover(sq);
  $("#board").setPointerCapture(e.pointerId);e.preventDefault();
});
$("#board").addEventListener("pointermove",e=>{if(!drag.ghost)return;
  if(e.button===2||(e.buttons&2)){cancelDrag();return}
  if(!drag.moved&&Math.hypot(e.clientX-drag.x,e.clientY-drag.y)>(drag.ghost.style.display==="none"?8:4)){drag.moved=true;drag.ghost.style.display="";drag.el.classList.add("lift")}
  if(!drag.moved)return;
  drag.ghost.style.left=e.clientX+drag.ox+"px";drag.ghost.style.top=e.clientY+drag.oy+"px";setHover(sqFromPoint(e.clientX+drag.ox,e.clientY+drag.oy))});
function endDrag(e){
  if(e.button===2){const from=rdrag.from,to=sqFromPoint(e.clientX,e.clientY);rdrag.from=null;
    if(from&&to){const M=marks();if(from===to)toggle(M.sqs,to);else toggle(M.arrows,from+to);renderBoard()}return}
  if(!drag.ghost)return;setHover(null);const {sq,moved,wasSel}=drag;drag.ghost.remove();drag.ghost=null;document.body.classList.remove("grabbing");
  if(moved){const to=sqFromPoint(e.clientX+drag.ox,e.clientY+drag.oy);S.noAnim=true;if(to&&to!==sq&&tryMove(sq,to))return;S.noAnim=false;renderBoard()}
  else{if(wasSel)S.sel=null;S.noAnim=true;renderBoard()}}
$("#board").addEventListener("pointerup",endDrag);
$("#board").addEventListener("pointercancel",()=>{if(drag.ghost)cancelDrag()});
addEventListener("blur",()=>{if(drag.ghost)cancelDrag()});

$("#userForm").addEventListener("submit",e=>{e.preventDefault();loadUser($("#username").value)});
$("#month").addEventListener("change",e=>{if(S.me&&archives[+e.target.value])store.set("mois:"+S.me,archives[+e.target.value])});$("#month").addEventListener("change",e=>loadMonth(+e.target.value).catch(()=>{$("#games").innerHTML="";$("#gStatus").textContent="Impossible de charger ce mois."}));
$("#games").addEventListener("click",e=>{const b=e.target.closest(".game");if(!b)return;const x=games[+b.dataset.k];
  if(x.demo!=null){openGame(x.pgn,null,false);return}
  const meB=x.black.username.toLowerCase()===S.me;
  openGame(x.pgn,{white:{name:x.white.username,rating:x.white.rating},black:{name:x.black.username,rating:x.black.rating},id:x.url},meB)});
$("#pgnGo").addEventListener("click",()=>{const t=$("#pgnIn").value;if(!t.trim())return;
  const c=new Chess();c.load_pgn(sanitizePgn(t.replace(/\r/g,"").trim()),{sloppy:true});const h=c.header();
  const me=S.me||($("#username").value||"").trim().toLowerCase();
  openGame(t,null,me&&(h.Black||"").toLowerCase()===me)});
$("#tabSum").addEventListener("click",()=>show("vSummary"));$("#gBack").addEventListener("click",()=>show(backTo()));
$("#counts").addEventListener("click",e=>{const t=e.target.closest("[data-k]");if(!t||!S.ana)return;
  const i=firstOfClass(t.dataset.k,t.dataset.c||"");if(i<0)return;show("vReview");setPly(i+1)});
$("#startReview").addEventListener("click",()=>{S.ply=0;S.inVar=false;mobTop();show("vReview")});
$("#reanalyse").addEventListener("click",()=>{$("#settings").hidden=true;if(S.game&&S.mode==="game"){show("vSummary");analyseGame()}});

$("#gnav").addEventListener("click",e=>{const b=e.target.closest("[data-tab]");if(!b||b.disabled)return;if($("#vReview").hidden){S.tab=b.dataset.tab;show("vReview");S.tab=b.dataset.tab;renderAll()}else setTab(b.dataset.tab)});
$("#newGame").addEventListener("click",()=>show(backTo()));
let playTimer=null;
function stopPlay(){if(playTimer){clearTimeout(playTimer);playTimer=null}$("#bPlay").classList.remove("on")}
$("#bPlay").addEventListener("click",()=>{if(playTimer){stopPlay();return}if(!S.game)return;
  if(S.inVar){S.inVar=false;S.ply=S.var.base}
  if(S.ply>=S.game.fens.length-1)setPly(0);
  $("#bPlay").classList.add("on");
  const step=()=>{if(S.ply>=S.game.fens.length-1){stopPlay();return}const p=S.ply+1;setPly(p);$("#bPlay").classList.add("on");if(playTimer)playTimer=setTimeout(step,fxWait(S.opt.delay||1000))};
  playTimer=setTimeout(step,S.opt.delay||1000)});
for(const id of ["#bFirst","#bPrev","#bNext","#bLast"])$(id).addEventListener("pointerdown",stopPlay);
document.addEventListener("click",e=>{const b=e.target.closest("[data-open]");if(!b)return;
  if(b.dataset.open==="settings"){const st=$("#settings");st.hidden=!st.hidden;$("#reanalyse").disabled=!(S.game&&S.mode==="game");sDock(st);return}});
$("#closeSettings").addEventListener("click",()=>{$("#settings").hidden=true});
const OPT_IN={optAutoplay:"autoplay",optTimes:"times",optLegal:"legal",optLive:"live"};
for(const [id,k] of Object.entries(OPT_IN)){const el=$("#"+id);el.checked=!!S.opt[k];el.addEventListener("change",()=>{S.opt[k]=el.checked;saveOpt();applyLook();S.noAnim=true;renderAll();if(k==="live"&&S.mode==="sandbox")sbEval()})}
$("#optDelay").value=String(S.opt.delay);$("#optDelay").addEventListener("change",e=>{S.opt.delay=+e.target.value;saveOpt()});
$("#moves").addEventListener("click",e=>{const b=e.target.closest(".mv,.vmv,.vclose");if(!b)return;
  if(b.dataset.close)closeVar();else{mobTop();if(b.dataset.vi)gotoVar(+b.dataset.vi);else setPly(+b.dataset.ply)}});
for(const id of ["#graph1","#graph2"])$(id).addEventListener("click",e=>{if(!S.game)return;const r=e.currentTarget.getBoundingClientRect();setPly(Math.round((e.clientX-r.left)/r.width*(S.game.fens.length-1)));if(id==="#graph1")show("vReview")});
$("#bFirst").onclick=()=>setPly(0);$("#bPrev").onclick=()=>step(-1);$("#bNext").onclick=()=>step(1);
$("#bLast").onclick=()=>S.game&&setPly(S.game.fens.length-1);$("#bFlip").onclick=()=>{S.flipped=!S.flipped;renderAll()};
$("#feedback").addEventListener("click",e=>{if(e.target.closest(".fbr.best"))showBest()});
document.addEventListener("keydown",e=>{if(/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))return;
  if(e.key==="ArrowLeft"){step(-1);e.preventDefault()}else if(e.key==="ArrowRight"){step(1);e.preventDefault()}
  else if(e.key==="ArrowUp"){setPly(0);e.preventDefault()}else if(e.key==="ArrowDown"&&S.game){setPly(S.game.fens.length-1);e.preventDefault()}});

document.addEventListener("click",e=>{const b=e.target.closest("button,a,summary,[tabindex]");if(b&&!/INPUT|TEXTAREA|SELECT/.test(b.tagName))b.blur()},true);
document.addEventListener("keydown",e=>{if(e.key==="Tab"&&!/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))e.preventDefault()},true);

$("#revNew").addEventListener("click",()=>show(backTo()));
const OPT_SEL={optLines:["lines",Number],optTheme:["theme",String],optNotation:["notation",String],optAnim:["anim",Number]};
for(const [id,[k,cv]] of Object.entries(OPT_SEL)){const el=$("#"+id);el.value=String(S.opt[k]);el.addEventListener("change",()=>{S.opt[k]=cv(el.value);saveOpt();applyLook();S.noAnim=true;renderAll()})}
function applyLook(){document.documentElement.dataset.board=S.opt.theme}
applyLook();
{const el=$("#optSound"),vol=$("#optVolume"),out=$("#volVal"),paint=()=>{out.textContent=vol.value+" %";vol.style.setProperty("--p",vol.value+"%")};
  el.checked=!!S.opt.sound;vol.value=String(S.opt.volume);vol.disabled=!S.opt.sound;paint();
  el.addEventListener("change",()=>{S.opt.sound=el.checked;vol.disabled=!el.checked;saveOpt();if(el.checked)playSound("coup")});
  vol.addEventListener("input",()=>{S.opt.volume=+vol.value;paint();sndVolume()});
  vol.addEventListener("change",()=>{saveOpt();playSound("coup")})}
{const el=$("#optEngine");el.value=S.opt.engine;el.addEventListener("change",()=>{if(S.opt.engine===el.value)return;S.opt.engine=el.value;saveOpt();switchEngine();renderAll()})}
for(const t of ["selectstart","dragstart"])document.addEventListener(t,e=>{if(!e.target.closest||!e.target.closest("input,textarea,select,[contenteditable]"))e.preventDefault()});
{const mq=matchMedia("(max-width:900px) and (max-aspect-ratio:1/1),(max-width:559px)"),els=[...document.querySelectorAll("#vGames .gfoot,#vSummary .pfoot,#vStats .pfoot,#vPuz .pfoot,#vEnd .pfoot,#vPlay .pfoot,#vReview .gwrap,#revNew")],nav=$("#navbar"),root=document.documentElement.style;
  const upd=()=>{const on=mq.matches;els.forEach(e=>e.classList.toggle("dock",on));if(!on){root.removeProperty("--dock");return}
    const h=e=>e.getClientRects().length?e.getBoundingClientRect().height:0,gw=h($("#vReview .gwrap"));
    root.setProperty("--navh",(nav.getClientRects().length?nav.getBoundingClientRect().height:0)+"px");root.setProperty("--gwh",gw+"px");
    root.setProperty("--dock",els.reduce((s,e)=>s+h(e),0)+"px")};
  const ro=new ResizeObserver(upd);els.forEach(e=>ro.observe(e));ro.observe(nav);mq.addEventListener("change",upd);upd()}

function sDock(el){if(!el||el.hidden)return;const n=$("#navbar"),nr=n&&n.getBoundingClientRect(),pr=getComputedStyle(el).position==="fixed"?innerHeight:el.offsetParent?el.offsetParent.getBoundingClientRect().bottom:innerHeight;el.style.setProperty("bottom",nr&&nr.height&&nr.top<pr?Math.max(0,pr-nr.top)+"px":"0px","important")}
const sDockAll=()=>{sDock($("#settings"))};addEventListener("resize",sDockAll);if(window.ResizeObserver)new ResizeObserver(sDockAll).observe($("#navbar"));new MutationObserver(sDockAll).observe($("#settings"),{attributes:true,attributeFilter:["hidden"]});

{const d=$("#vGames details");if(d)d.addEventListener("toggle",()=>{if(d.open&&MOB_MQ.matches)requestAnimationFrame(()=>scrollTo({top:document.documentElement.scrollHeight,behavior:"smooth"}))})}

S.sb={sans:[],fen0:null};sbRestore();S.mode="sandbox";S.game=buildSandbox(S.sb.sans,S.sb.fen0);S.ply=S.sb.sans.length;
const saved=ACC.me||store.get("pseudo");if(saved)$("#username").value=saved;accBtns();
function syncPanel(){$("#panel").style.height=""}
addEventListener("resize",syncPanel);if(window.ResizeObserver)new ResizeObserver(syncPanel).observe($(".boardcol"));syncPanel();
renderAll();
sbStatus();sbEval();
for(const t of ["gesturestart","gesturechange"])document.addEventListener(t,e=>e.preventDefault(),{passive:false});
rtUnsnap();if(location.hash)rtApply();else{MODES.games.enter();rtReady()}
setTimeout(rtReady,3000);
