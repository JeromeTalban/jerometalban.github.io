(()=>{const xt=document.currentScript.src,vt=[["hla-ball-book",60,"../Assets/Card 4 HLA Annual Scholarship Ball/Program Book/pages/","HLA 28th Annual Scholarship Ball"],["hla-book",28,"../Assets/Card 5 HLA Year-End Celebration/Program Book/pages/","HLA Year-End Celebration"]],ot='<path d="M9 5.5 15.5 12 9 18.5"/>',rt='<path d="M9 4H4v5m11-5h5v5M4 15v5h5m11-5v5h-5"/>',yt='<path d="M4 9h5V4m6 0v5h5M9 20v-5H4m16 0h-5v5"/>',W=A=>'<svg aria-hidden="true" viewBox="0 0 24 24">'+A+"</svg>",I=A=>Math.max(0,Math.min(1,A)),U=(A,d,V)=>A+(d-A)*V,st=matchMedia("(prefers-reduced-motion: reduce)"),it=document.createElement("template");it.innerHTML=`
  <style>
    :host{display:block;min-width:0;width:100%;height:78vh;height:clamp(360px,78svh,900px);color:#322e2b;font:500 14px system-ui,sans-serif}
    *{box-sizing:border-box}
    .viewer{display:flex;justify-content:center;overflow:clip;flex-direction:column;align-items:center;height:100%;outline-offset:-3px}
    .viewer:focus{outline:none}
    .viewer:focus-visible nav{outline:2px solid #97723c;outline-offset:-3px}
    .frame{display:block;position:relative;inset:auto;margin:0;padding:0;border:0;width:100%;height:100%;max-width:none;max-height:none;background:transparent}
    .frame:modal,.viewer:fullscreen{position:fixed;inset:0;width:100%;height:100%;background:#eeeae4;padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left)}
    .frame::backdrop,.viewer::backdrop{background:#eeeae4}
    .stage{width:100%;flex:1;min-height:0;position:relative;touch-action:pan-y pinch-zoom;user-select:none;-webkit-user-select:none}
    .binding,.page,.strip,.face,.leaf{position:absolute;top:0;height:100%;transform-style:preserve-3d}
    .binding,.gutter,.case{position:absolute;left:50%;top:50%;transform-origin:left center}
    .gutter,.case{pointer-events:none}
    /* Composite the crease above the whole 3D scene, including the moving paper. */
    .gutter:before,.gutter:after{content:'';position:absolute;inset:0 auto 0 0;width:15%;
      background:linear-gradient(90deg,#24160959,#301f112e 8%,#38231114 28%,#39220907 58%,transparent);
      transform-origin:left;transform:scaleX(var(--right))}
    .gutter:before{transform:scaleX(calc(-1 * var(--left)))}
    /* The two cut faces meet at the same depth behind the cover. */
    .case{transform-style:preserve-3d}
    .case:before,.case:after,.base{position:absolute;content:'';opacity:var(--closed);transform-origin:0 0}
    .base{inset:0;border-radius:2px;background:#d5cfc4;transform:translateZ(calc(-1 * var(--depth)));
      box-shadow:1px 3px 4px #382b1e3b,3px 11px 13px -4px #3a2b1f47,9px 25px 34px -10px #3a2b1f40}
    .case:before{left:100%;top:0;width:var(--depth);height:100%;transform:rotateY(90deg);
      background:linear-gradient(90deg,#847e73,transparent 14%,#fff9 78%,#a39d92),
        linear-gradient(90deg,#c4bfb5,#e2ddd3 24%,#c9c3b8 34%,#e6e1d7 55%,#bfb9ad 66%,#d6d0c3 84%,#b4aea3)}
    .case.reverse:before{left:0}
    .case:after{left:0;top:100%;height:var(--depth);width:100%;transform:rotateX(-90deg);
      background:linear-gradient(#71695f,transparent 16%,#fff3 83%,#898176),
        linear-gradient(#aca598,#dfd9ce 24%,#b7b0a4 34%,#dcd5ca 55%,#bbb3a8 66%,#d6d0c3 84%,#aca699)}
    .leaf{pointer-events:none}
    .page,.leaf{width:100%;transform-origin:left center}
    .page,.face{background-color:white;background-repeat:no-repeat;background-size:100% 100%}
    .page{cursor:pointer;border-radius:1px 4px 3px 1px;
      --cast:0 1px 1px #3324164d,0 5px 7px -3px #41301c55,2px 18px 25px -10px #42301d55,6px 34px 50px -18px #37240d40}
    .left{right:100%;border-radius:4px 1px 1px 3px}
    .page:before{content:'';position:absolute;inset:0;border-radius:inherit;transform:translateZ(-1px);
      box-shadow:var(--edges),var(--cast);opacity:var(--paper,1)}
    .page:after{content:'';position:absolute;inset:0;border-radius:inherit;
      box-shadow:inset 0 0 1px #2d190945}
    .left:after{transform:scaleX(-1)}
    .cover{border-radius:2px;box-shadow:0 1px 2px #281e142b}
    .cover:after{content:'';position:absolute;inset:0;background:linear-gradient(90deg,#58443233,transparent 1.2%,#fff1 23%,transparent 55%,#452e100a)}
    .strip{transform-origin:left center;will-change:transform}
    .face{width:100%;backface-visibility:hidden;transform:translateZ(.1px)}
    .back{transform:rotateY(180deg) translateZ(.1px)}
    .shade{position:absolute;inset:0;pointer-events:none;opacity:0;background:linear-gradient(90deg,transparent,#412b1229 36%,transparent);transform-origin:left}
    .left .shade{transform-origin:right;background:linear-gradient(-90deg,transparent,#412b1229 36%,transparent)}
    .landing{position:absolute;inset:0;pointer-events:none;box-shadow:0 3px 6px #41301c44,3px 20px 34px -10px #42301d55}
    .stage:active .page{cursor:grabbing}
    nav{position:relative;flex:none;width:100%;display:flex;justify-content:flex-end;align-items:center;gap:10px;padding:8px 12px 16px;z-index:1;color:inherit}
    button{background:linear-gradient(150deg,#f0f2ff21,#b0b3ed0b 55%,#caaeff16),#171827a6;color:#fafaff;border:none;
      backdrop-filter:blur(23px) saturate(145%);-webkit-backdrop-filter:blur(23px) saturate(145%);
      box-shadow:inset 0 1px 0 #ffffff35,inset 0 0 0 1px #dddfff21,0 6px 24px #0003;transition:background-color .25s,box-shadow .25s;display:grid;place-items:center;height:42px;border-radius:24px}
    button{cursor:pointer;width:42px;padding:0;touch-action:manipulation}
    button:hover:enabled{background-color:#25263dcc}
    button:disabled{cursor:default;color:#ffffff80}
    .full{position:absolute;left:12px}
    .full svg{width:18px}
    output{position:absolute;clip-path:inset(50%);width:1px;height:1px;overflow:hidden;white-space:nowrap}
    svg{width:20px;fill:none;stroke:currentColor;stroke-width:1.45;stroke-linecap:round;stroke-linejoin:round}
    .prev svg{transform:rotate(180deg)}
    @media(max-width:767px){button{height:38px}button{width:38px}}
  </style>
  <section class="viewer" tabindex="0" aria-label="Program book">
    <div class="stage"><div class="case"><div class="base"></div></div><div class="binding"><div class="page left"><div class="shade"></div></div><div class="page right"><div class="shade"></div></div><div class="landing" hidden></div><div class="leaf"></div></div><div class="gutter"></div></div>
    <nav aria-label="Book controls">
      <button class="full" aria-label="Enter fullscreen">${W(rt)}</button>
      <button class="prev" aria-label="Previous page">${W(ot)}</button>
      <output aria-live="polite"></output>
      <button class="next" aria-label="Next page">${W(ot)}</button>
    </nav>
  </section>`;for(const[A,d,V,ct]of vt){if(customElements.get(A))continue;const wt=new URL(V,xt),_=E=>new URL("page-"+String(E).padStart(2,"0")+".jpg",wt).href;customElements.define(A,class extends HTMLElement{constructor(){super();const E=this.attachShadow({mode:"open"});E.append(it.content.cloneNode(!0));const m=t=>E.querySelector(t),P=m(".stage"),B=m(".binding"),lt=m(".leaf"),L=m(".left"),D=m(".right"),G=m(".prev"),J=m(".next"),x=m("section");x.setAttribute("aria-label",ct+" program book");const $=m(".landing"),N=m(".gutter"),H=m(".case"),kt=m("nav"),T=m(".full"),y=document.createElement("dialog");y.className="frame",y.setAttribute("aria-label",ct);const Q=()=>{const t=E.fullscreenElement===x||y.open;T.setAttribute("aria-label",t?"Exit fullscreen":"Enter fullscreen"),T.innerHTML=W(t?yt:rt)};x.onfullscreenchange=Q,y.onclose=()=>{y.replaceWith(x),Q(),T.focus({preventScroll:!0})},T.onclick=async()=>{if(y.open){y.close();return}if(E.fullscreenElement===x){await document.exitFullscreen();return}try{await x.requestFullscreen()}catch{if(!this.isConnected||y.open)return;x.replaceWith(y),y.append(x),y.showModal(),Q(),T.focus({preventScroll:!0})}};let Z=0,g=1,Y,p,dt,z,o,r;const F=t=>t===1||t===d?[t]:[t,t+1],tt=t=>t>0?g+F(g).length:Math.max(1,g-2),et=t=>F(t).length===2?[t,t+1]:t===d?[t,0]:[0,t],at=t=>{const e=t===1||t===d,a=t===d?1:-1;return[e?a*.5:0,e?1:Math.min(1,P.clientWidth*(Y?.465:.448)/p),e?a*17:0,e?a*5:0,e?12:2]};function pt([t,e,a,n,s]){B.style.transform=`translate(${t*(Y?1:e)*100}%,-51%) scale(${e}) rotateZ(${n}deg) rotateY(${a}deg) rotateX(${s}deg)`,N.style.transform=B.style.transform,H.style.transform=B.style.transform+(H.classList.contains("reverse")?" translateX(-100%)":"")}function ft(t,e=!1,a=1,n=1){H.classList.toggle("reverse",e),H.style.setProperty("--closed",1-t),B.style.setProperty("--paper",t),N.style.opacity=t,N.style.setProperty("--left",a),N.style.setProperty("--right",n)}function K(t,e){if(t.hidden=!e,!e)return;t.style.backgroundImage='url("'+_(e)+'")',t.classList.toggle("cover",e===1||e===d);const a=t===L?-1:1,n=e===1||e===d?1:a===1?1-e/d:e/d,s=Math.ceil(p*.017*n)+1;t.style.setProperty("--edges",Array.from({length:s},(l,i)=>`${a*(i+1)*.85}px ${i+1}px 0 ${i%2?"#bbb5aa":"#eeeae0"}`).join(","))}const O=new Map;function ht(){o=null,lt.replaceChildren(),$.hidden=!0;for(const n of[L,D])n.firstChild.style.opacity=0;const[t,e]=et(g);ft(g===1||g===d?0:1,g===d),K(L,t),K(D,e),pt(at(g)),G.disabled=g===1,J.disabled=g===d,m("output").textContent=F(g).join("\u2013")+" / "+d;const a=[...F(g),...F(tt(-1)),...F(tt(1))].filter(n=>n<=d);for(const n of O.keys())a.includes(n)||O.delete(n);for(const n of a)if(!O.has(n)){const s=new Image;s.src=_(n),O.set(n,s)}}this.resize=new ResizeObserver(()=>{cancelAnimationFrame(z),Z=0,r=null;const t=x.clientWidth,e=x.clientHeight-kt.offsetHeight;if(!(t<=0||e<=0)){Y=t<610||t<900&&e>t,p=Math.min(t*(Y?.92:.82),P.clientHeight*(Y?.69:.645)),dt=p*22/17;for(const a of[B,N,H])a.style.width=p+"px",a.style.height=dt+"px";H.style.setProperty("--depth",Math.max(8,p*.043)+"px"),P.style.perspective=p*12+"px",ht()}}),this.viewer=x;function ut(t){if(o||t>0&&J.disabled||t<0&&G.disabled)return!1;const e=tt(t),a=t>0?g:e,n=t>0?e:g,[s,l]=et(a),[i,c]=et(n),f=a===1,h=n===d,X=f||h?1:32,b=[];o={dest:e,d:t,from:at(a),to:at(n),progress:0,sheets:b,opening:f,closing:h};const{from:v,to:S}=o;o.travel=p*(v[1]+S[1]+v[0]-S[0]),K(L,s),K(D,c),(f||h)&&($.hidden=!1,$.style.left=f?"-100%":"0",$.style.transformOrigin=f?"right":"left");const R=document.createDocumentFragment();for(let q=0;q<X;q++){const C=document.createElement("div");C.className="strip";const u=p/X,w=X===1?0:.75;C.style.width=u+w+"px";for(const k of[!1,!0]){const M=document.createElement("div");M.className=k?"face back":"face",(f&&!k||h&&k)&&M.classList.add("cover"),M.style.backgroundImage='url("'+_(k?i:l)+'")',M.style.backgroundSize=p+"px 100%",M.style.backgroundPosition=-(k?p-(q+1)*u-w:q*u)+"px 0",C.append(M)}b.push(C),R.append(C)}return lt.append(R),nt(0),!0}function nt(t){const{d:e,from:a,to:n,sheets:s,opening:l,closing:i}=o;o.progress=t;const c=e>0?t:1-t,f=Math.sin(Math.PI*c),h=(1-Math.cos(Math.PI*c))/2,X=l?h:i?1-h:1,b=I(Math.abs(Math.cos(Math.PI*c))*7);ft(X,i,l&&c<.5?0:l?b:1,i&&c>.5?0:i?b:1),pt(a.map((u,w)=>U(u,n[w],h)));const v=s.length;let S=0,R=.35;const q=Math.PI*c;for(let u=0;u<v;u++){const w=(u+.5)/v,k=v===1?0:f*(1.12+.32*f),M=q+k*(.5-w+.085*Math.sin(2*Math.PI*w)),Mt=s[u];Mt.style.transform=`translate3d(${S}px,0,${R}px) rotateY(${-M}rad)`,S+=Math.cos(M)*p/v,R+=Math.sin(M)*p/v}const C=f;for(const u of[L,D]){const w=u.firstChild,k=u===L?-S:S;w.style.opacity=C*(.48+.32*k/p),w.style.transform="scaleX("+I(.55+.5*k/p)+")"}if(l||i){const u=I((l?-S:S)/p);$.style.transform="scaleX("+u+")",$.style.opacity=u**2}}function gt(t){let e=t;for(let a=0;a<5;a++){const n=.22*e+.39*(1-Math.cos(Math.PI*e))-t;e=I(e-n/(.22+.39*Math.PI*Math.sin(Math.PI*e)))}return e}function bt(t){const e=o,a=Math.max(0,Math.min(36,t-e.tick));e.tick=t;const n=e.position-e.target,s=.058,l=Math.exp(-s*a),i=e.rate+s*n;e.position=I(e.target+(n+i*a)*l),e.rate=(e.rate-s*i*a)*l;const c=Math.abs(e.position-e.target)<1e-4&&Math.abs(e.rate)<1e-5;c&&(e.position=e.target,e.rate=0),nt(gt(e.position)),e.tracking=!c,c||(z=requestAnimationFrame(bt))}function mt(t,e=0){cancelAnimationFrame(z);const a=o.position||0,n=t?1:0,s=performance.now(),l=Math.abs(a-n),i=st.matches||!l?0:Math.max(145,(Y?530:640)*Math.sqrt(l)/(1+Math.min(1,e)*.45)),c=(t?1:-1)*(o.rate||0),f=Math.min(2.65,Math.max(0,c)*i/(l||1));function h(X){const b=i?I((X-s)/i):1;if(b===1){t&&(g=o.dest),ht();const v=Z;Z=0,v&&j(v)}else{const v=b*b*(3-2*b)+f*b*(1-b)**2;nt(gt(U(a,n,v))),z=requestAnimationFrame(h)}}h(s)}function j(t){if(!r){if(o){Z=t;return}ut(t)&&mt(!0)}}G.onclick=()=>j(-1),J.onclick=()=>j(1),x.onkeydown=t=>{t.altKey||t.metaKey||t.ctrlKey||["ArrowLeft","ArrowRight"].includes(t.key)&&(t.preventDefault(),j(t.key==="ArrowLeft"?-1:1))},P.onpointerdown=t=>{!t.isPrimary||t.button!==0||o||!t.target.closest(".page")||(r={id:t.pointerId,x:t.clientX,y:t.clientY,lastX:t.clientX,time:t.timeStamp,velocity:0,side:t.target.closest(".page")===L?-1:1},P.setPointerCapture(t.pointerId),x.focus({preventScroll:!0}))},P.onpointermove=t=>{if(r?.id!==t.pointerId)return;const e=t.clientX-r.x;if(t.timeStamp>r.time){const a=t.timeStamp-r.time;r.velocity=U(r.velocity,(r.lastX-t.clientX)/a,1-Math.exp(-a/45)),r.lastX=t.clientX,r.time=t.timeStamp}if(!o&&Math.abs(t.clientY-r.y)>8&&(r.moved=!0),!o&&Math.abs(e)>7){if(r.moved=!0,Math.abs(e)<Math.abs(t.clientY-r.y)||st.matches)return;ut(e<0?1:-1)&&(o.position=0,o.rate=0)}o&&(o.target=I((-o.d*e-7)/o.travel),o.tracking||(o.tick=performance.now(),o.tracking=!0,z=requestAnimationFrame(bt)))},P.onpointerup=P.onpointercancel=P.onlostpointercapture=t=>{if(r?.id!==t.pointerId)return;const{side:e,x:a,y:n,moved:s,time:l,velocity:i}=r;r=null;const c=t.type==="pointerup",f=t.clientX-a;if(o){const h=o.d*i*Math.exp(-Math.max(0,t.timeStamp-l)/65),X=o.target+h*145/o.travel,b=c&&(X>.41||h>.56&&o.target>.055);mt(b,Math.max(0,b?h:-h))}else c&&Math.abs(f)>Math.max(32,Math.abs(t.clientY-n))?j(f<0?1:-1):c&&!s&&Math.hypot(f,t.clientY-n)<12&&j(e)},this.stop=()=>{cancelAnimationFrame(z),Z=0,r=null,o=null}}connectedCallback(){this.resize.observe(this.viewer)}disconnectedCallback(){this.resize.disconnect(),this.stop()}})}})();
