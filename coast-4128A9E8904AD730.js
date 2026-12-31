/*uyuni*/export function build(worldContext){let worldResult;
var be=P("BoxGeometry");var Ge=P("BufferAttribute"),pe=P("BufferGeometry");var ne=P("Color");var bt=P("CylinderGeometry");var Ct=P("Data3DTexture");var it=P("DataTexture");var ke=P("DoubleSide");var Ie=P("DynamicDrawUsage");var At=P("Euler");var ue=P("Float32BufferAttribute");var Ne=P("Group");var Ft=P("HalfFloatType");var ze=P("InstancedMesh");var xe=P("LinearFilter");var _t=P("LinearMipmapLinearFilter");var Ce=P("MathUtils");var Bt=P("Matrix4");var re=P("Mesh"),wt=P("MeshBasicMaterial");var te=P("MeshStandardMaterial");var Gt=P("NoColorSpace");var qe=P("Object3D");var Rt=P("PerspectiveCamera");var Lt=P("PlaneGeometry");var Dt=P("Quaternion");var Oe=P("RedFormat");var He=P("RepeatWrapping");var Et=P("RingGeometry");var We=P("ShaderMaterial");var Pt=P("SphereGeometry");var Ut=P("TorusGeometry");var ye=P("Uniform");var Ve=P("UnsignedByteType");var kt=P("Vector2"),Ae=P("Vector3"),ct=P("Vector4");var It=P("WebGLRenderTarget");function P(e){return worldContext.T[e]}var{abs:zt,min:Xe,max:Ke,hypot:qt}=Math,pt=-180,ut=180,ft=()=>-55,dt=()=>55,De=[[6.92,-12.43,1.15,.81],[11.7,-12.78,1.03,.72],[16.44,-13.26,1.23,.79],[22.5,-14.22,.89,.62],[27.8,-14.5,1.08,.78],[33,-15.2,1.02,.73],[39,-15.75,1.18,.71],[9.6,-18.6,.94,.69],[14.6,-19.1,1.13,.66],[20.4,-19.4,1.18,.83],[25.4,-19.9,.9,.65],[30.4,-20.55,1.12,.74],[35.6,-21,1.25,.83],[41,-21.4,.91,.62],[47.6,-21.7,1.15,.74]];function je(e,t,o,n){let a=o*Math.PI/180;return[e-3*Math.sin(a),t-3*Math.cos(a),n]}var Le=[...De.map(([e,t,o])=>[e,t,o*1.14+.31]),[57,16.8,3.32],[-115,-37,3.32],je(-5,-19.1,-54,4.92),je(-6.78,31.92,178,4.92),je(-16.84,-31.67,-7,4.92),je(-18.56,32.16,174,3.9)];function Ot(e,t){if(!Number.isFinite(e)||!Number.isFinite(t)||e<pt||e>ut||t<ft()||t>dt())return!1;if(zt(t)<10)return!0;for(let[o,n,a]of Le)if((o-e)**2+(n-t)**2<a*a-1e-8)return!1;return!0}function mo(e,t,o){let n=Ke(1,Math.ceil(qt(t,o)/.13));t/=n,o/=n;for(let a=0;a<n;a++){let s=Ke(pt,Xe(ut,e.x+t)),p=Ke(ft(),Xe(dt(),e.z+o));if(zt(p)>10)for(let[d,g,u]of Le){let l=s-d,f=p-g,T=l*l+f*f;if(T<u*u){let m=(u+3e-4)/Math.sqrt(T);s=d+m*l,p=g+m*f;break}}e.x=s,e.z=p}}function Ht(e,t,o,n,a=!1){let s=o*o+n*n;if(!s)return 1;let p=Xe(1,o?(o>0?ut-e:pt-e)/o:1,n?(n>0?dt()-t:ft()-t)/n:1);for(let d=a?De.length:0;d<Le.length;d++){let[g,u,l]=Le[d],f=g-e,T=u-t,m=f*o+T*n;if(m<=0)continue;let x=l*l*s-(f*n-T*o)**2;x>1e-9*s&&(p=Xe(p,(m-Math.sqrt(x))/s))}return Ke(0,p)}var Wt={valid:Ot,move:mo,sight:Ht},Ze=[[-178,0,"마른 소금 평원",307.7,-10,37],[-49,2,"물과 소금의 경계",103,-19,44],[1.45,-10.1,"콜차니 소금꽃",71,-7,42],[0,0,"일출 전망점",114.6,0,21],[51,11,"물가의 탐사차",134,-6,45],[178,0,"동쪽 하늘 거울",114.6,0,28],[-111,-30,"염전의 탐사차",330,-6,44],[-20,10,"투누파 조망",307.7,0,21],[9.4,-15.6,"소금꽃 사이길",84,-13,48],[32,-26,"채염장 뒷물가",155,-9,46],[-62,39,"갈라진 소금 물길",285,-19,48],[27,45,"물 위의 소금섬",104,-12,44]].map(([e,t,o,n,a,s])=>({x:e,z:t,title:o,az:n,pitch:a,fov:s})),Qe=(e,t)=>Ht(e.x,e.z,t.x-e.x,t.z-e.z)===1,lt=(e,t)=>qt(e.x-t.x,e.z-t.z),Nt;function ho(){let e=[],t=[];for(let[o,n,a]of Le)for(let s=0;s<10;s++){let p=s*Math.PI/5,d=(a+.12)/Math.cos(Math.PI/10),g={x:o+d*Math.cos(p),z:n+d*Math.sin(p)};if(!Ot(g.x,g.z))continue;let u=e.length;t.push([]);for(let l=0;l<u;l++)if(Qe(e[l],g)){let f=lt(e[l],g);t[l].push([u,f]),t[u].push([l,f])}e.push(g)}return{points:e,edges:t}}function xt(e,t){if(Qe(e,t))return[t];let{points:o,edges:n}=Nt??(Nt=ho()),a=o.length,s=o.map(u=>Qe(e,u)?lt(e,u):1/0),p=o.map(u=>lt(u,t)),d=new Int16Array(a).fill(-1),g=new Uint8Array(a);for(;;){let u=-1,l=1/0;for(let f=0;f<a;f++)!g[f]&&s[f]+p[f]<l&&(u=f,l=s[f]+p[f]);if(u<0)throw Error("염전 산책 경로를 찾지 못했어요");if(Qe(o[u],t)){let f=[t];for(;u>=0;u=d[u])f.unshift(o[u]);return f}g[u]=1;for(let[f,T]of n[u])s[u]+T<s[f]&&(d[f]=u,s[f]=s[u]+T)}}var{floor:Te,round:_e,min:$e,max:gt,abs:ae,imul:mt}=Math,{smoothstep:X,lerp:fe}=Ce,go=.031,Vt=.0040767062455415;function me(e,t){let o=mt(e,374761393)^mt(t,668265263)^105671;return o=mt(o^o>>>13,1274126177),((o^o>>>16)>>>0)/4294967296}function Fe(e,t){let o=Te(e),n=Te(t),a=X(e-o,0,1),s=X(t-n,0,1);return fe(fe(me(o,n),me(o+1,n),a),fe(me(o,n+1),me(o+1,n+1),a),s)}var V=768,jt=32,Se;function vo(){let e=new Uint8Array(V*V*4),t=[];for(let o=-2;o<22;o++)for(let n=-2;n<20;n++){let a=(n+18)%18,s=(o+20)%20;t.push(n+.26+.5*(o&1)+.64*(me(a,s)-.5),o+.5+.69*(me(a+33,s)-.5),me(a,s-36))}for(let o=0,n=0;o<V;o++)for(let a=0;a<V;a++,n+=4){let s=(a+.5)*18/V,p=(o+.5)*20/V,d=10,g=10,u=0,l=3*((Te(p)+1)*22+Te(s)+1);for(let m=l;m<=l+132;m+=66)for(let x=m;x<=m+6;x+=3){let A=s-t[x],M=.9*(p-t[x+1]),i=A*A+M*M;i<d?(g=d,d=i,u=t[x+2]):i<g&&(g=i)}let f=.89*(Math.sqrt(g)-Math.sqrt(d)),T=.46+.54*Fe(a/9,o/9);e[n]=$e(255,_e(f*745)),e[n+1]=_e(255*T*(1-X(f,0,.17))),e[n+2]=_e(u*255),e[n+3]=Te(me(a,o)*256)}return e}function yo(e,t){let o=e*V/jt-.5,n=t*V/jt-.5,a=Te(o),s=Te(n),p=(a%V+V)%V,d=(s%V+V)%V,g=(p+1)%V,u=d*V,l=(d+1)%V*V;return fe(fe(Se[4*(p+u)+1],Se[4*(g+u)+1],o-a),fe(Se[4*(p+l)+1],Se[4*(g+l)+1],o-a),n-s)/255}function Kt(e,t){let o=e+.45*(Fe(e*.31,t*.31)-.5),n=t+.43*(Fe(e*.31+59,t*.31)-.5),a=yo(o,n),s=Fe(e*.92,t*.92),p=Fe(e*.17+4,t*.19+37)-.5,d=X(-e,15,36),g=X(-e,50,86),u=-.003-.011*X(e,11,99)+.008*p+.004*(s-.5),l=Fe(.074*e+9,.095*t-2)-.5,f=.027+2e-4*(-e-35)+.038*l+.019*p+.005*(s-.5),T=fe(u,fe(f,.05+.008*p+.004*(s-.5),g),d),m=e+9+.47*(t-6),x=e-6-.33*(t+4),A=gt(1-X(m*m/10+(t-6)**2/18,0,1),1-X(x*x/5+(t+4)**2/11,0,1));if(T+=A*(.029+.009*s+.007*p),e<0&&e>-110&&t>12){let M=e+62,i=t-39-.18*M-3.5*Math.sin(M*.19)+2.4*p+.4*s,v=$e(ae(i),ae(i+6-5*Math.sin(.14*M+1.3))*.79),S=X(t,12,23)*(1-X(ae(M),24,43));T=fe(T,.049+.012*l+.008*p-.048*(1-X(v,.45,3.4+l)),S)}if(e>1&&e<61){let M=X(e,1,7)*(1-X(e,46,61)),i=t+.128*e+.68*p+.23*s,v=$e(ae(i+11.4),ae(i+17.48));T+=M*(.052+.019*l+.01*s)*(1-X(v,.29,2.05));let S=t-44+3.25*Math.sin(.33*e+1)+3*p+.9*(s-.5),F=$e(ae(S),ae(S+7+3*Math.cos(.41*e))*1.7);T+=M*(.056+.026*l+.018*p)*(1-X(F,.2,3.3))}return T+a*(.006+.002*d+.003*A)}var Qt;function se(e,t){return Se||(Se=vo(),Qt=Vt-Kt(0,0)),e===0&&t===0?Vt:Kt(e,t)+Qt*(1-X(e*e+t*t,0,16))}var ht;function So(){let o=ht??new Uint8Array(851968);if(!ht)for(let a=0,s=0;a<512;a++)for(let p=0;p<1664;p++){let d=se((p+.5)*.25-208,(a+.5)*.25-64);o[s++]=_e((d+.06)*255/.16)}ht=o;let n=new it(o,1664,512,Oe,Ve);return n.magFilter=n.minFilter=xe,n.flipY=!1,n.colorSpace=Gt,n.needsUpdate=!0,n}function To(e,t){let o=new it(Se,V,V);o.wrapS=o.wrapT=He,o.magFilter=xe,o.minFilter=_t,o.generateMipmaps=!0,o.needsUpdate=!0;let n=new te({roughness:.86});return n.saltAtlas=o,n.customProgramCacheKey=()=>"salar-pressure-3",n.onBeforeCompile=a=>{Object.assign(a.uniforms,{saltAtlas:{value:o},saltFlood:t,saltSun:{value:e.sun},saltRay:e.solarRGB}),a.vertexShader=`varying vec3 saltWorld;
`+a.vertexShader.replace("#include <begin_vertex>",`
   #include <begin_vertex>
   saltWorld=position;`),a.fragmentShader=`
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
  `+a.fragmentShader.replace("#include <color_fragment>",`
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
   #include <opaque_fragment>`)},n}function Mo(e){let t=e?36:48,o=[],n=[],a=new Map,s=.125,p=0;for(let m=0;m<14;m++,s*=2){let A=function(i,v){let S=s*(ae(v)===x?i-(i&1):i),F=s*(ae(i)===x?v-(v&1):v),b=S*2097152+F,y=a.get(b);return y===void 0&&(y=o.length/2,o.push(S,F),a.set(b,y)),y},M=function(i,v,S){i!==v&&i!==S&&v!==S&&n.push(i,v,S)},x=m<3?t:gt(12,p+4+(p&1));for(let i=-x;i<x;i++)for(let v=-x;v<x;v++){if(v>=-p&&v<p&&i>=-p&&i<p)continue;let S=A(v,i),F=A(v,i+1),b=A(v+1,i),y=A(v+1,i+1);v===x-1&&i===x-1?(M(S,F,y),M(S,y,b)):(M(S,F,b),M(b,F,y))}p=x/2}let d=new pe,g=new Float32Array(o.length*1.5);d.setIndex(n),d.setAttribute("position",new Ge(g,3).setUsage(Ie));let u=new Float32Array(o.length/2),l,f;function T(m){let x=_e(m.position.x/2)*2,A=_e(m.position.z/2)*2;if(x===l&&A===f)return;let M=(x-l)*2097152+A-f;for(let i=0,v=0;i<o.length;i+=2,v+=3){let S=x+o[i],F=A+o[i+1],b=gt(ae(S)/208,ae(F)/64),y=a.get(o[i]*2097152+o[i+1]+M);g[v]=S,g[v+2]=F,g[v+1]=y===void 0?fe(se(S,F),-.03,X(b,1,1.55)):u[y]}for(let i=0;i<u.length;i++)u[i]=g[3*i+1];l=x,f=A,d.attributes.position.needsUpdate=!0,d.computeVertexNormals(),d.computeBoundingSphere()}return{g:d,tick:T}}function Xt({root:e,low:t,light:o,camera:n},a){let{g:s,tick:p}=Mo(t);p(n||{position:{x:0,z:0}});let d=new re(s,To(o,a));return d.name="Costra · pressure ridges and brine pockets",d.receiveShadow=!0,e.add(d),{depthMap:So(),tick:p}}var Ee=Math.PI/180;function bo(){let e=105671,t=new Uint8Array(32**3);for(let n=0;n<t.length;n++)e=Math.imul(e,1664525)+1013904223>>>0,t[n]=e>>>24;let o=new Ct(t,32,32,32);return o.format=Oe,o.wrapS=o.wrapT=o.wrapR=He,o.minFilter=o.magFilter=xe,o.needsUpdate=!0,o}var Co=`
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
 ${$t}`;function _o(e){let t=[],o=[],n=[];for(let[p,d,g,u]of[[221,7,3220,.24],[229,3.5,2970,.13],[248,4.2,2740,.32],[252.8,2,2670,.14],[265,2.7,3140,.18]]){let l=Math.ceil(d*19);for(let f=0;f<=l;f++){let T=2*f/l-1,m=p+d*T,x=m*Ee,A=.7+.19*Math.sin(1.81*m)+.088*Math.sin(5.6*m)+.048*Math.cos(14.7*m),M=g*Ee*u*(1-T*T)*A;for(let i=0;i<=6;i++){let v=(i-4)/4,S=.5+.5*Math.sin(m*6.1+v*3.7),F=g*(1+.014*Math.cos(m*1.7)+v*(.046+.014*S)),b=.031+M*(1-Math.abs(v)*(v>0?2:1))**2-2.5*Math.abs(v)-.5,y=t.length/3;t.push(F*Math.sin(x),b,-F*Math.cos(x)),o.push(.116+.079*S,.077+.04*S,.107+.029*S),f&&i&&n.push(y-8,y-1,y,y-8,y,y-7)}}}let a=new pe;a.setAttribute("position",new ue(t,3)),a.setAttribute("color",new ue(o,3)),a.setIndex(n),a.computeVertexNormals();let s=new re(a,new te({vertexColors:!0,side:ke,roughness:1}));s.name="Salar · western outcrops",e.add(s)}function Yt({root:e,light:t,low:o}){_o(e);let n={sun:new ye(t.sun),seconds:t.clock,lattice:new ye(bo())},a=l=>new We({uniforms:n,defines:{STEPS:o?8:13},vertexShader:Co,fragmentShader:l,transparent:!0,depthWrite:!1});function s(l,f,T,m){let x=new re(f,T);return x.name=l,x.userData.noHorizon=!0,x.renderOrder=m,e.add(x),x}let p=s("Altiplano · ice streamers",new Et(800,9800,64),a(Fo),-34);p.rotation.x=Math.PI/2,p.position.y=1390;let d=new be(2,2,2),g=a(Ao),u=[[16,3450,433,1260,163,414,8],[56,2120,490,790,182,318,-16],[83,3840,454,1350,228,473,10],[98,2780,358,710,112,317,-8],[106,1980,533,584,99,204,18],[132,3710,478,1220,156,389,-9],[149,2430,378,907,168,327,12],[178,4060,339,1020,135,464,-17],[209,2270,510,760,201,387,4],[240,3530,501,1310,230,415,12],[263,1760,577,571,141,223,-19],[282,3980,394,1060,192,401,-6],[309,2850,469,742,106,308,18],[336,2080,529,836,226,301,-10]];for(let[l,f,T,m,x,A,M]of u){let i=s("Altiplano · cloud bank",d,g,-25-f/1e3);i.position.set(f*Math.sin(l*Ee),T,-f*Math.cos(l*Ee)),i.rotation.y=-(l+M)*Ee,i.scale.set(m,x,A)}}var{sin:Me,cos:he,PI:ge,max:to,hypot:Jt}=Math,Ye=2*ge,z=2106153,Be=2566186,ie=7829888,de=12828591,Je=1053721,ce=[-1,1],et=[-1.46,1.45],Pe=.847;function eo(){let e=[],t=[],o=[],n=[],a=[],s=new ne,p=new Ae,d=new Ae,g=new Ae;function u(m,x,A,M=0){e.push(...m),o.push(d.x,d.y,d.z),s.setHex(x).toArray(t,t.length),n.push(A,M)}function l(m,x,A,M,i,v=.45,S=0){let F=e.length/3;d.fromArray(x).sub(p.fromArray(m)).cross(g.fromArray(M).sub(p)).normalize();for(let b of[m,x,A,M])u(b,i,v,S);a.push(F,F+1,F+2,F,F+2,F+3)}function f(m,x,A,M,i,v,S,F,b=.45,y=0,B=0,L=0,D=0,O=-1/0){let Y=e.length/3,J=new Dt().setFromEuler(new At(D,L,B,"YZX"));for(let W=0;W<m.attributes.position.count;W++)p.fromBufferAttribute(m.attributes.position,W).multiply(g.set(i,v,S)).applyQuaternion(J),d.fromBufferAttribute(m.attributes.normal,W).applyQuaternion(J),u([x+p.x,to(O,A+p.y),M+p.z],F,b,y);for(let W of m.index.array)a.push(Y+W)}function T(m,x,A,M=!0){let i=new pe;for(let[S,F,b]of[["position",e,3],["normal",o,3],["color",t,3],["finish",n,2]])i.setAttribute(S,new ue(F,b));i.setIndex(a),i.computeBoundingSphere();let v=new re(i,x);v.name=A,v.castShadow=v.receiveShadow=M,m.add(v)}return{quad:l,solid:f,mesh:T}}function Bo(){let e=new te({vertexColors:!0});return e.onBeforeCompile=t=>{let o=`varying vec3 vCoach; varying vec2 vFinish;
`;t.vertexShader=o+`attribute vec2 finish;
`+t.vertexShader.replace("#include <begin_vertex>",`
   #include <begin_vertex>
   vCoach=position; vFinish=finish;`),t.fragmentShader=o+`
   float saltRand(vec2 uv){
    vec3 p=fract(uv.xyx*vec3(.1031,.11369,.13787));
    p+=dot(p,p.yzx+19.19);return fract((p.x+p.y)*p.z);
   }
   float saltMist(vec2 q){
    vec2 p=floor(q),f=fract(q); f=f*f*(3.-2.*f);
    return mix(mix(saltRand(p),saltRand(p+vec2(1,0)),f.x),
               mix(saltRand(p+vec2(0,1)),saltRand(p+vec2(1)),f.x),f.y);
   }
`+t.fragmentShader.replace("#include <color_fragment>",`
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
    diffuseColor.rgb*=.68+.32*smoothstep(.15,.84,q.y);`).replace("#include <roughnessmap_fragment>","float roughnessFactor=clamp(vFinish.x-.29*wet+.43*crust,.12,1.);").replace("#include <metalnessmap_fragment>","float metalnessFactor=vFinish.y;")},e}function wo(){let e=new te({color:4809589,roughness:.113,transparent:!0,opacity:.48,depthWrite:!1});return e.onBeforeCompile=t=>{t.fragmentShader=t.fragmentShader.replace("#include <opaque_fragment>",`
   float edge=1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.);
   diffuseColor.a+=.5*edge*edge;
   #include <opaque_fragment>`)},e}function Go(e,t,o,n){let a=[],s=[],p=[];function d(l,f,T,m,x){let A=n?8:16,M=n?6:12;for(let i=0;i<=M;i++)for(let v=0;v<=A;v++){let S=2*v/A-1,F=2*i/M-1,b=l+T*S,y=f+m*F,B=a.length/3;a.push(b,t(b,y)+.004,y),s.push(.012,.015,.022,x*to(0,1-S*S-F*F)**2),v&&i&&p.push(B,B-A-1,B-1,B-1,B-A-1,B-A-2)}}d(0,0,2.75,1.52,.63);for(let l of et)for(let f of ce)d(l,f*Pe,.67,.46,.57),d(l,f*Pe,.32,.22,.9);let g=new pe;g.setAttribute("position",new ue(a,3)),g.setAttribute("color",new ue(s,4)),g.setIndex(p);let u=new re(g,o);u.name="Salt bed · contact",u.renderOrder=-21,u.userData.noHorizon=!0,e.add(u)}function oo(e,t){let{root:o,low:n}=e,a=[],s=[],p=Bo(),d=wo(),g=new te({vertexColors:!0,roughness:.55}),u=new wt({vertexColors:!0,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),l=new be,f=new Map,T=new Ut(.335,.006,4,n?24:40);function m(M){return f.has(M)||f.set(M,new bt(1,1,1,M).rotateX(ge/2)),f.get(M)}function x(M,i,v,S,F){let b=he(v),y=Me(v),B=new Ne,L=new Ne,D=new Ne,O=(E,q)=>{let K=M+b*E+y*q,_=i-y*E+b*q;return[K,t(K,_),_]},Y=et.flatMap(E=>ce.map(q=>O(E,Pe*q)));a.push(...Y);let J=Y.reduce((E,q)=>E+q[1]*.25,0),W=(E,q)=>O(E,q)[1]-J;B.position.set(M,J,i),B.rotation.y=v,B.name="Colchani · 4×4",B.add(L,D),o.add(B),s.push({base:B,near:L,far:D}),Go(L,W,u,n);for(let E of[!1,!0]){let q=eo(),K=E?eo():q,{quad:_,solid:I}=q,c=(...r)=>I(l,...r),U=(r,C,h,w,k,G,ee=.4,Q=0,ve=E?n?20:32:12,H=0,Z=-1/0)=>I(m(ve),r,C,h,w,w,k,G,ee,Q,0,H,0,Z),N=(r,C,h,w,k,G,ee,Q,ve=.43,H=0)=>c((r+h)/2,(C+w)/2,k,Jt(h-r,w-C),G,ee,Q,ve,H,Math.atan2(w-C,h-r)),R=(...r)=>K.quad(...r,2702409,.15);c(0,.604,0,4.48,.384,1.29,Je),c(0,.762,0,1.87,.548,1.848,S,.28);for(let r of et){let C=.405+W(r,0);if(U(r,C,0,.071,1.69,z,.6,0,10),E){U(r,C,0,.148,.24,z),c(r,.785,0,1.06,.347,1.634,Je);for(let h of ce){let w=.573*h,k=.405+W(r,Pe*h);N(r,k,r+.17,.72,w,.062,.062,10050351);for(let G of ce)for(let ee=0;ee<3;ee++){let Q=.589-.102*ee;N(r,k-.069+.017*ee,r+G*Q,.45,w,.016,.094,ie)}}}}c(-.42,1.081,0,3.68,.244,1.852,S,.29),c(1.829,1.055,0,1.032,.227,1.842,S,.29,0,-.038),c(1.811,1.171,0,1.035,.076,1.727,S,.26,0,-.052),c(-2.114,.753,0,.338,.555,1.842,S,.29),c(2.154,.75,0,.354,.542,1.826,S,.29),c(-.68,1.862,0,3.075,.11,1.731,S,.29),c(-.68,1.916,0,2.94,.04,1.601,S,.29),c(-.68,1.801,0,3.035,.025,1.682,z),R([1.337,1.193,-.88],[.805,1.815,-.836],[.805,1.815,.836],[1.337,1.193,.88]),R([-2.258,1.193,.88],[-2.165,1.815,.836],[-2.165,1.815,-.836],[-2.258,1.193,-.88]);for(let r of ce){let C=[[-2.258,1.193,r*.88],[1.337,1.193,r*.88],[.805,1.815,r*.836],[-2.165,1.815,r*.836]];R(...r>0?C:C.reverse()),c(-.45,1.208,.904*r,3.61,.045,.056,z);for(let[h,w,k]of[[-2.205,-2.116,.155],[-1.064,-1.123,.124],[-.072,-.096,.109],[1.328,.81,.089]])N(h,1.19,w,1.828,r*.864,k,.094,h<-1?S:z),E&&N(h,1.188,w,1.823,r*.916,k*.71,.017,h>1?S:z);if(c(-.68,1.839,r*.87,3.09,.034,.046,S,.3),c(-.01,.463,r*.978,1.86,.074,.19,ie,.47,.42),c(1.078,1.325,1.003*r,.123,.069,.281,z),c(1.097,1.405,1.142*r,.135,.172,.248,z,.28,0,0,r*.25),c(-2.283,.993,r*.854,.113,.354,.145,11085085,.19),E){c(1.03,1.408,1.156*r,.018,.143,.214,9809074,.106,.84,0,r*.25),c(-2.291,1.067,r*.856,.111,.074,.15,15309616,.18),c(-2.294,.94,r*.856,.11,.054,.15,de,.21),c(-.006,.665,.93*r,1.785,.115,.037,ie,.5,.25);for(let h=0;h<3;h++)c(0,.505,r*(.987+h*.033),1.834,.013,.016,z);for(let h of[-.944,-.043,.889])c(h,.852,r*.926,.012,.692,.005,z);for(let h of[-.782,.133])c(h,1.074,.931*r,.205,.063,.026,z),c(h,1.084,.959*r,.173,.032,.043,de,.27,.68);c(-.47,1.153,.929*r,3.49,.017,.012,ie,.34,.28),c(1.876,1.084,.924*r,.118,.057,.021,14449441,.19);for(let h of[-.936,.093])c(h,1.268,.45*r,.169,.411,.513,3748915,.88,0,.154),c(h-.045,1.474,.45*r,.046,.127,.218,ie),c(h-.064,1.546,.45*r,.148,.181,.311,4801086,.84,0,.146)}for(let h of et){let w=E?n?10:16:6,k=(H,Z,oe)=>[h+Z*he(ge*H/w),.449+Z*Me(ge*H/w),r*oe];for(let H=0;H<w;H++){let Z=r>0?H:H+1,oe=r>0?H+1:H,Tt=k(Z,.492,1.023),Mt=k(oe,.492,1.023),at=k(Z,.567,.938),st=k(oe,.567,.938);_(Tt,at,st,Mt,5394772,.49,.13),_(Tt,Mt,k(oe,.492,.794),k(Z,.492,.794),z),_(at,[at[0],1.041,r*.92],[st[0],1.041,r*.92],st,S,.29)}let G=r*Pe,ee=W(h,G),Q=ee+.405;if(U(h,Q,G,.418,.303,Be,.79,0,E?n?24:40:12,0,ee),U(h,Q,G+r*.152,.232,.022,de,.38,.52),U(h,Q,G+r*.169,.128,.044,ie,.39,.45,12),!E)continue;c(h-.498,.348,.866*r,.035,.294,.316,Be,.8,0,-.1),U(h,Q,G+r*.157,.368,.019,Be,.75),I(T,h,Q,G+r*.166,1,1,1,3289652,.73),U(h,Q,G+r*.17,.228,.015,de,.36,.56),U(h,Q,G+r*.181,.204,.013,ie,.42,.39),U(h,Q,G+r*.193,.084,.034,de,.31,.56,16),U(h,Q,G+r*.215,.056,.018,z,.48,0,12);for(let H=0;H<6;H++){let Z=Ye*H/6,oe=Z+ge/6;U(h+.162*he(Z),Q+.162*Me(Z),G+r*.19,.036,.012,Je,.56,0,8),U(h+.102*he(oe),Q+.102*Me(oe),G+r*.198,.015,.029,de,.27,.57,6)}let ve=n?24:40;for(let H=0;H<ve;H++)for(let Z of ce){let oe=Ye*(H+.32*Z)/ve;I(l,h+.415*he(oe),Q+.415*Me(oe),G+Z*.077,.031,1.96/ve,.158,H%2?3158066:Be,.78,0,oe,0,.27*Z,ee)}}}c(2.357,.936,0,.065,.377,1.83,z),c(2.401,.609,0,.212,.219,1.956,ie,.44,.35),c(-2.298,.551,0,.194,.193,1.927,z);for(let r of ce)if(c(2.399,.987,r*.665,.073,.206,.353,16772306,.155,.36),c(2.404,.987,r*.869,.077,.208,.061,14714148,.18),c(2.504,.681,r*.499,.099,.524,.073,z,.45,.3,0,0),E){c(2.507,.612,r*.803,.017,.099,.207,Je),c(2.519,.614,r*.806,.014,.069,.119,de,.19,.47);for(let C=0;C<9;C++)c(2.438,.987,r*(.51+C*.038),.008,.187,.007,de,.18,.56);N(1.334,1.225,1.207,1.375,r*.38,.021,.024,z),c(1.205,1.377,r*.38,.022,.021,.606,z)}if(U(2.519,.936,0,.035,1.11,z,.32,.42,10),E){for(let r=0;r<6;r++)c(2.398,.803+r*.053,0,.028,.018,.945,ie,.35,.42);c(2.349,.42,0,.121,.242,.871,ie,.58,.35,-.553),c(.999,1.233,0,.51,.142,1.658,z),c(.783,1.676,0,.054,.084,.237,z),c(.784,1.759,0,.032,.102,.025,z);for(let r=0;r<14;r++){let C=Ye*r/14;c(.619+.082*he(C),1.308+.139*he(C),-.451+.161*Me(C),.027,.029,.077,z,.57,0,-.53,0,C)}}if(U(-2.405,1.047,.196,.413,.278,Be,.79,0,E?28:12,ge/2),E)for(let r=0;r<(n?24:40);r++){let C=Ye*r/(n?24:40);c(-2.405,1.047+.412*he(C),.196+.412*Me(C),.286,.029,n?.078:.049,Be,.72,0,0,0,C)}U(-2.55,1.047,.196,.214,.022,ie,.47,.45,16,ge/2),U(-2.574,1.047,.196,.087,.043,z,.51,0,12,ge/2),c(-.668,2.013,0,2.919,.056,1.531,z);for(let r of ce){c(-.665,2.158,r*.762,2.94,.034,.035,z);for(let C of[-2.093,-1.224,-.149,.753])c(C,2.047,.75*r,.043,.244,.043,z)}for(let[r,C,h,w]of[[-1.45,1.17,.427,F],[-.366,.91,.317,6446146],[.395,.519,.259,9719855]]){let k=2.035+h;if(c(r,2.035+h*.41,0,C,h*.82,1.313,w,.84),c(r,k-.057,0,C-.095,.114,1.215,w,.87),E)for(let G of ce)c(r,k-.062,G*.614,C-.084,.084,.106,w,.84,0,0,0,G*.685),c(r+G*(C*.5-.042),k-.069,0,.099,.078,1.281,w,.84,0,-G*.786);for(let G of ce)if(c(r+C*.32*G,2.035+h*.5,0,.052,h+.026,1.337,z,.75),E){c(r,2.142,G*.658,C-.072,.016,.017,3157547);for(let ee of ce)c(r+C*.32*ee,2.251,G*.675,.059,.044,.018,de,.48,.45)}}q.mesh(E?L:D,E?p:g,E?"Loaded expedition wagon":"Expedition silhouette"),E&&K.mesh(L,d,"Tinted safety glass",!1)}}x(57,16.8,1.28,15656667,9917751),x(137,77,1.84,13024433,4280152),x(153,95,1.21,9988156,8152656),x(-115,-37,-.54,14537918,8536366),l.dispose(),T.dispose();for(let M of f.values())M.dispose();function A(M){let i=M?.position??M??{x:0,z:0};for(let{base:v,near:S,far:F}of s){let b=Jt(i.x-v.position.x,i.z-v.position.z);v.visible=b<=(n?320:480),S.visible=b<(n?19:32)+(S.visible?4:0),F.visible=!S.visible}}return A(e.camera),{tick:A,wheels:a}}var{abs:vt,max:tt,min:Ro,hypot:yt,PI:Lo}=Math,{smoothstep:ot}=Ce,we=.031,Do=`
 varying vec3 vPool;
 void main(){
  vPool=(modelMatrix*vec4(position,1.)).xyz;
  gl_Position=projectionMatrix*viewMatrix*vec4(vPool,1.);
 }`,Eo=`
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
 }`;function ro({root:e,low:t,renderer:o,camera:n,light:a,scene:s},p,d){let g=s?.getObjectByName("초롱불"),u=new ct(0,0,0,0),l=new Rt,f=new kt,T=new It(1,1,{type:o?.extensions?.has?.("EXT_color_buffer_float")?Ft:Ve,minFilter:xe,magFilter:xe,generateMipmaps:!1}),m=new Bt,x=Array.from({length:t?10:18},()=>new ct(0,0,0,0)),A=new ye(!1),M=new We({transparent:!0,depthWrite:!1,vertexShader:Do,fragmentShader:Eo,defines:{COUNT:x.length},uniforms:{seconds:a.clock,lamplight:{value:u},depthMap:{value:p},reflection:{value:T.texture},matrixMirror:{value:m},prints:{value:x},moving:A}}),i=new re(new Lt(18e3,18e3,8,8).rotateX(-Lo/2),M);e.add(i),i.name="Espejo · shallow brine",i.position.y=we,i.renderOrder=-20,i.userData.noHorizon=!0;let v=0,S=1;i.onBeforeRender=(_,I,c)=>{if(c!==n||_.getRenderTarget())return;_.getDrawingBufferSize(f);let U=Ro(1,Math.sqrt((t?415e3:126e4)*S/tt(1,f.x*f.y))),N=tt(1,Math.round(f.x*U)),R=tt(1,Math.round(f.y*U));T.setSize(N,R),l.near=c.near,l.far=c.far,l.fov=c.fov,l.aspect=c.aspect,l.zoom=c.zoom*.958,l.updateProjectionMatrix();let r=l.matrix.copy(c.matrixWorld).elements;r[1]*=-1,r[4]*=-1,r[6]*=-1,r[9]*=-1,r[13]=2*we-r[13],l.matrix.decompose(l.position,l.quaternion,l.scale),l.updateMatrixWorld(!0);let C=l.projectionMatrix.elements,h=vt(r[1])/C[0]+vt(r[5])/C[5]-r[9]+(r[13]-we)/c.far;if(h<=1e-5)return;let w=2/h;C[2]=w*r[1],C[6]=w*r[5],C[10]=1+w*r[9],C[14]=w*(r[13]-we),l.projectionMatrixInverse.copy(l.projectionMatrix).invert(),m.multiplyMatrices(l.projectionMatrix,l.matrixWorldInverse);let{autoUpdate:k,needsUpdate:G}=_.shadowMap;try{i.visible=!1,_.shadowMap.autoUpdate=!1,_.shadowMap.needsUpdate=!1,_.setRenderTarget(T),_.render(I,l)}finally{_.setRenderTarget(null),_.shadowMap.autoUpdate=k,_.shadowMap.needsUpdate=G,i.visible=!0}};let F=x.map(()=>({time:-1/0})),b=new Map,y=x.length/2,B=0,L=0,D=new ze(new Pt(1,5,3),new te({color:12902124,roughness:.1,metalness:.24}),t?32:72);D.name="Salpicaduras · salt spray",D.visible=!1,D.userData.noHorizon=!0,D.frustumCulled=!1,D.instanceMatrix.setUsage(Ie),e.add(D);let O=new qe;function Y(_,I,c,U){let N=I.strength*17;if(N<.35||c>.52)return U;let R=Math.ceil((t?8:17)*N*S);for(let r=0;r<R&&U<D.instanceMatrix.count;r++){let C=2.39996*r+_.x+_.y,h=(1.73+.62*Math.sin(C*7))*N,w=c*(h-4.905*c);if(w<.006)continue;let k=.08+c*(1.09+.55*Math.cos(C*4))*N;O.position.set(_.x+k*Math.sin(C),we+w,_.y+k*Math.cos(C));let G=(.006+.003*Math.sin(C*11))*N;O.scale.set(G,G*(1+vt(h-9.81*c)),G),O.updateMatrix(),D.setMatrixAt(U++,O.matrix)}return U}function J(){A.value=!1,b.clear(),D.visible=!1,D.count=0;for(let _ of F)_.time=-1/0;for(let _ of x)_.w=0}function W(_,I,c,U){let N=we-se(I,c);if(N<=0)return;let R=_===null?B++%y:y+L++%y,r=F[R];r.time=v,r.speed=Math.sqrt(9.81*N),r.strength=U*ot(N,0,.014),x[R].set(I,c,.09,0)}function E(_,{x:I,z:c},U,N){let R=b.get(_);if(!R){b.set(_,{x:I,z:c,step:.35,side:1,air:U});return}let r=I-R.x,C=c-R.z,h=yt(r,C);if(h>1.5)R.step=.35;else if(!U){if(R.air)W(_,I,c,.059),R.step=0;else if(h>1e-4){let w=ot(h/tt(N,.001),3,6),k=.6+.29*w;R.step+=h,R.step>=k&&(R.step-=k,R.side=-R.side,W(_,I-.102*R.side*C/h,c+.102*R.side*r/h,.028+.012*w))}}R.x=I,R.z=c,R.air=U}function q({t:_,dt:I,p:c,airborne:U=!1,playing:N=!1,quality:R=1,others:r}){if(v=_,S=R,g?.visible&&!N?u.copy(g.position).setW(g.intensity):u.w=0,!i.visible||N||!c){b.size&&J();return}if(E(null,c,U,I),r){for(let[h,w]of r)yt(w.x-c.x,w.z-c.z)<18?E(h,w,w.lift>.005,I):b.delete(h);for(let h of b.keys())h!==null&&!r.has(h)&&b.delete(h)}A.value=!1;let C=0;for(let h=0;h<x.length;h++){let w=F[h],k=v-w.time,G=x[h];if(k<0||k>=2.12){G.w=0;continue}G.z=.092+k*w.speed,G.w=w.strength*ot(k,0,.046)*(1-ot(k,.12,2.12))/(1+k*.75),G.w>0&&(A.value=!0),k<.52&&yt(c.x-G.x,c.z-G.y)<(t?6:10)&&(C=Y(G,w,k,C))}D.count=C,D.visible=C>0,C&&(D.instanceMatrix.needsUpdate=!0)}let K={label:"얕은 물",on:!0,change(_){i.visible=K.on=!!_,d.value=_?1:0,J()}};return{option:K,tick:q,dispose(){T.dispose()}}}var{sin:j,cos:le,abs:Ue,min:no,max:ao,exp:so,hypot:io,PI:St}=Math,{lerp:co,clamp:Po,smoothstep:rt}=Ce,lo=St/180,nt=2*St;function $(e,t){let o=Math.imul(e,16391)^Math.imul(t,65537)^105671;return o=Math.imul(o^o>>>16,73244475),o=Math.imul(o^o>>>16,73244475),((o^o>>>16)>>>0)/4294967296}function uo(e,t,o){let n=new pe;return n.setAttribute("position",new ue(e,3)),n.setAttribute("color",new ue(t,3)),n.setIndex(o),n.computeVertexNormals(),n}function fo(e,t,o,n,a=!1,s=a){let p=new re(o,n);return p.name=t,p.castShadow=a,p.receiveShadow=s,e.add(p),p}function Uo({root:e,low:t},o){let n=new te({vertexColors:!0,roughness:1,side:ke}),a=new ne(5589076),s=new ne(11761750),p=new ne(8811640),d=new ne;function g(u,l,f,T,m){let x=[],A=T+1,M=[],i=[],v=[],S=[0];for(let b=0;b<u.length-2;b+=2){let y=u[b],B=u[b+2],L=Math.ceil((B-y)/(y>=109&&y<120?.09:f));for(let D=0;D<L;D++)x.push([b,D/L])}x.push([u.length-4,1]);for(let b=0;b<x.length;b++){let[y,B]=x[b],L=co(u[y],u[y+2],B),D=lo*L;(b&&b===x.length-1||L-u[0]>25*S.length)&&S.push(b);let O=co(u[y+1],u[y+3],B),Y=j(L*2.8+m)+.46*j(L*7.1)+.22*le(L*15.4-m),J=O+.038*no(1,ao(O,0)*2.7)*Y*j(B*St),W=l*(1+.041*le(L*.63)+.025*j(L*1.58+m));for(let E=0;E<=T;E++){let q=(E-T+2)/(T-2),K=1+no(0,q),_=L+.85*q*j(.87*L-m)+1.7*q,I=.58*Ue(j(_*2.1+m))+.28*Ue(j(_*4.93))+.14*Ue(le(_*10.8)),c=W*(1+q*(q>0?.65:.285+.045*I)),U=q<=0?K*K*(1+q*(1.65-2.1*I)):1-8*q,N=o+Math.tan(J*lo)*W*U-8*(1-K)-ao(0,q)*90,R=M.length/3;M.push(j(D)*c,N,-le(D)*c);let r=j(8*K+.74*Y+.52*L)+.45*le(24*K+_*2.2);d.copy(a).lerp(p,.22+.63*I).lerp(s,Po(K*.34+r*.21,0,.8)),d.multiplyScalar(.59+.47*I+.09*j(_*19+E)).toArray(i,R*3),b&&E&&v.push(R-A-1,R-1,R,R-A-1,R,R-A)}}let F=uo(M,i,v);for(let b=1;b<S.length;b++){let y=S[b-1],B=S[b],L=new pe;for(let[D,O]of Object.entries(F.attributes)){let Y=O.array.slice(y*A*3,(B+1)*A*3);L.setAttribute(D,new Ge(Y,3))}L.setIndex(v.slice(y*T*6,B*T*6).map(D=>D-y*A)),fo(e,m===3?"Tunupa · eroded crater":"Cordillera oriental · serranía Intersalar",L,n)}F.dispose()}g([-12,-.2,-5,.09,0,.18,10,.27,20,.25,30,.36,35,.69,40,1.26,43,.91,47,.83,50,1.08,52,.94,56,.98,59,1.08,62,1.23,65,1.55,67,1.84,69,2.02,70,1.96,71,2.1,73,1.73,75,1.49,77,1.27,79,1.33,82,1.38,85,1.02,87,1.16,90,1.02,92,.96,95,1.09,97,1.16,99,1.04,102,1.23,104,1.08,106,1.14,109,.93,110,.82,113,.78,114,.754,114.65,.738,115,.738,116,.633,117,.53,120,.56,124,.32,128,.22,132,.24,135,.18,139,.09,146,-.13],2630,t?.3:.17,t?7:10,2),g([11,-.13,33,.17,45,.31,50,.48,57,.37,67,.81,73,.59,82,.74,89,.43,94,.31,102,.52,108,.39,116,.17,124,.12,134,-.17],1640,t?.36:.21,t?6:8,4),g([280,-.2,293,.11,299,.09,302,.19,305,.26,306.8,.56,307.3,.61,307.5,.56,307.7,.71,308.15,.65,308.6,.49,310,.29,314,.21,321,.12,334,-.15],2930,t?.22:.13,7,3)}function ko(e,t){let o=new te({vertexColors:!0,roughness:.88});return o.onBeforeCompile=n=>{Object.assign(n.uniforms,{uUyuniFlood:t,uUyuniSun:{value:e.sun},uUyuniRay:e.solarRGB}),n.vertexShader=`
   attribute vec2 crust;
   varying vec3 vSalt;
   varying vec2 vWall;
  `+n.vertexShader.replace("#include <begin_vertex>",`
   #include <begin_vertex>
   vWall=crust;
   vSalt=(modelMatrix*vec4(position,1.)).xyz;`),n.fragmentShader=`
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
`+n.fragmentShader.replace("#include <color_fragment>",`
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
    #include <opaque_fragment>`)},o.customProgramCacheKey=()=>"uyuni-halita-1",o}function Io({low:e,root:t},o,n){let a=[],s=[],p=[],d=new ne(16776695),g=new ne(10329509),u=new ne;for(let f=0;f<De.length;f++){let[T,m,x,A]=De[f],M=f<3||f===7||f===10||f===11||f===12,i=M?e?26:50:e?13:22,v=M?e?10:17:e?6:9,S=a.length/3,F=$(f,37)*nt;for(let y=0;y<=v;y++){let B=y/v;for(let L=0;L<i;L++){let D=L/i*nt,O=D+F,Y=so(-9*(1-le(O-.6))-13*(B-.42)**2),J=.064*j(O*3)+.044*j(5*O+1)+.033*le(11*D+F+B),W=$(y+30*f,L)-.5,E=Ue(j(O*4+.57*j(3*O)+B*.62)),q=(1-rt(E,.04,.48))*rt(B,.04,.24)*(1-rt(B,.59,.91)),K=so(-(((B-.12-.032*j(O*4))/.07)**2)),_=x*(.082+.98*(1-B)**1.18)*(1+J-.2*Y+W*.11-.083*q+.069*K),I=T+_*le(D)+B*.134*le(F),c=m+.92*_*j(D)+B*.137*j(F),U=A*B-.061*(1-B)**7+.036*W+.023*J;a.push(I,U,c),u.copy(g).lerp(d,.26+.73*rt(B,.03,.33)),u.multiplyScalar(.95+W*.175-.24*Y+J*.27-.16*q+.09*K).toArray(s,s.length);let N=S+y*i+L,R=S+y*i+(L+1)%i;y&&p.push(N-i,N,R,N-i,R,R-i),M&&y>0&&$(y-81*f,L)>.76&&n.push([I,U,c,.011+.022*$(L,y)])}}let b=a.length/3;a.push(T+.134*le(F),A+.012,m+.137*j(F)),d.toArray(s,s.length);for(let y=0;y<i;y++)p.push(b,b-i+(y+1)%i,b-i+y);if(M)for(let y=0;y<(e?48:112);y++){let B=nt*$(y+56,f),L=x*(.74+.89*$(f-18,y)**2),D=T+le(B)*L,O=m+j(B)*L;n.push([D,se(D,O)+.006,O,.009+.047*$(y,f+56)**2])}}let l=uo(a,s,p);l.setAttribute("crust",new Ge(new Float32Array(l.attributes.position.count*2),2)),fo(t,"Parvas de Colchani · hand-heaped salt",l,o,!0)}function No({root:e,low:t},o){let n=[];for(let[a,s,p,d]of[[-62,39,36,17],[29,42,24,12],[-48,1,17,13],[22,-16,23,7]]){let g=[];for(let u=0;u<(t?260:680);u++){let l=a+p*(2*$(a,u)-1),f=s+d*(2*$(u,s)-1);if(Ue(se(l,f)-.036)>.004)continue;let T=.015+.042*$(u,9)**2;for(let m=0;m<6;m++){let x=l+.31*($(u,m)-.5),A=f+.19*($(m,u)-.5);g.push([x,se(x,A),A,T*(.42+.65*$(u-m,6))])}}g.length&&n.push(po(e,g))}return n.push(po(e,o)),a=>{for(let s of n){let p=s.boundingSphere.distanceToPoint(a);s.visible=p<(t?12:23)+(s.visible?3:0)}}}function po(e,t){let o=new ze(new be(1,1,1),new te({roughness:.31,metalness:.025}),t.length),n=new qe,a=new ne;for(let s=0;s<t.length;s++){let[p,d,g,u]=t[s],l=$(s,-2),f=$(s,24);n.position.set(p,d,g),n.rotation.set(l-.46,nt*f,.59*j(s*41)),n.scale.set(u*1.52,u*(.75+l),u*(.87+.35*f)),n.updateMatrix(),o.setMatrixAt(s,n.matrix),o.setColorAt(s,a.setRGB(.78+.21*l,.79+.18*f,.8+.17*l))}return o.name="Halita · cubic efflorescence",o.receiveShadow=!0,o.userData.noHorizon=!0,o.computeBoundingSphere(),e.add(o),o}function zo(e){let t,o="염전 산책";function n(a,s){a.clear(),t?.remove(),t=document.createElement("dialog"),t.id="uyuniTrail",t.setAttribute("aria-label","우유니 소금 평원"),t.style.cssText="background:#101e32;color:#fff5de;border:1px solid #d6c7a8;border-radius:18px;width:min(355px,90vw);max-height:83dvh;padding:18px;box-sizing:border-box;overflow:auto;margin:auto",t.innerHTML='<strong style="font-size:18px">우유니 소금 평원</strong><p style="font-size:13px;color:#c6d8d4;line-height:1.55">소금꽃 사이를 지나 남쪽 소금섬까지 걸어 보세요.<br>목적지를 고르면 출발해요. 직접 움직이면 멈춰요.</p>';for(let p of[-2,8,9,11,10,3,2,4,5,7,1,6,0,-1]){let d=document.createElement("button"),g=Ze[p];if(d.style.cssText="color:inherit;background:#ffffff0c;border:1px solid #ffffff24;display:flex;align-items:center;justify-content:space-between;width:100%;border-radius:10px;min-height:42px;font-size:14px;padding:7px 12px;margin-top:5px",g){d.dataset.stop=p,d.textContent=g.title,p>=8&&(d.style.background="#275359");let u=document.createElement("span");u.style.color="#ffd396";let l=xt(s,g).reduce((f,T,m,x)=>f+io(T.x-(x[m-1]||s).x,T.z-(x[m-1]||s).z),0);u.textContent=l<.15?"현재 위치":`${Math.round(l)} m`,d.append(u)}else if(p===-2){let u=()=>{d.textContent="얕은 물 · "+(e.on?"켜짐":"꺼짐"),d.setAttribute("aria-pressed",String(e.on))};u(),d.onclick=()=>{e.change(!e.on),u()},t.append(d);continue}else d.textContent="닫기";d.onclick=()=>{t.close(),g&&a.walk(g)},t.append(d)}document.body.append(t),t.showModal()}return{label:o,route:xt,open:n,outlook:a=>Ze.find((s,p)=>p!==3&&io(a.x-s.x,a.z-s.z)<1.3),dispose(){t?.remove()}}}function xo(e){let t=new ye(1),o=[],n=Xt(e,t),a=oo(e,se);Uo(e,se(0,0)+1.65),Yt(e),Io(e,ko(e.light,t),o);let s=No(e,o),p=ro(e,n.depthMap,t),d=zo(p.option),g=e.scene.children.find(T=>T.isDirectionalLight&&T.castShadow),u=g?.target.position.clone(),l=new Ae;function f(T,m){g&&(l.set(T,0,m).sub(g.target.position),l.lengthSq()!==0&&(g.target.position.add(l),g.position.add(l),e.renderer.shadowMap.needsUpdate=!0))}return{height:se,nav:Wt,trail:d,photo:Ze[2],tick(T){let m=e.camera.position;f(12*Math.round(m.x/12),12*Math.round(m.z/12)),n.tick(e.camera),a.tick(e.camera),s(m),p.tick(T)},dispose(){u&&f(u.x,u.z),d.dispose(),p.dispose()}}}worldResult=xo(worldContext);worldResult.schedule={dawn:1798795637561,rise:1798797077561,contact:1798797319124,full:1798797508542,end:1798797902463};
return worldResult}
