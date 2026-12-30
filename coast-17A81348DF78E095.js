/*homigot*/export function build(worldContext){let worldResult;
var ke=L("BoxGeometry");var qe=L("BufferAttribute"),Ue=L("BufferGeometry");var ft=L("CanvasTexture");var ut=L("CatmullRomCurve3");var Me=L("Color");var Qe=L("CylinderGeometry");var ht=L("Data3DTexture");var xt=L("DataTexture");var ve=L("Float32BufferAttribute");var De=L("Group");var gt=L("IcosahedronGeometry");var Ce=L("InstancedMesh");var Mt=L("LOD"),St=L("LatheGeometry");var Oe=L("LinearFilter");var He=L("LinearMipmapLinearFilter");var Se=L("MathUtils");var yt=L("Matrix4");var be=L("Mesh");var ee=L("MeshStandardMaterial");var Ie=L("Object3D");var Be=L("PlaneGeometry");var Ye=L("RedFormat");var Xe=L("RepeatWrapping");var Tt=L("SRGBColorSpace");var bt=L("ShaderMaterial");var Le=L("Uniform");var vt=L("Vector2"),se=L("Vector3"),Rt=L("Vector4");function L(e){return worldContext.T[e]}var Ft={homigot:[-12.55,-6,90,8549482],seongsan:[-13.62,-10,90,4736328],uyuni:[-5,-19.1,-54,13548464],dune45:[-18.98,1,90,12412738],haleakala:[-12.65,6,90,4798776],motosu:[-16.12,-4,90,7432553],bromo:[-15.83,0,71,5325892],yaki:[-10,16.77,172,11301206],cadillac:[-19.63,-7,61,10123381],gornergrat:[-6,-14.27,0,7827313]},Qt={homigot:[-6.39,14.35,181],seongsan:[-13.59,16.78,101],uyuni:[-6.78,31.92,178],dune45:[8.8,-15.25,-90],haleakala:[-12.32,-8.95,89],motosu:[8.01,-11.03,-96],bromo:[-6.48,-12.71,42],yaki:[0,-17.13,0],cadillac:[-15.72,-17.46,87],gornergrat:[8.21,-14.23,0]},Ot={homigot:[3.6,-14.43,-14],seongsan:[-13.15,5.85,74],uyuni:[-16.84,-31.67,-7],dune45:[-19.22,-11.1,80],haleakala:[-9.73,-19.94,41],motosu:[-14.77,7.2,101],bromo:[-18.34,13.33,111],yaki:[-20.57,11.88,140],cadillac:[-23.47,4.14,95],gornergrat:[-6.94,14.23,179]},Ht={homigot:[-6.87,-14.73,7],seongsan:[6,-11.29,-85],uyuni:[-18.56,32.16,174],dune45:[-16.7,-21.38,65],haleakala:[-12.43,16.49,101],motosu:[-12.7,-18.14,17],bromo:[9.63,-14.84,-75],yaki:[0,19.57,165],cadillac:[-26.93,13.72,117],gornergrat:[-16.25,-13.63,26]};function Ct(e,t="tarot"){let i=t===!0||t==="saju",r=t==="astro",s=t==="yi",g=r||s,d=e.site.slug,l=Ft[d][3],[S,o,f]=(s?Ht:r?Ot:i?Qt:Ft)[d],M=f*Math.PI/180,u=Math.sin(M),p=Math.cos(M),h=(v,R)=>({x:S+u*R+p*v,z:o+p*R-u*v}),F=h(0,3.6),a=Math.atan2(-p,-u),c=e.height(S,o)+(e.site.slug==="dune45"?.57:.14);if(i||g){c=e.height(F.x,F.z)+.16;let v=g?1.2:3.4;for(let R=-v;R<v+.05;R+=.4)for(let V=g?0:-5.6;V<.4;V+=.4){let C=h(R,V);c=Math.max(c,e.height(C.x,C.z)+.12)}}return{slug:d,x:S,y:c,z:o,rotation:M,stone:l,at:h,near:(v,R=!1)=>(v.x-S)*u+(v.z-o)*p>0&&Math.abs((v.x-S)*p-(v.z-o)*u)<(R?2.55:2.15)&&Math.hypot(v.x-S,v.z-o)<(R?4.7:4.2),stop:{...F,az:90+a*180/Math.PI,pitch:16,title:(s?"천기정 · 주역":r?"별빛 천문대 · 점성술":i?"운명서재 · 사주팔자":"달빛 타로 살롱")+" · 문을 열어 보세요"}}}var{abs:ye,hypot:ct,round:Ge,min:at,max:Vt}=Math,pe=41.97*Math.tan(.4935-.105)-1.79,$e=pe-77,lt=(e,t)=>t*(44+11*(.5+.5*Math.sin(43*e+t*8.35))),Yt=["tarot","saju","astro","yi"].map(e=>{let{x:t,z:i,rotation:r}=Ct({site:{slug:"homigot"},height:()=>0},e);return{x:t,z:i,s:Math.sin(r),c:Math.cos(r),kind:e}});function Nt(e,t,i){if(e>-21){for(let d of Yt){let l=e-d.x,S=t-d.z,o=ye(l*d.c-S*d.s),f=l*d.s+S*d.c;if(d.kind==="yi"?o*o+(f+3)**2<(3.8+i)**2:o<3.83+i&&f<.57+i&&f>-(d.kind==="astro"?6.65:6.12)-i)return!0}return!1}let r=e+78.8,s=t-pe,g=ye(s);if(r*r+s*s<(4.35+i)**2||(r-41)**2+(s+63)**2<(4.65+i)**2)return!0;if(g>22&&g<34){let d=l=>ye(r-l+16*Vt(0,at(7,Ge((l-r)/16))));if(ye(g-30)<3.39+i&&d(46)<7.39+i||ye(g-24)<.82+i&&d(50)<1.61+i||ye(g-24)<.58+i&&d(54)<.58+i)return!0}if(g>42&&g<57){let d=Vt(0,at(23,Ge((28-r)/6.1)));if((28-d*6.1-r)**2+(lt(d,Math.sign(s))-s)**2<(1.12+i)**2)return!0}return!1}function Xt(e,t,i){let r=e-67.2,s=t-$e;return e>=-22&&r<=0&&ye(s)<(e<24.6?1.77:1.03)-i||r*r+s*s<(3.73-i)**2||(r-24.5)**2+(s-12.3)**2<(5.84-i)**2?!0:r>=0&&r<=24.5&&ye(s*24.5-r*12.3)<(1.03-i)*27.41}function je(e,t,i){return e<-204+i||e>98||t<pe-82+i||t>pe+60-i?!1:e>-21.58-i&&(e>4-i||ye(t)>24.45-i)?Xt(e,t,i):!Nt(e,t,i)}function Ne(e,t){return Number.isFinite(e)&&Number.isFinite(t)&&je(e,t,0)}function kt(e,t){return e>-21&&t<-40?.024:e>-20.7&&ye(t)<25?0:e>-112.3&&ye(t-pe)<22?-.01:-.026}function Kt(e,t,i){let r=Math.ceil(ct(t,i)/.085);if(!(!r||!Number.isFinite(r))){t/=r,i/=r;for(let s=0;s<r;s++){let g=e.x+t,d=e.z+i;if(Ne(g,d)){e.x=g,e.z=d;continue}if(e.x>67&&e.x<92&&e.z<-40){let l=(t*24.5+i*12.3)/751.54;if(Ne(e.x+l*24.5,e.z+l*12.3)){e.x+=l*24.5,e.z+=l*12.3;continue}}Ne(g,e.z)?e.x=g:Ne(e.x,d)&&(e.z=d)}}}function $t(e,t,i,r,s=!1){let g=Math.ceil(ct(i,r)/.09);for(let d=1;d<=g;d++){let l=e+i*d/g,S=t+r*d/g;if(s?Nt(l,S,0):!je(l,S,0))return(d-1)/g}return 1}var Ut={valid:Ne,move:Kt,sight:$t},Pe=[["해맞이광장 · 첫 해",0,0,115.3,1.5],["바다 상생의 손",1.8,10,99.4,1.5],["호미곶등대",-32,-27,344,24],["해상 데크 입구",-24,$e,90,-3],["중간 전망대 · 해안선",67.2,$e,262,2],["끝 전망대 · 동해",91.7,$e+12.3,119,-2],["육지 상생의 손",-62,pe,270,13],["해송 산책길",-108,pe+39,111,0],["국립등대박물관 앞",-138.8,pe-67,0,9],["새천년기념관 앞",-181,pe-11.5,270,14],["남쪽 상가 거리",-64,pe+58,180,10]].map(([e,t,i,r,s])=>({title:e,x:t,z:i,az:r,pitch:s,fov:48})),le=305,Ke=le*146,we=e=>({x:e%le-205,z:Math.floor(e/le)-68}),st=(e,t)=>ct(e.x-t.x,e.z-t.z);function et(e,t,i){let r=Math.ceil(st(e,t)/.14);for(let s=1;s<r;s++){let g=s/r;if(!je(e.x+(t.x-e.x)*g,e.z+(t.z-e.z)*g,at(i,.05*s,.05*(r-s))))return!1}return!0}var _e,it,tt;function eo(e){if(!_e){_e=new Uint8Array(Ke);for(let d=0;d<Ke;d++){let l=we(d);_e[d]=+je(l.x,l.z,.21)}}let t=new Int32Array(Ke),i=new Int32Array(Ke).fill(-1),r=0,s=Ge(e.x)+205+le*(Ge(e.z)+68);for(let d=-2;d<=2;d++)for(let l=-2;l<=2;l++){let S=s+d+le*l;_e[S]&&et(e,we(S),0)&&(t[r++]=S,i[S]=S)}let g=[1,-1,le,-le,le+1,le-1,-le+1,-le-1];for(let d=0;d<r;d++){let l=t[d],S=we(l);for(let o of g){let f=l+o;if(!_e[f]||i[f]!==-1)continue;let M=we(f);je((S.x+M.x)/2,(S.z+M.z)/2,.13)&&(i[f]=l,t[r++]=f)}}tt=i,it={x:e.x,z:e.z}}function pt(e,t){if(!Ne(e.x,e.z)||!Ne(t.x,t.z))return[];if(et(e,t,.2))return[t];(!it||st(it,e)>0)&&eo(e);let i=Ge(t.x)+205+le*(Ge(t.z)+68),r=-1,s=1/0;for(let l=-2;l<=2;l++)for(let S=-2;S<=2;S++){let o=i+l+le*S,f=we(o),M=st(f,t);tt[o]>=0&&M<s&&et(f,t,0)&&(r=o,s=M)}if(r<0)return[];let g=[t];for(;g.push(we(r)),tt[r]!==r;)r=tt[r];let d=[];for(let l=g.length-1;l>=0;){let S=d.at(-1)||e;for(;l>0&&et(S,g[l-1],.18);)l--;d.push(g[l--])}return d}function It(){let e;function t(i,r){i.clear(),e?.remove(),e=document.createElement("dialog"),e.id="homigotTrail",e.setAttribute("aria-label","호미곶 산책"),e.style.cssText="background:#11232cee;color:#fff6e6;border:1px solid #bfac8d;border-radius:18px;width:min(370px,94vw);max-height:86dvh;padding:18px;box-sizing:border-box;overflow:auto;margin:auto;overscroll-behavior:contain",e.innerHTML=`<style>
  #homigotTrail::backdrop{background:#06172066}
  #homigotTrail button{color:inherit;border:1px solid #ffffff24;background:#ffffff0a;display:flex;align-items:center;justify-content:space-between;width:100%;border-radius:10px;gap:8px;min-height:44px;white-space:normal;word-break:keep-all;font:inherit;font-size:14px;padding:7px 12px;margin-top:5px}
  #homigotTrail button:hover,#homigotTrail button:focus-visible{background:#27525b}
  #homigotTrail span{color:#ffcf9a;font-variant-numeric:tabular-nums;flex:none}
  #homigotTrail h3{font-size:12px;color:#9cd6d7;margin:16px 0 6px}
  </style><div style="display:flex;align-items:center;justify-content:space-between"><strong style="font-size:19px">호미곶 산책</strong><button style="width:auto;margin:0">닫기</button></div><div style="font-size:13px;line-height:1.55;margin-top:6px">목적지를 고르면 걸어가요. 직접 움직이면 안내가 멈춰요.</div>`,e.querySelector("button").onclick=()=>e.close();for(let[s,g]of[["등대와 바닷길",[2,3,4,5]],["광장과 해송길",[6,7,8,9,10]],["일출을 보려면",[0,1]]]){let d=document.createElement("h3");d.textContent=s,e.append(d);for(let l of g){let S=Pe[l],o=pt(r,S),f=document.createElement("button"),M=document.createElement("span"),u=o.reduce((p,h,F)=>{let a=o[F-1]||r;return p+Math.hypot(h.x-a.x,h.z-a.z)},0);f.dataset.stop=l,f.textContent=S.title,f.disabled=!o.length,M.textContent=f.disabled?"경로 없음":u<.15?"현재 위치":`${Math.ceil(u)} m`,f.append(M),f.onclick=()=>{e.close(),i.walk(S)},e.append(f)}}document.body.append(e),e.showModal()}return{label:"호미곶 산책",open:t,route:pt,outlook:i=>Pe.slice(2).find(r=>Math.hypot(i.x-r.x,i.z-r.z)<1.3),dispose(){e?.remove()}}}function wt({root:e,low:t},i){let r=[],s=new Ie,g=new Me;function d(h,F,a,c,y,v,R,V){s.position.set(h-78.8,F,a-i),s.scale.set(c,y,v),s.rotation.y=-R,s.updateMatrix(),r.push([s.matrix.clone(),V])}let l=9012865,S=9531481,o=3620160,f=new ee({roughness:.59}),M=new ee({color:S,roughness:.59});function u(h,F,a,c,y){let v=Math.atan2(c-F,a-h),R=Math.cos(v),V=Math.sin(v),C=Math.hypot(a-h,c-F);function A(z,E,D,G,Z,K,ue){d(h+z*R-D*V,E,F+z*V+D*R,G,Z,K,v,ue)}A(C/2,-.16,0,C,.37,y,S);for(let z of[-1,1]){let E=z*(y/2-.12),D=Math.ceil(C/(t?2.9:1.7));A(C/2,-.36,E,C,.23,.18,o);for(let G of t?[1.14]:[.39,.72,1.14])A(C/2,G,E,C,.062,.065,l);for(let G=0;G<=D;G++)A(G*C/D,.57,E,.09,1.15,.09,o),t||A(G*C/D,.068,E,.18,.086,.18,l),G%3===0&&A(G*C/D,1.184,E,.15,.054,.14,14133864);A(C/2,.028,E-z*.2,C,.009,.061,12884834);for(let G=2;G<C;G+=6.2)A(G,-2.55,.76*E,.51,4.55,.51,6512987),A(G,-3.29,.76*E,.53,1.09,.53,o)}}u(58,-77,104,-77,4.7),u(104,-77,142,-77,3.2),u(149.8,-75.1,165,-67.46,3.2);for(let[h,F,a]of[[146,-77,4.35],[170.5,-64.7,6.5]]){let c=t?16:32,y=new be(new Qe(a,a,.52,c),M);y.receiveShadow=!0,y.position.set(h-78.8,-.24,F-i),e.add(y);for(let v=0;v<c;v++){let R=2*Math.PI*v/c,V=h+a*Math.cos(R),C=F+a*Math.sin(R);v%(c/4)===0&&d(h+.65*a*Math.cos(R),-2.5,F+.65*a*Math.sin(R),.85,4.5,.85,R,o);let A=Math.cos(Math.asin(1.6/a)+Math.PI/c);if(!(Math.cos(R-(a>5?3.61:Math.PI))>A||a<5&&Math.cos(R-.47)>A)){d(V,.56,C,.1,1.1,.1,R,o);for(let z of t?[1.14]:[.39,.72,1.14])d(V,z,C,.07,.07,2*a*Math.tan(Math.PI/c)+.01,R,l)}}}let p=new Ce(new ke,f,r.length);r.forEach(([h,F],a)=>{p.setMatrixAt(a,h),p.setColorAt(a,g.setHex(F))}),p.receiveShadow=!0,f.onBeforeCompile=M.onBeforeCompile=h=>{h.uniforms.deckZ={value:i-77},h.fragmentShader=`uniform float deckZ;
`+h.fragmentShader,h.fragmentShader=h.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
    vec3 atPier=cameraPosition-vViewPosition*mat3(viewMatrix);
    vec2 board=atPier.xz+vec2(-67.2,deckZ);
    if(board.x>4.)board=mat2(.8936,-.4488,.4488,.8936)*board;
    float plank=board.x/.192;
    float blur=fwidth(plank);
    if(abs(atPier.y-.023)<.004){
     float id=floor(plank);
     float split=abs(fract(plank+.5)-.5)*.192;
     float edge=1.-smoothstep(.002,.008,split);
     float line=plank*49.+1.5*sin(board.y*2.+id)+.63*sin(board.y*6.+id);
     float grain=.057*sin(line)+.024*sin(line*3.7);
     float closeUp=1.-smoothstep(.018,.21,blur);
     float variation=fract(sin(id*1.37)*322.1)-.5;
     diffuseColor.rgb*=1.+.19*variation+closeUp*(grain-.68*edge);
     roughnessFactor=.66+.16*edge+grain;
    }
    float splash=1.-smoothstep(-3.5,-2.64,atPier.y+.079*sin(dot(atPier.xz,vec2(9.,16.))));
    diffuseColor.rgb*=mix(vec3(1.),vec3(.34,.45,.38),splash);
    roughnessFactor=mix(roughnessFactor,.23,splash);`)},p.name="북쪽 해상 전망 데크",e.add(p)}var{cos:de,sin:me,PI:O}=Math,ot=2*O,W=15657697,ae=3226174,Q=11977155,Ee=4282725,Fe=8551283;function Gt({root:e,low:t,stone:i},r){let s=new De;s.position.set(-78.8,0,-r),s.name="호미곶 해맞이광장",e.add(s);let g=645627492,d=()=>(g=Math.imul(g,1664525)+1013904223>>>0)/4294967296,l=new ee({roughness:.77}),S=new ee({vertexColors:!0,roughness:.61}),o=new ee({color:16768941,emissive:16759396,emissiveIntensity:1.7}),f=new ke,M=new Ie,u=new Me,p=[],h=[],F=[];function a(n,m,x,T,b,N,w,k,U=0,_=0){M.position.set(m,x,T),M.scale.set(b,N,w),M.rotation.set(_,U,0,"YXZ"),M.updateMatrix(),n.push([M.matrix.clone(),k])}let c=(...n)=>a(p,...n);function y(n,m,x=f,T=l){if(!m.length)return;let b=new Ce(x,T,m.length);m.forEach(([N,w],k)=>{b.setMatrixAt(k,N),b.setColorAt(k,u.set(w))}),b.name=n,b.receiveShadow=!0,b.castShadow=T===l,s.add(b),m.length=0}let v=[],R=[],V=[],C=[];function A(n,m,x,T,b){let N=v.length/3;for(let w of[n,m,x,T])v.push(...w),V.push(w[0],w[2]),u.set(b).toArray(R,R.length);C.push(N,N+1,N+2,N,N+2,N+3)}function z(n,m=S){if(v.length){let x=new Ue;for(let[b,N,w]of[["position",v,3],["color",R,3],["uv",V,2]])x.setAttribute(b,new ve(N,w)),N.length=0;x.setIndex(C),C.length=0,x.computeVertexNormals();let T=new be(x,m);T.name=n,T.receiveShadow=!0,T.castShadow=m===S,s.add(T)}y(n,p)}function E(n,m,x,T,b,N,w=1){let k=(U,_,ne)=>[n+me((U-.5)*ot/x)*ne/de(O/x),_,m+de((U-.5)*ot/x)*ne*w/de(O/x)];for(let[U,_,ne]of N){for(let J=0;J<x;J++)A(k(J,T,b),k(J+1,T,b),k(J+1,U,_),k(J,U,_),ne);T=U,b=_}}c(-80,-2.026,-12,277,4,272,6907743);for(let n of[-1,1]){let m=r+n*73,x=(T,b)=>c(58.09,.09,(T+b)/2,.78,.22,b-T,Fe);n<0?(x(m-48,-79.35),x(-74.65,m+48)):x(m-48,m+48);for(let T=0;T<32;T++)c(58.24,-1.85,m+T*3-46.5,.76,3.65,2.96,T%3?8486263:7499369)}let D=i(16777215,.83);D.normalScale.set(.39,.39),D.onBeforeCompile=n=>{n.fragmentShader=n.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
    vec2 metres=vMapUv/.83;
    float worn=texture2D(map,vMapUv*.115).g;
    float foot=1.-smoothstep(3.8,4.47,length(metres));
    // Running bond, measured in metres. Filter both the recessed joint and
    // the pale cut edge as they approach subpixel size at grazing angles.
    vec2 block=metres/vec2(1.46,.87);
    vec2 aa=fwidth(block);
    block.x+=.5*mod(floor(block.y),2.);
    vec2 edge=(.5-abs(fract(block)-.5))*vec2(1.46,.87);
    float gap=min(edge.x,edge.y);
    float clarity=1.-smoothstep(.012,.095,max(aa.x,aa.y));
    float joint=1.-smoothstep(.003,.012,gap);
    float lip=1.-smoothstep(.012,.027,gap);
    vec3 hashStone=fract(floor(block).xyx*vec3(.1031,.103,.0973));
    hashStone+=dot(hashStone,hashStone.yzx+33.33);
    float tone=fract((hashStone.x+hashStone.y)*hashStone.z)-.5;
    diffuseColor.rgb*=vec3(1.12,1.033,.957)*(.91+.23*worn)*(1.-.47*foot)
      *(1.+tone*.16+clarity*(.105*lip-.58*joint));`)};function G(n,m,x,T,b,N,w){let k=.5*b/Math.hypot(x-n,T-m),U=(m-T)*k,_=(x-n)*k;A([n-U,N,m-_],[n+U,N,m+_],[x+U,N,T+_],[x-U,N,T-_],w)}G(-131,-11,58.49,-11,154,-.014,9866883),G(-33.5,0,58.49,0,44,-.009,11708574);let Z=13673317,K=5398886,ue=13089707;function q(n,m,x,T,b,N){let w=Math.hypot(x-n,T-m),k=(x-n)/w,U=(T-m)/w;G(n,m,x,T,b,N,ue);for(let _ of[-1,1]){let ne=(J,Te,Je,We)=>G(n-U*J,m+k*J,x-U*J,T+k*J,Te,N+Je,We);ne(_*(b/2-.18),.36,.002,K),ne(_*(b/2-.51),.072,.003,Z);for(let J=2;J<w-.5;J+=t?6:3){let Te=_*(b/2-.18),Je=n+k*J-U*Te,We=m+U*J+k*Te;G(Je,We,Je+k*.29,We+U*.29,.23,N+.004,Z)}}}q(-131,-11.5,-16,-11.5,7,-.006),q(-68,-87,-68,64,5.6,.001),q(55.8,-77,55.8,62,3,.001);for(let n of[-38,38])q(-120,n,55,n,5,-.006);q(-68,-77,58,-77,4.7,.009),q(-120,58,56,58,4.4,.009),q(-60,-88,-60,-77,5,.001),q(41,-77,41,-67,4.2,.001),q(41,-59,41,-38,4.2,.001);for(let n of[-21,-19,-5,5,18,20])G(-33.5,n,54.5,n,.36,.003,Fe);for(let n=-2;n<5;n++)G(n*12,-22,n*12,22,.81,.009,13023400);for(let n of[8,8.38,12.5,13.3,18])E(0,0,t?64:112,.016,n+(n===13.3?.68:.18),[[.016,n,10977121]]);for(let[n,m,x]of[[-68,-11.5,3.6],[-116,-11.5,3.1],[-60,-77,3.4],[41,-63,7.1],[41,-77,2.3],[-68,58,2.5],[41,38,2.3]]){let T=t?32:64;E(n,m,T,.018,x,[[.018,x-.33,K],[.018,x-.41,Z]]);for(let b=0;b<16;b++){let N=b*O/8,w=de(N),k=me(N),U=x*(b%4===0?.78:b%2===0?.6:.49);G(n+.34*x*w,m+.34*x*k,n+U*w,m+U*k,b%4===0?.24:.11,.017,b%4===0?Z:K)}E(n,m,T,.018,.31*x,[[.018,.24*x,Z],[.018,.12*x,K]])}z("화강석 띠와 동심원",D);let ie=new be(new Qe(3.4,3.86,.74,42),new ee({color:6510154,roughness:.69}));ie.name="육지 상생의 손 · 받침",ie.position.y=.37,ie.castShadow=ie.receiveShadow=!0,s.add(ie);let he=n=>3.62-.073*n,ce=[[.26,3.86,Fe],[.69,he(.69),W]];for(let n=3.75;n<18;n+=3.14)ce.push([n,he(n),W],[n+.08,he(n)+.08,Q],[n+.25,he(n+.25),W]);E(41,-63,8,-.02,3.86,[...ce,[19.15,2.23,W],[19.43,2.94,W],[19.75,2.94,W],[19.82,2.98,ae],[19.82,1.98,Q],[21.51,1.9,W],[21.78,2.39,W],[21.97,2.39,Q],[21.97,1.64,W],[22.43,1.64,W],[22.57,1.7,ae]]),E(41,-63,16,22.57,1.53,[[24.31,1.53,8494241],[24.47,1.86,ae],[24.56,1.86,Q],[25.13,1.12,4412249],[25.47,.32,ae],[25.64,.27,ae],[25.64,.055,Q],[26.4,.022,ae]]);for(let n=0;n<8;n++){let x=function(T,b,N,w,k,U,_,ne=0){c(41+T*de(m)+N*me(m),b,-63-T*me(m)+N*de(m),w,k,U,_,m,ne)},m=n*O/4;for(let[T,b]of[[19.82,2.86],[21.97,2.28]]){let N=2*b*Math.tan(O/8),w=t?3:5;for(let k=0;k<w;k++)x(N*(k/w-.5),T+.49,b,.048,.98,.048,ae);for(let k of[.43,.97])x(0,T+k,b,N,.052,.053,ae)}for(let T of[-1,1])x(T*.56,18.95,2.45,.22,.85,.2,W,.71);if(!(n%2)){for(let T=0;T<6;T++){if(n%4&&T%2===0)continue;let b=!n&&!T,N=b?1.63:1.78+T*3.14,w=b?2.36:1.47,k=b?1.31:.79,U=he(N);x(0,N,U,k+.25,w+.24,.13,12763065,-.073),x(0,N,U+.074,k,w,.04,2637385,-.073),x(0,N-w/2,U+w*.037,k+.39,.13,.33,W),t||x(0,N+.22,U+.1,k,.07,.07,Q)}x(0,20.68,1.96,.67,1.38,.1,Ee)}}for(let n=0;n<16;n++){let m=n*O/8;c(41+1.57*me(m),23.44,-63+1.57*de(m),.07,1.8,.08,ae,m),a(h,41+1.56*me(m+O/16),23.45,-63+1.56*de(m+O/16),.53,.96,.09,W,m+O/16)}z("호미곶등대 · 26.4 m");let xe=-165,P=-11.5;c(xe-14,9.43,P,28,18.9,38,Q);for(let n=0;n<4;n++){let m=n*4.72,x=32+n*.4;E(xe,P,t?20:36,m,31,[[m+3.22,31,Ee],[m+3.32,x,ae],[m+4.01,x+.1,W],[m+4.13,x+.1,Fe],[m+4.72,x+.22,Q],[m+4.72,n===3?0:31,W]],.72)}for(let n=-10;n<=10;n++)c(xe+31.03*de(n*O/21),9.44,P+22.35*me(n*O/21),.29,18.88,.29,Q);E(xe+9,P,24,18.88,11.7,[[20.12,11.7,Q],[20.12,10.86,ae],[23.63,10.86,Ee],[24.24,12.44,W],[25.77,3.75,Q],[25.77,0,Q]]),c(-131.1,4.16,P,5.6,.54,17,Q),c(-131,8.6,P,1.3,1.87,18,W);for(let n of[-1,1])c(-130,1.94,P+n*7,.46,3.92,.46,Q);z("새천년기념관");function j(n,m,x,T,b,N,w){let k=m+N*T/2;c(n,b/2-.02,m,x,b,T,w),c(n,b+.16,m,x+.6,.36,T+.68,W);for(let U=0;U<Math.floor(b/4);U++)c(n,2.46+U*4,k,x-.8,2.26,.17,Ee);for(let U=0;U<=x;U+=t?4:2)c(n-x/2+U,b/2,k,.17,b,.42,Q);c(n,3.84,k,x+.5,.26,1.45,w),c(n+x*.26,b+.8,m,4,1.4,2.7,Fe)}j(-60,-125,112,27,9.2,1,W),j(-98,-99,36,25,11.7,1,Q),j(-23,-101,38,21,7.3,1,W),E(-60,-100,24,-.02,11.45,[[.45,11.45,Fe],[6.15,11.38,Ee],[8.26,12.28,W],[8.26,8.1,Q],[10.2,8.1,Ee],[11.4,2.65,Q],[11.4,0,Q]]);for(let n=0;n<24;n++)c(-60+11.5*me(n*O/12),3,-100+11.5*de(n*O/12),.17,6.3,.22,Q,n*O/12);j(22,-96,24,16,5.89,1,15260353),z("국립등대박물관 · 관사");for(let n=0;n<12;n++){let m=39-14*n,x=71+d()*7,T=4.6+Math.floor(d()*3)*3.9;j(m,x,13.6,15,T,-1,[12696496,9202008,15064262,10066324][n%4]),c(m,3.53,x-8.4,13.4,.38,2.1,n%3?4677217:9915960,0,-.24)}if(z("광장 남쪽 상가"),typeof document<"u"){let n=document.createElement("canvas");n.width=1024,n.height=1024;let m=n.getContext("2d");if(m){m.fillStyle="#202c32",m.textAlign="center",m.textBaseline="middle",m.font="bold 112px sans-serif",m.fillText("새천년기념관",512,64),m.fillText("국립등대박물관",512,192);let x=[["새천년기념관",-39,-11.5,O/2],["국립등대박물관",-68,-19,0],["호미곶등대",41,-41,0],["해상전망대",56,-32,0],["해상전망대",50,-77,-O/2],["상가거리",-68,18,O]];x.forEach(([N],w)=>{let k=320+w*128;m.fillStyle="#34464a",m.fillRect(5,k-60,1014,120),m.fillStyle="#ecce91",m.font="bold 88px sans-serif",m.fillText(N,512,k+2);for(let U of[96,928])m.beginPath(),m.moveTo(U-36,k+20),m.lineTo(U,k-24),m.lineTo(U+36,k+20),m.strokeStyle="#ecce91",m.lineWidth=10,m.stroke()});let T=new ft(n);T.colorSpace=Tt;let b=new ee({map:T,alphaTest:.4});for(let N=0;N<x.length+2;N++){let w=N<2?new Be(N?13:17,N?1.5:1.8):new Be(2.78,.54),k=w.attributes.uv;for(let _=0;_<4;_++)k.setY(_,(k.getY(_)+7-N)/8);let U=new be(w,b);if(N>=2){let[,_,ne,J]=x[N-2];U.position.set(_,.023,ne),U.rotation.set(-O/2,J,0,"YXZ");let Te=new Mt;Te.position.copy(U.position),U.position.set(0,0,0),Te.addLevel(U,0),Te.addLevel(new De,t?18:32,.12),Te.userData.noHorizon=!0,s.add(Te);continue}N?U.position.set(-60,7.17,-87.15):(U.position.set(-130.31,8.6,P),U.rotation.y=O/2),U.userData.noHorizon=!0,s.add(U)}}}for(let n of[-1,1])for(let m=0;m<8;m++){let x=54-16*m,T=n*24;c(x,.21,T,.29,.46,.29,Fe),c(x,2.32,T,.105,4.3,.105,ae),c(x,4.42,T-n*.37,.31,.12,.97,ae),a(h,x,4.34,T-n*.63,.26,.07,.47,W);for(let b of[-1,1])c(x-4+b*.87,.228,T,.09,.48,.62,ae),c(x-4+b*.87,.66,T+n*.28,.07,.6,.068,ae,0,n*.16);for(let b=0;b<5;b++)c(x-4,.49,T+(b-2)*.12,2.38,.066,.1,8934451);for(let b=0;b<3;b++)c(x-4,.65+b*.125,T+n*(.32+b*.02),2.38,.103,.054,9987646,0,n*.16);c(x-8,.11,T+n*6,14,.26,6,Fe),c(x-8,.24,T+n*6,13.62,.09,5.6,6314820)}y("해맞이광장 · 벤치와 가로등",p),y("등롱과 유도등",h,f,o);let H=new gt(1,0),$=H.attributes.position,X=[];for(let n=0;n<$.count;n++){let m=$.getX(n),x=$.getY(n),T=$.getZ(n),b=1+.23*me(31*m+13*x+53*T);$.setXYZ(n,b*m,b*x+.23*m+.17*me(22*T+7*m),T*b),u.setScalar(.66+.32*x).toArray(X,3*n)}H.setAttribute("color",new ve(X,3)),H.computeVertexNormals();let ge=new ee({vertexColors:!0,roughness:1});function oe(n,m,x,T,b,N,w){let k=new se(T-n,b-m,N-x);M.position.set((n+T)/2,(m+b)/2,(x+N)/2),M.scale.set(w,k.length()+w*.4,w),M.quaternion.setFromUnitVectors(new se(0,1,0),k.normalize()),M.updateMatrix(),p.push([M.matrix.clone(),5653046])}function re(n,m,x){let T=Math.abs(m)===30,b=(d()-.82)*x*.32;oe(n,-.08,m,n+b,x*.54,m,x*.053),oe(n+b,x*.54,m,n+b*.85,x,m+.16,x*.032);let N=d()*ot;for(let w=0;w<7;w++){let k=N+w*2.4,U=x*(.34-.04*w),_=x*(.58+.067*w),ne=n+b+U*de(k),J=m+U*me(k);(t||!T)&&w%3===1||(oe(n+b,_-.16*x,m,ne,_,J,.094),a(F,ne,_,J,x*.27,x*.105,x*.21,w%2?4609089:3623740,k,.13),!t&&T&&a(F,ne+.6*de(k),_+.38,J+.62*me(k),x*.18,x*.09,x*.14,5661509,k+.5))}}for(let n of[-1,1]){for(let m=0;m<8;m++){let x=46-16*m,T=n*30;(n>0||m!==0)&&re(x,T,4.2+d()*2.8);for(let b=0;b<15;b++)a(F,x-5.6+b*.8,.49,T+d()*3-1.5,1,.32+d()*.48,.94,b%2?7959625:5660732,d()*ot)}for(let m=0;m<24;m++)re(28-m*6.1,lt(m,n),4+d()*5);for(let m=0;m<12;m++)re(-129-d()*25,n*(41+m*6),6+d()*5);y("해송 · 줄기",p),y("해송과 사철나무",F,H,ge)}}var Re=-3.43,{sin:Y,cos:te,abs:Et,min:to,max:oo}=Math,At=[5854808,6577752,5460820,5328457,6510932,5591892],zt=[7760219,8879728,4802374,6184027,5131077,6837066,10064257];function rt(){let e=[],t=[],i=[],r=[],s=new Me;function g(o,f,M,u,p=1){let h=e.length/3;return e.push(o,f,M),t.push(o+.57*f,M-.78*f),s.setHex(u).multiplyScalar(p).toArray(i,h*3),h}function d(o,f){for(let M=0;M<o.length;M++){let u=(M+1)%o.length;r.push(o[M],f[M],o[u],o[u],f[M],f[u])}}function l(o,f){for(let M=0;M<o.length;M++)r.push(o[M],f,o[(M+1)%o.length])}function S(o,f,M,u){let p=new Ue;p.setAttribute("position",new ve(e,3)),p.setAttribute("uv",new ve(t,2)),p.setAttribute("color",new ve(i,3)),p.setIndex(r),p.computeVertexNormals(),p.computeBoundingSphere();let h=new be(p,f);h.name="호미곶 · "+M,h.castShadow=u,h.receiveShadow=!0,o.add(h)}return{point:g,strip:d,fan:l,mount:S,tri:r,p:e}}var ro=[[[0,1.08,.43],[.82,.85,.94]],[[0,1.08,.42],[.71,.98,.79],[.96,.73,1.07]],[[0,1.09,.44],[.54,.87,.46],[.65,.99,.93],[.87,.93,.88],[1,.74,1.11]],[[0,1.11,.4],[.42,1.03,.78],[.51,.88,.34],[.57,.98,.84],[.83,.94,.91],[1,.76,1.12]]],no=[[[1,-.42],[.56,.94],[-.68,.82],[-1,-.27],[-.22,-1]],[[1,-.26],[.73,.78],[-.25,1],[-1,.49],[-.83,-.75],[.32,-1]],[[1,-.41],[.83,.72],[.21,1],[-.79,.83],[-1,.23],[-.9,-.51],[-.26,-1],[.67,-.84]],[[1,-.37],[.91,.48],[.67,.86],[.16,.78],[-.15,1],[-.8,.82],[-1,.19],[-.8,-.79],[-.22,-1],[.69,-.81]]];function Dt({root:e,low:t,stone:i},r){let s=i(16777215,.86);s.roughness=.91,s.normalScale.set(.82,.82),s.onBeforeCompile=a=>{a.fragmentShader=a.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
    vec3 rockPoint=cameraPosition-vViewPosition*mat3(viewMatrix);
    float shelf=dot(rockPoint,vec3(.17,1.,-.071));
    float fracture=texture2D(map,vec2(.18*rockPoint.z+.09*rockPoint.x,.64*shelf)).g;
    float iron=smoothstep(.31,.57,fracture+.06*sin(5.7*shelf+.65*rockPoint.x));
    diffuseColor.rgb*=mix(vec3(.84,.91,.97),vec3(1.27,1.13,.97),iron);`)};let g=rt(),d=rt(),l=rt(),S=rt(),o=[s],f=o.reefs=[],M=a=>a<0?g:d;function u(a,c,y,v,R,V,C,A,z,E=0,D=""){let G=c*3.71+y*1.91+v,Z=te(A),K=Y(A),ue=At[Math.floor(Et(G)*7)%At.length],q=to(C,v,R),ie=.13*Y(G),he=.12*te(2*G),ce=no[z].map(([j,H],$)=>{let X=G+4.38*$,ge=1+.117*Y(X)+.053*te(2.7*X),oe=v*ge*(j+ie*H),re=R*ge*H;return[oe*Z-re*K,re*Z+oe*K,Y(2.3*X),te(1.7*X)]});function xe(j,H){return V-E*j+q*he*H/R}let P;for(let[j,H,$]of ro[z]){let X=ce.map(([ge,oe,re,n])=>{let m=H+n*.055*Y(8*j+G)-oo(0,re)*.16*j**4,x=ge*m+ie*v*j,T=oe*m,b=xe(x,T)-C*(1-j)+q*(.073*re+.042*n*te(7*j));return a.point(c+x,b,y+T,ue,$*(1+.14*n))});P&&a.strip(P,X),P=X}if(D==="pool"){let j=V-.195*q,H=[],$=[],X=[];for(let[ge,oe,re,n]of ce){let m=.39+.083*n,x=ge*m-.11*v,T=oe*m+.08*R;H.push(a.point(c+x,xe(x,T)+.036*re*q,y+T,7695449));let b=c+.87*x,N=y+.89*T;$.push(a.point(b,j,N,3750446,.65)),X.push(S.point(b,j,N,3691861,.81+.15*re))}a.strip(P,H),a.strip(H,$),S.fan(X,S.point(c-.09*v,j,y+.05*R,5799040))}else if(z>=2){let j=P.length,H=j/2,$=.09*v*Y(G),X=.1*R*te(G),ge=xe($,X),oe=.038*q,re=a.point(c+$,ge-2*oe,y+X,3157033,.53);for(let n of[1,-1]){let m=a.point(c+$-K*n*oe,ge+n*oe*.45,y+X+Z*n*oe,ue,1.08),x=n>0?0:H;for(let T=x;T<x+H;T++)a.tri.push(P[T],m,P[(T+1)%j]);a.tri.push(P[x],re,m,m,re,P[(x+H)%j]),D==="gravel"&&n===(ie>0?1:-1)&&p(a,P.slice(x,x+4),m,G)}}else a.fan(P,a.point(c,V+.042*q,y,ue,1.08))}function p(a,c,y,v){let{p:R}=a;for(let V=0;V<(t?5:12);V++){let C=v+2.4*V,A=.24+.51*(V%4)/3+.06*Y(C),z=.5+.42*te(C),E=Math.floor(V/4),D=(.095+.042*Y(3.7*C))*(1-.19*E),G=ce=>(1-A)*R[3*y+ce]+A*((1-z)*R[3*c[E]+ce]+z*R[3*c[E+1]+ce]),Z=G(0),K=G(1),ue=G(2),q=[],ie=[],he=zt[(V+Math.floor(Et(v)))%zt.length];for(let ce=0;ce<5;ce++){let xe=C+ce*1.257,P=.79*D*te(xe),j=1.13*D*Y(xe);q.push(a.point(Z+P,K-.42*P-.28*D,ue+j,he,.44)),t||ie.push(a.point(Z+.66*P,K-.28*P+.38*D,ue+.66*j,he,.96))}t||a.strip(q,ie),a.fan(t?q:ie,a.point(Z+.09*D,K+.66*D,ue,he,1.06))}}let h=t?2:3;for(let a=-12;a<=12;a++){let c=1.98*a+.32*Y(a*1.48),y=M(c),v=Y(2.12*a+.4),R=5.32+.27*v,V=-.02-.97*(R-4.2),C=.31*Y(a*.79)-.17;u(y,R,c,.86+.16*te(a),1.36+.28*v,V+.43+.13*v,1.57,C,t?1:2,.63),u(y,R+1.23,c+.49,1.12+.24*v,1.45-.32*v,V-.49+.19*te(a),2.45,C+.17,h,.42,"gravel"),(!t||a%2===0)&&u(y,R+.74,c-.75,.53,.73,V-.01,1.49,C-.36,1,.52)}for(let[a,c,y,v,R]of[[-24,8.9,1.6,1.1],[-20,8.1,1.47,.64,1],[-16.6,9,1.8,1.03],[-12.4,8.2,1.34,.75],[-9.2,8.7,1.58,.86,1],[-6.8,9.6,1.22,.48],[-2.5,8.16,1.75,1.23],[.3,9.32,1.56,.69,1],[3.6,8.5,1.23,.62],[6.1,8.6,1.49,1.04],[10.4,9.18,1.81,.81,1],[13,8.2,1.53,.89],[16.7,8.94,1.25,.58],[19.7,8.45,1.63,1.09,1],[23.2,9.21,1.72,.81]]){let V=M(a),C=.35*Y(a)-.32;u(V,c,a,y,.94*y,Re+v,v+.91,C,h,R?0:.18,R?"pool":""),u(V,c+.66*y,a+.96*y,.67*y,.56*y,Re+.46*v,1.34,C+.22,1,.12),u(V,c+y,a-.58*y,.54*y,.74*y,Re+.34*v,1.18,C-.12,t?0:1,.09),t||u(V,c+1.31*y,a-.92*y,.48,.41,Re+.16,.86,C+.57,0)}for(let a of[-1,1])for(let c=0;c<14;c++){let y=a*(27+4.9*c),v=6.84+1.85*Y(.87*c+a),R=te(c*2.46);u(M(y),v,y,2.16+.46*R,3.48,Re+1.23+.65*R,3.21,.34*R,t?0:1,.16),u(M(y),v+2.61,y+1.61,1.92,2.25+.65*R,Re+.57-.26*R,1.92,-.58,0,.19)}let F=1.79-r;for(let[a,c,y,v,R]of[[41.97,F,2.63,3.21,.23],[16.2,-19,2.51,1.89,.91],[13.45,-7.63,1.56,2.38,.64],[20.3,-4.61,1.83,1.17,.39],[14.26,1.48,2.06,1.43,.72],[11.86,8.52,1.25,1.56,.36],[17.32,14.24,2.39,1.84,.69],[13.58,21.1,1.62,2.85,.93],[25.6,24.12,2.17,1.26,.42]]){let V=f.length===0,C=.31*te(c);f.push([a,c,y,v]),u(l,a,c,.82*y,.82*v,Re+R,R+.86,C,h,V?0:.09);let A=V?11:5;for(let z=0;z<A;z++){let E=C+z*2*Math.PI/A,D=.78+.12*te(3*E),G=.35+.11*Y(4*E+c),Z=a+D*y*te(E),K=c+D*v*Y(E);u(l,Z,K,G*y,(.63-G*.55)*v,Re+R*(.64+.38*Y(3*E))+.06,.98+R,C+.23*Y(E),t?0:1,.06),(!t||V)&&u(l,a+1.17*y*te(E),c+1.13*v*Y(E),.17*y,.21*v,Re+.14+.084*te(z),.78,E,0)}}return g.mount(e,s,"해식대 북쪽",!0),d.mount(e,s,"해식대 남쪽",!0),l.mount(e,s,"상생의 손과 여",!0),S.mount(e,new ee({vertexColors:!0,roughness:.13}),"조수 웅덩이",!1),o}var ao=[[[-.09,6.38,-2.62],[-.61,6.97,-2.68],.39],[[.3,6.92,-1.56],[-.3,7.61,-1.59],.45],[[.59,7.14,-.36],[-.01,7.87,-.32],.47],[[.26,6.87,1.01],[-.33,7.47,1.16],.43],[[-.58,5.15,2.26],[-1.09,6.07,1.98],.54]],nt=e=>Math.exp(-e*e);function so(e,t){let{position:i,castSurface:r}=e.attributes,s=new se,g=new se,d=new se;for(let[l,S,o]of ao){let f=new se(...l),M=new se(...S).sub(f),u=M.length();M.normalize(),d.set(0,0,1).cross(M).normalize().negate(),g.crossVectors(d,M);for(let p=0;p<i.count;p++){if(i.getY(p)<l[1]-.8||i.getY(p)>S[1]+.72)continue;s.fromBufferAttribute(i,p).sub(f);let h=s.dot(g)/o,F=s.dot(d)/o,a=1-Se.smoothstep(h*h+F*F,1.21,1.96);if(!a)continue;let c=(s.dot(M)+.045*h+.055*h*h)/u;if(c<-.75||c>1.6)continue;let y=nt(c/.235)+.74*nt((c-1)/.2),v=nt((c-.49)/.29)+.62*nt((c+.42)/.25),R=a*(t?.8:1),V=Se.smoothstep(F,.02,.84),C=R*o*h*(.083*y-.056*v),A=R*o*V*(.054*y-.018*v);s.fromBufferAttribute(i,p).addScaledVector(g,C).addScaledVector(d,A),i.setXYZ(p,s.x,s.y,s.z);let z=R*y*(.55*V+.45*Math.abs(h)),E=r.getX(p);r.setY(p,Math.min(1,r.getY(p)+.36*z*(1-E)))}}i.needsUpdate=r.needsUpdate=!0,e.computeVertexNormals(),e.boundingBox&&e.computeBoundingBox(),e.boundingSphere&&e.computeBoundingSphere()}function Bt(e,t){so(e.geometry,t);let i=e.material,r=e.material=i.clone(),s=i.onBeforeCompile;r.onBeforeCompile=(g,d)=>{s.call(i,g,d),g.vertexShader=g.vertexShader.replace("breakers(p,castTime-.86)-.057","max(breakers(p,castTime-.86)-.057,breakers(p,castTime-1.65)-.135)"),g.fragmentShader=g.fragmentShader.replace("float tarnish=",`
        vec3 flowPos=castPos.xyz*vec3(.32,.035,.32)+vec3(.071*bloom,.0,.043*runs);
        float trail=texture(castNoise,flowPos).r-.5;
        float runoff=smoothstep(.06,.38,trail+.43*runs+.21*grain)*(1.-.8*ledge);
        float tool=${t?"grain":"texture(castNoise,castPos.xyz*vec3(.45,2.3,.52)+.09*bloom).r-.5"};
        float rub=smoothstep(.24,.91,wear+.21*ledge+.32*tool)*(1.-cavity);
        stain+=.27*runoff+.20*trail+.12*cavity-.26*rub;
        float tarnish=`).replace("castPos.y+2.7","castPos.y+3.43").replace("float spray=",`polish=mix(polish,1.,.46*rub);
        float spray=`).replace("vec3 coating=",`
        float scaleBloom=runoff*smoothstep(.03,.44,stain+.18*grain)*(1.-wet);
        // Salt and cuprite pool in different places. Exposed ridges stay warm.
        oxide=mix(oxide,vec3(.115,.171,.129),.57*scaleBloom);
        oxide=mix(oxide,vec3(.119,.127,.069),.45*smoothstep(.02,.41,bloom-trail));
        alloy=mix(alloy,vec3(.276,.189,.094),.49*rub);
        vec3 coating=`).replace("roughnessFactor=mix(roughnessFactor,",`roughnessFactor+=.065*scaleBloom+.052*tool-.049*rub;
        roughnessFactor=mix(roughnessFactor,`).replace("outgoingLight+=vec3(.008,.009,.011)*backlight",`
        // The bronze facing the observer sees an occluded hemisphere,
        // not the eastern solar disc. Only attenuate fill at grazing dawn.
        float occluded=(1.-smoothstep(.026,.174,castSun.y))*smoothstep(-.079,-.004,castSun.y)
           *smoothstep(.77,.981,-dot(geometryViewDir,keyDir));
        outgoingLight-=min(outgoingLight,.42*occluded*(reflectedLight.indirectDiffuse+reflectedLight.indirectSpecular));
        outgoingLight+=vec3(.002,.003,.004)*backlight`).replace(".093*veil+.59*edge",".045*veil+.24*edge").replace("vec3 du=-dFdx(vViewPosition)",`relief+=(.0022*scaleBloom+.0014*trail+.0011*tool*(.32+.68*rub))*(1.-.72*wet);
        vec3 du=-dFdx(vViewPosition)`)},r.customProgramCacheKey=()=>`homigot-cast-${t?0:1}`}function Lt(e){let t=e.onBeforeCompile;e.onBeforeCompile=(i,r)=>{t(i,r),i.fragmentShader=i.fragmentShader.replace("vec3 coating=mix(alloy,oxide,tarnish);",`
   float shelter=smoothstep(.03,.43,bloom+.62*runs+.24*grain+.41*cavity);
   vec3 aged=mix(vec3(.154,.13,.07),vec3(.179,.196,.096),.56+.44*bloom);
   vec3 coating=mix(aged,oxide,shelter*.67);
   coating=mix(coating,alloy,.46*polish);`)},e.customProgramCacheKey=()=>"homigot-land-aged"}var io=`
  float blueHour=smoothstep(-.147,-.043,sunlight.y)*(1.-smoothstep(.04,.24,sunlight.y));
  float shaftLight=smoothstep(-.089,.012,sunlight.y);
  float distanceSun=length(d.xz-sunlight.xz);
  float seaward=exp(-3.8*distanceSun);
  float head=exp(-9.*a);
  float rayHeight=h+.009*(mist-.5)+.004*(driftMist-.5);
  // Slanted streaks of low altocumulus; advect detail with the parent bank.
  vec2 strandUV=wind*d.xz*vec2(1.41,1.83)+d.y*vec2(2.4,11.8);
  float warp=density(.58*strandUV+skyDrift(vec2(-8.,4.)));
  strandUV+=vec2(.19,.096)*(warp-.5);
  float parcel=density(strandUV+skyDrift(vec2(-14.,7.)));
  float thread=density(3.*strandUV+skyDrift(vec2(-42.,21.))+.16*(parcel-.5));
  float eddy=.5;
  #ifndef LIGHTWEIGHT
   if(quality>.8)eddy=density(9.*strandUV+skyDrift(vec2(-126.,63.))+.24*(thread-.5));
  #endif
  float vapor=.53*parcel+.23*thread+.12*eddy+.12*warp;
  float strip=smoothstep(.004,.018,rayHeight)*(1.-smoothstep(.07,.23,h));
  float deck=smoothstep(.463,.587,vapor)*strip*smoothstep(.008,.045,a);
  float edgeLight=deck*(1.-smoothstep(.47,.57,vapor));
  float path=exp(-max(rayHeight,0.)*(17.4+9.*(1.-seaward)));
  vec3 skylightCold=mix(vec3(.061,.116,.232),vec3(.19,.311,.474),shaftLight);
  vec3 driftColor=mix(vec3(.197,.159,.22),vec3(.49,.272,.206),east);
  vec3 diffuseAir=mix(skylightCold,driftColor,exp(-11.*h));
  vec3 scatter=diffuseAir*(.66+.34*shaftLight);
  scatter+=vec3(.86,.163,.022)*path*seaward*(.33+.67*shaftLight);
  scatter+=vec3(.93,.284,.047)*head*shaftLight;
  scatter+=vec3(.49,.124,.036)*exp(-sq((h-.038)/.056))*east*east*(.2+.8*shaftLight);
  // Retain cirrus and the indirect light of the higher integrated deck.
  float retain=.09+.31*mass*masking+.27*feather+.41*smoothstep(.21,.63,h);
  vec3 winter=mix(scatter,radiance,min(.86,retain));
  winter+=.76*corona*gold*transmission*halo;
  vec3 shade=mix(vec3(.078,.088,.136),vec3(.26,.141,.108),seaward)*(.57+.86*thread);
  winter=mix(winter,shade,.72*deck);
  winter+=gold*edgeLight*(.07+.47*head)*shaftLight;
  float marine=exp(-122.*abs(rayHeight-.003))*(.45+.56*driftMist);
  winter=mix(winter,veil*vec3(.84,.98,1.34),marine*.57*smoothstep(.007,.029,a));
  // Only scatter in the lit air; at night the common star field is unmodified.
  float dayBank=deck*(1.-blueHour)*.45*light;
  radiance=mix(radiance,vec3(.35,.44,.566)*(.58+.81*thread),dayBank);
  radiance=mix(radiance,winter,blueHour*smoothstep(-.004,.001,d.y));
`;function _t({scene:e,renderer:t,root:i,camera:r}){let s,g,d;return{tick(){if(d||(s=e?.getObjectByName("Local atmosphere"),!s))return;g=s.material;let l="/* LOCAL_SKY_RADIANCE */";if(g.fragmentShader.split(l).length!==2)throw Error("호미곶 · 대기 셰이더 연결");d=new bt({uniforms:g.uniforms,defines:g.defines,vertexShader:g.vertexShader,fragmentShader:g.fragmentShader.replace(l,io),side:g.side,depthWrite:!1}),s.material=d,t?.extensions?.has?.("KHR_parallel_shader_compile")&&t.compile(i,r,e)},dispose(){d&&(s.material===d&&(s.material=g),d.dispose(),d=null)}}}var Ze=`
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
`;var jt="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";/*! Open Water · https://github.com/Leonxlnx/open-water · technical reference only. No audio included.
MIT License

Copyright (c) 2026 Leonxlnx

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

The audio recordings in assets/audio are not covered by this license; see
assets/audio/CREDITS.md for their authors and Creative Commons licenses.
*/function co(){let e=atob(jt),t=new Uint8Array(e.length*2);for(let r=0;r<e.length;r++){let s=e.charCodeAt(r);t[2*r]=(s>>4)*17,t[2*r+1]=(s&15)*17}let i=new xt(t,96,96,Ye);return i.wrapS=i.wrapT=Xe,i.generateMipmaps=!0,i.minFilter=He,i.magFilter=Oe,i.needsUpdate=!0,i}function lo(e){let t=e?.8:.5;function i(l,S){let o=[];for(let f=0;f<=Math.ceil((S-l)/t);f++)o.push(l+f*t);for(let f=t;o[o.length-1]<9400;f*=1.29)o.unshift(o[0]-f),o.push(o[o.length-1]+f);return o}let r=i(3,53),s=i(-30,30),g=new Be(1,1,r.length-1,s.length-1),d=g.attributes.position;for(let l=0;l<s.length;l++)for(let S=0;S<r.length;S++)d.setXYZ(l*r.length+S,r[S],0,s[l]);return g.deleteAttribute("uv"),g.deleteAttribute("normal"),g.computeBoundingSphere(),g}var po=`
 #include <common>
 #include <logdepthbuf_pars_vertex>
 ${Ze}
 uniform float seconds,quality;
 varying vec3 surface,swell;
 varying vec2 white;
 vec3 band(vec4 x,vec4 z,vec4 a,vec4 phase){
  vec4 s=sin(phase),g=a*cos(phase)*(1.+.34*s);
  return vec3(dot(x,g),dot(z,g),crest(a,s));
 }
 // xx, xz, zz of the horizontal contraction tensor along each wave vector.
 vec3 strain(vec4 x,vec4 z,vec4 a,vec4 phase){
  vec4 b=a*sin(phase)*inversesqrt(x*x+z*z);
  return vec3(dot(x*x,b),dot(x*z,b),dot(z*z,b));
 }
 float breaking(vec4 u,vec4 v){
  vec3 s=2.65*(strain(deepX,deepZ,deepA,u)+strain(chopX,chopZ,chopA,v));
  float J=(1.-s.x)*(1.-s.z)-s.y*s.y;
  return 1.-smoothstep(.41,.67,J);
 }
 void main(){
  surface=(modelMatrix*vec4(position,1.)).xyz;
  vec2 p=surface.xz;
  float fade=1.-smoothstep(58.,118.,length(p));
  vec4 u=oceanPhase(p,seconds,deepX,deepZ,deepP),v=oceanPhase(p,seconds,chopX,chopZ,chopP);
  swell=fade*(band(deepX,deepZ,deepA,u)+band(chopX,chopZ,chopA,v));
  surface.y+=swell.z;
  float lip=breaking(u,v);
  vec2 back=p+vec2(.39,.094);
  vec4 du=u-oceanPhase(back,seconds-.64,deepX,deepZ,deepP);
  vec4 dv=v-oceanPhase(back,seconds-.64,chopX,chopZ,chopP);
  float trail=.59*breaking(u-du,v-dv);
  #ifndef SMALL
   if(quality>.78)trail=max(trail,.32*breaking(u-2.*du,v-2.*dv));
  #endif
  white=fade*vec2(lip,trail);
  gl_Position=projectionMatrix*viewMatrix*vec4(surface,1.);
  #include <logdepthbuf_vertex>
 }
`,mo=`
    float coldSea=ambient*(1.-day);
    float unresolvedSea=smoothstep(.18,3.2,footprint);
    float cut=1.-smoothstep(.05,.32,abs(ray.y));
    float facesSky=smoothstep(-.064,.19,R.y+.024*(gust.b-.5));
    float sideWind=dot(wind.rg,vec2(.71,.48));
    // World-anchored broken capillary fronts. Tangent coordinates retain
    // a few pixels per streak when metre-space samples collapse at grazing.
    vec2 bandUV=turn*ray.xz*vec2(8.5,7.1)+ray.y*vec2(-6.,32.);
    vec3 rip=texture2D(field,bandUV+seconds*vec2(-.016,.053)+.061*wind.rb).rgb-.5;
    float wavelets=dot(rip,vec3(.83,.5,.78));
    float fineFront=dot(facets,vec2(.89,.56));
    // The coarser band survives mip filtering without resolving individual
    // sparkles beyond the footprint. Do not let the distant sea simmer.
    float wrinkle=mix(fineFront,wavelets,farMix)*mix(1.,.61,smoothstep(3.,25.,footprint));
    float ridge=clamp(.33+.37*facesSky+.47*dot(facets,ray.xz)+.29*sideWind,.09,1.);
    float scatterSea=clamp(mix(ridge,.43+.21*sideWind,unresolvedSea*.61)+1.06*wrinkle,.03,.98);
    // Average the unresolved facets around the sky's midtone, not black.
    // Keep the wave timing and the silhouettes in the mirror intact.
    scatterSea=mix(scatterSea,.49,.24+.20*unresolvedSea);
    float openSea=smoothstep(.6,7.,gap);
    vec3 skylobe=mix(vec3(.015,.034,.067),vec3(.24,.273,.334),scatterSea);
    // Avoid carrying the clipped disc twice; the analytic glints follow below.
    float offsetSun=dot(ray.xz,vec2(-sunlight.z,sunlight.x));
    float hot=exp(-sq(offsetSun)/.0013)*forward;
    vec3 reflectedAir=min(sky,vec3(.98,.62,.49));
    vec3 broken=mix(skylobe,reflectedAir,(.084+.21*hot)*scatterSea);
    sky=mix(sky,broken,coldSea*openSea*cut);
    body*=mix(vec3(1.),vec3(.86,.74,.82),coldSea);
    // Diffuse sky fill reaches troughs even when they face away from the sun.
    body=mix(body,vec3(.064,.102,.132),ambient*(.19-.10*crest));
    weight*=1.-.16*ambient*(1.-cut);
`,fo=`
    // Filter short facets at the pixel footprint. A long swell can break
    // the path without a fixed bright ribbon running down the screen.
    float stripe=clamp(.37+.91*flecks+.32*(crest-.5)+.48*sideWind,.06,1.);
    float path=exp(-sq(across)/(.00069+.0032*grazing)-along2/(.014+.014*farMix));
    float streak=path*mix(stripe*stripe,.26+.16*wind.b,unresolvedSea*.68);
    float shadowing=smoothstep(-.066,.06,grazing+dot(slope,ray.xz)*.28);
    float sparkle=smoothstep(-.26,.21,wrinkle+.14*(crest-.5)+.33*sideWind);
    float sparkEnergy=sparks*(.0011+.0027*fresnel)*(.16+.84*shadowing);
    float split=mix(.075+1.04*sq(sparkle),1.,day);
    sparkEnergy*=mix(split,.42+.54*split,smoothstep(3.,25.,footprint));
    vec3 lightOnWater=mix(sunColor,solarRGB,.74*(1.-day));
    radiance+=lightOnWater*energy*(sparkEnergy+(.23+.79*sparkle)*streak*(1.-day));
`,uo=`
 // Depth reconstruction picks up detailed geology. Elliptic distances keep
 // wash moving around both sides of exposed reefs beyond the mirror frustum.
 float shore=p.x-9.3-1.21*sin(.63*p.y)-1.67*(gust.b-.5)+24.*smoothstep(25.,36.,abs(p.y));
 for(int i=0;i<REEFS;i++){
  vec4 r=reef[i];vec2 q=(p-r.xy)/r.zw;
  shore=min(shore,(length(q)-.81)*min(r.z,r.w));
 }
 float nearRock=min(shore,mix(16.,gap,shallow));
 vec2 flow=p+seconds*vec2(.61,.145)+.31*(chop.rg-.5)+swell.xy*.61;
 float cell=texture2D(membrane,flow*vec2(.55,.67)).r;
 #ifndef SMALL
  if(quality>.78)cell=.69*cell+.31*texture2D(membrane,(turn*flow)*1.54+.04*crossSea.gb).r;
 #endif
 float run=.67+2.83*swell.z+.87*white.x+.42*white.y+.79*(chop.b-.5);
 float edge=nearRock-max(.09,run)-.52*(crossSea.b-.5);
 float aa=.071+min(.36,footprint*.49);
 float rim=1.-smoothstep(.0,.23+aa,abs(edge));
 float wash=1.-smoothstep(-.28-aa,.09+aa,edge);
 float lace=smoothstep(.17,.77,cell+.34*(crossSea.b-.5));
 float drift=smoothstep(.18,.67,.63*cell+.48*crossSea.b+.22*chop.b-.19);
 float froth=(.8*white.x+.49*white.y)*smoothstep(.26,.72,chop.b+.27*(cell-.5));
 // The impact wets a wide area, but the sheet separates into rivulets
 // as it drains. Whitewater from the previous crest is less opaque.
 float flood=smoothstep(-.16,.25,swell.z+.22*white.x);
 float holes=smoothstep(.18,.62,drift+.34*(gust.b-.5)+.12*white.y);
 float waterBack=wash*(.08+.62*lace+.22*drift)*mix(.33,1.,holes);
 float borderFoam=rim*(.09+.56*drift)*(.36+.64*flood);
 float foam=clamp(waterBack+borderFoam+froth*(.14+.64*lace),0.,.96);
 vec3 spray=mix(vec3(.012,.023,.043),mix(vec3(.33,.39,.48),vec3(.76,.83,.9),day),ambient);
 spray+=sunColor*beam*(.11+.27*forward)*(.48+.52*crest);
 radiance=mix(radiance,spray*(.80+.29*cell),foam*(1.-.18*ambient)*(1.-smoothstep(69.,135.,D)));
`;function ho(e,t){let i=e.onBeforeCompile,r=e.customProgramCacheKey();e.customProgramCacheKey=()=>r+":homigot-swash",e.onBeforeCompile=function(s,g){i.call(this,s,g),s.uniforms.surfTime=t,s.vertexShader=Ze+`uniform float surfTime;varying vec2 waterline;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
   vec3 land=(modelMatrix*vec4(position,1.)).xyz;
   float now=breakers(land.xz,surfTime);
   float last=breakers(land.xz,surfTime-.86)-.057;
   last=max(last,breakers(land.xz,surfTime-1.65)-.135);
   waterline=land.y+3.43-vec2(now,max(now,last));`),s.fragmentShader=`varying vec2 waterline;
`+s.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
   float shell=texture2D(map,vMapUv*.42).g-.36;
   float wet=1.-smoothstep(.035,.47,waterline.y+.26*shell);
   float salts=1.-smoothstep(.22,1.3,waterline.x+.78*shell);
   diffuseColor.rgb*=mix(vec3(1.),vec3(.43,.57,.48),salts)*(1.-.39*wet);
   roughnessFactor=mix(roughnessFactor,.105+.073*abs(shell),wet);`)}}function Pt(e,t){let{low:i,renderer:r,water:s}=e,g=i||!r?.extensions?.has?.("EXT_color_buffer_float"),d=s(-3.43,{color:999508,wave:.91,foam:!0}),l=d.material;d.geometry.dispose(),d.geometry=lo(g),g&&(l.defines.SMALL=1),l.defines.REEFS=t.reefs.length,l.uniforms.membrane={value:co()},l.uniforms.reef={value:t.reefs.map(h=>new Rt(...h))};for(let h of t)ho(h,l.uniforms.seconds);l.vertexShader=po;let S=l.fragmentShader,o=S.indexOf("#ifdef SURF"),f=S.indexOf("#endif",o),M="/* LOCAL_WATER_LIGHT */",u="/* LOCAL_DIRECT_LIGHT */";if(o<0||f<0||S.split(M).length!==2||S.split(u).length!==2)throw Error("호미곶 · 포말 셰이더 연결");let p=S.slice(0,S.indexOf(u)).replace(M,mo);return l.fragmentShader=`varying vec2 white; uniform vec4 reef[REEFS]; uniform sampler2D membrane;
`+p+fo+uo+S.slice(f+6),_t(e)}var{sin:fe,cos:Ae,PI:Zt,exp:xo,abs:ze}=Math,I=e=>xo(-e*e),B=(e,t,i)=>Se.smoothstep(i,e,t);function dt({points:e,faces:t}){let i=e.length/6,r=t.length/4,s=new Map,g=new Float32Array((i+3*r)*6),d=new Uint16Array(r*16),l=new Uint8Array(i),S=new Uint16Array(4),o=0;for(let f=0;f<r;f++){let M=i+f;for(let u=0;u<4;u++){let p=t[f*4+u],h=t[f*4+(u+1)%4],F=p<h?p*i+h:h*i+p,a=s.get(F);if(a===void 0){a=i+r+s.size,s.set(F,a);for(let c=0;c<6;c++)g[6*a+c]=(e[6*p+c]+e[6*h+c])*.25}S[u]=a,l[p]++;for(let c=0;c<6;c++)g[6*M+c]+=e[6*p+c]*.25}for(let u=0;u<4;u++){let p=t[f*4+u],h=t[f*4+(u+1)%4],F=S[u];d[o++]=p,d[o++]=F,d[o++]=M,d[o++]=S[(u+3)%4];for(let a=0;a<6;a++)g[6*F+a]+=g[6*M+a]*.25,g[6*p+a]+=e[6*h+a]+g[6*M+a]}}for(let f=0;f<i;f++){let M=l[f];for(let u=6*f;u<6*f+6;u++)g[u]=g[u]/(M*M)+e[u]*(1-2/M)}return{points:g,faces:d}}var go=[[0,0,0,1.49,1.14],[.12,0,0,1.48,1.13],[1.31,.07,.05,1.31,.98],[2.53,.12,.15,1.095,.786],[3.04,.11,.145,1.16,.748],[3.54,.08,.05,1.08,.665],[4.02,.02,-.15,1.42,.76],[4.58,-.08,-.37,1.7,.695],[5.14,-.2,-.57,1.875,.57],[5.61,-.26,-.685,1.96,.475],[5.91,-.29,-.655,1.985,.41]],Mo=[[[-1.81,5.55,-.1],[-2.21,6.46,.25],[-2.28,7.22,.89],[-2.29,7.68,1.45]],[[-.86,5.86,-.5],[-1.14,7.04,-.14],[-1.19,7.86,.55],[-1.03,8.34,1.29]],[[.17,5.98,-.66],[.04,7.29,-.41],[.09,8.12,.26],[.17,8.53,1.09]],[[1.2,5.88,-.4],[1.4,6.97,-.1],[1.58,7.7,.58],[1.63,8.08,1.32]],[[2.18,4.16,.09],[2.44,5.31,.73],[2.36,6.25,1.31],[1.975,6.97,1.88]]],So=[[.124,1.035],[.297,.885],[.422,1.055],[.553,.817],[.706,.956],[.804,.874],[.92,.79],[.978,.55]],yo=[.39,.449,.469,.433,.539],mt=(e,t,i)=>new se(e,t,i);function To(e){let t=[],i=[],r=[];function s(o,f,M,u=0,p=0,h=0){return t.push(o,f,M,u,p,h),t.length/6-1}function g(o,f,M=!1){for(let u=0;u<f.length;u++){if(M&&(u===8||u===9))continue;let p=(u+1)%f.length;i.push(o[u],o[p],f[p],f[u])}}function d(o,f,M=!1){for(let u=0;u<o.length;u+=2){let p=o[u],h=o[u+1],F=o[(u+2)%o.length];M?i.push(F,h,p,f):i.push(p,h,F,f)}}for(let[o,[f,M,u,p,h]]of go.entries()){let F=[],a=B(3,5.31,f),c=B(4.57,5.9,f);for(let y=0;y<20;y++){if(o===6&&y===9){F.push(null);continue}let v=(y-4)*Zt/10,R=y<=8?y:y===9?8:y===19?0:18-y,V=(R-4)/4,C=y<=8?1:y>=10&&y<=18?-1:0,A=C&&ze(V)===1?.83:1,z=M+p*((1-a)*fe(v)+a*V*(C?.975:1.03)),E=f+c*(-.295*V*V+.185*V+(R%2?.108:-.05)),D=h*((1-a)*Ae(v)+a*A*C),G=u+D+V*V*a*(.426-.181*V)+c*C*(R%2?.105:-.074);F.push(s(z,E,G))}o?g(r[o-1],F,o===6||o===7):d(F,s(0,0,0),!0),r.push(F)}let l=r.at(-1),S=[l[19]];for(let o=2;o<=6;o+=2){let f=l[o]*6,M=l[18-o]*6;S.push(s(t[f],t[f+1]-(o===2?.202:o===4?.148:.175),.42*t[f+2]+.58*t[M+2]))}S.push(l[9]);for(let[o,f]of Mo.entries()){let M=o*2,u=o===4,p=u?[r[7][8],r[6][8],r[5][8],r[5][9],r[5][10],r[6][10],r[7][10],r[7][9]]:[l[M],l[M+1],l[M+2],S[o+1],l[16-M],l[17-M],l[18-M],S[o]],h=new ut(f.map(([a,c,y],v)=>mt(a+(e?0:(o-1.55)*.028*v),c,y+(e?0:.036*v*v))));for(let[a,c]of So){let y=h.getPointAt(a),v=h.getTangentAt(a),R=mt(1,0,0);u&&R.set(.65,-1+1.1*a,a*.87);let V=R.clone().cross(v).normalize();R.crossVectors(v,V);let C=[];for(let A=0;A<8;A++){let z=(A-1)*Zt/4+(u?.285:.135*(o-1.7))*a,E=fe(z),D=Ae(z),G=yo[o]*c*(A%2?1.058:1.19),Z=y.clone().addScaledVector(R,G*E).addScaledVector(V,G*D*(D>0?1.11:.94-.115*B(.73,.92,a))).addScaledVector(v,.049*D*B(.75,.985,a));C.push(s(Z.x,Z.y,Z.z,u?-a:a,E,D))}g(p,C),p=C}let F=h.getPointAt(1).addScaledVector(h.getTangentAt(1),.045);d(p,s(F.x,F.y,F.z,u?-1.03:1.03,0,0))}return{points:t,faces:i}}var Jt=[.421,.705],bo=[.365,.687];function vo(e,t,i,r,s,g,d,l){let S=0,o=0,f=0,M=l?.035:.044;if(r<.12){let u=B(-.39,.23,i+.67*B(3.57,5.7,t)),p=1-u,h=I((t-3.3)/1.3),F=B(3.22,4.15,t)*(1-B(5.2,5.9,t)),a=.17+.455*(t-4.29)**2+.016*fe(9*t),c=I((e+.22)/.84)*I((t-4.86)/.68);S+=u*F*(.31*I((e-a-.55)/.68)+.203*I((e+1.16+.24*(t-4.3))/.485)-.137*c),S+=u*(.139*I((e-.56-1.08*(t-3.74))/.54)*I((t-4.14)/.67)-.087*I((e-1.42)/.335)*I((t-5.06)/.36)),f=u*(.42*c+.57*I((e-1.44)/.47)*I((t-5.24)/.6));let y=l?.085:.059;o+=u*F*(I((e-a+.05)/y)+.41*I((e-a+.173)/(.82*y)));let v=t-4.88-.325*e+.086*e*e+.026*fe(6*e);if(o+=u*I((e+.7)/1.08)*I((t-5.19+.069*e-.13*e*e)/y),o+=u*I((e-.1)/1.12)*(I(v/y)+.49*I((v-.14+.12*e)/(.84*y))),o+=u*I((e+.32)/.37)*I((e+.4-.21*(t-4.39)**2)/y)*I((t-4.3)/.64)*.53,o+=u*I(e/.85)*(I((t-3.49-.083*e*e-.081*e)/y)+.68*I((t-3.28+.074*e)/y)),u&&t>4.66){let V=e+.285,C=t-5.56+.083*V*V-.092*V;S+=u*I(C/.237)*(.082-.048*Ae(6.47*V))*B(4.66,5.18,t)}if(S+=h*(.096*u*I((e+.16-.105*(t-3))/.164)+.074*I((e-.41+.15*(t-3))/.136)),S+=.126*I((e+1.012)/.225)*I((t-3.115)/.215),S+=.096*I((e-1.14)/.24)*I((t-3.29)/.278),S+=u*.082*I((e+.694+.34*(t-3.5))/.247)*I((t-3.62)/.5),S+=u*I((t-1.89)/1.27)*(.066*I((e-.69+.14*t)/.222)+.052*I((e+.74-.172*t)/.115)),p>0){for(let C=0;C<4;C++){let A=e+.13-(C-1.65)*(.38+.226*(t-3.22));S+=p*(.067*I(A/.152)*I((t-4.54)/1.61)+.118*I(A/.31)*I((t-5.8+.043*e*e)/.24))}let V=e+.46-.123*fe(3*t)-.053*fe(6.2*t)-.19*(t-3);S+=p*(.047*I(V/.074)*I((t-3.16)/2.5)+.033*I((V+.64*(t-4.3))/.062)*I((t-4.88)/.61))}let R=1-B(0,.12,r);S*=R,o*=R,f*=R}if(r>.04){let u=B(.01,.71,g),p=B(.1,.62,-g),h=r+.034*s*s-.012*s+.004*fe(18*e),F=1-(d?B(2.04,2.32,e):B(1.84,2.13,-e)),a=l?.009*F:0;M=Se.lerp(.049,M,F);for(let R=0;R<2;R++){let V=d?Se.lerp(Jt[R],bo[R],F):Jt[R],C=h-V;o+=u*(I(C/(.017+a))+.45*I((C-.048)/(.014+a))),o+=.39*p*(I((C+.035)/(.012+a))+I((C-.017)/(.013+a))),S+=(.052*p+.022*s*s)*I(C/.044)}let c=I((r-.245)/.107),y=I((r-.56)/.089);o+=.8*u*I((h-.121)/(.019+a))*(d?1-F:1),S+=u*(.051*I((r-.861)/.083)+.025*I((r-.29)/.093)),S+=F*(u*((d?.074:.025)*c+.048*y)-s*s*(d?.012:.033)*c);let v=d?-s:s*(e+.3)<0?ze(s):ze(s)*(1-B(.7,1.38,ze(e+.3)));if(f+=B(.03,.14,r)*(1-B(.15,.58,r))*B(.1,.83,v),p&&r>.735){let R=((s/(d?.63:.564))**4+((r-.867+.009*s*s)/.087)**4)**.25;S+=p*.033*(1-B(.82,1.05,R)),o+=p*.72*I((R-1.07)/.129)}}return[S-M*o,Math.min(1,f+.68*o)]}function Ro(e,t){let i=dt(dt(To(e)));t||(i=dt(i));let{points:r,faces:s}=i,g=r.length/6,d=new Ue,l=new Float32Array(g*3),S=new Uint8Array(g*2),o=new Uint16Array(s.length*1.5);for(let p=0,h=0;p<s.length;p+=4){let F=s[p],a=s[p+1],c=s[p+2],y=s[p+3];o[h++]=F,o[h++]=a,o[h++]=c,o[h++]=c,o[h++]=y,o[h++]=F}for(let p=0;p<g;p++)for(let h=0;h<3;h++)l[3*p+h]=r[6*p+h];d.setIndex(new qe(o,1)),d.setAttribute("position",new qe(l,3)),d.computeVertexNormals();let f=d.attributes.normal.array,M=0;for(let p=0;p<g;p++){let h=3*p,F=l[h],a=l[h+1],c=l[h+2],y=r[2*h+3],v=ze(y),[R,V]=vo(F,a,c,v,r[2*h+4],r[2*h+5],y<0,t),C=fe(4*F+3*a+fe(8*c))*fe(5*c-4*a)+.52*Ae(11*F+9*a)*fe(12*c+3*F),A=B(5.12,5.44,a)*(1-B(.025,.128,v)),z=(R+.012*C+.004*fe(27*F+11*c)*Ae(21*a-7*c))*B(.06,.4,a)*(1-A),E=e?1:.735,D=(e?1:.53)*(.241*B(0,3.46,a)-.65*B(3.37,6.69,a));l[h]=(e?-1:1)*E*(c+z*f[h+2]-.22*B(3.22,6.3,a)),l[h+1]=a+z*f[h+1]-(e?0:1.26*B(0,3.67,a)),l[h+2]=E*(F+z*f[h]+D),M=Math.max(M,l[h+1]);let G=A*B(5.42,5.9,a)*B(-.28,.62,Ae((F+.29)*6.48))*(1-B(1.5,1.92,ze(F+.29))),Z=Math.min(1,V+.67*G+.78*(1-B(0,.165,a)));S[p*2]=Math.round(255*Z),S[p*2+1]=Math.round(255*(1-Z)*B(.009,.114,R+.023*C+.037*B(.78,.925,v)))}if(!e)for(let p=0;p<o.length;p+=3){let h=o[p];o[p]=o[p+1],o[p+1]=h}let u=(e?8.5:5.5)/M;for(let p=1;p<l.length;p+=3)l[p]*=u;return d.setAttribute("castSurface",new qe(S,2,!0)),d.computeVertexNormals(),d}function Fo({sun:e=mt(.876,.065,.477),clock:t=new Le(0),solarRGB:i=new Le(new Me(1,.48,.19))}){let r=new Uint8Array(32768),s=713;for(let l=0;l<r.length;l++)s=Math.imul(s,1664525)+1013904223>>>0,r[l]=s>>>24;let g=new ht(r,32,32,32);g.format=Ye,g.wrapS=g.wrapT=g.wrapR=Xe,g.magFilter=Oe,g.minFilter=He,g.generateMipmaps=!0,g.needsUpdate=!0;let d=new ee({metalness:.74,roughness:.39});return d.onBeforeCompile=l=>{l.uniforms.castNoise=new Le(g),l.uniforms.castSun=new Le(e),l.uniforms.castTime=t,l.uniforms.castTint=i;let S=`varying vec4 castPos; varying vec4 castWear;
`;l.vertexShader=Ze+`uniform float castTime; attribute vec2 castSurface;
`+S+l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
       castPos=vec4(position,1.-step(0.,modelMatrix[3].y));
       castPos.y+=modelMatrix[3].y;
       castWear=vec4(castSurface,normal.y,0.);
       // The foamy waterline and bronze share the exact spectral phases.
       // Skip the two wave samples entirely above the splash zone.
       if(castPos.y < -1.1){
         vec2 p=(modelMatrix*vec4(position,1.)).xz;
         castWear.w=max(breakers(p,castTime),breakers(p,castTime-.86)-.057);
       }`),l.fragmentShader=S+`
      uniform highp sampler3D castNoise;
      uniform vec3 castSun;
      uniform vec3 castTint;
    `+l.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        float cavity=castWear.x,wear=castWear.y,marine=castPos.w;
        float ledge=smoothstep(.04,.82,castWear.z);
        float bloom=texture(castNoise,castPos.xyz*vec3(.107,.056,.107)).r-.5;
        float runs=texture(castNoise,castPos.xyz*vec3(.77,.082,.77)+.049*bloom).r-.5;
        float grain=texture(castNoise,castPos.xyz*1.41+.052*runs).r-.5;
        float pits=texture(castNoise,castPos.xyz*5.9).r-.5;
        // Streaks collect in recesses, but the raised bronze stays burnished.
        float stain=bloom+.58*runs+.46*grain+.34*pits+.12*marine+.21*cavity-.17*wear;
        float tarnish=smoothstep(-.04,.42,stain);
        float polish=wear*(1.-.8*tarnish);
        float spray=castPos.y+2.7+.37*bloom+.26*runs+.18*grain;
        float brine=1.-smoothstep(.44,1.22,spray);
        float wet=1.-smoothstep(.045,.49,spray-castWear.w);
        float crystals=smoothstep(-.08,.43,grain+pits+.69*runs);
        float crust=(1.-wet)*crystals*(.76*brine+.22*ledge*(.29+.71*marine));
        vec3 alloy=vec3(.173,.093,.047)+vec3(.10,.069,.032)*polish;
        vec3 oxide=mix(vec3(.047,.098,.086),vec3(.086,.194,.164),smoothstep(.22,.63,stain));
        vec3 coating=mix(alloy,oxide,tarnish);
        coating*=clamp(1.+.28*bloom+.33*runs+.39*grain+.52*pits-.12*cavity-.14*wet,.56,1.58);
        diffuseColor.rgb*=mix(coating,vec3(.36,.333,.263),crust);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
        roughnessFactor+=.188*tarnish+.075*cavity+.095*grain+.112*pits+.21*crust-.084*polish;
        roughnessFactor=mix(roughnessFactor,.194+.072*tarnish+.044*grain,wet);`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
        metalnessFactor=(metalnessFactor+.116*polish-.448*tarnish)*(1.-crust)*(1.-.2*wet);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        // Surface gradient in metres. Mips suppress subpixel pores and the
        // tangent-plane projection keeps bumps attached at grazing angles.
        float relief=(.0021*runs+.0026*grain+.0012*pits+.002*crust)*(1.-.62*wet);
        vec3 du=-dFdx(vViewPosition),dv=-dFdy(vViewPosition);
        vec3 r1=cross(dv,normal),r2=cross(normal,du);
        float det=dot(du,r1);
        vec3 slope=(dFdx(relief)*r1+dFdy(relief)*r2)*sign(det);
        normal=normalize(max(abs(det),1.e-9)*normal-slope);`).replace("#include <aomap_fragment>",`#include <aomap_fragment>
        // Occlude the sky under curled fingers, not the moving direct sun.
        reflectedLight.indirectDiffuse*=1.-.33*cavity;
        reflectedLight.indirectSpecular*=1.-.42*cavity;`).replace("#include <opaque_fragment>",`// Glancing light off the rough cast, only towards the dawn.
        vec3 keyDir=normalize(mat3(viewMatrix)*castSun);
        float beam=smoothstep(-.00465,.008,castSun.y);
        float backlight=beam*smoothstep(.945,.9995,-dot(geometryViewDir,keyDir));
        float grazing=pow4(1.-saturate(dot(normal,geometryViewDir)));
        float edge=backlight*grazing*smoothstep(-.365,.072,dot(normal,keyDir));
        // Light scattered in the last few metres veils the silhouette close to the sun.
        float veil=beam*exp(-32.*length(geometryViewDir+keyDir));
        outgoingLight+=vec3(.008,.009,.011)*backlight*(1.+.41*bloom+.35*grain-.32*cavity);
        vec3 tint=mix(castTint,vec3(1.,.73,.56),.19);
        outgoingLight+=tint*(.093*veil+.59*edge*(1.+grain+.67*wet+.28*polish-.43*cavity));
        #include <opaque_fragment>`)},d.addEventListener("dispose",()=>g.dispose()),d}function Wt(e,t,i={}){let r=Fo(i);function s(g,d,l,S,o){let f=new be(Ro(g,t),r);return f.name=g?"Homigot • Sea right hand":"Homigot • Land left hand",f.castShadow=f.receiveShadow=!0,f.position.set(d,l,S),f.rotation.y=o,e.add(f),f}return s(!1,0,.72,0,-.21),s(!0,120.77,-3.04,1.79,-.275)}function Co(e,t){let i=e.geometry,{position:r,normal:s,castSurface:g}=i.attributes,d=i.index.array,l=new Float32Array(r.count),S=new Float32Array(r.count);for(let o=0;o<d.length;o++){let f=d[o],M=d[o%3===2?o-2:o+1],u=r.getX(f)-r.getX(M),p=r.getY(f)-r.getY(M),h=r.getZ(f)-r.getZ(M);l[f]+=u*s.getX(f)+p*s.getY(f)+h*s.getZ(f),S[f]+=u*u+p*p+h*h}for(let o=0;o<r.count;o++){let f=r.getX(o),M=r.getY(o),u=r.getZ(o),p=Math.tanh(.69*l[o]/(1e-4+S[o])),h=Math.sin(13*f+9*u+1.3*M+Math.sin(6*u-M)),F=Math.max(0,-p),a=Math.max(0,p);g.setXY(o,Math.min(1,g.getX(o)+.38*F),Math.min(1,g.getY(o)+a*(.34+.12*h)));let c=(t?.009:.013)*p*(1+.26*h)*Se.smoothstep(M,.16,1)*(1-Se.smoothstep(M,5,5.5));r.setXYZ(o,f+c*s.getX(o),M+c*s.getY(o),u+c*s.getZ(o))}i.computeVertexNormals()}function Vo(e,t){let{position:i,normal:r}=e.geometry.attributes,s=[],g=new se(0,1,0),d=new se,l=new Ie,S=new St([[1,-.64],[.89,.29],[.58,.74],[.32,.59],[.24,.02]].map(p=>new vt(...p)),t?5:7),o=[],f=new Me;for(let p=0;p<S.attributes.position.count;p++)f.setHex([5457977,12167820,15590861,9863780,3551013][p%5]).toArray(o,3*p);S.setAttribute("color",new ve(o,3));for(let p=0;p<i.count;p++){let h=i.getY(p),F=i.getX(p),a=i.getZ(p);h<.28||h>.97+.18*Math.sin(5*F+2*a)||Math.sin(11*F-6*a+3*h)<-.18||s.push(p)}let M=Math.min(t?44:122,s.length),u=new Ce(S,new ee({vertexColors:!0,roughness:.57}),M);for(let p=0;p<M;p++){let h=s[Math.floor(p*s.length/M)];l.position.fromBufferAttribute(i,h),d.fromBufferAttribute(r,h),l.quaternion.setFromUnitVectors(g,d),l.scale.setScalar(.044+.025*Math.sin(17*h)),l.updateMatrix(),u.setMatrixAt(p,l.matrix)}u.name="상생의 손 · 조간대 따개비",u.receiveShadow=!0,e.add(u)}function qt(e){let{root:t,low:i,light:r,grid:s,random:g,stone:d}=e,l=new De,S=-pe;t.add(l),l.position.set(-78.8,-.73,-S);let o=Wt(l,i,r);for(let c of l.children)c!==o&&(c.position.y-=l.position.y),Co(c,i);Bt(o,i),Lt(l.getObjectByName("Homigot • Land left hand").material),Vo(o,i);let f=d(16777215,1.17);f.roughness=.76,f.normalScale.set(.52,.52),f.onBeforeCompile=c=>{c.fragmentShader=c.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
   vec3 paving=cameraPosition-vViewPosition*mat3(viewMatrix);
   float fleck=texture2D(map,paving.xz*.17).g;
   float damp=smoothstep(1.,5.,paving.x+.43*sin(1.6*paving.z)+2.*(fleck-.4));
   // Local box UVs remain attached to each staggered slab. Fade the
   // millimetre-scale bevel where the footprint exceeds the arris width.
   vec2 xy=vMapUv/1.17;
   vec2 inset=min(xy,1.-xy)*vec2(1.569,1.035);
   float seam=min(inset.x,inset.y);
   float clarity=1.-smoothstep(.003,.045,fwidth(seam));
   float chip=.011+.032*abs(fleck-.36);
   float worn=(1.-smoothstep(.002,chip,seam))*clarity;
   float pocket=1.-smoothstep(.18,.52,fleck+.14*sin(dot(paving.xz,vec2(2.1,.77))));
   float moisture=clamp(damp*(.62+.79*pocket)+.17*worn,0.,1.);
   diffuseColor.rgb*=vec3(1.09,1.018,.944)*(1.-.36*moisture)*(1.-.22*worn);
   roughnessFactor=mix(roughnessFactor,.21+.21*fleck,moisture);
   roughnessFactor=clamp(roughnessFactor+.07*worn,.16,1.);`)};let M=new Ce(new ke(1.569,.26,1.035),f,768),u=new yt,p=new Me;for(let c=0;c<16;c++)for(let y=0;y<48;y++){let v=c*48+y;M.setMatrixAt(v,u.makeTranslation(4.2-c*1.58-y%2*.42,-.13-g()*.003,(y-23.5)*1.045)),M.setColorAt(v,p.setHex(9144194).multiplyScalar(.77+g()*.23))}M.material.vertexColors=!1,M.receiveShadow=!0,t.add(M);let h=(c,y)=>{let v=4.2-24.8*Se.smoothstep(Math.abs(y),24,35);return-.029+Math.max(-6,Math.min(0,v-c)*.97)+Math.min(3,Math.pow(Math.max(0,-c-277)*.019,2))};s(-300,12,-140,140,i?76:144,60,h,()=>9670275,d(16777215,.63)).receiveShadow=!0,Gt(e,S),wt(e,S);let F=Pt(e,Dt(e,S)),a=It();return{...F,height:kt,nav:Ut,trail:a,offset:-3,photo:{...Pe[1],fov:42,title:"상생의 손 · 손바닥과 수평선"},dispose(){a.dispose(),F.dispose?.()}}}worldResult=qt(worldContext);worldResult.schedule={dawn:1798754905332,rise:1798756345332,contact:1798756345332,full:1798756554687,end:1798757068479};
return worldResult}
