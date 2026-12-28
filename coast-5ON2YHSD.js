import{c as Vo,d as da,e as ua,f as pa,h as Go}from"./coast-OROKI3XX.js";import{c as ca,d as fa,f as De}from"./coast-ZKVMJM3B.js";import{a as ga}from"./coast-TGTNBYVC.js";import{a as ha,b as Ro,c as zt,e as qo,i as ma}from"./coast-MDD4NF5P.js";import{$ as Tt,A as Pn,Aa as Xt,Ba as pt,C as nt,Ca as Yn,E as Ht,Ea as wo,F as mo,Fa as Jn,G as Pe,Ga as ea,H as Fn,Ha as ta,I as go,Ia as oa,J as Un,Ja as Mo,K as $t,Ka as na,L as Wo,La as Ae,Ma as aa,Na as ia,O as Ne,Oa as ra,P as dt,Pa as sa,Q as ut,Qa as la,R as En,S as Hn,T as jn,U as jt,V as ft,W as Wn,X as Qn,Y as Wt,Z as xo,_ as Qo,a as co,aa as yo,c as Mn,d as Kt,e as kn,f as Cn,fa as vo,ga as Vn,h as Tn,ha as bo,i as fo,ia as Gn,j as Et,ja as Rn,k as uo,l as po,m as zn,ma as qn,na as Nn,o as ho,p as Sn,r as An,ra as _n,s as Dn,t as ot,ta as Qt,u as Ye,ua as On,v as Ln,w as Bn,wa as Zn,x as ue,xa as Kn,ya as $n,z as In,za as Xn}from"./coast-HFYW5AZ5.js";var hi=`
body>small{display:none!important;opacity:0!important;animation:none!important}
body:not(.inside)>#controls,body:is(.voyage,.reading,.choosing,.crafting)>:is(#controls,aside){display:none!important}
body:has(dialog[open])>:is(#controls,aside){display:none!important}
#controls{position:fixed;inset:0;pointer-events:none;font-size:13px;line-height:1.32;font-weight:600;color:#fffaf0;letter-spacing:-.02em}
#controls button{pointer-events:auto;display:flex;align-items:center;justify-content:center;gap:7px;min-height:42px;padding:0 13px;touch-action:none}
#controls button,#walkHints{background:var(--glass);border:1px solid #fff2;box-shadow:0 3px 14px #08142526;border-radius:15px;-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px)}
#controls svg{width:19px;height:19px;color:#ffdf9c}
#controls button:is(:active,[aria-expanded=true],[aria-pressed=true]){background:#ffdf9c;color:#192c44;border-color:#fff5dd}
#controls button:is(:active,[aria-expanded=true],[aria-pressed=true]) svg{color:inherit}
#walkLegend{position:absolute;left:var(--left);bottom:var(--bottom);display:grid;justify-items:start;gap:8px}
#walkHints{display:grid;gap:7px;padding:12px 14px;white-space:nowrap}
#walkHints>div,#walkHints span{display:flex;align-items:center;gap:8px}
#walkHints>div{justify-content:space-between;gap:15px}
#walkHints kbd{display:inline-block;color:#ffe1a1;background:#fff1;border-color:#ffdf9c61;letter-spacing:0;font:650 12px/1.45 system-ui;padding:1px 6px;text-align:center;min-width:23px}
#walkHints b{color:#ffe1a1}
#walkHints .more{border-top:1px solid #fff3;padding-top:8px}
#walkHints .extra,#walkActions{display:none}
#walkLegend.details #walkHints .extra{display:flex}
@media (max-width:820px) and (pointer:fine){#walkLegend{bottom:calc(140px + env(safe-area-inset-bottom))}.inside>aside:not(.active){display:none}}
@media (pointer:coarse),(hover:none) and (any-pointer:coarse){
 #walkLegend{bottom:calc(198px + env(safe-area-inset-bottom));font-size:12px}
 @media (min-height:600px){body:has(#tripAlert:not(:empty)) #walkLegend{bottom:calc(253px + env(safe-area-inset-bottom))}}
 #walkHints{gap:5px;padding:9px 11px}
 #walkHints>div{gap:12px}
 #walkActions{display:flex;gap:8px;position:absolute;right:var(--right);bottom:calc(56px + env(safe-area-inset-bottom));align-items:center}
 #walkActions button{width:56px;height:56px;flex-direction:column;gap:2px;padding:0;font-size:12px;border-radius:50%;-webkit-touch-callout:none}
 #walkActions svg{width:22px;height:22px}
 #walkActions #jump{background:#ffdf9cf5;color:#182f46;width:63px;height:63px}
 #jump svg{color:inherit}
 #walkActions #jump:is(:active,[aria-disabled=true]){background:#fff2d2b8;transform:scale(.94)}
 body.inside>nav{left:50%;transform:translateX(-50%);right:auto;bottom:calc(55px + env(safe-area-inset-bottom))}
 body.inside>#reply{bottom:calc(142px + env(safe-area-inset-bottom))}
 @media (max-width:590px){
  #walkActions{flex-direction:column;gap:9px}
  body.inside>nav{left:calc(50% + 10px)}
  body.inside>nav button{padding:0 7px}
 }
 @media (max-width:359px){
  body.inside>aside{width:86px;height:86px;left:calc(51px + env(safe-area-inset-left))}
  body.inside>nav button{padding:0 4px}
  #walkActions #jump{width:56px;height:56px}
 }
 @media (max-height:560px){
  #walkLegend{bottom:auto;top:max(176px,calc(100% - 213px - env(safe-area-inset-bottom)))}
  #walkHints{padding:7px 11px;gap:4px}
  #walkLegend.details{grid-template-columns:auto auto;align-items:start;gap:23px}
  #walkLegend.details #walkHelp{grid-area:1/1}
  #walkHints .more{border:0;padding-top:0}
  body:has(#gather:not([hidden])) #walkLegend{left:calc(127px + env(safe-area-inset-left))}
  body:has(#gather:not([hidden])) #walkLegend.details{left:var(--left)}
  body:has(#gather:not([hidden])) #walkHelp{margin-top:35px}
  body.inside>#reply{bottom:calc(127px + env(safe-area-inset-bottom))}
 }
 @media (max-height:365px){
  #walkLegend{left:calc(127px + env(safe-area-inset-left));top:176px}
  #walkLegend.details,body:has(#gather:not([hidden])) #walkLegend.details{left:calc(127px + env(safe-area-inset-left));display:flex;flex-direction:column-reverse;gap:6px}
  #walkLegend.details #walkHints>div:nth-child(-n+2){display:none}
  body:has(#gather:not([hidden])) #walkHelp{margin-top:0}
  body.inside>#reply{bottom:calc(100% - 167px)}
 }
}
`,mi=`<div><span><kbd>WASD</kbd> 또는 <kbd>← ↑ ↓ →</kbd> 걷기</span></div>
 <div><span><kbd>Shift</kbd> 달리기</span><span><kbd>Space</kbd> 점프</span></div>
 <div><span><kbd>드래그</kbd> 둘러보기</span><span><kbd>V</kbd> 시점 전환</span></div>
 <div class="extra more"><span><kbd>Q / E</kbd> 좌우</span><span><kbd>PgUp / PgDn</kbd> 위아래</span></div>
 <div class="extra"><span><kbd>휠</kbd> 3인칭 카메라 거리 조절</span></div>
 <div class="extra"><span><kbd>G</kbd> 손 흔들기</span><span><kbd>H</kbd> 새해 인사</span></div>`,gi=`<div><b>왼쪽 패드</b>이동</div><div><b>화면 밀기</b>둘러보기</div>
 <div class="extra more"><b>달리기</b>켜기 · 끄기</div><div class="extra more"><b>점프</b>한 번 누르기</div>
 <div class="extra"><b>풍경</b>시점 전환</div><div class="extra"><b>두 손가락</b>거리 조절</div>`,No=e=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${e}"/></svg>`;function xa(e,o){if(!document.createElement||!document.body?.append||!document.head?.append||typeof matchMedia!="function")return;let t=document.createElement("style"),n=document.createElement("div");t.textContent=hi,document.head.append(t),n.id="controls",n.hidden=!0,n.innerHTML=`<div id="walkLegend"><div id="walkHints"></div>
  <button type="button" id="walkHelp" aria-controls="walkHints" aria-expanded="false" hidden>${No("M9.5 9a2.5 2.5 0 1 1 4.1 1.9Q12 12 12 13m0 3v.2M3 12a9 9 0 1 0 18 0 9 9 0 1 0-18 0")}조작법</button></div>
  <div id="walkActions"><button type="button" id="run" aria-pressed="false">${No("M14 4a1.5 1.5 0 1 0 3 0 1.5 1.5 0 1 0-3 0M4 9l5-2 4 1-3 6 5 2-1 6M13 8l3 4 5-2M10 14l-4 5H2")}달리기</button>
  <button type="button" id="jump">${No("M3 20h18M12 15V3m-6 6 6-6 6 6")}점프</button></div>`,document.body.append(n);let f=b=>n.querySelector("#"+b),i=f("walkLegend"),s=f("walkHints"),r=f("walkHelp"),c=f("run"),a=f("jump"),l=matchMedia("(pointer:coarse),(hover:none) and (any-pointer:coarse)"),d=()=>{s.innerHTML=l.matches?gi:mi};d(),l.addEventListener?.("change",d);function m(b){s.hidden=!b,i.classList.toggle("details",b),r.setAttribute("aria-expanded",String(b))}r.onclick=b=>{e()&&m(s.hidden),b.detail&&r.blur()},addEventListener("keydown",b=>{b.code==="Escape"&&!b.isComposing&&!b.repeat&&!b.defaultPrevented&&!b.altKey&&!b.ctrlKey&&!b.metaKey&&!r.hidden&&!s.hidden&&e()&&m(!1)});let g=!1;function k(b){g=b,c.setAttribute("aria-pressed",String(b))}function S(b,C){b.onpointerdown=v=>{v.button!==0||v.ctrlKey||v.altKey||v.metaKey||!e()||(v.preventDefault(),C())},b.onclick=v=>{v.detail===0&&e()&&C()},b.oncontextmenu=v=>v.preventDefault()}return S(c,()=>k(!g)),S(a,o),{show(b){n.hidden=!b},walked(){m(!1),r.hidden=!1},get running(){return g},reset(){k(!1)},air(b){a.setAttribute("aria-disabled",String(b))}}}var xi=Vo.slice(1).map((e,o)=>[...Vo[o],...e]);function Co(e,o){let t=De(e,o);if(fa)return t;if(ca(e,o))return t+.023;if(e>104&&(da.some(n=>Go(e,o,n)<1.98)||ua.some(([n,f,i])=>Math.hypot(n-e,f-o)<i)))return t+.039;for(let n of xi)if(Go(e,o,n)<3.65)return t+.031;return t-.009}var yi=new Set(["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowLeft","ArrowDown","ArrowRight","KeyQ","KeyE","PageUp","PageDown"]),ko=e=>e.ctrlKey||e.metaKey||e.altKey,ya=15.5;function vr(e,o){let t={...pa},n=new Set,f=document.querySelector("aside"),i=f.firstElementChild,s,r,c,a=0,l=0,d=0,m=0,g=1,k=!1,S=!1,b=0,C=0,v=!1,x=0,p=0,T=0,L=0,D=()=>k&&!document.hidden&&!document.body?.matches?.(".voyage,.reading,.choosing,.crafting")&&!document.querySelector("dialog[open]")?.open,B=xa(D,H);function H(){v||!D()||(p=Co(t.x,t.z),T=5.4,L=0,v=!0,C++,B?.air(!0))}function X(M){if(!v){L=Math.max(0,L-M*5);return}p+=(T-.5*ya*M)*M,T-=ya*M,x=p-Co(t.x,t.z),x<=0&&(x=0,v=!1,L=1,B?.air(!1))}let K=M=>{g=Math.max(.65,Math.min(1.85,g*M))};e.addEventListener("wheel",M=>{D()&&!ko(M)&&(K(Math.exp(.001*M.deltaY)),M.preventDefault())},{passive:!1});function G(M,Q){!M&&!Q||($.guide=null,S=!0,t.yaw+=M,t.pitch=Math.max(-1.42,Math.min(1.42,t.pitch+Q)))}function P(){r=null,a=l=0,i.style.transform="",f.className="",f.style.cssText=""}function V(){for(let M of[s,r,c])M&&e.hasPointerCapture?.(M.id)&&e.releasePointerCapture(M.id);n.clear(),s=c=null,d=m=0,P(),B?.reset()}addEventListener("blur",V),document.addEventListener("visibilitychange",V),addEventListener("keydown",M=>{let Q=M.code,W=yi.has(Q),_=M.target??document.activeElement;!W&&Q!=="Space"&&Q!=="ShiftLeft"&&Q!=="ShiftRight"||!D()||M.isComposing||M.keyCode===229||M.defaultPrevented||ko(M)||_?.isContentEditable||_?.closest?.('input,textarea,select,[role="textbox"],[contenteditable="true"]')||Q==="Space"&&_?.closest?.('button,a[href],summary,[role="button"]')||((Q==="Space"||Q.startsWith("Arrow")||Q.startsWith("Page"))&&M.preventDefault(),!(M.repeat||n.has(Q))&&(n.add(Q),W&&($.guide=null),Q==="Space"&&H()))}),addEventListener("keyup",M=>n.delete(M.code)),e.oncontextmenu=M=>M.preventDefault(),e.onpointerdown=M=>{if(!D()||ko(M))return;let Q=M.pointerType!=="mouse",W={id:M.pointerId,x:M.clientX,y:M.clientY};if(Q&&W.x<innerWidth*.43&&W.y>innerHeight*.53&&!r)r=W,f.style.left=r.x+"px",f.style.top=r.y+"px",f.className="active";else if(!s)s=W;else if(Q&&!c&&!r)c=W;else return;e.setPointerCapture(M.pointerId)},e.onpointermove=M=>{if(!(!r&&!s||!D()||ko(M))){if(r?.id===M.pointerId){let Q=M.clientX-r.x,W=M.clientY-r.y,_=Math.max(38,Math.hypot(Q,W));a=Q/_,l=-W/_,(a||l)&&($.guide=null),i.style.transform=`translate(${38*a}px,${-38*l}px)`}else if(s&&c&&(s.id===M.pointerId||c.id===M.pointerId)){let Q=()=>Math.max(12,Math.hypot(s.x-c.x,s.y-c.y)),W=Q(),_=s.id===M.pointerId?s:c;_.x=M.clientX,_.y=M.clientY,K(W/Q())}else if(s?.id===M.pointerId){let Q=2.25/Math.max(320,Math.min(innerWidth,innerHeight));G((s.x-M.clientX)*Q,(M.clientY-s.y)*Q),s.x=M.clientX,s.y=M.clientY}}},e.onpointercancel=e.onlostpointercapture=e.onpointerup=M=>{r?.id===M.pointerId&&P(),s?.id===M.pointerId&&(s=c,c=null),c?.id===M.pointerId&&(c=null)};let Z=(M,Q)=>+(n.has(M)||n.has(Q));function U(M){G((Z("KeyE")-Z("KeyQ"))*1.65*M,(Z("PageUp")-Z("PageDown"))*M);let Q=a+Z("KeyD","ArrowRight")-Z("KeyA","ArrowLeft"),W=l+Z("KeyW","ArrowUp")-Z("KeyS","ArrowDown");(Q||W)&&($.guide=null);let _=t.x,re=t.z;if($.guide){d=m=0;let J=$.guide(t,M);if(!J||!k)return;let fe=Math.hypot(J.x,J.z);if(!fe||!Number.isFinite(fe))return;let se=J.x/fe,ge=J.z/fe,Me=Math.atan2(ge,se)-t.yaw,me=1-Math.exp(-8*M);t.yaw+=Math.atan2(Math.sin(Me),Math.cos(Me))*me,t.pitch+=(Math.atan2(De(_+2*se,re+2*ge)-De(_,re),2)-t.pitch)*me;let Fe=Math.min(6*M,J.remaining??1/0);o.move(t,se*Fe,ge*Fe)}else{let J=(Z("ShiftLeft","ShiftRight")||B?.running?6:r?3.9:2.85)/Math.max(1,Math.hypot(W,Q)),fe=1-Math.exp(-M*18),se=Math.cos(t.yaw),ge=Math.sin(t.yaw);d+=((se*W-ge*Q)*J-d)*fe,m+=((ge*W+se*Q)*J-m)*fe,o.move(t,d*M,m*M)}(_!==t.x||re!==t.z)&&(S=!0,b<.18&&(b+=Math.hypot(t.x-_,t.z-re),b>=.18&&B?.walked()))}function j(M){M>0&&(k&&(D()?U(M):(n.size||s||r||d||m||B?.running)&&V()),(v||L)&&X(M))}let $={p:t,nav:o,advance:j,clear:V,guide:null,reset(){V(),$.guide=null,T=x=p=L=0,v=!1,B?.air(!1),g=1},disable(){k=!1,$.guide=null,V(),B?.show(!1)},restore(M){g=M.zoom,S=M.moved},enable(){V(),k=!0,B?.show(!0)},get zoom(){return g},get moved(){return S},get active(){return k},get jumpCount(){return C},get airborne(){return v},get lift(){return x},get land(){return L}};return $}var{sin:le,cos:he,abs:Yt,sqrt:va,pow:ba,PI:at,exp:To}=Math,it=2*at,ht=(e,o,t)=>e+(o-e)*t,Ao=(e,o)=>Math.sign(e)*ba(Yt(e),o),mt=(e,o,t)=>Ye.smoothstep(e,o,t),He=(e,o,t)=>new ue(e,o,t),rt=0,gt=1,zo=2,St=3,Vt=4,vi=5,wa=6,_o=7,So=8;function bi(){let e=new pt({vertexColors:!0});return e.name="동해 · winter cloth",e.onBeforeCompile=o=>{o.vertexShader=`attribute vec4 yarn; varying vec4 weave;
`+o.vertexShader.replace("#include <skinbase_vertex>","mat4 jointPose=bindMatrixInverse*getBoneMatrix(skinIndex.x)*bindMatrix;").replace("#include <skinnormal_vertex>",`
    // Blinking and trouser compression are the only nonuniform scales.
    objectNormal.y/=max(.001,dot(jointPose[1].xyz,jointPose[1].xyz));
    objectNormal=mat3(jointPose)*objectNormal;`).replace("#include <skinning_vertex>","transformed=(jointPose*vec4(transformed,1.)).xyz; weave=yarn;"),o.fragmentShader=`varying vec4 weave;
