/*homigot*/export function build(worldContext){let worldResult;
var Qe=Q("BoxGeometry");var ft=Q("BufferAttribute"),Je=Q("BufferGeometry");var Lt=Q("CanvasTexture");var _t=Q("CatmullRomCurve3");var Ie=Q("Color");var rt=Q("CylinderGeometry");var jt=Q("Data3DTexture");var Pt=Q("DataTexture");var Zt=Q("DoubleSide");var De=Q("Float32BufferAttribute");var Oe=Q("Group");var je=Q("InstancedMesh");var Vt=Q("LOD"),Jt=Q("LatheGeometry");var dt=Q("LinearFilter");var ut=Q("LinearMipmapLinearFilter");var Ae=Q("MathUtils");var mt=Q("Matrix4");var Pe=Q("Mesh"),Wt=Q("MeshBasicMaterial");var he=Q("MeshStandardMaterial");var He=Q("Object3D");var Ye=Q("PlaneGeometry");var xt=Q("RedFormat");var ht=Q("RepeatWrapping");var qt=Q("SRGBColorSpace");var Qt=Q("ShaderMaterial");var nt=Q("Uniform");var Ot=Q("Vector2"),oe=Q("Vector3"),Ht=Q("Vector4");function Q(e){return worldContext.T[e]}var{abs:ze,hypot:kt,round:Ke,min:Nt,max:Yt}=Math,Ge=41.97*Math.tan(.4935-.105)-1.79,Mt=Ge-77,Tt=(e,t)=>t*(44+11*(.5+.5*Math.sin(43*e+t*8.35)));function Xt(e,t,c){if(e>-21)return!1;let n=e+78.8,l=t-Ge,x=ze(l);if(n*n+l*l<(4.35+c)**2||(n-41)**2+(l+63)**2<(4.65+c)**2)return!0;if(x>22&&x<34){let M=s=>ze(n-s+16*Yt(0,Nt(7,Ke((s-n)/16))));if(ze(x-30)<3.39+c&&M(46)<7.39+c||ze(x-24)<.82+c&&M(50)<1.61+c||ze(x-24)<.58+c&&M(54)<.58+c)return!0}if(x>42&&x<57){let M=Yt(0,Nt(23,Ke((28-n)/6.1)));if((28-M*6.1-n)**2+(Tt(M,Math.sign(l))-l)**2<(1.12+c)**2)return!0}return!1}function bo(e,t,c){let n=e-67.2,l=t-Mt;return e>=-22&&n<=0&&ze(l)<(e<24.6?1.77:1.03)-c||n*n+l*l<(3.73-c)**2||(n-24.5)**2+(l-12.3)**2<(5.84-c)**2?!0:n>=0&&n<=24.5&&ze(l*24.5-n*12.3)<(1.03-c)*27.41}function st(e,t,c){return e<-204+c||e>98||t<Ge-82+c||t>Ge+60-c?!1:e>-21.58-c&&(e>4-c||ze(t)>24.45-c)?bo(e,t,c):!Xt(e,t,c)}function qe(e,t){return Number.isFinite(e)&&Number.isFinite(t)&&st(e,t,0)}function Kt(e,t){return e>-21&&t<-40?.024:e>-20.7&&ze(t)<25?0:e>-112.3&&ze(t-Ge)<22?-.01:-.026}function Ro(e,t,c){let n=Math.ceil(kt(t,c)/.085);if(!(!n||!Number.isFinite(n))){t/=n,c/=n;for(let l=0;l<n;l++){let x=e.x+t,M=e.z+c;if(qe(x,M)){e.x=x,e.z=M;continue}if(e.x>67&&e.x<92&&e.z<-40){let s=(t*24.5+c*12.3)/751.54;if(qe(e.x+s*24.5,e.z+s*12.3)){e.x+=s*24.5,e.z+=s*12.3;continue}}qe(x,e.z)?e.x=x:qe(e.x,M)&&(e.z=M)}}}function Fo(e,t,c,n,l=!1){let x=Math.ceil(kt(c,n)/.09);for(let M=1;M<=x;M++){let s=e+c*M/x,R=t+n*M/x;if(l?Xt(s,R,0):!st(s,R,0))return(M-1)/x}return 1}var $t={valid:qe,move:Ro,sight:Fo},it=[["해맞이광장 · 첫 해",0,0,115.3,1.5],["바다 상생의 손",1.8,10,99.4,1.5],["호미곶등대",-32,-27,344,24],["해상 데크 입구",-24,Mt,90,-3],["중간 전망대 · 해안선",67.2,Mt,262,2],["끝 전망대 · 동해",91.7,Mt+12.3,119,-2],["육지 상생의 손",-62,Ge,270,13],["해송 산책길",-108,Ge+39,111,0],["국립등대박물관 앞",-138.8,Ge-67,0,9],["새천년기념관 앞",-181,Ge-11.5,270,14],["남쪽 상가 거리",-64,Ge+58,180,10]].map(([e,t,c,n,l])=>({title:e,x:t,z:c,az:n,pitch:l,fov:48})),Ve=305,gt=Ve*146,Xe=e=>({x:e%Ve-205,z:Math.floor(e/Ve)-68}),wt=(e,t)=>kt(e.x-t.x,e.z-t.z);function St(e,t,c){let n=Math.ceil(wt(e,t)/.14);for(let l=1;l<n;l++){let x=l/n;if(!st(e.x+(t.x-e.x)*x,e.z+(t.z-e.z)*x,Nt(c,.05*l,.05*(n-l))))return!1}return!0}var at,Ut,yt;function Co(e){if(!at){at=new Uint8Array(gt);for(let M=0;M<gt;M++){let s=Xe(M);at[M]=+st(s.x,s.z,.21)}}let t=new Int32Array(gt),c=new Int32Array(gt).fill(-1),n=0,l=Ke(e.x)+205+Ve*(Ke(e.z)+68);for(let M=-2;M<=2;M++)for(let s=-2;s<=2;s++){let R=l+M+Ve*s;at[R]&&St(e,Xe(R),0)&&(t[n++]=R,c[R]=R)}let x=[1,-1,Ve,-Ve,Ve+1,Ve-1,-Ve+1,-Ve-1];for(let M=0;M<n;M++){let s=t[M],R=Xe(s);for(let a of x){let h=s+a;if(!at[h]||c[h]!==-1)continue;let T=Xe(h);st((R.x+T.x)/2,(R.z+T.z)/2,.13)&&(c[h]=s,t[n++]=h)}}yt=c,Ut={x:e.x,z:e.z}}function It(e,t){if(!qe(e.x,e.z)||!qe(t.x,t.z))return[];if(St(e,t,.2))return[t];(!Ut||wt(Ut,e)>0)&&Co(e);let c=Ke(t.x)+205+Ve*(Ke(t.z)+68),n=-1,l=1/0;for(let s=-2;s<=2;s++)for(let R=-2;R<=2;R++){let a=c+s+Ve*R,h=Xe(a),T=wt(h,t);yt[a]>=0&&T<l&&St(h,t,0)&&(n=a,l=T)}if(n<0)return[];let x=[t];for(;x.push(Xe(n)),yt[n]!==n;)n=yt[n];let M=[];for(let s=x.length-1;s>=0;){let R=M.at(-1)||e;for(;s>0&&St(R,x[s-1],.18);)s--;M.push(x[s--])}return M}function eo(){let e;function t(c,n){c.clear(),e?.remove(),e=document.createElement("dialog"),e.id="homigotTrail",e.setAttribute("aria-label","호미곶 산책"),e.style.cssText="background:#11232cee;color:#fff6e6;border:1px solid #bfac8d;border-radius:18px;width:min(370px,94vw);max-height:86dvh;padding:18px;box-sizing:border-box;overflow:auto;margin:auto;overscroll-behavior:contain",e.innerHTML=`<style>
  #homigotTrail::backdrop{background:#06172066}
  #homigotTrail button{color:inherit;border:1px solid #ffffff24;background:#ffffff0a;display:flex;align-items:center;justify-content:space-between;width:100%;border-radius:10px;gap:8px;min-height:44px;white-space:normal;word-break:keep-all;font:inherit;font-size:14px;padding:7px 12px;margin-top:5px}
  #homigotTrail button:hover,#homigotTrail button:focus-visible{background:#27525b}
  #homigotTrail span{color:#ffcf9a;font-variant-numeric:tabular-nums;flex:none}
  #homigotTrail h3{font-size:12px;color:#9cd6d7;margin:16px 0 6px}
  </style><div style="display:flex;align-items:center;justify-content:space-between"><strong style="font-size:19px">호미곶 산책</strong><button style="width:auto;margin:0">닫기</button></div><div style="font-size:13px;line-height:1.55;margin-top:6px">목적지를 고르면 걸어가요. 직접 움직이면 안내가 멈춰요.</div>`,e.querySelector("button").onclick=()=>e.close();for(let[l,x]of[["등대와 바닷길",[2,3,4,5]],["광장과 해송길",[6,7,8,9,10]],["일출을 보려면",[0,1]]]){let M=document.createElement("h3");M.textContent=l,e.append(M);for(let s of x){let R=it[s],a=It(n,R),h=document.createElement("button"),T=document.createElement("span"),u=a.reduce((m,v,U)=>{let i=a[U-1]||n;return m+Math.hypot(v.x-i.x,v.z-i.z)},0);h.dataset.stop=s,h.textContent=R.title,h.disabled=!a.length,T.textContent=h.disabled?"경로 없음":u<.15?"현재 위치":`${Math.ceil(u)} m`,h.append(T),h.onclick=()=>{e.close(),c.walk(R)},e.append(h)}}document.body.append(e),e.showModal()}return{label:"호미곶 산책",open:t,route:It,outlook:c=>it.slice(2).find(n=>Math.hypot(c.x-n.x,c.z-n.z)<1.3),dispose(){e?.remove()}}}function to({root:e,low:t},c){let n=[],l=new He,x=new Ie;function M(i,S,p,N,V,k,E,P){l.position.set(i-78.8,S,p-c),l.scale.set(N,V,k),l.rotation.y=-E,l.updateMatrix(),n.push([l.matrix.clone(),P])}let s=9012865,R=9531481,a=3620160,h=new he({roughness:.59}),T=t?16:32,u=new je(new rt(1,1,.52,T),h,2),m=0;function v(i,S,p,N,V){let k=Math.atan2(N-S,p-i),E=Math.cos(k),P=Math.sin(k),B=Math.hypot(p-i,N-S);function D(q,L,H,Z,ve,ce,be){M(i+q*E-H*P,L,S+q*P+H*E,Z,ve,ce,k,be)}D(B/2,-.16,0,B,.37,V,R);for(let q of[-1,1]){let L=q*(V/2-.12),H=Math.ceil(B/(t?2.9:1.7));D(B/2,-.36,L,B,.23,.18,a);for(let Z of t?[1.14]:[.39,.72,1.14])D(B/2,Z,L,B,.062,.065,s);for(let Z=0;Z<=H;Z++)D(Z*B/H,.57,L,.09,1.15,.09,a),t||D(Z*B/H,.068,L,.18,.086,.18,s),Z%3===0&&D(Z*B/H,1.184,L,.15,.054,.14,14133864);D(B/2,.028,L-q*.2,B,.009,.061,12884834);for(let Z=2;Z<B;Z+=6.2)D(Z,-2.55,.76*L,.51,4.55,.51,6512987),D(Z,-3.29,.76*L,.53,1.09,.53,a)}}v(58,-77,104,-77,4.7),v(104,-77,142,-77,3.2),v(149.8,-75.1,165,-67.46,3.2);for(let[i,S,p]of[[146,-77,4.35],[170.5,-64.7,6.5]]){u.setMatrixAt(m,new mt().makeScale(p,1,p).setPosition(i-78.8,-.24,S-c)),u.setColorAt(m++,x.setHex(R));for(let N=0;N<T;N++){let V=2*Math.PI*N/T,k=i+p*Math.cos(V),E=S+p*Math.sin(V);N%(T/4)===0&&M(i+.65*p*Math.cos(V),-2.5,S+.65*p*Math.sin(V),.85,4.5,.85,V,a);let P=Math.cos(Math.asin(1.6/p)+Math.PI/T);if(!(Math.cos(V-(p>5?3.61:Math.PI))>P||p<5&&Math.cos(V-.47)>P)){M(k,.56,E,.1,1.1,.1,V,a);for(let B of t?[1.14]:[.39,.72,1.14])M(k,B,E,.07,.07,2*p*Math.tan(Math.PI/T)+.01,V,s)}}}u.receiveShadow=!0,e.add(u);let U=new je(new Qe,h,n.length);n.forEach(([i,S],p)=>{U.setMatrixAt(p,i),U.setColorAt(p,x.setHex(S))}),U.receiveShadow=!0,h.onBeforeCompile=i=>{i.uniforms.deckZ={value:c-77},i.fragmentShader=`uniform float deckZ;
`+i.fragmentShader,i.fragmentShader=i.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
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
    roughnessFactor=mix(roughnessFactor,.23,splash);`)},U.name="북쪽 해상 전망 데크",e.add(U)}var{cos:ge,sin:Ne,PI:ne}=Math,ct=2*ne,Y=15657697,ee=3226174,re=11977155,$e=4282725,Me=8551283;function oo({root:e,low:t,stone:c,renderer:n},l){let x=new Oe;x.position.set(-78.8,0,-l),x.name="호미곶 해맞이광장",e.add(x);let M=645627492,s=()=>(M=Math.imul(M,1664525)+1013904223>>>0)/4294967296,R=new he({roughness:.77}),a=new he({vertexColors:!0,roughness:.61}),h=new he({color:16768941,emissive:16759396,emissiveIntensity:1.7}),T=new Qe,u=new He,m=new Ie,v=[],U=[],i=[];function S(r,f,o,d,g,b,y,C,F=0,w=0){u.position.set(f,o,d),u.scale.set(g,b,y),u.rotation.set(w,F,0,"YXZ"),u.updateMatrix(),r.push([u.matrix.clone(),C])}let p=(...r)=>S(v,...r);function N(r,f,o=T,d=R){if(!f.length)return;let g=new je(o,d,f.length);return f.forEach(([b,y],C)=>{g.setMatrixAt(C,b),g.setColorAt(C,m.set(y))}),g.name=r,g.receiveShadow=!0,g.castShadow=d===R,x.add(g),f.length=0,g}let V=[],k=[],E=[],P=[];function B(r,f){V.push(...r),E.push(r[0],r[2]),m.set(f).toArray(k,k.length)}function D(r,f,o,d,g,b=g){let y=V.length/3;B(r,g),B(f,g),B(o,b),B(d,b),P.push(y,y+1,y+2,y,y+2,y+3)}function q(r,f=a){if(V.length){let o=new Je;for(let[g,b,y]of[["position",V,3],["color",k,3],["uv",E,2]])o.setAttribute(g,new De(b,y)),b.length=0;o.setIndex(P),P.length=0,o.computeVertexNormals();let d=new Pe(o,f);d.name=r,d.receiveShadow=!0,d.castShadow=f===a,x.add(d)}N(r,v)}function L(r,f,o,d,g,b,y=1){let C=(F,w,J)=>[r+Ne((F-.5)*ct/o)*J/ge(ne/o),w,f+ge((F-.5)*ct/o)*J*y/ge(ne/o)];for(let[F,w,J]of b){for(let I=0;I<o;I++)D(C(I,d,g),C(I+1,d,g),C(I+1,F,w),C(I,F,w),J);d=F,g=w}}p(-80,-2.026,-12,277,4,272,6907743);for(let r of[-1,1]){let f=l+r*73,o=(d,g)=>p(58.09,.09,(d+g)/2,.78,.22,g-d,Me);r<0?(o(f-48,-79.35),o(-74.65,f+48)):o(f-48,f+48);for(let d=0;d<32;d++)p(58.24,-1.85,f+d*3-46.5,.76,3.65,2.96,d%3?8486263:7499369)}let H=c(16777215,.83);H.normalScale.set(.39,.39),H.onBeforeCompile=r=>{r.fragmentShader=r.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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
    // Earth uses the same local aggregate, without the cut stone joints.
    // Only the dark mulch falls below the blue channel of the slate.
    float cut=smoothstep(.035,.09,vColor.b);
    diffuseColor.rgb*=vec3(1.12,1.033,.957)*(.91+.23*worn)*(1.-.47*foot)
      *(1.+cut*(tone*.16+clarity*(.105*lip-.58*joint)));`)};function Z(r,f,o,d,g,b,y){let C=.5*g/Math.hypot(o-r,d-f),F=(f-d)*C,w=(o-r)*C;D([r-F,b,f-w],[r+F,b,f+w],[o+F,b,d+w],[o-F,b,d-w],y)}Z(-131,-14,58.49,-14,188,-.014,9866883);let ve={x:22,z:-96,w:24,d:16,h:5.89},{x:ce,z:be,w:we,d:Se}=ve,Re=be+Se/2;for(let r of[-1,1]){let f=ce+r*we/2,o=be-Se/2,d=[f,-.006,Re],g=[f,-.006,o],b=[f+r*1.6,-.006,o],y=[f+r*1.6,-.006,Re+1.6];r>0?D(g,d,y,b,4275513,9866883):D(d,g,b,y,4275513,9866883)}D([ce+we/2,-.006,Re],[ce-we/2,-.006,Re],[ce-we/2-1.6,-.006,Re+1.6],[ce+we/2+1.6,-.006,Re+1.6],4275513,9866883),Z(-33.5,0,58.49,0,44,-.009,11708574);let te=13673317,X=5398886,fe=13089707;function ae(r,f,o,d,g,b){let y=Math.hypot(o-r,d-f),C=(o-r)/y,F=(d-f)/y;Z(r,f,o,d,g,b,fe);for(let w of[-1,1]){let J=(I,z,G,_)=>Z(r-F*I,f+C*I,o-F*I,d+C*I,z,b+G,_);J(w*(g/2-.18),.36,.002,X),J(w*(g/2-.51),.072,.003,te);for(let I=2;I<y-.5;I+=t?6:3){let z=w*(g/2-.18),G=r+C*I-F*z,_=f+F*I+C*z;Z(G,_,G+C*.29,_+F*.29,.23,b+.004,te)}}}ae(-131,-11.5,-16,-11.5,7,-.006),ae(-68,-87,-68,64,5.6,.001),ae(55.8,-77,55.8,62,3,.001);for(let r of[-38,38])ae(-120,r,55,r,5,-.006);ae(-68,-77,58,-77,4.7,.009),ae(-120,58,56,58,4.4,.009),ae(-60,-88,-60,-77,5,.001),ae(41,-77,41,-67,4.2,.001),ae(41,-59,41,-38,4.2,.001);for(let r of[-21,-19,-5,5,18,20])Z(-33.5,r,54.5,r,.36,.003,Me);for(let r=-2;r<5;r++)Z(r*12,-22,r*12,22,.81,.009,13023400);for(let r of[8,8.38,12.5,13.3,18])L(0,0,t?64:112,.016,r+(r===13.3?.68:.18),[[.016,r,10977121]]);for(let[r,f,o]of[[-68,-11.5,3.6],[-116,-11.5,3.1],[-60,-77,3.4],[41,-63,7.1],[41,-77,2.3],[-68,58,2.5],[41,38,2.3]]){let d=o>5?t?32:52:t?20:32;L(r,f,d,.018,o,[[.018,o-.33,X],[.018,o-.41,te]]);for(let g=0;g<16;g++){let b=g*ne/8,y=ge(b),C=Ne(b),F=o*(g%4===0?.78:g%2===0?.6:.49);Z(r+.34*o*y,f+.34*o*C,r+F*y,f+F*C,g%4===0?.24:.11,.017,g%4===0?te:X)}L(r,f,d,.018,.31*o,[[.018,.24*o,te],[.018,.12*o,X]])}for(let r of[-1,1]){for(let f=0;f<24;f++){let o=28-f*6.1,d=Tt(f,r),g=t?6:8,b=t?.95:1.02,y=b-.13;L(o,d,g,-.014,b,[[.075,y,Me]]);let C=V.length/3;B([o,.17,d],2891029);for(let F=0;F<g;F++){let w=(F-.5)*ct/g,J=y/ge(ne/g);B([o+J*Ne(w),.075,d+J*ge(w)],F%2?5389097:4797477),P.push(C,C+F+1,C+(F+1)%g+1)}}for(let f=0;f<8;f++){let o=46-16*f,d=r*30;Z(o-6.8,d,o+6.8,d,5.6,.285,4995110);for(let g of[-1,1]){let b=o-6.8*g,y=o+6.8*g,C=d+g*2.8;D([y,.285,C],[b,.285,C],[b-.2*g,.365,C+.2*g],[y+.2*g,.365,C+.2*g],5851449,11512475),D([y,.285,d-g*2.8],[y,.285,C],[y+.2*g,.365,C+.2*g],[y+.2*g,.365,d-g*3],5851449,11512475)}}}q("화강석 띠와 동심원",H);let se=new Pe(new rt(3.4,3.86,.74,42),new he({color:6510154,roughness:.69}));se.name="육지 상생의 손 · 받침",se.position.y=.37,se.castShadow=se.receiveShadow=!0,x.add(se);let me=r=>3.62-.073*r,ye=[[.26,3.86,Me],[.69,me(.69),Y]];for(let r=3.75;r<18;r+=3.14)ye.push([r,me(r),Y],[r+.08,me(r)+.08,re],[r+.25,me(r+.25),Y]);L(41,-63,8,-.02,3.86,[...ye,[19.15,2.23,Y],[19.43,2.94,Y],[19.75,2.94,Y],[19.82,2.98,ee],[19.82,1.98,re],[21.51,1.9,Y],[21.78,2.39,Y],[21.97,2.39,re],[21.97,1.64,Y],[22.43,1.64,Y],[22.57,1.7,ee]]),L(41,-63,16,22.57,1.53,[[24.31,1.53,8494241],[24.47,1.86,ee],[24.56,1.86,re],[25.13,1.12,4412249],[25.47,.32,ee],[25.64,.27,ee],[25.64,.055,re],[26.4,.022,ee]]);for(let r=0;r<8;r++){let o=function(d,g,b,y,C,F,w,J=0){p(41+d*ge(f)+b*Ne(f),g,-63-d*Ne(f)+b*ge(f),y,C,F,w,f,J)},f=r*ne/4;for(let[d,g]of[[19.82,2.86],[21.97,2.28]]){let b=2*g*Math.tan(ne/8),y=t?3:5;for(let C=0;C<y;C++)o(b*(C/y-.5),d+.49,g,.048,.98,.048,ee);for(let C of[.43,.97])o(0,d+C,g,b,.052,.053,ee)}for(let d of[-1,1])o(d*.56,18.95,2.45,.22,.85,.2,Y,.71);if(!(r%2)){for(let d=0;d<6;d++){if(r%4&&d%2===0)continue;let g=!r&&!d,b=g?1.63:1.78+d*3.14,y=g?2.36:1.47,C=g?1.31:.79,F=me(b);o(0,b,F,C+.25,y+.24,.13,12763065,-.073),o(0,b,F+.074,C,y,.04,2637385,-.073),o(0,b-y/2,F+y*.037,C+.39,.13,.33,Y),t||o(0,b+.22,F+.1,C,.07,.07,re)}o(0,20.68,1.96,.67,1.38,.1,$e)}}for(let r=0;r<16;r++){let f=r*ne/8;p(41+1.57*Ne(f),23.44,-63+1.57*ge(f),.07,1.8,.08,ee,f),S(U,41+1.56*Ne(f+ne/16),23.45,-63+1.56*ge(f+ne/16),.53,.96,.09,Y,f+ne/16)}q("호미곶등대 · 26.4 m");let de=-165,ie=-11.5;p(de-14,9.43,ie,28,18.9,38,re);for(let r=0;r<4;r++){let f=r*4.72,o=32+r*.4;L(de,ie,t?20:36,f,31,[[f+3.22,31,$e],[f+3.32,o,ee],[f+4.01,o+.1,Y],[f+4.13,o+.1,Me],[f+4.72,o+.22,re],[f+4.72,r===3?0:31,Y]],.72)}let Te=t?20:36;for(let r=0;r<Te;r++){let f=r*ct/Te,o=Ne(f),d=ge(f),g=Math.atan2(o*.72,d),b=62*Math.tan(ne/Te)*Math.hypot(d,.72*o),y=(C,F,w,J,I,z)=>p(de+F*o,C,ie+.72*F*d,w,J,I,z,g);y(9.43,31.12,.24,18.86,.51,re);for(let C=0;C<4;C++)y(C*4.72+2.94,31.05,b,.55,.17,2439233),t||y(C*4.72+.21,31.13,b,.24,.36,8754843)}L(de+9,ie,24,18.88,11.7,[[20.12,11.7,re],[20.12,10.86,ee],[23.63,10.86,$e],[24.24,12.44,Y],[25.77,3.75,re],[25.77,0,re]]),p(-131.1,4.16,ie,5.6,.54,17,re),p(-131,8.6,ie,1.3,1.87,18,Y);for(let r of[-1,1])p(-130,1.94,ie+r*7,.46,3.92,.46,re);q("새천년기념관");function xe({x:r,z:f,w:o,d,h:g}){for(let b of[-1,1]){let w=function(G,_,j,K,W,$,Fe=$){b<0&&([G,_]=[_,G]),D(F(G,j,W),F(_,j,W),F(_,K,W),F(G,K,W),$,Fe)},J=function(G,_,j,K){b<0&&([G,_]=[_,G]);let W=j+.03;D(F(G,j,K),F(_,j,K),F(_,j,.012),F(G,j,.012),Y),D(F(_,W,K),F(G,W,K),F(G,W,.012),F(_,W,.012),Me)},y=r+b*o/2,C=f+d/2,F=(G,_,j)=>[y+b*j,_,C-G],I=(G,_,j,K)=>p(y+b*j*.5,G,f,j,_,d,K);w(0,d,-.025,g-.02,.012,5328199,7893870),w(0,d,-.02,.58,.15,3749429,8550768);for(let G of[0,d]){let _=G===0?.15:.13,j=F(G,-.02,0),K=F(G,-.02,_),W=F(G,g-.5,0),$=F(G,g-.5,_);b>0==(G===0)?D(j,K,$,W,Me,12826271):D(K,j,W,$,Me,12826271)}I(.66,.17,.24,re),I(3.63,.19,.42,Y),I(g-.12,.065,.28,13412981),I(g-.255,.49,.22,ee);let z=d/5;for(let G=0;G<5;G++){let _=G*z,j=_+z,K=(_+j)/2;if(G===0||G===3){w(_,j,.74,3.26,.032,2440004,7705500),w(_,j,3.26,3.54,.035,ee);for(let W of[-1,1]){let $=K+W*(z/2-.23),Fe=$-W*.12;w($-.18,$+.18,.74,3.54,.18,11643032,15590093);let Ue=F($-W*.18,.74,.18),Ce=F(Fe-W*.18,.74,.032),ke=F($-W*.18,3.54,.18),Bt=F(Fe-W*.18,3.54,.032);b*W<0?D(Ue,Ce,Bt,ke,Me,ee):D(Ce,Ue,ke,Bt,Me,ee)}p(y+b*.09,2.11,C-K,.125,2.76,.085,ee),p(y+b*.086,2.78,C-K,.105,.11,z-.75,ee)}else for(let W=0;W<3;W++){let $=.744+W*.93;W<2&&J(_+.024,j-.024,$+.9,.135),w(_+.024,j-.024,$,$+.9,.135,W===0?11641486:15392713,W===2?10392709:13878959)}w(_+.024,j-.024,3.73,4.57,.13,12891550,15655886),J(_+.024,j-.024,4.57,.13),w(_+.024,j-.024,4.6,g-.5,.13,14931904,7829365),p(y+b*.123,2.13,C-j+.05,.21,2.82,.14,12102549)}p(y+b*.12,2.13,C,.23,2.82,.22,Y)}}function pe(r,f,o,d,g,b,y){let C=f+b*d/2,F=Math.round(o/(b<0?3.4:4.5)),w=o/F,J=Math.floor(g/4),I=(z,G,_,j,K,W,$)=>p(r+z,G,C+b*_,j,K,W,$);p(r,g/2-.02,f-b*.32,o,g,d-.64,y),p(r,g+.16,f,o+.6,.36,d+.68,Y),I(0,.29,-.27,o,.62,.71,6512217),I(0,g-.26,-.25,o,.49,.9,ee);for(let z=0;z<J;z++){let G=z*4,_=z===J-1?g-.5:G+4;I(0,G+3.48,-.33,o,.49,.68,2635065),I(0,(G+3.62+_)/2,-.31,o,_-G-3.62,.67,y),I(0,G+3.63,.06,o+.24,.19,b>0?1.28:.69,Y),I(0,G+.66,-.27,o,.17,.97,re),z&&I(0,G+.29,-.34,o,.59,.64,y);for(let j=0;j<F;j++){let K=(j+.5)*w-o/2,W=(j*7+z*3+Math.abs(r))%5,$=[3690586,5533304,3229010,4216674,6584441][W];if(b>0){let Fe=r+K-w/2,Ue=Fe+w,Ce=G+.7,ke=C-.46;D([Fe,Ce,ke],[Ue,Ce,ke],[Ue,Ce+2.6,ke],[Fe,Ce+2.6,ke],$,$e)}else I(K,G+2,-.54,w,2.6,.16,$);t||I(K,G+2,-.39,.085,2.61,.14,ee)}I(0,G+2.78,-.39,o,.11,.16,ee)}for(let z=0;z<=F;z++){let G=(z===0?.29:z===F?o-.29:z*w)-o/2;I(G,g/2-.02,-.2,z===0||z===F?.58:.39,g,.88,y)}p(r+o*.26,g+.8,f,4,1.4,2.7,Me)}pe(-60,-125,112,27,9.2,1,Y),pe(-98,-99,36,25,11.7,1,re),pe(-23,-101,38,21,7.3,1,Y),L(-60,-100,24,-.02,11.45,[[.45,11.45,Me],[6.15,11.38,$e],[8.26,12.28,Y],[8.26,8.1,re],[10.2,8.1,$e],[11.4,2.65,re],[11.4,0,re]]);for(let r=0;r<24;r++)p(-60+11.5*Ne(r*ne/12),3,-100+11.5*ge(r*ne/12),.17,6.3,.22,re,r*ne/12);pe(ce,be,we,Se,ve.h,1,15260353),xe(ve),q("국립등대박물관 · 관사");for(let r=0;r<12;r++){let f=39-14*r,o=71+s()*7,d=4.6+Math.floor(s()*3)*3.9;pe(f,o,13.6,15,d,-1,[12696496,9202008,15064262,10066324][r%4]);let g=[4351333,9589564,4412775,11237442][r%4];p(f,3.4,o-8.4,13.4,.18,2.1,g,0,-.24),p(f,3,o-9.39,13.4,.34,.1,g);for(let b of[-1,1])p(f+b*5,3.43,o-8.42,.28,.21,2.11,14732458,0,-.24)}if(q("광장 남쪽 상가"),typeof document<"u"){let r=document.createElement("canvas");r.width=1024,r.height=1024;let f=r.getContext("2d");if(f){f.fillStyle="#202c32",f.textAlign="center",f.textBaseline="middle",f.font="bold 112px sans-serif",f.fillText("새천년기념관",512,64),f.fillText("국립등대박물관",512,192);let o=[["새천년기념관",-39,-11.5,ne/2],["국립등대박물관",-68,-19,0],["호미곶등대",41,-41,0],["해상전망대",56,-32,0],["해상전망대",50,-77,-ne/2],["상가거리",-68,18,ne]];o.forEach(([b],y)=>{let C=320+y*128;f.fillStyle="#34464a",f.fillRect(5,C-60,1014,120),f.fillStyle="#ecce91",f.font="bold 88px sans-serif",f.fillText(b,512,C+2);for(let F of[96,928])f.beginPath(),f.moveTo(F-36,C+20),f.lineTo(F,C-24),f.lineTo(F+36,C+20),f.strokeStyle="#ecce91",f.lineWidth=10,f.stroke()});let d=new Lt(r);d.colorSpace=qt,n?.initTexture?.(d);let g=new he({map:d,alphaTest:.4});for(let b=0;b<o.length+2;b++){let y=b<2?new Ye(b?13:17,b?1.5:1.8):new Ye(2.78,.54),C=y.attributes.uv;for(let w=0;w<4;w++)C.setY(w,(C.getY(w)+7-b)/8);let F=new Pe(y,g);if(b>=2){let[,w,J,I]=o[b-2];F.position.set(w,.023,J),F.rotation.set(-ne/2,I,0,"YXZ");let z=new Vt;z.position.copy(F.position),F.position.set(0,0,0),z.addLevel(F,0),z.addLevel(new Oe,t?18:32,.12),z.userData.noHorizon=!0,x.add(z);continue}b?F.position.set(-60,7.17,-87.15):(F.position.set(-130.31,8.6,ie),F.rotation.y=ne/2),F.userData.noHorizon=!0,x.add(F)}}}for(let r of[-1,1])for(let f=0;f<8;f++){let o=54-16*f,d=r*24;p(o,.21,d,.29,.46,.29,Me),p(o,2.32,d,.105,4.3,.105,ee),p(o,4.42,d-r*.37,.31,.12,.97,ee),S(U,o,4.34,d-r*.63,.26,.07,.47,Y);for(let y of[-1,1])p(o-4+y*.87,.228,d,.09,.48,.62,ee),p(o-4+y*.87,.66,d+r*.28,.07,.6,.068,ee,0,r*.16);for(let y=0;y<5;y++)p(o-4,.49,d+(y-2)*.12,2.38,.066,.1,8934451);for(let y=0;y<3;y++)p(o-4,.65+y*.125,d+r*(.32+y*.02),2.38,.103,.054,9987646,0,r*.16);let g=o-8,b=d+r*6;for(let y of[-1,1])p(g,.17,b+y*2.95,14,.39,.1,Me),p(g+y*6.95,.17,b,.1,.39,5.8,Me)}N("해맞이광장 · 벤치와 가로등",v),N("등롱과 유도등",U,T,h);let Ze=[],ot=[],At=[],Le=(r,f,o,d,g,b=-.011)=>S(Ze,r,b,f,o,1,d,new Ie(g,g,g)),go=new rt(.53,1,1,t?4:6,1,!0),Mo=new oe(0,1,0),Rt=new oe;function _e(r,f,o,d=5850422){Rt.subVectors(f,r),u.position.lerpVectors(r,f,.5),u.scale.set(o,Rt.length()+o*.52,o),u.quaternion.setFromUnitVectors(Mo,Rt.normalize()),u.updateMatrix(),ot.push([u.matrix.clone(),d])}function Dt(r,f){let o=[],d=[];function g(y,C,F,w){o.push(y,C,F),d.push(w,w,w)}for(let y=0;y<r;y++){let C=y*2.4,F=.58+.49*s(),w=.12+.82*s(),J=f?.075:.42+s()*.19,I=ge(C),z=Ne(C),G=.83+.49*s();g(-.12*I,-.68,-.12*z,.29),g(.46*I+J*z,w*.5-.34,.46*z-J*I,.62),g(F*I,w,F*z,G),f||(g(-.12*I,-.68,-.12*z,.29),g(F*I,w,F*z,G),g(.4*I-J*z,w*.47-.23,.4*z+J*I,.75))}let b=new Je;return b.setAttribute("position",new De(o,3)),b.setAttribute("color",new De(d,3)),b.computeVertexNormals(),b}let zt=new he({vertexColors:!0,roughness:1,side:Zt}),So=M,yo=Dt(t?6:9,!1),To=Dt(t?12:23,!0);M=So;function pt(r,f,o,d,g,b,y,C){S(i,r,f,o,d,g,d*.83,b,y,.14),C&&S(At,r,f+g*.17,o,d*1.14,g*1.21,d,b,y+.7,-.12)}function Ft(r,f,o,d,g=!1){let b=-o*(.09+s()*.15),y=o*(s()-.5)*.22,C=s()*ct,F=new oe(r,d?.23:-.05,f),w=new oe(r+b*.76,o*.44,f+y),J=new oe(r+b*.6,o*.71,f+y*.65),I=new oe(r+b,o,f+y);_e(F,w,o*.047,4798770),_e(w,J,o*.032),_e(J,I,o*.022,7688250);let z=d?7:4;for(let G=0;G<z;G++){let _=G/z,j=C+G*2.4,K=Ne(j),W=ge(j),$=o*(.35-.19*_),Fe=_<.5?w.clone().lerp(J,_*2):J.clone().lerp(I,_*2-1),Ue=Fe.clone().add(new oe(W*$-.06*o,o*(.09+.05*s()),K*$)),Ce=Fe.clone().lerp(Ue,.56);if(Ce.y-=.068*o,d){_e(Fe,Ce,o*.018),_e(Ce,Ue,o*.012);let ke=Ce.clone().add(new oe(-K*$*.58,.1*o,W*$*.58));_e(Ce,ke,o*.009),pt(ke.x,ke.y,ke.z,o*.151,o*.082,5072711,j+.84,!0)}else _e(Fe,Ue,o*.015);pt(Ue.x,Ue.y,Ue.z,o*(d?.227:.31),o*(d?.105:.145),G%2?3692874:4613192,j,d)}pt(I.x,I.y,I.z,o*.23,o*.14,6321741,C,d),g&&Le(r,f,1.56,1.56,.59),Le(r,f,.92,.84,.56,d?.289:g?.15:-.011),Le(r+b*.6,f+y,o*.48,d?2.1:o*.34,.26,d?.289:-.011)}for(let r of[-1,1]){for(let o=0;o<8;o++){let d=46-16*o,g=r*30,b=g-6*r;Le(d+4,b,1.86,.84,.44),Le(d+8,b,.59,.58,.54);for(let y of[-1,1])Le(d+4+y*.87,b,.24,.51,.64);for(let y=-2;y<=2;y++)Le(d+3*y,g,2.35,3.87,.38);(r>0||o!==0)&&Ft(d,g,4.8+s()*2.34,!0);for(let y=0;y<9;y++){let C=d-5.65+y*1.4,F=g+Ne(1.8*y+o)*1.42,w=.56+s()*.53,J=new oe(C,.26,F);_e(J,new oe(C,.34+w*.42,F),w*.072),Le(C,F,1.3*w,w,.46,.289);for(let I=0;I<(t?3:5);I++){let z=I*2.4+y,G=I?.56*w:0;pt(C+G*ge(z),.32+w*(I?.22:.44),F+G*Ne(z),w*.67,w*(I?.47:.7),[6846261,5268529,8884300,4808248][(y+I+o)%4],z,I===0||!t&&I===2)}}if(o%4===3){let y=N("솔잎과 새순",At,To,zt),C=new Vt;C.position.set(d+24,2,g),y.position.copy(C.position).negate(),y.userData.noHorizon=!0,C.addLevel(y,0),C.addLevel(new Oe,t?43:64,.12),x.add(C)}}for(let o=0;o<24;o++)Ft(28-o*6.1,Tt(o,r),4+s()*5,!1,!0);for(let o=0;o<12;o++)Ft(-129-s()*25,r*(41+o*6),6+s()*5,!1);N("해송 · 줄기",ot,go);let f=N("해송과 사철나무",i,yo,zt);f.castShadow=!t}let vo=new Ye(2,2).rotateX(-ne/2),Ct=new Wt({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});Ct.defines={USE_UV:1},Ct.onBeforeCompile=r=>{r.fragmentShader=r.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
   vec2 radial=vUv*2.-1.;
   float contact=max(0.,1.-dot(radial,radial));
   diffuseColor=vec4(vec3(.012,.009,.014),diffuseColor.r*contact*contact);`)},N("광장 · 접지 그림자",Ze,vo,Ct).userData.noHorizon=!0}var Be=-3.43,{sin:le,cos:ue,abs:ro,min:Vo,max:No}=Math,no=[5854808,6577752,5460820,5328457,6510932,5591892],ao=[7760219,8879728,4802374,6184027,5131077,6837066,10064257];function vt(){let e=[],t=[],c=[],n=[],l=new Ie;function x(a,h,T,u,m=1){let v=e.length/3;return e.push(a,h,T),t.push(a+.57*h,T-.78*h),l.setHex(u).multiplyScalar(m).toArray(c,v*3),v}function M(a,h){for(let T=0;T<a.length;T++){let u=(T+1)%a.length;n.push(a[T],h[T],a[u],a[u],h[T],h[u])}}function s(a,h){for(let T=0;T<a.length;T++)n.push(a[T],h,a[(T+1)%a.length])}function R(a,h,T,u){let m=new Je;m.setAttribute("position",new De(e,3)),m.setAttribute("uv",new De(t,2)),m.setAttribute("color",new De(c,3)),m.setIndex(n),m.computeVertexNormals(),m.computeBoundingSphere();let v=new Pe(m,h);v.name="호미곶 · "+T,v.castShadow=u,v.receiveShadow=!0,a.add(v)}return{point:x,strip:M,fan:s,mount:R,tri:n,p:e}}var wo=[[[0,1.08,.43],[.82,.85,.94]],[[0,1.08,.42],[.71,.98,.79],[.96,.73,1.07]],[[0,1.09,.44],[.54,.87,.46],[.65,.99,.93],[.87,.93,.88],[1,.74,1.11]],[[0,1.11,.4],[.42,1.03,.78],[.51,.88,.34],[.57,.98,.84],[.83,.94,.91],[1,.76,1.12]]],Uo=[[[1,-.42],[.56,.94],[-.68,.82],[-1,-.27],[-.22,-1]],[[1,-.26],[.73,.78],[-.25,1],[-1,.49],[-.83,-.75],[.32,-1]],[[1,-.41],[.83,.72],[.21,1],[-.79,.83],[-1,.23],[-.9,-.51],[-.26,-1],[.67,-.84]],[[1,-.37],[.91,.48],[.67,.86],[.16,.78],[-.15,1],[-.8,.82],[-1,.19],[-.8,-.79],[-.22,-1],[.69,-.81]]];function so({root:e,low:t,stone:c},n){let l=c(16777215,.86);l.roughness=.91,l.normalScale.set(.82,.82),l.onBeforeCompile=i=>{i.fragmentShader=i.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
    vec3 rockPoint=cameraPosition-vViewPosition*mat3(viewMatrix);
    float shelf=dot(rockPoint,vec3(.17,1.,-.071));
    float fracture=texture2D(map,vec2(.18*rockPoint.z+.09*rockPoint.x,.64*shelf)).g;
    float iron=smoothstep(.31,.57,fracture+.06*sin(5.7*shelf+.65*rockPoint.x));
    diffuseColor.rgb*=mix(vec3(.84,.91,.97),vec3(1.27,1.13,.97),iron);`)};let x=vt(),M=vt(),s=vt(),R=vt(),a=[l],h=a.reefs=[],T=i=>i<0?x:M;function u(i,S,p,N,V,k,E,P,B,D=0,q=""){let L=S*3.71+p*1.91+N,H=ue(P),Z=le(P),ve=no[Math.floor(ro(L)*7)%no.length],ce=Vo(E,N,V),be=.13*le(L),we=.12*ue(2*L),Se=Uo[B].map(([X,fe],ae)=>{let se=L+4.38*ae,me=1+.117*le(se)+.053*ue(2.7*se),ye=N*me*(X+be*fe),de=V*me*fe;return[ye*H-de*Z,de*H+ye*Z,le(2.3*se),ue(1.7*se)]});function Re(X,fe){return k-D*X+ce*we*fe/V}let te;for(let[X,fe,ae]of wo[B]){let se=Se.map(([me,ye,de,ie])=>{let Te=fe+ie*.055*le(8*X+L)-No(0,de)*.16*X**4,xe=me*Te+be*N*X,pe=ye*Te,Ze=Re(xe,pe)-E*(1-X)+ce*(.073*de+.042*ie*ue(7*X));return i.point(S+xe,Ze,p+pe,ve,ae*(1+.14*ie))});te&&i.strip(te,se),te=se}if(q==="pool"){let X=k-.195*ce,fe=[],ae=[],se=[];for(let[me,ye,de,ie]of Se){let Te=.39+.083*ie,xe=me*Te-.11*N,pe=ye*Te+.08*V;fe.push(i.point(S+xe,Re(xe,pe)+.036*de*ce,p+pe,7695449));let Ze=S+.87*xe,ot=p+.89*pe;ae.push(i.point(Ze,X,ot,3750446,.65)),se.push(R.point(Ze,X,ot,3691861,.81+.15*de))}i.strip(te,fe),i.strip(fe,ae),R.fan(se,R.point(S-.09*N,X,p+.05*V,5799040))}else if(B>=2){let X=te.length,fe=X/2,ae=.09*N*le(L),se=.1*V*ue(L),me=Re(ae,se),ye=.038*ce,de=i.point(S+ae,me-2*ye,p+se,3157033,.53);for(let ie of[1,-1]){let Te=i.point(S+ae-Z*ie*ye,me+ie*ye*.45,p+se+H*ie*ye,ve,1.08),xe=ie>0?0:fe;for(let pe=xe;pe<xe+fe;pe++)i.tri.push(te[pe],Te,te[(pe+1)%X]);i.tri.push(te[xe],de,Te,Te,de,te[(xe+fe)%X]),q==="gravel"&&ie===(be>0?1:-1)&&m(i,te.slice(xe,xe+4),Te,L)}}else i.fan(te,i.point(S,k+.042*ce,p,ve,1.08))}function m(i,S,p,N){let{p:V}=i;for(let k=0;k<(t?5:12);k++){let E=N+2.4*k,P=.24+.51*(k%4)/3+.06*le(E),B=.5+.42*ue(E),D=Math.floor(k/4),q=(.095+.042*le(3.7*E))*(1-.19*D),L=Se=>(1-P)*V[3*p+Se]+P*((1-B)*V[3*S[D]+Se]+B*V[3*S[D+1]+Se]),H=L(0),Z=L(1),ve=L(2),ce=[],be=[],we=ao[(k+Math.floor(ro(N)))%ao.length];for(let Se=0;Se<5;Se++){let Re=E+Se*1.257,te=.79*q*ue(Re),X=1.13*q*le(Re);ce.push(i.point(H+te,Z-.42*te-.28*q,ve+X,we,.44)),t||be.push(i.point(H+.66*te,Z-.28*te+.38*q,ve+.66*X,we,.96))}t||i.strip(ce,be),i.fan(t?ce:be,i.point(H+.09*q,Z+.66*q,ve,we,1.06))}}let v=t?2:3;for(let i=-12;i<=12;i++){let S=1.98*i+.32*le(i*1.48),p=T(S),N=le(2.12*i+.4),V=5.32+.27*N,k=-.02-.97*(V-4.2),E=.31*le(i*.79)-.17;u(p,V,S,.86+.16*ue(i),1.36+.28*N,k+.43+.13*N,1.57,E,t?1:2,.63),u(p,V+1.23,S+.49,1.12+.24*N,1.45-.32*N,k-.49+.19*ue(i),2.45,E+.17,v,.42,"gravel"),(!t||i%2===0)&&u(p,V+.74,S-.75,.53,.73,k-.01,1.49,E-.36,1,.52)}for(let[i,S,p,N,V]of[[-24,8.9,1.6,1.1],[-20,8.1,1.47,.64,1],[-16.6,9,1.8,1.03],[-12.4,8.2,1.34,.75],[-9.2,8.7,1.58,.86,1],[-6.8,9.6,1.22,.48],[-2.5,8.16,1.75,1.23],[.3,9.32,1.56,.69,1],[3.6,8.5,1.23,.62],[6.1,8.6,1.49,1.04],[10.4,9.18,1.81,.81,1],[13,8.2,1.53,.89],[16.7,8.94,1.25,.58],[19.7,8.45,1.63,1.09,1],[23.2,9.21,1.72,.81]]){let k=T(i),E=.35*le(i)-.32;u(k,S,i,p,.94*p,Be+N,N+.91,E,v,V?0:.18,V?"pool":""),u(k,S+.66*p,i+.96*p,.67*p,.56*p,Be+.46*N,1.34,E+.22,1,.12),u(k,S+p,i-.58*p,.54*p,.74*p,Be+.34*N,1.18,E-.12,t?0:1,.09),t||u(k,S+1.31*p,i-.92*p,.48,.41,Be+.16,.86,E+.57,0)}for(let i of[-1,1])for(let S=0;S<14;S++){let p=i*(27+4.9*S),N=6.84+1.85*le(.87*S+i),V=ue(S*2.46);u(T(p),N,p,2.16+.46*V,3.48,Be+1.23+.65*V,3.21,.34*V,t?0:1,.16),u(T(p),N+2.61,p+1.61,1.92,2.25+.65*V,Be+.57-.26*V,1.92,-.58,0,.19)}let U=1.79-n;for(let[i,S,p,N,V]of[[41.97,U,2.63,3.21,.23],[16.2,-19,2.51,1.89,.91],[13.45,-7.63,1.56,2.38,.64],[20.3,-4.61,1.83,1.17,.39],[14.26,1.48,2.06,1.43,.72],[11.86,8.52,1.25,1.56,.36],[17.32,14.24,2.39,1.84,.69],[13.58,21.1,1.62,2.85,.93],[25.6,24.12,2.17,1.26,.42]]){let k=h.length===0,E=.31*ue(S);h.push([i,S,p,N]),u(s,i,S,.82*p,.82*N,Be+V,V+.86,E,v,k?0:.09);let P=k?11:5;for(let B=0;B<P;B++){let D=E+B*2*Math.PI/P,q=.78+.12*ue(3*D),L=.35+.11*le(4*D+S),H=i+q*p*ue(D),Z=S+q*N*le(D);u(s,H,Z,L*p,(.63-L*.55)*N,Be+V*(.64+.38*le(3*D))+.06,.98+V,E+.23*le(D),t?0:1,.06),(!t||k)&&u(s,i+1.17*p*ue(D),S+1.13*N*le(D),.17*p,.21*N,Be+.14+.084*ue(B),.78,D,0)}}return x.mount(e,l,"해식대 북쪽",!0),M.mount(e,l,"해식대 남쪽",!0),s.mount(e,l,"상생의 손과 여",!0),R.mount(e,new he({vertexColors:!0,roughness:.13}),"조수 웅덩이",!1),a}var ko=[[[-.09,6.38,-2.62],[-.61,6.97,-2.68],.39],[[.3,6.92,-1.56],[-.3,7.61,-1.59],.45],[[.59,7.14,-.36],[-.01,7.87,-.32],.47],[[.26,6.87,1.01],[-.33,7.47,1.16],.43],[[-.58,5.15,2.26],[-1.09,6.07,1.98],.54]],bt=e=>Math.exp(-e*e);function Io(e,t){let{position:c,castSurface:n}=e.attributes,l=new oe,x=new oe,M=new oe;for(let[s,R,a]of ko){let h=new oe(...s),T=new oe(...R).sub(h),u=T.length();T.normalize(),M.set(0,0,1).cross(T).normalize().negate(),x.crossVectors(M,T);for(let m=0;m<c.count;m++){if(c.getY(m)<s[1]-.8||c.getY(m)>R[1]+.72)continue;l.fromBufferAttribute(c,m).sub(h);let v=l.dot(x)/a,U=l.dot(M)/a,i=1-Ae.smoothstep(v*v+U*U,1.21,1.96);if(!i)continue;let S=(l.dot(T)+.045*v+.055*v*v)/u;if(S<-.75||S>1.6)continue;let p=bt(S/.235)+.74*bt((S-1)/.2),N=bt((S-.49)/.29)+.62*bt((S+.42)/.25),V=i*(t?.8:1),k=Ae.smoothstep(U,.02,.84),E=V*a*v*(.083*p-.056*N),P=V*a*k*(.054*p-.018*N);l.fromBufferAttribute(c,m).addScaledVector(x,E).addScaledVector(M,P),c.setXYZ(m,l.x,l.y,l.z);let B=V*p*(.55*k+.45*Math.abs(v)),D=n.getX(m);n.setY(m,Math.min(1,n.getY(m)+.36*B*(1-D)))}}c.needsUpdate=n.needsUpdate=!0,e.computeVertexNormals(),e.boundingBox&&e.computeBoundingBox(),e.boundingSphere&&e.computeBoundingSphere()}function io(e,t){Io(e.geometry,t);let c=e.material,n=e.material=c.clone(),l=c.onBeforeCompile;n.onBeforeCompile=(x,M)=>{l.call(c,x,M),x.vertexShader=x.vertexShader.replace("breakers(p,castTime-.86)-.057","max(breakers(p,castTime-.86)-.057,breakers(p,castTime-1.65)-.135)"),x.fragmentShader=x.fragmentShader.replace("float tarnish=",`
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
        vec3 du=-dFdx(vViewPosition)`)},n.customProgramCacheKey=()=>`homigot-cast-${t?0:1}`}function co(e){let t=e.onBeforeCompile;e.onBeforeCompile=(c,n)=>{t(c,n),c.vertexShader=c.vertexShader.replace("if(castPos.y < -1.1)","if(false)"),c.fragmentShader=c.fragmentShader.replace("vec3 coating=mix(alloy,oxide,tarnish);",`
   float shelter=smoothstep(.03,.43,bloom+.62*runs+.24*grain+.41*cavity);
   vec3 aged=mix(vec3(.154,.13,.07),vec3(.179,.196,.096),.56+.44*bloom);
   vec3 coating=mix(aged,oxide,shelter*.67);
   coating=mix(coating,alloy,.46*polish);`)},e.customProgramCacheKey=()=>"homigot-land-aged"}var Go=`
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
`;function lo({scene:e,renderer:t,root:c,camera:n}){let l,x,M;return{tick(){if(M||(l=e?.getObjectByName("Local atmosphere"),!l))return;x=l.material;let s="/* LOCAL_SKY_RADIANCE */";if(x.fragmentShader.split(s).length!==2)throw Error("호미곶 · 대기 셰이더 연결");M=new Qt({uniforms:x.uniforms,defines:x.defines,vertexShader:x.vertexShader,fragmentShader:x.fragmentShader.replace(s,Go),side:x.side,depthWrite:!1}),l.material=M,c&&n&&t?.compile?.(c,n,e)},dispose(){M&&(l.material===M&&(l.material=x),M.dispose(),M=null)}}}var lt=`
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
`;var po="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";/*! Open Water · https://github.com/Leonxlnx/open-water · technical reference only. No audio included.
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
*/function Eo(){let e=atob(po),t=new Uint8Array(e.length*2);for(let n=0;n<e.length;n++){let l=e.charCodeAt(n);t[2*n]=(l>>4)*17,t[2*n+1]=(l&15)*17}let c=new Pt(t,96,96,xt);return c.wrapS=c.wrapT=ht,c.generateMipmaps=!0,c.minFilter=ut,c.magFilter=dt,c.needsUpdate=!0,c}function Ao(e){let t=e?.8:.5;function c(s,R){let a=[];for(let h=0;h<=Math.ceil((R-s)/t);h++)a.push(s+h*t);for(let h=t;a[a.length-1]<9400;h*=1.29)a.unshift(a[0]-h),a.push(a[a.length-1]+h);return a}let n=c(3,53),l=c(-30,30),x=new Ye(1,1,n.length-1,l.length-1),M=x.attributes.position;for(let s=0;s<l.length;s++)for(let R=0;R<n.length;R++)M.setXYZ(s*n.length+R,n[R],0,l[s]);return x.deleteAttribute("uv"),x.deleteAttribute("normal"),x.computeBoundingSphere(),x}var Do=`
 #include <common>
 #include <logdepthbuf_pars_vertex>
 ${lt}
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
`,zo=`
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
`,Bo=`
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
`,Lo=`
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
`;function _o(e,t){let c=e.onBeforeCompile,n=e.customProgramCacheKey();e.customProgramCacheKey=()=>n+":homigot-swash",e.onBeforeCompile=function(l,x){c.call(this,l,x),l.uniforms.surfTime=t,l.vertexShader=lt+`uniform float surfTime;varying vec2 waterline;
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
   roughnessFactor=mix(roughnessFactor,.105+.073*abs(shell),wet);`)}}function fo(e,t){let{low:c,renderer:n,water:l}=e,x=c||!n?.extensions?.has?.("EXT_color_buffer_float"),M=l(-3.43,{color:999508,wave:.91,foam:!0}),s=M.material;M.geometry.dispose(),M.geometry=Ao(x),x&&(s.defines.SMALL=1),s.defines.REEFS=t.reefs.length,s.uniforms.membrane={value:Eo()},s.uniforms.reef={value:t.reefs.map(v=>new Ht(...v))};for(let v of t)_o(v,s.uniforms.seconds);s.vertexShader=Do;let R=s.fragmentShader,a=R.indexOf("#ifdef SURF"),h=R.indexOf("#endif",a),T="/* LOCAL_WATER_LIGHT */",u="/* LOCAL_DIRECT_LIGHT */";if(a<0||h<0||R.split(T).length!==2||R.split(u).length!==2)throw Error("호미곶 · 포말 셰이더 연결");let m=R.slice(0,R.indexOf(u)).replace(T,zo);return s.fragmentShader=`varying vec2 white; uniform vec4 reef[REEFS]; uniform sampler2D membrane;
`+m+Bo+Lo+R.slice(h+6),lo(e)}var{sin:Ee,cos:et,PI:uo,exp:jo,abs:tt}=Math,A=e=>jo(-e*e),O=(e,t,c)=>Ae.smoothstep(c,e,t);function Gt({points:e,faces:t}){let c=e.length/6,n=t.length/4,l=new Map,x=new Float32Array((c+3*n)*6),M=new Uint16Array(n*16),s=new Uint8Array(c),R=new Uint16Array(4),a=0;for(let h=0;h<n;h++){let T=c+h;for(let u=0;u<4;u++){let m=t[h*4+u],v=t[h*4+(u+1)%4],U=m<v?m*c+v:v*c+m,i=l.get(U);if(i===void 0){i=c+n+l.size,l.set(U,i);for(let S=0;S<6;S++)x[6*i+S]=(e[6*m+S]+e[6*v+S])*.25}R[u]=i,s[m]++;for(let S=0;S<6;S++)x[6*T+S]+=e[6*m+S]*.25}for(let u=0;u<4;u++){let m=t[h*4+u],v=t[h*4+(u+1)%4],U=R[u];M[a++]=m,M[a++]=U,M[a++]=T,M[a++]=R[(u+3)%4];for(let i=0;i<6;i++)x[6*U+i]+=x[6*T+i]*.25,x[6*m+i]+=e[6*v+i]+x[6*T+i]}}for(let h=0;h<c;h++){let T=s[h];for(let u=6*h;u<6*h+6;u++)x[u]=x[u]/(T*T)+e[u]*(1-2/T)}return{points:x,faces:M}}var Po=[[0,0,0,1.49,1.14],[.12,0,0,1.48,1.13],[1.31,.07,.05,1.31,.98],[2.53,.12,.15,1.095,.786],[3.04,.11,.145,1.16,.748],[3.54,.08,.05,1.08,.665],[4.02,.02,-.15,1.42,.76],[4.58,-.08,-.37,1.7,.695],[5.14,-.2,-.57,1.875,.57],[5.61,-.26,-.685,1.96,.475],[5.91,-.29,-.655,1.985,.41]],Zo=[[[-1.81,5.55,-.1],[-2.21,6.46,.25],[-2.28,7.22,.89],[-2.29,7.68,1.45]],[[-.86,5.86,-.5],[-1.14,7.04,-.14],[-1.19,7.86,.55],[-1.03,8.34,1.29]],[[.17,5.98,-.66],[.04,7.29,-.41],[.09,8.12,.26],[.17,8.53,1.09]],[[1.2,5.88,-.4],[1.4,6.97,-.1],[1.58,7.7,.58],[1.63,8.08,1.32]],[[2.18,4.16,.09],[2.44,5.31,.73],[2.36,6.25,1.31],[1.975,6.97,1.88]]],Jo=[[.124,1.035],[.297,.885],[.422,1.055],[.553,.817],[.706,.956],[.804,.874],[.92,.79],[.978,.55]],Wo=[.39,.449,.469,.433,.539],Et=(e,t,c)=>new oe(e,t,c);function qo(e){let t=[],c=[],n=[];function l(a,h,T,u=0,m=0,v=0){return t.push(a,h,T,u,m,v),t.length/6-1}function x(a,h,T=!1){for(let u=0;u<h.length;u++){if(T&&(u===8||u===9))continue;let m=(u+1)%h.length;c.push(a[u],a[m],h[m],h[u])}}function M(a,h,T=!1){for(let u=0;u<a.length;u+=2){let m=a[u],v=a[u+1],U=a[(u+2)%a.length];T?c.push(U,v,m,h):c.push(m,v,U,h)}}for(let[a,[h,T,u,m,v]]of Po.entries()){let U=[],i=O(3,5.31,h),S=O(4.57,5.9,h);for(let p=0;p<20;p++){if(a===6&&p===9){U.push(null);continue}let N=(p-4)*uo/10,V=p<=8?p:p===9?8:p===19?0:18-p,k=(V-4)/4,E=p<=8?1:p>=10&&p<=18?-1:0,P=E&&tt(k)===1?.83:1,B=T+m*((1-i)*Ee(N)+i*k*(E?.975:1.03)),D=h+S*(-.295*k*k+.185*k+(V%2?.108:-.05)),q=v*((1-i)*et(N)+i*P*E),L=u+q+k*k*i*(.426-.181*k)+S*E*(V%2?.105:-.074);U.push(l(B,D,L))}a?x(n[a-1],U,a===6||a===7):M(U,l(0,0,0),!0),n.push(U)}let s=n.at(-1),R=[s[19]];for(let a=2;a<=6;a+=2){let h=s[a]*6,T=s[18-a]*6;R.push(l(t[h],t[h+1]-(a===2?.202:a===4?.148:.175),.42*t[h+2]+.58*t[T+2]))}R.push(s[9]);for(let[a,h]of Zo.entries()){let T=a*2,u=a===4,m=u?[n[7][8],n[6][8],n[5][8],n[5][9],n[5][10],n[6][10],n[7][10],n[7][9]]:[s[T],s[T+1],s[T+2],R[a+1],s[16-T],s[17-T],s[18-T],R[a]],v=new _t(h.map(([i,S,p],N)=>Et(i+(e?0:(a-1.55)*.028*N),S,p+(e?0:.036*N*N))));for(let[i,S]of Jo){let p=v.getPointAt(i),N=v.getTangentAt(i),V=Et(1,0,0);u&&V.set(.65,-1+1.1*i,i*.87);let k=V.clone().cross(N).normalize();V.crossVectors(N,k);let E=[];for(let P=0;P<8;P++){let B=(P-1)*uo/4+(u?.285:.135*(a-1.7))*i,D=Ee(B),q=et(B),L=Wo[a]*S*(P%2?1.058:1.19),H=p.clone().addScaledVector(V,L*D).addScaledVector(k,L*q*(q>0?1.11:.94-.115*O(.73,.92,i))).addScaledVector(N,.049*q*O(.75,.985,i));E.push(l(H.x,H.y,H.z,u?-i:i,D,q))}x(m,E),m=E}let U=v.getPointAt(1).addScaledVector(v.getTangentAt(1),.045);M(m,l(U.x,U.y,U.z,u?-1.03:1.03,0,0))}return{points:t,faces:c}}var mo=[.421,.705],Qo=[.365,.687];function Oo(e,t,c,n,l,x,M,s){let R=0,a=0,h=0,T=s?.035:.044;if(n<.12){let u=O(-.39,.23,c+.67*O(3.57,5.7,t)),m=1-u,v=A((t-3.3)/1.3),U=O(3.22,4.15,t)*(1-O(5.2,5.9,t)),i=.17+.455*(t-4.29)**2+.016*Ee(9*t),S=A((e+.22)/.84)*A((t-4.86)/.68);R+=u*U*(.31*A((e-i-.55)/.68)+.203*A((e+1.16+.24*(t-4.3))/.485)-.137*S),R+=u*(.139*A((e-.56-1.08*(t-3.74))/.54)*A((t-4.14)/.67)-.087*A((e-1.42)/.335)*A((t-5.06)/.36)),h=u*(.42*S+.57*A((e-1.44)/.47)*A((t-5.24)/.6));let p=s?.085:.059;a+=u*U*(A((e-i+.05)/p)+.41*A((e-i+.173)/(.82*p)));let N=t-4.88-.325*e+.086*e*e+.026*Ee(6*e);if(a+=u*A((e+.7)/1.08)*A((t-5.19+.069*e-.13*e*e)/p),a+=u*A((e-.1)/1.12)*(A(N/p)+.49*A((N-.14+.12*e)/(.84*p))),a+=u*A((e+.32)/.37)*A((e+.4-.21*(t-4.39)**2)/p)*A((t-4.3)/.64)*.53,a+=u*A(e/.85)*(A((t-3.49-.083*e*e-.081*e)/p)+.68*A((t-3.28+.074*e)/p)),u&&t>4.66){let k=e+.285,E=t-5.56+.083*k*k-.092*k;R+=u*A(E/.237)*(.082-.048*et(6.47*k))*O(4.66,5.18,t)}if(R+=v*(.096*u*A((e+.16-.105*(t-3))/.164)+.074*A((e-.41+.15*(t-3))/.136)),R+=.126*A((e+1.012)/.225)*A((t-3.115)/.215),R+=.096*A((e-1.14)/.24)*A((t-3.29)/.278),R+=u*.082*A((e+.694+.34*(t-3.5))/.247)*A((t-3.62)/.5),R+=u*A((t-1.89)/1.27)*(.066*A((e-.69+.14*t)/.222)+.052*A((e+.74-.172*t)/.115)),m>0){for(let E=0;E<4;E++){let P=e+.13-(E-1.65)*(.38+.226*(t-3.22));R+=m*(.067*A(P/.152)*A((t-4.54)/1.61)+.118*A(P/.31)*A((t-5.8+.043*e*e)/.24))}let k=e+.46-.123*Ee(3*t)-.053*Ee(6.2*t)-.19*(t-3);R+=m*(.047*A(k/.074)*A((t-3.16)/2.5)+.033*A((k+.64*(t-4.3))/.062)*A((t-4.88)/.61))}let V=1-O(0,.12,n);R*=V,a*=V,h*=V}if(n>.04){let u=O(.01,.71,x),m=O(.1,.62,-x),v=n+.034*l*l-.012*l+.004*Ee(18*e),U=1-(M?O(2.04,2.32,e):O(1.84,2.13,-e)),i=s?.009*U:0;T=Ae.lerp(.049,T,U);for(let V=0;V<2;V++){let k=M?Ae.lerp(mo[V],Qo[V],U):mo[V],E=v-k;a+=u*(A(E/(.017+i))+.45*A((E-.048)/(.014+i))),a+=.39*m*(A((E+.035)/(.012+i))+A((E-.017)/(.013+i))),R+=(.052*m+.022*l*l)*A(E/.044)}let S=A((n-.245)/.107),p=A((n-.56)/.089);a+=.8*u*A((v-.121)/(.019+i))*(M?1-U:1),R+=u*(.051*A((n-.861)/.083)+.025*A((n-.29)/.093)),R+=U*(u*((M?.074:.025)*S+.048*p)-l*l*(M?.012:.033)*S);let N=M?-l:l*(e+.3)<0?tt(l):tt(l)*(1-O(.7,1.38,tt(e+.3)));if(h+=O(.03,.14,n)*(1-O(.15,.58,n))*O(.1,.83,N),m&&n>.735){let V=((l/(M?.63:.564))**4+((n-.867+.009*l*l)/.087)**4)**.25;R+=m*.033*(1-O(.82,1.05,V)),a+=m*.72*A((V-1.07)/.129)}}return[R-T*a,Math.min(1,h+.68*a)]}function Ho(e,t){let c=Gt(Gt(qo(e)));t||(c=Gt(c));let{points:n,faces:l}=c,x=n.length/6,M=new Je,s=new Float32Array(x*3),R=new Uint8Array(x*2),a=new Uint16Array(l.length*1.5);for(let m=0,v=0;m<l.length;m+=4){let U=l[m],i=l[m+1],S=l[m+2],p=l[m+3];a[v++]=U,a[v++]=i,a[v++]=S,a[v++]=S,a[v++]=p,a[v++]=U}for(let m=0;m<x;m++)for(let v=0;v<3;v++)s[3*m+v]=n[6*m+v];M.setIndex(new ft(a,1)),M.setAttribute("position",new ft(s,3)),M.computeVertexNormals();let h=M.attributes.normal.array,T=0;for(let m=0;m<x;m++){let v=3*m,U=s[v],i=s[v+1],S=s[v+2],p=n[2*v+3],N=tt(p),[V,k]=Oo(U,i,S,N,n[2*v+4],n[2*v+5],p<0,t),E=Ee(4*U+3*i+Ee(8*S))*Ee(5*S-4*i)+.52*et(11*U+9*i)*Ee(12*S+3*U),P=O(5.12,5.44,i)*(1-O(.025,.128,N)),B=(V+.012*E+.004*Ee(27*U+11*S)*et(21*i-7*S))*O(.06,.4,i)*(1-P),D=e?1:.735,q=(e?1:.53)*(.241*O(0,3.46,i)-.65*O(3.37,6.69,i));s[v]=(e?-1:1)*D*(S+B*h[v+2]-.22*O(3.22,6.3,i)),s[v+1]=i+B*h[v+1]-(e?0:1.26*O(0,3.67,i)),s[v+2]=D*(U+B*h[v]+q),T=Math.max(T,s[v+1]);let L=P*O(5.42,5.9,i)*O(-.28,.62,et((U+.29)*6.48))*(1-O(1.5,1.92,tt(U+.29))),H=Math.min(1,k+.67*L+.78*(1-O(0,.165,i)));R[m*2]=Math.round(255*H),R[m*2+1]=Math.round(255*(1-H)*O(.009,.114,V+.023*E+.037*O(.78,.925,N)))}if(!e)for(let m=0;m<a.length;m+=3){let v=a[m];a[m]=a[m+1],a[m+1]=v}let u=(e?8.5:5.5)/T;for(let m=1;m<s.length;m+=3)s[m]*=u;return M.setAttribute("castSurface",new ft(R,2,!0)),M.computeVertexNormals(),M}function Yo({sun:e=Et(.876,.065,.477),clock:t=new nt(0),solarRGB:c=new nt(new Ie(1,.48,.19))}){let n=new Uint8Array(32768),l=713;for(let s=0;s<n.length;s++)l=Math.imul(l,1664525)+1013904223>>>0,n[s]=l>>>24;let x=new jt(n,32,32,32);x.format=xt,x.wrapS=x.wrapT=x.wrapR=ht,x.magFilter=dt,x.minFilter=ut,x.generateMipmaps=!0,x.needsUpdate=!0;let M=new he({metalness:.74,roughness:.39});return M.onBeforeCompile=s=>{s.uniforms.castNoise=new nt(x),s.uniforms.castSun=new nt(e),s.uniforms.castTime=t,s.uniforms.castTint=c;let R=`varying vec4 castPos; varying vec4 castWear;
`;s.vertexShader=lt+`uniform float castTime; attribute vec2 castSurface;
`+R+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
       castPos=vec4(position,1.-step(0.,modelMatrix[3].y));
       castPos.y+=modelMatrix[3].y;
       castWear=vec4(castSurface,normal.y,0.);
       // The foamy waterline and bronze share the exact spectral phases.
       // Skip the two wave samples entirely above the splash zone.
       if(castPos.y < -1.1){
         vec2 p=(modelMatrix*vec4(position,1.)).xz;
         castWear.w=max(breakers(p,castTime),breakers(p,castTime-.86)-.057);
       }`),s.fragmentShader=R+`
      uniform highp sampler3D castNoise;
      uniform vec3 castSun;
      uniform vec3 castTint;
    `+s.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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
        #include <opaque_fragment>`)},M.addEventListener("dispose",()=>x.dispose()),M}function xo(e,t,c={}){let n=Yo(c);function l(x,M,s,R,a){let h=new Pe(Ho(x,t),n);return h.name=x?"Homigot • Sea right hand":"Homigot • Land left hand",h.castShadow=h.receiveShadow=!0,h.position.set(M,s,R),h.rotation.y=a,e.add(h),h}return l(!1,0,.72,0,-.21),l(!0,120.77,-3.04,1.79,-.275)}function Xo(e,t){let c=e.geometry,{position:n,normal:l,castSurface:x}=c.attributes,M=c.index.array,s=new Float32Array(n.count),R=new Float32Array(n.count);for(let a=0;a<M.length;a++){let h=M[a],T=M[a%3===2?a-2:a+1],u=n.getX(h)-n.getX(T),m=n.getY(h)-n.getY(T),v=n.getZ(h)-n.getZ(T);s[h]+=u*l.getX(h)+m*l.getY(h)+v*l.getZ(h),R[h]+=u*u+m*m+v*v}for(let a=0;a<n.count;a++){let h=n.getX(a),T=n.getY(a),u=n.getZ(a),m=Math.tanh(.69*s[a]/(1e-4+R[a])),v=Math.sin(13*h+9*u+1.3*T+Math.sin(6*u-T)),U=Math.max(0,-m),i=Math.max(0,m);x.setXY(a,Math.min(1,x.getX(a)+.38*U),Math.min(1,x.getY(a)+i*(.34+.12*v)));let S=(t?.009:.013)*m*(1+.26*v)*Ae.smoothstep(T,.16,1)*(1-Ae.smoothstep(T,5,5.5));n.setXYZ(a,h+S*l.getX(a),T+S*l.getY(a),u+S*l.getZ(a))}c.computeVertexNormals()}function Ko(e,t){let{position:c,normal:n}=e.geometry.attributes,l=[],x=new oe(0,1,0),M=new oe,s=new He,R=new Jt([[1,-.64],[.89,.29],[.58,.74],[.32,.59],[.24,.02]].map(m=>new Ot(...m)),t?5:7),a=[],h=new Ie;for(let m=0;m<R.attributes.position.count;m++)h.setHex([5457977,12167820,15590861,9863780,3551013][m%5]).toArray(a,3*m);R.setAttribute("color",new De(a,3));for(let m=0;m<c.count;m++){let v=c.getY(m),U=c.getX(m),i=c.getZ(m);v<.28||v>.97+.18*Math.sin(5*U+2*i)||Math.sin(11*U-6*i+3*v)<-.18||l.push(m)}let T=Math.min(t?44:122,l.length),u=new je(R,new he({vertexColors:!0,roughness:.57}),T);for(let m=0;m<T;m++){let v=l[Math.floor(m*l.length/T)];s.position.fromBufferAttribute(c,v),M.fromBufferAttribute(n,v),s.quaternion.setFromUnitVectors(x,M),s.scale.setScalar(.044+.025*Math.sin(17*v)),s.updateMatrix(),u.setMatrixAt(m,s.matrix)}u.name="상생의 손 · 조간대 따개비",u.receiveShadow=!0,e.add(u)}function ho(e){let{root:t,low:c,light:n,grid:l,random:x,stone:M}=e,s=new Oe,R=-Ge;t.add(s),s.position.set(-78.8,-.73,-R);let a=xo(s,c,n);for(let S of s.children)S!==a&&(S.position.y-=s.position.y),Xo(S,c);io(a,c),co(s.getObjectByName("Homigot • Land left hand").material),Ko(a,c);let h=M(16777215,1.17);h.roughness=.76,h.normalScale.set(.52,.52),h.onBeforeCompile=S=>{S.fragmentShader=S.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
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
   roughnessFactor=clamp(roughnessFactor+.07*worn,.16,1.);`)};let T=new je(new Qe(1.569,.26,1.035),h,768),u=new mt,m=new Ie;for(let S=0;S<16;S++)for(let p=0;p<48;p++){let N=S*48+p;T.setMatrixAt(N,u.makeTranslation(4.2-S*1.58-p%2*.42,-.13-x()*.003,(p-23.5)*1.045)),T.setColorAt(N,m.setHex(9144194).multiplyScalar(.77+x()*.23))}T.material.vertexColors=!1,T.receiveShadow=!0,t.add(T);let v=(S,p)=>{let N=4.2-24.8*Ae.smoothstep(Math.abs(p),24,35);return-.029+Math.max(-6,Math.min(0,N-S)*.97)+Math.min(3,Math.pow(Math.max(0,-S-277)*.019,2))};l(-300,12,-140,140,c?76:144,60,v,()=>9670275,M(16777215,.63)).receiveShadow=!0,oo(e,R),to(e,R);let U=fo(e,so(e,R)),i=eo();return{...U,height:Kt,nav:$t,trail:i,offset:-3,photo:{...it[1],fov:42,title:"상생의 손 · 손바닥과 수평선"},dispose(){i.dispose(),U.dispose?.()}}}worldResult=ho(worldContext);worldResult.schedule={dawn:1798754905332,rise:1798756345332,contact:1798756345332,full:1798756554687,end:1798757068479};
return worldResult}
