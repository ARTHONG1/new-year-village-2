/*uyuni*/export function build(worldContext){let worldResult;
var Ee=F("BoxGeometry");var he=F("BufferAttribute"),we=F("BufferGeometry");var V=F("Color");var We=F("CylinderGeometry");var Ve=F("DoubleSide");var je=F("Euler");var ge=F("Float32BufferAttribute");var Ke=F("HalfFloatType");var Xe=F("InstancedMesh");var Pe=F("LinearFilter");var Qe=F("MathUtils");var Ae=F("Matrix4");var Ze=F("Mesh");var Ce=F("MeshStandardMaterial");var Ye=F("Object3D");var Je=F("PerspectiveCamera");var Ie=F("PlaneGeometry");var $e=F("Quaternion");var et=F("ShaderMaterial");var Ue=F("Uniform");var tt=F("UnsignedByteType");var ot=F("Vector2"),Ne=F("Vector3"),rt=F("Vector4");var nt=F("WebGLRenderTarget");function F(a){return worldContext.T[a]}var{sin:S,cos:Z,abs:xe,min:Oe,max:se,exp:Ge,hypot:pe,PI:me}=Math,{lerp:ee,clamp:st,smoothstep:te}=Qe,at=me/180,_e=2*me,le=.031;function Q(a,i){let s=Math.imul(a,16391)^Math.imul(i,65537)^105671;return s=Math.imul(s^s>>>16,73244475),s=Math.imul(s^s>>>16,73244475),((s^s>>>16)>>>0)/4294967296}function Be(a,i,s){let l=new we;return l.setAttribute("position",new ge(a,3)),l.setAttribute("color",new ge(i,3)),l.setIndex(s),l.computeVertexNormals(),l}function ue(a,i,s,l,A=!1,d=A){let L=new Ze(s,l);return L.name=i,L.castShadow=A,L.receiveShadow=d,a.add(L),L}function ut({root:a,low:i},s){let l=new Ce({vertexColors:!0,roughness:1,side:Ve}),A=new V(5589076),d=new V(11761750),L=new V(8811640),z=new V;function f(T,P,b,_,B){let D=[],N=_+1,I=[],O=[],r=[],G=[0];for(let t=0;t<T.length-2;t+=2){let p=T[t],n=T[t+2],o=Math.ceil((n-p)/(p>=109&&p<120?.09:b));for(let h=0;h<o;h++)D.push([t,h/o])}D.push([T.length-4,1]);for(let t=0;t<D.length;t++){let[p,n]=D[t],o=ee(T[p],T[p+2],n),h=at*o;(t&&t===D.length-1||o-T[0]>25*G.length)&&G.push(t);let x=ee(T[p+1],T[p+3],n),g=S(o*2.8+B)+.46*S(o*7.1)+.22*Z(o*15.4-B),q=x+.038*Oe(1,se(x,0)*2.7)*g*S(n*me),k=P*(1+.041*Z(o*.63)+.025*S(o*1.58+B));for(let W=0;W<=_;W++){let R=(W-_+2)/(_-2),e=1+Oe(0,R),m=o+.85*R*S(.87*o-B)+1.7*R,c=.58*xe(S(m*2.1+B))+.28*xe(S(m*4.93))+.14*xe(Z(m*10.8)),C=k*(1+R*(R>0?.65:.285+.045*c)),v=R<=0?e*e*(1+R*(1.65-2.1*c)):1-8*R,y=s+Math.tan(q*at)*k*v-8*(1-e)-se(0,R)*90,u=I.length/3;I.push(S(h)*C,y,-Z(h)*C);let M=S(8*e+.74*g+.52*o)+.45*Z(24*e+m*2.2);z.copy(A).lerp(L,.22+.63*c).lerp(d,st(e*.34+M*.21,0,.8)),z.multiplyScalar(.59+.47*c+.09*S(m*19+W)).toArray(O,u*3),t&&W&&r.push(u-N-1,u-1,u,u-N-1,u,u-N)}}let H=Be(I,O,r);for(let t=1;t<G.length;t++){let p=G[t-1],n=G[t],o=new we;for(let[h,x]of Object.entries(H.attributes)){let g=x.array.slice(p*N*3,(n+1)*N*3);o.setAttribute(h,new he(g,3))}o.setIndex(r.slice(p*_*6,n*_*6).map(h=>h-p*N)),ue(a,B===3?"Tunupa · eroded crater":"Cordillera oriental · serranía Intersalar",o,l)}H.dispose()}f([-12,-.2,-5,.09,0,.18,10,.27,20,.25,30,.36,35,.69,40,1.26,43,.91,47,.83,50,1.08,52,.94,56,.98,59,1.08,62,1.23,65,1.55,67,1.84,69,2.02,70,1.96,71,2.1,73,1.73,75,1.49,77,1.27,79,1.33,82,1.38,85,1.02,87,1.16,90,1.02,92,.96,95,1.09,97,1.16,99,1.04,102,1.23,104,1.08,106,1.14,109,.93,110,.82,113,.78,114,.754,114.65,.738,115,.738,116,.633,117,.53,120,.56,124,.32,128,.22,132,.24,135,.18,139,.09,146,-.13],2630,i?.3:.17,i?7:10,2),f([11,-.13,33,.17,45,.31,50,.48,57,.37,67,.81,73,.59,82,.74,89,.43,94,.31,102,.52,108,.39,116,.17,124,.12,134,-.17],1640,i?.36:.21,i?6:8,4),f([280,-.2,293,.11,299,.09,302,.19,305,.26,306.8,.56,307.3,.61,307.5,.56,307.7,.71,308.15,.65,308.6,.49,310,.29,314,.21,321,.12,334,-.15],2930,i?.22:.13,7,3)}function Te(a,i){let s=.48*S(.37*a+.43*i)+.32*S(1.23*i-.46*a)+.2*Z(1.17*a+.84*i),l=.024*Ge(-((a-6+.48*i)**2/10+(i+3)**2/130)),A=.027*Ge(-((a+9+.25*i)**2/25+(i-6)**2/26));return .002+.006*s+l+A}function mt(a,i){let s=new Ce({vertexColors:!0,roughness:.88});return s.onBeforeCompile=l=>{Object.assign(l.uniforms,{uUyuniFlood:i,uUyuniSun:{value:a.sun},uUyuniRay:a.solarRGB}),l.vertexShader=`
   attribute vec2 crust;
   varying vec3 vSalt;
   varying vec2 vWall;
  `+l.vertexShader.replace("#include <begin_vertex>",`
   #include <begin_vertex>
   vWall=crust;
   vSalt=(modelMatrix*vec4(position,1.)).xyz;`),l.fragmentShader=`
   varying vec3 vSalt;
   varying vec2 vWall;
   uniform vec3 uUyuniSun, uUyuniRay;
   uniform float uUyuniFlood;
   float brineHash(vec2 uv){
    vec3 p=fract(uv.xyx*vec3(.1031,.11369,.13787));
    p+=dot(p,p.yzx+19.19);
    return fract((p.x+p.y)*p.z);
   }
   float brineNoise(vec2 p){
    vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
    return mix(mix(brineHash(i),brineHash(i+vec2(1,0)),f.x),
               mix(brineHash(i+vec2(0,1)),brineHash(i+vec2(1)),f.x),f.y);
   }
`+l.fragmentShader.replace("#include <color_fragment>",`
    #include <color_fragment>
    vec2 saltQ=vSalt.xz+vec2(.37,.79)*vSalt.y;
    float saltDx=length(fwidth(saltQ));
    float saltDetail=1.-smoothstep(.008,.041,saltDx);
    float saltFine=1.-smoothstep(.001,.009,saltDx);
    float saltGrain=brineHash(floor(saltQ*139.));
    float saltPit=brineNoise(saltQ*31.);
    float saltDust=brineNoise(saltQ*4.7);
    float saltWet=uUyuniFlood*(1.-smoothstep(.026,.055,vSalt.y));
    float saltVar=.24*(saltPit-.5)*saltDetail+.21*(saltGrain-.5)*saltFine+
      .135*(saltDust-.5)*(1.-smoothstep(.05,.22,saltDx));
    // Blue-grey pockets under chalky shoulders. The broken cavity follows
    // each physical rim instead of repeating a second hex grid in the shader.
    float grainBand=1.-smoothstep(.08,.31,saltDx);
    float shoulder=vWall.y+.28*(saltDust-.5)*grainBand;
    float trench=smoothstep(.80,1.,shoulder)*(1.-smoothstep(1.,1.58,shoulder));
    float occlusion=trench*(.41+.16*(saltPit-.5)*saltDetail);
    vec3 pocket=vec3(.70,.76,.85)-occlusion*vec3(1.,1.,.95);
    vec3 chalk=mix(pocket,vec3(1.),smoothstep(1.58,2.7,shoulder));
    diffuseColor.rgb*=mix(vec3(1.),chalk,vWall.x)*(1.+saltVar)*mix(vec3(1.),vec3(.47,.57,.67),saltWet);
   `).replace("#include <normal_fragment_maps>",`
    #include <normal_fragment_maps>
    vec2 saltFacet=vec2(saltGrain-.5,fract(saltGrain*17.1)-.5)*saltFine;
    saltFacet+=vec2(saltPit-.5,saltDust-.5)*saltDetail*.68;
    normal=normalize(normal+mat3(viewMatrix)*vec3(saltFacet.x,0.,saltFacet.y)*.36);
    roughnessFactor=mix(.88,.49,saltWet);
   `).replace("#include <opaque_fragment>",`
    vec3 toEye=normalize(cameraPosition-vSalt);
    vec3 halfRay=normalize(uUyuniSun+toEye+vec3(0.,.0001,0.));
    float fleck=smoothstep(.993,1.,dot(normal,mat3(viewMatrix)*halfRay));
    outgoingLight+=uUyuniRay*(fleck*fleck*2.6*step(.91,saltGrain)*saltFine*
       smoothstep(0.,.07,uUyuniSun.y));
    #include <opaque_fragment>`)},s.customProgramCacheKey=()=>"uyuni-halita-1",s}function dt({root:a,low:i},s){let l=[],A=[],d=[],L=[],z=[],T=1.88*Math.sqrt(.75),P=i?14:18,b=i?17:21,_=[[1,1],[0,2],[-1,1],[-1,-1],[0,-2],[1,-1]],B=new Map,D=new V,N=new V(16776694),I=new V(13160666),O=new V(15195088),r=new V(11577249);function G(e,m){let c=e*1.88/2+.55*(Q(e,m)-.5),C=m*T/3+.49*(Q(e+330,m)-.5);return[c+.16*S(C*.83+c*.22),C+.22*S(c*.76-C*.28)]}let H=(e,m)=>1-te(pe(e*.99,m),19,24);function t(e,m,c,C,v=0){let y=l.length/3;return l.push(e,m,c),C.toArray(A,y*3),z.push(H(e,c),v),y}for(let e=-b;e<=b;e++)for(let m=-P;m<=P;m++){let c=2*m+(e&1),C=3*e,v=c*1.88/2,y=e*T,u=Q(m-134,e+27),M=I.clone().lerp(O,.15+.7*u).lerp(N,.37),E=d.length,w=t(v,Te(v,y),y,M),U=_.map(([K,Y])=>G(c+K,C+Y)),J=pe(v,y)<(i?22:26),j=J?3:1,oe=0;for(let K=0;K<6;K++){let[Y,$]=U[K],[X,ae]=U[(K+1)%6],ce=(Y+X)*.5,it=($+ae)*.5,Re=pe(ce,it)<7.4?4:2;oe+=Re;for(let Se=0;Se<Re;Se++){let de=Se/Re,ye=ee(Y,X,de),Me=ee($,ae,de),ke=4*de*(1-de)*(.045+.041*S(5.4*ye-3.7*Me)),re=ye+ke*S(4.4*Me+2*ye),ne=Me+ke*Z(5.2*ye-3.4*Me),be=Q(Math.round(re*100),Math.round(ne*100)),ve=Q(Math.round(re*17),Math.round(ne*71)),Fe=H(re,ne)*st(.51+.36*S(1.27*re+.62*ne)+.43*be,.14,1),Le=Te(re,ne)+(.021+.018*ve)*Fe,pt=.058+.077*be+.043*Fe;for(let ie=0;ie<j;ie++){let fe=ie===j-1,De=ie===0,qe=fe?0:pt*(De?1:.25),ze=ee(re,v,qe),He=ee(ne,y,qe),lt=fe?Le:ee(Te(ze,He),Le,De?0:.56);D.copy(M).lerp(fe||ie===j-2?N:r,Fe*(fe?.97:De?.32:.68)),fe||D.multiplyScalar(.92+.1*ve),t(ze,lt,He,D,J?ie+1:0)}(Se===0||de===.5)&&J&&Fe>.53&&ve>.6&&pe(re,ne)<(i?10:15)&&L.push([ee(re,v,.013),Le-.004,ee(ne,y,.013),.009+.016*be])}}for(let K=0;K<oe;K++){let Y=w+1+K*j,$=w+1+(K+1)%oe*j;d.push(w,$,Y);for(let X=1;X<j;X++)d.push(Y+X-1,$+X-1,Y+X,Y+X,$+X-1,$+X)}B.set(e*100+m,[E,d.length])}let p=Be(l,A,d);p.setAttribute("crust",new ge(z,2)),ue(a,"Costra · polygon walls and brine hollows",p,s,!1,!0);let n=new Ie(17990,17990,2,2).rotateX(-me/2),o=n.attributes.position,h=[];for(let e=0;e<o.count;e++)o.setY(e,-.011-5e-4*pe(o.getX(e),o.getZ(e))),h.push(.718,.718,.748);n.setAttribute("color",new ge(h,3)),n.setAttribute("crust",new he(new Float32Array(o.count*2),2)),ue(a,"Salar · distant salt bed",n,s);let x=p.attributes.position.array,g=p.index.array,q=new g.constructor(g.length),k=0,W=q.length;for(let e=0;e<g.length;e+=3){let m=g[e],c=g[e+1],C=g[e+2],v=se(x[3*m+1],x[3*c+1],x[3*C+1])>=le,y=v?k:W-=3;q[y]=m,q[y+1]=c,q[y+2]=C,v&&(k+=3)}p.setIndex(new he(q,1));function R(e,m){let c=Math.round(m/T);for(let C=c-1;C<=c+1;C++){let v=Math.round(e/1.88-.5*(C&1));for(let y=v-1;y<=v+1;y++){let u=B.get(C*100+y);if(u)for(let M=u[0];M<u[1];M+=3){let E=g[M]*3,w=g[M+1]*3,U=g[M+2]*3,J=e-x[E],j=m-x[E+2],oe=x[w]-x[E],K=x[w+2]-x[E+2],Y=x[U]-x[E],$=x[U+2]-x[E+2],X=1/(oe*$-K*Y),ae=(J*$-j*Y)*X,ce=(j*oe-J*K)*X;if(ae>=-1e-7&&ce>=-1e-7&&ae+ce<=1.0000001)return(1-ae-ce)*x[E+1]+ae*x[w+1]+ce*x[U+1]}}}return Te(e,m)}return{height:R,gems:L,pan:p,exposed:k}}function ft({low:a,root:i},s,l){let A=[],d=[],L=[],z=new V(16776695),f=new V(10329509),T=new V,P=[[6.92,-12.43,1.15,.81],[11.7,-12.78,1.03,.72],[16.44,-13.26,1.23,.79],[22.5,-14.22,.89,.62],[27.8,-14.5,1.08,.78],[33,-15.2,1.02,.73],[39,-15.75,1.18,.71],[9.6,-18.6,.94,.69],[14.6,-19.1,1.13,.66],[20.4,-19.4,1.18,.83],[25.4,-19.9,.9,.65],[30.4,-20.55,1.12,.74],[35.6,-21,1.25,.83],[41,-21.4,.91,.62],[47.6,-21.7,1.15,.74]];for(let _=0;_<P.length;_++){let[B,D,N,I]=P[_],O=_<3||_===7,r=O?a?26:50:a?13:22,G=O?a?10:17:a?6:9,H=A.length/3,t=Q(_,37)*_e;for(let n=0;n<=G;n++){let o=n/G;for(let h=0;h<r;h++){let x=h/r*_e,g=x+t,q=Ge(-9*(1-Z(g-.6))-13*(o-.42)**2),k=.064*S(g*3)+.044*S(5*g+1)+.033*Z(11*x+t+o),W=Q(n+30*_,h)-.5,R=xe(S(g*4+.57*S(3*g)+o*.62)),e=(1-te(R,.04,.48))*te(o,.04,.24)*(1-te(o,.59,.91)),m=Ge(-(((o-.12-.032*S(g*4))/.07)**2)),c=N*(.082+.98*(1-o)**1.18)*(1+k-.2*q+W*.11-.083*e+.069*m),C=B+c*Z(x)+o*.134*Z(t),v=D+.92*c*S(x)+o*.137*S(t),y=I*o-.061*(1-o)**7+.036*W+.023*k;A.push(C,y,v),T.copy(f).lerp(z,.26+.73*te(o,.03,.33)),T.multiplyScalar(.95+W*.175-.24*q+k*.27-.16*e+.09*m).toArray(d,d.length);let u=H+n*r+h,M=H+n*r+(h+1)%r;n&&L.push(u-r,u,M,u-r,M,M-r),O&&n>0&&Q(n-81*_,h)>.76&&l.push([C,y,v,.011+.022*Q(h,n)])}}let p=A.length/3;A.push(B+.134*Z(t),I+.012,D+.137*S(t)),z.toArray(d,d.length);for(let n=0;n<r;n++)L.push(p,p-r+(n+1)%r,p-r+n);if(O)for(let n=0;n<(a?48:112);n++){let o=_e*Q(n+56,_),h=N*(.74+.89*Q(_-18,n)**2),x=B+Z(o)*h,g=D+S(o)*h;l.push([x,Te(x,g)+.006,g,.009+.047*Q(n,_+56)**2])}}let b=Be(A,d,L);b.setAttribute("crust",new he(new Float32Array(b.attributes.position.count*2),2)),ue(i,"Parvas de Colchani · hand-heaped salt",b,s,!0)}function ht({root:a},i){let s=new Xe(new Ee(1,1,1),new Ce({roughness:.31,metalness:.025}),i.length),l=new Ye,A=new V;for(let d=0;d<i.length;d++){let[L,z,f,T]=i[d],P=Q(d,-2),b=Q(d,24);l.position.set(L,z,f),l.rotation.set(P-.46,_e*b,.59*S(d*41)),l.scale.set(T*1.52,T*(.75+P),T*(.87+.35*b)),l.updateMatrix(),s.setMatrixAt(d,l.matrix),s.setColorAt(d,A.setRGB(.78+.21*P,.79+.18*b,.8+.17*P))}s.name="Halita · cubic efflorescence",s.receiveShadow=!0,a.add(s)}function gt({root:a,low:i}){let s=[],l=[],A=[],d=new V,L=new Ne,z=new Ae,f=new $e,T=new Ee,P=new We(1,1,1,i?10:16).rotateX(me/2);function b(_,B,D,N){let I=Z(D),O=S(D);function r(t,p,n,o,h,x,g,q=0,k=T){f.setFromEuler(new je(0,D,q,"YXZ")),z.compose(L.set(_+I*t+O*n,p,B-O*t+I*n),f,new Ne(o,h,x));let W=s.length/3;d.setHex(g);for(let R=0;R<k.attributes.position.count;R++)L.fromBufferAttribute(k.attributes.position,R).applyMatrix4(z).toArray(s,s.length),d.toArray(l,l.length);for(let R=0;R<k.index.count;R++)A.push(W+k.index.getX(R))}let G=1711396,H=3227724;r(0,.59,0,4.44,.45,1.78,G),r(0,.93,0,4.68,.56,1.85,N),r(-.44,1.48,0,3.43,.63,1.74,H),r(1.38,1.48,0,.49,.65,1.72,H,-.53),r(-.4,1.83,0,3.64,.135,1.82,N),r(2.33,.91,0,.08,.32,1.68,G),r(2.38,.59,0,.18,.17,1.98,4539978),r(-2.32,.63,0,.23,.16,1.92,G);for(let t of[-1,1]){for(let p of[-1.49,1.44])r(p,.42,.835*t,.421,.421,.34,G,0,P),r(p,.42,1.016*t,.225,.225,.027,8749179,0,P),r(p,.42,1.036*t,.101,.101,.04,G,0,P);for(let p of[-2.16,-1.04,.19,1.23])r(p,1.49,.88*t,.094,.67,.064,N,p>1?.54:0);r(-.07,.52,.97*t,2.04,.115,.18,6448490),r(1.58,1.27,1.016*t,.19,.145,.238,G),r(-2.29,.99,.928*t,.13,.28,.066,11351847),r(2.39,1.03,.646*t,.076,.166,.39,16768928),r(-.45,2.04,.79*t,3.27,.068,.061,G);for(let p of[-1.96,-.44,1.06])r(p,1.97,.78*t,.061,.2,.061,G)}r(-.45,1.935,0,3.26,.06,1.65,G),r(-.9,2.13,0,1.74,.35,1.31,8475714);for(let t of[-1.51,-.38])r(t,2.14,0,.074,.36,1.35,G)}b(57,16.8,1.28,15656667),b(137,77,1.84,13024433),b(153,95,1.21,9988156),T.dispose(),P.dispose(),ue(a,"Cruce del salar · expedition wagons",Be(s,l,A),new Ce({vertexColors:!0,roughness:.57}))}var Ct=`
 varying vec3 vPool;
 void main(){
  vPool=(modelMatrix*vec4(position,1.)).xyz;
  gl_Position=projectionMatrix*viewMatrix*vec4(vPool,1.);
 }`,Tt=`
 varying vec3 vPool;
 uniform sampler2D reflection;
 uniform mat4 matrixMirror;
 uniform vec4 prints[6];
 uniform bool moving;
 void main(){
  vec3 eye=normalize(cameraPosition-vPool);
  vec2 slope=vec2(0.);
  if(moving){
   for(int i=0;i<6;i++){
    vec4 foot=prints[i];
    vec2 d=vPool.xz-foot.xy;
    float d2=dot(d,d);
    if(foot.w>0. && d2<1.6){
     float r=sqrt(d2+.0001);
     // Front speed is about sqrt(g*depth), followed by two weaker circles.
     float offset=.088+.58*foot.z-r;
     float wave=smoothstep(-.048,.032,offset)*(1.-smoothstep(.032,.34,offset));
     slope+=d/r*(foot.w*wave*cos(offset*48.-1.3));
    }
   }
  }
  vec3 n=normalize(vec3(slope.x,1.,slope.y));
  vec3 ray=reflect(-eye,n);
  vec4 clip=matrixMirror*vec4(ray,0.);
  vec2 uv=clip.xy/clip.w*.5+.5;
  vec3 sky=texture2D(reflection,clamp(uv,.001,.999)).rgb;
  // A few cm over white salt: see the saturated crust through the film at
  // close range and increasingly pure sky colour at grazing incidence.
  float grazing=1.-clamp(dot(n,eye),0.,1.);
  float veil=.245+.74*pow(grazing,1.68);
  vec3 tint=mix(vec3(.69,.78,.88),vec3(.84,.88,.93),grazing);
  float ridge=min(1.,length(slope)*37.);
  gl_FragColor=vec4(sky*tint*(1.+.21*ridge),min(1.,veil+.16*ridge));
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
 }`;function St({root:a,low:i,renderer:s,camera:l},{height:A,pan:d,exposed:L},z){let f=new Je,T=new ot,P=new Ae,b=new nt(1,1,{type:s?.extensions?.has?.("EXT_color_buffer_float")?Ke:tt,minFilter:Pe,magFilter:Pe,generateMipmaps:!1}),_=new Ae,B=Array.from({length:6},()=>new rt(0,0,0,0)),D=new Ue(!1),N=new et({transparent:!0,depthWrite:!1,vertexShader:Ct,fragmentShader:Tt,uniforms:{reflection:{value:b.texture},matrixMirror:{value:_},prints:{value:B},moving:D}}),I=ue(a,"Espejo · shallow brine",new Ie(18e3,18e3,8,8).rotateX(-me/2),N);I.position.y=le,I.renderOrder=-20,I.userData.noHorizon=!0;let O=0,r=1,G=-1/0;I.onBeforeRender=(e,m,c)=>{if(c!==l||e.getRenderTarget())return;e.getDrawingBufferSize(T);let C=Oe(1,Math.sqrt((i?415e3:126e4)/se(1,T.x*T.y))),v=se(1,Math.round(T.x*C)),y=se(1,Math.round(T.y*C));if(v===b.width&&y===b.height&&f.aspect===c.aspect&&f.fov===c.fov&&P.equals(c.matrixWorld)&&O-G<(i?.048:.028)/r)return;b.setSize(v,y),f.near=c.near,f.far=c.far,f.fov=c.fov,f.aspect=c.aspect,f.zoom=c.zoom*.958,f.updateProjectionMatrix();let u=f.matrix.copy(c.matrixWorld).elements;u[1]*=-1,u[4]*=-1,u[6]*=-1,u[9]*=-1,u[13]=2*le-u[13],f.matrix.decompose(f.position,f.quaternion,f.scale),f.updateMatrixWorld(!0);let M=f.projectionMatrix.elements,E=xe(u[1])/M[0]+xe(u[5])/M[5]-u[9]+(u[13]-le)/c.far;if(E<=1e-5)return;let w=2/E;M[2]=w*u[1],M[6]=w*u[5],M[10]=1+w*u[9],M[14]=w*(u[13]-le),f.projectionMatrixInverse.copy(f.projectionMatrix).invert(),_.multiplyMatrices(f.projectionMatrix,f.matrixWorldInverse);let{autoUpdate:U,needsUpdate:J}=e.shadowMap,{start:j,count:oe}=d.drawRange;try{d.setDrawRange(0,L),I.visible=!1,e.shadowMap.autoUpdate=!1,e.shadowMap.needsUpdate=!1,e.setRenderTarget(b),e.render(m,f),G=O,P.copy(c.matrixWorld)}finally{d.setDrawRange(j,oe),e.setRenderTarget(null),e.shadowMap.autoUpdate=U,e.shadowMap.needsUpdate=J,I.visible=!0}};let H=B.map(()=>-1/0),t=B.map(()=>0),p,n,o=.35,h=1,x=0,g=!1;function q(){p=n=void 0,o=.35,g=!1,H.fill(-1/0),D.value=!1;for(let e of B)e.w=0}function k(e,m,c){let C=le-A(e,m);C<=0||(B[x].set(e,m,0,0),H[x]=O,t[x]=c*te(C,0,.018),x=(x+1)%B.length)}function W({t:e,dt:m,p:c,airborne:C=!1,playing:v=!1,quality:y=1}){if(O=e,r=y,!I.visible||v||!c){p!==void 0&&q();return}let{x:u,z:M}=c;if(p!==void 0){let E=u-p,w=M-n,U=pe(E,w);if(U>1.5)q();else if(!C){if(g)k(u,M,.033),o=0;else if(U>1e-4){let J=te(U/se(m,.001),3,6),j=.6+.29*J;o+=U,o>=j&&(o-=j,h=-h,k(u-.102*h*w/U,M+.102*h*E/U,.016+.008*J))}}}p=u,n=M,g=C,D.value=!1;for(let E=0;E<B.length;E++){let w=O-H[E],U=B[E];if(w<0||w>=1.62){U.w=0;continue}U.z=w,U.w=t[E]*te(w,0,.046)*(1-te(w,.21,1.62)),U.w>0&&(D.value=!0)}}let R={label:"얕은 물",on:!0,change(e){I.visible=R.on=!!e,z.value=e?1:0,G=-1/0,q()}};return{option:R,tick:W,dispose(){b.dispose()}}}function ct(a){let i=new Ue(1),s=mt(a.light,i),l=dt(a,s),{height:A,gems:d}=l;return ut(a,A(0,0)+1.65),ft(a,s,d),ht(a,d),gt(a),{height:A,photo:{x:1.45,z:-10.1,az:71,pitch:-7,title:"콜차니 소금꽃"},...St(a,l,i)}}worldResult=ct(worldContext);worldResult.schedule={dawn:1798795637561,rise:1798797077561,contact:1798797319124,full:1798797508542,end:1798797902463};
return worldResult}
