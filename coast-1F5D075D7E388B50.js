/*homigot*/export function build(worldContext){let worldResult;
var Ie=j("BoxGeometry");var Qe=j("BufferAttribute"),Ue=j("BufferGeometry");var ht=j("CanvasTexture");var xt=j("CatmullRomCurve3");var Me=j("Color");var Oe=j("CylinderGeometry");var gt=j("Data3DTexture");var Mt=j("DataTexture");var ve=j("Float32BufferAttribute");var Be=j("Group");var yt=j("IcosahedronGeometry");var Fe=j("InstancedMesh");var St=j("LOD"),Tt=j("LatheGeometry");var He=j("LinearFilter");var Ye=j("LinearMipmapLinearFilter");var ye=j("MathUtils");var Xe=j("Matrix4");var Ce=j("Mesh");var ae=j("MeshStandardMaterial");var we=j("Object3D");var Le=j("PlaneGeometry");var Ke=j("RedFormat");var $e=j("RepeatWrapping");var bt=j("SRGBColorSpace");var vt=j("ShaderMaterial");var _e=j("Uniform");var Rt=j("Vector2"),le=j("Vector3"),Ft=j("Vector4");function j(e){return worldContext.T[e]}var Ct={homigot:[-12.55,-6,90,8549482],seongsan:[-13.62,-10,90,4736328],uyuni:[-5,-19.1,-54,13548464],dune45:[-18.98,1,90,12412738],haleakala:[-12.65,6,90,4798776],motosu:[-16.12,-4,90,7432553],bromo:[-15.83,0,71,5325892],yaki:[-10,16.77,172,11301206],cadillac:[-19.63,-7,61,10123381],gornergrat:[-6,-14.27,0,7827313]},Ot={homigot:[-6.39,14.35,181],seongsan:[-13.59,16.78,101],uyuni:[-6.78,31.92,178],dune45:[8.8,-15.25,-90],haleakala:[-12.32,-8.95,89],motosu:[8.01,-11.03,-96],bromo:[-6.48,-12.71,42],yaki:[0,-17.13,0],cadillac:[-15.72,-17.46,87],gornergrat:[8.21,-14.23,0]},Ht={homigot:[3.6,-14.43,-14],seongsan:[-13.15,5.85,74],uyuni:[-16.84,-31.67,-7],dune45:[-19.22,-11.1,80],haleakala:[-9.73,-19.94,41],motosu:[-14.77,7.2,101],bromo:[-18.34,13.33,111],yaki:[-20.57,11.88,140],cadillac:[-23.47,4.14,95],gornergrat:[-6.94,14.23,179]},Yt={homigot:[-6.87,-14.73,7],seongsan:[6,-11.29,-85],uyuni:[-18.56,32.16,174],dune45:[-16.7,-21.38,65],haleakala:[-12.43,16.49,101],motosu:[-12.7,-18.14,17],bromo:[9.63,-14.84,-75],yaki:[0,19.57,165],cadillac:[-26.93,13.72,117],gornergrat:[-16.25,-13.63,26]};function Vt(e,t="tarot"){let a=t===!0||t==="saju",r=t==="astro",c=t==="yi",h=r||c,u=e.site.slug,i=Ct[u][3],[M,o,m]=(c?Yt:r?Ht:a?Ot:Ct)[u],S=m*Math.PI/180,f=Math.sin(S),d=Math.cos(S),y=(b,v)=>({x:M+f*v+d*b,z:o+d*v-f*b}),F=y(0,3.6),s=Math.atan2(-d,-f),x=e.height(M,o)+(e.site.slug==="dune45"?.57:.14);if(a||h){x=e.height(F.x,F.z)+.16;let b=h?1.2:3.4;for(let v=-b;v<b+.05;v+=.4)for(let C=h?0:-5.6;C<.4;C+=.4){let V=y(v,C);x=Math.max(x,e.height(V.x,V.z)+.12)}}return{slug:u,x:M,y:x,z:o,rotation:S,stone:i,at:y,near:(b,v=!1)=>(b.x-M)*f+(b.z-o)*d>0&&Math.abs((b.x-M)*d-(b.z-o)*f)<(v?2.55:2.15)&&Math.hypot(b.x-M,b.z-o)<(v?4.7:4.2),stop:{...F,az:90+s*180/Math.PI,pitch:16,title:(c?"천기정 · 주역":r?"별빛 천문대 · 점성술":a?"운명서재 · 사주팔자":"달빛 타로 살롱")+" · 문을 열어 보세요"}}}var{abs:Se,hypot:pt,round:Ee,min:it,max:Nt}=Math,me=41.97*Math.tan(.4935-.105)-1.79,tt=me-77,dt=(e,t)=>t*(44+11*(.5+.5*Math.sin(43*e+t*8.35))),Xt=["tarot","saju","astro","yi"].map(e=>{let{x:t,z:a,rotation:r}=Vt({site:{slug:"homigot"},height:()=>0},e);return{x:t,z:a,s:Math.sin(r),c:Math.cos(r),kind:e}});function kt(e,t,a){if(e>-21){for(let u of Xt){let i=e-u.x,M=t-u.z,o=Se(i*u.c-M*u.s),m=i*u.s+M*u.c;if(u.kind==="yi"?o*o+(m+3)**2<(3.8+a)**2:o<3.83+a&&m<.57+a&&m>-(u.kind==="astro"?6.65:6.12)-a)return!0}return!1}let r=e+78.8,c=t-me,h=Se(c);if(r*r+c*c<(4.35+a)**2||(r-41)**2+(c+63)**2<(4.65+a)**2)return!0;if(h>22&&h<34){let u=i=>Se(r-i+16*Nt(0,it(7,Ee((i-r)/16))));if(Se(h-30)<3.39+a&&u(46)<7.39+a||Se(h-24)<.82+a&&u(50)<1.61+a||Se(h-24)<.58+a&&u(54)<.58+a)return!0}if(h>42&&h<57){let u=Nt(0,it(23,Ee((28-r)/6.1)));if((28-u*6.1-r)**2+(dt(u,Math.sign(c))-c)**2<(1.12+a)**2)return!0}return!1}function Kt(e,t,a){let r=e-67.2,c=t-tt;return e>=-22&&r<=0&&Se(c)<(e<24.6?1.77:1.03)-a||r*r+c*c<(3.73-a)**2||(r-24.5)**2+(c-12.3)**2<(5.84-a)**2?!0:r>=0&&r<=24.5&&Se(c*24.5-r*12.3)<(1.03-a)*27.41}function Pe(e,t,a){return e<-204+a||e>98||t<me-82+a||t>me+60-a?!1:e>-21.58-a&&(e>4-a||Se(t)>24.45-a)?Kt(e,t,a):!kt(e,t,a)}function ke(e,t){return Number.isFinite(e)&&Number.isFinite(t)&&Pe(e,t,0)}function It(e,t){return e>-21&&t<-40?.024:e>-20.7&&Se(t)<25?0:e>-112.3&&Se(t-me)<22?-.01:-.026}function $t(e,t,a){let r=Math.ceil(pt(t,a)/.085);if(!(!r||!Number.isFinite(r))){t/=r,a/=r;for(let c=0;c<r;c++){let h=e.x+t,u=e.z+a;if(ke(h,u)){e.x=h,e.z=u;continue}if(e.x>67&&e.x<92&&e.z<-40){let i=(t*24.5+a*12.3)/751.54;if(ke(e.x+i*24.5,e.z+i*12.3)){e.x+=i*24.5,e.z+=i*12.3;continue}}ke(h,e.z)?e.x=h:ke(e.x,u)&&(e.z=u)}}}function eo(e,t,a,r,c=!1){let h=Math.ceil(pt(a,r)/.09);for(let u=1;u<=h;u++){let i=e+a*u/h,M=t+r*u/h;if(c?kt(i,M,0):!Pe(i,M,0))return(u-1)/h}return 1}var Ut={valid:ke,move:$t,sight:eo},Ze=[["해맞이광장 · 첫 해",0,0,115.3,1.5],["바다 상생의 손",1.8,10,99.4,1.5],["호미곶등대",-32,-27,344,24],["해상 데크 입구",-24,tt,90,-3],["중간 전망대 · 해안선",67.2,tt,262,2],["끝 전망대 · 동해",91.7,tt+12.3,119,-2],["육지 상생의 손",-62,me,270,13],["해송 산책길",-108,me+39,111,0],["국립등대박물관 앞",-138.8,me-67,0,9],["새천년기념관 앞",-181,me-11.5,270,14],["남쪽 상가 거리",-64,me+58,180,10]].map(([e,t,a,r,c])=>({title:e,x:t,z:a,az:r,pitch:c,fov:48})),de=305,et=de*146,Ge=e=>({x:e%de-205,z:Math.floor(e/de)-68}),ct=(e,t)=>pt(e.x-t.x,e.z-t.z);function ot(e,t,a){let r=Math.ceil(ct(e,t)/.14);for(let c=1;c<r;c++){let h=c/r;if(!Pe(e.x+(t.x-e.x)*h,e.z+(t.z-e.z)*h,it(a,.05*c,.05*(r-c))))return!1}return!0}var je,lt,rt;function to(e){if(!je){je=new Uint8Array(et);for(let u=0;u<et;u++){let i=Ge(u);je[u]=+Pe(i.x,i.z,.21)}}let t=new Int32Array(et),a=new Int32Array(et).fill(-1),r=0,c=Ee(e.x)+205+de*(Ee(e.z)+68);for(let u=-2;u<=2;u++)for(let i=-2;i<=2;i++){let M=c+u+de*i;je[M]&&ot(e,Ge(M),0)&&(t[r++]=M,a[M]=M)}let h=[1,-1,de,-de,de+1,de-1,-de+1,-de-1];for(let u=0;u<r;u++){let i=t[u],M=Ge(i);for(let o of h){let m=i+o;if(!je[m]||a[m]!==-1)continue;let S=Ge(m);Pe((M.x+S.x)/2,(M.z+S.z)/2,.13)&&(a[m]=i,t[r++]=m)}}rt=a,lt={x:e.x,z:e.z}}function ft(e,t){if(!ke(e.x,e.z)||!ke(t.x,t.z))return[];if(ot(e,t,.2))return[t];(!lt||ct(lt,e)>0)&&to(e);let a=Ee(t.x)+205+de*(Ee(t.z)+68),r=-1,c=1/0;for(let i=-2;i<=2;i++)for(let M=-2;M<=2;M++){let o=a+i+de*M,m=Ge(o),S=ct(m,t);rt[o]>=0&&S<c&&ot(m,t,0)&&(r=o,c=S)}if(r<0)return[];let h=[t];for(;h.push(Ge(r)),rt[r]!==r;)r=rt[r];let u=[];for(let i=h.length-1;i>=0;){let M=u.at(-1)||e;for(;i>0&&ot(M,h[i-1],.18);)i--;u.push(h[i--])}return u}function wt(){let e;function t(a,r){a.clear(),e?.remove(),e=document.createElement("dialog"),e.id="homigotTrail",e.setAttribute("aria-label","호미곶 산책"),e.style.cssText="background:#11232cee;color:#fff6e6;border:1px solid #bfac8d;border-radius:18px;width:min(370px,94vw);max-height:86dvh;padding:18px;box-sizing:border-box;overflow:auto;margin:auto;overscroll-behavior:contain",e.innerHTML=`<style>
  #homigotTrail::backdrop{background:#06172066}
  #homigotTrail button{color:inherit;border:1px solid #ffffff24;background:#ffffff0a;display:flex;align-items:center;justify-content:space-between;width:100%;border-radius:10px;gap:8px;min-height:44px;white-space:normal;word-break:keep-all;font:inherit;font-size:14px;padding:7px 12px;margin-top:5px}
  #homigotTrail button:hover,#homigotTrail button:focus-visible{background:#27525b}
  #homigotTrail span{color:#ffcf9a;font-variant-numeric:tabular-nums;flex:none}
  #homigotTrail h3{font-size:12px;color:#9cd6d7;margin:16px 0 6px}
  </style><div style="display:flex;align-items:center;justify-content:space-between"><strong style="font-size:19px">호미곶 산책</strong><button style="width:auto;margin:0">닫기</button></div><div style="font-size:13px;line-height:1.55;margin-top:6px">목적지를 고르면 걸어가요. 직접 움직이면 안내가 멈춰요.</div>`,e.querySelector("button").onclick=()=>e.close();for(let[c,h]of[["등대와 바닷길",[2,3,4,5]],["광장과 해송길",[6,7,8,9,10]],["일출을 보려면",[0,1]]]){let u=document.createElement("h3");u.textContent=c,e.append(u);for(let i of h){let M=Ze[i],o=ft(r,M),m=document.createElement("button"),S=document.createElement("span"),f=o.reduce((d,y,F)=>{let s=o[F-1]||r;return d+Math.hypot(y.x-s.x,y.z-s.z)},0);m.dataset.stop=i,m.textContent=M.title,m.disabled=!o.length,S.textContent=m.disabled?"경로 없음":f<.15?"현재 위치":`${Math.ceil(f)} m`,m.append(S),m.onclick=()=>{e.close(),a.walk(M)},e.append(m)}}document.body.append(e),e.showModal()}return{label:"호미곶 산책",open:t,route:ft,outlook:a=>Ze.slice(2).find(r=>Math.hypot(a.x-r.x,a.z-r.z)<1.3),dispose(){e?.remove()}}}function Gt({root:e,low:t},a){let r=[],c=new we,h=new Me;function u(s,x,l,b,v,C,V,D){c.position.set(s-78.8,x,l-a),c.scale.set(b,v,C),c.rotation.y=-V,c.updateMatrix(),r.push([c.matrix.clone(),D])}let i=9012865,M=9531481,o=3620160,m=new ae({roughness:.59}),S=t?16:32,f=new Fe(new Oe(1,1,.52,S),m,2),d=0;function y(s,x,l,b,v){let C=Math.atan2(b-x,l-s),V=Math.cos(C),D=Math.sin(C),G=Math.hypot(l-s,b-x);function E(z,A,B,_,ie,ce,X){u(s+z*V-B*D,A,x+z*D+B*V,_,ie,ce,C,X)}E(G/2,-.16,0,G,.37,v,M);for(let z of[-1,1]){let A=z*(v/2-.12),B=Math.ceil(G/(t?2.9:1.7));E(G/2,-.36,A,G,.23,.18,o);for(let _ of t?[1.14]:[.39,.72,1.14])E(G/2,_,A,G,.062,.065,i);for(let _=0;_<=B;_++)E(_*G/B,.57,A,.09,1.15,.09,o),t||E(_*G/B,.068,A,.18,.086,.18,i),_%3===0&&E(_*G/B,1.184,A,.15,.054,.14,14133864);E(G/2,.028,A-z*.2,G,.009,.061,12884834);for(let _=2;_<G;_+=6.2)E(_,-2.55,.76*A,.51,4.55,.51,6512987),E(_,-3.29,.76*A,.53,1.09,.53,o)}}y(58,-77,104,-77,4.7),y(104,-77,142,-77,3.2),y(149.8,-75.1,165,-67.46,3.2);for(let[s,x,l]of[[146,-77,4.35],[170.5,-64.7,6.5]]){f.setMatrixAt(d,new Xe().makeScale(l,1,l).setPosition(s-78.8,-.24,x-a)),f.setColorAt(d++,h.setHex(M));for(let b=0;b<S;b++){let v=2*Math.PI*b/S,C=s+l*Math.cos(v),V=x+l*Math.sin(v);b%(S/4)===0&&u(s+.65*l*Math.cos(v),-2.5,x+.65*l*Math.sin(v),.85,4.5,.85,v,o);let D=Math.cos(Math.asin(1.6/l)+Math.PI/S);if(!(Math.cos(v-(l>5?3.61:Math.PI))>D||l<5&&Math.cos(v-.47)>D)){u(C,.56,V,.1,1.1,.1,v,o);for(let G of t?[1.14]:[.39,.72,1.14])u(C,G,V,.07,.07,2*l*Math.tan(Math.PI/S)+.01,v,i)}}}f.receiveShadow=!0,e.add(f);let F=new Fe(new Ie,m,r.length);r.forEach(([s,x],l)=>{F.setMatrixAt(l,s),F.setColorAt(l,h.setHex(x))}),F.receiveShadow=!0,m.onBeforeCompile=s=>{s.uniforms.deckZ={value:a-77},s.fragmentShader=`uniform float deckZ;
`+s.fragmentShader,s.fragmentShader=s.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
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
    roughnessFactor=mix(roughnessFactor,.23,splash);`)},F.name="북쪽 해상 전망 데크",e.add(F)}var{cos:ue,sin:he,PI:Y}=Math,nt=2*Y,W=15657697,se=3226174,H=11977155,Ae=4282725,Ve=8551283;function Et({root:e,low:t,stone:a,renderer:r},c){let h=new Be;h.position.set(-78.8,0,-c),h.name="호미곶 해맞이광장",e.add(h);let u=645627492,i=()=>(u=Math.imul(u,1664525)+1013904223>>>0)/4294967296,M=new ae({roughness:.77}),o=new ae({vertexColors:!0,roughness:.61}),m=new ae({color:16768941,emissive:16759396,emissiveIntensity:1.7}),S=new Ie,f=new we,d=new Me,y=[],F=[],s=[];function x(n,p,g,T,R,N,w,k,I=0,P=0){f.position.set(p,g,T),f.scale.set(R,N,w),f.rotation.set(P,I,0,"YXZ"),f.updateMatrix(),n.push([f.matrix.clone(),k])}let l=(...n)=>x(y,...n);function b(n,p,g=S,T=M){if(!p.length)return;let R=new Fe(g,T,p.length);p.forEach(([N,w],k)=>{R.setMatrixAt(k,N),R.setColorAt(k,d.set(w))}),R.name=n,R.receiveShadow=!0,R.castShadow=T===M,h.add(R),p.length=0}let v=[],C=[],V=[],D=[];function G(n,p,g,T,R){let N=v.length/3;for(let w of[n,p,g,T])v.push(...w),V.push(w[0],w[2]),d.set(R).toArray(C,C.length);D.push(N,N+1,N+2,N,N+2,N+3)}function E(n,p=o){if(v.length){let g=new Ue;for(let[R,N,w]of[["position",v,3],["color",C,3],["uv",V,2]])g.setAttribute(R,new ve(N,w)),N.length=0;g.setIndex(D),D.length=0,g.computeVertexNormals();let T=new Ce(g,p);T.name=n,T.receiveShadow=!0,T.castShadow=p===o,h.add(T)}b(n,y)}function z(n,p,g,T,R,N,w=1){let k=(I,P,ne)=>[n+he((I-.5)*nt/g)*ne/ue(Y/g),P,p+ue((I-.5)*nt/g)*ne*w/ue(Y/g)];for(let[I,P,ne]of N){for(let J=0;J<g;J++)G(k(J,T,R),k(J+1,T,R),k(J+1,I,P),k(J,I,P),ne);T=I,R=P}}l(-80,-2.026,-12,277,4,272,6907743);for(let n of[-1,1]){let p=c+n*73,g=(T,R)=>l(58.09,.09,(T+R)/2,.78,.22,R-T,Ve);n<0?(g(p-48,-79.35),g(-74.65,p+48)):g(p-48,p+48);for(let T=0;T<32;T++)l(58.24,-1.85,p+T*3-46.5,.76,3.65,2.96,T%3?8486263:7499369)}let A=a(16777215,.83);A.normalScale.set(.39,.39),A.onBeforeCompile=n=>{n.fragmentShader=n.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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
      *(1.+tone*.16+clarity*(.105*lip-.58*joint));`)};function B(n,p,g,T,R,N,w){let k=.5*R/Math.hypot(g-n,T-p),I=(p-T)*k,P=(g-n)*k;G([n-I,N,p-P],[n+I,N,p+P],[g+I,N,T+P],[g-I,N,T-P],w)}B(-131,-11,58.49,-11,154,-.014,9866883),B(-33.5,0,58.49,0,44,-.009,11708574);let _=13673317,ie=5398886,ce=13089707;function X(n,p,g,T,R,N){let w=Math.hypot(g-n,T-p),k=(g-n)/w,I=(T-p)/w;B(n,p,g,T,R,N,ce);for(let P of[-1,1]){let ne=(J,Te,We,qe)=>B(n-I*J,p+k*J,g-I*J,T+k*J,Te,N+We,qe);ne(P*(R/2-.18),.36,.002,ie),ne(P*(R/2-.51),.072,.003,_);for(let J=2;J<w-.5;J+=t?6:3){let Te=P*(R/2-.18),We=n+k*J-I*Te,qe=p+I*J+k*Te;B(We,qe,We+k*.29,qe+I*.29,.23,N+.004,_)}}}X(-131,-11.5,-16,-11.5,7,-.006),X(-68,-87,-68,64,5.6,.001),X(55.8,-77,55.8,62,3,.001);for(let n of[-38,38])X(-120,n,55,n,5,-.006);X(-68,-77,58,-77,4.7,.009),X(-120,58,56,58,4.4,.009),X(-60,-88,-60,-77,5,.001),X(41,-77,41,-67,4.2,.001),X(41,-59,41,-38,4.2,.001);for(let n of[-21,-19,-5,5,18,20])B(-33.5,n,54.5,n,.36,.003,Ve);for(let n=-2;n<5;n++)B(n*12,-22,n*12,22,.81,.009,13023400);for(let n of[8,8.38,12.5,13.3,18])z(0,0,t?64:112,.016,n+(n===13.3?.68:.18),[[.016,n,10977121]]);for(let[n,p,g]of[[-68,-11.5,3.6],[-116,-11.5,3.1],[-60,-77,3.4],[41,-63,7.1],[41,-77,2.3],[-68,58,2.5],[41,38,2.3]]){let T=t?32:64;z(n,p,T,.018,g,[[.018,g-.33,ie],[.018,g-.41,_]]);for(let R=0;R<16;R++){let N=R*Y/8,w=ue(N),k=he(N),I=g*(R%4===0?.78:R%2===0?.6:.49);B(n+.34*g*w,p+.34*g*k,n+I*w,p+I*k,R%4===0?.24:.11,.017,R%4===0?_:ie)}z(n,p,T,.018,.31*g,[[.018,.24*g,_],[.018,.12*g,ie]])}E("화강석 띠와 동심원",A);let ge=new Ce(new Oe(3.4,3.86,.74,42),new ae({color:6510154,roughness:.69}));ge.name="육지 상생의 손 · 받침",ge.position.y=.37,ge.castShadow=ge.receiveShadow=!0,h.add(ge);let $=n=>3.62-.073*n,be=[[.26,3.86,Ve],[.69,$(.69),W]];for(let n=3.75;n<18;n+=3.14)be.push([n,$(n),W],[n+.08,$(n)+.08,H],[n+.25,$(n+.25),W]);z(41,-63,8,-.02,3.86,[...be,[19.15,2.23,W],[19.43,2.94,W],[19.75,2.94,W],[19.82,2.98,se],[19.82,1.98,H],[21.51,1.9,W],[21.78,2.39,W],[21.97,2.39,H],[21.97,1.64,W],[22.43,1.64,W],[22.57,1.7,se]]),z(41,-63,16,22.57,1.53,[[24.31,1.53,8494241],[24.47,1.86,se],[24.56,1.86,H],[25.13,1.12,4412249],[25.47,.32,se],[25.64,.27,se],[25.64,.055,H],[26.4,.022,se]]);for(let n=0;n<8;n++){let g=function(T,R,N,w,k,I,P,ne=0){l(41+T*ue(p)+N*he(p),R,-63-T*he(p)+N*ue(p),w,k,I,P,p,ne)},p=n*Y/4;for(let[T,R]of[[19.82,2.86],[21.97,2.28]]){let N=2*R*Math.tan(Y/8),w=t?3:5;for(let k=0;k<w;k++)g(N*(k/w-.5),T+.49,R,.048,.98,.048,se);for(let k of[.43,.97])g(0,T+k,R,N,.052,.053,se)}for(let T of[-1,1])g(T*.56,18.95,2.45,.22,.85,.2,W,.71);if(!(n%2)){for(let T=0;T<6;T++){if(n%4&&T%2===0)continue;let R=!n&&!T,N=R?1.63:1.78+T*3.14,w=R?2.36:1.47,k=R?1.31:.79,I=$(N);g(0,N,I,k+.25,w+.24,.13,12763065,-.073),g(0,N,I+.074,k,w,.04,2637385,-.073),g(0,N-w/2,I+w*.037,k+.39,.13,.33,W),t||g(0,N+.22,I+.1,k,.07,.07,H)}g(0,20.68,1.96,.67,1.38,.1,Ae)}}for(let n=0;n<16;n++){let p=n*Y/8;l(41+1.57*he(p),23.44,-63+1.57*ue(p),.07,1.8,.08,se,p),x(F,41+1.56*he(p+Y/16),23.45,-63+1.56*ue(p+Y/16),.53,.96,.09,W,p+Y/16)}E("호미곶등대 · 26.4 m");let q=-165,Z=-11.5;l(q-14,9.43,Z,28,18.9,38,H);for(let n=0;n<4;n++){let p=n*4.72,g=32+n*.4;z(q,Z,t?20:36,p,31,[[p+3.22,31,Ae],[p+3.32,g,se],[p+4.01,g+.1,W],[p+4.13,g+.1,Ve],[p+4.72,g+.22,H],[p+4.72,n===3?0:31,W]],.72)}for(let n=-10;n<=10;n++)l(q+31.03*ue(n*Y/21),9.44,Z+22.35*he(n*Y/21),.29,18.88,.29,H);z(q+9,Z,24,18.88,11.7,[[20.12,11.7,H],[20.12,10.86,se],[23.63,10.86,Ae],[24.24,12.44,W],[25.77,3.75,H],[25.77,0,H]]),l(-131.1,4.16,Z,5.6,.54,17,H),l(-131,8.6,Z,1.3,1.87,18,W);for(let n of[-1,1])l(-130,1.94,Z+n*7,.46,3.92,.46,H);E("새천년기념관");function Q(n,p,g,T,R,N,w){let k=p+N*T/2;l(n,R/2-.02,p,g,R,T,w),l(n,R+.16,p,g+.6,.36,T+.68,W);for(let I=0;I<Math.floor(R/4);I++)l(n,2.46+I*4,k,g-.8,2.26,.17,Ae);for(let I=0;I<=g;I+=t?4:2)l(n-g/2+I,R/2,k,.17,R,.42,H);l(n,3.84,k,g+.5,.26,1.45,w),l(n+g*.26,R+.8,p,4,1.4,2.7,Ve)}Q(-60,-125,112,27,9.2,1,W),Q(-98,-99,36,25,11.7,1,H),Q(-23,-101,38,21,7.3,1,W),z(-60,-100,24,-.02,11.45,[[.45,11.45,Ve],[6.15,11.38,Ae],[8.26,12.28,W],[8.26,8.1,H],[10.2,8.1,Ae],[11.4,2.65,H],[11.4,0,H]]);for(let n=0;n<24;n++)l(-60+11.5*he(n*Y/12),3,-100+11.5*ue(n*Y/12),.17,6.3,.22,H,n*Y/12);Q(22,-96,24,16,5.89,1,15260353),E("국립등대박물관 · 관사");for(let n=0;n<12;n++){let p=39-14*n,g=71+i()*7,T=4.6+Math.floor(i()*3)*3.9;Q(p,g,13.6,15,T,-1,[12696496,9202008,15064262,10066324][n%4]),l(p,3.53,g-8.4,13.4,.38,2.1,n%3?4677217:9915960,0,-.24)}if(E("광장 남쪽 상가"),typeof document<"u"){let n=document.createElement("canvas");n.width=1024,n.height=1024;let p=n.getContext("2d");if(p){p.fillStyle="#202c32",p.textAlign="center",p.textBaseline="middle",p.font="bold 112px sans-serif",p.fillText("새천년기념관",512,64),p.fillText("국립등대박물관",512,192);let g=[["새천년기념관",-39,-11.5,Y/2],["국립등대박물관",-68,-19,0],["호미곶등대",41,-41,0],["해상전망대",56,-32,0],["해상전망대",50,-77,-Y/2],["상가거리",-68,18,Y]];g.forEach(([N],w)=>{let k=320+w*128;p.fillStyle="#34464a",p.fillRect(5,k-60,1014,120),p.fillStyle="#ecce91",p.font="bold 88px sans-serif",p.fillText(N,512,k+2);for(let I of[96,928])p.beginPath(),p.moveTo(I-36,k+20),p.lineTo(I,k-24),p.lineTo(I+36,k+20),p.strokeStyle="#ecce91",p.lineWidth=10,p.stroke()});let T=new ht(n);T.colorSpace=bt,r?.initTexture?.(T);let R=new ae({map:T,alphaTest:.4});for(let N=0;N<g.length+2;N++){let w=N<2?new Le(N?13:17,N?1.5:1.8):new Le(2.78,.54),k=w.attributes.uv;for(let P=0;P<4;P++)k.setY(P,(k.getY(P)+7-N)/8);let I=new Ce(w,R);if(N>=2){let[,P,ne,J]=g[N-2];I.position.set(P,.023,ne),I.rotation.set(-Y/2,J,0,"YXZ");let Te=new St;Te.position.copy(I.position),I.position.set(0,0,0),Te.addLevel(I,0),Te.addLevel(new Be,t?18:32,.12),Te.userData.noHorizon=!0,h.add(Te);continue}N?I.position.set(-60,7.17,-87.15):(I.position.set(-130.31,8.6,Z),I.rotation.y=Y/2),I.userData.noHorizon=!0,h.add(I)}}}for(let n of[-1,1])for(let p=0;p<8;p++){let g=54-16*p,T=n*24;l(g,.21,T,.29,.46,.29,Ve),l(g,2.32,T,.105,4.3,.105,se),l(g,4.42,T-n*.37,.31,.12,.97,se),x(F,g,4.34,T-n*.63,.26,.07,.47,W);for(let R of[-1,1])l(g-4+R*.87,.228,T,.09,.48,.62,se),l(g-4+R*.87,.66,T+n*.28,.07,.6,.068,se,0,n*.16);for(let R=0;R<5;R++)l(g-4,.49,T+(R-2)*.12,2.38,.066,.1,8934451);for(let R=0;R<3;R++)l(g-4,.65+R*.125,T+n*(.32+R*.02),2.38,.103,.054,9987646,0,n*.16);l(g-8,.11,T+n*6,14,.26,6,Ve),l(g-8,.24,T+n*6,13.62,.09,5.6,6314820)}b("해맞이광장 · 벤치와 가로등",y),b("등롱과 유도등",F,S,m);let te=new yt(1,0),O=te.attributes.position,fe=[];for(let n=0;n<O.count;n++){let p=O.getX(n),g=O.getY(n),T=O.getZ(n),R=1+.23*he(31*p+13*g+53*T);O.setXYZ(n,R*p,R*g+.23*p+.17*he(22*T+7*p),T*R),d.setScalar(.66+.32*g).toArray(fe,3*n)}te.setAttribute("color",new ve(fe,3)),te.computeVertexNormals();let pe=new ae({vertexColors:!0,roughness:1});function oe(n,p,g,T,R,N,w){let k=new le(T-n,R-p,N-g);f.position.set((n+T)/2,(p+R)/2,(g+N)/2),f.scale.set(w,k.length()+w*.4,w),f.quaternion.setFromUnitVectors(new le(0,1,0),k.normalize()),f.updateMatrix(),y.push([f.matrix.clone(),5653046])}function re(n,p,g){let T=Math.abs(p)===30,R=(i()-.82)*g*.32;oe(n,-.08,p,n+R,g*.54,p,g*.053),oe(n+R,g*.54,p,n+R*.85,g,p+.16,g*.032);let N=i()*nt;for(let w=0;w<7;w++){let k=N+w*2.4,I=g*(.34-.04*w),P=g*(.58+.067*w),ne=n+R+I*ue(k),J=p+I*he(k);(t||!T)&&w%3===1||(oe(n+R,P-.16*g,p,ne,P,J,.094),x(s,ne,P,J,g*.27,g*.105,g*.21,w%2?4609089:3623740,k,.13),!t&&T&&x(s,ne+.6*ue(k),P+.38,J+.62*he(k),g*.18,g*.09,g*.14,5661509,k+.5))}}for(let n of[-1,1]){for(let p=0;p<8;p++){let g=46-16*p,T=n*30;(n>0||p!==0)&&re(g,T,4.2+i()*2.8);for(let R=0;R<15;R++)x(s,g-5.6+R*.8,.49,T+i()*3-1.5,1,.32+i()*.48,.94,R%2?7959625:5660732,i()*nt)}for(let p=0;p<24;p++)re(28-p*6.1,dt(p,n),4+i()*5);for(let p=0;p<12;p++)re(-129-i()*25,n*(41+p*6),6+i()*5);b("해송 · 줄기",y),b("해송과 사철나무",s,te,pe)}}var Re=-3.43,{sin:K,cos:ee,abs:At,min:oo,max:ro}=Math,zt=[5854808,6577752,5460820,5328457,6510932,5591892],Dt=[7760219,8879728,4802374,6184027,5131077,6837066,10064257];function at(){let e=[],t=[],a=[],r=[],c=new Me;function h(o,m,S,f,d=1){let y=e.length/3;return e.push(o,m,S),t.push(o+.57*m,S-.78*m),c.setHex(f).multiplyScalar(d).toArray(a,y*3),y}function u(o,m){for(let S=0;S<o.length;S++){let f=(S+1)%o.length;r.push(o[S],m[S],o[f],o[f],m[S],m[f])}}function i(o,m){for(let S=0;S<o.length;S++)r.push(o[S],m,o[(S+1)%o.length])}function M(o,m,S,f){let d=new Ue;d.setAttribute("position",new ve(e,3)),d.setAttribute("uv",new ve(t,2)),d.setAttribute("color",new ve(a,3)),d.setIndex(r),d.computeVertexNormals(),d.computeBoundingSphere();let y=new Ce(d,m);y.name="호미곶 · "+S,y.castShadow=f,y.receiveShadow=!0,o.add(y)}return{point:h,strip:u,fan:i,mount:M,tri:r,p:e}}var no=[[[0,1.08,.43],[.82,.85,.94]],[[0,1.08,.42],[.71,.98,.79],[.96,.73,1.07]],[[0,1.09,.44],[.54,.87,.46],[.65,.99,.93],[.87,.93,.88],[1,.74,1.11]],[[0,1.11,.4],[.42,1.03,.78],[.51,.88,.34],[.57,.98,.84],[.83,.94,.91],[1,.76,1.12]]],ao=[[[1,-.42],[.56,.94],[-.68,.82],[-1,-.27],[-.22,-1]],[[1,-.26],[.73,.78],[-.25,1],[-1,.49],[-.83,-.75],[.32,-1]],[[1,-.41],[.83,.72],[.21,1],[-.79,.83],[-1,.23],[-.9,-.51],[-.26,-1],[.67,-.84]],[[1,-.37],[.91,.48],[.67,.86],[.16,.78],[-.15,1],[-.8,.82],[-1,.19],[-.8,-.79],[-.22,-1],[.69,-.81]]];function Bt({root:e,low:t,stone:a},r){let c=a(16777215,.86);c.roughness=.91,c.normalScale.set(.82,.82),c.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
    vec3 rockPoint=cameraPosition-vViewPosition*mat3(viewMatrix);
    float shelf=dot(rockPoint,vec3(.17,1.,-.071));
    float fracture=texture2D(map,vec2(.18*rockPoint.z+.09*rockPoint.x,.64*shelf)).g;
    float iron=smoothstep(.31,.57,fracture+.06*sin(5.7*shelf+.65*rockPoint.x));
    diffuseColor.rgb*=mix(vec3(.84,.91,.97),vec3(1.27,1.13,.97),iron);`)};let h=at(),u=at(),i=at(),M=at(),o=[c],m=o.reefs=[],S=s=>s<0?h:u;function f(s,x,l,b,v,C,V,D,G,E=0,z=""){let A=x*3.71+l*1.91+b,B=ee(D),_=K(D),ie=zt[Math.floor(At(A)*7)%zt.length],ce=oo(V,b,v),X=.13*K(A),ge=.12*ee(2*A),$=ao[G].map(([Z,Q],te)=>{let O=A+4.38*te,fe=1+.117*K(O)+.053*ee(2.7*O),pe=b*fe*(Z+X*Q),oe=v*fe*Q;return[pe*B-oe*_,oe*B+pe*_,K(2.3*O),ee(1.7*O)]});function be(Z,Q){return C-E*Z+ce*ge*Q/v}let q;for(let[Z,Q,te]of no[G]){let O=$.map(([fe,pe,oe,re])=>{let n=Q+re*.055*K(8*Z+A)-ro(0,oe)*.16*Z**4,p=fe*n+X*b*Z,g=pe*n,T=be(p,g)-V*(1-Z)+ce*(.073*oe+.042*re*ee(7*Z));return s.point(x+p,T,l+g,ie,te*(1+.14*re))});q&&s.strip(q,O),q=O}if(z==="pool"){let Z=C-.195*ce,Q=[],te=[],O=[];for(let[fe,pe,oe,re]of $){let n=.39+.083*re,p=fe*n-.11*b,g=pe*n+.08*v;Q.push(s.point(x+p,be(p,g)+.036*oe*ce,l+g,7695449));let T=x+.87*p,R=l+.89*g;te.push(s.point(T,Z,R,3750446,.65)),O.push(M.point(T,Z,R,3691861,.81+.15*oe))}s.strip(q,Q),s.strip(Q,te),M.fan(O,M.point(x-.09*b,Z,l+.05*v,5799040))}else if(G>=2){let Z=q.length,Q=Z/2,te=.09*b*K(A),O=.1*v*ee(A),fe=be(te,O),pe=.038*ce,oe=s.point(x+te,fe-2*pe,l+O,3157033,.53);for(let re of[1,-1]){let n=s.point(x+te-_*re*pe,fe+re*pe*.45,l+O+B*re*pe,ie,1.08),p=re>0?0:Q;for(let g=p;g<p+Q;g++)s.tri.push(q[g],n,q[(g+1)%Z]);s.tri.push(q[p],oe,n,n,oe,q[(p+Q)%Z]),z==="gravel"&&re===(X>0?1:-1)&&d(s,q.slice(p,p+4),n,A)}}else s.fan(q,s.point(x,C+.042*ce,l,ie,1.08))}function d(s,x,l,b){let{p:v}=s;for(let C=0;C<(t?5:12);C++){let V=b+2.4*C,D=.24+.51*(C%4)/3+.06*K(V),G=.5+.42*ee(V),E=Math.floor(C/4),z=(.095+.042*K(3.7*V))*(1-.19*E),A=$=>(1-D)*v[3*l+$]+D*((1-G)*v[3*x[E]+$]+G*v[3*x[E+1]+$]),B=A(0),_=A(1),ie=A(2),ce=[],X=[],ge=Dt[(C+Math.floor(At(b)))%Dt.length];for(let $=0;$<5;$++){let be=V+$*1.257,q=.79*z*ee(be),Z=1.13*z*K(be);ce.push(s.point(B+q,_-.42*q-.28*z,ie+Z,ge,.44)),t||X.push(s.point(B+.66*q,_-.28*q+.38*z,ie+.66*Z,ge,.96))}t||s.strip(ce,X),s.fan(t?ce:X,s.point(B+.09*z,_+.66*z,ie,ge,1.06))}}let y=t?2:3;for(let s=-12;s<=12;s++){let x=1.98*s+.32*K(s*1.48),l=S(x),b=K(2.12*s+.4),v=5.32+.27*b,C=-.02-.97*(v-4.2),V=.31*K(s*.79)-.17;f(l,v,x,.86+.16*ee(s),1.36+.28*b,C+.43+.13*b,1.57,V,t?1:2,.63),f(l,v+1.23,x+.49,1.12+.24*b,1.45-.32*b,C-.49+.19*ee(s),2.45,V+.17,y,.42,"gravel"),(!t||s%2===0)&&f(l,v+.74,x-.75,.53,.73,C-.01,1.49,V-.36,1,.52)}for(let[s,x,l,b,v]of[[-24,8.9,1.6,1.1],[-20,8.1,1.47,.64,1],[-16.6,9,1.8,1.03],[-12.4,8.2,1.34,.75],[-9.2,8.7,1.58,.86,1],[-6.8,9.6,1.22,.48],[-2.5,8.16,1.75,1.23],[.3,9.32,1.56,.69,1],[3.6,8.5,1.23,.62],[6.1,8.6,1.49,1.04],[10.4,9.18,1.81,.81,1],[13,8.2,1.53,.89],[16.7,8.94,1.25,.58],[19.7,8.45,1.63,1.09,1],[23.2,9.21,1.72,.81]]){let C=S(s),V=.35*K(s)-.32;f(C,x,s,l,.94*l,Re+b,b+.91,V,y,v?0:.18,v?"pool":""),f(C,x+.66*l,s+.96*l,.67*l,.56*l,Re+.46*b,1.34,V+.22,1,.12),f(C,x+l,s-.58*l,.54*l,.74*l,Re+.34*b,1.18,V-.12,t?0:1,.09),t||f(C,x+1.31*l,s-.92*l,.48,.41,Re+.16,.86,V+.57,0)}for(let s of[-1,1])for(let x=0;x<14;x++){let l=s*(27+4.9*x),b=6.84+1.85*K(.87*x+s),v=ee(x*2.46);f(S(l),b,l,2.16+.46*v,3.48,Re+1.23+.65*v,3.21,.34*v,t?0:1,.16),f(S(l),b+2.61,l+1.61,1.92,2.25+.65*v,Re+.57-.26*v,1.92,-.58,0,.19)}let F=1.79-r;for(let[s,x,l,b,v]of[[41.97,F,2.63,3.21,.23],[16.2,-19,2.51,1.89,.91],[13.45,-7.63,1.56,2.38,.64],[20.3,-4.61,1.83,1.17,.39],[14.26,1.48,2.06,1.43,.72],[11.86,8.52,1.25,1.56,.36],[17.32,14.24,2.39,1.84,.69],[13.58,21.1,1.62,2.85,.93],[25.6,24.12,2.17,1.26,.42]]){let C=m.length===0,V=.31*ee(x);m.push([s,x,l,b]),f(i,s,x,.82*l,.82*b,Re+v,v+.86,V,y,C?0:.09);let D=C?11:5;for(let G=0;G<D;G++){let E=V+G*2*Math.PI/D,z=.78+.12*ee(3*E),A=.35+.11*K(4*E+x),B=s+z*l*ee(E),_=x+z*b*K(E);f(i,B,_,A*l,(.63-A*.55)*b,Re+v*(.64+.38*K(3*E))+.06,.98+v,V+.23*K(E),t?0:1,.06),(!t||C)&&f(i,s+1.17*l*ee(E),x+1.13*b*K(E),.17*l,.21*b,Re+.14+.084*ee(G),.78,E,0)}}return h.mount(e,c,"해식대 북쪽",!0),u.mount(e,c,"해식대 남쪽",!0),i.mount(e,c,"상생의 손과 여",!0),M.mount(e,new ae({vertexColors:!0,roughness:.13}),"조수 웅덩이",!1),o}var so=[[[-.09,6.38,-2.62],[-.61,6.97,-2.68],.39],[[.3,6.92,-1.56],[-.3,7.61,-1.59],.45],[[.59,7.14,-.36],[-.01,7.87,-.32],.47],[[.26,6.87,1.01],[-.33,7.47,1.16],.43],[[-.58,5.15,2.26],[-1.09,6.07,1.98],.54]],st=e=>Math.exp(-e*e);function io(e,t){let{position:a,castSurface:r}=e.attributes,c=new le,h=new le,u=new le;for(let[i,M,o]of so){let m=new le(...i),S=new le(...M).sub(m),f=S.length();S.normalize(),u.set(0,0,1).cross(S).normalize().negate(),h.crossVectors(u,S);for(let d=0;d<a.count;d++){if(a.getY(d)<i[1]-.8||a.getY(d)>M[1]+.72)continue;c.fromBufferAttribute(a,d).sub(m);let y=c.dot(h)/o,F=c.dot(u)/o,s=1-ye.smoothstep(y*y+F*F,1.21,1.96);if(!s)continue;let x=(c.dot(S)+.045*y+.055*y*y)/f;if(x<-.75||x>1.6)continue;let l=st(x/.235)+.74*st((x-1)/.2),b=st((x-.49)/.29)+.62*st((x+.42)/.25),v=s*(t?.8:1),C=ye.smoothstep(F,.02,.84),V=v*o*y*(.083*l-.056*b),D=v*o*C*(.054*l-.018*b);c.fromBufferAttribute(a,d).addScaledVector(h,V).addScaledVector(u,D),a.setXYZ(d,c.x,c.y,c.z);let G=v*l*(.55*C+.45*Math.abs(y)),E=r.getX(d);r.setY(d,Math.min(1,r.getY(d)+.36*G*(1-E)))}}a.needsUpdate=r.needsUpdate=!0,e.computeVertexNormals(),e.boundingBox&&e.computeBoundingBox(),e.boundingSphere&&e.computeBoundingSphere()}function Lt(e,t){io(e.geometry,t);let a=e.material,r=e.material=a.clone(),c=a.onBeforeCompile;r.onBeforeCompile=(h,u)=>{c.call(a,h,u),h.vertexShader=h.vertexShader.replace("breakers(p,castTime-.86)-.057","max(breakers(p,castTime-.86)-.057,breakers(p,castTime-1.65)-.135)"),h.fragmentShader=h.fragmentShader.replace("float tarnish=",`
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
        vec3 du=-dFdx(vViewPosition)`)},r.customProgramCacheKey=()=>`homigot-cast-${t?0:1}`}function _t(e){let t=e.onBeforeCompile;e.onBeforeCompile=(a,r)=>{t(a,r),a.vertexShader=a.vertexShader.replace("if(castPos.y < -1.1)","if(false)"),a.fragmentShader=a.fragmentShader.replace("vec3 coating=mix(alloy,oxide,tarnish);",`
   float shelter=smoothstep(.03,.43,bloom+.62*runs+.24*grain+.41*cavity);
   vec3 aged=mix(vec3(.154,.13,.07),vec3(.179,.196,.096),.56+.44*bloom);
   vec3 coating=mix(aged,oxide,shelter*.67);
   coating=mix(coating,alloy,.46*polish);`)},e.customProgramCacheKey=()=>"homigot-land-aged"}var co=`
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
`;function jt({scene:e,renderer:t,root:a,camera:r}){let c,h,u;return{tick(){if(u||(c=e?.getObjectByName("Local atmosphere"),!c))return;h=c.material;let i="/* LOCAL_SKY_RADIANCE */";if(h.fragmentShader.split(i).length!==2)throw Error("호미곶 · 대기 셰이더 연결");u=new vt({uniforms:h.uniforms,defines:h.defines,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader.replace(i,co),side:h.side,depthWrite:!1}),c.material=u,a&&r&&t?.compile?.(a,r,e)},dispose(){u&&(c.material===u&&(c.material=h),u.dispose(),u=null)}}}var Je=`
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
`;var Pt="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";/*! Open Water · https://github.com/Leonxlnx/open-water · technical reference only. No audio included.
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
*/function lo(){let e=atob(Pt),t=new Uint8Array(e.length*2);for(let r=0;r<e.length;r++){let c=e.charCodeAt(r);t[2*r]=(c>>4)*17,t[2*r+1]=(c&15)*17}let a=new Mt(t,96,96,Ke);return a.wrapS=a.wrapT=$e,a.generateMipmaps=!0,a.minFilter=Ye,a.magFilter=He,a.needsUpdate=!0,a}function po(e){let t=e?.8:.5;function a(i,M){let o=[];for(let m=0;m<=Math.ceil((M-i)/t);m++)o.push(i+m*t);for(let m=t;o[o.length-1]<9400;m*=1.29)o.unshift(o[0]-m),o.push(o[o.length-1]+m);return o}let r=a(3,53),c=a(-30,30),h=new Le(1,1,r.length-1,c.length-1),u=h.attributes.position;for(let i=0;i<c.length;i++)for(let M=0;M<r.length;M++)u.setXYZ(i*r.length+M,r[M],0,c[i]);return h.deleteAttribute("uv"),h.deleteAttribute("normal"),h.computeBoundingSphere(),h}var fo=`
 #include <common>
 #include <logdepthbuf_pars_vertex>
 ${Je}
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
  // Beyond the displacement envelope both interpolants are exactly zero.
  if(fade==0.){
   swell=vec3(0.);white=vec2(0.);
  }else{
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
  }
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
`,uo=`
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
`,ho=`
 // The wash weight vanishes at 135 m. Keep implicit texture derivatives
 // outside this non-uniform branch; skip the nine reef distances and lace.
 vec2 flow=p+seconds*vec2(.61,.145)+.31*(chop.rg-.5)+swell.xy*.61;
 vec2 cells=flow*vec2(.55,.67);
 vec2 cx=dFdx(cells),cy=dFdy(cells);
 #ifndef SMALL
  vec2 fineCells=(turn*flow)*1.54+.04*crossSea.gb;
  vec2 fx=dFdx(fineCells),fy=dFdy(fineCells);
 #endif
 if(D<135.){
 // Depth reconstruction picks up detailed geology. Elliptic distances keep
 // wash moving around both sides of exposed reefs beyond the mirror frustum.
 float shore=p.x-9.3-1.21*sin(.63*p.y)-1.67*(gust.b-.5)+24.*smoothstep(25.,36.,abs(p.y));
 for(int i=0;i<REEFS;i++){
  vec4 r=reef[i];vec2 q=(p-r.xy)/r.zw;
  shore=min(shore,(length(q)-.81)*min(r.z,r.w));
 }
 float nearRock=min(shore,mix(16.,gap,shallow));
 float cell=textureGrad(membrane,cells,cx,cy).r;
 #ifndef SMALL
  if(quality>.78)cell=.69*cell+.31*textureGrad(membrane,fineCells,fx,fy).r;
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
 }
`;function xo(e,t){let a=e.onBeforeCompile,r=e.customProgramCacheKey();e.customProgramCacheKey=()=>r+":homigot-swash",e.onBeforeCompile=function(c,h){a.call(this,c,h),c.uniforms.surfTime=t,c.vertexShader=Je+`uniform float surfTime;varying vec2 waterline;
`+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
   vec3 land=(modelMatrix*vec4(position,1.)).xyz;
   float now=breakers(land.xz,surfTime);
   float last=breakers(land.xz,surfTime-.86)-.057;
   last=max(last,breakers(land.xz,surfTime-1.65)-.135);
   waterline=land.y+3.43-vec2(now,max(now,last));`),c.fragmentShader=`varying vec2 waterline;
`+c.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
   float shell=texture2D(map,vMapUv*.42).g-.36;
   float wet=1.-smoothstep(.035,.47,waterline.y+.26*shell);
   float salts=1.-smoothstep(.22,1.3,waterline.x+.78*shell);
   diffuseColor.rgb*=mix(vec3(1.),vec3(.43,.57,.48),salts)*(1.-.39*wet);
   roughnessFactor=mix(roughnessFactor,.105+.073*abs(shell),wet);`)}}function Zt(e,t){let{low:a,renderer:r,water:c}=e,h=a||!r?.extensions?.has?.("EXT_color_buffer_float"),u=c(-3.43,{color:999508,wave:.91,foam:!0}),i=u.material;u.geometry.dispose(),u.geometry=po(h),h&&(i.defines.SMALL=1),i.defines.REEFS=t.reefs.length,i.uniforms.membrane={value:lo()},i.uniforms.reef={value:t.reefs.map(y=>new Ft(...y))};for(let y of t)xo(y,i.uniforms.seconds);i.vertexShader=fo;let M=i.fragmentShader,o=M.indexOf("#ifdef SURF"),m=M.indexOf("#endif",o),S="/* LOCAL_WATER_LIGHT */",f="/* LOCAL_DIRECT_LIGHT */";if(o<0||m<0||M.split(S).length!==2||M.split(f).length!==2)throw Error("호미곶 · 포말 셰이더 연결");let d=M.slice(0,M.indexOf(f)).replace(S,mo);return i.fragmentShader=`varying vec2 white; uniform vec4 reef[REEFS]; uniform sampler2D membrane;
