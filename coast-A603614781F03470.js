/*uyuni*/export function build(worldContext){let worldResult;
var we=U("BoxGeometry");var Le=U("BufferAttribute"),le=U("BufferGeometry");var ae=U("Color");var Ft=U("CylinderGeometry");var At=U("Data3DTexture");var it=U("DataTexture");var ze=U("DoubleSide");var Pe=U("DynamicDrawUsage");var wt=U("Euler");var pe=U("Float32BufferAttribute");var qe=U("Group");var _t=U("HalfFloatType");var Oe=U("InstancedMesh");var xe=U("LinearFilter");var Bt=U("LinearMipmapLinearFilter");var _e=U("MathUtils");var Gt=U("Matrix4");var re=U("Mesh"),Rt=U("MeshBasicMaterial");var oe=U("MeshStandardMaterial");var Dt=U("NoColorSpace");var He=U("Object3D");var Lt=U("PerspectiveCamera");var Pt=U("PlaneGeometry");var Et=U("Quaternion");var We=U("RedFormat");var Ve=U("RepeatWrapping");var Ut=U("RingGeometry");var je=U("ShaderMaterial");var kt=U("SphereGeometry");var It=U("TorusGeometry");var ve=U("Uniform");var Ke=U("UnsignedByteType");var Nt=U("Vector2"),Be=U("Vector3"),ct=U("Vector4");var zt=U("WebGLRenderTarget");function U(e){return worldContext.T[e]}var{abs:Ot,min:Ze,max:Qe,hypot:Ht}=Math,pt=-180,ut=180,dt=()=>-55,ft=()=>55,ke=[[6.92,-12.43,1.15,.81],[11.7,-12.78,1.03,.72],[16.44,-13.26,1.23,.79],[22.5,-14.22,.89,.62],[27.8,-14.5,1.08,.78],[33,-15.2,1.02,.73],[39,-15.75,1.18,.71],[9.6,-18.6,.94,.69],[14.6,-19.1,1.13,.66],[20.4,-19.4,1.18,.83],[25.4,-19.9,.9,.65],[30.4,-20.55,1.12,.74],[35.6,-21,1.25,.83],[41,-21.4,.91,.62],[47.6,-21.7,1.15,.74]],Ue=[...ke.map(([e,o,t])=>[e,o,t*1.14+.31]),[57,16.8,3.32],[-115,-37,3.32]];function Wt(e,o){if(!Number.isFinite(e)||!Number.isFinite(o)||e<pt||e>ut||o<dt()||o>ft())return!1;if(Ot(o)<10)return!0;for(let[t,r,l]of Ue)if((t-e)**2+(r-o)**2<l*l-1e-8)return!1;return!0}function xo(e,o,t){let r=Qe(1,Math.ceil(Ht(o,t)/.13));o/=r,t/=r;for(let l=0;l<r;l++){let s=Qe(pt,Ze(ut,e.x+o)),p=Qe(dt(),Ze(ft(),e.z+t));if(Ot(p)>10)for(let[m,u,d]of Ue){let a=s-m,c=p-u,M=a*a+c*c;if(M<d*d){let v=(d+3e-4)/Math.sqrt(M);s=m+v*a,p=u+v*c;break}}e.x=s,e.z=p}}function Vt(e,o,t,r,l=!1){let s=t*t+r*r;if(!s)return 1;let p=Ze(1,t?(t>0?ut-e:pt-e)/t:1,r?(r>0?ft()-o:dt()-o)/r:1);for(let m=l?ke.length:0;m<Ue.length;m++){let[u,d,a]=Ue[m],c=u-e,M=d-o,v=c*t+M*r;if(v<=0)continue;let h=a*a*s-(c*r-M*t)**2;h>1e-9*s&&(p=Ze(p,(v-Math.sqrt(h))/s))}return Qe(0,p)}var jt={valid:Wt,move:xo,sight:Vt},$e=[[-178,0,"마른 소금 평원",307.7,-10,37],[-49,2,"물과 소금의 경계",103,-19,44],[1.45,-10.1,"콜차니 소금꽃",71,-7,42],[0,0,"일출 전망점",114.6,0,21],[51,11,"물가의 탐사차",134,-6,45],[178,0,"동쪽 하늘 거울",114.6,0,28],[-111,-30,"염전의 탐사차",330,-6,44],[-20,10,"투누파 조망",307.7,0,21],[9.4,-15.6,"소금꽃 사이길",84,-13,48],[32,-26,"채염장 뒷물가",155,-9,46],[-62,39,"갈라진 소금 물길",285,-19,48],[27,45,"물 위의 소금섬",104,-12,44]].map(([e,o,t,r,l,s])=>({x:e,z:o,title:t,az:r,pitch:l,fov:s})),Xe=(e,o)=>Vt(e.x,e.z,o.x-e.x,o.z-e.z)===1,lt=(e,o)=>Ht(e.x-o.x,e.z-o.z),qt;function mo(){let e=[],o=[];for(let[t,r,l]of Ue)for(let s=0;s<10;s++){let p=s*Math.PI/5,m=(l+.12)/Math.cos(Math.PI/10),u={x:t+m*Math.cos(p),z:r+m*Math.sin(p)};if(!Wt(u.x,u.z))continue;let d=e.length;o.push([]);for(let a=0;a<d;a++)if(Xe(e[a],u)){let c=lt(e[a],u);o[a].push([d,c]),o[d].push([a,c])}e.push(u)}return{points:e,edges:o}}function xt(e,o){if(Xe(e,o))return[o];let{points:t,edges:r}=qt??(qt=mo()),l=t.length,s=t.map(d=>Xe(e,d)?lt(e,d):1/0),p=t.map(d=>lt(d,o)),m=new Int16Array(l).fill(-1),u=new Uint8Array(l);for(;;){let d=-1,a=1/0;for(let c=0;c<l;c++)!u[c]&&s[c]+p[c]<a&&(d=c,a=s[c]+p[c]);if(d<0)throw Error("염전 산책 경로를 찾지 못했어요");if(Xe(t[d],o)){let c=[o];for(;d>=0;d=m[d])c.unshift(t[d]);return c}u[d]=1;for(let[c,M]of r[d])s[d]+M<s[c]&&(m[c]=d,s[c]=s[d]+M)}}var{floor:be,round:Ge,min:gt,max:yt,abs:ue,imul:mt}=Math,{smoothstep:$,lerp:de}=_e,ho=.031,Kt=.0040767062455415;function me(e,o){let t=mt(e,374761393)^mt(o,668265263)^105671;return t=mt(t^t>>>13,1274126177),((t^t>>>16)>>>0)/4294967296}function Se(e,o){let t=be(e),r=be(o),l=$(e-t,0,1),s=$(o-r,0,1);return de(de(me(t,r),me(t+1,r),l),de(me(t,r+1),me(t+1,r+1),l),s)}var Q=768,Qt=32,Te;function go(){let e=new Uint8Array(Q*Q*4),o=[];for(let t=-2;t<22;t++)for(let r=-2;r<20;r++){let l=(r+18)%18,s=(t+20)%20;o.push(r+.26+.5*(t&1)+.64*(me(l,s)-.5),t+.5+.69*(me(l+33,s)-.5),me(l,s-36))}for(let t=0,r=0;t<Q;t++)for(let l=0;l<Q;l++,r+=4){let s=(l+.5)*18/Q,p=(t+.5)*20/Q,m=10,u=10,d=0,a=3*((be(p)+1)*22+be(s)+1);for(let v=a;v<=a+132;v+=66)for(let h=v;h<=v+6;h+=3){let L=s-o[h],g=.9*(p-o[h+1]),f=L*L+g*g;f<m?(u=m,m=f,d=o[h+2]):f<u&&(u=f)}let c=.89*(Math.sqrt(u)-Math.sqrt(m)),M=.46+.54*Se(l/9,t/9);e[r]=gt(255,Ge(c*745)),e[r+1]=Ge(255*M*(1-$(c,0,.17))),e[r+2]=Ge(d*255),e[r+3]=be(me(l,t)*256)}return e}function yo(e,o){let t=e*Q/Qt-.5,r=o*Q/Qt-.5,l=be(t),s=be(r),p=(l%Q+Q)%Q,m=(s%Q+Q)%Q,u=(p+1)%Q,d=m*Q,a=(m+1)%Q*Q;return de(de(Te[4*(p+d)+1],Te[4*(u+d)+1],t-l),de(Te[4*(p+a)+1],Te[4*(u+a)+1],t-l),r-s)/255}function Xt(e,o){let t=e+.45*(Se(e*.31,o*.31)-.5),r=o+.43*(Se(e*.31+59,o*.31)-.5),l=yo(t,r),s=Se(e*.92,o*.92),p=Se(e*.17+4,o*.19+37)-.5,m=$(-e,15,36),u=$(-e,50,86),d=-.003-.011*$(e,11,99)+.008*p+.004*(s-.5),a=Se(.074*e+9,.095*o-2)-.5,c=.027+2e-4*(-e-35)+.038*a+.019*p+.005*(s-.5),M=de(d,de(c,.05+.008*p+.004*(s-.5),u),m),v=e+9+.47*(o-6),h=e-6-.33*(o+4),L=yt(1-$(v*v/10+(o-6)**2/18,0,1),1-$(h*h/5+(o+4)**2/11,0,1));if(M+=L*(.029+.009*s+.007*p),e<0&&e>-110&&o>12){let g=e+62,f=o-39-.18*g-3.5*Math.sin(g*.19)+2.4*p+.4*s,T=gt(ue(f),ue(f+6-5*Math.sin(.14*g+1.3))*.79),C=$(o,12,23)*(1-$(ue(g),24,43));M=de(M,.049+.012*a+.008*p-.048*(1-$(T,.45,3.4+a)),C)}if(e>1&&e<61){let g=$(e,1,7)*(1-$(e,46,61)),f=o+.128*e+.68*p+.23*s;if(f<-8&&f>-21){let y=f>-14.45,b=ue(f+(y?11.4:17.48)+.64*a),F=Se(.29*e+14,y?4:17),w=1-$(b,.16+.43*F,1.23+1.29*F+.46*p);M+=g*(.024+.051*F+.016*a+.009*s)*w}let T=o-44+3.25*Math.sin(.33*e+1)+3*p+.9*(s-.5),C=gt(ue(T),ue(T+7+3*Math.cos(.41*e))*1.7);M+=g*(.056+.026*a+.018*p)*(1-$(C,.2,3.3))}return M+l*(.006+.002*m+.003*L)}var Zt;function se(e,o){return Te||(Te=go(),Zt=Kt-Xt(0,0)),e===0&&o===0?Kt:Xt(e,o)+Zt*(1-$(e*e+o*o,0,16))}var ht;function vo(){let t=ht??new Uint8Array(851968);if(!ht)for(let l=0,s=0;l<512;l++)for(let p=0;p<1664;p++){let m=se((p+.5)*.25-208,(l+.5)*.25-64);t[s++]=Ge((m+.06)*255/.16)}ht=t;let r=new it(t,1664,512,We,Ke);return r.magFilter=r.minFilter=xe,r.flipY=!1,r.colorSpace=Dt,r.needsUpdate=!0,r}function So(e,o){let t=new it(Te,Q,Q);t.wrapS=t.wrapT=Ve,t.magFilter=xe,t.minFilter=Bt,t.generateMipmaps=!0,t.needsUpdate=!0;let r=new oe({roughness:.86});return r.saltAtlas=t,r.customProgramCacheKey=()=>"salar-pressure-4",r.onBeforeCompile=l=>{Object.assign(l.uniforms,{saltAtlas:{value:t},saltFlood:o,saltSun:{value:e.sun},saltRay:e.solarRGB}),l.vertexShader=`varying vec3 saltWorld;
`+l.vertexShader.replace("#include <begin_vertex>",`
   #include <begin_vertex>
   saltWorld=position;`),l.fragmentShader=`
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
  `+l.fragmentShader.replace("#include <color_fragment>",`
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
   float floodSalt=saltFlood*(1.-smoothstep(.020,${ho},saltWorld.y));
   vec3 saltFlat=mix(vec3(.62,.68,.745),vec3(.855,.794,.72),.68*wall.b+.32*grit.b);
   vec3 saltAlbedo=mix(saltFlat,vec3(.99,.987,.967),clamp(ridgeSalt,0.,1.));
   saltAlbedo*=1.+saltDust-.28*gutter-.36*splitSalt*grit.b-.29*branchSalt;
   // A honey-coloured capillary fringe under a lip of fresh white efflorescence.
   float tideSalt=saltWorld.y+.005*(flour.a-.5)+.003*(grit.g-.5);
   float stainSalt=saltFlood*(1.-smoothstep(.001,.011,abs(tideSalt-.033)));
   float laceSalt=saltFlood*(1.-smoothstep(.0005,.0055,abs(tideSalt-.042)));
   saltAlbedo=mix(saltAlbedo,vec3(.99,.96,.905),laceSalt*(.37+.55*flour.a));
   saltAlbedo*=mix(vec3(1.),vec3(.71,.59,.48),stainSalt*(.42+.58*grit.b));
   // Pebbly pressure lips enclose smoother evaporating pans. Reuse the
   // existing grain atlas; gate the relief above the actual flood plane.
   float exposedSalt=1.-saltFlood*(1.-smoothstep(.031,.037,saltWorld.y));
   float lipSalt=exposedSalt*closeSalt*clamp(.82*ridgeSalt+.61*laceSalt+.23*grit.g,0.,1.);
   saltAlbedo+=lipSalt*(vec3(.976,.98,1.)-saltAlbedo)*.46;
   saltAlbedo*=1.-.19*exposedSalt*closeSalt*wall.b*(1.-ridgeSalt);
   diffuseColor.rgb*=saltAlbedo*mix(vec3(1.),vec3(.41,.54,.61),dampSalt);
  `).replace("#include <normal_fragment_maps>",`
   #include <normal_fragment_maps>
   // Screen derivatives of physical relief converted to a surface gradient.
   vec3 saltDx=dFdx(saltWorld),saltDy=dFdy(saltWorld);
   float saltBump=(.013*ridgeSalt-.004*gutter-.004*splitSalt-.002*branchSalt+.003*flour.a+.004*grit.a)*closeSalt;
   saltBump+=.005*laceSalt*closeSalt*grit.a+.008*lipSalt*(.5+grit.a);
   vec2 slopeSalt=(dFdx(saltBump)*saltDy.zx-dFdy(saltBump)*saltDx.zx)*vec2(1.,-1.);
   float detSalt=saltDx.x*saltDy.z-saltDx.z*saltDy.x;
   slopeSalt*=sign(detSalt)/max(abs(detSalt),1.e-9);
   slopeSalt+=.26*fineSalt*(vec2(seedSalt,fract(seedSalt*23.))-.5);
   normal=normalize(normal-mat3(viewMatrix)*vec3(slopeSalt.x,0.,slopeSalt.y));
   roughnessFactor=mix(.91-.16*wall.g,.48,dampSalt)+.32*floodSalt;
   roughnessFactor=mix(roughnessFactor,mix(.32,.73,grit.b),exposedSalt*closeSalt*(1.-lipSalt));
   roughnessFactor=mix(roughnessFactor,.94,lipSalt);
  `).replace("#include <opaque_fragment>",`
   vec3 saltHalf=normalize(saltSun+normalize(cameraPosition-saltWorld)+vec3(0.,.0001,0.));
   float sparkleSalt=smoothstep(.979,1.,dot(normal,mat3(viewMatrix)*saltHalf));
   outgoingLight+=saltRay*(sparkleSalt*sparkleSalt*step(.946,seedSalt)*fineSalt*3.8*
     smoothstep(.0,.09,saltSun.y)*(1.-.94*floodSalt));
   #include <opaque_fragment>`)},r}function To(e){let o=e?36:48,t=[],r=[],l=new Map,s=.125,p=0;for(let g=0;g<14;g++,s*=2){let T=function(y,b){let F=s*(ue(b)===f?y-(y&1):y),w=s*(ue(y)===f?b-(b&1):b),E=F*2097152+w,G=l.get(E);return G===void 0&&(G=t.length/2,t.push(F,w),l.set(E,G)),G},C=function(y,b,F){y!==b&&y!==F&&b!==F&&r.push(y,b,F)},f=g<3?o:yt(12,p+4+(p&1));for(let y=-f;y<f;y++)for(let b=-f;b<f;b++){if(b>=-p&&b<p&&y>=-p&&y<p)continue;let F=T(b,y),w=T(b,y+1),E=T(b+1,y),G=T(b+1,y+1);b===f-1&&y===f-1?(C(F,w,G),C(F,G,E)):(C(F,w,E),C(E,w,G))}p=f/2}let m=new le,u=new Float32Array(t.length*1.5);m.setIndex(r),m.setAttribute("position",new Le(u,3).setUsage(Pe));let d=new Float32Array(t.length/2),a=new Float32Array(u.length),c=m.index.array;m.setAttribute("normal",new Le(a,3).setUsage(Pe));function M(){a.fill(0);for(let g=0;g<c.length;g+=3){let f=c[g]*3,T=c[g+1]*3,C=c[g+2]*3,y=u[C]-u[T],b=u[C+1]-u[T+1],F=u[C+2]-u[T+2],w=u[f]-u[T],E=u[f+1]-u[T+1],G=u[f+2]-u[T+2],H=b*G-F*E,N=F*w-y*G,V=y*E-b*w;a[f]+=H,a[f+1]+=N,a[f+2]+=V,a[T]+=H,a[T+1]+=N,a[T+2]+=V,a[C]+=H,a[C+1]+=N,a[C+2]+=V}for(let g=0;g<a.length;g+=3){let f=a[g],T=a[g+1],C=a[g+2],y=1/(Math.sqrt(f*f+T*T+C*C)||1);a[g]=f*y,a[g+1]=T*y,a[g+2]=C*y}m.attributes.normal.needsUpdate=!0}let v,h;function L(g){let f=Ge(g.position.x/2)*2,T=Ge(g.position.z/2)*2;if(f===v&&T===h)return;let C=(f-v)*2097152+T-h;for(let y=0,b=0;y<t.length;y+=2,b+=3){let F=f+t[y],w=T+t[y+1],E=yt(ue(F)/208,ue(w)/64),G=l.get(t[y]*2097152+t[y+1]+C);u[b]=F,u[b+2]=w,u[b+1]=G===void 0?de(se(F,w),-.03,$(E,1,1.55)):d[G]}for(let y=0;y<d.length;y++)d[y]=u[3*y+1];v=f,h=T,m.attributes.position.needsUpdate=!0,M(),m.computeBoundingSphere()}return{g:m,tick:L}}function $t({root:e,low:o,light:t,camera:r},l){let{g:s,tick:p}=To(o);p(r||{position:{x:0,z:0}});let m=new re(s,So(t,l));return m.name="Costra · pressure ridges and brine pockets",m.receiveShadow=!0,e.add(m),{depthMap:vo(),tick:p}}var Ie=Math.PI/180;function bo(){let e=105671,o=new Uint8Array(32**3);for(let r=0;r<o.length;r++)e=Math.imul(e,1664525)+1013904223>>>0,o[r]=e>>>24;let t=new At(o,32,32,32);return t.format=We,t.wrapS=t.wrapT=t.wrapR=Ve,t.minFilter=t.magFilter=xe,t.needsUpdate=!0,t}var Mo=`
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
`,Yt=`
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
`,Jt=`
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
 }
`,Co=`${Yt}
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
 ${Jt}`,Fo=`${Yt}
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
 ${Jt}`;function Ao(e){let o=[],t=[],r=[];for(let[p,m,u,d]of[[221,7,3220,.24],[229,3.5,2970,.13],[248,4.2,2740,.32],[252.8,2,2670,.14],[265,2.7,3140,.18]]){let a=Math.ceil(m*19);for(let c=0;c<=a;c++){let M=2*c/a-1,v=p+m*M,h=v*Ie,L=.7+.19*Math.sin(1.81*v)+.088*Math.sin(5.6*v)+.048*Math.cos(14.7*v),g=u*Ie*d*(1-M*M)*L;for(let f=0;f<=6;f++){let T=(f-4)/4,C=.5+.5*Math.sin(v*6.1+T*3.7),y=u*(1+.014*Math.cos(v*1.7)+T*(.046+.014*C)),b=.031+g*(1-Math.abs(T)*(T>0?2:1))**2-2.5*Math.abs(T)-.5,F=o.length/3;o.push(y*Math.sin(h),b,-y*Math.cos(h)),t.push(.116+.079*C,.077+.04*C,.107+.029*C),c&&f&&r.push(F-8,F-1,F,F-8,F,F-7)}}}let l=new le;l.setAttribute("position",new pe(o,3)),l.setAttribute("color",new pe(t,3)),l.setIndex(r),l.computeVertexNormals();let s=new re(l,new oe({vertexColors:!0,side:ze,roughness:1}));s.name="Salar · western outcrops",e.add(s)}function eo({root:e,light:o,low:t}){Ao(e);let r={sun:new ve(o.sun),seconds:o.clock,lattice:new ve(bo())},l=a=>new je({uniforms:r,defines:{STEPS:t?8:13},vertexShader:Mo,fragmentShader:a,transparent:!0,depthWrite:!1});function s(a,c,M,v){let h=new re(c,M);return h.name=a,h.userData.noHorizon=!0,h.renderOrder=v,e.add(h),h}let p=s("Altiplano · ice streamers",new Ut(800,9800,64),l(Fo),-34);p.rotation.x=Math.PI/2,p.position.y=1390;let m=new we(2,2,2),u=l(Co),d=[[16,3450,433,1260,163,414,8],[56,2120,490,790,182,318,-16],[83,3840,454,1350,228,473,10],[98,2780,358,710,112,317,-8],[106,1980,533,584,99,204,18],[132,3710,478,1220,156,389,-9],[149,2430,378,907,168,327,12],[178,4060,339,1020,135,464,-17],[209,2270,510,760,201,387,4],[240,3530,501,1310,230,415,12],[263,1760,577,571,141,223,-19],[282,3980,394,1060,192,401,-6],[309,2850,469,742,106,308,18],[336,2080,529,836,226,301,-10]];for(let[a,c,M,v,h,L,g]of d){let f=s("Altiplano · cloud bank",m,u,-25-c/1e3);f.position.set(c*Math.sin(a*Ie),M,-c*Math.cos(a*Ie)),f.rotation.y=-(a+g)*Ie,f.scale.set(v,h,L)}}var{sin:Me,cos:he,PI:ge,max:ro,hypot:to}=Math,Ye=2*ge,q=2106153,Re=2566186,ie=7829888,fe=12828591,Je=1053721,ce=[-1,1],et=[-1.46,1.45],Ne=.847;function oo(){let e=[],o=[],t=[],r=[],l=[],s=new ae,p=new Be,m=new Be,u=new Be;function d(v,h,L,g=0){e.push(...v),t.push(m.x,m.y,m.z),s.setHex(h).toArray(o,o.length),r.push(L,g)}function a(v,h,L,g,f,T=.45,C=0){let y=e.length/3;m.fromArray(h).sub(p.fromArray(v)).cross(u.fromArray(g).sub(p)).normalize();for(let b of[v,h,L,g])d(b,f,T,C);l.push(y,y+1,y+2,y,y+2,y+3)}function c(v,h,L,g,f,T,C,y,b=.45,F=0,w=0,E=0,G=0,H=-1/0){let N=e.length/3,V=new Et().setFromEuler(new wt(G,E,w,"YZX"));for(let j=0;j<v.attributes.position.count;j++)p.fromBufferAttribute(v.attributes.position,j).multiply(u.set(f,T,C)).applyQuaternion(V),m.fromBufferAttribute(v.attributes.normal,j).applyQuaternion(V),d([h+p.x,ro(H,L+p.y),g+p.z],y,b,F);for(let j of v.index.array)l.push(N+j)}function M(v,h,L,g=!0){let f=new le;for(let[C,y,b]of[["position",e,3],["normal",t,3],["color",o,3],["finish",r,2]])f.setAttribute(C,new pe(y,b));f.setIndex(l),f.computeBoundingSphere();let T=new re(f,h);T.name=L,T.castShadow=T.receiveShadow=g,v.add(T)}return{quad:a,solid:c,mesh:M}}function wo(){let e=new oe({vertexColors:!0});return e.onBeforeCompile=o=>{let t=`varying vec3 vCoach; varying vec2 vFinish;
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
    diffuseColor.rgb*=.68+.32*smoothstep(.15,.84,q.y);`).replace("#include <roughnessmap_fragment>","float roughnessFactor=clamp(vFinish.x-.29*wet+.43*crust,.12,1.);").replace("#include <metalnessmap_fragment>","float metalnessFactor=vFinish.y;")},e}function _o(){let e=new oe({color:4809589,roughness:.113,transparent:!0,opacity:.48,depthWrite:!1});return e.onBeforeCompile=o=>{o.fragmentShader=o.fragmentShader.replace("#include <opaque_fragment>",`
   float edge=1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.);
   diffuseColor.a+=.5*edge*edge;
   #include <opaque_fragment>`)},e}function Bo(e,o,t,r){let l=[],s=[],p=[];function m(a,c,M,v,h){let L=r?8:16,g=r?6:12;for(let f=0;f<=g;f++)for(let T=0;T<=L;T++){let C=2*T/L-1,y=2*f/g-1,b=a+M*C,F=c+v*y,w=l.length/3;l.push(b,o(b,F)+.004,F),s.push(.012,.015,.022,h*ro(0,1-C*C-y*y)**2),T&&f&&p.push(w,w-L-1,w-1,w-1,w-L-1,w-L-2)}}m(0,0,2.75,1.52,.63);for(let a of et)for(let c of ce)m(a,c*Ne,.67,.46,.57),m(a,c*Ne,.32,.22,.9);let u=new le;u.setAttribute("position",new pe(l,3)),u.setAttribute("color",new pe(s,4)),u.setIndex(p);let d=new re(u,t);d.name="Salt bed · contact",d.renderOrder=-21,d.userData.noHorizon=!0,e.add(d)}function no(e,o){let{root:t,low:r}=e,l=[],s=[],p=wo(),m=_o(),u=new oe({vertexColors:!0,roughness:.55}),d=new Rt({vertexColors:!0,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),a=new we,c=new Map,M=new It(.335,.006,4,r?24:40);function v(g){return c.has(g)||c.set(g,new Ft(1,1,1,g).rotateX(ge/2)),c.get(g)}function h(g,f,T,C,y){let b=he(T),F=Me(T),w=new qe,E=new qe,G=new qe,H=(_,z)=>{let Y=g+b*_+F*z,J=f-F*_+b*z;return[Y,o(Y,J),J]},N=et.flatMap(_=>ce.map(z=>H(_,Ne*z)));l.push(...N);let V=N.reduce((_,z)=>_+z[1]*.25,0),j=(_,z)=>H(_,z)[1]-V;w.position.set(g,V,f),w.rotation.y=T,w.name="Colchani · 4×4",w.add(E,G),t.add(w),s.push({base:w,near:E,far:G}),Bo(E,j,d,r);for(let _ of[!1,!0]){let z=oo(),Y=_?oo():z,{quad:J,solid:K}=z,i=(...n)=>K(a,...n),R=(n,S,x,D,B,A,k=.4,I=0,ne=_?r?20:32:12,W=0,X=-1/0)=>K(v(ne),n,S,x,D,D,B,A,k,I,0,W,0,X),P=(n,S,x,D,B,A,k,I,ne=.43,W=0)=>i((n+x)/2,(S+D)/2,B,to(x-n,D-S),A,k,I,ne,W,Math.atan2(D-S,x-n)),O=(...n)=>Y.quad(...n,2702409,.15);i(0,.604,0,4.48,.384,1.29,Je),i(0,.762,0,1.87,.548,1.848,C,.28);for(let n of et){let S=.405+j(n,0);if(R(n,S,0,.071,1.69,q,.6,0,10),_){R(n,S,0,.148,.24,q),i(n,.785,0,1.06,.347,1.634,Je);for(let x of ce){let D=.573*x,B=.405+j(n,Ne*x);P(n,B,n+.17,.72,D,.062,.062,10050351);for(let A of ce)for(let k=0;k<3;k++){let I=.589-.102*k;P(n,B-.069+.017*k,n+A*I,.45,D,.016,.094,ie)}}}}i(-.42,1.081,0,3.68,.244,1.852,C,.29),i(1.829,1.055,0,1.032,.227,1.842,C,.29,0,-.038),i(1.811,1.171,0,1.035,.076,1.727,C,.26,0,-.052),i(-2.114,.753,0,.338,.555,1.842,C,.29),i(2.154,.75,0,.354,.542,1.826,C,.29),i(-.68,1.862,0,3.075,.11,1.731,C,.29),i(-.68,1.916,0,2.94,.04,1.601,C,.29),i(-.68,1.801,0,3.035,.025,1.682,q),O([1.337,1.193,-.88],[.805,1.815,-.836],[.805,1.815,.836],[1.337,1.193,.88]),O([-2.258,1.193,.88],[-2.165,1.815,.836],[-2.165,1.815,-.836],[-2.258,1.193,-.88]);for(let n of ce){let S=[[-2.258,1.193,n*.88],[1.337,1.193,n*.88],[.805,1.815,n*.836],[-2.165,1.815,n*.836]];O(...n>0?S:S.reverse()),i(-.45,1.208,.904*n,3.61,.045,.056,q);for(let[x,D,B]of[[-2.205,-2.116,.155],[-1.064,-1.123,.124],[-.072,-.096,.109],[1.328,.81,.089]])P(x,1.19,D,1.828,n*.864,B,.094,x<-1?C:q),_&&P(x,1.188,D,1.823,n*.916,B*.71,.017,x>1?C:q);if(i(-.68,1.839,n*.87,3.09,.034,.046,C,.3),i(-.01,.463,n*.978,1.86,.074,.19,ie,.47,.42),i(1.078,1.325,1.003*n,.123,.069,.281,q),i(1.097,1.405,1.142*n,.135,.172,.248,q,.28,0,0,n*.25),i(-2.283,.993,n*.854,.113,.354,.145,11085085,.19),_){i(1.03,1.408,1.156*n,.018,.143,.214,9809074,.106,.84,0,n*.25),i(-2.291,1.067,n*.856,.111,.074,.15,15309616,.18),i(-2.294,.94,n*.856,.11,.054,.15,fe,.21),i(-.006,.665,.93*n,1.785,.115,.037,ie,.5,.25);for(let x=0;x<3;x++)i(0,.505,n*(.987+x*.033),1.834,.013,.016,q);for(let x of[-.944,-.043,.889])i(x,.852,n*.926,.012,.692,.005,q);for(let x of[-.782,.133])i(x,1.074,.931*n,.205,.063,.026,q),i(x,1.084,.959*n,.173,.032,.043,fe,.27,.68);i(-.47,1.153,.929*n,3.49,.017,.012,ie,.34,.28),i(1.876,1.084,.924*n,.118,.057,.021,14449441,.19);for(let x of[-.936,.093])i(x,1.268,.45*n,.169,.411,.513,3748915,.88,0,.154),i(x-.045,1.474,.45*n,.046,.127,.218,ie),i(x-.064,1.546,.45*n,.148,.181,.311,4801086,.84,0,.146)}for(let x of et){let D=_?r?10:16:6,B=(W,X,ee)=>[x+X*he(ge*W/D),.449+X*Me(ge*W/D),n*ee];for(let W=0;W<D;W++){let X=n>0?W:W+1,ee=n>0?W+1:W,Fe=B(X,.492,1.023),Ae=B(ee,.492,1.023),ye=B(X,.567,.938),st=B(ee,.567,.938);J(Fe,ye,st,Ae,5394772,.49,.13),J(Fe,Ae,B(ee,.492,.794),B(X,.492,.794),q),J(ye,[ye[0],1.041,n*.92],[st[0],1.041,n*.92],st,C,.29)}let A=n*Ne,k=j(x,A),I=k+.405;if(R(x,I,A,.418,.303,Re,.79,0,_?r?24:40:12,0,k),R(x,I,A+n*.152,.232,.022,fe,.38,.52),R(x,I,A+n*.169,.128,.044,ie,.39,.45,12),!_)continue;i(x-.498,.348,.866*n,.035,.294,.316,Re,.8,0,-.1),R(x,I,A+n*.157,.368,.019,Re,.75),K(M,x,I,A+n*.166,1,1,1,3289652,.73),R(x,I,A+n*.17,.228,.015,fe,.36,.56),R(x,I,A+n*.181,.204,.013,ie,.42,.39),R(x,I,A+n*.193,.084,.034,fe,.31,.56,16),R(x,I,A+n*.215,.056,.018,q,.48,0,12);for(let W=0;W<6;W++){let X=Ye*W/6,ee=X+ge/6;R(x+.162*he(X),I+.162*Me(X),A+n*.19,.036,.012,Je,.56,0,8),R(x+.102*he(ee),I+.102*Me(ee),A+n*.198,.015,.029,fe,.27,.57,6)}let ne=r?24:40;for(let W=0;W<ne;W++)for(let X of ce){let ee=Ye*(W+.32*X)/ne;K(a,x+.415*he(ee),I+.415*Me(ee),A+X*.077,.031,1.96/ne,.158,W%2?3158066:Re,.78,0,ee,0,.27*X,k)}}}i(2.357,.936,0,.065,.377,1.83,q),i(2.401,.609,0,.212,.219,1.956,ie,.44,.35),i(-2.298,.551,0,.194,.193,1.927,q);for(let n of ce)if(i(2.399,.987,n*.665,.073,.206,.353,16772306,.155,.36),i(2.404,.987,n*.869,.077,.208,.061,14714148,.18),i(2.504,.681,n*.499,.099,.524,.073,q,.45,.3,0,0),_){i(2.507,.612,n*.803,.017,.099,.207,Je),i(2.519,.614,n*.806,.014,.069,.119,fe,.19,.47);for(let S=0;S<9;S++)i(2.438,.987,n*(.51+S*.038),.008,.187,.007,fe,.18,.56);P(1.334,1.225,1.207,1.375,n*.38,.021,.024,q),i(1.205,1.377,n*.38,.022,.021,.606,q)}if(R(2.519,.936,0,.035,1.11,q,.32,.42,10),_){for(let n=0;n<6;n++)i(2.398,.803+n*.053,0,.028,.018,.945,ie,.35,.42);i(2.349,.42,0,.121,.242,.871,ie,.58,.35,-.553),i(.999,1.233,0,.51,.142,1.658,q),i(.783,1.676,0,.054,.084,.237,q),i(.784,1.759,0,.032,.102,.025,q);for(let n=0;n<14;n++){let S=Ye*n/14;i(.619+.082*he(S),1.308+.139*he(S),-.451+.161*Me(S),.027,.029,.077,q,.57,0,-.53,0,S)}}if(R(-2.405,1.047,.196,.413,.278,Re,.79,0,_?28:12,ge/2),_)for(let n=0;n<(r?24:40);n++){let S=Ye*n/(r?24:40);i(-2.405,1.047+.412*he(S),.196+.412*Me(S),.286,.029,r?.078:.049,Re,.72,0,0,0,S)}R(-2.55,1.047,.196,.214,.022,ie,.47,.45,16,ge/2),R(-2.574,1.047,.196,.087,.043,q,.51,0,12,ge/2),i(-.668,2.013,0,2.919,.056,1.531,q);for(let n of ce){i(-.665,2.158,n*.762,2.94,.034,.035,q);for(let S of[-2.093,-1.224,-.149,.753])i(S,2.047,.75*n,.043,.244,.043,q)}for(let[n,S,x,D]of[[-1.45,1.17,.427,y],[-.366,.91,.317,6446146],[.395,.519,.259,9719855]]){let B=2.035+x;if(i(n,2.035+x*.41,0,S,x*.82,1.313,D,.84),i(n,B-.057,0,S-.095,.114,1.215,D,.87),_)for(let A of ce)i(n,B-.062,A*.614,S-.084,.084,.106,D,.84,0,0,0,A*.685),i(n+A*(S*.5-.042),B-.069,0,.099,.078,1.281,D,.84,0,-A*.786);for(let A of ce)if(i(n+S*.32*A,2.035+x*.5,0,.052,x+.026,1.337,q,.75),_){i(n,2.142,A*.658,S-.072,.016,.017,3157547);for(let k of ce)i(n+S*.32*k,2.251,A*.675,.059,.044,.018,fe,.48,.45)}}z.mesh(_?E:G,_?p:u,_?"Loaded expedition wagon":"Expedition silhouette"),_&&Y.mesh(E,m,"Tinted safety glass",!1)}}h(57,16.8,1.28,15656667,9917751),h(137,77,1.84,13024433,4280152),h(153,95,1.21,9988156,8152656),h(-115,-37,-.54,14537918,8536366),a.dispose(),M.dispose();for(let g of c.values())g.dispose();function L(g){let f=g?.position??g??{x:0,z:0};for(let{base:T,near:C,far:y}of s){let b=to(f.x-T.position.x,f.z-T.position.z);T.visible=b<=(r?320:480),C.visible=b<(r?19:32)+(C.visible?4:0),y.visible=!C.visible}}return L(e.camera),{tick:L,wheels:l}}var{abs:vt,max:tt,min:Go,hypot:St,PI:Ro}=Math,{smoothstep:ot}=_e,De=.031,Do=`
 varying vec3 vPool;
 void main(){
  vPool=(modelMatrix*vec4(position,1.)).xyz;
  gl_Position=projectionMatrix*viewMatrix*vec4(vPool,1.);
 }`,Lo=`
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
  // Small wavelets refract around exposed salt. The local bed gradient
  // bends the crests, and the open mirror receives exactly zero perturbation.
  vec2 dx=dFdx(p),dy=dFdy(p);
  vec2 shore=(dFdx(depth)*dy.yx-dFdy(depth)*dx.yx)*vec2(1.,-1.);
  float fringe=smoothstep(.001,.006,depth)*(1.-smoothstep(.009,.021,depth));
  float tide=depth*495.+dot(p,vec2(3.1,-4.6))+curl;
  float band=fringe*(1.-smoothstep(.7,3.1,fwidth(tide)));
  if(band>0.){
   float det=dx.x*dy.y-dx.y*dy.x;
   shore*=sign(det)/max(abs(det),1.e-9);
   slope+=shore*band*(.24+.15*gust)*sin(tide-3.3*seconds);
  }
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
 }`;function ao({root:e,low:o,renderer:t,camera:r,light:l,scene:s},p,m){let u=s?.getObjectByName("초롱불"),d=new ct(0,0,0,0),a=new Lt,c=new Nt,M=new zt(1,1,{type:t?.extensions?.has?.("EXT_color_buffer_float")?_t:Ke,minFilter:xe,magFilter:xe,generateMipmaps:!1}),v=new Gt,h=Array.from({length:o?10:18},()=>new ct(0,0,0,0)),L=new ve(!1),g=new je({transparent:!0,depthWrite:!1,vertexShader:Do,fragmentShader:Lo,defines:{COUNT:h.length},uniforms:{seconds:l.clock,lamplight:{value:d},depthMap:{value:p},reflection:{value:M.texture},matrixMirror:{value:v},prints:{value:h},moving:L}}),f=new re(new Pt(18e3,18e3,8,8).rotateX(-Ro/2),g);e.add(f),f.name="Espejo · shallow brine",f.position.y=De,f.renderOrder=-20,f.userData.noHorizon=!0;let T=0;function C(){if(!(T===2||M.width===1||!t?.compile||t.getRenderTarget()))if(T++===0)try{t.setRenderTarget(M),t.compile(s,a)}finally{t.setRenderTarget(null)}else t.compile(s,r)}let y=0,b=1;f.onBeforeRender=(i,R,P)=>{if(P!==r||i.getRenderTarget())return;i.getDrawingBufferSize(c);let O=Go(1,Math.sqrt((o?415e3:126e4)*b/tt(1,c.x*c.y))),n=tt(1,Math.round(c.x*O)),S=tt(1,Math.round(c.y*O));M.setSize(n,S),a.near=P.near,a.far=P.far,a.fov=P.fov,a.aspect=P.aspect,a.zoom=P.zoom*.958,a.updateProjectionMatrix();let x=a.matrix.copy(P.matrixWorld).elements;x[1]*=-1,x[4]*=-1,x[6]*=-1,x[9]*=-1,x[13]=2*De-x[13],a.matrix.decompose(a.position,a.quaternion,a.scale),a.updateMatrixWorld(!0);let D=a.projectionMatrix.elements,B=vt(x[1])/D[0]+vt(x[5])/D[5]-x[9]+(x[13]-De)/P.far;if(B<=1e-5)return;let A=2/B;D[2]=A*x[1],D[6]=A*x[5],D[10]=1+A*x[9],D[14]=A*(x[13]-De),a.projectionMatrixInverse.copy(a.projectionMatrix).invert(),v.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse);let{autoUpdate:k,needsUpdate:I}=i.shadowMap;try{f.visible=!1,i.shadowMap.autoUpdate=!1,i.shadowMap.needsUpdate=!1,i.setRenderTarget(M),i.render(R,a)}finally{i.setRenderTarget(null),i.shadowMap.autoUpdate=k,i.shadowMap.needsUpdate=I,f.visible=!0}};let F=h.map(()=>({time:-1/0})),w=new Map,E=h.length/2,G=0,H=0,N=new Oe(new kt(1,5,3),new oe({color:12902124,roughness:.1,metalness:.24}),o?32:72);N.name="Salpicaduras · salt spray",N.visible=!1,N.userData.noHorizon=!0,N.frustumCulled=!1,N.instanceMatrix.setUsage(Pe),e.add(N);let V=new He;function j(i,R,P,O){let n=R.strength*17;if(n<.35||P>.52)return O;let S=Math.ceil((o?8:17)*n*b);for(let x=0;x<S&&O<N.instanceMatrix.count;x++){let D=2.39996*x+i.x+i.y,B=(1.73+.62*Math.sin(D*7))*n,A=P*(B-4.905*P);if(A<.006)continue;let k=.08+P*(1.09+.55*Math.cos(D*4))*n;V.position.set(i.x+k*Math.sin(D),De+A,i.y+k*Math.cos(D));let I=(.006+.003*Math.sin(D*11))*n;V.scale.set(I,I*(1+vt(B-9.81*P)),I),V.updateMatrix(),N.setMatrixAt(O++,V.matrix)}return O}function _(){L.value=!1,w.clear(),N.visible=!1,N.count=0;for(let i of F)i.time=-1/0;for(let i of h)i.w=0}function z(i,R,P,O){let n=De-se(R,P);if(n<=0)return;let S=i===null?G++%E:E+H++%E,x=F[S];x.time=y,x.speed=Math.sqrt(9.81*n),x.strength=O*ot(n,0,.014),h[S].set(R,P,.09,0)}function Y(i,{x:R,z:P},O,n){let S=w.get(i);if(!S){w.set(i,{x:R,z:P,step:.35,side:1,air:O});return}let x=R-S.x,D=P-S.z,B=St(x,D);if(B>1.5)S.step=.35;else if(!O){if(S.air)z(i,R,P,.059),S.step=0;else if(B>1e-4){let A=ot(B/tt(n,.001),3,6),k=.6+.29*A;S.step+=B,S.step>=k&&(S.step-=k,S.side=-S.side,z(i,R-.102*S.side*D/B,P+.102*S.side*x/B,.028+.012*A))}}S.x=R,S.z=P,S.air=O}function J({t:i,dt:R,p:P,airborne:O=!1,playing:n=!1,quality:S=1,others:x}){if(y=i,b=S,f.visible&&C(),u?.visible&&!n?d.copy(u.position).setW(u.intensity):d.w=0,!f.visible||n||!P){w.size&&_();return}if(Y(null,P,O,R),x){for(let[B,A]of x)St(A.x-P.x,A.z-P.z)<18?Y(B,A,A.lift>.005,R):w.delete(B);for(let B of w.keys())B!==null&&!x.has(B)&&w.delete(B)}L.value=!1;let D=0;for(let B=0;B<h.length;B++){let A=F[B],k=y-A.time,I=h[B];if(k<0||k>=2.12){I.w=0;continue}I.z=.092+k*A.speed,I.w=A.strength*ot(k,0,.046)*(1-ot(k,.12,2.12))/(1+k*.75),I.w>0&&(L.value=!0),k<.52&&St(P.x-I.x,P.z-I.y)<(o?6:10)&&(D=j(I,A,k,D))}N.count=D,N.visible=D>0,D&&(N.instanceMatrix.needsUpdate=!0)}let K={label:"얕은 물",on:!0,change(i){f.visible=K.on=!!i,m.value=i?1:0,_()}};return{option:K,tick:J,dispose(){M.dispose()}}}var{sin:te,cos:Ce,abs:Ct,min:bt,max:so,exp:io,hypot:Mt,PI:at}=Math,{lerp:Tt,smoothstep:nt}=_e,co=at/180,rt=2*at;function Z(e,o){let t=Math.imul(e,16391)^Math.imul(o,65537)^105671;return t=Math.imul(t^t>>>16,73244475),t=Math.imul(t^t>>>16,73244475),((t^t>>>16)>>>0)/4294967296}function po(e,o,t){let r=new le;return r.setAttribute("position",new pe(e,3)),r.setAttribute("color",new pe(o,3)),r.setIndex(t),r.computeVertexNormals(),r}function uo(e,o,t,r,l=!1,s=l){let p=new re(t,r);return p.name=o,p.castShadow=l,p.receiveShadow=s,e.add(p),p}function Po({root:e,low:o},t){let r=new oe({vertexColors:!0,roughness:1,side:ze}),l=new ae(5589076),s=new ae(11761750),p=new ae(8811640),m=new ae;function u(a,c){let M=Math.floor(a);return Tt(Z(M,c),Z(M+1,c),nt(a-M,0,1))}function d(a,c,M,v,h){let L=[],g=v+1,f=[],T=[],C=[],y=[0];for(let F=0;F<a.length-2;F+=2){let w=a[F],E=a[F+2],G=Math.ceil((E-w)/(w>=109&&w<120?.09:M));for(let H=0;H<G;H++)L.push([F,H/G])}L.push([a.length-4,1]);for(let F=0;F<L.length;F++){let[w,E]=L[F],G=Tt(a[w],a[w+2],E),H=co*G;(F&&F===L.length-1||G-a[0]>25*y.length)&&y.push(F);let N=Tt(a[w+1],a[w+3],E),V=u(G*.19,h),j=u(G*.73,h+8),_=G>=109&&G<=120,z=_?te(G*2.8+h)+.46*te(G*7.1)+.22*Ce(G*15.4-h):3.8*(j-.5)+2.1*(u(G*1.91,h)-.5)+1.15*(u(G*4.17,h)-.5),Y=N+.038*bt(1,so(N,0)*2.7)*z*te(E*at),J=c*(1+(_?.041*Ce(G*.63)+.025*te(G*1.58+h):.1*(V-.5)+.046*(j-.5))),K=2.8*(V-.5)+1.1*(j-.5);for(let i=0;i<=v;i++){let R=(i-v+2)/(v-2),P=1+bt(0,R),O=G+R*K+.39*j*R*R,n=u(O*.44,h+21),S=.56*n+.31*u(O*1.24,h+11)+.13*u((O+R*n)*3.06,h),x=J*(1+R*(R>0?.65:.21+.12*S)),D=R<=0?P*P*(1+R*(1.4-1.94*S)):1-8*R,B=t+Math.tan(Y*co)*J*D-8*(1-P)-so(0,R)*90,A=f.length/3;f.push(te(H)*x,B,-Ce(H)*x);let k=1-nt(Ct(P-.34-.38*V+.16*j),.026,.17);m.copy(l).lerp(p,.12+.63*S).lerp(s,.4*k+.31*n),m.lerp(p,h===4?.06:.34).multiplyScalar(.54+.6*S+.21*(1-P)+.13*V).toArray(T,A*3),F&&i&&C.push(A-g-1,A-1,A,A-g-1,A,A-g)}}let b=po(f,T,C);for(let F=1;F<y.length;F++){let w=y[F-1],E=y[F],G=new le;for(let[H,N]of Object.entries(b.attributes)){let V=N.array.slice(w*g*3,(E+1)*g*3);G.setAttribute(H,new Le(V,3))}G.setIndex(C.slice(w*v*6,E*v*6).map(H=>H-w*g)),uo(e,h===3?"Tunupa · eroded crater":"Cordillera oriental · serranía Intersalar",G,r)}b.dispose()}d([-12,-.2,-5,.09,0,.18,10,.27,20,.25,30,.36,35,.69,40,1.26,43,.91,47,.83,50,1.08,52,.94,56,.98,59,1.08,62,1.23,65,1.55,67,1.84,69,2.02,70,1.96,71,2.1,73,1.73,75,1.49,77,1.27,79,1.33,82,1.38,85,1.02,87,1.16,90,1.02,92,.96,95,1.09,97,1.16,99,1.04,102,1.23,104,1.08,106,1.14,109,.93,110,.82,113,.78,114,.754,114.65,.738,115,.738,116,.633,117,.53,120,.56,124,.32,128,.22,132,.24,135,.18,139,.09,146,-.13],2630,o?.3:.17,o?7:10,2),d([11,-.13,33,.17,45,.31,50,.48,57,.37,67,.81,73,.59,82,.74,89,.43,94,.31,102,.52,108,.39,116,.17,124,.12,134,-.17],1640,o?.36:.21,o?6:8,4),d([280,-.2,293,.11,299,.09,302,.19,305,.26,306.8,.56,307.3,.61,307.5,.56,307.7,.71,308.15,.65,308.6,.49,310,.29,314,.21,321,.12,334,-.15],2930,o?.22:.13,7,3)}function Eo(e,o){let t=new oe({vertexColors:!0,roughness:.88});return t.onBeforeCompile=r=>{Object.assign(r.uniforms,{uUyuniFlood:o,uUyuniSun:{value:e.sun},uUyuniRay:e.solarRGB}),r.vertexShader=`
   varying vec3 vSalt;
  `+r.vertexShader.replace("#include <begin_vertex>",`
   #include <begin_vertex>
   vSalt=(modelMatrix*vec4(position,1.)).xyz;`),r.fragmentShader=`
   varying vec3 vSalt;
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
    float saltLine=vSalt.y+.043*(saltDust-.5)+.018*(saltPit-.5)*saltDetail;
    float saltWet=uUyuniFlood*(1.-smoothstep(.034,.128,saltLine));
    float saltVar=.24*(saltPit-.5)*saltDetail+.21*(saltGrain-.5)*saltFine+
      .135*(saltDust-.5)*(1.-smoothstep(.05,.22,saltDx));
    // A broken bloom just above the darker saturated foot.
    float bloom=uUyuniFlood*(1.-smoothstep(.003,.024+saltDx,abs(saltLine-.112)))*saltDetail;
    diffuseColor.rgb*=mix(vec3(1.),vec3(.43,.54,.63),saltWet)*(1.+saltVar+.32*bloom);
   `).replace("#include <normal_fragment_maps>",`
    #include <normal_fragment_maps>
    vec2 saltFacet=vec2(saltGrain-.5,fract(saltGrain*17.1)-.5)*saltFine;
    saltFacet+=vec2(saltPit-.5,saltDust-.5)*saltDetail*.68;
    normal=normalize(normal+mat3(viewMatrix)*vec3(saltFacet.x,0.,saltFacet.y)*.36);
    roughnessFactor=mix(.91,.36,saltWet)+.12*(saltDust-.5)*saltDetail;
   `).replace("#include <opaque_fragment>",`
    vec3 toEye=normalize(cameraPosition-vSalt);
    vec3 halfRay=normalize(uUyuniSun+toEye+vec3(0.,.0001,0.));
    float fleck=smoothstep(.993,1.,dot(normal,mat3(viewMatrix)*halfRay));
    outgoingLight+=uUyuniRay*(fleck*fleck*2.6*step(.91,saltGrain)*saltFine*
       smoothstep(0.,.07,uUyuniSun.y));
    #include <opaque_fragment>`)},t.customProgramCacheKey=()=>"uyuni-halita-2",t}var Uo=[[1.27,.14,.026,.87],[.71,.42,.091,.97],[1.08,.06,.048,.72],[.56,.48,.076,.82],[.93,.23,.032,.96],[1.21,.09,.041,.82],[.77,.29,.064,.91],[.84,.31,.058,.76],[1.34,.12,.021,.93],[.68,.37,.097,.88],[1.06,.22,.029,.79],[.61,.43,.055,.94],[1.16,.07,.062,.8],[.91,.25,.034,.96],[.74,.36,.087,.78]];function ko({low:e,root:o},t,r){let l=[],s=[],p=[],m=new ae(16776695),u=new ae(9868185),d=new ae;for(let c=0;c<ke.length;c++){let[M,v,h,L]=ke[c],g=c<3||c===7||c===10||c===11||c===12,[f,T,C,y]=Uo[c],b=g?e?26:50:e?13:22,F=g?e?10:17:e?6:9,w=l.length/3,E=Z(c,37)*rt,G=Ce(E),H=te(E),N=h*(.09+.21*Z(c,11)),V=.78+.62*Z(c,18);for(let _=0;_<=F;_++){let z=_/F,Y=te(z*at),J=T+(1.06-T)*(1-z)**V;for(let K=0;K<b;K++){let i=K/b*rt,R=Ce(i),P=te(i),O=i+E,n=io(-6*(1+R)-8*(z-.53)**2),S=.079*te(O*3)+.046*te(5*i+E)+.022*Ce(9*i+E+z),x=Z(_+30*c,K)-.5,D=Ct(te(O*3+.83*te(2*i)+z*.71)),B=(1-nt(D,.04,.48))*Y,A=io(-(((z-.16-.051*te(O*3))/.081)**2)),k=J*(1+S+x*.073-.29*n-.1*B+.08*A),I=N*z+h*k*R,ne=h*k*P*y,W=bt(1,1.14*h/Mt(I,ne)),X=M+W*(G*I-H*ne),ee=v+W*(H*I+G*ne),Fe=L*f*z-C*(1-z)**3+.021*x+.064*z*(S+T*P)-.054*Y*n;l.push(X,Fe,ee),d.copy(u).lerp(m,.24+.76*nt(Fe,.018,.18+C)),d.multiplyScalar(.96+x*.15-.28*n+S*.32-.23*B+.1*A).toArray(s,s.length);let Ae=w+_*b+K,ye=w+_*b+(K+1)%b;_&&p.push(Ae-b,Ae,ye,Ae-b,ye,ye-b),g&&_>0&&Z(_-81*c,K)>.81-.19*B&&r.push([X,Fe,ee,.011+.022*Z(K,_)])}}let j=l.length/3;l.push(M+N*G,L*f+.024,v+N*H),m.toArray(s,s.length);for(let _=0;_<b;_++)p.push(j,j-b+(_+1)%b,j-b+_);if(g)for(let _=0;_<(e?48:112);_++){let z=rt*Z(_+56,c),Y=h*(.74+.89*Z(c-18,_)**2),J=M+Ce(z)*Y,K=v+te(z)*Y;r.push([J,se(J,K)+.006,K,.009+.047*Z(_,c+56)**2])}}let a=po(l,s,p);uo(o,"Parvas de Colchani · hand-heaped salt",a,t,!0)}function Io({root:e,low:o},t){let r=[];for(let[l,s,p,m]of[[-62,39,36,17],[29,42,24,12],[-48,1,17,13],[22,-16,23,7]]){let u=[];for(let d=0;d<(o?260:680);d++){let a=l+p*(2*Z(l,d)-1),c=s+m*(2*Z(d,s)-1);if(Ct(se(a,c)-.036)>.004)continue;let M=.015+.042*Z(d,9)**2;for(let v=0;v<6;v++){let h=a+.31*(Z(d,v)-.5),L=c+.19*(Z(v,d)-.5);u.push([h,se(h,L),L,M*(.42+.65*Z(d-v,6))])}}u.length&&r.push(lo(e,u))}return r.push(lo(e,t)),l=>{for(let s of r){let p=s.boundingSphere.distanceToPoint(l);s.visible=p<(o?12:23)+(s.visible?3:0)}}}function lo(e,o){let t=new Oe(new we(1,1,1),new oe({roughness:.31,metalness:.025}),o.length),r=new He,l=new ae;for(let s=0;s<o.length;s++){let[p,m,u,d]=o[s],a=Z(s,-2),c=Z(s,24);r.position.set(p,m,u),r.rotation.set(a-.46,rt*c,.59*te(s*41)),r.scale.set(d*1.52,d*(.75+a),d*(.87+.35*c)),r.updateMatrix(),t.setMatrixAt(s,r.matrix),t.setColorAt(s,l.setRGB(.78+.21*a,.79+.18*c,.8+.17*a))}return t.name="Halita · cubic efflorescence",t.receiveShadow=!0,t.userData.noHorizon=!0,t.computeBoundingSphere(),e.add(t),t}function No(e){let o,t="염전 산책";function r(l,s){l.clear(),o?.remove(),o=document.createElement("dialog"),o.id="uyuniTrail",o.setAttribute("aria-label","우유니 소금 평원"),o.style.cssText="background:#101e32;color:#fff5de;border:1px solid #d6c7a8;border-radius:18px;width:min(355px,90vw);max-height:83dvh;padding:18px;box-sizing:border-box;overflow:auto;margin:auto",o.innerHTML='<strong style="font-size:18px">우유니 소금 평원</strong><p style="font-size:13px;color:#c6d8d4;line-height:1.55">소금꽃 사이를 지나 남쪽 소금섬까지 걸어 보세요.<br>목적지를 고르면 출발해요. 직접 움직이면 멈춰요.</p>';for(let p of[-2,8,9,11,10,3,2,4,5,7,1,6,0,-1]){let m=document.createElement("button"),u=$e[p];if(m.style.cssText="color:inherit;background:#ffffff0c;border:1px solid #ffffff24;display:flex;align-items:center;justify-content:space-between;width:100%;border-radius:10px;min-height:42px;font-size:14px;padding:7px 12px;margin-top:5px",u){m.dataset.stop=p,m.textContent=u.title,p>=8&&(m.style.background="#275359");let d=document.createElement("span");d.style.color="#ffd396";let a=xt(s,u).reduce((c,M,v,h)=>c+Mt(M.x-(h[v-1]||s).x,M.z-(h[v-1]||s).z),0);d.textContent=a<.15?"현재 위치":`${Math.round(a)} m`,m.append(d)}else if(p===-2){let d=()=>{m.textContent="얕은 물 · "+(e.on?"켜짐":"꺼짐"),m.setAttribute("aria-pressed",String(e.on))};d(),m.onclick=()=>{e.change(!e.on),d()},o.append(m);continue}else m.textContent="닫기";m.onclick=()=>{o.close(),u&&l.walk(u)},o.append(m)}document.body.append(o),o.showModal()}return{label:t,route:xt,open:r,outlook:l=>$e.find((s,p)=>p!==3&&Mt(l.x-s.x,l.z-s.z)<1.3),dispose(){o?.remove()}}}function fo(e){let o=new ve(1),t=[],r=$t(e,o),l=no(e,se);Po(e,se(0,0)+1.65),eo(e),ko(e,Eo(e.light,o),t);let s=Io(e,t),p=ao(e,r.depthMap,o),m=No(p.option),u=e.scene.children.find(M=>M.isDirectionalLight&&M.castShadow),d=u?.target.position.clone(),a=new Be;function c(M,v){u&&(a.set(M,0,v).sub(u.target.position),a.lengthSq()!==0&&(u.target.position.add(a),u.position.add(a),e.renderer.shadowMap.needsUpdate=!0))}return{height:se,nav:jt,trail:m,photo:$e[2],tick(M){let v=e.camera.position;c(12*Math.round(v.x/12),12*Math.round(v.z/12)),r.tick(e.camera),l.tick(e.camera),s(v),p.tick(M)},dispose(){d&&c(d.x,d.z),m.dispose(),p.dispose()}}}worldResult=fo(worldContext);worldResult.schedule={dawn:1798795637561,rise:1798797077561,contact:1798797319124,full:1798797508542,end:1798797902463};
return worldResult}
