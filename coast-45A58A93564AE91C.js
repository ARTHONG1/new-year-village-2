/*seongsan*/export function build(worldContext){let worldResult;
var jt=Object.defineProperty;var Vt=(e,t,o)=>t in e?jt(e,t,{enumerable:!0,configurable:!0,writable:!0,value:o}):e[t]=o;var Oe=(e,t,o)=>Vt(e,typeof t!="symbol"?t+"":t,o);var yt=ae("BufferGeometry");var ce=ae("Color");var Ke=ae("DataTexture");var ge=ae("DoubleSide");var St=ae("Float32BufferAttribute");var Ct=ae("Frustum");var Xe=ae("LinearFilter");var ot=ae("MathUtils");var Mt=ae("Matrix4");var Ze=ae("Mesh");var ie=ae("MeshLambertMaterial");var Tt=ae("MeshStandardMaterial");var Ft=ae("PlaneGeometry");var Qe=ae("RedFormat");var Bt=ae("ShaderMaterial");var Le=ae("Vector3");function ae(e){return worldContext.T[e]}var ho=Math.PI/180,J=2*Math.PI,K=(e,t,o)=>e+o*(t-e),Ee=e=>Math.max(0,Math.min(e,1)),pe=e=>Math.exp(-e*e);function z(e,t,o){let r=Ee((o-e)/(t-e));return r*r*(3-2*r)}function De(e,t){let o=2;for(;o<t.length&&e>t[o];)o+=2;return o===t.length?t[o-1]:K(t[o-1],t[o+1],Ee((e-t[o-2])/(t[o]-t[o-2])))}function me(e){return()=>(e=1664525*e+1013904223>>>0)/4294967296}function $e(e,t){let o=Math.imul(e,1261560445)^Math.imul(t,472329787),r=Math.imul(o^o>>>14,2146121005);return(Math.imul(r^r>>>15,2221713035)>>>0)/2147483648-1}function N(e,t){let o=Math.floor(e),r=Math.floor(t),n=z(o,o+1,e),a=z(r,r+1,t);return K(K($e(o,r),$e(o+1,r),n),K($e(o,r+1),$e(o+1,r+1),n),a)}var $=(e,t=e,o=0,r=1)=>new ce(e).lerp(new ce(t),Ee(o)).multiplyScalar(r),Y=class{constructor(){Oe(this,"p",[]);Oe(this,"c",[]);Oe(this,"f",[]);Oe(this,"data",[])}v(t,o,r,n,a){let s=this.p.length/3;return this.p.push(t,o,r),typeof n=="number"&&(n=new ce(n)),this.c.push(n.r,n.g,n.b),a!==void 0&&this.data.push(a),s}patch(t,o,r,n=!1){let a=t+1;for(let s=0;s<=o;s++)for(let c=0;c<=t;c++){if(r(c/t,s/o,c,s),!c||!s)continue;let x=this.p.length/3-1,i=x-(n?1:a),p=x-(n?a:1);this.f.push(x,i,p,i,x-a-1,p)}}pole(t,o,r,n,a,s=5,c=!1){let x=new Le(o[0]-t[0],o[1]-t[1],o[2]-t[2]).normalize(),i=Math.abs(x.z)<.91?new Le(0,0,1):new Le(1,0,0);i.cross(x).normalize();let p=new Le().crossVectors(x,i),u=this.p.length/3;for(let y=0;y<s;y++){let C=J*y/s,M=Math.cos(C),A=Math.sin(C),L=i.x*M+p.x*A,D=i.y*M+p.y*A,v=i.z*M+p.z*A,S=this.v(t[0]+L*r,t[1]+D*r,t[2]+v*r,a);this.v(o[0]+L*n,o[1]+D*n,o[2]+v*n,a);let B=u+2*((y+1)%s);this.f.push(S,B,S+1),n>0&&this.f.push(B,B+1,S+1),c&&y>0&&y+1<s&&this.f.push(u,B,S,u+1,S+1,B+1)}}mesh(t,o,r,n=!1){let a=new yt,s=(i,p,u)=>a.setAttribute(i,new St(p,u));s("position",this.p,3),s("color",this.c,3),this.data.length&&s("field",this.data,1),a.setIndex(this.f),a.computeVertexNormals();let c=a.attributes.normal;for(let i=0;i<c.count;i++)c.getX(i)===0&&c.getY(i)===0&&c.getZ(i)===0&&c.setXYZ(i,0,1,0);let x=new Ze(a,r??new ie({vertexColors:!0,side:ge}));return x.name=o,x.receiveShadow=x.castShadow=n,t.add(x),x}},Wt=`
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
`;function ve(e,t,{field:o=!1,surface:r="",motion:n="",uniforms:a={},declarations:s=""}={}){return e.customProgramCacheKey=()=>t,e.onBeforeCompile=c=>{Object.assign(c.uniforms,a);let x=`varying vec3 vStoneP;
${o?"varying float vField;":""}
${s}
`;c.vertexShader=x+(o?`attribute float field;
`:"")+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vStoneP = position;
${o?"vField = field;":""}
${n}`),c.fragmentShader=x+Wt+c.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
${r}`)},e}var{min:we,max:ye,abs:Ce,hypot:st,sin:Je,cos:ct,PI:at}=Math,Me=-148,Be=152;function Se(e){return e=we(1,ye(0,e)),e*e*(3-2*e)}function be(e,t,o){return Ce(e-t)>=o?0:.5+.5*ct((e-t)*at/o)}function oe(e){let t=Se((Ce(e)-16)/128);return-4-(e<0?53:61)*t+t*(7*Je(.092*e)+3*ct(.17*e))+2*be(e,0,9)}function fe(e){return 4.2+5.2*(1-Se((Ce(e)-15)/18))+5.1*be(e,-142,17)+4.7*be(e,-72,14)+5.9*be(e,69,15)+6.3*be(e,147,15)+4*be(e,109,15)+3.9*be(e,-110,14)}function Ie(e,t){let o=-t,r=Ce(o),n=we(1,ye(0,(r-16)/125)),a=e-oe(o),s=n-Je(4*at*n)/(4*at);return-(o<0?49:53)*s+.029*Je(.46*t)*ct(.31*e)+.009*Je(.62*e)-65e-5*(a*a-4)}function et(e,t){return Number.isFinite(e)&&Number.isFinite(t)&&-t>=Me&&-t<=Be&&Ce(e-oe(-t))<=fe(-t)+1e-7}var tt=9,He=117,Kt=[16,36,40,60,64,84,88,108];function te(e){return-24+14*Se((e-16)/20)-13*Se((e-40)/20)+16*Se((e-64)/20)-12*Se((e-88)/20)}function le(e){return 1.72+1.55*be(e,38,6)+2.25*be(e,62,7)+2*be(e,86,7)+6.5*Se((e-104)/8)}function Te(e,t){if(e<16)return Ie(-e,t)*(1-Se((e-13.5)/2.5))-.48*Se((e-13.5)/2.5);let o=0;for(let r=0;r<8;r+=2){let n=ye(0,we(20,e-Kt[r])),a=we(n,20-n);o+=(n+(a<1?(1-a)**2*.5*(n<10?1:-1):0)-.5)*.65}return-.48-o}function ke(e,t){let o=-e;if(o<=13.5||o>122)return Ie(e,t);let r=Ce(t-te(o))-le(o);if(r>=6)return Ie(e,t);let n=Se(1-(ye(0,r-2)+ye(0,o-119))/4);return Te(o,t)*n+Ie(e,t)*(1-n)}function Xt(e,t){return-e>=tt&&-e<=He&&Ce(t-te(-e))<=le(-e)+1e-7}function it(e,t){return et(e,t)||Xt(e,t)}function Zt(e,t,o){let r=ye(1,Math.ceil(st(t,o)/.16));t/=r,o/=r;for(let n=0;n<r;n++){let a=-e.x-t,s=e.z+o;if(it(-a,s)){e.x=-a,e.z=s;continue}if(!et(e.x,e.z)){let u=Math.sign(s-te(a)),y=L=>te(L)+u*le(L),C=-e.x,M=(y(C+.05)-y(C-.05))*10,A=ye(tt,we(He,C+(-t+M*(s-y(C)))/(1+M*M)));e.x=-A,e.z=ye(te(A)-le(A),we(te(A)+le(A),s));continue}let c=we(Be,ye(Me,-e.z-o)),x=e.x+t,i=x-oe(c),p=Math.sign(i);if(Ce(i)>fe(c)){let u=-e.z,y=M=>oe(M)+p*fe(M),C=(y(u+.05)-y(u-.05))*10;c=we(Be,ye(Me,u+(C*(x-y(u))-o)/(1+C*C))),x=oe(c)+p*fe(c)}e.x=x,e.z=-c}}function _t(e,t,o,r){let n=Math.ceil(st(o,r)/.14);for(let a=1;a<=n;a++)if(!it(e+o*a/n,t+r*a/n))return(a-1)/n;return 1}var At={valid:it,move:Zt,sight:_t},Ne=[[-142,"남쪽 해식절벽",47,5],[-72,"성곽바위 고갯길",59,0],[-9,"분화구 전망대",77,-10],[0,"정상 일출마루",113,1],[69,"억새 능선",119,6],[147,"우뭇개 물가",135,4],[109,"우도 쪽 전망대",8,-3],[-110,"한라산 조망터",277,-1]].map(([e,t,o,r])=>({x:e===0?0:e===-9?3.95:oe(e)+(e===-72||e===69?fe(e)-3:e===-110?3-fe(e):0),z:-e,az:o,pitch:r,title:t}));for(let[e,t,o,r]of[[114,"성산 서쪽 들머리",77,17],[86,"돌담 쉼터",273,-6],[62,"성산리 전망 데크",256,-10],[38,"선바위 고개",119,18]])Ne.push({x:-e,z:te(e),title:t,az:o,pitch:r});function rt(e,t){let o=[],r=Math.sign(e.z-t.z),n=(a,s)=>o.push({x:a,z:s});if(Math.abs(t.z-e.z)>1||_t(e.x,e.z,t.x-e.x,t.z-e.z)<1){Math.abs(e.x-oe(-e.z))>1.5&&n(oe(-e.z),e.z);for(let a=-e.z+r*1.5;r&&r*(a+t.z)<0;a+=r*1.5)n(oe(a),-a);Math.abs(t.x-oe(-t.z))>1.5&&n(oe(-t.z),t.z)}return n(t.x,t.z),o}var Ye={x:-tt,z:te(tt)};function nt(e,t){let o=[],r=-e.x,n=-t.x,a=Math.sign(n-r);Ce(e.z-te(r))>.1&&o.push({x:-r,z:te(r)});for(let s=r+a*1.5;a&&a*(n-s)>0;s+=a*1.5)o.push({x:-s,z:te(s)});return Ce(t.z-te(n))>.1&&o.push({x:-n,z:te(n)}),o.push({x:t.x,z:t.z}),o}function pt(e,t){if(st(t.x-e.x,t.z-e.z)<.1)return[t];let o=!et(e.x,e.z),r=!et(t.x,t.z);return o&&r?nt(e,t):o?nt(e,Ye).concat(rt(Ye,t)):r?rt(e,Ye).concat(nt(Ye,t)):rt(e,t)}var{sin:ue,cos:Ue,abs:Gt,min:Ae,max:_e,hypot:Rt,atan2:Qt}=Math,lt=-29.66,Lt=e=>e?{n:192,inside:34,outside:21}:{n:320,inside:54,outside:32};function xt(e){let t=Ue(e),o=ue(e),r=z(.52,.97,-t),n=N(9*t,9*o),a=N(31*t,31*o),s=N(72*t,72*o),c=1/Rt(t/75,o/58.3)+(1-r)*(2.3*n+1.2*a+.55*s),x=pe((e+.99)/.34)+pe((e-.13)/.37)+pe((e-1.43)/.27),i=13+11*x+5*N(5*t,5*o)+2.7*a+1.6*s+z(.2,.72,-t)*(17+12*o)+14*pe((e-2.34)/.25),p=Ae(c+i,(82.6+1.1*n+.3*a)/_e(.01,-t)),u=-14.6+2.15*ue(5*e+.8)+2.5*n+1.65*a+s,y=K(u,-2-4.4*z(0,10,Gt(o*c))-6.6*z(15,40,Gt(o*c)),r);return{u:t,v:o,west:r,rim:c,foot:p,lip:y,ribs:a,joint:s,worn:n,cape:x}}function wt(e){let{u:t,v:o,foot:r}=xt(Qt(ue(e),Ue(e)));return[91+t*r,-11+o*r]}function $t(e){let t=new Y,{n:o,inside:r,outside:n}=Lt(e),a=new ce(13086331),s=new ce(3490870);t.v(91,lt,-11,7829582,1);for(let x=0;x<o;x++){let i=J*x/o,{u:p,v:u,west:y,rim:C,foot:M,lip:A,ribs:L,joint:D,worn:v,cape:S}=xt(i>Math.PI?i-J:i),B=N(5*p+3,5*u-2),h=1-.8*y;for(let f=1;f<=r+n+1;f++){let T=Ae(1,f/r),_=_e(0,(f-r)/n),w=T*C,I=91+p*w,j=-11+u*w,U=N(I*.13,j*.13),l=N(I*.58,j*.58),G=N(I*.047+8,j*.047),d=z(.23,.78,T),b=.56*G+.19*U+.8*(1-T)*B,R=N(12*p-u*b,12*u+p*b),F=N(27*p+.65*R-1.3*u*b,27*u+1.3*p*b),g=d*(.78*pe(3.7*R)+.47*pe(4.8*F)),m=d*(1.65*L+2.7*B+1.2*F-4.9*g),P=T**(2.86+.39*v+.28*y),k=1.32*G+.83*U+.31*l+h*m,q=lt+_e(.35*T,(A-lt)*P+ue(Math.PI*T)*T*k),X=1-z(.7,.98,T-.24*y+.14*L+.1*U-.19*g+.06*l+.076*B),H=w;if(_>0){q=K(A,-60,_);let V=ue(.89*(q+.16*C)+1.4*v)+.36*ue(1.63*q+4*u),W=N(39*p+.017*q,39*u+.032*q),Q=ue(Math.PI*Ae(1,_)),de=(.092*D+.096*W+.036*V-.046*S-.063*pe(5*W))*Q,Re=.44*_+.34*z(0,.22,_)+.22*z(.73,1,_)+de;H=K(C,M,Ee(K(Re,_**.68,y*.73))),X*=1-z(.015,.19+.23*y,_+.05*W)}let Z=z(-54,-60,q),E=N(6*p+q*.19,6*u-q*.21),O=$(3947065,10717555,.46+.23*L+.17*D+.37*E+.17*l);if(X>0){let V=N(.034*I+.018*j+.26*U,.112*j-.049*I+.62*G),W=z(-.37,.5,.7*V+.47*G+.21*U+.14*l+.39*T-.22-.68*g),Q=z(.22,.69,.7*g-.47*G-.29*U+.2*l+.12*d),de=$(5790521,9933656,.52+.48*U+.32*V+.24*l);de.lerp(a,.88*W).lerp(s,.88*Q),O.lerp(de,X)}O.multiplyScalar((.98+.19*l+.13*U-.23*g*X)*(1-.59*Z)),t.v(91+H*p,q,-11+H*u,O,X)}}let c=r+n+1;for(let x=0;x<o;x++){let i=1+x*c,p=1+(x+1)%o*c;t.f.push(0,p,i);for(let u=1;u<c;u++)t.f.push(i+u-1,p+u-1,i+u,p+u-1,p+u,i+u)}return t}function Dt(e,t,o,r,n,a,s,c,x,i,p){let u=e.p.length/3,y=Ue(x),C=ue(x),M=t()-.5,A=t()-.5,L=.17+t()*.54,D=a-n,v=t()*J,S=Array.from({length:p},(h,f)=>{let T=v+J*(f+.34*t())/p,_=.78+.36*t();return[_*Ue(T),_*ue(T),t()]});for(let h=0;h<=i;h++){let f=h/i,T=ue((n+D*f+.16*Rt(o-91,r+11))*.89),_=1-.29*f-.29*f**6+.092*T+.053*ue(h*2.3+v);for(let w=0;w<p;w++){let[I,j,U]=S[w],l=_*(.91+.16*t()-.19*pe(6*(U-.5))),G=s*(I*l+M*f),d=c*(j*l+.24*A*f),b=n+D*f*(1-(.049+.17*I*A+.102*U)*f**2),R=$(3552569,11112311,L+.22*U+.12*f+.14*T,.49+.48*f+.17*t()),F=e.v(o+G*y-d*C,b,r+G*C+d*y,R,0),g=F+(w===p-1?1-p:1);h&&e.f.push(F-p,F,g-p,g-p,F,g)}}let B=e.v(o+s*M*y-c*.24*A*C,a,r+s*M*C+c*.24*A*y,$(7168084,12230528,L),0);for(let h=0;h<p;h++){let f=u+h,T=u+(h+1)%p;e.f.push(B,T+i*p,f+i*p),h>0&&h<p-1&&e.f.push(u,f,T)}}function Yt(e){let t=new Y,o=me(18201),r=[[-2.39,-8],[-2.17,-9],[-1.95,-6],[-1.79,-11],[-1.48,-5],[-1.29,-8],[-1.06,-4],[-.91,-8],[-.72,-6],[-.55,-9],[-.39,.5],[-.26,-3],[-.08,-8],[.17,-5],[.34,.24],[.44,-4],[.68,-7],[.86,-5],[1.09,-9],[1.37,-8],[1.74,-9],[2.15,-8]];for(let[n,[a,s]]of r.entries()){let c=.06+.056*o();for(let x=0;x<4+n%2;x++){let i=a+(x%2?1:-1)*Math.ceil(x/2)*c*(.38+.3*o()),{u:p,v:u,rim:y,lip:C}=xt(i),M=y+(o()-.63)*3.6,A=x?1.3+o()*2.6:3.5+o()*1.9,L=x?K(Ae(s-3,C),s,.17+.65*o()):s;Dt(t,me(1037+n*11+x),91+M*p,-11+M*u,Ae(L-4,C-5)-2,L,A,A*(.56+.56*o()),i+.42*o(),e?4:7,e?7:10)}}return t}function Jt(e,t,o){let r=me(27182),n=new Y,{n:a,inside:s,outside:c}=Lt(o),x=2*(s+c)+1;function i(u,y){let C=3*(u*x+2*y-1+(r()<.5?0:1)),M=e.f[C],A=e.f[C+1],L=e.f[C+2],D=r(),v=r()*(1-D),S=(B,h,f)=>B[h*M+f]*(1-D-v)+B[h*A+f]*D+B[h*L+f]*v;return[S(e.p,3,0),S(e.p,3,1),S(e.p,3,2),S(e.data,1,0)]}for(let u=0;u<(o?285:688);u++){let y=s-1+(u%3===0?Math.floor(r()*c):-Math.floor(r()*.23*s)),[C,M,A,L]=i(Math.floor(a*r()),y);if(C<10)continue;let D=(.25+1.32*r()**2)*(1-.64*L);Dt(t,r,C,A,M-1.2*D,M+D*(.35+r()),D,.93*D,r()*J,1,5)}let p=o?6965:17530;for(let u=0;u<(o?1800:4500)&&n.f.length<3*p;u++){let y=Math.floor(a*(u%3?.5+(r()-.5)*.19:r())),C=Math.floor(s*(1-(u%3?.45:.8)*r())),[M,A,L,D]=i(y,C);if(D<.54)continue;let v=N(.115*M,.23*L-.1*M);if(v<-.49)continue;let S=(.18+.37*r())*(1+.45*v),B=$(9011273,14929823,.39+.52*v+.39*r());for(let h=0;h<5;h++){let f=r()*J,T=S*Ue(f),_=S*ue(f),w=.055+r()*.061,I=n.v(M+.28*T-w*_,A-.1,L+.28*_+w*T,5260579);n.v(M+.28*T+w*_,A-.1,L+.28*_-w*T,5853481),n.v(M+.72*T+.43*S,A+S*(.49+.51*r()),L+.72*_+.16*S,B),n.f.push(I,I+1,I+2)}}return n}function eo(e,t){let o=t?256:512,r=o/216,n=new Uint8Array(o*o);for(let{p:c,f:x}of e)for(let i=0;i<x.length;i+=3){let p=x[i]*3,u=x[i+1]*3,y=x[i+2]*3,C=c[p]*r-.5,M=(c[p+2]+119)*r-.5,A=(c[u]-c[p])*r,L=(c[u+2]-c[p+2])*r,D=(c[y]-c[p])*r,v=(c[y+2]-c[p+2])*r,S=A*v-L*D;if(S>=-1e-7)continue;let B=Ae(o-1,C+_e(0,A,D)),h=Ae(o-1,M+_e(0,L,v));for(let f=_e(0,Math.ceil(M+Ae(0,L,v)));f<=h;f++)for(let T=_e(0,Math.ceil(C+Ae(0,A,D)));T<=B;T++){let _=((T-C)*v-(f-M)*D)/S,w=((f-M)*A-(T-C)*L)/S;if(_<0||w<0||_+w>1)continue;let I=c[p+1]+_*(c[u+1]-c[p+1])+w*(c[y+1]-c[p+1]);n[T+o*f]=_e(n[T+o*f],Math.round((I+62)*4))}}let a=Array.from({length:8},(c,x)=>{let i=r*Ue(x*J/8),p=r*ue(x*J/8),u=y=>Math.round(y*i)+o*Math.round(y*p);return[u(1.65),u(6.5)]});for(let{p:c,c:x}of e)for(let i=0;i<c.length;i+=3){let p=Math.floor(c[i]*r)+o*Math.floor((c[i+2]+119)*r),u=c[i+1]+62.22,y=0;for(let C=0;C<8;C++){let M=a[C],A=(n[p+M[0]]||0)*.25-u,L=(n[p+M[1]]||0)*.25-u;y+=Ee(_e(A*.62,L*.13))}x[i]*=1-.099*y,x[i+1]*=1-.09*y,x[i+2]*=1-.074*y}let s=new Ke(n,o,o,Qe);return s.minFilter=s.magFilter=Xe,s.needsUpdate=!0,s}function to(e,t,o){let r=ve(new ie({vertexColors:!0}),"seongsan-beds-"+o,{field:!0,uniforms:{coneHeights:{value:e},coneSun:{value:t}},declarations:`uniform sampler2D coneHeights;
      uniform vec3 coneSun;
      varying float vShelter;`,motion:`
      vShelter=0.;
      vec3 beam=coneSun/max(.1,length(coneSun.xz));
      float reach=1.35;
      for(int i=0;i<${o?12:18};i++) {
        vec3 q=position+beam*reach;
        if(q.y>1. || coneSun.y<-.04 || vShelter>.99)break;
        float blockY=texture2D(coneHeights,(q.xz+vec2(0.,119.))/216.).r*63.75-62.;
        vShelter=max(vShelter,smoothstep(.19,1.05+.023*reach,blockY-q.y));
        reach=reach*${o?"1.34":"1.21"}+1.15;
      }`,surface:`
      vec2 s=vStoneP.xz+vec2(.34,-.55)*vStoneP.y;
      float warp=grit(.53*s), grain=grit(6.3*s);
      // Beds dip outward across both the parent cliff and detached fins.
      // Narrow dark recesses sit directly beneath pale, resistant ledges.
      float dip=vStoneP.y+.16*length(vStoneP.xz-vec2(91.,-11.));
      float beds=dip+.26*warp+.045*grain;
      float layers=grit(vec2(.22*(s.x+s.y),2.75*beds));
      float phase=4.6*beds+1.55*sin(1.09*beds+.04*s.y)+1.35*layers;
      float band=1.-smoothstep(.65,2.9,4.6*fwidth(dip));
      float groove=band*smoothstep(.42,.99,sin(phase));
      float ledge=band*smoothstep(.5,1.,sin(phase-1.35));
      vec2 cracks=vStoneP.xz*1.24+vec2(.037,-.058)*vStoneP.y;
      float joints=grit(cracks+.14*warp);
      float split=1.-smoothstep(.016,.105,abs(joints)+.13*length(fwidth(cracks)));
      float tuff=.65*layers+.24*ledge-.35*groove+.46*grain-.34*split;
      float straw=grit(vec2(s.x+.41*s.y,s.y-.41*s.x+.13*warp)*vec2(2.7,11.));
      float sod=.54*warp+.35*joints+.48*grain+.69*straw;
      float cover=smoothstep(.04,.96,vField+.48*warp+.26*joints);
      diffuseColor.rgb*=max(.32,1.+mix(tuff,sod,cover));
      diffuseColor.rgb*=mix(vec3(1.),vec3(.76,.84,.96),vShelter);
    `});r.coneHeights=e;let n=r.onBeforeCompile;return r.onBeforeCompile=a=>{n(a),a.fragmentShader=a.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
      // Differentiate the same filtered relief used for the albedo, so a
      // grazing sun catches the actual uphill edges rather than random grit.
      vec3 px=-dFdx(vViewPosition),py=-dFdy(vViewPosition);
      vec3 area=cross(px,py);
      float size=max(length(area),1.e-8);
      vec3 faceN=area/size;
      float bump=mix(.045*(ledge-groove)+.042*layers-.032*split+.019*grain,
                     .059*warp+.037*joints+.017*grain+.012*straw,cover);
      vec3 slope=(cross(py,faceN)*dFdx(bump)+cross(faceN,px)*dFdy(bump))/size;
      normal=normalize(mix(normal,faceN,.68*(1.-cover))-slope/(1.+length(slope)));`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
        reflectedLight.directDiffuse*=1.-.94*vShelter;
        // Thin grass transmits a little light at sunrise, unlike the rock.
        float rimLight=max(0.,dot(normalize(vViewPosition),-mat3(viewMatrix)*coneSun));
        rimLight*=rimLight;
        reflectedLight.indirectDiffuse+=diffuseColor.rgb*vec3(.29,.22,.13)*cover*
          rimLight*rimLight*(1.-vShelter)*smoothstep(-.02,.07,coneSun.y);`)},r}function kt({root:e,low:t,light:o}){let r=$t(t),n=Yt(t),a=Jt(r,n,t),s=new Le().copy(o?.sun??new Le(.89,.1,.46)),c=to(eo([r,n],t),s,t);return r.mesh(e,"성산일출봉 · 분화구와 삼면 해식애",c,!0),n.mesh(e,"성산일출봉 · 아흔아홉 봉우리와 낙석",c,!0),a.mesh(e,"성산일출봉 · 억새 군락",new ie({vertexColors:!0,side:ge})).receiveShadow=!0,({sun:x=o?.sun}={})=>{x&&s.copy(x)}}var{abs:je,sin:re,cos:Ge,max:Co,min:Pe,hypot:ft}=Math,se=-60;function oo(){return ve(new ie({vertexColors:!0}),"seongsan-batdam-2",{field:!0,surface:`
      vec2 land = vStoneP.xz;
      vec2 q = mat2(.94,.342,-.342,.94)*land;
      vec2 bend = vec2(grit(land*.006),grit(land.yx*.004));
      q += vec2(31.,46.)*bend;
      q /= vec2(23.,14.);
      vec2 footprint = max(fwidth(q),vec2(.001));
      float strip = mottledHash(vec2(floor(q.y),8.));
      float density = .73+1.31*strip;
      q.x = q.x*density+strip;
      footprint.x *= density;
      vec2 edge = .5-abs(fract(q)-.5);
      vec2 wall = 1.-smoothstep(vec2(.0),.036+footprint*.55,edge);
      wall *= .036/(.036+footprint*.35);
      float crop = mottledHash(floor(q));
      float farFade = 1.-smoothstep(.32,1.35,max(footprint.x,footprint.y));
      vec3 plot = mix(vec3(.48,.73,.65),vec3(1.08,1.2,.76),smoothstep(.08,.58,crop));
      plot = mix(plot,vec3(1.93,1.34,.87),smoothstep(.58,.98,crop));
      plot *= 1.-.65*max(wall.x,wall.y);
      // Negative field values carry the signed offset from the village road.
      float road = abs(vField+256.);
      float aa = clamp(fwidth(vField),.12,4.);
      float paving = 1.-smoothstep(1.45-aa,1.45+aa,road);
      float verge = 1.-smoothstep(2.2-aa,2.2+aa,road);
      float cultivated = vField<0. ? .32 : vField;
      diffuseColor.rgb *= mix(vec3(1.),plot,farFade*cultivated);
      diffuseColor.rgb *= 1.+.53*grit(land*.23)+.22*bend.x;
      diffuseColor.rgb = mix(diffuseColor.rgb*(1.-.54*verge),vec3(.19,.18,.16),paving);
    `})}function ro(e,t){let o=new Y,r=new Y,n=new ce(8816787),a=[-5400,0,-4100,33,-2720,44,-1980,65,-1230,81,-460,101,180,122,580,148,880,169,1e3,187,1100,192,1160,187,1230,189,1420,156,1750,132,2300,99,3410,72,4100,32,4900,0];o.patch(t?108:168,t?6:10,(x,i)=>{let p=2*x-1,u=1120+5250*p*(.46+.54*je(p)),y=N(u*.006+i*2,4*i),C=N(u*.021+i*3,3*i),M=-3950+1940*i+96*y,A=De(u,a)+6*y+3*C+2*N(u*.053,6),L=K(A,-67,i**.81)+re(i*Math.PI)*(18*y+10*C)-104*z(.87,1,je(p)),D=$(5396842,7960708,.38+.22*C+.31*y);D.lerp(new ce(13288637),.76*z(118,187,L+16*C+10*y)),o.v(M,L,u,D)},!0);let s=t?108:168;for(let x=0;x<=s;x++){let i=o.v(o.p[x*3]-470,-69,o.p[3*x+2],5527401);x&&o.f.push(x-1,i-1,i,x-1,i,x)}o.patch(t?68:108,3,(x,i)=>{let p=K(-3450,3790,x),u=N(p*.004,5+i),y=77+24*u+10*N(p*.018,7)-23*pe((p-914)/490),C=-2780+895*i+186*u,M=se-13+y*(1-i**1.4)*z(0,.15,Pe(x,1-x));o.v(C,M,p,$(5397352,9539738,.2+.24*u+.55*i))},!0);for(let[x,i,p,u,y,C]of[[-1640,-3110,640,711,89,1],[-2210,-2410,740,490,103,3],[-1110,-1730,319,421,56,1],[-1520,-1260,383,430,77,5],[-1260,-1e3,284,283,54,4],[-2410,-975,520,745,104,2],[-2100,-423,420,412,82,0],[-1390,-317,272,312,49,2],[-2730,98,534,640,97,4],[-1740,341,377,356,60,3],[-1160,594,250,224,43,1],[-2120,1120,416,545,77,1],[-1510,1380,351,305,68,4],[-1120,1850,269,413,52,5],[-2220,2460,712,544,91,2],[-1640,3080,480,580,83,1],[-1160,3600,320,432,59,4]]){let M=z(1200,3300,ft(x,i)),A=M>.35;r.patch(t?A?12:14:A?18:25,t?A?3:4:A?5:6,(L,D)=>{let v=J*L,S=re(v),B=Ge(v),h=N(7*B+D,7*S-D),f=D*(1+.09*re(3*v+x)+.052*h),T=pe((1-Ge(v-C))*4),_=1-z(.2,1,D)-.19*pe(D*5)-.26*T*pe((D-.37)*3),w=(y+12)*_*(1+D*(.16*S+.13*h)),I=$(3161916,8290395,.36+.35*h+.23*S+.18*D);I.lerp(n,.56*M+.28*z(.42,1,D)),r.v(x+p*f*B,se-9+w,i+u*f*S,I)},!0)}let c=new ie({vertexColors:!0});o.mesh(e,"한라산 · 백록담 동릉",c),r.mesh(e,"제주 동부 · 오름군",c)}function Pt({root:e,low:t}){ro(e,t);let o=me(385048),r=oo(),n=new Y,a=new Y,s=new Y,c=new Y,x=new ce(4209978),i=new ce(10589564),p=[-4520,-3110,-3220,-1710,-2090,-1230,-1530,-1090,-1190,-743,-880,-636,-645,-467,-522,-555,-400,-492,-306,-581,-129,-626,83,-604,236,-498,314,-405,405,-448,563,-525,744,-496,873,-307,947,-224,1040,-362,1114,-413,1310,-628,1530,-519,1820,-794,2260,-988,2980,-1338,4340,-2850];n.patch(t?14:26,t?68:116,(l,G)=>{let d=2*G-1,b=4400*d*(.16+.84*d*d),R=De(b,p)+23*N(.009*b,8)+12*N(.051*b,3),F=1-l,g=74*F+2770*F**3,m=R-g,P=N(m*.009,b*.01),k=N(m*.0021,b*.0028),q=5+g*.021+z(0,480,g)*(13*k+4*P),X=K(-5,q,z(0,20,g))-95*z(.76,1,F)-86*z(3550,4360,je(b)),H=$(7564360,3557694,.49+.41*P+.19*k);H.lerp(b>120&&b<780?i:x,1-z(6,24,g)),n.v(m,se+X,b,H,z(7,29,g)*z(1140,112,g))}),n.patch(t?6:8,t?18:32,(l,G)=>{let d=36+350*G,b=-284-211*G+16*re(6*G)+(l-.5)*(56+29*Ge(7*G)+68*G*G),R=K(-5,3.5+.51*re(G*11),z(0,.26,Pe(l,1-l)));n.v(b,se+R,d,$(4473664,8552549,.38+.4*N(d*.05,l*6)),.23)});let u=[-442,-330,-403,-368,-321,-355,-284,-397,-218,-362,-127,-386,-48,-348,29,-362,104,-309,132,-275,149,-251],y=[-442,-323,-415,-288,-362,-267,-339,-222,-296,-237,-228,-202,-187,-224,-115,-171,-74,-151,-29,-126,16,-127,54,-156,88,-158,118,-212,149,-243];function C(l){return[De(l,u)+6*N(l*.066,1),Pe(-125,De(l,y)+5*N(l*.08,6))]}function M(l,G){let[d,b]=C(G),R=Pe(l-d,b-l),F=4.2+1.06*N(.027*l,.021*G)+.51*re(.061*G+.016*l);return se+K(-3,F,z(0,11,R))}let A=l=>-251+.18*l+13*re(.031*l);n.patch(t?16:26,t?62:105,(l,G)=>{let d=K(-442,149,G),[b,R]=C(d),F=K(b,R,l-.065*re(J*l)),g=M(F,d),m=.5+.39*N(.052*F,.049*d),P=$(4344377,9667425,m).lerp(x,z(-55,-60,g));n.v(F,g,d,P,F-A(d)-256)}),n.mesh(e,"성산리 · 광치기 · 신양만",r);let L=[-2050,-111,-1910,-295,-1720,-362,-1560,-324,-1400,-364,-1250,-252,-1130,-200,-1060,-45,-1010,74,-990,154],D=[-2050,-91,-1910,22,-1740,195,-1550,213,-1440,329,-1350,303,-1220,344,-1140,303,-1070,311,-1010,219,-990,165];a.patch(t?18:28,t?32:50,(l,G)=>{let d=-990-1060*(1-G)**1.52,b=De(d,L),R=De(d,D),F=K(b,R,l)+Pe(10,(R-b)*.05)*N(d*.035,l*6),g=Pe(l*(R-b),(1-l)*(R-b),d+2050,-990-d),m=ft((F-207)/209,(d+1084)/169),P=z(-1130,-1040,d),k=N(.025*F,.021*d),q=1-z(.16,1.11,m),X=7+5*N(.007*F,.006*d)+2*k+q*(37+4*k+9*P),H=P*q,Z=K(44,X,z(.15,.32,m))+H*(3*k+1.8*re(.19*F)),E=$(5792067,10127450,.54+.31*k+.14*q),O=z(0,22-10*H,g),V=$(3682874,9465430,.42+.32*k+.22*re(F*.13));E.lerp(V,H*(1-z(14,44,g))).lerp(x,1-z(1,12,g)),a.v(F,se+K(-5,Z,O),d,E,(1-q)*z(7,32,g))}),a.mesh(e,"우도 · 쇠머리오름",r);function v(l,G,...d){let b=l.p.length/3;for(let R of d)l.v(...R,G);l.f.push(b,b+1,b+2),d.length===4&&l.f.push(b,b+2,b+3)}let S=[4347241,4739154,3233137,7500139,4682350,6848659,10769722,9140582,4147281,5464923,3370128,8931124];function B(l,G,d,b,R,F,g,m,P,k,q,X=!1){let H=Ge(R),Z=re(R),E=(ne,ee,xe)=>[G+H*ne-Z*ee,xe,b+Z*ne+H*ee],O=(ne,ee=0)=>[E(-F-ee,-g-ee,ne),E(F+ee,-g-ee,ne),E(F+ee,g+ee,ne),E(-F-ee,g+ee,ne)],V=O(d+m),W=O(d-1.35);for(let ne=0;ne<4;ne++){let ee=(ne+1)%4;if(v(l,k,W[ne],V[ne],V[ee],W[ee]),l===s){let xe=l.c.length;for(let he=1;he<=3;he++)l.c[xe-he]*=.22,l.c[xe-9-he]*=.22}}if(X){let ee=F+.045,xe=-g-.045,he=(We,vt,bt)=>v(l,3425352,E(We,xe,d+bt),E(We,xe,d+m*.79),E(vt,xe,d+m*.79),E(vt,xe,d+bt));he(-F*.76,F*.09,m*.34),he(F*.28,F*.61,-.16),v(l,3425352,E(ee,-g*.54,d+m*.35),E(ee,-g*.54,d+m*.77),E(ee,g*.47,d+m*.77),E(ee,g*.47,d+m*.35))}let Q=X?O(d+m,.19):V;if(!q)return v(l,P,Q[0],Q[3],Q[2],Q[1]);let de=E(-F*.62,0,d+m+q),Re=E(F*.62,0,d+m+q);v(l,P,Q[0],de,Re,Q[1]),v(l,P,Q[1],Re,Q[2]),v(l,P,Q[2],Re,de,Q[3]),v(l,P,Q[3],de,Q[0])}let h=me(2105),f=[];for(let[l,G,d,b]of[[0,-377,121,0],[-50,-344,81,1],[51,-312,97,3],[94,-187,69,5],[-92,-169,42,4]]){let R=F=>A(F)+l+(l?6*re(.041*F+b):0);for(let F of[-1,1])for(let g of[!1,!0]){let m=G+o()*17,P=0;for(;m<d;){P===0&&(f.push([R(m)+F*(g?15:7),m]),m+=6+o()*11,P=2+Math.floor(o()*6)),P--;let k=R(m)+F*((g?15:6.6)+2.4*(o()-.5)),[q,X]=C(m),H=m<-245&&o()<.24,Z=(H?3.55:1.93)+1.45*o(),E=1.39+.84*o(),O=Z+4.25+o()*2.7,V=m;if(m+=O,k<q+18||k>Pe(X-17,-157)||o()<(g?.25:.07))continue;let W=Math.atan2(2,R(V+1)-R(V-1))+.18*(o()-.5),Q=!H&&o()<.21,de=Q&&o()<.35,Re=(de?3.34:H?2.18:1.38)+o()*.87,ne=Q?$(7307642,11774101,o()):S[Math.floor(o()*S.length)],ee=$(8749690,14800834,.23+.77*o()),xe=M(k,V),he=k>-224&&je(V)<119,We=h()<(he?.8:.34)||de||H;t&&!We||(B(s,k,xe,V,W,Z,E,Re,ne,ee,Q?0:.27+.19*E,he||!t&&k>-278),de&&B(s,k+.38,xe+Re,V-.44,W,Z*.48,E*.54,.81,9998725,ee,0),!g&&!Q&&he&&(!t||F===1)&&B(s,k+re(W)*F*(E+.94),xe-.34,V-Ge(W)*F*(E+.94),W,Z+.33,.19,.98,6578516,3881269,0))}}}let T=new ie({vertexColors:!0});function _(l,G){let d=[],b=[],R,F;for(let m=0;m<l.length;m+=2){let P=l[m],k=l[m+1],q=(l[m+2]??P)-P,X=(l[m+3]??k)-k,H=ft(q,X),Z=H?-X/H:R,E=H?q/H:F;m||(R=Z,F=E);let O=G/(1+R*Z+F*E);for(let V of[-1,1]){let W=P+V*O*(R+Z),Q=k+V*O*(F+E);d.push([W,se+1.21,Q]),b.push([W,se-1,Q])}R=Z,F=E,m&&(v(c,10130309,d[m-2],d[m-1],d[m+1],d[m]),v(c,5855060,b[m-2],d[m-2],d[m],b[m]),v(c,5855060,b[m+1],d[m+1],d[m-1],b[m-1]))}let g=d.length-1;v(c,5855060,b[g-1],d[g-1],d[g],b[g])}_([-311,-404,-291,-478,-208,-524,-165,-509],2.1),_([-256,-327,-196,-379,-193,-436,-157,-463],1.8),_([-303,-389,-245,-434],3.3),_([-339,-367,-388,-414,-435,-413],1.9);function w(l,G,d,b,R){let F=(g,m,P,k,q)=>c.pole([l,G+g*b,d],[l,G+m*b,d],P*b,k*b,q,8,!0);F(-.13,.7,.18,.115,R),F(.69,.76,.16,.16,R),F(.76,.91,.085,.085,4474704),F(.91,1,.12,.018,R)}w(-165,se+1.21,-509,5.3,11552566),w(-157,se+1.21,-463,4.7,14143932),w(207,se+44,-1084,7.3,14604488),B(c,198,se+43,-1089,.24,4,2.6,3.7,9656128,14076853,.92);function I(l,G,d,b,R){let F=Ge(d)*b,g=re(d)*b,m=(O,V,W)=>[l+F*O-g*V,se+b*W,G+g*O+F*V],P=[m(-5,-1.47,1),m(2.5,-1.61,1.07),m(5.9,0,1.66),m(2.5,1.61,1.07),m(-5,1.47,1)],k=[m(-4.6,-1,-.65),m(2,-1.1,-.65),m(4.4,0,-.65),m(2,1.1,-.65),m(-4.6,1,-.65)];for(let O=0;O<5;O++){let V=(O+1)%5;v(c,R,k[O],P[O],P[V],k[V])}v(c,13616545,P[0],P[4],P[3],P[1]),v(c,15063230,P[1],P[3],P[2]);let q=(O,V,W)=>[m(.54-V,-W,O),m(.54+V,-W,O),m(.54+V,W,O),m(.54-V,W,O)],X=q(.94,1.78,1.15),H=q(1.98,1.56,1.04),Z=q(2.75,1.49,1);for(let O=0;O<4;O++){let V=(O+1)%4;v(c,16050642,X[O],H[O],H[V],X[V]),v(c,2505545,H[O],Z[O],Z[V],H[V])}let E=q(2.75,1.8,1.24);v(c,15657173,E[0],E[3],E[2],E[1]),c.pole(m(-.45,0,2.7),m(-.45,0,5.7),.15*b,.1*b,14669759,4),t||c.pole(m(-1.72,0,1),m(-4.9,0,3.94),.12*b,.09*b,11962186,4)}let j=[[-236,-431,.83,1.13],[-247,-423,.68,.96],[-255,-416,.78,.98],[-271,-425,-2.1,1.13],[-237,-360,-2.37,.87],[-220,-376,-2.2,1],[-205,-414,3.06,1.22],[-208,-429,-.23,.94],[-178,-490,.34,1.26],[-134,-367,1.12,1.07],[-99,-224,-.25,.88],[-244,189,.57,.95],[-122,282,-.95,1.12]];for(let[l,G]of j.entries())t&&(l===1||l===4||l===7)||I(...G,[1987422,3364217,9781296,3503754,4612954][l%5]);c.mesh(e,"성산항 · 방파제와 어선 · 우도등대",T);let U=new Y;for(let[l,G,d,b,R]of[[-163,-293,16,8,3],[-146,-301,6,5,1.7],[-238,-577,13,21,4],[-265,-602,6,11,2],[-410,66,21,11,2.3],[-335,231,18,8,2],[-182,206,12,19,3.6],[-188,233,6,9,1.9],[-268,806,34,28,6],[-303,-1187,30,16,3.6]])U.patch(t?11:17,3,(F,g)=>{let m=F*J,P=Ge(m),k=re(m),q=N(4*P,4*k+l),X=g*(1+.2*q+.12*re(m*3));U.v(l+d*X*P,se+K(R,-2,g**1.6)+R*g*.46*q,G+b*X*k,$(3684408,7827546,.31+.35*q+.24*(1-g)))},!0);U.mesh(e,"여 · 현무암초",T);for(let[l,G]of f){if(t&&h()<.45)continue;let d=o()*J,b=t?3:5;for(let R=0;R<b;R++){let F=l+R*1.54*Ge(d),g=G+R*1.54*re(d),m=M(F,g);if(m<se+3||F>-149||je(F-A(g))<3.9)continue;let P=1.24+2.36*o(),k=$(2308142,6779203,o()),q=s.v(F-.42,m+P,g,k),X=q+1;for(let H=0;H<6;H++){let Z=J*H/6,E=P*(.59+.47*o());s.v(F+E*Ge(Z),m-.76,g+E*re(Z),k.clone().multiplyScalar(.44)),s.f.push(q,X+(H+1)%6,X+H)}}}s.mesh(e,"성산리 · 슬레이트 지붕과 방풍림",T)}function zt(e,t,o,r){let n=me(70611),a=[],{sin:s,cos:c,abs:x}=Math,i=ve(new ie({vertexColors:!0,side:ge}),"seong-treads-1",{surface:`
  vec2 p=vStoneP.xz;
  float rings=grit(vec2(62.*p.x+1.8*grit(p*4.),p.y*2.2));
  diffuseColor.rgb*=.98+.26*rings+.17*grit(p*13.)+.14*grit(p*3.8);
 `}),p=(v,S,B,h=!1)=>{let f=v.mesh(e,"성산 · "+S,B);f.receiveShadow=!0,f.geometry.computeBoundingBox(),a.push({m:f,detail:h})},u=new ie({vertexColors:!0,side:ge});function y(v,S,B,h,f,T,_=1){let w=v.v(...S,T);v.v(...B,T);let I=T.clone().multiplyScalar(_);v.v(...h,I),v.v(...f,I),v.f.push(w,w+1,w+2,w,w+2,w+3)}function C(v,S,B=0,h=.39){let f=te(v)+S*(le(v)+h);return[-v,Te(v,f)+B,f]}for(let[v,S]of[[11.75,16],[16,40],[40,64],[64,88],[88,108],[108,117.5]]){let B=new Y,h=new Y,f=new Y,T=Math.round((S-v)*4);for(let _=0;_<T;_++){let w=v+_*.25,I=w+.25,j=w+.125,U=$(7820091,11831395,.19+.55*n()),l=(g,m,P=0)=>{let k=te(g)+m*(le(g)+.52);return[-g,Te(j,k)+.011+P,k]},G=l(w,-1),d=l(w,1),b=l(I,1),R=l(I,-1),F=U.clone().multiplyScalar(.44);y(B,G,d,b,R,U,.93),y(B,R,b,l(I,1,-.25),l(I,-1,-.25),F,.58);for(let g of[-1,1])if(y(B,l(w,g),l(I,g),l(I,g,-1.85),l(w,g,-1.85),F,.28),!t){let[m,P,k]=l(j,g);f.pole([m,P,k-g*.32],[m,P+.009,k-g*.32],.024,.019,5129273,6,!0)}if(f.pole(R,b,.011,.011,4731944,4),_%4===0&&w>=12.25)for(let g of[-1,1]){let m=C(w,g,-.34),P=C(w,g,.97);h.pole(m,P,.073,.065,5652785,6,!0),f.pole(C(w,g,.83),C(w,g,.9),.072,.073,3685433,6),f.pole(C(w,g,.93),C(w,g,.96),.068,.068,13346933,6)}}for(let _ of[-1,1])for(let w=Math.max(v,12.25);w<S;w+=.5){let I=Math.min(S,w+.5);for(let[j,U,l]of[[.97,.053,10057302],[.61,.017,6840921],[.31,.014,6840921],[-.1,.09,5454122]])h.pole(C(w,_,j),C(I,_,j),U,U,l,t?4:6)}if(S>He)for(let _ of[.32,.63,.97])h.pole(C(S,-1,_),C(S,1,_),.04,.04,8675907,6);if(S>He)for(let _=-27;_<=-11;_+=2)h.pole([-S,Te(S,_)-.23,_],[-S,Te(S,_)+.97,_],.075,.065,6375222,6,!0);p(B,"서녘 계단과 전망 데크",i),p(h,"계단 손스침",u),p(f,"디딤판 쇠못과 이음매",u,!0)}let M=new Y,A=new Y;for(let[v,S,B,h]of[[39,1,8,2.4],[36,1,5,1.65],[44,1,3,1.9],[65,-1,5.4,2.1],[88,1,4,2.3],[92,1,3,1.8],[23,-1,4.2,1.9]]){let f=-v,T=te(v)+S*(le(v)+h+3.8),_=Te(v,T)-2.8,w=t?14:25;M.patch(t?11:18,w,(I,j)=>{let U=I*J,l=c(U),G=s(U),d=N(j*18,v),b=h*(1-.62*j+.14*N(l*3+v,G*4+j)+.13*d)*(1-j**12),R=$(3945775,11637358,.53+.41*d+.28*N(l*6+j*8,G*4)).multiplyScalar(.7+.32*j+.09*l);M.v(f+l*b+.5*j,_+j*(B+3)+b*.18*G,T+G*b*.78,R)},!0)}for(let v=0;v<(t?540:1050);v++){let S=18+97*n(),B=-S,h=n()>.5?1:-1,f=te(S)+h*(le(S)+1.5+n()**2*11),T=o(B,f),_=.24+.68*n();if(v%4===0){r.push([B,T-.12,f,.72*_,_,.88*_,n()<.5?5325623:7563093,n()*J]);continue}for(let w=0;w<(t?5:10);w++){let I=n()*J,j=.022+.024*n(),U=_*(.42+n()),l=.36*c(I),G=.35*s(I),d=A.v(B+l*.23-j,T-.24,f+G*.23,5522984);A.v(B+l*.23+j,T-.23,f+G*.23+.02,8026171),A.v(B+l+.18,T+U,f+G,n()<.24?15191200:12362849),A.f.push(d,d+1,d+2)}}for(let[v,S,B]of[[108,-1,15],[108,1,15],[84,1,7]])for(let h=0;h<4;h++)for(let f=0;f<B;f++){let T=v+f*.57+.27*(h%2),_=te(T)+S*(le(T)+1.1+.09*n());r.push([-T,Te(T,_)-.35+h*.23,_,.32+n()*.06,.18,.3,n()<.64?4210489:7498077,n()*.5])}p(M,"선바위의 풍화 단면",i),p(A,"바위틈의 마른 풀",u,!0);let L=new Y,D=ke(-114,-19)+.028;for(let v=0;v<64;v++){let S=J*v/64,B=J*(v+1)/64,h=(T,_)=>[-114+_*c(T),D,-19+_*s(T)],f=$(13015377,15718820,n());y(L,h(S,1.81),h(S,1.87),h(B,1.87),h(B,1.81),f),v%8===0&&y(L,h(S-.28,.39),h(S,v%16?1.06:1.68),h(S+.28,.39),h(S,0),f,.62)}return p(L,"서쪽 들머리 방위표",u,!0),(v,S,B)=>{for(let{m:h,detail:f}of a){let T=h.geometry.boundingBox;h.visible=S.intersectsBox(T)&&(!f||T.distanceToPoint(v.position)<(t||B<.75?20:36)+(h.visible?4:0))}}}var no=[["서쪽 등산로",[8,9,10,11]],["정상과 분화구",[3,2]],["북쪽 바닷길",[4,6,5]],["남쪽 절벽길",[1,7,0]]],{hypot:Et,abs:It}=Math;function Nt(){let e,t=()=>{e?.remove(),e=null};function o(r,n){r.clear(),t();let a=e=document.createElement("dialog");a.id="seongsanTrail",a.setAttribute("aria-labelledby","summitTitle"),a.innerHTML=`<style>
   #seongsanTrail{width:min(94vw,398px);padding:0;box-sizing:border-box;max-height:87dvh;margin:auto;overflow:auto;overscroll-behavior:contain;background:#112722fa;color:#fff8e7;border-radius:20px;border:1px solid #99ae9366;box-shadow:0 12px 60px #0007;text-align:left;font-family:inherit}
   #seongsanTrail::backdrop{background:#04111170}
   #seongsanTrail header{position:sticky;top:0;background:#16322c;padding:12px 18px;border-bottom:1px solid #aec8bd33;z-index:1}
   #seongsanTrail h2{font-size:19px;line-height:36px;margin:0}
   #seongsanTrail h3{font-size:13px;letter-spacing:.06em;color:#f3cb8c;margin:15px 18px 4px}
   #seongsanTrail p{margin:2px 0 0;font-size:13px;color:#c1dad2;line-height:1.55}
   #seongsanTrail button{color:inherit;background:transparent;display:flex;align-items:center;justify-content:space-between;font-size:14px;font-weight:550;min-height:44px;border:0;border-bottom:1px solid #ffffff15;width:calc(100% - 24px);margin:0 12px;padding:5px 8px;border-radius:7px;cursor:pointer}
   #seongsanTrail button:hover,#seongsanTrail button:focus-visible{background:#ffffff14}
   #seongsanTrail header button{width:46px;min-height:38px;justify-content:center;margin:0;float:right;padding:0;border:1px solid #ffffff38;font-size:13px}
   #seongsanTrail span{font-size:12px;font-weight:500;color:#bad6cc;font-variant-numeric:tabular-nums}
   #seongsanTrail button[data-here]{color:#ffdb9f}
   #seongsanTrail footer{color:#abc2b9;font-size:12px;padding:14px 18px 18px}
  </style><header><button type="button" autofocus>닫기</button><h2 id="summitTitle">성산일출봉 산책</h2><p>목적지를 고르면 걸어가요. 직접 움직이면 멈춰요.</p></header>`,a.querySelector("button").onclick=()=>a.close(),a.onclose=()=>{e===a&&t()};let s=n.x<-20?[1,0,2,3]:[0,1,2,3];for(let x of s){let[i,p]=no[x],u=document.createElement("h3");u.textContent=i,a.append(u);for(let y of p){let C=Ne[y],M=document.createElement("button"),A=document.createElement("span");M.dataset.stop=y,M.textContent=C.title;let L=pt(n,C).reduce((v,S,B,h)=>{let f=h[B-1]||n;return v+Et(S.x-f.x,S.z-f.z)},0),D=Math.round(ke(C.x,C.z)-ke(n.x,n.z));L<.15?(A.textContent="현재 위치",M.dataset.here=""):A.textContent=(It(D)>1?`${D>0?"↑":"↓"} ${It(D)} m  ·  `:"")+Math.ceil(L)+" m",M.append(A),M.onclick=()=>{a.close(),r.walk(C)},a.append(M)}}let c=document.createElement("footer");c.textContent="↑ 오르막   ↓ 내리막  ·  게임 속 높이 차와 이동 거리예요.",a.append(c),document.body.append(a),a.showModal()}return{label:"성산 산책",route:pt,open:o,outlook:r=>Ne.find((n,a)=>a!==3&&Et(r.x-n.x,r.z-n.z)<1.3),dispose:t}}var Go=Object.freeze({latitude:36.0767677,longitude:129.5687222}),ut=Math.PI/180,dt=16/60*ut,Ro=-50/60*ut;var Lo=9*36e5,{sin:wo,cos:Do,tan:ao,atan2:ko,asin:Po,sqrt:zo,floor:Eo}=Math;function so(e){return 1.02/(60*ao((e+10.3/(e+5.11))*ut))}var Io=34/60/so(-50/60);var Ut=`
 const vec4 deepX=vec4(.234,.372,.478,.303),deepZ=vec4(.12,-.052,.266,-.288);
 const vec4 deepA=vec4(.146,.093,.074,.054),deepP=vec4(1.,3.,5.,.4);
 const vec4 chopX=vec4(.812,1.12,.739,1.64),chopZ=vec4(-.238,.545,.73,.14);
 const vec4 chopA=vec4(.065,.041,.031,.023),chopP=vec4(.4,5.,.9,2.2);
 vec4 oceanPhase(vec2 p,float t,vec4 kx,vec4 kz,vec4 offsets){
  vec4 k=sqrt(kx*kx+kz*kz);
  vec4 cycles=floor(sqrt(9.81*k)*(2400./6.2831853)+.5);
  return kx*p.x+kz*p.y+fract(t/2400.*cycles)*6.2831853+offsets;
 }
 float crest(vec4 amplitude,vec4 s){return dot(amplitude,s+.17*(s*s-.5));}
 float breakers(vec2 p,float t){
  return crest(deepA,sin(oceanPhase(p,t,deepX,deepZ,deepP)))+
         crest(chopA,sin(oceanPhase(p,t,chopX,chopZ,chopP)));
 }
`;var mt=512;function co(e,t,o){let r=t?384:640,n=r/mt,a=new Uint8Array(r*r).fill(255);function s(x){let[i,p]=x.at(-1);for(let[u,y]of x){let C=Math.ceil(2*n*Math.hypot(u-i,y-p));for(let M=0;M<C;M++){let A=Math.floor(r/2+n*(i+(u-i)*M/C)),L=Math.floor(r/2+n*(p+(y-p)*M/C));A>=0&&A<r&&L>=0&&L<r&&(a[L*r+A]=0)}i=u,p=y}}s(Array.from({length:512},(x,i)=>e(i*Math.PI/256)));for(let{geometry:x}of o){let i=x.attributes.position.array,p=x.index?.array;for(let u=0;u<(p?.length??i.length/3);u+=3){let y=3*(p?p[u]:u),C=3*(p?p[u+1]:u+1),M=3*(p?p[u+2]:u+2);if(i[y+1]<-60==i[C+1]<-60&&i[y+1]<-60==i[M+1]<-60)continue;let A=[];for(let[L,D]of[[y,C],[C,M],[M,y]])if(i[L+1]<-60!=i[D+1]<-60){let v=(-60-i[L+1])/(i[D+1]-i[L+1]);A.push([i[L]+v*(i[D]-i[L]),i[L+2]+v*(i[D+2]-i[L+2])])}s(A)}}for(let x of[1,-1]){let i=x*r;for(let p=x>0?r+1:a.length-r-2;p>=r+1&&p<a.length-r-1;p+=x)a[p]=Math.min(a[p],a[p-x]+3,a[p-i]+3,a[p-i-x]+4,a[p-i+x]+4)}let c=new Ke(a,r,r,Qe);return c.magFilter=c.minFilter=Xe,c.needsUpdate=!0,c}var ht=9e3;function io(e){let t=e?34:55,o=[];for(let s=0;s<=t;s++)o.push(220*s/t);for(let s=7;o.at(-1)+s<ht;s*=1.41)o.push(o.at(-1)+s);o.push(ht);let r=o.slice(1).reverse().map(s=>-s).concat(o),n=r.length,a=new Ft(1,1,n-1,n-1);for(let s=0;s<n;s++)for(let c=0;c<n;c++)a.attributes.position.setXYZ(s*n+c,r[c],0,r[s]);return a.deleteAttribute("uv"),a.deleteAttribute("normal"),a.computeBoundingSphere(),a}var po=`
 #include <common>
 #include <logdepthbuf_pars_vertex>
 ${Ut}
 uniform float seconds;
 varying vec3 surface,rollers;
 void main(){
  surface=(modelMatrix*vec4(position,1.)).xyz;
  vec2 p=surface.xz;
  // Long, refracted trains travelling in from the Korea Strait. Analytic
  // derivatives of the sharpened crests keep highlights off the mesh edges.
  vec4 kx=vec4(.116,.143,.196,.083),kz=vec4(.053,-.028,.092,-.166);
  vec4 amplitude=vec4(.32,.21,.14,.095);
  vec4 phase=oceanPhase(p,seconds,kx,kz,deepP);
  vec4 s=sin(phase),slope=amplitude*cos(phase)*(1.+.34*s);
  rollers=vec3(dot(kx,slope),dot(kz,slope),crest(amplitude,s))*(1.-smoothstep(210.,350.,length(p)));
  surface.y+=rollers.z;
  // An eye-level boundary at infinity, not an opaque strip across the sun.
  if(max(abs(p.x),abs(p.y))>=${ht}.0)surface.y=cameraPosition.y;
  gl_Position=projectionMatrix*viewMatrix*vec4(surface,1.);
  #include <logdepthbuf_vertex>
 }
`,lo=`
 #include <logdepthbuf_pars_fragment>
 uniform sampler2D coast,field;
 uniform samplerCube horizon;
 uniform vec3 sunlight,solarRGB,airColor;
 uniform float seconds,beam,reach,airDensity;
 varying vec3 surface,rollers;
 const mat2 turn=mat2(.8,.6,-.6,.8);
 float square(float x){return x*x;}

 // Broad occlusion of the sky by the cone in the reflected direction.
 // The irregular foot itself comes from the sampled shore, not this ellipse.
 float shelter(vec2 p,vec3 dir){
  vec2 q=vec2(91.,-11.)-p;
  vec2 heading=dir.xz/max(.001,length(dir.xz));
  float along=dot(q,heading);
  float across=abs(dot(q,vec2(-heading.y,heading.x)));
  float width=length(heading.yx*vec2(75.,58.));
  return smoothstep(0.,40.,along)*(1.-smoothstep(.75,1.2,across/width))
        *(1.-smoothstep(30.,80.,max(0.,dir.y)*along));
 }
 void main(){
  vec3 delta=surface-cameraPosition;
  float D=length(delta);
  vec3 ray=delta/D;
  vec2 p=surface.xz;
  float light=smoothstep(-.185,.018,sunlight.y),day=smoothstep(.05,.315,sunlight.y);
  float forward=max(0.,dot(ray.xz,sunlight.xz));
  float gap=reach*texture2D(coast,.5+p/${mt}.0).r;
  // A clipped headland must not extrude a ribbon of surf past the map.
  gap+=smoothstep(236.,256.,max(abs(p.x),abs(p.y)))*reach;
  vec2 dx=dFdx(p),dy=dFdy(p);
  float pixel=max(length(dx),length(dy));
  float distant=smoothstep(1.,26.,pixel);

  // The sky's seamless field packs slopes, density and Voronoi gaps. The
  // three currents have different velocities and integer repeats in 2400 s.
  float cycle=seconds/2400.;
  vec4 gust=texture2D(field,p*vec2(.0045,.0024)+fract(vec2(32.,4.)*cycle));
  vec4 chop=texture2D(field,p*vec2(.018,.009)+fract(vec2(67.,17.)*cycle)+.023*gust.rg);
  vec4 crossSea=texture2D(field,turn*p*.038+fract(vec2(78.,-13.)*cycle)+.012*chop.rg);
  vec2 facets=.205*(chop.rg-.5)+.135*((crossSea.rg-.5)*turn);
  #ifndef SMALL
   vec2 ripple=texture2D(field,p*vec2(.103,.064)+.016*crossSea.gb+fract(vec2(134.,29.)*cycle)).rg;
   facets+=.065*(ripple-.5);
  #endif
  // Longer wave groups preserve a little modulation when the pixel footprint
  // spans many capillaries. Mip filtering takes over at grazing angles.
  vec2 swellSlope=rollers.xy+.145*(gust.rg-.5);
  vec2 slope=swellSlope+facets*(.65+.52*gust.b);
  vec3 N=normalize(vec3(-slope.x,1.,-slope.y)),R=reflect(ray,N);
  float crestLight=clamp(.48+.66*rollers.z+1.9*dot(slope,sunlight.xz)+.32*(chop.b-.5),0.,1.);
  float exposure=1.-.77*shelter(p,sunlight);
  // Project through the moving interface onto a stationary, tilted shelf.
  // Filter in bed space, not by the rapidly changing capillary normals.
  vec3 body=vec3(.008,.049,.088);
  float shelf=0.;
  if(gap<64.){
   vec3 through=refract(ray,N,.75);
   float path=max(.35,.235*gap+.52*rollers.z+.7)/max(.54,-through.y);
   vec2 scale=vec2(.008,.014);
   vec2 bed=(turn*(p+through.xz*min(9.,path)))*scale;
   vec4 reef=textureGrad(field,bed,(turn*dx)*scale,(turn*dy)*scale);
   // Broken fingers of basalt between paler pockets of sand. Optical
   // thickness changes more slowly than the bottom's visible texture.
   float sand=smoothstep(.22,.78,reef.b+.12*(reef.a-.5));
   shelf=exp(-path*mix(.34,.15,sand))*(1.-smoothstep(44.,64.,gap));
   vec3 bottom=mix(vec3(.019,.139,.153),vec3(.085,.345,.299),sand);
   body=mix(body,bottom,shelf);
  }
  body*=(.055+light*(.405+.54*day))*(.76+.46*crestLight)*(.65+.35*exposure);
  body+=vec3(.005,.046,.059)*light*smoothstep(.59,1.,crestLight)*(.43+shelf);

  float grazing=clamp(-dot(ray,N),0.,1.);
  float fresnel=.021+.979*pow(1.-grazing,5.);
  float openSky=smoothstep(-.19,.06,R.y)*(1.-.80*shelter(p,R));
  vec3 sky=min(textureCube(horizon,vec3(R.x,abs(R.y)+.046,R.z)).rgb,vec3(1.65,1.29,1.12));
  vec3 reflection=mix(vec3(.022,.035,.049)*(.1+light),sky,openSky);
  vec3 radiance=mix(body,reflection,(.046+.78*fresnel)*(.75+.25*crestLight));

  // Integrate the finite beam over a facet lobe in solar tangent space.
  // Horizontal spread contracts near sunrise. Filter unresolved waves into
  // the lobe instead of aliasing the photosphere in the cube map.
  // Use the resolved face for the solar path. Short ripples broaden the
  // highlight instead of independently switching bright pixels on and off.
  vec2 face=swellSlope+.52*facets;
  vec3 reflected=reflect(ray,normalize(vec3(-face.x,1.,-face.y)));
  vec3 error=reflected-sunlight;
  vec2 side=vec2(-sunlight.z,sunlight.x)/max(.001,length(sunlight.xz));
  float lateral=dot(error.xz,side);
  float vertical2=max(0.,dot(error,error)-square(lateral));
  float variance=.0024+.0026*smoothstep(.17,2.6,pixel)+.007*distant;
  float width2=variance*(.22+.78*grazing)+min(.001,.08*square(fwidth(lateral)));
  float height2=variance+.002+min(.012,.09*square(fwidth(reflected.y)));
  float core=exp(-square(lateral)/width2-vertical2/height2)*inversesqrt(width2*height2);
  float halo=exp(-square(lateral)/(.0019+.003*grazing)-vertical2/.043);
  float streak=smoothstep(.18,.88,.57*gust.b+.43*chop.b+1.25*facets.x);
  vec3 gold=mix(solarRGB,vec3(1.,.54,.21),.21*(1.-day));
  float peak=.008*core*(.18+.82*fresnel);
  float spark=peak/(1.+.21*peak)+halo*(.24+1.16*streak)*(1.-day);
  radiance+=gold*beam*exposure*spark*smoothstep(.05,.72,forward+.6*day);

  // Bubbles drift much more slowly than the front which generates them.
  // Keep the cells intact as the longer waves lift and drain the rafts.
  vec2 flow=p*vec2(.071,.095)+fract(vec2(49.,13.)*cycle)+.047*chop.gb+.015*crossSea.rg;
  vec4 bubbles=texture2D(field,flow);
  float lace=1.-smoothstep(.045,.36+.12*min(pixel,1.),bubbles.a);
  float froth=smoothstep(.22,.89,.59*bubbles.b+.31*crossSea.b+.31*lace);
  float white=.23*smoothstep(.76,1.,crestLight)*smoothstep(.57,.92,chop.b)*froth;
  if(gap<19.){
   // Phase advances toward decreasing distance. A second, oblique swell
   // breaks the front into sets; its lee side retains a fading wake.
   float group=sin(6.2831853*fract(371.*cycle)+dot(p,vec2(.105,-.081))+3.*gust.b);
   float drift=2.3*(chop.b-.5)+1.25*(crossSea.b-.5);
   float phase=6.2831853*fract(504.*cycle)+.365*(gap+drift)+3.7*(gust.b-.5)+.72*group;
   float front=cos(phase),back=sin(phase);
   float energy=smoothstep(-.42,1.08,.48*group+.83*rollers.z+1.45*(chop.b-.4));
   float reachIn=2.25+1.18*front+.73*back+.98*rollers.z-drift;
   float wash=1.-smoothstep(-.65,1.65,gap-reachIn);
   float lip=smoothstep(.79-.14*min(pixel,1.),1.,front+.13*(froth-.5));
   float wake=smoothstep(.18,1.06,.66*front+.72*back+.24*froth);
   float shoal=1.-smoothstep(3.,12.+7.*energy,gap);
   white+=wash*(.12+.52*froth)+shoal*(.22+.78*energy)*
          (lip*(.17+.39*froth)+wake*(.11+.32*lace)*froth);
  }
  vec3 spray=mix(vec3(.013,.023,.046),mix(vec3(.29,.345,.405),vec3(.69,.78,.82),day),light);
  spray+=.18*gold*beam*exposure*(.36+.64*forward);
  radiance=mix(radiance,spray*(.84+.30*bubbles.b),min(.91,white)*(1.-smoothstep(280.,610.,D)));

  // Match the shared marine inversion at zero elevation. Leave the actual
  // sky and its disc to the atmosphere shader above the geometric horizon.
  vec3 dawn=mix(vec3(.158,.155,.208),vec3(.453,.147,.045),forward*forward*forward);
  vec3 noon=mix(vec3(.347,.506,.686),vec3(.625,.716,.79),forward*forward*forward);
  vec3 veil=mix(vec3(.016,.034,.067),mix(dawn,noon,day),light);
  radiance=mix(radiance,mix(airColor,veil,.76),.43*(1.-exp(-square(airDensity*D))));
  radiance=mix(radiance,veil,1.-smoothstep(0.,.012,-ray.y));
  gl_FragColor=vec4(radiance,1.);
  #include <logdepthbuf_fragment>
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
 }
`;function qt(e,t,o){let{root:r,site:n,low:a,light:s,scene:c}=e,x=co(t,a,o),i=c.getObjectByName("Local atmosphere")?.material.uniforms.field.value.clone(),p={coast:{value:x},reach:{value:85*mt/x.image.width},field:{value:i??null},horizon:{value:null},seconds:{value:0},sunlight:{value:s.sun},solarRGB:s.solarRGB,airColor:{value:new ce(10001582)},airDensity:{value:32e-5},beam:{value:0}},u=new Bt({uniforms:p,defines:a?{SMALL:1}:{},vertexShader:po,fragmentShader:lo}),y=new Ze(io(a),u);y.name="성산 · 제주 해협",y.userData.noHorizon=!0,y.position.y=-60,y.onBeforeRender=()=>{p.horizon.value=c.environment},r.add(y);function C({t:M=s.clock.value,sun:A=s.sun},L){p.seconds.value=M,p.sunlight.value=A;let D=Math.asin(ot.clamp(A.y,-1,1)),v=n.horizon?.(Math.atan2(A.z,A.x))??0;p.beam.value=ot.smoothstep(D-Math.max(0,v),-dt,dt),c.fog&&(p.airColor.value.copy(c.fog.color),p.airDensity.value=c.fog.density??32e-5)}return C.dispose=()=>{p.horizon.value=null},C}var{sin:Ve,cos:xo,abs:Fe,min:gt,max:Ot}=Math;function qe(e,t){let o=gt(Be,Ot(Me,-t)),r=e-oe(o),n=Fe(o+10),a=Ot(0,Fe(r)-fe(o)-.55),s=Fe(o+t),c=Ie(e,-o);if(!a&&!s)return c;let x=N(.069*e,.081*t)+.38*N(.28*e,.19*t)+.11*N(.84*e,.52*t),i=r>0,p=z(52,94,n),u=i?K(41,19,p):104+.13*o,y=z(0,u,a+x*gt(4,.14*a)),C=K(c,-64+x*4,y)+gt(1,.11*a)*(x*3.6+.74*Ve(t*.33+e*.08));if(e>=-12||e<=-136||t>19||t<-54)return K(C,-68+x*3,z(0,17,s));let M=-e,A=Fe(t-te(M))-le(M),L=z(0,4,a)*z(12,17,M)*z(136,117,M)*z(21,3,A),D=Te(M,t)-1.29+z(1,10,A)*(2.6*x+1.6*Ve(e*.24+t*.42));return K(K(C,D,L),-68+x*3,z(0,17,s))}function fo({root:e,stone:t,low:o,rock:r,light:n},a){let s=me(23731),c=[],x=[],i=[],p=ve(t(16777215,1.42),"seongsan-path-1",{field:!0,surface:`
  vec2 p=vStoneP.xz;
  float farFade=1.-smoothstep(6.,38.,distance(vStoneP,cameraPosition));
  float fine=grit(p*27.)+.65*grit(p*58.);
  float scoria=grit(p*3.3)+.58*grit(p*9.)+.32*fine;
  float boards=1.-smoothstep(.014,.035,abs(fract(p.y*4.5)-.5));
  float timber=(1.-smoothstep(1.68,1.73,abs(vField)))*(1.-smoothstep(12.,14.,abs(p.y)));
  vec2 grain=vec2(p.x*1.9,p.y*65.+2.*grit(p*2.));
  vec3 boardColor=vec3(.27,.155,.087)*(.91+.25*grit(grain)+.14*grit(p*8.)+.19*grit(vec2(.21*p.x,floor(p.y*4.5+.5))));
  diffuseColor.rgb=mix(diffuseColor.rgb*(.96+.27*scoria+.15*grit(p*.57)),boardColor*(1.-farFade*.72*boards),timber);
  diffuseColor.rgb*=1.-.23*farFade*smoothstep(.42,.7,fine);
 `}),u=ve(new ie({vertexColors:!0,side:ge}),"jeju-eulalia-1",{field:!0,uniforms:{breeze:n.clock},declarations:"uniform float breeze;",motion:`
   float gust=.42+.29*sin(2.2*breeze+.51*position.z+.71*position.x)+.21*sin(3.75*breeze+.89*position.x);
   transformed.xz+=vField*vField*vec2(.27,.09)*gust;
 `}),y=o?14:22,C=o?13:19;function M(S,B,h){let f=new Y,T=o?43:56;f.patch(y+T+C,h?14:2*(B-S),(w,I,j)=>{let U=K(S,B,I),l=fe(U)+.44,G=oe(U),d=-U-(h||0)*20*(h<0?1-I:I),b=j<T?-l-145*((T-j)/T)**1.32:j>y+T?l+50*((j-y-T)/C)**2:l*(2*(j-T)/y-1),R=G+b,F=qe(R,d),g=N(.47*R,.5*d)+.32*N(1.7*R,2.1*d),m=N(R*.093,d*.083),P=Fe(b)-l,k=z(1.45,l-.93,Fe(b)+.44*g),q=$(5456437,12950122,.49+.23*g).lerp($(4476969,12887641,.44+.37*m+.28*g),k);q.lerp($(2959913,9006416,.54+.35*m+.22*g),z(2.3,13,P)*(.52+.48*z(-.5,.3,g))),q.multiplyScalar((.93+.14*g)*(1-.35*z(-51,-60,F))*(1-.3*z(-1,.2,P)*z(2,.4,P))),f.v(R,F,d,q,b)},!0);let _=f.mesh(e,"성산 · 서쪽 탐방로",p);_.receiveShadow=!0,_.geometry.computeBoundingBox(),c.push(_),a.push(_)}M(Me,Me,-1),M(Be,Be,1);let A=ve(new Tt({vertexColors:!0,roughness:.84,side:ge}),"jeju-weathered-rail",{surface:`
  vec2 p=vStoneP.xz+vStoneP.y*.13;
  diffuseColor.rgb*=.91+.26*grit(p*21.)+.23*grit(vec2(p.x*60.,vStoneP.y*4.+p.y*3.));
 `});for(let S=Me;S<Be;S+=25){let B=S+25;M(S,B);let h=new Y,f=new Y;for(let w of[-1,1]){let I;for(let j=0;j<=16;j++){let U=K(S,B,j/16),l=oe(U)+w*(fe(U)+.43),G=qe(l,-U),d=[l,G+.85,-U];if(w<0&&Fe(U-24)<3.35){I=null;continue}if((j||S===Me)&&(h.pole([l,G-.26,-U],d,.084,.078,6309686,6,!0),h.pole([l,G+.77,-U],[l,G+.82,-U],.081,.085,5130304,6)),I)for(let b of[0,.37]){let R=[I[0],I[1]-b,I[2]],F=[l,d[1]-b,-U],g=b?.014:.045;h.pole(R,F,g,g,b?8416337:8807494,o?4:6)}I=d}for(let j=0;j<(o?110:246);j++){let U=K(S,B,s()),l=fe(U)+.14+s()**2*5.8,G=oe(U)+w*l,d=-U,b=qe(G,d)-.035;if(w<0&&Fe(U-24)<3.5)continue;let R=.55+.32*N(.25*G,.32*d)+.32*s(),F=$(6706220,11965516,s());for(let g=0;g<(o?4:7);g++){let m=J*s(),P=.07+.24*s(),k=R*(.35+.73*s()),q=.18*P+.026,X=.018+.012*s(),H=P*xo(m),Z=P*Ve(m),E=G+H*.3,O=d+Z*.3,V=F.clone().multiplyScalar(1.28),W=f.v(E-X,b,O-q*.25,F,0);if(f.v(E+X,b,O+q*.25,F,0),f.v(E+H*.31-X*.5,b+k*.66,O+Z*.31,V,k*.5),f.v(E+H*.31+X*.5,b+k*.66,O+Z*.31,V,k*.5),f.v(E+H,b+k,O+Z,V,k),f.f.push(W,W+1,W+2,W+1,W+3,W+2,W+2,W+3,W+4),!g&&s()<.63){let Q=f.v(E+H,b+k-.03,O+Z,13741945,k);f.v(E+H+.062,b+k+.12,O+Z+.035,16770223,k+.12),f.v(E+H+.024,b+k+.14,O+Z-.02,16178607,k+.14),f.v(E+H+.12,b+k+.23,O+Z+.07,16773070,k+.23),f.f.push(Q,Q+1,Q+2,Q+2,Q+1,Q+3)}}}}let T=h.mesh(e,"성산 · 나무 난간",A,!0);T.geometry.computeBoundingBox(),c.push(T);let _=f.mesh(e,"성산 · 바람에 휘는 참억새",u);_.geometry.computeBoundingBox(),_.geometry.boundingBox.expandByScalar(.48),x.push([S+12.5,_])}for(let[S,B]of[[-141,-118],[-80,-59],[-19,20],[67,89],[117,144]])for(let h=0;h<3;h++)for(let f=S+.32*(h%2);f<B;f+=.61){let T=oe(f)-fe(f)-1.2+.11*Ve(f*.7),_=qe(T,-f),w=.28+s()*.092;i.push([T,_+.095+.24*h,-f,w,.156+s()*.043,.41,s()<.67?4605506:6905681,.22*Ve(f)])}for(let S=0;S<(o?490:990);S++){let B=K(Me,Be,s()),h=oe(B)+(s()<.67?1:-1)*(fe(B)+1.55+19*s()**2),f=qe(h,-B),T=.18+.96*s()**2;h>5&&h<18&&B>-13&&B<-3||f>-62&&(-h<9||Fe(te(-h)+B)>le(-h)+1.5)&&i.push([h,f-.11,-B,T,.86*T,.78*T,s()<.64?5261374:7562325,s()*J])}let L=zt(e,o,qe,i);r(i);let D=new Ct,v=new Mt;return({quality:S},B)=>{D.setFromProjectionMatrix(v.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse)),L(B,D,S);for(let h of c)h.visible=D.intersectsBox(h.geometry.boundingBox);for(let[h,f]of x)f.visible=Fe(B.position.z+h)<(S<.75?30:o?44:62)+(f.visible?6:0)&&D.intersectsBox(f.geometry.boundingBox)}}function Ht(e){let t=kt(e),o=Pt(e),r=[],n=fo(e,r),a=qt(e,wt,r),s=Nt();return{height:ke,nav:At,trail:s,photo:{...Ne[2],first:!0},offset:-5.7,tick(c){n(c,e.camera),t?.(c,e.camera),o?.(c,e.camera),a?.(c,e.camera)},dispose(){s.dispose(),a?.dispose?.(),o?.dispose?.(),t?.dispose?.()}}}worldResult=Ht(worldContext);worldResult.schedule={dawn:1798755132179,rise:1798756572179,contact:1798756572179,full:1798756773229,end:1798757266055};
return worldResult}
