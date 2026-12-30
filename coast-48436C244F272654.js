/*homigot*/export function build(worldContext){let worldResult;
var ye=B("BoxGeometry");var Ue=B("BufferAttribute"),Re=B("BufferGeometry");var Ze=B("CanvasTexture");var Pe=B("CatmullRomCurve3");var ie=B("Color");var Ie=B("CylinderGeometry");var Je=B("Data3DTexture");var We=B("DataTexture");var he=B("Float32BufferAttribute");var Ge=B("Group");var qe=B("IcosahedronGeometry");var Se=B("InstancedMesh");var Qe=B("LatheGeometry");var we=B("LinearFilter");var Ee=B("LinearMipmapLinearFilter");var me=B("MathUtils");var Oe=B("Matrix4");var xe=B("Mesh");var H=B("MeshStandardMaterial");var ve=B("Object3D");var Ae=B("PlaneGeometry");var ke=B("RedFormat");var De=B("RepeatWrapping");var He=B("SRGBColorSpace");var Ye=B("ShaderMaterial");var Ve=B("Uniform");var Xe=B("Vector2"),re=B("Vector3"),Ke=B("Vector4");function B(o){return worldContext.T[o]}function $e({root:o,low:i},g){let f=[],p=new ve,S=new ie;function M(s,r,c,b,a,t,m,F){p.position.set(s-78.8,r,c-g),p.scale.set(b,a,t),p.rotation.y=-m,p.updateMatrix(),f.push([p.matrix.clone(),F])}let h=9012865,R=7823435,e=3620160;function l(s,r,c,b,a){let t=Math.atan2(b-r,c-s),m=Math.cos(t),F=Math.sin(t),v=Math.hypot(c-s,b-r);function C(V,E,A,w,_,L,j){M(s+V*m-A*F,E,r+V*F+A*m,w,_,L,t,j)}C(v/2,-.16,0,v,.37,a,R);for(let V of[-1,1]){let E=V*(a/2-.12),A=Math.ceil(v/(i?2.9:1.7));C(v/2,-.36,E,v,.23,.18,e);for(let w of i?[1.14]:[.39,.72,1.14])C(v/2,w,E,v,.062,.065,h);for(let w=0;w<=A;w++)C(w*v/A,.57,E,.09,1.15,.09,e);for(let w=2;w<v;w+=6.2)C(w,-2.55,.76*E,.51,4.55,.51,6512987),C(w,-3.29,.76*E,.53,1.09,.53,e)}}l(58,-77,104,-77,4.7),l(104,-77,142,-77,3.2),l(149.8,-75.1,165,-67.46,3.2);for(let[s,r,c]of[[146,-77,4.35],[170.5,-64.7,6.5]]){let b=i?16:32,a=new xe(new Ie(c,c,.52,b),new H({color:R}));a.position.set(s-78.8,-.24,r-g),o.add(a);for(let t=0;t<b;t++){let m=2*Math.PI*t/b,F=s+c*Math.cos(m),v=r+c*Math.sin(m);t%(b/4)===0&&M(s+.65*c*Math.cos(m),-2.5,r+.65*c*Math.sin(m),.85,4.5,.85,m,e),!(Math.cos(m-(c>5?3.61:Math.PI))>.91||c<5&&Math.cos(m-.47)>.88)&&(M(F,.56,v,.1,1.1,.1,m,e),M(F,1.14,v,.07,.07,2*Math.PI*c/b+.06,m,h))}}let x=new Se(new ye,new H({roughness:.59}),f.length);f.forEach(([s,r],c)=>{x.setMatrixAt(c,s),x.setColorAt(c,S.setHex(r))}),x.receiveShadow=!0,x.material.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
    vec3 atPier=cameraPosition-vViewPosition*mat3(viewMatrix);
    float splash=1.-smoothstep(-3.5,-2.64,atPier.y+.079*sin(dot(atPier.xz,vec2(9.,16.))));
    diffuseColor.rgb*=mix(vec3(1.),vec3(.34,.45,.38),splash);
    roughnessFactor=mix(roughnessFactor,.23,splash);`)},x.name="북쪽 해상 전망 데크",o.add(x)}var{cos:de,sin:ce,PI:$}=Math,Be=2*$,P=15657697,K=3226174,J=11977155,Fe=4282725,Me=8551283;function et({root:o,low:i,stone:g},f){let p=new Ge;p.position.set(-78.8,0,-f),p.name="호미곶 해맞이광장",o.add(p);let S=645627492,M=()=>(S=Math.imul(S,1664525)+1013904223>>>0)/4294967296,h=new H({roughness:.77}),R=new H({vertexColors:!0,roughness:.61}),e=new H({color:16768941,emissive:16759396,emissiveIntensity:1.7}),l=new ye,x=new ve,s=new ie,r=[],c=[],b=[];function a(n,d,u,y,T,U,I,G,k=0,oe=0){x.position.set(d,u,y),x.scale.set(T,U,I),x.rotation.set(oe,k,0,"YXZ"),x.updateMatrix(),n.push([x.matrix.clone(),G])}let t=(...n)=>a(r,...n);function m(n,d,u=l,y=h){if(!d.length)return;let T=new Se(u,y,d.length);d.forEach(([U,I],G)=>{T.setMatrixAt(G,U),T.setColorAt(G,s.set(I))}),T.name=n,T.receiveShadow=!0,T.castShadow=y===h,p.add(T),d.length=0}let F=[],v=[],C=[],V=[];function E(n,d,u,y,T){let U=F.length/3;for(let I of[n,d,u,y])F.push(...I),C.push(I[0],I[2]),s.set(T).toArray(v,v.length);V.push(U,U+1,U+2,U,U+2,U+3)}function A(n,d=R){if(F.length){let u=new Re;for(let[T,U,I]of[["position",F,3],["color",v,3],["uv",C,2]])u.setAttribute(T,new he(U,I)),U.length=0;u.setIndex(V),V.length=0,u.computeVertexNormals();let y=new xe(u,d);y.name=n,y.receiveShadow=!0,y.castShadow=d===R,p.add(y)}m(n,r)}function w(n,d,u,y,T,U,I=1){let G=(k,oe,ue)=>[n+ce((k-.5)*Be/u)*ue/de($/u),oe,d+de((k-.5)*Be/u)*ue*I/de($/u)];for(let[k,oe,ue]of U){for(let fe=0;fe<u;fe++)E(G(fe,y,T),G(fe+1,y,T),G(fe+1,k,oe),G(fe,k,oe),ue);y=k,T=oe}}t(-80,-2.026,-12,277,4,272,6907743);for(let n of[-1,1]){let d=f+n*73;t(58.09,.09,d,.78,.22,96,Me);for(let u=0;u<32;u++)t(58.24,-1.85,d+u*3-46.5,.76,3.65,2.96,u%3?8486263:7499369)}let _=g(16777215,.83);_.normalScale.set(.39,.39),_.onBeforeCompile=n=>{n.fragmentShader=n.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
    float worn=texture2D(map,vMapUv*.115).g;
    float foot=1.-smoothstep(3.8,4.47,length(vMapUv/.83));
    diffuseColor.rgb*=vec3(1.12,1.033,.957)*(.91+.23*worn)*(1.-.47*foot);`)};let L=i?29:58,j=i?20:40;for(let n=0;n<L;n++)for(let d=0;d<j;d++){let u=58.5-92*(n+1)/L,y=-22+44*d/j,T=92/L-.021,U=44/j-.021,I=new ie(11708574).multiplyScalar(.79+.1*(1+ce(n*17.69+d*74.2)));E([u,-.01,y],[u,-.01,y+U],[u+T,-.01,y+U],[u+T,-.01,y],I)}for(let n of[-21,-19,-5,5,18,20])t(12.5,-.006,n,92,.02,.36,Me);for(let n=-2;n<5;n++)t(n*12,.002,0,.81,.014,44,13023400);for(let n of[8,8.38,12.5,13.3,18])w(0,0,i?64:112,.016,n+(n===13.3?.68:.18),[[.016,n,10977121]]);A("화강석 띠와 동심원",_);let X=new xe(new Ie(3.4,3.86,.74,42),new H({color:6510154,roughness:.69}));X.name="육지 상생의 손 · 받침",X.position.y=.37,X.castShadow=X.receiveShadow=!0,p.add(X);let ne=n=>3.62-.073*n,ae=[[.26,3.86,Me],[.69,ne(.69),P]];for(let n=3.75;n<18;n+=3.14)ae.push([n,ne(n),P],[n+.08,ne(n)+.08,J],[n+.25,ne(n+.25),P]);w(41,-63,8,-.02,3.86,[...ae,[19.15,2.23,P],[19.43,2.94,P],[19.75,2.94,P],[19.82,2.98,K],[19.82,1.98,J],[21.51,1.9,P],[21.78,2.39,P],[21.97,2.39,J],[21.97,1.64,P],[22.43,1.64,P],[22.57,1.7,K]]),w(41,-63,16,22.57,1.53,[[24.31,1.53,8494241],[24.47,1.86,K],[24.56,1.86,J],[25.13,1.12,4412249],[25.47,.32,K],[25.64,.27,K],[25.64,.055,J],[26.4,.022,K]]);for(let n=0;n<8;n++){let u=function(y,T,U,I,G,k,oe,ue=0){t(41+y*de(d)+U*ce(d),T,-63-y*ce(d)+U*de(d),I,G,k,oe,d,ue)},d=n*$/4;for(let[y,T]of[[19.82,2.86],[21.97,2.28]]){let U=2*T*Math.tan($/8),I=i?3:5;for(let G=0;G<I;G++)u(U*(G/I-.5),y+.49,T,.048,.98,.048,K);for(let G of[.43,.97])u(0,y+G,T,U,.052,.053,K)}for(let y of[-1,1])u(y*.56,18.95,2.45,.22,.85,.2,P,.71);if(!(n%2)){for(let y=0;y<6;y++){if(n%4&&y%2===0)continue;let T=!n&&!y,U=T?1.63:1.78+y*3.14,I=T?2.36:1.47,G=T?1.31:.79,k=ne(U);u(0,U,k,G+.25,I+.24,.13,12763065,-.073),u(0,U,k+.074,G,I,.04,2637385,-.073),u(0,U-I/2,k+I*.037,G+.39,.13,.33,P),i||u(0,U+.22,k+.1,G,.07,.07,J)}u(0,20.68,1.96,.67,1.38,.1,Fe)}}for(let n=0;n<16;n++){let d=n*$/8;t(41+1.57*ce(d),23.44,-63+1.57*de(d),.07,1.8,.08,K,d),a(c,41+1.56*ce(d+$/16),23.45,-63+1.56*de(d+$/16),.53,.96,.09,P,d+$/16)}A("호미곶등대 · 26.4 m");let se=-165,ee=-11.5;t(se-14,9.43,ee,28,18.9,38,J);for(let n=0;n<4;n++){let d=n*4.72,u=32+n*.4;w(se,ee,i?20:36,d,31,[[d+3.22,31,Fe],[d+3.32,u,K],[d+4.01,u+.1,P],[d+4.13,u+.1,Me],[d+4.72,u+.22,J],[d+4.72,n===3?0:31,P]],.72)}for(let n=-10;n<=10;n++)t(se+31.03*de(n*$/21),9.44,ee+22.35*ce(n*$/21),.29,18.88,.29,J);w(se+9,ee,24,18.88,11.7,[[20.12,11.7,J],[20.12,10.86,K],[23.63,10.86,Fe],[24.24,12.44,P],[25.77,3.75,J],[25.77,0,J]]),t(-131.1,4.16,ee,5.6,.54,17,J),t(-131,8.6,ee,1.3,1.87,18,P);for(let n of[-1,1])t(-130,1.94,ee+n*7,.46,3.92,.46,J);A("새천년기념관");function Q(n,d,u,y,T,U,I){let G=d+U*y/2;t(n,T/2-.02,d,u,T,y,I),t(n,T+.16,d,u+.6,.36,y+.68,P);for(let k=0;k<Math.floor(T/4);k++)t(n,2.46+k*4,G,u-.8,2.26,.17,Fe);for(let k=0;k<=u;k+=i?4:2)t(n-u/2+k,T/2,G,.17,T,.42,J);t(n,3.84,G,u+.5,.26,1.45,I),t(n+u*.26,T+.8,d,4,1.4,2.7,Me)}Q(-60,-125,112,27,9.2,1,P),Q(-98,-99,36,25,11.7,1,J),Q(-23,-101,38,21,7.3,1,P),w(-60,-100,24,-.02,11.45,[[.45,11.45,Me],[6.15,11.38,Fe],[8.26,12.28,P],[8.26,8.1,J],[10.2,8.1,Fe],[11.4,2.65,J],[11.4,0,J]]);for(let n=0;n<24;n++)t(-60+11.5*ce(n*$/12),3,-100+11.5*de(n*$/12),.17,6.3,.22,J,n*$/12);Q(22,-96,24,16,5.89,1,15260353),A("국립등대박물관 · 관사");for(let n=0;n<12;n++){let d=39-14*n,u=71+M()*7,y=4.6+Math.floor(M()*3)*3.9;Q(d,u,13.6,15,y,-1,[12696496,9202008,15064262,10066324][n%4]),t(d,3.53,u-8.4,13.4,.38,2.1,n%3?4677217:9915960,0,-.24)}if(A("광장 남쪽 상가"),typeof document<"u"){let n=document.createElement("canvas");n.width=1024,n.height=256;let d=n.getContext("2d");if(d){d.fillStyle="#202c32",d.textAlign="center",d.textBaseline="middle",d.font="bold 112px sans-serif",d.fillText("새천년기념관",512,64),d.fillText("국립등대박물관",512,192);let u=new Ze(n);u.colorSpace=He;let y=new H({map:u,alphaTest:.4});for(let T of[0,1]){let U=new Ae(T?13:17,T?1.5:1.8),I=U.attributes.uv;for(let k=0;k<4;k++)I.setY(k,(I.getY(k)+1-T)/2);let G=new xe(U,y);T?G.position.set(-60,7.17,-87.15):(G.position.set(-130.31,8.6,ee),G.rotation.y=$/2),G.userData.noHorizon=!0,p.add(G)}}}for(let n of[-1,1])for(let d=0;d<8;d++){let u=54-16*d,y=n*24;t(u,.21,y,.29,.46,.29,Me),t(u,2.32,y,.105,4.3,.105,K),t(u,4.42,y-n*.37,.31,.12,.97,K),a(c,u,4.34,y-n*.63,.26,.07,.47,P);for(let T of[-1,1])t(u-4+T*.87,.228,y,.09,.48,.62,K),t(u-4+T*.87,.66,y+n*.28,.07,.6,.068,K,0,n*.16);for(let T=0;T<5;T++)t(u-4,.49,y+(T-2)*.12,2.38,.066,.1,8934451);for(let T=0;T<3;T++)t(u-4,.65+T*.125,y+n*(.32+T*.02),2.38,.103,.054,9987646,0,n*.16);t(u-8,.11,y+n*6,14,.26,6,Me),t(u-8,.24,y+n*6,13.62,.09,5.6,6314820)}m("해맞이광장 · 벤치와 가로등",r),m("등롱과 유도등",c,l,e);let le=new qe(1,0),Z=le.attributes.position,z=[];for(let n=0;n<Z.count;n++){let d=Z.getX(n),u=Z.getY(n),y=Z.getZ(n),T=1+.23*ce(31*d+13*u+53*y);Z.setXYZ(n,T*d,T*u+.23*d+.17*ce(22*y+7*d),y*T),s.setScalar(.66+.32*u).toArray(z,3*n)}le.setAttribute("color",new he(z,3)),le.computeVertexNormals();let O=new H({vertexColors:!0,roughness:1});function te(n,d,u,y,T,U,I){let G=new re(y-n,T-d,U-u);x.position.set((n+y)/2,(d+T)/2,(u+U)/2),x.scale.set(I,G.length()+I*.4,I),x.quaternion.setFromUnitVectors(new re(0,1,0),G.normalize()),x.updateMatrix(),r.push([x.matrix.clone(),5653046])}function q(n,d,u){let y=Math.abs(d)===30,T=(M()-.82)*u*.32;te(n,-.08,d,n+T,u*.54,d,u*.053),te(n+T,u*.54,d,n+T*.85,u,d+.16,u*.032);let U=M()*Be;for(let I=0;I<7;I++){let G=U+I*2.4,k=u*(.34-.04*I),oe=u*(.58+.067*I),ue=n+T+k*de(G),fe=d+k*ce(G);(i||!y)&&I%3===1||(te(n+T,oe-.16*u,d,ue,oe,fe,.094),a(b,ue,oe,fe,u*.27,u*.105,u*.21,I%2?4609089:3623740,G,.13),!i&&y&&a(b,ue+.6*de(G),oe+.38,fe+.62*ce(G),u*.18,u*.09,u*.14,5661509,G+.5))}}for(let n of[-1,1]){for(let d=0;d<8;d++){let u=46-16*d,y=n*30;(n>0||d!==0)&&q(u,y,4.2+M()*2.8);for(let T=0;T<15;T++)a(b,u-5.6+T*.8,.49,y+M()*3-1.5,1,.32+M()*.48,.94,T%2?7959625:5660732,M()*Be)}for(let d=0;d<24;d++)q(28-d*6.1,n*(44+M()*11),4+M()*5);for(let d=0;d<12;d++)q(-129-M()*25,n*(41+d*6),6+M()*5);m("해송 · 줄기",r),m("해송과 사철나무",b,le,O)}}var ge=-3.43,{sin:W,cos:Y,abs:tt,min:ft,max:xt}=Math,ot=[5854808,6577752,5460820,5328457,6510932,5591892],rt=[7760219,8879728,4802374,6184027,5131077,6837066,10064257];function Le(){let o=[],i=[],g=[],f=[],p=new ie;function S(e,l,x,s,r=1){let c=o.length/3;return o.push(e,l,x),i.push(e+.57*l,x-.78*l),p.setHex(s).multiplyScalar(r).toArray(g,c*3),c}function M(e,l){for(let x=0;x<e.length;x++){let s=(x+1)%e.length;f.push(e[x],l[x],e[s],e[s],l[x],l[s])}}function h(e,l){for(let x=0;x<e.length;x++)f.push(e[x],l,e[(x+1)%e.length])}function R(e,l,x,s){let r=new Re;r.setAttribute("position",new he(o,3)),r.setAttribute("uv",new he(i,2)),r.setAttribute("color",new he(g,3)),r.setIndex(f),r.computeVertexNormals(),r.computeBoundingSphere();let c=new xe(r,l);c.name="호미곶 · "+x,c.castShadow=s,c.receiveShadow=!0,e.add(c)}return{point:S,strip:M,fan:h,mount:R,tri:f,p:o}}var ht=[[[0,1.08,.43],[.82,.85,.94]],[[0,1.08,.42],[.71,.98,.79],[.96,.73,1.07]],[[0,1.09,.44],[.54,.87,.46],[.65,.99,.93],[.87,.93,.88],[1,.74,1.11]],[[0,1.11,.4],[.42,1.03,.78],[.51,.88,.34],[.57,.98,.84],[.83,.94,.91],[1,.76,1.12]]],gt=[[[1,-.42],[.56,.94],[-.68,.82],[-1,-.27],[-.22,-1]],[[1,-.26],[.73,.78],[-.25,1],[-1,.49],[-.83,-.75],[.32,-1]],[[1,-.41],[.83,.72],[.21,1],[-.79,.83],[-1,.23],[-.9,-.51],[-.26,-1],[.67,-.84]],[[1,-.37],[.91,.48],[.67,.86],[.16,.78],[-.15,1],[-.8,.82],[-1,.19],[-.8,-.79],[-.22,-1],[.69,-.81]]];function nt({root:o,low:i,stone:g},f){let p=g(16777215,.86);p.roughness=.91,p.normalScale.set(.82,.82),p.onBeforeCompile=a=>{a.fragmentShader=a.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
    vec3 rockPoint=cameraPosition-vViewPosition*mat3(viewMatrix);
    float shelf=dot(rockPoint,vec3(.17,1.,-.071));
    float fracture=texture2D(map,vec2(.18*rockPoint.z+.09*rockPoint.x,.64*shelf)).g;
    float iron=smoothstep(.31,.57,fracture+.06*sin(5.7*shelf+.65*rockPoint.x));
    diffuseColor.rgb*=mix(vec3(.84,.91,.97),vec3(1.27,1.13,.97),iron);`)};let S=Le(),M=Le(),h=Le(),R=Le(),e=[p],l=e.reefs=[],x=a=>a<0?S:M;function s(a,t,m,F,v,C,V,E,A,w=0,_=""){let L=t*3.71+m*1.91+F,j=Y(E),X=W(E),ne=ot[Math.floor(tt(L)*7)%ot.length],ae=ft(V,F,v),se=.13*W(L),ee=.12*Y(2*L),Q=gt[A].map(([z,O],te)=>{let q=L+4.38*te,n=1+.117*W(q)+.053*Y(2.7*q),d=F*n*(z+se*O),u=v*n*O;return[d*j-u*X,u*j+d*X,W(2.3*q),Y(1.7*q)]});function le(z,O){return C-w*z+ae*ee*O/v}let Z;for(let[z,O,te]of ht[A]){let q=Q.map(([n,d,u,y])=>{let T=O+y*.055*W(8*z+L)-xt(0,u)*.16*z**4,U=n*T+se*F*z,I=d*T,G=le(U,I)-V*(1-z)+ae*(.073*u+.042*y*Y(7*z));return a.point(t+U,G,m+I,ne,te*(1+.14*y))});Z&&a.strip(Z,q),Z=q}if(_==="pool"){let z=C-.195*ae,O=[],te=[],q=[];for(let[n,d,u,y]of Q){let T=.39+.083*y,U=n*T-.11*F,I=d*T+.08*v;O.push(a.point(t+U,le(U,I)+.036*u*ae,m+I,7695449));let G=t+.87*U,k=m+.89*I;te.push(a.point(G,z,k,3750446,.65)),q.push(R.point(G,z,k,3691861,.81+.15*u))}a.strip(Z,O),a.strip(O,te),R.fan(q,R.point(t-.09*F,z,m+.05*v,5799040))}else if(A>=2){let z=Z.length,O=z/2,te=.09*F*W(L),q=.1*v*Y(L),n=le(te,q),d=.038*ae,u=a.point(t+te,n-2*d,m+q,3157033,.53);for(let y of[1,-1]){let T=a.point(t+te-X*y*d,n+y*d*.45,m+q+j*y*d,ne,1.08),U=y>0?0:O;for(let I=U;I<U+O;I++)a.tri.push(Z[I],T,Z[(I+1)%z]);a.tri.push(Z[U],u,T,T,u,Z[(U+O)%z]),_==="gravel"&&y===(se>0?1:-1)&&r(a,Z.slice(U,U+4),T,L)}}else a.fan(Z,a.point(t,C+.042*ae,m,ne,1.08))}function r(a,t,m,F){let{p:v}=a;for(let C=0;C<(i?5:12);C++){let V=F+2.4*C,E=.24+.51*(C%4)/3+.06*W(V),A=.5+.42*Y(V),w=Math.floor(C/4),_=(.095+.042*W(3.7*V))*(1-.19*w),L=Q=>(1-E)*v[3*m+Q]+E*((1-A)*v[3*t[w]+Q]+A*v[3*t[w+1]+Q]),j=L(0),X=L(1),ne=L(2),ae=[],se=[],ee=rt[(C+Math.floor(tt(F)))%rt.length];for(let Q=0;Q<5;Q++){let le=V+Q*1.257,Z=.79*_*Y(le),z=1.13*_*W(le);ae.push(a.point(j+Z,X-.42*Z-.28*_,ne+z,ee,.44)),i||se.push(a.point(j+.66*Z,X-.28*Z+.38*_,ne+.66*z,ee,.96))}i||a.strip(ae,se),a.fan(i?ae:se,a.point(j+.09*_,X+.66*_,ne,ee,1.06))}}let c=i?2:3;for(let a=-12;a<=12;a++){let t=1.98*a+.32*W(a*1.48),m=x(t),F=W(2.12*a+.4),v=5.32+.27*F,C=-.02-.97*(v-4.2),V=.31*W(a*.79)-.17;s(m,v,t,.86+.16*Y(a),1.36+.28*F,C+.43+.13*F,1.57,V,i?1:2,.63),s(m,v+1.23,t+.49,1.12+.24*F,1.45-.32*F,C-.49+.19*Y(a),2.45,V+.17,c,.42,"gravel"),(!i||a%2===0)&&s(m,v+.74,t-.75,.53,.73,C-.01,1.49,V-.36,1,.52)}for(let[a,t,m,F,v]of[[-24,8.9,1.6,1.1],[-20,8.1,1.47,.64,1],[-16.6,9,1.8,1.03],[-12.4,8.2,1.34,.75],[-9.2,8.7,1.58,.86,1],[-6.8,9.6,1.22,.48],[-2.5,8.16,1.75,1.23],[.3,9.32,1.56,.69,1],[3.6,8.5,1.23,.62],[6.1,8.6,1.49,1.04],[10.4,9.18,1.81,.81,1],[13,8.2,1.53,.89],[16.7,8.94,1.25,.58],[19.7,8.45,1.63,1.09,1],[23.2,9.21,1.72,.81]]){let C=x(a),V=.35*W(a)-.32;s(C,t,a,m,.94*m,ge+F,F+.91,V,c,v?0:.18,v?"pool":""),s(C,t+.66*m,a+.96*m,.67*m,.56*m,ge+.46*F,1.34,V+.22,1,.12),s(C,t+m,a-.58*m,.54*m,.74*m,ge+.34*F,1.18,V-.12,i?0:1,.09),i||s(C,t+1.31*m,a-.92*m,.48,.41,ge+.16,.86,V+.57,0)}for(let a of[-1,1])for(let t=0;t<14;t++){let m=a*(27+4.9*t),F=6.84+1.85*W(.87*t+a),v=Y(t*2.46);s(x(m),F,m,2.16+.46*v,3.48,ge+1.23+.65*v,3.21,.34*v,i?0:1,.16),s(x(m),F+2.61,m+1.61,1.92,2.25+.65*v,ge+.57-.26*v,1.92,-.58,0,.19)}let b=1.79-f;for(let[a,t,m,F,v]of[[41.97,b,2.63,3.21,.23],[16.2,-19,2.51,1.89,.91],[13.45,-7.63,1.56,2.38,.64],[20.3,-4.61,1.83,1.17,.39],[14.26,1.48,2.06,1.43,.72],[11.86,8.52,1.25,1.56,.36],[17.32,14.24,2.39,1.84,.69],[13.58,21.1,1.62,2.85,.93],[25.6,24.12,2.17,1.26,.42]]){let C=l.length===0,V=.31*Y(t);l.push([a,t,m,F]),s(h,a,t,.82*m,.82*F,ge+v,v+.86,V,c,C?0:.09);let E=C?11:5;for(let A=0;A<E;A++){let w=V+A*2*Math.PI/E,_=.78+.12*Y(3*w),L=.35+.11*W(4*w+t),j=a+_*m*Y(w),X=t+_*F*W(w);s(h,j,X,L*m,(.63-L*.55)*F,ge+v*(.64+.38*W(3*w))+.06,.98+v,V+.23*W(w),i?0:1,.06),(!i||C)&&s(h,a+1.17*m*Y(w),t+1.13*F*W(w),.17*m,.21*F,ge+.14+.084*Y(A),.78,w,0)}}return S.mount(o,p,"해식대 북쪽",!0),M.mount(o,p,"해식대 남쪽",!0),h.mount(o,p,"상생의 손과 여",!0),R.mount(o,new H({vertexColors:!0,roughness:.13}),"조수 웅덩이",!1),e}var Mt=[[[-.09,6.38,-2.62],[-.61,6.97,-2.68],.39],[[.3,6.92,-1.56],[-.3,7.61,-1.59],.45],[[.59,7.14,-.36],[-.01,7.87,-.32],.47],[[.26,6.87,1.01],[-.33,7.47,1.16],.43],[[-.58,5.15,2.26],[-1.09,6.07,1.98],.54]],_e=o=>Math.exp(-o*o);function St(o,i){let{position:g,castSurface:f}=o.attributes,p=new re,S=new re,M=new re;for(let[h,R,e]of Mt){let l=new re(...h),x=new re(...R).sub(l),s=x.length();x.normalize(),M.set(0,0,1).cross(x).normalize().negate(),S.crossVectors(M,x);for(let r=0;r<g.count;r++){if(g.getY(r)<h[1]-.8||g.getY(r)>R[1]+.72)continue;p.fromBufferAttribute(g,r).sub(l);let c=p.dot(S)/e,b=p.dot(M)/e,a=1-me.smoothstep(c*c+b*b,1.21,1.96);if(!a)continue;let t=(p.dot(x)+.045*c+.055*c*c)/s;if(t<-.75||t>1.6)continue;let m=_e(t/.235)+.74*_e((t-1)/.2),F=_e((t-.49)/.29)+.62*_e((t+.42)/.25),v=a*(i?.8:1),C=me.smoothstep(b,.02,.84),V=v*e*c*(.083*m-.056*F),E=v*e*C*(.054*m-.018*F);p.fromBufferAttribute(g,r).addScaledVector(S,V).addScaledVector(M,E),g.setXYZ(r,p.x,p.y,p.z);let A=v*m*(.55*C+.45*Math.abs(c)),w=f.getX(r);f.setY(r,Math.min(1,f.getY(r)+.36*A*(1-w)))}}g.needsUpdate=f.needsUpdate=!0,o.computeVertexNormals(),o.boundingBox&&o.computeBoundingBox(),o.boundingSphere&&o.computeBoundingSphere()}function at(o,i){St(o.geometry,i);let g=o.material,f=o.material=g.clone(),p=g.onBeforeCompile;f.onBeforeCompile=(S,M)=>{p.call(g,S,M),S.vertexShader=S.vertexShader.replace("breakers(p,castTime-.86)-.057","max(breakers(p,castTime-.86)-.057,breakers(p,castTime-1.65)-.135)"),S.fragmentShader=S.fragmentShader.replace("float tarnish=",`
        vec3 flowPos=castPos.xyz*vec3(.32,.035,.32)+vec3(.071*bloom,.0,.043*runs);
        float trail=texture(castNoise,flowPos).r-.5;
        float runoff=smoothstep(.06,.38,trail+.43*runs+.21*grain)*(1.-.8*ledge);
        float tool=${i?"grain":"texture(castNoise,castPos.xyz*vec3(.45,2.3,.52)+.09*bloom).r-.5"};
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
        vec3 du=-dFdx(vViewPosition)`)},f.customProgramCacheKey=()=>`homigot-cast-${i?0:1}`}function st(o){let i=o.onBeforeCompile;o.onBeforeCompile=(g,f)=>{i(g,f),g.fragmentShader=g.fragmentShader.replace("vec3 coating=mix(alloy,oxide,tarnish);",`
   float shelter=smoothstep(.03,.43,bloom+.62*runs+.24*grain+.41*cavity);
   vec3 aged=mix(vec3(.154,.13,.07),vec3(.179,.196,.096),.56+.44*bloom);
   vec3 coating=mix(aged,oxide,shelter*.67);
   coating=mix(coating,alloy,.46*polish);`)},o.customProgramCacheKey=()=>"homigot-land-aged"}var Tt=`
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
`;function it({scene:o,renderer:i,root:g,camera:f}){let p,S,M;return{tick(){if(M||(p=o?.getObjectByName("Local atmosphere"),!p))return;S=p.material;let h="/* LOCAL_SKY_RADIANCE */";if(S.fragmentShader.split(h).length!==2)throw Error("호미곶 · 대기 셰이더 연결");M=new Ye({uniforms:S.uniforms,defines:S.defines,vertexShader:S.vertexShader,fragmentShader:S.fragmentShader.replace(h,Tt),side:S.side,depthWrite:!1}),p.material=M,i?.extensions?.has?.("KHR_parallel_shader_compile")&&i.compile(g,f,o)},dispose(){M&&(p.material===M&&(p.material=S),M.dispose(),M=null)}}}var Ne=`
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
`;var ct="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";/*! Open Water · https://github.com/Leonxlnx/open-water · technical reference only. No audio included.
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
*/function yt(){let o=atob(ct),i=new Uint8Array(o.length*2);for(let f=0;f<o.length;f++){let p=o.charCodeAt(f);i[2*f]=(p>>4)*17,i[2*f+1]=(p&15)*17}let g=new We(i,96,96,ke);return g.wrapS=g.wrapT=De,g.generateMipmaps=!0,g.minFilter=Ee,g.magFilter=we,g.needsUpdate=!0,g}function Rt(o){let i=o?.8:.5;function g(h,R){let e=[];for(let l=0;l<=Math.ceil((R-h)/i);l++)e.push(h+l*i);for(let l=i;e[e.length-1]<9400;l*=1.29)e.unshift(e[0]-l),e.push(e[e.length-1]+l);return e}let f=g(3,53),p=g(-30,30),S=new Ae(1,1,f.length-1,p.length-1),M=S.attributes.position;for(let h=0;h<p.length;h++)for(let R=0;R<f.length;R++)M.setXYZ(h*f.length+R,f[R],0,p[h]);return S.deleteAttribute("uv"),S.deleteAttribute("normal"),S.computeBoundingSphere(),S}var vt=`
 #include <common>
 #include <logdepthbuf_pars_vertex>
 ${Ne}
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
`,Ft=`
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
`,bt=`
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
`,Ct=`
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
`;function Vt(o,i){let g=o.onBeforeCompile,f=o.customProgramCacheKey();o.customProgramCacheKey=()=>f+":homigot-swash",o.onBeforeCompile=function(p,S){g.call(this,p,S),p.uniforms.surfTime=i,p.vertexShader=Ne+`uniform float surfTime;varying vec2 waterline;
`+p.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
   vec3 land=(modelMatrix*vec4(position,1.)).xyz;
   float now=breakers(land.xz,surfTime);
   float last=breakers(land.xz,surfTime-.86)-.057;
   last=max(last,breakers(land.xz,surfTime-1.65)-.135);
   waterline=land.y+3.43-vec2(now,max(now,last));`),p.fragmentShader=`varying vec2 waterline;
`+p.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
   float shell=texture2D(map,vMapUv*.42).g-.36;
   float wet=1.-smoothstep(.035,.47,waterline.y+.26*shell);
   float salts=1.-smoothstep(.22,1.3,waterline.x+.78*shell);
   diffuseColor.rgb*=mix(vec3(1.),vec3(.43,.57,.48),salts)*(1.-.39*wet);
   roughnessFactor=mix(roughnessFactor,.105+.073*abs(shell),wet);`)}}function pt(o,i){let{low:g,renderer:f,water:p}=o,S=g||!f?.extensions?.has?.("EXT_color_buffer_float"),M=p(-3.43,{color:999508,wave:.91,foam:!0}),h=M.material;M.geometry.dispose(),M.geometry=Rt(S),S&&(h.defines.SMALL=1),h.defines.REEFS=i.reefs.length,h.uniforms.membrane={value:yt()},h.uniforms.reef={value:i.reefs.map(c=>new Ke(...c))};for(let c of i)Vt(c,h.uniforms.seconds);h.vertexShader=vt;let R=h.fragmentShader,e=R.indexOf("#ifdef SURF"),l=R.indexOf("#endif",e),x="/* LOCAL_WATER_LIGHT */",s="/* LOCAL_DIRECT_LIGHT */";if(e<0||l<0||R.split(x).length!==2||R.split(s).length!==2)throw Error("호미곶 · 포말 셰이더 연결");let r=R.slice(0,R.indexOf(s)).replace(x,Ft);return h.fragmentShader=`varying vec2 white; uniform vec4 reef[REEFS]; uniform sampler2D membrane;
`+r+bt+Ct+R.slice(l+6),it(o)}var{sin:pe,cos:be,PI:lt,exp:Nt,abs:Ce}=Math,N=o=>Nt(-o*o),D=(o,i,g)=>me.smoothstep(g,o,i);function ze({points:o,faces:i}){let g=o.length/6,f=i.length/4,p=new Map,S=new Float32Array((g+3*f)*6),M=new Uint16Array(f*16),h=new Uint8Array(g),R=new Uint16Array(4),e=0;for(let l=0;l<f;l++){let x=g+l;for(let s=0;s<4;s++){let r=i[l*4+s],c=i[l*4+(s+1)%4],b=r<c?r*g+c:c*g+r,a=p.get(b);if(a===void 0){a=g+f+p.size,p.set(b,a);for(let t=0;t<6;t++)S[6*a+t]=(o[6*r+t]+o[6*c+t])*.25}R[s]=a,h[r]++;for(let t=0;t<6;t++)S[6*x+t]+=o[6*r+t]*.25}for(let s=0;s<4;s++){let r=i[l*4+s],c=i[l*4+(s+1)%4],b=R[s];M[e++]=r,M[e++]=b,M[e++]=x,M[e++]=R[(s+3)%4];for(let a=0;a<6;a++)S[6*b+a]+=S[6*x+a]*.25,S[6*r+a]+=o[6*c+a]+S[6*x+a]}}for(let l=0;l<g;l++){let x=h[l];for(let s=6*l;s<6*l+6;s++)S[s]=S[s]/(x*x)+o[s]*(1-2/x)}return{points:S,faces:M}}var Ut=[[0,0,0,1.49,1.14],[.12,0,0,1.48,1.13],[1.31,.07,.05,1.31,.98],[2.53,.12,.15,1.095,.786],[3.04,.11,.145,1.16,.748],[3.54,.08,.05,1.08,.665],[4.02,.02,-.15,1.42,.76],[4.58,-.08,-.37,1.7,.695],[5.14,-.2,-.57,1.875,.57],[5.61,-.26,-.685,1.96,.475],[5.91,-.29,-.655,1.985,.41]],It=[[[-1.81,5.55,-.1],[-2.21,6.46,.25],[-2.28,7.22,.89],[-2.29,7.68,1.45]],[[-.86,5.86,-.5],[-1.14,7.04,-.14],[-1.19,7.86,.55],[-1.03,8.34,1.29]],[[.17,5.98,-.66],[.04,7.29,-.41],[.09,8.12,.26],[.17,8.53,1.09]],[[1.2,5.88,-.4],[1.4,6.97,-.1],[1.58,7.7,.58],[1.63,8.08,1.32]],[[2.18,4.16,.09],[2.44,5.31,.73],[2.36,6.25,1.31],[1.975,6.97,1.88]]],Gt=[[.124,1.035],[.297,.885],[.422,1.055],[.553,.817],[.706,.956],[.804,.874],[.92,.79],[.978,.55]],wt=[.39,.449,.469,.433,.539],je=(o,i,g)=>new re(o,i,g);function Et(o){let i=[],g=[],f=[];function p(e,l,x,s=0,r=0,c=0){return i.push(e,l,x,s,r,c),i.length/6-1}function S(e,l,x=!1){for(let s=0;s<l.length;s++){if(x&&(s===8||s===9))continue;let r=(s+1)%l.length;g.push(e[s],e[r],l[r],l[s])}}function M(e,l,x=!1){for(let s=0;s<e.length;s+=2){let r=e[s],c=e[s+1],b=e[(s+2)%e.length];x?g.push(b,c,r,l):g.push(r,c,b,l)}}for(let[e,[l,x,s,r,c]]of Ut.entries()){let b=[],a=D(3,5.31,l),t=D(4.57,5.9,l);for(let m=0;m<20;m++){if(e===6&&m===9){b.push(null);continue}let F=(m-4)*lt/10,v=m<=8?m:m===9?8:m===19?0:18-m,C=(v-4)/4,V=m<=8?1:m>=10&&m<=18?-1:0,E=V&&Ce(C)===1?.83:1,A=x+r*((1-a)*pe(F)+a*C*(V?.975:1.03)),w=l+t*(-.295*C*C+.185*C+(v%2?.108:-.05)),_=c*((1-a)*be(F)+a*E*V),L=s+_+C*C*a*(.426-.181*C)+t*V*(v%2?.105:-.074);b.push(p(A,w,L))}e?S(f[e-1],b,e===6||e===7):M(b,p(0,0,0),!0),f.push(b)}let h=f.at(-1),R=[h[19]];for(let e=2;e<=6;e+=2){let l=h[e]*6,x=h[18-e]*6;R.push(p(i[l],i[l+1]-(e===2?.202:e===4?.148:.175),.42*i[l+2]+.58*i[x+2]))}R.push(h[9]);for(let[e,l]of It.entries()){let x=e*2,s=e===4,r=s?[f[7][8],f[6][8],f[5][8],f[5][9],f[5][10],f[6][10],f[7][10],f[7][9]]:[h[x],h[x+1],h[x+2],R[e+1],h[16-x],h[17-x],h[18-x],R[e]],c=new Pe(l.map(([a,t,m],F)=>je(a+(o?0:(e-1.55)*.028*F),t,m+(o?0:.036*F*F))));for(let[a,t]of Gt){let m=c.getPointAt(a),F=c.getTangentAt(a),v=je(1,0,0);s&&v.set(.65,-1+1.1*a,a*.87);let C=v.clone().cross(F).normalize();v.crossVectors(F,C);let V=[];for(let E=0;E<8;E++){let A=(E-1)*lt/4+(s?.285:.135*(e-1.7))*a,w=pe(A),_=be(A),L=wt[e]*t*(E%2?1.058:1.19),j=m.clone().addScaledVector(v,L*w).addScaledVector(C,L*_*(_>0?1.11:.94-.115*D(.73,.92,a))).addScaledVector(F,.049*_*D(.75,.985,a));V.push(p(j.x,j.y,j.z,s?-a:a,w,_))}S(r,V),r=V}let b=c.getPointAt(1).addScaledVector(c.getTangentAt(1),.045);M(r,p(b.x,b.y,b.z,s?-1.03:1.03,0,0))}return{points:i,faces:g}}var mt=[.421,.705],At=[.365,.687];function kt(o,i,g,f,p,S,M,h){let R=0,e=0,l=0,x=h?.035:.044;if(f<.12){let s=D(-.39,.23,g+.67*D(3.57,5.7,i)),r=1-s,c=N((i-3.3)/1.3),b=D(3.22,4.15,i)*(1-D(5.2,5.9,i)),a=.17+.455*(i-4.29)**2+.016*pe(9*i),t=N((o+.22)/.84)*N((i-4.86)/.68);R+=s*b*(.31*N((o-a-.55)/.68)+.203*N((o+1.16+.24*(i-4.3))/.485)-.137*t),R+=s*(.139*N((o-.56-1.08*(i-3.74))/.54)*N((i-4.14)/.67)-.087*N((o-1.42)/.335)*N((i-5.06)/.36)),l=s*(.42*t+.57*N((o-1.44)/.47)*N((i-5.24)/.6));let m=h?.085:.059;e+=s*b*(N((o-a+.05)/m)+.41*N((o-a+.173)/(.82*m)));let F=i-4.88-.325*o+.086*o*o+.026*pe(6*o);if(e+=s*N((o+.7)/1.08)*N((i-5.19+.069*o-.13*o*o)/m),e+=s*N((o-.1)/1.12)*(N(F/m)+.49*N((F-.14+.12*o)/(.84*m))),e+=s*N((o+.32)/.37)*N((o+.4-.21*(i-4.39)**2)/m)*N((i-4.3)/.64)*.53,e+=s*N(o/.85)*(N((i-3.49-.083*o*o-.081*o)/m)+.68*N((i-3.28+.074*o)/m)),s&&i>4.66){let C=o+.285,V=i-5.56+.083*C*C-.092*C;R+=s*N(V/.237)*(.082-.048*be(6.47*C))*D(4.66,5.18,i)}if(R+=c*(.096*s*N((o+.16-.105*(i-3))/.164)+.074*N((o-.41+.15*(i-3))/.136)),R+=.126*N((o+1.012)/.225)*N((i-3.115)/.215),R+=.096*N((o-1.14)/.24)*N((i-3.29)/.278),R+=s*.082*N((o+.694+.34*(i-3.5))/.247)*N((i-3.62)/.5),R+=s*N((i-1.89)/1.27)*(.066*N((o-.69+.14*i)/.222)+.052*N((o+.74-.172*i)/.115)),r>0){for(let V=0;V<4;V++){let E=o+.13-(V-1.65)*(.38+.226*(i-3.22));R+=r*(.067*N(E/.152)*N((i-4.54)/1.61)+.118*N(E/.31)*N((i-5.8+.043*o*o)/.24))}let C=o+.46-.123*pe(3*i)-.053*pe(6.2*i)-.19*(i-3);R+=r*(.047*N(C/.074)*N((i-3.16)/2.5)+.033*N((C+.64*(i-4.3))/.062)*N((i-4.88)/.61))}let v=1-D(0,.12,f);R*=v,e*=v,l*=v}if(f>.04){let s=D(.01,.71,S),r=D(.1,.62,-S),c=f+.034*p*p-.012*p+.004*pe(18*o),b=1-(M?D(2.04,2.32,o):D(1.84,2.13,-o)),a=h?.009*b:0;x=me.lerp(.049,x,b);for(let v=0;v<2;v++){let C=M?me.lerp(mt[v],At[v],b):mt[v],V=c-C;e+=s*(N(V/(.017+a))+.45*N((V-.048)/(.014+a))),e+=.39*r*(N((V+.035)/(.012+a))+N((V-.017)/(.013+a))),R+=(.052*r+.022*p*p)*N(V/.044)}let t=N((f-.245)/.107),m=N((f-.56)/.089);e+=.8*s*N((c-.121)/(.019+a))*(M?1-b:1),R+=s*(.051*N((f-.861)/.083)+.025*N((f-.29)/.093)),R+=b*(s*((M?.074:.025)*t+.048*m)-p*p*(M?.012:.033)*t);let F=M?-p:p*(o+.3)<0?Ce(p):Ce(p)*(1-D(.7,1.38,Ce(o+.3)));if(l+=D(.03,.14,f)*(1-D(.15,.58,f))*D(.1,.83,F),r&&f>.735){let v=((p/(M?.63:.564))**4+((f-.867+.009*p*p)/.087)**4)**.25;R+=r*.033*(1-D(.82,1.05,v)),e+=r*.72*N((v-1.07)/.129)}}return[R-x*e,Math.min(1,l+.68*e)]}function Dt(o,i){let g=ze(ze(Et(o)));i||(g=ze(g));let{points:f,faces:p}=g,S=f.length/6,M=new Re,h=new Float32Array(S*3),R=new Uint8Array(S*2),e=new Uint16Array(p.length*1.5);for(let r=0,c=0;r<p.length;r+=4){let b=p[r],a=p[r+1],t=p[r+2],m=p[r+3];e[c++]=b,e[c++]=a,e[c++]=t,e[c++]=t,e[c++]=m,e[c++]=b}for(let r=0;r<S;r++)for(let c=0;c<3;c++)h[3*r+c]=f[6*r+c];M.setIndex(new Ue(e,1)),M.setAttribute("position",new Ue(h,3)),M.computeVertexNormals();let l=M.attributes.normal.array,x=0;for(let r=0;r<S;r++){let c=3*r,b=h[c],a=h[c+1],t=h[c+2],m=f[2*c+3],F=Ce(m),[v,C]=kt(b,a,t,F,f[2*c+4],f[2*c+5],m<0,i),V=pe(4*b+3*a+pe(8*t))*pe(5*t-4*a)+.52*be(11*b+9*a)*pe(12*t+3*b),E=D(5.12,5.44,a)*(1-D(.025,.128,F)),A=(v+.012*V+.004*pe(27*b+11*t)*be(21*a-7*t))*D(.06,.4,a)*(1-E),w=o?1:.735,_=(o?1:.53)*(.241*D(0,3.46,a)-.65*D(3.37,6.69,a));h[c]=(o?-1:1)*w*(t+A*l[c+2]-.22*D(3.22,6.3,a)),h[c+1]=a+A*l[c+1]-(o?0:1.26*D(0,3.67,a)),h[c+2]=w*(b+A*l[c]+_),x=Math.max(x,h[c+1]);let L=E*D(5.42,5.9,a)*D(-.28,.62,be((b+.29)*6.48))*(1-D(1.5,1.92,Ce(b+.29))),j=Math.min(1,C+.67*L+.78*(1-D(0,.165,a)));R[r*2]=Math.round(255*j),R[r*2+1]=Math.round(255*(1-j)*D(.009,.114,v+.023*V+.037*D(.78,.925,F)))}if(!o)for(let r=0;r<e.length;r+=3){let c=e[r];e[r]=e[r+1],e[r+1]=c}let s=(o?8.5:5.5)/x;for(let r=1;r<h.length;r+=3)h[r]*=s;return M.setAttribute("castSurface",new Ue(R,2,!0)),M.computeVertexNormals(),M}function Bt({sun:o=je(.876,.065,.477),clock:i=new Ve(0),solarRGB:g=new Ve(new ie(1,.48,.19))}){let f=new Uint8Array(32768),p=713;for(let h=0;h<f.length;h++)p=Math.imul(p,1664525)+1013904223>>>0,f[h]=p>>>24;let S=new Je(f,32,32,32);S.format=ke,S.wrapS=S.wrapT=S.wrapR=De,S.magFilter=we,S.minFilter=Ee,S.generateMipmaps=!0,S.needsUpdate=!0;let M=new H({metalness:.74,roughness:.39});return M.onBeforeCompile=h=>{h.uniforms.castNoise=new Ve(S),h.uniforms.castSun=new Ve(o),h.uniforms.castTime=i,h.uniforms.castTint=g;let R=`varying vec4 castPos; varying vec4 castWear;
`;h.vertexShader=Ne+`uniform float castTime; attribute vec2 castSurface;
`+R+h.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
       castPos=vec4(position,1.-step(0.,modelMatrix[3].y));
       castPos.y+=modelMatrix[3].y;
       castWear=vec4(castSurface,normal.y,0.);
       // The foamy waterline and bronze share the exact spectral phases.
       // Skip the two wave samples entirely above the splash zone.
       if(castPos.y < -1.1){
         vec2 p=(modelMatrix*vec4(position,1.)).xz;
         castWear.w=max(breakers(p,castTime),breakers(p,castTime-.86)-.057);
       }`),h.fragmentShader=R+`
      uniform highp sampler3D castNoise;
      uniform vec3 castSun;
      uniform vec3 castTint;
    `+h.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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
        #include <opaque_fragment>`)},M.addEventListener("dispose",()=>S.dispose()),M}function dt(o,i,g={}){let f=Bt(g);function p(S,M,h,R,e){let l=new xe(Dt(S,i),f);return l.name=S?"Homigot • Sea right hand":"Homigot • Land left hand",l.castShadow=l.receiveShadow=!0,l.position.set(M,h,R),l.rotation.y=e,o.add(l),l}return p(!1,0,.72,0,-.21),p(!0,120.77,-3.04,1.79,-.275)}function Lt(o,i){let g=o.geometry,{position:f,normal:p,castSurface:S}=g.attributes,M=g.index.array,h=new Float32Array(f.count),R=new Float32Array(f.count);for(let e=0;e<M.length;e++){let l=M[e],x=M[e%3===2?e-2:e+1],s=f.getX(l)-f.getX(x),r=f.getY(l)-f.getY(x),c=f.getZ(l)-f.getZ(x);h[l]+=s*p.getX(l)+r*p.getY(l)+c*p.getZ(l),R[l]+=s*s+r*r+c*c}for(let e=0;e<f.count;e++){let l=f.getX(e),x=f.getY(e),s=f.getZ(e),r=Math.tanh(.69*h[e]/(1e-4+R[e])),c=Math.sin(13*l+9*s+1.3*x+Math.sin(6*s-x)),b=Math.max(0,-r),a=Math.max(0,r);S.setXY(e,Math.min(1,S.getX(e)+.38*b),Math.min(1,S.getY(e)+a*(.34+.12*c)));let t=(i?.009:.013)*r*(1+.26*c)*me.smoothstep(x,.16,1)*(1-me.smoothstep(x,5,5.5));f.setXYZ(e,l+t*p.getX(e),x+t*p.getY(e),s+t*p.getZ(e))}g.computeVertexNormals()}function _t(o,i){let{position:g,normal:f}=o.geometry.attributes,p=[],S=new re(0,1,0),M=new re,h=new ve,R=new Qe([[1,-.64],[.89,.29],[.58,.74],[.32,.59],[.24,.02]].map(r=>new Xe(...r)),i?5:7),e=[],l=new ie;for(let r=0;r<R.attributes.position.count;r++)l.setHex([5457977,12167820,15590861,9863780,3551013][r%5]).toArray(e,3*r);R.setAttribute("color",new he(e,3));for(let r=0;r<g.count;r++){let c=g.getY(r),b=g.getX(r),a=g.getZ(r);c<.28||c>.97+.18*Math.sin(5*b+2*a)||Math.sin(11*b-6*a+3*c)<-.18||p.push(r)}let x=Math.min(i?44:122,p.length),s=new Se(R,new H({vertexColors:!0,roughness:.57}),x);for(let r=0;r<x;r++){let c=p[Math.floor(r*p.length/x)];h.position.fromBufferAttribute(g,c),M.fromBufferAttribute(f,c),h.quaternion.setFromUnitVectors(S,M),h.scale.setScalar(.044+.025*Math.sin(17*c)),h.updateMatrix(),s.setMatrixAt(r,h.matrix)}s.name="상생의 손 · 조간대 따개비",s.receiveShadow=!0,o.add(s)}function ut(o){let{root:i,low:g,light:f,grid:p,random:S,stone:M}=o,h=new Ge,R=1.79-41.97*Math.tan(.4935-.105);i.add(h),h.position.set(-78.8,-.73,-R);let e=dt(h,g,f);for(let t of h.children)t!==e&&(t.position.y-=h.position.y),Lt(t,g);at(e,g),st(h.getObjectByName("Homigot • Land left hand").material),_t(e,g);let l=M(16777215,1.17);l.roughness=.76,l.normalScale.set(.52,.52),l.onBeforeCompile=t=>{t.fragmentShader=t.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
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
   roughnessFactor=clamp(roughnessFactor+.07*worn,.16,1.);`)};let x=()=>0,s=new Se(new ye(1.569,.26,1.035),l,768),r=new Oe,c=new ie;for(let t=0;t<16;t++)for(let m=0;m<48;m++){let F=t*48+m;s.setMatrixAt(F,r.makeTranslation(4.2-t*1.58-m%2*.42,-.13-S()*.003,(m-23.5)*1.045)),s.setColorAt(F,c.setHex(9144194).multiplyScalar(.77+S()*.23))}s.material.vertexColors=!1,s.receiveShadow=!0,i.add(s);let b=(t,m)=>{let F=4.2-24.8*me.smoothstep(Math.abs(m),24,35);return-.029+Math.max(-6,Math.min(0,F-t)*.97)+Math.min(3,Math.pow(Math.max(0,-t-98)*.019,2))};return p(-300,12,-140,140,g?76:144,60,b,()=>9670275,M(16777215,.63)).receiveShadow=!0,et(o,R),$e(o,R),{...pt(o,nt(o,R)),height:x,offset:-3,photo:{x:1.8,z:10,az:99.4,pitch:1.5,title:"상생의 손 · 손바닥과 수평선"}}}worldResult=ut(worldContext);worldResult.schedule={dawn:1798754905332,rise:1798756345332,contact:1798756345332,full:1798756554687,end:1798757068479};
return worldResult}
