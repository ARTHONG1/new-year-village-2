/*gornergrat*/export function build(worldContext){let worldResult;
var bo=Object.defineProperty;var To=(e,o,t)=>o in e?bo(e,o,{enumerable:!0,configurable:!0,writable:!0,value:t}):e[o]=t;var Ne=(e,o,t)=>To(e,typeof o!="symbol"?o+"":o,t);var Ft=k("BoxGeometry");var ge=k("BufferAttribute"),Z=k("BufferGeometry");var V=k("Color");var it=k("CylinderGeometry");var _t=k("DataTexture");var j=k("DoubleSide");var Q=k("Float32BufferAttribute"),At=k("FloatType");var Bt=k("IcosahedronGeometry");var Gt=k("InstancedMesh");var wt=k("MathUtils");var Y=k("Mesh"),Rt=k("MeshBasicMaterial");var Lt=k("MeshLambertMaterial");var J=k("MeshStandardMaterial");var Pt=k("Object3D");var Dt=k("Quaternion");var Et=k("RedFormat");var ve=k("ShaderMaterial");var kt=k("SphereGeometry");var Fe=k("UniformsLib"),_e=k("UniformsUtils");var pt=k("Vector2"),ee=k("Vector3");function k(e){return worldContext.T[e]}var pe=Math.PI/180,{lerp:U,smoothstep:O}=wt,{sin:lt,cos:Co,floor:It,abs:$o}=Math,je=(e,o)=>{let t=Math.imul(e,1597334677)^Math.imul(o,3812015801);return t=Math.imul(t^t>>>15,2246822519),((t^t>>>13)>>>0)/2147483648-1};function w(e,o){let t=It(e),n=It(o),r=e-t,i=o-n;return r*=r*(3-2*r),i*=i*(3-2*i),U(U(je(t,n),je(t+1,n),r),U(je(t,n+1),je(t+1,n+1),r),i)}function ye(e,o,t){return[o*lt(e*pe),1.65+o*Math.tan(t*pe),-o*Co(e*pe)]}function Ke(e,o,t,n,r,i,c="field"){let s=(n+1)*(r+1),p=new Float32Array(3*s),m=new Float32Array(3*s),d=new(s>65535?Uint32Array:Uint16Array)(6*n*r);for(let f=0,v=0,T=0;f<=r;f++)for(let x=0;x<=n;x++,v++){let h=i(x/n,f/r,x,f);for(let u=0;u<3;u++)p[v*3+u]=h[u],m[v*3+u]=h[u+3];if(x===n||f===r)continue;let a=v+n+1;d[T++]=v,d[T++]=a,d[T++]=v+1,d[T++]=v+1,d[T++]=a,d[T++]=a+1}let l=new Z;l.setAttribute("position",new ge(p,3)),l.setAttribute(c,new ge(m,3)),l.setIndex(new ge(d,1)),l.computeVertexNormals();let g=new Y(l,t);return g.name=o,e.add(g),g}function Xe(e,o,t,n,[r,i,c],s){let p=[];for(let m=1;m<n.length;m++){let[d,l,g]=n[m-1],[f,v,T]=n[m],x=Math.ceil((f-d)*r);for(let h=0;h<x;h++){let a=h/x,u=U(d,f,a),y=lt(Math.PI*a)*c*(w(u*1.7,8)+.49*w(u*5.9,3)+.24*w(u*11,6));p.push([u,U(l,v,a)+y,U(g,T,a)])}}return p.push(n[n.length-1]),Ke(e.root,o,t,p.length-1,i+2,(m,d,l,g)=>{let[f,v,T]=p[l],x=Math.max(0,(g-2)/i),[h,a,u,y,C,B=0]=s(f,v,T,x);return g<2&&(h+=(2-g)*T*.13,a-=g?5:30),[...ye(f+B,h,a),u,y,C]})}var Be=`
  float grain(vec2 p){
    vec3 q = fract(p.xyx * vec3(.1031,.1030,.0973));
    q += dot(q, q.yzx+33.33);
    return fract((q.x+q.y)*q.z);
  }
  float vein(vec2 p){
    vec2 i=floor(p), u=fract(p); u=u*u*(3.-2.*u);
    return mix(mix(grain(i),grain(i+vec2(1.,0.)),u.x),
               mix(grain(i+vec2(0.,1.)),grain(i+1.),u.x),u.y);
  }
`,Nt=e=>({..._e.clone(Fe.fog),solarDir:{value:e.sun},solarTint:e.solarRGB,freeTime:e.clock}),Ut=`
  #include <fog_pars_vertex>
  attribute vec3 field;
  varying vec3 vField, vP, vN;
  void main(){
    vField=field; vP=position; vN=normal;
    vec4 mvPosition=modelViewMatrix * vec4(position,1.);
    gl_Position=projectionMatrix * mvPosition;
    #include <fog_vertex>
  }
`,zt=`
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    #include <fog_fragment>
  }
`;function qt(e,o,t){return new ve({name:"Wind slab · blue ice · exposed ribs",side:j,fog:!0,uniforms:{...Nt(e),bed:{value:new V(o)},blue:{value:new V(t)}},vertexShader:Ut,fragmentShader:`
      #include <fog_pars_fragment>
      uniform vec3 solarDir, solarTint, bed, blue;
      varying vec3 vField, vP, vN;
      ${Be}
      void main(){
        vec3 n = normalize(vN + vec3(0.,.00001,0.));
        vec3 face = normalize(cross(dFdx(vP),dFdy(vP)));
        if(dot(n,face)<0.) n=-n;
        n=normalize(mix(n,face,.32));
        float level=clamp(vField.y,0.,1.);
        vec2 p=vec2(vP.x*.83+vP.z*.62+vP.y*.18, vP.y+.23*vP.z-.16*vP.x);
        float veinA=vein(p*vec2(.046,.021));
        float fracture=vein(p*vec2(.17,.055)+veinA*2.9);
        float grit=vein(p*vec2(.51,.63)+fracture*1.8);
        float shale=vein(p*vec2(.06,.51)+veinA*3.8);
        float trap=veinA*.41+fracture*.36+grit*.23-.5;
        float cover = n.y + vField.x + trap*.74 + .19*(shale-.5);
        float snow = smoothstep(.61,.79,cover);
        float ice = smoothstep(.55,1.,vField.x) * (.38+.56*fracture);
        vec3 stone = bed * (.51+.69*shale+.7*trap) * mix(.59,1.27,level);
        vec3 white = mix(vec3(.86,.924,.975),vec3(.32,.66,.77),ice);
        vec3 base=mix(stone,white*(.89+.19*grit),snow);
        float h=solarDir.y;
        float day=smoothstep(-.162,.054,h), high=smoothstep(.04,.41,h);
        float clearance = vField.z + .36*trap;
        float open = smoothstep(clearance-.35,clearance+.48,h*57.296);
        float dawn = (1.-smoothstep(.014,.154,h));
        vec3 sky = blue*(.073+.39*day+.21*high)*(.49+.45*max(0.,n.y)+.20*level);
        float mu=dot(n,solarDir)+.12*trap;
        float light = clamp(mu,0.,1.);
        vec3 rose=mix(solarTint,vec3(1.,.224,.182),.73*dawn);
        float direct = open*(.79+.82*day+.54*high)*light;
        float rim = pow(1.-clamp(dot(n,normalize(cameraPosition-vP)),0.,1.),3.);
        // Low-angle light diffusing through the crest, even on blue ice.
        float wrap = dawn*smoothstep(-.34,.41,mu)*smoothstep(.59,.98,level);
        vec3 sum = base * (sky * (1.-.21*open*wrap) + rose*direct);
        sum += (.15*rim+.034+.42*wrap)*level*snow*open*rose;
        gl_FragColor=vec4(sum,1.);
        ${zt}`})}function Ot(e,o,t=!0,n={}){let r=new Map,i=new Pt,c=new ee(0,1,0);function s(d,l,g,f,v,T,x,h,a=0,u=0,y=0){i.position.set(l,g,f),i.scale.set(v,T,x),a?.isQuaternion?i.quaternion.copy(a):i.rotation.set(y,a,u,"YXZ"),i.updateMatrix(),r.has(d)||r.set(d,[]),r.get(d).push([i.matrix.clone(),new V(h)])}function p(d,l,g,f){let v=new ee(l[0]-d[0],l[1]-d[1],l[2]-d[2]),T=v.length();T&&s("rod",(d[0]+l[0])/2,(d[1]+l[1])/2,(d[2]+l[2])/2,g,T,g,f,new Dt().setFromUnitVectors(c,v.normalize()))}function m(){let d=new J({roughness:.79,...n});for(let[l,g]of r){let f=l==="rod"?new it(1,1,1,e.low?4:6,1,!0):l==="round"?new it(1,1,1,e.low?12:24):l==="leaf"?new Bt(1,0):l==="dome"?new kt(1,e.low?16:32,e.low?7:12,0,Math.PI*2,0,Math.PI/2):new Ft,v=new Gt(f,d,g.length);v.name=o+" · "+l,g.forEach(([T,x],h)=>{v.setMatrixAt(h,T),v.setColorAt(h,x)}),v.castShadow=t,v.receiveShadow=t,e.root.add(v)}return r.clear(),d}return{put:s,rod:p,finish:m,box:(...d)=>s("box",...d)}}function Vt(e,o,t){let n=new ve({uniforms:Nt(e.light),side:j,depthWrite:!1,transparent:!0,forceSinglePass:!0,fog:!0,vertexShader:Ut,fragmentShader:`
      #include <fog_pars_fragment>
      uniform float freeTime;
      uniform vec3 solarDir,solarTint;
      varying vec3 vField;
      ${Be}
      void main(){
        float t=freeTime*.27, x=vField.x, y=vField.y;
        vec2 f=vec2(5.1*x-t,1.53*y+vField.z);
        float billow=vein(f)+.43*vein(f*3.7+vec2(t,-t*.37));
        float center=abs(y+.48*(billow-.58));
        float a = smoothstep(.0,.08,x)*(1.-smoothstep(.15,1.,x))*(1.-smoothstep(.07,.78,center));
        float day=smoothstep(-.14,.045,solarDir.y);
        vec3 c=mix(vec3(.085,.136,.241),vec3(.65,.8,1.)+solarTint*.47,day);
        gl_FragColor=vec4(c,.48*a*smoothstep(.26,1.06,billow));
        ${zt}`});t.forEach(([r,i,c,s,p,m,d],l)=>{let g=Ke(e.root,o,n,10,2,(f,v)=>[r+s*f,i+p*f+d*(v*2-1)*(.28+.72*f)+lt(f*7+l)*d*.11,c+m*f,f,2*v-1,9*l+.4]);g.userData.noHorizon=!0})}var{abs:ae,cos:$e,sin:Ue,hypot:Wt,PI:Mo,min:So,max:jt}=Math,be=-170,Te=170,Ze=e=>e<0?0:e>1?1:e*e*(3-2*e),Ge=(e,o,t)=>ae(e-o)>=t?0:.5+.5*$e((e-o)*Mo/t);function z(e){return Ze((ae(e)-8)/40)*(e<0?5+4*Ue(e*.078)+3*$e(.13*e):-11+7*$e(.058*e)+3*Ue(.15*e))}function H(e){return 4.35+9.5*(1-Ze((ae(e)-12)/22))+4.9*Ge(e,-162,18)+4.5*Ge(e,-111,16)+3.8*Ge(e,-65,14)+4.5*Ge(e,69,16)+4*Ge(e,113,13)+5*Ge(e,164,17)}function le(e,o){let t=ae(e),n=e<0?-26:-12,r=o-z(e);return-.036+n*Ze((t-17)/160)+1.6*Ue(.063*e)*Ze((t-23)/56)-32e-5*r*r+.018*Ue(e*.43)*$e(o*.81)+.009*Ue(o*.93)}function Kt(e,o){return Number.isFinite(e)&&Number.isFinite(o)&&e>=be&&e<=Te&&ae(o-z(e))<=H(e)+1e-7}var Ht=e=>jt(be,So(Te,e));function Fo(e,o,t){let n=jt(1,Math.ceil(Wt(o,t)/.16));o/=n,t/=n;for(let r=0;r<n;r++){let i=Ht(e.x+o),c=e.z+t,s=c-z(i);if(ae(s)>H(i)){let p=Math.sign(s),m=l=>z(l)+p*H(l),d=(m(e.x+.05)-m(e.x-.05))*10;i=Ht(e.x+(o+d*(c-m(e.x)))/(1+d*d)),c=m(i)}e.x=i,e.z=c}}function Xt(e,o,t,n){let r=Math.ceil(Wt(t,n)/.14);for(let i=1;i<=r;i++)if(!Kt(e+t*i/r,o+n*i/r))return(i-1)/r;return 1}var $t={valid:Kt,move:Fo,sight:Xt},Qe=[[-162,"서릉 끝 · 마터호른",265.6,5,21],[-111,"고르너 빙하 합류부",165,-8,35],[-6,"서쪽 · 마터호른 첫빛",265.66,4,16],[0,"동남쪽 · 몬테로사 일출",134,7,21],[69,"동릉 눈길",90,1,46],[164,"몬테로사 전망대",132,6,26],[113,"브라이트호른 설벽",213,0,32],[-65,"쿨름 천문대",357,10,48]].map(([e,o,t,n,r])=>({x:e,z:e===-6?8:z(e)+(e===-111||e===113?H(e)-.55:e===-65?5:0),title:o,az:t,pitch:n,fov:r}));function ut(e,o){let t=[],n=Math.sign(o.x-e.x),r=i=>t.push({x:i,z:z(i)});if(ae(o.x-e.x)>1||Xt(e.x,e.z,o.x-e.x,o.z-e.z)<1){ae(e.z-z(e.x))>1.5&&r(e.x);for(let i=e.x+1.5*n;n&&n*(o.x-i)>0;i+=1.5*n)r(i);ae(o.z-z(o.x))>1.5&&r(o.x)}return t.push(o),t}var{abs:xt,min:Re,max:ue,sin:_o,exp:Ao,hypot:Zt}=Math,[mt,te,dt]=ye(265.66,2300,7.98),we=e=>Ao(-e*e);function Ye(e,o=124){let t=O(-Math.cos(o*Math.PI/180),-.45,.47);return U(U(-.24,.4,t),U(4.11,5.6,t),ue(0,1-e/te))}var Je=[[9,4,10,8,-4,-14,-3,-19,11],[17,7,17,14,-7,-20,-8,-26,19],[31,14,25,23,-13,-24,-21,-35,26],[53,18,35,38,-27,-31,-39,-52,36],[67,21,41,54,-32,-45,-46,-74,46],[79,26,49,57,-34,-46,-51,-90,57],[102,36,60,77,-45,-54,-67,-116,82],[130,47,75,102,-58,-65,-85,-147,98],[146,51,81,115,-63,-78,-99,-159,113],[158,55,91,128,-77,-96,-122,-191,128],[164,62,99,149,-83,-119,-143,-199,127],[176,66,104,163,-85,-133,-150,-211,137],[202,88,124,193,-100,-160,-182,-245,163],[227,112,142,219,-112,-181,-212,-304,194],[252,131,155,243,-128,-229,-234,-376,212],[278,169,182,320,-144,-241,-265,-444,248],[320,221,207,416,-170,-263,-318,-521,280],[389,314,296,524,-201,-306,-379,-617,355],[512,438,441,649,-270,-399,-498,-720,505],[795,580,660,770,-420,-548,-690,-844,758]];function Bo(e){let o=e?[76,38,18,18]:[128,64,32,32],t=o.reduce((l,g)=>l+g),n=e?104:163,r=t*(n+1),i=r+5,c=new Float32Array(i*3),s=new Float32Array(i*3),p=[];function m(l,g,f,v,T,x,h){c[l*3]=mt+g,c[l*3+1]=f,c[l*3+2]=dt+v,s[l*3]=T,s[l*3+1]=x,s[l*3+2]=h}for(let l=0;l<=n;++l){let g=l/n,f=9+268*g+518*g**10,v=0;for(;v<Je.length-2&&Je[v+1][0]<f;)++v;let T=Je[v],x=Je[v+1],h=(f-T[0])/(x[0]-T[0]),a=T.map((b,F)=>U(b,x[F],h)),u=te-f,y=O(f,4,108),C=O(f,190,347),B=Re(.11*f,3+.058*f),M=0;for(let b=0;b<4;++b){let F=1+b*2,S=1+(b+1)%4*2;for(let G=0;G<o[b];++G,++M){let A=G/o[b],_=U(a[F],a[S],A),L=U(a[F+1],a[S+1],A),E=Zt(_,L),D=_o(Math.PI*A),P=w(.039*_+.016*u,.046*L),N=A*8+.23*P+.0035*u+13*b,X=xt(w(N,.009*u)+.29*w(2.7*N,.026*u)),q=we(X*5.3),ne=xt(w(N*2.14,.018*u+4)),$=w(_*.105-L*.091,u*.21),I=u+.168*L-.08*_+2.8*P+1.1*$,W=we((I-236)/5)+we((I-145)/7)+.63*we((I-102)/4),ce=w((_-L)*.041,I*.127),ze=we(Zt(_-a[3],L-a[4])/(3+.033*f)),Ee=b===1?we((A-.115)*12):0,Me=D*q,ct=Go(.68*Me+.22*D*(1-ne)+.18*ue(0,-ce)),qe=D*(.75*X+.4*ne-.65-.68*q-.35*Ee),Oe=.31*P+.2*$+.21*ce+.3*W,Ve=1+B*(qe+Oe+.33*ze)*(1-.34*C)/E,ke=.46*W+.32*Me+.23*Ee+.2*ze+.14*ce+.32*C+.31*(1-y),Se=.67*Me+.25*Ee+C*(.42+.27*P)+.23*W,Ie=l*t+M,ie=l*t+(M+1)%t;m(Ie,_*Ve,u,L*Ve,ke,Se,ct),l<n&&p.push(Ie,Ie+t,ie,ie,Ie+t,ie+t)}}}m(r,0,te,0,.94,0,0),m(r+1,-3,te-1.2,2,.8,0,0),m(r+2,-7,te-4,4,.64,.28,.2),m(r+3,-11,te-1.6,6,.79,0,0),m(r+4,-14,te-.52,8,.9,0,0);for(let l of[-1,1]){let g=l<0?o[0]+o[3]:o[1]+o[2],f=0;for(let v=0;v<g;v++){let T=(o[0]+t+l*v)%t,x=(T+l+t)%t;l>0?p.push(r+f,T,x):p.push(r+f,x,T),Math.round(4*(v+1)/g)>f&&(l>0?p.push(r+f,x,r+f+1):p.push(r+f,r+f+1,x),++f)}}let d=new Z;return d.setAttribute("position",new ge(c,3)),d.setAttribute("field",new ge(s,3)),d.setIndex(p),d.computeVertexNormals(),d}var Go=e=>Re(1,ue(0,e)),ft=512;function wo(e,o){let t=o?256:512,n=t/(2*ft),r=t/2,i=new Float32Array(t*t).fill(-1e3),c=e.attributes.position,s=e.index.array;for(let m=0;m<s.length;m+=3){let d=s[m],l=s[m+1],g=s[m+2],f=(c.getX(d)-mt)*n+r-.5,v=(c.getZ(d)-dt)*n+r-.5,T=(c.getX(l)-c.getX(d))*n,x=(c.getZ(l)-c.getZ(d))*n,h=(c.getX(g)-c.getX(d))*n,a=(c.getZ(g)-c.getZ(d))*n,u=T*a-x*h;if(xt(u)<1e-7)continue;let y=ue(0,Math.ceil(f+Re(0,T,h))),C=Re(t-1,f+ue(0,T,h)),B=ue(0,Math.ceil(v+Re(0,x,a))),M=Re(t-1,v+ue(0,x,a));for(let b=B;b<=M;b++)for(let F=y;F<=C;F++){let S=((F-f)*a-(b-v)*h)/u,G=((b-v)*T-(F-f)*x)/u;if(S<0||G<0||S+G>1)continue;let A=b*t+F;i[A]=ue(i[A],c.getY(d)*(1-S-G)+c.getY(l)*S+c.getY(g)*G)}}let p=new _t(i,t,t,Et,At);return p.needsUpdate=!0,p}function Ro(e,o,t){return new ve({name:"Cervin · first light on Dent Blanche gneiss",fog:!0,side:j,uniforms:{..._e.clone(Fe.fog),sunDir:{value:e.sun},beam:e.solarRGB??{value:new V(1,.91,.82)},onset:{value:new pt(Ye(te,55),Ye(te))},foot:{value:new pt(Ye(0,55),Ye(0))},center:{value:new ee(mt,te,dt)},surface:{value:wo(o,t)}},vertexShader:`
      #include <fog_pars_vertex>
      attribute vec3 field;
      uniform vec3 center;
      varying vec3 P, N, F;
      void main(){
        P=vec3(position.x-center.x,position.y,position.z-center.z);
        N=normal; F=field;
        vec4 mvPosition=modelViewMatrix*vec4(position,1.);
        gl_Position=projectionMatrix*mvPosition;
        #include <fog_vertex>
      }`,fragmentShader:`
      #include <fog_pars_fragment>
      uniform vec3 sunDir, beam, center;
      uniform vec2 onset, foot;
      uniform highp sampler2D surface;
      varying vec3 P, N, F;
      ${Be}
      float visibility(vec3 L){
        float d=${t?"7.":"4."}, shade=0.;
        for(int i=0; i<${t?11:16}; i++){
          vec3 q=P+L*d;
          if(max(abs(q.x),abs(q.z))>${ft}. || q.y>center.y)break;
          float wall=textureLod(surface,.5+q.xz/${2*ft}.,0.).r-q.y;
          shade=max(shade,smoothstep(${t?"2.,7.":"1.,4."}+.012*d,wall));
          d*=${t?"1.47":"1.34"};
        }
        return 1.-shade;
      }
      void main(){
        vec3 face=normalize(cross(dFdx(P),dFdy(P)));
        vec3 normal0=normalize(N+vec3(0.,1.e-6,0.));
        vec3 n=normalize(mix(face,faceforward(normal0,-face,normal0),.58));
        vec3 L=sunDir;
        float h=degrees(asin(clamp(L.y,-1.,1.)));
        float winter=smoothstep(-.45,.47,L.z/max(.001,length(L.xz)));
        float drop=max(0.,1.-P.y/center.y);
        vec2 threshold=mix(onset,foot,drop);
        float limit=mix(threshold.x,threshold.y,winter);
        float litFraction=smoothstep(0.,.42,h-limit);
        float noon=smoothstep(5.,25.,h), sky=smoothstep(-11.,2.,h);

        // Fracture seams dislocate dipping mica/quartz bands. Filter small
        // laminae out before a pixel footprint spans several beds.
        vec2 wall=vec2(.54*P.x-P.z,P.y);
        float scale=length(fwidth(wall));
        float fine=1.-smoothstep(1.8,6.,scale);
        float fault=vein(wall*vec2(.064,.026));
        float slip=smoothstep(.44,.58,fault);
        float bed=P.y+.168*P.z-.08*P.x+4.*slip+2.*vein(wall*.11);
        float band=vein(vec2(wall.x*.044,bed*.26));
        float crack=abs(vein(vec2(wall.x*.20+bed*.043,bed*.059))-.53);
        float grit=mix(.5,vein(wall*.54),fine);
        float joint=(1.-smoothstep(.014,.1,crack))*(.38+.62*fine);
        float cavity=clamp(F.z+.27*joint,0.,1.);
        float drift=vein(vec2(wall.x*.083+.023*P.y,P.y*.029));
        float catchment=F.x+.65*n.y+.31*(drift-.5)+.29*(band-.5)+.28*(grit-.5)-.18*joint;
        float snow=smoothstep(.47,.78,catchment);
        float ice=smoothstep(.32,.69,F.y+.19*drift+.11*(1.-band));
        vec3 stone=mix(vec3(.084,.075,.086),vec3(.34,.288,.26),band);
        stone*= (.67+.62*grit)*(1.-.48*joint);
        vec3 firn=mix(vec3(.83,.89,.98),vec3(.18,.49,.68),ice);
        vec3 albedo=mix(stone,firn*(.88+.21*grit),max(snow,.93*ice));

        float mu=max(0.,dot(n,L));
        float sunlight=litFraction*mu;
        if(sunlight>0.)sunlight*=visibility(L);
        vec3 skyColor=mix(vec3(.012,.023,.055),vec3(.121,.209,.414),sky);
        skyColor+=noon*vec3(.104,.132,.142);
        vec3 ambient=skyColor*(.52+.47*max(n.y,0.)+.13*(1.-drop))*(1.-.63*cavity);
        vec3 gold=mix(vec3(1.,.155,.093),vec3(1.,.49,.23),smoothstep(.4,6.,h));
        vec3 tint=mix(gold,mix(beam,vec3(1.,.975,.92),.58),smoothstep(4.,15.,h));
        float scatter=pow(1.-clamp(dot(n,normalize(cameraPosition-center*vec3(1.,0.,1.)-P)),0.,1.),3.);
        vec3 direct=tint*sunlight*(1.44+.55*noon+.39*scatter*snow)*(1.-.32*cavity);
        gl_FragColor=vec4(albedo*(ambient+direct),1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        #include <fog_fragment>
      }`})}function Qt({root:e,light:o,low:t}){let n=Bo(t),r=new Y(n,Ro(o,n,t));r.name="Matterhorn · east wall & Hörnligrat",e.add(r)}var{abs:Yt,cos:ht,sin:et,exp:Lo,floor:Jt,min:gt,max:eo}=Math,xe=e=>Lo(-e*e),tt=5/8,to=[[397,-55,452,139,-78],[210,-63,422,127,-83],[18,-68,405,115,-88],[-263,-78,391,98,-82],[-540,-101,337,62,-67],[-763,-128,224,31,-57],[-942,-169,135,3,-54]];function oo(e,o,t){for(let[n,r,i,c,s]of to.slice(0,2)){let p=(o+t-1)*c;e.push([n+p*ht(s*pe),r,i+p*et(s*pe),c*(t-o),s])}return e}var Po=oo([[1039,96,1125,102,-18],[890,33,933,114,-32],[744,-9,704,109,-47],[580,-39,565,99,-66]],0,tt),Do=oo([[1335,34,521,100,-66],[966,15,395,95,-77],[711,-29,377,83,-89],[536,-47,380,66,-92]],tt,1);function Eo(e,o){let t=gt(Jt(o),e.length-2),n=o-t,r=e[eo(0,t-1)],i=e[t],c=e[t+1],s=e[gt(e.length-1,t+2)];return i.map((p,m)=>U(p,c[m],n*n*(3-2*n))+.5*n*(1-n)*((1-n)*(c[m]-r[m])-n*(s[m]-p)))}function ko(e){let o=[],t=[],n=[],r=[],i=e?32:48,c=tt*i,s=1994431281,p=()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296,m=[],d=[];function l(h,a,u,y,C,B,M,b,F,S=0){return t.push(y,C,B,M),n.push(b,F,S),o.push(h,a,u)/3-1}function g(h,a,u,y,C,B,M){let b=C<0,F=a!==0,S=[];for(let G=0;G<=y;G++){let A=[],_=U(C,B,G/y),L=1-O(_,-1.12,0),E=O(_,4,6);for(let D=a;D<=u;D++){if(M&&!G){A[D]=M[D];continue}let P=D/i,N=2*(D-a)/(u-a)-1,X=b&&(F?N<0:N>0)?L:1,q=Yt(N)*X,ne=O(q,.77,1),$=.082*(1-N*N)+.044*w(P*5,_*2)+.018*w(P*19,_*3),I=_+$*gt(1,Yt(_)*2,_+4,6-_),[W,ce,ze,Ee,Me]=Eo(h,I-C),ct=.052*w(I*1.65,P*3)+.024*w(I*5,P*7),qe=O(q,.91,1),Oe=Ee*(N+ct*(b?L:O(I,0,.8)))+qe*Math.sign(N)*(38+21*w(I*2,5)+9*w(I*8,3))*(1-E),Tt=W+Oe*ht(Me*pe),Ve=ze+Oe*et(Me*pe),ke=P+.022*et(3*I+P*4)+.017*w(P*5,I*2)+.006*w(P*17,I*6),Se=eo(xe((ke-tt)/.038),.66*xe((ke-.225)/.019),.45*xe((ke-.816)/.024),.78*ne),ie=(.24+.7*xe((_+2.2)/1.1)+.59*xe((_-.56)/.6)+.51*xe((_-2.62)/.45))*(.68+.45*w(P*7,_*3)+.21*w(P*16,_*6))*(1-.72*Se)*(1-ne),Ct=_*6+.42*w(_*3,F?71:19)+.13*w(P*6,_*4),Mt=Ct-Math.round(Ct),He=ie*xe(Mt/.142),St=ie*xe((Mt-.217)/.16),go=4.7*w(P*4,I*2)+2.1*w(P*14,I*4)+1.1*w(P*36,I*15),vo=O(q,.62,.83)*(1-O(q,.84,.97)),yo=ce+go+3.3*Se+5*St-13*He+2.4*vo-8*q*q-ne*(10+6*w(I*4,P*2))-qe*(124+32*w(I*3,P*4))-48*E,We=A[D]=l(Tt,yo,Ve,P,_,ie,He,Se,ne);q<.83&&_<4.65&&_>-3.75&&(Se>.39&&He<.12?d.push(We):ie>.31&&He<.2&&St>.07&&m.push(We)),G&&D>a&&r.push(S[D-1],S[D],We,S[D-1],We,A[D-1])}S=A}return S}let f=g(Po,0,c,e?84:152,-4,0),v=g(Do,c,i,e?84:152,-4,0);for(let h=0;h<r.length;h++)r[h]===v[c]&&(r[h]=f[c]);g(to,0,i,e?102:180,0,6,f.concat(v.slice(c+1)));function T(h,a,u){for(let y=0;y<a&&h.length;y++){let C=Jt(p()*h.length),B=h[C],M=B*3,b=B*4;h[C]=h[h.length-1],h.pop();let F=o[M],S=o[M+1],G=o[M+2],A=(u?1:2.3)+(u?3.6:4.1)*p()**2,_=A*(u?.35+.67*p():.85+1.54*p()),L=A*(p()-.5),E=p()-.5,D=p()*6.283,P=o.length/3;for(let N=0;N<5;N++){let X=D+1.25664*(N+.42*p()),q=A*ht(X),ne=A*et(X)*(.58+.54*p());for(let W=0;W<=1;W++){let ce=W?.54+.4*p():1.25;l(F+ce*q+W*L,S+(W?_+E*q:-A-4),G+ce*ne,t[b],t[b+1],t[b+2],0,u?1:0,0,(u?-1:1)*(W?1:.1))}let $=P+2*N,I=P+2*((N+1)%5);r.push($,$+1,I,I,$+1,I+1),N>1&&r.push(P+1,$+1,$-1)}}}T(m,e?216:510,!1),T(d,e?134:435,!0);let x=new Z;return x.setAttribute("position",new Q(o,3)),x.setAttribute("flow",new Q(t,4)),x.setAttribute("deposit",new Q(n,3)),x.setIndex(r),x.computeVertexNormals(),x}function ro({root:e,low:o,light:t}){let n=new ve({name:"Pennine firn · fractured ice and supraglacial till",side:j,fog:!0,uniforms:{..._e.clone(Fe.fog),sun:{value:t.sun},beam:t.solarRGB},vertexShader:`
      #include <fog_pars_vertex>
      attribute vec4 flow;
      attribute vec3 deposit;
      varying vec4 stream;
      varying vec3 P,N,bed;
      void main(){
        P=position; N=normal; stream=flow; bed=deposit;
        vec4 mvPosition=modelViewMatrix*vec4(P,1.);
        gl_Position=projectionMatrix*mvPosition;
        #include <fog_vertex>
      }`,fragmentShader:`
      #include <fog_pars_fragment>
      uniform vec3 sun,beam;
      varying vec4 stream;
      varying vec3 P,N,bed;
      ${Be}
      void main(){
        vec3 face=normalize(cross(dFdx(P),dFdy(P)));
        float block=step(.05,abs(bed.z));
        vec3 n=normalize(mix(gl_FrontFacing?N:-N,face,.36+.64*block));
        vec2 f=stream.xy;
        vec2 p=P.xz+P.y*vec2(.31,.57);
        float drift=vein(f*vec2(13.,2.7));
        float chip=vein(p*.185+drift*3.);
        float grit=vein(p*.54+chip*2.);
        float streak=vein(vec2(f.x*131.+drift*4.,f.y*5.7)+chip*.6);
        float gravel=bed.x+.56*(streak-.5)+.49*(grit-.5)+.26*(chip-.5);
        float moraine=mix(max(bed.y,smoothstep(.31,.68,gravel)),step(bed.z,0.),block);
        // Smaller tensile cracks thread the sculpted icefalls. Filter the
        // dark cores at grazing angles; leave a bright lip on one side.
        float phase=f.y*11.7+.68*drift+.26*chip+.084*grit;
        float aa=clamp(.42*fwidth(phase),.012,.31);
        float split=fract(phase)-.5;
        float stress=stream.z*(1.-block)*(1.-smoothstep(.14,.32,aa));
        float cut=stress*(1.-smoothstep(.018,.065+aa,abs(split)));
        float lip=stress*(1.-smoothstep(.035,.096+aa,abs(split-.138)));
        float hollow=clamp(stream.w*1.6+cut+.56*bed.y,0.,1.);
        float cap=smoothstep(.68,.98,bed.z);
        float snow=smoothstep(.44,1.,n.y+.54*(drift-.5)+.42*(chip-.5)
          +.27*(streak-.5)-.39*stream.z-.7*hollow+.36*cap+.52*lip);
        vec3 firn=mix(vec3(.21,.55,.72),vec3(.89,.94,.99),snow);
        firn=mix(firn,vec3(.034,.18,.33),hollow);
        vec3 rock=mix(vec3(.071,.069,.086),vec3(.36,.316,.292),.58*grit+.42*chip);
        vec3 base=mix(firn,rock,moraine)*(.84+.29*grit+.19*lip);

        // The high cirques catch direct light before the tongue. Project
        // broken ridge shadows across the valley as the sun changes bearing.
        float h=sun.y, day=smoothstep(-.162,.054,h), noon=smoothstep(.04,.41,h);
        vec2 shadow=vec2(dot(P.xz,vec2(-sun.z,sun.x)),dot(P.xz,sun.xz));
        float ribs=vein(shadow*vec2(.009,.0016))+.34*vein(shadow*vec2(.032,.006));
        float ridge=.146+.14*(ribs-.6)-.00062*P.y+.028*bed.y+.012*(chip-.5);
        float lit=smoothstep(ridge-.014,ridge+.012,h)*smoothstep(0.,.023,h)*(1.-.83*hollow);
        float ao=(1.-.51*hollow)*(.76+.21*drift+.14*chip-.23*bed.y);
        vec3 sky=vec3(.40,.62,.98)*(.073+.40*day+.22*noon)*ao*(.56+.46*max(n.y,0.));
        float mu=max(0.,dot(n,sun)+.14*(grit-.5));
        vec3 direct=mix(vec3(1.,.35,.24),beam,smoothstep(.025,.175,h))*lit;
        vec3 view=normalize(cameraPosition-P);
        float glint=max(0.,dot(n,normalize(sun+view)));
        float flash=pow(glint,87.)+.78*smoothstep(.91,.995,grit)*(.21+cap+lip);
        vec3 color=base*(sky+direct*(.085+mu*(1.52+.52*noon)));
        color+=direct*(1.-moraine)*(1.-hollow)*(.82*flash+.12*cap);
        gl_FragColor=vec4(color,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        #include <fog_fragment>
      }`}),r=new Y(ko(o),n);r.name="Grenzgletscher · Gorner confluence · Gornergletscher",e.add(r)}var{sin:Ce,cos:de,PI:re}=Math,se=15857151,oe=4277331,fe=3618362,me=12430999,no=14857579,R=-67,ao=-25.25;function ot(e,o,t){let n=[],r=[],i=[],c=[],s=new V;function p(d,l,g,f,v,T=0,x=1){let h=n.length/3;s.set(v),n.push(...d,...l,...g,...f),i.push(T,d[1],x,l[1],x,g[1],T,f[1]);for(let a=0;a<4;a++)r.push(s.r,s.g,s.b);c.push(h,h+1,h+2),g!==f&&c.push(h,h+2,h+3)}function m(){let d=new Z;d.setAttribute("position",new Q(n,3)),d.setAttribute("color",new Q(r,3)),d.setAttribute("uv",new Q(i,2)),d.setIndex(c),d.computeVertexNormals();let l=new Y(d,t);l.name=o,l.castShadow=l.receiveShadow=!t.isMeshBasicMaterial,e.add(l)}return{face:p,finish:m}}function Io(){let e=new J({vertexColors:!0,roughness:.96});return e.onBeforeCompile=o=>{o.vertexShader=`varying vec2 course;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      course=uv;`),o.fragmentShader=`varying vec2 course;
      float quarry(vec2 p){
        vec3 q=fract(p.xyx*vec3(.1337,.1391,.1471));
        q+=dot(q,q.yzx+19.19);
        return fract((q.x+q.y)*q.z);
      }
`+o.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      vec2 st=course*vec2(1.18,2.57);
      float px=max(.001,length(fwidth(st)));
      float chip=quarry(floor(course*15.))-.5;
      st+=chip*.053;
      st.x+=7.*quarry(vec2(floor(st.y),2.));
      float k=quarry(floor(st));
      vec2 edge=(.5-abs(fract(st)-.5))*vec2(2.,1.);
      float joint=min(edge.x,edge.y);
      float bevel=smoothstep(.018-.28*px,.035+.28*px,joint);
      vec3 block=mix(vec3(.62,.68,.76),vec3(1.32,1.25,1.15),k);
      block*=.57+.43*bevel+.12*chip+.14*(1.-smoothstep(.04,.13,fract(st.y)));
      diffuseColor.rgb*=mix(block,vec3(.94),smoothstep(.32,1.5,px));`)},e}function No(e,o,t,n,r){let i=e?10:20,c;for(let[p,m,d,l]of[[-10.4,25,14,0],[-11.5,25.8,14.5,.38],[-15,26.7,15,.85],[-23,27,16,1.2],[-42,28,17,1.5],[-95,29,18,1]]){let g=[];for(let f=0;f<4*i;f++){let v=f%i*2/i-1,T=Math.floor(f/i),x=[v,1,-v,-1][T],h=[1,-v,-1,v][T];g.push([R+x*m+(r()*2-1)*l,p+(p===-95?0:(r()-.5)*l*4),-33+h*d+(r()*2-1)*l-Math.max(0,d-14)*1.35])}if(c)for(let f=0;f<g.length;f++){let v=(f+1)%g.length;t.face(g[f],g[v],c[v],c[f],new V(p<-23?5591386:7367011).multiplyScalar(.55+r()*.65))}c=g}let s=[[R-25,-19],[R+25,-19],[R+25,-47],[R-25,-47]];s.forEach(([p,m],d)=>{let[l,g]=s[(d+1)%4];o.face([p,-10.4,m],[l,-10.4,g],[l,-7.3,g],[p,-7.3,m],8550769,0,Math.hypot(l-p,g-m))}),n(R,-7.52,-33,50.5,.58,28.42,oe),n(R,-7.13,-33,50.55,.26,28.48,se)}function Uo(e,o,t,n,r){let c=n?12:22,s=(m,d,l)=>{let g=Ce(m)*4.19,f=de(m)*(4.19+l)*de(d);return[e+g*de(t)+f*Ce(t),o+de(m)*(4.19+l)*Ce(d),ao-g*Ce(t)+f*de(t)]};function p(m,d,l,g){for(let f=0;f<c;f++){let v=f*re/c,T=(f+1)*re/c;r.face(s(m,v,l),s(d,v,l),s(d,T,l),s(m,T,l),g)}}p(-.133,.133,0,1515308);for(let m of[-1,1]){let d=(g,f,v,T)=>m>0?p(g,f,v,T):p(-f,-g,v,T);d(.129,.155,.16,15922424),d(.102,.132,.08,5331301);for(let[g,f,v]of[[.102,0,.08],[.129,.08,.16],[.155,.16,.045]])for(let T=0;T<c;T++){let x=T*re/c,h=(T+1)*re/c,a=m>0?f:v,u=m>0?v:f;r.face(s(m*g,x,a),s(m*g,x,u),s(m*g,h,u),s(m*g,h,a),oe)}let l=n?5:9;for(let g=0;g<l;g++){let f=.15+(re/2-.15)*g/l,v=.15+(re/2-.15)*(g+1)/l;d(f,v,.045,g%2?11977165:13028821),g>0&&d(f-.01,f+.01,.075,7503759)}}}function zo(e,o){let t=R,n=-24.2;o.rod([t,5,n],[t,12.2,n],.057,11908794),o.put("leaf",t,12.23,n,.12,.14,.12,no);let r=new J({side:j,flatShading:!0,roughness:.92});r.onBeforeCompile=i=>{i.uniforms.now=e.light.clock,i.vertexShader=`attribute vec3 field; varying vec2 clothUV; uniform float now;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      clothUV=field.xy;
      float u=field.x, gust=9.*u-4.1*now+field.y*.93;
      float billow=u*(.32*sin(gust)+.13*cos(gust*2.2));
      transformed+=vec3(.45*billow+.08*u*sin(now*2.),u*(.11*cos(gust)+.07*sin(now*3.)),billow);`),i.fragmentShader=`varying vec2 clothUV;
`+i.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      vec2 q=abs(clothUV-.5);
      float mask=1.-max(smoothstep(.089,.099,min(q.x,q.y)),smoothstep(.306,.319,max(q.x,q.y)));
      diffuseColor.rgb=mix(vec3(.87,.006,.019),vec3(.98),mask);`)},Ke(e.root,"Kulm · Swiss cross",r,e.low?12:24,e.low?5:9,(i,c)=>[t+.06+2.4*i,12.08-2.67*c-.21*i,n-1.17*i,i,c,0])}function so(e){let{root:o,low:t}=e,n=3100,r=()=>(n=Math.imul(1664525,n)+1013904223>>>0)/4294967296,i=Ot(e,"Kulm · cornices and ironwork"),{box:c}=i,s=ot(o,"Kulm · gneiss",Io()),p=ot(o,"Kulm · cut stone",new J({vertexColors:!0,roughness:.86,flatShading:!0})),m=ot(o,"Kulm · rotating shutters",new J({vertexColors:!0,roughness:.36,metalness:.48})),d=new Rt({vertexColors:!0}),l=ot(o,"Kulm · occupied rooms",d);No(t,s,p,c,r),n=1907;function g(x,h,a,u,y,C,B){let M=(S,G,A)=>[x+de(a)*S+Ce(a)*A,u+G,h-Ce(a)*S+de(a)*A];function b(S,G,A,_,L,E,D){let P=G-_/2,N=G+_/2,X=A-L/2,q=A+L/2;S.face(M(P,X,E),M(N,X,E),M(N,q,E),M(P,q,E),D)}b(p,0,0,y+.31,C+.34,.044,4537399),b(p,0,0,y+.15,C+.22,.061,2170660);let F=B?new V(16758883).lerp(new V(16769187),r()).multiplyScalar(.58+r()*.42):3621970;if(b(B?l:p,0,0,y,C,.083,F),b(p,0,0,.058,C,.105,fe),b(p,0,C*.18,y,.067,.11,fe),t&&b(p,0,C/2+.2,y+.48,.16,.09,me),!t){for(let S of[-1,1]){let G=S*(y/2+.18),A=G-.065,_=G+.065,L=-C/2-.12,E=C/2+.12;b(p,G,0,.13,C+.24,.21,10917507),p.face(M(A,L,-.09),M(A,L,.21),M(A,E,.21),M(A,E,-.09),7101777),p.face(M(_,L,.21),M(_,L,-.09),M(_,E,-.09),M(_,E,.21),7101777)}c(...M(0,C/2+.2,.06),y+.54,.16,.31,me,a),c(...M(0,-C/2-.2,.115),y+.49,.17,.32,me,a)}c(...M(0,-C/2-.082,.14),y+.45,.112,.36,se,a)}let f=[[R-18,-22],[R+18,-22],[R+18,-36],[R-18,-36]];f.forEach(([x,h],a)=>{let[u,y]=f[(a+1)%4];s.face([x,-7.1,h],[u,-7.1,y],[u,5.2,y],[x,5.2,h],10521980,0,Math.hypot(u-x,y-h))});for(let x=0;x<4;x++){let h=-5.3+x*2.88;c(R,h-1.34,-29,36.28,.145,14.26,x?me:oe);for(let a=-5;a<=5;a++)a===0&&!x||g(R+a*2.67,-22,0,h,x?.98:1.42,x?1.53:1.75,r()<(x?.36:.8));for(let a of[-1,1])for(let u=0;u<2;u++)g(R+a*18,-31.05-3.07*u,a*re/2,h,1,1.52,r()<.38)}c(R,4.84,-29,36.4,.23,14.5,me),c(R,5.2,-29,36.85,.51,14.92,oe),c(R,5.53,-29,36.94,.23,15,se),c(R,5.99,-31,23,1.2,6,8484459),c(R,6.62,-31,23.55,.28,6.5,oe),c(R,6.83,-31,23.65,.19,6.58,se);for(let x of[-1,1]){let h=R-11.85*x,a=R+11.85*x,u=-31+x*3.3;p.face([h,6.88,u],[a,6.88,u],[a,7.66,-31],[h,7.66,-31],x>0?se:12241380);let y=[a,7.66,-31];p.face([a,6.88,u],[a,6.88,-31-x*3.3],y,y,oe)}for(let x of[-9,-4,5,9]){let h=R+x,a=x>0?-32:-30;c(h,7.43,a,1.04,1.95,1.23,9929841),c(h,8.41,a,1.28,.19,1.45,oe),c(h,8.54,a,1.32,.11,1.47,se);for(let u of[-.3,.3])i.rod([h+u,8.5,a],[h+u,9.06,a],.164,fe)}for(let x of[-1,1]){let B=function(M,b,F,S,G,A){for(let _=0;_<u;_++){let L=2*re/u,E=(_-.5)*L,D=E+L,P=C(D,b+F,G);M.face(C(E,b,S),C(D,b,S),P,G?C(E,b+F,G):P,A,E*y,D*y)}},h=R+18*x,a=x<0?9.15:8.65,u=t?16:32,y=4.38,C=(M,b,F)=>[h+Ce(M)*F,b,ao+de(M)*F];B(s,-7.15,a+6.32,y,y,11312009);for(let M=0;M<5;M++){let b=-5.3+M*2.88;B(p,b-1.42,.24,y+.13,y,me);for(let F=-1;F<=4;F++){let S=F*re/4*x;if((F===-1||F===4)&&M<4)continue;let[G,,A]=C(S,b,y);g(G,A,S,b,.86,1.45,r()<.33)}}B(p,a-1.22,.38,y,y+.27,me),B(p,a-.84,.15,y+.27,y+.27,oe),B(p,a-.69,.12,y+.27,4.05,se),B(m,a-.59,.59,4.22,4.22,7239816),B(m,a-.12,.17,4.32,4.32,13159891),B(p,a,.02,4.22,0,oe),Uo(h,a,x<0?.72:.25,t,m)}if(!t)for(let x=0;x<4;x++)for(let h=-5;h<=5;h++)g(R+h*3,-36,re,-5.3+x*2.88,1,1.52,r()<.31);c(R,-5.54,-21.9,2.28,2.95,.39,4797225);for(let x of[-1,1]){g(R+x*.48,-21.68,0,-5.33,.6,1.44,!0),c(R+x*1.53,-5.55,-20.46,.19,2.9,.19,fe);let h=R+x*8;c(h,-6.49,-20.33,3.07,.16,.57,7950650),c(h,-6.11,-20.58,3.07,.42,.11,9528906),c(h,-5.87,-20.58,3.09,.095,.17,se);for(let a of[-1,1])c(h+a,-6.77,-20.33,.13,.56,.52,fe);for(let a=0;a<=10;a++)c(R+x*(2+2.2*a),-6.48,-19.24,.08,1.08,.08,fe);for(let a of[-6.35,-5.97])c(R+x*13,a,-19.24,22.1,.067,.07,fe)}c(R,-4.04,-21.05,3.72,.25,2.38,oe),c(R,-3.86,-21.05,3.76,.14,2.42,se);for(let x=0;x<3;x++)c(R,-6.93+.14*x,-20.84-.23*x,2.88,.16,2.94-.46*x,me);c(R,-3.48,-21.78,2.5,.66,.16,fe);let v=[[0,.2],[.124,.105],[.124,-.105],[0,-.2],[-.124,-.105],[-.124,.105],[0,0]];["01236","12","012345","012345"].forEach((x,h)=>{for(let a of x){let[u,y]=v[a],C=a%3===0;c(R+(h-1.5)*.48+u,-3.48+y,-21.675,C?.27:.052,C?.05:.21,.06,no)}}),zo(e,i),i.finish(),s.finish(),p.finish(),m.finish(),l.finish();function T({sun:x}){let h=1-O(x.y,-.063,.12);d.color.setRGB(.057+.92*h,.078+.64*h,.137+.29*h)}return T(e.light),T}var nr=Math.PI/180,qo=2*Math.PI,Le=(e,o,t)=>e+t*(o-e),co=e=>Math.max(0,Math.min(e,1));function K(e,o,t){let n=co((t-e)/(o-e));return n*n*(3-2*n)}function io(e){return()=>(e=1664525*e+1013904223>>>0)/4294967296}function rt(e,o){let t=Math.imul(e,1261560445)^Math.imul(o,472329787),n=Math.imul(t^t>>>14,2146121005);return(Math.imul(n^n>>>15,2221713035)>>>0)/2147483648-1}function De(e,o){let t=Math.floor(e),n=Math.floor(o),r=K(t,t+1,e),i=K(n,n+1,o);return Le(Le(rt(t,n),rt(t+1,n),r),Le(rt(t,n+1),rt(t+1,n+1),r),i)}var vt=(e,o=e,t=0,n=1)=>new V(e).lerp(new V(o),co(t)).multiplyScalar(n),Pe=class{constructor(){Ne(this,"p",[]);Ne(this,"c",[]);Ne(this,"f",[]);Ne(this,"data",[])}v(o,t,n,r,i){let c=this.p.length/3;return this.p.push(o,t,n),typeof r=="number"&&(r=new V(r)),this.c.push(r.r,r.g,r.b),i!==void 0&&this.data.push(i),c}patch(o,t,n,r=!1){let i=o+1;for(let c=0;c<=t;c++)for(let s=0;s<=o;s++){if(n(s/o,c/t,s,c),!s||!c)continue;let p=this.p.length/3-1,m=p-(r?1:i),d=p-(r?i:1);this.f.push(p,m,d,m,p-i-1,d)}}pole(o,t,n,r,i,c=5,s=!1){let p=new ee(t[0]-o[0],t[1]-o[1],t[2]-o[2]).normalize(),m=Math.abs(p.z)<.91?new ee(0,0,1):new ee(1,0,0);m.cross(p).normalize();let d=new ee().crossVectors(p,m),l=this.p.length/3;for(let g=0;g<c;g++){let f=qo*g/c,v=Math.cos(f),T=Math.sin(f),x=m.x*v+d.x*T,h=m.y*v+d.y*T,a=m.z*v+d.z*T,u=this.v(o[0]+x*n,o[1]+h*n,o[2]+a*n,i);this.v(t[0]+x*r,t[1]+h*r,t[2]+a*r,i);let y=l+2*((g+1)%c);this.f.push(u,y,u+1),r>0&&this.f.push(y,y+1,u+1),s&&g>0&&g+1<c&&this.f.push(l,y,u,l+1,u+1,y+1)}}mesh(o,t,n,r=!1){let i=new Z,c=(m,d,l)=>i.setAttribute(m,new Q(d,l));c("position",this.p,3),c("color",this.c,3),this.data.length&&c("field",this.data,1),i.setIndex(this.f),i.computeVertexNormals();let s=i.attributes.normal;for(let m=0;m<s.count;m++)s.getX(m)===0&&s.getY(m)===0&&s.getZ(m)===0&&s.setXYZ(m,0,1,0);let p=new Y(i,n??new Lt({vertexColors:!0,side:j}));return p.name=t,p.receiveShadow=p.castShadow=r,o.add(p),p}},Oo=`
  float mottledHash(vec2 p) {
    vec3 q = fract(p.xyx * vec3(.1031,.11369,.13787));
    q += dot(q, q.yzx + 19.19);
    return fract((q.x+q.y)*q.z);
  }
  float marble(vec2 p) {
    vec2 u = fract(p), i = floor(p); u = u*u*(3.-2.*u);
    return mix(mix(mottledHash(i),mottledHash(i+vec2(1.,0.)),u.x),
               mix(mottledHash(i+vec2(0.,1.)),mottledHash(i+1.),u.x),u.y);
  }
  float grit(vec2 p) {
    float w = max(length(dFdx(p)),length(dFdy(p)));
    return (marble(p)-.5) * (1.-smoothstep(.4,1.35,w));
  }
`;function po(e,o,{field:t=!1,surface:n="",motion:r="",uniforms:i={},declarations:c=""}={}){return e.customProgramCacheKey=()=>o,e.onBeforeCompile=s=>{Object.assign(s.uniforms,i);let p=`varying vec3 vStoneP;
${t?"varying float vField;":""}
${c}
`;s.vertexShader=p+(t?`attribute float field;
`:"")+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vStoneP = position;
${t?"vField = field;":""}
${r}`),s.fragmentShader=p+Oo+s.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
${n}`)},e}var{abs:nt,sin:bt,cos:lo,max:at,min:st,hypot:Vo}=Math;function yt(e,o){let t=st(Te,at(be,e)),n=Vo(at(0,nt(o-z(t))-H(t)-.8),e-t),r=K(0,9,n),i=De(.095*e+.024*o,.04*o)+.33*De(.32*e,.28*o),c=le(t,z(t)+at(-16,st(16,o-z(t)))),s=n*(.4+.29*r)+st(n,46)*(.31*i+.13*bt(o*.15+.31*e)),p=K(-100,-91,e)*(1-K(-44,-34,e))*K(9,20,-o)*(1-K(55,73,-o));return Le(c-s*K(0,4,n),-7.3+.2*i,p)}function Ho(){return po(new J({vertexColors:!0,roughness:.88}),"gorner.windpack.3",{field:!0,surface:`
  vec2 uv=vStoneP.xz + vStoneP.y*vec2(.18,.67);
  float scour=grit(uv*vec2(1.2,5.)+grit(uv*.71));
  float chips=grit(uv*18.),spark=grit(uv*113.);
  float layers=grit(vec2(uv.x*.26,vStoneP.y*.62+.12*uv.y)+scour*.11);
  float cover=smoothstep(-.26,.12,vField+.32*scour+.26*chips+.37*layers);
  vec3 mica=vec3(.25,.22,.21)*(.86+layers*.66+chips*.36+scour*.52);
  vec3 snow=vec3(.9,.96,1.)*(.94+.14*scour+.19*chips+.28*spark);
  // Field > 1.5 denotes the compacted centre ribbon. Offset left/right heel strikes.
  float boot=0.;
  if(vField>1.2){
   float k=floor(uv.x/.66),lane=mod(k,2.)-.5;
   vec2 heel=vec2((fract(uv.x/.66)-.5)*4.8,(vField-3.-lane*.25+.09*sin(k*.7))*15.);
   boot=(1.-smoothstep(.66,1.13,length(heel)+chips*.46))*(.7+grit(uv*43.)*.6);
  }
  float tread=smoothstep(1.3,1.9,vField)* (1.-smoothstep(1.06,1.46,abs(vField-3.)+scour*.25));
  snow*=1.-.14*tread-.26*boot;
  diffuseColor.rgb*=mix(mica,snow,cover);
 `})}function uo({root:e,low:o,rock:t}){let n=io(12597),r=Ho(),i=new J({vertexColors:!0,metalness:.47,roughness:.37}),c=[],s=new Pe,p=new Pe,m=[],d=6911101,l=(a,u)=>z(a)+u*(H(a)+.78);function g(a,u,y){let C=z(u)+y,B=le(u,C),M=H(u),b=K(M-.6,M+.75,nt(y));a.v(u,B,C,vt(14213100,11517392,b,.96+.09*De(u,C)),3+at(-1.75,st(1.75,y)))}for(let a=be;a<Te;a+=34){let u=new Pe,y=o?16:32,C=o?34:68;u.patch(C,y,(b,F)=>{let S=a+34*b;g(u,S,(2*F-1)*(H(S)+.8))});let B=u.mesh(e,"Ridge · compressed snow",r);B.receiveShadow=!0;let M=[];for(let b of[-1,1]){let F;for(let S=0;S<=17;S++){let G=a+2*S,A=l(G,b),_=le(G,A),L=P=>[G,_+P,A],E=H(G)>6.25,D=E?.046:.053;S&&(s.pole(L(-.24),L(1.02),D,D,E?d:8871490,6,!0),s.pole(L(.83),L(.96),D+.002,D+.002,E?11322067:13848630,6),s.pole(L(.99),F(.99),E?.039:.013,E?.039:.013,10530487,o?4:7),s.pole(L(.49),F(.49),.012,.012,d,4),E&&s.pole(L(-.035),F(-.035),.17,.17,7829111,6,!0)),F=L}for(let S=0;S<(o?24:57);S++){let G=a+34*n(),A=.07+n()**3*1.8,_=l(G,b)+b*(1.05+2.6*A+n()**2*8),L=yt(G,_);M.push([G,L,_,A,.72*A,A*.69,n()<.35?10726580:6840159,n()*2])}}for(let b of t(M))c.push([a+17,b])}for(let a of[be,Te]){let u=l(a,-1),y=9;for(let C=0;C<=y;C++){let B=Le(u,l(a,1),C/y),M=le(a,B),b=F=>[a+Math.sign(a)*.65,M+F,B];if(s.pole(b(-.38),b(1),.048,.048,d,6,!0),C<y)for(let F of[.48,1])s.pole(b(F),[b(F)[0],b(F)[1],B+(l(a,1)-u)/y],.03,.03,11122624,6)}}for(let[a,u,y]of[[-9,1,265],[5,1,139],[1,-1,347],[157,1,144],[-115,1,165]]){let C=l(a,u)+.15*u,B=le(a,C),M=y*Math.PI/180,b=(S,G,A)=>[a+S*bt(M)+G*lo(M),B+A+.11*S,C-S*lo(M)+G*bt(M)],F=(S,G,A,_)=>s.pole(S,G,A,A,_,o?6:12,!0);F(b(0,0,-.23),b(0,0,.19),.17,d),F(b(0,0,0),b(0,0,1.42),.08,4541265),F(b(0,-.16,1.41),b(0,.16,1.41),.115,9790788);for(let S of[-.081,.081])F(b(-.18,S,1.52),b(.22,S,1.52),.081,6781575),F(b(.21,S,1.52),b(.226,S,1.52),.065,1653577),F(b(-.27,S,1.52),b(-.17,S,1.52),.044,2566453)}s.mesh(e,"Viscope · crest rail",i,!0);let f=o?340:680,v=o?18:32,T=o?16:32;function x(a,u){let y=yt(a,u),C=De(a*.073,u*.107),B=nt(u-z(a))-H(a),M=.46+.73*C+.3*De(.31*a,.14*u)-.49*K(5,40,B);p.v(a,y,u,vt(10660540,16251135,.56+.35*C),B<1?.86:M)}let h=(a,u,y)=>z(a)+y*(H(a)+.8+480*u**2.52);for(let a of[-1,1]){p.patch(f,v,(y,C)=>{let B=be+340*y;x(B,h(B,C,a))},a<0);let u=a*Te;p.patch(v,2*v+T,(y,C,B,M)=>{let b=M<v?h(u,1-M/v,-1):M>v+T?h(u,(M-v-T)/v,1):z(u)+(H(u)+.8)*(2*(M-v)/T-1);x(u+a*440*y**2.25,b)},a<0);for(let y=0;y<(o?120:310);y++){let C=n()*600-300,B=a*(40+n()*215),M=yt(C,B),b=1+n()*6;B<0&&B>-80&&C>-107&&C<-28||m.push([C,M-b*.5,B,b*1.65,b*1.14,b*.82,n()<.53?7629674:9607073,n()])}}return p.mesh(e,"Ridge · schist apron",r),t(m),a=>{if(a)for(let[u,y]of c)y.visible=nt(u-a.position.x)<(o?72:110)}}var{sin:he,cos:Wo,abs:xo,max:hr,min:gr,exp:fo,hypot:mo}=Math;function jo(e,o){let{low:t}=e;Xe(e,"Nordend · Dufourspitze · Lyskamm",o,[[86,-5,1780],[92,3.9,1800],[102,3.6,1860],[109,3.72,1840],[111,3.8,1760],[113,4.14,1590],[115,6.18,1600],[116.4,7.61,1540],[117.9,7.82,1515],[119,8.55,1500],[120.8,9,1492],[122.1,9.42,1470],[123.4,9.83,1445],[124.32,10.48,1450],[124.8,10.19,1460],[125.9,9.63,1464],[126.8,9.72,1470],[127.8,10.05,1473],[128.64,10.54,1478],[129.16,10.21,1478],[129.72,9.65,1500],[131.2,9.23,1530],[131.76,8.9,1540],[133,8.39,1565],[134,7.72,1600],[135,7.31,1670],[136.4,7.66,1730],[138.7,7.01,1770],[140.1,7.26,1810],[141.8,6.73,1700],[143.5,7.17,1610],[145,8.13,1510],[147.3,9.59,1450],[149.36,10.32,1410],[151.6,9.68,1390],[154,10.14,1330],[157.2,9.08,1325],[161,7.85,1360],[164.3,7.4,1360],[167,6.3,1440],[171,1,1450],[177,-7,1520]],t?[2.7,27,.18]:[4.2,46,.18],(r,i,c,s)=>{let p=fo(-(((r-135)/6.3)**2))+.85*fo(-(((r-117)/8)**2)),m=r+2.3*he(r*.38)*s+.34*w(r*.55,s*6),l=(xo(w(m*.47,1+s*1.5))+.41*xo(w(m*1.26,s*3))+.14*w(m*3.6,s*8)-.54)*(1-.52*p)*he(s*3.08)**.64,g=.044*he(s*30+c*.01)*p*he(s*3.14),f=c*(1-.52*s-.074*l+g),v=U(i,-18,s**1.22)-1.7*l-1.07*p*s,T=.46+p*.3+g*2.6-.51*O(s,.24,.64)-.47*l;return[f,v,T,1.04-1.61*s,-1.4+s*11+p*.53,1.3*s*he(r*.25)]}),Xe(e,"Castor · Pollux · Breithorn",o,[[151,-9,1360],[158,4.65,1370],[163,7.63,1280],[168,7.45,1270],[173.5,9.12,1190],[177,7.99,1150],[180,8.42,1100],[182.4,9.5,1070],[186.2,7.77,1020],[190.2,8.25,1010],[194,10.18,990],[196.8,9.78,995],[199.4,10.34,1e3],[202.7,9.95,1005],[206.2,10.64,986],[209,10.6,975],[211.4,10.88,977],[214,10.3,970],[217,8.76,990],[221,7.65,1020],[225,6.87,1070],[228,7.44,1130],[230,6.89,1160],[233,4.64,1180],[239,3.67,1450],[248,-3,1430]],t?[1,16,.25]:[1.65,23,.25],(r,i,c,s)=>{let p=w(.29*r+he(5*s)*.46,4*s)+.32*w(.94*r,s*4),m=he(3.14*s)*p;return[c*(1-.58*s+m*.073),U(i,-23,s**1.28)+m,.45+.1*p-.32*s,1-s*1.5,-1.27+10*s,2*s]}),Xe(e,"Mattertal · Weisshorn · Dom · Findel",o,[[205,-6,1970],[222,4,1800],[235,3.6,1660],[244,3.98,1700],[252,3.23,1970],[260,2.5,2120],[268,1.36,2400],[277,3.2,2070],[284,3.89,1950],[292,5.41,1810],[296,4.14,1740],[301,5.12,1730],[307,4.62,1860],[314,5.55,2010],[317,4.54,2100],[323,4.2,2090],[330,4.36,2180],[334,4.5,2150],[338.2,5.54,2060],[343,4.6,2240],[352,1.24,2440],[360,1.6,2250],[368,2.1,2100],[374,3.59,2030],[382,5.44,1970],[384.8,6,1950],[390,4.73,1900],[396,4.3,1840],[405,2.4,1750],[410,2.47,1780],[417,5.72,1640],[420,6.4,1690],[422,4.93,1710],[425,6.01,1680],[429,6.15,1640],[431,5.1,1590],[437,3.27,1600],[443,5.62,1510],[447,5.05,1440],[449,4,1440],[451,4.56,1430],[454,3.94,1470],[468,3.69,1480],[478,-8,1490]],t?[.94,10,.38]:[1.52,15,.38],(r,i,c,s)=>{let p=w(.33*r+s*.34,3*s)+.44*w(r*.98,5*s);return[c*(1-.69*s+.1*he(s*3.14)*p),U(i,-24,s**1.27)+p*s*2,.41-s*.51+.12*p,.71-s,-.94+9*s,3*s*Wo(r*.13)]})}function Ko(){let e,o="능선 산책";function t(n,r){n.clear(),e?.remove(),e=document.createElement("dialog"),e.id="gornergratTrail",e.setAttribute("aria-label","고르너그라트 능선"),e.style.cssText="background:#101e32;color:#fff5de;border:1px solid #d6c7a8;border-radius:18px;width:min(355px,90vw);max-height:83dvh;padding:18px;box-sizing:border-box;overflow:auto;margin:auto",e.innerHTML='<strong style="font-size:18px">고르너그라트 능선</strong><p style="font-size:13px;color:#c6d8d4;line-height:1.55">서쪽 봉우리에 먼저 빛이 들고, 동남쪽에서 해가 보여요.<br>선택하면 걸어가요. 직접 조작하면 멈춰요.</p>';for(let i of[3,2,7,1,0,4,6,5,-1]){let c=document.createElement("button"),s=Qe[i];if(c.style.cssText="color:inherit;background:#ffffff0c;border:1px solid #ffffff24;display:flex;align-items:center;justify-content:space-between;width:100%;border-radius:10px;min-height:42px;font-size:14px;padding:7px 12px;margin-top:5px",s){c.dataset.stop=i,c.textContent=s.title;let p=document.createElement("span");p.style.color="#ffd396";let m=ut(r,s).reduce((d,l,g,f)=>d+mo(l.x-(f[g-1]||r).x,l.z-(f[g-1]||r).z),0);p.textContent=m<.15?"현재 위치":`${Math.round(m)} m`,c.append(p)}else c.textContent="닫기";c.onclick=()=>{e.close(),s&&n.walk(s)},e.append(c)}document.body.append(e),e.showModal()}return{label:o,route:ut,open:t,outlook:n=>Qe.find((r,i)=>i!==3&&mo(n.x-r.x,n.z-r.z)<1.3),dispose(){e?.remove()}}}function ho(e){let o=qt(e.light,7497333,10996474);jo(e,o),Qt(e),ro(e);let t=so(e),n=uo(e),r=Ko();return Vt(e,"Blown summit flour",[[...ye(265.66,2300,7.98),-42,4,-58,8],[...ye(124.3,1448,10.46),-71,5,-43,9],[...ye(149.4,1408,10.26),-55,3,-29,7]]),{height:le,nav:$t,trail:r,offset:-4,dualLight:!0,photo:{...Qe[2],first:!0},tick(i){t(i),n(e.camera)},dispose(){r.dispose()}}}worldResult=ho(worldContext);worldResult.schedule={dawn:1798786005346,rise:1798787445346,contact:1798790998849,full:1798791183233,end:1798791939355};
return worldResult}
