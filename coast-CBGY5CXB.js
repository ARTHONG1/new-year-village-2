import{$ as gt,Aa as xt,Ba as P,C as ut,G as R,La as W,O as L,Q as dt,V as mt,Y as pt,b as nt,d as rt,fa as ht,i as st,j as it,k as at,s as lt,u as ct,x as ft}from"./coast-HFYW5AZ5.js";import"./coast-OEN5RKOC.js";var{PI:E,sin:M,cos:j,abs:B,max:$,min:Z,floor:G}=Math,{smoothstep:D,lerp:Y}=ct,V=(s,i,e)=>new ft(s,i,e);function _(s){return()=>((s=Math.imul(1664525,s)+1013904223|0)>>>0)/4294967296}function N(s,i,e,c){let a=new dt;return a.setAttribute("position",new L(s,3)),e&&a.setAttribute("color",new L(e,3)),c&&a.setAttribute("uv",new L(c,2)),a.setIndex(i),a.computeVertexNormals(),a}function U(s,i,e,c=!1){for(let a=0;a<(c?e:e-1);a++){let o=i+a,u=i+(a+1)%e;s.push(o,u,o+e,u,u+e,o+e)}}function J(s,i,e,c,a=!0){let o=new mt(e,c);return o.name=i,o.castShadow=o.receiveShadow=a,s.add(o),o}function wt(){let s=_(1915),i=128,e=new Uint8ClampedArray(i*i*4),c=8,a=Float32Array.from({length:c*c*2},()=>.12+.76*s()),o=(n,l)=>((n&127)+(l&127)*i)*4;for(let n=0;n<i;n++)for(let l=0;l<i;l++){let m=l/16+.095*M(n*E/16),h=n/16+.089*j((l+n)*E/32),v=9,f=9;for(let d=G(m)-1;d<=G(m)+1;d++)for(let g=G(h)-1;g<=G(h)+1;g++){let x=((d&7)+c*(g&7))*2,k=(m-d-a[x])**2+(h-g-a[x+1])**2;k<v?(f=v,v=k):f=Z(f,k)}let r=o(l,n);e[r]=255*$(0,1-1.36*v-.22*f),e[r+3]=255}for(let n=0;n<i;n++)for(let l=0;l<i;l++){let m=o(l,n);e[m+1]=128+2*(e[o(l-1,n)]-e[o(l+1,n)]),e[m+2]=128+2*(e[o(l,n-1)]-e[o(l,n+1)])}let u=new pt(new Uint8Array(e.buffer),i,i);return u.wrapS=u.wrapT=st,u.generateMipmaps=!0,u.minFilter=at,u.magFilter=it,u.needsUpdate=!0,u}function Tt(s,i){if(typeof document>"u")return null;let e=document.createElement("canvas"),c=_(12773056),a=i?.5:1;e.width=768*a,e.height=1024*a;let o=e.getContext("2d"),u=s.image.data,n=(f,r)=>u[((f&127)+(r&127)*128)*4]/255-.5,l=o.createImageData(e.width,e.height),m=l.data;for(let f=0;f<e.height;f++)for(let r=0;r<e.width;r++){let d=r/a,g=f/a,x=(r+f*e.width)*4,k=n(d>>2,g>>2),w=n(d,g),z=M((g+d*.57)*.042+.82*M(d*.031)+2*k+w*.45),t=c(),p=24*$(0,1-12*B(z)),y=69+20*k+16*w+p+(t-.5)*32+(t>.957?56:0),b=D(76-g+24*k+w*16+22*M(d*.036),-12,10);m[x]=Y(y+4,216+16*w,b),m[x+1]=Y(y+3,230,b),m[x+2]=Y(y+1,242,b),m[x+3]=255}o.putImageData(l,0,0),o.scale(a,a);for(let f=0;f<90;f++){let r=c()*768,d=c()*1024;o.beginPath(),o.moveTo(r,d),o.lineWidth=.4+c()*2;for(let g=0;g<7;g++)r+=c()*38-6,d-=c()*22-4,o.lineTo(r,d);o.strokeStyle=f%3?"rgba(14,16,20,.33)":"rgba(230,224,204,.24)",o.stroke()}o.textBaseline="middle",o.textAlign="center";function h(f,r,d,g){let x=(5-r)*256;o.font=`bold ${d}px "Nanum Myeongjo", "AppleMyungjo", "Batang", serif`,o.lineWidth=d*.062,o.strokeStyle="#242322",o.strokeText(f,384,x,g),o.fillStyle="#151515",o.fillText(f,385,x-3,g),o.fillStyle="#f8ead2",o.fillText(f,384,x+1,g)}h("지 리 산",4.43,46,166);for(let[f,r]of[..."천왕봉"].entries())h(r,3.97-f*.635,158,158);h("1,915m",2.11,68,236);let v=new ht(e);return v.colorSpace=lt,v.anisotropy=2,v}function St(s,i,e){let c=[[1.04,-.91,.85,.71],[1.63,-.94,.88,.69],[1.81,-.87,.84,.65],[2.23,-.86,.81,.63],[2.48,-.88,.72,.61],[2.57,-.8,.74,.6],[3.26,-.72,.79,.56],[3.74,-.74,.65,.55],[4.06,-.67,.62,.52],[4.34,-.59,.61,.49],[4.54,-.55,.51,.44],[4.68,-.41,.48,.33],[4.77,-.39,.29,.29],[4.83,-.26,.17,.19],[4.88,-.07,.04,.065],[4.89,-.03,-.03,0]],a=e?24:40,o=[],u=[],n=[],l=[],m=_(71);for(let[f,[r,d,g,x]]of c.entries()){for(let k=0;k<=a;k++){let w=2*E*(k/a-.5),z=M(w),t=j(w),p=z*z,y=m()-.5,b=Y(d,g,.5+.5*Math.sign(z)*B(z)**.64)+x*p*y*.146,T=r+x*p*(.079*M(w*5+f*3)+.08*y),S=t>0?x*(1-.115*p-.86*p**5+.012*y):x*(-1.15*B(t)**.64+.22*p*y);o.push(b,T,S),n.push(t>=0?.5+b/3:w<0?.012:.988,(T-1)/4);let C=(.91+.087*y-.32*p*p)*(.37+.63*D(T,1.47,1.94));l.push(C,C,C)}f&&U(u,(f-1)*(a+1),a+1)}let h=Tt(i,e),v=J(s,"지리산 천왕봉 · 1,915m",N(o,u,l,n),new P({vertexColors:!0,color:h?16777215:4670789,roughness:.86,map:h,bumpMap:h,bumpScale:-.006}));v.position.set(17.25,0,-2.32),v.rotation.y=Math.atan2(-17.25,2.32)}function H(s,i){return 1.54-.103*(s-17.3)**2-.071*(i+2.45)**2-2.54*D(i,-1.9,1.8)+.116*M(s*2.2+i*.7)+.095*j(i*4.7-s)+.06*M(8*s-3*i)}function Mt(s,i,e){let c=[],a=[],o=[],u=[],n=_(3503),l=new R,m=e?39:67,h=e?17:28;for(let t=0;t<=h;t++){let p=t/h-.5,y=17.3+p*(10+p*p*(p<0?26:94));for(let b=0;b<m;b++){let T=b/(m-1)-.5,S=-2.4+T*(14+T*T*104),C=H(y,S)-(t===0||t===h||!b||b===m-1?48:0)+n()*.078;c.push(y,C,S),o.push(y*.61+C*.33,S*.55-C*.27)}t&&U(u,(t-1)*m,m)}let v=N(c,u,null,o),f=v.attributes.normal;for(let t=0;t<c.length/3;t++){let p=c[t*3],y=c[t*3+1],b=c[t*3+2],T=D(f.getY(t)+.27*n(),.58,.93),S=D((p-17.25)**2+(b+2.32)**2,.6,1.67);l.setHex(5197908).lerp(yt,T).multiplyScalar((.66+.29*n())*(.31+.69*S)*(.5+.5*D(y,-12,0))).toArray(a,3*t)}v.setAttribute("color",new L(a,3)),J(s,"바람에 다져진 설릉",v,new P({vertexColors:!0,bumpMap:i,bumpScale:.046,roughness:.9}));let r=[],d=[],g=[],x=e?7:9;for(let[t,[p,y]]of[[-1,.66],[-.16,1],[.44,.83],[.59,.86],[.78,.65],[.93,.035]].entries()){for(let b=0;b<x;b++){let T=b*2*E/x,S=y*M(T),C=y*j(T);r.push(S+.076*p,p+.145*S+.12*j(T*3)+n()*.066,C+.125*p),l.setHex(t>=3?15332606:6314325).multiplyScalar((t<2?.53:.83)+.19*n()).toArray(d,d.length)}t&&U(g,(t-1)*x,x,!0)}for(let t=1;t<x-1;t++)g.push(5*x,5*x+t,5*x+t+1);let k=e?48:89,w=new gt(N(r,g,d),new P({vertexColors:!0,roughness:.84}),k);w.name="설피 아래의 바위",w.castShadow=w.receiveShadow=!0;let z=new ut;for(let t=0;t<k;t++){let p=t>29,y=t*2.395,b=t<18?1.1+n()*.42:1.7+n()*4.25,T=17.2+j(y)*b*.83,S=-2.42+M(y)*b,C=(p?.07:.28)+n()*(p?.19:.48),F=C*(.58+n()*.62);z.makeRotationY(n()*6.28).scale(V(C*1.25,F,C*.81)).setPosition(T,H(T,S)-F*.29,S),w.setMatrixAt(t,z),w.setColorAt(t,l.setScalar(.69+n()*.31))}s.add(w)}var yt=new R(15201279);function kt(s,i){let e=[],c=[],a=[],o=new R,u=new R(9800320);function n(l,m,h,v,f){let r=_(f),d=V(l,H(l,m)-.25,m);function g(x,k,w,z,t){let p=k.normalize(),y=V(1,0,0).cross(p).normalize(),b=y.clone().cross(p),T=t===0?11:t===1?6:t===2?4:3,S=t?t===1?5:3:8,C=e.length/3,F=x.clone(),bt=V(0,0,v),tt=[];for(let A=0;A<T;A++){let Q=A/(T-1);A&&(p.addScaledVector(bt,t?.097:.066).add(V((r()-.5)*.53,(r()-.38)*.41,(r()-.5)*.72)),t&&(p.y+=Q*.32),p.normalize(),F.addScaledVector(p,w/(T-1)));let et=z*(1-.81*Q)*(1.17-.3*r());for(let q=0;q<S;q++){let O=q*2*E/S+A*.1,I=y.clone().multiplyScalar(M(O)).addScaledVector(b,j(O)),ot=D(I.y+.58*I.x+.27*t+.45*r(),.31,.91),X=et*(1+.23*r())+h*(t?.004:.011)*ot;e.push(F.x+I.x*X,F.y+I.y*X,F.z+I.z*X),o.setHex(4668469).lerp(u,r()*.26).lerp(yt,ot).multiplyScalar(.65+.33*r()).toArray(c,c.length)}if(A&&U(a,C+(A-1)*S,S,!0),t<3&&A>=(t?2:3)&&(!i||t!==2||A%2)){let q=A%2?1:-1,O=t?w*(.33+r()*.26):h*(.43-.176*Q)*(.7+r()*.45),I=V(r()*1.42-.71,t?.29+r()*.8:r()*.74-.16,q*(.54+.53*r()));t&&I.addScaledVector(p,.48),tt.push([F.clone(),I,O,$(et*.61,h*.005),t+1])}}let K=e.length/3-S;for(let A=1;A<S-1;A++)a.push(K,K+A,K+A+1);for(let A of tt)g(...A)}g(d,V(-.12,1,-.18*v),h,h*.044,0)}n(20.5,-5.24,5.65,-1,203),n(19.7,2.79,4.62,-1,83),n(16.3,-8.7,3.2,1,271),n(16.6,5.68,2.92,-1,3),J(s,"겨울 상고대",N(e,a,c),new P({vertexColors:!0,roughness:.92}))}var At=`
 uniform vec3 sun;
 uniform mat4 modelMatrix;
 uniform sampler2D billows;
 varying vec3 world;
 varying vec3 local;
 varying vec3 relief;
 void main(){
  vec3 ray=world-cameraPosition;
  float range=length(ray);
  ray/=max(.001,range);
  float noon=smoothstep(.05,.31,sun.y);
  float day=smoothstep(-.18,.019,sun.y);
  float amber=smoothstep(-.119,.004,sun.y)*(1.-noon);
  float facing=max(0.,dot(ray,sun));
  float phase=1.-min(facing,1.);
  float warm=amber*exp(-6.*phase);
  vec3 mist=mix(vec3(.009,.018,.042),mix(vec3(.192,.23,.347),vec3(.47,.61,.85),noon),day);
  mist+=vec3(.24,.064,.003)*warm;
  vec3 sky=mix(vec3(.009,.017,.033),mix(vec3(.142,.198,.325),vec3(.41,.55,.74),noon),day);
  vec3 light;
  #ifdef INVERSION
   vec3 detail=texture2D(billows,local.xz*.042+relief.xy*.071).rgb;
   vec3 curls=texture2D(billows,local.zx*.116+detail.gb*.14).rgb;
   float stratum=clamp(.5+(local.y+20.)*.053+.21*(detail.r-.5)+.1*(curls.r-.5),0.,1.);
   vec2 slopes=relief.xy+.23*(detail.gb-.5)+.12*(curls.bg-.5);
   vec3 n=normalize(mat3(modelMatrix)*vec3(slopes.x,1.,slopes.y));
   float bright=clamp(.14+stratum*.75+.43*dot(n,sun),0.,1.);
   float rim=smoothstep(.48,.97,bright)*warm;
   light=sky*(.46+.86*bright)+day*vec3(.104,.108,.11)*bright;
   light+=vec3(.38,.113,.034)*rim+vec3(.099,.042,.016)*warm*stratum;
   light+=vec3(.57,.52,.42)*noon*bright;
   float fog=1.-exp(-.00142*range);
  #else
   vec4 drift=texture2D(billows,local.xz*.027+local.y*vec2(.014,.017));
   float frost=smoothstep(.61,.93,relief.y+.39*(drift.r-.55));
   float reliefLight=clamp(.32+.34*relief.z+.28*drift.r+.28*frost,0.,1.);
   light=sky*(.113+reliefLight*.197+frost*.26);
   light+=warm*vec3(.114,.035,.009)*frost*relief.x;
   float fog=1.-exp(-.00087*range-.52*(1.-relief.x));
  #endif
  light=mix(light,mist,fog);
  light+=vec3(.31,.082,.013)*warm*(.35+.65*fog)/(.95+472.*phase);
  gl_FragColor=vec4(light,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
 }
`,Ct=`
 uniform sampler2D billows;
 uniform float wind;
 varying vec3 world;
 varying vec3 local;
 varying vec3 relief;
 void main(){
  vec3 p=position;
  #ifdef INVERSION
   vec2 q=p.xz+vec2(-.16,.41)*wind;
   vec3 large=texture2D(billows,q*.0029).rgb;
   vec3 body=texture2D(billows,q.yx*.0059+.19*large.gb).rgb;
   vec3 tuft=texture2D(billows,q*.014-.0018*wind).rgb;
   p.y+=14.*(large.r-.58)+7.1*(body.r-.58)+3.4*(tuft.r-.58);
   relief=vec3(1.28*(large.gb-.5)+1.06*(body.bg-.5)+.68*(tuft.gb-.5),0.);
   local=vec3(q.x,p.y,q.y);
  #else
   relief=vec3(color.r,normal.y,normal.z);
   local=p;
  #endif
  world=(modelMatrix*vec4(p,1.)).xyz;
  gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
 }
`;function zt(s){let i=[],e=[],c=s?38:65,a=10,o=c+1+2*a,u=0;for(let l=9;l<2200;l+=$(5,l*(s?.055:.034))){for(let m=-a;m<=c+a;m++){let h=16+.34*l,v=m*2/c-1,f=m<0?-h*(2400/h)**(-m/a):m>c?h*(2400/h)**((m-c)/a):v*h,r=39*D(B(f),29,94)*(1-D(l,35,156));i.push(l,-20-r,f)}u&&U(e,(u-1)*o,o),u++}let n=N(i,e);return n.deleteAttribute("normal"),n}function vt(s){return M(38*s+1.2*M(13*s))+.49*M(113*s+.6*j(47*s))+.206*M(294*s)+.111*j(618*s)+.068*M(977*s)}function jt(s){let i=[],e=[],c=[],o=s?122:221,u=31+o,n=s?5:8;for(let[l,m]of[138,282,562,1010].entries()){let h=i.length/3;for(let v=0;v<=n;v++){let f=(v-n+1)/(n-1);for(let r=-15;r<=o+15;r++){let d=r<0?-.35*1.22**-r:r>o?.35*1.22**(r-o):.7*r/o-.35,g=m*(1+.062*M(18*d+l*6)+.032*j(43*d+l)+f*.19),x=g*d,w=[-.112+.045*j(20*d-3),-.057+.029*M(21*d+2.88),-.018+.007*j(30*d-2.1),1e-4+.0017*M(31*d+.9)][l]+vt(d+l*11.5)*[.018,.0082,.004,.00184][l],z=3+g*(w-.023*B(f)*(.82+.48*vt(d-f*.043+l))),t=Z(l===3?3+g*.0046:2.12,z)-(f>0?49:B(f)**1.65*38);i.push(g,t,x),c.push(1-Z(1,B(f)),0,0)}v&&U(e,h+(v-1)*u,u)}}return N(i,e,c)}function Ft(s,i){let e=wt(),c=new W(0),a=new W(V(1,0,0));St(s,e,i),Mt(s,e,i),kt(s,i);let o={wind:c,sun:a,billows:new W(e)};for(let u of[!1,!0]){let n=new xt({uniforms:o,vertexShader:Ct,fragmentShader:At,vertexColors:!u,defines:u?{INVERSION:1}:{},side:u?nt:rt});J(s,u?"골짜기의 운해":"새벽 능선",u?zt(i):jt(i),n,!1)}return(u,n)=>{c.value=u,a.value.copy(n)}}export{Ft as build};
