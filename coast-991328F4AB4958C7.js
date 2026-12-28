/*uyuni*/export function build(worldContext){let worldResult;
var Be=S("BoxGeometry");var me=S("BufferAttribute"),Re=S("BufferGeometry");var j=S("Color");var Oe=S("CylinderGeometry");var ke=S("DoubleSide");var qe=S("Euler");var de=S("Float32BufferAttribute");var ze=S("HalfFloatType");var He=S("InstancedMesh");var be=S("LinearFilter");var We=S("MathUtils");var Se=S("Matrix4");var Ve=S("Mesh");var fe=S("MeshStandardMaterial");var je=S("Object3D");var Ke=S("PerspectiveCamera");var ve=S("PlaneGeometry");var Xe=S("Quaternion");var Qe=S("ShaderMaterial");var Le=S("Uniform");var Ze=S("UnsignedByteType");var Ye=S("Vector2"),De=S("Vector3"),Je=S("Vector4");var $e=S("WebGLRenderTarget");function S(a){return worldContext.T[a]}var{sin:b,cos:Q,abs:Ce,min:Ee,max:ne,exp:we,hypot:he,PI:xe}=Math,{lerp:te,clamp:tt,smoothstep:pe}=We,et=xe/180,ye=2*xe,ie=.031;function X(a,i){let s=Math.imul(a,16391)^Math.imul(i,65537)^105671;return s=Math.imul(s^s>>>16,73244475),s=Math.imul(s^s>>>16,73244475),((s^s>>>16)>>>0)/4294967296}function Me(a,i,s){let l=new Re;return l.setAttribute("position",new de(a,3)),l.setAttribute("color",new de(i,3)),l.setIndex(s),l.computeVertexNormals(),l}function le(a,i,s,l,y=!1,m=y){let v=new Ve(s,l);return v.name=i,v.castShadow=y,v.receiveShadow=m,a.add(v),v}function ct({root:a,low:i},s){let l=new fe({vertexColors:!0,roughness:1,side:ke}),y=new j(5589076),m=new j(11761750),v=new j(8811640),z=new j;function f(C,P,B,M,_){let L=[],N=M+1,I=[],O=[],o=[],F=[0];for(let t=0;t<C.length-2;t+=2){let p=C[t],n=C[t+2],r=Math.ceil((n-p)/(p>=109&&p<120?.09:B));for(let h=0;h<r;h++)L.push([t,h/r])}L.push([C.length-4,1]);for(let t=0;t<L.length;t++){let[p,n]=L[t],r=te(C[p],C[p+2],n),h=et*r;(t&&t===L.length-1||r-C[0]>25*F.length)&&F.push(t);let x=te(C[p+1],C[p+3],n),T=b(r*2.8+_)+.46*b(r*7.1)+.22*Q(r*15.4-_),q=x+.038*Ee(1,ne(x,0)*2.7)*T*b(n*xe),k=P*(1+.041*Q(r*.63)+.025*b(r*1.58+_));for(let W=0;W<=M;W++){let A=(W-M+2)/(M-2),e=1+Ee(0,A),u=r+.85*A*b(.87*r-_)+1.7*A,c=.58*Ce(b(u*2.1+_))+.28*Ce(b(u*4.93))+.14*Ce(Q(u*10.8)),g=k*(1+A*(A>0?.65:.285+.045*c)),G=A<=0?e*e*(1+A*(1.65-2.1*c)):1-8*A,R=s+Math.tan(q*et)*k*G-8*(1-e)-ne(0,A)*90,d=I.length/3;I.push(b(h)*g,R,-Q(h)*g);let D=b(8*e+.74*T+.52*r)+.45*Q(24*e+u*2.2);z.copy(y).lerp(v,.22+.63*c).lerp(m,tt(e*.34+D*.21,0,.8)),z.multiplyScalar(.59+.47*c+.09*b(u*19+W)).toArray(O,d*3),t&&W&&o.push(d-N-1,d-1,d,d-N-1,d,d-N)}}let H=Me(I,O,o);for(let t=1;t<F.length;t++){let p=F[t-1],n=F[t],r=new Re;for(let[h,x]of Object.entries(H.attributes)){let T=x.array.slice(p*N*3,(n+1)*N*3);r.setAttribute(h,new me(T,3))}r.setIndex(o.slice(p*M*6,n*M*6).map(h=>h-p*N)),le(a,_===3?"Tunupa · eroded crater":"Cordillera oriental · serranía Intersalar",r,l)}H.dispose()}f([-12,-.2,-5,.09,0,.18,10,.27,20,.25,30,.36,35,.69,40,1.26,43,.91,47,.83,50,1.08,52,.94,56,.98,59,1.08,62,1.23,65,1.55,67,1.84,69,2.02,70,1.96,71,2.1,73,1.73,75,1.49,77,1.27,79,1.33,82,1.38,85,1.02,87,1.16,90,1.02,92,.96,95,1.09,97,1.16,99,1.04,102,1.23,104,1.08,106,1.14,109,.93,110,.82,113,.78,114,.754,114.65,.738,115,.738,116,.633,117,.53,120,.56,124,.32,128,.22,132,.24,135,.18,139,.09,146,-.13],2630,i?.3:.17,i?7:10,2),f([11,-.13,33,.17,45,.31,50,.48,57,.37,67,.81,73,.59,82,.74,89,.43,94,.31,102,.52,108,.39,116,.17,124,.12,134,-.17],1640,i?.36:.21,i?6:8,4),f([280,-.2,293,.11,299,.09,302,.19,305,.26,306.8,.56,307.3,.61,307.5,.56,307.7,.71,308.15,.65,308.6,.49,310,.29,314,.21,321,.12,334,-.15],2930,i?.22:.13,7,3)}function ge(a,i){let s=.48*b(.37*a+.43*i)+.32*b(1.23*i-.46*a)+.2*Q(1.17*a+.84*i),l=.024*we(-((a-6+.48*i)**2/10+(i+3)**2/130)),y=.027*we(-((a+9+.25*i)**2/25+(i-6)**2/26));return .002+.006*s+l+y}function it(a,i){let s=new fe({vertexColors:!0,roughness:.88});return s.onBeforeCompile=l=>{Object.assign(l.uniforms,{uUyuniFlood:i,uUyuniSun:{value:a.sun},uUyuniRay:a.solarRGB}),l.vertexShader=`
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
    #include <opaque_fragment>`)},s.customProgramCacheKey=()=>"uyuni-halita-1",s}function pt({root:a,low:i},s){let l=[],y=[],m=[],v=[],z=[],C=1.88*Math.sqrt(.75),P=i?14:18,B=i?17:21,M=[[1,1],[0,2],[-1,1],[-1,-1],[0,-2],[1,-1]],_=new Map,L=new j,N=new j(16776694),I=new j(13160666),O=new j(15195088),o=new j(11577249);function F(e,u){let c=e*1.88/2+.55*(X(e,u)-.5),g=u*C/3+.49*(X(e+330,u)-.5);return[c+.16*b(g*.83+c*.22),g+.22*b(c*.76-g*.28)]}let H=(e,u)=>1-pe(he(e*.99,u),19,24);function t(e,u,c,g,G=0){let R=l.length/3;return l.push(e,u,c),g.toArray(y,R*3),z.push(H(e,c),G),R}for(let e=-B;e<=B;e++)for(let u=-P;u<=P;u++){let c=2*u+(e&1),g=3*e,G=c*1.88/2,R=e*C,d=X(u-134,e+27),D=I.clone().lerp(O,.15+.7*d).lerp(N,.37),E=m.length,w=t(G,ge(G,R),R,D),U=M.map(([K,Y])=>F(c+K,g+Y)),J=he(G,R)<(i?22:26),Z=2,$=J?3:1,ae=Z*6;for(let K=0;K<ae;K++){let Y=Math.floor(K/Z),[ee,V]=U[Y],[se,rt]=U[(Y+1)%6],Pe=K%Z/Z,oe=te(ee,se,Pe),re=te(V,rt,Pe),Fe=X(Math.round(oe*100),Math.round(re*100)),Ae=X(Math.round(oe*17),Math.round(re*71)),Te=H(oe,re)*tt(.51+.36*b(1.27*oe+.62*re)+.43*Fe,.14,1),_e=ge(oe,re)+(.021+.018*Ae)*Te,nt=.058+.077*Fe+.043*Te;for(let ce=0;ce<$;ce++){let ue=ce===$-1,Ge=ce===0,Ie=ue?0:nt*(Ge?1:.25),Ue=te(oe,G,Ie),Ne=te(re,R,Ie),at=ue?_e:te(ge(Ue,Ne),_e,Ge?0:.56);L.copy(D).lerp(ue||ce===$-2?N:o,Te*(ue?.97:Ge?.32:.68)),ue||L.multiplyScalar(.92+.1*Ae),t(Ue,at,Ne,L,J?ce+1:0)}J&&Te>.53&&Ae>.6&&he(oe,re)<(i?10:15)&&v.push([te(oe,G,.013),_e-.004,te(re,R,.013),.009+.016*Fe])}for(let K=0;K<ae;K++){let Y=w+1+K*$,ee=w+1+(K+1)%ae*$;m.push(w,ee,Y);for(let V=1;V<$;V++)m.push(Y+V-1,ee+V-1,Y+V,Y+V,ee+V-1,ee+V)}_.set(e*100+u,[E,m.length])}let p=Me(l,y,m);p.setAttribute("crust",new de(z,2)),le(a,"Costra · polygon walls and brine hollows",p,s,!1,!0);let n=new ve(17990,17990,2,2).rotateX(-xe/2),r=n.attributes.position,h=[];for(let e=0;e<r.count;e++)r.setY(e,-.011-5e-4*he(r.getX(e),r.getZ(e))),h.push(.718,.718,.748);n.setAttribute("color",new de(h,3)),n.setAttribute("crust",new me(new Float32Array(r.count*2),2)),le(a,"Salar · distant salt bed",n,s);let x=p.attributes.position.array,T=p.index.array,q=new T.constructor(T.length),k=0,W=q.length;for(let e=0;e<T.length;e+=3){let u=T[e],c=T[e+1],g=T[e+2],G=ne(x[3*u+1],x[3*c+1],x[3*g+1])>=ie,R=G?k:W-=3;q[R]=u,q[R+1]=c,q[R+2]=g,G&&(k+=3)}p.setIndex(new me(q,1));function A(e,u){let c=Math.round(u/C);for(let g=c-1;g<=c+1;g++){let G=Math.round(e/1.88-.5*(g&1));for(let R=G-1;R<=G+1;R++){let d=_.get(g*100+R);if(d)for(let D=d[0];D<d[1];D+=3){let E=T[D]*3,w=T[D+1]*3,U=T[D+2]*3,J=e-x[E],Z=u-x[E+2],$=x[w]-x[E],ae=x[w+2]-x[E+2],K=x[U]-x[E],Y=x[U+2]-x[E+2],ee=1/($*Y-ae*K),V=(J*Y-Z*K)*ee,se=(Z*$-J*ae)*ee;if(V>=-1e-7&&se>=-1e-7&&V+se<=1.0000001)return(1-V-se)*x[E+1]+V*x[w+1]+se*x[U+1]}}}return ge(e,u)}return{height:A,gems:v,pan:p,exposed:k}}function lt({low:a,root:i},s,l){let y=[],m=[],v=[],z=new j(16776695),f=new j(10329509),C=new j,P=[[6.92,-12.43,1.15,.81],[11.7,-12.78,1.03,.72],[16.44,-13.26,1.23,.79],[22.5,-14.22,.89,.62],[27.8,-14.5,1.08,.78],[33,-15.2,1.02,.73],[39,-15.75,1.18,.71],[9.6,-18.6,.94,.69],[14.6,-19.1,1.13,.66],[20.4,-19.4,1.18,.83],[25.4,-19.9,.9,.65],[30.4,-20.55,1.12,.74],[35.6,-21,1.25,.83],[41,-21.4,.91,.62],[47.6,-21.7,1.15,.74]];for(let M=0;M<P.length;M++){let[_,L,N,I]=P[M],O=M<3||M===7,o=O?a?26:50:a?13:22,F=O?a?10:17:a?6:9,H=y.length/3,t=X(M,37)*ye;for(let n=0;n<=F;n++){let r=n/F;for(let h=0;h<o;h++){let x=h/o*ye,T=x+t,q=we(-9*(1-Q(T-.6))-13*(r-.42)**2),k=.064*b(T*3)+.044*b(5*T+1)+.033*Q(11*x+t+r),W=X(n+30*M,h)-.5,A=N*(.082+.98*(1-r)**1.18)*(1+k-.2*q+W*.11),e=_+A*Q(x)+r*.134*Q(t),u=L+.92*A*b(x)+r*.137*b(t),c=I*r-.061*(1-r)**7+.036*W+.023*k;y.push(e,c,u),C.copy(f).lerp(z,.26+.73*pe(r,.03,.33)),C.multiplyScalar(.95+W*.175-.24*q+k*.27).toArray(m,m.length);let g=H+n*o+h,G=H+n*o+(h+1)%o;n&&v.push(g-o,g,G,g-o,G,G-o),O&&n>0&&X(n-81*M,h)>.76&&l.push([e,c,u,.011+.022*X(h,n)])}}let p=y.length/3;y.push(_+.134*Q(t),I+.012,L+.137*b(t)),z.toArray(m,m.length);for(let n=0;n<o;n++)v.push(p,p-o+(n+1)%o,p-o+n);if(O)for(let n=0;n<(a?48:112);n++){let r=ye*X(n+56,M),h=N*(.74+.89*X(M-18,n)**2),x=_+Q(r)*h,T=L+b(r)*h;l.push([x,ge(x,T)+.006,T,.009+.047*X(n,M+56)**2])}}let B=Me(y,m,v);B.setAttribute("crust",new me(new Float32Array(B.attributes.position.count*2),2)),le(i,"Parvas de Colchani · hand-heaped salt",B,s,!0)}function xt({root:a},i){let s=new He(new Be(1,1,1),new fe({roughness:.31,metalness:.025}),i.length),l=new je,y=new j;for(let m=0;m<i.length;m++){let[v,z,f,C]=i[m],P=X(m,-2),B=X(m,24);l.position.set(v,z,f),l.rotation.set(P-.46,ye*B,.59*b(m*41)),l.scale.set(C*1.52,C*(.75+P),C*(.87+.35*B)),l.updateMatrix(),s.setMatrixAt(m,l.matrix),s.setColorAt(m,y.setRGB(.78+.21*P,.79+.18*B,.8+.17*P))}s.name="Halita · cubic efflorescence",s.receiveShadow=!0,a.add(s)}function ut({root:a,low:i}){let s=[],l=[],y=[],m=new j,v=new De,z=new Se,f=new Xe,C=new Be,P=new Oe(1,1,1,i?10:16).rotateX(xe/2);function B(M,_,L,N){let I=Q(L),O=b(L);function o(t,p,n,r,h,x,T,q=0,k=C){f.setFromEuler(new qe(0,L,q,"YXZ")),z.compose(v.set(M+I*t+O*n,p,_-O*t+I*n),f,new De(r,h,x));let W=s.length/3;m.setHex(T);for(let A=0;A<k.attributes.position.count;A++)v.fromBufferAttribute(k.attributes.position,A).applyMatrix4(z).toArray(s,s.length),m.toArray(l,l.length);for(let A=0;A<k.index.count;A++)y.push(W+k.index.getX(A))}let F=1711396,H=3227724;o(0,.59,0,4.44,.45,1.78,F),o(0,.93,0,4.68,.56,1.85,N),o(-.44,1.48,0,3.43,.63,1.74,H),o(1.38,1.48,0,.49,.65,1.72,H,-.53),o(-.4,1.83,0,3.64,.135,1.82,N),o(2.33,.91,0,.08,.32,1.68,F),o(2.38,.59,0,.18,.17,1.98,4539978),o(-2.32,.63,0,.23,.16,1.92,F);for(let t of[-1,1]){for(let p of[-1.49,1.44])o(p,.42,.835*t,.421,.421,.34,F,0,P),o(p,.42,1.016*t,.225,.225,.027,8749179,0,P),o(p,.42,1.036*t,.101,.101,.04,F,0,P);for(let p of[-2.16,-1.04,.19,1.23])o(p,1.49,.88*t,.094,.67,.064,N,p>1?.54:0);o(-.07,.52,.97*t,2.04,.115,.18,6448490),o(1.58,1.27,1.016*t,.19,.145,.238,F),o(-2.29,.99,.928*t,.13,.28,.066,11351847),o(2.39,1.03,.646*t,.076,.166,.39,16768928),o(-.45,2.04,.79*t,3.27,.068,.061,F);for(let p of[-1.96,-.44,1.06])o(p,1.97,.78*t,.061,.2,.061,F)}o(-.45,1.935,0,3.26,.06,1.65,F),o(-.9,2.13,0,1.74,.35,1.31,8475714);for(let t of[-1.51,-.38])o(t,2.14,0,.074,.36,1.35,F)}B(57,16.8,1.28,15656667),B(137,77,1.84,13024433),B(153,95,1.21,9988156),C.dispose(),P.dispose(),le(a,"Cruce del salar · expedition wagons",Me(s,l,y),new fe({vertexColors:!0,roughness:.57}))}var mt=`
 varying vec3 vPool;
 void main(){
  vPool=(modelMatrix*vec4(position,1.)).xyz;
  gl_Position=projectionMatrix*viewMatrix*vec4(vPool,1.);
 }`,dt=`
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
 }`;function ft({root:a,low:i,renderer:s,camera:l},{height:y,pan:m,exposed:v},z){let f=new Ke,C=new Ye,P=new Se,B=new $e(1,1,{type:s?.extensions?.has?.("EXT_color_buffer_float")?ze:Ze,minFilter:be,magFilter:be,generateMipmaps:!1}),M=new Se,_=Array.from({length:6},()=>new Je(0,0,0,0)),L=new Le(!1),N=new Qe({transparent:!0,depthWrite:!1,vertexShader:mt,fragmentShader:dt,uniforms:{reflection:{value:B.texture},matrixMirror:{value:M},prints:{value:_},moving:L}}),I=le(a,"Espejo · shallow brine",new ve(18e3,18e3,8,8).rotateX(-xe/2),N);I.position.y=ie,I.renderOrder=-20,I.userData.noHorizon=!0;let O=0,o=1,F=-1/0;I.onBeforeRender=(e,u,c)=>{if(c!==l||e.getRenderTarget())return;e.getDrawingBufferSize(C);let g=Ee(1,Math.sqrt((i?415e3:126e4)/ne(1,C.x*C.y))),G=ne(1,Math.round(C.x*g)),R=ne(1,Math.round(C.y*g));if(G===B.width&&R===B.height&&f.aspect===c.aspect&&f.fov===c.fov&&P.equals(c.matrixWorld)&&O-F<(i?.048:.028)/o)return;B.setSize(G,R),f.near=c.near,f.far=c.far,f.fov=c.fov,f.aspect=c.aspect,f.zoom=c.zoom*.958,f.updateProjectionMatrix();let d=f.matrix.copy(c.matrixWorld).elements;d[1]*=-1,d[4]*=-1,d[6]*=-1,d[9]*=-1,d[13]=2*ie-d[13],f.matrix.decompose(f.position,f.quaternion,f.scale),f.updateMatrixWorld(!0);let D=f.projectionMatrix.elements,E=Ce(d[1])/D[0]+Ce(d[5])/D[5]-d[9]+(d[13]-ie)/c.far;if(E<=1e-5)return;let w=2/E;D[2]=w*d[1],D[6]=w*d[5],D[10]=1+w*d[9],D[14]=w*(d[13]-ie),f.projectionMatrixInverse.copy(f.projectionMatrix).invert(),M.multiplyMatrices(f.projectionMatrix,f.matrixWorldInverse);let{autoUpdate:U,needsUpdate:J}=e.shadowMap,{start:Z,count:$}=m.drawRange;try{m.setDrawRange(0,v),I.visible=!1,e.shadowMap.autoUpdate=!1,e.shadowMap.needsUpdate=!1,e.setRenderTarget(B),e.render(u,f),F=O,P.copy(c.matrixWorld)}finally{m.setDrawRange(Z,$),e.setRenderTarget(null),e.shadowMap.autoUpdate=U,e.shadowMap.needsUpdate=J,I.visible=!0}};let H=_.map(()=>-1/0),t=_.map(()=>0),p,n,r=.35,h=1,x=0,T=!1;function q(){p=n=void 0,r=.35,T=!1,H.fill(-1/0),L.value=!1;for(let e of _)e.w=0}function k(e,u,c){let g=ie-y(e,u);g<=0||(_[x].set(e,u,0,0),H[x]=O,t[x]=c*pe(g,0,.018),x=(x+1)%_.length)}function W({t:e,dt:u,p:c,airborne:g=!1,playing:G=!1,quality:R=1}){if(O=e,o=R,!I.visible||G||!c){p!==void 0&&q();return}let{x:d,z:D}=c;if(p!==void 0){let E=d-p,w=D-n,U=he(E,w);if(U>1.5)q();else if(!g){if(T)k(d,D,.033),r=0;else if(U>1e-4){let J=pe(U/ne(u,.001),3,6),Z=.6+.29*J;r+=U,r>=Z&&(r-=Z,h=-h,k(d-.102*h*w/U,D+.102*h*E/U,.016+.008*J))}}}p=d,n=D,T=g,L.value=!1;for(let E=0;E<_.length;E++){let w=O-H[E],U=_[E];if(w<0||w>=1.62){U.w=0;continue}U.z=w,U.w=t[E]*pe(w,0,.046)*(1-pe(w,.21,1.62)),U.w>0&&(L.value=!0)}}let A={label:"얕은 물",on:!0,change(e){I.visible=A.on=!!e,z.value=e?1:0,F=-1/0,q()}};return{option:A,tick:W,dispose(){B.dispose()}}}function ot(a){let i=new Le(1),s=it(a.light,i),l=pt(a,s),{height:y,gems:m}=l;return ct(a,y(0,0)+1.65),lt(a,s,m),xt(a,m),ut(a),{height:y,photo:{x:1.45,z:-10.1,az:71,pitch:-7,title:"콜차니 소금꽃"},...ft(a,l,i)}}worldResult=ot(worldContext);worldResult.schedule={dawn:1798795637561,rise:1798797077561,contact:1798797319124,full:1798797508542,end:1798797902463};
return worldResult}
