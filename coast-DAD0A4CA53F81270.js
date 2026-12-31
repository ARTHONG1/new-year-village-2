/*gornergrat*/export function build(worldContext){let worldResult;
var Do=Object.defineProperty;var ko=(e,o,t)=>o in e?Do(e,o,{enumerable:!0,configurable:!0,writable:!0,value:t}):e[o]=t;var Ye=(e,o,t)=>ko(e,typeof o!="symbol"?o+"":o,t);var Ht=U("BoxGeometry");var Le=U("BufferAttribute"),oe=U("BufferGeometry");var Y=U("Color");var At=U("CylinderGeometry");var jt=U("DataTexture");var J=U("DoubleSide");var re=U("Float32BufferAttribute"),Wt=U("FloatType");var Kt=U("IcosahedronGeometry");var Xt=U("InstancedMesh");var $t=U("MathUtils");var ne=U("Mesh"),Zt=U("MeshBasicMaterial");var Qt=U("MeshLambertMaterial");var ae=U("MeshStandardMaterial");var Yt=U("Object3D");var Jt=U("Quaternion");var eo=U("RedFormat");var ve=U("ShaderMaterial");var to=U("SphereGeometry");var ye=U("UniformsLib"),be=U("UniformsUtils");var Bt=U("Vector2"),se=U("Vector3");function U(e){return worldContext.T[e]}var fe=Math.PI/180,{lerp:V,smoothstep:X}=$t,{sin:Gt,cos:Eo,floor:oo,abs:lr}=Math,at=(e,o)=>{let t=Math.imul(e,1597334677)^Math.imul(o,3812015801);return t=Math.imul(t^t>>>15,2246822519),((t^t>>>13)>>>0)/2147483648-1};function L(e,o){let t=oo(e),n=oo(o),r=e-t,p=o-n;return r*=r*(3-2*r),p*=p*(3-2*p),V(V(at(t,n),at(t+1,n),r),V(at(t,n+1),at(t+1,n+1),r),p)}function ke(e,o,t){return[o*Gt(e*fe),1.65+o*Math.tan(t*fe),-o*Eo(e*fe)]}function st(e,o,t,n,r,p,s="field"){let a=(n+1)*(r+1),c=new Float32Array(3*a),u=new Float32Array(3*a),f=new(a>65535?Uint32Array:Uint16Array)(6*n*r);for(let m=0,b=0,C=0;m<=r;m++)for(let h=0;h<=n;h++,b++){let T=p(h/n,m/r,h,m);for(let S=0;S<3;S++)c[b*3+S]=T[S],u[b*3+S]=T[S+3];if(h===n||m===r)continue;let x=b+n+1;f[C++]=b,f[C++]=x,f[C++]=b+1,f[C++]=b+1,f[C++]=x,f[C++]=x+1}let l=new oe;l.setAttribute("position",new Le(c,3)),l.setAttribute(s,new Le(u,3)),l.setIndex(new Le(f,1)),l.computeVertexNormals();let d=new ne(l,t);return d.name=o,e.add(d),d}function ct(e,o,t,n,[r,p,s],a){let c=[];for(let u=1;u<n.length;u++){let[f,l,d]=n[u-1],[m,b,C]=n[u],h=Math.ceil((m-f)*r);for(let T=0;T<h;T++){let x=T/h,S=V(f,m,x),_=Gt(Math.PI*x)*s*(L(S*1.7,8)+.49*L(S*5.9,3)+.24*L(S*11,6));c.push([S,V(l,b,x)+_,V(d,C,x)])}}return c.push(n[n.length-1]),st(e.root,o,t,c.length-1,p+2,(u,f,l,d)=>{let[m,b,C]=c[l],h=Math.max(0,(d-2)/p),[T,x,S,_,i,v=0]=a(m,b,C,h);return d<2&&(T+=(2-d)*C*.13,x-=d?5:30),[...ke(m+v,T,x),S,_,i]})}var Ee=`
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
`,Io=e=>({...be.clone(ye.fog),solarDir:{value:e.sun},solarTint:e.solarRGB,freeTime:e.clock}),No=`
  #include <fog_pars_vertex>
  attribute vec3 field;
  varying vec3 vField, vP, vN;
  void main(){
    vField=field; vP=position; vN=normal;
    vec4 mvPosition=modelViewMatrix * vec4(position,1.);
    gl_Position=projectionMatrix * mvPosition;
    #include <fog_vertex>
  }
`,Uo=`
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    #include <fog_fragment>
  }
`;function ro(e,o,t=!0,n={}){let r=new Map,p=new Yt,s=new se(0,1,0);function a(f,l,d,m,b,C,h,T,x=0,S=0,_=0){p.position.set(l,d,m),p.scale.set(b,C,h),x?.isQuaternion?p.quaternion.copy(x):p.rotation.set(_,x,S,"YXZ"),p.updateMatrix(),r.has(f)||r.set(f,[]),r.get(f).push([p.matrix.clone(),new Y(T)])}function c(f,l,d,m){let b=new se(l[0]-f[0],l[1]-f[1],l[2]-f[2]),C=b.length();C&&a("rod",(f[0]+l[0])/2,(f[1]+l[1])/2,(f[2]+l[2])/2,d,C,d,m,new Jt().setFromUnitVectors(s,b.normalize()))}function u(){let f=new ae({roughness:.79,...n});for(let[l,d]of r){let m=l==="rod"?new At(1,1,1,e.low?4:6,1,!0):l==="round"?new At(1,1,1,e.low?12:24):l==="leaf"?new Kt(1,0):l==="dome"?new to(1,e.low?16:32,e.low?7:12,0,Math.PI*2,0,Math.PI/2):new Ht,b=new Xt(m,f,d.length);b.name=o+" · "+l,d.forEach(([C,h],T)=>{b.setMatrixAt(T,C),b.setColorAt(T,h)}),b.castShadow=t,b.receiveShadow=t,e.root.add(b)}return r.clear(),f}return{put:a,rod:c,finish:u,box:(...f)=>a("box",...f)}}function no(e,o,t){let n=new ve({uniforms:Io(e.light),side:J,depthWrite:!1,transparent:!0,forceSinglePass:!0,fog:!0,vertexShader:No,fragmentShader:`
      #include <fog_pars_fragment>
      uniform float freeTime;
      uniform vec3 solarDir,solarTint;
      varying vec3 vField;
      ${Ee}
      void main(){
        float t=freeTime*.27, x=vField.x, y=vField.y;
        vec2 f=vec2(5.1*x-t,1.53*y+vField.z);
        float billow=vein(f)+.43*vein(f*3.7+vec2(t,-t*.37));
        float center=abs(y+.48*(billow-.58));
        float a = smoothstep(.0,.08,x)*(1.-smoothstep(.15,1.,x))*(1.-smoothstep(.07,.78,center));
        float day=smoothstep(-.14,.045,solarDir.y);
        vec3 c=mix(vec3(.085,.136,.241),vec3(.65,.8,1.)+solarTint*.47,day);
        gl_FragColor=vec4(c,.48*a*smoothstep(.26,1.06,billow));
        ${Uo}`});t.forEach(([r,p,s,a,c,u,f],l)=>{let d=st(e.root,o,n,10,2,(m,b)=>[r+a*m,p+c*m+f*(b*2-1)*(.28+.72*m)+Gt(m*7+l)*f*.11,s+u*m,m,2*b-1,9*l+.4]);d.userData.noHorizon=!0})}var{abs:Ce,cos:Ve,sin:Oe,hypot:it,PI:zo,min:so,max:Je}=Math,Ue=-170,Me=170,Ie=e=>e<0?0:e>1?1:e*e*(3-2*e),me=(e,o,t)=>Ce(e-o)>=t?0:.5+.5*Ve((e-o)*zo/t);function O(e){return Ie((Ce(e)-8)/40)*(e<0?5+4*Oe(e*.078)+3*Ve(.13*e):-11+7*Ve(.058*e)+3*Oe(.15*e))}function Z(e){return 4.35+9.5*(1-Ie((Ce(e)-12)/22))+4.9*me(e,-162,18)+4.5*me(e,-111,16)+3.8*me(e,-65,14)+4.5*me(e,69,16)+4*me(e,113,13)+5*me(e,164,17)}var Te=-31,Se=-145,pt=e=>Ie((Te-e)/27)*Ie((e-Se)/26),$=e=>O(e)+pt(e)*(19.5+2.4*Oe(.127*e)+1.1*Ve(.24*e)),he=e=>3.3+1.35*me(e,-56,9)+1.5*me(e,-81,11)+2*me(e,-117,10),Ne=e=>$(e)-he(e)-O(e)-Z(e),de=e=>Je(O(e)+Z(e),$(e)+he(e)),xe=e=>O(e)-Z(e);function ce(e,o){let t=Ce(e),n=e<0?-26:-12,r=o-O(e);return-.036+n*Ie((t-17)/160)+1.6*Oe(.063*e)*Ie((t-23)/56)-32e-5*r*r+.018*Oe(e*.43)*Ve(o*.81)+.009*Oe(o*.93)-(2.9+.35*Ve(e*.14))*pt(e)*Ie((r-Z(e))/10)}function Pt(e,o){return e>=Ue&&e<=Me&&Number.isFinite(e)&&Number.isFinite(o)&&(Ce(o-O(e))<=Z(e)+1e-7||Ce(o-$(e))<=he(e)+1e-7)}var ao=e=>Je(Ue,so(Me,e)),lt=(e,o)=>o>O(e)+Z(e)+1e-7||o>=(O(e)+$(e))*.5&&Ce(o-$(e))<=he(e)+1e-7&&$(e)>O(e);function qo(e,o,t){let n=Je(1,Math.ceil(it(o,t)/.13));o/=n,t/=n;for(let r=0;r<n;r++){let p=ao(e.x+o),s=e.z+t,a=lt(e.x,e.z);if(Pt(p,s)&&(Ne(p)<=0||Ne(e.x)<=0||lt(p,s)===a)){e.x=p,e.z=s;continue}let c=Ne(p)<=0,u=c?s<xe(p)?xe:de:a?s<$(p)?l=>$(l)-he(l):de:s>O(p)?l=>O(l)+Z(l):xe,f=(u(e.x+.05)-u(e.x-.05))*10;e.x=ao(e.x+(o+f*(s-u(e.x)))/(1+f*f)),e.z=u(e.x)}}function co(e,o,t,n){let r=Math.ceil(it(t,n)/.14);for(let p=1;p<=r;p++)if(!Pt(e+t*p/r,o+n*p/r))return(p-1)/r;return 1}var io={valid:Pt,move:qo,sight:co},He=[[-162,"서릉 끝 · 마터호른",265.6,5,21],[-111,"고르너 빙하 합류부",165,-8,35],[-6,"서쪽 · 마터호른 첫빛",265.66,4,16],[0,"동남쪽 · 몬테로사 일출",134,7,21],[69,"동릉 눈길",90,1,46],[164,"몬테로사 전망대",132,6,26],[113,"브라이트호른 설벽",213,0,32],[-65,"쿨름 천문대",357,10,48]].map(([e,o,t,n,r])=>({x:e,z:e===-6?8:O(e)+(e===-111||e===113?Z(e)-.55:e===-65?5:0),title:o,az:t,pitch:n,fov:r}));for(let[e,o,t,n,r]of[[-56,"쿨름 아래 바위문",249,-7,49],[-81,"바람막이 돌길",254,-7,48],[-117,"빙하 굽이 전망턱",165,-10,40],[-92,"눈바람 능선",265.7,5,27]])He.push({x:e,z:e===-92?O(e):$(e)+(e===-117?he(e)-.9:0),title:o,az:t,pitch:n,fov:r});function Rt(e,o){let t=e.x,n=o.x,r=lt(t,e.z),p=lt(n,o.z),s=[];if(!o.via&&it(n-t,o.z-e.z)<6&&co(t,e.z,n-t,o.z-e.z)===1)return[o];function a(c,u,f){let l=Je(1,Math.ceil(Ce(u-c)/1.4));for(let d=0;d<=l;d++){let m=c+(u-c)*d/l,b=f(m),C=s.at(-1)||e;it(m-C.x,b-C.z)>.04&&s.push({x:m,z:b})}}if(r!==p){let c=t+n>Te+Se?Te:Se;a(t,c,r?$:O),a(c,n,p?$:O)}else if(o.via==="ledge"&&!r&&Je(t,n)>=Te&&so(t,n)<=Se){let[c,u]=t>n?[Te,Se]:[Se,Te];a(t,c,O),a(c,u,$),a(u,n,O)}else a(t,n,r?$:O);return s.push(o),s}var{abs:Lt,min:We,max:Fe,sin:Oo,exp:Vo,hypot:lo}=Math,[kt,ie,Et]=ke(265.66,2300,7.98),je=e=>Vo(-e*e);function ut(e,o=124){let t=X(-Math.cos(o*Math.PI/180),-.45,.47);return V(V(-.24,.4,t),V(4.11,5.6,t),Fe(0,1-e/ie))}var ft=[[9,4,10,8,-4,-14,-3,-19,11],[17,7,17,14,-7,-20,-8,-26,19],[31,14,25,23,-13,-24,-21,-35,26],[53,18,35,38,-27,-31,-39,-52,36],[67,21,41,54,-32,-45,-46,-74,46],[79,26,49,57,-34,-46,-51,-90,57],[102,36,60,77,-45,-54,-67,-116,82],[130,47,75,102,-58,-65,-85,-147,98],[146,51,81,115,-63,-78,-99,-159,113],[158,55,91,128,-77,-96,-122,-191,128],[164,62,99,149,-83,-119,-143,-199,127],[176,66,104,163,-85,-133,-150,-211,137],[202,88,124,193,-100,-160,-182,-245,163],[227,112,142,219,-112,-181,-212,-304,194],[252,131,155,243,-128,-229,-234,-376,212],[278,169,182,320,-144,-241,-265,-444,248],[320,221,207,416,-170,-263,-318,-521,280],[389,314,296,524,-201,-306,-379,-617,355],[512,438,441,649,-270,-399,-498,-720,505],[795,580,660,770,-420,-548,-690,-844,758]];function Ho(e){let o=e?[76,38,18,18]:[128,64,32,32],t=o.reduce((l,d)=>l+d),n=e?104:163,r=t*(n+1),p=r+5,s=new Float32Array(p*3),a=new Float32Array(p*3),c=[];function u(l,d,m,b,C,h,T){s[l*3]=kt+d,s[l*3+1]=m,s[l*3+2]=Et+b,a[l*3]=C,a[l*3+1]=h,a[l*3+2]=T}for(let l=0;l<=n;++l){let d=l/n,m=9+268*d+518*d**10,b=0;for(;b<ft.length-2&&ft[b+1][0]<m;)++b;let C=ft[b],h=ft[b+1],T=(m-C[0])/(h[0]-C[0]),x=C.map((y,w)=>V(y,h[w],T)),S=ie-m,_=X(m,4,108),i=X(m,190,347),v=We(.11*m,3+.058*m),g=0;for(let y=0;y<4;++y){let w=1+y*2,A=1+(y+1)%4*2;for(let M=0;M<o[y];++M,++g){let F=M/o[y],B=V(x[w],x[A],F),G=V(x[w+1],x[A+1],F),P=lo(B,G),k=Oo(Math.PI*F),R=L(.039*B+.016*S,.046*G),z=F*8+.23*R+.0035*S+13*y,j=Lt(L(z,.009*S)+.29*L(2.7*z,.026*S)),E=je(j*5.3),N=Lt(L(z*2.14,.018*S+4)),Q=L(B*.105-G*.091,S*.21),W=S+.168*G-.08*B+2.8*R+1.1*Q,I=je((W-236)/5)+je((W-145)/7)+.63*je((W-102)/4),K=L((B-G)*.041,W*.127),te=je(lo(B-x[3],G-x[4])/(3+.033*m)),q=y===1?je((F-.115)*12):0,Re=k*E,$e=jo(.68*Re+.22*k*(1-N)+.18*Fe(0,-K)),bt=k*(.75*j+.4*N-.65-.68*E-.35*q),Tt=.31*R+.2*Q+.21*K+.3*I,ot=1+v*(bt+Tt+.33*te)*(1-.34*i)/P,Ct=.46*I+.32*Re+.23*q+.2*te+.14*K+.32*i+.31*(1-_),rt=.67*Re+.25*q+i*(.42+.27*R)+.23*I,qe=l*t+g,Ze=l*t+(g+1)%t;u(qe,B*ot,S,G*ot,Ct,rt,$e),l<n&&c.push(qe,qe+t,Ze,Ze,qe+t,Ze+t)}}}u(r,0,ie,0,.94,0,0),u(r+1,-3,ie-1.2,2,.8,0,0),u(r+2,-7,ie-4,4,.64,.28,.2),u(r+3,-11,ie-1.6,6,.79,0,0),u(r+4,-14,ie-.52,8,.9,0,0);for(let l of[-1,1]){let d=l<0?o[0]+o[3]:o[1]+o[2],m=0;for(let b=0;b<d;b++){let C=(o[0]+t+l*b)%t,h=(C+l+t)%t;l>0?c.push(r+m,C,h):c.push(r+m,h,C),Math.round(4*(b+1)/d)>m&&(l>0?c.push(r+m,h,r+m+1):c.push(r+m,r+m+1,h),++m)}}let f=new oe;return f.setAttribute("position",new Le(s,3)),f.setAttribute("field",new Le(a,3)),f.setIndex(c),f.computeVertexNormals(),f}var jo=e=>We(1,Fe(0,e)),Dt=512;function Wo(e,o){let t=o?256:512,n=t/(2*Dt),r=t/2,p=new Float32Array(t*t).fill(-1e3),s=e.attributes.position,a=e.index.array;for(let u=0;u<a.length;u+=3){let f=a[u],l=a[u+1],d=a[u+2],m=(s.getX(f)-kt)*n+r-.5,b=(s.getZ(f)-Et)*n+r-.5,C=(s.getX(l)-s.getX(f))*n,h=(s.getZ(l)-s.getZ(f))*n,T=(s.getX(d)-s.getX(f))*n,x=(s.getZ(d)-s.getZ(f))*n,S=C*x-h*T;if(Lt(S)<1e-7)continue;let _=Fe(0,Math.ceil(m+We(0,C,T))),i=We(t-1,m+Fe(0,C,T)),v=Fe(0,Math.ceil(b+We(0,h,x))),g=We(t-1,b+Fe(0,h,x));for(let y=v;y<=g;y++)for(let w=_;w<=i;w++){let A=((w-m)*x-(y-b)*T)/S,M=((y-b)*C-(w-m)*h)/S;if(A<0||M<0||A+M>1)continue;let F=y*t+w;p[F]=Fe(p[F],s.getY(f)*(1-A-M)+s.getY(l)*A+s.getY(d)*M)}}let c=new jt(p,t,t,eo,Wt);return c.needsUpdate=!0,c}function Ko(e,o,t){return new ve({name:"Cervin · first light on Dent Blanche gneiss",fog:!0,side:J,uniforms:{...be.clone(ye.fog),sunDir:{value:e.sun},beam:e.solarRGB??{value:new Y(1,.91,.82)},onset:{value:new Bt(ut(ie,55),ut(ie))},foot:{value:new Bt(ut(0,55),ut(0))},center:{value:new se(kt,ie,Et)},surface:{value:Wo(o,t)}},vertexShader:`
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
      ${Ee}
      float visibility(vec3 L){
        float d=${t?"7.":"4."}, shade=0.;
        for(int i=0; i<${t?11:16}; i++){
          vec3 q=P+L*d;
          if(max(abs(q.x),abs(q.z))>${Dt}. || q.y>center.y)break;
          float wall=textureLod(surface,.5+q.xz/${2*Dt}.,0.).r-q.y;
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
        float clearance=h-limit;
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

        // The slab field includes the dipping ledges and the summit roof.
        // Open shelves catch the first sliver of sun; recessed seams fill in
        // later. Never advance the leading edge past the surveyed horizon.
        float shelf=smoothstep(.06,.55,F.x-.65*F.z-.24*F.y+.21*(band-.5)+.15*n.y);
        float recess=.17*(1.-shelf)+.28*cavity;
        float litFraction=smoothstep(recess,recess+mix(.42,.23,shelf),clearance);
        // On the far side of the Hörnli crest keep the winter light off
        // small east-facing facets. The summer NE sun can reach both walls.
        float north=1.-smoothstep(-13.,6.,P.z+.53*P.x);
        float lee=north*smoothstep(.02,.44,L.z);
        float mu=max(0.,dot(n,L));
        float sunlight=litFraction*mu*(1.-.93*lee);
        if(sunlight>0.)sunlight*=visibility(L);
        vec3 skyColor=mix(vec3(.012,.023,.055),vec3(.139,.216,.383),sky);
        skyColor+=noon*vec3(.104,.132,.142);
        skyColor*=mix(vec3(1.),vec3(.68,.81,.98),north);
        float openness=.52+.47*max(n.y,0.)+.13*(1.-drop);
        // Broad, muted snow reflection in shade, not a second direct beam.
        float bounce=smoothstep(0.,1.6,clearance)*(1.-.72*sunlight)*(.44+.56*shelf);
        vec3 ambient=(skyColor*openness+vec3(.106,.092,.084)*bounce)*(1.-.71*cavity);
        float gold=smoothstep(.4,6.,h);
        vec3 dawn=mix(vec3(1.,.19,.115),vec3(1.,.52,.29),gold);
        dawn+=vec3(0.,.13,.10)*shelf*litFraction*(1.-gold);
        vec3 tint=mix(dawn,mix(beam,vec3(1.,.975,.92),.58),smoothstep(4.,15.,h));
        float scatter=pow(1.-clamp(dot(n,normalize(cameraPosition-center*vec3(1.,0.,1.)-P)),0.,1.),3.);
        vec3 direct=tint*sunlight*(1.44+.55*noon+.39*scatter*snow+.31*shelf*(1.-noon))*(1.-.44*cavity);
        gl_FragColor=vec4(albedo*(ambient+direct),1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        #include <fog_fragment>
      }`})}function po({root:e,light:o,low:t}){let n=Ho(t),r=new ne(n,Ko(o,n,t));r.name="Matterhorn · east wall & Hörnligrat",e.add(r)}var{abs:mt,cos:xt,sin:Ke,exp:Xo,floor:xo,min:tt,max:et}=Math,le=e=>Xo(-e*e),dt=5/8,It=[[397,-55,452,139,-78],[210,-63,422,127,-83],[18,-68,405,115,-88],[-263,-78,391,98,-82],[-540,-101,337,62,-67],[-763,-128,224,31,-57],[-942,-169,135,3,-54]];function ho(e,o,t){for(let[n,r,p,s,a]of It.slice(0,2)){let c=(o+t-1)*s;e.push([n+c*xt(a*fe),r,p+c*Ke(a*fe),s*(t-o),a])}return e}var uo=ho([[1039,96,1125,102,-18],[890,33,933,114,-32],[744,-9,704,109,-47],[580,-39,594,91,-66]],0,dt),fo=ho([[1335,34,521,100,-66],[966,15,395,95,-77],[711,-29,377,83,-89],[536,-47,351,58,-92]],dt,1);function mo(e,o){let t=tt(xo(o),e.length-2),n=o-t,r=e[et(0,t-1)],p=e[t],s=e[t+1],a=e[tt(e.length-1,t+2)];return p.map((c,u)=>V(c,s[u],n*n*(3-2*n))+.5*n*(1-n)*((1-n)*(s[u]-r[u])-n*(a[u]-c)))}function $o(e){let o=[],t=[],n=[],r=[],p=e?32:48,s=dt*p,a=1994431281,c=()=>(a=Math.imul(a,1664525)+1013904223>>>0)/4294967296,u=[];function f(S,_,i,v,g,y,w,A,M,F=0){return t.push(v,g,y,w),n.push(A,M,F),o.push(S,_,i)/3-1}function l(S,_,i,v,g,y,w){let A=g<0,M=_!==0,F=[],B=[],G=[];for(let P=0;P<=v;P++){let k=[],R=V(g,y,P/v),z=1-X(R,-1.12,0),j=X(R,4,6);for(let E=_;E<=i;E++){if(w&&!P){k[E]=w[E];continue}let N=E/p,Q=2*(E-_)/(i-_)-1,W=A&&(M?Q<0:Q>0)?z:1,I=mt(Q)*W,K=X(I,.72,1),te=.082*(1-Q*Q)+.044*L(N*5,R*2)+.018*L(N*19,R*3),q=R+te*tt(1,mt(R)*2,R+4,6-R),[Re,$e,bt,Tt,St]=mo(S,q-g),ot=.052*L(q*1.65,N*3)+.024*L(q*5,N*7),Ct=X(I,.76,1),rt=Tt*(Q+ot*(A?z:X(q,0,.8)))+Ct*Math.sign(Q)*(17+12*L(q*2,5)+5*L(q*8,3))*(1-j),qe=Re+rt*xt(St*fe),Ze=bt+rt*Ke(St*fe),Qe=N+.022*Ke(3*q+N*4)+.017*L(N*5,q*2)+.006*L(N*17,q*6),nt=et((1-z)*le((Qe-dt)/.026),.43*le((Qe-.225)/.019),.31*le((Qe-.816)/.024),.57*K),Mt=.24+.7*le((R+2.2)/1.1)+.59*le((R-.56)/.6)+.51*le((R-2.62)/.45),Ft=Mt*(.68+.45*L(N*7,R*3)+.21*L(N*16,R*6))*(1-.72*nt)*(1-K),qt=L(Qe*19+R*.7,R*1.65)+.28*L(N*32,R*5),Go=L(Qe*6+R,R*8)+.27*qt,Ot=mt(qt)-.09,Vt=mt(Go)-.08,_t=Ft*et(le(Ot/.155),Mt*le(Vt/.13)),Po=Ft*et(le((Ot-.27)/.18),Mt*le((Vt-.29)/.19)),Ro=3.5*L(N*4,q*2)+1.8*L(N*14,q*4)+.72*L(N*36,q*15),Lo=$e+Ro+2.7*nt+3.6*Po-9*_t-5*I*I+K*(2+3*L(q*3,N*2))-48*j,wt=k[E]=f(qe,Lo,Ze,N,R,Ft,_t,nt,K);nt>.35&&_t<.12&&R<4.65&&R>-3.75&&u.push(wt),P&&E>_&&r.push(G[E-1],G[E],wt,G[E-1],wt,k[E-1])}F.push(k[_]),B.push(k[i]),G=k}return{left:F,right:B,row:G}}let d=e?84:152,m=l(uo,0,s,d,-4,0),b=l(fo,s,p,d,-4,0),C=m.row[s];for(let S=0;S<r.length;S++)r[S]===b.row[s]&&(r[S]=C);b.left[d]=C;let h=l(It,0,p,e?102:180,0,6,m.row.concat(b.row.slice(s+1)));function T(S,_,i){let v=e?5:8,g;for(let y=0;y<S.length;y++){let w=S[y],A=w*3,M=o[A],F=o[A+1],B=o[A+2],G=[w],P=t[w*4+1],k=t[w*4],R=_>0,z=mo(P<0?R?fo:uo:It,P<0?P+4:P)[4]*fe,j=R?et(165,B-22):395,E=i?o[i[y]*3]-M:_*xt(z)*j*.62,N=i?o[i[y]*3+2]-B:_*Ke(z)*j,Q=Math.hypot(E,N);for(let W=1;W<v;W++){let I=i?W/v:(W/v)**1.5,K=i?Ke(Math.PI*I):I,te=L(P*2.8+I*1.8,3*I)+.45*L(P*8-I*4,7*I),q=i?V(F,o[i[y]*3+1],I):F,Re=i?tt(115,Q*.24)*K:R?(18+10*L(P*1.7,9))*X(I,.06,.71)-76*X(I,.69,1):122*I**1.5-96*X(I,.73,1),$e=q+Re+tt(R?15:47,Q*.16)*K*te;G.push(f(M+I*E,$e,B+I*N,k,P,0,0,.48-.36*K,1,2+K))}if(G.push(i?i[y]:f(M+E,F+(R?-58:12),B+N,k,P,0,0,.15,1,3)),y)for(let W=1;W<=v;W++){let I=g[W-1],K=g[W],te=G[W-1],q=G[W];_>0?r.push(I,K,q,I,q,te):r.push(K,I,te,K,te,q)}g=G}if(i)for(let y=1;y<=v;y++)r.push(g[y-1],g[y],C)}T(m.left.concat(h.left.slice(1)),-1),T(b.right.concat(h.right.slice(1)),1),T(m.right.slice(0,d),1,b.left);for(let S=0;S<(e?95:265)&&u.length;S++){let _=xo(c()*u.length),i=u[_],v=i*3,g=i*4;u[_]=u[u.length-1],u.pop();let y=o[v],w=o[v+1],A=o[v+2],M=1+3*c()**2,F=f(y+M*.38,w+M*(.35+.51*c()),A,t[g],t[g+1],0,0,1,0,-1);for(let B=0;B<5;B++){let G=1.25664*(B+.4*c());f(y+1.6*M*xt(G),w-M*.46,A+M*Ke(G),t[g],t[g+1],0,0,1,0,-1),r.push(F,F+1+(B+1)%5,F+1+B)}}let x=new oe;return x.setAttribute("position",new re(o,3)),x.setAttribute("flow",new re(t,4)),x.setAttribute("deposit",new re(n,3)),x.setIndex(r),x.computeVertexNormals(),x}function go({root:e,low:o,light:t}){let n=new ve({name:"Pennine firn · fractured ice and supraglacial till",side:J,fog:!0,uniforms:{...be.clone(ye.fog),sun:{value:t.sun},beam:t.solarRGB},vertexShader:`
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
      ${Ee}
      void main(){
        vec3 face=normalize(cross(dFdx(P),dFdy(P)));
        float block=step(.05,-bed.z), bank=smoothstep(.02,1.8,bed.z);
        vec3 n=normalize(mix(gl_FrontFacing?N:-N,face,.36+.64*block));
        vec2 f=stream.xy;
        vec2 p=P.xz+P.y*vec2(.31,.57);
        float drift=vein(f*vec2(13.,2.7));
        float chip=vein(p*.185+drift*3.);
        // Keep long ribbons of debris at distance; lose individual grains
        // before they start sparkling. The outer till thins into dirty snow.
        float fine=1.-smoothstep(1.,5.,length(fwidth(p)));
        float grit=mix(.5,vein(p*.54+chip*2.),fine);
        float streak=vein(vec2(f.x*93.+drift*3.,f.y*3.6)+chip*.32);
        float gravel=bed.x+.40*(streak-.5)+.31*(grit-.5)+.22*(chip-.5);
        float till=smoothstep(.12,.58,gravel);
        float moraine=mix(max(bed.y,smoothstep(.33,.74,gravel)),step(bed.z,0.),block);
        // Smaller tensile cracks thread the sculpted icefalls. Filter the
        // dark cores at grazing angles; leave a bright lip on one side.
        float phase=vein(vec2(f.x*52.+drift*2.,f.y*3.7)+chip*.28)
          +.26*vein(vec2(f.x*12.,f.y*10.)+drift)-.13;
        float aa=clamp(.42*fwidth(phase),.012,.31);
        float split=phase-.5;
        float stress=stream.z*(1.-block)*(1.-smoothstep(.14,.31,aa));
        float cut=stress*(1.-smoothstep(.018,.065+aa,abs(split)));
        float lip=stress*(1.-smoothstep(.035,.096+aa,abs(split-.138)));
        // Stream depth follows the actual depressed mesh even when the
        // smaller cuts have filtered away. Separate blue walls from the slot.
        float depth=stream.w+.47*cut;
        float wall=smoothstep(.012,.26,depth);
        float slot=smoothstep(.13,.58,depth);
        float hollow=max(.56*bed.y,.48*wall+.52*slot);
        float cap=lip*(1.-bank);
        float snow=smoothstep(.44,1.,n.y+.54*(drift-.5)+.42*(chip-.5)
          +.27*(streak-.5)-.39*stream.z-.7*hollow+.36*cap+.52*lip);
        vec3 firn=mix(vec3(.32,.59,.71),vec3(.89,.94,.99),snow);
        firn=mix(firn,vec3(.52,.52,.50),.61*till);
        firn=mix(firn,vec3(.13,.41,.55),wall);
        firn=mix(firn,vec3(.026,.109,.196),slot);
        vec3 rock=mix(vec3(.066,.058,.057),vec3(.33,.277,.225),.38*grit+.36*chip+.26*streak);
        // Scree at the contact, snow tongues and dipping outcrops higher up.
        float fold=vein(vec2(P.x*.013+P.z*.021,P.y*.067+P.x*.006)+chip*.42);
        float mantle=smoothstep(.53,.85,n.y+.54*(fold-.5)+.44*(chip-.5));
        vec3 slope=mix(rock*(.66+.69*fold),vec3(.74,.83,.93),mantle*smoothstep(1.94,2.55,bed.z));
        vec3 base=mix(mix(firn,rock,moraine),slope,bank)*(.84+.29*grit+.28*lip);
        hollow*=1.-.88*bank;

        // The high cirques catch direct light before the tongue. Project
        // broken ridge shadows across the valley as the sun changes bearing.
        float h=sun.y, day=smoothstep(-.162,.054,h), noon=smoothstep(.04,.41,h);
        vec2 shadow=vec2(dot(P.xz,vec2(-sun.z,sun.x)),dot(P.xz,sun.xz));
        float ribs=vein(shadow*vec2(.009,.0016))+.34*vein(shadow*vec2(.032,.006));
        float ridge=.146+.14*(ribs-.6)-.00062*P.y+.028*bed.y+.012*(chip-.5);
        float lit=smoothstep(ridge-.014,ridge+.012,h)*smoothstep(0.,.023,h)*(1.-.83*hollow);
        float ao=(1.-.51*hollow)*(.76+.21*drift+.14*chip-(.23*bed.y+.14*moraine)*(1.-bank));
        vec3 sky=vec3(.48,.67,.96)*(.073+.40*day+.22*noon)*ao*(.56+.46*max(n.y,0.));
        float mu=max(0.,dot(n,sun)+.14*(grit-.5));
        vec3 direct=mix(vec3(1.,.35,.24),beam,smoothstep(.025,.175,h))*lit;
        vec3 view=normalize(cameraPosition-P);
        float glint=max(0.,dot(n,normalize(sun+view)));
        float flash=pow(glint,87.)+.78*smoothstep(.91,.995,grit)*(.21+cap+lip);
        vec3 color=base*(sky+direct*(.085+mu*(1.52+.52*noon)));
        vec3 sheen=mix(direct,vec3(lit),.42);
        color+=sheen*(1.-till)*(1.-hollow)*(.51*flash+.10*cap+.12*lip);
        gl_FragColor=vec4(color,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        #include <fog_fragment>
      }`}),r=new ne($o(o),n);r.name="Grenzgletscher · Gorner confluence · Gornergletscher",e.add(r)}var{sin:ze,cos:Ae,PI:ue}=Math,ge=15857151,pe=4277331,_e=3618362,we=12430999,vo=14857579,D=-67,yo=-25.25;function ht(e,o,t){let n=[],r=[],p=[],s=[],a=new Y;function c(f,l,d,m,b,C=0,h=1){let T=n.length/3;a.set(b),n.push(...f,...l,...d,...m),p.push(C,f[1],h,l[1],h,d[1],C,m[1]);for(let x=0;x<4;x++)r.push(a.r,a.g,a.b);s.push(T,T+1,T+2),d!==m&&s.push(T,T+2,T+3)}function u(){let f=new oe;f.setAttribute("position",new re(n,3)),f.setAttribute("color",new re(r,3)),f.setAttribute("uv",new re(p,2)),f.setIndex(s),f.computeVertexNormals();let l=new ne(f,t);l.name=o,l.castShadow=l.receiveShadow=!t.isMeshBasicMaterial,e.add(l)}return{face:c,finish:u}}function Zo(){let e=new ae({vertexColors:!0,roughness:.96});return e.onBeforeCompile=o=>{o.vertexShader=`varying vec2 course;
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
      diffuseColor.rgb*=mix(block,vec3(.94),smoothstep(.32,1.5,px));`)},e}function Qo(e,o,t,n,r){let p=e?10:20,s;for(let[c,u,f,l]of[[-10.4,25,14,0],[-11.5,25.8,14.5,.38],[-15,26.7,15,.85],[-23,27,16,1.2],[-42,28,17,1.5],[-95,29,18,1]]){let d=[];for(let m=0;m<4*p;m++){let b=m%p*2/p-1,C=Math.floor(m/p),h=[b,1,-b,-1][C],T=[1,-b,-1,b][C];d.push([D+h*u+(r()*2-1)*l,c+(c===-95?0:(r()-.5)*l*4),-33+T*f+(r()*2-1)*l-Math.max(0,f-14)*1.35])}if(s)for(let m=0;m<d.length;m++){let b=(m+1)%d.length;t.face(d[m],d[b],s[b],s[m],new Y(c<-23?5591386:7367011).multiplyScalar(.55+r()*.65))}s=d}let a=[[D-25,-19],[D+25,-19],[D+25,-47],[D-25,-47]];a.forEach(([c,u],f)=>{let[l,d]=a[(f+1)%4];o.face([c,-10.4,u],[l,-10.4,d],[l,-7.3,d],[c,-7.3,u],8550769,0,Math.hypot(l-c,d-u))}),n(D,-7.52,-33,50.5,.58,28.42,pe),n(D,-7.13,-33,50.55,.26,28.48,ge)}function Yo(e,o,t,n,r){let s=n?12:22,a=(u,f,l)=>{let d=ze(u)*4.19,m=Ae(u)*(4.19+l)*Ae(f);return[e+d*Ae(t)+m*ze(t),o+Ae(u)*(4.19+l)*ze(f),yo-d*ze(t)+m*Ae(t)]};function c(u,f,l,d){for(let m=0;m<s;m++){let b=m*ue/s,C=(m+1)*ue/s;r.face(a(u,b,l),a(f,b,l),a(f,C,l),a(u,C,l),d)}}c(-.133,.133,0,1515308);for(let u of[-1,1]){let f=(d,m,b,C)=>u>0?c(d,m,b,C):c(-m,-d,b,C);f(.129,.155,.16,15922424),f(.102,.132,.08,5331301);for(let[d,m,b]of[[.102,0,.08],[.129,.08,.16],[.155,.16,.045]])for(let C=0;C<s;C++){let h=C*ue/s,T=(C+1)*ue/s,x=u>0?m:b,S=u>0?b:m;r.face(a(u*d,h,x),a(u*d,h,S),a(u*d,T,S),a(u*d,T,x),pe)}let l=n?5:9;for(let d=0;d<l;d++){let m=.15+(ue/2-.15)*d/l,b=.15+(ue/2-.15)*(d+1)/l;f(m,b,.045,d%2?11977165:13028821),d>0&&f(m-.01,m+.01,.075,7503759)}}}function Jo(e,o){let t=D,n=-24.2;o.rod([t,5,n],[t,12.2,n],.057,11908794),o.put("leaf",t,12.23,n,.12,.14,.12,vo);let r=new ae({side:J,flatShading:!0,roughness:.92});r.onBeforeCompile=p=>{p.uniforms.now=e.light.clock,p.vertexShader=`attribute vec3 field; varying vec2 clothUV; uniform float now;
`+p.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      clothUV=field.xy;
      float u=field.x, gust=9.*u-4.1*now+field.y*.93;
      float billow=u*(.32*sin(gust)+.13*cos(gust*2.2));
      transformed+=vec3(.45*billow+.08*u*sin(now*2.),u*(.11*cos(gust)+.07*sin(now*3.)),billow);`),p.fragmentShader=`varying vec2 clothUV;
`+p.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      vec2 q=abs(clothUV-.5);
      float mask=1.-max(smoothstep(.089,.099,min(q.x,q.y)),smoothstep(.306,.319,max(q.x,q.y)));
      diffuseColor.rgb=mix(vec3(.87,.006,.019),vec3(.98),mask);`)},st(e.root,"Kulm · Swiss cross",r,e.low?12:24,e.low?5:9,(p,s)=>[t+.06+2.4*p,12.08-2.67*s-.21*p,n-1.17*p,p,s,0])}function bo(e){let{root:o,low:t}=e,n=3100,r=()=>(n=Math.imul(1664525,n)+1013904223>>>0)/4294967296,p=ro(e,"Kulm · cornices and ironwork"),{box:s}=p,a=ht(o,"Kulm · gneiss",Zo()),c=ht(o,"Kulm · cut stone",new ae({vertexColors:!0,roughness:.86,flatShading:!0})),u=ht(o,"Kulm · rotating shutters",new ae({vertexColors:!0,roughness:.36,metalness:.48})),f=new Zt({vertexColors:!0}),l=ht(o,"Kulm · occupied rooms",f);Qo(t,a,c,s,r),n=1907;function d(h,T,x,S,_,i,v){let g=(A,M,F)=>[h+Ae(x)*A+ze(x)*F,S+M,T-ze(x)*A+Ae(x)*F];function y(A,M,F,B,G,P,k){let R=M-B/2,z=M+B/2,j=F-G/2,E=F+G/2;A.face(g(R,j,P),g(z,j,P),g(z,E,P),g(R,E,P),k)}y(c,0,0,_+.31,i+.34,.044,4537399),y(c,0,0,_+.15,i+.22,.061,2170660);let w=v?new Y(16758883).lerp(new Y(16769187),r()).multiplyScalar(.58+r()*.42):3621970;if(y(v?l:c,0,0,_,i,.083,w),y(c,0,0,.058,i,.105,_e),y(c,0,i*.18,_,.067,.11,_e),t&&y(c,0,i/2+.2,_+.48,.16,.09,we),!t){for(let A of[-1,1]){let M=A*(_/2+.18),F=M-.065,B=M+.065,G=-i/2-.12,P=i/2+.12;y(c,M,0,.13,i+.24,.21,10917507),c.face(g(F,G,-.09),g(F,G,.21),g(F,P,.21),g(F,P,-.09),7101777),c.face(g(B,G,.21),g(B,G,-.09),g(B,P,-.09),g(B,P,.21),7101777)}s(...g(0,i/2+.2,.06),_+.54,.16,.31,we,x),s(...g(0,-i/2-.2,.115),_+.49,.17,.32,we,x)}s(...g(0,-i/2-.082,.14),_+.45,.112,.36,ge,x)}let m=[[D-18,-22],[D+18,-22],[D+18,-36],[D-18,-36]];m.forEach(([h,T],x)=>{let[S,_]=m[(x+1)%4];a.face([h,-7.1,T],[S,-7.1,_],[S,5.2,_],[h,5.2,T],10521980,0,Math.hypot(S-h,_-T))});for(let h=0;h<4;h++){let T=-5.3+h*2.88;s(D,T-1.34,-29,36.28,.145,14.26,h?we:pe);for(let x=-5;x<=5;x++)x===0&&!h||d(D+x*2.67,-22,0,T,h?.98:1.42,h?1.53:1.75,r()<(h?.36:.8));for(let x of[-1,1])for(let S=0;S<2;S++)d(D+x*18,-31.05-3.07*S,x*ue/2,T,1,1.52,r()<.38)}s(D,4.84,-29,36.4,.23,14.5,we),s(D,5.2,-29,36.85,.51,14.92,pe),s(D,5.53,-29,36.94,.23,15,ge),s(D,5.99,-31,23,1.2,6,8484459),s(D,6.62,-31,23.55,.28,6.5,pe),s(D,6.83,-31,23.65,.19,6.58,ge);for(let h of[-1,1]){let T=D-11.85*h,x=D+11.85*h,S=-31+h*3.3;c.face([T,6.88,S],[x,6.88,S],[x,7.66,-31],[T,7.66,-31],h>0?ge:12241380);let _=[x,7.66,-31];c.face([x,6.88,S],[x,6.88,-31-h*3.3],_,_,pe)}for(let h of[-9,-4,5,9]){let T=D+h,x=h>0?-32:-30;s(T,7.43,x,1.04,1.95,1.23,9929841),s(T,8.41,x,1.28,.19,1.45,pe),s(T,8.54,x,1.32,.11,1.47,ge);for(let S of[-.3,.3])p.rod([T+S,8.5,x],[T+S,9.06,x],.164,_e)}for(let h of[-1,1]){let v=function(g,y,w,A,M,F){for(let B=0;B<S;B++){let G=2*ue/S,P=(B-.5)*G,k=P+G,R=i(k,y+w,M);g.face(i(P,y,A),i(k,y,A),R,M?i(P,y+w,M):R,F,P*_,k*_)}},T=D+18*h,x=h<0?9.15:8.65,S=t?16:32,_=4.38,i=(g,y,w)=>[T+ze(g)*w,y,yo+Ae(g)*w];v(a,-7.15,x+6.32,_,_,11312009);for(let g=0;g<5;g++){let y=-5.3+g*2.88;v(c,y-1.42,.24,_+.13,_,we);for(let w=-1;w<=4;w++){let A=w*ue/4*h;if((w===-1||w===4)&&g<4)continue;let[M,,F]=i(A,y,_);d(M,F,A,y,.86,1.45,r()<.33)}}v(c,x-1.22,.38,_,_+.27,we),v(c,x-.84,.15,_+.27,_+.27,pe),v(c,x-.69,.12,_+.27,4.05,ge),v(u,x-.59,.59,4.22,4.22,7239816),v(u,x-.12,.17,4.32,4.32,13159891),v(c,x,.02,4.22,0,pe),Yo(T,x,h<0?.72:.25,t,u)}if(!t)for(let h=0;h<4;h++)for(let T=-5;T<=5;T++)d(D+T*3,-36,ue,-5.3+h*2.88,1,1.52,r()<.31);s(D,-5.54,-21.9,2.28,2.95,.39,4797225);for(let h of[-1,1]){d(D+h*.48,-21.68,0,-5.33,.6,1.44,!0),s(D+h*1.53,-5.55,-20.46,.19,2.9,.19,_e);let T=D+h*8;s(T,-6.49,-20.33,3.07,.16,.57,7950650),s(T,-6.11,-20.58,3.07,.42,.11,9528906),s(T,-5.87,-20.58,3.09,.095,.17,ge);for(let x of[-1,1])s(T+x,-6.77,-20.33,.13,.56,.52,_e);for(let x=0;x<=10;x++)s(D+h*(2+2.2*x),-6.48,-19.24,.08,1.08,.08,_e);for(let x of[-6.35,-5.97])s(D+h*13,x,-19.24,22.1,.067,.07,_e)}s(D,-4.04,-21.05,3.72,.25,2.38,pe),s(D,-3.86,-21.05,3.76,.14,2.42,ge);for(let h=0;h<3;h++)s(D,-6.93+.14*h,-20.84-.23*h,2.88,.16,2.94-.46*h,we);s(D,-3.48,-21.78,2.5,.66,.16,_e);let b=[[0,.2],[.124,.105],[.124,-.105],[0,-.2],[-.124,-.105],[-.124,.105],[0,0]];["01236","12","012345","012345"].forEach((h,T)=>{for(let x of h){let[S,_]=b[x],i=x%3===0;s(D+(T-1.5)*.48+S,-3.48+_,-21.675,i?.27:.052,i?.05:.21,.06,vo)}}),Jo(e,p),p.finish(),a.finish(),c.finish(),u.finish(),l.finish();function C({sun:h}){let T=1-X(h.y,-.063,.12);f.color.setRGB(.057+.92*T,.078+.64*T,.137+.29*T)}return C(e.light),C}var vr=Math.PI/180,er=2*Math.PI,Be=(e,o,t)=>e+t*(o-e),To=e=>Math.max(0,Math.min(e,1));function H(e,o,t){let n=To((t-e)/(o-e));return n*n*(3-2*n)}function Nt(e){return()=>(e=1664525*e+1013904223>>>0)/4294967296}function gt(e,o){let t=Math.imul(e,1261560445)^Math.imul(o,472329787),n=Math.imul(t^t>>>14,2146121005);return(Math.imul(n^n>>>15,2221713035)>>>0)/2147483648-1}function ee(e,o){let t=Math.floor(e),n=Math.floor(o),r=H(t,t+1,e),p=H(n,n+1,o);return Be(Be(gt(t,n),gt(t+1,n),r),Be(gt(t,n+1),gt(t+1,n+1),r),p)}var vt=(e,o=e,t=0,n=1)=>new Y(e).lerp(new Y(o),To(t)).multiplyScalar(n),Ge=class{constructor(){Ye(this,"p",[]);Ye(this,"c",[]);Ye(this,"f",[]);Ye(this,"data",[])}v(o,t,n,r,p){let s=this.p.length/3;return this.p.push(o,t,n),typeof r=="number"&&(r=new Y(r)),this.c.push(r.r,r.g,r.b),p!==void 0&&this.data.push(p),s}patch(o,t,n,r=!1){let p=o+1;for(let s=0;s<=t;s++)for(let a=0;a<=o;a++){if(n(a/o,s/t,a,s),!a||!s)continue;let c=this.p.length/3-1,u=c-(r?1:p),f=c-(r?p:1);this.f.push(c,u,f,u,c-p-1,f)}}pole(o,t,n,r,p,s=5,a=!1){let c=new se(t[0]-o[0],t[1]-o[1],t[2]-o[2]).normalize(),u=Math.abs(c.z)<.91?new se(0,0,1):new se(1,0,0);u.cross(c).normalize();let f=new se().crossVectors(c,u),l=this.p.length/3;for(let d=0;d<s;d++){let m=er*d/s,b=Math.cos(m),C=Math.sin(m),h=u.x*b+f.x*C,T=u.y*b+f.y*C,x=u.z*b+f.z*C,S=this.v(o[0]+h*n,o[1]+T*n,o[2]+x*n,p);this.v(t[0]+h*r,t[1]+T*r,t[2]+x*r,p);let _=l+2*((d+1)%s);this.f.push(S,_,S+1),r>0&&this.f.push(_,_+1,S+1),a&&d>0&&d+1<s&&this.f.push(l,_,S,l+1,S+1,_+1)}}mesh(o,t,n,r=!1){let p=new oe,s=(u,f,l)=>p.setAttribute(u,new re(f,l));s("position",this.p,3),s("color",this.c,3),this.data.length&&s("field",this.data,1),p.setIndex(this.f),p.computeVertexNormals();let a=p.attributes.normal;for(let u=0;u<a.count;u++)a.getX(u)===0&&a.getY(u)===0&&a.getZ(u)===0&&a.setXYZ(u,0,1,0);let c=new ne(p,n??new Qt({vertexColors:!0,side:J}));return c.name=t,c.receiveShadow=c.castShadow=r,o.add(c),c}},tr=`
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
`;function So(e,o,{field:t=!1,surface:n="",motion:r="",uniforms:p={},declarations:s=""}={}){return e.customProgramCacheKey=()=>o,e.onBeforeCompile=a=>{Object.assign(a.uniforms,p);let c=`varying vec3 vStoneP;
${t?"varying float vField;":""}
${s}
`;a.vertexShader=c+(t?`attribute float field;
`:"")+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vStoneP = position;
${t?"vField = field;":""}
${r}`),a.fragmentShader=c+tr+a.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
${n}`)},e}var{abs:Co,sin:zt,cos:Mo,max:Xe,min:yt,hypot:or}=Math;function Ut(e,o){let t=yt(Me,Xe(Ue,e)),n=or(Xe(0,o-de(t)-.8,xe(t)-o-.8),e-t),r=H(0,9,n),p=ee(.095*e+.024*o,.04*o)+.33*ee(.32*e,.28*o),s=ce(t,Xe(xe(t)-.8,yt(de(t)+.8,o))),a=n*(.4+.29*r)+yt(n,46)*(.31*p+.13*zt(o*.15+.31*e)),c=H(-100,-91,e)*(1-H(-44,-34,e))*H(9,20,-o)*(1-H(55,73,-o));return Be(s-a*H(0,4,n),-7.3+.2*p,c)}function rr(){return So(new ae({vertexColors:!0,roughness:.88}),"gorner.windpack.5",{field:!0,surface:`
  vec2 uv=vStoneP.xz + vStoneP.y*vec2(.18,.67);
  float scour=grit(uv*vec2(1.2,5.)+grit(uv*.71));
  float chips=grit(uv*18.),spark=grit(uv*113.);
  float layers=grit(vec2(uv.x*.26,vStoneP.y*.62+.12*uv.y)+scour*.11);
  // Wind flutes narrow towards the crest. Filter them before they turn to stripes.
  float rib=uv.x*1.25+uv.y*4.8+scour*1.7+layers*2.;
  float wind=pow(.5+.5*sin(rib),4.)*(1.-smoothstep(.28,1.45,fwidth(rib)));
  vec3 face=normalize(cross(dFdx(vStoneP),dFdy(vStoneP)));
  float scarp=1.-smoothstep(.35,.83,face.y);
  float drift=grit(uv*vec2(.21,.64)+.36*layers);
  float cover=smoothstep(-.19,.13,vField+.25*scour+.23*chips+.43*layers-.57*scarp+.41*drift);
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
  snow*=1.-.14*tread-.26*boot-.096*wind*(1.-tread)+.115*drift;
  // The lower traverse has patches of exposed gravel, not another white stripe.
  mica*=mix(vec3(.78,.85,.96),vec3(1.17,1.06,.96),smoothstep(-.35,.32,layers+chips*.4));
  float crust=smoothstep(.43,.91,abs(vField-3.)+drift*.67)*tread;
  snow*=mix(vec3(1.),vec3(.78,.87,.96),crust*(.58+.8*layers));
  diffuseColor.rgb*=mix(mica,snow,cover);
 `})}function Fo({root:e,low:o,rock:t}){let n=Nt(12597),r=rr(),p=new ae({vertexColors:!0,metalness:.47,roughness:.37}),s=[],a=new Ge,c=new Ge,u=[],f=6911101,l=(i,v)=>v>0?de(i)+.8:xe(i)-.8;function d(i,v,g){let y=g-O(v),w=ce(v,g),A=y-Z(v),M=$(v)-g-he(v),F=H(-.35,2.4,A)*H(-1.6,1.4,M),B=H(.2,3.2,A),G=1-H(.45,2,Co(g-$(v))),P=3+Xe(-1.75,yt(1.75,y)),k=.23+.46*ee(v*.38,g*.65)+.21*ee(v*1.12,g)-.28*G-.86*F,R=H(-.5,.8,Xe(xe(v)-g,g-de(v)));i.v(v,w,g,vt(14213100,10859980,R+.58*B,.96+.08*ee(v,g)-.22*F),Be(P,k,B))}let m=i=>i<-31&&i+34>-145?o?68:102:o?34:68;for(let i=Ue;i<Me;i+=34){let v=i<-31&&i+34>-145,g=new Ge,y=v?o?48:64:o?16:32,w=m(i);g.patch(w,y,(F,B)=>{let G=i+34*F;d(g,G,Be(l(G,-1),l(G,1),B))});let A=g.mesh(e,"Ridge · compressed snow",r);A.receiveShadow=!0;let M=[];for(let F of[-1,1]){let B;for(let G=0;G<=17;G++){let P=i+2*G,k=l(P,F),R=ce(P,k),z=N=>[P,R+N,k],j=F>0&&pt(P)>.5?he(P)>4.2:Z(P)>6.25,E=j?.046:.053;G&&(a.pole(z(-.24),z(1.02),E,E,j?f:8871490,6,!0),a.pole(z(.83),z(.96),E+.002,E+.002,F>0&&Ne(P)>0?15972679:j?11322067:13848630,6),a.pole(z(.99),B(.99),j?.039:.013,j?.039:.013,10530487,o?4:7),a.pole(z(.49),B(.49),.012,.012,f,4),j&&a.pole(z(-.035),B(-.035),.17,.17,7829111,6,!0)),B=z}for(let G=0;G<(o?24:57);G++){let P=i+34*n(),k=.07+n()**3*1.8,R=l(P,F)+F*(1.05+2.6*k+n()**2*8),z=Ut(P,R);M.push([P,z,R,k,.72*k,k*.69,n()<.35?10726580:6840159,n()*2])}}for(let F of t(M))s.push([i+17,F])}let b=new Ge,C=new Ge,h=Nt(6792976);function T(i,v){let g=Ne(i),y=H(1.1,6,g),w=ee(.21*i,1.7*v),A=ee(.85*i,3.2*v),M=O(i)+Z(i),F=v<.48?.07+v*1.32:.7+(v-.48)*.48,B=M+g*(F+.028*w+.017*A),G=H(0,.46,v)*H(.97,.58,v),P=ce(i,B)-.32+y*G*(2.48+1.13*w+.4*A),k=.36*ee(.11*i,1.5*P-.12*i)+.36*A;b.v(i,P,B,vt(9734787,6512485,.5+k,.9+.14*w),.2+k-.75*H(.5,.7,v)+.17*w)}b.patch(o?142:284,o?10:18,(i,v)=>T(-133+89*i,v)),b.mesh(e,"Kulm · schist windbreak",r,!0);for(let i=-133;i<-44;i+=2.75){if(Ne(i)<1.6)continue;let v=O(i)+Z(i)+.41,g=ce(i,v),y=.88+.28*h();C.pole([i,g-.17,v],[i,g+y,v],.041,.038,6768439,5,!0),C.pole([i,g+y-.23,v],[i,g+y,v],.044,.042,13123380,5,!0),C.pole([i,g+y-.14,v],[i,g+y-.08,v],.045,.045,15528951,5)}C.mesh(e,"Kulm · winter route stakes",p,!0);for(let i of[Ue,Me]){let v=l(i,-1),g=9;for(let y=0;y<=g;y++){let w=Be(v,l(i,1),y/g),A=ce(i,w),M=F=>[i+Math.sign(i)*.65,A+F,w];if(a.pole(M(-.38),M(1),.048,.048,f,6,!0),y<g)for(let F of[.48,1])a.pole(M(F),[M(F)[0],M(F)[1],w+(l(i,1)-v)/g],.03,.03,11122624,6)}}for(let[i,v,g]of[[-9,1,265],[5,1,139],[1,-1,347],[157,1,144],[-115,1,165]]){let y=l(i,v)+.15*v,w=ce(i,y),A=g*Math.PI/180,M=(B,G,P)=>[i+B*zt(A)+G*Mo(A),w+P+.11*B,y-B*Mo(A)+G*zt(A)],F=(B,G,P,k)=>a.pole(B,G,P,P,k,o?6:12,!0);F(M(0,0,-.23),M(0,0,.19),.17,f),F(M(0,0,0),M(0,0,1.42),.08,4541265),F(M(0,-.16,1.41),M(0,.16,1.41),.115,9790788);for(let B of[-.081,.081])F(M(-.18,B,1.52),M(.22,B,1.52),.081,6781575),F(M(.21,B,1.52),M(.226,B,1.52),.065,1653577),F(M(-.27,B,1.52),M(-.17,B,1.52),.044,2566453)}a.mesh(e,"Viscope · crest rail",p,!0);let x=o?18:32;function S(i,v){let g=Ut(i,v),y=ee(i*.073,v*.107),w=Xe(v-de(i),xe(i)-v),A=.46+.73*y+.3*ee(.31*i,.14*v)-.49*H(5,40,w);c.v(i,g,v,vt(10660540,16251135,.56+.35*y),w<1?.86:A)}let _=(i,v,g)=>l(i,g)+g*480*v**2.52;for(let i of[-1,1]){for(let y=Ue;y<Me;y+=34)c.patch(m(y),x,(w,A)=>{let M=y+34*w;S(M,_(M,A,i))},i<0);let v=i*Me,g=i<0?o?48:64:o?16:32;c.patch(x,2*x+g,(y,w,A,M)=>{let F=M<x?_(v,1-M/x,-1):M>x+g?_(v,(M-x-g)/x,1):O(v)+(Z(v)+.8)*(2*(M-x)/g-1);S(v+i*440*y**2.25,F)},i<0);for(let y=0;y<(o?120:310);y++){let w=n()*600-300,A=i*(40+n()*215),M=Ut(w,A),F=1+n()*6;A<0&&A>-80&&w>-107&&w<-28||A>0&&A<de(w)+F*2+2||u.push([w,M-F*.5,A,F*1.65,F*1.14,F*.82,n()<.53?7629674:9607073,n()])}}return c.mesh(e,"Ridge · schist apron",r),t(u),i=>{if(i)for(let[v,g]of s)g.visible=Co(v-i.position.x)<(o?72:110)}}var{sin:Pe,cos:nr,abs:_o,max:Gr,min:Pr,exp:wo,hypot:Ao}=Math;function ar(e){return new ve({name:"Pennine schist · wind-loaded bowls",side:J,fog:!0,uniforms:{...be.clone(ye.fog),sun:{value:e.sun},beam:e.solarRGB},vertexShader:`
      #include <fog_pars_vertex>
      attribute vec3 field;
      varying vec3 P,N,F;
      void main(){
        P=position; N=normal; F=field;
        vec4 mvPosition=modelViewMatrix*vec4(P,1.);
        gl_Position=projectionMatrix*mvPosition;
        #include <fog_vertex>
      }`,fragmentShader:`
      #include <fog_pars_fragment>
      uniform vec3 sun,beam;
      varying vec3 P,N,F;
      ${Ee}
      void main(){
        vec3 face=normalize(cross(dFdx(P),dFdy(P)));
        vec3 n=normalize(N+vec3(0.,.00001,0.));
        n=normalize(mix(dot(n,face)<0.?-n:n,face,.19));
        float level=clamp(F.y,0.,1.);
        // Two oblique projections break up radial ribs without an azimuth seam.
        vec2 slope=P.xz+P.y*vec2(.39,-.62);
        float drift=vein(slope*.013);
        float buckle=vein(P.zx*.032+P.y*.037+drift*1.9);
        float dip=P.y+.16*P.x-.11*P.z+16.*drift+4.*buckle;
        vec2 wall=vec2(.74*P.x-.67*P.z+8.*buckle,dip);
        float fault=vein(vec2(.64*P.z+.77*P.x,dip)*vec2(.049,.034)+drift);
        float shale=vein(wall*vec2(.029,.145)+fault*1.7);
        float grainSize=length(fwidth(P));
        float grit=mix(.5,vein(slope*.26+shale),1.-smoothstep(1.4,5.,grainSize));
        float trap=.41*drift+.32*buckle+.27*fault-.5;
        float grade=mix(n.y,face.y,.13);
        float cover=.76*grade+.54*F.x+.13*level+.72*trap+.24*(shale-.5)+.15*(grit-.5);
        float snow=smoothstep(.48,.69,cover)*smoothstep(.04,.39,grade+.21*trap);
        float ice=smoothstep(.49,.96,F.x)*(.32+.48*buckle);
        vec3 rock=mix(vec3(.065,.065,.083),vec3(.245,.218,.202),shale)*(.71+.56*fault);
        vec3 firn=mix(vec3(.87,.93,.99),vec3(.34,.65,.79),ice);
        vec3 base=mix(rock,firn,snow)*(.87+.23*grit+.18*trap);
        // Keep the local clearance field: summit glow precedes valley light.
        float h=sun.y, day=smoothstep(-.162,.054,h), high=smoothstep(.04,.41,h);
        float openSky=smoothstep(-.35,.48,h*57.296-F.z-.36*trap);
        float dawn=1.-smoothstep(.014,.154,h);
        float mu=dot(n,sun)+.13*trap;
        vec3 sky=vec3(.386,.59,.96)*(.073+.39*day+.21*high)*(.53+.44*max(n.y,0.)+.16*level);
        vec3 rose=mix(beam,vec3(1.,.224,.182),.73*dawn)*openSky;
        float wrap=dawn*smoothstep(-.34,.41,mu)*smoothstep(.59,.98,level);
        float direct=(.79+.82*day+.54*high)*max(0.,mu);
        gl_FragColor=vec4(base*(sky+rose*direct)+(.05+.42*wrap)*level*snow*rose,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        #include <fog_fragment>
      }`})}function sr(e,o){let{low:t}=e;ct(e,"Nordend · Dufourspitze · Lyskamm",o,[[86,-5,1780],[92,3.9,1800],[102,3.6,1860],[109,3.72,1840],[111,3.8,1760],[113,4.14,1590],[115,6.18,1600],[116.4,7.61,1540],[117.9,7.82,1515],[119,8.55,1500],[120.8,9,1492],[122.1,9.42,1470],[123.4,9.83,1445],[124.32,10.48,1450],[124.8,10.19,1460],[125.9,9.63,1464],[126.8,9.72,1470],[127.8,10.05,1473],[128.64,10.54,1478],[129.16,10.21,1478],[129.72,9.65,1500],[131.2,9.23,1530],[131.76,8.9,1540],[133,8.39,1565],[134,7.72,1600],[135,7.31,1670],[136.4,7.66,1730],[138.7,7.01,1770],[140.1,7.26,1810],[141.8,6.73,1700],[143.5,7.17,1610],[145,8.13,1510],[147.3,9.59,1450],[149.36,10.32,1410],[151.6,9.68,1390],[154,10.14,1330],[157.2,9.08,1325],[161,7.85,1360],[164.3,7.4,1360],[167,6.3,1440],[171,1,1450],[177,-7,1520]],t?[2.7,27,.18]:[4.2,46,.18],(r,p,s,a)=>{let c=wo(-(((r-135)/6.3)**2))+.85*wo(-(((r-117)/8)**2)),u=r+1.7*Pe(r*.38)*a+.79*L(r*.26,a*5)+.36*L(r*.61,a*9),l=(_o(L(u*.34,1+a*3.6))+.41*_o(L(u*.97,a*6))+.14*L(u*2.3,a*12)-.54)*(1-.52*c)*Pe(a*3.08)**.64,d=.044*Pe(a*30+s*.01)*c*Pe(a*3.14),m=s*(1-.52*a-.052*l+d),b=V(p,-18,a**1.22)-1.29*l-1.07*c*a,C=.46+c*.3+d*2.6-.51*X(a,.24,.64)-.47*l;return[m,b,C,1.04-1.61*a,-1.4+a*11+c*.53,1.3*a*Pe(r*.25)]}),ct(e,"Castor · Pollux · Breithorn",o,[[151,-9,1360],[158,4.65,1370],[163,7.63,1280],[168,7.45,1270],[173.5,9.12,1190],[177,7.99,1150],[180,8.42,1100],[182.4,9.5,1070],[186.2,7.77,1020],[190.2,8.25,1010],[194,10.18,990],[196.8,9.78,995],[199.4,10.34,1e3],[202.7,9.95,1005],[206.2,10.64,986],[209,10.6,975],[211.4,10.88,977],[214,10.3,970],[217,8.76,990],[221,7.65,1020],[225,6.87,1070],[228,7.44,1130],[230,6.89,1160],[233,4.64,1180],[239,3.67,1450],[248,-3,1430]],t?[1,16,.25]:[1.65,23,.25],(r,p,s,a)=>{let c=L(.29*r+Pe(5*a)*.46,4*a)+.32*L(.94*r,a*4),u=Pe(3.14*a)*(c+.37*L(.52*r+2*a,a*8));return[s*(1-.58*a+u*.073),V(p,-23,a**1.28)+u,.45+.1*c-.32*a,1-a*1.5,-1.27+10*a,2*a]}),ct(e,"Mattertal · Weisshorn · Dom · Findel",o,[[205,-6,1970],[222,4,1800],[235,3.6,1660],[244,3.98,1700],[252,3.23,1970],[260,2.5,2120],[268,1.36,2400],[277,3.2,2070],[284,3.89,1950],[292,5.41,1810],[296,4.14,1740],[301,5.12,1730],[307,4.62,1860],[314,5.55,2010],[317,4.54,2100],[323,4.2,2090],[330,4.36,2180],[334,4.5,2150],[338.2,5.54,2060],[343,4.6,2240],[352,1.24,2440],[360,1.6,2250],[368,2.1,2100],[374,3.59,2030],[382,5.44,1970],[384.8,6,1950],[390,4.73,1900],[396,4.3,1840],[405,2.4,1750],[410,2.47,1780],[417,5.72,1640],[420,6.4,1690],[422,4.93,1710],[425,6.01,1680],[429,6.15,1640],[431,5.1,1590],[437,3.27,1600],[443,5.62,1510],[447,5.05,1440],[449,4,1440],[451,4.56,1430],[454,3.94,1470],[468,3.69,1480],[478,-8,1490]],t?[.94,10,.38]:[1.52,15,.38],(r,p,s,a)=>{let c=L(.33*r+a*.34,3*a)+.44*L(r*.98,5*a);return[s*(1-.69*a+.1*Pe(a*3.14)*c),V(p,-24,a**1.27)+c*a*2,.41-a*.51+.12*c,.71-a,-.94+9*a,3*a*nr(r*.13)]})}function cr(){let e,o="능선 산책";function t(n,r){n.clear(),e?.remove(),e=document.createElement("dialog"),e.id="gornergratTrail",e.setAttribute("aria-label","고르너그라트 능선"),e.style.cssText="background:#101e32;color:#fff5de;border:1px solid #d6c7a8;border-radius:18px;width:min(355px,90vw);max-height:83dvh;padding:18px;box-sizing:border-box;overflow:auto;margin:auto",e.innerHTML='<strong style="font-size:18px">고르너그라트 능선</strong><p style="font-size:13px;color:#c6d8d4;line-height:1.55">서쪽 봉우리에 먼저 빛이 들고, 동남쪽에서 해가 보여요.<br>눈 능선은 위쪽, 바위길은 빙하 쪽으로 내려가요.<br>직접 움직이면 안내가 멈춰요.</p>';let p=r.x>=Te?0:r.x<=Se?3:null,s={8:"남쪽 · 바위길",7:"서쪽 · 눈 능선",3:"일출과 첫빛",4:"동쪽 · 설벽"};for(let a of[...p===null?[]:[-2],3,2,8,9,10,7,11,1,0,4,6,5,-1]){if(s[a]){let f=document.createElement("div");f.textContent=s[a],f.style.cssText="font-size:12px;color:#9ed2ea;margin:14px 0 6px",e.append(f)}let c=document.createElement("button"),u=a===-2?{...He[p],via:"ledge",title:p?"바위길로 일출 전망점까지":"바위길로 서릉 끝까지"}:He[a];if(c.style.cssText="color:inherit;background:#ffffff0c;border:1px solid #ffffff24;display:flex;align-items:center;justify-content:space-between;width:100%;border-radius:10px;min-height:42px;font-size:14px;padding:7px 12px;margin-top:5px",u){a===-2?(c.dataset.loop="ledge",c.style.background="#285875"):c.dataset.stop=a,c.textContent=u.title;let f=document.createElement("span");f.style.color="#ffd396";let l=Rt(r,u).reduce((d,m,b,C)=>d+Ao(m.x-(C[b-1]||r).x,m.z-(C[b-1]||r).z),0);f.textContent=l<.15?"현재 위치":`${Math.round(l)} m`,c.append(f)}else c.textContent="닫기";c.onclick=()=>{e.close(),u&&n.walk(u)},e.append(c)}document.body.append(e),e.showModal()}return{label:o,route:Rt,open:t,outlook:n=>He.find((r,p)=>p!==3&&Ao(n.x-r.x,n.z-r.z)<1.3),dispose(){e?.remove()}}}function Bo(e){let o=ar(e.light);sr(e,o),po(e),go(e);let t=bo(e),n=Fo(e),r=cr();return no(e,"Blown summit flour",[[...ke(265.66,2300,7.98),-42,4,-58,8],[...ke(124.3,1448,10.46),-71,5,-43,9],[...ke(149.4,1408,10.26),-55,3,-29,7]]),{height:ce,nav:io,trail:r,offset:-4,dualLight:!0,photo:{...He[2],first:!0},tick(p){t(p),n(e.camera)},dispose(){r.dispose()}}}worldResult=Bo(worldContext);worldResult.schedule={dawn:1798786005346,rise:1798787445346,contact:1798790998849,full:1798791183233,end:1798791939355};
return worldResult}
