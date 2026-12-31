/*uyuni*/export function build(worldContext){let worldResult;
var be=E("BoxGeometry");var Ce=E("BufferAttribute"),pe=E("BufferGeometry");var ne=E("Color");var bt=E("CylinderGeometry");var Ct=E("Data3DTexture");var it=E("DataTexture");var Ie=E("DoubleSide");var Re=E("DynamicDrawUsage");var At=E("Euler");var ue=E("Float32BufferAttribute");var Ne=E("Group");var Ft=E("HalfFloatType");var ze=E("InstancedMesh");var xe=E("LinearFilter");var wt=E("LinearMipmapLinearFilter");var Ae=E("MathUtils");var _t=E("Matrix4");var re=E("Mesh"),Bt=E("MeshBasicMaterial");var te=E("MeshStandardMaterial");var Gt=E("NoColorSpace");var qe=E("Object3D");var Rt=E("PerspectiveCamera");var Dt=E("PlaneGeometry");var Lt=E("Quaternion");var Oe=E("RedFormat");var He=E("RepeatWrapping");var Pt=E("RingGeometry");var We=E("ShaderMaterial");var Et=E("SphereGeometry");var Ut=E("TorusGeometry");var ve=E("Uniform");var Ve=E("UnsignedByteType");var kt=E("Vector2"),Fe=E("Vector3"),ct=E("Vector4");var It=E("WebGLRenderTarget");function E(e){return worldContext.T[e]}var{abs:zt,min:Xe,max:Ke,hypot:qt}=Math,pt=-180,ut=180,ft=()=>-55,dt=()=>55,Pe=[[6.92,-12.43,1.15,.81],[11.7,-12.78,1.03,.72],[16.44,-13.26,1.23,.79],[22.5,-14.22,.89,.62],[27.8,-14.5,1.08,.78],[33,-15.2,1.02,.73],[39,-15.75,1.18,.71],[9.6,-18.6,.94,.69],[14.6,-19.1,1.13,.66],[20.4,-19.4,1.18,.83],[25.4,-19.9,.9,.65],[30.4,-20.55,1.12,.74],[35.6,-21,1.25,.83],[41,-21.4,.91,.62],[47.6,-21.7,1.15,.74]];function je(e,o,t,r){let i=t*Math.PI/180;return[e-3*Math.sin(i),o-3*Math.cos(i),r]}var Le=[...Pe.map(([e,o,t])=>[e,o,t*1.14+.31]),[57,16.8,3.32],[-115,-37,3.32],je(-5,-19.1,-54,4.92),je(-6.78,31.92,178,4.92),je(-16.84,-31.67,-7,4.92),je(-18.56,32.16,174,3.9)];function Ot(e,o){if(!Number.isFinite(e)||!Number.isFinite(o)||e<pt||e>ut||o<ft()||o>dt())return!1;if(zt(o)<10)return!0;for(let[t,r,i]of Le)if((t-e)**2+(r-o)**2<i*i-1e-8)return!1;return!0}function mo(e,o,t){let r=Ke(1,Math.ceil(qt(o,t)/.13));o/=r,t/=r;for(let i=0;i<r;i++){let s=Ke(pt,Xe(ut,e.x+o)),l=Ke(ft(),Xe(dt(),e.z+t));if(zt(l)>10)for(let[x,d,p]of Le){let a=s-x,u=l-d,C=a*a+u*u;if(C<p*p){let g=(p+3e-4)/Math.sqrt(C);s=x+g*a,l=d+g*u;break}}e.x=s,e.z=l}}function Ht(e,o,t,r,i=!1){let s=t*t+r*r;if(!s)return 1;let l=Xe(1,t?(t>0?ut-e:pt-e)/t:1,r?(r>0?dt()-o:ft()-o)/r:1);for(let x=i?Pe.length:0;x<Le.length;x++){let[d,p,a]=Le[x],u=d-e,C=p-o,g=u*t+C*r;if(g<=0)continue;let T=a*a*s-(u*r-C*t)**2;T>1e-9*s&&(l=Xe(l,(g-Math.sqrt(T))/s))}return Ke(0,l)}var Wt={valid:Ot,move:mo,sight:Ht},Ze=[[-178,0,"마른 소금 평원",307.7,-10,37],[-49,2,"물과 소금의 경계",103,-19,44],[1.45,-10.1,"콜차니 소금꽃",71,-7,42],[0,0,"일출 전망점",114.6,0,21],[51,11,"물가의 탐사차",134,-6,45],[178,0,"동쪽 하늘 거울",114.6,0,28],[-111,-30,"염전의 탐사차",330,-6,44],[-20,10,"투누파 조망",307.7,0,21],[9.4,-15.6,"소금꽃 사이길",84,-13,48],[32,-26,"채염장 뒷물가",155,-9,46],[-62,39,"갈라진 소금 물길",285,-19,48],[27,45,"물 위의 소금섬",104,-12,44]].map(([e,o,t,r,i,s])=>({x:e,z:o,title:t,az:r,pitch:i,fov:s})),Qe=(e,o)=>Ht(e.x,e.z,o.x-e.x,o.z-e.z)===1,lt=(e,o)=>qt(e.x-o.x,e.z-o.z),Nt;function ho(){let e=[],o=[];for(let[t,r,i]of Le)for(let s=0;s<10;s++){let l=s*Math.PI/5,x=(i+.12)/Math.cos(Math.PI/10),d={x:t+x*Math.cos(l),z:r+x*Math.sin(l)};if(!Ot(d.x,d.z))continue;let p=e.length;o.push([]);for(let a=0;a<p;a++)if(Qe(e[a],d)){let u=lt(e[a],d);o[a].push([p,u]),o[p].push([a,u])}e.push(d)}return{points:e,edges:o}}function xt(e,o){if(Qe(e,o))return[o];let{points:t,edges:r}=Nt??(Nt=ho()),i=t.length,s=t.map(p=>Qe(e,p)?lt(e,p):1/0),l=t.map(p=>lt(p,o)),x=new Int16Array(i).fill(-1),d=new Uint8Array(i);for(;;){let p=-1,a=1/0;for(let u=0;u<i;u++)!d[u]&&s[u]+l[u]<a&&(p=u,a=s[u]+l[u]);if(p<0)throw Error("염전 산책 경로를 찾지 못했어요");if(Qe(t[p],o)){let u=[o];for(;p>=0;p=x[p])u.unshift(t[p]);return u}d[p]=1;for(let[u,C]of r[p])s[p]+C<s[u]&&(x[u]=p,s[u]=s[p]+C)}}var{floor:Te,round:_e,min:$e,max:gt,abs:ae,imul:mt}=Math,{smoothstep:$,lerp:fe}=Ae,go=.031,Vt=.0040767062455415;function me(e,o){let t=mt(e,374761393)^mt(o,668265263)^105671;return t=mt(t^t>>>13,1274126177),((t^t>>>16)>>>0)/4294967296}function we(e,o){let t=Te(e),r=Te(o),i=$(e-t,0,1),s=$(o-r,0,1);return fe(fe(me(t,r),me(t+1,r),i),fe(me(t,r+1),me(t+1,r+1),i),s)}var K=768,jt=32,Se;function yo(){let e=new Uint8Array(K*K*4),o=[];for(let t=-2;t<22;t++)for(let r=-2;r<20;r++){let i=(r+18)%18,s=(t+20)%20;o.push(r+.26+.5*(t&1)+.64*(me(i,s)-.5),t+.5+.69*(me(i+33,s)-.5),me(i,s-36))}for(let t=0,r=0;t<K;t++)for(let i=0;i<K;i++,r+=4){let s=(i+.5)*18/K,l=(t+.5)*20/K,x=10,d=10,p=0,a=3*((Te(l)+1)*22+Te(s)+1);for(let g=a;g<=a+132;g+=66)for(let T=g;T<=g+6;T+=3){let B=s-o[T],y=.9*(l-o[T+1]),f=B*B+y*y;f<x?(d=x,x=f,p=o[T+2]):f<d&&(d=f)}let u=.89*(Math.sqrt(d)-Math.sqrt(x)),C=.46+.54*we(i/9,t/9);e[r]=$e(255,_e(u*745)),e[r+1]=_e(255*C*(1-$(u,0,.17))),e[r+2]=_e(p*255),e[r+3]=Te(me(i,t)*256)}return e}function vo(e,o){let t=e*K/jt-.5,r=o*K/jt-.5,i=Te(t),s=Te(r),l=(i%K+K)%K,x=(s%K+K)%K,d=(l+1)%K,p=x*K,a=(x+1)%K*K;return fe(fe(Se[4*(l+p)+1],Se[4*(d+p)+1],t-i),fe(Se[4*(l+a)+1],Se[4*(d+a)+1],t-i),r-s)/255}function Kt(e,o){let t=e+.45*(we(e*.31,o*.31)-.5),r=o+.43*(we(e*.31+59,o*.31)-.5),i=vo(t,r),s=we(e*.92,o*.92),l=we(e*.17+4,o*.19+37)-.5,x=$(-e,15,36),d=$(-e,50,86),p=-.003-.011*$(e,11,99)+.008*l+.004*(s-.5),a=we(.074*e+9,.095*o-2)-.5,u=.027+2e-4*(-e-35)+.038*a+.019*l+.005*(s-.5),C=fe(p,fe(u,.05+.008*l+.004*(s-.5),d),x),g=e+9+.47*(o-6),T=e-6-.33*(o+4),B=gt(1-$(g*g/10+(o-6)**2/18,0,1),1-$(T*T/5+(o+4)**2/11,0,1));if(C+=B*(.029+.009*s+.007*l),e<0&&e>-110&&o>12){let y=e+62,f=o-39-.18*y-3.5*Math.sin(y*.19)+2.4*l+.4*s,M=$e(ae(f),ae(f+6-5*Math.sin(.14*y+1.3))*.79),b=$(o,12,23)*(1-$(ae(y),24,43));C=fe(C,.049+.012*a+.008*l-.048*(1-$(M,.45,3.4+a)),b)}if(e>1&&e<61){let y=$(e,1,7)*(1-$(e,46,61)),f=o+.128*e+.68*l+.23*s,M=$e(ae(f+11.4),ae(f+17.48));C+=y*(.052+.019*a+.01*s)*(1-$(M,.29,2.05));let b=o-44+3.25*Math.sin(.33*e+1)+3*l+.9*(s-.5),h=$e(ae(b),ae(b+7+3*Math.cos(.41*e))*1.7);C+=y*(.056+.026*a+.018*l)*(1-$(h,.2,3.3))}return C+i*(.006+.002*x+.003*B)}var Qt;function se(e,o){return Se||(Se=yo(),Qt=Vt-Kt(0,0)),e===0&&o===0?Vt:Kt(e,o)+Qt*(1-$(e*e+o*o,0,16))}var ht;function So(){let t=ht??new Uint8Array(851968);if(!ht)for(let i=0,s=0;i<512;i++)for(let l=0;l<1664;l++){let x=se((l+.5)*.25-208,(i+.5)*.25-64);t[s++]=_e((x+.06)*255/.16)}ht=t;let r=new it(t,1664,512,Oe,Ve);return r.magFilter=r.minFilter=xe,r.flipY=!1,r.colorSpace=Gt,r.needsUpdate=!0,r}function To(e,o){let t=new it(Se,K,K);t.wrapS=t.wrapT=He,t.magFilter=xe,t.minFilter=wt,t.generateMipmaps=!0,t.needsUpdate=!0;let r=new te({roughness:.86});return r.saltAtlas=t,r.customProgramCacheKey=()=>"salar-pressure-3",r.onBeforeCompile=i=>{Object.assign(i.uniforms,{saltAtlas:{value:t},saltFlood:o,saltSun:{value:e.sun},saltRay:e.solarRGB}),i.vertexShader=`varying vec3 saltWorld;
`+i.vertexShader.replace("#include <begin_vertex>",`
   #include <begin_vertex>
   saltWorld=position;`),i.fragmentShader=`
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
  `+i.fragmentShader.replace("#include <color_fragment>",`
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
   float floodSalt=saltFlood*(1.-smoothstep(.020,${go},saltWorld.y));
   vec3 saltFlat=mix(vec3(.62,.68,.745),vec3(.855,.794,.72),.68*wall.b+.32*grit.b);
   vec3 saltAlbedo=mix(saltFlat,vec3(.99,.987,.967),clamp(ridgeSalt,0.,1.));
   saltAlbedo*=1.+saltDust-.28*gutter-.36*splitSalt*grit.b-.29*branchSalt;
   // A honey-coloured capillary fringe under a lip of fresh white efflorescence.
   float tideSalt=saltWorld.y+.005*(flour.a-.5)+.003*(grit.g-.5);
   float stainSalt=saltFlood*(1.-smoothstep(.001,.011,abs(tideSalt-.033)));
   float laceSalt=saltFlood*(1.-smoothstep(.0005,.0055,abs(tideSalt-.042)));
   saltAlbedo=mix(saltAlbedo,vec3(.99,.96,.905),laceSalt*(.37+.55*flour.a));
   saltAlbedo*=mix(vec3(1.),vec3(.71,.59,.48),stainSalt*(.42+.58*grit.b));
   diffuseColor.rgb*=saltAlbedo*mix(vec3(1.),vec3(.41,.54,.61),dampSalt);
  `).replace("#include <normal_fragment_maps>",`
   #include <normal_fragment_maps>
   // Screen derivatives of physical relief converted to a surface gradient.
   vec3 saltDx=dFdx(saltWorld),saltDy=dFdy(saltWorld);
   float saltBump=(.013*ridgeSalt-.004*gutter-.004*splitSalt-.002*branchSalt+.003*flour.a+.004*grit.a)*closeSalt;
   saltBump+=.005*laceSalt*closeSalt*grit.a;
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
   #include <opaque_fragment>`)},r}function Mo(e){let o=e?36:48,t=[],r=[],i=new Map,s=.125,l=0;for(let y=0;y<14;y++,s*=2){let M=function(h,S){let v=s*(ae(S)===f?h-(h&1):h),A=s*(ae(h)===f?S-(S&1):S),w=v*2097152+A,L=i.get(w);return L===void 0&&(L=t.length/2,t.push(v,A),i.set(w,L)),L},b=function(h,S,v){h!==S&&h!==v&&S!==v&&r.push(h,S,v)},f=y<3?o:gt(12,l+4+(l&1));for(let h=-f;h<f;h++)for(let S=-f;S<f;S++){if(S>=-l&&S<l&&h>=-l&&h<l)continue;let v=M(S,h),A=M(S,h+1),w=M(S+1,h),L=M(S+1,h+1);S===f-1&&h===f-1?(b(v,A,L),b(v,L,w)):(b(v,A,w),b(w,A,L))}l=f/2}let x=new pe,d=new Float32Array(t.length*1.5);x.setIndex(r),x.setAttribute("position",new Ce(d,3).setUsage(Re));let p=new Float32Array(t.length/2),a=new Float32Array(d.length),u=x.index.array;x.setAttribute("normal",new Ce(a,3).setUsage(Re));function C(){a.fill(0);for(let y=0;y<u.length;y+=3){let f=u[y]*3,M=u[y+1]*3,b=u[y+2]*3,h=d[b]-d[M],S=d[b+1]-d[M+1],v=d[b+2]-d[M+2],A=d[f]-d[M],w=d[f+1]-d[M+1],L=d[f+2]-d[M+2],H=S*L-v*w,z=v*A-h*L,V=h*w-S*A;a[f]+=H,a[f+1]+=z,a[f+2]+=V,a[M]+=H,a[M+1]+=z,a[M+2]+=V,a[b]+=H,a[b+1]+=z,a[b+2]+=V}for(let y=0;y<a.length;y+=3){let f=a[y],M=a[y+1],b=a[y+2],h=1/(Math.sqrt(f*f+M*M+b*b)||1);a[y]=f*h,a[y+1]=M*h,a[y+2]=b*h}x.attributes.normal.needsUpdate=!0}let g,T;function B(y){let f=_e(y.position.x/2)*2,M=_e(y.position.z/2)*2;if(f===g&&M===T)return;let b=(f-g)*2097152+M-T;for(let h=0,S=0;h<t.length;h+=2,S+=3){let v=f+t[h],A=M+t[h+1],w=gt(ae(v)/208,ae(A)/64),L=i.get(t[h]*2097152+t[h+1]+b);d[S]=v,d[S+2]=A,d[S+1]=L===void 0?fe(se(v,A),-.03,$(w,1,1.55)):p[L]}for(let h=0;h<p.length;h++)p[h]=d[3*h+1];g=f,T=M,x.attributes.position.needsUpdate=!0,C(),x.computeBoundingSphere()}return{g:x,tick:B}}function Xt({root:e,low:o,light:t,camera:r},i){let{g:s,tick:l}=Mo(o);l(r||{position:{x:0,z:0}});let x=new re(s,To(t,i));return x.name="Costra · pressure ridges and brine pockets",x.receiveShadow=!0,e.add(x),{depthMap:So(),tick:l}}var Ee=Math.PI/180;function bo(){let e=105671,o=new Uint8Array(32**3);for(let r=0;r<o.length;r++)e=Math.imul(e,1664525)+1013904223>>>0,o[r]=e>>>24;let t=new Ct(o,32,32,32);return t.format=Oe,t.wrapS=t.wrapT=t.wrapR=He,t.minFilter=t.magFilter=xe,t.needsUpdate=!0,t}var Co=`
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
`,Zt=`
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
`,$t=`
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
 }
`,Ao=`${Zt}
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
 ${$t}`,Fo=`${Zt}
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
 ${$t}`;function wo(e){let o=[],t=[],r=[];for(let[l,x,d,p]of[[221,7,3220,.24],[229,3.5,2970,.13],[248,4.2,2740,.32],[252.8,2,2670,.14],[265,2.7,3140,.18]]){let a=Math.ceil(x*19);for(let u=0;u<=a;u++){let C=2*u/a-1,g=l+x*C,T=g*Ee,B=.7+.19*Math.sin(1.81*g)+.088*Math.sin(5.6*g)+.048*Math.cos(14.7*g),y=d*Ee*p*(1-C*C)*B;for(let f=0;f<=6;f++){let M=(f-4)/4,b=.5+.5*Math.sin(g*6.1+M*3.7),h=d*(1+.014*Math.cos(g*1.7)+M*(.046+.014*b)),S=.031+y*(1-Math.abs(M)*(M>0?2:1))**2-2.5*Math.abs(M)-.5,v=o.length/3;o.push(h*Math.sin(T),S,-h*Math.cos(T)),t.push(.116+.079*b,.077+.04*b,.107+.029*b),u&&f&&r.push(v-8,v-1,v,v-8,v,v-7)}}}let i=new pe;i.setAttribute("position",new ue(o,3)),i.setAttribute("color",new ue(t,3)),i.setIndex(r),i.computeVertexNormals();let s=new re(i,new te({vertexColors:!0,side:Ie,roughness:1}));s.name="Salar · western outcrops",e.add(s)}function Yt({root:e,light:o,low:t}){wo(e);let r={sun:new ve(o.sun),seconds:o.clock,lattice:new ve(bo())},i=a=>new We({uniforms:r,defines:{STEPS:t?8:13},vertexShader:Co,fragmentShader:a,transparent:!0,depthWrite:!1});function s(a,u,C,g){let T=new re(u,C);return T.name=a,T.userData.noHorizon=!0,T.renderOrder=g,e.add(T),T}let l=s("Altiplano · ice streamers",new Pt(800,9800,64),i(Fo),-34);l.rotation.x=Math.PI/2,l.position.y=1390;let x=new be(2,2,2),d=i(Ao),p=[[16,3450,433,1260,163,414,8],[56,2120,490,790,182,318,-16],[83,3840,454,1350,228,473,10],[98,2780,358,710,112,317,-8],[106,1980,533,584,99,204,18],[132,3710,478,1220,156,389,-9],[149,2430,378,907,168,327,12],[178,4060,339,1020,135,464,-17],[209,2270,510,760,201,387,4],[240,3530,501,1310,230,415,12],[263,1760,577,571,141,223,-19],[282,3980,394,1060,192,401,-6],[309,2850,469,742,106,308,18],[336,2080,529,836,226,301,-10]];for(let[a,u,C,g,T,B,y]of p){let f=s("Altiplano · cloud bank",x,d,-25-u/1e3);f.position.set(u*Math.sin(a*Ee),C,-u*Math.cos(a*Ee)),f.rotation.y=-(a+y)*Ee,f.scale.set(g,T,B)}}var{sin:Me,cos:he,PI:ge,max:to,hypot:Jt}=Math,Ye=2*ge,O=2106153,Be=2566186,ie=7829888,de=12828591,Je=1053721,ce=[-1,1],et=[-1.46,1.45],Ue=.847;function eo(){let e=[],o=[],t=[],r=[],i=[],s=new ne,l=new Fe,x=new Fe,d=new Fe;function p(g,T,B,y=0){e.push(...g),t.push(x.x,x.y,x.z),s.setHex(T).toArray(o,o.length),r.push(B,y)}function a(g,T,B,y,f,M=.45,b=0){let h=e.length/3;x.fromArray(T).sub(l.fromArray(g)).cross(d.fromArray(y).sub(l)).normalize();for(let S of[g,T,B,y])p(S,f,M,b);i.push(h,h+1,h+2,h,h+2,h+3)}function u(g,T,B,y,f,M,b,h,S=.45,v=0,A=0,w=0,L=0,H=-1/0){let z=e.length/3,V=new Lt().setFromEuler(new At(L,w,A,"YZX"));for(let j=0;j<g.attributes.position.count;j++)l.fromBufferAttribute(g.attributes.position,j).multiply(d.set(f,M,b)).applyQuaternion(V),x.fromBufferAttribute(g.attributes.normal,j).applyQuaternion(V),p([T+l.x,to(H,B+l.y),y+l.z],h,S,v);for(let j of g.index.array)i.push(z+j)}function C(g,T,B,y=!0){let f=new pe;for(let[b,h,S]of[["position",e,3],["normal",t,3],["color",o,3],["finish",r,2]])f.setAttribute(b,new ue(h,S));f.setIndex(i),f.computeBoundingSphere();let M=new re(f,T);M.name=B,M.castShadow=M.receiveShadow=y,g.add(M)}return{quad:a,solid:u,mesh:C}}function _o(){let e=new te({vertexColors:!0});return e.onBeforeCompile=o=>{let t=`varying vec3 vCoach; varying vec2 vFinish;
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
    diffuseColor.rgb*=.68+.32*smoothstep(.15,.84,q.y);`).replace("#include <roughnessmap_fragment>","float roughnessFactor=clamp(vFinish.x-.29*wet+.43*crust,.12,1.);").replace("#include <metalnessmap_fragment>","float metalnessFactor=vFinish.y;")},e}function Bo(){let e=new te({color:4809589,roughness:.113,transparent:!0,opacity:.48,depthWrite:!1});return e.onBeforeCompile=o=>{o.fragmentShader=o.fragmentShader.replace("#include <opaque_fragment>",`
   float edge=1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.);
   diffuseColor.a+=.5*edge*edge;
   #include <opaque_fragment>`)},e}function Go(e,o,t,r){let i=[],s=[],l=[];function x(a,u,C,g,T){let B=r?8:16,y=r?6:12;for(let f=0;f<=y;f++)for(let M=0;M<=B;M++){let b=2*M/B-1,h=2*f/y-1,S=a+C*b,v=u+g*h,A=i.length/3;i.push(S,o(S,v)+.004,v),s.push(.012,.015,.022,T*to(0,1-b*b-h*h)**2),M&&f&&l.push(A,A-B-1,A-1,A-1,A-B-1,A-B-2)}}x(0,0,2.75,1.52,.63);for(let a of et)for(let u of ce)x(a,u*Ue,.67,.46,.57),x(a,u*Ue,.32,.22,.9);let d=new pe;d.setAttribute("position",new ue(i,3)),d.setAttribute("color",new ue(s,4)),d.setIndex(l);let p=new re(d,t);p.name="Salt bed · contact",p.renderOrder=-21,p.userData.noHorizon=!0,e.add(p)}function oo(e,o){let{root:t,low:r}=e,i=[],s=[],l=_o(),x=Bo(),d=new te({vertexColors:!0,roughness:.55}),p=new Bt({vertexColors:!0,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),a=new be,u=new Map,C=new Ut(.335,.006,4,r?24:40);function g(y){return u.has(y)||u.set(y,new bt(1,1,1,y).rotateX(ge/2)),u.get(y)}function T(y,f,M,b,h){let S=he(M),v=Me(M),A=new Ne,w=new Ne,L=new Ne,H=(P,q)=>{let X=y+S*P+v*q,Z=f-v*P+S*q;return[X,o(X,Z),Z]},z=et.flatMap(P=>ce.map(q=>H(P,Ue*q)));i.push(...z);let V=z.reduce((P,q)=>P+q[1]*.25,0),j=(P,q)=>H(P,q)[1]-V;A.position.set(y,V,f),A.rotation.y=M,A.name="Colchani · 4×4",A.add(w,L),t.add(A),s.push({base:A,near:w,far:L}),Go(w,j,p,r);for(let P of[!1,!0]){let q=eo(),X=P?eo():q,{quad:Z,solid:J}=q,c=(...n)=>J(a,...n),U=(n,F,m,R,G,_,N=.4,k=0,ye=P?r?20:32:12,W=0,Y=-1/0)=>J(g(ye),n,F,m,R,R,G,_,N,k,0,W,0,Y),D=(n,F,m,R,G,_,N,k,ye=.43,W=0)=>c((n+m)/2,(F+R)/2,G,Jt(m-n,R-F),_,N,k,ye,W,Math.atan2(R-F,m-n)),I=(...n)=>X.quad(...n,2702409,.15);c(0,.604,0,4.48,.384,1.29,Je),c(0,.762,0,1.87,.548,1.848,b,.28);for(let n of et){let F=.405+j(n,0);if(U(n,F,0,.071,1.69,O,.6,0,10),P){U(n,F,0,.148,.24,O),c(n,.785,0,1.06,.347,1.634,Je);for(let m of ce){let R=.573*m,G=.405+j(n,Ue*m);D(n,G,n+.17,.72,R,.062,.062,10050351);for(let _ of ce)for(let N=0;N<3;N++){let k=.589-.102*N;D(n,G-.069+.017*N,n+_*k,.45,R,.016,.094,ie)}}}}c(-.42,1.081,0,3.68,.244,1.852,b,.29),c(1.829,1.055,0,1.032,.227,1.842,b,.29,0,-.038),c(1.811,1.171,0,1.035,.076,1.727,b,.26,0,-.052),c(-2.114,.753,0,.338,.555,1.842,b,.29),c(2.154,.75,0,.354,.542,1.826,b,.29),c(-.68,1.862,0,3.075,.11,1.731,b,.29),c(-.68,1.916,0,2.94,.04,1.601,b,.29),c(-.68,1.801,0,3.035,.025,1.682,O),I([1.337,1.193,-.88],[.805,1.815,-.836],[.805,1.815,.836],[1.337,1.193,.88]),I([-2.258,1.193,.88],[-2.165,1.815,.836],[-2.165,1.815,-.836],[-2.258,1.193,-.88]);for(let n of ce){let F=[[-2.258,1.193,n*.88],[1.337,1.193,n*.88],[.805,1.815,n*.836],[-2.165,1.815,n*.836]];I(...n>0?F:F.reverse()),c(-.45,1.208,.904*n,3.61,.045,.056,O);for(let[m,R,G]of[[-2.205,-2.116,.155],[-1.064,-1.123,.124],[-.072,-.096,.109],[1.328,.81,.089]])D(m,1.19,R,1.828,n*.864,G,.094,m<-1?b:O),P&&D(m,1.188,R,1.823,n*.916,G*.71,.017,m>1?b:O);if(c(-.68,1.839,n*.87,3.09,.034,.046,b,.3),c(-.01,.463,n*.978,1.86,.074,.19,ie,.47,.42),c(1.078,1.325,1.003*n,.123,.069,.281,O),c(1.097,1.405,1.142*n,.135,.172,.248,O,.28,0,0,n*.25),c(-2.283,.993,n*.854,.113,.354,.145,11085085,.19),P){c(1.03,1.408,1.156*n,.018,.143,.214,9809074,.106,.84,0,n*.25),c(-2.291,1.067,n*.856,.111,.074,.15,15309616,.18),c(-2.294,.94,n*.856,.11,.054,.15,de,.21),c(-.006,.665,.93*n,1.785,.115,.037,ie,.5,.25);for(let m=0;m<3;m++)c(0,.505,n*(.987+m*.033),1.834,.013,.016,O);for(let m of[-.944,-.043,.889])c(m,.852,n*.926,.012,.692,.005,O);for(let m of[-.782,.133])c(m,1.074,.931*n,.205,.063,.026,O),c(m,1.084,.959*n,.173,.032,.043,de,.27,.68);c(-.47,1.153,.929*n,3.49,.017,.012,ie,.34,.28),c(1.876,1.084,.924*n,.118,.057,.021,14449441,.19);for(let m of[-.936,.093])c(m,1.268,.45*n,.169,.411,.513,3748915,.88,0,.154),c(m-.045,1.474,.45*n,.046,.127,.218,ie),c(m-.064,1.546,.45*n,.148,.181,.311,4801086,.84,0,.146)}for(let m of et){let R=P?r?10:16:6,G=(W,Y,oe)=>[m+Y*he(ge*W/R),.449+Y*Me(ge*W/R),n*oe];for(let W=0;W<R;W++){let Y=n>0?W:W+1,oe=n>0?W+1:W,Tt=G(Y,.492,1.023),Mt=G(oe,.492,1.023),at=G(Y,.567,.938),st=G(oe,.567,.938);Z(Tt,at,st,Mt,5394772,.49,.13),Z(Tt,Mt,G(oe,.492,.794),G(Y,.492,.794),O),Z(at,[at[0],1.041,n*.92],[st[0],1.041,n*.92],st,b,.29)}let _=n*Ue,N=j(m,_),k=N+.405;if(U(m,k,_,.418,.303,Be,.79,0,P?r?24:40:12,0,N),U(m,k,_+n*.152,.232,.022,de,.38,.52),U(m,k,_+n*.169,.128,.044,ie,.39,.45,12),!P)continue;c(m-.498,.348,.866*n,.035,.294,.316,Be,.8,0,-.1),U(m,k,_+n*.157,.368,.019,Be,.75),J(C,m,k,_+n*.166,1,1,1,3289652,.73),U(m,k,_+n*.17,.228,.015,de,.36,.56),U(m,k,_+n*.181,.204,.013,ie,.42,.39),U(m,k,_+n*.193,.084,.034,de,.31,.56,16),U(m,k,_+n*.215,.056,.018,O,.48,0,12);for(let W=0;W<6;W++){let Y=Ye*W/6,oe=Y+ge/6;U(m+.162*he(Y),k+.162*Me(Y),_+n*.19,.036,.012,Je,.56,0,8),U(m+.102*he(oe),k+.102*Me(oe),_+n*.198,.015,.029,de,.27,.57,6)}let ye=r?24:40;for(let W=0;W<ye;W++)for(let Y of ce){let oe=Ye*(W+.32*Y)/ye;J(a,m+.415*he(oe),k+.415*Me(oe),_+Y*.077,.031,1.96/ye,.158,W%2?3158066:Be,.78,0,oe,0,.27*Y,N)}}}c(2.357,.936,0,.065,.377,1.83,O),c(2.401,.609,0,.212,.219,1.956,ie,.44,.35),c(-2.298,.551,0,.194,.193,1.927,O);for(let n of ce)if(c(2.399,.987,n*.665,.073,.206,.353,16772306,.155,.36),c(2.404,.987,n*.869,.077,.208,.061,14714148,.18),c(2.504,.681,n*.499,.099,.524,.073,O,.45,.3,0,0),P){c(2.507,.612,n*.803,.017,.099,.207,Je),c(2.519,.614,n*.806,.014,.069,.119,de,.19,.47);for(let F=0;F<9;F++)c(2.438,.987,n*(.51+F*.038),.008,.187,.007,de,.18,.56);D(1.334,1.225,1.207,1.375,n*.38,.021,.024,O),c(1.205,1.377,n*.38,.022,.021,.606,O)}if(U(2.519,.936,0,.035,1.11,O,.32,.42,10),P){for(let n=0;n<6;n++)c(2.398,.803+n*.053,0,.028,.018,.945,ie,.35,.42);c(2.349,.42,0,.121,.242,.871,ie,.58,.35,-.553),c(.999,1.233,0,.51,.142,1.658,O),c(.783,1.676,0,.054,.084,.237,O),c(.784,1.759,0,.032,.102,.025,O);for(let n=0;n<14;n++){let F=Ye*n/14;c(.619+.082*he(F),1.308+.139*he(F),-.451+.161*Me(F),.027,.029,.077,O,.57,0,-.53,0,F)}}if(U(-2.405,1.047,.196,.413,.278,Be,.79,0,P?28:12,ge/2),P)for(let n=0;n<(r?24:40);n++){let F=Ye*n/(r?24:40);c(-2.405,1.047+.412*he(F),.196+.412*Me(F),.286,.029,r?.078:.049,Be,.72,0,0,0,F)}U(-2.55,1.047,.196,.214,.022,ie,.47,.45,16,ge/2),U(-2.574,1.047,.196,.087,.043,O,.51,0,12,ge/2),c(-.668,2.013,0,2.919,.056,1.531,O);for(let n of ce){c(-.665,2.158,n*.762,2.94,.034,.035,O);for(let F of[-2.093,-1.224,-.149,.753])c(F,2.047,.75*n,.043,.244,.043,O)}for(let[n,F,m,R]of[[-1.45,1.17,.427,h],[-.366,.91,.317,6446146],[.395,.519,.259,9719855]]){let G=2.035+m;if(c(n,2.035+m*.41,0,F,m*.82,1.313,R,.84),c(n,G-.057,0,F-.095,.114,1.215,R,.87),P)for(let _ of ce)c(n,G-.062,_*.614,F-.084,.084,.106,R,.84,0,0,0,_*.685),c(n+_*(F*.5-.042),G-.069,0,.099,.078,1.281,R,.84,0,-_*.786);for(let _ of ce)if(c(n+F*.32*_,2.035+m*.5,0,.052,m+.026,1.337,O,.75),P){c(n,2.142,_*.658,F-.072,.016,.017,3157547);for(let N of ce)c(n+F*.32*N,2.251,_*.675,.059,.044,.018,de,.48,.45)}}q.mesh(P?w:L,P?l:d,P?"Loaded expedition wagon":"Expedition silhouette"),P&&X.mesh(w,x,"Tinted safety glass",!1)}}T(57,16.8,1.28,15656667,9917751),T(137,77,1.84,13024433,4280152),T(153,95,1.21,9988156,8152656),T(-115,-37,-.54,14537918,8536366),a.dispose(),C.dispose();for(let y of u.values())y.dispose();function B(y){let f=y?.position??y??{x:0,z:0};for(let{base:M,near:b,far:h}of s){let S=Jt(f.x-M.position.x,f.z-M.position.z);M.visible=S<=(r?320:480),b.visible=S<(r?19:32)+(b.visible?4:0),h.visible=!b.visible}}return B(e.camera),{tick:B,wheels:i}}var{abs:yt,max:tt,min:Ro,hypot:vt,PI:Do}=Math,{smoothstep:ot}=Ae,Ge=.031,Lo=`
 varying vec3 vPool;
 void main(){
  vPool=(modelMatrix*vec4(position,1.)).xyz;
  gl_Position=projectionMatrix*viewMatrix*vec4(vPool,1.);
 }`,Po=`
 varying vec3 vPool;
 uniform sampler2D reflection;
 uniform mat4 matrixMirror;
 uniform vec4 prints[COUNT];
 uniform float seconds;
 uniform vec4 lamplight;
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
  // A sheltered pan keeps a distinct silhouette below the horizon. In a
  // gust the bottom becomes more apparent; retain the submerged ridges.
  float calm=1.-gust*gust*.36;
  float veil=mix(mix(.064,.64*calm,deep),1.,grazing);
  veil=mix(veil,.991,(1.-smoothstep(.028,.237,mu))*smoothstep(.001,.018,depth));
  vec3 tint=mix(vec3(.67,.79,.86),vec3(.955,.969,.985),1.-mu);
  float wake=min(1.,length(slope)*24.);
  vec3 brine=sky*tint;
  if(lamplight.w>0.){
   // Broaden the reflected paper lantern into a broken trail on rough water.
   // The sharp lantern image is already in the single planar capture.
   vec3 toLamp=lamplight.xyz-vPool;
   float scatter=max(dot(normalize(toLamp),ray),0.);
   float arc=pow(scatter,87.)*.11+pow(scatter,21.)*wake*.29;
   brine+=vec3(1.,.42,.095)*lamplight.w*arc/(.75+dot(toLamp,toLamp));
  }
  gl_FragColor=vec4(brine,fill*min(1.,veil+.155*wake));
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
 }`;function ro({root:e,low:o,renderer:t,camera:r,light:i,scene:s},l,x){let d=s?.getObjectByName("초롱불"),p=new ct(0,0,0,0),a=new Rt,u=new kt,C=new It(1,1,{type:t?.extensions?.has?.("EXT_color_buffer_float")?Ft:Ve,minFilter:xe,magFilter:xe,generateMipmaps:!1}),g=new _t,T=Array.from({length:o?10:18},()=>new ct(0,0,0,0)),B=new ve(!1),y=new We({transparent:!0,depthWrite:!1,vertexShader:Lo,fragmentShader:Po,defines:{COUNT:T.length},uniforms:{seconds:i.clock,lamplight:{value:p},depthMap:{value:l},reflection:{value:C.texture},matrixMirror:{value:g},prints:{value:T},moving:B}}),f=new re(new Dt(18e3,18e3,8,8).rotateX(-Do/2),y);e.add(f),f.name="Espejo · shallow brine",f.position.y=Ge,f.renderOrder=-20,f.userData.noHorizon=!0;let M=0;function b(){if(!(M===2||C.width===1||!t?.compile||t.getRenderTarget()))if(M++===0)try{t.setRenderTarget(C),t.compile(s,a)}finally{t.setRenderTarget(null)}else t.compile(s,r)}let h=0,S=1;f.onBeforeRender=(c,U,D)=>{if(D!==r||c.getRenderTarget())return;c.getDrawingBufferSize(u);let I=Ro(1,Math.sqrt((o?415e3:126e4)*S/tt(1,u.x*u.y))),n=tt(1,Math.round(u.x*I)),F=tt(1,Math.round(u.y*I));C.setSize(n,F),a.near=D.near,a.far=D.far,a.fov=D.fov,a.aspect=D.aspect,a.zoom=D.zoom*.958,a.updateProjectionMatrix();let m=a.matrix.copy(D.matrixWorld).elements;m[1]*=-1,m[4]*=-1,m[6]*=-1,m[9]*=-1,m[13]=2*Ge-m[13],a.matrix.decompose(a.position,a.quaternion,a.scale),a.updateMatrixWorld(!0);let R=a.projectionMatrix.elements,G=yt(m[1])/R[0]+yt(m[5])/R[5]-m[9]+(m[13]-Ge)/D.far;if(G<=1e-5)return;let _=2/G;R[2]=_*m[1],R[6]=_*m[5],R[10]=1+_*m[9],R[14]=_*(m[13]-Ge),a.projectionMatrixInverse.copy(a.projectionMatrix).invert(),g.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse);let{autoUpdate:N,needsUpdate:k}=c.shadowMap;try{f.visible=!1,c.shadowMap.autoUpdate=!1,c.shadowMap.needsUpdate=!1,c.setRenderTarget(C),c.render(U,a)}finally{c.setRenderTarget(null),c.shadowMap.autoUpdate=N,c.shadowMap.needsUpdate=k,f.visible=!0}};let v=T.map(()=>({time:-1/0})),A=new Map,w=T.length/2,L=0,H=0,z=new ze(new Et(1,5,3),new te({color:12902124,roughness:.1,metalness:.24}),o?32:72);z.name="Salpicaduras · salt spray",z.visible=!1,z.userData.noHorizon=!0,z.frustumCulled=!1,z.instanceMatrix.setUsage(Re),e.add(z);let V=new qe;function j(c,U,D,I){let n=U.strength*17;if(n<.35||D>.52)return I;let F=Math.ceil((o?8:17)*n*S);for(let m=0;m<F&&I<z.instanceMatrix.count;m++){let R=2.39996*m+c.x+c.y,G=(1.73+.62*Math.sin(R*7))*n,_=D*(G-4.905*D);if(_<.006)continue;let N=.08+D*(1.09+.55*Math.cos(R*4))*n;V.position.set(c.x+N*Math.sin(R),Ge+_,c.y+N*Math.cos(R));let k=(.006+.003*Math.sin(R*11))*n;V.scale.set(k,k*(1+yt(G-9.81*D)),k),V.updateMatrix(),z.setMatrixAt(I++,V.matrix)}return I}function P(){B.value=!1,A.clear(),z.visible=!1,z.count=0;for(let c of v)c.time=-1/0;for(let c of T)c.w=0}function q(c,U,D,I){let n=Ge-se(U,D);if(n<=0)return;let F=c===null?L++%w:w+H++%w,m=v[F];m.time=h,m.speed=Math.sqrt(9.81*n),m.strength=I*ot(n,0,.014),T[F].set(U,D,.09,0)}function X(c,{x:U,z:D},I,n){let F=A.get(c);if(!F){A.set(c,{x:U,z:D,step:.35,side:1,air:I});return}let m=U-F.x,R=D-F.z,G=vt(m,R);if(G>1.5)F.step=.35;else if(!I){if(F.air)q(c,U,D,.059),F.step=0;else if(G>1e-4){let _=ot(G/tt(n,.001),3,6),N=.6+.29*_;F.step+=G,F.step>=N&&(F.step-=N,F.side=-F.side,q(c,U-.102*F.side*R/G,D+.102*F.side*m/G,.028+.012*_))}}F.x=U,F.z=D,F.air=I}function Z({t:c,dt:U,p:D,airborne:I=!1,playing:n=!1,quality:F=1,others:m}){if(h=c,S=F,f.visible&&b(),d?.visible&&!n?p.copy(d.position).setW(d.intensity):p.w=0,!f.visible||n||!D){A.size&&P();return}if(X(null,D,I,U),m){for(let[G,_]of m)vt(_.x-D.x,_.z-D.z)<18?X(G,_,_.lift>.005,U):A.delete(G);for(let G of A.keys())G!==null&&!m.has(G)&&A.delete(G)}B.value=!1;let R=0;for(let G=0;G<T.length;G++){let _=v[G],N=h-_.time,k=T[G];if(N<0||N>=2.12){k.w=0;continue}k.z=.092+N*_.speed,k.w=_.strength*ot(N,0,.046)*(1-ot(N,.12,2.12))/(1+N*.75),k.w>0&&(B.value=!0),N<.52&&vt(D.x-k.x,D.z-k.y)<(o?6:10)&&(R=j(k,_,N,R))}z.count=R,z.visible=R>0,R&&(z.instanceMatrix.needsUpdate=!0)}let J={label:"얕은 물",on:!0,change(c){f.visible=J.on=!!c,x.value=c?1:0,P()}};return{option:J,tick:Z,dispose(){C.dispose()}}}var{sin:Q,cos:le,abs:ke,min:no,max:ao,exp:so,hypot:io,PI:St}=Math,{lerp:co,clamp:Eo,smoothstep:rt}=Ae,lo=St/180,nt=2*St;function ee(e,o){let t=Math.imul(e,16391)^Math.imul(o,65537)^105671;return t=Math.imul(t^t>>>16,73244475),t=Math.imul(t^t>>>16,73244475),((t^t>>>16)>>>0)/4294967296}function uo(e,o,t){let r=new pe;return r.setAttribute("position",new ue(e,3)),r.setAttribute("color",new ue(o,3)),r.setIndex(t),r.computeVertexNormals(),r}function fo(e,o,t,r,i=!1,s=i){let l=new re(t,r);return l.name=o,l.castShadow=i,l.receiveShadow=s,e.add(l),l}function Uo({root:e,low:o},t){let r=new te({vertexColors:!0,roughness:1,side:Ie}),i=new ne(5589076),s=new ne(11761750),l=new ne(8811640),x=new ne;function d(p,a,u,C,g){let T=[],B=C+1,y=[],f=[],M=[],b=[0];for(let S=0;S<p.length-2;S+=2){let v=p[S],A=p[S+2],w=Math.ceil((A-v)/(v>=109&&v<120?.09:u));for(let L=0;L<w;L++)T.push([S,L/w])}T.push([p.length-4,1]);for(let S=0;S<T.length;S++){let[v,A]=T[S],w=co(p[v],p[v+2],A),L=lo*w;(S&&S===T.length-1||w-p[0]>25*b.length)&&b.push(S);let H=co(p[v+1],p[v+3],A),z=Q(w*2.8+g)+.46*Q(w*7.1)+.22*le(w*15.4-g),V=H+.038*no(1,ao(H,0)*2.7)*z*Q(A*St),j=a*(1+.041*le(w*.63)+.025*Q(w*1.58+g));for(let P=0;P<=C;P++){let q=(P-C+2)/(C-2),X=1+no(0,q),Z=w+.85*q*Q(.87*w-g)+1.7*q,J=.58*ke(Q(Z*2.1+g))+.28*ke(Q(Z*4.93))+.14*ke(le(Z*10.8)),c=j*(1+q*(q>0?.65:.285+.045*J)),U=q<=0?X*X*(1+q*(1.65-2.1*J)):1-8*q,D=t+Math.tan(V*lo)*j*U-8*(1-X)-ao(0,q)*90,I=y.length/3;y.push(Q(L)*c,D,-le(L)*c);let n=Q(8*X+.74*z+.52*w)+.45*le(24*X+Z*2.2);x.copy(i).lerp(l,.22+.63*J).lerp(s,Eo(X*.34+n*.21,0,.8)),x.multiplyScalar(.59+.47*J+.09*Q(Z*19+P)).toArray(f,I*3),S&&P&&M.push(I-B-1,I-1,I,I-B-1,I,I-B)}}let h=uo(y,f,M);for(let S=1;S<b.length;S++){let v=b[S-1],A=b[S],w=new pe;for(let[L,H]of Object.entries(h.attributes)){let z=H.array.slice(v*B*3,(A+1)*B*3);w.setAttribute(L,new Ce(z,3))}w.setIndex(M.slice(v*C*6,A*C*6).map(L=>L-v*B)),fo(e,g===3?"Tunupa · eroded crater":"Cordillera oriental · serranía Intersalar",w,r)}h.dispose()}d([-12,-.2,-5,.09,0,.18,10,.27,20,.25,30,.36,35,.69,40,1.26,43,.91,47,.83,50,1.08,52,.94,56,.98,59,1.08,62,1.23,65,1.55,67,1.84,69,2.02,70,1.96,71,2.1,73,1.73,75,1.49,77,1.27,79,1.33,82,1.38,85,1.02,87,1.16,90,1.02,92,.96,95,1.09,97,1.16,99,1.04,102,1.23,104,1.08,106,1.14,109,.93,110,.82,113,.78,114,.754,114.65,.738,115,.738,116,.633,117,.53,120,.56,124,.32,128,.22,132,.24,135,.18,139,.09,146,-.13],2630,o?.3:.17,o?7:10,2),d([11,-.13,33,.17,45,.31,50,.48,57,.37,67,.81,73,.59,82,.74,89,.43,94,.31,102,.52,108,.39,116,.17,124,.12,134,-.17],1640,o?.36:.21,o?6:8,4),d([280,-.2,293,.11,299,.09,302,.19,305,.26,306.8,.56,307.3,.61,307.5,.56,307.7,.71,308.15,.65,308.6,.49,310,.29,314,.21,321,.12,334,-.15],2930,o?.22:.13,7,3)}function ko(e,o){let t=new te({vertexColors:!0,roughness:.88});return t.onBeforeCompile=r=>{Object.assign(r.uniforms,{uUyuniFlood:o,uUyuniSun:{value:e.sun},uUyuniRay:e.solarRGB}),r.vertexShader=`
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
    #include <opaque_fragment>`)},t.customProgramCacheKey=()=>"uyuni-halita-1",t}function Io({low:e,root:o},t,r){let i=[],s=[],l=[],x=new ne(16776695),d=new ne(10329509),p=new ne;for(let u=0;u<Pe.length;u++){let[C,g,T,B]=Pe[u],y=u<3||u===7||u===10||u===11||u===12,f=y?e?26:50:e?13:22,M=y?e?10:17:e?6:9,b=i.length/3,h=ee(u,37)*nt;for(let v=0;v<=M;v++){let A=v/M;for(let w=0;w<f;w++){let L=w/f*nt,H=L+h,z=so(-9*(1-le(H-.6))-13*(A-.42)**2),V=.064*Q(H*3)+.044*Q(5*H+1)+.033*le(11*L+h+A),j=ee(v+30*u,w)-.5,P=ke(Q(H*4+.57*Q(3*H)+A*.62)),q=(1-rt(P,.04,.48))*rt(A,.04,.24)*(1-rt(A,.59,.91)),X=so(-(((A-.12-.032*Q(H*4))/.07)**2)),Z=T*(.082+.98*(1-A)**1.18)*(1+V-.2*z+j*.11-.083*q+.069*X),J=C+Z*le(L)+A*.134*le(h),c=g+.92*Z*Q(L)+A*.137*Q(h),U=B*A-.061*(1-A)**7+.036*j+.023*V;i.push(J,U,c),p.copy(d).lerp(x,.26+.73*rt(A,.03,.33)),p.multiplyScalar(.95+j*.175-.24*z+V*.27-.16*q+.09*X).toArray(s,s.length);let D=b+v*f+w,I=b+v*f+(w+1)%f;v&&l.push(D-f,D,I,D-f,I,I-f),y&&v>0&&ee(v-81*u,w)>.76&&r.push([J,U,c,.011+.022*ee(w,v)])}}let S=i.length/3;i.push(C+.134*le(h),B+.012,g+.137*Q(h)),x.toArray(s,s.length);for(let v=0;v<f;v++)l.push(S,S-f+(v+1)%f,S-f+v);if(y)for(let v=0;v<(e?48:112);v++){let A=nt*ee(v+56,u),w=T*(.74+.89*ee(u-18,v)**2),L=C+le(A)*w,H=g+Q(A)*w;r.push([L,se(L,H)+.006,H,.009+.047*ee(v,u+56)**2])}}let a=uo(i,s,l);a.setAttribute("crust",new Ce(new Float32Array(a.attributes.position.count*2),2)),fo(o,"Parvas de Colchani · hand-heaped salt",a,t,!0)}function No({root:e,low:o},t){let r=[];for(let[i,s,l,x]of[[-62,39,36,17],[29,42,24,12],[-48,1,17,13],[22,-16,23,7]]){let d=[];for(let p=0;p<(o?260:680);p++){let a=i+l*(2*ee(i,p)-1),u=s+x*(2*ee(p,s)-1);if(ke(se(a,u)-.036)>.004)continue;let C=.015+.042*ee(p,9)**2;for(let g=0;g<6;g++){let T=a+.31*(ee(p,g)-.5),B=u+.19*(ee(g,p)-.5);d.push([T,se(T,B),B,C*(.42+.65*ee(p-g,6))])}}d.length&&r.push(po(e,d))}return r.push(po(e,t)),i=>{for(let s of r){let l=s.boundingSphere.distanceToPoint(i);s.visible=l<(o?12:23)+(s.visible?3:0)}}}function po(e,o){let t=new ze(new be(1,1,1),new te({roughness:.31,metalness:.025}),o.length),r=new qe,i=new ne;for(let s=0;s<o.length;s++){let[l,x,d,p]=o[s],a=ee(s,-2),u=ee(s,24);r.position.set(l,x,d),r.rotation.set(a-.46,nt*u,.59*Q(s*41)),r.scale.set(p*1.52,p*(.75+a),p*(.87+.35*u)),r.updateMatrix(),t.setMatrixAt(s,r.matrix),t.setColorAt(s,i.setRGB(.78+.21*a,.79+.18*u,.8+.17*a))}return t.name="Halita · cubic efflorescence",t.receiveShadow=!0,t.userData.noHorizon=!0,t.computeBoundingSphere(),e.add(t),t}function zo(e){let o,t="염전 산책";function r(i,s){i.clear(),o?.remove(),o=document.createElement("dialog"),o.id="uyuniTrail",o.setAttribute("aria-label","우유니 소금 평원"),o.style.cssText="background:#101e32;color:#fff5de;border:1px solid #d6c7a8;border-radius:18px;width:min(355px,90vw);max-height:83dvh;padding:18px;box-sizing:border-box;overflow:auto;margin:auto",o.innerHTML='<strong style="font-size:18px">우유니 소금 평원</strong><p style="font-size:13px;color:#c6d8d4;line-height:1.55">소금꽃 사이를 지나 남쪽 소금섬까지 걸어 보세요.<br>목적지를 고르면 출발해요. 직접 움직이면 멈춰요.</p>';for(let l of[-2,8,9,11,10,3,2,4,5,7,1,6,0,-1]){let x=document.createElement("button"),d=Ze[l];if(x.style.cssText="color:inherit;background:#ffffff0c;border:1px solid #ffffff24;display:flex;align-items:center;justify-content:space-between;width:100%;border-radius:10px;min-height:42px;font-size:14px;padding:7px 12px;margin-top:5px",d){x.dataset.stop=l,x.textContent=d.title,l>=8&&(x.style.background="#275359");let p=document.createElement("span");p.style.color="#ffd396";let a=xt(s,d).reduce((u,C,g,T)=>u+io(C.x-(T[g-1]||s).x,C.z-(T[g-1]||s).z),0);p.textContent=a<.15?"현재 위치":`${Math.round(a)} m`,x.append(p)}else if(l===-2){let p=()=>{x.textContent="얕은 물 · "+(e.on?"켜짐":"꺼짐"),x.setAttribute("aria-pressed",String(e.on))};p(),x.onclick=()=>{e.change(!e.on),p()},o.append(x);continue}else x.textContent="닫기";x.onclick=()=>{o.close(),d&&i.walk(d)},o.append(x)}document.body.append(o),o.showModal()}return{label:t,route:xt,open:r,outlook:i=>Ze.find((s,l)=>l!==3&&io(i.x-s.x,i.z-s.z)<1.3),dispose(){o?.remove()}}}function xo(e){let o=new ve(1),t=[],r=Xt(e,o),i=oo(e,se);Uo(e,se(0,0)+1.65),Yt(e),Io(e,ko(e.light,o),t);let s=No(e,t),l=ro(e,r.depthMap,o),x=zo(l.option),d=e.scene.children.find(C=>C.isDirectionalLight&&C.castShadow),p=d?.target.position.clone(),a=new Fe;function u(C,g){d&&(a.set(C,0,g).sub(d.target.position),a.lengthSq()!==0&&(d.target.position.add(a),d.position.add(a),e.renderer.shadowMap.needsUpdate=!0))}return{height:se,nav:Wt,trail:x,photo:Ze[2],tick(C){let g=e.camera.position;u(12*Math.round(g.x/12),12*Math.round(g.z/12)),r.tick(e.camera),i.tick(e.camera),s(g),l.tick(C)},dispose(){p&&u(p.x,p.z),x.dispose(),l.dispose()}}}worldResult=xo(worldContext);worldResult.schedule={dawn:1798795637561,rise:1798797077561,contact:1798797319124,full:1798797508542,end:1798797902463};
return worldResult}
