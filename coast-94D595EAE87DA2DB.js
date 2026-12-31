/*gornergrat*/export function build(worldContext){let worldResult;
var Go=Object.defineProperty;var Ro=(e,o,t)=>o in e?Go(e,o,{enumerable:!0,configurable:!0,writable:!0,value:t}):e[o]=t;var Ze=(e,o,t)=>Ro(e,typeof o!="symbol"?o+"":o,t);var It=I("BoxGeometry");var we=I("BufferAttribute"),J=I("BufferGeometry");var W=I("Color");var bt=I("CylinderGeometry");var Nt=I("DataTexture");var Z=I("DoubleSide");var ee=I("Float32BufferAttribute"),Ut=I("FloatType");var qt=I("IcosahedronGeometry");var zt=I("InstancedMesh");var Ot=I("MathUtils");var te=I("Mesh"),Vt=I("MeshBasicMaterial");var Ht=I("MeshLambertMaterial");var oe=I("MeshStandardMaterial");var jt=I("Object3D");var Wt=I("Quaternion");var Kt=I("RedFormat");var Be=I("ShaderMaterial");var Xt=I("SphereGeometry");var Ie=I("UniformsLib"),Ne=I("UniformsUtils");var yt=I("Vector2"),re=I("Vector3");function I(e){return worldContext.T[e]}var de=Math.PI/180,{lerp:z,smoothstep:H}=Ot,{sin:Tt,cos:Lo,floor:$t,abs:nr}=Math,nt=(e,o)=>{let t=Math.imul(e,1597334677)^Math.imul(o,3812015801);return t=Math.imul(t^t>>>15,2246822519),((t^t>>>13)>>>0)/2147483648-1};function D(e,o){let t=$t(e),n=$t(o),r=e-t,l=o-n;return r*=r*(3-2*r),l*=l*(3-2*l),z(z(nt(t,n),nt(t+1,n),r),z(nt(t,n+1),nt(t+1,n+1),r),l)}function Ge(e,o,t){return[o*Tt(e*de),1.65+o*Math.tan(t*de),-o*Lo(e*de)]}function at(e,o,t,n,r,l,s="field"){let a=(n+1)*(r+1),c=new Float32Array(3*a),u=new Float32Array(3*a),x=new(a>65535?Uint32Array:Uint16Array)(6*n*r);for(let m=0,v=0,C=0;m<=r;m++)for(let d=0;d<=n;d++,v++){let g=l(d/n,m/r,d,m);for(let S=0;S<3;S++)c[v*3+S]=g[S],u[v*3+S]=g[S+3];if(d===n||m===r)continue;let f=v+n+1;x[C++]=v,x[C++]=f,x[C++]=v+1,x[C++]=v+1,x[C++]=f,x[C++]=f+1}let i=new J;i.setAttribute("position",new we(c,3)),i.setAttribute(s,new we(u,3)),i.setIndex(new we(x,1)),i.computeVertexNormals();let h=new te(i,t);return h.name=o,e.add(h),h}function st(e,o,t,n,[r,l,s],a){let c=[];for(let u=1;u<n.length;u++){let[x,i,h]=n[u-1],[m,v,C]=n[u],d=Math.ceil((m-x)*r);for(let g=0;g<d;g++){let f=g/d,S=z(x,m,f),A=Tt(Math.PI*f)*s*(D(S*1.7,8)+.49*D(S*5.9,3)+.24*D(S*11,6));c.push([S,z(i,v,f)+A,z(h,C,f)])}}return c.push(n[n.length-1]),at(e.root,o,t,c.length-1,l+2,(u,x,i,h)=>{let[m,v,C]=c[i],d=Math.max(0,(h-2)/l),[g,f,S,A,p,y=0]=a(m,v,C,d);return h<2&&(g+=(2-h)*C*.13,f-=h?5:30),[...Ge(m+y,g,f),S,A,p]})}var qe=`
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
`,Zt=e=>({...Ne.clone(Ie.fog),solarDir:{value:e.sun},solarTint:e.solarRGB,freeTime:e.clock}),Qt=`
  #include <fog_pars_vertex>
  attribute vec3 field;
  varying vec3 vField, vP, vN;
  void main(){
    vField=field; vP=position; vN=normal;
    vec4 mvPosition=modelViewMatrix * vec4(position,1.);
    gl_Position=projectionMatrix * mvPosition;
    #include <fog_vertex>
  }
`,Yt=`
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    #include <fog_fragment>
  }
`;function Jt(e,o,t){return new Be({name:"Wind slab · blue ice · exposed ribs",side:Z,fog:!0,uniforms:{...Zt(e),bed:{value:new W(o)},blue:{value:new W(t)}},vertexShader:Qt,fragmentShader:`
      #include <fog_pars_fragment>
      uniform vec3 solarDir, solarTint, bed, blue;
      varying vec3 vField, vP, vN;
      ${qe}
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
        ${Yt}`})}function eo(e,o,t=!0,n={}){let r=new Map,l=new jt,s=new re(0,1,0);function a(x,i,h,m,v,C,d,g,f=0,S=0,A=0){l.position.set(i,h,m),l.scale.set(v,C,d),f?.isQuaternion?l.quaternion.copy(f):l.rotation.set(A,f,S,"YXZ"),l.updateMatrix(),r.has(x)||r.set(x,[]),r.get(x).push([l.matrix.clone(),new W(g)])}function c(x,i,h,m){let v=new re(i[0]-x[0],i[1]-x[1],i[2]-x[2]),C=v.length();C&&a("rod",(x[0]+i[0])/2,(x[1]+i[1])/2,(x[2]+i[2])/2,h,C,h,m,new Wt().setFromUnitVectors(s,v.normalize()))}function u(){let x=new oe({roughness:.79,...n});for(let[i,h]of r){let m=i==="rod"?new bt(1,1,1,e.low?4:6,1,!0):i==="round"?new bt(1,1,1,e.low?12:24):i==="leaf"?new qt(1,0):i==="dome"?new Xt(1,e.low?16:32,e.low?7:12,0,Math.PI*2,0,Math.PI/2):new It,v=new zt(m,x,h.length);v.name=o+" · "+i,h.forEach(([C,d],g)=>{v.setMatrixAt(g,C),v.setColorAt(g,d)}),v.castShadow=t,v.receiveShadow=t,e.root.add(v)}return r.clear(),x}return{put:a,rod:c,finish:u,box:(...x)=>a("box",...x)}}function to(e,o,t){let n=new Be({uniforms:Zt(e.light),side:Z,depthWrite:!1,transparent:!0,forceSinglePass:!0,fog:!0,vertexShader:Qt,fragmentShader:`
      #include <fog_pars_fragment>
      uniform float freeTime;
      uniform vec3 solarDir,solarTint;
      varying vec3 vField;
      ${qe}
      void main(){
        float t=freeTime*.27, x=vField.x, y=vField.y;
        vec2 f=vec2(5.1*x-t,1.53*y+vField.z);
        float billow=vein(f)+.43*vein(f*3.7+vec2(t,-t*.37));
        float center=abs(y+.48*(billow-.58));
        float a = smoothstep(.0,.08,x)*(1.-smoothstep(.15,1.,x))*(1.-smoothstep(.07,.78,center));
        float day=smoothstep(-.14,.045,solarDir.y);
        vec3 c=mix(vec3(.085,.136,.241),vec3(.65,.8,1.)+solarTint*.47,day);
        gl_FragColor=vec4(c,.48*a*smoothstep(.26,1.06,billow));
        ${Yt}`});t.forEach(([r,l,s,a,c,u,x],i)=>{let h=at(e.root,o,n,10,2,(m,v)=>[r+a*m,l+c*m+x*(v*2-1)*(.28+.72*m)+Tt(m*7+i)*x*.11,s+u*m,m,2*v-1,9*i+.4]);h.userData.noHorizon=!0})}var{abs:ve,cos:Oe,sin:ze,hypot:ct,PI:Po,min:ro,max:Qe}=Math,Pe=-170,be=170,Re=e=>e<0?0:e>1?1:e*e*(3-2*e),ie=(e,o,t)=>ve(e-o)>=t?0:.5+.5*Oe((e-o)*Po/t);function U(e){return Re((ve(e)-8)/40)*(e<0?5+4*ze(e*.078)+3*Oe(.13*e):-11+7*Oe(.058*e)+3*ze(.15*e))}function K(e){return 4.35+9.5*(1-Re((ve(e)-12)/22))+4.9*ie(e,-162,18)+4.5*ie(e,-111,16)+3.8*ie(e,-65,14)+4.5*ie(e,69,16)+4*ie(e,113,13)+5*ie(e,164,17)}var he=-31,ge=-145,lt=e=>Re((he-e)/27)*Re((e-ge)/26),j=e=>U(e)+lt(e)*(19.5+2.4*ze(.127*e)+1.1*Oe(.24*e)),ue=e=>3.3+1.35*ie(e,-56,9)+1.5*ie(e,-81,11)+2*ie(e,-117,10),Le=e=>j(e)-ue(e)-U(e)-K(e),pe=e=>Qe(U(e)+K(e),j(e)+ue(e)),le=e=>U(e)-K(e);function ne(e,o){let t=ve(e),n=e<0?-26:-12,r=o-U(e);return-.036+n*Re((t-17)/160)+1.6*ze(.063*e)*Re((t-23)/56)-32e-5*r*r+.018*ze(e*.43)*Oe(o*.81)+.009*ze(o*.93)-(2.9+.35*Oe(e*.14))*lt(e)*Re((r-K(e))/10)}function Ct(e,o){return e>=Pe&&e<=be&&Number.isFinite(e)&&Number.isFinite(o)&&(ve(o-U(e))<=K(e)+1e-7||ve(o-j(e))<=ue(e)+1e-7)}var oo=e=>Qe(Pe,ro(be,e)),it=(e,o)=>o>U(e)+K(e)+1e-7||o>=(U(e)+j(e))*.5&&ve(o-j(e))<=ue(e)+1e-7&&j(e)>U(e);function Do(e,o,t){let n=Qe(1,Math.ceil(ct(o,t)/.13));o/=n,t/=n;for(let r=0;r<n;r++){let l=oo(e.x+o),s=e.z+t,a=it(e.x,e.z);if(Ct(l,s)&&(Le(l)<=0||Le(e.x)<=0||it(l,s)===a)){e.x=l,e.z=s;continue}let c=Le(l)<=0,u=c?s<le(l)?le:pe:a?s<j(l)?i=>j(i)-ue(i):pe:s>U(l)?i=>U(i)+K(i):le,x=(u(e.x+.05)-u(e.x-.05))*10;e.x=oo(e.x+(o+x*(s-u(e.x)))/(1+x*x)),e.z=u(e.x)}}function no(e,o,t,n){let r=Math.ceil(ct(t,n)/.14);for(let l=1;l<=r;l++)if(!Ct(e+t*l/r,o+n*l/r))return(l-1)/r;return 1}var ao={valid:Ct,move:Do,sight:no},Ve=[[-162,"서릉 끝 · 마터호른",265.6,5,21],[-111,"고르너 빙하 합류부",165,-8,35],[-6,"서쪽 · 마터호른 첫빛",265.66,4,16],[0,"동남쪽 · 몬테로사 일출",134,7,21],[69,"동릉 눈길",90,1,46],[164,"몬테로사 전망대",132,6,26],[113,"브라이트호른 설벽",213,0,32],[-65,"쿨름 천문대",357,10,48]].map(([e,o,t,n,r])=>({x:e,z:e===-6?8:U(e)+(e===-111||e===113?K(e)-.55:e===-65?5:0),title:o,az:t,pitch:n,fov:r}));for(let[e,o,t,n,r]of[[-56,"쿨름 아래 바위문",249,-7,49],[-81,"바람막이 돌길",254,-7,48],[-117,"빙하 굽이 전망턱",165,-10,40],[-92,"눈바람 능선",265.7,5,27]])Ve.push({x:e,z:e===-92?U(e):j(e)+(e===-117?ue(e)-.9:0),title:o,az:t,pitch:n,fov:r});function St(e,o){let t=e.x,n=o.x,r=it(t,e.z),l=it(n,o.z),s=[];if(!o.via&&ct(n-t,o.z-e.z)<6&&no(t,e.z,n-t,o.z-e.z)===1)return[o];function a(c,u,x){let i=Qe(1,Math.ceil(ve(u-c)/1.4));for(let h=0;h<=i;h++){let m=c+(u-c)*h/i,v=x(m),C=s.at(-1)||e;ct(m-C.x,v-C.z)>.04&&s.push({x:m,z:v})}}if(r!==l){let c=t+n>he+ge?he:ge;a(t,c,r?j:U),a(c,n,l?j:U)}else if(o.via==="ledge"&&!r&&Qe(t,n)>=he&&ro(t,n)<=ge){let[c,u]=t>n?[he,ge]:[ge,he];a(t,c,U),a(c,u,j),a(u,n,U)}else a(t,n,r?j:U);return s.push(o),s}var{abs:Mt,min:je,max:ye,sin:ko,exp:Eo,hypot:so}=Math,[_t,ae,At]=Ge(265.66,2300,7.98),He=e=>Eo(-e*e);function pt(e,o=124){let t=H(-Math.cos(o*Math.PI/180),-.45,.47);return z(z(-.24,.4,t),z(4.11,5.6,t),ye(0,1-e/ae))}var ut=[[9,4,10,8,-4,-14,-3,-19,11],[17,7,17,14,-7,-20,-8,-26,19],[31,14,25,23,-13,-24,-21,-35,26],[53,18,35,38,-27,-31,-39,-52,36],[67,21,41,54,-32,-45,-46,-74,46],[79,26,49,57,-34,-46,-51,-90,57],[102,36,60,77,-45,-54,-67,-116,82],[130,47,75,102,-58,-65,-85,-147,98],[146,51,81,115,-63,-78,-99,-159,113],[158,55,91,128,-77,-96,-122,-191,128],[164,62,99,149,-83,-119,-143,-199,127],[176,66,104,163,-85,-133,-150,-211,137],[202,88,124,193,-100,-160,-182,-245,163],[227,112,142,219,-112,-181,-212,-304,194],[252,131,155,243,-128,-229,-234,-376,212],[278,169,182,320,-144,-241,-265,-444,248],[320,221,207,416,-170,-263,-318,-521,280],[389,314,296,524,-201,-306,-379,-617,355],[512,438,441,649,-270,-399,-498,-720,505],[795,580,660,770,-420,-548,-690,-844,758]];function Io(e){let o=e?[76,38,18,18]:[128,64,32,32],t=o.reduce((i,h)=>i+h),n=e?104:163,r=t*(n+1),l=r+5,s=new Float32Array(l*3),a=new Float32Array(l*3),c=[];function u(i,h,m,v,C,d,g){s[i*3]=_t+h,s[i*3+1]=m,s[i*3+2]=At+v,a[i*3]=C,a[i*3+1]=d,a[i*3+2]=g}for(let i=0;i<=n;++i){let h=i/n,m=9+268*h+518*h**10,v=0;for(;v<ut.length-2&&ut[v+1][0]<m;)++v;let C=ut[v],d=ut[v+1],g=(m-C[0])/(d[0]-C[0]),f=C.map((T,w)=>z(T,d[w],g)),S=ae-m,A=H(m,4,108),p=H(m,190,347),y=je(.11*m,3+.058*m),b=0;for(let T=0;T<4;++T){let w=1+T*2,B=1+(T+1)%4*2;for(let F=0;F<o[T];++F,++b){let M=F/o[T],_=z(f[w],f[B],M),G=z(f[w+1],f[B+1],M),R=so(_,G),L=ko(Math.PI*M),P=D(.039*_+.016*S,.046*G),E=M*8+.23*P+.0035*S+13*T,V=Mt(D(E,.009*S)+.29*D(2.7*E,.026*S)),q=He(V*5.3),$=Mt(D(E*2.14,.018*S+4)),Y=D(_*.105-G*.091,S*.21),N=S+.168*G-.08*_+2.8*P+1.1*Y,X=He((N-236)/5)+He((N-145)/7)+.63*He((N-102)/4),xe=D((_-G)*.041,N*.127),Ye=He(so(_-f[3],G-f[4])/(3+.033*m)),Ke=T===1?He((M-.115)*12):0,ke=L*q,vt=No(.68*ke+.22*L*(1-$)+.18*ye(0,-xe)),Je=L*(.75*V+.4*$-.65-.68*q-.35*Ke),et=.31*P+.2*Y+.21*xe+.3*X,tt=1+y*(Je+et+.33*Ye)*(1-.34*p)/R,Xe=.46*X+.32*ke+.23*Ke+.2*Ye+.14*xe+.32*p+.31*(1-A),Ee=.67*ke+.25*Ke+p*(.42+.27*P)+.23*X,$e=i*t+b,me=i*t+(b+1)%t;u($e,_*tt,S,G*tt,Xe,Ee,vt),i<n&&c.push($e,$e+t,me,me,$e+t,me+t)}}}u(r,0,ae,0,.94,0,0),u(r+1,-3,ae-1.2,2,.8,0,0),u(r+2,-7,ae-4,4,.64,.28,.2),u(r+3,-11,ae-1.6,6,.79,0,0),u(r+4,-14,ae-.52,8,.9,0,0);for(let i of[-1,1]){let h=i<0?o[0]+o[3]:o[1]+o[2],m=0;for(let v=0;v<h;v++){let C=(o[0]+t+i*v)%t,d=(C+i+t)%t;i>0?c.push(r+m,C,d):c.push(r+m,d,C),Math.round(4*(v+1)/h)>m&&(i>0?c.push(r+m,d,r+m+1):c.push(r+m,r+m+1,d),++m)}}let x=new J;return x.setAttribute("position",new we(s,3)),x.setAttribute("field",new we(a,3)),x.setIndex(c),x.computeVertexNormals(),x}var No=e=>je(1,ye(0,e)),Ft=512;function Uo(e,o){let t=o?256:512,n=t/(2*Ft),r=t/2,l=new Float32Array(t*t).fill(-1e3),s=e.attributes.position,a=e.index.array;for(let u=0;u<a.length;u+=3){let x=a[u],i=a[u+1],h=a[u+2],m=(s.getX(x)-_t)*n+r-.5,v=(s.getZ(x)-At)*n+r-.5,C=(s.getX(i)-s.getX(x))*n,d=(s.getZ(i)-s.getZ(x))*n,g=(s.getX(h)-s.getX(x))*n,f=(s.getZ(h)-s.getZ(x))*n,S=C*f-d*g;if(Mt(S)<1e-7)continue;let A=ye(0,Math.ceil(m+je(0,C,g))),p=je(t-1,m+ye(0,C,g)),y=ye(0,Math.ceil(v+je(0,d,f))),b=je(t-1,v+ye(0,d,f));for(let T=y;T<=b;T++)for(let w=A;w<=p;w++){let B=((w-m)*f-(T-v)*g)/S,F=((T-v)*C-(w-m)*d)/S;if(B<0||F<0||B+F>1)continue;let M=T*t+w;l[M]=ye(l[M],s.getY(x)*(1-B-F)+s.getY(i)*B+s.getY(h)*F)}}let c=new Nt(l,t,t,Kt,Ut);return c.needsUpdate=!0,c}function qo(e,o,t){return new Be({name:"Cervin · first light on Dent Blanche gneiss",fog:!0,side:Z,uniforms:{...Ne.clone(Ie.fog),sunDir:{value:e.sun},beam:e.solarRGB??{value:new W(1,.91,.82)},onset:{value:new yt(pt(ae,55),pt(ae))},foot:{value:new yt(pt(0,55),pt(0))},center:{value:new re(_t,ae,At)},surface:{value:Uo(o,t)}},vertexShader:`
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
      ${qe}
      float visibility(vec3 L){
        float d=${t?"7.":"4."}, shade=0.;
        for(int i=0; i<${t?11:16}; i++){
          vec3 q=P+L*d;
          if(max(abs(q.x),abs(q.z))>${Ft}. || q.y>center.y)break;
          float wall=textureLod(surface,.5+q.xz/${2*Ft}.,0.).r-q.y;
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
      }`})}function co({root:e,light:o,low:t}){let n=Io(t),r=new te(n,qo(o,n,t));r.name="Matterhorn · east wall & Hörnligrat",e.add(r)}var{abs:io,cos:wt,sin:ft,exp:zo,floor:lo,min:Bt,max:po}=Math,Te=e=>zo(-e*e),xt=5/8,uo=[[397,-55,452,139,-78],[210,-63,422,127,-83],[18,-68,405,115,-88],[-263,-78,391,98,-82],[-540,-101,337,62,-67],[-763,-128,224,31,-57],[-942,-169,135,3,-54]];function fo(e,o,t){for(let[n,r,l,s,a]of uo.slice(0,2)){let c=(o+t-1)*s;e.push([n+c*wt(a*de),r,l+c*ft(a*de),s*(t-o),a])}return e}var Oo=fo([[1039,96,1125,102,-18],[890,33,933,114,-32],[744,-9,704,109,-47],[580,-39,565,99,-66]],0,xt),Vo=fo([[1335,34,521,100,-66],[966,15,395,95,-77],[711,-29,377,83,-89],[536,-47,380,66,-92]],xt,1);function Ho(e,o){let t=Bt(lo(o),e.length-2),n=o-t,r=e[po(0,t-1)],l=e[t],s=e[t+1],a=e[Bt(e.length-1,t+2)];return l.map((c,u)=>z(c,s[u],n*n*(3-2*n))+.5*n*(1-n)*((1-n)*(s[u]-r[u])-n*(a[u]-c)))}function jo(e){let o=[],t=[],n=[],r=[],l=e?32:48,s=xt*l,a=1994431281,c=()=>(a=Math.imul(a,1664525)+1013904223>>>0)/4294967296,u=[],x=[];function i(g,f,S,A,p,y,b,T,w,B=0){return t.push(A,p,y,b),n.push(T,w,B),o.push(g,f,S)/3-1}function h(g,f,S,A,p,y,b){let T=p<0,w=f!==0,B=[];for(let F=0;F<=A;F++){let M=[],_=z(p,y,F/A),G=1-H(_,-1.12,0),R=H(_,4,6);for(let L=f;L<=S;L++){if(b&&!F){M[L]=b[L];continue}let P=L/l,E=2*(L-f)/(S-f)-1,V=T&&(w?E<0:E>0)?G:1,q=io(E)*V,$=H(q,.77,1),Y=.082*(1-E*E)+.044*D(P*5,_*2)+.018*D(P*19,_*3),N=_+Y*Bt(1,io(_)*2,_+4,6-_),[X,xe,Ye,Ke,ke]=Ho(g,N-p),vt=.052*D(N*1.65,P*3)+.024*D(N*5,P*7),Je=H(q,.91,1),et=Ke*(E+vt*(T?G:H(N,0,.8)))+Je*Math.sign(E)*(38+21*D(N*2,5)+9*D(N*8,3))*(1-R),Pt=X+et*wt(ke*de),tt=Ye+et*ft(ke*de),Xe=P+.022*ft(3*N+P*4)+.017*D(P*5,N*2)+.006*D(P*17,N*6),Ee=po(Te((Xe-xt)/.038),.66*Te((Xe-.225)/.019),.45*Te((Xe-.816)/.024),.78*$),me=(.24+.7*Te((_+2.2)/1.1)+.59*Te((_-.56)/.6)+.51*Te((_-2.62)/.45))*(.68+.45*D(P*7,_*3)+.21*D(P*16,_*6))*(1-.72*Ee)*(1-$),Dt=_*6+.42*D(_*3,w?71:19)+.13*D(P*6,_*4),kt=Dt-Math.round(Dt),ot=me*Te(kt/.142),Et=me*Te((kt-.217)/.16),Ao=4.7*D(P*4,N*2)+2.1*D(P*14,N*4)+1.1*D(P*36,N*15),wo=H(q,.62,.83)*(1-H(q,.84,.97)),Bo=xe+Ao+3.3*Ee+5*Et-13*ot+2.4*wo-8*q*q-$*(10+6*D(N*4,P*2))-Je*(124+32*D(N*3,P*4))-48*R,rt=M[L]=i(Pt,Bo,tt,P,_,me,ot,Ee,$);q<.83&&_<4.65&&_>-3.75&&(Ee>.39&&ot<.12?x.push(rt):me>.31&&ot<.2&&Et>.07&&u.push(rt)),F&&L>f&&r.push(B[L-1],B[L],rt,B[L-1],rt,M[L-1])}B=M}return B}let m=h(Oo,0,s,e?84:152,-4,0),v=h(Vo,s,l,e?84:152,-4,0);for(let g=0;g<r.length;g++)r[g]===v[s]&&(r[g]=m[s]);h(uo,0,l,e?102:180,0,6,m.concat(v.slice(s+1)));function C(g,f,S){for(let A=0;A<f&&g.length;A++){let p=lo(c()*g.length),y=g[p],b=y*3,T=y*4;g[p]=g[g.length-1],g.pop();let w=o[b],B=o[b+1],F=o[b+2],M=(S?1:2.3)+(S?3.6:4.1)*c()**2,_=M*(S?.35+.67*c():.85+1.54*c()),G=M*(c()-.5),R=c()-.5,L=c()*6.283,P=o.length/3;for(let E=0;E<5;E++){let V=L+1.25664*(E+.42*c()),q=M*wt(V),$=M*ft(V)*(.58+.54*c());for(let X=0;X<=1;X++){let xe=X?.54+.4*c():1.25;i(w+xe*q+X*G,B+(X?_+R*q:-M-4),F+xe*$,t[T],t[T+1],t[T+2],0,S?1:0,0,(S?-1:1)*(X?1:.1))}let Y=P+2*E,N=P+2*((E+1)%5);r.push(Y,Y+1,N,N,Y+1,N+1),E>1&&r.push(P+1,Y+1,Y-1)}}}C(u,e?216:510,!1),C(x,e?134:435,!0);let d=new J;return d.setAttribute("position",new ee(o,3)),d.setAttribute("flow",new ee(t,4)),d.setAttribute("deposit",new ee(n,3)),d.setIndex(r),d.computeVertexNormals(),d}function xo({root:e,low:o,light:t}){let n=new Be({name:"Pennine firn · fractured ice and supraglacial till",side:Z,fog:!0,uniforms:{...Ne.clone(Ie.fog),sun:{value:t.sun},beam:t.solarRGB},vertexShader:`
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
      ${qe}
      void main(){
        vec3 face=normalize(cross(dFdx(P),dFdy(P)));
        float block=step(.05,abs(bed.z));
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
        float phase=f.y*11.7+.83*drift+.14*chip;
        float aa=clamp(.42*fwidth(phase),.012,.31);
        float split=fract(phase)-.5;
        float stress=stream.z*(1.-block)*(1.-smoothstep(.14,.31,aa));
        float cut=stress*(1.-smoothstep(.018,.065+aa,abs(split)));
        float lip=stress*(1.-smoothstep(.035,.096+aa,abs(split-.138)));
        // Stream depth follows the actual depressed mesh even when the
        // smaller cuts have filtered away. Separate blue walls from the slot.
        float depth=stream.w+.47*cut;
        float wall=smoothstep(.012,.26,depth);
        float slot=smoothstep(.13,.58,depth);
        float hollow=max(.56*bed.y,.48*wall+.52*slot);
        float cap=smoothstep(.68,.98,bed.z);
        float snow=smoothstep(.44,1.,n.y+.54*(drift-.5)+.42*(chip-.5)
          +.27*(streak-.5)-.39*stream.z-.7*hollow+.36*cap+.52*lip);
        vec3 firn=mix(vec3(.32,.59,.71),vec3(.89,.94,.99),snow);
        firn=mix(firn,vec3(.52,.52,.50),.61*till);
        firn=mix(firn,vec3(.13,.41,.55),wall);
        firn=mix(firn,vec3(.026,.109,.196),slot);
        vec3 rock=mix(vec3(.066,.058,.057),vec3(.33,.277,.225),.38*grit+.36*chip+.26*streak);
        vec3 base=mix(firn,rock,moraine)*(.84+.29*grit+.28*lip);

        // The high cirques catch direct light before the tongue. Project
        // broken ridge shadows across the valley as the sun changes bearing.
        float h=sun.y, day=smoothstep(-.162,.054,h), noon=smoothstep(.04,.41,h);
        vec2 shadow=vec2(dot(P.xz,vec2(-sun.z,sun.x)),dot(P.xz,sun.xz));
        float ribs=vein(shadow*vec2(.009,.0016))+.34*vein(shadow*vec2(.032,.006));
        float ridge=.146+.14*(ribs-.6)-.00062*P.y+.028*bed.y+.012*(chip-.5);
        float lit=smoothstep(ridge-.014,ridge+.012,h)*smoothstep(0.,.023,h)*(1.-.83*hollow);
        float ao=(1.-.51*hollow)*(.76+.21*drift+.14*chip-.23*bed.y-.14*moraine);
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
      }`}),r=new te(jo(o),n);r.name="Grenzgletscher · Gorner confluence · Gornergletscher",e.add(r)}var{sin:De,cos:Me,PI:ce}=Math,fe=15857151,se=4277331,Ce=3618362,Se=12430999,mo=14857579,k=-67,ho=-25.25;function mt(e,o,t){let n=[],r=[],l=[],s=[],a=new W;function c(x,i,h,m,v,C=0,d=1){let g=n.length/3;a.set(v),n.push(...x,...i,...h,...m),l.push(C,x[1],d,i[1],d,h[1],C,m[1]);for(let f=0;f<4;f++)r.push(a.r,a.g,a.b);s.push(g,g+1,g+2),h!==m&&s.push(g,g+2,g+3)}function u(){let x=new J;x.setAttribute("position",new ee(n,3)),x.setAttribute("color",new ee(r,3)),x.setAttribute("uv",new ee(l,2)),x.setIndex(s),x.computeVertexNormals();let i=new te(x,t);i.name=o,i.castShadow=i.receiveShadow=!t.isMeshBasicMaterial,e.add(i)}return{face:c,finish:u}}function Wo(){let e=new oe({vertexColors:!0,roughness:.96});return e.onBeforeCompile=o=>{o.vertexShader=`varying vec2 course;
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
      diffuseColor.rgb*=mix(block,vec3(.94),smoothstep(.32,1.5,px));`)},e}function Ko(e,o,t,n,r){let l=e?10:20,s;for(let[c,u,x,i]of[[-10.4,25,14,0],[-11.5,25.8,14.5,.38],[-15,26.7,15,.85],[-23,27,16,1.2],[-42,28,17,1.5],[-95,29,18,1]]){let h=[];for(let m=0;m<4*l;m++){let v=m%l*2/l-1,C=Math.floor(m/l),d=[v,1,-v,-1][C],g=[1,-v,-1,v][C];h.push([k+d*u+(r()*2-1)*i,c+(c===-95?0:(r()-.5)*i*4),-33+g*x+(r()*2-1)*i-Math.max(0,x-14)*1.35])}if(s)for(let m=0;m<h.length;m++){let v=(m+1)%h.length;t.face(h[m],h[v],s[v],s[m],new W(c<-23?5591386:7367011).multiplyScalar(.55+r()*.65))}s=h}let a=[[k-25,-19],[k+25,-19],[k+25,-47],[k-25,-47]];a.forEach(([c,u],x)=>{let[i,h]=a[(x+1)%4];o.face([c,-10.4,u],[i,-10.4,h],[i,-7.3,h],[c,-7.3,u],8550769,0,Math.hypot(i-c,h-u))}),n(k,-7.52,-33,50.5,.58,28.42,se),n(k,-7.13,-33,50.55,.26,28.48,fe)}function Xo(e,o,t,n,r){let s=n?12:22,a=(u,x,i)=>{let h=De(u)*4.19,m=Me(u)*(4.19+i)*Me(x);return[e+h*Me(t)+m*De(t),o+Me(u)*(4.19+i)*De(x),ho-h*De(t)+m*Me(t)]};function c(u,x,i,h){for(let m=0;m<s;m++){let v=m*ce/s,C=(m+1)*ce/s;r.face(a(u,v,i),a(x,v,i),a(x,C,i),a(u,C,i),h)}}c(-.133,.133,0,1515308);for(let u of[-1,1]){let x=(h,m,v,C)=>u>0?c(h,m,v,C):c(-m,-h,v,C);x(.129,.155,.16,15922424),x(.102,.132,.08,5331301);for(let[h,m,v]of[[.102,0,.08],[.129,.08,.16],[.155,.16,.045]])for(let C=0;C<s;C++){let d=C*ce/s,g=(C+1)*ce/s,f=u>0?m:v,S=u>0?v:m;r.face(a(u*h,d,f),a(u*h,d,S),a(u*h,g,S),a(u*h,g,f),se)}let i=n?5:9;for(let h=0;h<i;h++){let m=.15+(ce/2-.15)*h/i,v=.15+(ce/2-.15)*(h+1)/i;x(m,v,.045,h%2?11977165:13028821),h>0&&x(m-.01,m+.01,.075,7503759)}}}function $o(e,o){let t=k,n=-24.2;o.rod([t,5,n],[t,12.2,n],.057,11908794),o.put("leaf",t,12.23,n,.12,.14,.12,mo);let r=new oe({side:Z,flatShading:!0,roughness:.92});r.onBeforeCompile=l=>{l.uniforms.now=e.light.clock,l.vertexShader=`attribute vec3 field; varying vec2 clothUV; uniform float now;
`+l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      clothUV=field.xy;
      float u=field.x, gust=9.*u-4.1*now+field.y*.93;
      float billow=u*(.32*sin(gust)+.13*cos(gust*2.2));
      transformed+=vec3(.45*billow+.08*u*sin(now*2.),u*(.11*cos(gust)+.07*sin(now*3.)),billow);`),l.fragmentShader=`varying vec2 clothUV;
`+l.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      vec2 q=abs(clothUV-.5);
      float mask=1.-max(smoothstep(.089,.099,min(q.x,q.y)),smoothstep(.306,.319,max(q.x,q.y)));
      diffuseColor.rgb=mix(vec3(.87,.006,.019),vec3(.98),mask);`)},at(e.root,"Kulm · Swiss cross",r,e.low?12:24,e.low?5:9,(l,s)=>[t+.06+2.4*l,12.08-2.67*s-.21*l,n-1.17*l,l,s,0])}function go(e){let{root:o,low:t}=e,n=3100,r=()=>(n=Math.imul(1664525,n)+1013904223>>>0)/4294967296,l=eo(e,"Kulm · cornices and ironwork"),{box:s}=l,a=mt(o,"Kulm · gneiss",Wo()),c=mt(o,"Kulm · cut stone",new oe({vertexColors:!0,roughness:.86,flatShading:!0})),u=mt(o,"Kulm · rotating shutters",new oe({vertexColors:!0,roughness:.36,metalness:.48})),x=new Vt({vertexColors:!0}),i=mt(o,"Kulm · occupied rooms",x);Ko(t,a,c,s,r),n=1907;function h(d,g,f,S,A,p,y){let b=(B,F,M)=>[d+Me(f)*B+De(f)*M,S+F,g-De(f)*B+Me(f)*M];function T(B,F,M,_,G,R,L){let P=F-_/2,E=F+_/2,V=M-G/2,q=M+G/2;B.face(b(P,V,R),b(E,V,R),b(E,q,R),b(P,q,R),L)}T(c,0,0,A+.31,p+.34,.044,4537399),T(c,0,0,A+.15,p+.22,.061,2170660);let w=y?new W(16758883).lerp(new W(16769187),r()).multiplyScalar(.58+r()*.42):3621970;if(T(y?i:c,0,0,A,p,.083,w),T(c,0,0,.058,p,.105,Ce),T(c,0,p*.18,A,.067,.11,Ce),t&&T(c,0,p/2+.2,A+.48,.16,.09,Se),!t){for(let B of[-1,1]){let F=B*(A/2+.18),M=F-.065,_=F+.065,G=-p/2-.12,R=p/2+.12;T(c,F,0,.13,p+.24,.21,10917507),c.face(b(M,G,-.09),b(M,G,.21),b(M,R,.21),b(M,R,-.09),7101777),c.face(b(_,G,.21),b(_,G,-.09),b(_,R,-.09),b(_,R,.21),7101777)}s(...b(0,p/2+.2,.06),A+.54,.16,.31,Se,f),s(...b(0,-p/2-.2,.115),A+.49,.17,.32,Se,f)}s(...b(0,-p/2-.082,.14),A+.45,.112,.36,fe,f)}let m=[[k-18,-22],[k+18,-22],[k+18,-36],[k-18,-36]];m.forEach(([d,g],f)=>{let[S,A]=m[(f+1)%4];a.face([d,-7.1,g],[S,-7.1,A],[S,5.2,A],[d,5.2,g],10521980,0,Math.hypot(S-d,A-g))});for(let d=0;d<4;d++){let g=-5.3+d*2.88;s(k,g-1.34,-29,36.28,.145,14.26,d?Se:se);for(let f=-5;f<=5;f++)f===0&&!d||h(k+f*2.67,-22,0,g,d?.98:1.42,d?1.53:1.75,r()<(d?.36:.8));for(let f of[-1,1])for(let S=0;S<2;S++)h(k+f*18,-31.05-3.07*S,f*ce/2,g,1,1.52,r()<.38)}s(k,4.84,-29,36.4,.23,14.5,Se),s(k,5.2,-29,36.85,.51,14.92,se),s(k,5.53,-29,36.94,.23,15,fe),s(k,5.99,-31,23,1.2,6,8484459),s(k,6.62,-31,23.55,.28,6.5,se),s(k,6.83,-31,23.65,.19,6.58,fe);for(let d of[-1,1]){let g=k-11.85*d,f=k+11.85*d,S=-31+d*3.3;c.face([g,6.88,S],[f,6.88,S],[f,7.66,-31],[g,7.66,-31],d>0?fe:12241380);let A=[f,7.66,-31];c.face([f,6.88,S],[f,6.88,-31-d*3.3],A,A,se)}for(let d of[-9,-4,5,9]){let g=k+d,f=d>0?-32:-30;s(g,7.43,f,1.04,1.95,1.23,9929841),s(g,8.41,f,1.28,.19,1.45,se),s(g,8.54,f,1.32,.11,1.47,fe);for(let S of[-.3,.3])l.rod([g+S,8.5,f],[g+S,9.06,f],.164,Ce)}for(let d of[-1,1]){let y=function(b,T,w,B,F,M){for(let _=0;_<S;_++){let G=2*ce/S,R=(_-.5)*G,L=R+G,P=p(L,T+w,F);b.face(p(R,T,B),p(L,T,B),P,F?p(R,T+w,F):P,M,R*A,L*A)}},g=k+18*d,f=d<0?9.15:8.65,S=t?16:32,A=4.38,p=(b,T,w)=>[g+De(b)*w,T,ho+Me(b)*w];y(a,-7.15,f+6.32,A,A,11312009);for(let b=0;b<5;b++){let T=-5.3+b*2.88;y(c,T-1.42,.24,A+.13,A,Se);for(let w=-1;w<=4;w++){let B=w*ce/4*d;if((w===-1||w===4)&&b<4)continue;let[F,,M]=p(B,T,A);h(F,M,B,T,.86,1.45,r()<.33)}}y(c,f-1.22,.38,A,A+.27,Se),y(c,f-.84,.15,A+.27,A+.27,se),y(c,f-.69,.12,A+.27,4.05,fe),y(u,f-.59,.59,4.22,4.22,7239816),y(u,f-.12,.17,4.32,4.32,13159891),y(c,f,.02,4.22,0,se),Xo(g,f,d<0?.72:.25,t,u)}if(!t)for(let d=0;d<4;d++)for(let g=-5;g<=5;g++)h(k+g*3,-36,ce,-5.3+d*2.88,1,1.52,r()<.31);s(k,-5.54,-21.9,2.28,2.95,.39,4797225);for(let d of[-1,1]){h(k+d*.48,-21.68,0,-5.33,.6,1.44,!0),s(k+d*1.53,-5.55,-20.46,.19,2.9,.19,Ce);let g=k+d*8;s(g,-6.49,-20.33,3.07,.16,.57,7950650),s(g,-6.11,-20.58,3.07,.42,.11,9528906),s(g,-5.87,-20.58,3.09,.095,.17,fe);for(let f of[-1,1])s(g+f,-6.77,-20.33,.13,.56,.52,Ce);for(let f=0;f<=10;f++)s(k+d*(2+2.2*f),-6.48,-19.24,.08,1.08,.08,Ce);for(let f of[-6.35,-5.97])s(k+d*13,f,-19.24,22.1,.067,.07,Ce)}s(k,-4.04,-21.05,3.72,.25,2.38,se),s(k,-3.86,-21.05,3.76,.14,2.42,fe);for(let d=0;d<3;d++)s(k,-6.93+.14*d,-20.84-.23*d,2.88,.16,2.94-.46*d,Se);s(k,-3.48,-21.78,2.5,.66,.16,Ce);let v=[[0,.2],[.124,.105],[.124,-.105],[0,-.2],[-.124,-.105],[-.124,.105],[0,0]];["01236","12","012345","012345"].forEach((d,g)=>{for(let f of d){let[S,A]=v[f],p=f%3===0;s(k+(g-1.5)*.48+S,-3.48+A,-21.675,p?.27:.052,p?.05:.21,.06,mo)}}),$o(e,l),l.finish(),a.finish(),c.finish(),u.finish(),i.finish();function C({sun:d}){let g=1-H(d.y,-.063,.12);x.color.setRGB(.057+.92*g,.078+.64*g,.137+.29*g)}return C(e.light),C}var xr=Math.PI/180,Zo=2*Math.PI,Fe=(e,o,t)=>e+t*(o-e),vo=e=>Math.max(0,Math.min(e,1));function O(e,o,t){let n=vo((t-e)/(o-e));return n*n*(3-2*n)}function Gt(e){return()=>(e=1664525*e+1013904223>>>0)/4294967296}function dt(e,o){let t=Math.imul(e,1261560445)^Math.imul(o,472329787),n=Math.imul(t^t>>>14,2146121005);return(Math.imul(n^n>>>15,2221713035)>>>0)/2147483648-1}function Q(e,o){let t=Math.floor(e),n=Math.floor(o),r=O(t,t+1,e),l=O(n,n+1,o);return Fe(Fe(dt(t,n),dt(t+1,n),r),Fe(dt(t,n+1),dt(t+1,n+1),r),l)}var ht=(e,o=e,t=0,n=1)=>new W(e).lerp(new W(o),vo(t)).multiplyScalar(n),_e=class{constructor(){Ze(this,"p",[]);Ze(this,"c",[]);Ze(this,"f",[]);Ze(this,"data",[])}v(o,t,n,r,l){let s=this.p.length/3;return this.p.push(o,t,n),typeof r=="number"&&(r=new W(r)),this.c.push(r.r,r.g,r.b),l!==void 0&&this.data.push(l),s}patch(o,t,n,r=!1){let l=o+1;for(let s=0;s<=t;s++)for(let a=0;a<=o;a++){if(n(a/o,s/t,a,s),!a||!s)continue;let c=this.p.length/3-1,u=c-(r?1:l),x=c-(r?l:1);this.f.push(c,u,x,u,c-l-1,x)}}pole(o,t,n,r,l,s=5,a=!1){let c=new re(t[0]-o[0],t[1]-o[1],t[2]-o[2]).normalize(),u=Math.abs(c.z)<.91?new re(0,0,1):new re(1,0,0);u.cross(c).normalize();let x=new re().crossVectors(c,u),i=this.p.length/3;for(let h=0;h<s;h++){let m=Zo*h/s,v=Math.cos(m),C=Math.sin(m),d=u.x*v+x.x*C,g=u.y*v+x.y*C,f=u.z*v+x.z*C,S=this.v(o[0]+d*n,o[1]+g*n,o[2]+f*n,l);this.v(t[0]+d*r,t[1]+g*r,t[2]+f*r,l);let A=i+2*((h+1)%s);this.f.push(S,A,S+1),r>0&&this.f.push(A,A+1,S+1),a&&h>0&&h+1<s&&this.f.push(i,A,S,i+1,S+1,A+1)}}mesh(o,t,n,r=!1){let l=new J,s=(u,x,i)=>l.setAttribute(u,new ee(x,i));s("position",this.p,3),s("color",this.c,3),this.data.length&&s("field",this.data,1),l.setIndex(this.f),l.computeVertexNormals();let a=l.attributes.normal;for(let u=0;u<a.count;u++)a.getX(u)===0&&a.getY(u)===0&&a.getZ(u)===0&&a.setXYZ(u,0,1,0);let c=new te(l,n??new Ht({vertexColors:!0,side:Z}));return c.name=t,c.receiveShadow=c.castShadow=r,o.add(c),c}},Qo=`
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
`;function bo(e,o,{field:t=!1,surface:n="",motion:r="",uniforms:l={},declarations:s=""}={}){return e.customProgramCacheKey=()=>o,e.onBeforeCompile=a=>{Object.assign(a.uniforms,l);let c=`varying vec3 vStoneP;
${t?"varying float vField;":""}
${s}
`;a.vertexShader=c+(t?`attribute float field;
`:"")+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vStoneP = position;
${t?"vField = field;":""}
${r}`),a.fragmentShader=c+Qo+a.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
${n}`)},e}var{abs:yo,sin:Lt,cos:To,max:We,min:gt,hypot:Yo}=Math;function Rt(e,o){let t=gt(be,We(Pe,e)),n=Yo(We(0,o-pe(t)-.8,le(t)-o-.8),e-t),r=O(0,9,n),l=Q(.095*e+.024*o,.04*o)+.33*Q(.32*e,.28*o),s=ne(t,We(le(t)-.8,gt(pe(t)+.8,o))),a=n*(.4+.29*r)+gt(n,46)*(.31*l+.13*Lt(o*.15+.31*e)),c=O(-100,-91,e)*(1-O(-44,-34,e))*O(9,20,-o)*(1-O(55,73,-o));return Fe(s-a*O(0,4,n),-7.3+.2*l,c)}function Jo(){return bo(new oe({vertexColors:!0,roughness:.88}),"gorner.windpack.4",{field:!0,surface:`
  vec2 uv=vStoneP.xz + vStoneP.y*vec2(.18,.67);
  float scour=grit(uv*vec2(1.2,5.)+grit(uv*.71));
  float chips=grit(uv*18.),spark=grit(uv*113.);
  float layers=grit(vec2(uv.x*.26,vStoneP.y*.62+.12*uv.y)+scour*.11);
  // Wind flutes narrow towards the crest. Filter them before they turn to stripes.
  float rib=uv.x*1.25+uv.y*4.8+scour*1.7+layers*2.;
  float wind=pow(.5+.5*sin(rib),4.)*(1.-smoothstep(.28,1.45,fwidth(rib)));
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
  snow*=1.-.14*tread-.26*boot-.072*wind*(1.-tread);
  // The lower traverse has patches of exposed gravel, not another white stripe.
  mica*=mix(vec3(.78,.85,.96),vec3(1.17,1.06,.96),smoothstep(-.35,.32,layers+chips*.4));
  diffuseColor.rgb*=mix(mica,snow,cover);
 `})}function Co({root:e,low:o,rock:t}){let n=Gt(12597),r=Jo(),l=new oe({vertexColors:!0,metalness:.47,roughness:.37}),s=[],a=new _e,c=new _e,u=[],x=6911101,i=(p,y)=>y>0?pe(p)+.8:le(p)-.8;function h(p,y,b){let T=b-U(y),w=ne(y,b),B=T-K(y),F=j(y)-b-ue(y),M=O(-.35,2.4,B)*O(-1.6,1.4,F),_=O(.2,3.2,B),G=1-O(.45,2,yo(b-j(y))),R=3+We(-1.75,gt(1.75,T)),L=.23+.46*Q(y*.38,b*.65)+.21*Q(y*1.12,b)-.28*G-.86*M,P=O(-.5,.8,We(le(y)-b,b-pe(y)));p.v(y,w,b,ht(14213100,10859980,P+.58*_,.96+.08*Q(y,b)-.22*M),Fe(R,L,_))}let m=p=>p<-31&&p+34>-145?o?68:102:o?34:68;for(let p=Pe;p<be;p+=34){let y=p<-31&&p+34>-145,b=new _e,T=y?o?48:64:o?16:32,w=m(p);b.patch(w,T,(M,_)=>{let G=p+34*M;h(b,G,Fe(i(G,-1),i(G,1),_))});let B=b.mesh(e,"Ridge · compressed snow",r);B.receiveShadow=!0;let F=[];for(let M of[-1,1]){let _;for(let G=0;G<=17;G++){let R=p+2*G,L=i(R,M),P=ne(R,L),E=$=>[R,P+$,L],V=M>0&&lt(R)>.5?ue(R)>4.2:K(R)>6.25,q=V?.046:.053;G&&(a.pole(E(-.24),E(1.02),q,q,V?x:8871490,6,!0),a.pole(E(.83),E(.96),q+.002,q+.002,M>0&&Le(R)>0?15972679:V?11322067:13848630,6),a.pole(E(.99),_(.99),V?.039:.013,V?.039:.013,10530487,o?4:7),a.pole(E(.49),_(.49),.012,.012,x,4),V&&a.pole(E(-.035),_(-.035),.17,.17,7829111,6,!0)),_=E}for(let G=0;G<(o?24:57);G++){let R=p+34*n(),L=.07+n()**3*1.8,P=i(R,M)+M*(1.05+2.6*L+n()**2*8),E=Rt(R,P);F.push([R,E,P,L,.72*L,L*.69,n()<.35?10726580:6840159,n()*2])}}for(let M of t(F))s.push([p+17,M])}let v=new _e,C=new _e,d=Gt(6792976);function g(p,y){let b=Le(p),T=O(1.1,6,b),w=Q(.21*p,1.7*y),B=Q(.85*p,3.2*y),F=U(p)+K(p),M=y<.48?.07+y*1.32:.7+(y-.48)*.48,_=F+b*(M+.028*w+.017*B),G=O(0,.46,y)*O(.97,.58,y),R=ne(p,_)-.32+T*G*(2.48+1.13*w+.4*B),L=.36*Q(.11*p,1.5*R-.12*p)+.36*B;v.v(p,R,_,ht(9734787,6512485,.5+L,.9+.14*w),.2+L-.75*O(.5,.7,y)+.17*w)}v.patch(o?142:284,o?10:18,(p,y)=>g(-133+89*p,y)),v.mesh(e,"Kulm · schist windbreak",r,!0);for(let p=-133;p<-44;p+=2.75){if(Le(p)<1.6)continue;let y=U(p)+K(p)+.41,b=ne(p,y),T=.88+.28*d();C.pole([p,b-.17,y],[p,b+T,y],.041,.038,6768439,5,!0),C.pole([p,b+T-.23,y],[p,b+T,y],.044,.042,13123380,5,!0),C.pole([p,b+T-.14,y],[p,b+T-.08,y],.045,.045,15528951,5)}C.mesh(e,"Kulm · winter route stakes",l,!0);for(let p of[Pe,be]){let y=i(p,-1),b=9;for(let T=0;T<=b;T++){let w=Fe(y,i(p,1),T/b),B=ne(p,w),F=M=>[p+Math.sign(p)*.65,B+M,w];if(a.pole(F(-.38),F(1),.048,.048,x,6,!0),T<b)for(let M of[.48,1])a.pole(F(M),[F(M)[0],F(M)[1],w+(i(p,1)-y)/b],.03,.03,11122624,6)}}for(let[p,y,b]of[[-9,1,265],[5,1,139],[1,-1,347],[157,1,144],[-115,1,165]]){let T=i(p,y)+.15*y,w=ne(p,T),B=b*Math.PI/180,F=(_,G,R)=>[p+_*Lt(B)+G*To(B),w+R+.11*_,T-_*To(B)+G*Lt(B)],M=(_,G,R,L)=>a.pole(_,G,R,R,L,o?6:12,!0);M(F(0,0,-.23),F(0,0,.19),.17,x),M(F(0,0,0),F(0,0,1.42),.08,4541265),M(F(0,-.16,1.41),F(0,.16,1.41),.115,9790788);for(let _ of[-.081,.081])M(F(-.18,_,1.52),F(.22,_,1.52),.081,6781575),M(F(.21,_,1.52),F(.226,_,1.52),.065,1653577),M(F(-.27,_,1.52),F(-.17,_,1.52),.044,2566453)}a.mesh(e,"Viscope · crest rail",l,!0);let f=o?18:32;function S(p,y){let b=Rt(p,y),T=Q(p*.073,y*.107),w=We(y-pe(p),le(p)-y),B=.46+.73*T+.3*Q(.31*p,.14*y)-.49*O(5,40,w);c.v(p,b,y,ht(10660540,16251135,.56+.35*T),w<1?.86:B)}let A=(p,y,b)=>i(p,b)+b*480*y**2.52;for(let p of[-1,1]){for(let T=Pe;T<be;T+=34)c.patch(m(T),f,(w,B)=>{let F=T+34*w;S(F,A(F,B,p))},p<0);let y=p*be,b=p<0?o?48:64:o?16:32;c.patch(f,2*f+b,(T,w,B,F)=>{let M=F<f?A(y,1-F/f,-1):F>f+b?A(y,(F-f-b)/f,1):U(y)+(K(y)+.8)*(2*(F-f)/b-1);S(y+p*440*T**2.25,M)},p<0);for(let T=0;T<(o?120:310);T++){let w=n()*600-300,B=p*(40+n()*215),F=Rt(w,B),M=1+n()*6;B<0&&B>-80&&w>-107&&w<-28||B>0&&B<pe(w)+M*2+2||u.push([w,F-M*.5,B,M*1.65,M*1.14,M*.82,n()<.53?7629674:9607073,n()])}}return c.mesh(e,"Ridge · schist apron",r),t(u),p=>{if(p)for(let[y,b]of s)b.visible=yo(y-p.position.x)<(o?72:110)}}var{sin:Ae,cos:er,abs:So,max:Fr,min:_r,exp:Mo,hypot:Fo}=Math;function tr(e,o){let{low:t}=e;st(e,"Nordend · Dufourspitze · Lyskamm",o,[[86,-5,1780],[92,3.9,1800],[102,3.6,1860],[109,3.72,1840],[111,3.8,1760],[113,4.14,1590],[115,6.18,1600],[116.4,7.61,1540],[117.9,7.82,1515],[119,8.55,1500],[120.8,9,1492],[122.1,9.42,1470],[123.4,9.83,1445],[124.32,10.48,1450],[124.8,10.19,1460],[125.9,9.63,1464],[126.8,9.72,1470],[127.8,10.05,1473],[128.64,10.54,1478],[129.16,10.21,1478],[129.72,9.65,1500],[131.2,9.23,1530],[131.76,8.9,1540],[133,8.39,1565],[134,7.72,1600],[135,7.31,1670],[136.4,7.66,1730],[138.7,7.01,1770],[140.1,7.26,1810],[141.8,6.73,1700],[143.5,7.17,1610],[145,8.13,1510],[147.3,9.59,1450],[149.36,10.32,1410],[151.6,9.68,1390],[154,10.14,1330],[157.2,9.08,1325],[161,7.85,1360],[164.3,7.4,1360],[167,6.3,1440],[171,1,1450],[177,-7,1520]],t?[2.7,27,.18]:[4.2,46,.18],(r,l,s,a)=>{let c=Mo(-(((r-135)/6.3)**2))+.85*Mo(-(((r-117)/8)**2)),u=r+2.3*Ae(r*.38)*a+.34*D(r*.55,a*6),i=(So(D(u*.47,1+a*1.5))+.41*So(D(u*1.26,a*3))+.14*D(u*3.6,a*8)-.54)*(1-.52*c)*Ae(a*3.08)**.64,h=.044*Ae(a*30+s*.01)*c*Ae(a*3.14),m=s*(1-.52*a-.074*i+h),v=z(l,-18,a**1.22)-1.7*i-1.07*c*a,C=.46+c*.3+h*2.6-.51*H(a,.24,.64)-.47*i;return[m,v,C,1.04-1.61*a,-1.4+a*11+c*.53,1.3*a*Ae(r*.25)]}),st(e,"Castor · Pollux · Breithorn",o,[[151,-9,1360],[158,4.65,1370],[163,7.63,1280],[168,7.45,1270],[173.5,9.12,1190],[177,7.99,1150],[180,8.42,1100],[182.4,9.5,1070],[186.2,7.77,1020],[190.2,8.25,1010],[194,10.18,990],[196.8,9.78,995],[199.4,10.34,1e3],[202.7,9.95,1005],[206.2,10.64,986],[209,10.6,975],[211.4,10.88,977],[214,10.3,970],[217,8.76,990],[221,7.65,1020],[225,6.87,1070],[228,7.44,1130],[230,6.89,1160],[233,4.64,1180],[239,3.67,1450],[248,-3,1430]],t?[1,16,.25]:[1.65,23,.25],(r,l,s,a)=>{let c=D(.29*r+Ae(5*a)*.46,4*a)+.32*D(.94*r,a*4),u=Ae(3.14*a)*c;return[s*(1-.58*a+u*.073),z(l,-23,a**1.28)+u,.45+.1*c-.32*a,1-a*1.5,-1.27+10*a,2*a]}),st(e,"Mattertal · Weisshorn · Dom · Findel",o,[[205,-6,1970],[222,4,1800],[235,3.6,1660],[244,3.98,1700],[252,3.23,1970],[260,2.5,2120],[268,1.36,2400],[277,3.2,2070],[284,3.89,1950],[292,5.41,1810],[296,4.14,1740],[301,5.12,1730],[307,4.62,1860],[314,5.55,2010],[317,4.54,2100],[323,4.2,2090],[330,4.36,2180],[334,4.5,2150],[338.2,5.54,2060],[343,4.6,2240],[352,1.24,2440],[360,1.6,2250],[368,2.1,2100],[374,3.59,2030],[382,5.44,1970],[384.8,6,1950],[390,4.73,1900],[396,4.3,1840],[405,2.4,1750],[410,2.47,1780],[417,5.72,1640],[420,6.4,1690],[422,4.93,1710],[425,6.01,1680],[429,6.15,1640],[431,5.1,1590],[437,3.27,1600],[443,5.62,1510],[447,5.05,1440],[449,4,1440],[451,4.56,1430],[454,3.94,1470],[468,3.69,1480],[478,-8,1490]],t?[.94,10,.38]:[1.52,15,.38],(r,l,s,a)=>{let c=D(.33*r+a*.34,3*a)+.44*D(r*.98,5*a);return[s*(1-.69*a+.1*Ae(a*3.14)*c),z(l,-24,a**1.27)+c*a*2,.41-a*.51+.12*c,.71-a,-.94+9*a,3*a*er(r*.13)]})}function or(){let e,o="능선 산책";function t(n,r){n.clear(),e?.remove(),e=document.createElement("dialog"),e.id="gornergratTrail",e.setAttribute("aria-label","고르너그라트 능선"),e.style.cssText="background:#101e32;color:#fff5de;border:1px solid #d6c7a8;border-radius:18px;width:min(355px,90vw);max-height:83dvh;padding:18px;box-sizing:border-box;overflow:auto;margin:auto",e.innerHTML='<strong style="font-size:18px">고르너그라트 능선</strong><p style="font-size:13px;color:#c6d8d4;line-height:1.55">서쪽 봉우리에 먼저 빛이 들고, 동남쪽에서 해가 보여요.<br>눈 능선은 위쪽, 바위길은 빙하 쪽으로 내려가요.<br>직접 움직이면 안내가 멈춰요.</p>';let l=r.x>=he?0:r.x<=ge?3:null,s={8:"남쪽 · 바위길",7:"서쪽 · 눈 능선",3:"일출과 첫빛",4:"동쪽 · 설벽"};for(let a of[...l===null?[]:[-2],3,2,8,9,10,7,11,1,0,4,6,5,-1]){if(s[a]){let x=document.createElement("div");x.textContent=s[a],x.style.cssText="font-size:12px;color:#9ed2ea;margin:14px 0 6px",e.append(x)}let c=document.createElement("button"),u=a===-2?{...Ve[l],via:"ledge",title:l?"바위길로 일출 전망점까지":"바위길로 서릉 끝까지"}:Ve[a];if(c.style.cssText="color:inherit;background:#ffffff0c;border:1px solid #ffffff24;display:flex;align-items:center;justify-content:space-between;width:100%;border-radius:10px;min-height:42px;font-size:14px;padding:7px 12px;margin-top:5px",u){a===-2?(c.dataset.loop="ledge",c.style.background="#285875"):c.dataset.stop=a,c.textContent=u.title;let x=document.createElement("span");x.style.color="#ffd396";let i=St(r,u).reduce((h,m,v,C)=>h+Fo(m.x-(C[v-1]||r).x,m.z-(C[v-1]||r).z),0);x.textContent=i<.15?"현재 위치":`${Math.round(i)} m`,c.append(x)}else c.textContent="닫기";c.onclick=()=>{e.close(),u&&n.walk(u)},e.append(c)}document.body.append(e),e.showModal()}return{label:o,route:St,open:t,outlook:n=>Ve.find((r,l)=>l!==3&&Fo(n.x-r.x,n.z-r.z)<1.3),dispose(){e?.remove()}}}function _o(e){let o=Jt(e.light,7497333,10996474);tr(e,o),co(e),xo(e);let t=go(e),n=Co(e),r=or();return to(e,"Blown summit flour",[[...Ge(265.66,2300,7.98),-42,4,-58,8],[...Ge(124.3,1448,10.46),-71,5,-43,9],[...Ge(149.4,1408,10.26),-55,3,-29,7]]),{height:ne,nav:ao,trail:r,offset:-4,dualLight:!0,photo:{...Ve[2],first:!0},tick(l){t(l),n(e.camera)},dispose(){r.dispose()}}}worldResult=_o(worldContext);worldResult.schedule={dawn:1798786005346,rise:1798787445346,contact:1798790998849,full:1798791183233,end:1798791939355};
return worldResult}
