/*homigot*/export function build(worldContext){let worldResult;
var Pe=Z("BoxGeometry");var it=Z("BufferAttribute"),ze=Z("BufferGeometry");var kt=Z("CanvasTexture");var It=Z("CatmullRomCurve3");var ye=Z("Color");var Ke=Z("CylinderGeometry");var Gt=Z("Data3DTexture");var Et=Z("DataTexture");var At=Z("DoubleSide");var Ce=Z("Float32BufferAttribute");var Ze=Z("Group");var Ie=Z("InstancedMesh");var vt=Z("LOD"),Dt=Z("LatheGeometry");var ct=Z("LinearFilter");var lt=Z("LinearMipmapLinearFilter");var Fe=Z("MathUtils");var pt=Z("Matrix4");var Ge=Z("Mesh"),zt=Z("MeshBasicMaterial");var pe=Z("MeshStandardMaterial");var Je=Z("Object3D");var We=Z("PlaneGeometry");var dt=Z("RedFormat");var ft=Z("RepeatWrapping");var Bt=Z("SRGBColorSpace");var Lt=Z("ShaderMaterial");var $e=Z("Uniform");var _t=Z("Vector2"),Y=Z("Vector3"),jt=Z("Vector4");function Z(e){return worldContext.T[e]}var{abs:Ve,hypot:Ct,round:Qe,min:bt,max:Pt}=Math,Te=41.97*Math.tan(.4935-.105)-1.79,ut=Te-77,Vt=(e,t)=>t*(44+11*(.5+.5*Math.sin(43*e+t*8.35)));function Zt(e,t,c){if(e>-21)return!1;let r=e+78.8,l=t-Te,m=Ve(l);if(r*r+l*l<(4.35+c)**2||(r-41)**2+(l+63)**2<(4.65+c)**2)return!0;if(m>22&&m<34){let x=a=>Ve(r-a+16*Pt(0,bt(7,Qe((a-r)/16))));if(Ve(m-30)<3.39+c&&x(46)<7.39+c||Ve(m-24)<.82+c&&x(50)<1.61+c||Ve(m-24)<.58+c&&x(54)<.58+c)return!0}if(m>42&&m<57){let x=Pt(0,bt(23,Qe((28-r)/6.1)));if((28-x*6.1-r)**2+(Vt(x,Math.sign(l))-l)**2<(1.12+c)**2)return!0}return!1}function mo(e,t,c){let r=e-67.2,l=t-ut;return e>=-22&&r<=0&&Ve(l)<(e<24.6?1.77:1.03)-c||r*r+l*l<(3.73-c)**2||(r-24.5)**2+(l-12.3)**2<(5.84-c)**2?!0:r>=0&&r<=24.5&&Ve(l*24.5-r*12.3)<(1.03-c)*27.41}function tt(e,t,c){return e<-204+c||e>98||t<Te-82+c||t>Te+60-c?!1:e>-21.58-c&&(e>4-c||Ve(t)>24.45-c)?mo(e,t,c):!Zt(e,t,c)}function Le(e,t){return Number.isFinite(e)&&Number.isFinite(t)&&tt(e,t,0)}function Jt(e,t){return e>-21&&t<-40?.024:e>-20.7&&Ve(t)<25?0:e>-112.3&&Ve(t-Te)<22?-.01:-.026}function uo(e,t,c){let r=Math.ceil(Ct(t,c)/.085);if(!(!r||!Number.isFinite(r))){t/=r,c/=r;for(let l=0;l<r;l++){let m=e.x+t,x=e.z+c;if(Le(m,x)){e.x=m,e.z=x;continue}if(e.x>67&&e.x<92&&e.z<-40){let a=(t*24.5+c*12.3)/751.54;if(Le(e.x+a*24.5,e.z+a*12.3)){e.x+=a*24.5,e.z+=a*12.3;continue}}Le(m,e.z)?e.x=m:Le(e.x,x)&&(e.z=x)}}}function xo(e,t,c,r,l=!1){let m=Math.ceil(Ct(c,r)/.09);for(let x=1;x<=m;x++){let a=e+c*x/m,v=t+r*x/m;if(l?Zt(a,v,0):!tt(a,v,0))return(x-1)/m}return 1}var Wt={valid:Le,move:uo,sight:xo},ot=[["해맞이광장 · 첫 해",0,0,115.3,1.5],["바다 상생의 손",1.8,10,99.4,1.5],["호미곶등대",-32,-27,344,24],["해상 데크 입구",-24,ut,90,-3],["중간 전망대 · 해안선",67.2,ut,262,2],["끝 전망대 · 동해",91.7,ut+12.3,119,-2],["육지 상생의 손",-62,Te,270,13],["해송 산책길",-108,Te+39,111,0],["국립등대박물관 앞",-138.8,Te-67,0,9],["새천년기념관 앞",-181,Te-11.5,270,14],["남쪽 상가 거리",-64,Te+58,180,10]].map(([e,t,c,r,l])=>({title:e,x:t,z:c,az:r,pitch:l,fov:48})),he=305,mt=he*146,qe=e=>({x:e%he-205,z:Math.floor(e/he)-68}),Rt=(e,t)=>Ct(e.x-t.x,e.z-t.z);function xt(e,t,c){let r=Math.ceil(Rt(e,t)/.14);for(let l=1;l<r;l++){let m=l/r;if(!tt(e.x+(t.x-e.x)*m,e.z+(t.z-e.z)*m,bt(c,.05*l,.05*(r-l))))return!1}return!0}var et,Ft,ht;function ho(e){if(!et){et=new Uint8Array(mt);for(let x=0;x<mt;x++){let a=qe(x);et[x]=+tt(a.x,a.z,.21)}}let t=new Int32Array(mt),c=new Int32Array(mt).fill(-1),r=0,l=Qe(e.x)+205+he*(Qe(e.z)+68);for(let x=-2;x<=2;x++)for(let a=-2;a<=2;a++){let v=l+x+he*a;et[v]&&xt(e,qe(v),0)&&(t[r++]=v,c[v]=v)}let m=[1,-1,he,-he,he+1,he-1,-he+1,-he-1];for(let x=0;x<r;x++){let a=t[x],v=qe(a);for(let n of m){let u=a+n;if(!et[u]||c[u]!==-1)continue;let S=qe(u);tt((v.x+S.x)/2,(v.z+S.z)/2,.13)&&(c[u]=a,t[r++]=u)}}ht=c,Ft={x:e.x,z:e.z}}function Nt(e,t){if(!Le(e.x,e.z)||!Le(t.x,t.z))return[];if(xt(e,t,.2))return[t];(!Ft||Rt(Ft,e)>0)&&ho(e);let c=Qe(t.x)+205+he*(Qe(t.z)+68),r=-1,l=1/0;for(let a=-2;a<=2;a++)for(let v=-2;v<=2;v++){let n=c+a+he*v,u=qe(n),S=Rt(u,t);ht[n]>=0&&S<l&&xt(u,t,0)&&(r=n,l=S)}if(r<0)return[];let m=[t];for(;m.push(qe(r)),ht[r]!==r;)r=ht[r];let x=[];for(let a=m.length-1;a>=0;){let v=x.at(-1)||e;for(;a>0&&xt(v,m[a-1],.18);)a--;x.push(m[a--])}return x}function qt(){let e;function t(c,r){c.clear(),e?.remove(),e=document.createElement("dialog"),e.id="homigotTrail",e.setAttribute("aria-label","호미곶 산책"),e.style.cssText="background:#11232cee;color:#fff6e6;border:1px solid #bfac8d;border-radius:18px;width:min(370px,94vw);max-height:86dvh;padding:18px;box-sizing:border-box;overflow:auto;margin:auto;overscroll-behavior:contain",e.innerHTML=`<style>
  #homigotTrail::backdrop{background:#06172066}
  #homigotTrail button{color:inherit;border:1px solid #ffffff24;background:#ffffff0a;display:flex;align-items:center;justify-content:space-between;width:100%;border-radius:10px;gap:8px;min-height:44px;white-space:normal;word-break:keep-all;font:inherit;font-size:14px;padding:7px 12px;margin-top:5px}
  #homigotTrail button:hover,#homigotTrail button:focus-visible{background:#27525b}
  #homigotTrail span{color:#ffcf9a;font-variant-numeric:tabular-nums;flex:none}
  #homigotTrail h3{font-size:12px;color:#9cd6d7;margin:16px 0 6px}
  </style><div style="display:flex;align-items:center;justify-content:space-between"><strong style="font-size:19px">호미곶 산책</strong><button style="width:auto;margin:0">닫기</button></div><div style="font-size:13px;line-height:1.55;margin-top:6px">목적지를 고르면 걸어가요. 직접 움직이면 안내가 멈춰요.</div>`,e.querySelector("button").onclick=()=>e.close();for(let[l,m]of[["등대와 바닷길",[2,3,4,5]],["광장과 해송길",[6,7,8,9,10]],["일출을 보려면",[0,1]]]){let x=document.createElement("h3");x.textContent=l,e.append(x);for(let a of m){let v=ot[a],n=Nt(r,v),u=document.createElement("button"),S=document.createElement("span"),d=n.reduce((f,y,U)=>{let s=n[U-1]||r;return f+Math.hypot(y.x-s.x,y.z-s.z)},0);u.dataset.stop=a,u.textContent=v.title,u.disabled=!n.length,S.textContent=u.disabled?"경로 없음":d<.15?"현재 위치":`${Math.ceil(d)} m`,u.append(S),u.onclick=()=>{e.close(),c.walk(v)},e.append(u)}}document.body.append(e),e.showModal()}return{label:"호미곶 산책",open:t,route:Nt,outlook:c=>ot.slice(2).find(r=>Math.hypot(c.x-r.x,c.z-r.z)<1.3),dispose(){e?.remove()}}}function Qt({root:e,low:t},c){let r=[],l=new Je,m=new ye;function x(s,h,p,F,R,w,k,j){l.position.set(s-78.8,h,p-c),l.scale.set(F,R,w),l.rotation.y=-k,l.updateMatrix(),r.push([l.matrix.clone(),j])}let a=9012865,v=9531481,n=3620160,u=new pe({roughness:.59}),S=t?16:32,d=new Ie(new Ke(1,1,.52,S),u,2),f=0;function y(s,h,p,F,R){let w=Math.atan2(F-h,p-s),k=Math.cos(w),j=Math.sin(w),D=Math.hypot(p-s,F-h);function z(_,B,P,W,de,fe,$){x(s+_*k-P*j,B,h+_*j+P*k,W,de,fe,w,$)}z(D/2,-.16,0,D,.37,R,v);for(let _ of[-1,1]){let B=_*(R/2-.12),P=Math.ceil(D/(t?2.9:1.7));z(D/2,-.36,B,D,.23,.18,n);for(let W of t?[1.14]:[.39,.72,1.14])z(D/2,W,B,D,.062,.065,a);for(let W=0;W<=P;W++)z(W*D/P,.57,B,.09,1.15,.09,n),t||z(W*D/P,.068,B,.18,.086,.18,a),W%3===0&&z(W*D/P,1.184,B,.15,.054,.14,14133864);z(D/2,.028,B-_*.2,D,.009,.061,12884834);for(let W=2;W<D;W+=6.2)z(W,-2.55,.76*B,.51,4.55,.51,6512987),z(W,-3.29,.76*B,.53,1.09,.53,n)}}y(58,-77,104,-77,4.7),y(104,-77,142,-77,3.2),y(149.8,-75.1,165,-67.46,3.2);for(let[s,h,p]of[[146,-77,4.35],[170.5,-64.7,6.5]]){d.setMatrixAt(f,new pt().makeScale(p,1,p).setPosition(s-78.8,-.24,h-c)),d.setColorAt(f++,m.setHex(v));for(let F=0;F<S;F++){let R=2*Math.PI*F/S,w=s+p*Math.cos(R),k=h+p*Math.sin(R);F%(S/4)===0&&x(s+.65*p*Math.cos(R),-2.5,h+.65*p*Math.sin(R),.85,4.5,.85,R,n);let j=Math.cos(Math.asin(1.6/p)+Math.PI/S);if(!(Math.cos(R-(p>5?3.61:Math.PI))>j||p<5&&Math.cos(R-.47)>j)){x(w,.56,k,.1,1.1,.1,R,n);for(let D of t?[1.14]:[.39,.72,1.14])x(w,D,k,.07,.07,2*p*Math.tan(Math.PI/S)+.01,R,a)}}}d.receiveShadow=!0,e.add(d);let U=new Ie(new Pe,u,r.length);r.forEach(([s,h],p)=>{U.setMatrixAt(p,s),U.setColorAt(p,m.setHex(h))}),U.receiveShadow=!0,u.onBeforeCompile=s=>{s.uniforms.deckZ={value:c-77},s.fragmentShader=`uniform float deckZ;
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
    roughnessFactor=mix(roughnessFactor,.23,splash);`)},U.name="북쪽 해상 전망 데크",e.add(U)}var{cos:ge,sin:ve,PI:K}=Math,gt=2*K,O=15657697,ne=3226174,X=11977155,rt=4282725,Ee=8551283;function Ot({root:e,low:t,stone:c,renderer:r},l){let m=new Ze;m.position.set(-78.8,0,-l),m.name="호미곶 해맞이광장",e.add(m);let x=645627492,a=()=>(x=Math.imul(x,1664525)+1013904223>>>0)/4294967296,v=new pe({roughness:.77}),n=new pe({vertexColors:!0,roughness:.61}),u=new pe({color:16768941,emissive:16759396,emissiveIntensity:1.7}),S=new Pe,d=new Je,f=new ye,y=[],U=[],s=[];function h(i,g,o,M,T,b,C,V,N=0,G=0){d.position.set(g,o,M),d.scale.set(T,b,C),d.rotation.set(G,N,0,"YXZ"),d.updateMatrix(),i.push([d.matrix.clone(),V])}let p=(...i)=>h(y,...i);function F(i,g,o=S,M=v){if(!g.length)return;let T=new Ie(o,M,g.length);return g.forEach(([b,C],V)=>{T.setMatrixAt(V,b),T.setColorAt(V,f.set(C))}),T.name=i,T.receiveShadow=!0,T.castShadow=M===v,m.add(T),g.length=0,T}let R=[],w=[],k=[],j=[];function D(i,g,o,M,T){let b=R.length/3;for(let C of[i,g,o,M])R.push(...C),k.push(C[0],C[2]),f.set(T).toArray(w,w.length);j.push(b,b+1,b+2,b,b+2,b+3)}function z(i,g=n){if(R.length){let o=new ze;for(let[T,b,C]of[["position",R,3],["color",w,3],["uv",k,2]])o.setAttribute(T,new Ce(b,C)),b.length=0;o.setIndex(j),j.length=0,o.computeVertexNormals();let M=new Ge(o,g);M.name=i,M.receiveShadow=!0,M.castShadow=g===n,m.add(M)}F(i,y)}function _(i,g,o,M,T,b,C=1){let V=(N,G,L)=>[i+ve((N-.5)*gt/o)*L/ge(K/o),G,g+ge((N-.5)*gt/o)*L*C/ge(K/o)];for(let[N,G,L]of b){for(let E=0;E<o;E++)D(V(E,M,T),V(E+1,M,T),V(E+1,N,G),V(E,N,G),L);M=N,T=G}}p(-80,-2.026,-12,277,4,272,6907743);for(let i of[-1,1]){let g=l+i*73,o=(M,T)=>p(58.09,.09,(M+T)/2,.78,.22,T-M,Ee);i<0?(o(g-48,-79.35),o(-74.65,g+48)):o(g-48,g+48);for(let M=0;M<32;M++)p(58.24,-1.85,g+M*3-46.5,.76,3.65,2.96,M%3?8486263:7499369)}let B=c(16777215,.83);B.normalScale.set(.39,.39),B.onBeforeCompile=i=>{i.fragmentShader=i.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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
      *(1.+tone*.16+clarity*(.105*lip-.58*joint));`)};function P(i,g,o,M,T,b,C){let V=.5*T/Math.hypot(o-i,M-g),N=(g-M)*V,G=(o-i)*V;D([i-N,b,g-G],[i+N,b,g+G],[o+N,b,M+G],[o-N,b,M-G],C)}P(-131,-11,58.49,-11,154,-.014,9866883),P(-33.5,0,58.49,0,44,-.009,11708574);let W=13673317,de=5398886,fe=13089707;function $(i,g,o,M,T,b){let C=Math.hypot(o-i,M-g),V=(o-i)/C,N=(M-g)/C;P(i,g,o,M,T,b,fe);for(let G of[-1,1]){let L=(E,A,Q,ue)=>P(i-N*E,g+V*E,o-N*E,M+V*E,A,b+Q,ue);L(G*(T/2-.18),.36,.002,de),L(G*(T/2-.51),.072,.003,W);for(let E=2;E<C-.5;E+=t?6:3){let A=G*(T/2-.18),Q=i+V*E-N*A,ue=g+N*E+V*A;P(Q,ue,Q+V*.29,ue+N*.29,.23,b+.004,W)}}}$(-131,-11.5,-16,-11.5,7,-.006),$(-68,-87,-68,64,5.6,.001),$(55.8,-77,55.8,62,3,.001);for(let i of[-38,38])$(-120,i,55,i,5,-.006);$(-68,-77,58,-77,4.7,.009),$(-120,58,56,58,4.4,.009),$(-60,-88,-60,-77,5,.001),$(41,-77,41,-67,4.2,.001),$(41,-59,41,-38,4.2,.001);for(let i of[-21,-19,-5,5,18,20])P(-33.5,i,54.5,i,.36,.003,Ee);for(let i=-2;i<5;i++)P(i*12,-22,i*12,22,.81,.009,13023400);for(let i of[8,8.38,12.5,13.3,18])_(0,0,t?64:112,.016,i+(i===13.3?.68:.18),[[.016,i,10977121]]);for(let[i,g,o]of[[-68,-11.5,3.6],[-116,-11.5,3.1],[-60,-77,3.4],[41,-63,7.1],[41,-77,2.3],[-68,58,2.5],[41,38,2.3]]){let M=t?32:64;_(i,g,M,.018,o,[[.018,o-.33,de],[.018,o-.41,W]]);for(let T=0;T<16;T++){let b=T*K/8,C=ge(b),V=ve(b),N=o*(T%4===0?.78:T%2===0?.6:.49);P(i+.34*o*C,g+.34*o*V,i+N*C,g+N*V,T%4===0?.24:.11,.017,T%4===0?W:de)}_(i,g,M,.018,.31*o,[[.018,.24*o,W],[.018,.12*o,de]])}z("화강석 띠와 동심원",B);let Re=new Ge(new Ke(3.4,3.86,.74,42),new pe({color:6510154,roughness:.69}));Re.name="육지 상생의 손 · 받침",Re.position.y=.37,Re.castShadow=Re.receiveShadow=!0,m.add(Re);let ie=i=>3.62-.073*i,Ne=[[.26,3.86,Ee],[.69,ie(.69),O]];for(let i=3.75;i<18;i+=3.14)Ne.push([i,ie(i),O],[i+.08,ie(i)+.08,X],[i+.25,ie(i+.25),O]);_(41,-63,8,-.02,3.86,[...Ne,[19.15,2.23,O],[19.43,2.94,O],[19.75,2.94,O],[19.82,2.98,ne],[19.82,1.98,X],[21.51,1.9,O],[21.78,2.39,O],[21.97,2.39,X],[21.97,1.64,O],[22.43,1.64,O],[22.57,1.7,ne]]),_(41,-63,16,22.57,1.53,[[24.31,1.53,8494241],[24.47,1.86,ne],[24.56,1.86,X],[25.13,1.12,4412249],[25.47,.32,ne],[25.64,.27,ne],[25.64,.055,X],[26.4,.022,ne]]);for(let i=0;i<8;i++){let o=function(M,T,b,C,V,N,G,L=0){p(41+M*ge(g)+b*ve(g),T,-63-M*ve(g)+b*ge(g),C,V,N,G,g,L)},g=i*K/4;for(let[M,T]of[[19.82,2.86],[21.97,2.28]]){let b=2*T*Math.tan(K/8),C=t?3:5;for(let V=0;V<C;V++)o(b*(V/C-.5),M+.49,T,.048,.98,.048,ne);for(let V of[.43,.97])o(0,M+V,T,b,.052,.053,ne)}for(let M of[-1,1])o(M*.56,18.95,2.45,.22,.85,.2,O,.71);if(!(i%2)){for(let M=0;M<6;M++){if(i%4&&M%2===0)continue;let T=!i&&!M,b=T?1.63:1.78+M*3.14,C=T?2.36:1.47,V=T?1.31:.79,N=ie(b);o(0,b,N,V+.25,C+.24,.13,12763065,-.073),o(0,b,N+.074,V,C,.04,2637385,-.073),o(0,b-C/2,N+C*.037,V+.39,.13,.33,O),t||o(0,b+.22,N+.1,V,.07,.07,X)}o(0,20.68,1.96,.67,1.38,.1,rt)}}for(let i=0;i<16;i++){let g=i*K/8;p(41+1.57*ve(g),23.44,-63+1.57*ge(g),.07,1.8,.08,ne,g),h(U,41+1.56*ve(g+K/16),23.45,-63+1.56*ge(g+K/16),.53,.96,.09,O,g+K/16)}z("호미곶등대 · 26.4 m");let H=-165,q=-11.5;p(H-14,9.43,q,28,18.9,38,X);for(let i=0;i<4;i++){let g=i*4.72,o=32+i*.4;_(H,q,t?20:36,g,31,[[g+3.22,31,rt],[g+3.32,o,ne],[g+4.01,o+.1,O],[g+4.13,o+.1,Ee],[g+4.72,o+.22,X],[g+4.72,i===3?0:31,O]],.72)}let re=t?20:36;for(let i=0;i<re;i++){let g=i*gt/re,o=ve(g),M=ge(g),T=Math.atan2(o*.72,M),b=62*Math.tan(K/re)*Math.hypot(M,.72*o),C=(V,N,G,L,E,A)=>p(H+N*o,V,q+.72*N*M,G,L,E,A,T);C(9.43,31.12,.24,18.86,.51,X);for(let V=0;V<4;V++)C(V*4.72+2.94,31.05,b,.55,.17,2439233),t||C(V*4.72+.21,31.13,b,.24,.36,8754843)}_(H+9,q,24,18.88,11.7,[[20.12,11.7,X],[20.12,10.86,ne],[23.63,10.86,rt],[24.24,12.44,O],[25.77,3.75,X],[25.77,0,X]]),p(-131.1,4.16,q,5.6,.54,17,X),p(-131,8.6,q,1.3,1.87,18,O);for(let i of[-1,1])p(-130,1.94,q+i*7,.46,3.92,.46,X);z("새천년기념관");function ce(i,g,o,M,T,b,C){let V=g+b*M/2,N=Math.round(o/(b<0?3.4:4.5)),G=o/N,L=Math.floor(T/4),E=(A,Q,ue,Ue,De,ke,_e)=>p(i+A,Q,V+b*ue,Ue,De,ke,_e);p(i,T/2-.02,g-b*.32,o,T,M-.64,C),p(i,T+.16,g,o+.6,.36,M+.68,O),E(0,.29,-.27,o,.62,.71,6512217),E(0,T-.26,-.25,o,.49,.9,ne);for(let A=0;A<L;A++){let Q=A*4,ue=A===L-1?T-.5:Q+4;E(0,Q+3.48,-.33,o,.49,.68,2635065),E(0,(Q+3.62+ue)/2,-.31,o,ue-Q-3.62,.67,C),E(0,Q+3.63,.06,o+.24,.19,b>0?1.28:.69,O),E(0,Q+.66,-.27,o,.17,.97,X),A&&E(0,Q+.29,-.34,o,.59,.64,C);for(let Ue=0;Ue<N;Ue++){let De=(Ue+.5)*G-o/2,ke=(Ue*7+A*3+Math.abs(i))%5;E(De,Q+2,-.54,G,2.6,.16,[3690586,5533304,3229010,4216674,6584441][ke]),t||E(De,Q+2,-.39,.085,2.61,.14,ne)}E(0,Q+2.78,-.39,o,.11,.16,ne)}for(let A=0;A<=N;A++){let Q=(A===0?.29:A===N?o-.29:A*G)-o/2;E(Q,T/2-.02,-.2,A===0||A===N?.58:.39,T,.88,C)}p(i+o*.26,T+.8,g,4,1.4,2.7,Ee)}ce(-60,-125,112,27,9.2,1,O),ce(-98,-99,36,25,11.7,1,X),ce(-23,-101,38,21,7.3,1,O),_(-60,-100,24,-.02,11.45,[[.45,11.45,Ee],[6.15,11.38,rt],[8.26,12.28,O],[8.26,8.1,X],[10.2,8.1,rt],[11.4,2.65,X],[11.4,0,X]]);for(let i=0;i<24;i++)p(-60+11.5*ve(i*K/12),3,-100+11.5*ge(i*K/12),.17,6.3,.22,X,i*K/12);ce(22,-96,24,16,5.89,1,15260353),z("국립등대박물관 · 관사");for(let i=0;i<12;i++){let g=39-14*i,o=71+a()*7,M=4.6+Math.floor(a()*3)*3.9;ce(g,o,13.6,15,M,-1,[12696496,9202008,15064262,10066324][i%4]);let T=[4351333,9589564,4412775,11237442][i%4];p(g,3.4,o-8.4,13.4,.18,2.1,T,0,-.24),p(g,3,o-9.39,13.4,.34,.1,T);for(let b of[-1,1])p(g+b*5,3.43,o-8.42,.28,.21,2.11,14732458,0,-.24)}if(z("광장 남쪽 상가"),typeof document<"u"){let i=document.createElement("canvas");i.width=1024,i.height=1024;let g=i.getContext("2d");if(g){g.fillStyle="#202c32",g.textAlign="center",g.textBaseline="middle",g.font="bold 112px sans-serif",g.fillText("새천년기념관",512,64),g.fillText("국립등대박물관",512,192);let o=[["새천년기념관",-39,-11.5,K/2],["국립등대박물관",-68,-19,0],["호미곶등대",41,-41,0],["해상전망대",56,-32,0],["해상전망대",50,-77,-K/2],["상가거리",-68,18,K]];o.forEach(([b],C)=>{let V=320+C*128;g.fillStyle="#34464a",g.fillRect(5,V-60,1014,120),g.fillStyle="#ecce91",g.font="bold 88px sans-serif",g.fillText(b,512,V+2);for(let N of[96,928])g.beginPath(),g.moveTo(N-36,V+20),g.lineTo(N,V-24),g.lineTo(N+36,V+20),g.strokeStyle="#ecce91",g.lineWidth=10,g.stroke()});let M=new kt(i);M.colorSpace=Bt,r?.initTexture?.(M);let T=new pe({map:M,alphaTest:.4});for(let b=0;b<o.length+2;b++){let C=b<2?new We(b?13:17,b?1.5:1.8):new We(2.78,.54),V=C.attributes.uv;for(let G=0;G<4;G++)V.setY(G,(V.getY(G)+7-b)/8);let N=new Ge(C,T);if(b>=2){let[,G,L,E]=o[b-2];N.position.set(G,.023,L),N.rotation.set(-K/2,E,0,"YXZ");let A=new vt;A.position.copy(N.position),N.position.set(0,0,0),A.addLevel(N,0),A.addLevel(new Ze,t?18:32,.12),A.userData.noHorizon=!0,m.add(A);continue}b?N.position.set(-60,7.17,-87.15):(N.position.set(-130.31,8.6,q),N.rotation.y=K/2),N.userData.noHorizon=!0,m.add(N)}}}for(let i of[-1,1])for(let g=0;g<8;g++){let o=54-16*g,M=i*24;p(o,.21,M,.29,.46,.29,Ee),p(o,2.32,M,.105,4.3,.105,ne),p(o,4.42,M-i*.37,.31,.12,.97,ne),h(U,o,4.34,M-i*.63,.26,.07,.47,O);for(let T of[-1,1])p(o-4+T*.87,.228,M,.09,.48,.62,ne),p(o-4+T*.87,.66,M+i*.28,.07,.6,.068,ne,0,i*.16);for(let T=0;T<5;T++)p(o-4,.49,M+(T-2)*.12,2.38,.066,.1,8934451);for(let T=0;T<3;T++)p(o-4,.65+T*.125,M+i*(.32+T*.02),2.38,.103,.054,9987646,0,i*.16);p(o-8,.11,M+i*6,14,.26,6,Ee),p(o-8,.24,M+i*6,13.62,.09,5.6,6314820)}F("해맞이광장 · 벤치와 가로등",y),F("등롱과 유도등",U,S,u);let ae=[],Me=[],me=[],ee=(i,g,o,M,T,b=-.011)=>h(ae,i,b,g,o,1,M,new ye(T,T,T)),xe=new Ke(.53,1,1,t?4:6,1,!0),Se=new Y(0,1,0),se=new Y;function te(i,g,o,M=5850422){se.subVectors(g,i),d.position.lerpVectors(i,g,.5),d.scale.set(o,se.length()+o*.52,o),d.quaternion.setFromUnitVectors(Se,se.normalize()),d.updateMatrix(),Me.push([d.matrix.clone(),M])}function Ae(i,g){let o=[],M=[];function T(C,V,N,G){o.push(C,V,N),M.push(G,G,G)}for(let C=0;C<i;C++){let V=C*2.4,N=.58+.49*a(),G=.12+.82*a(),L=g?.075:.42+a()*.19,E=ge(V),A=ve(V),Q=.83+.49*a();T(-.12*E,-.68,-.12*A,.29),T(.46*E+L*A,G*.5-.34,.46*A-L*E,.62),T(N*E,G,N*A,Q),g||(T(-.12*E,-.68,-.12*A,.29),T(N*E,G,N*A,Q),T(.4*E-L*A,G*.47-.23,.4*A+L*E,.75))}let b=new ze;return b.setAttribute("position",new Ce(o,3)),b.setAttribute("color",new Ce(M,3)),b.computeVertexNormals(),b}let Ye=new pe({vertexColors:!0,roughness:1,side:At}),co=x,lo=Ae(t?7:10,!1),po=Ae(t?12:23,!0);x=co;function at(i,g,o,M,T,b,C,V){h(s,i,g,o,M,T,M*.83,b,C,.14),V&&h(me,i,g+T*.17,o,M*1.14,T*1.21,M,b,C+.7,-.12)}function yt(i,g,o,M){let T=-o*(.09+a()*.15),b=o*(a()-.5)*.22,C=a()*gt,V=new Y(i,M?.23:-.05,g),N=new Y(i+T*.76,o*.44,g+b),G=new Y(i+T*.6,o*.71,g+b*.65),L=new Y(i+T,o,g+b);te(V,N,o*.047,4798770),te(N,G,o*.032),te(G,L,o*.022,7688250);let E=M?7:4;for(let A=0;A<E;A++){let Q=A/E,ue=C+A*2.4,Ue=ve(ue),De=ge(ue),ke=o*(.35-.19*Q),_e=Q<.5?N.clone().lerp(G,Q*2):G.clone().lerp(L,Q*2-1),je=_e.clone().add(new Y(De*ke-.06*o,o*(.09+.05*a()),Ue*ke)),Xe=_e.clone().lerp(je,.56);if(Xe.y-=.068*o,M){te(_e,Xe,o*.018),te(Xe,je,o*.012);let st=Xe.clone().add(new Y(-Ue*ke*.58,.1*o,De*ke*.58));te(Xe,st,o*.009),at(st.x,st.y,st.z,o*.151,o*.082,5072711,ue+.84,!0)}else te(_e,je,o*.015);at(je.x,je.y,je.z,o*(M?.227:.31),o*(M?.105:.145),A%2?3692874:4613192,ue,M)}at(L.x,L.y,L.z,o*.23,o*.14,6321741,C,M),ee(i,g,.92,.84,.56,M?.289:-.011),ee(i+T*.6,g+b,o*.48,M?2.1:o*.34,.26,M?.289:-.011)}for(let i of[-1,1]){for(let o=0;o<8;o++){let M=46-16*o,T=i*30,b=T-6*i;ee(M+4,b,1.86,.84,.44),ee(M+8,b,.59,.58,.54);for(let C of[-1,1])ee(M+4+C*.87,b,.24,.51,.64);for(let C=-2;C<=2;C++)ee(M+3*C,T,2.35,3.87,.38);(i>0||o!==0)&&yt(M,T,4.8+a()*2.34,!0);for(let C=0;C<9;C++){let V=M-5.65+C*1.4,N=T+ve(1.8*C+o)*1.42,G=.56+a()*.53;ee(V,N,1.3*G,G,.46,.289);for(let L=0;L<(t?3:5);L++){let E=L*2.4+C,A=L?.56*G:0;at(V+A*ge(E),.32+G*(L?.22:.44),N+A*ve(E),G*.67,G*(L?.47:.7),[6846261,5268529,8884300,4808248][(C+L+o)%4],E,L===0||!t&&L===2)}}if(o%4===3){let C=F("솔잎과 새순",me,po,Ye),V=new vt;V.position.set(M+24,2,T),C.position.copy(V.position).negate(),C.userData.noHorizon=!0,V.addLevel(C,0),V.addLevel(new Ze,t?43:64,.12),m.add(V)}}for(let o=0;o<24;o++)yt(28-o*6.1,Vt(o,i),4+a()*5,!1);for(let o=0;o<12;o++)yt(-129-a()*25,i*(41+o*6),6+a()*5,!1);F("해송 · 줄기",Me,xe);let g=F("해송과 사철나무",s,lo,Ye);g.castShadow=!t}let fo=new We(2,2).rotateX(-K/2),Tt=new zt({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});Tt.defines={USE_UV:1},Tt.onBeforeCompile=i=>{i.fragmentShader=i.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
   vec2 radial=vUv*2.-1.;
   float contact=max(0.,1.-dot(radial,radial));
   diffuseColor=vec4(vec3(.012,.009,.014),diffuseColor.r*contact*contact);`)},F("광장 · 접지 그림자",ae,fo,Tt).userData.noHorizon=!0}var we=-3.43,{sin:oe,cos:le,abs:Ht,min:go,max:Mo}=Math,Yt=[5854808,6577752,5460820,5328457,6510932,5591892],Xt=[7760219,8879728,4802374,6184027,5131077,6837066,10064257];function Mt(){let e=[],t=[],c=[],r=[],l=new ye;function m(n,u,S,d,f=1){let y=e.length/3;return e.push(n,u,S),t.push(n+.57*u,S-.78*u),l.setHex(d).multiplyScalar(f).toArray(c,y*3),y}function x(n,u){for(let S=0;S<n.length;S++){let d=(S+1)%n.length;r.push(n[S],u[S],n[d],n[d],u[S],u[d])}}function a(n,u){for(let S=0;S<n.length;S++)r.push(n[S],u,n[(S+1)%n.length])}function v(n,u,S,d){let f=new ze;f.setAttribute("position",new Ce(e,3)),f.setAttribute("uv",new Ce(t,2)),f.setAttribute("color",new Ce(c,3)),f.setIndex(r),f.computeVertexNormals(),f.computeBoundingSphere();let y=new Ge(f,u);y.name="호미곶 · "+S,y.castShadow=d,y.receiveShadow=!0,n.add(y)}return{point:m,strip:x,fan:a,mount:v,tri:r,p:e}}var So=[[[0,1.08,.43],[.82,.85,.94]],[[0,1.08,.42],[.71,.98,.79],[.96,.73,1.07]],[[0,1.09,.44],[.54,.87,.46],[.65,.99,.93],[.87,.93,.88],[1,.74,1.11]],[[0,1.11,.4],[.42,1.03,.78],[.51,.88,.34],[.57,.98,.84],[.83,.94,.91],[1,.76,1.12]]],yo=[[[1,-.42],[.56,.94],[-.68,.82],[-1,-.27],[-.22,-1]],[[1,-.26],[.73,.78],[-.25,1],[-1,.49],[-.83,-.75],[.32,-1]],[[1,-.41],[.83,.72],[.21,1],[-.79,.83],[-1,.23],[-.9,-.51],[-.26,-1],[.67,-.84]],[[1,-.37],[.91,.48],[.67,.86],[.16,.78],[-.15,1],[-.8,.82],[-1,.19],[-.8,-.79],[-.22,-1],[.69,-.81]]];function Kt({root:e,low:t,stone:c},r){let l=c(16777215,.86);l.roughness=.91,l.normalScale.set(.82,.82),l.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
    vec3 rockPoint=cameraPosition-vViewPosition*mat3(viewMatrix);
    float shelf=dot(rockPoint,vec3(.17,1.,-.071));
    float fracture=texture2D(map,vec2(.18*rockPoint.z+.09*rockPoint.x,.64*shelf)).g;
    float iron=smoothstep(.31,.57,fracture+.06*sin(5.7*shelf+.65*rockPoint.x));
    diffuseColor.rgb*=mix(vec3(.84,.91,.97),vec3(1.27,1.13,.97),iron);`)};let m=Mt(),x=Mt(),a=Mt(),v=Mt(),n=[l],u=n.reefs=[],S=s=>s<0?m:x;function d(s,h,p,F,R,w,k,j,D,z=0,_=""){let B=h*3.71+p*1.91+F,P=le(j),W=oe(j),de=Yt[Math.floor(Ht(B)*7)%Yt.length],fe=go(k,F,R),$=.13*oe(B),Re=.12*le(2*B),ie=yo[D].map(([q,re],ce)=>{let ae=B+4.38*ce,Me=1+.117*oe(ae)+.053*le(2.7*ae),me=F*Me*(q+$*re),ee=R*Me*re;return[me*P-ee*W,ee*P+me*W,oe(2.3*ae),le(1.7*ae)]});function Ne(q,re){return w-z*q+fe*Re*re/R}let H;for(let[q,re,ce]of So[D]){let ae=ie.map(([Me,me,ee,xe])=>{let Se=re+xe*.055*oe(8*q+B)-Mo(0,ee)*.16*q**4,se=Me*Se+$*F*q,te=me*Se,Ae=Ne(se,te)-k*(1-q)+fe*(.073*ee+.042*xe*le(7*q));return s.point(h+se,Ae,p+te,de,ce*(1+.14*xe))});H&&s.strip(H,ae),H=ae}if(_==="pool"){let q=w-.195*fe,re=[],ce=[],ae=[];for(let[Me,me,ee,xe]of ie){let Se=.39+.083*xe,se=Me*Se-.11*F,te=me*Se+.08*R;re.push(s.point(h+se,Ne(se,te)+.036*ee*fe,p+te,7695449));let Ae=h+.87*se,Ye=p+.89*te;ce.push(s.point(Ae,q,Ye,3750446,.65)),ae.push(v.point(Ae,q,Ye,3691861,.81+.15*ee))}s.strip(H,re),s.strip(re,ce),v.fan(ae,v.point(h-.09*F,q,p+.05*R,5799040))}else if(D>=2){let q=H.length,re=q/2,ce=.09*F*oe(B),ae=.1*R*le(B),Me=Ne(ce,ae),me=.038*fe,ee=s.point(h+ce,Me-2*me,p+ae,3157033,.53);for(let xe of[1,-1]){let Se=s.point(h+ce-W*xe*me,Me+xe*me*.45,p+ae+P*xe*me,de,1.08),se=xe>0?0:re;for(let te=se;te<se+re;te++)s.tri.push(H[te],Se,H[(te+1)%q]);s.tri.push(H[se],ee,Se,Se,ee,H[(se+re)%q]),_==="gravel"&&xe===($>0?1:-1)&&f(s,H.slice(se,se+4),Se,B)}}else s.fan(H,s.point(h,w+.042*fe,p,de,1.08))}function f(s,h,p,F){let{p:R}=s;for(let w=0;w<(t?5:12);w++){let k=F+2.4*w,j=.24+.51*(w%4)/3+.06*oe(k),D=.5+.42*le(k),z=Math.floor(w/4),_=(.095+.042*oe(3.7*k))*(1-.19*z),B=ie=>(1-j)*R[3*p+ie]+j*((1-D)*R[3*h[z]+ie]+D*R[3*h[z+1]+ie]),P=B(0),W=B(1),de=B(2),fe=[],$=[],Re=Xt[(w+Math.floor(Ht(F)))%Xt.length];for(let ie=0;ie<5;ie++){let Ne=k+ie*1.257,H=.79*_*le(Ne),q=1.13*_*oe(Ne);fe.push(s.point(P+H,W-.42*H-.28*_,de+q,Re,.44)),t||$.push(s.point(P+.66*H,W-.28*H+.38*_,de+.66*q,Re,.96))}t||s.strip(fe,$),s.fan(t?fe:$,s.point(P+.09*_,W+.66*_,de,Re,1.06))}}let y=t?2:3;for(let s=-12;s<=12;s++){let h=1.98*s+.32*oe(s*1.48),p=S(h),F=oe(2.12*s+.4),R=5.32+.27*F,w=-.02-.97*(R-4.2),k=.31*oe(s*.79)-.17;d(p,R,h,.86+.16*le(s),1.36+.28*F,w+.43+.13*F,1.57,k,t?1:2,.63),d(p,R+1.23,h+.49,1.12+.24*F,1.45-.32*F,w-.49+.19*le(s),2.45,k+.17,y,.42,"gravel"),(!t||s%2===0)&&d(p,R+.74,h-.75,.53,.73,w-.01,1.49,k-.36,1,.52)}for(let[s,h,p,F,R]of[[-24,8.9,1.6,1.1],[-20,8.1,1.47,.64,1],[-16.6,9,1.8,1.03],[-12.4,8.2,1.34,.75],[-9.2,8.7,1.58,.86,1],[-6.8,9.6,1.22,.48],[-2.5,8.16,1.75,1.23],[.3,9.32,1.56,.69,1],[3.6,8.5,1.23,.62],[6.1,8.6,1.49,1.04],[10.4,9.18,1.81,.81,1],[13,8.2,1.53,.89],[16.7,8.94,1.25,.58],[19.7,8.45,1.63,1.09,1],[23.2,9.21,1.72,.81]]){let w=S(s),k=.35*oe(s)-.32;d(w,h,s,p,.94*p,we+F,F+.91,k,y,R?0:.18,R?"pool":""),d(w,h+.66*p,s+.96*p,.67*p,.56*p,we+.46*F,1.34,k+.22,1,.12),d(w,h+p,s-.58*p,.54*p,.74*p,we+.34*F,1.18,k-.12,t?0:1,.09),t||d(w,h+1.31*p,s-.92*p,.48,.41,we+.16,.86,k+.57,0)}for(let s of[-1,1])for(let h=0;h<14;h++){let p=s*(27+4.9*h),F=6.84+1.85*oe(.87*h+s),R=le(h*2.46);d(S(p),F,p,2.16+.46*R,3.48,we+1.23+.65*R,3.21,.34*R,t?0:1,.16),d(S(p),F+2.61,p+1.61,1.92,2.25+.65*R,we+.57-.26*R,1.92,-.58,0,.19)}let U=1.79-r;for(let[s,h,p,F,R]of[[41.97,U,2.63,3.21,.23],[16.2,-19,2.51,1.89,.91],[13.45,-7.63,1.56,2.38,.64],[20.3,-4.61,1.83,1.17,.39],[14.26,1.48,2.06,1.43,.72],[11.86,8.52,1.25,1.56,.36],[17.32,14.24,2.39,1.84,.69],[13.58,21.1,1.62,2.85,.93],[25.6,24.12,2.17,1.26,.42]]){let w=u.length===0,k=.31*le(h);u.push([s,h,p,F]),d(a,s,h,.82*p,.82*F,we+R,R+.86,k,y,w?0:.09);let j=w?11:5;for(let D=0;D<j;D++){let z=k+D*2*Math.PI/j,_=.78+.12*le(3*z),B=.35+.11*oe(4*z+h),P=s+_*p*le(z),W=h+_*F*oe(z);d(a,P,W,B*p,(.63-B*.55)*F,we+R*(.64+.38*oe(3*z))+.06,.98+R,k+.23*oe(z),t?0:1,.06),(!t||w)&&d(a,s+1.17*p*le(z),h+1.13*F*oe(z),.17*p,.21*F,we+.14+.084*le(D),.78,z,0)}}return m.mount(e,l,"해식대 북쪽",!0),x.mount(e,l,"해식대 남쪽",!0),a.mount(e,l,"상생의 손과 여",!0),v.mount(e,new pe({vertexColors:!0,roughness:.13}),"조수 웅덩이",!1),n}var To=[[[-.09,6.38,-2.62],[-.61,6.97,-2.68],.39],[[.3,6.92,-1.56],[-.3,7.61,-1.59],.45],[[.59,7.14,-.36],[-.01,7.87,-.32],.47],[[.26,6.87,1.01],[-.33,7.47,1.16],.43],[[-.58,5.15,2.26],[-1.09,6.07,1.98],.54]],St=e=>Math.exp(-e*e);function vo(e,t){let{position:c,castSurface:r}=e.attributes,l=new Y,m=new Y,x=new Y;for(let[a,v,n]of To){let u=new Y(...a),S=new Y(...v).sub(u),d=S.length();S.normalize(),x.set(0,0,1).cross(S).normalize().negate(),m.crossVectors(x,S);for(let f=0;f<c.count;f++){if(c.getY(f)<a[1]-.8||c.getY(f)>v[1]+.72)continue;l.fromBufferAttribute(c,f).sub(u);let y=l.dot(m)/n,U=l.dot(x)/n,s=1-Fe.smoothstep(y*y+U*U,1.21,1.96);if(!s)continue;let h=(l.dot(S)+.045*y+.055*y*y)/d;if(h<-.75||h>1.6)continue;let p=St(h/.235)+.74*St((h-1)/.2),F=St((h-.49)/.29)+.62*St((h+.42)/.25),R=s*(t?.8:1),w=Fe.smoothstep(U,.02,.84),k=R*n*y*(.083*p-.056*F),j=R*n*w*(.054*p-.018*F);l.fromBufferAttribute(c,f).addScaledVector(m,k).addScaledVector(x,j),c.setXYZ(f,l.x,l.y,l.z);let D=R*p*(.55*w+.45*Math.abs(y)),z=r.getX(f);r.setY(f,Math.min(1,r.getY(f)+.36*D*(1-z)))}}c.needsUpdate=r.needsUpdate=!0,e.computeVertexNormals(),e.boundingBox&&e.computeBoundingBox(),e.boundingSphere&&e.computeBoundingSphere()}function $t(e,t){vo(e.geometry,t);let c=e.material,r=e.material=c.clone(),l=c.onBeforeCompile;r.onBeforeCompile=(m,x)=>{l.call(c,m,x),m.vertexShader=m.vertexShader.replace("breakers(p,castTime-.86)-.057","max(breakers(p,castTime-.86)-.057,breakers(p,castTime-1.65)-.135)"),m.fragmentShader=m.fragmentShader.replace("float tarnish=",`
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
        vec3 du=-dFdx(vViewPosition)`)},r.customProgramCacheKey=()=>`homigot-cast-${t?0:1}`}function eo(e){let t=e.onBeforeCompile;e.onBeforeCompile=(c,r)=>{t(c,r),c.vertexShader=c.vertexShader.replace("if(castPos.y < -1.1)","if(false)"),c.fragmentShader=c.fragmentShader.replace("vec3 coating=mix(alloy,oxide,tarnish);",`
   float shelter=smoothstep(.03,.43,bloom+.62*runs+.24*grain+.41*cavity);
   vec3 aged=mix(vec3(.154,.13,.07),vec3(.179,.196,.096),.56+.44*bloom);
   vec3 coating=mix(aged,oxide,shelter*.67);
   coating=mix(coating,alloy,.46*polish);`)},e.customProgramCacheKey=()=>"homigot-land-aged"}var bo=`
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
`;function to({scene:e,renderer:t,root:c,camera:r}){let l,m,x;return{tick(){if(x||(l=e?.getObjectByName("Local atmosphere"),!l))return;m=l.material;let a="/* LOCAL_SKY_RADIANCE */";if(m.fragmentShader.split(a).length!==2)throw Error("호미곶 · 대기 셰이더 연결");x=new Lt({uniforms:m.uniforms,defines:m.defines,vertexShader:m.vertexShader,fragmentShader:m.fragmentShader.replace(a,bo),side:m.side,depthWrite:!1}),l.material=x,c&&r&&t?.compile?.(c,r,e)},dispose(){x&&(l.material===x&&(l.material=m),x.dispose(),x=null)}}}var nt=`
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
`;var oo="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";/*! Open Water · https://github.com/Leonxlnx/open-water · technical reference only. No audio included.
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
*/function Ro(){let e=atob(oo),t=new Uint8Array(e.length*2);for(let r=0;r<e.length;r++){let l=e.charCodeAt(r);t[2*r]=(l>>4)*17,t[2*r+1]=(l&15)*17}let c=new Et(t,96,96,dt);return c.wrapS=c.wrapT=ft,c.generateMipmaps=!0,c.minFilter=lt,c.magFilter=ct,c.needsUpdate=!0,c}function Fo(e){let t=e?.8:.5;function c(a,v){let n=[];for(let u=0;u<=Math.ceil((v-a)/t);u++)n.push(a+u*t);for(let u=t;n[n.length-1]<9400;u*=1.29)n.unshift(n[0]-u),n.push(n[n.length-1]+u);return n}let r=c(3,53),l=c(-30,30),m=new We(1,1,r.length-1,l.length-1),x=m.attributes.position;for(let a=0;a<l.length;a++)for(let v=0;v<r.length;v++)x.setXYZ(a*r.length+v,r[v],0,l[a]);return m.deleteAttribute("uv"),m.deleteAttribute("normal"),m.computeBoundingSphere(),m}var Co=`
 #include <common>
 #include <logdepthbuf_pars_vertex>
 ${nt}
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
`,Vo=`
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
`,No=`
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
`,Uo=`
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
`;function wo(e,t){let c=e.onBeforeCompile,r=e.customProgramCacheKey();e.customProgramCacheKey=()=>r+":homigot-swash",e.onBeforeCompile=function(l,m){c.call(this,l,m),l.uniforms.surfTime=t,l.vertexShader=nt+`uniform float surfTime;varying vec2 waterline;
`+l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
   vec3 land=(modelMatrix*vec4(position,1.)).xyz;
   float now=breakers(land.xz,surfTime);
   float last=breakers(land.xz,surfTime-.86)-.057;
   last=max(last,breakers(land.xz,surfTime-1.65)-.135);
   waterline=land.y+3.43-vec2(now,max(now,last));`),l.fragmentShader=`varying vec2 waterline;
`+l.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
   float shell=texture2D(map,vMapUv*.42).g-.36;
   float wet=1.-smoothstep(.035,.47,waterline.y+.26*shell);
   float salts=1.-smoothstep(.22,1.3,waterline.x+.78*shell);
   diffuseColor.rgb*=mix(vec3(1.),vec3(.43,.57,.48),salts)*(1.-.39*wet);
   roughnessFactor=mix(roughnessFactor,.105+.073*abs(shell),wet);`)}}function ro(e,t){let{low:c,renderer:r,water:l}=e,m=c||!r?.extensions?.has?.("EXT_color_buffer_float"),x=l(-3.43,{color:999508,wave:.91,foam:!0}),a=x.material;x.geometry.dispose(),x.geometry=Fo(m),m&&(a.defines.SMALL=1),a.defines.REEFS=t.reefs.length,a.uniforms.membrane={value:Ro()},a.uniforms.reef={value:t.reefs.map(y=>new jt(...y))};for(let y of t)wo(y,a.uniforms.seconds);a.vertexShader=Co;let v=a.fragmentShader,n=v.indexOf("#ifdef SURF"),u=v.indexOf("#endif",n),S="/* LOCAL_WATER_LIGHT */",d="/* LOCAL_DIRECT_LIGHT */";if(n<0||u<0||v.split(S).length!==2||v.split(d).length!==2)throw Error("호미곶 · 포말 셰이더 연결");let f=v.slice(0,v.indexOf(d)).replace(S,Vo);return a.fragmentShader=`varying vec2 white; uniform vec4 reef[REEFS]; uniform sampler2D membrane;
