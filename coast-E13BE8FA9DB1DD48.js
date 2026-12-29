/*uyuni*/export function build(worldContext){let worldResult;
var Ce=L("BoxGeometry");var Be=L("BufferAttribute"),se=L("BufferGeometry");var te=L("Color");var it=L("CylinderGeometry");var ct=L("Data3DTexture");var $e=L("DataTexture");var De=L("DoubleSide");var lt=L("DynamicDrawUsage");var pt=L("Euler");var ie=L("Float32BufferAttribute");var Ee=L("Group");var ut=L("HalfFloatType");var xt=L("InstancedMesh");var de=L("LinearFilter");var dt=L("LinearMipmapLinearFilter");var Me=L("MathUtils");var mt=L("Matrix4");var J=L("Mesh"),ft=L("MeshBasicMaterial");var ee=L("MeshStandardMaterial");var ht=L("NoColorSpace");var gt=L("Object3D");var vt=L("PerspectiveCamera");var yt=L("PlaneGeometry");var St=L("Quaternion");var Pe=L("RedFormat");var Ue=L("RepeatWrapping");var Tt=L("RingGeometry");var ke=L("ShaderMaterial");var Ct=L("TorusGeometry");var ve=L("Uniform");var Ie=L("UnsignedByteType");var Mt=L("Vector2"),be=L("Vector3"),bt=L("Vector4");var Ft=L("WebGLRenderTarget");function L(e){return worldContext.T[e]}var{abs:_t,min:so,max:Bt,hypot:Gt}=Math,wt=-180,Rt=180,Lt=e=>e<=0?0:e>=1?1:e*e*(3-2*e),Ye=e=>-31.5+20.9*Lt((45-_t(e-27))/22),Je=e=>31.5-18.8*Lt((27-_t(e-57))/22);function Dt(e,o){return Number.isFinite(e)&&Number.isFinite(o)&&e>=wt&&e<=Rt&&o>=Ye(e)-1e-7&&o<=Je(e)+1e-7}var At=e=>Bt(wt,so(Rt,e));function io(e,o,t){let r=Bt(1,Math.ceil(Gt(o,t)/.16));o/=r,t/=r;for(let s=0;s<r;s++){let i=At(e.x+o),l=e.z+t;if(l<Ye(i)||l>Je(i)){let a=l<0?Ye:Je,h=(a(e.x+.05)-a(e.x-.05))*10;i=At(e.x+(o+h*(l-a(e.x)))/(1+h*h)),l=a(i)}e.x=i,e.z=l}}function Et(e,o,t,r){let s=Math.ceil(Gt(t,r)/.12);for(let i=1;i<=s;i++)if(!Dt(e+t*i/s,o+r*i/s))return(i-1)/s;return 1}var Pt={valid:Dt,move:io,sight:Et},Ne=[[-178,0,"마른 소금 평원",307.7,-10,37],[-49,2,"물과 소금의 경계",103,-19,44],[1.45,-10.1,"콜차니 소금꽃",71,-7,42],[0,0,"일출 전망점",114.6,0,21],[51,11,"물가의 탐사차",134,-6,45],[178,0,"동쪽 하늘 거울",114.6,0,28],[-111,-30,"염전의 탐사차",330,-6,44],[-20,10,"투누파 조망",307.7,0,21]].map(([e,o,t,r,s,i])=>({x:e,z:o,title:t,az:r,pitch:s,fov:i}));function et(e,o){return Et(e.x,e.z,o.x-e.x,o.z-e.z)===1?[o]:[{x:e.x,z:0},{x:o.x,z:0},o]}var{floor:Se,round:Ae,min:co,max:rt,abs:ze,imul:tt}=Math,{smoothstep:ce,lerp:le}=Me,lo=.031,Ut=.0040767062455415;function me(e,o){let t=tt(e,374761393)^tt(o,668265263)^105671;return t=tt(t^t>>>13,1274126177),((t^t>>>16)>>>0)/4294967296}function Fe(e,o){let t=Se(e),r=Se(o),s=ce(e-t,0,1),i=ce(o-r,0,1);return le(le(me(t,r),me(t+1,r),s),le(me(t,r+1),me(t+1,r+1),s),i)}var j=768,kt=32,ye;function po(){let e=new Uint8Array(j*j*4),o=[];for(let t=-2;t<22;t++)for(let r=-2;r<20;r++){let s=(r+18)%18,i=(t+20)%20;o.push(r+.26+.5*(t&1)+.64*(me(s,i)-.5),t+.5+.69*(me(s+33,i)-.5),me(s,i-36))}for(let t=0,r=0;t<j;t++)for(let s=0;s<j;s++,r+=4){let i=(s+.5)*18/j,l=(t+.5)*20/j,a=10,h=10,m=0,C=3*((Se(l)+1)*22+Se(i)+1);for(let v=C;v<=C+132;v+=66)for(let x=v;x<=v+6;x+=3){let M=i-o[x],b=.9*(l-o[x+1]),c=M*M+b*b;c<a?(h=a,a=c,m=o[x+2]):c<h&&(h=c)}let f=.89*(Math.sqrt(h)-Math.sqrt(a)),T=.46+.54*Fe(s/9,t/9);e[r]=co(255,Ae(f*745)),e[r+1]=Ae(255*T*(1-ce(f,0,.17))),e[r+2]=Ae(m*255),e[r+3]=Se(me(s,t)*256)}return e}function uo(e,o){let t=e*j/kt-.5,r=o*j/kt-.5,s=Se(t),i=Se(r),l=(s%j+j)%j,a=(i%j+j)%j,h=(l+1)%j,m=a*j,C=(a+1)%j*j;return le(le(ye[4*(l+m)+1],ye[4*(h+m)+1],t-s),le(ye[4*(l+C)+1],ye[4*(h+C)+1],t-s),r-i)/255}function It(e,o){let t=e+.45*(Fe(e*.31,o*.31)-.5),r=o+.43*(Fe(e*.31+59,o*.31)-.5),s=uo(t,r),i=Fe(e*.92,o*.92),l=Fe(e*.17+4,o*.19+37)-.5,a=ce(-e,15,36),h=ce(-e,50,86),m=-.003-.011*ce(e,11,99)+.008*l+.004*(i-.5),C=Fe(.074*e+9,.095*o-2)-.5,f=.027+2e-4*(-e-35)+.038*C+.019*l+.005*(i-.5),T=le(m,le(f,.05+.008*l+.004*(i-.5),h),a),v=e+9+.47*(o-6),x=e-6-.33*(o+4),M=rt(1-ce(v*v/10+(o-6)**2/18,0,1),1-ce(x*x/5+(o+4)**2/11,0,1));return T+=M*(.029+.009*i+.007*l),T+s*(.006+.002*a+.003*M)}var Nt;function pe(e,o){return ye||(ye=po(),Nt=Ut-It(0,0)),e===0&&o===0?Ut:It(e,o)+Nt*(1-ce(e*e+o*o,0,16))}var ot;function xo(){let t=ot??new Uint8Array(851968);if(!ot)for(let s=0,i=0;s<512;s++)for(let l=0;l<1664;l++){let a=pe((l+.5)*.25-208,(s+.5)*.25-64);t[i++]=Ae((a+.06)*255/.16)}ot=t;let r=new $e(t,1664,512,Pe,Ie);return r.magFilter=r.minFilter=de,r.flipY=!1,r.colorSpace=ht,r.needsUpdate=!0,r}function mo(e,o){let t=new $e(ye,j,j);t.wrapS=t.wrapT=Ue,t.magFilter=de,t.minFilter=dt,t.generateMipmaps=!0,t.needsUpdate=!0;let r=new ee({roughness:.86});return r.saltAtlas=t,r.customProgramCacheKey=()=>"salar-pressure-2",r.onBeforeCompile=s=>{Object.assign(s.uniforms,{saltAtlas:{value:t},saltFlood:o,saltSun:{value:e.sun},saltRay:e.solarRGB}),s.vertexShader=`varying vec3 saltWorld;
`+s.vertexShader.replace("#include <begin_vertex>",`
   #include <begin_vertex>
   saltWorld=position;`),s.fragmentShader=`
   varying vec3 saltWorld;
   uniform sampler2D saltAtlas;
   uniform vec3 saltSun,saltRay;
   uniform float saltFlood;
   float saltHash(vec2 p){
    vec3 q=fract(vec3(p.xyx)*vec3(.1031,.11369,.13787));
    q+=dot(q,q.yzx+19.19);
    return fract((q.x+q.y)*q.z);
   }
   float bedHash(vec2 p){
    uvec2 n=uvec2(ivec2(p));
    uint h=(n.x*374761393u)^(n.y*668265263u)^105671u;
    h=(h^(h>>13u))*1274126177u;
    return float(h^(h>>16u))*(1./4294967296.);
   }
   float saltNoise(vec2 p){
    vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
    return mix(mix(bedHash(i),bedHash(i+vec2(1,0)),f.x),
               mix(bedHash(i+vec2(0,1)),bedHash(i+1.),f.x),f.y);
   }
  `+s.fragmentShader.replace("#include <color_fragment>",`
   #include <color_fragment>
   vec2 pSalt=saltWorld.xz;
   float footprint=length(fwidth(pSalt));
   float closeSalt=1.-smoothstep(.02,.17,footprint);
   float fineSalt=1.-smoothstep(.002,.014,footprint);
   vec2 warpSalt=vec2(saltNoise(.31*pSalt),saltNoise(.31*pSalt+vec2(59.,0.)))-.5;
   vec2 panUV=(pSalt+vec2(.45,.43)*warpSalt)/32.;
   vec4 flour=texture2D(saltAtlas,panUV*4.23+vec2(.153,.8));
   vec4 wall=texture2D(saltAtlas,panUV+.0018*(flour.ba-.5));
   vec4 grit=texture2D(saltAtlas,panUV*1.7+vec2(.8,.3));
   float saltEdge=wall.r*.342+.045*(grit.a-.5)+.028*(flour.a-.5);
   float ridgeSalt=(1.-smoothstep(.018,.107,saltEdge))*(.43+.74*wall.g);
   float gutter=max(0.,1.-abs(saltEdge-.125)*15.)*closeSalt;
   float splitSalt=(1.-smoothstep(.0,.019+.32*footprint,saltEdge))*closeSalt;
   float branchSalt=(1.-smoothstep(.02,.13,grit.r))*smoothstep(.43,.78,flour.b)*closeSalt;
   float seedSalt=saltHash(floor(pSalt*142.));
   float saltDust=.17*(grit.a-.5)+.26*(flour.a-.5)+.28*(seedSalt-.5)*fineSalt;
   float dampSalt=saltFlood*(1.-smoothstep(.029,.053,saltWorld.y+.006*(grit.b-.5)));
   float floodSalt=saltFlood*(1.-smoothstep(.020,${lo},saltWorld.y));
   vec3 saltFlat=mix(vec3(.62,.68,.745),vec3(.855,.794,.72),.68*wall.b+.32*grit.b);
   vec3 saltAlbedo=mix(saltFlat,vec3(.99,.987,.967),clamp(ridgeSalt,0.,1.));
   saltAlbedo*=1.+saltDust-.28*gutter-.36*splitSalt*grit.b-.29*branchSalt;
   diffuseColor.rgb*=saltAlbedo*mix(vec3(1.),vec3(.48,.57,.65),dampSalt);
  `).replace("#include <normal_fragment_maps>",`
   #include <normal_fragment_maps>
   // Screen derivatives of physical relief converted to a surface gradient.
   vec3 saltDx=dFdx(saltWorld),saltDy=dFdy(saltWorld);
   float saltBump=(.013*ridgeSalt-.004*gutter-.004*splitSalt-.002*branchSalt+.003*flour.a+.004*grit.a)*closeSalt;
   vec2 slopeSalt=(dFdx(saltBump)*saltDy.zx-dFdy(saltBump)*saltDx.zx)*vec2(1.,-1.);
   float detSalt=saltDx.x*saltDy.z-saltDx.z*saltDy.x;
   slopeSalt*=sign(detSalt)/max(abs(detSalt),1.e-9);
   slopeSalt+=.26*fineSalt*(vec2(seedSalt,fract(seedSalt*23.))-.5);
   normal=normalize(normal-mat3(viewMatrix)*vec3(slopeSalt.x,0.,slopeSalt.y));
   roughnessFactor=mix(.91-.16*wall.g,.48,dampSalt)+.32*floodSalt;
  `).replace("#include <opaque_fragment>",`
   vec3 saltHalf=normalize(saltSun+normalize(cameraPosition-saltWorld)+vec3(0.,.0001,0.));
   float sparkleSalt=smoothstep(.979,1.,dot(normal,mat3(viewMatrix)*saltHalf));
   outgoingLight+=saltRay*(sparkleSalt*sparkleSalt*step(.946,seedSalt)*fineSalt*3.8*
     smoothstep(.0,.09,saltSun.y)*(1.-.94*floodSalt));
   #include <opaque_fragment>`)},r}function fo(e){let o=e?36:48,t=[],r=[],s=new Map,i=.125,l=0;for(let v=0;v<14;v++,i*=2){let M=function(c,p){let d=i*(ze(p)===x?c-(c&1):c),w=i*(ze(c)===x?p-(p&1):p),y=d*2097152+w,_=s.get(y);return _===void 0&&(_=t.length/2,t.push(d,w),s.set(y,_)),_},b=function(c,p,d){c!==p&&c!==d&&p!==d&&r.push(c,p,d)},x=v<3?o:rt(12,l+4+(l&1));for(let c=-x;c<x;c++)for(let p=-x;p<x;p++){if(p>=-l&&p<l&&c>=-l&&c<l)continue;let d=M(p,c),w=M(p,c+1),y=M(p+1,c),_=M(p+1,c+1);p===x-1&&c===x-1?(b(d,w,_),b(d,_,y)):(b(d,w,y),b(y,w,_))}l=x/2}let a=new se,h=new Float32Array(t.length*1.5);a.setIndex(r),a.setAttribute("position",new Be(h,3).setUsage(lt));let m=new Float32Array(t.length/2),C,f;function T(v){let x=Ae(v.position.x/2)*2,M=Ae(v.position.z/2)*2;if(x===C&&M===f)return;let b=(x-C)*2097152+M-f;for(let c=0,p=0;c<t.length;c+=2,p+=3){let d=x+t[c],w=M+t[c+1],y=rt(ze(d)/208,ze(w)/64),_=s.get(t[c]*2097152+t[c+1]+b);h[p]=d,h[p+2]=w,h[p+1]=_===void 0?le(pe(d,w),-.03,ce(y,1,1.55)):m[_]}for(let c=0;c<m.length;c++)m[c]=h[3*c+1];C=x,f=M,a.attributes.position.needsUpdate=!0,a.computeVertexNormals(),a.computeBoundingSphere()}return{g:a,tick:T}}function zt({root:e,low:o,light:t,camera:r},s){let{g:i,tick:l}=fo(o);l(r||{position:{x:0,z:0}});let a=new J(i,mo(t,s));return a.name="Costra · pressure ridges and brine pockets",a.receiveShadow=!0,e.add(a),{depthMap:xo(),tick:l}}var we=Math.PI/180;function ho(){let e=105671,o=new Uint8Array(32**3);for(let r=0;r<o.length;r++)e=Math.imul(e,1664525)+1013904223>>>0,o[r]=e>>>24;let t=new ct(o,32,32,32);return t.format=Pe,t.wrapS=t.wrapT=t.wrapR=Ue,t.minFilter=t.magFilter=de,t.needsUpdate=!0,t}var go=`
 varying vec3 world,localPoint,localRay,ray;
 void main(){
  world=(modelMatrix*vec4(position,1.)).xyz;
  vec4 eye=modelViewMatrix*vec4(position,1.);
  ray=eye.xyz*mat3(viewMatrix);
  // Inverse linear transform of the view ray, including non-uniform scale.
  // The box entry and the ray are in the same space in either render pass.
  mat3 m=mat3(modelViewMatrix);
  vec3 scale2=vec3(dot(m[0],m[0]),dot(m[1],m[1]),dot(m[2],m[2]));
  localRay=(eye.xyz*m)/scale2;
  localPoint=position;
  gl_Position=projectionMatrix*eye;
 }
`,qt=`
 uniform highp sampler3D lattice;
 uniform vec3 sun;
 uniform float seconds;
 varying vec3 world,localPoint,localRay,ray;
 float noiseAt(vec3 p){
  vec3 f=fract(p);
  return textureLod(lattice,(floor(p)+f*f*(3.-2.*f)+.5)/32.,0.).r;
 }
 // Linear radiances. Upper ice sees the direct beam before the cloud bases.
 vec3 scatterLight(float lit,float high,float rim){
  float twilight=smoothstep(-.18,.012,sun.y+.025*high);
  float day=smoothstep(.047,.305,sun.y);
  float rose=smoothstep(-.113,-.015,sun.y+.031*high);
  float forwardGlow=pow(max(dot(normalize(ray),sun),0.),8.);
  vec3 night=mix(vec3(.012,.019,.047),vec3(.046,.062,.111),lit);
  vec3 base=mix(vec3(.104,.089,.207),vec3(.253,.145,.251),rose);
  base+=forwardGlow*vec3(.155,.057,.026);
  vec3 top=mix(vec3(.395,.22,.414),vec3(1.39,.512,.294),rose);
  top+=rose*forwardGlow*vec3(.68,.375,.125);
  vec3 dawn=mix(base,top,lit)+rim*rose*vec3(.71,.344,.15);
  vec3 noon=mix(vec3(.389,.462,.604),vec3(1.5,1.48,1.43),lit)+rim*.47;
  return mix(night,mix(dawn,noon,day),twilight);
 }
`,Ot=`
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
 }
`,vo=`${qt}
 void main(){
  vec3 d=normalize(localRay);
  float mid=-dot(localPoint,d);
  float delta=mid*mid+1.-dot(localPoint,localPoint);
  if(delta<=0.)discard;
  float halfChord=sqrt(delta),stepSize=2.*halfChord/float(STEPS);
  vec3 p=localPoint+d*(mid-halfChord+.5*stepSize);
  vec3 wind=vec3(-.89,.048,.34)*seconds;
  vec3 uv=(world+wind)*vec3(.006,.009,.006);
  vec3 slope=ray/length(localRay)*vec3(.006,.009,.006);
  vec3 du=slope*stepSize;
  uv+=slope*(mid-halfChord+.5*stepSize);
  vec3 beam=.72*sun+vec3(0.,.41,0.);
  float mass=0.,lightSum=0.;
  for(int i=0;i<STEPS;i++){
   float edge=1.-dot(p,p);
   float core=noiseAt(uv);
   float roll=noiseAt(uv*2.38+vec3(2.,7.,seconds*.004));
   float curl=noiseAt(uv*6.18+roll*.71);
   float billow=.59*core+.28*roll+.13*curl;
   float rho=smoothstep(.47,.73,billow+.32*edge-.14)*smoothstep(0.,.29,edge);
   rho*=smoothstep(-.78,-.39,p.y+.19*(roll-.5));
   float intercepted=(1.-mass)*(1.-exp(-rho*stepSize*2.15));
   float shadow=noiseAt(uv+beam);
   float lit=clamp(.39+.45*p.y+.89*(billow-shadow)+.24*(1.-rho),0.,1.);
   lightSum+=intercepted*lit;
   mass+=intercepted;
   p+=stepSize*d;uv+=du;
  }
  float rim=(1.-mass)*smoothstep(.04,.38,mass);
  vec3 rgb=scatterLight(lightSum/max(.001,mass),0.,rim);
  gl_FragColor=vec4(rgb,mass*.88);
 ${Ot}`,yo=`${qt}
 void main(){
  float radius=length(world.xz);
  float fade=smoothstep(800.,2300.,radius)*(1.-smoothstep(6700.,9800.,radius));
  vec2 q=mat2(.82,-.572,.572,.82)*world.xz-vec2(2.45,.39)*seconds;
  float bend=noiseAt(vec3(q*.00064,5.2));
  q.y+=480.*bend;
  vec3 uv=vec3(q*vec2(.00047,.0029),11.6);
  float curl=noiseAt(uv);
  float silk=noiseAt(uv*3.4+curl*.84);
  float thread=noiseAt(uv*8.7+silk*.47);
  float plume=smoothstep(.48,.83,.28*bend+.39*curl+.21*silk+.12*thread);
  gl_FragColor=vec4(scatterLight(.55+.36*silk,1.,.17),fade*plume*.41);
 ${Ot}`;function So(e){let o=[],t=[],r=[];for(let[l,a,h,m]of[[221,7,3220,.24],[229,3.5,2970,.13],[248,4.2,2740,.32],[252.8,2,2670,.14],[265,2.7,3140,.18]]){let C=Math.ceil(a*19);for(let f=0;f<=C;f++){let T=2*f/C-1,v=l+a*T,x=v*we,M=.7+.19*Math.sin(1.81*v)+.088*Math.sin(5.6*v)+.048*Math.cos(14.7*v),b=h*we*m*(1-T*T)*M;for(let c=0;c<=6;c++){let p=(c-4)/4,d=.5+.5*Math.sin(v*6.1+p*3.7),w=h*(1+.014*Math.cos(v*1.7)+p*(.046+.014*d)),y=.031+b*(1-Math.abs(p)*(p>0?2:1))**2-2.5*Math.abs(p)-.5,_=o.length/3;o.push(w*Math.sin(x),y,-w*Math.cos(x)),t.push(.116+.079*d,.077+.04*d,.107+.029*d),f&&c&&r.push(_-8,_-1,_,_-8,_,_-7)}}}let s=new se;s.setAttribute("position",new ie(o,3)),s.setAttribute("color",new ie(t,3)),s.setIndex(r),s.computeVertexNormals();let i=new J(s,new ee({vertexColors:!0,side:De,roughness:1}));i.name="Salar · western outcrops",e.add(i)}function Ht({root:e,light:o,low:t}){So(e);let r={sun:new ve(o.sun),seconds:o.clock,lattice:new ve(ho())},s=C=>new ke({uniforms:r,defines:{STEPS:t?8:13},vertexShader:go,fragmentShader:C,transparent:!0,depthWrite:!1});function i(C,f,T,v){let x=new J(f,T);return x.name=C,x.userData.noHorizon=!0,x.renderOrder=v,e.add(x),x}let l=i("Altiplano · ice streamers",new Tt(800,9800,64),s(yo),-34);l.rotation.x=Math.PI/2,l.position.y=1390;let a=new Ce(2,2,2),h=s(vo),m=[[16,3450,433,1260,163,414,8],[56,2120,490,790,182,318,-16],[83,3840,454,1350,228,473,10],[98,2780,358,710,112,317,-8],[106,1980,533,584,99,204,18],[132,3710,478,1220,156,389,-9],[149,2430,378,907,168,327,12],[178,4060,339,1020,135,464,-17],[209,2270,510,760,201,387,4],[240,3530,501,1310,230,415,12],[263,1760,577,571,141,223,-19],[282,3980,394,1060,192,401,-6],[309,2850,469,742,106,308,18],[336,2080,529,836,226,301,-10]];for(let[C,f,T,v,x,M,b]of m){let c=i("Altiplano · cloud bank",a,h,-25-f/1e3);c.position.set(f*Math.sin(C*we),T,-f*Math.cos(C*we)),c.rotation.y=-(C+b)*we,c.scale.set(v,x,M)}}var{sin:Te,cos:fe,PI:he,max:jt,hypot:Wt}=Math,qe=2*he,N=2106153,_e=2566186,oe=7829888,ue=12828591,Oe=1053721,re=[-1,1],He=[-1.46,1.45],Re=.847;function Vt(){let e=[],o=[],t=[],r=[],s=[],i=new te,l=new be,a=new be,h=new be;function m(v,x,M,b=0){e.push(...v),t.push(a.x,a.y,a.z),i.setHex(x).toArray(o,o.length),r.push(M,b)}function C(v,x,M,b,c,p=.45,d=0){let w=e.length/3;a.fromArray(x).sub(l.fromArray(v)).cross(h.fromArray(b).sub(l)).normalize();for(let y of[v,x,M,b])m(y,c,p,d);s.push(w,w+1,w+2,w,w+2,w+3)}function f(v,x,M,b,c,p,d,w,y=.45,_=0,F=0,G=0,S=0,U=-1/0){let R=e.length/3,q=new St().setFromEuler(new pt(S,G,F,"YZX"));for(let k=0;k<v.attributes.position.count;k++)l.fromBufferAttribute(v.attributes.position,k).multiply(h.set(c,p,d)).applyQuaternion(q),a.fromBufferAttribute(v.attributes.normal,k).applyQuaternion(q),m([x+l.x,jt(U,M+l.y),b+l.z],w,y,_);for(let k of v.index.array)s.push(R+k)}function T(v,x,M,b=!0){let c=new se;for(let[d,w,y]of[["position",e,3],["normal",t,3],["color",o,3],["finish",r,2]])c.setAttribute(d,new ie(w,y));c.setIndex(s),c.computeBoundingSphere();let p=new J(c,x);p.name=M,p.castShadow=p.receiveShadow=b,v.add(p)}return{quad:C,solid:f,mesh:T}}function To(){let e=new ee({vertexColors:!0});return e.onBeforeCompile=o=>{let t=`varying vec3 vCoach; varying vec2 vFinish;
`;o.vertexShader=t+`attribute vec2 finish;
`+o.vertexShader.replace("#include <begin_vertex>",`
   #include <begin_vertex>
   vCoach=position; vFinish=finish;`),o.fragmentShader=t+`
   float saltRand(vec2 uv){
    vec3 p=fract(uv.xyx*vec3(.1031,.11369,.13787));
    p+=dot(p,p.yzx+19.19);return fract((p.x+p.y)*p.z);
   }
   float saltMist(vec2 q){
    vec2 p=floor(q),f=fract(q); f=f*f*(3.-2.*f);
    return mix(mix(saltRand(p),saltRand(p+vec2(1,0)),f.x),
               mix(saltRand(p+vec2(0,1)),saltRand(p+vec2(1)),f.x),f.y);
   }
`+o.fragmentShader.replace("#include <color_fragment>",`
    #include <color_fragment>
    vec2 q=vec2(vCoach.x+.73*vCoach.z,vCoach.y);
    float fine=1.-smoothstep(.005,.035,length(fwidth(q)));
    float plume=1.-smoothstep(.02,.58,abs(abs(vCoach.x+.26+.52*q.y)-1.45));
    float spray=saltMist(q*vec2(18.,32.));
    float fleck=saltMist(q*123.);
    float drip=saltMist(q*vec2(83.,6.));
    float tide=.56+.20*plume+.16*(spray-.5)+.12*(drip-.5);
    float crust=(1.-smoothstep(tide-.26,tide+.25,q.y))*(.046+fine*(.19*spray*drip+.52*smoothstep(.76,.95,fleck)));
    float wet=(1.-smoothstep(.08,.81,q.y))*(.68+.32*drip);
    diffuseColor.rgb=mix(diffuseColor.rgb*(1.-.32*wet),vec3(.76,.705,.63),crust);
    diffuseColor.rgb*=.68+.32*smoothstep(.15,.84,q.y);`).replace("#include <roughnessmap_fragment>","float roughnessFactor=clamp(vFinish.x-.29*wet+.43*crust,.12,1.);").replace("#include <metalnessmap_fragment>","float metalnessFactor=vFinish.y;")},e}function Co(){let e=new ee({color:4809589,roughness:.113,transparent:!0,opacity:.48,depthWrite:!1});return e.onBeforeCompile=o=>{o.fragmentShader=o.fragmentShader.replace("#include <opaque_fragment>",`
   float edge=1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.);
   diffuseColor.a+=.5*edge*edge;
   #include <opaque_fragment>`)},e}function Mo(e,o,t,r){let s=[],i=[],l=[];function a(C,f,T,v,x){let M=r?8:16,b=r?6:12;for(let c=0;c<=b;c++)for(let p=0;p<=M;p++){let d=2*p/M-1,w=2*c/b-1,y=C+T*d,_=f+v*w,F=s.length/3;s.push(y,o(y,_)+.004,_),i.push(.012,.015,.022,x*jt(0,1-d*d-w*w)**2),p&&c&&l.push(F,F-M-1,F-1,F-1,F-M-1,F-M-2)}}a(0,0,2.75,1.52,.63);for(let C of He)for(let f of re)a(C,f*Re,.67,.46,.57),a(C,f*Re,.32,.22,.9);let h=new se;h.setAttribute("position",new ie(s,3)),h.setAttribute("color",new ie(i,4)),h.setIndex(l);let m=new J(h,t);m.name="Salt bed · contact",m.renderOrder=-21,m.userData.noHorizon=!0,e.add(m)}function Kt(e,o){let{root:t,low:r}=e,s=[],i=[],l=To(),a=Co(),h=new ee({vertexColors:!0,roughness:.55}),m=new ft({vertexColors:!0,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),C=new Ce,f=new Map,T=new Ct(.335,.006,4,r?24:40);function v(b){return f.has(b)||f.set(b,new it(1,1,1,b).rotateX(he/2)),f.get(b)}function x(b,c,p,d,w){let y=fe(p),_=Te(p),F=new Ee,G=new Ee,S=new Ee,U=(g,B)=>{let D=b+y*g+_*B,E=c-_*g+y*B;return[D,o(D,E),E]},R=He.flatMap(g=>re.map(B=>U(g,Re*B)));s.push(...R);let q=R.reduce((g,B)=>g+B[1]*.25,0),k=(g,B)=>U(g,B)[1]-q;F.position.set(b,q,c),F.rotation.y=p,F.name="Colchani · 4×4",F.add(G,S),t.add(F),i.push({base:F,near:G,far:S}),Mo(G,k,m,r);for(let g of[!1,!0]){let B=Vt(),D=g?Vt():B,{quad:E,solid:z}=B,u=(...n)=>z(C,...n),O=(n,P,A,W,V,I,$=.4,Q=0,ge=g?r?20:32:12,H=0,X=-1/0)=>z(v(ge),n,P,A,W,W,V,I,$,Q,0,H,0,X),ae=(n,P,A,W,V,I,$,Q,ge=.43,H=0)=>u((n+A)/2,(P+W)/2,V,Wt(A-n,W-P),I,$,Q,ge,H,Math.atan2(W-P,A-n)),Z=(...n)=>D.quad(...n,2702409,.15);u(0,.604,0,4.48,.384,1.29,Oe),u(0,.762,0,1.87,.548,1.848,d,.28);for(let n of He){let P=.405+k(n,0);if(O(n,P,0,.071,1.69,N,.6,0,10),g){O(n,P,0,.148,.24,N),u(n,.785,0,1.06,.347,1.634,Oe);for(let A of re){let W=.573*A,V=.405+k(n,Re*A);ae(n,V,n+.17,.72,W,.062,.062,10050351);for(let I of re)for(let $=0;$<3;$++){let Q=.589-.102*$;ae(n,V-.069+.017*$,n+I*Q,.45,W,.016,.094,oe)}}}}u(-.42,1.081,0,3.68,.244,1.852,d,.29),u(1.829,1.055,0,1.032,.227,1.842,d,.29,0,-.038),u(1.811,1.171,0,1.035,.076,1.727,d,.26,0,-.052),u(-2.114,.753,0,.338,.555,1.842,d,.29),u(2.154,.75,0,.354,.542,1.826,d,.29),u(-.68,1.862,0,3.075,.11,1.731,d,.29),u(-.68,1.916,0,2.94,.04,1.601,d,.29),u(-.68,1.801,0,3.035,.025,1.682,N),Z([1.337,1.193,-.88],[.805,1.815,-.836],[.805,1.815,.836],[1.337,1.193,.88]),Z([-2.258,1.193,.88],[-2.165,1.815,.836],[-2.165,1.815,-.836],[-2.258,1.193,-.88]);for(let n of re){let P=[[-2.258,1.193,n*.88],[1.337,1.193,n*.88],[.805,1.815,n*.836],[-2.165,1.815,n*.836]];Z(...n>0?P:P.reverse()),u(-.45,1.208,.904*n,3.61,.045,.056,N);for(let[A,W,V]of[[-2.205,-2.116,.155],[-1.064,-1.123,.124],[-.072,-.096,.109],[1.328,.81,.089]])ae(A,1.19,W,1.828,n*.864,V,.094,A<-1?d:N),g&&ae(A,1.188,W,1.823,n*.916,V*.71,.017,A>1?d:N);if(u(-.68,1.839,n*.87,3.09,.034,.046,d,.3),u(-.01,.463,n*.978,1.86,.074,.19,oe,.47,.42),u(1.078,1.325,1.003*n,.123,.069,.281,N),u(1.097,1.405,1.142*n,.135,.172,.248,N,.28,0,0,n*.25),u(-2.283,.993,n*.854,.113,.354,.145,11085085,.19),g){u(1.03,1.408,1.156*n,.018,.143,.214,9809074,.106,.84,0,n*.25),u(-2.291,1.067,n*.856,.111,.074,.15,15309616,.18),u(-2.294,.94,n*.856,.11,.054,.15,ue,.21),u(-.006,.665,.93*n,1.785,.115,.037,oe,.5,.25);for(let A=0;A<3;A++)u(0,.505,n*(.987+A*.033),1.834,.013,.016,N);for(let A of[-.944,-.043,.889])u(A,.852,n*.926,.012,.692,.005,N);for(let A of[-.782,.133])u(A,1.074,.931*n,.205,.063,.026,N),u(A,1.084,.959*n,.173,.032,.043,ue,.27,.68);u(-.47,1.153,.929*n,3.49,.017,.012,oe,.34,.28),u(1.876,1.084,.924*n,.118,.057,.021,14449441,.19);for(let A of[-.936,.093])u(A,1.268,.45*n,.169,.411,.513,3748915,.88,0,.154),u(A-.045,1.474,.45*n,.046,.127,.218,oe),u(A-.064,1.546,.45*n,.148,.181,.311,4801086,.84,0,.146)}for(let A of He){let W=g?r?10:16:6,V=(H,X,Y)=>[A+X*fe(he*H/W),.449+X*Te(he*H/W),n*Y];for(let H=0;H<W;H++){let X=n>0?H:H+1,Y=n>0?H+1:H,at=V(X,.492,1.023),st=V(Y,.492,1.023),Xe=V(X,.567,.938),Ze=V(Y,.567,.938);E(at,Xe,Ze,st,5394772,.49,.13),E(at,st,V(Y,.492,.794),V(X,.492,.794),N),E(Xe,[Xe[0],1.041,n*.92],[Ze[0],1.041,n*.92],Ze,d,.29)}let I=n*Re,$=k(A,I),Q=$+.405;if(O(A,Q,I,.418,.303,_e,.79,0,g?r?24:40:12,0,$),O(A,Q,I+n*.152,.232,.022,ue,.38,.52),O(A,Q,I+n*.169,.128,.044,oe,.39,.45,12),!g)continue;u(A-.498,.348,.866*n,.035,.294,.316,_e,.8,0,-.1),O(A,Q,I+n*.157,.368,.019,_e,.75),z(T,A,Q,I+n*.166,1,1,1,3289652,.73),O(A,Q,I+n*.17,.228,.015,ue,.36,.56),O(A,Q,I+n*.181,.204,.013,oe,.42,.39),O(A,Q,I+n*.193,.084,.034,ue,.31,.56,16),O(A,Q,I+n*.215,.056,.018,N,.48,0,12);for(let H=0;H<6;H++){let X=qe*H/6,Y=X+he/6;O(A+.162*fe(X),Q+.162*Te(X),I+n*.19,.036,.012,Oe,.56,0,8),O(A+.102*fe(Y),Q+.102*Te(Y),I+n*.198,.015,.029,ue,.27,.57,6)}let ge=r?24:40;for(let H=0;H<ge;H++)for(let X of re){let Y=qe*(H+.32*X)/ge;z(C,A+.415*fe(Y),Q+.415*Te(Y),I+X*.077,.031,1.96/ge,.158,H%2?3158066:_e,.78,0,Y,0,.27*X,$)}}}u(2.357,.936,0,.065,.377,1.83,N),u(2.401,.609,0,.212,.219,1.956,oe,.44,.35),u(-2.298,.551,0,.194,.193,1.927,N);for(let n of re)if(u(2.399,.987,n*.665,.073,.206,.353,16772306,.155,.36),u(2.404,.987,n*.869,.077,.208,.061,14714148,.18),u(2.504,.681,n*.499,.099,.524,.073,N,.45,.3,0,0),g){u(2.507,.612,n*.803,.017,.099,.207,Oe),u(2.519,.614,n*.806,.014,.069,.119,ue,.19,.47);for(let P=0;P<9;P++)u(2.438,.987,n*(.51+P*.038),.008,.187,.007,ue,.18,.56);ae(1.334,1.225,1.207,1.375,n*.38,.021,.024,N),u(1.205,1.377,n*.38,.022,.021,.606,N)}if(O(2.519,.936,0,.035,1.11,N,.32,.42,10),g){for(let n=0;n<6;n++)u(2.398,.803+n*.053,0,.028,.018,.945,oe,.35,.42);u(2.349,.42,0,.121,.242,.871,oe,.58,.35,-.553),u(.999,1.233,0,.51,.142,1.658,N),u(.783,1.676,0,.054,.084,.237,N),u(.784,1.759,0,.032,.102,.025,N);for(let n=0;n<14;n++){let P=qe*n/14;u(.619+.082*fe(P),1.308+.139*fe(P),-.451+.161*Te(P),.027,.029,.077,N,.57,0,-.53,0,P)}}if(O(-2.405,1.047,.196,.413,.278,_e,.79,0,g?28:12,he/2),g)for(let n=0;n<(r?24:40);n++){let P=qe*n/(r?24:40);u(-2.405,1.047+.412*fe(P),.196+.412*Te(P),.286,.029,r?.078:.049,_e,.72,0,0,0,P)}O(-2.55,1.047,.196,.214,.022,oe,.47,.45,16,he/2),O(-2.574,1.047,.196,.087,.043,N,.51,0,12,he/2),u(-.668,2.013,0,2.919,.056,1.531,N);for(let n of re){u(-.665,2.158,n*.762,2.94,.034,.035,N);for(let P of[-2.093,-1.224,-.149,.753])u(P,2.047,.75*n,.043,.244,.043,N)}for(let[n,P,A,W]of[[-1.45,1.17,.427,w],[-.366,.91,.317,6446146],[.395,.519,.259,9719855]]){let V=2.035+A;if(u(n,2.035+A*.41,0,P,A*.82,1.313,W,.84),u(n,V-.057,0,P-.095,.114,1.215,W,.87),g)for(let I of re)u(n,V-.062,I*.614,P-.084,.084,.106,W,.84,0,0,0,I*.685),u(n+I*(P*.5-.042),V-.069,0,.099,.078,1.281,W,.84,0,-I*.786);for(let I of re)if(u(n+P*.32*I,2.035+A*.5,0,.052,A+.026,1.337,N,.75),g){u(n,2.142,I*.658,P-.072,.016,.017,3157547);for(let $ of re)u(n+P*.32*$,2.251,I*.675,.059,.044,.018,ue,.48,.45)}}B.mesh(g?G:S,g?l:h,g?"Loaded expedition wagon":"Expedition silhouette"),g&&D.mesh(G,a,"Tinted safety glass",!1)}}x(57,16.8,1.28,15656667,9917751),x(137,77,1.84,13024433,4280152),x(153,95,1.21,9988156,8152656),x(-115,-37,-.54,14537918,8536366),C.dispose(),T.dispose();for(let b of f.values())b.dispose();function M(b){let c=b?.position??b??{x:0,z:0};for(let{base:p,near:d,far:w}of i){let y=Wt(c.x-p.position.x,c.z-p.position.z);p.visible=y<=(r?320:480),d.visible=y<(r?19:32)+(d.visible?4:0),w.visible=!d.visible}}return M(e.camera),{tick:M,wheels:s}}var{abs:Qt,max:We,min:bo,hypot:Xt,PI:Fo}=Math,{smoothstep:Ve}=Me,Le=.031,Ao=`
 varying vec3 vPool;
 void main(){
  vPool=(modelMatrix*vec4(position,1.)).xyz;
  gl_Position=projectionMatrix*viewMatrix*vec4(vPool,1.);
 }`,_o=`
 varying vec3 vPool;
 uniform sampler2D reflection;
 uniform mat4 matrixMirror;
 uniform vec4 prints[COUNT];
 uniform float seconds;
 uniform sampler2D depthMap;
 uniform bool moving;
 void main(){
  vec3 eye=normalize(cameraPosition-vPool);
  vec2 p=vPool.xz;
  float spread=length(fwidth(p));
  float bed=texture2D(depthMap,(p+vec2(208.,64.))/vec2(416.,128.)).r*.16-.06;
  float depth=mix(.031-bed,.061,smoothstep(1.,1.45,max(abs(p.x)/208.,abs(p.y)/64.)));
  float fill=smoothstep(-.002,.008,depth);
  float deep=smoothstep(.002,.045,depth);
  // Dispersive capillary trains. Average waves smaller than a pixel rather
  // than alias them as the view approaches the distant shoreline.
  float gust=smoothstep(.05,1.6,sin(.13*p.x+.18*p.y-.83*seconds)+.71*cos(.32*p.y+.043*p.x-.51*seconds));
  float curl=sin(dot(p,vec2(.68,-.43))-.8*seconds);
  vec2 slope=vec2(.84,.52)*sin(dot(p,vec2(3.8,2.36))-2.53*seconds+curl)*.00087*(1.-smoothstep(.53,3.,spread));
  slope+=vec2(.75,-.66)*sin(dot(p,vec2(14.,-12.))-9.2*seconds+2.*curl)*.0024*(1.-smoothstep(.11,.41,spread));
  slope+=vec2(.38,.91)*cos(dot(p,vec2(17.,42.))-19.6*seconds+curl)*.0035*(1.-smoothstep(.038,.115,spread));
  // A wind front spans metres. At a low solar elevation a pixel covers
  // several metres along the ray but only centimetres across the glint.
  // Filter along the phase gradient; isotropic filtering kills the glint.
  float phase=dot(p,vec2(.39,-.91))-.62*seconds;
  float packet=sin(dot(p,vec2(.092,-.21))-.71*seconds)+.46*cos(.083*p.y-.45*seconds);
  float resolved=1.-smoothstep(.65,3.14,fwidth(phase));
  slope*=(.08+gust*gust*1.5)*deep;
  slope+=vec2(.394,-.919)*(.0025*deep*resolved*smoothstep(.04,1.4,packet))
      *(sin(phase)+.44*sin(phase*2.13+1.7));
  if(moving){
   for(int i=0;i<COUNT;i++){
    vec4 foot=prints[i];
    vec2 d=p-foot.xy;
    float r2=dot(d,d);
    if(foot.w>0.&&r2<2.6){
     float r=sqrt(r2+.00006),u=foot.z-r;
     float packet=smoothstep(-.062,.025,u)*(1.-smoothstep(.033,.42,u));
     slope+=d/r*foot.w*packet*(sin(51.*u+.45)+.29*cos(89.*u))*(1.-smoothstep(.016,.079,spread));
    }
   }
  }
  vec3 n=normalize(vec3(slope.x,1.,slope.y));
  vec3 ray=reflect(-eye,n);
  vec4 clip=matrixMirror*vec4(ray,0.);
  vec2 uv=clip.xy/clip.w*.5+.5;
  vec2 edge=abs(uv-.5);
  if(max(edge.x,edge.y)>.485){
   vec4 still=matrixMirror*vec4(-eye.x,eye.y,-eye.z,0.);
   uv=mix(uv,still.xy/still.w*.5+.5,smoothstep(.485,.502,max(edge.x,edge.y)));
  }
  vec3 sky=texture2D(reflection,uv).rgb;
  // Fresnel + attenuation through a white, scattering salt bed. The solar
  // image lives in the capture itself, so a mountain or truck occludes it.
  float mu=clamp(dot(eye,n),.0,1.);
  float grazing=pow(1.-mu,3.4);
  float veil=mix(mix(.045,.245,deep),1.,grazing);
  veil=mix(veil,.991,(1.-smoothstep(.028,.237,mu))*smoothstep(.001,.018,depth));
  vec3 tint=mix(vec3(.67,.79,.86),vec3(.955,.969,.985),1.-mu);
  float wake=min(1.,length(slope)*24.);
  gl_FragColor=vec4(sky*tint,fill*min(1.,veil+.155*wake));
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
 }`;function Zt({root:e,low:o,renderer:t,camera:r,light:s},i,l){let a=new vt,h=new Mt,m=new Ft(1,1,{type:t?.extensions?.has?.("EXT_color_buffer_float")?ut:Ie,minFilter:de,magFilter:de,generateMipmaps:!1}),C=new mt,f=Array.from({length:o?10:18},()=>new bt(0,0,0,0)),T=new ve(!1),v=new ke({transparent:!0,depthWrite:!1,vertexShader:Ao,fragmentShader:_o,defines:{COUNT:f.length},uniforms:{seconds:s.clock,depthMap:{value:i},reflection:{value:m.texture},matrixMirror:{value:C},prints:{value:f},moving:T}}),x=new J(new yt(18e3,18e3,8,8).rotateX(-Fo/2),v);e.add(x),x.name="Espejo · shallow brine",x.position.y=Le,x.renderOrder=-20,x.userData.noHorizon=!0;let M=0,b=1;x.onBeforeRender=(S,U,R)=>{if(R!==r||S.getRenderTarget())return;S.getDrawingBufferSize(h);let q=bo(1,Math.sqrt((o?415e3:126e4)*b/We(1,h.x*h.y))),k=We(1,Math.round(h.x*q)),g=We(1,Math.round(h.y*q));m.setSize(k,g),a.near=R.near,a.far=R.far,a.fov=R.fov,a.aspect=R.aspect,a.zoom=R.zoom*.958,a.updateProjectionMatrix();let B=a.matrix.copy(R.matrixWorld).elements;B[1]*=-1,B[4]*=-1,B[6]*=-1,B[9]*=-1,B[13]=2*Le-B[13],a.matrix.decompose(a.position,a.quaternion,a.scale),a.updateMatrixWorld(!0);let D=a.projectionMatrix.elements,E=Qt(B[1])/D[0]+Qt(B[5])/D[5]-B[9]+(B[13]-Le)/R.far;if(E<=1e-5)return;let z=2/E;D[2]=z*B[1],D[6]=z*B[5],D[10]=1+z*B[9],D[14]=z*(B[13]-Le),a.projectionMatrixInverse.copy(a.projectionMatrix).invert(),C.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse);let{autoUpdate:u,needsUpdate:O}=S.shadowMap;try{x.visible=!1,S.shadowMap.autoUpdate=!1,S.shadowMap.needsUpdate=!1,S.setRenderTarget(m),S.render(U,a)}finally{S.setRenderTarget(null),S.shadowMap.autoUpdate=u,S.shadowMap.needsUpdate=O,x.visible=!0}};let c=f.map(()=>({time:-1/0})),p=new Map,d=0;function w(){T.value=!1,p.clear();for(let S of c)S.time=-1/0;for(let S of f)S.w=0}function y(S,U,R){let q=Le-pe(S,U);if(q<=0)return;let k=c[d];k.time=M,k.speed=Math.sqrt(9.81*q),k.strength=R*Ve(q,0,.014),f[d].set(S,U,.09,0),d=(d+1)%f.length}function _(S,{x:U,z:R},q,k){let g=p.get(S);if(!g){p.set(S,{x:U,z:R,step:.35,side:1,air:q});return}let B=U-g.x,D=R-g.z,E=Xt(B,D);if(E>1.5)g.step=.35;else if(!q){if(g.air)y(U,R,.059),g.step=0;else if(E>1e-4){let z=Ve(E/We(k,.001),3,6),u=.6+.29*z;g.step+=E,g.step>=u&&(g.step-=u,g.side=-g.side,y(U-.102*g.side*D/E,R+.102*g.side*B/E,.028+.012*z))}}g.x=U,g.z=R,g.air=q}function F({t:S,dt:U,p:R,airborne:q=!1,playing:k=!1,quality:g=1,others:B}){if(M=S,b=g,!x.visible||k||!R){p.size&&w();return}if(_(null,R,q,U),B){for(let[D,E]of B)Xt(E.x-R.x,E.z-R.z)<18&&_(D,E,E.lift>.005,U);for(let D of p.keys())D!==null&&!B.has(D)&&p.delete(D)}T.value=!1;for(let D=0;D<f.length;D++){let E=c[D],z=M-E.time,u=f[D];if(z<0||z>=2.12){u.w=0;continue}u.z=.092+z*E.speed,u.w=E.strength*Ve(z,0,.046)*(1-Ve(z,.12,2.12))/(1+z*.75),u.w>0&&(T.value=!0)}}let G={label:"얕은 물",on:!0,change(S){x.visible=G.on=!!S,l.value=S?1:0,w()}};return{option:G,tick:F,dispose(){m.dispose()}}}var{sin:K,cos:ne,abs:Ke,min:$t,max:Yt,exp:Jt,hypot:eo,PI:nt}=Math,{lerp:to,clamp:Bo,smoothstep:je}=Me,oo=nt/180,Qe=2*nt;function xe(e,o){let t=Math.imul(e,16391)^Math.imul(o,65537)^105671;return t=Math.imul(t^t>>>16,73244475),t=Math.imul(t^t>>>16,73244475),((t^t>>>16)>>>0)/4294967296}function ro(e,o,t){let r=new se;return r.setAttribute("position",new ie(e,3)),r.setAttribute("color",new ie(o,3)),r.setIndex(t),r.computeVertexNormals(),r}function no(e,o,t,r,s=!1,i=s){let l=new J(t,r);return l.name=o,l.castShadow=s,l.receiveShadow=i,e.add(l),l}function Go({root:e,low:o},t){let r=new ee({vertexColors:!0,roughness:1,side:De}),s=new te(5589076),i=new te(11761750),l=new te(8811640),a=new te;function h(m,C,f,T,v){let x=[],M=T+1,b=[],c=[],p=[],d=[0];for(let y=0;y<m.length-2;y+=2){let _=m[y],F=m[y+2],G=Math.ceil((F-_)/(_>=109&&_<120?.09:f));for(let S=0;S<G;S++)x.push([y,S/G])}x.push([m.length-4,1]);for(let y=0;y<x.length;y++){let[_,F]=x[y],G=to(m[_],m[_+2],F),S=oo*G;(y&&y===x.length-1||G-m[0]>25*d.length)&&d.push(y);let U=to(m[_+1],m[_+3],F),R=K(G*2.8+v)+.46*K(G*7.1)+.22*ne(G*15.4-v),q=U+.038*$t(1,Yt(U,0)*2.7)*R*K(F*nt),k=C*(1+.041*ne(G*.63)+.025*K(G*1.58+v));for(let g=0;g<=T;g++){let B=(g-T+2)/(T-2),D=1+$t(0,B),E=G+.85*B*K(.87*G-v)+1.7*B,z=.58*Ke(K(E*2.1+v))+.28*Ke(K(E*4.93))+.14*Ke(ne(E*10.8)),u=k*(1+B*(B>0?.65:.285+.045*z)),O=B<=0?D*D*(1+B*(1.65-2.1*z)):1-8*B,ae=t+Math.tan(q*oo)*k*O-8*(1-D)-Yt(0,B)*90,Z=b.length/3;b.push(K(S)*u,ae,-ne(S)*u);let n=K(8*D+.74*R+.52*G)+.45*ne(24*D+E*2.2);a.copy(s).lerp(l,.22+.63*z).lerp(i,Bo(D*.34+n*.21,0,.8)),a.multiplyScalar(.59+.47*z+.09*K(E*19+g)).toArray(c,Z*3),y&&g&&p.push(Z-M-1,Z-1,Z,Z-M-1,Z,Z-M)}}let w=ro(b,c,p);for(let y=1;y<d.length;y++){let _=d[y-1],F=d[y],G=new se;for(let[S,U]of Object.entries(w.attributes)){let R=U.array.slice(_*M*3,(F+1)*M*3);G.setAttribute(S,new Be(R,3))}G.setIndex(p.slice(_*T*6,F*T*6).map(S=>S-_*M)),no(e,v===3?"Tunupa · eroded crater":"Cordillera oriental · serranía Intersalar",G,r)}w.dispose()}h([-12,-.2,-5,.09,0,.18,10,.27,20,.25,30,.36,35,.69,40,1.26,43,.91,47,.83,50,1.08,52,.94,56,.98,59,1.08,62,1.23,65,1.55,67,1.84,69,2.02,70,1.96,71,2.1,73,1.73,75,1.49,77,1.27,79,1.33,82,1.38,85,1.02,87,1.16,90,1.02,92,.96,95,1.09,97,1.16,99,1.04,102,1.23,104,1.08,106,1.14,109,.93,110,.82,113,.78,114,.754,114.65,.738,115,.738,116,.633,117,.53,120,.56,124,.32,128,.22,132,.24,135,.18,139,.09,146,-.13],2630,o?.3:.17,o?7:10,2),h([11,-.13,33,.17,45,.31,50,.48,57,.37,67,.81,73,.59,82,.74,89,.43,94,.31,102,.52,108,.39,116,.17,124,.12,134,-.17],1640,o?.36:.21,o?6:8,4),h([280,-.2,293,.11,299,.09,302,.19,305,.26,306.8,.56,307.3,.61,307.5,.56,307.7,.71,308.15,.65,308.6,.49,310,.29,314,.21,321,.12,334,-.15],2930,o?.22:.13,7,3)}function wo(e,o){let t=new ee({vertexColors:!0,roughness:.88});return t.onBeforeCompile=r=>{Object.assign(r.uniforms,{uUyuniFlood:o,uUyuniSun:{value:e.sun},uUyuniRay:e.solarRGB}),r.vertexShader=`
   attribute vec2 crust;
   varying vec3 vSalt;
   varying vec2 vWall;
  `+r.vertexShader.replace("#include <begin_vertex>",`
   #include <begin_vertex>
   vWall=crust;
   vSalt=(modelMatrix*vec4(position,1.)).xyz;`),r.fragmentShader=`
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
`+r.fragmentShader.replace("#include <color_fragment>",`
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
    #include <opaque_fragment>`)},t.customProgramCacheKey=()=>"uyuni-halita-1",t}function Ro({low:e,root:o},t,r){let s=[],i=[],l=[],a=new te(16776695),h=new te(10329509),m=new te,C=[[6.92,-12.43,1.15,.81],[11.7,-12.78,1.03,.72],[16.44,-13.26,1.23,.79],[22.5,-14.22,.89,.62],[27.8,-14.5,1.08,.78],[33,-15.2,1.02,.73],[39,-15.75,1.18,.71],[9.6,-18.6,.94,.69],[14.6,-19.1,1.13,.66],[20.4,-19.4,1.18,.83],[25.4,-19.9,.9,.65],[30.4,-20.55,1.12,.74],[35.6,-21,1.25,.83],[41,-21.4,.91,.62],[47.6,-21.7,1.15,.74]];for(let T=0;T<C.length;T++){let[v,x,M,b]=C[T],c=T<3||T===7,p=c?e?26:50:e?13:22,d=c?e?10:17:e?6:9,w=s.length/3,y=xe(T,37)*Qe;for(let F=0;F<=d;F++){let G=F/d;for(let S=0;S<p;S++){let U=S/p*Qe,R=U+y,q=Jt(-9*(1-ne(R-.6))-13*(G-.42)**2),k=.064*K(R*3)+.044*K(5*R+1)+.033*ne(11*U+y+G),g=xe(F+30*T,S)-.5,B=Ke(K(R*4+.57*K(3*R)+G*.62)),D=(1-je(B,.04,.48))*je(G,.04,.24)*(1-je(G,.59,.91)),E=Jt(-(((G-.12-.032*K(R*4))/.07)**2)),z=M*(.082+.98*(1-G)**1.18)*(1+k-.2*q+g*.11-.083*D+.069*E),u=v+z*ne(U)+G*.134*ne(y),O=x+.92*z*K(U)+G*.137*K(y),ae=b*G-.061*(1-G)**7+.036*g+.023*k;s.push(u,ae,O),m.copy(h).lerp(a,.26+.73*je(G,.03,.33)),m.multiplyScalar(.95+g*.175-.24*q+k*.27-.16*D+.09*E).toArray(i,i.length);let Z=w+F*p+S,n=w+F*p+(S+1)%p;F&&l.push(Z-p,Z,n,Z-p,n,n-p),c&&F>0&&xe(F-81*T,S)>.76&&r.push([u,ae,O,.011+.022*xe(S,F)])}}let _=s.length/3;s.push(v+.134*ne(y),b+.012,x+.137*K(y)),a.toArray(i,i.length);for(let F=0;F<p;F++)l.push(_,_-p+(F+1)%p,_-p+F);if(c)for(let F=0;F<(e?48:112);F++){let G=Qe*xe(F+56,T),S=M*(.74+.89*xe(T-18,F)**2),U=v+ne(G)*S,R=x+K(G)*S;r.push([U,pe(U,R)+.006,R,.009+.047*xe(F,T+56)**2])}}let f=ro(s,i,l);f.setAttribute("crust",new Be(new Float32Array(f.attributes.position.count*2),2)),no(o,"Parvas de Colchani · hand-heaped salt",f,t,!0)}function Lo({root:e},o){let t=new xt(new Ce(1,1,1),new ee({roughness:.31,metalness:.025}),o.length),r=new gt,s=new te;for(let i=0;i<o.length;i++){let[l,a,h,m]=o[i],C=xe(i,-2),f=xe(i,24);r.position.set(l,a,h),r.rotation.set(C-.46,Qe*f,.59*K(i*41)),r.scale.set(m*1.52,m*(.75+C),m*(.87+.35*f)),r.updateMatrix(),t.setMatrixAt(i,r.matrix),t.setColorAt(i,s.setRGB(.78+.21*C,.79+.18*f,.8+.17*C))}t.name="Halita · cubic efflorescence",t.receiveShadow=!0,e.add(t)}function Do(e){let o,t="염전 산책";function r(s,i){s.clear(),o?.remove(),o=document.createElement("dialog"),o.id="uyuniTrail",o.setAttribute("aria-label","우유니 소금 평원"),o.style.cssText="background:#101e32;color:#fff5de;border:1px solid #d6c7a8;border-radius:18px;width:min(355px,90vw);max-height:83dvh;padding:18px;box-sizing:border-box;overflow:auto;margin:auto",o.innerHTML='<strong style="font-size:18px">우유니 소금 평원</strong><p style="font-size:13px;color:#c6d8d4;line-height:1.55">서쪽은 마른 염전, 동쪽은 얕은 물이에요.<br>선택하면 걸어가요. 직접 조작하면 멈춰요.</p>';for(let l of[3,5,4,2,7,1,6,0,-2,-1]){let a=document.createElement("button"),h=Ne[l];if(a.style.cssText="color:inherit;background:#ffffff0c;border:1px solid #ffffff24;display:flex;align-items:center;justify-content:space-between;width:100%;border-radius:10px;min-height:42px;font-size:14px;padding:7px 12px;margin-top:5px",h){a.dataset.stop=l,a.textContent=h.title;let m=document.createElement("span");m.style.color="#ffd396";let C=et(i,h).reduce((f,T,v,x)=>f+eo(T.x-(x[v-1]||i).x,T.z-(x[v-1]||i).z),0);m.textContent=C<.15?"현재 위치":`${Math.round(C)} m`,a.append(m)}else if(l===-2){let m=()=>{a.textContent="얕은 물 · "+(e.on?"켜짐":"꺼짐"),a.setAttribute("aria-pressed",String(e.on))};m(),a.onclick=()=>{e.change(!e.on),m()},o.append(a);continue}else a.textContent="닫기";a.onclick=()=>{o.close(),h&&s.walk(h)},o.append(a)}document.body.append(o),o.showModal()}return{label:t,route:et,open:r,outlook:s=>Ne.find((i,l)=>l!==3&&eo(s.x-i.x,s.z-i.z)<1.3),dispose(){o?.remove()}}}function ao(e){let o=new ve(1),t=[],r=zt(e,o),s=Kt(e,pe);Go(e,pe(0,0)+1.65),Ht(e),Ro(e,wo(e.light,o),t),Lo(e,t);let i=Zt(e,r.depthMap,o),l=Do(i.option),a=e.scene.children.find(f=>f.isDirectionalLight&&f.castShadow),h=a?.target.position.clone(),m=new be;function C(f,T){a&&(m.set(f,0,T).sub(a.target.position),m.lengthSq()!==0&&(a.target.position.add(m),a.position.add(m),e.renderer.shadowMap.needsUpdate=!0))}return{height:pe,nav:Pt,trail:l,photo:Ne[2],tick(f){let T=e.camera.position;C(12*Math.round(T.x/12),12*Math.round(T.z/12)),r.tick(e.camera),s.tick(e.camera),i.tick(f)},dispose(){h&&C(h.x,h.z),l.dispose(),i.dispose()}}}worldResult=ao(worldContext);worldResult.schedule={dawn:1798795637561,rise:1798797077561,contact:1798797319124,full:1798797508542,end:1798797902463};
return worldResult}