`+d+uo+ho+M.slice(m+6),jt(e)}var{sin:xe,cos:ze,PI:Jt,exp:go,abs:De}=Math,U=e=>go(-e*e),L=(e,t,a)=>ye.smoothstep(a,e,t);function mt({points:e,faces:t}){let a=e.length/6,r=t.length/4,c=new Map,h=new Float32Array((a+3*r)*6),u=new Uint16Array(r*16),i=new Uint8Array(a),M=new Uint16Array(4),o=0;for(let m=0;m<r;m++){let S=a+m;for(let f=0;f<4;f++){let d=t[m*4+f],y=t[m*4+(f+1)%4],F=d<y?d*a+y:y*a+d,s=c.get(F);if(s===void 0){s=a+r+c.size,c.set(F,s);for(let x=0;x<6;x++)h[6*s+x]=(e[6*d+x]+e[6*y+x])*.25}M[f]=s,i[d]++;for(let x=0;x<6;x++)h[6*S+x]+=e[6*d+x]*.25}for(let f=0;f<4;f++){let d=t[m*4+f],y=t[m*4+(f+1)%4],F=M[f];u[o++]=d,u[o++]=F,u[o++]=S,u[o++]=M[(f+3)%4];for(let s=0;s<6;s++)h[6*F+s]+=h[6*S+s]*.25,h[6*d+s]+=e[6*y+s]+h[6*S+s]}}for(let m=0;m<a;m++){let S=i[m];for(let f=6*m;f<6*m+6;f++)h[f]=h[f]/(S*S)+e[f]*(1-2/S)}return{points:h,faces:u}}var Mo=[[0,0,0,1.49,1.14],[.12,0,0,1.48,1.13],[1.31,.07,.05,1.31,.98],[2.53,.12,.15,1.095,.786],[3.04,.11,.145,1.16,.748],[3.54,.08,.05,1.08,.665],[4.02,.02,-.15,1.42,.76],[4.58,-.08,-.37,1.7,.695],[5.14,-.2,-.57,1.875,.57],[5.61,-.26,-.685,1.96,.475],[5.91,-.29,-.655,1.985,.41]],yo=[[[-1.81,5.55,-.1],[-2.21,6.46,.25],[-2.28,7.22,.89],[-2.29,7.68,1.45]],[[-.86,5.86,-.5],[-1.14,7.04,-.14],[-1.19,7.86,.55],[-1.03,8.34,1.29]],[[.17,5.98,-.66],[.04,7.29,-.41],[.09,8.12,.26],[.17,8.53,1.09]],[[1.2,5.88,-.4],[1.4,6.97,-.1],[1.58,7.7,.58],[1.63,8.08,1.32]],[[2.18,4.16,.09],[2.44,5.31,.73],[2.36,6.25,1.31],[1.975,6.97,1.88]]],So=[[.124,1.035],[.297,.885],[.422,1.055],[.553,.817],[.706,.956],[.804,.874],[.92,.79],[.978,.55]],To=[.39,.449,.469,.433,.539],ut=(e,t,a)=>new le(e,t,a);function bo(e){let t=[],a=[],r=[];function c(o,m,S,f=0,d=0,y=0){return t.push(o,m,S,f,d,y),t.length/6-1}function h(o,m,S=!1){for(let f=0;f<m.length;f++){if(S&&(f===8||f===9))continue;let d=(f+1)%m.length;a.push(o[f],o[d],m[d],m[f])}}function u(o,m,S=!1){for(let f=0;f<o.length;f+=2){let d=o[f],y=o[f+1],F=o[(f+2)%o.length];S?a.push(F,y,d,m):a.push(d,y,F,m)}}for(let[o,[m,S,f,d,y]]of Mo.entries()){let F=[],s=L(3,5.31,m),x=L(4.57,5.9,m);for(let l=0;l<20;l++){if(o===6&&l===9){F.push(null);continue}let b=(l-4)*Jt/10,v=l<=8?l:l===9?8:l===19?0:18-l,C=(v-4)/4,V=l<=8?1:l>=10&&l<=18?-1:0,D=V&&De(C)===1?.83:1,G=S+d*((1-s)*xe(b)+s*C*(V?.975:1.03)),E=m+x*(-.295*C*C+.185*C+(v%2?.108:-.05)),z=y*((1-s)*ze(b)+s*D*V),A=f+z+C*C*s*(.426-.181*C)+x*V*(v%2?.105:-.074);F.push(c(G,E,A))}o?h(r[o-1],F,o===6||o===7):u(F,c(0,0,0),!0),r.push(F)}let i=r.at(-1),M=[i[19]];for(let o=2;o<=6;o+=2){let m=i[o]*6,S=i[18-o]*6;M.push(c(t[m],t[m+1]-(o===2?.202:o===4?.148:.175),.42*t[m+2]+.58*t[S+2]))}M.push(i[9]);for(let[o,m]of yo.entries()){let S=o*2,f=o===4,d=f?[r[7][8],r[6][8],r[5][8],r[5][9],r[5][10],r[6][10],r[7][10],r[7][9]]:[i[S],i[S+1],i[S+2],M[o+1],i[16-S],i[17-S],i[18-S],M[o]],y=new xt(m.map(([s,x,l],b)=>ut(s+(e?0:(o-1.55)*.028*b),x,l+(e?0:.036*b*b))));for(let[s,x]of So){let l=y.getPointAt(s),b=y.getTangentAt(s),v=ut(1,0,0);f&&v.set(.65,-1+1.1*s,s*.87);let C=v.clone().cross(b).normalize();v.crossVectors(b,C);let V=[];for(let D=0;D<8;D++){let G=(D-1)*Jt/4+(f?.285:.135*(o-1.7))*s,E=xe(G),z=ze(G),A=To[o]*x*(D%2?1.058:1.19),B=l.clone().addScaledVector(v,A*E).addScaledVector(C,A*z*(z>0?1.11:.94-.115*L(.73,.92,s))).addScaledVector(b,.049*z*L(.75,.985,s));V.push(c(B.x,B.y,B.z,f?-s:s,E,z))}h(d,V),d=V}let F=y.getPointAt(1).addScaledVector(y.getTangentAt(1),.045);u(d,c(F.x,F.y,F.z,f?-1.03:1.03,0,0))}return{points:t,faces:a}}var Wt=[.421,.705],vo=[.365,.687];function Ro(e,t,a,r,c,h,u,i){let M=0,o=0,m=0,S=i?.035:.044;if(r<.12){let f=L(-.39,.23,a+.67*L(3.57,5.7,t)),d=1-f,y=U((t-3.3)/1.3),F=L(3.22,4.15,t)*(1-L(5.2,5.9,t)),s=.17+.455*(t-4.29)**2+.016*xe(9*t),x=U((e+.22)/.84)*U((t-4.86)/.68);M+=f*F*(.31*U((e-s-.55)/.68)+.203*U((e+1.16+.24*(t-4.3))/.485)-.137*x),M+=f*(.139*U((e-.56-1.08*(t-3.74))/.54)*U((t-4.14)/.67)-.087*U((e-1.42)/.335)*U((t-5.06)/.36)),m=f*(.42*x+.57*U((e-1.44)/.47)*U((t-5.24)/.6));let l=i?.085:.059;o+=f*F*(U((e-s+.05)/l)+.41*U((e-s+.173)/(.82*l)));let b=t-4.88-.325*e+.086*e*e+.026*xe(6*e);if(o+=f*U((e+.7)/1.08)*U((t-5.19+.069*e-.13*e*e)/l),o+=f*U((e-.1)/1.12)*(U(b/l)+.49*U((b-.14+.12*e)/(.84*l))),o+=f*U((e+.32)/.37)*U((e+.4-.21*(t-4.39)**2)/l)*U((t-4.3)/.64)*.53,o+=f*U(e/.85)*(U((t-3.49-.083*e*e-.081*e)/l)+.68*U((t-3.28+.074*e)/l)),f&&t>4.66){let C=e+.285,V=t-5.56+.083*C*C-.092*C;M+=f*U(V/.237)*(.082-.048*ze(6.47*C))*L(4.66,5.18,t)}if(M+=y*(.096*f*U((e+.16-.105*(t-3))/.164)+.074*U((e-.41+.15*(t-3))/.136)),M+=.126*U((e+1.012)/.225)*U((t-3.115)/.215),M+=.096*U((e-1.14)/.24)*U((t-3.29)/.278),M+=f*.082*U((e+.694+.34*(t-3.5))/.247)*U((t-3.62)/.5),M+=f*U((t-1.89)/1.27)*(.066*U((e-.69+.14*t)/.222)+.052*U((e+.74-.172*t)/.115)),d>0){for(let V=0;V<4;V++){let D=e+.13-(V-1.65)*(.38+.226*(t-3.22));M+=d*(.067*U(D/.152)*U((t-4.54)/1.61)+.118*U(D/.31)*U((t-5.8+.043*e*e)/.24))}let C=e+.46-.123*xe(3*t)-.053*xe(6.2*t)-.19*(t-3);M+=d*(.047*U(C/.074)*U((t-3.16)/2.5)+.033*U((C+.64*(t-4.3))/.062)*U((t-4.88)/.61))}let v=1-L(0,.12,r);M*=v,o*=v,m*=v}if(r>.04){let f=L(.01,.71,h),d=L(.1,.62,-h),y=r+.034*c*c-.012*c+.004*xe(18*e),F=1-(u?L(2.04,2.32,e):L(1.84,2.13,-e)),s=i?.009*F:0;S=ye.lerp(.049,S,F);for(let v=0;v<2;v++){let C=u?ye.lerp(Wt[v],vo[v],F):Wt[v],V=y-C;o+=f*(U(V/(.017+s))+.45*U((V-.048)/(.014+s))),o+=.39*d*(U((V+.035)/(.012+s))+U((V-.017)/(.013+s))),M+=(.052*d+.022*c*c)*U(V/.044)}let x=U((r-.245)/.107),l=U((r-.56)/.089);o+=.8*f*U((y-.121)/(.019+s))*(u?1-F:1),M+=f*(.051*U((r-.861)/.083)+.025*U((r-.29)/.093)),M+=F*(f*((u?.074:.025)*x+.048*l)-c*c*(u?.012:.033)*x);let b=u?-c:c*(e+.3)<0?De(c):De(c)*(1-L(.7,1.38,De(e+.3)));if(m+=L(.03,.14,r)*(1-L(.15,.58,r))*L(.1,.83,b),d&&r>.735){let v=((c/(u?.63:.564))**4+((r-.867+.009*c*c)/.087)**4)**.25;M+=d*.033*(1-L(.82,1.05,v)),o+=d*.72*U((v-1.07)/.129)}}return[M-S*o,Math.min(1,m+.68*o)]}function Fo(e,t){let a=mt(mt(bo(e)));t||(a=mt(a));let{points:r,faces:c}=a,h=r.length/6,u=new Ue,i=new Float32Array(h*3),M=new Uint8Array(h*2),o=new Uint16Array(c.length*1.5);for(let d=0,y=0;d<c.length;d+=4){let F=c[d],s=c[d+1],x=c[d+2],l=c[d+3];o[y++]=F,o[y++]=s,o[y++]=x,o[y++]=x,o[y++]=l,o[y++]=F}for(let d=0;d<h;d++)for(let y=0;y<3;y++)i[3*d+y]=r[6*d+y];u.setIndex(new Qe(o,1)),u.setAttribute("position",new Qe(i,3)),u.computeVertexNormals();let m=u.attributes.normal.array,S=0;for(let d=0;d<h;d++){let y=3*d,F=i[y],s=i[y+1],x=i[y+2],l=r[2*y+3],b=De(l),[v,C]=Ro(F,s,x,b,r[2*y+4],r[2*y+5],l<0,t),V=xe(4*F+3*s+xe(8*x))*xe(5*x-4*s)+.52*ze(11*F+9*s)*xe(12*x+3*F),D=L(5.12,5.44,s)*(1-L(.025,.128,b)),G=(v+.012*V+.004*xe(27*F+11*x)*ze(21*s-7*x))*L(.06,.4,s)*(1-D),E=e?1:.735,z=(e?1:.53)*(.241*L(0,3.46,s)-.65*L(3.37,6.69,s));i[y]=(e?-1:1)*E*(x+G*m[y+2]-.22*L(3.22,6.3,s)),i[y+1]=s+G*m[y+1]-(e?0:1.26*L(0,3.67,s)),i[y+2]=E*(F+G*m[y]+z),S=Math.max(S,i[y+1]);let A=D*L(5.42,5.9,s)*L(-.28,.62,ze((F+.29)*6.48))*(1-L(1.5,1.92,De(F+.29))),B=Math.min(1,C+.67*A+.78*(1-L(0,.165,s)));M[d*2]=Math.round(255*B),M[d*2+1]=Math.round(255*(1-B)*L(.009,.114,v+.023*V+.037*L(.78,.925,b)))}if(!e)for(let d=0;d<o.length;d+=3){let y=o[d];o[d]=o[d+1],o[d+1]=y}let f=(e?8.5:5.5)/S;for(let d=1;d<i.length;d+=3)i[d]*=f;return u.setAttribute("castSurface",new Qe(M,2,!0)),u.computeVertexNormals(),u}function Co({sun:e=ut(.876,.065,.477),clock:t=new _e(0),solarRGB:a=new _e(new Me(1,.48,.19))}){let r=new Uint8Array(32768),c=713;for(let i=0;i<r.length;i++)c=Math.imul(c,1664525)+1013904223>>>0,r[i]=c>>>24;let h=new gt(r,32,32,32);h.format=Ke,h.wrapS=h.wrapT=h.wrapR=$e,h.magFilter=He,h.minFilter=Ye,h.generateMipmaps=!0,h.needsUpdate=!0;let u=new ae({metalness:.74,roughness:.39});return u.onBeforeCompile=i=>{i.uniforms.castNoise=new _e(h),i.uniforms.castSun=new _e(e),i.uniforms.castTime=t,i.uniforms.castTint=a;let M=`varying vec4 castPos; varying vec4 castWear;
`;i.vertexShader=Je+`uniform float castTime; attribute vec2 castSurface;
`+M+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
       castPos=vec4(position,1.-step(0.,modelMatrix[3].y));
       castPos.y+=modelMatrix[3].y;
       castWear=vec4(castSurface,normal.y,0.);
       // The foamy waterline and bronze share the exact spectral phases.
       // Skip the two wave samples entirely above the splash zone.
       if(castPos.y < -1.1){
         vec2 p=(modelMatrix*vec4(position,1.)).xz;
         castWear.w=max(breakers(p,castTime),breakers(p,castTime-.86)-.057);
       }`),i.fragmentShader=M+`
      uniform highp sampler3D castNoise;
      uniform vec3 castSun;
      uniform vec3 castTint;
    `+i.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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
        #include <opaque_fragment>`)},u.addEventListener("dispose",()=>h.dispose()),u}function qt(e,t,a={}){let r=Co(a);function c(h,u,i,M,o){let m=new Ce(Fo(h,t),r);return m.name=h?"Homigot • Sea right hand":"Homigot • Land left hand",m.castShadow=m.receiveShadow=!0,m.position.set(u,i,M),m.rotation.y=o,e.add(m),m}return c(!1,0,.72,0,-.21),c(!0,120.77,-3.04,1.79,-.275)}function Vo(e,t){let a=e.geometry,{position:r,normal:c,castSurface:h}=a.attributes,u=a.index.array,i=new Float32Array(r.count),M=new Float32Array(r.count);for(let o=0;o<u.length;o++){let m=u[o],S=u[o%3===2?o-2:o+1],f=r.getX(m)-r.getX(S),d=r.getY(m)-r.getY(S),y=r.getZ(m)-r.getZ(S);i[m]+=f*c.getX(m)+d*c.getY(m)+y*c.getZ(m),M[m]+=f*f+d*d+y*y}for(let o=0;o<r.count;o++){let m=r.getX(o),S=r.getY(o),f=r.getZ(o),d=Math.tanh(.69*i[o]/(1e-4+M[o])),y=Math.sin(13*m+9*f+1.3*S+Math.sin(6*f-S)),F=Math.max(0,-d),s=Math.max(0,d);h.setXY(o,Math.min(1,h.getX(o)+.38*F),Math.min(1,h.getY(o)+s*(.34+.12*y)));let x=(t?.009:.013)*d*(1+.26*y)*ye.smoothstep(S,.16,1)*(1-ye.smoothstep(S,5,5.5));r.setXYZ(o,m+x*c.getX(o),S+x*c.getY(o),f+x*c.getZ(o))}a.computeVertexNormals()}function No(e,t){let{position:a,normal:r}=e.geometry.attributes,c=[],h=new le(0,1,0),u=new le,i=new we,M=new Tt([[1,-.64],[.89,.29],[.58,.74],[.32,.59],[.24,.02]].map(d=>new Rt(...d)),t?5:7),o=[],m=new Me;for(let d=0;d<M.attributes.position.count;d++)m.setHex([5457977,12167820,15590861,9863780,3551013][d%5]).toArray(o,3*d);M.setAttribute("color",new ve(o,3));for(let d=0;d<a.count;d++){let y=a.getY(d),F=a.getX(d),s=a.getZ(d);y<.28||y>.97+.18*Math.sin(5*F+2*s)||Math.sin(11*F-6*s+3*y)<-.18||c.push(d)}let S=Math.min(t?44:122,c.length),f=new Fe(M,new ae({vertexColors:!0,roughness:.57}),S);for(let d=0;d<S;d++){let y=c[Math.floor(d*c.length/S)];i.position.fromBufferAttribute(a,y),u.fromBufferAttribute(r,y),i.quaternion.setFromUnitVectors(h,u),i.scale.setScalar(.044+.025*Math.sin(17*y)),i.updateMatrix(),f.setMatrixAt(d,i.matrix)}f.name="상생의 손 · 조간대 따개비",f.receiveShadow=!0,e.add(f)}function Qt(e){let{root:t,low:a,light:r,grid:c,random:h,stone:u}=e,i=new Be,M=-me;t.add(i),i.position.set(-78.8,-.73,-M);let o=qt(i,a,r);for(let x of i.children)x!==o&&(x.position.y-=i.position.y),Vo(x,a);Lt(o,a),_t(i.getObjectByName("Homigot • Land left hand").material),No(o,a);let m=u(16777215,1.17);m.roughness=.76,m.normalScale.set(.52,.52),m.onBeforeCompile=x=>{x.fragmentShader=x.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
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
   roughnessFactor=clamp(roughnessFactor+.07*worn,.16,1.);`)};let S=new Fe(new Ie(1.569,.26,1.035),m,768),f=new Xe,d=new Me;for(let x=0;x<16;x++)for(let l=0;l<48;l++){let b=x*48+l;S.setMatrixAt(b,f.makeTranslation(4.2-x*1.58-l%2*.42,-.13-h()*.003,(l-23.5)*1.045)),S.setColorAt(b,d.setHex(9144194).multiplyScalar(.77+h()*.23))}S.material.vertexColors=!1,S.receiveShadow=!0,t.add(S);let y=(x,l)=>{let b=4.2-24.8*ye.smoothstep(Math.abs(l),24,35);return-.029+Math.max(-6,Math.min(0,b-x)*.97)+Math.min(3,Math.pow(Math.max(0,-x-277)*.019,2))};c(-300,12,-140,140,a?76:144,60,y,()=>9670275,u(16777215,.63)).receiveShadow=!0,Et(e,M),Gt(e,M);let F=Zt(e,Bt(e,M)),s=wt();return{...F,height:It,nav:Ut,trail:s,offset:-3,photo:{...Ze[1],fov:42,title:"상생의 손 · 손바닥과 수평선"},dispose(){s.dispose(),F.dispose?.()}}}worldResult=Qt(worldContext);worldResult.schedule={dawn:1798754905332,rise:1798756345332,contact:1798756345332,full:1798756554687,end:1798757068479};
return worldResult}