`+f+No+Uo+v.slice(u+6),to(e)}var{sin:be,cos:Oe,PI:no,exp:ko,abs:He}=Math,I=e=>ko(-e*e),J=(e,t,c)=>Fe.smoothstep(c,e,t);function Ut({points:e,faces:t}){let c=e.length/6,r=t.length/4,l=new Map,m=new Float32Array((c+3*r)*6),x=new Uint16Array(r*16),a=new Uint8Array(c),v=new Uint16Array(4),n=0;for(let u=0;u<r;u++){let S=c+u;for(let d=0;d<4;d++){let f=t[u*4+d],y=t[u*4+(d+1)%4],U=f<y?f*c+y:y*c+f,s=l.get(U);if(s===void 0){s=c+r+l.size,l.set(U,s);for(let h=0;h<6;h++)m[6*s+h]=(e[6*f+h]+e[6*y+h])*.25}v[d]=s,a[f]++;for(let h=0;h<6;h++)m[6*S+h]+=e[6*f+h]*.25}for(let d=0;d<4;d++){let f=t[u*4+d],y=t[u*4+(d+1)%4],U=v[d];x[n++]=f,x[n++]=U,x[n++]=S,x[n++]=v[(d+3)%4];for(let s=0;s<6;s++)m[6*U+s]+=m[6*S+s]*.25,m[6*f+s]+=e[6*y+s]+m[6*S+s]}}for(let u=0;u<c;u++){let S=a[u];for(let d=6*u;d<6*u+6;d++)m[d]=m[d]/(S*S)+e[d]*(1-2/S)}return{points:m,faces:x}}var Io=[[0,0,0,1.49,1.14],[.12,0,0,1.48,1.13],[1.31,.07,.05,1.31,.98],[2.53,.12,.15,1.095,.786],[3.04,.11,.145,1.16,.748],[3.54,.08,.05,1.08,.665],[4.02,.02,-.15,1.42,.76],[4.58,-.08,-.37,1.7,.695],[5.14,-.2,-.57,1.875,.57],[5.61,-.26,-.685,1.96,.475],[5.91,-.29,-.655,1.985,.41]],Go=[[[-1.81,5.55,-.1],[-2.21,6.46,.25],[-2.28,7.22,.89],[-2.29,7.68,1.45]],[[-.86,5.86,-.5],[-1.14,7.04,-.14],[-1.19,7.86,.55],[-1.03,8.34,1.29]],[[.17,5.98,-.66],[.04,7.29,-.41],[.09,8.12,.26],[.17,8.53,1.09]],[[1.2,5.88,-.4],[1.4,6.97,-.1],[1.58,7.7,.58],[1.63,8.08,1.32]],[[2.18,4.16,.09],[2.44,5.31,.73],[2.36,6.25,1.31],[1.975,6.97,1.88]]],Eo=[[.124,1.035],[.297,.885],[.422,1.055],[.553,.817],[.706,.956],[.804,.874],[.92,.79],[.978,.55]],Ao=[.39,.449,.469,.433,.539],wt=(e,t,c)=>new Y(e,t,c);function Do(e){let t=[],c=[],r=[];function l(n,u,S,d=0,f=0,y=0){return t.push(n,u,S,d,f,y),t.length/6-1}function m(n,u,S=!1){for(let d=0;d<u.length;d++){if(S&&(d===8||d===9))continue;let f=(d+1)%u.length;c.push(n[d],n[f],u[f],u[d])}}function x(n,u,S=!1){for(let d=0;d<n.length;d+=2){let f=n[d],y=n[d+1],U=n[(d+2)%n.length];S?c.push(U,y,f,u):c.push(f,y,U,u)}}for(let[n,[u,S,d,f,y]]of Io.entries()){let U=[],s=J(3,5.31,u),h=J(4.57,5.9,u);for(let p=0;p<20;p++){if(n===6&&p===9){U.push(null);continue}let F=(p-4)*no/10,R=p<=8?p:p===9?8:p===19?0:18-p,w=(R-4)/4,k=p<=8?1:p>=10&&p<=18?-1:0,j=k&&He(w)===1?.83:1,D=S+f*((1-s)*be(F)+s*w*(k?.975:1.03)),z=u+h*(-.295*w*w+.185*w+(R%2?.108:-.05)),_=y*((1-s)*Oe(F)+s*j*k),B=d+_+w*w*s*(.426-.181*w)+h*k*(R%2?.105:-.074);U.push(l(D,z,B))}n?m(r[n-1],U,n===6||n===7):x(U,l(0,0,0),!0),r.push(U)}let a=r.at(-1),v=[a[19]];for(let n=2;n<=6;n+=2){let u=a[n]*6,S=a[18-n]*6;v.push(l(t[u],t[u+1]-(n===2?.202:n===4?.148:.175),.42*t[u+2]+.58*t[S+2]))}v.push(a[9]);for(let[n,u]of Go.entries()){let S=n*2,d=n===4,f=d?[r[7][8],r[6][8],r[5][8],r[5][9],r[5][10],r[6][10],r[7][10],r[7][9]]:[a[S],a[S+1],a[S+2],v[n+1],a[16-S],a[17-S],a[18-S],v[n]],y=new It(u.map(([s,h,p],F)=>wt(s+(e?0:(n-1.55)*.028*F),h,p+(e?0:.036*F*F))));for(let[s,h]of Eo){let p=y.getPointAt(s),F=y.getTangentAt(s),R=wt(1,0,0);d&&R.set(.65,-1+1.1*s,s*.87);let w=R.clone().cross(F).normalize();R.crossVectors(F,w);let k=[];for(let j=0;j<8;j++){let D=(j-1)*no/4+(d?.285:.135*(n-1.7))*s,z=be(D),_=Oe(D),B=Ao[n]*h*(j%2?1.058:1.19),P=p.clone().addScaledVector(R,B*z).addScaledVector(w,B*_*(_>0?1.11:.94-.115*J(.73,.92,s))).addScaledVector(F,.049*_*J(.75,.985,s));k.push(l(P.x,P.y,P.z,d?-s:s,z,_))}m(f,k),f=k}let U=y.getPointAt(1).addScaledVector(y.getTangentAt(1),.045);x(f,l(U.x,U.y,U.z,d?-1.03:1.03,0,0))}return{points:t,faces:c}}var ao=[.421,.705],zo=[.365,.687];function Bo(e,t,c,r,l,m,x,a){let v=0,n=0,u=0,S=a?.035:.044;if(r<.12){let d=J(-.39,.23,c+.67*J(3.57,5.7,t)),f=1-d,y=I((t-3.3)/1.3),U=J(3.22,4.15,t)*(1-J(5.2,5.9,t)),s=.17+.455*(t-4.29)**2+.016*be(9*t),h=I((e+.22)/.84)*I((t-4.86)/.68);v+=d*U*(.31*I((e-s-.55)/.68)+.203*I((e+1.16+.24*(t-4.3))/.485)-.137*h),v+=d*(.139*I((e-.56-1.08*(t-3.74))/.54)*I((t-4.14)/.67)-.087*I((e-1.42)/.335)*I((t-5.06)/.36)),u=d*(.42*h+.57*I((e-1.44)/.47)*I((t-5.24)/.6));let p=a?.085:.059;n+=d*U*(I((e-s+.05)/p)+.41*I((e-s+.173)/(.82*p)));let F=t-4.88-.325*e+.086*e*e+.026*be(6*e);if(n+=d*I((e+.7)/1.08)*I((t-5.19+.069*e-.13*e*e)/p),n+=d*I((e-.1)/1.12)*(I(F/p)+.49*I((F-.14+.12*e)/(.84*p))),n+=d*I((e+.32)/.37)*I((e+.4-.21*(t-4.39)**2)/p)*I((t-4.3)/.64)*.53,n+=d*I(e/.85)*(I((t-3.49-.083*e*e-.081*e)/p)+.68*I((t-3.28+.074*e)/p)),d&&t>4.66){let w=e+.285,k=t-5.56+.083*w*w-.092*w;v+=d*I(k/.237)*(.082-.048*Oe(6.47*w))*J(4.66,5.18,t)}if(v+=y*(.096*d*I((e+.16-.105*(t-3))/.164)+.074*I((e-.41+.15*(t-3))/.136)),v+=.126*I((e+1.012)/.225)*I((t-3.115)/.215),v+=.096*I((e-1.14)/.24)*I((t-3.29)/.278),v+=d*.082*I((e+.694+.34*(t-3.5))/.247)*I((t-3.62)/.5),v+=d*I((t-1.89)/1.27)*(.066*I((e-.69+.14*t)/.222)+.052*I((e+.74-.172*t)/.115)),f>0){for(let k=0;k<4;k++){let j=e+.13-(k-1.65)*(.38+.226*(t-3.22));v+=f*(.067*I(j/.152)*I((t-4.54)/1.61)+.118*I(j/.31)*I((t-5.8+.043*e*e)/.24))}let w=e+.46-.123*be(3*t)-.053*be(6.2*t)-.19*(t-3);v+=f*(.047*I(w/.074)*I((t-3.16)/2.5)+.033*I((w+.64*(t-4.3))/.062)*I((t-4.88)/.61))}let R=1-J(0,.12,r);v*=R,n*=R,u*=R}if(r>.04){let d=J(.01,.71,m),f=J(.1,.62,-m),y=r+.034*l*l-.012*l+.004*be(18*e),U=1-(x?J(2.04,2.32,e):J(1.84,2.13,-e)),s=a?.009*U:0;S=Fe.lerp(.049,S,U);for(let R=0;R<2;R++){let w=x?Fe.lerp(ao[R],zo[R],U):ao[R],k=y-w;n+=d*(I(k/(.017+s))+.45*I((k-.048)/(.014+s))),n+=.39*f*(I((k+.035)/(.012+s))+I((k-.017)/(.013+s))),v+=(.052*f+.022*l*l)*I(k/.044)}let h=I((r-.245)/.107),p=I((r-.56)/.089);n+=.8*d*I((y-.121)/(.019+s))*(x?1-U:1),v+=d*(.051*I((r-.861)/.083)+.025*I((r-.29)/.093)),v+=U*(d*((x?.074:.025)*h+.048*p)-l*l*(x?.012:.033)*h);let F=x?-l:l*(e+.3)<0?He(l):He(l)*(1-J(.7,1.38,He(e+.3)));if(u+=J(.03,.14,r)*(1-J(.15,.58,r))*J(.1,.83,F),f&&r>.735){let R=((l/(x?.63:.564))**4+((r-.867+.009*l*l)/.087)**4)**.25;v+=f*.033*(1-J(.82,1.05,R)),n+=f*.72*I((R-1.07)/.129)}}return[v-S*n,Math.min(1,u+.68*n)]}function Lo(e,t){let c=Ut(Ut(Do(e)));t||(c=Ut(c));let{points:r,faces:l}=c,m=r.length/6,x=new ze,a=new Float32Array(m*3),v=new Uint8Array(m*2),n=new Uint16Array(l.length*1.5);for(let f=0,y=0;f<l.length;f+=4){let U=l[f],s=l[f+1],h=l[f+2],p=l[f+3];n[y++]=U,n[y++]=s,n[y++]=h,n[y++]=h,n[y++]=p,n[y++]=U}for(let f=0;f<m;f++)for(let y=0;y<3;y++)a[3*f+y]=r[6*f+y];x.setIndex(new it(n,1)),x.setAttribute("position",new it(a,3)),x.computeVertexNormals();let u=x.attributes.normal.array,S=0;for(let f=0;f<m;f++){let y=3*f,U=a[y],s=a[y+1],h=a[y+2],p=r[2*y+3],F=He(p),[R,w]=Bo(U,s,h,F,r[2*y+4],r[2*y+5],p<0,t),k=be(4*U+3*s+be(8*h))*be(5*h-4*s)+.52*Oe(11*U+9*s)*be(12*h+3*U),j=J(5.12,5.44,s)*(1-J(.025,.128,F)),D=(R+.012*k+.004*be(27*U+11*h)*Oe(21*s-7*h))*J(.06,.4,s)*(1-j),z=e?1:.735,_=(e?1:.53)*(.241*J(0,3.46,s)-.65*J(3.37,6.69,s));a[y]=(e?-1:1)*z*(h+D*u[y+2]-.22*J(3.22,6.3,s)),a[y+1]=s+D*u[y+1]-(e?0:1.26*J(0,3.67,s)),a[y+2]=z*(U+D*u[y]+_),S=Math.max(S,a[y+1]);let B=j*J(5.42,5.9,s)*J(-.28,.62,Oe((U+.29)*6.48))*(1-J(1.5,1.92,He(U+.29))),P=Math.min(1,w+.67*B+.78*(1-J(0,.165,s)));v[f*2]=Math.round(255*P),v[f*2+1]=Math.round(255*(1-P)*J(.009,.114,R+.023*k+.037*J(.78,.925,F)))}if(!e)for(let f=0;f<n.length;f+=3){let y=n[f];n[f]=n[f+1],n[f+1]=y}let d=(e?8.5:5.5)/S;for(let f=1;f<a.length;f+=3)a[f]*=d;return x.setAttribute("castSurface",new it(v,2,!0)),x.computeVertexNormals(),x}function _o({sun:e=wt(.876,.065,.477),clock:t=new $e(0),solarRGB:c=new $e(new ye(1,.48,.19))}){let r=new Uint8Array(32768),l=713;for(let a=0;a<r.length;a++)l=Math.imul(l,1664525)+1013904223>>>0,r[a]=l>>>24;let m=new Gt(r,32,32,32);m.format=dt,m.wrapS=m.wrapT=m.wrapR=ft,m.magFilter=ct,m.minFilter=lt,m.generateMipmaps=!0,m.needsUpdate=!0;let x=new pe({metalness:.74,roughness:.39});return x.onBeforeCompile=a=>{a.uniforms.castNoise=new $e(m),a.uniforms.castSun=new $e(e),a.uniforms.castTime=t,a.uniforms.castTint=c;let v=`varying vec4 castPos; varying vec4 castWear;
`;a.vertexShader=nt+`uniform float castTime; attribute vec2 castSurface;
`+v+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
       castPos=vec4(position,1.-step(0.,modelMatrix[3].y));
       castPos.y+=modelMatrix[3].y;
       castWear=vec4(castSurface,normal.y,0.);
       // The foamy waterline and bronze share the exact spectral phases.
       // Skip the two wave samples entirely above the splash zone.
       if(castPos.y < -1.1){
         vec2 p=(modelMatrix*vec4(position,1.)).xz;
         castWear.w=max(breakers(p,castTime),breakers(p,castTime-.86)-.057);
       }`),a.fragmentShader=v+`
      uniform highp sampler3D castNoise;
      uniform vec3 castSun;
      uniform vec3 castTint;
    `+a.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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
        #include <opaque_fragment>`)},x.addEventListener("dispose",()=>m.dispose()),x}function so(e,t,c={}){let r=_o(c);function l(m,x,a,v,n){let u=new Ge(Lo(m,t),r);return u.name=m?"Homigot • Sea right hand":"Homigot • Land left hand",u.castShadow=u.receiveShadow=!0,u.position.set(x,a,v),u.rotation.y=n,e.add(u),u}return l(!1,0,.72,0,-.21),l(!0,120.77,-3.04,1.79,-.275)}function jo(e,t){let c=e.geometry,{position:r,normal:l,castSurface:m}=c.attributes,x=c.index.array,a=new Float32Array(r.count),v=new Float32Array(r.count);for(let n=0;n<x.length;n++){let u=x[n],S=x[n%3===2?n-2:n+1],d=r.getX(u)-r.getX(S),f=r.getY(u)-r.getY(S),y=r.getZ(u)-r.getZ(S);a[u]+=d*l.getX(u)+f*l.getY(u)+y*l.getZ(u),v[u]+=d*d+f*f+y*y}for(let n=0;n<r.count;n++){let u=r.getX(n),S=r.getY(n),d=r.getZ(n),f=Math.tanh(.69*a[n]/(1e-4+v[n])),y=Math.sin(13*u+9*d+1.3*S+Math.sin(6*d-S)),U=Math.max(0,-f),s=Math.max(0,f);m.setXY(n,Math.min(1,m.getX(n)+.38*U),Math.min(1,m.getY(n)+s*(.34+.12*y)));let h=(t?.009:.013)*f*(1+.26*y)*Fe.smoothstep(S,.16,1)*(1-Fe.smoothstep(S,5,5.5));r.setXYZ(n,u+h*l.getX(n),S+h*l.getY(n),d+h*l.getZ(n))}c.computeVertexNormals()}function Po(e,t){let{position:c,normal:r}=e.geometry.attributes,l=[],m=new Y(0,1,0),x=new Y,a=new Je,v=new Dt([[1,-.64],[.89,.29],[.58,.74],[.32,.59],[.24,.02]].map(f=>new _t(...f)),t?5:7),n=[],u=new ye;for(let f=0;f<v.attributes.position.count;f++)u.setHex([5457977,12167820,15590861,9863780,3551013][f%5]).toArray(n,3*f);v.setAttribute("color",new Ce(n,3));for(let f=0;f<c.count;f++){let y=c.getY(f),U=c.getX(f),s=c.getZ(f);y<.28||y>.97+.18*Math.sin(5*U+2*s)||Math.sin(11*U-6*s+3*y)<-.18||l.push(f)}let S=Math.min(t?44:122,l.length),d=new Ie(v,new pe({vertexColors:!0,roughness:.57}),S);for(let f=0;f<S;f++){let y=l[Math.floor(f*l.length/S)];a.position.fromBufferAttribute(c,y),x.fromBufferAttribute(r,y),a.quaternion.setFromUnitVectors(m,x),a.scale.setScalar(.044+.025*Math.sin(17*y)),a.updateMatrix(),d.setMatrixAt(f,a.matrix)}d.name="상생의 손 · 조간대 따개비",d.receiveShadow=!0,e.add(d)}function io(e){let{root:t,low:c,light:r,grid:l,random:m,stone:x}=e,a=new Ze,v=-Te;t.add(a),a.position.set(-78.8,-.73,-v);let n=so(a,c,r);for(let h of a.children)h!==n&&(h.position.y-=a.position.y),jo(h,c);$t(n,c),eo(a.getObjectByName("Homigot • Land left hand").material),Po(n,c);let u=x(16777215,1.17);u.roughness=.76,u.normalScale.set(.52,.52),u.onBeforeCompile=h=>{h.fragmentShader=h.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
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
   roughnessFactor=clamp(roughnessFactor+.07*worn,.16,1.);`)};let S=new Ie(new Pe(1.569,.26,1.035),u,768),d=new pt,f=new ye;for(let h=0;h<16;h++)for(let p=0;p<48;p++){let F=h*48+p;S.setMatrixAt(F,d.makeTranslation(4.2-h*1.58-p%2*.42,-.13-m()*.003,(p-23.5)*1.045)),S.setColorAt(F,f.setHex(9144194).multiplyScalar(.77+m()*.23))}S.material.vertexColors=!1,S.receiveShadow=!0,t.add(S);let y=(h,p)=>{let F=4.2-24.8*Fe.smoothstep(Math.abs(p),24,35);return-.029+Math.max(-6,Math.min(0,F-h)*.97)+Math.min(3,Math.pow(Math.max(0,-h-277)*.019,2))};l(-300,12,-140,140,c?76:144,60,y,()=>9670275,x(16777215,.63)).receiveShadow=!0,Ot(e,v),Qt(e,v);let U=ro(e,Kt(e,v)),s=qt();return{...U,height:Jt,nav:Wt,trail:s,offset:-3,photo:{...ot[1],fov:42,title:"상생의 손 · 손바닥과 수평선"},dispose(){s.dispose(),U.dispose?.()}}}worldResult=io(worldContext);worldResult.schedule={dawn:1798754905332,rise:1798756345332,contact:1798756345332,full:1798756554687,end:1798757068479};
return worldResult}
