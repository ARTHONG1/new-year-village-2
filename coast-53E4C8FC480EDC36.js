/*uyuni*/export function build(worldContext){let worldResult;
var zt=E("BoxGeometry");var Lt=E("BufferAttribute"),it=E("BufferGeometry");var pt=E("Color");var we=E("CylinderGeometry");var _e=E("Data3DTexture");var le=E("DataTexture");var qt=E("DoubleSide");var Dt=E("DynamicDrawUsage");var Be=E("Euler");var nt=E("Float32BufferAttribute");var Ot=E("Group");var Ge=E("HalfFloatType");var Ht=E("InstancedMesh");var mt=E("LinearFilter");var Re=E("LinearMipmapLinearFilter");var wt=E("MathUtils");var Le=E("Matrix4");var at=E("Mesh"),De=E("MeshBasicMaterial");var ot=E("MeshStandardMaterial");var Pe=E("NoColorSpace");var Vt=E("Object3D");var Ee=E("PerspectiveCamera");var Ue=E("PlaneGeometry");var ke=E("Quaternion");var Wt=E("RedFormat");var jt=E("RepeatWrapping");var Ie=E("RingGeometry");var Kt=E("ShaderMaterial");var Ne=E("SphereGeometry");var ze=E("TorusGeometry");var qe=E("Triangle");var Tt=E("Uniform");var Qt=E("UnsignedByteType");var Oe=E("Vector2"),ft=E("Vector3"),pe=E("Vector4");var He=E("WebGLRenderTarget");function E(t){return worldContext.T[t]}var{abs:We,min:$t,max:Zt,hypot:je}=Math,de=-180,fe=180,xe=()=>-55,me=()=>55,Ut=[[6.92,-12.43,1.15,.81],[11.7,-12.78,1.03,.72],[16.44,-13.26,1.23,.79],[22.5,-14.22,.89,.62],[27.8,-14.5,1.08,.78],[33,-15.2,1.02,.73],[39,-15.75,1.18,.71],[9.6,-18.6,.94,.69],[14.6,-19.1,1.13,.66],[20.4,-19.4,1.18,.83],[25.4,-19.9,.9,.65],[30.4,-20.55,1.12,.74],[35.6,-21,1.25,.83],[41,-21.4,.91,.62],[47.6,-21.7,1.15,.74]];function Xt(t,e,o,r){let n=o*Math.PI/180;return[t-3*Math.sin(n),e-3*Math.cos(n),r]}var Et=[...Ut.map(([t,e,o])=>[t,e,o*1.14+.31]),[57,16.8,3.32],[-115,-37,3.32],Xt(-5,-19.1,-54,4.92),Xt(-6.78,31.92,178,4.92),Xt(-16.84,-31.67,-7,4.92),Xt(-18.56,32.16,174,3.9)];function Ke(t,e){if(!Number.isFinite(t)||!Number.isFinite(e)||t<de||t>fe||e<xe()||e>me())return!1;if(We(e)<10)return!0;for(let[o,r,n]of Et)if((o-t)**2+(r-e)**2<n*n-1e-8)return!1;return!0}function yo(t,e,o){let r=Zt(1,Math.ceil(je(e,o)/.13));e/=r,o/=r;for(let n=0;n<r;n++){let i=Zt(de,$t(fe,t.x+e)),l=Zt(xe(),$t(me(),t.z+o));if(We(l)>10)for(let[u,d,h]of Et){let s=i-u,c=l-d,S=s*s+c*c;if(S<h*h){let g=(h+3e-4)/Math.sqrt(S);i=u+g*s,l=d+g*c;break}}t.x=i,t.z=l}}function Qe(t,e,o,r,n=!1){let i=o*o+r*r;if(!i)return 1;let l=$t(1,o?(o>0?fe-t:de-t)/o:1,r?(r>0?me()-e:xe()-e)/r:1);for(let u=n?Ut.length:0;u<Et.length;u++){let[d,h,s]=Et[u],c=d-t,S=h-e,g=c*o+S*r;if(g<=0)continue;let x=s*s*i-(c*r-S*o)**2;x>1e-9*i&&(l=$t(l,(g-Math.sqrt(x))/i))}return Zt(0,l)}var Xe={valid:Ke,move:yo,sight:Qe},Jt=[[-178,0,"마른 소금 평원",307.7,-10,37],[-49,2,"물과 소금의 경계",103,-19,44],[1.45,-10.1,"콜차니 소금꽃",71,-7,42],[0,0,"일출 전망점",114.6,0,21],[51,11,"물가의 탐사차",134,-6,45],[178,0,"동쪽 하늘 거울",114.6,0,28],[-111,-30,"염전의 탐사차",330,-6,44],[-20,10,"투누파 조망",307.7,0,21],[9.4,-15.6,"소금꽃 사이길",84,-13,48],[32,-26,"채염장 뒷물가",155,-9,46],[-62,39,"갈라진 소금 물길",285,-19,48],[27,45,"물 위의 소금섬",104,-12,44]].map(([t,e,o,r,n,i])=>({x:t,z:e,title:o,az:r,pitch:n,fov:i})),Yt=(t,e)=>Qe(t.x,t.z,e.x-t.x,e.z-t.z)===1,ue=(t,e)=>je(t.x-e.x,t.z-e.z),Ve;function vo(){let t=[],e=[];for(let[o,r,n]of Et)for(let i=0;i<10;i++){let l=i*Math.PI/5,u=(n+.12)/Math.cos(Math.PI/10),d={x:o+u*Math.cos(l),z:r+u*Math.sin(l)};if(!Ke(d.x,d.z))continue;let h=t.length;e.push([]);for(let s=0;s<h;s++)if(Yt(t[s],d)){let c=ue(t[s],d);e[s].push([h,c]),e[h].push([s,c])}t.push(d)}return{points:t,edges:e}}function he(t,e){if(Yt(t,e))return[e];let{points:o,edges:r}=Ve??(Ve=vo()),n=o.length,i=o.map(h=>Yt(t,h)?ue(t,h):1/0),l=o.map(h=>ue(h,e)),u=new Int16Array(n).fill(-1),d=new Uint8Array(n);for(;;){let h=-1,s=1/0;for(let c=0;c<n;c++)!d[c]&&i[c]+l[c]<s&&(h=c,s=i[c]+l[c]);if(h<0)throw Error("염전 산책 경로를 찾지 못했어요");if(Yt(o[h],e)){let c=[e];for(;h>=0;h=u[h])c.unshift(o[h]);return c}d[h]=1;for(let[c,S]of r[h])i[h]+S<i[c]&&(u[c]=h,i[c]=i[h]+S)}}var{floor:Ct,round:_t,min:ve,max:Se,abs:ut,imul:ge}=Math,{smoothstep:$,lerp:dt}=wt,So=.031,Ze=.0040767062455415;function ht(t,e){let o=ge(t,374761393)^ge(e,668265263)^105671;return o=ge(o^o>>>13,1274126177),((o^o>>>16)>>>0)/4294967296}function bt(t,e){let o=Ct(t),r=Ct(e),n=$(t-o,0,1),i=$(e-r,0,1);return dt(dt(ht(o,r),ht(o+1,r),n),dt(ht(o,r+1),ht(o+1,r+1),n),i)}var X=768,Ye=32,Mt;function To(){let t=new Uint8Array(X*X*4),e=[];for(let o=-2;o<22;o++)for(let r=-2;r<20;r++){let n=(r+18)%18,i=(o+20)%20;e.push(r+.26+.5*(o&1)+.64*(ht(n,i)-.5),o+.5+.69*(ht(n+33,i)-.5),ht(n,i-36))}for(let o=0,r=0;o<X;o++)for(let n=0;n<X;n++,r+=4){let i=(n+.5)*18/X,l=(o+.5)*20/X,u=10,d=10,h=0,s=3*((Ct(l)+1)*22+Ct(i)+1);for(let g=s;g<=s+132;g+=66)for(let x=g;x<=g+6;x+=3){let _=i-e[x],y=.9*(l-e[x+1]),f=_*_+y*y;f<u?(d=u,u=f,h=e[x+2]):f<d&&(d=f)}let c=.89*(Math.sqrt(d)-Math.sqrt(u)),S=.46+.54*bt(n/9,o/9);t[r]=ve(255,_t(c*745)),t[r+1]=_t(255*S*(1-$(c,0,.17))),t[r+2]=_t(h*255),t[r+3]=Ct(ht(n,o)*256)}return t}function bo(t,e){let o=t*X/Ye-.5,r=e*X/Ye-.5,n=Ct(o),i=Ct(r),l=(n%X+X)%X,u=(i%X+X)%X,d=(l+1)%X,h=u*X,s=(u+1)%X*X;return dt(dt(Mt[4*(l+h)+1],Mt[4*(d+h)+1],o-n),dt(Mt[4*(l+s)+1],Mt[4*(d+s)+1],o-n),r-i)/255}function $e(t,e){let o=t+.45*(bt(t*.31,e*.31)-.5),r=e+.43*(bt(t*.31+59,e*.31)-.5),n=bo(o,r),i=bt(t*.92,e*.92),l=bt(t*.17+4,e*.19+37)-.5,u=$(-t,15,36),d=$(-t,50,86),h=-.003-.011*$(t,11,99)+.008*l+.004*(i-.5),s=bt(.074*t+9,.095*e-2)-.5,c=.027+2e-4*(-t-35)+.038*s+.019*l+.005*(i-.5),S=dt(h,dt(c,.05+.008*l+.004*(i-.5),d),u),g=t+9+.47*(e-6),x=t-6-.33*(e+4),_=Se(1-$(g*g/10+(e-6)**2/18,0,1),1-$(x*x/5+(e+4)**2/11,0,1));if(S+=_*(.029+.009*i+.007*l),t<0&&t>-110&&e>12){let y=t+62,f=e-39-.18*y-3.5*Math.sin(y*.19)+2.4*l+.4*i,b=ve(ut(f),ut(f+6-5*Math.sin(.14*y+1.3))*.79),C=$(e,12,23)*(1-$(ut(y),24,43));S=dt(S,.049+.012*s+.008*l-.048*(1-$(b,.45,3.4+s)),C)}if(t>1&&t<61){let y=$(t,1,7)*(1-$(t,46,61)),f=e+.128*t+.68*l+.23*i;if(f<-8&&f>-21){let v=f>-14.45,M=ut(f+(v?11.4:17.48)+.64*s),F=bt(.29*t+14,v?4:17),w=1-$(M,.16+.43*F,1.23+1.29*F+.46*l);S+=y*(.024+.051*F+.016*s+.009*i)*w}let b=e-44+3.25*Math.sin(.33*t+1)+3*l+.9*(i-.5),C=ve(ut(b),ut(b+7+3*Math.cos(.41*t))*1.7);S+=y*(.056+.026*s+.018*l)*(1-$(C,.2,3.3))}return S+n*(.006+.002*u+.003*_)}var Je;function rt(t,e){return Mt||(Mt=To(),Je=Ze-$e(0,0)),t===0&&e===0?Ze:$e(t,e)+Je*(1-$(t*t+e*e,0,16))}var ye;function Mo(){let o=ye??new Uint8Array(851968);if(!ye)for(let n=0,i=0;n<512;n++)for(let l=0;l<1664;l++){let u=rt((l+.5)*.25-208,(n+.5)*.25-64);o[i++]=_t((u+.06)*255/.16)}ye=o;let r=new le(o,1664,512,Wt,Qt);return r.magFilter=r.minFilter=mt,r.flipY=!1,r.colorSpace=Pe,r.needsUpdate=!0,r}function Co(t,e){let o=new le(Mt,X,X);o.wrapS=o.wrapT=jt,o.magFilter=mt,o.minFilter=Re,o.generateMipmaps=!0,o.needsUpdate=!0;let r=new ot({roughness:.86});return r.saltAtlas=o,r.customProgramCacheKey=()=>"salar-pressure-4",r.onBeforeCompile=n=>{Object.assign(n.uniforms,{saltAtlas:{value:o},saltFlood:e,saltSun:{value:t.sun},saltRay:t.solarRGB}),n.vertexShader=`varying vec3 saltWorld;
`+n.vertexShader.replace("#include <begin_vertex>",`
   #include <begin_vertex>
   saltWorld=position;`),n.fragmentShader=`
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
  `+n.fragmentShader.replace("#include <color_fragment>",`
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
   float floodSalt=saltFlood*(1.-smoothstep(.020,${So},saltWorld.y));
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
   #include <opaque_fragment>`)},r}function Fo(t){let e=t?36:48,o=[],r=[],n=new Map,i=.125,l=0;for(let y=0;y<14;y++,i*=2){let b=function(v,M){let F=i*(ut(M)===f?v-(v&1):v),w=i*(ut(v)===f?M-(M&1):M),U=F*2097152+w,L=n.get(U);return L===void 0&&(L=o.length/2,o.push(F,w),n.set(U,L)),L},C=function(v,M,F){v!==M&&v!==F&&M!==F&&r.push(v,M,F)},f=y<3?e:Se(12,l+4+(l&1));for(let v=-f;v<f;v++)for(let M=-f;M<f;M++){if(M>=-l&&M<l&&v>=-l&&v<l)continue;let F=b(M,v),w=b(M,v+1),U=b(M+1,v),L=b(M+1,v+1);M===f-1&&v===f-1?(C(F,w,L),C(F,L,U)):(C(F,w,U),C(U,w,L))}l=f/2}let u=new it,d=new Float32Array(o.length*1.5);u.setIndex(r),u.setAttribute("position",new Lt(d,3).setUsage(Dt));let h=new Float32Array(o.length/2),s=new Float32Array(d.length),c=u.index.array;u.setAttribute("normal",new Lt(s,3).setUsage(Dt));function S(){s.fill(0);for(let y=0;y<c.length;y+=3){let f=c[y]*3,b=c[y+1]*3,C=c[y+2]*3,v=d[C]-d[b],M=d[C+1]-d[b+1],F=d[C+2]-d[b+2],w=d[f]-d[b],U=d[f+1]-d[b+1],L=d[f+2]-d[b+2],W=M*L-F*U,z=F*w-v*L,K=v*U-M*w;s[f]+=W,s[f+1]+=z,s[f+2]+=K,s[b]+=W,s[b+1]+=z,s[b+2]+=K,s[C]+=W,s[C+1]+=z,s[C+2]+=K}for(let y=0;y<s.length;y+=3){let f=s[y],b=s[y+1],C=s[y+2],v=1/(Math.sqrt(f*f+b*b+C*C)||1);s[y]=f*v,s[y+1]=b*v,s[y+2]=C*v}u.attributes.normal.needsUpdate=!0}let g,x;function _(y){let f=_t(y.position.x/2)*2,b=_t(y.position.z/2)*2;if(f===g&&b===x)return;let C=(f-g)*2097152+b-x;for(let v=0,M=0;v<o.length;v+=2,M+=3){let F=f+o[v],w=b+o[v+1],U=Se(ut(F)/208,ut(w)/64),L=n.get(o[v]*2097152+o[v+1]+C);d[M]=F,d[M+2]=w,d[M+1]=L===void 0?dt(rt(F,w),-.03,$(U,1,1.55)):h[L]}for(let v=0;v<h.length;v++)h[v]=d[3*v+1];g=f,x=b,u.attributes.position.needsUpdate=!0,S(),u.computeBoundingSphere()}return{g:u,tick:_}}function to({root:t,low:e,light:o,camera:r},n){let{g:i,tick:l}=Fo(e);l(r||{position:{x:0,z:0}});let u=new at(i,Co(o,n));return u.name="Costra · pressure ridges and brine pockets",u.receiveShadow=!0,t.add(u),{depthMap:Mo(),tick:l}}var kt=Math.PI/180;function Ao(){let t=105671,e=new Uint8Array(32**3);for(let r=0;r<e.length;r++)t=Math.imul(t,1664525)+1013904223>>>0,e[r]=t>>>24;let o=new _e(e,32,32,32);return o.format=Wt,o.wrapS=o.wrapT=o.wrapR=jt,o.minFilter=o.magFilter=mt,o.needsUpdate=!0,o}var wo=`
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
`,eo=`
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
`,oo=`
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
 }
`,_o=`${eo}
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
 ${oo}`,Bo=`${eo}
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
 ${oo}`;function Go(t){let e=[],o=[],r=[];for(let[l,u,d,h]of[[221,7,3220,.24],[229,3.5,2970,.13],[248,4.2,2740,.32],[252.8,2,2670,.14],[265,2.7,3140,.18]]){let s=Math.ceil(u*19);for(let c=0;c<=s;c++){let S=2*c/s-1,g=l+u*S,x=g*kt,_=.7+.19*Math.sin(1.81*g)+.088*Math.sin(5.6*g)+.048*Math.cos(14.7*g),y=d*kt*h*(1-S*S)*_;for(let f=0;f<=6;f++){let b=(f-4)/4,C=.5+.5*Math.sin(g*6.1+b*3.7),v=d*(1+.014*Math.cos(g*1.7)+b*(.046+.014*C)),M=.031+y*(1-Math.abs(b)*(b>0?2:1))**2-2.5*Math.abs(b)-.5,F=e.length/3;e.push(v*Math.sin(x),M,-v*Math.cos(x)),o.push(.116+.079*C,.077+.04*C,.107+.029*C),c&&f&&r.push(F-8,F-1,F,F-8,F,F-7)}}}let n=new it;n.setAttribute("position",new nt(e,3)),n.setAttribute("color",new nt(o,3)),n.setIndex(r),n.computeVertexNormals();let i=new at(n,new ot({vertexColors:!0,side:qt,roughness:1}));i.name="Salar · western outcrops",t.add(i)}function ro({root:t,light:e,low:o}){Go(t);let r={sun:new Tt(e.sun),seconds:e.clock,lattice:new Tt(Ao())},n=s=>new Kt({uniforms:r,defines:{STEPS:o?8:13},vertexShader:wo,fragmentShader:s,transparent:!0,depthWrite:!1});function i(s,c,S,g){let x=new at(c,S);return x.name=s,x.userData.noHorizon=!0,x.renderOrder=g,t.add(x),x}let l=i("Altiplano · ice streamers",new Ie(800,9800,64),n(Bo),-34);l.rotation.x=Math.PI/2,l.position.y=1390;let u=new zt(2,2,2),d=n(_o),h=[[16,3450,433,1260,163,414,8],[56,2120,490,790,182,318,-16],[83,3840,454,1350,228,473,10],[98,2780,358,710,112,317,-8],[106,1980,533,584,99,204,18],[132,3710,478,1220,156,389,-9],[149,2430,378,907,168,327,12],[178,4060,339,1020,135,464,-17],[209,2270,510,760,201,387,4],[240,3530,501,1310,230,415,12],[263,1760,577,571,141,223,-19],[282,3980,394,1060,192,401,-6],[309,2850,469,742,106,308,18],[336,2080,529,836,226,301,-10]];for(let[s,c,S,g,x,_,y]of h){let f=i("Altiplano · cloud bank",u,d,-25-c/1e3);f.position.set(c*Math.sin(s*kt),S,-c*Math.cos(s*kt)),f.rotation.y=-(s+y)*kt,f.scale.set(g,x,_)}}var{sin:Ft,cos:gt,PI:yt,max:so,hypot:no}=Math,te=2*yt,q=2106153,Bt=2566186,ct=7829888,xt=12828591,ee=1053721,lt=[-1,1],oe=[-1.46,1.45],It=.847;function ao(){let t=[],e=[],o=[],r=[],n=[],i=new pt,l=new ft,u=new ft,d=new ft;function h(g,x,_,y=0){t.push(...g),o.push(u.x,u.y,u.z),i.setHex(x).toArray(e,e.length),r.push(_,y)}function s(g,x,_,y,f,b=.45,C=0){let v=t.length/3;u.fromArray(x).sub(l.fromArray(g)).cross(d.fromArray(y).sub(l)).normalize();for(let M of[g,x,_,y])h(M,f,b,C);n.push(v,v+1,v+2,v,v+2,v+3)}function c(g,x,_,y,f,b,C,v,M=.45,F=0,w=0,U=0,L=0,W=-1/0){let z=t.length/3,K=new ke().setFromEuler(new Be(L,U,w,"YZX"));for(let Q=0;Q<g.attributes.position.count;Q++)l.fromBufferAttribute(g.attributes.position,Q).multiply(d.set(f,b,C)).applyQuaternion(K),u.fromBufferAttribute(g.attributes.normal,Q).applyQuaternion(K),h([x+l.x,so(W,_+l.y),y+l.z],v,M,F);for(let Q of g.index.array)n.push(z+Q)}function S(g,x,_,y=!0){let f=new it;for(let[C,v,M]of[["position",t,3],["normal",o,3],["color",e,3],["finish",r,2]])f.setAttribute(C,new nt(v,M));f.setIndex(n),f.computeBoundingSphere();let b=new at(f,x);b.name=_,b.castShadow=b.receiveShadow=y,g.add(b)}return{quad:s,solid:c,mesh:S}}function Ro(){let t=new ot({vertexColors:!0});return t.onBeforeCompile=e=>{let o=`varying vec3 vCoach; varying vec2 vFinish;
`;e.vertexShader=o+`attribute vec2 finish;
`+e.vertexShader.replace("#include <begin_vertex>",`
   #include <begin_vertex>
   vCoach=position; vFinish=finish;`),e.fragmentShader=o+`
   float saltRand(vec2 uv){
    vec3 p=fract(uv.xyx*vec3(.1031,.11369,.13787));
    p+=dot(p,p.yzx+19.19);return fract((p.x+p.y)*p.z);
   }
   float saltMist(vec2 q){
    vec2 p=floor(q),f=fract(q); f=f*f*(3.-2.*f);
    return mix(mix(saltRand(p),saltRand(p+vec2(1,0)),f.x),
               mix(saltRand(p+vec2(0,1)),saltRand(p+vec2(1)),f.x),f.y);
   }
`+e.fragmentShader.replace("#include <color_fragment>",`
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
    diffuseColor.rgb*=.68+.32*smoothstep(.15,.84,q.y);`).replace("#include <roughnessmap_fragment>","float roughnessFactor=clamp(vFinish.x-.29*wet+.43*crust,.12,1.);").replace("#include <metalnessmap_fragment>","float metalnessFactor=vFinish.y;")},t}function Lo(){let t=new ot({color:4809589,roughness:.113,transparent:!0,opacity:.48,depthWrite:!1});return t.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace("#include <opaque_fragment>",`
   float edge=1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.);
   diffuseColor.a+=.5*edge*edge;
   #include <opaque_fragment>`)},t}function Do(t,e,o,r){let n=[],i=[],l=[];function u(s,c,S,g,x){let _=r?8:16,y=r?6:12;for(let f=0;f<=y;f++)for(let b=0;b<=_;b++){let C=2*b/_-1,v=2*f/y-1,M=s+S*C,F=c+g*v,w=n.length/3;n.push(M,e(M,F)+.004,F),i.push(.012,.015,.022,x*so(0,1-C*C-v*v)**2),b&&f&&l.push(w,w-_-1,w-1,w-1,w-_-1,w-_-2)}}u(0,0,2.75,1.52,.63);for(let s of oe)for(let c of lt)u(s,c*It,.67,.46,.57),u(s,c*It,.32,.22,.9);let d=new it;d.setAttribute("position",new nt(n,3)),d.setAttribute("color",new nt(i,4)),d.setIndex(l);let h=new at(d,o);h.name="Salt bed · contact",h.renderOrder=-21,h.userData.noHorizon=!0,t.add(h)}function io(t,e){let{root:o,low:r}=t,n=[],i=[],l=Ro(),u=Lo(),d=new ot({vertexColors:!0,roughness:.55}),h=new De({vertexColors:!0,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),s=new zt,c=new Map,S=new ze(.335,.006,4,r?24:40);function g(y){return c.has(y)||c.set(y,new we(1,1,1,y).rotateX(yt/2)),c.get(y)}function x(y,f,b,C,v){let M=gt(b),F=Ft(b),w=new Ot,U=new Ot,L=new Ot,W=(k,P)=>{let j=y+M*k+F*P,Y=f-F*k+M*P;return[j,e(j,Y),Y]},z=oe.flatMap(k=>lt.map(P=>W(k,It*P)));n.push(...z);let K=z.reduce((k,P)=>k+P[1]*.25,0),Q=(k,P)=>W(k,P)[1]-K;w.position.set(y,K,f),w.rotation.y=b,w.name="Colchani · 4×4",w.add(U,L),o.add(w),i.push({base:w,near:U,far:L}),Do(U,Q,h,r);for(let k of[!1,!0]){let P=ao(),j=k?ao():P,{quad:Y,solid:J}=P,p=(...a)=>J(s,...a),B=(a,T,m,G,R,A,I=.4,N=0,st=k?r?20:32:12,V=0,Z=-1/0)=>J(g(st),a,T,m,G,G,R,A,I,N,0,V,0,Z),D=(a,T,m,G,R,A,I,N,st=.43,V=0)=>p((a+m)/2,(T+G)/2,R,no(m-a,G-T),A,I,N,st,V,Math.atan2(G-T,m-a)),H=(...a)=>j.quad(...a,2702409,.15);p(0,.604,0,4.48,.384,1.29,ee),p(0,.762,0,1.87,.548,1.848,C,.28);for(let a of oe){let T=.405+Q(a,0);if(B(a,T,0,.071,1.69,q,.6,0,10),k){B(a,T,0,.148,.24,q),p(a,.785,0,1.06,.347,1.634,ee);for(let m of lt){let G=.573*m,R=.405+Q(a,It*m);D(a,R,a+.17,.72,G,.062,.062,10050351);for(let A of lt)for(let I=0;I<3;I++){let N=.589-.102*I;D(a,R-.069+.017*I,a+A*N,.45,G,.016,.094,ct)}}}}p(-.42,1.081,0,3.68,.244,1.852,C,.29),p(1.829,1.055,0,1.032,.227,1.842,C,.29,0,-.038),p(1.811,1.171,0,1.035,.076,1.727,C,.26,0,-.052),p(-2.114,.753,0,.338,.555,1.842,C,.29),p(2.154,.75,0,.354,.542,1.826,C,.29),p(-.68,1.862,0,3.075,.11,1.731,C,.29),p(-.68,1.916,0,2.94,.04,1.601,C,.29),p(-.68,1.801,0,3.035,.025,1.682,q),H([1.337,1.193,-.88],[.805,1.815,-.836],[.805,1.815,.836],[1.337,1.193,.88]),H([-2.258,1.193,.88],[-2.165,1.815,.836],[-2.165,1.815,-.836],[-2.258,1.193,-.88]);for(let a of lt){let T=[[-2.258,1.193,a*.88],[1.337,1.193,a*.88],[.805,1.815,a*.836],[-2.165,1.815,a*.836]];H(...a>0?T:T.reverse()),p(-.45,1.208,.904*a,3.61,.045,.056,q);for(let[m,G,R]of[[-2.205,-2.116,.155],[-1.064,-1.123,.124],[-.072,-.096,.109],[1.328,.81,.089]])D(m,1.19,G,1.828,a*.864,R,.094,m<-1?C:q),k&&D(m,1.188,G,1.823,a*.916,R*.71,.017,m>1?C:q);if(p(-.68,1.839,a*.87,3.09,.034,.046,C,.3),p(-.01,.463,a*.978,1.86,.074,.19,ct,.47,.42),p(1.078,1.325,1.003*a,.123,.069,.281,q),p(1.097,1.405,1.142*a,.135,.172,.248,q,.28,0,0,a*.25),p(-2.283,.993,a*.854,.113,.354,.145,11085085,.19),k){p(1.03,1.408,1.156*a,.018,.143,.214,9809074,.106,.84,0,a*.25),p(-2.291,1.067,a*.856,.111,.074,.15,15309616,.18),p(-2.294,.94,a*.856,.11,.054,.15,xt,.21),p(-.006,.665,.93*a,1.785,.115,.037,ct,.5,.25);for(let m=0;m<3;m++)p(0,.505,a*(.987+m*.033),1.834,.013,.016,q);for(let m of[-.944,-.043,.889])p(m,.852,a*.926,.012,.692,.005,q);for(let m of[-.782,.133])p(m,1.074,.931*a,.205,.063,.026,q),p(m,1.084,.959*a,.173,.032,.043,xt,.27,.68);p(-.47,1.153,.929*a,3.49,.017,.012,ct,.34,.28),p(1.876,1.084,.924*a,.118,.057,.021,14449441,.19);for(let m of[-.936,.093])p(m,1.268,.45*a,.169,.411,.513,3748915,.88,0,.154),p(m-.045,1.474,.45*a,.046,.127,.218,ct),p(m-.064,1.546,.45*a,.148,.181,.311,4801086,.84,0,.146)}for(let m of oe){let G=k?r?10:16:6,R=(V,Z,tt)=>[m+Z*gt(yt*V/G),.449+Z*Ft(yt*V/G),a*tt];for(let V=0;V<G;V++){let Z=a>0?V:V+1,tt=a>0?V+1:V,Nt=R(Z,.492,1.023),Rt=R(tt,.492,1.023),vt=R(Z,.567,.938),St=R(tt,.567,.938);Y(Nt,vt,St,Rt,5394772,.49,.13),Y(Nt,Rt,R(tt,.492,.794),R(Z,.492,.794),q),Y(vt,[vt[0],1.041,a*.92],[St[0],1.041,a*.92],St,C,.29)}let A=a*It,I=Q(m,A),N=I+.405;if(B(m,N,A,.418,.303,Bt,.79,0,k?r?24:40:12,0,I),B(m,N,A+a*.152,.232,.022,xt,.38,.52),B(m,N,A+a*.169,.128,.044,ct,.39,.45,12),!k)continue;p(m-.498,.348,.866*a,.035,.294,.316,Bt,.8,0,-.1),B(m,N,A+a*.157,.368,.019,Bt,.75),J(S,m,N,A+a*.166,1,1,1,3289652,.73),B(m,N,A+a*.17,.228,.015,xt,.36,.56),B(m,N,A+a*.181,.204,.013,ct,.42,.39),B(m,N,A+a*.193,.084,.034,xt,.31,.56,16),B(m,N,A+a*.215,.056,.018,q,.48,0,12);for(let V=0;V<6;V++){let Z=te*V/6,tt=Z+yt/6;B(m+.162*gt(Z),N+.162*Ft(Z),A+a*.19,.036,.012,ee,.56,0,8),B(m+.102*gt(tt),N+.102*Ft(tt),A+a*.198,.015,.029,xt,.27,.57,6)}let st=r?24:40;for(let V=0;V<st;V++)for(let Z of lt){let tt=te*(V+.32*Z)/st;J(s,m+.415*gt(tt),N+.415*Ft(tt),A+Z*.077,.031,1.96/st,.158,V%2?3158066:Bt,.78,0,tt,0,.27*Z,I)}}}p(2.357,.936,0,.065,.377,1.83,q),p(2.401,.609,0,.212,.219,1.956,ct,.44,.35),p(-2.298,.551,0,.194,.193,1.927,q);for(let a of lt)if(p(2.399,.987,a*.665,.073,.206,.353,16772306,.155,.36),p(2.404,.987,a*.869,.077,.208,.061,14714148,.18),p(2.504,.681,a*.499,.099,.524,.073,q,.45,.3,0,0),k){p(2.507,.612,a*.803,.017,.099,.207,ee),p(2.519,.614,a*.806,.014,.069,.119,xt,.19,.47);for(let T=0;T<9;T++)p(2.438,.987,a*(.51+T*.038),.008,.187,.007,xt,.18,.56);D(1.334,1.225,1.207,1.375,a*.38,.021,.024,q),p(1.205,1.377,a*.38,.022,.021,.606,q)}if(B(2.519,.936,0,.035,1.11,q,.32,.42,10),k){for(let a=0;a<6;a++)p(2.398,.803+a*.053,0,.028,.018,.945,ct,.35,.42);p(2.349,.42,0,.121,.242,.871,ct,.58,.35,-.553),p(.999,1.233,0,.51,.142,1.658,q),p(.783,1.676,0,.054,.084,.237,q),p(.784,1.759,0,.032,.102,.025,q);for(let a=0;a<14;a++){let T=te*a/14;p(.619+.082*gt(T),1.308+.139*gt(T),-.451+.161*Ft(T),.027,.029,.077,q,.57,0,-.53,0,T)}}if(B(-2.405,1.047,.196,.413,.278,Bt,.79,0,k?28:12,yt/2),k)for(let a=0;a<(r?24:40);a++){let T=te*a/(r?24:40);p(-2.405,1.047+.412*gt(T),.196+.412*Ft(T),.286,.029,r?.078:.049,Bt,.72,0,0,0,T)}B(-2.55,1.047,.196,.214,.022,ct,.47,.45,16,yt/2),B(-2.574,1.047,.196,.087,.043,q,.51,0,12,yt/2),p(-.668,2.013,0,2.919,.056,1.531,q);for(let a of lt){p(-.665,2.158,a*.762,2.94,.034,.035,q);for(let T of[-2.093,-1.224,-.149,.753])p(T,2.047,.75*a,.043,.244,.043,q)}for(let[a,T,m,G]of[[-1.45,1.17,.427,v],[-.366,.91,.317,6446146],[.395,.519,.259,9719855]]){let R=2.035+m;if(p(a,2.035+m*.41,0,T,m*.82,1.313,G,.84),p(a,R-.057,0,T-.095,.114,1.215,G,.87),k)for(let A of lt)p(a,R-.062,A*.614,T-.084,.084,.106,G,.84,0,0,0,A*.685),p(a+A*(T*.5-.042),R-.069,0,.099,.078,1.281,G,.84,0,-A*.786);for(let A of lt)if(p(a+T*.32*A,2.035+m*.5,0,.052,m+.026,1.337,q,.75),k){p(a,2.142,A*.658,T-.072,.016,.017,3157547);for(let I of lt)p(a+T*.32*I,2.251,A*.675,.059,.044,.018,xt,.48,.45)}}P.mesh(k?U:L,k?l:d,k?"Loaded expedition wagon":"Expedition silhouette"),k&&j.mesh(U,u,"Tinted safety glass",!1)}}x(57,16.8,1.28,15656667,9917751),x(137,77,1.84,13024433,4280152),x(153,95,1.21,9988156,8152656),x(-115,-37,-.54,14537918,8536366),s.dispose(),S.dispose();for(let y of c.values())y.dispose();function _(y){let f=y?.position??y??{x:0,z:0};for(let{base:b,near:C,far:v}of i){let M=no(f.x-b.position.x,f.z-b.position.z);b.visible=M<=(r?320:480),C.visible=M<(r?19:32)+(C.visible?4:0),v.visible=!C.visible}}return _(t.camera),{tick:_,wheels:n}}var{abs:Te,max:re,min:Po,hypot:be,PI:Eo}=Math,{smoothstep:ne}=wt,Gt=.031,Uo=`
 varying vec3 vPool;
 void main(){
  vPool=(modelMatrix*vec4(position,1.)).xyz;
  gl_Position=projectionMatrix*viewMatrix*vec4(vPool,1.);
 }`,ko=`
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
 }`;function co({root:t,low:e,renderer:o,camera:r,light:n,scene:i},l,u){let d=i?.getObjectByName("초롱불"),h=new pe(0,0,0,0),s=new Ee,c=new Oe,S=new He(1,1,{type:o?.extensions?.has?.("EXT_color_buffer_float")?Ge:Qt,minFilter:mt,magFilter:mt,generateMipmaps:!1}),g=new Le,x=Array.from({length:e?10:18},()=>new pe(0,0,0,0)),_=new Tt(!1),y=new Kt({transparent:!0,depthWrite:!1,vertexShader:Uo,fragmentShader:ko,defines:{COUNT:x.length},uniforms:{seconds:n.clock,lamplight:{value:h},depthMap:{value:l},reflection:{value:S.texture},matrixMirror:{value:g},prints:{value:x},moving:_}}),f=new at(new Ue(18e3,18e3,8,8).rotateX(-Eo/2),y);t.add(f),f.name="Espejo · shallow brine",f.position.y=Gt,f.renderOrder=-20,f.userData.noHorizon=!0;let b=0;function C(){if(!(b===2||S.width===1||!o?.compile||o.getRenderTarget()))if(b++===0)try{o.setRenderTarget(S),o.compile(i,s)}finally{o.setRenderTarget(null)}else o.compile(i,r)}let v=0,M=1;f.onBeforeRender=(p,B,D)=>{if(D!==r||p.getRenderTarget())return;p.getDrawingBufferSize(c);let H=Po(1,Math.sqrt((e?415e3:126e4)*M/re(1,c.x*c.y))),a=re(1,Math.round(c.x*H)),T=re(1,Math.round(c.y*H));S.setSize(a,T),s.near=D.near,s.far=D.far,s.fov=D.fov,s.aspect=D.aspect,s.zoom=D.zoom*.958,s.updateProjectionMatrix();let m=s.matrix.copy(D.matrixWorld).elements;m[1]*=-1,m[4]*=-1,m[6]*=-1,m[9]*=-1,m[13]=2*Gt-m[13],s.matrix.decompose(s.position,s.quaternion,s.scale),s.updateMatrixWorld(!0);let G=s.projectionMatrix.elements,R=Te(m[1])/G[0]+Te(m[5])/G[5]-m[9]+(m[13]-Gt)/D.far;if(R<=1e-5)return;let A=2/R;G[2]=A*m[1],G[6]=A*m[5],G[10]=1+A*m[9],G[14]=A*(m[13]-Gt),s.projectionMatrixInverse.copy(s.projectionMatrix).invert(),g.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse);let{autoUpdate:I,needsUpdate:N}=p.shadowMap;try{f.visible=!1,p.shadowMap.autoUpdate=!1,p.shadowMap.needsUpdate=!1,p.setRenderTarget(S),p.render(B,s)}finally{p.setRenderTarget(null),p.shadowMap.autoUpdate=I,p.shadowMap.needsUpdate=N,f.visible=!0}};let F=x.map(()=>({time:-1/0})),w=new Map,U=x.length/2,L=0,W=0,z=new Ht(new Ne(1,5,3),new ot({color:12902124,roughness:.1,metalness:.24}),e?32:72);z.name="Salpicaduras · salt spray",z.visible=!1,z.userData.noHorizon=!0,z.frustumCulled=!1,z.instanceMatrix.setUsage(Dt),t.add(z);let K=new Vt;function Q(p,B,D,H){let a=B.strength*17;if(a<.35||D>.52)return H;let T=Math.ceil((e?8:17)*a*M);for(let m=0;m<T&&H<z.instanceMatrix.count;m++){let G=2.39996*m+p.x+p.y,R=(1.73+.62*Math.sin(G*7))*a,A=D*(R-4.905*D);if(A<.006)continue;let I=.08+D*(1.09+.55*Math.cos(G*4))*a;K.position.set(p.x+I*Math.sin(G),Gt+A,p.y+I*Math.cos(G));let N=(.006+.003*Math.sin(G*11))*a;K.scale.set(N,N*(1+Te(R-9.81*D)),N),K.updateMatrix(),z.setMatrixAt(H++,K.matrix)}return H}function k(){_.value=!1,w.clear(),z.visible=!1,z.count=0;for(let p of F)p.time=-1/0;for(let p of x)p.w=0}function P(p,B,D,H){let a=Gt-rt(B,D);if(a<=0)return;let T=p===null?L++%U:U+W++%U,m=F[T];m.time=v,m.speed=Math.sqrt(9.81*a),m.strength=H*ne(a,0,.014),x[T].set(B,D,.09,0)}function j(p,{x:B,z:D},H,a){let T=w.get(p);if(!T){w.set(p,{x:B,z:D,step:.35,side:1,air:H});return}let m=B-T.x,G=D-T.z,R=be(m,G);if(R>1.5)T.step=.35;else if(!H){if(T.air)P(p,B,D,.059),T.step=0;else if(R>1e-4){let A=ne(R/re(a,.001),3,6),I=.6+.29*A;T.step+=R,T.step>=I&&(T.step-=I,T.side=-T.side,P(p,B-.102*T.side*G/R,D+.102*T.side*m/R,.028+.012*A))}}T.x=B,T.z=D,T.air=H}function Y({t:p,dt:B,p:D,airborne:H=!1,playing:a=!1,quality:T=1,others:m}){if(v=p,M=T,f.visible&&C(),d?.visible&&!a?h.copy(d.position).setW(d.intensity):h.w=0,!f.visible||a||!D){w.size&&k();return}if(j(null,D,H,B),m){for(let[R,A]of m)be(A.x-D.x,A.z-D.z)<18?j(R,A,A.lift>.005,B):w.delete(R);for(let R of w.keys())R!==null&&!m.has(R)&&w.delete(R)}_.value=!1;let G=0;for(let R=0;R<x.length;R++){let A=F[R],I=v-A.time,N=x[R];if(I<0||I>=2.12){N.w=0;continue}N.z=.092+I*A.speed,N.w=A.strength*ne(I,0,.046)*(1-ne(I,.12,2.12))/(1+I*.75),N.w>0&&(_.value=!0),I<.52&&be(D.x-N.x,D.z-N.y)<(e?6:10)&&(G=Q(N,A,I,G))}z.count=G,z.visible=G>0,G&&(z.instanceMatrix.needsUpdate=!0)}let J={label:"얕은 물",on:!0,change(p){f.visible=J.on=!!p,u.value=p?1:0,k()}};return{option:J,tick:Y,dispose(){S.dispose()}}}var{sin:et,cos:At,abs:Fe,min:se,max:lo,exp:po,hypot:Ce,PI:ce}=Math,{lerp:Me,smoothstep:ie}=wt,uo=ce/180,ae=2*ce;function O(t,e){let o=Math.imul(t,16391)^Math.imul(e,65537)^105671;return o=Math.imul(o^o>>>16,73244475),o=Math.imul(o^o>>>16,73244475),((o^o>>>16)>>>0)/4294967296}function xo(t,e,o){let r=new it;return r.setAttribute("position",new nt(t,3)),r.setAttribute("color",new nt(e,3)),r.setIndex(o),r.computeVertexNormals(),r}function mo(t,e,o,r,n=!1,i=n){let l=new at(o,r);return l.name=e,l.castShadow=n,l.receiveShadow=i,t.add(l),l}function Io({root:t,low:e},o){let r=new ot({vertexColors:!0,roughness:1,side:qt}),n=new pt(5589076),i=new pt(11761750),l=new pt(8811640),u=new pt;function d(s,c){let S=Math.floor(s);return Me(O(S,c),O(S+1,c),ie(s-S,0,1))}function h(s,c,S,g,x){let _=[],y=g+1,f=[],b=[],C=[],v=[0];for(let F=0;F<s.length-2;F+=2){let w=s[F],U=s[F+2],L=Math.ceil((U-w)/(w>=109&&w<120?.09:S));for(let W=0;W<L;W++)_.push([F,W/L])}_.push([s.length-4,1]);for(let F=0;F<_.length;F++){let[w,U]=_[F],L=Me(s[w],s[w+2],U),W=uo*L;(F&&F===_.length-1||L-s[0]>25*v.length)&&v.push(F);let z=Me(s[w+1],s[w+3],U),K=d(L*.19,x),Q=d(L*.73,x+8),k=L>=109&&L<=120,P=k?et(L*2.8+x)+.46*et(L*7.1)+.22*At(L*15.4-x):3.8*(Q-.5)+2.1*(d(L*1.91,x)-.5)+1.15*(d(L*4.17,x)-.5),j=z+.038*se(1,lo(z,0)*2.7)*P*et(U*ce),Y=c*(1+(k?.041*At(L*.63)+.025*et(L*1.58+x):.1*(K-.5)+.046*(Q-.5))),J=2.8*(K-.5)+1.1*(Q-.5);for(let p=0;p<=g;p++){let B=(p-g+2)/(g-2),D=1+se(0,B),H=L+B*J+.39*Q*B*B,a=d(H*.44,x+21),T=.56*a+.31*d(H*1.24,x+11)+.13*d((H+B*a)*3.06,x),m=Y*(1+B*(B>0?.65:.21+.12*T)),G=B<=0?D*D*(1+B*(1.4-1.94*T)):1-8*B,R=o+Math.tan(j*uo)*Y*G-8*(1-D)-lo(0,B)*90,A=f.length/3;f.push(et(W)*m,R,-At(W)*m);let I=1-ie(Fe(D-.34-.38*K+.16*Q),.026,.17);u.copy(n).lerp(l,.12+.63*T).lerp(i,.4*I+.31*a),u.lerp(l,x===4?.06:.34).multiplyScalar(.54+.6*T+.21*(1-D)+.13*K).toArray(b,A*3),F&&p&&C.push(A-y-1,A-1,A,A-y-1,A,A-y)}}let M=xo(f,b,C);for(let F=1;F<v.length;F++){let w=v[F-1],U=v[F],L=new it;for(let[W,z]of Object.entries(M.attributes)){let K=z.array.slice(w*y*3,(U+1)*y*3);L.setAttribute(W,new Lt(K,3))}L.setIndex(C.slice(w*g*6,U*g*6).map(W=>W-w*y)),mo(t,x===3?"Tunupa · eroded crater":"Cordillera oriental · serranía Intersalar",L,r)}M.dispose()}h([-12,-.2,-5,.09,0,.18,10,.27,20,.25,30,.36,35,.69,40,1.26,43,.91,47,.83,50,1.08,52,.94,56,.98,59,1.08,62,1.23,65,1.55,67,1.84,69,2.02,70,1.96,71,2.1,73,1.73,75,1.49,77,1.27,79,1.33,82,1.38,85,1.02,87,1.16,90,1.02,92,.96,95,1.09,97,1.16,99,1.04,102,1.23,104,1.08,106,1.14,109,.93,110,.82,113,.78,114,.754,114.65,.738,115,.738,116,.633,117,.53,120,.56,124,.32,128,.22,132,.24,135,.18,139,.09,146,-.13],2630,e?.3:.17,e?7:10,2),h([11,-.13,33,.17,45,.31,50,.48,57,.37,67,.81,73,.59,82,.74,89,.43,94,.31,102,.52,108,.39,116,.17,124,.12,134,-.17],1640,e?.36:.21,e?6:8,4),h([280,-.2,293,.11,299,.09,302,.19,305,.26,306.8,.56,307.3,.61,307.5,.56,307.7,.71,308.15,.65,308.6,.49,310,.29,314,.21,321,.12,334,-.15],2930,e?.22:.13,7,3)}function No(t,e){let o=new ot({vertexColors:!0,roughness:.88});return o.onBeforeCompile=r=>{Object.assign(r.uniforms,{uUyuniFlood:e,uUyuniSun:{value:t.sun},uUyuniRay:t.solarRGB});let n=`varying vec3 vSalt; varying float vCleavage;
`;r.vertexShader=n+r.vertexShader.replace("#include <begin_vertex>",`
   #include <begin_vertex>
   vec4 grainPos=vec4(position,1.);
   vCleavage=0.;
   #ifdef USE_INSTANCING
    grainPos=instanceMatrix*grainPos;
    vCleavage=smoothstep(-.14,.31,position.y);
   #endif
   vSalt=(modelMatrix*grainPos).xyz;`),r.fragmentShader=n+`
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
    // Moisture wicks higher than the dark brine line. Polished fracture
    // planes keep a narrow highlight as the surrounding flour dries out.
    float film=uUyuniFlood*(1.-smoothstep(.033,.27,saltLine));
    float powder=mix(.91,.26,film)+.10*(saltDust-.5)*saltDetail;
    normal=normalize(normal+mat3(viewMatrix)*vec3(saltFacet.x,0.,saltFacet.y)*
                     .36*(1.-.58*film)*(1.-.96*vCleavage));
    roughnessFactor=mix(powder,mix(.39,.19,film),vCleavage);
   `).replace("#include <opaque_fragment>",`
    vec3 toEye=normalize(cameraPosition-vSalt);
    vec3 halfRay=normalize(uUyuniSun+toEye+vec3(0.,.0001,0.));
    float fleck=smoothstep(.993,1.,dot(normal,mat3(viewMatrix)*halfRay));
    float glint=mix(2.6*step(.91,saltGrain),1.65,vCleavage);
    outgoingLight+=uUyuniRay*(fleck*fleck*glint*saltFine*smoothstep(0.,.07,uUyuniSun.y));
    #include <opaque_fragment>`)},o.customProgramCacheKey=()=>"uyuni-halita-3",o}var zo=[[1.27,.14,.026,.87],[.71,.42,.091,.97],[1.08,.06,.048,.72],[.56,.48,.076,.82],[.93,.23,.032,.96],[1.21,.09,.041,.82],[.77,.29,.064,.91],[.84,.31,.058,.76],[1.34,.12,.021,.93],[.68,.37,.097,.88],[1.06,.22,.029,.79],[.61,.43,.055,.94],[1.16,.07,.062,.8],[.91,.25,.034,.96],[.74,.36,.087,.78]];function qo(t,e,o,r){let n=[0,1,2].map(S=>new ft().fromArray(e,3*o[r+S])),[i,l,u]=n,d=qe.getNormal(i,l,u,new ft);if(d.y<=0)return;let h=i.clone().lerp(l,.23+.54*O(r,8)).lerp(u,.17+.4*O(r,9));if(h.y<.025)return;let s=.012+.011*O(r,10),c=2+Math.floor(3*O(r,11));for(let S=0;S<c;S++){let g=h.clone(),x=S?s*(.43+.38*O(r,S)):s;if(S){let _=n[S-1],y=.011+.019*O(S,r);g.lerp(_,se(.72,y/g.distanceTo(_)))}t.push([g.x,g.y,g.z,x,d])}}function Oo({low:t,root:e},o,r){let n=[],i=[],l=[],u=new pt(16776695),d=new pt(9868185),h=new pt;for(let c=0;c<Ut.length;c++){let[S,g,x,_]=Ut[c],y=c<3||c===7||c===10||c===11||c===12,[f,b,C,v]=zo[c],M=y?t?26:50:t?13:22,F=y?t?10:17:t?6:9,w=n.length/3,U=O(c,37)*ae,L=At(U),W=et(U),z=x*(.09+.21*O(c,11)),K=.78+.62*O(c,18),Q=[];for(let P=0;P<=F;P++){let j=P/F,Y=et(j*ce),J=b+(1.06-b)*(1-j)**K;for(let p=0;p<M;p++){let B=p/M*ae,D=At(B),H=et(B),a=B+U,T=po(-6*(1+D)-8*(j-.53)**2),m=.079*et(a*3)+.046*et(5*B+U)+.022*At(9*B+U+j),G=O(P+30*c,p)-.5,R=Fe(et(a*3+.83*et(2*B)+j*.71)),A=(1-ie(R,.04,.48))*Y,I=po(-(((j-.16-.051*et(a*3))/.081)**2)),N=J*(1+m+G*.073-.29*T-.1*A+.08*I),st=z*j+x*N*D,V=x*N*H*v,Z=se(1,1.14*x/Ce(st,V)),tt=S+Z*(L*st-W*V),Nt=g+Z*(W*st+L*V),Rt=_*f*j-C*(1-j)**3+.021*G+.064*j*(m+b*H)-.054*Y*T;n.push(tt,Rt,Nt),h.copy(d).lerp(u,.24+.76*ie(Rt,.018,.18+C)),h.multiplyScalar(.96+G*.15-.28*T+m*.32-.23*A+.1*I).toArray(i,i.length);let vt=w+P*M+p,St=w+P*M+(p+1)%M;if(!P)continue;let Ae=l.length;l.push(vt-M,vt,St,vt-M,St,St-M),O(P-1-81*c,p)<(y?.06:.043)+.11*A&&Q.push(Ae+(O(Ae,12)<.5?0:3))}}for(let P of Q)qo(r,n,l,P);let k=n.length/3;n.push(S+z*L,_*f+.024,g+z*W),u.toArray(i,i.length);for(let P=0;P<M;P++)l.push(k,k-M+(P+1)%M,k-M+P);if(y)for(let P=0;P<(t?22:52);P++){let j=ae*O(P+56,c),Y=x*(.74+.89*O(c-18,P)**2),J=S+At(j)*Y,p=g+et(j)*Y;r.push([J,ho(J,p),p,.009+.018*O(P,c+56)**2])}}let s=xo(n,i,l);mo(e,"Parvas de Colchani · hand-heaped salt",s,o,!0)}function Ho(){let t=new it;t.setAttribute("position",new nt([-.57,-.14,-.27,-.41,-.14,.45,.27,-.14,.5,.55,-.14,.17,.42,-.14,-.48,-.31,.19,-.2,-.23,.27,.25,.23,.31,.19,.29,.22,-.24],3)),t.setIndex([0,1,6,0,6,5,1,2,7,1,7,6,2,3,7,3,4,8,3,8,7,4,0,5,4,5,8,5,6,7,5,7,8]);let e=t.toNonIndexed(),o=[];e.computeVertexNormals();let{position:r,normal:n}=e.attributes;for(let i=0;i<r.count;i++){n.setY(i,n.getY(i)+.48);let l=r.getY(i)<0?.78:1;o.push(l*.975,l*.99,l)}return e.normalizeNormals(),e.setAttribute("color",new nt(o,3)),e}function ho(t,e){let o=Math.floor(t*8)/8,r=Math.floor(e*8)/8,n=(t-o)*8,i=(e-r)*8,l=rt(o+.125,r),u=rt(o,r+.125);return n+i<=1?rt(o,r)*(1-n-i)+l*n+u*i:rt(o+.125,r+.125)*(n+i-1)+l*(1-i)+u*(1-n)}function Vo({root:t,low:e},o,r){let n=[],i=Ho();for(let[l,u,d,h]of[[-62,39,36,17],[29,42,24,12],[-48,1,17,13],[22,-16,23,7]]){let s=[];for(let c=0;c<(e?260:680);c++){let S=l+d*(2*O(l,c)-1),g=u+h*(2*O(c,u)-1);if(Fe(rt(S,g)-.036)>.004)continue;let x=.012+.015*O(c,9)**2;for(let _=0;_<6;_++){let y=S+.13*(O(c,_)-.5),f=g+.08*(O(_,c)-.5);s.push([y,ho(y,f),f,x*(.42+.65*O(c-_,6))])}}s.length&&n.push(fo(t,s,i,r))}return n.push(fo(t,o,i,r)),l=>{for(let u of n){let d=u.boundingSphere.distanceToPoint(l);u.visible=d<(e?12:23)+(u.visible?3:0)}}}function fo(t,e,o,r){let n=new Ht(o,r,e.length),i=new Vt,l=new ft(0,1,0);for(let u=0;u<e.length;u++){let[d,h,s,c,S=l]=e[u],g=O(u,-2),x=O(u,24);i.position.set(d,h,s).addScaledVector(S,-c*(.02+.13*O(u,51))),i.quaternion.setFromUnitVectors(l,S),i.rotateY(ae*x),i.rotateX(.29*(g-.5)),i.scale.set(c,c*(.83+.36*g),c*(.57+.42*O(u,19))),i.updateMatrix(),n.setMatrixAt(u,i.matrix)}return n.name="Halita · embedded cleavage",n.receiveShadow=!0,n.userData.noHorizon=!0,n.computeBoundingSphere(),t.add(n),n}function Wo(t){let e,o="염전 산책";function r(n,i){n.clear(),e?.remove(),e=document.createElement("dialog"),e.id="uyuniTrail",e.setAttribute("aria-label","우유니 소금 평원"),e.style.cssText="background:#101e32;color:#fff5de;border:1px solid #d6c7a8;border-radius:18px;width:min(355px,90vw);max-height:83dvh;padding:18px;box-sizing:border-box;overflow:auto;margin:auto",e.innerHTML='<strong style="font-size:18px">우유니 소금 평원</strong><p style="font-size:13px;color:#c6d8d4;line-height:1.55">소금꽃 사이를 지나 남쪽 소금섬까지 걸어 보세요.<br>목적지를 고르면 출발해요. 직접 움직이면 멈춰요.</p>';for(let l of[-2,8,9,11,10,3,2,4,5,7,1,6,0,-1]){let u=document.createElement("button"),d=Jt[l];if(u.style.cssText="color:inherit;background:#ffffff0c;border:1px solid #ffffff24;display:flex;align-items:center;justify-content:space-between;width:100%;border-radius:10px;min-height:42px;font-size:14px;padding:7px 12px;margin-top:5px",d){u.dataset.stop=l,u.textContent=d.title,l>=8&&(u.style.background="#275359");let h=document.createElement("span");h.style.color="#ffd396";let s=he(i,d).reduce((c,S,g,x)=>c+Ce(S.x-(x[g-1]||i).x,S.z-(x[g-1]||i).z),0);h.textContent=s<.15?"현재 위치":`${Math.round(s)} m`,u.append(h)}else if(l===-2){let h=()=>{u.textContent="얕은 물 · "+(t.on?"켜짐":"꺼짐"),u.setAttribute("aria-pressed",String(t.on))};h(),u.onclick=()=>{t.change(!t.on),h()},e.append(u);continue}else u.textContent="닫기";u.onclick=()=>{e.close(),d&&n.walk(d)},e.append(u)}document.body.append(e),e.showModal()}return{label:o,route:he,open:r,outlook:n=>Jt.find((i,l)=>l!==3&&Ce(n.x-i.x,n.z-i.z)<1.3),dispose(){e?.remove()}}}function go(t){let e=new Tt(1),o=[],r=to(t,e),n=io(t,rt);Io(t,rt(0,0)+1.65),ro(t);let i=No(t.light,e);Oo(t,i,o);let l=Vo(t,o,i),u=co(t,r.depthMap,e),d=Wo(u.option),h=t.scene.children.find(g=>g.isDirectionalLight&&g.castShadow),s=h?.target.position.clone(),c=new ft;function S(g,x){h&&(c.set(g,0,x).sub(h.target.position),c.lengthSq()!==0&&(h.target.position.add(c),h.position.add(c),t.renderer.shadowMap.needsUpdate=!0))}return{height:rt,nav:Xe,trail:d,photo:Jt[2],tick(g){let x=t.camera.position;S(12*Math.round(x.x/12),12*Math.round(x.z/12)),r.tick(t.camera),n.tick(t.camera),l(x),u.tick(g)},dispose(){s&&S(s.x,s.z),d.dispose(),u.dispose()}}}worldResult=go(worldContext);worldResult.schedule={dawn:1798795637561,rise:1798797077561,contact:1798797319124,full:1798797508542,end:1798797902463};
return worldResult}
