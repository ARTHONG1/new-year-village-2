/*homigot*/export function build(worldContext){let worldResult;
var Qe=Q("BoxGeometry");var ft=Q("BufferAttribute"),Je=Q("BufferGeometry");var Lt=Q("CanvasTexture");var _t=Q("CatmullRomCurve3");var Ie=Q("Color");var rt=Q("CylinderGeometry");var jt=Q("Data3DTexture");var Pt=Q("DataTexture");var Zt=Q("DoubleSide");var De=Q("Float32BufferAttribute");var Oe=Q("Group");var je=Q("InstancedMesh");var Vt=Q("LOD"),Jt=Q("LatheGeometry");var dt=Q("LinearFilter");var ut=Q("LinearMipmapLinearFilter");var Ae=Q("MathUtils");var mt=Q("Matrix4");var Pe=Q("Mesh"),Wt=Q("MeshBasicMaterial");var he=Q("MeshStandardMaterial");var He=Q("Object3D");var Ye=Q("PlaneGeometry");var xt=Q("RedFormat");var ht=Q("RepeatWrapping");var qt=Q("SRGBColorSpace");var Qt=Q("ShaderMaterial");var nt=Q("Uniform");var Ot=Q("Vector2"),oe=Q("Vector3"),Ht=Q("Vector4");function Q(e){return worldContext.T[e]}var Yt={homigot:[-12.55,-6,90,8549482],seongsan:[-13.62,-10,90,4736328],uyuni:[-5,-19.1,-54,13548464],dune45:[-18.98,1,90,12412738],haleakala:[-12.65,6,90,4798776],motosu:[-16.12,-4,90,7432553],bromo:[-15.83,0,71,5325892],yaki:[-10,16.77,172,11301206],cadillac:[-19.63,-7,61,10123381],gornergrat:[-6,-14.27,0,7827313]},Fo={homigot:[-6.39,14.35,181],seongsan:[-13.59,16.78,101],uyuni:[-6.78,31.92,178],dune45:[8.8,-15.25,-90],haleakala:[-12.32,-8.95,89],motosu:[8.01,-11.03,-96],bromo:[-6.48,-12.71,42],yaki:[0,-17.13,0],cadillac:[-15.72,-17.46,87],gornergrat:[8.21,-14.23,0]},Co={homigot:[3.6,-14.43,-14],seongsan:[-13.15,5.85,74],uyuni:[-16.84,-31.67,-7],dune45:[-19.22,-11.1,80],haleakala:[-9.73,-19.94,41],motosu:[-14.77,7.2,101],bromo:[-18.34,13.33,111],yaki:[-20.57,11.88,140],cadillac:[-23.47,4.14,95],gornergrat:[-6.94,14.23,179]},Vo={homigot:[-6.87,-14.73,7],seongsan:[6,-11.29,-85],uyuni:[-18.56,32.16,174],dune45:[-16.7,-21.38,65],haleakala:[-12.43,16.49,101],motosu:[-12.7,-18.14,17],bromo:[9.63,-14.84,-75],yaki:[0,19.57,165],cadillac:[-26.93,13.72,117],gornergrat:[-16.25,-13.63,26]};function Xt(e,t="tarot"){let i=t===!0||t==="saju",a=t==="astro",l=t==="yi",h=a||l,m=e.site.slug,s=Yt[m][3],[T,r,x]=(l?Vo:a?Co:i?Fo:Yt)[m],b=x*Math.PI/180,d=Math.sin(b),u=Math.cos(b),v=(V,N)=>({x:T+d*N+u*V,z:r+u*N-d*V}),k=v(0,3.6),c=Math.atan2(-u,-d),y=e.height(T,r)+(e.site.slug==="dune45"?.57:.14);if(i||h){y=e.height(k.x,k.z)+.16;let V=h?1.2:3.4;for(let N=-V;N<V+.05;N+=.4)for(let w=h?0:-5.6;w<.4;w+=.4){let E=v(N,w);y=Math.max(y,e.height(E.x,E.z)+.12)}}return{slug:m,x:T,y,z:r,rotation:b,stone:s,at:v,near:(V,N=!1)=>(V.x-T)*d+(V.z-r)*u>0&&Math.abs((V.x-T)*u-(V.z-r)*d)<(N?2.55:2.15)&&Math.hypot(V.x-T,V.z-r)<(N?4.7:4.2),stop:{...k,az:90+c*180/Math.PI,pitch:16,title:(l?"천기정 · 주역":a?"별빛 천문대 · 점성술":i?"운명서재 · 사주팔자":"달빛 타로 살롱")+" · 문을 열어 보세요"}}}var{abs:ze,hypot:Ut,round:Ke,min:Nt,max:Kt}=Math,Ge=41.97*Math.tan(.4935-.105)-1.79,Mt=Ge-77,Tt=(e,t)=>t*(44+11*(.5+.5*Math.sin(43*e+t*8.35))),No=["tarot","saju","astro","yi"].map(e=>{let{x:t,z:i,rotation:a}=Xt({site:{slug:"homigot"},height:()=>0},e);return{x:t,z:i,s:Math.sin(a),c:Math.cos(a),kind:e}});function $t(e,t,i){if(e>-21){for(let m of No){let s=e-m.x,T=t-m.z,r=ze(s*m.c-T*m.s),x=s*m.s+T*m.c;if(m.kind==="yi"?r*r+(x+3)**2<(3.8+i)**2:r<3.83+i&&x<.57+i&&x>-(m.kind==="astro"?6.65:6.12)-i)return!0}return!1}let a=e+78.8,l=t-Ge,h=ze(l);if(a*a+l*l<(4.35+i)**2||(a-41)**2+(l+63)**2<(4.65+i)**2)return!0;if(h>22&&h<34){let m=s=>ze(a-s+16*Kt(0,Nt(7,Ke((s-a)/16))));if(ze(h-30)<3.39+i&&m(46)<7.39+i||ze(h-24)<.82+i&&m(50)<1.61+i||ze(h-24)<.58+i&&m(54)<.58+i)return!0}if(h>42&&h<57){let m=Kt(0,Nt(23,Ke((28-a)/6.1)));if((28-m*6.1-a)**2+(Tt(m,Math.sign(l))-l)**2<(1.12+i)**2)return!0}return!1}function ko(e,t,i){let a=e-67.2,l=t-Mt;return e>=-22&&a<=0&&ze(l)<(e<24.6?1.77:1.03)-i||a*a+l*l<(3.73-i)**2||(a-24.5)**2+(l-12.3)**2<(5.84-i)**2?!0:a>=0&&a<=24.5&&ze(l*24.5-a*12.3)<(1.03-i)*27.41}function st(e,t,i){return e<-204+i||e>98||t<Ge-82+i||t>Ge+60-i?!1:e>-21.58-i&&(e>4-i||ze(t)>24.45-i)?ko(e,t,i):!$t(e,t,i)}function qe(e,t){return Number.isFinite(e)&&Number.isFinite(t)&&st(e,t,0)}function eo(e,t){return e>-21&&t<-40?.024:e>-20.7&&ze(t)<25?0:e>-112.3&&ze(t-Ge)<22?-.01:-.026}function wo(e,t,i){let a=Math.ceil(Ut(t,i)/.085);if(!(!a||!Number.isFinite(a))){t/=a,i/=a;for(let l=0;l<a;l++){let h=e.x+t,m=e.z+i;if(qe(h,m)){e.x=h,e.z=m;continue}if(e.x>67&&e.x<92&&e.z<-40){let s=(t*24.5+i*12.3)/751.54;if(qe(e.x+s*24.5,e.z+s*12.3)){e.x+=s*24.5,e.z+=s*12.3;continue}}qe(h,e.z)?e.x=h:qe(e.x,m)&&(e.z=m)}}}function Uo(e,t,i,a,l=!1){let h=Math.ceil(Ut(i,a)/.09);for(let m=1;m<=h;m++){let s=e+i*m/h,T=t+a*m/h;if(l?$t(s,T,0):!st(s,T,0))return(m-1)/h}return 1}var to={valid:qe,move:wo,sight:Uo},it=[["해맞이광장 · 첫 해",0,0,115.3,1.5],["바다 상생의 손",1.8,10,99.4,1.5],["호미곶등대",-32,-27,344,24],["해상 데크 입구",-24,Mt,90,-3],["중간 전망대 · 해안선",67.2,Mt,262,2],["끝 전망대 · 동해",91.7,Mt+12.3,119,-2],["육지 상생의 손",-62,Ge,270,13],["해송 산책길",-108,Ge+39,111,0],["국립등대박물관 앞",-138.8,Ge-67,0,9],["새천년기념관 앞",-181,Ge-11.5,270,14],["남쪽 상가 거리",-64,Ge+58,180,10]].map(([e,t,i,a,l])=>({title:e,x:t,z:i,az:a,pitch:l,fov:48})),Ve=305,gt=Ve*146,Xe=e=>({x:e%Ve-205,z:Math.floor(e/Ve)-68}),kt=(e,t)=>Ut(e.x-t.x,e.z-t.z);function yt(e,t,i){let a=Math.ceil(kt(e,t)/.14);for(let l=1;l<a;l++){let h=l/a;if(!st(e.x+(t.x-e.x)*h,e.z+(t.z-e.z)*h,Nt(i,.05*l,.05*(a-l))))return!1}return!0}var at,wt,St;function Io(e){if(!at){at=new Uint8Array(gt);for(let m=0;m<gt;m++){let s=Xe(m);at[m]=+st(s.x,s.z,.21)}}let t=new Int32Array(gt),i=new Int32Array(gt).fill(-1),a=0,l=Ke(e.x)+205+Ve*(Ke(e.z)+68);for(let m=-2;m<=2;m++)for(let s=-2;s<=2;s++){let T=l+m+Ve*s;at[T]&&yt(e,Xe(T),0)&&(t[a++]=T,i[T]=T)}let h=[1,-1,Ve,-Ve,Ve+1,Ve-1,-Ve+1,-Ve-1];for(let m=0;m<a;m++){let s=t[m],T=Xe(s);for(let r of h){let x=s+r;if(!at[x]||i[x]!==-1)continue;let b=Xe(x);st((T.x+b.x)/2,(T.z+b.z)/2,.13)&&(i[x]=s,t[a++]=x)}}St=i,wt={x:e.x,z:e.z}}function It(e,t){if(!qe(e.x,e.z)||!qe(t.x,t.z))return[];if(yt(e,t,.2))return[t];(!wt||kt(wt,e)>0)&&Io(e);let i=Ke(t.x)+205+Ve*(Ke(t.z)+68),a=-1,l=1/0;for(let s=-2;s<=2;s++)for(let T=-2;T<=2;T++){let r=i+s+Ve*T,x=Xe(r),b=kt(x,t);St[r]>=0&&b<l&&yt(x,t,0)&&(a=r,l=b)}if(a<0)return[];let h=[t];for(;h.push(Xe(a)),St[a]!==a;)a=St[a];let m=[];for(let s=h.length-1;s>=0;){let T=m.at(-1)||e;for(;s>0&&yt(T,h[s-1],.18);)s--;m.push(h[s--])}return m}function oo(){let e;function t(i,a){i.clear(),e?.remove(),e=document.createElement("dialog"),e.id="homigotTrail",e.setAttribute("aria-label","호미곶 산책"),e.style.cssText="background:#11232cee;color:#fff6e6;border:1px solid #bfac8d;border-radius:18px;width:min(370px,94vw);max-height:86dvh;padding:18px;box-sizing:border-box;overflow:auto;margin:auto;overscroll-behavior:contain",e.innerHTML=`<style>
  #homigotTrail::backdrop{background:#06172066}
  #homigotTrail button{color:inherit;border:1px solid #ffffff24;background:#ffffff0a;display:flex;align-items:center;justify-content:space-between;width:100%;border-radius:10px;gap:8px;min-height:44px;white-space:normal;word-break:keep-all;font:inherit;font-size:14px;padding:7px 12px;margin-top:5px}
  #homigotTrail button:hover,#homigotTrail button:focus-visible{background:#27525b}
  #homigotTrail span{color:#ffcf9a;font-variant-numeric:tabular-nums;flex:none}
  #homigotTrail h3{font-size:12px;color:#9cd6d7;margin:16px 0 6px}
  </style><div style="display:flex;align-items:center;justify-content:space-between"><strong style="font-size:19px">호미곶 산책</strong><button style="width:auto;margin:0">닫기</button></div><div style="font-size:13px;line-height:1.55;margin-top:6px">목적지를 고르면 걸어가요. 직접 움직이면 안내가 멈춰요.</div>`,e.querySelector("button").onclick=()=>e.close();for(let[l,h]of[["등대와 바닷길",[2,3,4,5]],["광장과 해송길",[6,7,8,9,10]],["일출을 보려면",[0,1]]]){let m=document.createElement("h3");m.textContent=l,e.append(m);for(let s of h){let T=it[s],r=It(a,T),x=document.createElement("button"),b=document.createElement("span"),d=r.reduce((u,v,k)=>{let c=r[k-1]||a;return u+Math.hypot(v.x-c.x,v.z-c.z)},0);x.dataset.stop=s,x.textContent=T.title,x.disabled=!r.length,b.textContent=x.disabled?"경로 없음":d<.15?"현재 위치":`${Math.ceil(d)} m`,x.append(b),x.onclick=()=>{e.close(),i.walk(T)},e.append(x)}}document.body.append(e),e.showModal()}return{label:"호미곶 산책",open:t,route:It,outlook:i=>it.slice(2).find(a=>Math.hypot(i.x-a.x,i.z-a.z)<1.3),dispose(){e?.remove()}}}function ro({root:e,low:t},i){let a=[],l=new He,h=new Ie;function m(c,y,p,V,N,w,E,P){l.position.set(c-78.8,y,p-i),l.scale.set(V,N,w),l.rotation.y=-E,l.updateMatrix(),a.push([l.matrix.clone(),P])}let s=9012865,T=9531481,r=3620160,x=new he({roughness:.59}),b=t?16:32,d=new je(new rt(1,1,.52,b),x,2),u=0;function v(c,y,p,V,N){let w=Math.atan2(V-y,p-c),E=Math.cos(w),P=Math.sin(w),B=Math.hypot(p-c,V-y);function z(q,L,H,Z,be,ce,ve){m(c+q*E-H*P,L,y+q*P+H*E,Z,be,ce,w,ve)}z(B/2,-.16,0,B,.37,N,T);for(let q of[-1,1]){let L=q*(N/2-.12),H=Math.ceil(B/(t?2.9:1.7));z(B/2,-.36,L,B,.23,.18,r);for(let Z of t?[1.14]:[.39,.72,1.14])z(B/2,Z,L,B,.062,.065,s);for(let Z=0;Z<=H;Z++)z(Z*B/H,.57,L,.09,1.15,.09,r),t||z(Z*B/H,.068,L,.18,.086,.18,s),Z%3===0&&z(Z*B/H,1.184,L,.15,.054,.14,14133864);z(B/2,.028,L-q*.2,B,.009,.061,12884834);for(let Z=2;Z<B;Z+=6.2)z(Z,-2.55,.76*L,.51,4.55,.51,6512987),z(Z,-3.29,.76*L,.53,1.09,.53,r)}}v(58,-77,104,-77,4.7),v(104,-77,142,-77,3.2),v(149.8,-75.1,165,-67.46,3.2);for(let[c,y,p]of[[146,-77,4.35],[170.5,-64.7,6.5]]){d.setMatrixAt(u,new mt().makeScale(p,1,p).setPosition(c-78.8,-.24,y-i)),d.setColorAt(u++,h.setHex(T));for(let V=0;V<b;V++){let N=2*Math.PI*V/b,w=c+p*Math.cos(N),E=y+p*Math.sin(N);V%(b/4)===0&&m(c+.65*p*Math.cos(N),-2.5,y+.65*p*Math.sin(N),.85,4.5,.85,N,r);let P=Math.cos(Math.asin(1.6/p)+Math.PI/b);if(!(Math.cos(N-(p>5?3.61:Math.PI))>P||p<5&&Math.cos(N-.47)>P)){m(w,.56,E,.1,1.1,.1,N,r);for(let B of t?[1.14]:[.39,.72,1.14])m(w,B,E,.07,.07,2*p*Math.tan(Math.PI/b)+.01,N,s)}}}d.receiveShadow=!0,e.add(d);let k=new je(new Qe,x,a.length);a.forEach(([c,y],p)=>{k.setMatrixAt(p,c),k.setColorAt(p,h.setHex(y))}),k.receiveShadow=!0,x.onBeforeCompile=c=>{c.uniforms.deckZ={value:i-77},c.fragmentShader=`uniform float deckZ;
`+c.fragmentShader,c.fragmentShader=c.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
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
    roughnessFactor=mix(roughnessFactor,.23,splash);`)},k.name="북쪽 해상 전망 데크",e.add(k)}var{cos:ge,sin:Ne,PI:ne}=Math,ct=2*ne,Y=15657697,ee=3226174,re=11977155,$e=4282725,Me=8551283;function no({root:e,low:t,stone:i,renderer:a},l){let h=new Oe;h.position.set(-78.8,0,-l),h.name="호미곶 해맞이광장",e.add(h);let m=645627492,s=()=>(m=Math.imul(m,1664525)+1013904223>>>0)/4294967296,T=new he({roughness:.77}),r=new he({vertexColors:!0,roughness:.61}),x=new he({color:16768941,emissive:16759396,emissiveIntensity:1.7}),b=new Qe,d=new He,u=new Ie,v=[],k=[],c=[];function y(n,f,o,g,M,R,S,C,F=0,U=0){d.position.set(f,o,g),d.scale.set(M,R,S),d.rotation.set(U,F,0,"YXZ"),d.updateMatrix(),n.push([d.matrix.clone(),C])}let p=(...n)=>y(v,...n);function V(n,f,o=b,g=T){if(!f.length)return;let M=new je(o,g,f.length);return f.forEach(([R,S],C)=>{M.setMatrixAt(C,R),M.setColorAt(C,u.set(S))}),M.name=n,M.receiveShadow=!0,M.castShadow=g===T,h.add(M),f.length=0,M}let N=[],w=[],E=[],P=[];function B(n,f){N.push(...n),E.push(n[0],n[2]),u.set(f).toArray(w,w.length)}function z(n,f,o,g,M,R=M){let S=N.length/3;B(n,M),B(f,M),B(o,R),B(g,R),P.push(S,S+1,S+2,S,S+2,S+3)}function q(n,f=r){if(N.length){let o=new Je;for(let[M,R,S]of[["position",N,3],["color",w,3],["uv",E,2]])o.setAttribute(M,new De(R,S)),R.length=0;o.setIndex(P),P.length=0,o.computeVertexNormals();let g=new Pe(o,f);g.name=n,g.receiveShadow=!0,g.castShadow=f===r,h.add(g)}V(n,v)}function L(n,f,o,g,M,R,S=1){let C=(F,U,J)=>[n+Ne((F-.5)*ct/o)*J/ge(ne/o),U,f+ge((F-.5)*ct/o)*J*S/ge(ne/o)];for(let[F,U,J]of R){for(let I=0;I<o;I++)z(C(I,g,M),C(I+1,g,M),C(I+1,F,U),C(I,F,U),J);g=F,M=U}}p(-80,-2.026,-12,277,4,272,6907743);for(let n of[-1,1]){let f=l+n*73,o=(g,M)=>p(58.09,.09,(g+M)/2,.78,.22,M-g,Me);n<0?(o(f-48,-79.35),o(-74.65,f+48)):o(f-48,f+48);for(let g=0;g<32;g++)p(58.24,-1.85,f+g*3-46.5,.76,3.65,2.96,g%3?8486263:7499369)}let H=i(16777215,.83);H.normalScale.set(.39,.39),H.onBeforeCompile=n=>{n.fragmentShader=n.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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
      *(1.+cut*(tone*.16+clarity*(.105*lip-.58*joint)));`)};function Z(n,f,o,g,M,R,S){let C=.5*M/Math.hypot(o-n,g-f),F=(f-g)*C,U=(o-n)*C;z([n-F,R,f-U],[n+F,R,f+U],[o+F,R,g+U],[o-F,R,g-U],S)}Z(-131,-14,58.49,-14,188,-.014,9866883);let be={x:22,z:-96,w:24,d:16,h:5.89},{x:ce,z:ve,w:ke,d:ye}=be,Re=ve+ye/2;for(let n of[-1,1]){let f=ce+n*ke/2,o=ve-ye/2,g=[f,-.006,Re],M=[f,-.006,o],R=[f+n*1.6,-.006,o],S=[f+n*1.6,-.006,Re+1.6];n>0?z(M,g,S,R,4275513,9866883):z(g,M,R,S,4275513,9866883)}z([ce+ke/2,-.006,Re],[ce-ke/2,-.006,Re],[ce-ke/2-1.6,-.006,Re+1.6],[ce+ke/2+1.6,-.006,Re+1.6],4275513,9866883),Z(-33.5,0,58.49,0,44,-.009,11708574);let te=13673317,X=5398886,fe=13089707;function ae(n,f,o,g,M,R){let S=Math.hypot(o-n,g-f),C=(o-n)/S,F=(g-f)/S;Z(n,f,o,g,M,R,fe);for(let U of[-1,1]){let J=(I,D,G,_)=>Z(n-F*I,f+C*I,o-F*I,g+C*I,D,R+G,_);J(U*(M/2-.18),.36,.002,X),J(U*(M/2-.51),.072,.003,te);for(let I=2;I<S-.5;I+=t?6:3){let D=U*(M/2-.18),G=n+C*I-F*D,_=f+F*I+C*D;Z(G,_,G+C*.29,_+F*.29,.23,R+.004,te)}}}ae(-131,-11.5,-16,-11.5,7,-.006),ae(-68,-87,-68,64,5.6,.001),ae(55.8,-77,55.8,62,3,.001);for(let n of[-38,38])ae(-120,n,55,n,5,-.006);ae(-68,-77,58,-77,4.7,.009),ae(-120,58,56,58,4.4,.009),ae(-60,-88,-60,-77,5,.001),ae(41,-77,41,-67,4.2,.001),ae(41,-59,41,-38,4.2,.001);for(let n of[-21,-19,-5,5,18,20])Z(-33.5,n,54.5,n,.36,.003,Me);for(let n=-2;n<5;n++)Z(n*12,-22,n*12,22,.81,.009,13023400);for(let n of[8,8.38,12.5,13.3,18])L(0,0,t?64:112,.016,n+(n===13.3?.68:.18),[[.016,n,10977121]]);for(let[n,f,o]of[[-68,-11.5,3.6],[-116,-11.5,3.1],[-60,-77,3.4],[41,-63,7.1],[41,-77,2.3],[-68,58,2.5],[41,38,2.3]]){let g=o>5?t?32:52:t?20:32;L(n,f,g,.018,o,[[.018,o-.33,X],[.018,o-.41,te]]);for(let M=0;M<16;M++){let R=M*ne/8,S=ge(R),C=Ne(R),F=o*(M%4===0?.78:M%2===0?.6:.49);Z(n+.34*o*S,f+.34*o*C,n+F*S,f+F*C,M%4===0?.24:.11,.017,M%4===0?te:X)}L(n,f,g,.018,.31*o,[[.018,.24*o,te],[.018,.12*o,X]])}for(let n of[-1,1]){for(let f=0;f<24;f++){let o=28-f*6.1,g=Tt(f,n),M=t?6:8,R=t?.95:1.02,S=R-.13;L(o,g,M,-.014,R,[[.075,S,Me]]);let C=N.length/3;B([o,.17,g],2891029);for(let F=0;F<M;F++){let U=(F-.5)*ct/M,J=S/ge(ne/M);B([o+J*Ne(U),.075,g+J*ge(U)],F%2?5389097:4797477),P.push(C,C+F+1,C+(F+1)%M+1)}}for(let f=0;f<8;f++){let o=46-16*f,g=n*30;Z(o-6.8,g,o+6.8,g,5.6,.285,4995110);for(let M of[-1,1]){let R=o-6.8*M,S=o+6.8*M,C=g+M*2.8;z([S,.285,C],[R,.285,C],[R-.2*M,.365,C+.2*M],[S+.2*M,.365,C+.2*M],5851449,11512475),z([S,.285,g-M*2.8],[S,.285,C],[S+.2*M,.365,C+.2*M],[S+.2*M,.365,g-M*3],5851449,11512475)}}}q("화강석 띠와 동심원",H);let se=new Pe(new rt(3.4,3.86,.74,42),new he({color:6510154,roughness:.69}));se.name="육지 상생의 손 · 받침",se.position.y=.37,se.castShadow=se.receiveShadow=!0,h.add(se);let me=n=>3.62-.073*n,Se=[[.26,3.86,Me],[.69,me(.69),Y]];for(let n=3.75;n<18;n+=3.14)Se.push([n,me(n),Y],[n+.08,me(n)+.08,re],[n+.25,me(n+.25),Y]);L(41,-63,8,-.02,3.86,[...Se,[19.15,2.23,Y],[19.43,2.94,Y],[19.75,2.94,Y],[19.82,2.98,ee],[19.82,1.98,re],[21.51,1.9,Y],[21.78,2.39,Y],[21.97,2.39,re],[21.97,1.64,Y],[22.43,1.64,Y],[22.57,1.7,ee]]),L(41,-63,16,22.57,1.53,[[24.31,1.53,8494241],[24.47,1.86,ee],[24.56,1.86,re],[25.13,1.12,4412249],[25.47,.32,ee],[25.64,.27,ee],[25.64,.055,re],[26.4,.022,ee]]);for(let n=0;n<8;n++){let o=function(g,M,R,S,C,F,U,J=0){p(41+g*ge(f)+R*Ne(f),M,-63-g*Ne(f)+R*ge(f),S,C,F,U,f,J)},f=n*ne/4;for(let[g,M]of[[19.82,2.86],[21.97,2.28]]){let R=2*M*Math.tan(ne/8),S=t?3:5;for(let C=0;C<S;C++)o(R*(C/S-.5),g+.49,M,.048,.98,.048,ee);for(let C of[.43,.97])o(0,g+C,M,R,.052,.053,ee)}for(let g of[-1,1])o(g*.56,18.95,2.45,.22,.85,.2,Y,.71);if(!(n%2)){for(let g=0;g<6;g++){if(n%4&&g%2===0)continue;let M=!n&&!g,R=M?1.63:1.78+g*3.14,S=M?2.36:1.47,C=M?1.31:.79,F=me(R);o(0,R,F,C+.25,S+.24,.13,12763065,-.073),o(0,R,F+.074,C,S,.04,2637385,-.073),o(0,R-S/2,F+S*.037,C+.39,.13,.33,Y),t||o(0,R+.22,F+.1,C,.07,.07,re)}o(0,20.68,1.96,.67,1.38,.1,$e)}}for(let n=0;n<16;n++){let f=n*ne/8;p(41+1.57*Ne(f),23.44,-63+1.57*ge(f),.07,1.8,.08,ee,f),y(k,41+1.56*Ne(f+ne/16),23.45,-63+1.56*ge(f+ne/16),.53,.96,.09,Y,f+ne/16)}q("호미곶등대 · 26.4 m");let de=-165,ie=-11.5;p(de-14,9.43,ie,28,18.9,38,re);for(let n=0;n<4;n++){let f=n*4.72,o=32+n*.4;L(de,ie,t?20:36,f,31,[[f+3.22,31,$e],[f+3.32,o,ee],[f+4.01,o+.1,Y],[f+4.13,o+.1,Me],[f+4.72,o+.22,re],[f+4.72,n===3?0:31,Y]],.72)}let Te=t?20:36;for(let n=0;n<Te;n++){let f=n*ct/Te,o=Ne(f),g=ge(f),M=Math.atan2(o*.72,g),R=62*Math.tan(ne/Te)*Math.hypot(g,.72*o),S=(C,F,U,J,I,D)=>p(de+F*o,C,ie+.72*F*g,U,J,I,D,M);S(9.43,31.12,.24,18.86,.51,re);for(let C=0;C<4;C++)S(C*4.72+2.94,31.05,R,.55,.17,2439233),t||S(C*4.72+.21,31.13,R,.24,.36,8754843)}L(de+9,ie,24,18.88,11.7,[[20.12,11.7,re],[20.12,10.86,ee],[23.63,10.86,$e],[24.24,12.44,Y],[25.77,3.75,re],[25.77,0,re]]),p(-131.1,4.16,ie,5.6,.54,17,re),p(-131,8.6,ie,1.3,1.87,18,Y);for(let n of[-1,1])p(-130,1.94,ie+n*7,.46,3.92,.46,re);q("새천년기념관");function xe({x:n,z:f,w:o,d:g,h:M}){for(let R of[-1,1]){let U=function(G,_,j,K,W,$,Fe=$){R<0&&([G,_]=[_,G]),z(F(G,j,W),F(_,j,W),F(_,K,W),F(G,K,W),$,Fe)},J=function(G,_,j,K){R<0&&([G,_]=[_,G]);let W=j+.03;z(F(G,j,K),F(_,j,K),F(_,j,.012),F(G,j,.012),Y),z(F(_,W,K),F(G,W,K),F(G,W,.012),F(_,W,.012),Me)},S=n+R*o/2,C=f+g/2,F=(G,_,j)=>[S+R*j,_,C-G],I=(G,_,j,K)=>p(S+R*j*.5,G,f,j,_,g,K);U(0,g,-.025,M-.02,.012,5328199,7893870),U(0,g,-.02,.58,.15,3749429,8550768);for(let G of[0,g]){let _=G===0?.15:.13,j=F(G,-.02,0),K=F(G,-.02,_),W=F(G,M-.5,0),$=F(G,M-.5,_);R>0==(G===0)?z(j,K,$,W,Me,12826271):z(K,j,W,$,Me,12826271)}I(.66,.17,.24,re),I(3.63,.19,.42,Y),I(M-.12,.065,.28,13412981),I(M-.255,.49,.22,ee);let D=g/5;for(let G=0;G<5;G++){let _=G*D,j=_+D,K=(_+j)/2;if(G===0||G===3){U(_,j,.74,3.26,.032,2440004,7705500),U(_,j,3.26,3.54,.035,ee);for(let W of[-1,1]){let $=K+W*(D/2-.23),Fe=$-W*.12;U($-.18,$+.18,.74,3.54,.18,11643032,15590093);let we=F($-W*.18,.74,.18),Ce=F(Fe-W*.18,.74,.032),Ue=F($-W*.18,3.54,.18),Bt=F(Fe-W*.18,3.54,.032);R*W<0?z(we,Ce,Bt,Ue,Me,ee):z(Ce,we,Ue,Bt,Me,ee)}p(S+R*.09,2.11,C-K,.125,2.76,.085,ee),p(S+R*.086,2.78,C-K,.105,.11,D-.75,ee)}else for(let W=0;W<3;W++){let $=.744+W*.93;W<2&&J(_+.024,j-.024,$+.9,.135),U(_+.024,j-.024,$,$+.9,.135,W===0?11641486:15392713,W===2?10392709:13878959)}U(_+.024,j-.024,3.73,4.57,.13,12891550,15655886),J(_+.024,j-.024,4.57,.13),U(_+.024,j-.024,4.6,M-.5,.13,14931904,7829365),p(S+R*.123,2.13,C-j+.05,.21,2.82,.14,12102549)}p(S+R*.12,2.13,C,.23,2.82,.22,Y)}}function pe(n,f,o,g,M,R,S){let C=f+R*g/2,F=Math.round(o/(R<0?3.4:4.5)),U=o/F,J=Math.floor(M/4),I=(D,G,_,j,K,W,$)=>p(n+D,G,C+R*_,j,K,W,$);p(n,M/2-.02,f-R*.32,o,M,g-.64,S),p(n,M+.16,f,o+.6,.36,g+.68,Y),I(0,.29,-.27,o,.62,.71,6512217),I(0,M-.26,-.25,o,.49,.9,ee);for(let D=0;D<J;D++){let G=D*4,_=D===J-1?M-.5:G+4;I(0,G+3.48,-.33,o,.49,.68,2635065),I(0,(G+3.62+_)/2,-.31,o,_-G-3.62,.67,S),I(0,G+3.63,.06,o+.24,.19,R>0?1.28:.69,Y),I(0,G+.66,-.27,o,.17,.97,re),D&&I(0,G+.29,-.34,o,.59,.64,S);for(let j=0;j<F;j++){let K=(j+.5)*U-o/2,W=(j*7+D*3+Math.abs(n))%5,$=[3690586,5533304,3229010,4216674,6584441][W];if(R>0){let Fe=n+K-U/2,we=Fe+U,Ce=G+.7,Ue=C-.46;z([Fe,Ce,Ue],[we,Ce,Ue],[we,Ce+2.6,Ue],[Fe,Ce+2.6,Ue],$,$e)}else I(K,G+2,-.54,U,2.6,.16,$);t||I(K,G+2,-.39,.085,2.61,.14,ee)}I(0,G+2.78,-.39,o,.11,.16,ee)}for(let D=0;D<=F;D++){let G=(D===0?.29:D===F?o-.29:D*U)-o/2;I(G,M/2-.02,-.2,D===0||D===F?.58:.39,M,.88,S)}p(n+o*.26,M+.8,f,4,1.4,2.7,Me)}pe(-60,-125,112,27,9.2,1,Y),pe(-98,-99,36,25,11.7,1,re),pe(-23,-101,38,21,7.3,1,Y),L(-60,-100,24,-.02,11.45,[[.45,11.45,Me],[6.15,11.38,$e],[8.26,12.28,Y],[8.26,8.1,re],[10.2,8.1,$e],[11.4,2.65,re],[11.4,0,re]]);for(let n=0;n<24;n++)p(-60+11.5*Ne(n*ne/12),3,-100+11.5*ge(n*ne/12),.17,6.3,.22,re,n*ne/12);pe(ce,ve,ke,ye,be.h,1,15260353),xe(be),q("국립등대박물관 · 관사");for(let n=0;n<12;n++){let f=39-14*n,o=71+s()*7,g=4.6+Math.floor(s()*3)*3.9;pe(f,o,13.6,15,g,-1,[12696496,9202008,15064262,10066324][n%4]);let M=[4351333,9589564,4412775,11237442][n%4];p(f,3.4,o-8.4,13.4,.18,2.1,M,0,-.24),p(f,3,o-9.39,13.4,.34,.1,M);for(let R of[-1,1])p(f+R*5,3.43,o-8.42,.28,.21,2.11,14732458,0,-.24)}if(q("광장 남쪽 상가"),typeof document<"u"){let n=document.createElement("canvas");n.width=1024,n.height=1024;let f=n.getContext("2d");if(f){f.fillStyle="#202c32",f.textAlign="center",f.textBaseline="middle",f.font="bold 112px sans-serif",f.fillText("새천년기념관",512,64),f.fillText("국립등대박물관",512,192);let o=[["새천년기념관",-39,-11.5,ne/2],["국립등대박물관",-68,-19,0],["호미곶등대",41,-41,0],["해상전망대",56,-32,0],["해상전망대",50,-77,-ne/2],["상가거리",-68,18,ne]];o.forEach(([R],S)=>{let C=320+S*128;f.fillStyle="#34464a",f.fillRect(5,C-60,1014,120),f.fillStyle="#ecce91",f.font="bold 88px sans-serif",f.fillText(R,512,C+2);for(let F of[96,928])f.beginPath(),f.moveTo(F-36,C+20),f.lineTo(F,C-24),f.lineTo(F+36,C+20),f.strokeStyle="#ecce91",f.lineWidth=10,f.stroke()});let g=new Lt(n);g.colorSpace=qt,a?.initTexture?.(g);let M=new he({map:g,alphaTest:.4});for(let R=0;R<o.length+2;R++){let S=R<2?new Ye(R?13:17,R?1.5:1.8):new Ye(2.78,.54),C=S.attributes.uv;for(let U=0;U<4;U++)C.setY(U,(C.getY(U)+7-R)/8);let F=new Pe(S,M);if(R>=2){let[,U,J,I]=o[R-2];F.position.set(U,.023,J),F.rotation.set(-ne/2,I,0,"YXZ");let D=new Vt;D.position.copy(F.position),F.position.set(0,0,0),D.addLevel(F,0),D.addLevel(new Oe,t?18:32,.12),D.userData.noHorizon=!0,h.add(D);continue}R?F.position.set(-60,7.17,-87.15):(F.position.set(-130.31,8.6,ie),F.rotation.y=ne/2),F.userData.noHorizon=!0,h.add(F)}}}for(let n of[-1,1])for(let f=0;f<8;f++){let o=54-16*f,g=n*24;p(o,.21,g,.29,.46,.29,Me),p(o,2.32,g,.105,4.3,.105,ee),p(o,4.42,g-n*.37,.31,.12,.97,ee),y(k,o,4.34,g-n*.63,.26,.07,.47,Y);for(let S of[-1,1])p(o-4+S*.87,.228,g,.09,.48,.62,ee),p(o-4+S*.87,.66,g+n*.28,.07,.6,.068,ee,0,n*.16);for(let S=0;S<5;S++)p(o-4,.49,g+(S-2)*.12,2.38,.066,.1,8934451);for(let S=0;S<3;S++)p(o-4,.65+S*.125,g+n*(.32+S*.02),2.38,.103,.054,9987646,0,n*.16);let M=o-8,R=g+n*6;for(let S of[-1,1])p(M,.17,R+S*2.95,14,.39,.1,Me),p(M+S*6.95,.17,R,.1,.39,5.8,Me)}V("해맞이광장 · 벤치와 가로등",v),V("등롱과 유도등",k,b,x);let Ze=[],ot=[],At=[],Le=(n,f,o,g,M,R=-.011)=>y(Ze,n,R,f,o,1,g,new Ie(M,M,M)),yo=new rt(.53,1,1,t?4:6,1,!0),So=new oe(0,1,0),Rt=new oe;function _e(n,f,o,g=5850422){Rt.subVectors(f,n),d.position.lerpVectors(n,f,.5),d.scale.set(o,Rt.length()+o*.52,o),d.quaternion.setFromUnitVectors(So,Rt.normalize()),d.updateMatrix(),ot.push([d.matrix.clone(),g])}function zt(n,f){let o=[],g=[];function M(S,C,F,U){o.push(S,C,F),g.push(U,U,U)}for(let S=0;S<n;S++){let C=S*2.4,F=.58+.49*s(),U=.12+.82*s(),J=f?.075:.42+s()*.19,I=ge(C),D=Ne(C),G=.83+.49*s();M(-.12*I,-.68,-.12*D,.29),M(.46*I+J*D,U*.5-.34,.46*D-J*I,.62),M(F*I,U,F*D,G),f||(M(-.12*I,-.68,-.12*D,.29),M(F*I,U,F*D,G),M(.4*I-J*D,U*.47-.23,.4*D+J*I,.75))}let R=new Je;return R.setAttribute("position",new De(o,3)),R.setAttribute("color",new De(g,3)),R.computeVertexNormals(),R}let Dt=new he({vertexColors:!0,roughness:1,side:Zt}),To=m,bo=zt(t?6:9,!1),vo=zt(t?12:23,!0);m=To;function pt(n,f,o,g,M,R,S,C){y(c,n,f,o,g,M,g*.83,R,S,.14),C&&y(At,n,f+M*.17,o,g*1.14,M*1.21,g,R,S+.7,-.12)}function Ft(n,f,o,g,M=!1){let R=-o*(.09+s()*.15),S=o*(s()-.5)*.22,C=s()*ct,F=new oe(n,g?.23:-.05,f),U=new oe(n+R*.76,o*.44,f+S),J=new oe(n+R*.6,o*.71,f+S*.65),I=new oe(n+R,o,f+S);_e(F,U,o*.047,4798770),_e(U,J,o*.032),_e(J,I,o*.022,7688250);let D=g?7:4;for(let G=0;G<D;G++){let _=G/D,j=C+G*2.4,K=Ne(j),W=ge(j),$=o*(.35-.19*_),Fe=_<.5?U.clone().lerp(J,_*2):J.clone().lerp(I,_*2-1),we=Fe.clone().add(new oe(W*$-.06*o,o*(.09+.05*s()),K*$)),Ce=Fe.clone().lerp(we,.56);if(Ce.y-=.068*o,g){_e(Fe,Ce,o*.018),_e(Ce,we,o*.012);let Ue=Ce.clone().add(new oe(-K*$*.58,.1*o,W*$*.58));_e(Ce,Ue,o*.009),pt(Ue.x,Ue.y,Ue.z,o*.151,o*.082,5072711,j+.84,!0)}else _e(Fe,we,o*.015);pt(we.x,we.y,we.z,o*(g?.227:.31),o*(g?.105:.145),G%2?3692874:4613192,j,g)}pt(I.x,I.y,I.z,o*.23,o*.14,6321741,C,g),M&&Le(n,f,1.56,1.56,.59),Le(n,f,.92,.84,.56,g?.289:M?.15:-.011),Le(n+R*.6,f+S,o*.48,g?2.1:o*.34,.26,g?.289:-.011)}for(let n of[-1,1]){for(let o=0;o<8;o++){let g=46-16*o,M=n*30,R=M-6*n;Le(g+4,R,1.86,.84,.44),Le(g+8,R,.59,.58,.54);for(let S of[-1,1])Le(g+4+S*.87,R,.24,.51,.64);for(let S=-2;S<=2;S++)Le(g+3*S,M,2.35,3.87,.38);(n>0||o!==0)&&Ft(g,M,4.8+s()*2.34,!0);for(let S=0;S<9;S++){let C=g-5.65+S*1.4,F=M+Ne(1.8*S+o)*1.42,U=.56+s()*.53,J=new oe(C,.26,F);_e(J,new oe(C,.34+U*.42,F),U*.072),Le(C,F,1.3*U,U,.46,.289);for(let I=0;I<(t?3:5);I++){let D=I*2.4+S,G=I?.56*U:0;pt(C+G*ge(D),.32+U*(I?.22:.44),F+G*Ne(D),U*.67,U*(I?.47:.7),[6846261,5268529,8884300,4808248][(S+I+o)%4],D,I===0||!t&&I===2)}}if(o%4===3){let S=V("솔잎과 새순",At,vo,Dt),C=new Vt;C.position.set(g+24,2,M),S.position.copy(C.position).negate(),S.userData.noHorizon=!0,C.addLevel(S,0),C.addLevel(new Oe,t?43:64,.12),h.add(C)}}for(let o=0;o<24;o++)Ft(28-o*6.1,Tt(o,n),4+s()*5,!1,!0);for(let o=0;o<12;o++)Ft(-129-s()*25,n*(41+o*6),6+s()*5,!1);V("해송 · 줄기",ot,yo);let f=V("해송과 사철나무",c,bo,Dt);f.castShadow=!t}let Ro=new Ye(2,2).rotateX(-ne/2),Ct=new Wt({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});Ct.defines={USE_UV:1},Ct.onBeforeCompile=n=>{n.fragmentShader=n.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
   vec2 radial=vUv*2.-1.;
   float contact=max(0.,1.-dot(radial,radial));
   diffuseColor=vec4(vec3(.012,.009,.014),diffuseColor.r*contact*contact);`)},V("광장 · 접지 그림자",Ze,Ro,Ct).userData.noHorizon=!0}var Be=-3.43,{sin:le,cos:ue,abs:ao,min:Go,max:Eo}=Math,so=[5854808,6577752,5460820,5328457,6510932,5591892],io=[7760219,8879728,4802374,6184027,5131077,6837066,10064257];function bt(){let e=[],t=[],i=[],a=[],l=new Ie;function h(r,x,b,d,u=1){let v=e.length/3;return e.push(r,x,b),t.push(r+.57*x,b-.78*x),l.setHex(d).multiplyScalar(u).toArray(i,v*3),v}function m(r,x){for(let b=0;b<r.length;b++){let d=(b+1)%r.length;a.push(r[b],x[b],r[d],r[d],x[b],x[d])}}function s(r,x){for(let b=0;b<r.length;b++)a.push(r[b],x,r[(b+1)%r.length])}function T(r,x,b,d){let u=new Je;u.setAttribute("position",new De(e,3)),u.setAttribute("uv",new De(t,2)),u.setAttribute("color",new De(i,3)),u.setIndex(a),u.computeVertexNormals(),u.computeBoundingSphere();let v=new Pe(u,x);v.name="호미곶 · "+b,v.castShadow=d,v.receiveShadow=!0,r.add(v)}return{point:h,strip:m,fan:s,mount:T,tri:a,p:e}}var Ao=[[[0,1.08,.43],[.82,.85,.94]],[[0,1.08,.42],[.71,.98,.79],[.96,.73,1.07]],[[0,1.09,.44],[.54,.87,.46],[.65,.99,.93],[.87,.93,.88],[1,.74,1.11]],[[0,1.11,.4],[.42,1.03,.78],[.51,.88,.34],[.57,.98,.84],[.83,.94,.91],[1,.76,1.12]]],zo=[[[1,-.42],[.56,.94],[-.68,.82],[-1,-.27],[-.22,-1]],[[1,-.26],[.73,.78],[-.25,1],[-1,.49],[-.83,-.75],[.32,-1]],[[1,-.41],[.83,.72],[.21,1],[-.79,.83],[-1,.23],[-.9,-.51],[-.26,-1],[.67,-.84]],[[1,-.37],[.91,.48],[.67,.86],[.16,.78],[-.15,1],[-.8,.82],[-1,.19],[-.8,-.79],[-.22,-1],[.69,-.81]]];function co({root:e,low:t,stone:i},a){let l=i(16777215,.86);l.roughness=.91,l.normalScale.set(.82,.82),l.onBeforeCompile=c=>{c.fragmentShader=c.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
    vec3 rockPoint=cameraPosition-vViewPosition*mat3(viewMatrix);
    float shelf=dot(rockPoint,vec3(.17,1.,-.071));
    float fracture=texture2D(map,vec2(.18*rockPoint.z+.09*rockPoint.x,.64*shelf)).g;
    float iron=smoothstep(.31,.57,fracture+.06*sin(5.7*shelf+.65*rockPoint.x));
    diffuseColor.rgb*=mix(vec3(.84,.91,.97),vec3(1.27,1.13,.97),iron);`)};let h=bt(),m=bt(),s=bt(),T=bt(),r=[l],x=r.reefs=[],b=c=>c<0?h:m;function d(c,y,p,V,N,w,E,P,B,z=0,q=""){let L=y*3.71+p*1.91+V,H=ue(P),Z=le(P),be=so[Math.floor(ao(L)*7)%so.length],ce=Go(E,V,N),ve=.13*le(L),ke=.12*ue(2*L),ye=zo[B].map(([X,fe],ae)=>{let se=L+4.38*ae,me=1+.117*le(se)+.053*ue(2.7*se),Se=V*me*(X+ve*fe),de=N*me*fe;return[Se*H-de*Z,de*H+Se*Z,le(2.3*se),ue(1.7*se)]});function Re(X,fe){return w-z*X+ce*ke*fe/N}let te;for(let[X,fe,ae]of Ao[B]){let se=ye.map(([me,Se,de,ie])=>{let Te=fe+ie*.055*le(8*X+L)-Eo(0,de)*.16*X**4,xe=me*Te+ve*V*X,pe=Se*Te,Ze=Re(xe,pe)-E*(1-X)+ce*(.073*de+.042*ie*ue(7*X));return c.point(y+xe,Ze,p+pe,be,ae*(1+.14*ie))});te&&c.strip(te,se),te=se}if(q==="pool"){let X=w-.195*ce,fe=[],ae=[],se=[];for(let[me,Se,de,ie]of ye){let Te=.39+.083*ie,xe=me*Te-.11*V,pe=Se*Te+.08*N;fe.push(c.point(y+xe,Re(xe,pe)+.036*de*ce,p+pe,7695449));let Ze=y+.87*xe,ot=p+.89*pe;ae.push(c.point(Ze,X,ot,3750446,.65)),se.push(T.point(Ze,X,ot,3691861,.81+.15*de))}c.strip(te,fe),c.strip(fe,ae),T.fan(se,T.point(y-.09*V,X,p+.05*N,5799040))}else if(B>=2){let X=te.length,fe=X/2,ae=.09*V*le(L),se=.1*N*ue(L),me=Re(ae,se),Se=.038*ce,de=c.point(y+ae,me-2*Se,p+se,3157033,.53);for(let ie of[1,-1]){let Te=c.point(y+ae-Z*ie*Se,me+ie*Se*.45,p+se+H*ie*Se,be,1.08),xe=ie>0?0:fe;for(let pe=xe;pe<xe+fe;pe++)c.tri.push(te[pe],Te,te[(pe+1)%X]);c.tri.push(te[xe],de,Te,Te,de,te[(xe+fe)%X]),q==="gravel"&&ie===(ve>0?1:-1)&&u(c,te.slice(xe,xe+4),Te,L)}}else c.fan(te,c.point(y,w+.042*ce,p,be,1.08))}function u(c,y,p,V){let{p:N}=c;for(let w=0;w<(t?5:12);w++){let E=V+2.4*w,P=.24+.51*(w%4)/3+.06*le(E),B=.5+.42*ue(E),z=Math.floor(w/4),q=(.095+.042*le(3.7*E))*(1-.19*z),L=ye=>(1-P)*N[3*p+ye]+P*((1-B)*N[3*y[z]+ye]+B*N[3*y[z+1]+ye]),H=L(0),Z=L(1),be=L(2),ce=[],ve=[],ke=io[(w+Math.floor(ao(V)))%io.length];for(let ye=0;ye<5;ye++){let Re=E+ye*1.257,te=.79*q*ue(Re),X=1.13*q*le(Re);ce.push(c.point(H+te,Z-.42*te-.28*q,be+X,ke,.44)),t||ve.push(c.point(H+.66*te,Z-.28*te+.38*q,be+.66*X,ke,.96))}t||c.strip(ce,ve),c.fan(t?ce:ve,c.point(H+.09*q,Z+.66*q,be,ke,1.06))}}let v=t?2:3;for(let c=-12;c<=12;c++){let y=1.98*c+.32*le(c*1.48),p=b(y),V=le(2.12*c+.4),N=5.32+.27*V,w=-.02-.97*(N-4.2),E=.31*le(c*.79)-.17;d(p,N,y,.86+.16*ue(c),1.36+.28*V,w+.43+.13*V,1.57,E,t?1:2,.63),d(p,N+1.23,y+.49,1.12+.24*V,1.45-.32*V,w-.49+.19*ue(c),2.45,E+.17,v,.42,"gravel"),(!t||c%2===0)&&d(p,N+.74,y-.75,.53,.73,w-.01,1.49,E-.36,1,.52)}for(let[c,y,p,V,N]of[[-24,8.9,1.6,1.1],[-20,8.1,1.47,.64,1],[-16.6,9,1.8,1.03],[-12.4,8.2,1.34,.75],[-9.2,8.7,1.58,.86,1],[-6.8,9.6,1.22,.48],[-2.5,8.16,1.75,1.23],[.3,9.32,1.56,.69,1],[3.6,8.5,1.23,.62],[6.1,8.6,1.49,1.04],[10.4,9.18,1.81,.81,1],[13,8.2,1.53,.89],[16.7,8.94,1.25,.58],[19.7,8.45,1.63,1.09,1],[23.2,9.21,1.72,.81]]){let w=b(c),E=.35*le(c)-.32;d(w,y,c,p,.94*p,Be+V,V+.91,E,v,N?0:.18,N?"pool":""),d(w,y+.66*p,c+.96*p,.67*p,.56*p,Be+.46*V,1.34,E+.22,1,.12),d(w,y+p,c-.58*p,.54*p,.74*p,Be+.34*V,1.18,E-.12,t?0:1,.09),t||d(w,y+1.31*p,c-.92*p,.48,.41,Be+.16,.86,E+.57,0)}for(let c of[-1,1])for(let y=0;y<14;y++){let p=c*(27+4.9*y),V=6.84+1.85*le(.87*y+c),N=ue(y*2.46);d(b(p),V,p,2.16+.46*N,3.48,Be+1.23+.65*N,3.21,.34*N,t?0:1,.16),d(b(p),V+2.61,p+1.61,1.92,2.25+.65*N,Be+.57-.26*N,1.92,-.58,0,.19)}let k=1.79-a;for(let[c,y,p,V,N]of[[41.97,k,2.63,3.21,.23],[16.2,-19,2.51,1.89,.91],[13.45,-7.63,1.56,2.38,.64],[20.3,-4.61,1.83,1.17,.39],[14.26,1.48,2.06,1.43,.72],[11.86,8.52,1.25,1.56,.36],[17.32,14.24,2.39,1.84,.69],[13.58,21.1,1.62,2.85,.93],[25.6,24.12,2.17,1.26,.42]]){let w=x.length===0,E=.31*ue(y);x.push([c,y,p,V]),d(s,c,y,.82*p,.82*V,Be+N,N+.86,E,v,w?0:.09);let P=w?11:5;for(let B=0;B<P;B++){let z=E+B*2*Math.PI/P,q=.78+.12*ue(3*z),L=.35+.11*le(4*z+y),H=c+q*p*ue(z),Z=y+q*V*le(z);d(s,H,Z,L*p,(.63-L*.55)*V,Be+N*(.64+.38*le(3*z))+.06,.98+N,E+.23*le(z),t?0:1,.06),(!t||w)&&d(s,c+1.17*p*ue(z),y+1.13*V*le(z),.17*p,.21*V,Be+.14+.084*ue(B),.78,z,0)}}return h.mount(e,l,"해식대 북쪽",!0),m.mount(e,l,"해식대 남쪽",!0),s.mount(e,l,"상생의 손과 여",!0),T.mount(e,new he({vertexColors:!0,roughness:.13}),"조수 웅덩이",!1),r}var Do=[[[-.09,6.38,-2.62],[-.61,6.97,-2.68],.39],[[.3,6.92,-1.56],[-.3,7.61,-1.59],.45],[[.59,7.14,-.36],[-.01,7.87,-.32],.47],[[.26,6.87,1.01],[-.33,7.47,1.16],.43],[[-.58,5.15,2.26],[-1.09,6.07,1.98],.54]],vt=e=>Math.exp(-e*e);function Bo(e,t){let{position:i,castSurface:a}=e.attributes,l=new oe,h=new oe,m=new oe;for(let[s,T,r]of Do){let x=new oe(...s),b=new oe(...T).sub(x),d=b.length();b.normalize(),m.set(0,0,1).cross(b).normalize().negate(),h.crossVectors(m,b);for(let u=0;u<i.count;u++){if(i.getY(u)<s[1]-.8||i.getY(u)>T[1]+.72)continue;l.fromBufferAttribute(i,u).sub(x);let v=l.dot(h)/r,k=l.dot(m)/r,c=1-Ae.smoothstep(v*v+k*k,1.21,1.96);if(!c)continue;let y=(l.dot(b)+.045*v+.055*v*v)/d;if(y<-.75||y>1.6)continue;let p=vt(y/.235)+.74*vt((y-1)/.2),V=vt((y-.49)/.29)+.62*vt((y+.42)/.25),N=c*(t?.8:1),w=Ae.smoothstep(k,.02,.84),E=N*r*v*(.083*p-.056*V),P=N*r*w*(.054*p-.018*V);l.fromBufferAttribute(i,u).addScaledVector(h,E).addScaledVector(m,P),i.setXYZ(u,l.x,l.y,l.z);let B=N*p*(.55*w+.45*Math.abs(v)),z=a.getX(u);a.setY(u,Math.min(1,a.getY(u)+.36*B*(1-z)))}}i.needsUpdate=a.needsUpdate=!0,e.computeVertexNormals(),e.boundingBox&&e.computeBoundingBox(),e.boundingSphere&&e.computeBoundingSphere()}function lo(e,t){Bo(e.geometry,t);let i=e.material,a=e.material=i.clone(),l=i.onBeforeCompile;a.onBeforeCompile=(h,m)=>{l.call(i,h,m),h.vertexShader=h.vertexShader.replace("breakers(p,castTime-.86)-.057","max(breakers(p,castTime-.86)-.057,breakers(p,castTime-1.65)-.135)"),h.fragmentShader=h.fragmentShader.replace("float tarnish=",`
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
        vec3 du=-dFdx(vViewPosition)`)},a.customProgramCacheKey=()=>`homigot-cast-${t?0:1}`}function po(e){let t=e.onBeforeCompile;e.onBeforeCompile=(i,a)=>{t(i,a),i.vertexShader=i.vertexShader.replace("if(castPos.y < -1.1)","if(false)"),i.fragmentShader=i.fragmentShader.replace("vec3 coating=mix(alloy,oxide,tarnish);",`
   float shelter=smoothstep(.03,.43,bloom+.62*runs+.24*grain+.41*cavity);
   vec3 aged=mix(vec3(.154,.13,.07),vec3(.179,.196,.096),.56+.44*bloom);
   vec3 coating=mix(aged,oxide,shelter*.67);
   coating=mix(coating,alloy,.46*polish);`)},e.customProgramCacheKey=()=>"homigot-land-aged"}var Lo=`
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
`;function fo({scene:e,renderer:t,root:i,camera:a}){let l,h,m;return{tick(){if(m||(l=e?.getObjectByName("Local atmosphere"),!l))return;h=l.material;let s="/* LOCAL_SKY_RADIANCE */";if(h.fragmentShader.split(s).length!==2)throw Error("호미곶 · 대기 셰이더 연결");m=new Qt({uniforms:h.uniforms,defines:h.defines,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader.replace(s,Lo),side:h.side,depthWrite:!1}),l.material=m,i&&a&&t?.compile?.(i,a,e)},dispose(){m&&(l.material===m&&(l.material=h),m.dispose(),m=null)}}}var lt=`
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
`;var uo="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";/*! Open Water · https://github.com/Leonxlnx/open-water · technical reference only. No audio included.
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
*/function _o(){let e=atob(uo),t=new Uint8Array(e.length*2);for(let a=0;a<e.length;a++){let l=e.charCodeAt(a);t[2*a]=(l>>4)*17,t[2*a+1]=(l&15)*17}let i=new Pt(t,96,96,xt);return i.wrapS=i.wrapT=ht,i.generateMipmaps=!0,i.minFilter=ut,i.magFilter=dt,i.needsUpdate=!0,i}function jo(e){let t=e?.8:.5;function i(s,T){let r=[];for(let x=0;x<=Math.ceil((T-s)/t);x++)r.push(s+x*t);for(let x=t;r[r.length-1]<9400;x*=1.29)r.unshift(r[0]-x),r.push(r[r.length-1]+x);return r}let a=i(3,53),l=i(-30,30),h=new Ye(1,1,a.length-1,l.length-1),m=h.attributes.position;for(let s=0;s<l.length;s++)for(let T=0;T<a.length;T++)m.setXYZ(s*a.length+T,a[T],0,l[s]);return h.deleteAttribute("uv"),h.deleteAttribute("normal"),h.computeBoundingSphere(),h}var Po=`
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
`,Zo=`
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
`,Jo=`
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
`,Wo=`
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
`;function qo(e,t){let i=e.onBeforeCompile,a=e.customProgramCacheKey();e.customProgramCacheKey=()=>a+":homigot-swash",e.onBeforeCompile=function(l,h){i.call(this,l,h),l.uniforms.surfTime=t,l.vertexShader=lt+`uniform float surfTime;varying vec2 waterline;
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
   roughnessFactor=mix(roughnessFactor,.105+.073*abs(shell),wet);`)}}function mo(e,t){let{low:i,renderer:a,water:l}=e,h=i||!a?.extensions?.has?.("EXT_color_buffer_float"),m=l(-3.43,{color:999508,wave:.91,foam:!0}),s=m.material;m.geometry.dispose(),m.geometry=jo(h),h&&(s.defines.SMALL=1),s.defines.REEFS=t.reefs.length,s.uniforms.membrane={value:_o()},s.uniforms.reef={value:t.reefs.map(v=>new Ht(...v))};for(let v of t)qo(v,s.uniforms.seconds);s.vertexShader=Po;let T=s.fragmentShader,r=T.indexOf("#ifdef SURF"),x=T.indexOf("#endif",r),b="/* LOCAL_WATER_LIGHT */",d="/* LOCAL_DIRECT_LIGHT */";if(r<0||x<0||T.split(b).length!==2||T.split(d).length!==2)throw Error("호미곶 · 포말 셰이더 연결");let u=T.slice(0,T.indexOf(d)).replace(b,Zo);return s.fragmentShader=`varying vec2 white; uniform vec4 reef[REEFS]; uniform sampler2D membrane;
`+u+Jo+Wo+T.slice(x+6),fo(e)}var{sin:Ee,cos:et,PI:xo,exp:Qo,abs:tt}=Math,A=e=>Qo(-e*e),O=(e,t,i)=>Ae.smoothstep(i,e,t);function Gt({points:e,faces:t}){let i=e.length/6,a=t.length/4,l=new Map,h=new Float32Array((i+3*a)*6),m=new Uint16Array(a*16),s=new Uint8Array(i),T=new Uint16Array(4),r=0;for(let x=0;x<a;x++){let b=i+x;for(let d=0;d<4;d++){let u=t[x*4+d],v=t[x*4+(d+1)%4],k=u<v?u*i+v:v*i+u,c=l.get(k);if(c===void 0){c=i+a+l.size,l.set(k,c);for(let y=0;y<6;y++)h[6*c+y]=(e[6*u+y]+e[6*v+y])*.25}T[d]=c,s[u]++;for(let y=0;y<6;y++)h[6*b+y]+=e[6*u+y]*.25}for(let d=0;d<4;d++){let u=t[x*4+d],v=t[x*4+(d+1)%4],k=T[d];m[r++]=u,m[r++]=k,m[r++]=b,m[r++]=T[(d+3)%4];for(let c=0;c<6;c++)h[6*k+c]+=h[6*b+c]*.25,h[6*u+c]+=e[6*v+c]+h[6*b+c]}}for(let x=0;x<i;x++){let b=s[x];for(let d=6*x;d<6*x+6;d++)h[d]=h[d]/(b*b)+e[d]*(1-2/b)}return{points:h,faces:m}}var Oo=[[0,0,0,1.49,1.14],[.12,0,0,1.48,1.13],[1.31,.07,.05,1.31,.98],[2.53,.12,.15,1.095,.786],[3.04,.11,.145,1.16,.748],[3.54,.08,.05,1.08,.665],[4.02,.02,-.15,1.42,.76],[4.58,-.08,-.37,1.7,.695],[5.14,-.2,-.57,1.875,.57],[5.61,-.26,-.685,1.96,.475],[5.91,-.29,-.655,1.985,.41]],Ho=[[[-1.81,5.55,-.1],[-2.21,6.46,.25],[-2.28,7.22,.89],[-2.29,7.68,1.45]],[[-.86,5.86,-.5],[-1.14,7.04,-.14],[-1.19,7.86,.55],[-1.03,8.34,1.29]],[[.17,5.98,-.66],[.04,7.29,-.41],[.09,8.12,.26],[.17,8.53,1.09]],[[1.2,5.88,-.4],[1.4,6.97,-.1],[1.58,7.7,.58],[1.63,8.08,1.32]],[[2.18,4.16,.09],[2.44,5.31,.73],[2.36,6.25,1.31],[1.975,6.97,1.88]]],Yo=[[.124,1.035],[.297,.885],[.422,1.055],[.553,.817],[.706,.956],[.804,.874],[.92,.79],[.978,.55]],Xo=[.39,.449,.469,.433,.539],Et=(e,t,i)=>new oe(e,t,i);function Ko(e){let t=[],i=[],a=[];function l(r,x,b,d=0,u=0,v=0){return t.push(r,x,b,d,u,v),t.length/6-1}function h(r,x,b=!1){for(let d=0;d<x.length;d++){if(b&&(d===8||d===9))continue;let u=(d+1)%x.length;i.push(r[d],r[u],x[u],x[d])}}function m(r,x,b=!1){for(let d=0;d<r.length;d+=2){let u=r[d],v=r[d+1],k=r[(d+2)%r.length];b?i.push(k,v,u,x):i.push(u,v,k,x)}}for(let[r,[x,b,d,u,v]]of Oo.entries()){let k=[],c=O(3,5.31,x),y=O(4.57,5.9,x);for(let p=0;p<20;p++){if(r===6&&p===9){k.push(null);continue}let V=(p-4)*xo/10,N=p<=8?p:p===9?8:p===19?0:18-p,w=(N-4)/4,E=p<=8?1:p>=10&&p<=18?-1:0,P=E&&tt(w)===1?.83:1,B=b+u*((1-c)*Ee(V)+c*w*(E?.975:1.03)),z=x+y*(-.295*w*w+.185*w+(N%2?.108:-.05)),q=v*((1-c)*et(V)+c*P*E),L=d+q+w*w*c*(.426-.181*w)+y*E*(N%2?.105:-.074);k.push(l(B,z,L))}r?h(a[r-1],k,r===6||r===7):m(k,l(0,0,0),!0),a.push(k)}let s=a.at(-1),T=[s[19]];for(let r=2;r<=6;r+=2){let x=s[r]*6,b=s[18-r]*6;T.push(l(t[x],t[x+1]-(r===2?.202:r===4?.148:.175),.42*t[x+2]+.58*t[b+2]))}T.push(s[9]);for(let[r,x]of Ho.entries()){let b=r*2,d=r===4,u=d?[a[7][8],a[6][8],a[5][8],a[5][9],a[5][10],a[6][10],a[7][10],a[7][9]]:[s[b],s[b+1],s[b+2],T[r+1],s[16-b],s[17-b],s[18-b],T[r]],v=new _t(x.map(([c,y,p],V)=>Et(c+(e?0:(r-1.55)*.028*V),y,p+(e?0:.036*V*V))));for(let[c,y]of Yo){let p=v.getPointAt(c),V=v.getTangentAt(c),N=Et(1,0,0);d&&N.set(.65,-1+1.1*c,c*.87);let w=N.clone().cross(V).normalize();N.crossVectors(V,w);let E=[];for(let P=0;P<8;P++){let B=(P-1)*xo/4+(d?.285:.135*(r-1.7))*c,z=Ee(B),q=et(B),L=Xo[r]*y*(P%2?1.058:1.19),H=p.clone().addScaledVector(N,L*z).addScaledVector(w,L*q*(q>0?1.11:.94-.115*O(.73,.92,c))).addScaledVector(V,.049*q*O(.75,.985,c));E.push(l(H.x,H.y,H.z,d?-c:c,z,q))}h(u,E),u=E}let k=v.getPointAt(1).addScaledVector(v.getTangentAt(1),.045);m(u,l(k.x,k.y,k.z,d?-1.03:1.03,0,0))}return{points:t,faces:i}}var ho=[.421,.705],$o=[.365,.687];function er(e,t,i,a,l,h,m,s){let T=0,r=0,x=0,b=s?.035:.044;if(a<.12){let d=O(-.39,.23,i+.67*O(3.57,5.7,t)),u=1-d,v=A((t-3.3)/1.3),k=O(3.22,4.15,t)*(1-O(5.2,5.9,t)),c=.17+.455*(t-4.29)**2+.016*Ee(9*t),y=A((e+.22)/.84)*A((t-4.86)/.68);T+=d*k*(.31*A((e-c-.55)/.68)+.203*A((e+1.16+.24*(t-4.3))/.485)-.137*y),T+=d*(.139*A((e-.56-1.08*(t-3.74))/.54)*A((t-4.14)/.67)-.087*A((e-1.42)/.335)*A((t-5.06)/.36)),x=d*(.42*y+.57*A((e-1.44)/.47)*A((t-5.24)/.6));let p=s?.085:.059;r+=d*k*(A((e-c+.05)/p)+.41*A((e-c+.173)/(.82*p)));let V=t-4.88-.325*e+.086*e*e+.026*Ee(6*e);if(r+=d*A((e+.7)/1.08)*A((t-5.19+.069*e-.13*e*e)/p),r+=d*A((e-.1)/1.12)*(A(V/p)+.49*A((V-.14+.12*e)/(.84*p))),r+=d*A((e+.32)/.37)*A((e+.4-.21*(t-4.39)**2)/p)*A((t-4.3)/.64)*.53,r+=d*A(e/.85)*(A((t-3.49-.083*e*e-.081*e)/p)+.68*A((t-3.28+.074*e)/p)),d&&t>4.66){let w=e+.285,E=t-5.56+.083*w*w-.092*w;T+=d*A(E/.237)*(.082-.048*et(6.47*w))*O(4.66,5.18,t)}if(T+=v*(.096*d*A((e+.16-.105*(t-3))/.164)+.074*A((e-.41+.15*(t-3))/.136)),T+=.126*A((e+1.012)/.225)*A((t-3.115)/.215),T+=.096*A((e-1.14)/.24)*A((t-3.29)/.278),T+=d*.082*A((e+.694+.34*(t-3.5))/.247)*A((t-3.62)/.5),T+=d*A((t-1.89)/1.27)*(.066*A((e-.69+.14*t)/.222)+.052*A((e+.74-.172*t)/.115)),u>0){for(let E=0;E<4;E++){let P=e+.13-(E-1.65)*(.38+.226*(t-3.22));T+=u*(.067*A(P/.152)*A((t-4.54)/1.61)+.118*A(P/.31)*A((t-5.8+.043*e*e)/.24))}let w=e+.46-.123*Ee(3*t)-.053*Ee(6.2*t)-.19*(t-3);T+=u*(.047*A(w/.074)*A((t-3.16)/2.5)+.033*A((w+.64*(t-4.3))/.062)*A((t-4.88)/.61))}let N=1-O(0,.12,a);T*=N,r*=N,x*=N}if(a>.04){let d=O(.01,.71,h),u=O(.1,.62,-h),v=a+.034*l*l-.012*l+.004*Ee(18*e),k=1-(m?O(2.04,2.32,e):O(1.84,2.13,-e)),c=s?.009*k:0;b=Ae.lerp(.049,b,k);for(let N=0;N<2;N++){let w=m?Ae.lerp(ho[N],$o[N],k):ho[N],E=v-w;r+=d*(A(E/(.017+c))+.45*A((E-.048)/(.014+c))),r+=.39*u*(A((E+.035)/(.012+c))+A((E-.017)/(.013+c))),T+=(.052*u+.022*l*l)*A(E/.044)}let y=A((a-.245)/.107),p=A((a-.56)/.089);r+=.8*d*A((v-.121)/(.019+c))*(m?1-k:1),T+=d*(.051*A((a-.861)/.083)+.025*A((a-.29)/.093)),T+=k*(d*((m?.074:.025)*y+.048*p)-l*l*(m?.012:.033)*y);let V=m?-l:l*(e+.3)<0?tt(l):tt(l)*(1-O(.7,1.38,tt(e+.3)));if(x+=O(.03,.14,a)*(1-O(.15,.58,a))*O(.1,.83,V),u&&a>.735){let N=((l/(m?.63:.564))**4+((a-.867+.009*l*l)/.087)**4)**.25;T+=u*.033*(1-O(.82,1.05,N)),r+=u*.72*A((N-1.07)/.129)}}return[T-b*r,Math.min(1,x+.68*r)]}function tr(e,t){let i=Gt(Gt(Ko(e)));t||(i=Gt(i));let{points:a,faces:l}=i,h=a.length/6,m=new Je,s=new Float32Array(h*3),T=new Uint8Array(h*2),r=new Uint16Array(l.length*1.5);for(let u=0,v=0;u<l.length;u+=4){let k=l[u],c=l[u+1],y=l[u+2],p=l[u+3];r[v++]=k,r[v++]=c,r[v++]=y,r[v++]=y,r[v++]=p,r[v++]=k}for(let u=0;u<h;u++)for(let v=0;v<3;v++)s[3*u+v]=a[6*u+v];m.setIndex(new ft(r,1)),m.setAttribute("position",new ft(s,3)),m.computeVertexNormals();let x=m.attributes.normal.array,b=0;for(let u=0;u<h;u++){let v=3*u,k=s[v],c=s[v+1],y=s[v+2],p=a[2*v+3],V=tt(p),[N,w]=er(k,c,y,V,a[2*v+4],a[2*v+5],p<0,t),E=Ee(4*k+3*c+Ee(8*y))*Ee(5*y-4*c)+.52*et(11*k+9*c)*Ee(12*y+3*k),P=O(5.12,5.44,c)*(1-O(.025,.128,V)),B=(N+.012*E+.004*Ee(27*k+11*y)*et(21*c-7*y))*O(.06,.4,c)*(1-P),z=e?1:.735,q=(e?1:.53)*(.241*O(0,3.46,c)-.65*O(3.37,6.69,c));s[v]=(e?-1:1)*z*(y+B*x[v+2]-.22*O(3.22,6.3,c)),s[v+1]=c+B*x[v+1]-(e?0:1.26*O(0,3.67,c)),s[v+2]=z*(k+B*x[v]+q),b=Math.max(b,s[v+1]);let L=P*O(5.42,5.9,c)*O(-.28,.62,et((k+.29)*6.48))*(1-O(1.5,1.92,tt(k+.29))),H=Math.min(1,w+.67*L+.78*(1-O(0,.165,c)));T[u*2]=Math.round(255*H),T[u*2+1]=Math.round(255*(1-H)*O(.009,.114,N+.023*E+.037*O(.78,.925,V)))}if(!e)for(let u=0;u<r.length;u+=3){let v=r[u];r[u]=r[u+1],r[u+1]=v}let d=(e?8.5:5.5)/b;for(let u=1;u<s.length;u+=3)s[u]*=d;return m.setAttribute("castSurface",new ft(T,2,!0)),m.computeVertexNormals(),m}function or({sun:e=Et(.876,.065,.477),clock:t=new nt(0),solarRGB:i=new nt(new Ie(1,.48,.19))}){let a=new Uint8Array(32768),l=713;for(let s=0;s<a.length;s++)l=Math.imul(l,1664525)+1013904223>>>0,a[s]=l>>>24;let h=new jt(a,32,32,32);h.format=xt,h.wrapS=h.wrapT=h.wrapR=ht,h.magFilter=dt,h.minFilter=ut,h.generateMipmaps=!0,h.needsUpdate=!0;let m=new he({metalness:.74,roughness:.39});return m.onBeforeCompile=s=>{s.uniforms.castNoise=new nt(h),s.uniforms.castSun=new nt(e),s.uniforms.castTime=t,s.uniforms.castTint=i;let T=`varying vec4 castPos; varying vec4 castWear;
`;s.vertexShader=lt+`uniform float castTime; attribute vec2 castSurface;
`+T+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
       castPos=vec4(position,1.-step(0.,modelMatrix[3].y));
       castPos.y+=modelMatrix[3].y;
       castWear=vec4(castSurface,normal.y,0.);
       // The foamy waterline and bronze share the exact spectral phases.
       // Skip the two wave samples entirely above the splash zone.
       if(castPos.y < -1.1){
         vec2 p=(modelMatrix*vec4(position,1.)).xz;
         castWear.w=max(breakers(p,castTime),breakers(p,castTime-.86)-.057);
       }`),s.fragmentShader=T+`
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
        #include <opaque_fragment>`)},m.addEventListener("dispose",()=>h.dispose()),m}function go(e,t,i={}){let a=or(i);function l(h,m,s,T,r){let x=new Pe(tr(h,t),a);return x.name=h?"Homigot • Sea right hand":"Homigot • Land left hand",x.castShadow=x.receiveShadow=!0,x.position.set(m,s,T),x.rotation.y=r,e.add(x),x}return l(!1,0,.72,0,-.21),l(!0,120.77,-3.04,1.79,-.275)}function rr(e,t){let i=e.geometry,{position:a,normal:l,castSurface:h}=i.attributes,m=i.index.array,s=new Float32Array(a.count),T=new Float32Array(a.count);for(let r=0;r<m.length;r++){let x=m[r],b=m[r%3===2?r-2:r+1],d=a.getX(x)-a.getX(b),u=a.getY(x)-a.getY(b),v=a.getZ(x)-a.getZ(b);s[x]+=d*l.getX(x)+u*l.getY(x)+v*l.getZ(x),T[x]+=d*d+u*u+v*v}for(let r=0;r<a.count;r++){let x=a.getX(r),b=a.getY(r),d=a.getZ(r),u=Math.tanh(.69*s[r]/(1e-4+T[r])),v=Math.sin(13*x+9*d+1.3*b+Math.sin(6*d-b)),k=Math.max(0,-u),c=Math.max(0,u);h.setXY(r,Math.min(1,h.getX(r)+.38*k),Math.min(1,h.getY(r)+c*(.34+.12*v)));let y=(t?.009:.013)*u*(1+.26*v)*Ae.smoothstep(b,.16,1)*(1-Ae.smoothstep(b,5,5.5));a.setXYZ(r,x+y*l.getX(r),b+y*l.getY(r),d+y*l.getZ(r))}i.computeVertexNormals()}function nr(e,t){let{position:i,normal:a}=e.geometry.attributes,l=[],h=new oe(0,1,0),m=new oe,s=new He,T=new Jt([[1,-.64],[.89,.29],[.58,.74],[.32,.59],[.24,.02]].map(u=>new Ot(...u)),t?5:7),r=[],x=new Ie;for(let u=0;u<T.attributes.position.count;u++)x.setHex([5457977,12167820,15590861,9863780,3551013][u%5]).toArray(r,3*u);T.setAttribute("color",new De(r,3));for(let u=0;u<i.count;u++){let v=i.getY(u),k=i.getX(u),c=i.getZ(u);v<.28||v>.97+.18*Math.sin(5*k+2*c)||Math.sin(11*k-6*c+3*v)<-.18||l.push(u)}let b=Math.min(t?44:122,l.length),d=new je(T,new he({vertexColors:!0,roughness:.57}),b);for(let u=0;u<b;u++){let v=l[Math.floor(u*l.length/b)];s.position.fromBufferAttribute(i,v),m.fromBufferAttribute(a,v),s.quaternion.setFromUnitVectors(h,m),s.scale.setScalar(.044+.025*Math.sin(17*v)),s.updateMatrix(),d.setMatrixAt(u,s.matrix)}d.name="상생의 손 · 조간대 따개비",d.receiveShadow=!0,e.add(d)}function Mo(e){let{root:t,low:i,light:a,grid:l,random:h,stone:m}=e,s=new Oe,T=-Ge;t.add(s),s.position.set(-78.8,-.73,-T);let r=go(s,i,a);for(let y of s.children)y!==r&&(y.position.y-=s.position.y),rr(y,i);lo(r,i),po(s.getObjectByName("Homigot • Land left hand").material),nr(r,i);let x=m(16777215,1.17);x.roughness=.76,x.normalScale.set(.52,.52),x.onBeforeCompile=y=>{y.fragmentShader=y.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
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
   roughnessFactor=clamp(roughnessFactor+.07*worn,.16,1.);`)};let b=new je(new Qe(1.569,.26,1.035),x,768),d=new mt,u=new Ie;for(let y=0;y<16;y++)for(let p=0;p<48;p++){let V=y*48+p;b.setMatrixAt(V,d.makeTranslation(4.2-y*1.58-p%2*.42,-.13-h()*.003,(p-23.5)*1.045)),b.setColorAt(V,u.setHex(9144194).multiplyScalar(.77+h()*.23))}b.material.vertexColors=!1,b.receiveShadow=!0,t.add(b);let v=(y,p)=>{let V=4.2-24.8*Ae.smoothstep(Math.abs(p),24,35);return-.029+Math.max(-6,Math.min(0,V-y)*.97)+Math.min(3,Math.pow(Math.max(0,-y-277)*.019,2))};l(-300,12,-140,140,i?76:144,60,v,()=>9670275,m(16777215,.63)).receiveShadow=!0,no(e,T),ro(e,T);let k=mo(e,co(e,T)),c=oo();return{...k,height:eo,nav:to,trail:c,offset:-3,photo:{...it[1],fov:42,title:"상생의 손 · 손바닥과 수평선"},dispose(){c.dispose(),k.dispose?.()}}}worldResult=Mo(worldContext);worldResult.schedule={dawn:1798754905332,rise:1798756345332,contact:1798756345332,full:1798756554687,end:1798757068479};
return worldResult}
