/*gornergrat*/export function build(worldContext){let worldResult;
var Do=Object.defineProperty;var ko=(e,o,t)=>o in e?Do(e,o,{enumerable:!0,configurable:!0,writable:!0,value:t}):e[o]=t;var Je=(e,o,t)=>ko(e,typeof o!="symbol"?o+"":o,t);var Wt=z("BoxGeometry");var De=z("BufferAttribute"),ae=z("BufferGeometry");var J=z("Color");var Gt=z("CylinderGeometry");var Kt=z("DataTexture");var ee=z("DoubleSide");var se=z("Float32BufferAttribute"),Xt=z("FloatType");var $t=z("IcosahedronGeometry");var Zt=z("InstancedMesh");var Qt=z("MathUtils");var ce=z("Mesh"),Yt=z("MeshBasicMaterial");var Jt=z("MeshLambertMaterial");var te=z("MeshStandardMaterial");var eo=z("Object3D");var to=z("Quaternion");var oo=z("RedFormat");var be=z("ShaderMaterial");var ro=z("SphereGeometry");var ye=z("UniformsLib"),Te=z("UniformsUtils");var Pt=z("Vector2"),ie=z("Vector3");function z(e){return worldContext.T[e]}var de=Math.PI/180,{lerp:O,smoothstep:X}=Qt,{sin:Rt,cos:Eo,floor:no,abs:fr}=Math,ct=(e,o)=>{let t=Math.imul(e,1597334677)^Math.imul(o,3812015801);return t=Math.imul(t^t>>>15,2246822519),((t^t>>>13)>>>0)/2147483648-1};function L(e,o){let t=no(e),a=no(o),n=e-t,m=o-a;return n*=n*(3-2*n),m*=m*(3-2*m),O(O(ct(t,a),ct(t+1,a),n),O(ct(t,a+1),ct(t+1,a+1),n),m)}function Ee(e,o,t){return[o*Rt(e*de),1.65+o*Math.tan(t*de),-o*Eo(e*de)]}function it(e,o,t,a,n,m,c="field"){let r=(a+1)*(n+1),i=new Float32Array(3*r),d=new Float32Array(3*r),f=new(r>65535?Uint32Array:Uint16Array)(6*a*n);for(let x=0,b=0,C=0;x<=n;x++)for(let h=0;h<=a;h++,b++){let T=m(h/a,x/n,h,x);for(let s=0;s<3;s++)i[b*3+s]=T[s],d[b*3+s]=T[s+3];if(h===a||x===n)continue;let u=b+a+1;f[C++]=b,f[C++]=u,f[C++]=b+1,f[C++]=b+1,f[C++]=u,f[C++]=u+1}let l=new ae;l.setAttribute("position",new De(i,3)),l.setAttribute(c,new De(d,3)),l.setIndex(new De(f,1)),l.computeVertexNormals();let v=new ce(l,t);return v.name=o,e.add(v),v}function lt(e,o,t,a,[n,m,c],r){let i=[];for(let d=1;d<a.length;d++){let[f,l,v]=a[d-1],[x,b,C]=a[d],h=Math.ceil((x-f)*n);for(let T=0;T<h;T++){let u=T/h,s=O(f,x,u),p=Rt(Math.PI*u)*c*(L(s*1.7,8)+.49*L(s*5.9,3)+.24*L(s*11,6));i.push([s,O(l,b,u)+p,O(v,C,u)])}}return i.push(a[a.length-1]),it(e.root,o,t,i.length-1,m+2,(d,f,l,v)=>{let[x,b,C]=i[l],h=Math.max(0,(v-2)/m),[T,u,s,p,g,F=0]=r(x,b,C,h);return v<2&&(T+=(2-v)*C*.13,u-=v?5:30),[...Ee(x+F,T,u),s,p,g]})}var ze=`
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
`,zo=e=>({...Te.clone(ye.fog),solarDir:{value:e.sun},solarTint:e.solarRGB,freeTime:e.clock}),Io=`
  #include <fog_pars_vertex>
  attribute vec3 field;
  varying vec3 vField, vP, vN;
  void main(){
    vField=field; vP=position; vN=normal;
    vec4 mvPosition=modelViewMatrix * vec4(position,1.);
    gl_Position=projectionMatrix * mvPosition;
    #include <fog_vertex>
  }
`,No=`
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    #include <fog_fragment>
  }
`;function ao(e,o,t=!0,a={}){let n=new Map,m=new eo,c=new ie(0,1,0);function r(f,l,v,x,b,C,h,T,u=0,s=0,p=0){m.position.set(l,v,x),m.scale.set(b,C,h),u?.isQuaternion?m.quaternion.copy(u):m.rotation.set(p,u,s,"YXZ"),m.updateMatrix(),n.has(f)||n.set(f,[]),n.get(f).push([m.matrix.clone(),new J(T)])}function i(f,l,v,x){let b=new ie(l[0]-f[0],l[1]-f[1],l[2]-f[2]),C=b.length();C&&r("rod",(f[0]+l[0])/2,(f[1]+l[1])/2,(f[2]+l[2])/2,v,C,v,x,new to().setFromUnitVectors(c,b.normalize()))}function d(){let f=new te({roughness:.79,...a});for(let[l,v]of n){let x=l==="rod"?new Gt(1,1,1,e.low?4:6,1,!0):l==="round"?new Gt(1,1,1,e.low?12:24):l==="leaf"?new $t(1,0):l==="dome"?new ro(1,e.low?16:32,e.low?7:12,0,Math.PI*2,0,Math.PI/2):new Wt,b=new Zt(x,f,v.length);b.name=o+" · "+l,v.forEach(([C,h],T)=>{b.setMatrixAt(T,C),b.setColorAt(T,h)}),b.castShadow=t,b.receiveShadow=t,e.root.add(b)}return n.clear(),f}return{put:r,rod:i,finish:d,box:(...f)=>r("box",...f)}}function so(e,o,t){let a=new be({uniforms:zo(e.light),side:ee,depthWrite:!1,transparent:!0,forceSinglePass:!0,fog:!0,vertexShader:Io,fragmentShader:`
      #include <fog_pars_fragment>
      uniform float freeTime;
      uniform vec3 solarDir,solarTint;
      varying vec3 vField;
      ${ze}
      void main(){
        float t=freeTime*.27, x=vField.x, y=vField.y;
        vec2 f=vec2(5.1*x-t,1.53*y+vField.z);
        float billow=vein(f)+.43*vein(f*3.7+vec2(t,-t*.37));
        float center=abs(y+.48*(billow-.58));
        float a = smoothstep(.0,.08,x)*(1.-smoothstep(.15,1.,x))*(1.-smoothstep(.07,.78,center));
        float day=smoothstep(-.14,.045,solarDir.y);
        vec3 c=mix(vec3(.085,.136,.241),vec3(.65,.8,1.)+solarTint*.47,day);
        gl_FragColor=vec4(c,.48*a*smoothstep(.26,1.06,billow));
        ${No}`});t.forEach(([n,m,c,r,i,d,f],l)=>{let v=it(e.root,o,a,10,2,(x,b)=>[n+r*x,m+i*x+f*(b*2-1)*(.28+.72*x)+Rt(x*7+l)*f*.11,c+d*x,x,2*b-1,9*l+.4]);v.userData.noHorizon=!0})}var{abs:Fe,cos:He,sin:Ve,hypot:pt,PI:Uo,min:io,max:et}=Math,Ne=-170,we=170,Ie=e=>e<0?0:e>1?1:e*e*(3-2*e),xe=(e,o,t)=>Fe(e-o)>=t?0:.5+.5*He((e-o)*Uo/t);function U(e){return Ie((Fe(e)-8)/40)*(e<0?5+4*Ve(e*.078)+3*He(.13*e):-11+7*He(.058*e)+3*Ve(.15*e))}function Z(e){return 4.35+9.5*(1-Ie((Fe(e)-12)/22))+4.9*xe(e,-162,18)+4.5*xe(e,-111,16)+3.8*xe(e,-65,14)+4.5*xe(e,69,16)+4*xe(e,113,13)+5*xe(e,164,17)}var Se=-31,Ce=-145,ut=e=>Ie((Se-e)/27)*Ie((e-Ce)/26),j=e=>U(e)+ut(e)*(19.5+2.4*Ve(.127*e)+1.1*He(.24*e)),oe=e=>3.3+1.35*xe(e,-56,9)+1.5*xe(e,-81,11)+2*xe(e,-117,10),Me=e=>j(e)-oe(e)-U(e)-Z(e),ge=e=>et(U(e)+Z(e),j(e)+oe(e)),he=e=>U(e)-Z(e);function re(e,o){let t=Fe(e),a=e<0?-26:-12,n=o-U(e);return-.036+a*Ie((t-17)/160)+1.6*Ve(.063*e)*Ie((t-23)/56)-32e-5*n*n+.018*Ve(e*.43)*He(o*.81)+.009*Ve(o*.93)-(2.9+.35*He(e*.14))*ut(e)*Ie((n-Z(e))/10)}function Lt(e,o){return e>=Ne&&e<=we&&Number.isFinite(e)&&Number.isFinite(o)&&(Fe(o-U(e))<=Z(e)+1e-7||Fe(o-j(e))<=oe(e)+1e-7)}var co=e=>et(Ne,io(we,e)),ft=(e,o)=>o>U(e)+Z(e)+1e-7||o>=(U(e)+j(e))*.5&&Fe(o-j(e))<=oe(e)+1e-7&&j(e)>U(e);function qo(e,o,t){let a=et(1,Math.ceil(pt(o,t)/.13));o/=a,t/=a;for(let n=0;n<a;n++){let m=co(e.x+o),c=e.z+t,r=ft(e.x,e.z);if(Lt(m,c)&&(Me(m)<=0||Me(e.x)<=0||ft(m,c)===r)){e.x=m,e.z=c;continue}let i=Me(m)<=0,d=i?c<he(m)?he:ge:r?c<j(m)?l=>j(l)-oe(l):ge:c>U(m)?l=>U(l)+Z(l):he,f=(d(e.x+.05)-d(e.x-.05))*10;e.x=co(e.x+(o+f*(c-d(e.x)))/(1+f*f)),e.z=d(e.x)}}function lo(e,o,t,a){let n=Math.ceil(pt(t,a)/.14);for(let m=1;m<=n;m++)if(!Lt(e+t*m/n,o+a*m/n))return(m-1)/n;return 1}var po={valid:Lt,move:qo,sight:lo},je=[[-162,"서릉 끝 · 마터호른",265.6,5,21],[-111,"고르너 빙하 합류부",165,-8,35],[-6,"서쪽 · 마터호른 첫빛",265.66,4,16],[0,"동남쪽 · 몬테로사 일출",134,7,21],[69,"동릉 눈길",90,1,46],[164,"몬테로사 전망대",132,6,26],[113,"브라이트호른 설벽",213,0,32],[-65,"쿨름 천문대",357,10,48]].map(([e,o,t,a,n])=>({x:e,z:e===-6?8:U(e)+(e===-111||e===113?Z(e)-.55:e===-65?5:0),title:o,az:t,pitch:a,fov:n}));for(let[e,o,t,a,n]of[[-56,"쿨름 아래 바위문",249,-7,49],[-81,"바람막이 돌길",254,-7,48],[-117,"빙하 굽이 전망턱",165,-10,40],[-92,"눈바람 능선",265.7,5,27]])je.push({x:e,z:e===-92?U(e):j(e)+(e===-117?oe(e)-.9:0),title:o,az:t,pitch:a,fov:n});function Dt(e,o){let t=e.x,a=o.x,n=ft(t,e.z),m=ft(a,o.z),c=[];if(!o.via&&pt(a-t,o.z-e.z)<6&&lo(t,e.z,a-t,o.z-e.z)===1)return[o];function r(i,d,f){let l=et(1,Math.ceil(Fe(d-i)/1.4));for(let v=0;v<=l;v++){let x=i+(d-i)*v/l,b=f(x),C=c.at(-1)||e;pt(x-C.x,b-C.z)>.04&&c.push({x,z:b})}}if(n!==m){let i=t+a>Se+Ce?Se:Ce;r(t,i,n?j:U),r(i,a,m?j:U)}else if(o.via==="ledge"&&!n&&et(t,a)>=Se&&io(t,a)<=Ce){let[i,d]=t>a?[Se,Ce]:[Ce,Se];r(t,i,U),r(i,d,j),r(d,a,U)}else r(t,a,n?j:U);return c.push(o),c}var{abs:kt,min:Ke,max:_e,sin:Oo,exp:Vo,hypot:fo}=Math,[zt,le,It]=Ee(265.66,2300,7.98),We=e=>Vo(-e*e);function mt(e,o=124){let t=X(-Math.cos(o*Math.PI/180),-.45,.47);return O(O(-.24,.4,t),O(4.11,5.6,t),_e(0,1-e/le))}var dt=[[9,4,10,8,-4,-14,-3,-19,11],[17,7,17,14,-7,-20,-8,-26,19],[31,14,25,23,-13,-24,-21,-35,26],[53,18,35,38,-27,-31,-39,-52,36],[67,21,41,54,-32,-45,-46,-74,46],[79,26,49,57,-34,-46,-51,-90,57],[102,36,60,77,-45,-54,-67,-116,82],[130,47,75,102,-58,-65,-85,-147,98],[146,51,81,115,-63,-78,-99,-159,113],[158,55,91,128,-77,-96,-122,-191,128],[164,62,99,149,-83,-119,-143,-199,127],[176,66,104,163,-85,-133,-150,-211,137],[202,88,124,193,-100,-160,-182,-245,163],[227,112,142,219,-112,-181,-212,-304,194],[252,131,155,243,-128,-229,-234,-376,212],[278,169,182,320,-144,-241,-265,-444,248],[320,221,207,416,-170,-263,-318,-521,280],[389,314,296,524,-201,-306,-379,-617,355],[512,438,441,649,-270,-399,-498,-720,505],[795,580,660,770,-420,-548,-690,-844,758]];function Ho(e){let o=e?[76,38,18,18]:[128,64,32,32],t=o.reduce((l,v)=>l+v),a=e?104:163,n=t*(a+1),m=n+5,c=new Float32Array(m*3),r=new Float32Array(m*3),i=[];function d(l,v,x,b,C,h,T){c[l*3]=zt+v,c[l*3+1]=x,c[l*3+2]=It+b,r[l*3]=C,r[l*3+1]=h,r[l*3+2]=T}for(let l=0;l<=a;++l){let v=l/a,x=9+268*v+518*v**10,b=0;for(;b<dt.length-2&&dt[b+1][0]<x;)++b;let C=dt[b],h=dt[b+1],T=(x-C[0])/(h[0]-C[0]),u=C.map((y,M)=>O(y,h[M],T)),s=le-x,p=X(x,4,108),g=X(x,190,347),F=Ke(.11*x,3+.058*x),S=0;for(let y=0;y<4;++y){let M=1+y*2,w=1+(y+1)%4*2;for(let _=0;_<o[y];++_,++S){let A=_/o[y],B=O(u[M],u[w],A),G=O(u[M+1],u[w+1],A),R=fo(B,G),k=Oo(Math.PI*A),P=L(.039*B+.016*s,.046*G),V=A*8+.23*P+.0035*s+13*y,Q=kt(L(V,.009*s)+.29*L(2.7*V,.026*s)),q=We(Q*5.3),I=kt(L(V*2.14,.018*s+4)),Y=L(B*.105-G*.091,s*.21),H=s+.168*G-.08*B+2.8*P+1.1*Y,E=We((H-236)/5)+We((H-145)/7)+.63*We((H-102)/4),K=L((B-G)*.041,H*.127),ne=We(fo(B-u[3],G-u[4])/(3+.033*x)),N=y===1?We((A-.115)*12):0,Le=k*q,Ze=jo(.68*Le+.22*k*(1-I)+.18*_e(0,-K)),St=k*(.75*Q+.4*I-.65-.68*q-.35*N),Ct=.31*P+.2*Y+.21*K+.3*E,nt=1+F*(St+Ct+.33*ne)*(1-.34*g)/R,Ft=.46*E+.32*Le+.23*N+.2*ne+.14*K+.32*g+.31*(1-p),at=.67*Le+.25*N+g*(.42+.27*P)+.23*E,Oe=l*t+S,Qe=l*t+(S+1)%t;d(Oe,B*nt,s,G*nt,Ft,at,Ze),l<a&&i.push(Oe,Oe+t,Qe,Qe,Oe+t,Qe+t)}}}d(n,0,le,0,.94,0,0),d(n+1,-3,le-1.2,2,.8,0,0),d(n+2,-7,le-4,4,.64,.28,.2),d(n+3,-11,le-1.6,6,.79,0,0),d(n+4,-14,le-.52,8,.9,0,0);for(let l of[-1,1]){let v=l<0?o[0]+o[3]:o[1]+o[2],x=0;for(let b=0;b<v;b++){let C=(o[0]+t+l*b)%t,h=(C+l+t)%t;l>0?i.push(n+x,C,h):i.push(n+x,h,C),Math.round(4*(b+1)/v)>x&&(l>0?i.push(n+x,h,n+x+1):i.push(n+x,n+x+1,h),++x)}}let f=new ae;return f.setAttribute("position",new De(c,3)),f.setAttribute("field",new De(r,3)),f.setIndex(i),f.computeVertexNormals(),f}var jo=e=>Ke(1,_e(0,e)),Et=512;function Wo(e,o){let t=o?256:512,a=t/(2*Et),n=t/2,m=new Float32Array(t*t).fill(-1e3),c=e.attributes.position,r=e.index.array;for(let d=0;d<r.length;d+=3){let f=r[d],l=r[d+1],v=r[d+2],x=(c.getX(f)-zt)*a+n-.5,b=(c.getZ(f)-It)*a+n-.5,C=(c.getX(l)-c.getX(f))*a,h=(c.getZ(l)-c.getZ(f))*a,T=(c.getX(v)-c.getX(f))*a,u=(c.getZ(v)-c.getZ(f))*a,s=C*u-h*T;if(kt(s)<1e-7)continue;let p=_e(0,Math.ceil(x+Ke(0,C,T))),g=Ke(t-1,x+_e(0,C,T)),F=_e(0,Math.ceil(b+Ke(0,h,u))),S=Ke(t-1,b+_e(0,h,u));for(let y=F;y<=S;y++)for(let M=p;M<=g;M++){let w=((M-x)*u-(y-b)*T)/s,_=((y-b)*C-(M-x)*h)/s;if(w<0||_<0||w+_>1)continue;let A=y*t+M;m[A]=_e(m[A],c.getY(f)*(1-w-_)+c.getY(l)*w+c.getY(v)*_)}}let i=new Kt(m,t,t,oo,Xt);return i.needsUpdate=!0,i}function Ko(e,o,t){return new be({name:"Cervin · first light on Dent Blanche gneiss",fog:!0,side:ee,uniforms:{...Te.clone(ye.fog),sunDir:{value:e.sun},beam:e.solarRGB??{value:new J(1,.91,.82)},onset:{value:new Pt(mt(le,55),mt(le))},foot:{value:new Pt(mt(0,55),mt(0))},center:{value:new ie(zt,le,It)},surface:{value:Wo(o,t)}},vertexShader:`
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
      ${ze}
      float visibility(vec3 L){
        float d=${t?"7.":"4."}, shade=0.;
        for(int i=0; i<${t?11:16}; i++){
          vec3 q=P+L*d;
          if(max(abs(q.x),abs(q.z))>${Et}. || q.y>center.y)break;
          float wall=textureLod(surface,.5+q.xz/${2*Et}.,0.).r-q.y;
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
      }`})}function uo({root:e,light:o,low:t}){let a=Ho(t),n=new ce(a,Ko(o,a,t));n.name="Matterhorn · east wall & Hörnligrat",e.add(n)}var{abs:xt,cos:ht,sin:Xe,exp:Xo,floor:go,min:ot,max:tt}=Math,pe=e=>Xo(-e*e),gt=5/8,Nt=[[397,-55,452,139,-78],[210,-63,422,127,-83],[18,-68,405,115,-88],[-263,-78,391,98,-82],[-540,-101,337,62,-67],[-763,-128,224,31,-57],[-942,-169,135,3,-54]];function vo(e,o,t){for(let[a,n,m,c,r]of Nt.slice(0,2)){let i=(o+t-1)*c;e.push([a+i*ht(r*de),n,m+i*Xe(r*de),c*(t-o),r])}return e}var mo=vo([[1039,96,1125,102,-18],[890,33,933,114,-32],[744,-9,704,109,-47],[580,-39,594,91,-66]],0,gt),xo=vo([[1335,34,521,100,-66],[966,15,395,95,-77],[711,-29,377,83,-89],[536,-47,351,58,-92]],gt,1);function ho(e,o){let t=ot(go(o),e.length-2),a=o-t,n=e[tt(0,t-1)],m=e[t],c=e[t+1],r=e[ot(e.length-1,t+2)];return m.map((i,d)=>O(i,c[d],a*a*(3-2*a))+.5*a*(1-a)*((1-a)*(c[d]-n[d])-a*(r[d]-i)))}function $o(e){let o=[],t=[],a=[],n=[],m=e?32:48,c=gt*m,r=1994431281,i=()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296,d=[];function f(s,p,g,F,S,y,M,w,_,A=0){return t.push(F,S,y,M),a.push(w,_,A),o.push(s,p,g)/3-1}function l(s,p,g,F,S,y,M){let w=S<0,_=p!==0,A=[],B=[],G=[];for(let R=0;R<=F;R++){let k=[],P=O(S,y,R/F),V=1-X(P,-1.12,0),Q=X(P,4,6);for(let q=p;q<=g;q++){if(M&&!R){k[q]=M[q];continue}let I=q/m,Y=2*(q-p)/(g-p)-1,H=w&&(_?Y<0:Y>0)?V:1,E=xt(Y)*H,K=X(E,.72,1),ne=.082*(1-Y*Y)+.044*L(I*5,P*2)+.018*L(I*19,P*3),N=P+ne*ot(1,xt(P)*2,P+4,6-P),[Le,Ze,St,Ct,Mt]=ho(s,N-S),nt=.052*L(N*1.65,I*3)+.024*L(N*5,I*7),Ft=X(E,.76,1),at=Ct*(Y+nt*(w?V:X(N,0,.8)))+Ft*Math.sign(Y)*(17+12*L(N*2,5)+5*L(N*8,3))*(1-Q),Oe=Le+at*ht(Mt*de),Qe=St+at*Xe(Mt*de),Ye=I+.022*Xe(3*N+I*4)+.017*L(I*5,N*2)+.006*L(I*17,N*6),st=tt((1-V)*pe((Ye-gt)/.026),.43*pe((Ye-.225)/.019),.31*pe((Ye-.816)/.024),.57*K),wt=.24+.7*pe((P+2.2)/1.1)+.59*pe((P-.56)/.6)+.51*pe((P-2.62)/.45),_t=wt*(.68+.45*L(I*7,P*3)+.21*L(I*16,P*6))*(1-.72*st)*(1-K),Vt=L(Ye*19+P*.7,P*1.65)+.28*L(I*32,P*5),Go=L(Ye*6+P,P*8)+.27*Vt,Ht=xt(Vt)-.09,jt=xt(Go)-.08,At=_t*tt(pe(Ht/.155),wt*pe(jt/.13)),Po=_t*tt(pe((Ht-.27)/.18),wt*pe((jt-.29)/.19)),Ro=3.5*L(I*4,N*2)+1.8*L(I*14,N*4)+.72*L(I*36,N*15),Lo=Ze+Ro+2.7*st+3.6*Po-9*At-5*E*E+K*(2+3*L(N*3,I*2))-48*Q,Bt=k[q]=f(Oe,Lo,Qe,I,P,_t,At,st,K);st>.35&&At<.12&&P<4.65&&P>-3.75&&d.push(Bt),R&&q>p&&n.push(G[q-1],G[q],Bt,G[q-1],Bt,k[q-1])}A.push(k[p]),B.push(k[g]),G=k}return{left:A,right:B,row:G}}let v=e?84:152,x=l(mo,0,c,v,-4,0),b=l(xo,c,m,v,-4,0),C=x.row[c];for(let s=0;s<n.length;s++)n[s]===b.row[c]&&(n[s]=C);b.left[v]=C;let h=l(Nt,0,m,e?102:180,0,6,x.row.concat(b.row.slice(c+1)));function T(s,p,g){let F=e?5:8,S;for(let y=0;y<s.length;y++){let M=s[y],w=M*3,_=o[w],A=o[w+1],B=o[w+2],G=[M],R=t[M*4+1],k=t[M*4],P=p>0,V=ho(R<0?P?xo:mo:Nt,R<0?R+4:R)[4]*de,Q=P?tt(165,B-22):395,q=g?o[g[y]*3]-_:p*ht(V)*Q*.62,I=g?o[g[y]*3+2]-B:p*Xe(V)*Q,Y=Math.hypot(q,I);for(let H=1;H<F;H++){let E=g?H/F:(H/F)**1.5,K=g?Xe(Math.PI*E):E,ne=L(R*2.8+E*1.8,3*E)+.45*L(R*8-E*4,7*E),N=g?O(A,o[g[y]*3+1],E):A,Le=g?ot(115,Y*.24)*K:P?(18+10*L(R*1.7,9))*X(E,.06,.71)-76*X(E,.69,1):122*E**1.5-96*X(E,.73,1),Ze=N+Le+ot(P?15:47,Y*.16)*K*ne;G.push(f(_+E*q,Ze,B+E*I,k,R,0,0,.48-.36*K,1,2+K))}if(G.push(g?g[y]:f(_+q,A+(P?-58:12),B+I,k,R,0,0,.15,1,3)),y)for(let H=1;H<=F;H++){let E=S[H-1],K=S[H],ne=G[H-1],N=G[H];p>0?n.push(E,K,N,E,N,ne):n.push(K,E,ne,K,ne,N)}S=G}if(g)for(let y=1;y<=F;y++)n.push(S[y-1],S[y],C)}T(x.left.concat(h.left.slice(1)),-1),T(b.right.concat(h.right.slice(1)),1),T(x.right.slice(0,v),1,b.left);for(let s=0;s<(e?95:265)&&d.length;s++){let p=go(i()*d.length),g=d[p],F=g*3,S=g*4;d[p]=d[d.length-1],d.pop();let y=o[F],M=o[F+1],w=o[F+2],_=1+3*i()**2,A=f(y+_*.38,M+_*(.35+.51*i()),w,t[S],t[S+1],0,0,1,0,-1);for(let B=0;B<5;B++){let G=1.25664*(B+.4*i());f(y+1.6*_*ht(G),M-_*.46,w+_*Xe(G),t[S],t[S+1],0,0,1,0,-1),n.push(A,A+1+(B+1)%5,A+1+B)}}let u=new ae;return u.setAttribute("position",new se(o,3)),u.setAttribute("flow",new se(t,4)),u.setAttribute("deposit",new se(a,3)),u.setIndex(n),u.computeVertexNormals(),u}function bo({root:e,low:o,light:t}){let a=new be({name:"Pennine firn · fractured ice and supraglacial till",side:ee,fog:!0,uniforms:{...Te.clone(ye.fog),sun:{value:t.sun},beam:t.solarRGB},vertexShader:`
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
      ${ze}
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
      }`}),n=new ce($o(o),a);n.name="Grenzgletscher · Gorner confluence · Gornergletscher",e.add(n)}var{sin:Ue,cos:Ge,PI:ue}=Math,ve=15857151,fe=4277331,Ae=3618362,Be=12430999,yo=14857579,D=-67,To=-25.25;function vt(e,o,t){let a=[],n=[],m=[],c=[],r=new J;function i(f,l,v,x,b,C=0,h=1){let T=a.length/3;r.set(b),a.push(...f,...l,...v,...x),m.push(C,f[1],h,l[1],h,v[1],C,x[1]);for(let u=0;u<4;u++)n.push(r.r,r.g,r.b);c.push(T,T+1,T+2),v!==x&&c.push(T,T+2,T+3)}function d(){let f=new ae;f.setAttribute("position",new se(a,3)),f.setAttribute("color",new se(n,3)),f.setAttribute("uv",new se(m,2)),f.setIndex(c),f.computeVertexNormals();let l=new ce(f,t);l.name=o,l.castShadow=l.receiveShadow=!t.isMeshBasicMaterial,e.add(l)}return{face:i,finish:d}}function Zo(){let e=new te({vertexColors:!0,roughness:.96});return e.onBeforeCompile=o=>{o.vertexShader=`varying vec2 course;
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
      diffuseColor.rgb*=mix(block,vec3(.94),smoothstep(.32,1.5,px));`)},e}function Qo(e,o,t,a,n){let m=e?10:20,c;for(let[i,d,f,l]of[[-10.4,25,14,0],[-11.5,25.8,14.5,.38],[-15,26.7,15,.85],[-23,27,16,1.2],[-42,28,17,1.5],[-95,29,18,1]]){let v=[];for(let x=0;x<4*m;x++){let b=x%m*2/m-1,C=Math.floor(x/m),h=[b,1,-b,-1][C],T=[1,-b,-1,b][C];v.push([D+h*d+(n()*2-1)*l,i+(i===-95?0:(n()-.5)*l*4),-33+T*f+(n()*2-1)*l-Math.max(0,f-14)*1.35])}if(c)for(let x=0;x<v.length;x++){let b=(x+1)%v.length;t.face(v[x],v[b],c[b],c[x],new J(i<-23?5591386:7367011).multiplyScalar(.55+n()*.65))}c=v}let r=[[D-25,-19],[D+25,-19],[D+25,-47],[D-25,-47]];r.forEach(([i,d],f)=>{let[l,v]=r[(f+1)%4];o.face([i,-10.4,d],[l,-10.4,v],[l,-7.3,v],[i,-7.3,d],8550769,0,Math.hypot(l-i,v-d))}),a(D,-7.52,-33,50.5,.58,28.42,fe),a(D,-7.13,-33,50.55,.26,28.48,ve)}function Yo(e,o,t,a,n){let c=a?12:22,r=(d,f,l)=>{let v=Ue(d)*4.19,x=Ge(d)*(4.19+l)*Ge(f);return[e+v*Ge(t)+x*Ue(t),o+Ge(d)*(4.19+l)*Ue(f),To-v*Ue(t)+x*Ge(t)]};function i(d,f,l,v){for(let x=0;x<c;x++){let b=x*ue/c,C=(x+1)*ue/c;n.face(r(d,b,l),r(f,b,l),r(f,C,l),r(d,C,l),v)}}i(-.133,.133,0,1515308);for(let d of[-1,1]){let f=(v,x,b,C)=>d>0?i(v,x,b,C):i(-x,-v,b,C);f(.129,.155,.16,15922424),f(.102,.132,.08,5331301);for(let[v,x,b]of[[.102,0,.08],[.129,.08,.16],[.155,.16,.045]])for(let C=0;C<c;C++){let h=C*ue/c,T=(C+1)*ue/c,u=d>0?x:b,s=d>0?b:x;n.face(r(d*v,h,u),r(d*v,h,s),r(d*v,T,s),r(d*v,T,u),fe)}let l=a?5:9;for(let v=0;v<l;v++){let x=.15+(ue/2-.15)*v/l,b=.15+(ue/2-.15)*(v+1)/l;f(x,b,.045,v%2?11977165:13028821),v>0&&f(x-.01,x+.01,.075,7503759)}}}function Jo(e,o){let t=D,a=-24.2;o.rod([t,5,a],[t,12.2,a],.057,11908794),o.put("leaf",t,12.23,a,.12,.14,.12,yo);let n=new te({side:ee,flatShading:!0,roughness:.92});n.onBeforeCompile=m=>{m.uniforms.now=e.light.clock,m.vertexShader=`attribute vec3 field; varying vec2 clothUV; uniform float now;
`+m.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      clothUV=field.xy;
      float u=field.x, gust=9.*u-4.1*now+field.y*.93;
      float billow=u*(.32*sin(gust)+.13*cos(gust*2.2));
      transformed+=vec3(.45*billow+.08*u*sin(now*2.),u*(.11*cos(gust)+.07*sin(now*3.)),billow);`),m.fragmentShader=`varying vec2 clothUV;
`+m.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      vec2 q=abs(clothUV-.5);
      float mask=1.-max(smoothstep(.089,.099,min(q.x,q.y)),smoothstep(.306,.319,max(q.x,q.y)));
      diffuseColor.rgb=mix(vec3(.87,.006,.019),vec3(.98),mask);`)},it(e.root,"Kulm · Swiss cross",n,e.low?12:24,e.low?5:9,(m,c)=>[t+.06+2.4*m,12.08-2.67*c-.21*m,a-1.17*m,m,c,0])}function So(e){let{root:o,low:t}=e,a=3100,n=()=>(a=Math.imul(1664525,a)+1013904223>>>0)/4294967296,m=ao(e,"Kulm · cornices and ironwork"),{box:c}=m,r=vt(o,"Kulm · gneiss",Zo()),i=vt(o,"Kulm · cut stone",new te({vertexColors:!0,roughness:.86,flatShading:!0})),d=vt(o,"Kulm · rotating shutters",new te({vertexColors:!0,roughness:.36,metalness:.48})),f=new Yt({vertexColors:!0}),l=vt(o,"Kulm · occupied rooms",f);Qo(t,r,i,c,n),a=1907;function v(h,T,u,s,p,g,F){let S=(w,_,A)=>[h+Ge(u)*w+Ue(u)*A,s+_,T-Ue(u)*w+Ge(u)*A];function y(w,_,A,B,G,R,k){let P=_-B/2,V=_+B/2,Q=A-G/2,q=A+G/2;w.face(S(P,Q,R),S(V,Q,R),S(V,q,R),S(P,q,R),k)}y(i,0,0,p+.31,g+.34,.044,4537399),y(i,0,0,p+.15,g+.22,.061,2170660);let M=F?new J(16758883).lerp(new J(16769187),n()).multiplyScalar(.58+n()*.42):3621970;if(y(F?l:i,0,0,p,g,.083,M),y(i,0,0,.058,g,.105,Ae),y(i,0,g*.18,p,.067,.11,Ae),t&&y(i,0,g/2+.2,p+.48,.16,.09,Be),!t){for(let w of[-1,1]){let _=w*(p/2+.18),A=_-.065,B=_+.065,G=-g/2-.12,R=g/2+.12;y(i,_,0,.13,g+.24,.21,10917507),i.face(S(A,G,-.09),S(A,G,.21),S(A,R,.21),S(A,R,-.09),7101777),i.face(S(B,G,.21),S(B,G,-.09),S(B,R,-.09),S(B,R,.21),7101777)}c(...S(0,g/2+.2,.06),p+.54,.16,.31,Be,u),c(...S(0,-g/2-.2,.115),p+.49,.17,.32,Be,u)}c(...S(0,-g/2-.082,.14),p+.45,.112,.36,ve,u)}let x=[[D-18,-22],[D+18,-22],[D+18,-36],[D-18,-36]];x.forEach(([h,T],u)=>{let[s,p]=x[(u+1)%4];r.face([h,-7.1,T],[s,-7.1,p],[s,5.2,p],[h,5.2,T],10521980,0,Math.hypot(s-h,p-T))});for(let h=0;h<4;h++){let T=-5.3+h*2.88;c(D,T-1.34,-29,36.28,.145,14.26,h?Be:fe);for(let u=-5;u<=5;u++)u===0&&!h||v(D+u*2.67,-22,0,T,h?.98:1.42,h?1.53:1.75,n()<(h?.36:.8));for(let u of[-1,1])for(let s=0;s<2;s++)v(D+u*18,-31.05-3.07*s,u*ue/2,T,1,1.52,n()<.38)}c(D,4.84,-29,36.4,.23,14.5,Be),c(D,5.2,-29,36.85,.51,14.92,fe),c(D,5.53,-29,36.94,.23,15,ve),c(D,5.99,-31,23,1.2,6,8484459),c(D,6.62,-31,23.55,.28,6.5,fe),c(D,6.83,-31,23.65,.19,6.58,ve);for(let h of[-1,1]){let T=D-11.85*h,u=D+11.85*h,s=-31+h*3.3;i.face([T,6.88,s],[u,6.88,s],[u,7.66,-31],[T,7.66,-31],h>0?ve:12241380);let p=[u,7.66,-31];i.face([u,6.88,s],[u,6.88,-31-h*3.3],p,p,fe)}for(let h of[-9,-4,5,9]){let T=D+h,u=h>0?-32:-30;c(T,7.43,u,1.04,1.95,1.23,9929841),c(T,8.41,u,1.28,.19,1.45,fe),c(T,8.54,u,1.32,.11,1.47,ve);for(let s of[-.3,.3])m.rod([T+s,8.5,u],[T+s,9.06,u],.164,Ae)}for(let h of[-1,1]){let F=function(S,y,M,w,_,A){for(let B=0;B<s;B++){let G=2*ue/s,R=(B-.5)*G,k=R+G,P=g(k,y+M,_);S.face(g(R,y,w),g(k,y,w),P,_?g(R,y+M,_):P,A,R*p,k*p)}},T=D+18*h,u=h<0?9.15:8.65,s=t?16:32,p=4.38,g=(S,y,M)=>[T+Ue(S)*M,y,To+Ge(S)*M];F(r,-7.15,u+6.32,p,p,11312009);for(let S=0;S<5;S++){let y=-5.3+S*2.88;F(i,y-1.42,.24,p+.13,p,Be);for(let M=-1;M<=4;M++){let w=M*ue/4*h;if((M===-1||M===4)&&S<4)continue;let[_,,A]=g(w,y,p);v(_,A,w,y,.86,1.45,n()<.33)}}F(i,u-1.22,.38,p,p+.27,Be),F(i,u-.84,.15,p+.27,p+.27,fe),F(i,u-.69,.12,p+.27,4.05,ve),F(d,u-.59,.59,4.22,4.22,7239816),F(d,u-.12,.17,4.32,4.32,13159891),F(i,u,.02,4.22,0,fe),Yo(T,u,h<0?.72:.25,t,d)}if(!t)for(let h=0;h<4;h++)for(let T=-5;T<=5;T++)v(D+T*3,-36,ue,-5.3+h*2.88,1,1.52,n()<.31);c(D,-5.54,-21.9,2.28,2.95,.39,4797225);for(let h of[-1,1]){v(D+h*.48,-21.68,0,-5.33,.6,1.44,!0),c(D+h*1.53,-5.55,-20.46,.19,2.9,.19,Ae);let T=D+h*8;c(T,-6.49,-20.33,3.07,.16,.57,7950650),c(T,-6.11,-20.58,3.07,.42,.11,9528906),c(T,-5.87,-20.58,3.09,.095,.17,ve);for(let u of[-1,1])c(T+u,-6.77,-20.33,.13,.56,.52,Ae);for(let u=0;u<=10;u++)c(D+h*(2+2.2*u),-6.48,-19.24,.08,1.08,.08,Ae);for(let u of[-6.35,-5.97])c(D+h*13,u,-19.24,22.1,.067,.07,Ae)}c(D,-4.04,-21.05,3.72,.25,2.38,fe),c(D,-3.86,-21.05,3.76,.14,2.42,ve);for(let h=0;h<3;h++)c(D,-6.93+.14*h,-20.84-.23*h,2.88,.16,2.94-.46*h,Be);c(D,-3.48,-21.78,2.5,.66,.16,Ae);let b=[[0,.2],[.124,.105],[.124,-.105],[0,-.2],[-.124,-.105],[-.124,.105],[0,0]];["01236","12","012345","012345"].forEach((h,T)=>{for(let u of h){let[s,p]=b[u],g=u%3===0;c(D+(T-1.5)*.48+s,-3.48+p,-21.675,g?.27:.052,g?.05:.21,.06,yo)}}),Jo(e,m),m.finish(),r.finish(),i.finish(),d.finish(),l.finish();function C({sun:h}){let T=1-X(h.y,-.063,.12);f.color.setRGB(.057+.92*T,.078+.64*T,.137+.29*T)}return C(e.light),C}var yr=Math.PI/180,er=2*Math.PI,me=(e,o,t)=>e+t*(o-e),Co=e=>Math.max(0,Math.min(e,1));function W(e,o,t){let a=Co((t-e)/(o-e));return a*a*(3-2*a)}function yt(e){return()=>(e=1664525*e+1013904223>>>0)/4294967296}function bt(e,o){let t=Math.imul(e,1261560445)^Math.imul(o,472329787),a=Math.imul(t^t>>>14,2146121005);return(Math.imul(a^a>>>15,2221713035)>>>0)/2147483648-1}function $(e,o){let t=Math.floor(e),a=Math.floor(o),n=W(t,t+1,e),m=W(a,a+1,o);return me(me(bt(t,a),bt(t+1,a),n),me(bt(t,a+1),bt(t+1,a+1),n),m)}var rt=(e,o=e,t=0,a=1)=>new J(e).lerp(new J(o),Co(t)).multiplyScalar(a),Pe=class{constructor(){Je(this,"p",[]);Je(this,"c",[]);Je(this,"f",[]);Je(this,"data",[])}v(o,t,a,n,m){let c=this.p.length/3;return this.p.push(o,t,a),typeof n=="number"&&(n=new J(n)),this.c.push(n.r,n.g,n.b),m!==void 0&&this.data.push(m),c}patch(o,t,a,n=!1){let m=o+1;for(let c=0;c<=t;c++)for(let r=0;r<=o;r++){if(a(r/o,c/t,r,c),!r||!c)continue;let i=this.p.length/3-1,d=i-(n?1:m),f=i-(n?m:1);this.f.push(i,d,f,d,i-m-1,f)}}pole(o,t,a,n,m,c=5,r=!1){let i=new ie(t[0]-o[0],t[1]-o[1],t[2]-o[2]).normalize(),d=Math.abs(i.z)<.91?new ie(0,0,1):new ie(1,0,0);d.cross(i).normalize();let f=new ie().crossVectors(i,d),l=this.p.length/3;for(let v=0;v<c;v++){let x=er*v/c,b=Math.cos(x),C=Math.sin(x),h=d.x*b+f.x*C,T=d.y*b+f.y*C,u=d.z*b+f.z*C,s=this.v(o[0]+h*a,o[1]+T*a,o[2]+u*a,m);this.v(t[0]+h*n,t[1]+T*n,t[2]+u*n,m);let p=l+2*((v+1)%c);this.f.push(s,p,s+1),n>0&&this.f.push(p,p+1,s+1),r&&v>0&&v+1<c&&this.f.push(l,p,s,l+1,s+1,p+1)}}mesh(o,t,a,n=!1){let m=new ae,c=(d,f,l)=>m.setAttribute(d,new se(f,l));c("position",this.p,3),c("color",this.c,3),this.data.length&&c("field",this.data,1),m.setIndex(this.f),m.computeVertexNormals();let r=m.attributes.normal;for(let d=0;d<r.count;d++)r.getX(d)===0&&r.getY(d)===0&&r.getZ(d)===0&&r.setXYZ(d,0,1,0);let i=new ce(m,a??new Jt({vertexColors:!0,side:ee}));return i.name=t,i.receiveShadow=i.castShadow=n,o.add(i),i}},tr=`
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
`;function Ut(e,o,{field:t=!1,surface:a="",motion:n="",uniforms:m={},declarations:c=""}={}){return e.customProgramCacheKey=()=>o,e.onBeforeCompile=r=>{Object.assign(r.uniforms,m);let i=`varying vec3 vStoneP;
${t?"varying float vField;":""}
${c}
`;r.vertexShader=i+(t?`attribute float field;
`:"")+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vStoneP = position;
${t?"vField = field;":""}
${n}`),r.fragmentShader=i+tr+r.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
${a}`)},e}var{abs:Mo,sin:Tt,cos:Ot,max:$e,min:qe,hypot:or}=Math;function qt(e,o){let t=qe(we,$e(Ne,e)),a=or($e(0,o-ge(t)-.8,he(t)-o-.8),e-t),n=W(0,9,a),m=$(.095*e+.024*o,.04*o)+.33*$(.32*e,.28*o),c=re(t,$e(he(t)-.8,qe(ge(t)+.8,o))),r=a*(.4+.29*n)+qe(a,46)*(.31*m+.13*Tt(o*.15+.31*e)),i=W(-100,-91,e)*(1-W(-44,-34,e))*W(9,20,-o)*(1-W(55,73,-o));return me(c-r*W(0,4,a),-7.3+.2*m,i)}function rr(){return Ut(new te({vertexColors:!0,roughness:.88}),"gorner.windpack.5",{field:!0,surface:`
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
 `})}function nr(){return Ut(new te({vertexColors:!0,roughness:.94}),"gorner.schist.1",{field:!0,surface:`
  vec3 p=vStoneP;
  vec3 face=normalize(cross(dFdx(p),dFdy(p)));
  vec3 w=face*face; w*=w; w/=dot(w,vec3(1.));
  float size=max(length(dFdx(p)),length(dFdy(p)));
  float fold=grit(p.xz*.78+p.y*vec2(.28,-.41));
  float dip=p.y-.19*p.x+.09*p.z+.23*fold;
  vec2 yz=vec2(p.z,dip),xy=vec2(p.x,dip);
  float chips=dot(w,vec3(marble(yz*24.),marble(p.xz*24.),marble(xy*24.)))-.5;
  chips*=1.-smoothstep(.018,.057,size);
  vec2 scale=vec2(1.34,7.6);
  float bed=dot(w,vec3(marble(yz*scale),marble(p.xz*3.),marble(xy*scale)))-.5;
  bed*=1.-smoothstep(.06,.19,size);
  float seam=abs(bed+.09*chips+.12*fold);
  float quartz=(1.-smoothstep(.012,.061,seam))*(1.-smoothstep(.012,.046,size));
  vec3 slate=mix(vec3(.32,.36,.44),vec3(.76,.62,.49),smoothstep(-.28,.27,bed+fold*.42));
  slate*=.94+.53*chips+.42*bed;
  slate+=vec3(.39,.38,.36)*quartz*(.52+fold);
  // The back of each shelf traps a drift; exposed lips and risers shed it.
  float trap=vField+.53*fold+.28*chips+.19*bed;
  float cover=smoothstep(.51,.84,face.y)*smoothstep(.05,.36,trap);
  vec3 frost=vec3(.68,.78,.92)*(.89+.18*chips+.17*fold);
  diffuseColor.rgb=mix(diffuseColor.rgb*slate,frost,cover);
 `})}function ar(e,o){let t=new Pe,a=yt(23665),n=o?100:220;function m(r){let i=Me(r),d=U(r)+Z(r),f=W(1.1,6,i),l=[];function v(u){let s=$(.21*r,1.7*u),p=$(.85*r,3.2*u),g=u<.48?.07+u*1.32:.7+(u-.48)*.48,F=d+i*(g+.028*s+.017*p),S=W(0,.46,u)*W(.97,.58,u);return[re(r,F)-.32+f*S*(2.48+1.13*s+.4*p),F]}for(let u of o?[0,.23,.4,.55]:[0,.12,.24,.36,.46,.55])l.push([...v(u),.94,.41]);let[x,b]=l.at(-1),[C,h]=v(1),T=h-b;for(let u=0;u<3;u++){let s=$(r*1.24,5.7*u),p=$(.49*r+7*u,1.9*u),g=.26+.255*u+.078*p+.031*s,F=me(x,C,g),S=b+T*(.16+.28*u+.071*s+.043*p),y=T*(.105+.085*$(r*.75,3*u+2.3)),M=F-qe(.095*(x-C),y*(.33+.18*s));l.push([F,S,.6,.48+p*.34],[M,S+y,1.22,.07+p*.3]),o||l.push([M-.041*f,S+y-.026*f,.56,-.2])}return l.push([me(x,C,.92),b+.94*T,.88,.12],[C,h,.56,.04]),l.map(([u,s,p,g])=>[r,u,s,rt(11049868,7632256,.5+.64*$(r*.57,u*2),p),g])}let c=Array.from({length:n+1},(r,i)=>m(-133+89*i/n));for(let r=1;r<c[0].length;r++)t.patch(n,1,(i,d,f)=>t.v(...c[f][r-1+d]));for(let r=0;r<56;r++){let i=-132+1.55*(r+a()),d=.17+.27*a();for(let f=0;f<6;f++){let g=function(B,G,R){let k=l+B*s-G*p,P=qe(b+B*p+G*s,j(k)-oe(k)-.08);return t.v(k,re(k,P)+(R>0?R*C:-C-.05),P,h,R>0?T:-.3)},l=i+(a()-.5)*(f?1.4:.18),v=f?d*(.13+.48*a()):d,x=.1+v*.72+a()**2*qe(1.2,Me(l)*.11),b=j(l)-oe(l)-x,C=v*(.42+.59*a()),h=rt(7828346,11970195,a()),T=a()*.38-.14;if(o&&(f>1||f===1&&r%3))continue;let u=2.4*r+1.8*f,s=v*Ot(u),p=v*Tt(u),F=g(-1,-.32,-1),S=g(-.64,.66,-1),y=g(.97,.43,-1),M=g(.7,-.73,-1),w=g(-.62,-.26,.77),_=g(-.27,.49,1),A=g(.81,.08,.58);t.f.push(F,S,w,S,_,w,S,y,_,y,A,_,y,M,A,M,w,A,M,F,w,w,_,A)}}t.mesh(e,"Kulm · schist windbreak",nr(),!0)}function Fo({root:e,low:o,rock:t}){let a=yt(12597),n=rr(),m=new te({vertexColors:!0,metalness:.47,roughness:.37}),c=[],r=new Pe,i=new Pe,d=[],f=6911101,l=(s,p)=>p>0?ge(s)+.8:he(s)-.8;function v(s,p,g){let F=g-U(p),S=re(p,g),y=F-Z(p),M=j(p)-g-oe(p),w=W(-.35,2.4,y)*W(-.52,.85,M+(y>0?.19*$(1.7*p,g):0)),_=W(.2,3.2,y),A=1-W(.45,2,Mo(g-j(p))),B=3+$e(-1.75,qe(1.75,F)),G=.23+.46*$(p*.38,g*.65)+.21*$(p*1.12,g)-.28*A-.86*w,R=W(-.5,.8,$e(he(p)-g,g-ge(p)));s.v(p,S,g,rt(14213100,10859980,R+.58*_,.96+.08*$(p,g)-.22*w),me(B,G,_))}let x=s=>s<-31&&s+34>-145?o?68:102:o?34:68;for(let s=Ne;s<we;s+=34){let p=s<-31&&s+34>-145,g=new Pe,F=p?o?48:64:o?16:32,S=x(s);g.patch(S,F,(w,_)=>{let A=s+34*w;v(g,A,me(l(A,-1),l(A,1),_))});let y=g.mesh(e,"Ridge · compressed snow",n);y.receiveShadow=!0;let M=[];for(let w of[-1,1]){let _;for(let A=0;A<=17;A++){let B=s+2*A,G=l(B,w),R=re(B,G),k=Q=>[B,R+Q,G],P=w>0&&ut(B)>.5?oe(B)>4.2:Z(B)>6.25,V=P?.046:.053;A&&(r.pole(k(-.24),k(1.02),V,V,P?f:8871490,6,!0),r.pole(k(.83),k(.96),V+.002,V+.002,w>0&&Me(B)>0?15972679:P?11322067:13848630,6),r.pole(k(.99),_(.99),P?.039:.013,P?.039:.013,10530487,o?4:7),r.pole(k(.49),_(.49),.012,.012,f,4),P&&r.pole(k(-.035),_(-.035),.17,.17,7829111,6,!0)),_=k}for(let A=0;A<(o?24:57);A++){let B=s+34*a(),G=.07+a()**3*1.8,R=l(B,w)+w*(1.05+2.6*G+a()**2*8),k=qt(B,R);M.push([B,k,R,G,.72*G,G*.69,a()<.35?10726580:6840159,a()*2])}}for(let w of t(M))c.push([s+17,w])}ar(e,o);let b=new Pe,C=yt(6792976);for(let s=-133;s<-44;s+=2.75){if(Me(s)<1.6)continue;let p=U(s)+Z(s)+.41,g=re(s,p),F=.88+.28*C();b.pole([s,g-.17,p],[s,g+F,p],.041,.038,6768439,5,!0),b.pole([s,g+F-.23,p],[s,g+F,p],.044,.042,13123380,5,!0),b.pole([s,g+F-.14,p],[s,g+F-.08,p],.045,.045,15528951,5)}b.mesh(e,"Kulm · winter route stakes",m,!0);for(let s of[Ne,we]){let p=l(s,-1),g=9;for(let F=0;F<=g;F++){let S=me(p,l(s,1),F/g),y=re(s,S),M=w=>[s+Math.sign(s)*.65,y+w,S];if(r.pole(M(-.38),M(1),.048,.048,f,6,!0),F<g)for(let w of[.48,1])r.pole(M(w),[M(w)[0],M(w)[1],S+(l(s,1)-p)/g],.03,.03,11122624,6)}}for(let[s,p,g]of[[-9,1,265],[5,1,139],[1,-1,347],[157,1,144],[-115,1,165]]){let F=l(s,p)+.15*p,S=re(s,F),y=g*Math.PI/180,M=(_,A,B)=>[s+_*Tt(y)+A*Ot(y),S+B+.11*_,F-_*Ot(y)+A*Tt(y)],w=(_,A,B,G)=>r.pole(_,A,B,B,G,o?6:12,!0);w(M(0,0,-.23),M(0,0,.19),.17,f),w(M(0,0,0),M(0,0,1.42),.08,4541265),w(M(0,-.16,1.41),M(0,.16,1.41),.115,9790788);for(let _ of[-.081,.081])w(M(-.18,_,1.52),M(.22,_,1.52),.081,6781575),w(M(.21,_,1.52),M(.226,_,1.52),.065,1653577),w(M(-.27,_,1.52),M(-.17,_,1.52),.044,2566453)}r.mesh(e,"Viscope · crest rail",m,!0);let h=o?18:32;function T(s,p){let g=qt(s,p),F=$(s*.073,p*.107),S=$e(p-ge(s),he(s)-p),y=.46+.73*F+.3*$(.31*s,.14*p)-.49*W(5,40,S);i.v(s,g,p,rt(10660540,16251135,.56+.35*F),S<1?.86:y)}let u=(s,p,g)=>l(s,g)+g*480*p**2.52;for(let s of[-1,1]){for(let F=Ne;F<we;F+=34)i.patch(x(F),h,(S,y)=>{let M=F+34*S;T(M,u(M,y,s))},s<0);let p=s*we,g=s<0?o?48:64:o?16:32;i.patch(h,2*h+g,(F,S,y,M)=>{let w=M<h?u(p,1-M/h,-1):M>h+g?u(p,(M-h-g)/h,1):U(p)+(Z(p)+.8)*(2*(M-h)/g-1);T(p+s*440*F**2.25,w)},s<0);for(let F=0;F<(o?120:310);F++){let S=a()*600-300,y=s*(40+a()*215),M=qt(S,y),w=1+a()*6;y<0&&y>-80&&S>-107&&S<-28||y>0&&y<ge(S)+w*2+2||d.push([S,M-w*.5,y,w*1.65,w*1.14,w*.82,a()<.53?7629674:9607073,a()])}}return i.mesh(e,"Ridge · schist apron",n),t(d),s=>{if(s)for(let[p,g]of c)g.visible=Mo(p-s.position.x)<(o?72:110)}}var{sin:Re,cos:sr,abs:wo,max:Rr,min:Lr,exp:_o,hypot:Ao}=Math;function cr(e){return new be({name:"Pennine schist · wind-loaded bowls",side:ee,fog:!0,uniforms:{...Te.clone(ye.fog),sun:{value:e.sun},beam:e.solarRGB},vertexShader:`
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
      ${ze}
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
      }`})}function ir(e,o){let{low:t}=e;lt(e,"Nordend · Dufourspitze · Lyskamm",o,[[86,-5,1780],[92,3.9,1800],[102,3.6,1860],[109,3.72,1840],[111,3.8,1760],[113,4.14,1590],[115,6.18,1600],[116.4,7.61,1540],[117.9,7.82,1515],[119,8.55,1500],[120.8,9,1492],[122.1,9.42,1470],[123.4,9.83,1445],[124.32,10.48,1450],[124.8,10.19,1460],[125.9,9.63,1464],[126.8,9.72,1470],[127.8,10.05,1473],[128.64,10.54,1478],[129.16,10.21,1478],[129.72,9.65,1500],[131.2,9.23,1530],[131.76,8.9,1540],[133,8.39,1565],[134,7.72,1600],[135,7.31,1670],[136.4,7.66,1730],[138.7,7.01,1770],[140.1,7.26,1810],[141.8,6.73,1700],[143.5,7.17,1610],[145,8.13,1510],[147.3,9.59,1450],[149.36,10.32,1410],[151.6,9.68,1390],[154,10.14,1330],[157.2,9.08,1325],[161,7.85,1360],[164.3,7.4,1360],[167,6.3,1440],[171,1,1450],[177,-7,1520]],t?[2.7,27,.18]:[4.2,46,.18],(n,m,c,r)=>{let i=_o(-(((n-135)/6.3)**2))+.85*_o(-(((n-117)/8)**2)),d=n+1.7*Re(n*.38)*r+.79*L(n*.26,r*5)+.36*L(n*.61,r*9),l=(wo(L(d*.34,1+r*3.6))+.41*wo(L(d*.97,r*6))+.14*L(d*2.3,r*12)-.54)*(1-.52*i)*Re(r*3.08)**.64,v=.044*Re(r*30+c*.01)*i*Re(r*3.14),x=c*(1-.52*r-.052*l+v),b=O(m,-18,r**1.22)-1.29*l-1.07*i*r,C=.46+i*.3+v*2.6-.51*X(r,.24,.64)-.47*l;return[x,b,C,1.04-1.61*r,-1.4+r*11+i*.53,1.3*r*Re(n*.25)]}),lt(e,"Castor · Pollux · Breithorn",o,[[151,-9,1360],[158,4.65,1370],[163,7.63,1280],[168,7.45,1270],[173.5,9.12,1190],[177,7.99,1150],[180,8.42,1100],[182.4,9.5,1070],[186.2,7.77,1020],[190.2,8.25,1010],[194,10.18,990],[196.8,9.78,995],[199.4,10.34,1e3],[202.7,9.95,1005],[206.2,10.64,986],[209,10.6,975],[211.4,10.88,977],[214,10.3,970],[217,8.76,990],[221,7.65,1020],[225,6.87,1070],[228,7.44,1130],[230,6.89,1160],[233,4.64,1180],[239,3.67,1450],[248,-3,1430]],t?[1,16,.25]:[1.65,23,.25],(n,m,c,r)=>{let i=L(.29*n+Re(5*r)*.46,4*r)+.32*L(.94*n,r*4),d=Re(3.14*r)*(i+.37*L(.52*n+2*r,r*8));return[c*(1-.58*r+d*.073),O(m,-23,r**1.28)+d,.45+.1*i-.32*r,1-r*1.5,-1.27+10*r,2*r]}),lt(e,"Mattertal · Weisshorn · Dom · Findel",o,[[205,-6,1970],[222,4,1800],[235,3.6,1660],[244,3.98,1700],[252,3.23,1970],[260,2.5,2120],[268,1.36,2400],[277,3.2,2070],[284,3.89,1950],[292,5.41,1810],[296,4.14,1740],[301,5.12,1730],[307,4.62,1860],[314,5.55,2010],[317,4.54,2100],[323,4.2,2090],[330,4.36,2180],[334,4.5,2150],[338.2,5.54,2060],[343,4.6,2240],[352,1.24,2440],[360,1.6,2250],[368,2.1,2100],[374,3.59,2030],[382,5.44,1970],[384.8,6,1950],[390,4.73,1900],[396,4.3,1840],[405,2.4,1750],[410,2.47,1780],[417,5.72,1640],[420,6.4,1690],[422,4.93,1710],[425,6.01,1680],[429,6.15,1640],[431,5.1,1590],[437,3.27,1600],[443,5.62,1510],[447,5.05,1440],[449,4,1440],[451,4.56,1430],[454,3.94,1470],[468,3.69,1480],[478,-8,1490]],t?[.94,10,.38]:[1.52,15,.38],(n,m,c,r)=>{let i=L(.33*n+r*.34,3*r)+.44*L(n*.98,5*r);return[c*(1-.69*r+.1*Re(r*3.14)*i),O(m,-24,r**1.27)+i*r*2,.41-r*.51+.12*i,.71-r,-.94+9*r,3*r*sr(n*.13)]})}function lr(){let e,o="능선 산책";function t(a,n){a.clear(),e?.remove(),e=document.createElement("dialog"),e.id="gornergratTrail",e.setAttribute("aria-label","고르너그라트 능선"),e.style.cssText="background:#101e32;color:#fff5de;border:1px solid #d6c7a8;border-radius:18px;width:min(355px,90vw);max-height:83dvh;padding:18px;box-sizing:border-box;overflow:auto;margin:auto",e.innerHTML='<strong style="font-size:18px">고르너그라트 능선</strong><p style="font-size:13px;color:#c6d8d4;line-height:1.55">서쪽 봉우리에 먼저 빛이 들고, 동남쪽에서 해가 보여요.<br>눈 능선은 위쪽, 바위길은 빙하 쪽으로 내려가요.<br>직접 움직이면 안내가 멈춰요.</p>';let m=n.x>=Se?0:n.x<=Ce?3:null,c={8:"남쪽 · 바위길",7:"서쪽 · 눈 능선",3:"일출과 첫빛",4:"동쪽 · 설벽"};for(let r of[...m===null?[]:[-2],3,2,8,9,10,7,11,1,0,4,6,5,-1]){if(c[r]){let f=document.createElement("div");f.textContent=c[r],f.style.cssText="font-size:12px;color:#9ed2ea;margin:14px 0 6px",e.append(f)}let i=document.createElement("button"),d=r===-2?{...je[m],via:"ledge",title:m?"바위길로 일출 전망점까지":"바위길로 서릉 끝까지"}:je[r];if(i.style.cssText="color:inherit;background:#ffffff0c;border:1px solid #ffffff24;display:flex;align-items:center;justify-content:space-between;width:100%;border-radius:10px;min-height:42px;font-size:14px;padding:7px 12px;margin-top:5px",d){r===-2?(i.dataset.loop="ledge",i.style.background="#285875"):i.dataset.stop=r,i.textContent=d.title;let f=document.createElement("span");f.style.color="#ffd396";let l=Dt(n,d).reduce((v,x,b,C)=>v+Ao(x.x-(C[b-1]||n).x,x.z-(C[b-1]||n).z),0);f.textContent=l<.15?"현재 위치":`${Math.round(l)} m`,i.append(f)}else i.textContent="닫기";i.onclick=()=>{e.close(),d&&a.walk(d)},e.append(i)}document.body.append(e),e.showModal()}return{label:o,route:Dt,open:t,outlook:a=>je.find((n,m)=>m!==3&&Ao(a.x-n.x,a.z-n.z)<1.3),dispose(){e?.remove()}}}function Bo(e){let o=cr(e.light);ir(e,o),uo(e),bo(e);let t=So(e),a=Fo(e),n=lr();return so(e,"Blown summit flour",[[...Ee(265.66,2300,7.98),-42,4,-58,8],[...Ee(124.3,1448,10.46),-71,5,-43,9],[...Ee(149.4,1408,10.26),-55,3,-29,7]]),{height:re,nav:po,trail:n,offset:-4,dualLight:!0,photo:{...je[2],first:!0},tick(m){t(m),a(e.camera)},dispose(){n.dispose()}}}worldResult=Bo(worldContext);worldResult.schedule={dawn:1798786005346,rise:1798787445346,contact:1798790998849,full:1798791183233,end:1798791939355};
return worldResult}