`+o.fragmentShader.replace("#include <roughnessmap_fragment>","float roughnessFactor=weave.z;").replace("#include <metalnessmap_fragment>","float textile=floor(weave.w+.5); float metalnessFactor=textile==3.? .68:0.;").replace("#include <normal_fragment_maps>",`
    float fiber=0.;
    vec2 uv=weave.xy, du=dFdx(uv), dv=dFdy(uv), span=abs(du)+abs(dv);
    vec3 dx=dFdx(-vViewPosition), dy=dFdy(-vViewPosition);
    if(textile==1. || textile==6.){
      float strand=cos(6.2831853*uv.x);
      float loop=6.2831853*(uv.y-.84*abs(fract(uv.x+.5)-.5));
      float relief=(.54*strand+.46*cos(loop))*(1.-smoothstep(.15,.85,max(span.x,span.y)));
      float ribs=cos(3.14159265*uv.x)*(1.-smoothstep(.3,1.45,span.x));
      // Plied yarn, with a darker valley where the two legs of a stitch meet.
      float twist=cos(12.56637*uv.x+2.*loop)*(1.-smoothstep(.07,.38,max(span.x,span.y)));
      float height=.48*ribs+relief+.17*twist;
      diffuseColor.rgb*=1.+.145*height;
      roughnessFactor=clamp(roughnessFactor-.065*height,.56,1.);
      vec3 a=cross(dy,normal), b=cross(normal,dx);
      float area=dot(dx,a);
      normal=normalize(normal-.00036*sign(area)*(a*dFdx(height)+b*dFdy(height))/max(abs(area),1e-10));
      fiber=.65;
      if(textile==6.){
        // Two-colour, stepped diamond pattern around the turned brim.
        vec2 p=abs(mod(floor(uv)+vec2(5.,0.),vec2(10.,40.))-vec2(5.,6.));
        float edge=abs(p.x+p.y-3.);
        float motif=max(1.-step(.5,edge),1.-step(.5,p.x+p.y));
        motif=max(motif,1.-step(.5,abs(p.y-5.)));
        vec3 thread=diffuseColor.g>.25?vec3(.53,.042,.044):vec3(1.,.77,.43);
        diffuseColor.rgb=mix(diffuseColor.rgb,thread,motif*(1.-smoothstep(.38,2.,max(span.x,span.y)))*.92);
      }
    }else if(textile==8.){
      // Bias-cut cloth: broad slubs survive longer than the diagonal floats.
      float twill=cos(6.2831853*(uv.x+uv.y))*(1.-smoothstep(.1,.8,span.x+span.y));
      float slub=cos(1.5707963*uv.x+.42*sin(uv.y))*(1.-smoothstep(.5,2.,span.x));
      diffuseColor.rgb*=1.+.072*twill+.036*slub;
      roughnessFactor-=.047*twill;
      fiber=.36;
    }else if(textile==2.) fiber=1.;
   `).replace("#include <opaque_fragment>",`
    float edgeLight=pow(1.-saturate(dot(normal,geometryViewDir)),2.5);
    float floorLight=.065;
    #if NUM_DIR_LIGHTS > 0
      vec3 sunbeam=directionalLights[0].direction;
      vec3 sunshine=directLight.color;
      if(textile==7.){
        // Constant-u curves follow the combed fringe and the twist of each plait.
        // Two shifted longitudinal reflection lobes: pale surface, warm undercoat.
        vec3 strandAxis=dy*du.x-dx*dv.x;
        strandAxis*=inversesqrt(max(dot(strandAxis,strandAxis),1.e-16));
        float comb=cos(6.2831853*uv.x+.4*sin(uv.y*8.))*(1.-smoothstep(.16,.92,span.x));
        vec3 bisector=normalize(sunbeam+geometryViewDir+normal*.0001);
        float tilt=dot(bisector,strandAxis)+.022*comb;
        float gloss=exp(-62.*(tilt-.075)*(tilt-.075));
        float warm=exp(-15.*(tilt+.19)*(tilt+.19));
        outgoingLight*=1.+.105*comb;
        outgoingLight+=sunshine*saturate(.25+.75*dot(sunbeam,normal))*(1.+.24*comb)*
          (vec3(.041,.034,.031)*gloss+vec3(.028,.011,.008)*warm);
        fiber=.24;
      }
      floorLight-=.036*smoothstep(.05,3.,sunshine.r);
      float behind=smoothstep(.2,.97,-dot(sunbeam,geometryViewDir));
      float wrap=saturate(.5+.5*dot(sunbeam,normal));
      outgoingLight+=sunshine*diffuseColor.rgb*(fiber*edgeLight*(.038+.19*behind)+
        (textile==4.? .053*wrap:0.));
    #endif
    outgoingLight+=diffuseColor.rgb*(floorLight+fiber*.044*edgeLight);
    if(textile==5.) outgoingLight+=diffuseColor.rgb*.85;
    #include <opaque_fragment>`)},e}var wi=bi();function At(e,o,t=0,n=0,f=0){let i=new Qn;return i.name=o,i.position.set(t*.001,n*.001,f*.001),e&&e.add(i),i}function Mi(e,o){let t=[],n=[],f=[],i=[],s=[],r=[],c=[],a=[],l=new Map,d=b=>b.isColor?b:(l.has(b)||l.set(b,new Pe(b)),l.get(b));function m(b,C=0,v=0,x=0){let p=r.push(b)-1,T=He(C,v,x);for(let D=b;D;D=D.parent)T.addScaledVector(D.position,-1e3);function L(D,B,H,X,K,G,P,V=0,Z=0){let U=d(X);c.push(p,0,0,0),a.push(1,0,0,0),t.push((D-T.x)*.001,(B-T.y)*.001,(H-T.z)*.001),n.push(U.r*K,U.g*K,U.b*K),f.push(V,Z,G,!o&&(P===gt||P>=wa)?rt:P)}return{grid:g,vertex:L,dye:d,...k(L)}}function g(b,C,v,x=!1){let p=x?C+1:C;for(let T=0;T<=b;T++){let L=t.length/3;for(let D=0;D<p;D++)if(v(T,D%C,D/C),T&&D<C){let B=L+D,H=L+(x?D+1:(D+1)%C);i.push(B-p,H-p,B,B,H-p,H)}x&&s.push(L,L+C)}}function k(b){function C(p,T,L,{power:D=1,r:B=.85,k:H=rt,wales:X=0,warp:K}={}){let G=o?p.length-1:Math.min(p.length-1,3);g(G,L,(P,V,Z)=>{let U=Math.round(P*(p.length-1)/G),[j,$,M,Q=0,W=1,_=0,re=T]=p[U],J=V*it/L,fe=He(_+$*Ao(le(J),D),j,Q+M*Ao(he(J),D)),se=W;K&&(se*=K(fe,J,U)??1),b(fe.x,fe.y,fe.z,re,se,B,H,Z*X,(j-p[0][0])/6)},o&&!!X)}function v(p,T,L,D,B,H,X,K,G,P=.68,V=rt,Z){let U=[];for(let j=0;j<=G;j++){let $=at*(j/G-.5),M=Math.max(.004,he($));U.push([T+B*le($),D*M,H*M,L,.91+.09*le($),p])}C(U,X,K,{r:P,k:V,warp:Z})}function x(p,T,L,D=.65,B=rt,H=1,X){let K=p.map(Z=>He(...Z)),G=X?.clone()||He(1,0,0),P=He(),V=He();g(K.length-1,L,(Z,U,j)=>{let $=K[Z],M=p[Z][3],Q=it*U/L;U||(V.subVectors(K[Math.min(Z+1,K.length-1)],K[Math.max(0,Z-1)]).normalize(),G.addScaledVector(V,-G.dot(V)),G.lengthSq()<.001&&G.set(0,1,0).addScaledVector(V,-V.y),G.normalize(),P.crossVectors(G,V));let W=M*le(Q),_=M*H*he(Q);b($.x+G.x*W+P.x*_,$.y+G.y*W+P.y*_,$.z+G.z*W+P.z*_,p[Z][4]??T,(p[Z][5]??1)*(.92+.08*he(2*Q)),D,B,j*24,Z/(K.length-1))},o&&B===_o)}return{loft:C,sweep:x,oval:v}}function S(){let b=new ut;b.setAttribute("position",new Ne(t,3)),b.setAttribute("color",new Ne(n,3)),b.setAttribute("yarn",new Ne(f,4)),b.setAttribute("skinIndex",new Wo(c,4)),b.setAttribute("skinWeight",new Wo(a,4)),b.setIndex(i),b.computeVertexNormals();let C=b.attributes.normal,v=He(),x=He();for(let T=0;T<s.length;T+=2){let L=s[T],D=s[T+1];v.fromBufferAttribute(C,L).add(x.fromBufferAttribute(C,D)).normalize(),C.setXYZ(L,v.x,v.y,v.z),C.setXYZ(D,v.x,v.y,v.z)}let p=new Wn(b,wi);p.name="winter suit",p.receiveShadow=!0,e.add(p),e.updateMatrixWorld(!0),p.bind(new xo(r),p.matrixWorld),p.boundingSphere=new dt(He(0,.76,0),1.11)}return{make:m,finish:S}}function Ma(e=0,o=2){let t=e===1,n=o===2,f=o>0,i=(h,y,z)=>n?h:f?y:z,s=i(32,12,8),r=i(12,6,4),c=i(6,3,3),a=i(7,3,2),l=At(null,"body"),d=At(l,"head",0,910,0),m=[],g=[],k=[],S=[],b=At(l,"scarf",-103,846,161),{make:C,finish:v}=Mi(l,f),x=C(d,0,910,0),p=C(l),T=t?16771267:15024425,L=t?16773327:16759619,D=t?14790780:13661737,B=t?12000825:1530250,H=t?7543088:1126230,X=t?14235205:2520224,K=t?2060654:12070692,G=7420972,P=16168777,V=t?3284264:2957347,Z=t?5516336:4665387,U=2168090,j=16762001,$=15887970,M=16774105,Q=7493,W=()=>(Q=Math.imul(Q,1664525)+1013904223>>>0)/4294967296;p.loft([[830,74,79,0,.44],[901,93,87,3,.64],[977,95,88,2,.8]],j,r,{k:Vt});let _=[[898,2,2,43],[906,67,83,50],[924,118,137,39],[947,161,166,29],[976,195,188,22],[1005,211,198,16],[1048,218,202,9],[1095,219,204,4],[1143,215,200,1],[1194,199,184,0],[1245,144,141,0],[1275,2,2,0]],re=(h,y)=>10*To(-h*h/300-(y-1016)**2/163)+4*To(-((Yt(h)-123)**2)/2300-(y-1008)**2/930);function J(h,y){let z=1;for(;z<_.length-1&&_[z][0]<y;)z++;let A=_[z-1],w=_[z],E=(y-A[0])/(w[0]-A[0]),R=N=>ht(A[N],w[N],E);return R(3)+R(2)*va(Math.max(0,1-(h/R(1))**2))+re(h,y)}let fe=i(43,13,6),se=i(64,26,10),ge=x.dye($);x.grid(fe,se,(h,y)=>{let z=it*y/se,A=898+377*h/fe,w=1;for(;_[w][0]<A;)w++;let E=_[w-1],R=_[w],N=(A-E[0])/(R[0]-E[0]),ee=Ce=>ht(E[Ce],R[Ce],N),Y=le(z)*ee(1),oe=ee(3)+he(z)*ee(2),de=mt(he(z),0,.5),xe=.72*To(-(((Yt(Y)-126)/44)**2)-((A-1009)/25)**2)+.48*To(-Y*Y/289-((A-1017)/13)**2),pe=x.dye(j).clone().lerp(ge,xe*de),ye=.7+.3*mt(A,912,968)-.23*mt(A,1104,1186)-.09*(1-de);x.vertex(Y,A,oe+de*re(Y,A),pe,ye,.84,Vt)});for(let h of[1,-1]){let y=h===1?"L":"R",z=h*91,A=1055,w=J(z,A),E=At(d,"eye"+y,z,A-910,w),R=C(E,z,A,w);S.push(E),f&&x.oval(h*214,1024,-3,29,42,29,15964539,r,a,.86,Vt),f&&x.oval(h*222,1024,17,16,24,10,12145479,r,a,.8,Vt);let N=t?30:28,ee=t?37:34,Y=i(28,12,7),oe=n?[1,.87,.76,.66,.48,.04]:f?[1,.8,.56,.01]:[1,.01];R.grid(oe.length-1,Y,(xe,pe)=>{let ye=pe*it/Y,Ce=oe[xe],qe=z+N*Ce*he(ye),et=A+ee*Ce*le(ye),tt=f&&(xe===1||xe===2)?mt(-le(ye),-.4,1):0,kt=R.dye(U).clone().lerp(R.dye(10836778),tt);R.vertex(qe,et,J(qe,et)+3+7*(1-Ce*Ce),kt,1,.26,rt)});let de=(xe,pe,ye)=>R.oval(xe,pe,J(xe,pe)+9,ye,.97*ye,.68*ye,16777215,r,a,.16,vi);if(de(z-8,A+12,7.8),f){n&&de(z+11,A-12,3.25);let xe=[],pe=[];for(let ye=0;ye<=a;ye++){let Ce=ye/a,qe=at*(.94-Ce*.9),et=z+h*(N+1)*he(qe),tt=A+ee*le(qe);xe.push([et,tt,J(et,tt)+4,1+3*le(Ce*at*.81)]);let kt=z+h*(Ce-.5)*55,Zt=1113+8*le(Ce*at)-4*Ce;pe.push([kt,Zt,J(kt,Zt)+3,1.1+4.6*le(at*Ce)**.6])}if(t&&xe.push([z+h*39,A+16,J(z+h*39,A+16)+4,.6]),R.sweep(xe,U,c),x.sweep(pe,V,c),n)for(let ye=0;ye<3;ye++){let Ce=h*(119+10*ye),qe=1007+2*le(ye*2);x.sweep([[Ce-2,qe-3,J(Ce-2,qe-3)+1,.55],[Ce+2,qe+3,J(Ce+2,qe+3)+1,1.3]],14641750,5,.8,Vt)}}}let Me=[];for(let h=0;h<=a;h++){let y=h/a,z=(y-.5)*(t?53:60),A=970+11*(z/29)**2+1.4*le(y*it);Me.push([z,A,J(z,A)+3,1.4+2.3*ba(le(at*y),.42)])}x.sweep(Me,8600374,c),f&&!n&&x.oval(0,1016,215,11,8,9,16225650,r,a,.89,Vt),x.loft([[920,167,163,-15,.66],[956,209,195,-14,.92],[1027,232,219,-11],[1127,235,223,-8],[1201,213,210,-8],[1254,149,140,-6],[1288,2,2]],V,s,{r:.58,k:_o,wales:124,warp:(h,y,z)=>{h.y+=mt(he(y),-.12,.79)*[224,199,141,56,15,0,0][z]}});function me(h,y,z=.48,A){x.sweep(h,y,i(9,5,3),.58,_o,z,A)}let Fe=t?[[-173,-192,1071,33],[-148,-165,1107,40],[-102,-124,1142,47],[-62,-74,1143,43],[-31,-24,1140,37],[17,21,1146,38],[52,83,1137,46],[94,139,1136,42],[140,179,1102,39],[173,195,1068,34]]:[[-164,-189,1086,39],[-129,-167,1117,44],[-82,-132,1143,51],[-33,-93,1139,48],[9,-49,1115,46],[50,8,1128,44],[85,61,1147,41],[120,146,1129,50],[166,191,1086,40]];for(let[h,y,z,A]of Fe){if(!f&&Yt(y)<150)continue;let w=[];for(let E=0;E<=a;E++){let R=E/a,N=ht(h,y,R*R),ee=ht(1222,z,R),Y=J(N,ee)+ht(10,5,R)+21*le(at*R);w.push([N,ee,Y,ht(A,2,R**3),V,.69+.32*le(R*at)])}me(w,V,.48,He(1,0,-y/200)),n&&x.sweep(w.slice(2,-1).map(([E,R,N,ee])=>[E-3,R,N+ee*.48,1.6]),Z,5)}for(let h of[1,-1]){if(me([[202*h,1162,72,42],[220*h,1115,65,37],[220*h,1055,69,23],[201*h,t?978:1015,78,1]],V,.71,He(0,0,1)),n)for(let y=0;y<7;y++){let z=(y+.24)*.213,A=le(z)*h,w=-he(z),E=t?953:917+W()*40;me([[204*A,1175,209*w-6,42],[226*A,1084,215*w-8,38],[229*A,1001,214*w-8,33],[214*A,E+20,192*w-23,24],[193*A+11*h,E,177*w-21,1]],y%3?V:3744554,.36,He(-w,0,A))}if(t){let y=n?3:1,z=i(28,10,4);for(let w=0;w<y;w++){let E=[];for(let R=0;R<=z;R++){let N=R/z,ee=w*it/3+N*it*2.4;E.push([h*(171+54*le(N*2.11)+(n?17*le(ee):0)),1023-280*N,-132-43*N+(n?11*he(2*ee):0),(n?28:43+3*le(ee*2))*(1-.29*N),w===1?4334892:V,.72+.27*le(N*2.7)])}me(E,V,.91)}let A=217*h;if(me([[A,759,-174,14],[A+3*h,718,-177,31],[A+13*h,680,-168,19],[A+6*h,660,-157,1]],V,.81),f)for(let w of[1,-1])x.sweep([[A,742,-192,9],[A+w*31,746,-193,24],[A+w*41,750,-190,4]],X,c,.86,rt,.57,He(0,1,0));x.oval(A,741,-202,14,15,11,P,r,a,.33,St)}}let Te=i(144,24,10),Mt=(h,y,z)=>{let A=n?2.8*he(36*y)+1.1*he(72*y):0;return h.y+=25*he(y)+6*le(y),h.x+=le(y)*A,h.z+=he(y)*A,.95+.05*le(9*y+z*.2)};x.loft([[1167,247,237,-10,.64],[1214,258,246,-13,.9],[1261,252,245,-20],[1305,230,226,-33],[1344,187,186,-48],[1371,130,125,-66],[1387,66,71,-74,.81],[1391,6,6,-77,.65]],T,Te,{k:gt,wales:144,warp:(h,y,z)=>{let A=he(12*y+.38*z)+.42*he(20*y);return h.x+=le(y)*A*3,h.z+=he(y)*A*3,h.y+=23*he(y)*(1-z/7),1+.065*A}}),x.loft([[1143,232,230,-7,.51],[1145,254,246,-8,.85],[1154,266,255,-9],[1174,269,258,-9],[1206,268,258,-11],[1218,265,254,-12],[1225,254,247,-12,.85],[1224,243,230,-11,.5]],T,Te,{k:wa,wales:150,warp:Mt}),f&&(x.oval(-146,1200,208,23,24,8,G,r,a,.54),x.oval(-146,1200,214,15,16,7,P,r,a,.36,St));let ct=t?M:16737600;if(x.oval(0,1451,-81,75,74,75,ct,i(36,12,7),i(20,7,4),1,zo,(h,y,z)=>{let A=He(h.x,h.y-1451,h.z+81).normalize(),w=3*he(11*y+z*1.39)+2.4*le(7*y-z*.57);return h.addScaledVector(A,w),.89+.033*w}),n)for(let y=0;y<380;y++){let z=2.39996*y,A=2*(y+.5)/380-1,w=va(1-A*A),E=he(z)*w,R=le(z)*w,N=75+W()*9;x.sweep([[66*E,1451+66*A,-81+66*R,4.7],[75*E+R*2,1451+74*A,-81+75*R-E*2,2.6],[N*E+R*5,1451+N*A,-81+N*R-E*5,.14]],y%6?ct:T,3,1,zo)}let Be=t?[[368,16,14],[369,198,156,0,.65],[377,218,171],[396,219,172],[430,215,168],[533,196,153],[596,182,145],[691,187,153],[747,198,158],[791,191,146],[832,133,112],[852,35,30]]:[[392,40,25],[395,173,132,0,.5],[408,191,148,0,.9],[420,192,150],[424,185,144,0,.66],[438,200,158],[471,205,162],[500,199,157],[510,189,150,0,.72],[525,201,160],[555,205,163],[586,201,160],[596,189,149,0,.7],[608,201,160],[645,207,166],[678,203,163],[688,192,153,0,.7],[701,204,162],[744,211,168],[771,202,158,0,.87],[805,189,146],[838,120,103],[848,24,22]],Ue=.84,ke=f?Be:(t?[2,6,8,10]:[2,10,18,21]).map(h=>Be[h]);if(p.loft(ke,B,s,{power:Ue,r:t?.94:.71,k:So,wales:172,warp:(h,y)=>(h.y+=3*he(3*y)+1.5*le(y*5+h.y*.03),(.76+.24*mt(h.y,389,457)-.32*mt(h.y,725,832))*(1-.16*mt(-he(y),.3,.87)))}),f){let h=Be.slice(2,-2).map(([y,,z])=>[0,y,z+2,t?14:10]);if(p.sweep(h,t?H:1126219,c,.8,rt,.38),n)for(let y of[-1,1]){let z=y*(t?9:6);for(let A=1;A<h.length;A++){let[,w,E]=h[A-1],[,R,N]=h[A],ee=Math.round((R-w)/12),Y=oe=>[z,ht(w,R,oe),ht(E,N,oe)+(t?4.5:3.5),1.15];for(let oe=0;oe<ee;oe++)p.sweep([Y((oe+.1)/ee),Y((oe+.71)/ee)],X,3,.93)}}t||p.sweep(h.map(([y,z,A])=>[y,z,A+4,2.5]),8166569,c,.6);for(let y of[1,-1]){let z=y*119,A=t?137:147;p.sweep([[z+y*25,463,A-23,4],[z,507,A+2,11],[z-y*24,549,A+7,5]],H,c,.81),n&&p.sweep([[z+y*24,469,A-17,1.6],[z,507,A+12,2.4],[z-y*24,549,A+11,1.6]],X,c);let w=t?G:3681323;p.sweep([[y*169,519,-73,14],[y*185,545,42,17],[y*161,611,113,20],[y*142,719,138,20],[y*144,788,116,21],[y*149,823,31,22],[y*139,821,-79,21],[y*113,757,-150,18]],w,r,.66,rt,.43),p.oval(y*158,641,133,18,11,6,P,r,a,.39,St)}for(let y of t?[486,593,697]:[524,624,716]){let z=t?y===486?161:y===593?147:155:165;t?(p.sweep([[-47,y,z-2,6],[-12,y,z+8,4],[29,y,z+7,4],[42,y,z,6]],G,c),p.sweep([[-31,y,z+13,3],[-26,y,z+15,9],[12,y,z+15,6],[20,y,z+15,2]],16041348,c,.45)):p.oval(0,y,z+4,6,6,4,P,r,a,.42,St)}}let Je=t?1406324:12413235,Re=t?1460306:7617069;if(p.loft([[435,11,9,-180,.5],[440,118,61,-180,.7],[463,153,76,-180],[518,161,86,-180],[639,160,85,-180],[710,151,80,-178],[748,126,61,-170],[762,68,38,-166],[765,7,7,-165]],Je,s,{power:.53,k:So,wales:154}),f){p.loft([[671,111,57,-193,.47],[678,141,77,-191],[708,151,81,-184],[742,138,71,-175],[759,102,56,-164],[767,15,15,-160]],Re,s,{power:.56}),p.sweep([[-53,748,-189,9],[-49,784,-183,10],[-30,795,-178,10],[29,795,-178,10],[49,784,-183,10],[53,748,-189,9]],G,c);for(let h of[1,-1]){let y=h*105;p.sweep([[y,623,-252,11],[y,654,-261,13],[y,707,-258,13],[y,749,-219,13]],G,c,.72,rt,.49),p.oval(y,647,-265,14,12,5,P,r,a,.38,St),p.sweep([[h*138,499,-233,3],[h*143,543,-236,4],[h*142,640,-235,4],[h*131,669,-238,4]],D,c)}p.loft([[441,84,43,-177,.6],[449,138,73,-181],[482,158,85,-181],[491,157,85,-181,.86]],Re,s,{power:.55})}let ze=582;if(f&&p.oval(0,ze,-264,83,83,8,16306571,s,a,.89),p.oval(0,ze,-269,75,75,7,1586259,s,a,.95),p.oval(0,ze+10,-275,34,34,5,16746291,r,a,.84),f){for(let h=0;h<7;h++){let y=at*(.08+.84*h/6),z=he(y),A=le(y);p.sweep([[42*z,ze+10+42*A,-277,2.7],[54*z,ze+10+54*A,-277,1.7]],P,c)}for(let h=0;h<4;h++){let y=[];for(let z=0;z<=r;z++){let A=(z/r*2-1)*(65-h*h*2.25);y.push([A,ze-6-14*h+3*le(.115*A+h),-282,4.9])}p.sweep(y,h===0?M:h===2?6410700:2724511,c)}if(n)for(let h=0;h<42;h++){let y=z=>[79*le(z),ze+79*he(z),-268,1.35];p.sweep([y(h*it/42),y((h+.55)*it/42)],G,5)}}if(n){p.sweep([[-111,648,-266,2],[-118,625,-273,3],[-111,602,-278,3],[-104,625,-273,3],[-111,648,-266,2]],P,c);for(let y of[1,-1])p.sweep([[-111,606,-278,4],[-111+15*y,619,-277,4],[-111+22*y,608,-278,4],[-111+16*y,596,-278,4],[-111,606,-278,4]],t?P:2606772,c);p.oval(-111,588,-277,9,11,9,P,r,a,.36,St);for(let y=0;y<19;y++){let z=W()-.5;p.sweep([[-111+9*z,581,-276,2.8],[-111+16*z,566,-276,3],[-111+31*z,513+W()*8,-274+W()*6,2]],y%4?13773109:P,5,.8)}}let Ie=new Ht;if(Ie.name="waist",Ie.position.set(.111,.648,-.275),l.add(Ie),!f)p.loft([[776,146,138],[804,209,192],[884,209,194],[919,124,113]],L,s);else for(let h of[0,1]){let y=h?831:776;p.loft([[y,140,135,0,.53],[y+7,192,175,0,.88],[y+24,207,190],[y+55,208,193],[y+77,190,174],[y+84,159,133,0,.64],[y+77,108,99,0,.5]],L,s,{k:gt,wales:104,warp:(z,A)=>{z.y+=(h?1:-1)*(14*le(A)+7*le(2*A))+(h?13:10)*(1-he(A))}})}let Ke=C(b,-103,846,161),Ee=[[598,35,11,179,.78,-94],[605,39,13,179,1,-94],[627,40,13,185,1,-92],[643,41,13,184,1,-93],[685,42,14,178,1,-97],[753,41,14,177,.95,-103],[810,43,17,175,.79,-101],[842,38,14,157,.55,-103]];if(Ke.loft(Ee,L,r,{k:gt,power:.49,wales:20,warp:h=>{h.y+=.15*(h.x+100)}}),f){for(let h of[619,633])Ke.sweep([[-131,h-6,187,2.8],[-102,h,199,3],[-75,h+4,198,3],[-54,h+6,189,2.8]],D,c);if(n)for(let h=0;h<10;h++){let y=-127+h*7.3,z=599+(y+100)*.15;Ke.sweep([[y,z+5,179,3.5],[y,z-11,180,3],[y+W()*6,z-24-W()*6,182,2.2]],L,5,.91,zo)}}for(let h of[1,-1]){let y=h===1?"L":"R",z=At(l,"arm"+y,192*h,785,0),A=At(l,"leg"+y,101*h,445,0);m.push(z),g.push(A);let w=At(l,"boot"+y,101*h);k.push(w);let E=C(z),R=C(A),N=C(w,0,-445),ee=[[-283,41,43,36,.6,68*h],[-264,64,66,32,1,68*h],[-205,70,72,16,1,63*h],[-173,65,66,11,.8,60*h],[-151,76,76,7,1,58*h],[-104,79,80,0,1,49*h],[-76,75,76,0,.84,43*h],[-55,84,83,0,1,38*h],[-8,87,86,0,1,22*h],[23,77,78,0,.92,12*h],[46,50,59,0,.76,1*h],[55,6,6,0,.56]];E.loft(f?ee:[1,4,8,10].map(de=>ee[de]),B,i(22,9,6),{r:t?.95:.74,k:So,wales:68}),E.loft([[-310,48,48,45,.6,69*h],[-301,58,57,42,1,69*h],[-265,61,61,32,1,67*h],[-261,48,46,32,.6,67*h]],H,r,{k:gt,wales:32}),E.loft([[-422,8,6,66,.8,71*h],[-411,35,37,64,.95,71*h],[-383,50,59,64,1,72*h],[-345,53,62,57,1,71*h],[-304,44,46,44,.8,70*h],[-293,15,18,41,.55,68*h]],K,r,{k:gt,wales:32}),f&&E.sweep([[66*h,-320,76,9],[46*h,-337,99,24],[40*h,-362,117,22],[42*h,-381,124,4]],K,r,.94,zo),f&&(E.loft([[-321,46,51,49,.7,70*h],[-318,49,54,48,1,70*h],[-310,48,53,46,1,70*h]],L,r,{k:gt,wales:36}),E.oval(128*h,-376,47,5,17,17,L,r,a)),R.loft([[-289,61,65,-3,.55],[-233,71,73,-5,.83],[-198,71,74,-4,1],[-166,75,76,1],[-114,76,79,6],[-81,78,82,2,.88],[-17,87,92,0,.65],[38,37,46,0,.52]],t?4664642:2308185,i(16,8,6),{k:So,wales:68});let Y=h*8,oe=3155243;if(!f){N.loft([[-445,75,106,37,.6,Y],[-410,89,130,37,1,Y],[-357,83,112,26,1,Y,G],[-238,78,82,-4,.8,0,G]],oe,6,{power:.7});continue}if(N.loft([[-445,.3,.4,37,.46,Y],[-445,67,106,37,.46,Y],[-441,87,129,37,.77,Y],[-420,89,130,37,1,Y],[-416,89,130,37,.77,Y],[-412,89,130,37,1,Y,13075795],[-408,80,122,37,.61,Y]],oe,r,{power:.73}),n){let de=(xe,pe,ye)=>[Y+89*Ao(le(xe),.73),pe,37+130*Ao(he(xe),.73),ye];for(let xe=0;xe<32;xe++){let pe=it*xe/32;Yt(he(pe)+.17)>.18&&N.sweep([de(pe,-440,3),de(pe,-433,5),de(pe,-424,4)],oe,4,.76,rt,1.65,He(le(pe),0,he(pe))),N.sweep([de(pe,-413,1.35),de(pe+.115,-413,1.35)],16765850,4,.85)}}if(N.loft([[-413,83,123,37,.71,Y],[-393,87,128,37,1,Y],[-365,84,122,33,1,Y],[-345,82,105,20,1,Y],[-324,79,84,0],[-265,79,84,-4,.9],[-253,74,79,-4,.53]],t?G:9851433,r,{power:.83,r:.58}),N.loft([[-275,77,83,-5,.71],[-267,85,89,-4],[-238,84,89,-5],[-230,73,78,-5,.71],[-233,60,63,-5,.32],[-243,1,1,-5,.17]],t?M:13871739,r,{k:gt,wales:42}),f){for(let de=0;de<3;de++){let xe=-282-de*23,pe=[80,85,109][de];if(N.sweep([[-44,xe,pe-10,3],[3,xe-6,pe+7,4],[47,xe+1,pe-7,3]],D,c),n)for(let ye of[1,-1])N.oval(46*ye,xe,pe-10,6,6,4,P,8,4,.41,St)}N.sweep([[-18,-295,-86,5],[-15,-248,-98,6],[0,-228,-95,6],[15,-248,-98,6],[18,-295,-86,5]],G,c)}}return v(),{body:l,head:d,arms:m,legs:g,boots:k,eyes:S,scarf:b,waist:Ie}}var Dt=e=>Number.isInteger(e)&&e>=0&&e<=1352,Oo=e=>Number.isInteger(e)&&e>=1e4&&e<=99999,ka=["안녕하세요!","새해 복 많이 받으세요!","고마워요! 새해 복 많이 받으세요!"],$e=e=>Math.atan2(Math.sin(e),Math.cos(e)),Rt=(e,o)=>Math.hypot(e.x-o.x,e.z-o.z);function Zo(e=new Set){let o=crypto.getRandomValues(new Uint32Array(1))[0]%9e4;for(let t=0;t<9e4;t++){let n=1e4+(o+t)%9e4;if(!e.has(n))return n}throw Error("No free number")}var ki=["주홍","다홍","쪽빛","청록","연분홍","옥색","자주","미색"],Ko=["#b40f29","#dc3928","#183971","#00625c","#e38095","#57aaa0","#732054","#ebcf98"],$o=["#ffcf69","#fff7d7","#fa9286","#9ce7d0","#ee4c32","#58b5f5","#872047","#302355"],Xo="福 엽전 학 거북이 모란 매화 연꽃 나비 까치 소나무 해 달 구름 산 물결 석류 여의주 노리개 옥 금종 양".split(" "),kr="떡국 약과 한과 귤 곶감 찻잔 달항아리 연 윷놀이 팽이 제기 복조리 장독대 매화병 연등 복주머니 엽전함 엽전".split(" "),Ci=()=>({silk:0,sky:0,lights:0,marks:[],paths:[],items:[]}),Ca=()=>({...Ci(),lights:6,marks:[[0,128,95,0,7,0],[12,91,84,0,4,0],[12,165,85,0,4,0],[5,104,116,1,2,0],[5,152,116,1,2,0],[20,0,95,0,8,0]],items:[[13,31,89,0,4,1],[5,214,151,0,4,0],[1,203,184,0,3,0],[17,55,185,0,3,0]]}),Cr=[{name:"설중매",id:5,silk:0,sky:1,lights:6,marks:Ca().marks,items:Ca().items},{name:"청운학",id:2,silk:2,sky:0,lights:4,marks:[[2,128,98,1,7,0],[12,93,103,0,3,0],[12,164,80,0,4,0],[10,151,121,0,2,0],[14,126,62,3,4,0],[20,0,95,0,7,0]],items:[[6,39,113,0,4,1],[5,199,158,0,3,0],[2,54,185,0,3,0],[14,219,91,0,3,0]]},{name:"새벽빛",id:10,silk:3,sky:2,lights:5,marks:[[10,128,112,0,6,0],[13,128,79,1,6,0],[12,91,89,3,4,0],[12,165,105,0,4,0],[20,0,95,0,7,0]],items:[[14,36,110,0,4,0],[7,215,99,0,4,2],[3,57,173,0,4,0],[1,199,170,0,3,0]]}],Ti="M-18 -21C-31 -46 -57 -21 -45 -2C-39 8 -23 3 -27 -10C-29 -17 -39 -15 -36 -8M18 -21C31 -46 57 -21 45 -2C39 8 23 3 27 -10C29 -17 39 -15 36 -8M-19 -7Q-20 11 -13 21Q0 40 13 21Q20 11 19 -7M-18 0Q-39 1 -38 15Q-25 17 -17 10M18 0Q39 1 38 15Q25 17 17 10M-16 -7C-28 -8 -26 -23 -17 -23C-17 -32 -5 -36 0 -30C6 -36 17 -32 17 -23C26 -23 28 -8 16 -7Q8 0 0 -6Q-8 0 -16 -7ZM-13 4L-9 6M13 4L9 6M-4 17L0 20L4 17M0 20V24",Jt=Math.PI*2;function zi(e){return()=>(e=Math.imul(1664525,e)+1013904223>>>0)/4294967296}function qt(e,o,t,n,f){e.beginPath(),e.arc(o,t,n,0,Jt),f?(e.fillStyle=f,e.fill()):e.stroke()}var Ta=["M-31 -35L-22 -26M-41 -18H-17Q-21 -6 -43 13M-30 -2V37M-29 -4L-17 9M-9 -34H39M-4 -23H33V-9H-4ZM-8 2H38V34H-8ZM15 3V34M-6 18H37","M-13 -13H13V13H-13ZM0 -42A42 42 0 1 0 .01 -42M0 -34A34 34 0 1 0 .01 -34","M-40 6Q-17 12 0 -11Q27 -38 41 -22L26 -21Q9 -28 13 -3Q8 29 -40 6ZM-4 -3Q-16 -39 -43 -36Q-18 -21 -23 6M-4 -1Q10 -40 22 -40M-13 16L-26 38M-4 15L-17 40","M-31 8Q-28 -32 3 -24Q22 -22 27 6Q-9 23 -31 8ZM-2 -23V13M-28 -3H24M25 0Q42 -19 43 -4Q43 6 27 8M-18 12L-27 24M15 11L24 25",null,null,"M0 20Q-24 0 0 -36Q24 0 0 20ZM0 20Q-28 18 -32 -19Q-14 -15 -10 0M0 20Q28 18 32 -19Q14 -15 10 0M-40 3Q-30 39 0 26Q30 39 40 3","M0 21V-17L-9 -30M0 -17L9 -30M0 0C-58 -79 -56 10 -14 5C-46 36 -12 50 0 9C12 50 46 36 14 5C56 10 58 -79 0 0Z","M-40 37L-16 5Q-4 -37 23 -27L40 -20L23 -17Q27 11 -9 11ZM-19 20L-3 18M-13 -4Q17 -24 0 3","M0 -43L-26 -10H-14L-35 10H-18L-40 28H40L18 10H35L14 -10H26ZM0 28V42",null,"M13 -38A40 40 0 1 0 38 15A32 32 0 0 1 13 -38Z","M-43 14H12Q39 14 39 -3C39 -20 16 -21 16 -6C16 4 29 4 28 -5M17 -15C4 -43 -24 -18 -10 -9Q1 -4 1 -15M-39 4H4M-40 -5Q-32 -23 -21 -12","M-44 23L-12 -29L20 23ZM7 0L21 -19L44 23H20M-25 -7L-12 -1L-1 -8","M-45 4Q-31 -8 -20 4T5 4T30 4L43 0M-41 17Q-29 5 -17 17T7 17T32 17M-35 -8Q-21 -21 -9 -8T16 -8T40 -8","M-9 -20Q-44 -10 -26 20Q0 43 26 20Q44 -10 9 -20L15 -35L0 -29L-15 -35ZM-11 2H-8M8 2H11M-2 16H2","M33 9C32 43 -34 43 -34 8L-28 -21L-18 -8Q0 -24 -5 -40Q30 -21 33 9ZM16 9A16 16 0 1 0 16 10","M0 -42L19 -21L0 0L-19 -21ZM0 0L0 40M-7 6L-14 39M7 6L14 39","M36 0A36 36 0 1 0 36 .01M12 0A12 12 0 1 0 12 .01","M-34 17Q-20 10 -22 -10Q0 -49 22 -10Q20 10 34 17ZM0 -28V-38M-9 24Q0 38 9 24"];function Yo(e,o,t){if(e.save(),e.lineJoin=e.lineCap="round",e.strokeStyle=t,e.lineWidth=o===0?6:4,o===0){e.lineWidth=2.3,qt(e,0,0,53),qt(e,0,0,65),e.lineWidth=1.4,qt(e,0,0,50);for(let n=0;n<32;n++)e.rotate(Jt/32),e.stroke(new Path2D("M-6 -54Q-6 -60 0 -63Q6 -60 6 -54M-3 -54Q-3 -58 0 -60Q3 -58 3 -54")),qt(e,0,-56,1.35,t);e.scale(.8,.86),e.lineWidth=7.65,e.lineJoin="miter",e.lineCap="square"}if(o===20)e.scale(1.15,1.15),e.lineWidth=3.4,e.stroke(new Path2D(Ti));else if(Ta[o])e.stroke(new Path2D(Ta[o]));else if(o===10){qt(e,0,0,22,t),e.fillStyle=t;for(let n=0;n<12;n++)e.rotate(Jt/12),e.fillRect(-2,28,4,11)}else{let n=o===4?9:5;for(let f=0;f<n;f++)e.rotate(Jt/n),e.beginPath(),e.ellipse(0,24,o===4?10:14,17,0,0,Jt),e.stroke(),e.fillStyle=t,e.fillRect(-1,14,2,14);qt(e,0,0,7,t)}e.restore()}function Si(e,o){let t=e.getContext("2d"),n=zi(207),f="#ffd87e";t.setTransform(2,0,0,2,320,326),t.clearRect(-160,-163,320,320);function i(a,l,d,m,g){let k=t.createRadialGradient(a,l,0,a,l,d);return k.addColorStop(0,m),k.addColorStop(1,g),k}function s(a,l,d,m){t.beginPath(),t.arc(a,l,d,0,2*Math.PI),t.fillStyle=m,t.fill()}function r(a,l,d){t.lineCap="round",t.lineWidth=d,t.strokeStyle=l,t.stroke(a)}t.save(),t.scale(1,.13),s(0,916,132,i(0,916,132,"#000e","#0000")),t.restore();let c=new Path2D("M-64 -85Q-92 -121 -81 -133Q-63 -124 -48 -138Q-31 -123 -15 -143Q0 -128 19 -142Q39 -124 58 -136Q70 -128 85 -134Q96 -125 65 -85C113 -45 146 43 91 99Q71 126 0 121Q-85 127 -105 78Q-139 0 -64 -85Z");t.save(),t.clip(c),t.fillStyle=Ko[o.silk],t.fillRect(-160,-160,320,320),t.fillStyle=i(-37,-32,164,"#fff5dd49","#1b000ac9"),t.fillRect(-160,-160,320,320);for(let a=-7;a<=7;a++){let l=a*10,d=t.createLinearGradient(l,-112,l+12,-110);d.addColorStop(0,"#25031399"),d.addColorStop(.55,"#ffeacf47"),d.addColorStop(1,"#45091677"),t.fillStyle=d,t.beginPath(),t.moveTo(l*1.3,-148),t.quadraticCurveTo(l*.7,-88,l*1.8,12-60*n()),t.quadraticCurveTo(l+9,-95,l*1.3+18,-148),t.fill()}for(let a=-165;a<165;a+=1.5)t.fillStyle=a%3?"#fff4d31c":"#29041916",t.fillRect(-150,a,300,.6);for(let[a,l,d,m,g,k]of o.marks){if(Math.abs(l-128)>54)continue;t.save(),t.translate((l-128)*2.12,19-(d-95)*1.6),t.rotate(k*Math.PI/8);let S=2**((g-4)/4)*.85;t.scale(S,S),t.shadowColor="#320512",t.shadowOffsetY=3,t.shadowBlur=4,Yo(t,a,$o[m]),t.restore()}t.restore(),r(c,"#ffc68197",1.3);for(let a of[-1,1]){t.save(),t.scale(a,1);let l=new Path2D("M0 -78Q62 -74 93 -95C142 -128 160 -39 104 -71Q69 -96 0 -78");r(l,"#4b140c",8),r(l,"#bc711c",6),r(l,f,3),t.setLineDash([1,3]),r(l,"#fff9ce",3),t.restore()}s(0,-77,15,"#732e12"),s(0,-78,14,f),s(0,-78,11,i(-4,-84,18,"#fffde8","#075147"))}var Ai=["금색","미색","산호색","민트","다홍","하늘색","자주","남색"];function eo(e){return!Number.isInteger(e)||e<1||e>1352?null:e>=1345?{silk:e-1345,mark:21,tint:0}:{silk:Math.floor((e-1)/168),mark:Math.floor((e-1)/8)%21,tint:(e-1)%8}}function za(e){if(typeof e!="string"||e.length!==8||!/^#h1\.[0-7](?:[0-9a-k][0-7]|l0)z$/.test(e))return 0;let o=Number(e[4]);return e[5]==="l"?1345+o:1+(o*21+parseInt(e[5],36))*8+Number(e[6])}function Sa(e,o){let{silk:t,mark:n,tint:f}=eo(o);return e.width=e.height=640,Si(e,{silk:t,marks:n===21?[]:[[n,128,95,f,7,0]]}),ki[t]+" 비단 · "+(n===21?"자수 없음":Xo[n]+" 자수 하나 · "+Ai[f]+" 실")}var{sin:xt,cos:yt,PI:Di,floor:Jo}=Math,Aa=2*Di,Li=Ko.map(e=>new Pe(e)),Bi=$o.map(e=>new Pe(e)),st=new Pe(16761422),Da=new Pe(3129260),Ii=new Pe(14492731),Pi=new Pe,Lo=new WeakMap;function Fi(){if(typeof document>"u"||typeof Path2D>"u")return null;let e=document.createElement("canvas"),o=128;e.width=7*o,e.height=3*o;let t=e.getContext("2d");if(!t)return null;for(let f=0;f<Xo.length;f++){let i=o/(f===0?164:f===20?144:116);t.setTransform(i,0,0,i,(f%7+.5)*o,(Jo(f/7)+.5)*o),Yo(t,f,"#fff")}let n=new vo(e);return n.flipY=!1,n}function Ui(){let e=new pt({vertexColors:!0});return e.name="PouchSatin",e.onBeforeCompile=o=>{o.vertexShader=`attribute vec4 floss; flat varying vec4 embroidery;
`+o.vertexShader.replace("#include <color_vertex>",`
    vColor=vec4(color.rgb*(color.a<=0.?instanceColor:vec3(1.)),color.a);
    embroidery=floss;`),o.fragmentShader=`flat varying vec4 embroidery;
`+o.fragmentShader.replace("#include <map_fragment>",`
    diffuseColor.rgb=vColor.rgb;
    float raised=0.;
    #ifdef USE_MAP
      vec2 grid=vec2(7.,3.),p=vMapUv;
      vec2 dx=clamp(dFdx(p),-.10,.10)/grid,dy=clamp(dFdy(p),-.10,.10)/grid;
      if(embroidery.w<21. && abs(vColor.a)<.001 && max(abs(p.x),abs(p.y))<.46){
        vec2 cell=vec2(mod(embroidery.w,7.),floor(embroidery.w/7.));
        vec2 st=(cell+.5+p)/grid,d=vec2(.014,.022)/grid;
        float a=textureGrad(map,st,dx,dy).a;
        float under=textureGrad(map,st-d,dx,dy).a;
        float edge=textureGrad(map,st+d,dx,dy).a;
        // Broad satin stitches keep their weight down to the middle cut.
        raised=smoothstep(.018,.56,a);
        vec3 yarn=embroidery.rgb*(1.12+.19*(edge-under))+.048*max(0.,edge-under);
        diffuseColor.rgb=mix(diffuseColor.rgb*(1.-.58*under),yarn,raised);
      }
    #endif`).replace("#include <color_fragment>","").replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(vColor.a>0. ? .345 : .49,.32,raised);").replace("#include <metalnessmap_fragment>","float metalnessFactor=max(0.,vColor.a)+.18*raised;").replace("#include <opaque_fragment>",`
    float rim=1.-saturate(dot(normal,geometryViewDir));
    outgoingLight+=diffuseColor.rgb*(.08+.12*raised+.16*rim*rim);
    #include <opaque_fragment>`)},e}function Ei(e){let o=[],t=[],n=[],f=[],i=e===2;function s(m,g,k,S,b,C){o.push((22-m)*.001,(g-178)*.001,(-46-k)*.001),t.push(S.r*b,S.g*b,S.b*b,C),n.push(m/92,(45-g)/92)}function r(m,g,k){for(let S=0;S<m;S++){let b=o.length/3;for(let C=0;C<g;C++)if(k(S,Aa*C/g),S){let v=b+C,x=b+(C+1)%g;f.push(v-g,x-g,v,v,x-g,x)}}}let c=[[0,.1,.1,.47,0],[1,25,13,.65,1],[5,39,20,.85,1.2],[10,47,24,.95,1],[12,49,25,1,.9,st],[14,50,25,1,.8],[24,55,29,1,.45],[39,56,30,1,.25],[55,54,29,1,.55],[68,49,27,1,1.3],[78,42,24,.97,2.4],[87,32,19,.88,3.1],[93,24,14,.59,1],[94,26,17,.89,0,st],[98,26,17,1,0,st],[100,24,14,.6,1],[110,30,18,.91,3],[120,36,21,1,4.1],[124,38,22,1,4.5,st],[125,35,19,.9,4.4,st],[118,31,16,.47,3],[101,18,9,.2,1],[99,.1,.1,.16,0]],a=i?c:(e?[0,2,6,8,10,12,13,14,15,18,22]:[0,2,7,10,13,18,22]).map(m=>c[m]);r(a.length,i?56:e?12:8,(m,g)=>{let[k,S,b,C,v,x]=a[m],p=yt(g),T=14*g+.83*xt(4*g+.55)+.55*xt(7*g+k*.024)+.018*(k-92)*xt(5*g),L=i?yt(T)-.25*yt(2*T):0,D=v*L,B=i?Math.max(0,(k-100)/25)*(3.7*xt(5*g+.4)+1.6*yt(3*g)+L):0;s((S+D)*xt(g),k+B,(b+D)*p,x||Pi,C*(1+.067*D),x?.48:p>0?0:-1)});function l(m,g=st,k=.44,S=5){let b=m.map(([p,T,L])=>new ue(p,T,L)),C=new ue(1,0,0),v=new ue,x=new ue;r(m.length,S,(p,T)=>{T||(x.subVectors(b[Math.min(p+1,m.length-1)],b[Math.max(0,p-1)]).normalize(),C.addScaledVector(x,-C.dot(x)),C.lengthSq()<.001&&C.set(0,1,0).addScaledVector(x,-x.y),C.normalize(),v.crossVectors(C,x));let L=b[p],D=m[p][3],B=D*xt(T),H=D*yt(T);s(L.x+B*C.x+H*v.x,L.y+B*C.y+H*v.y,L.z+B*C.z+H*v.z,g,.92+.08*yt(2*T),k)})}for(let m of[-1,1])l([[28,178,-56,3],[22,170,-42,3],[10+m*15,143,-26,2.3],[m*24,97,0,2.7]],st,.4,i?5:3);if(i){for(let k of[-1,1])l([[0,95,18,3],[k*23,97,16,2.5],[k*42,106,11,2.7],[k*52,105,10,2.6],[k*56,98,11,2.5],[k*51,92,13,2.6],[k*43,92,14,2.5],[k*25,99,16,2.4],[0,96,20,3]]);l([[0,87,20,1],[0,90,20,7],[0,96,20,9],[0,102,20,7],[0,105,20,1]],st,.55,10),l([[0,89,24,1],[0,92,24,5],[0,96,24,6.7],[0,100,24,5],[0,103,24,1]],Da,.09,10),l([[-43,94,13,2.5],[-53,87,12,2.1],[-60,69,10,2],[-62,54,9,2.3]]),l([[-62,43,9,2],[-62,50,9,6],[-62,57,9,1]],Da,.1,8),l([[-62,38,9,5],[-62,43,9,5.7],[-62,46,9,3]],st,.48,8);let m=20270101,g=()=>(m=Math.imul(m,1664525)+1013904223>>>0)/4294967296;for(let k=0;k<14;k++){let S=Aa*k/14,b=yt(S),C=xt(S);l([[-62+3*b,39,9+3*C,1.7],[-62+5*b,25,9+5*C,1.95],[-65+8*b,1+6*g(),11+6*C,1.2]],k%4?Ii:st,.09,3)}}let d=new ut;return d.setAttribute("position",new Ne(o,3)),d.setAttribute("color",new Ne(t,4)),d.setAttribute("uv",new Ne(n,2)),d.setAttribute("floss",new Qo(new Float32Array(96),4).setUsage(ot)),d.setIndex(f),d.computeVertexNormals(),d.computeBoundingSphere(),d}function Hi(e){let o=new Set,t=[],n=Ui(),f=e.onBeforeRender,i=globalThis.matchMedia?.("(prefers-reduced-motion: reduce)"),s=new nt,r=new yo,c=new dt(new ue,.114),a=0;function l(m){let g=new Tt(Ei(m),n,24);return g.name="복주머니 · "+m,g.receiveShadow=!0,g.frustumCulled=!1,g.instanceMatrix.setUsage(ot),g.instanceColor=new Qo(new Float32Array(72),3).setUsage(ot),g.count=0,e.add(g),g}function d(m,g,k,S){var x;f.call(this,m,g,k,S);let b=m.domElement.height,C=.065*b*k.projectionMatrix.elements[5],v=k.position;r.setFromProjectionMatrix(s.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse));for(let p of t)p&&(p.count=0);for(let p of o){let{root:T,waist:L,own:D,nav:B}=p;if(!T.visible||!T.layers.test(k.layers)){p.lod=-1;continue}if(c.center.set(.03,-.088,-.033).applyMatrix4(L.matrixWorld),!r.intersectsSphere(c)){p.lod=-1;continue}let H=-c.center.applyMatrix4(k.matrixWorldInverse).z;if(H<.5){p.lod=-1;continue}let X=C/H,K=(Z,U)=>X>=Z*(p.lod>=U?.85:1);if(p.lod=D||p.level===2&&K(32,2)?2:K(10,1)?1:K(4,0)?0:-1,p.lod<0||!D&&B&&p.level&&(p.time>=p.check&&(p.clear=B.sight(v.x,v.z,T.position.x-v.x,T.position.z-v.z)===1,p.check=p.time+.22),!p.clear))continue;let G=t[x=p.lod]??(t[x]=l(p.lod));if(G.count>=24)continue;let P=G.count++,V=p.thread;G.setMatrixAt(P,L.matrixWorld),G.setColorAt(P,p.silk),G.geometry.attributes.floss.setXYZW(P,V.r,V.g,V.b,p.lod?p.mark:21)}for(let p of t)p&&(p.visible=p.count>0,p.visible&&(p.instanceMatrix.needsUpdate=p.instanceColor.needsUpdate=p.geometry.attributes.floss.needsUpdate=!0))}return e.onBeforeRender=d,{items:o,motion:i,stamp(m){a+=m,m>0&&a===1&&(n.map=Fi(),n.needsUpdate=!0),a||(n.map?.dispose(),n.map=null,n.needsUpdate=!0)},release(m){if(o.delete(m)&&(m.mark!==21&&this.stamp(-1),!o.size)){e.onBeforeRender===d&&(e.onBeforeRender=f);for(let g of t)g&&(e.remove(g),g.dispose(),g.geometry.dispose());n.dispose(),Lo.delete(e)}}}}function La(e,o,t,n){Lo.has(e)||Lo.set(e,Hi(e));let f=Lo.get(e),i=t.rotation,s=0,r=0,c={root:o,waist:t,own:o===n?.root,nav:n?.nav,mark:21,level:0,lod:0,time:0,check:0,set(a){let l=a-1,d=a>=1345,m=d?21:Jo(l/8)%21;m===21!=(c.mark===21)&&f.stamp(d?-1:1),c.id=a,c.silk=Li[d?a-1345:Jo(l/168)],c.thread=Bi[d?0:l%8],c.mark=m},update(a,l,d,m,g,k){let S=g<=0||g>.15||k-c.time>.25||m>=.85;if(c.time=k,c.level=a,S&&(c.check=0),S||!a||!c.own&&c.lod<1||f.motion?.matches){s=r=0,i.set(0,0,0);return}let b=.087*d*yt(l-.6),C=.14*d*xt(l-.32),v=Math.ceil(g*60),x=g/v,p=i.x,T=i.z;for(let L=0;L<v;L++)s+=(225*(b-p)-25.5*s)*x,r+=(225*(C-T)-25.5*r)*x,p+=s*x,T+=r*x;i.set(p,0,T)},release(){i.set(0,0,0),f.release(c)}};return f.items.add(c),c}var{PI:_e,sin:Le,cos:je,abs:ji,atan:Ba,tan:Ia,hypot:an,exp:to}=Math,{clamp:Lt,smoothstep:lt}=Ye,en=new Map,Bo=new WeakMap;function Pa(e,o){let t=e*3+o;return en.has(t)||en.set(t,Ma(e,o).body),en.get(t)}function Wi(e,o){let t=Pa(e,o).clone(),n=r=>t.getObjectByName(r),f=r=>[n(r+"L"),n(r+"R")],i=n("winter suit"),s=i.skeleton;return i.skeleton=new xo(s.bones.map(r=>n(r.name)),s.boneInverses),t.updateMatrixWorld(!0),{body:t,head:n("head"),eyes:f("eye"),arms:f("arm"),legs:f("leg"),boots:f("boot"),scarf:n("scarf"),waist:n("waist"),suit:i}}var Qi=new ue(0,-1,0),tn=new ue,Fa=4.7,Vi=new ue(0,1,0),Gi=new ue,Ri=new Bn,on=(e,o)=>Ri.setFromUnitVectors(Vi,Gi.set(-e,1,-o).normalize());function qi(e,o,t,n,f=-1,i=0,s=0,r=0,c=0,a=0,l=0){let d=lt(r,0,.67),m=c+.38*Le(_e*Lt(r/.45,0,1)),g=f<0?0:lt(i,0,.31)*(1-lt(i,1.55,2.02))*(1-.68*d);n*=1-d;let k=on(a,l),S=g*(f===0||f===2),b=g*(f===1||f===2)*(.5-.5*je(_e*Math.min(2,i*1.21))),C=Le(t)*(.55+.22*n)*n,v=Le(o*2.74),x=b*.38+n*.065+.14*d+.23*m,p=-je(t-.17)*n,T=(1-n)*Le(1.8*o),L=-.027*p+.007*T;e.body.position.set(.013*p+.007*T+.445*Le(L),.445*(1-je(x)*je(L))+n*(.016*je(2*t)-.012)+.002*v-.093*m,-.445*Le(x)),e.body.rotation.set(x,0,L,"ZXY"),e.head.rotation.set(-.02+.025*v+b*.47+.032*S-.12*d-.09*m,s+.067*Le(1.14*o),.033*je(1.61*o)-.09*S),e.scarf.rotation.set(-.09-.1*n-.045*Le(5.3*o)-.39*d,.04*Le(3.7*o),.052*Le(4.1*o));let D=lt(n,0,.83)*2*_e/Fa,B=Math.max(.07,Math.min(1,ji((o+1.3)%3.9-1.95)*10));for(let H=0;H<2;H++){let X=1-2*H,K=H?S:0;e.eyes[H].scale.y=B;let G=(t/(2*_e)+.68+.5*H)%1,P=lt(G,.36,1),V=Le(_e*Lt((G-.36)/.64,0,1)),Z=(.18+P-G)*D*(1-.6*c)+(X*.128-.036)*d,U=n*(.39*to(-((G-.4)**2)/.024)-.19*je(_e*G)**12)+(.19-X*.31)*d,j=Le(U),$=je(U),M=.084*V**4*n+(.09+.028*X)*d,Q=Math.max(.143*j,-.069*j,.166*j-.004*$,-.092*j-.004*$,.17*j-.005*$,-.096*j-.005*$),W=e.boots[H],_=e.legs[H];W.quaternion.copy(e.body.quaternion).invert();let re=X*.101,J=Z-.044*j;W.position.set(re,Q+M+re*a+J*l,J).sub(e.body.position).applyQuaternion(W.quaternion),W.quaternion.multiply(k),W.rotateX(U),tn.set(0,.174,0).applyQuaternion(W.quaternion).add(W.position).sub(_.position),_.scale.y=tn.length()/.271,_.quaternion.setFromUnitVectors(Qi,tn.normalize()),e.arms[H].rotation.set((X*.82*C-.035)*(1-K)-.42*K-b*.28+X*.51*d+.25*m,.09*X,X*(.075+.022*v+K*(2.06+.36*Le(i*13))+.86*d+.18*m))}}var oo=new Qt(1,1).rotateX(-_e/2);function Ni(){let e=new Uint8Array(16384);for(let t=0;t<64;t++)for(let n=0;n<64;n++){let f=an((n-31.5)/32,(t-31.5)/32);e.set([18,11,25,Math.round(205*(1-lt(f,.16,.98))**1.4)],4*(64*t+n))}let o=new Wt(e,64,64);return o.magFilter=Et,o.needsUpdate=!0,o}var _i=Ni(),nn=new jt({map:_i,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-3}),Ua=nn.clone();Ua.vertexColors=!0;function Oi(){let e=new ut,o=new $t(new Float32Array(36),3),t=new $t(new Float32Array(48).fill(1),4);e.setAttribute("position",o.setUsage(ot)),e.setAttribute("color",t.setUsage(ot)),e.setAttribute("uv",new Ne([...oo.attributes.uv.array,...oo.attributes.uv.array,...oo.attributes.uv.array],2)),e.setIndex([0,2,1,2,3,1,4,6,5,6,7,5,8,10,9,10,11,9]),e.boundingSphere=new dt(new ue,.87);function n(s,r,c,a,l,d){for(let m=0;m<4;m++)o.setXYZ(s+m,r+(m%2-.5)*a,.012,c+(m<2?-.5:.5)*l),t.setW(s+m,d)}let f=new ft(e,Ua),i=new ue;return{mesh:f,update(s,r,c,a){let l=Lt(r,0,1);n(0,0,0,1.04+.16*l,.78+.14*l,.58-.4*l);for(let d=0;d<2;d++){i.copy(s.boots[d].position).applyQuaternion(s.body.quaternion).add(s.body.position);let m=lt(i.y+r-c*i.x-a*i.z,.01,.15);n(4+4*d,i.x,i.z+.037,.35+.08*m,.47+.1*m,.87*(1-m))}o.needsUpdate=t.needsUpdate=!0}}}function rn(e,o,t){let n=new mo,f=Oi(),i=f.mesh,s=new ft(oo,nn.clone()),r=Wi(o,t),c=new ft(oo,nn);c.scale.set(1.04,1,.78),c.position.y=.026,n.name="Winter walker",e.add(n,s),n.add(t?i:c,r.body);let a=t,l=0,d=0,m=-1,g=0,k,S=!1;function b(v){if(!(S||!Dt(v)||v===(k?.id??0))){if(!v){k.release(),k=void 0;return}k??(k=La(e,n,r.waist,Bo.get(e))),k.set(v)}}function C(v){a!==v&&(r.suit.geometry=Pa(o,v).getObjectByName("winter suit").geometry,(a===0||v===0)&&(n.remove(a?i:c),n.add(v?i:c)),a=v)}return{root:n,style:o,detail:C,wear:b,get worn(){return k?.id??0},say(v,x){m=v,g=x},get action(){return m},get level(){return a},hide(){n.visible=s.visible=!1},remove(){S||(b(0),S=!0,Bo.get(e)?.root===n&&Bo.delete(e),e.remove(n,s),i.geometry.dispose(),s.material.dispose(),r.suit.skeleton.dispose())},draw(v,x,p,T,L,D,B,H=0,X=0,K=0,G=0){let P=T>0&&D<1?D/T:0;d+=(Math.min(1,P*.29)-d)*(1-to(-T*14)),l+=Math.min(.85,D)*Fa,L-g>2.02&&(m=-1);let V=Co(v,x),Z=_e/2-p,U=je(Z),j=Le(Z),$=De(v+.5,x)-De(v-.5,x),M=De(v,x+.5)-De(v,x-.5),Q=$*U-M*j,W=$*j+M*U;n.visible=!0,n.position.set(v,V+K,x),n.rotation.y=Z,qi(r,L+H,l,d,m,L-g,X,K,G,Q,W),k?.update(a,l,d,D,T,L);let _=a?i:c;_.position.y=(a?0:.026)-K,_.quaternion.copy(on(Q,W)),a>0&&f.update(r,K,Q,W);let re=B.y-B.x*$-B.z*M;if(s.visible=B.y>.003&&re>.003,s.visible){let J=1/Math.max(.25,re),fe=-B.x*J,se=-B.z*J,ge=v+fe*(.575+K),Me=x+se*(.575+K);s.position.set(ge,V+.023+De(ge,Me)-De(v,x),Me),s.rotation.set(0,Math.atan2(fe,se),0),s.quaternion.premultiply(on($,M)),s.scale.set(.96,1,an(fe,se)*1.15*1.52+.6),s.material.opacity=.61*lt(Math.min(re,B.y),.003,.19)/(1+K*.48)}}}}function Fr(e,o,t){let n=Array.from(document.querySelectorAll("[data-style]")),f=n.map((x,p)=>{let T=rn(e,p,2);return x.onpointerenter=x.onfocus=()=>{T.focus=!0},x.onpointerleave=x.onblur=()=>{T.focus=!1},T.turn=0,T}),i=o.p,s,r=i.yaw,c=!0,a=0,l=i.x,d=i.z,m=!0,g=document.querySelector("#view");function k(x){c=x,m=!0,c||(a=0,s?.hide()),g.querySelector("span").textContent=c?"풍경":"3인칭",g.setAttribute("aria-label",c?"풍경 보기":"3인칭으로 돌아가기")}g.onclick=x=>{s&&k(!c),x?.detail&&g.blur()};function S({heading:x,third:p}){l=i.x,d=i.z,r=$e(Number.isFinite(x)?x:i.yaw),k(p!==!1)}function b(x){if(!s){s=f[x],f[1-x].remove(),f.length=0,Bo.set(e,{root:s.root,nav:o.nav});for(let p of n)p.onpointerenter=p.onfocus=p.onpointerleave=p.onblur=null;o.enable(),document.body.classList.add("inside"),document.querySelector("#pick").hidden=!0}}function C(x,p,T,L){let D=x.aspect,B=lt(1.2-D,0,.73),H=2*Ia(x.fov*_e/360),X=3.82+B*1.32,K=.773-B*.065,G=1.85,P=Math.min(.155,D*.222),V=Ba((K-.5)*H)-Ba(G/X),Z=P*H*(X*je(V)-G*Le(V)),U=t.yaw,j=je(U),$=Le(U),M=t.world?t.x:77.82,Q=t.z;x.position.set(M-X*j,G+(t.world?De(M,Q):0),Q-X*$),x.rotation.set(V,-_e/2-U,0,"YXZ");for(let W=0;W<2;W++){let _=f[W],re=2*W-1;_.turn+=(+!!_.focus-_.turn)*(1-to(-12*T)),_.draw(M-re*Z*$,Q+re*Z*j,U+_e+re*(.17+.06*je(L*1.8+W)+_.turn*.2),T,L,0,p,1.3*W,re*.06),n[W].style.left=`${50+re*P/D*100}%`,n[W].style.top=`${100*K}%`}}function v(x,p,T,L){if(!s){C(x,p,T,L);return}let D=i.x-l,B=i.z-d,H=an(D,B);l=i.x,d=i.z,H>6e-4&&H<.85&&(r+=$e(Math.atan2(B,D)-r)*(1-to(-T*16)));let X=Lt(i.pitch-.185,-1.05,.23),K=je(i.yaw),G=Le(i.yaw),P=x.aspect*Ia(x.fov*_e/360),V=Lt(1.55/P,4.43,6.3)*o.zoom,Z=je(X)*V,U=c?V*o.nav.sight(i.x,i.z,-Z*K,-Z*G):0;a=m?U:Math.min(U,a+(U-a)*(1-to(-T*12))),m=!1;let j=lt(a,1.08,2.68),$=a*j,M=c?X*j+i.pitch*(1-j):i.pitch,Q=1.62+j*(Lt(.345*$,.91,1.59)-1.62),W=o.lift??0,_=o.land??0,re=De(i.x,i.z)+Q+W*(1-.55*j)-.04*_,J=$*je(M),fe=i.x-J*K,se=i.z-J*G,ge=re-$*Le(M),Me=Math.max(De(fe,se)+.39,ge);x.position.set(fe,Me,se),x.rotation.set(Me>ge&&J>0?Math.atan2(re-Me,J):M,-_e/2-i.yaw,0,"YXZ"),$>1.42?s.draw(i.x,i.z,r,T,L,H,p,0,Lt($e(r-i.yaw),-.47,.47)*.72,W,_):s.hide()}return{enter:b,follow:v,toggle:g,restore:S,get home(){return s},get heading(){return $e(r)},get third(){return c},get reach(){return a},get active(){return!!s}}}var{smoothstep:Nt}=Ye;function Hr(e,o,t,n=!1){let f=new ue,i=new Ae(0),s=new Ae(new ue),r={},c=new Ae(new Pe),a=new wo(12637430,8876908,.71),l=new Mo(16759404,3.15);l.target.position.set(18,0,-12),l.castShadow=!0,o.add(l,l.target,a);let d=e.shadowMap;d.enabled=!0,d.type=co,d.autoUpdate=!1;let m=l.shadow;m.mapSize.set(t?1536:3072,t?768:1536),m.bias=-57e-6,m.normalBias=.031,m.radius=1.25,Object.assign(m.camera,{left:-192,right:192,top:49,bottom:-29,near:15,far:850}),m.camera.updateProjectionMatrix(),n&&(l.target.position.set(0,0,0),m.mapSize.setScalar(t?768:1536),Object.assign(m.camera,{left:-38,right:38,top:31,bottom:-31,near:350,far:580}),m.camera.updateProjectionMatrix()),o.fog=new Fn(10982289,.00335);let g=-1/0;function k(S,b,C,v,x){let p=x?.id,T=p?x.x:18,L=p?x.z:-12;!n&&l.target.position.z!==L&&(l.target.position.set(T,p?x.y:0,L),v=!0),f.copy(ma(S,r,x)),i.value=b,s.value.set(S%qo/qo,Math.cos(r.sidereal),Math.sin(r.sidereal));let D=f.y,B=Nt(D,-.18,.048),H=Nt(D,.05,.315),X=Nt(r.apparent,-zt,zt),K=Nt(D,-.005,.068),G=1-Nt(D,-.195,-.063),P=Math.max(0,r.apparent)*180/Math.PI,V=(n?Math.exp(-x.alt/8400):1)/(Math.max(0,D)+.50572*(6.07995+P)**-1.6364),Z=Math.exp(-.064*V),U=B*(1-K);if(c.value.setRGB(1,.966*Math.exp(-.037*V),.949*Math.exp(-.101*V)),l.color.copy(c.value),l.intensity=X*(.34+7.85*Z),e.toneMappingExposure=1.19-.18*B-.29*H+.16*G-.046*X,a.color.setRGB(.31+.251*B-.045*U,.49+.195*B,.947+.045*U),a.groundColor.setRGB(.119+.145*B,.145+.052*B,.25-.077*B),a.intensity=.142+1.05*B+.48*H+.128*G,o.environmentIntensity=.42+.184*B+.097*H,o.fog.color.setRGB(.011+.358*B+.107*H,.022+.278*B+.314*H,.047+.276*B+.469*H),o.fog.density=(.00432-89e-5*B-.00104*H+37e-5*U)*(x?.fog??1),p&&o.fog.color.multiply(x.tint),n){o.fog.density*=.083*(1.1-.27*Math.min(1,x.alt/3600));let $=x.horizon?.spans(r.yaw)??[0,0];for(let M=0;M<$.length;M+=2){if($[M+1]<=5e-4)continue;let Q=Math.max($[M]-r.apparent,r.apparent-$[M+1]);l.intensity*=.085+.915*Nt(Q,-zt,zt)}}l.position.copy(l.target.position).addScaledVector(f,460);let j=(t?1470:640)*(C<.72?3:C<.9?1.6:1);if(v||X>0&&Math.abs(S-g)>j){let $=Math.max(0,D)*(n?12:185);m.camera.top=(n?31:49)+$,m.camera.bottom=-(n?31:29)-$,m.camera.updateProjectionMatrix(),e.shadowMap.needsUpdate=!0,g=S}}return{sun:f,clock:i,skyCycle:s,solarRGB:c,update:k,state:r}}function jr(e,o,t,n,f){let i=new ra(n?64:128,{type:e.extensions.has("EXT_color_buffer_float")?ho:po}),s=new na(.1,10,i),r=new go,c=t.clone();c.material=t.material.clone(),c.material.uniforms=t.material.uniforms,c.material.defines={...t.material.defines,PROBE:1},c.material.toneMapped=!1,r.add(c),f&&(f.material.uniforms.horizon.value=i.texture);let a=-1/0;return function(d,m=!1,g=1){let k=Math.abs(t.material.uniforms.sunlight.value.y)<.12;!m&&Math.abs(d-a)<(k?7500:26e3)*(n?1.8:1)/g||(a=d,s.update(e,r),o.environment=i.texture,e.shadowMap.needsUpdate=!0)}}var Ea=`
 const vec4 deepX=vec4(.234,.372,.478,.303),deepZ=vec4(.12,-.052,.266,-.288);
 const vec4 deepA=vec4(.146,.093,.074,.054),deepP=vec4(1.,3.,5.,.4);
 const vec4 chopX=vec4(.812,1.12,.739,1.64),chopZ=vec4(-.238,.545,.73,.14);
 const vec4 chopA=vec4(.065,.041,.031,.023),chopP=vec4(.4,5.,.9,2.2);
 vec4 oceanPhase(vec2 p,float t,vec4 kx,vec4 kz,vec4 offsets){
  vec4 k=sqrt(kx*kx+kz*kz);
  vec4 cycles=floor(sqrt(9.81*k)*(2400./6.2831853)+.5);
  return kx*p.x+kz*p.y+fract(t/2400.*cycles)*6.2831853+offsets;
 }
 float crest(vec4 amplitude,vec4 s){return dot(amplitude,s+.17*(s*s-.5));}
 float breakers(vec2 p,float t){
  return crest(deepA,sin(oceanPhase(p,t,deepX,deepZ,deepP)))+
         crest(chopA,sin(oceanPhase(p,t,chopX,chopZ,chopP)));
 }
`;var Zi=-2.7;function Ki(){let o=new Uint8ClampedArray(262144),t=new Float32Array(256*256),n=new Float32Array(256*256),f=748913,i=()=>(f=Math.imul(f,1664525)+1013904223>>>0,f/4294967296),s=a=>a*a*(3-2*a);for(let a=4;a<=128;a*=2){let l=Float32Array.from({length:a*a},()=>i()-.5),d=a/256,m=.57**Math.log2(a/4);for(let g=0;g<256;g++){let k=Math.floor(g*d),S=s(g*d-k),b=k*a,C=(k+1)%a*a;for(let v=0;v<256;v++){let x=Math.floor(v*d),p=(x+1)%a,T=s(v*d-x),L=l[b+x]*(1-T)+l[b+p]*T,D=l[C+x]*(1-T)+l[C+p]*T,B=(L+S*(D-L))*m;n[g*256+v]+=B,a>=16&&(t[g*256+v]+=B)}}}let r=Float32Array.from({length:256*2},i);for(let a=0;a<256;a++)for(let l=0;l<256;l++){let d=a*256+l,m=t[a*256+(l+1&255)]-t[a*256+(l-1&255)],g=t[d+256&65535]-t[d-256&65535],k=8,S=8;for(let b=(a>>4)-1;b<=(a>>4)+1;b++)for(let C=(l>>4)-1;C<=(l>>4)+1;C++){let v=2*((b&15)*16+(C&15)),x=C+r[v]-l/16,p=b+r[v+1]-a/16,T=x*x+p*p;S=Math.min(S,Math.max(k,T)),k=Math.min(k,T)}o[4*d]=127.5+1230*m,o[4*d+1]=127.5+1230*g,o[4*d+2]=127.5+160*n[d],o[4*d+3]=330*(Math.sqrt(S)-Math.sqrt(k))}let c=new Wt(new Uint8Array(o.buffer),256,256);return c.wrapS=c.wrapT=fo,c.magFilter=Et,c.minFilter=uo,c.generateMipmaps=!0,c.needsUpdate=!0,c}var Ha=`
    gl_FragColor = vec4(radiance, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    // Interleaved gradient noise, at most half an output code value.
    float grain = fract(52.982 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
    gl_FragColor.rgb += (grain - 0.5) / 255.0;
`,$i=`
  varying vec3 sight;
  void main() {
    sight = position;
    vec4 clip = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.0);
    gl_Position = clip.xyww;
  }
`;function Xi(e){function o(s,r,c){let a=[];for(let l=s;l<r;l+=c)a.push(l);a.push(r);for(let l=c;l<395;l*=1.205)a.unshift(a[0]-l),a.push(a[a.length-1]+l);return a}let t=o(68,163,e?.9:.51),n=o(-91,72,e?1.21:.73),f=new Qt(1,1,t.length-1,n.length-1),i=f.attributes.position;for(let s=0;s<n.length;s++)for(let r=0;r<t.length;r++)i.setXYZ(s*t.length+r,t[r],Zi,n[s]);return f.deleteAttribute("normal"),f.deleteAttribute("uv"),f}var ja=`
 uniform vec3 sunlight;
 // Air columns relative to sea level, plus a fixed world-space weather offset.
 uniform vec4 airColumn;
 uniform float seconds;
 uniform float quality;
 uniform sampler2D field;
 uniform vec3 skyCycle; // UTC day fraction, cos and sin of local sidereal angle
 const float radius=${zt};
 float daylight(){return smoothstep(.05,.315,sunlight.y);}
 float twilight(){return smoothstep(-.185,.018,sunlight.y);}
 float direct(){return smoothstep(-radius,radius,sunlight.y);}
 uniform vec3 solarRGB;
 vec3 beam(){return solarRGB;}
 // Integer shifts of a repeating field close seamlessly at the UTC day
 // boundary. Compute each octave's shift separately, after domain warping.
 vec2 skyDrift(vec2 cycles){return fract(floor(cycles+.5)*skyCycle.x+airColumn.zw);}
 const mat2 wind = mat2(.889,-.458,.458,.889);
 float density(vec2 p){return texture2D(field,p).b;}
 float sq(float x){return x*x;}
 // A low layer of marine mist, direction-dependent in world space. Both
 // hemispheres meet continuously, even if you walk all the way round the pier.
 float vapour(vec3 d){
  vec2 p=d.xz*2.9+vec2(3.1,33.2)*d.y;
  return .63*density(p+skyDrift(vec2(35.,-3.)))+.37*density(p*vec2(2.14,3.3)+skyDrift(vec2(76.,-11.)));
 }
 // The last few arc minutes are dominated by the same irregular sea mist
 // on both sides of the geometric horizon, not by the edge of the grid.
 vec3 inversion(vec3 d,float mist){
  float towards=pow(max(dot(d.xz,sunlight.xz),0.),3.);
  vec3 sunrise=mix(vec3(.158,.155,.208),vec3(.453,.147,.045),towards);
  vec3 noon=mix(vec3(.347,.506,.686),vec3(.625,.716,.79),towards);
  return mix(vec3(.016,.034,.067),mix(sunrise,noon,daylight()),twilight())*(.82+.4*mist);
 }
 vec3 airLight(vec3 d){
  // Finite curved slant path, three broad spectral bands in linear light.
  // The two terms have different scale heights; do not tint the whole sky
  // with the direct beam. A shorter column overhead stays distinctly blue.
  float h=max(d.y,0.),mu=clamp(dot(d,sunlight),-1.,1.),east=sq(max(dot(d.xz,sunlight.xz),0.));
  float air=2./(h+sqrt(h*h+.0035));
  float rayleigh=.75*(1.+mu*mu);
  vec3 molecular=1.-exp(-vec3(.065,.149,.327)*air*airColumn.x);
  float mie=.021*inversesqrt(pow(max(.034,1.64-1.6*mu),3.));
  float aerosol=1.-exp(-.084*air*airColumn.y);
  vec3 scatter=molecular*vec3(.79,1.15,1.57)*(.65+.35*rayleigh);
  vec3 noon=scatter+vec3(.30,.28,.251)*aerosol+solarRGB*(.35+.72*aerosol)*mie;
  float horizon=exp(-(12.2-3.5*east)*h/max(.65,airColumn.x));
  float warm=smoothstep(-.13,.003,sunlight.y);
  vec3 zenith=mix(vec3(.008,.033,.112),vec3(.023,.079,.209),warm)+scatter*vec3(.39,.24,.19);
  vec3 low=mix(vec3(.259,.214,.346),vec3(1.16,.283,.037),east);
  vec3 dawn=mix(zenith,low,horizon);
  // Multiple scattering at the marine boundary and the pink, anti-solar
  // edge of Earth's shadow. These rotate with solar azimuth, not the camera.
  dawn+=vec3(.39,.157,.019)*east*exp(-sq((h-.069)/.088));
  dawn+=vec3(.23,.079,.073)*sq(min(mu,0.))*exp(-sq((h+sunlight.y-.042)/.054));
  dawn+=vec3(.318,.103,.011)*mie+vec3(.121,.044,.013)*east*exp(-sq((h-.142)/.127));
  dawn*=mix(vec3(.22,.39,.8),vec3(1.),warm);
  vec3 dark=mix(vec3(.0035,.008,.023),vec3(.024,.041,.075),exp(-6.4*h));
  return mix(dark,mix(dawn,noon,daylight()),twilight());
 }
`,Yi=`
 ${ja}
 varying vec3 sight;
 // The slant through the cloud layer changes with altitude. Integrate
 // extinction and self-shadow along three to five samples of a sheared bank.
 float cloud(vec2 p, float z){
  vec2 uv=p+vec2(.044,-.029)*z;
  float n=density(uv+skyDrift(vec2(-97.,21.)));
  float wr=density(uv*3.82+.03*z+skyDrift(vec2(-369.,81.)));
  float f=.53*n+.259*wr+.211*density(uv*16.2+vec2(wr*.16,n*.085)+skyDrift(vec2(-1571.,340.)));
  return smoothstep(.481,.626,f-.124*sq(z-.26*(n-wr)));
 }
 // A sparse procedural star field, fixed on a sphere about the polar axis.
 // It turns with sidereal time; it is not intended as a star catalogue.
 uniform float skyLatitude;
 float stars(vec3 d){
  float lat=skyLatitude;
  float m=d.y*cos(lat)+d.z*sin(lat),pole=d.y*sin(lat)-d.z*cos(lat);
  vec3 p=vec3(m*skyCycle.y-d.x*skyCycle.z,m*skyCycle.z+d.x*skyCycle.y,pole)*164.;
  vec3 cell=fract(floor(p)*vec3(.1031,.11369,.13787));
  cell+=dot(cell,cell.yzx+19.19);
  float seed=fract((cell.x+cell.y)*cell.z);
  float width=clamp(length(fwidth(p))*.34,.067,.26);
  vec3 v=fract(p)-.5;
  return smoothstep(.941,1.,seed)*exp(-dot(v,v)/sq(width))*.013/sq(width);
 }
 void main(){
  vec3 d=normalize(sight);
  float h=max(d.y,0.), a=length(d-sunlight);
  float east=max(0.,dot(d.xz,sunlight.xz));
  float mist=vapour(d);
  vec3 radiance=airLight(d);
  float noon=daylight(),light=twilight();
  vec3 gold=beam();
  vec2 p=wind*d.xz;
  vec2 high=p*vec2(.135,.044)/(h+.091);
  high.y+=.15*(density(high*.74+skyDrift(vec2(-27.,6.)))-.5);
  float silk=.64*density(high+skyDrift(vec2(-37.,8.)))+.23*density(high*vec2(2.3,5.1)+skyDrift(vec2(-85.,41.)))+.13*density(high*vec2(4.7,12.5)+skyDrift(vec2(-175.,102.)));
  vec3 ice=mix(vec3(.42,.44,.55),vec3(1.07,.471,.178),east*exp(-2.5*h));
  ice=mix(vec3(.014,.022,.045),mix(ice,vec3(.85,.98,1.2),noon),light);
  radiance=mix(radiance,ice,.53*smoothstep(.485,.752,silk)*smoothstep(.025,.25,h));
  // The projected base approaches a finite tangent at the horizon. A
  // second, higher layer is stretched by a different wind shear above it.
  vec2 uv=p*vec2(.071,.157)/sqrt(.0051+h*h)+vec2(.23,.48);
  uv.y+=.062*(density(uv*.73+skyDrift(vec2(-71.,15.)))-.5);
  float mass=0.,rim=0.,tr=1.,lightLeak=0.;
  vec2 along=wind*sunlight.xz*vec2(.048,.079);
  float alphaScale=mix(3.8,2.05,smoothstep(.01,.46,h));
  #ifdef LIGHTWEIGHT
   const int STEPS=3;
  #else
   const int STEPS=5;
  #endif
  float count=quality<.72?2.:min(float(STEPS),quality<.85?3.:5.);
  for(int i=0;i<STEPS;i++){
   if(float(i)>=count)break;
   float z=(float(i)+.5)*2./count-1.;
   vec2 q=uv+p*z*.023/(h+.21);
   float rho=cloud(q,z);
   float alpha=1.-exp(-rho*alphaScale/count);
   vec2 samplePoint=q+vec2(.044,-.029)*z+skyDrift(vec2(-97.,21.));
   float optical=density(samplePoint+along*.67);
   #ifndef LIGHTWEIGHT
    if(quality>.84)optical=mix(optical,density(samplePoint+along*1.98),.31);
   #endif
   float sunTr=exp(-max(0.,optical-.41)*7.4*(1.-.47*noon)-.74*rho);
   rim+=tr*alpha*sunTr;
   lightLeak+=tr*alpha*(1.-rho)*sunTr;
   mass+=tr*alpha;tr*=1.-alpha;
  }
  vec3 shadow=mix(vec3(.062,.089,.159),vec3(.136,.088,.116),east);
  vec3 fire=mix(vec3(.271,.282,.369),vec3(1.34,.537,.145),east*exp(-2.4*h));
  float masking=smoothstep(.005,.048,h)*mix(.45,1.,smoothstep(.012,.115,a));
  // Wispy, scoured underside. Retain a smaller scale than the integrated
  // density so the brightest fringes are not just blurred cloud outlines.
  shadow=mix(vec3(.006,.014,.031),mix(shadow,vec3(.31,.416,.547),noon),light);
  fire=mix(vec3(.011,.021,.038),mix(fire,vec3(1.19,1.23,1.31),noon),light*light);
  float filaments=density(uv*vec2(29.,53.)+vec2(silk,0.)+skyDrift(vec2(-2542.,1071.)));
  float broken=clamp(.61+.83*filaments,.64,1.37);
  float shaft=(.091+.95*exp(-6.5*a))*lightLeak;
  radiance=mix(radiance,shadow,masking*mass*.95)+masking*broken*(fire*rim+gold*shaft*light);
  radiance+=fire*.048*east*smoothstep(.12,.19,h);
  // A cooler, irregular inversion layer separates the warm gap from the sea.
  float driftMist=density(d.xz*vec2(7.7,10.4)+h*vec2(12.,92.)+skyDrift(vec2(-30.,6.)));
  float bank=1.-smoothstep(-.002,.0045,d.y-.007*(mist+.62*driftMist-.67));
  float fog=smoothstep(.31,.79,mist*.73+.27*driftMist)*exp(-h*54.)*airColumn.y;
  vec3 veil=inversion(d,mist);
  radiance=mix(radiance,veil,fog*.77);
  radiance=mix(radiance,veil*(.66+.29*noon),bank*(.28+.46*mist)*airColumn.y);
  // A veiled solar aureole and a finite photosphere; no screen-space bloom.
  // Forward-peaked sea spray and narrow veiling glare. The solid angle of
  // the actual disc below is unchanged even at very long focal lengths.
  float corona=(.17*exp(-9.6*a)+.67*exp(-37.*a)+2.79*exp(-191.*a))
               *(1.-.58*smoothstep(.016,.075,sunlight.y));
  float transmission=(1.-.68*mass*masking)*(1.-.38*fog);
  float halo=smoothstep(-.036,.031,sunlight.y);
  radiance+=corona*gold*transmission*halo*(1.-.37*noon);
  float humid=smoothstep(-.002+.0026*(mist-.5),.003+.0038*(mist-.5),d.y);
  radiance=mix(veil,radiance,humid);
  // The apparent centre reaches -16 arcmin at first contact. Clip only the
  // hidden portion, not the whole disk, and never brighten the sea at night.
  float aa=max(.00013,.55*fwidth(a));
  float disc=1.-smoothstep(radius-aa,radius+aa,a);
  float above=smoothstep(-.5*fwidth(d.y),.5*fwidth(d.y)+.000001,d.y);
  disc*=above*smoothstep(-radius,-radius+.00024,sunlight.y);
  vec3 core=mix(vec3(9.,2.05,.16),vec3(28.,17.,5.3),smoothstep(0.,.047,sunlight.y));
  float limb=.74+.26*sqrt(max(0.,1.-sq(a/radius)));
  radiance+=mix(core,vec3(30.,29.,25.),noon)*disc*transmission*limb;
  #ifndef PROBE
   if(sunlight.y<-.104)radiance+=vec3(.79,.85,1.)*stars(d)*tr*tr*(1.-smoothstep(-.225,-.104,sunlight.y))*smoothstep(.025,.342,h);
  #endif
  #ifdef PROBE
   radiance=mix(mix(vec3(.005,.009,.019),vec3(.047,.052,.068)+vec3(.074,.052,.029)*east,light),radiance,smoothstep(-.065,.015,d.y));
  #endif
  ${Ha}
 }
`,Ji=`
 ${Ea}
 #if NUM_DIR_LIGHT_SHADOWS > 0 && defined(USE_SHADOWMAP)
  uniform mat4 directionalShadowMatrix[NUM_DIR_LIGHT_SHADOWS];
  varying vec3 waveCoord;
 #endif
 uniform float seconds;
 varying vec3 surface;
 varying vec2 gradient;
 varying float breaking;
 void train(vec2 p,vec4 kx,vec4 kz,vec4 amplitude,vec4 offsets,float skew){
  vec4 k=sqrt(kx*kx+kz*kz);
  // Nearest whole number of dispersion cycles in 40 minutes. The phase
  // stays small on the GPU and wraps without a jump, including after sleep.
  vec4 theta=oceanPhase(p,seconds,kx,kz,offsets);
  vec4 c=cos(theta),s=sin(theta);
  vec4 slope=c*amplitude*(1.+.34*s);
  gradient+=vec2(dot(slope,kx),dot(slope,kz));
  vec4 sideways=skew*c*amplitude/k;
  surface.xz+=vec2(dot(sideways,kx),dot(sideways,kz));
  surface.y+=crest(amplitude,s);
  breaking+=dot(amplitude*k,s);
 }
 void main(){
  surface=position;surface.xz+=modelMatrix[3].xz;gradient=vec2(0.);breaking=0.;vec2 p=surface.xz;
  float D=length(p-cameraPosition.xz);
  float edge=length(max(abs(position.xz-vec2(115.,-9.))-vec2(46.,80.),0.));
  float shelf=1.-smoothstep(11.,93.,edge);
  float g=1.-smoothstep(110.,680.,D);
  train(p,deepX,deepZ,deepA*g,deepP,.69);
  train(p,chopX,chopZ,chopA*shelf,chopP,.54);
  surface.y-=min(.41,D*D*.0000000785);
  #if NUM_DIR_LIGHT_SHADOWS > 0 && defined(USE_SHADOWMAP)
   waveCoord=(directionalShadowMatrix[0]*vec4(surface+vec3(0.,.04,0.),1.)).xyz;
  #endif
  gl_Position=projectionMatrix*viewMatrix*vec4(surface,1.);
 }
`,er=`
 ${ja}
 varying vec3 surface;
 varying vec2 gradient;
 varying float breaking;
 // The shadow map is orthographic and PCF filtered by WebGL. Fade only
 // direct highlights, never the skylight, in a coastal object's penumbra.
 #if NUM_DIR_LIGHT_SHADOWS > 0 && defined(USE_SHADOWMAP) && defined(SHADOWMAP_TYPE_PCF)
  uniform highp sampler2DShadow directionalShadowMap[NUM_DIR_LIGHT_SHADOWS];
  varying vec3 waveCoord;
 #endif
 float exposed(){
  #if NUM_DIR_LIGHT_SHADOWS > 0 && defined(USE_SHADOWMAP) && defined(SHADOWMAP_TYPE_PCF)
   vec3 uv=waveCoord-vec3(0.,0.,.000085);
   float margin=.5-max(abs(uv.x-.5),abs(uv.y-.5));
   float v=texture(directionalShadowMap[0],uv);
   return mix(1.,v,.89*smoothstep(.001,.034,margin));
  #else
   return 1.;
  #endif
 }
 uniform samplerCube horizon;
 uniform sampler2D reflection;
 uniform sampler2D wetRocks;
 uniform float beachEdge;
 uniform mat4 mirrorVP;
 const vec2 hand=vec2(120.77,1.79);
 float mirror(vec2 slope,float D){
  vec4 h=mirrorVP*vec4(surface.x,-2.7,surface.z,1.);
  vec2 p=h.xy/max(.001,h.w)*.5+.5;
  vec2 toward=normalize(surface.xz-cameraPosition.xz);
  vec2 offset=vec2(dot(slope,vec2(-toward.y,toward.x)), -dot(slope,toward))*vec2(.184,.5)*min(1.,36./D);
  vec2 uv=p+offset;
  float area=min(min(uv.x,1.-uv.x),min(uv.y,1.-uv.y));
  return textureLod(reflection,uv,1.25+smoothstep(60.,140.,D)).a*smoothstep(0.,.027,area);
 }
 // Interference fronts reach the rocks at different times. Fast inflow,
 // slower dissipation, and old foam cells advected behind the new front.
 float surf(vec2 p,vec2 slope,float wave,float D){
  if(D>155.)return 0.;
  float t=seconds/2400.;
  float edge=89.-21.*smoothstep(31.,65.,p.y)+20.*smoothstep(38.,51.,-p.y)+.596*max(-51.-p.y,0.);
  float shore=p.x-mix(edge,beachEdge,smoothstep(80.,116.,abs(p.y)));
  float wrist=length(p-hand)-1.28;
  vec2 atlas=(p-vec2(52.,-118.))/vec2(128.,256.);
  float edgeFade=smoothstep(0.,.025,min(min(atlas.x,1.-atlas.x),min(atlas.y,1.-atlas.y)));
  float ledge=2.25-3.*textureLod(wetRocks,atlas,0.).r*edgeFade;
  float pockets=density(p*.08+slope*.12+vec2(96.,5.)*t);
  float ebb=density(p*.155+vec2(-19.,53.)*t);
  float run=.49+.51*sin(6.2831853*fract(642.*t)+1.72*shore+4.*ebb+wave*1.8);
  float wash=(1.-smoothstep(.16,5.3,shore+3.6*(pockets-.5)-1.42*run))*smoothstep(-2.5,-.4,shore);
  float splash=sin(6.2831853*fract(779.*t)+2.4*ledge+3.7*pockets)+wave*2.;
  float rush=smoothstep(-.19,.31,wave+.32*breaking);
  float front=ledge-.28*splash-.63*rush+.63*(ebb-.5)+.36*(pockets-.5);
  float swellWash=smoothstep(-.87,-.055,ledge+.22*run)*(1.-smoothstep(.09,1.37,front));
  wash=max(wash*.69,swellWash);
  float impact=sin(6.2831853*fract(840.*t)+wrist*2.9+3.7*pockets);
  wash=max(wash,1.-smoothstep(.04,1.45,wrist+.34*impact+1.7*(ebb-.5)-wave));
  vec2 flow=p+vec2(pockets,ebb)*.91+slope*.32+vec2(.24,.073)*rush;
  float spray=(1.-smoothstep(.09,.47,abs(front)))*(1.-smoothstep(1.88,2.12,ledge));
  vec2 foam=texture2D(field,flow*vec2(.23,.159)+vec2(88.,12.)*t).ba;
  float bubbles=1.-smoothstep(.015,.275,foam.y);
  float remnant=1.-smoothstep(.04,.21,texture2D(field,flow*.72+vec2(108.,-9.)*t).a);
  float lace=.3*bubbles+.185*remnant+.22*foam.x+.2*pockets+.14*ebb;
  float residue=wash*smoothstep(.33,1.,.47*wash+lace+.22*wave);
  float caps=smoothstep(.17,.303,breaking+.095*(pockets-.5))*smoothstep(.35,.64,ebb);
  float froth=.52*spray*(.48+.52*remnant)*(.36+rush)+residue*(.39+.47*bubbles+.24*remnant);
  return clamp(froth+caps*lace,0.,1.)*(1.-smoothstep(84.,147.,D));
 }
 void main(){
  vec3 delta=surface-cameraPosition;
  float D=length(delta),t=seconds/2400.;
  float noon=daylight(),light=twilight();
  float sunlit=exposed();
  vec3 gold=beam()*direct()*sunlit;
  vec3 ray=delta/D;
  vec2 p=surface.xz,q=wind*p;
  // Mip-filter wind bands with different advection, direction and warp.
  // Gradients in wind coordinates are rotated back to world coordinates.
  float foot=clamp(length(fwidth(p)),0.,6.);
  // Include angular footprint: resolve swell further into a telephoto shot.
  float farMix=smoothstep(92.,294.,D+min(55.,foot*14.));
  vec2 trunk=texture2D(field,q*vec2(.014,.009)+vec2(42.,-4.)*t).rg-.5;
  // A short wave may move almost a whole texel in a phone frame. Integrate
  // the unresolved band as roughness rather than sampling its peaks at 30Hz.
  #ifdef LIGHTWEIGHT
   const float bias=1.25,unresolved=.0048;
  #else
   const float bias=.43,unresolved=.00092;
  #endif
  // Cross-wind wavelets shear the long crests. Varying the transverse
  // wavelength avoids a stack of parallel highlights in the telephoto view.
  vec2 mid=texture2D(field,(q+trunk*.45)*vec2(.058,.047)+vec2(101.,-10.)*t,-.38+bias).rg-.5;
  vec2 shortWave=texture2D(field,(q+trunk.yx*.126)*vec2(.146,.171)+vec2(157.,-15.)*t,-.52+bias).rg-.5;
  vec2 capillary=texture2D(field,(wind*q)*vec2(.34,.47)+vec2(170.,53.)*t,-.44+bias).rg-.5;
  vec2 swell=gradient+trunk*vec2(.165,.103)*wind;
  #ifdef LIGHTWEIGHT
   vec2 ripples=mid*vec2(.246,.183)+shortWave*vec2(.175,.132)+capillary*vec2(.069,.054);
  #else
   vec2 ripples=mid*vec2(.291,.206)+shortWave*vec2(.285,.198)+capillary*vec2(.154,.123);
   ripples+=(texture2D(field,q*vec2(.59,.861)+vec2(284.,-27.)*t,-.36).rg-.5)*vec2(.107,.101);
  #endif
  float gust=.82+.31*density(q*vec2(.017,.035)+vec2(53.,-23.)*t);
  vec2 slope=swell+gust*ripples*wind;
  vec3 n=normalize(vec3(-slope.x,1.,-slope.y)),r=reflect(ray,n);
  float facing=clamp(dot(n,-ray),0.,1.);
  float fresnel=.027+.973*pow(1.-facing,5.);
  float up=smoothstep(-.025,.165,r.y);
  float side=length(normalize(ray.xz)-normalize(sunlight.xz));
  float facingSun=exp(-6.6*side);
  vec3 sea=mix(vec3(.010,.020,.036),vec3(.026,.079,.098),clamp(.41+(surface.y+2.7)+1.4*dot(n,sunlight),0.,1.));
  sea=mix(vec3(.006,.013,.027),sea+vec3(.004,.037,.069)*noon,light);
  // The same procedural sky as the bronze, filtered to suppress sub-pixel
  // solar fireflies. A separate analytic glint handles the solar disc.
  vec3 sky=min(textureCube(horizon,vec3(r.x,abs(r.y)+.052,r.z)).rgb,vec3(2.,1.45,1.37));
  float trough=clamp(.83+2.13*dot(swell,normalize(sunlight.xz))+.64*breaking,.31,1.23);
  float transmission=smoothstep(.02,.265,breaking)*smoothstep(-.04,.33,surface.y+2.7);
  sea+=vec3(.009,.119,.109)*transmission*light*(.5+.5*sunlit);
  vec3 water=mix(sea,sky*(.39+.34*up),(.094+.777*fresnel)*(.11+.89*up))*trough;
  // Broaden the solar BRDF by the unresolved normal variance instead of
  // thresholding single-pixel highlights. Short and broad lobes conserve a
  // continuous field of broken gold through the foreground.
  vec3 err=r-sunlight;
  // Integrate a shutter-width range of facet directions. Clamp the tail
  // at occlusion edges where a quad can span both sides of a crest.
  vec3 footprint=fwidth(r);
  float spread=min(.0038,.081*dot(footprint,footprint));
  float variance=.00056+unresolved+spread+.0016*smoothstep(.024,.39,foot)+.00198*farMix;
  float d2=dot(err,err);
  float points=exp(-d2/variance)*(.0105/variance);
  float streak=exp(-d2/(.0058+.009*farMix))*.51;
  // Unresolved tilted facets still catch light at the foot of a swell.
  // Broadening is governed by footprint and approach, not screen position.
  float nearLobe=smoothstep(.065,.225,-ray.y);
  #ifdef LIGHTWEIGHT
   // A phone frame can span several of the shortest facets. Retain their
   // integrated lobe but form the broken path from slower crosswind detail.
   float flake=dot(mid,vec2(.91,.37))+.24*shortWave.x+.12*trunk.y;
  #else
   float flake=dot(mid,vec2(.89,.35))+.43*shortWave.x+.09*capillary.y;
  #endif
  float facet=smoothstep(.031,.454,flake+.51*dot(swell,normalize(ray.xz)));
  float width=.056+.047*nearLobe+.016*gust;
  float coronaPath=exp(-sq(side/width))*(.011+1.68*facet*(.42+nearLobe));
  water+=gold*(points+streak+coronaPath*(1.-noon))*(.21+.79*sqrt(fresnel))*trough;
  float reflectionWeight=mirror(slope,D);
  water=mix(water,vec3(.011,.012,.016),reflectionWeight*(.49+.37*fresnel)*(1.-.48*facet));
  // The long-way footprint eventually spans many metres per pixel. Use a
  // cylindrical, continuous angular spectrum then, not flat fog-colour bands.
  vec2 band=ray.xz*vec2(5.8,6.7)+vec2(3.8,52.)*ray.y;
  float l=density(band+vec2(7.,41.)*t);
  vec3 fine=texture2D(field,band*vec2(1.76,2.5)+vec2(29.,106.)*t).rgb-.5;
  vec2 chop=texture2D(field,ray.xz*vec2(13.2,17.1)+vec2(7.,32.)*ray.y+vec2(5.,55.)*t,-.64).rg-.5;
  float facets=1.38*chop.x+.86*chop.y+1.29*fine.z+1.51*(l-.5)+1.32*breaking;
  // Perspective bed of unresolved wind fronts, continuous around azimuth.
  facets+=.78*(density(wind*ray.xz*11.+vec2(9.,174.)*ray.y+vec2(9.,67.)*t)-.5);
  float seaGrain=clamp(.81+facets,.15,1.94);
  vec3 offshore=mix(vec3(.039,.058,.091),vec3(.087,.048,.04),facingSun);
  offshore=mix(vec3(.009,.021,.039),mix(offshore,vec3(.057,.143,.231),noon),light);
  offshore+=gold*(1.-noon)*(.052*facingSun+exp(-sq(side/.053))*(.186+1.27*smoothstep(.06,.82,facets)));
  float mist=vapour(ray);
  float haze=clamp(.15+.44*mist+.09*sin(ray.z*74.+l*2.),.12,.65);
  offshore=offshore*seaGrain+mix(vec3(.045,.029,.025),vec3(.044,.084,.097),noon)*haze*light;
  // Extinction on the last stretch is strongest where sea fog is thick.
  // Keep the angular pattern shared across both sides of the horizon.
  float air=1.-exp(-max(0.,D-110.)*(.00052+.0014*mist));
  float edge=min(-.0046,-.0084+.0083*(mist-.5)+.0018*facets);
  float veil=smoothstep(edge,-.00265,ray.y);
  water=mix(water,offshore,farMix);
  water=mix(water,inversion(ray,mist),mix(.59*air,1.,veil));
  float foam=surf(p,slope,surface.y+2.7,D);
  vec3 spume=mix(vec3(.222,.269,.33),vec3(.84,.57,.309),clamp(.29+2.7*dot(n,sunlight),0.,1.));
  spume=mix(vec3(.027,.047,.081),mix(spume,vec3(.74,.829,.902),noon),light);
  spume*=mix(1.,.49+.51*sunlit,direct());
  vec3 radiance=mix(water,spume,foam);
  ${Ha}
 }
`;function Rr(e,o,t,n=new Ae(0),f=null,i=new Ae(new ue(0,1,0)),s=new Ae(new Pe),r=!1){let c=new Ae(t?.78:1),a={seconds:n,quality:c,skyCycle:i,solarRGB:s,airColumn:new Ae(new In(1,1,0,0)),skyLatitude:new Ae(ha.latitude*Ro),sunlight:new Ae(o),field:new Ae(Ki())},l=t?{LIGHTWEIGHT:1}:{},d=new ft(new bo,new Xt({uniforms:a,defines:l,vertexShader:$i,fragmentShader:Yi,side:Mn,depthWrite:!1}));if(r){d.name="Local atmosphere",d.frustumCulled=!1,d.renderOrder=901,e.add(d);let S;return Object.assign((b,C,v)=>{if(n.value=b,c.value=t?Math.min(.78,v):v,S!==C){S=C,a.skyLatitude.value=C.latitude*Ro;let x=Math.max(0,C.alt),p=["sinai","dune45","tatio","cappadocia"].includes(C.slug)?.18:0;a.airColumn.value.set(Math.exp(-x/8400),Math.min(1,.24+.76*Math.exp(-x/1650)+p),C.longitude/69,C.latitude/49)}},{sky:d})}let m={...Xn.clone(sa.lights),...a,beachEdge:new Ae(84),horizon:new Ae(null),wetRocks:new Ae(f),reflection:new Ae(null),mirrorVP:new Ae(new nt)},g=new ft(Xi(t),new Xt({uniforms:m,lights:!0,defines:l,vertexShader:Ji,fragmentShader:er}));return g.receiveShadow=!0,d.name="Dawn sky",g.name="East Sea",d.frustumCulled=g.frustumCulled=!1,g.renderOrder=900,d.renderOrder=901,e.add(d,g),Object.assign((S,b,C=1)=>{n.value=S,c.value=t?Math.min(.78,C):C},{sky:d,sea:g})}var Wa="/v3/coast";function Qa(e,o,t,n,f){let i=Math.hypot(t-e.x,n-e.z),s=o-e.at,r=Math.abs(Math.atan2(Math.sin(f-e.yaw),Math.cos(f-e.yaw)));if(Math.hypot(t-e.px,n-e.pz)>7e-4&&(e.changed=o),e.px=t,e.pz=n,i<=.004&&r<=.016)return!1;let a=i>.004&&o-e.changed>=85,l=r>1.1&&i>.24;return i>=2.84||s>=800||s>=245&&(a||l)}var tr=new Set("homigot seongsan uyuni dune45 haleakala motosu bromo yaki cadillac gornergrat areeiro sinai byron wainui poonhill alishan mesa bryce cappadocia tatio rio".split(" ")),Va="/v3/world/",sn="village.3",Ga=e=>tr.has(e),Ra=e=>typeof e=="string"&&/^[0-9a-f]{16}$/.test(e),qa=(e,o)=>Number.isFinite(e)&&Number.isFinite(o)&&e>=-12&&e<=4&&o>=-14&&o<=14,ln=9e4,Io=750,cn=1500;function ar(){return location.protocol==="file:"||new URLSearchParams(location.search).has("solo")?null:["127.0.0.1","localhost"].includes(location.hostname)?"ws://127.0.0.1:8787":location.origin==="https://arthong1.github.io"?"wss://new-year-village-2-square.banjjak-skdl3965.workers.dev":null}var Bt=()=>document.body.classList.contains("crafting"),Ka=()=>Bt()||["choosing","voyage","reading","inRoom"].some(e=>document.body.classList.contains(e))||document.querySelector?.("dialog[open]"),Uo=5.4,dn=15.5,We=()=>performance.now(),ao=e=>Number.isFinite(e)&&Math.abs(e)<=3.142,Ot=e=>document.getElementById(e),_t=new ue;function $a(e){let o=document.createElement("div"),t=document.createElement("b"),n=document.createElement("span");o.append(n,t),o.hidden=!0,e?t.textContent=e:o.className="self",Ot("labels").append(o);let f=0,i=0,s=0;return{box:o,bubble:n,reset(){o.hidden=!0,n.textContent="",f=i=0},show(r,c){n.textContent=ka[r],f=c+4200,i=0},draw(r,c,a,l,d,m){if(a>=f&&n.textContent&&(n.textContent="",i=0),!l||!e&&a>=f){o.hidden=!0;return}if(_t.set(c.x,m+1.62,c.z).project(r),Math.abs(_t.z)>=1||Math.abs(_t.x)>1||Math.abs(_t.y)>1){o.hidden=!0;return}i||(o.hidden=!1,i=o.offsetWidth*.5+5,s=o.offsetHeight+5);let g=Ye.clamp((1+_t.x)*innerWidth*.5,i,innerWidth-i),k=(1-_t.y)*innerHeight*.5,S=k;for(let x of d)Math.abs(g-x.x)<i+x.half&&S>x.top&&S-s<x.bottom&&(S=x.top);let b=a<f?112:12;if(o.hidden=k-S>b||S-s<5||S>innerHeight-20,o.hidden)return;let C=S-s,v=d.length;for(;v&&d[v-1].top<C;)v--;d.splice(v,0,{x:g,half:i,top:C,bottom:S}),o.style.transform=`translate(${g.toFixed(1)}px,${S.toFixed(1)}px) translate(-50%,-100%)`}}}function Xa(e){if(e==null)return null;let{slug:o,party:t,onStart:n}=e;return!Ga(o)||t!==""&&!Ra(t)?!1:{slug:o,party:t,onStart:typeof n=="function"?n:null}}var Eo=e=>Number.isSafeInteger(e)&&e>0&&e<864e13;function Yr(e,o,t,n,f){let i=o.p,s=Xa(f),r=!1,c=0,a=new Map,l=Ot("online"),d=Ot("name"),m=$a(),g=Ot("reply"),k=Ot("wave"),S=Ot("bow"),b=ar(),C=(u,I)=>Number.isFinite(u)&&Number.isFinite(I)&&(!s||qa(u,I))&&o.nav.valid(u,I),v=null,x=1/0,p=0,T=null,L=0,D=0,B=()=>v===null?Date.now():We()+v;function H(u,I,O){let te=O-I;te>=0&&(te<=x||O-p>6e4)&&(x=te,p=O,v=u-O+te/2)}function X(u){let I=B();!s?.party||!Eo(u)||u<=L||u<=I-ln||u>I+Io+1e3||(L=u,s.onStart?.(u))}function K(){let u=We();return r||!s?.party||!s.onStart||!U||v===null||P?.readyState!==1||!y()||Bt()||P.bufferedAmount>8192||u<D||B()<L-Io+cn?!1:(D=u+cn,Y(["start"]))}let G=1,P,V,Z,U=!1,j,$,M,Q=0,W=900,_,re,J=0,fe=0,se=0,ge=12,Me=0,me=0,Fe=!1,Te=!1,Mt=!1,ct=1/0,Be=0,Ue=0,ke=null,Je=1/0,Re=0,ze=0,Ie=1/0,Ke=()=>Math.max(2e3,Math.min(8e3,se)),Ee=1/0,h,y=()=>!Te&&!document.hidden&&navigator.onLine,z=()=>U&&P?.readyState===1&&Fe,A=()=>z()&&y()&&!Bt();function w(){l.className=U?"live":"",l.textContent=U?s?.party?`동행 ${1+a.size}명`:a.size?`주변 ${a.size}명`:"광장 연결됨":!b||s===!1||We()<me?"혼자 걷기":P?"연결 중":"혼자 걷기 · 재연결 중",d.textContent=_||"·····"}function E(u,I,O=0){u.until=O,u.worn!==I&&(u.worn=I,u.actor.wear(I))}function R(u){let I=a.get(u);if(!I)return;re===u&&(g.hidden=!0);let O=I.until===Ee;E(I,0),I.actor.remove(),I.badge.box.remove(),a.delete(u),O&&P&&de(We())}function N(u){return Array.isArray(u)&&u.length===5&&Oo(u[0])&&(u[1]===0||u[1]===1)&&C(u[2],u[3])&&ao(u[4])}function ee([u,I,O,te,ne]){if(u===_||a.has(u)||a.size>=16)return;let F=rn(e,I,1);s&&F.hide(),a.set(u,{id:u,style:I,x:O,z:te,yaw:ne,to:{x:O,z:te,yaw:ne},actor:F,badge:$a(u),visible:!0,worn:0,until:0,lift:0,landed:-1/0})}function Y(u){if(P?.readyState===1)try{return P.send(JSON.stringify(u)),!0}catch{}return oe(),!1}function oe(u=!1){G=1,se=0,ge=12,Me=0,T=null,x=1/0,c=0;let I=P;P=null,U=Fe=!1,Z=void 0,clearTimeout(h),Ee=Je=Ie=1/0,ke=null,Be=Ue=Re=ze=J=0,re=void 0,g.hidden=!0,I&&(I.onopen=I.onclose=I.onerror=I.onmessage=null,I.close(1e3));for(let O of a.keys())R(O);Q=We()+W*(1+.28*Math.random()),W=Math.min(W*1.9,u?12e4:25e3),_??(_=Zo()),w()}function de(u){if(clearTimeout(h),Ee=Math.min(Je,Ie,ct),u>=Ee)return oe();for(let I of a.values())I.worn&&(u>=I.until?E(I,0):Ee=Math.min(Ee,I.until));Ee<1/0&&(h=setTimeout(()=>de(We()),Math.max(1,Math.ceil(Ee-We()))))}function xe(u,I){return u?Re=I+2e4:(Ie=1/0,ke>0&&(ze=1/0)),ke=u,Je=I+(u?Ke():2e3),Y(["w",u])?(j.ping=I,de(I),!0):!1}function pe(u){return Be&&ke===null&&u>=ze&&(!Ue||u>=Re)&&A()?xe(Be,u):!0}function ye(u){if(u||(c=0),!Dt(u)||!z()||u&&!A())return!1;if(u===Be)return!0;let I=We();return Be=u,Ue||ke>0?(Ue=0,xe(0,I)):pe(I)}function Ce(u,I){u!==ke||I>=Je||(M=I,ke=null,Je=1/0,(u||ze===1/0)&&(ze=I+1e3),u&&Be===u&&(Ue=u,Ie=Re-2e4+45e3),de(I),pe(I))}function qe(u,I,O,te,ne){let F=Math.hypot(I-u.x,O-u.z);F>6||F>1&&o.nav.sight(u.x,u.z,I-u.x,O-u.z)<1?(u.x=I,u.z=O,u.glide=u.lift=0,u.jumped=null,u.landed=-1/0):u.glide=Math.min(800,Math.max(160,ne-(u.received??ne))),u.received=ne,u.to={x:I,z:O,yaw:te}}function et(){if(r||s===!1||!b||P||V==null||!y()||Bt()||We()<me)return;$=We();try{let O=b+(s?Va+s.slug:Wa);P=s?.party?new WebSocket(O+"/friends",[sn,"party."+s.party]):new WebSocket(O)}catch{oe(!0);return}let u=P,I;w(),u.onopen=()=>{if(u!==P)return;if(s?.party&&u.protocol!==sn)return oe(!0);let{x:O,z:te}=i,ne=t.heading;if(!y()||Bt()||!C(O,te)||!ao(ne))return oe();I={x:O,z:te,sent:We()},Y(["hi",V,O,te,ne])},u.onerror=()=>{u===P&&oe(!0)},u.onclose=O=>{u===P&&(O?.code===4012&&(me=We()+1e3*(Math.min(86400,Math.max(1,Number(O.reason)||60))+Math.random()*45)),O?.code===4013&&(W=2e4),oe(!0))},u.onmessage=({data:O})=>{if(u!==P)return;if(!y())return Ct();if(typeof O!="string"||O.length>4096)return oe(!0);let te;try{te=JSON.parse(O)}catch{return oe(!0)}if(!Array.isArray(te))return oe(!0);let[ne,F,ve,be]=te,ie=We(),we=te.length;if(ie>=Ee&&de(ie),u===P)if(ne==="s"){if(U||!I||we!==(s?6:4)||!N(F)||F[1]!==V||!Array.isArray(ve)||ve.length>16||!ve.every(N)||new Set([F[0],...ve.map(Ge=>Ge[0])]).size!==ve.length+1||!Number.isSafeInteger(be)||be<1)return oe(!0);if(s){let[,,,,Ge,q]=te;if(!Eo(Ge)||q!==0&&(!s.party||!Eo(q)||q<=Ge-ln||q>Ge+Io))return oe(!0);H(Ge,I.sent,ie)}U=!0,_=F[0],Z=be,W=900,M=ie;let ae=i.x-I.x,Se=i.z-I.z;i.x=F[2],i.z=F[3],o.nav.move(i,ae,Se),j={x:F[2],z:F[3],px:F[2],pz:F[3],yaw:F[4],changed:ie,at:ie-800,ping:ie,trail:[],sent:ie},ve.forEach(ee),w(),s?.party&&x>250&&(T=ie,Y(["p"])),u===P&&s&&te[5]&&X(te[5])}else if(U){if(ne==="start"&&we===2&&s?.party)X(F);else if(ne==="p"&&we===2&&s&&T!==null&&Eo(F))H(F,T,ie),T=null,M=ie;else if(ne==="pace"&&we===2&&Number.isInteger(F)&&F>=0&&F<=19e3)se=F,Me=ie;else if(ne==="n"&&we===2&&Number.isInteger(F)&&F>=1&&F<=224)G=F,w();else if(ne==="batch"){if(we!==2||!Array.isArray(F)||F.length<2||F.length>32||!F.every(ae=>Array.isArray(ae)&&Oo(ae[1])&&(ae.length===5&&ae[0]==="m"&&C(ae[2],ae[3])&&ao(ae[4])||ae.length===3&&ae[0]==="w"&&Dt(ae[2])))||new Set(F.map(ae=>ae[0]+ae[1])).size!==F.length)return oe();for(let[ae,Se,Ge,q,Pt]of F){let Ft=a.get(Se);Ft&&(ae==="m"?qe(Ft,Ge,q,Pt,ie):z()&&E(Ft,Ge,Ge?ie+45e3:0))}ie+45e3<Ee&&F.some(ae=>ae[0]==="w"&&ae[2])&&de(ie)}else if(ne==="r"){if(we!==3||!Array.isArray(F)||F.length>16||!F.every(N)||new Set([_,...F.map(Se=>Se[0])]).size!==F.length+1||!Number.isInteger(ve)||ve<=F.length||ve>224)return oe();let ae=new Set(F.map(Se=>Se[0]));for(let[Se,Ge]of a)ae.has(Se)?E(Ge,0):R(Se);for(let Se of F)ee(Se),a.get(Se[0]).to={x:Se[2],z:Se[3],yaw:Se[4]};G=ve,w()}else if(ne==="jc"&&we===2&&F===1&&j.jumpCount===void 0)j.jumpCount=o.jumpCount??0,Y(["g",3,1]);else if(ne==="cap"&&we===2)if(F===1){if(Fe=!0,c){let ae=c;c=0,t.home?.worn===ae&&ye(ae)}}else Fe&&oe();else if(ne==="wa"&&z()&&we===2&&Dt(F))Ce(F,ie);else if(ne==="p"&&we===1)M=ie;else if(ne==="c"&&we===3&&C(F,ve))i.x=F,i.z=ve,j.x=F,j.z=ve,j.trail.length=0,j.sent=ie,M=ie;else if(ne==="+"&&we===2&&N(F))ee(F),w();else if(ne==="-"&&we===2&&a.has(F))R(F),w();else if(a.has(F)){let ae=a.get(F);ne==="m"&&we===5&&ao(te[4])&&C(ve,be)?qe(ae,ve,be,te[4],ie):ne==="j"&&we===2&&j.jumpCount!==void 0?(ae.jumped=ie,ae.launch=De(ae.x,ae.z),ae.landed=-1/0):ne==="g"&&we===3&&[0,1,2].includes(ve)&&!Bt()?(ae.actor.say(ve,ie/1e3),ae.badge.show(ve,ie),ve!==2&&(re=F,J=ie+7400,g.textContent=`${F}님께 답인사`,g.hidden=!1)):z()&&Dt(ve)&&(ne==="w"&&we===3||ne==="ws"&&we===4&&ve>0&&Number.isInteger(be)&&be>=1&&be<=45e3/1e3)&&(E(ae,ve,ve?ie+(ne==="ws"?be*1e3:45e3):0),ae.until<Ee&&de(ie))}}else return}}function tt(u,I=0){let O=We();r||V==null||Ka()||O<fe||u===2&&(g.hidden||O>=J)||(fe=O+2050,t.home.say(u,O/1e3),m.show(u,O),U&&(io(O,!0),U&&Y(["g",u,I])),u===2&&(g.hidden=!0))}let kt=()=>tt(0),Zt=()=>tt(1),pn=()=>tt(2,re);k.onclick=kt,S.onclick=Zt,g.onclick=pn;function ni(u){if(!["KeyG","KeyH","KeyV"].includes(u.code)||u.repeat||u.defaultPrevented||u.isComposing||u.keyCode===229||u.metaKey||u.ctrlKey||u.altKey||V==null||document.hidden||Ka())return;let I=u.target??document.activeElement;I?.isContentEditable||I?.closest?.('input,textarea,select,[role="textbox"],[contenteditable],dialog')||(u.code==="KeyG"&&tt(0),u.code==="KeyH"&&tt(1),u.code==="KeyV"&&t.toggle.click())}function Ct(){P&&(z()&&(ke>0||Ue)&&ye(0),P&&oe())}function Ho(){Q=0,V!=null&&!P&&et()}let hn=()=>document.hidden?Ct():Ho(),mn={keydown:ni,pagehide:()=>{Te=!0,Ct()},pageshow:()=>{Te=!1,Ho()},offline:Ct,online:Ho};for(let[u,I]of Object.entries(mn))addEventListener(u,I);document.addEventListener("visibilitychange",hn);function ai(u){if(r)return;let I=Be||c;Ct(),m.reset(),g.hidden=!0,fe=0;let O=Xa(u)??!1;(!O||O.slug!==s?.slug||O.party!==s?.party)&&(L=D=0),s=O,i=o.p,c=s?I:0,W=900,Q=0,w(),et()}function ii(){if(!r){r=!0,Ct(),clearTimeout(h),c=0,s=null;for(let[u,I]of Object.entries(mn))globalThis.removeEventListener?.(u,I);document.removeEventListener?.("visibilitychange",hn);for(let[u,I]of[[k,kt],[S,Zt],[g,pn]])u.onclick===I&&(u.onclick=null,u.disabled=!1);m.box.remove(),t.home?.remove?.()}}function ri(u){r||V!=null||u!==0&&u!==1||(V=u,t.enter(u),(!b||s===!1||!navigator.onLine)&&(_=Zo()),w(),et())}function gn(u){if(r||V==null||!b||s===!1)return;if(!y())return Ct();u>=Ee&&de(u);let I=Bt();if(I!==Mt){if(Mt=I,ct=I?u+3e4:1/0,I){if(U&&io(u,!0),g.hidden=!0,J=0,P&&!U)return oe();Be&&ye(0)}else Q=0;P&&de(u)}if(!I){if(!P&&u>=Q&&et(),P&&u-(U?M:$)>(U?33e3:9200))return oe(!0);U&&se&&!ke&&!I&&Be&&u>=Re&&j.trail.length&&io(u,!0),pe(u)}U&&(u-j.ping>=(se?25e3:14e3)||s?.party&&u-p>6e4&&T===null)&&(j.ping=u,s&&(T=We()),Y(["p"]))}function io(u,I){let{x:O,z:te}=i,ne=t.heading,F=j.trail;if(!ao(ne))return;if(Qa(j,u,O,te,ne)||I&&(Rt(i,j)>.004||Math.abs($e(ne-j.yaw))>.016)){if(!C(O,te))return;let be=+O.toFixed(4),ie=+te.toFixed(4);C(be,ie)||(be=O,ie=te),F.push(be,ie),Object.assign(j,{at:u,x:be,z:ie,yaw:ne})}if(F.length){if(U&&P.bufferedAmount>8192){F.length>=192&&oe(!0);return}if(se){if(ge=Math.min(12,ge+(u-Me)/se),Me=u,!I&&F.length<192&&ge<1&&u-j.sent<19e3)return;ge=Math.max(0,ge-1)}if(!se&&F.length===2)Y(["m",F[0],F[1],+j.yaw.toFixed(4)]);else{let be=se>=14e3&&ge<1?2e4-se+500:500,ie=Ue&&Ue===Be&&ke===null&&u>=ze&&u>=Re-be?Ue:0;ie&&(Re=u+2e4,ke=ie,Je=u+Ke(),de(u)),j.ping=u,Y(["t",F,+j.yaw.toFixed(4),ie])}j.sent=u,F.length=0}}let si=new nt,xn=new yo,yn=new dt(new ue,1.08);function li(u,I,O,te,ne=1){if(r||V==null||(gn(te),Mt))return;U&&io(te,!1),U&&j.jumpCount!==void 0&&o.jumpCount>j.jumpCount&&(j.jumpCount=o.jumpCount,Y(["j"]));let F=te<fe;F!==k.disabled&&(k.disabled=S.disabled=g.disabled=F),!g.hidden&&(te>=J||!a.has(re)||Rt(a.get(re),i)>13)&&(g.hidden=!0);let ve=[],be=u.position;m.draw(u,i,te,t.home.root.visible,ve,De(i.x,i.z)+(o.lift??0));let ie=Math.hypot(i.x-be.x,i.z-be.z),we=Math.cos(i.yaw),ae=Math.sin(i.yaw);a.size&&xn.setFromProjectionMatrix(si.multiplyMatrices(u.projectionMatrix,u.matrixWorldInverse));let Se=Math.max(1,Math.round((n?3:a.size>10?4:6)*ne)),Ge=[...a.values()].sort((q,Pt)=>Rt(q,i)-Rt(Pt,i));for(let q of Ge){let Pt=q.to.x-q.x,Ft=q.to.z-q.z,ro=q.glide>0?Math.min(1,O*1e3/q.glide):1-Math.exp(-15*O),ci=ro*Math.hypot(Pt,Ft);q.glide>0&&(q.glide-=O*1e3),q.x+=Pt*ro,q.z+=Ft*ro,q.yaw+=ro*$e(q.to.yaw-q.yaw);let Ut=Rt(q,be),vn=(q.x-i.x)*we+(q.z-i.z)*ae,fi=(q.z-i.z)*we-(q.x-i.x)*ae,di=vn<.12&&vn>-ie&&Math.abs(fi)<.56,bn=De(q.x,q.z);if(q.jumped!=null){let so=Math.max(0,(te-q.jumped)/1e3),lo=q.launch-bn;if(q.lift=Math.max(0,lo+so*(Uo-dn*so*.5)),so>0&&!q.lift){let pi=Math.sqrt(Math.max(0,Uo*Uo+2*dn*lo));q.landed=Math.min(te,q.jumped+1e3*(Uo+pi)/dn),q.jumped=null}}let ui=Ye.clamp(1-(te-q.landed)/200,0,1),wn=bn+q.lift;yn.center.set(q.x,wn+.78,q.z);let jo=t.third&&!di&&Ut<=(n?52:90)&&Ut>.63&&xn.intersectsSphere(yn);if(jo){let lo=Ut<(q.actor.level?15:13)*ne&&Se-- >0?!n&&Ut<(q.actor.level===2?5.75:5.1)*ne?2:1:0;q.actor.detail(lo),q.actor.draw(q.x,q.z,q.yaw,O,te/1e3,ci,I,q.id%29,0,q.lift,ui)}else q.actor.hide();jo&&Ut<19&&(te-q.checked>220||!q.checked)&&(q.visible=o.nav.sight(be.x,be.z,q.x-be.x,q.z-be.z)===1,q.checked=te),q.badge.draw(u,q,te,jo&&Ut<19&&q.visible,ve,wn)}}return{enter:ri,tick:li,others:a,maintain:gn,publish:ye,now:B,sendStart:K,switchWorld:ai,dispose:ii,get own(){return _},get ready(){return U},get room(){return Z},get population(){return G},get pace(){return se},get canShare(){return A()},get shared(){return Ue},get pending(){return Be!==0&&(!Ue||ke!==null)},get withdrawing(){return ke===0}}}var Ya={AdditiveBlending:kn,Box3:Un,BoxGeometry:bo,BufferAttribute:$t,Camera:Jn,CanvasTexture:vo,CatmullRomCurve3:qn,CircleGeometry:Gn,Color:Pe,CylinderGeometry:Rn,DataTexture:Wt,DataUtils:ia,DepthTexture:Vn,DirectionalLight:Mo,DoubleSide:Kt,EquirectangularReflectionMapping:Tn,Group:mo,HalfFloatType:ho,HemisphereLight:wo,InstancedMesh:Tt,LatheGeometry:_n,LinearFilter:Et,LinearMipmapLinearFilter:uo,Matrix4:nt,Mesh:ft,MeshBasicMaterial:jt,MeshPhysicalMaterial:Yn,MeshStandardMaterial:pt,NoColorSpace:An,NoToneMapping:Cn,Object3D:Ht,OrthographicCamera:oa,PCFShadowMap:co,PerspectiveCamera:ea,Plane:En,PlaneGeometry:Qt,PointLight:ta,RGBAFormat:Sn,Raycaster:aa,RepeatWrapping:fo,RingGeometry:On,SRGBColorSpace:Dn,Scene:go,ShaderMaterial:Xt,SphereGeometry:Zn,SplineCurve:Nn,Sprite:jn,SpriteMaterial:Hn,TorusGeometry:Kn,TubeGeometry:$n,UnsignedByteType:po,UnsignedIntType:zn,Vector2:Ln,Vector3:ue,WebGLRenderTarget:Pn,WebGLRenderer:la,mergeGeometries:ga};var{sin:Ve,cos:Ze,PI:It}=Math,Oe=2*It,{smoothstep:wt}=Ye,un=2.6,Qe=16760400,vt=16774361,Xe=2109515,bt=13776195;function Ja(){let e=[],o=[],t=[],n=new Pe;function f(r,c,a,l,d=1){n.setHex(l),e.push(r,c,a),o.push(n.r*d,n.g*d,n.b*d)}function i(r,c,a){for(let l=0;l<=r;l++)for(let d=0;d<=c;d++){let m=e.length/3;a(l/r,d/c,l,d),l&&d&&t.push(m-c-2,m-1,m,m-c-2,m,m-c-1)}}function s(){let r=new ut;return r.setIndex(t),r.setAttribute("position",new Ne(e,3)),r.setAttribute("color",new Ne(o,3)),r}return{point:f,patch:i,finish:s,tri:t}}function ir({point:e,patch:o},t){let n=new ue,f=new ue,i=new ue,s=new ue;function r(l,d){let m=.136+.081*Ze(5*l);return d.set(m*Ve(2*l),1.87+m*Ze(2*l),.234+.022*Ve(5*l))}o(t?60:100,t?5:8,(l,d,m,g)=>{g||(r(l*Oe,n),r(l*Oe+1e-4,f).sub(n).normalize(),i.set(-f.y,f.x,0).normalize(),s.crossVectors(f,i));let k=.017*Ze(d*Oe),S=.017*Ve(d*Oe);e(n.x+k*i.x+S*s.x,n.y+k*i.y+S*s.y,n.z+S*s.z,Qe,.87+.13*Ze(30*l*Oe))});let c=6473904,a=[[2.28,.011,Qe],[1.91,.011,Qe],[1.9,.029,c],[1.87,.041,c],[1.84,.029,c],[1.83,.011,Qe],[1.64,.011,Qe],[1.62,.039,bt],[1.59,.042,bt],[1.58,.033,Qe],[1.55,.033,Qe],[1.54,.044,bt],[1.29,.069,bt],[1.288,.001,bt]];o(a.length-1,t?10:18,(l,d,m,g)=>{let[k,S,b]=a[m],C=.189+.044*wt(1.85-k,0,.52);e(S*Ze(d*Oe),k,C+S*Ve(d*Oe),b,g%2?.7:1)})}function rr(e,o){let t=20270101,n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,f=Ja(),i=o?7:12,s=o?5:8,r=[];for(let v=-2;v<=2;v++){let x=1.12-.054*Math.abs(v)+.028*n(),p=r.length*.57+.32*n();r.push(p),f.patch(i,s,(T,L,D,B)=>{let H=Ve(Oe*L+.48*p+.54*T),X=D===i-1?Qe:Math.abs(v)===2?9843530:2250854;f.point(.242*v+.232*(L-.5),2.274-T*x,.135+.016*H,X,(B===0||B===s?.55:1)*(.92+.22*H))})}let c=f.tri.length;ir(f,o);let a=f.finish(),l=a.attributes.position;a.computeVertexNormals(),l.setUsage(ot);let d=r.length*(i+1)*(s+1),m=l.array.slice(0,d*3),g=o?18:30,k=new pt({side:Kt,vertexColors:!0,roughness:.53}),S=new Tt(a,k,2);for(let v=0;v<2;v++)S.setMatrixAt(v,new nt().makeTranslation((2*v-1)*1.9,0,0));S.computeBoundingSphere(),S.boundingSphere.radius+=.04,e.add(S);let b,C=!0;return(v,x,p)=>{if(S.visible=v<(S.visible?46:40),!S.visible)return;C=v<(C?24:21),a.setDrawRange(0,C?a.index.count:c);let T=p||!C?null:Math.floor(x*g)/g;if(T===b)return;b=T;let L=0;for(let D of r)for(let B=0;B<=i;B++){let H=B/i,X=T===null?0:.031*H*H*Ve(T*It/2+D-2*H);for(let K=0;K<=s;K++,L++)l.setZ(L,m[3*L+2]+X)}l.clearUpdateRanges(),l.addUpdateRange(0,m.length),l.needsUpdate=!0}}function sr({point:e,patch:o},t){for(let i of[-1,1])o(t?16:28,5,(s,r,c,a)=>{let l=[0,.08,.44,.69,.77,1][a],d=Ve(It*s),m=.145+.045*d-.142*s**4,g=.052+.027*d-.21*s**3-m*l-(c%2?.014:0)*l**3,k=i*(.267*s+.032*d+.011*(1-l)),S=.043*d*Ve(It*l)+.052*s*s,b=a===0?Qe:s>.89||a>3?Xe:a===3?12771307:vt;e(g,k,S,b,c%2||a<2?1:.79)});o(1,1,(i,s)=>e(-.123-.172*i,-.015-.043*i+.009*s,0,s?12771307:Xe));let f=[[-314,-30,1,Xe],[-295,-26,5,Xe],[-148,-8,5,Xe],[-145,-4,12,12771307],[-98,2,24,12771307],[-40,0,42,vt],[20,1,39,vt],[56,5,26,vt],[75,14,15,Xe],[133,34,11,Xe],[174,45,10,Xe],[190,48,22,Xe,bt],[204,50,26,vt,bt],[215,50,22,Xe,bt],[223,50,12,Xe],[226,50,8,Qe],[295,54,1,Qe]];return o(f.length-1,2,(i,s,r,c)=>{let[a,l,d,m,g]=f[r],k=(l+(2*s-1)*d)/1e3;e(a/1e3,k,.75*k,c===2?g??vt:c===0?Xe:m)}),(i,s,r)=>{let c=wt(r,0,1),a=wt(r-.09*s,0,.4),l=9*r-s;i.position.set(.46*s-.36+.25*c,.15-.24*s+.23*(c-.5)+.015*Ve(l),0),i.rotation.set(-1.25*(1-a)-.49*a*Ze(l),0,.22+.055*Ve(l),"ZXY"),i.scale.setScalar(s?1:.78)}}function lr({point:e,patch:o},t){let n=t?8:14;o(n,n,(f,i,s,r)=>{let c=2*i-1,a=Math.sqrt(Ve(It*f)),l=.124*c*a*(.67+.48*f),d=.27*f-.009*f**6*Ze(c*It),m=s===n||r===0||r===n?vt:f<.25?11869522:f<.63?16340611:16754606;e(l,d,.05*(f*f+c*c*a),m,.98-.24*c*c+.04*Ze(6*c*It))});for(let f=-1;f<=1;f++){let i=f*.033,s=f?.068:.094;o(1,1,(r,c)=>e(r*i+.005*(c-.5),s*r,.04,Qe)),o(t?6:10,1,(r,c)=>e(i+.012*c*Ze(Oe*r),s+.012*c*Ve(Oe*r),.046,c?Qe:vt))}return(f,i,s)=>{let r=wt(s-.045*i,0,.45);f.position.set(0,.14*(s-.5),0),f.rotation.set(1.36-1.24*r,0,Oe*i/5+.34*s,"ZXY"),f.scale.setScalar(.3+.72*r)}}function cr({point:e,patch:o},t){let n=t?100:180,f=[9520413,Qe,16776152,Qe,12739863];return o(n,4,(i,s,r,c)=>{let a=Oe*(3*i-1.32*i*i),l=Oe*(3-2.64*i),d=.155-.091*i,m=d*l*Ze(a)-.091*Ve(a),g=.31+.76*i-.055*l*Ve(a),k=(s-.5)*(.026+.009*Ze(3*a))/Math.hypot(m,g);e(d*Ve(a)+k*g,.31*i+.38*i*i-.35+.055*Ze(a)-k*m,.08*Ze(a),f[c])}),(i,s,r,c)=>{let a=Math.floor(n*.68*wt(r,.58,1)),l=Math.ceil(n*(.13+.87*wt(r,0,.8)));c.setDrawRange(a*24,(l-a)*24),i.rotation.z=-.11+.19*r}}function fr(e,o,t){let n=Ja(),f=new Ht,i=(o===2?sr:o===5?lr:cr)(n,t),s=new jt({vertexColors:!0,side:Kt,forceSinglePass:!0,transparent:!0,depthTest:!1,depthWrite:!1,fog:!1,toneMapped:!1}),r=new Tt(n.finish(),s,o===2?2:o===5?5:1);r.name="상생의 손 · "+(o===2?"학":o===5?"매화":"금실"),r.instanceMatrix.setUsage(ot),r.renderOrder=1e3,r.frustumCulled=!1,e.add(r);let c;function a(l,d,m){let g=m?.72:d/un;if(g!==c){for(let b=0;b<r.count;b++)i(f,b,g,r.geometry),f.updateMatrix(),r.setMatrixAt(b,f.matrix);r.instanceMatrix.needsUpdate=!0,c=g}let k=l.projectionMatrix.elements,S=1.5;r.scale.setScalar(S/Math.max(k[0],k[5])),r.quaternion.copy(l.quaternion),r.position.set(0,.235*S/k[5],-S).applyQuaternion(l.quaternion).add(l.position),s.opacity=wt(d,0,.23)*(1-wt(d,2.08,un))}return{mesh:r,draw:a}}function ei(e,o){let t=globalThis.matchMedia?.("(prefers-reduced-motion: reduce)"),n=new Map,f,i,s,r;function c(){s&&(s.mesh.visible=!1),s=null}function a(d,m){c(),!(d!==2&&d!==5&&d!==10)&&(n.has(d)||n.set(d,fr(e,d,o)),s=n.get(d),s.mesh.visible=!0,r=0,s.draw(m,r,t?.matches))}function l(d,m,g){if(f||(f=e.getObjectByName("복주머니 공방")),f){let k=d.position.distanceTo(f.position);!i&&k<40&&(i=rr(f,o)),i&&i(k,g,t?.matches)}s&&(r+=m,r+1e-6>=un?c():s.draw(d,r,t?.matches))}return{tick:l,play:a,stop:c}}var ce=e=>document.getElementById(e),dr="./workshop-9f2e13a5852c.js",ti=["localhost","127.0.0.1"].includes(location.hostname)?`http://${location.hostname}:5186/`:"https://arthong1.github.io/new-year-pouch/",oi="nyv2:walk:1:",ur=()=>Array.from(crypto.getRandomValues(new Uint32Array(3)),e=>e.toString(36)).join("-"),pr=e=>typeof e=="string"&&/^[a-z0-9-]{5,32}$/.test(e);function hr(e,o){if(pr(e))try{let t=JSON.parse(sessionStorage.getItem(oi+e)),n=Date.now()-t.at;return t.schema!==1||t.layout!==1||t.id!==e||!Number.isFinite(n)||n<0||n>18e5||![0,1].includes(t.style)||![t.x,t.z,t.heading,t.pitch,t.yaw,t.zoom,t.wide].every(Number.isFinite)||Math.abs(t.pitch)>1.42||t.zoom<.65||t.zoom>1.85||t.wide<0||t.wide>1||typeof t.third!="boolean"||typeof t.moved!="boolean"||t.wear!==0&&!eo(t.wear)?void 0:{...t,yaw:$e(t.yaw),heading:$e(t.heading),valid:o.valid(t.x,t.z)}}catch{}}function ls(){let e=location.hash;if(!e)return 0;try{history.replaceState(null,"",location.pathname+(location.search==="?solo"?"?solo":""))}catch{return-2}return za(e)||-1}function cs(e){let o=document.createElement("a");o.href=ti,o.rel="noreferrer",o.textContent="새해 복주머니만 열기",e.append(document.createElement("br"),o)}function fs({walker:e,view:o,square:t,renderer:n,scene:f,camera:i,low:s,transfer:r,pause:c,resume:a,getWide:l,setWide:d,world:m=!1}){let{p:g,nav:k}=e,S=n.domElement,b=m?null:ei(f,s),C=ce("giftPanel"),v=ce("studio"),x=ce("loom").attachShadow({mode:"open"}),p=history.state,T=r||m?null:hr(p?.walk,k),L=T?.id||ur(),D=0,B=!1,H=!1,X=0,K=0,G,P,V,Z=0,U,j=0,$,M,Q=0,W,_,re;function J(w){clearTimeout(G),ce("news").textContent=w,G=setTimeout(()=>ce("news").textContent="",4200)}function fe(){if(!o.active||m)return;let w={schema:1,layout:1,id:L,at:Date.now(),x:g.x,z:g.z,yaw:$e(g.yaw),pitch:g.pitch,heading:o.heading,third:o.third,zoom:e.zoom,moved:e.moved,wide:l(),style:o.home.style,wear:D,attached:!0};try{sessionStorage.setItem(oi+L,JSON.stringify(w))}catch{}}function se(w,E=!1){try{return history[E?"pushState":"replaceState"]({walk:L,...w},""),!0}catch{return!1}}function ge(w){D=w,o.home?.wear(w),ce("minePouch").hidden=!w,fe(),t.canShare&&t.publish(w)}function Me(w){o.active||C.open||(t.enter(w),D&&ge(D),T||se({}),fe())}for(let w of document.querySelectorAll("[data-style]"))w.onclick=()=>Me(Number(w.dataset.style));function me(){C.open&&(C.close(),document.body.classList.remove("choosing"),o.active&&!v.open&&e.enable(),V?.isConnected&&V.focus({preventScroll:!0}))}function Fe(w,E,R=0){C.open||(V=document.activeElement,e.disable(),document.body.classList.add("choosing")),ce("giftTitle").textContent=w,ce("giftNote").textContent=E,ce("giftState").textContent="",ce("actions").replaceChildren(),ce("cloth").hidden=!R,R&&(ce("sample").textContent=Sa(ce("ornament"),R)),C.open||C.showModal(),C.scrollTop=0,ce("giftTitle").focus({preventScroll:!0})}function Te(w,E,R,N=!1){let ee=document.createElement("button");return ee.type="button",ee.id=w,ee.textContent=E,ee.classList.toggle("prime",N),ee.onclick=R,ce("actions").append(ee),ee}C.oncancel=w=>{w.preventDefault(),me()};for(let w of[C,v])w.addEventListener("keydown",E=>E.stopPropagation());function Mt(w){Fe("복주머니를 달까요?","달고 있는 동안 주변 사람에게 비단색과 대표 자수·실 색만 보여요. 이름·편지·손그림은 가져오지 않아요.",w),Te("carry","복주머니 달기",()=>{ge(w),me()},!0),Te("skipWear","그냥 걷기",me)}ce("minePouch").onclick=()=>{Fe("내 복주머니","주변 사람에게 이 장식만 보여요. 편지와 이름은 보이지 않아요.",D),Te("detach","복주머니 빼기",()=>{ge(0),me(),J("복주머니를 뺐어요.")},!0),Te("dismiss","계속 걷기",me)};function ct(w,E=!0){let R={id:w.id,slot:w.slot},N=j+(E?1:0);se({editor:R,depth:N},E)&&(j=N),fe()}function Be(){re=document.activeElement,fe(),e.disable(),t.publish(0),document.body.classList.add("crafting"),t.maintain(performance.now()),c(),$=setInterval(()=>t.maintain(performance.now()),1e3);let{toneMapping:w,toneMappingExposure:E,shadowMap:R}=n;W={toneMapping:w,toneMappingExposure:E,shadow:{type:R.type,enabled:R.enabled,autoUpdate:R.autoUpdate}},v.showModal()}function Ue(){if(v.open){Z++,clearInterval($),clearTimeout(M),me();try{U?.dispose()}finally{U=null,document.body.prepend(S),x.replaceChildren(),v.close(),document.body.classList.remove("crafting"),n.setRenderTarget(null),n.resetState(),n.toneMapping=W.toneMapping,n.toneMappingExposure=W.toneMappingExposure,Object.assign(n.shadowMap,W.shadow,{needsUpdate:!0}),j=0,e.enable(),t.maintain(performance.now()),a(),re?.isConnected&&re.focus({preventScroll:!0}),!t.ready&&!location.search.includes("solo")&&J("걷던 자리로 돌아왔어요. 광장에 다시 연결하고 있어요.")}}}function ke(){if(!v.open)return;let w=j;Ue(),w&&w<history.length?history.go(-w):se({})}function Je(){if(!U||x.getElementById("draftWarning")?.hidden)return ke();Fe("작성 중인 편지가 있어요","초안을 저장할 수 없어 나가면 사라질 수 있어요."),Te("continueWriting","계속 쓰기",me,!0),Te("keep","그냥 나가기",ke)}function Re(){U?.back()||(j>1?history.back():ke())}v.oncancel=w=>{w.preventDefault(),Re()};function ze(w){ce("loom").hidden=!0,ce("waiting").hidden=!1,ce("retry").hidden=ce("independent").hidden=!w,ce("progress").textContent=w?"공방이 늦어지고 있어요.":"걷던 자리를 기억했어요. 공방을 여는 중이에요."}async function Ie(w,E,R){v.open||(Be(),E||ct({id:"loading"}));let N=++Z;_=w,clearTimeout(M),ze(!1),M=setTimeout(()=>{Z===N&&!U&&ze(!0)},3e3),ce("retry").onclick=()=>{Q++,Ie(_,E,R)};try{let{mount:ee}=await import(dr+(Q?"?retry="+Q:""));for(;t.withdrawing&&N===Z&&v.open;)await new Promise(requestAnimationFrame);if(N!==Z||!v.open)return;if(clearTimeout(M),ce("waiting").hidden=!0,ce("loom").hidden=!1,U=ee(Ya,x,{renderer:n,initial:E?.id==="loading"?null:E,preset:_,step:ct,back:Re,leave:Je,wear:Y=>{eo(Y)&&(ge(Y),ke())}}),!E&&Number.isInteger(R)){let Y=x.getElementById("simple-0");Y&&(Y.value=String(R),Y.dispatchEvent(new Event("change")))}ct(E?.id==="preview"?E:U.state(),!1)}catch{if(N!==Z)return;clearTimeout(M),x.replaceChildren(),ze(!0),ce("progress").textContent="공방을 열 수 없어요. 다시 시도하거나 독립 제작을 이용해 주세요."}}ce("retryExit").onclick=ke,ce("independent").onclick=()=>location.assign(ti);function Ke(){X=0,b?.stop(),ce("skipWish").hidden=!0}function Ee(){Ke(),me(),Ie()}ce("shop").onclick=ce("nearby").onclick=Ee;function h(){Fe("상생의 손에 소원 빌기","소원 하나를 골라 보세요. 다른 사람에게 전달되지 않아요.");for(let[w,E]of[[2,"건강 · 학"],[5,"행복 · 매화"],[10,"도전 · 금빛"]])Te("wish"+w,E,()=>{me(),H&&(P=w,X=w,K=performance.now()+2700,b.play(w,i),ce("skipWish").hidden=!1,matchMedia("(prefers-reduced-motion:reduce)").matches&&y())});Te("cancelWish","그만두기",me)}function y(){Ke(),Fe("소원을 담았어요.","이 복을 담아 새 편지를 시작해 보세요. 기존 선물과 초안은 그대로예요."),Te("wishGift","이 복으로 새 선물 만들기",()=>{me(),Ie(P)},!0),Te("walkOn","계속 걷기",me)}ce("wish").onclick=h,ce("skipWish").onclick=y,addEventListener("pagehide",fe),addEventListener("popstate",w=>{if(me(),Ke(),!o.active||!w.state?.editor||w.state.walk!==L||!Number.isInteger(w.state.depth)||w.state.depth<=0||w.state.depth>=history.length){Ue();return}j=w.state.depth,U?U.restore(w.state.editor):Ie(0,w.state.editor)}),r>0?Mt(r):r<0?(Fe("장식을 확인하지 못했어요.","그냥 걷거나 원래 선물에서 다시 시도하세요."),Te("ignore",r===-2?"깨끗한 주소로 열기":"그냥 걷기",r===-2?()=>location.replace(location.pathname):me,!0)):T&&(T.valid?Object.assign(g,{x:T.x,z:T.z,yaw:T.yaw,pitch:T.pitch}):J("원래 자리가 막혀 안전한 입장점으로 돌아왔어요."),D=T.attached===!0?T.wear:0,Me(T.style),o.restore(T),e.restore(T),d(T.wide),p.editor&&Number.isInteger(p.depth)&&p.depth>0&&p.depth<history.length&&(j=p.depth,Ie(0,p.editor)));function z(){D&&t.canShare&&t.shared!==D&&!t.pending&&t.publish(D)}function A(w,E,R){if(!o.active)return;let{x:N,z:ee}=g,Y=Math.hypot(N-23.95,ee-42)<(B?3.6:3)&&ee<45&&k.valid(N,ee)&&k.sight(N,ee,23.95-N,44.5-ee)===1;B!==Y&&(B=Y,ce("nearby").hidden=!B);let oe=Math.hypot(N,ee);H=(oe>=6&&oe<(H?10.5:10)||Math.hypot(N-78.8,ee-1.8)<(H?3.5:3))&&k.valid(N,ee),X&&!H?Ke():X&&R>=K&&y(),ce("wish").hidden=!H||!!X,b.tick(i,w,E),z()}return{tick:A,syncWear:z,save:fe,depart(w,E){!m||![0,1].includes(w)||o.active||(D=E&&eo(E)?E:0,Me(w))},make(w){if(Ke(),me(),!Number.isInteger(w)||w<0||w>4)return Ie();Ie([10,5,5,2,2][w],null,[3,0,7,7,2][w])}}}export{vr as a,Fr as b,Hr as c,jr as d,Ea as e,Rr as f,Yr as g,ls as h,cs as i,fs as j};
