/*seongsan*/export function build(worldContext){let worldResult;
var Io=Object.defineProperty;var No=(e,t,o)=>t in e?Io(e,t,{enumerable:!0,configurable:!0,writable:!0,value:o}):e[t]=o;var Lt=(e,t,o)=>No(e,typeof t!="symbol"?t+"":t,o);var fo=Me("BufferGeometry");var Le=Me("Color");var St=Me("DataTexture");var Ze=Me("DoubleSide");var uo=Me("Float32BufferAttribute");var It=Me("Frustum");var Ct=Me("LinearFilter");var ho=Me("LinearMipmapLinearFilter");var Zt=Me("MathUtils");var Nt=Me("Matrix4");var Ut=Me("Mesh");var Pe=Me("MeshLambertMaterial");var mo=Me("MeshStandardMaterial");var go=Me("PlaneGeometry");var vo=Me("RGFormat");var qt=Me("RedFormat");var yo=Me("ShaderMaterial");var ft=Me("Vector3");function Me(e){return worldContext.T[e]}var ir=Math.PI/180,fe=2*Math.PI,ee=(e,t,o)=>e+o*(t-e),Ft=e=>Math.max(0,Math.min(e,1)),ze=e=>Math.exp(-e*e);function z(e,t,o){let r=Ft((o-e)/(t-e));return r*r*(3-2*r)}function mt(e,t){let o=2;for(;o<t.length&&e>t[o];)o+=2;return o===t.length?t[o-1]:ee(t[o-1],t[o+1],Ft((e-t[o-2])/(t[o]-t[o-2])))}function Ve(e){return()=>(e=1664525*e+1013904223>>>0)/4294967296}function Ot(e,t){let o=Math.imul(e,1261560445)^Math.imul(t,472329787),r=Math.imul(o^o>>>14,2146121005);return(Math.imul(r^r>>>15,2221713035)>>>0)/2147483648-1}function N(e,t){let o=Math.floor(e),r=Math.floor(t),n=z(o,o+1,e),c=z(r,r+1,t);return ee(ee(Ot(o,r),Ot(o+1,r),n),ee(Ot(o,r+1),Ot(o+1,r+1),n),c)}var ce=(e,t=e,o=0,r=1)=>new Le(e).lerp(new Le(t),Ft(o)).multiplyScalar(r),xe=class{constructor(){Lt(this,"p",[]);Lt(this,"c",[]);Lt(this,"f",[]);Lt(this,"data",[])}v(t,o,r,n,c){let i=this.p.length/3;return this.p.push(t,o,r),typeof n=="number"&&(n=new Le(n)),this.c.push(n.r,n.g,n.b),c!==void 0&&this.data.push(c),i}patch(t,o,r,n=!1){let c=t+1;for(let i=0;i<=o;i++)for(let u=0;u<=t;u++){if(r(u/t,i/o,u,i),!u||!i)continue;let p=this.p.length/3-1,a=p-(n?1:c),l=p-(n?c:1);this.f.push(p,a,l,a,p-c-1,l)}}pole(t,o,r,n,c,i=5,u=!1){let p=new ft(o[0]-t[0],o[1]-t[1],o[2]-t[2]).normalize(),a=Math.abs(p.z)<.91?new ft(0,0,1):new ft(1,0,0);a.cross(p).normalize();let l=new ft().crossVectors(p,a),x=this.p.length/3;for(let d=0;d<i;d++){let b=fe*d/i,T=Math.cos(b),_=Math.sin(b),w=a.x*T+l.x*_,P=a.y*T+l.y*_,F=a.z*T+l.z*_,v=this.v(t[0]+w*r,t[1]+P*r,t[2]+F*r,c);this.v(o[0]+w*n,o[1]+P*n,o[2]+F*n,c);let A=x+2*((d+1)%i);this.f.push(v,A,v+1),n>0&&this.f.push(A,A+1,v+1),u&&d>0&&d+1<i&&this.f.push(x,A,v,x+1,v+1,A+1)}}mesh(t,o,r,n=!1){let c=new fo,i=(a,l,x)=>c.setAttribute(a,new uo(l,x));i("position",this.p,3),i("color",this.c,3),this.data.length&&i("field",this.data,1),c.setIndex(this.f),c.computeVertexNormals();let u=c.attributes.normal;for(let a=0;a<u.count;a++)u.getX(a)===0&&u.getY(a)===0&&u.getZ(a)===0&&u.setXYZ(a,0,1,0);let p=new Ut(c,r??new Pe({vertexColors:!0,side:Ze}));return p.name=o,p.receiveShadow=p.castShadow=n,t.add(p),p}},Uo=`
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
`;function Qe(e,t,{field:o=!1,surface:r="",motion:n="",uniforms:c={},declarations:i=""}={}){return e.customProgramCacheKey=()=>t,e.onBeforeCompile=u=>{Object.assign(u.uniforms,c);let p=`varying vec3 vStoneP;
${o?"varying float vField;":""}
${i}
`;u.vertexShader=p+(o?`attribute float field;
`:"")+u.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vStoneP = position;
${o?"vField = field;":""}
${n}`),u.fragmentShader=p+Uo+u.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
${r}`)},e}var{min:ut,max:Ye,abs:et,hypot:Jt,sin:jt,cos:eo,PI:Yt}=Math,tt=-148,ct=152;function Je(e){return e=ut(1,Ye(0,e)),e*e*(3-2*e)}function $e(e,t,o){return et(e-t)>=o?0:.5+.5*eo((e-t)*Yt/o)}function Se(e){let t=Je((et(e)-16)/128);return-4-(e<0?53:61)*t+t*(7*jt(.092*e)+3*eo(.17*e))+2*$e(e,0,9)}function qe(e){return 4.2+5.2*(1-Je((et(e)-15)/18))+5.1*$e(e,-142,17)+4.7*$e(e,-72,14)+5.9*$e(e,69,15)+6.3*$e(e,147,15)+4*$e(e,109,15)+3.9*$e(e,-110,14)}function Bt(e,t){let o=-t,r=et(o),n=ut(1,Ye(0,(r-16)/125)),c=e-Se(o),i=n-jt(4*Yt*n)/(4*Yt);return-(o<0?49:53)*i+.029*jt(.46*t)*eo(.31*e)+.009*jt(.62*e)-65e-5*(c*c-4)}function Vt(e,t){return Number.isFinite(e)&&Number.isFinite(t)&&-t>=tt&&-t<=ct&&et(e-Se(-t))<=qe(-t)+1e-7}var Wt=9,wt=117,qo=[16,36,40,60,64,84,88,108];function me(e){return-24+14*Je((e-16)/20)-13*Je((e-40)/20)+16*Je((e-64)/20)-12*Je((e-88)/20)}function Ee(e){return 1.72+1.55*$e(e,38,6)+2.25*$e(e,62,7)+2*$e(e,86,7)+6.5*Je((e-104)/8)}function ot(e,t){if(e<16)return Bt(-e,t)*(1-Je((e-13.5)/2.5))-.48*Je((e-13.5)/2.5);let o=0;for(let r=0;r<8;r+=2){let n=Ye(0,ut(20,e-qo[r])),c=ut(n,20-n);o+=(n+(c<1?(1-c)**2*.5*(n<10?1:-1):0)-.5)*.65}return-.48-o}function gt(e,t){let o=-e;if(o<=13.5||o>122)return Bt(e,t);let r=et(t-me(o))-Ee(o);if(r>=6)return Bt(e,t);let n=Je(1-(Ye(0,r-2)+Ye(0,o-119))/4);return ot(o,t)*n+Bt(e,t)*(1-n)}function Oo(e,t){return-e>=Wt&&-e<=wt&&et(t-me(-e))<=Ee(-e)+1e-7}function to(e,t){return Vt(e,t)||Oo(e,t)}function Ho(e,t,o){let r=Ye(1,Math.ceil(Jt(t,o)/.16));t/=r,o/=r;for(let n=0;n<r;n++){let c=-e.x-t,i=e.z+o;if(to(-c,i)){e.x=-c,e.z=i;continue}if(!Vt(e.x,e.z)){let x=Math.sign(i-me(c)),d=w=>me(w)+x*Ee(w),b=-e.x,T=(d(b+.05)-d(b-.05))*10,_=Ye(Wt,ut(wt,b+(-t+T*(i-d(b)))/(1+T*T)));e.x=-_,e.z=Ye(me(_)-Ee(_),ut(me(_)+Ee(_),i));continue}let u=ut(ct,Ye(tt,-e.z-o)),p=e.x+t,a=p-Se(u),l=Math.sign(a);if(et(a)>qe(u)){let x=-e.z,d=T=>Se(T)+l*qe(T),b=(d(x+.05)-d(x-.05))*10;u=ut(ct,Ye(tt,x+(b*(p-d(x))-o)/(1+b*b))),p=Se(u)+l*qe(u)}e.x=p,e.z=-u}}function bo(e,t,o,r){let n=Math.ceil(Jt(o,r)/.14);for(let c=1;c<=n;c++)if(!to(e+o*c/n,t+r*c/n))return(c-1)/n;return 1}var Mo={valid:to,move:Ho,sight:bo},At=[[-142,"남쪽 해식절벽",47,5],[-72,"성곽바위 고갯길",59,0],[-9,"분화구 전망대",77,-10],[0,"정상 일출마루",113,1],[69,"억새 능선",119,6],[147,"우뭇개 물가",135,4],[109,"우도 쪽 전망대",8,-3],[-110,"한라산 조망터",277,-1]].map(([e,t,o,r])=>({x:e===0?0:e===-9?3.95:Se(e)+(e===-72||e===69?qe(e)-3:e===-110?3-qe(e):0),z:-e,az:o,pitch:r,title:t}));for(let[e,t,o,r]of[[114,"성산 서쪽 들머리",77,17],[86,"돌담 쉼터",273,-6],[62,"성산리 전망 데크",256,-10],[38,"선바위 고개",119,18]])At.push({x:-e,z:me(e),title:t,az:o,pitch:r});function Qt(e,t){let o=[],r=Math.sign(e.z-t.z),n=(c,i)=>o.push({x:c,z:i});if(Math.abs(t.z-e.z)>1||bo(e.x,e.z,t.x-e.x,t.z-e.z)<1){Math.abs(e.x-Se(-e.z))>1.5&&n(Se(-e.z),e.z);for(let c=-e.z+r*1.5;r&&r*(c+t.z)<0;c+=r*1.5)n(Se(c),-c);Math.abs(t.x-Se(-t.z))>1.5&&n(Se(-t.z),t.z)}return n(t.x,t.z),o}var Ht={x:-Wt,z:me(Wt)};function $t(e,t){let o=[],r=-e.x,n=-t.x,c=Math.sign(n-r);et(e.z-me(r))>.1&&o.push({x:-r,z:me(r)});for(let i=r+c*1.5;c&&c*(n-i)>0;i+=c*1.5)o.push({x:-i,z:me(i)});return et(t.z-me(n))>.1&&o.push({x:-n,z:me(n)}),o.push({x:t.x,z:t.z}),o}function oo(e,t){if(Jt(t.x-e.x,t.z-e.z)<.1)return[t];let o=!Vt(e.x,e.z),r=!Vt(t.x,t.z);return o&&r?$t(e,t):o?$t(e,Ht).concat(Qt(Ht,t)):r?Qt(e,Ht).concat($t(Ht,t)):Qt(e,t)}var{sin:Oe,cos:_t,abs:So,min:pt,max:it,hypot:Co,atan2:jo}=Math,ro=-29.66,To=e=>e?{n:192,inside:34,outside:21}:{n:320,inside:54,outside:32};function no(e){let t=_t(e),o=Oe(e),r=z(.52,.97,-t),n=N(9*t,9*o),c=N(31*t,31*o),i=N(72*t,72*o),u=1/Co(t/75,o/58.3)+(1-r)*(2.3*n+1.2*c+.55*i),p=ze((e+.99)/.34)+ze((e-.13)/.37)+ze((e-1.43)/.27),a=13+11*p+5*N(5*t,5*o)+2.7*c+1.6*i+z(.2,.72,-t)*(17+12*o)+14*ze((e-2.34)/.25),l=pt(u+a,(82.6+1.1*n+.3*c)/it(.01,-t)),x=-14.6+2.15*Oe(5*e+.8)+2.5*n+1.65*c+i,d=ee(x,-2-4.4*z(0,10,So(o*u))-6.6*z(15,40,So(o*u)),r);return{u:t,v:o,west:r,rim:u,foot:l,lip:d,ribs:c,joint:i,worn:n,cape:p}}function Fo(e){let{u:t,v:o,foot:r}=no(jo(Oe(e),_t(e)));return[91+t*r,-11+o*r]}function Vo(e){let t=new xe,{n:o,inside:r,outside:n}=To(e),c=new Le(13086331),i=new Le(3490870);t.v(91,ro,-11,7829582,1);for(let p=0;p<o;p++){let a=fe*p/o,{u:l,v:x,west:d,rim:b,foot:T,lip:_,ribs:w,joint:P,worn:F,cape:v}=no(a>Math.PI?a-fe:a),A=N(5*l+3,5*x-2),g=1-.8*d;for(let s=1;s<=r+n+1;s++){let S=pt(1,s/r),B=it(0,(s-r)/n),D=S*b,I=91+l*D,H=-11+x*D,q=N(I*.13,H*.13),E=N(I*.58,H*.58),re=N(I*.047+8,H*.047),ne=z(.23,.78,S),Y=.56*re+.19*q+.8*(1-S)*A,he=N(12*l-x*Y,12*x+l*Y),ue=N(27*l+.65*he-1.3*x*Y,27*x+1.3*l*Y),j=ne*(.78*ze(3.7*he)+.47*ze(4.8*ue)),Ce=ne*(1.65*w+2.7*A+1.2*ue-4.9*j),be=S**(2.86+.39*F+.28*d),ie=1.32*re+.83*q+.31*E+g*Ce,ge=ro+it(.35*S,(_-ro)*be+Oe(Math.PI*S)*S*ie),we=1-z(.7,.98,S-.24*d+.14*w+.1*q-.19*j+.06*E+.076*A),De=D;if(B>0){ge=ee(_,-60,B);let We=Oe(.89*(ge+.16*b)+1.4*F)+.36*Oe(1.63*ge+4*x),Fe=N(39*l+.017*ge,39*x+.032*ge),Ne=Oe(Math.PI*pt(1,B)),f=(.092*P+.096*Fe+.036*We-.046*v-.063*ze(5*Fe))*Ne,M=.44*B+.34*z(0,.22,B)+.22*z(.73,1,B)+f;De=ee(b,T,Ft(ee(M,B**.68,d*.73))),we*=1-z(.015,.19+.23*d,B+.05*Fe)}let He=z(-54,-60,ge),Ge=N(6*l+ge*.19,6*x-ge*.21),Te=ce(3947065,10717555,.46+.23*w+.17*P+.37*Ge+.17*E);if(we>0){let We=N(.034*I+.018*H+.26*q,.112*H-.049*I+.62*re),Fe=z(-.37,.5,.7*We+.47*re+.21*q+.14*E+.39*S-.22-.68*j),Ne=z(.22,.69,.7*j-.47*re-.29*q+.2*E+.12*ne),f=ce(5790521,9933656,.52+.48*q+.32*We+.24*E);f.lerp(c,.88*Fe).lerp(i,.88*Ne),Te.lerp(f,we)}Te.multiplyScalar((.98+.19*E+.13*q-.23*j*we)*(1-.59*He)),t.v(91+De*l,ge,-11+De*x,Te,we)}}let u=r+n+1;for(let p=0;p<o;p++){let a=1+p*u,l=1+(p+1)%o*u;t.f.push(0,l,a);for(let x=1;x<u;x++)t.f.push(a+x-1,l+x-1,a+x,l+x-1,l+x,a+x)}return t}function Bo(e,t,o,r,n,c,i,u,p,a,l){let x=e.p.length/3,d=_t(p),b=Oe(p),T=t()-.5,_=t()-.5,w=.17+t()*.54,P=c-n,F=t()*fe,v=Array.from({length:l},(g,s)=>{let S=F+fe*(s+.34*t())/l,B=.78+.36*t();return[B*_t(S),B*Oe(S),t()]});for(let g=0;g<=a;g++){let s=g/a,S=Oe((n+P*s+.16*Co(o-91,r+11))*.89),B=1-.29*s-.29*s**6+.092*S+.053*Oe(g*2.3+F);for(let D=0;D<l;D++){let[I,H,q]=v[D],E=B*(.91+.16*t()-.19*ze(6*(q-.5))),re=i*(I*E+T*s),ne=u*(H*E+.24*_*s),Y=n+P*s*(1-(.049+.17*I*_+.102*q)*s**2),he=ce(3552569,11112311,w+.22*q+.12*s+.14*S,.49+.48*s+.17*t()),ue=e.v(o+re*d-ne*b,Y,r+re*b+ne*d,he,0),j=ue+(D===l-1?1-l:1);g&&e.f.push(ue-l,ue,j-l,j-l,ue,j)}}let A=e.v(o+i*T*d-u*.24*_*b,c,r+i*T*b+u*.24*_*d,ce(7168084,12230528,w),0);for(let g=0;g<l;g++){let s=x+g,S=x+(g+1)%l;e.f.push(A,S+a*l,s+a*l),g>0&&g<l-1&&e.f.push(x,s,S)}}function Wo(e){let t=new xe,o=Ve(18201),r=[[-2.39,-8],[-2.17,-9],[-1.95,-6],[-1.79,-11],[-1.48,-5],[-1.29,-8],[-1.06,-4],[-.91,-8],[-.72,-6],[-.55,-9],[-.39,.5],[-.26,-3],[-.08,-8],[.17,-5],[.34,.24],[.44,-4],[.68,-7],[.86,-5],[1.09,-9],[1.37,-8],[1.74,-9],[2.15,-8]];for(let[n,[c,i]]of r.entries()){let u=.06+.056*o();for(let p=0;p<4+n%2;p++){let a=c+(p%2?1:-1)*Math.ceil(p/2)*u*(.38+.3*o()),{u:l,v:x,rim:d,lip:b}=no(a),T=d+(o()-.63)*3.6,_=p?1.3+o()*2.6:3.5+o()*1.9,w=p?ee(pt(i-3,b),i,.17+.65*o()):i;Bo(t,Ve(1037+n*11+p),91+T*l,-11+T*x,pt(w-4,b-5)-2,w,_,_*(.56+.56*o()),a+.42*o(),e?4:7,e?7:10)}}return t}function Ko(e,t,o){let r=Ve(27182),n=new xe,{n:c,inside:i,outside:u}=To(o),p=2*(i+u)+1;function a(x,d){let b=3*(x*p+2*d-1+(r()<.5?0:1)),T=e.f[b],_=e.f[b+1],w=e.f[b+2],P=r(),F=r()*(1-P),v=(A,g,s)=>A[g*T+s]*(1-P-F)+A[g*_+s]*P+A[g*w+s]*F;return[v(e.p,3,0),v(e.p,3,1),v(e.p,3,2),v(e.data,1,0)]}for(let x=0;x<(o?285:688);x++){let d=i-1+(x%3===0?Math.floor(r()*u):-Math.floor(r()*.23*i)),[b,T,_,w]=a(Math.floor(c*r()),d);if(b<10)continue;let P=(.25+1.32*r()**2)*(1-.64*w);Bo(t,r,b,_,T-1.2*P,T+P*(.35+r()),P,.93*P,r()*fe,1,5)}let l=o?6965:17530;for(let x=0;x<(o?1800:4500)&&n.f.length<3*l;x++){let d=Math.floor(c*(x%3?.5+(r()-.5)*.19:r())),b=Math.floor(i*(1-(x%3?.45:.8)*r())),[T,_,w,P]=a(d,b);if(P<.54)continue;let F=N(.115*T,.23*w-.1*T);if(F<-.49)continue;let v=(.18+.37*r())*(1+.45*F),A=ce(9011273,14929823,.39+.52*F+.39*r());for(let g=0;g<5;g++){let s=r()*fe,S=v*_t(s),B=v*Oe(s),D=.055+r()*.061,I=n.v(T+.28*S-D*B,_-.1,w+.28*B+D*S,5260579);n.v(T+.28*S+D*B,_-.1,w+.28*B-D*S,5853481),n.v(T+.72*S+.43*v,_+v*(.49+.51*r()),w+.72*B+.16*v,A),n.f.push(I,I+1,I+2)}}return n}function Xo(e,t){let o=t?256:512,r=o/216,n=new Uint8Array(o*o);for(let{p:u,f:p}of e)for(let a=0;a<p.length;a+=3){let l=p[a]*3,x=p[a+1]*3,d=p[a+2]*3,b=u[l]*r-.5,T=(u[l+2]+119)*r-.5,_=(u[x]-u[l])*r,w=(u[x+2]-u[l+2])*r,P=(u[d]-u[l])*r,F=(u[d+2]-u[l+2])*r,v=_*F-w*P;if(v>=-1e-7)continue;let A=pt(o-1,b+it(0,_,P)),g=pt(o-1,T+it(0,w,F));for(let s=it(0,Math.ceil(T+pt(0,w,F)));s<=g;s++)for(let S=it(0,Math.ceil(b+pt(0,_,P)));S<=A;S++){let B=((S-b)*F-(s-T)*P)/v,D=((s-T)*_-(S-b)*w)/v;if(B<0||D<0||B+D>1)continue;let I=u[l+1]+B*(u[x+1]-u[l+1])+D*(u[d+1]-u[l+1]);n[S+o*s]=it(n[S+o*s],Math.round((I+62)*4))}}let c=Array.from({length:8},(u,p)=>{let a=r*_t(p*fe/8),l=r*Oe(p*fe/8),x=d=>Math.round(d*a)+o*Math.round(d*l);return[x(1.65),x(6.5)]});for(let{p:u,c:p}of e)for(let a=0;a<u.length;a+=3){let l=Math.floor(u[a]*r)+o*Math.floor((u[a+2]+119)*r),x=u[a+1]+62.22,d=0;for(let b=0;b<8;b++){let T=c[b],_=(n[l+T[0]]||0)*.25-x,w=(n[l+T[1]]||0)*.25-x;d+=Ft(it(_*.62,w*.13))}p[a]*=1-.099*d,p[a+1]*=1-.09*d,p[a+2]*=1-.074*d}let i=new St(n,o,o,qt);return i.minFilter=i.magFilter=Ct,i.needsUpdate=!0,i}function Zo(e,t,o){let r=Qe(new Pe({vertexColors:!0}),"seongsan-beds-"+o,{field:!0,uniforms:{coneHeights:{value:e},coneSun:{value:t}},declarations:`uniform sampler2D coneHeights;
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
    `});r.coneHeights=e;let n=r.onBeforeCompile;return r.onBeforeCompile=c=>{n(c),c.fragmentShader=c.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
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
          rimLight*rimLight*(1.-vShelter)*smoothstep(-.02,.07,coneSun.y);`)},r}function Ao({root:e,low:t,light:o}){let r=Vo(t),n=Wo(t),c=Ko(r,n,t),i=new ft().copy(o?.sun??new ft(.89,.1,.46)),u=Zo(Xo([r,n],t),i,t);return r.mesh(e,"성산일출봉 · 분화구와 삼면 해식애",u,!0),n.mesh(e,"성산일출봉 · 아흔아홉 봉우리와 낙석",u,!0),c.mesh(e,"성산일출봉 · 억새 군락",new Pe({vertexColors:!0,side:Ze})).receiveShadow=!0,({sun:p=o?.sun}={})=>{p&&i.copy(p)}}var{abs:dt,sin:_e,cos:ht,max:lt,min:Ae,hypot:vt}=Math,Ie=-60;function Qo(e){return Qe(new Pe({vertexColors:!0}),"seongsan-batdam-3",{field:!0,uniforms:{lanes:{value:e}},declarations:"uniform sampler2D lanes;",surface:`
      vec2 land = vStoneP.xz;
      // Bent catchments, subdivided along each farmer's own bearing. The
      // two nearest seeds define the stone bank, not a repeated tile edge.
      vec2 bend = vec2(grit(land*.006),grit(land.yx*.008));
      vec2 q = (land+29.*bend)/vec2(71.,49.);
      float aa = max(.003,length(fwidth(q))*.45);
      float first = 8., second = 8.;
      vec2 site = vec2(0.), delta = vec2(0.);
      for(int i=-1;i<=1;i++) for(int j=-1;j<=1;j++) {
        vec2 cell = floor(q)+vec2(float(i),float(j));
        vec2 p = q-cell-.14-.72*vec2(mottledHash(cell),mottledHash(cell+7.));
        float d = dot(p,p);
        if(d<first){second=first; first=d; delta=p; site=cell;}
        else second=min(second,d);
      }
      float edge = .5*(sqrt(second)-sqrt(first));
      float bearing = mottledHash(site+21.);
      vec2 along = normalize(vec2(1.,1.7*bearing-.85));
      if(bearing>.62) along=vec2(-along.y,along.x);
      float strip = dot(delta,along)*mix(1.3,3.7,mottledHash(site+15.))+.47;
      float crop = mottledHash(site+vec2(floor(strip)*9.,3.));
      float split = .5-abs(fract(strip)-.5);
      float bank = 1.-smoothstep(.0,.034+aa,min(edge,split*.39));
      float lane = (1.-smoothstep(.012,.038+aa,edge))*smoothstep(.13,.34,bearing);
      vec3 plot = mix(vec3(.4,.78,.72),vec3(1.26,1.38,.67),smoothstep(.06,.56,crop));
      plot = mix(plot,vec3(1.96,1.13,.75),smoothstep(.57,.96,crop));
      plot *= 1.+.115*sin(120.*dot(delta,along))*(1.-smoothstep(.004,.026,aa));
      plot = mix(plot*(1.-.76*bank),vec3(2.22,1.91,1.64),lane);
      float cultivated = vField<0. ? -vField : vField;
      diffuseColor.rgb *= mix(vec3(1.),plot,(1.-smoothstep(.035,.28,aa))*cultivated);
      diffuseColor.rgb *= 1.+.46*grit(land*.23)+.25*bend.x;
      vec2 yard = texture2D(lanes,(land+vec2(408.,448.))/vec2(300.,600.)).rg;
      if(vField<0.) diffuseColor.rgb = mix(diffuseColor.rgb*(1.-.74*yard.g),
        vec3(.34,.276,.191)*(1.+.21*bend.y),yard.r);
    `})}function $o(e,t){let o=new xe,r=new xe,n=new Le(8816787),c=[-5400,0,-4100,33,-2720,44,-1980,65,-1230,81,-460,101,180,122,580,148,880,169,1e3,187,1100,192,1160,187,1230,189,1420,156,1750,132,2300,99,3410,72,4100,32,4900,0];o.patch(t?108:168,t?6:10,(p,a)=>{let l=2*p-1,x=1120+5250*l*(.46+.54*dt(l)),d=N(x*.006+a*2,4*a),b=N(x*.021+a*3,3*a),T=-3950+1940*a+96*d,_=mt(x,c)+6*d+3*b+2*N(x*.053,6),w=ee(_,-67,a**.81)+_e(a*Math.PI)*(18*d+10*b)-104*z(.87,1,dt(l)),P=ce(5396842,7960708,.38+.22*b+.31*d);P.lerp(new Le(13288637),.76*z(118,187,w+16*b+10*d)),o.v(T,w,x,P)},!0);let i=t?108:168;for(let p=0;p<=i;p++){let a=o.v(o.p[p*3]-470,-69,o.p[3*p+2],5527401);p&&o.f.push(p-1,a-1,a,p-1,a,p)}o.patch(t?68:108,3,(p,a)=>{let l=ee(-3450,3790,p),x=N(l*.004,5+a),d=77+24*x+10*N(l*.018,7)-23*ze((l-914)/490),b=-2780+895*a+186*x,T=Ie-13+d*(1-a**1.4)*z(0,.15,Ae(p,1-p));o.v(b,T,l,ce(5397352,9539738,.2+.24*x+.55*a))},!0);for(let[p,a,l,x,d,b]of[[-1640,-3110,640,711,89,1],[-2210,-2410,740,490,103,3],[-1110,-1730,319,421,56,1],[-1520,-1260,383,430,77,5],[-1260,-1e3,284,283,54,4],[-2410,-975,520,745,104,2],[-2100,-423,420,412,82,0],[-1390,-317,272,312,49,2],[-2730,98,534,640,97,4],[-1740,341,377,356,60,3],[-1160,594,250,224,43,1],[-2120,1120,416,545,77,1],[-1510,1380,351,305,68,4],[-1120,1850,269,413,52,5],[-2220,2460,712,544,91,2],[-1640,3080,480,580,83,1],[-1160,3600,320,432,59,4]]){let T=z(1200,3300,vt(p,a)),_=T>.35;r.patch(t?_?12:14:_?18:25,t?_?3:4:_?5:6,(w,P)=>{let F=fe*w,v=_e(F),A=ht(F),g=N(7*A+P,7*v-P),s=P*(1+.09*_e(3*F+p)+.052*g),S=ze((1-ht(F-b))*4),B=1-z(.2,1,P)-.19*ze(P*5)-.26*S*ze((P-.37)*3),D=(d+12)*B*(1+P*(.16*v+.13*g)),I=ce(3161916,8290395,.36+.35*g+.23*v+.18*P);I.lerp(n,.56*T+.28*z(.42,1,P)),r.v(p+l*s*A,Ie-9+D,a+x*s*v,I)},!0)}let u=new Pe({vertexColors:!0});o.mesh(e,"한라산 · 백록담 동릉",u),r.mesh(e,"제주 동부 · 오름군",u)}function _o({root:e,low:t}){$o(e,t);let o=Ve(385048),r=t?256:512,n=r/300,c=new Uint8Array(r*r*4),i=new St(c,r,r*2,vo);i.magFilter=Ct,i.minFilter=ho,i.generateMipmaps=!0,i.needsUpdate=!0;let u=Qo(i);function p(f,M,h,y,L,C,G=1){let m=h-f,k=y-M,W=m*m+k*k||1,K=Ae(r,Math.ceil((408+lt(f,h)+L)*n)),X=Ae(2*r,Math.ceil((448+lt(M,y)+L)*n));for(let O=lt(0,Math.floor((448+Ae(M,y)-L)*n));O<X;O++)for(let te=lt(0,Math.floor((408+Ae(f,h)-L)*n));te<K;te++){let V=(te+.5)/n-408-f,R=(O+.5)/n-448-M,J=lt(0,Ae(1,(m*V+k*R)/W)),Z=2*(O*r+te)+C,se=(V-J*m)**2+(R-J*k)**2;c[Z]=lt(c[Z],255*G*z(L*L,.2*L*L,se))}}let a=new xe,l=new xe,x=new xe,d=new xe,b=new Le(4209978),T=new Le(10589564),_=[-4520,-3110,-3220,-1710,-2090,-1230,-1530,-1090,-1190,-743,-880,-636,-645,-467,-522,-555,-400,-492,-306,-581,-129,-626,83,-604,236,-498,314,-405,405,-448,563,-525,744,-496,873,-307,947,-224,1040,-362,1114,-413,1310,-628,1530,-519,1820,-794,2260,-988,2980,-1338,4340,-2850];a.patch(t?14:26,t?68:116,(f,M)=>{let h=2*M-1,y=4400*h*(.16+.84*h*h),L=mt(y,_)+23*N(.009*y,8)+12*N(.051*y,3),C=1-f,G=74*C+2770*C**3,m=L-G,k=N(m*.009,y*.01),W=N(m*.0021,y*.0028),K=5+G*.021+z(0,480,G)*(13*W+4*k),X=ee(-5,K,z(0,20,G))-95*z(.76,1,C)-86*z(3550,4360,dt(y)),O=ce(7564360,3557694,.49+.41*k+.19*W);O.lerp(y>120&&y<780?T:b,1-z(6,24,G)),a.v(m,Ie+X,y,O,z(7,29,G)*z(1140,112,G))}),a.patch(t?6:8,t?18:32,(f,M)=>{let h=36+350*M,y=-284-211*M+16*_e(6*M)+(f-.5)*(56+29*ht(7*M)+68*M*M),L=ee(-5,3.5+.51*_e(M*11),z(0,.26,Ae(f,1-f)));a.v(y,Ie+L,h,ce(4473664,8552549,.38+.4*N(h*.05,f*6)),.23)});let w=[-442,-330,-403,-368,-321,-355,-284,-397,-218,-362,-127,-386,-48,-348,29,-362,104,-309,132,-275,149,-251],P=[-442,-323,-415,-288,-362,-267,-339,-222,-296,-237,-228,-202,-187,-224,-115,-171,-74,-151,-29,-126,16,-127,54,-156,88,-158,118,-212,149,-243];function F(f){return[mt(f,w)+6*N(f*.066,1),Ae(-125,mt(f,P)+5*N(f*.08,6))]}function v(f,M){let[h,y]=F(M),L=Ae(f-h,y-f),C=4.2+1.06*N(.027*f,.021*M)+.51*_e(.061*M+.016*f);return Ie+ee(-3,C,z(0,11,L))}a.patch(t?16:26,t?62:105,(f,M)=>{let h=ee(-442,149,M),[y,L]=F(h),C=ee(y,L,f-.065*_e(fe*f)),G=v(C,h),m=.5+.39*N(.052*C,.049*h),k=ce(4344377,9667425,m).lerp(b,z(-55,-60,G));a.v(C,G,h,k,-.01-.81*z(-59,-55,G)*z(-.38,.43,N(C*.026,h*.018)))}),a.mesh(e,"성산리 · 광치기 · 신양만",u);let A=[-2050,-111,-1910,-295,-1720,-362,-1560,-324,-1400,-364,-1250,-252,-1130,-200,-1060,-45,-1010,74,-990,154],g=[-2050,-91,-1910,22,-1740,195,-1550,213,-1440,329,-1350,303,-1220,344,-1140,303,-1070,311,-1010,219,-990,165];l.patch(t?18:28,t?32:50,(f,M)=>{let h=-990-1060*(1-M)**1.52,y=mt(h,A),L=mt(h,g),C=ee(y,L,f)+Ae(10,(L-y)*.05)*N(h*.035,f*6),G=Ae(f*(L-y),(1-f)*(L-y),h+2050,-990-h),m=vt((C-207)/209,(h+1084)/169),k=z(-1130,-1040,h),W=N(.025*C,.021*h),K=1-z(.16,1.11,m),X=7+5*N(.007*C,.006*h)+2*W+K*(37+4*W+9*k),O=k*K,te=ee(44,X,z(.15,.32,m))+O*(3*W+1.8*_e(.19*C)),V=ce(5792067,10127450,.54+.31*W+.14*K),R=z(0,22-10*O,G),J=ce(3682874,9465430,.42+.32*W+.22*_e(C*.13));V.lerp(J,O*(1-z(14,44,G))).lerp(b,1-z(1,12,G)),l.v(C,Ie+ee(-5,te,R),h,V,(1-K)*z(7,32,G))}),l.mesh(e,"우도 · 쇠머리오름",u);function s(f,M,...h){let y=f.p.length/3;for(let L of h)f.v(...L,M);f.f.push(y,y+1,y+2),h.length===4&&f.f.push(y,y+2,y+3)}let S=[4347241,4739154,3233137,7500139,4682350,6848659,10769722,9140582,4147281,5464923,3370128,8931124];function B(f,M,h,y,L,C,G,m,k,W,K,X){let O=ht(L),te=_e(L),{door:V,style:R,cross:J,detail:Z}=X||{},se=(Q,U,oe)=>[M+O*Q-te*U,oe,y+te*Q+O*U],Re=(Q,U=0,oe=U)=>[se(-C-U,-G-oe,Q),se(C+U,-G-oe,Q),se(C+U,G+U,Q),se(-C-U,G+U,Q)],nt=Re(h+m),st=Re(h-1.35),Be=Z?ce(k,3155491,.54):k;for(let Q=0;Q<4;Q++){let U=(Q+1)%4;if(s(f,W,st[Q],nt[Q],nt[U],st[U]),f===x){let oe=f.c.length;for(let ve=1;ve<=3;ve++)f.c[oe-ve]*=.22,f.c[oe-9-ve]*=.22}}if(X){let Q=function(ve,$,ae,ye,pe,xt,Ke){let de=(ke,je,bt)=>{let Xe=(ve%2?C:G)+bt;return ve===0?se(ke,-Xe,h+je):ve===1?se(Xe,ke,h+je):ve===2?se(-ke,Xe,h+je):se(-Xe,-ke,h+je)},Rt=(ke,je,bt,Xe,Mt,kt)=>s(f,kt,de(ke,bt,Mt),de(ke,Xe,Mt),de(je,Xe,Mt),de(je,bt,Mt));if(Rt($-pe,$+pe,ae,ye,.055,xt),!Ke||t&&ae>.25)return;let yt=ae<.25?.57:.24;s(f,11967864,de($-pe-.09,ae,0),de($+pe+.09,ae,0),de($+pe+.09,ae,yt),de($-pe-.09,ae,yt)),Rt($-pe-.09,$+pe+.09,ae-.13,ae,yt,Be),t||(s(f,Be,de($-pe,ae,.19),de($-pe,ye,.19),de($-pe,ye,.055),de($-pe,ae,.055)),s(f,Be,de($+pe,ae,.055),de($+pe,ye,.055),de($+pe,ye,.19),de($+pe,ae,.19)),pe>.7&&Rt($-.055,$+.055,ae,ye,.13,12758669))},U=m>4?m*.49:m,oe=R===2?4413796:2702144;if(Q(0,V,Z?.13:-.21,Ae(2.18,U*.87),.52,R===1?7420965:3747368,Z),!Z&&!t&&M>-285&&Q(2,0,U*.35,U*.78,C*.49,oe,!1),Z){let ve=V>0?-.44*C:.44*C;Q(0,ve,U*.32,U*.79,C*.33,oe,!0);for(let $ of[1,2,3]){let ae=[0,O,-te,-O][$],ye=$===2?C:G;if(ae<-.12)continue;let pe=ye>2.55&&R!==1?2:1;for(let xt=0;xt<pe;xt++)Q($,(xt-.5*(pe-1))*.84*ye,U*(R===3?.46:.31),U*.77,ye*(pe===2?.29:.53),oe,Z===2&&!t);m>4&&Q($,0,U*1.29,U*1.76,ye*.68,oe,!0)}if(m>4&&Q(0,0,U*1.28,U*1.76,C*.66,oe,!0),Z===2&&R!==2&&(!t||R===1)){let $=(ae,ye)=>se(V+ae,-G-ye,h+Ae(2.18,U*.87)+.24-.17*ye);s(f,k,$(-1,1.11),$(-1,0),$(1,0),$(1,1.11));for(let ae of[-.91,.91])f.pole(se(V+ae,-G-.97,h-.4),$(ae,.97),.076,.065,Be,3)}}}let Ue=Z?.23+.082*R:0,at=Ue+(Z&&R===2?.59:0),le=Z?Re(h+m+.16,Ue,at):nt;if(Z){let Q=Re(h+m-.06,Ue,at);for(let U=0;U<4;U++){let oe=(U+1)%4;s(f,Be,Q[U],le[U],le[oe],Q[oe])}}if(!K)s(f,k,le[0],le[3],le[2],le[1]);else{J&&le.push(le.shift());let Q=h+m+K,U=R===1,oe=pe=>J?se(0,pe,Q):se(pe,0,Q),ve=J?G:C,$=U?ve+Ue:ve*(R===2?.28:.64),ae=oe(-$),ye=oe($);s(f,k,le[0],ae,ye,le[1]),s(f,k,le[2],ye,ae,le[3]),s(f,U?W:k,le[1],ye,le[2]),s(f,U?W:k,le[3],ae,le[0])}if(X){let[Q,,U]=se(V,-G,h);return[Q,U]}}let D=[[3.6,-321,-416,-304,-356,-310,-300,-278,-245,-285,-186,-255,-125,-261,-63,-237,-12,-254,39,-283,80,-267,122],[2.7,-304,-356,-265,-324,-251,-272,-278,-245,-244,-210,-255,-125],[2.2,-310,-300,-353,-274,-341,-209,-285,-186,-325,-123,-309,-85,-261,-63],[2.7,-255,-125,-211,-106,-188,-67,-196,-33,-167,4,-184,48,-233,80,-283,80],[3.1,-140,-19,-161,-24,-196,-33,-237,-12,-282,-25,-327,-7,-312,44,-283,80],[2.2,-261,-63,-222,-81,-188,-67,-164,-48,-161,-24,-167,4,-210,21,-237,-12],[2.3,-254,39,-210,21,-184,48,-197,86,-233,80,-267,122],[1.8,-325,-123,-297,-54,-282,-25,-254,39,-312,44],[1.7,-211,-106,-222,-81,-196,-33,-210,21,-233,80]],I=[],H=[],q=[],E=[],re=[];for(let[f,...M]of D)for(let h=2;h<M.length;h+=2){let y=M[h-2],L=M[h-1],C=M[h],G=M[h+1],m=vt(C-y,G-L),k=(C-y)/m,W=(G-L)/m;I.push({x:y,z:L,c:k,s:W,len:m,r:f}),y!==-140&&(p(y,L,C,G,f+1.1,1,.93),p(y,L,C,G,f,0,f>3?.76:1))}function ne(f,M,h){let[y,L]=F(M);if(f<y+13+h||f>L-13-h||M>122||M<-392)return!1;for(let C of I){let G=f-C.x,m=M-C.z,k=lt(0,Ae(C.len,C.c*G+C.s*m));if((G-k*C.c)**2+(m-k*C.s)**2<(h+C.r*.84)**2)return!1}for(let C of H)if((C.x-f)**2+(C.z-M)**2<(h+C.r+.55)**2)return!1;return H.push({x:f,z:M,r:h}),!0}function Y(f,M,h){re.push([...f,...M],[...M,...h]),p(...f,...M,1.36,0,.9),p(...M,...h,1.22,0,.91)}let he=Ve(2105),ue=Ve(4147);for(let{x:f,z:M,c:h,s:y,len:L,r:C}of I)for(let G of[-1,1]){let m=(X,O)=>[f+h*X-G*y*O,M+y*X+G*h*O],k=4+o()*6,W=-1,K=S[Math.floor(o()*S.length)];for(;k<L-3;){let X=M<-235&&o()<.43,O=o()<.28,te=(X?5:2.35)+o()*2.25,V=1.63+o()*1.16,R=vt(te,V),J=C+R+1+o()*3,[Z,se]=m(k,J),Re=k;if(k+=R*2+1.2+o()*3.1,o()<.22){ne(Z,se,3)&&q.push([Z,se,h,y]),k+=o()*10;continue}if(!ne(Z,se,R))continue;let nt=v(Z,se),st=Z>-236&&dt(se)<121,Be=Math.atan2(y,h)+(G<0?Math.PI:0)+.31*(o()-.5),Ue=!X&&o()<.32,at=Ue&&o()<.49,le=(at?4.65:X?3.05:1.85)+o()*1.24,Q=Ue?ce(5536114,12627601,o()):o()<.36?K:S[Math.floor(o()*S.length)],U=ce(6642768,14207406,.18+.81*o()),oe=Ue?0:.52+V*o()*.48,ve=he()<(st?.93:.55)||at||X,[$,ae]=m(Re+1,J+R+3.4),ye=!Ue&&Re%3<1.35&&ne($,ae,2.92),pe=Math.floor(ue()*4),xt=ue()<.5?-1:1,Ke=pe===W?(pe+1)%4:pe;W=Ke;let de=C+.76+ue()*.76,Rt=(ue()-.5)*1.8;if(t&&!ve)continue;let yt=st?Z>-200&&dt(se)<79?2:t?0:1:0,ke=(O?V:te)*(Ke===3?.8:1),je=(O?te:V)*(Ke===1?.72:1),bt=xt*Ae(ke-.83,ke*.44),Xe=le+(Ke===3&&!at?.69:0),Mt=Ke===0?U:U.lerp(new Le([0,12354902,8164746,14796952][Ke]),.44),kt=ht(Be)*ke,po=_e(Be)*ke;p(Z-kt,se-po,Z+kt,se+po,je+1.54,1);let Xt=B(x,Z,nt,se,Be,ke,je,Xe,Q,Mt,oe*(Ke===1?1.32:1),{door:bt,style:Ke,cross:O,detail:yt});at&&B(x,Z+.38,nt+Xe,se-.44,Be,ke*.47,je*.52,1.08,9800567,U,0),ye&&(B(x,$,v($,ae),ae,Be+1.54,2.44,1.45,1.85,K,9732716,.54),p($,ae,$,ae,4,1));let Eo=(Xt[0]-f)*h+(Xt[1]-M)*y,Pt=lt(Re-R+1.65,Ae(Re+R-1.65,Eo+Rt));if(Y(m(Pt,0),m(Pt,de),Xt),st||!t&&Re%4<1)for(let zt of[-1,1]){let Et=Re+zt*(R-.12),lo=m(Et,de);if(dt(Pt-Et)>1.85&&E.push([...lo,...m(Pt+zt*1.35,de)]),yt&&zt===-G*xt){let xo=ee(de,J+je,[.5,.93,.74,.38][Ke]);E.push([...lo,...m(Et,xo)]),xo-de>3.2&&q.push([...m(Et-zt*.88,de+1.94),-y,h,.72])}}}}p(-161,-24,-149,-21,4.1,1),p(-161,-24,-149,-21,3.1,0,.76),p(-149,-21,-144,-18,2.28,0,.84);let j=B(x,-143.5,v(-143.5,-8.7),-8.7,.08,3.72,2.14,2.65,4415337,12753264,1.23,{door:-1.18,style:1,detail:2});p(-147,-9,-140,-9,3.55,1),Y([-144,-18],[-143.7,-15],j),p(-146,-13,-141,-13,1.72,0,.53);for(let f of[[-145.2,-15,-149,-15,-151,-7,-153,7,-146,16],[-142.1,-15,-138,-14,-138,-5],[-151,-29,-158,-32,-159,-44],[-160,14,-166,27,-166,39],[-179,-78,-193,-91,-197,-106],[-317,-36,-335,-47,-328,-71],[-281,7,-297,22,-303,34],[-268,-100,-285,-114,-304,-120],[-239,-161,-247,-181,-230,-194]])for(let M=2;M<f.length;M+=2)E.push(f.slice(M-2,M+2));function Ce(f,M,h,y,L,C){let G=h-f,m=y-M,k=lt(0,Ae(1,((L-f)*G+(C-M)*m)/(G*G+m*m||1)));return vt(L-f-k*G,C-M-k*m)}function be(f,M,h){return!re.some(y=>Ce(...y,f,M)<h+1.02)&&!I.some(y=>Ce(y.x,y.z,y.x+y.c*y.len,y.z+y.s*y.len,f,M)<y.r*.83+h)}for(let[f,M,h,y]of E){let L=vt(h-f,y-M),C=(M-y)/L,G=(h-f)/L,m=Math.ceil(L/(t?5:f>-190?2.05:4)),k=!1;for(let W=0;W<=m;W++){let K=ee(f,h,W/m),X=ee(M,y,W/m),O=v(K,X);if(!be(K,X,.18)){k=!1;continue}let te=.92+.33*N(f,M)+.19*N(K*2,X),V=.11*_e(K+X),R=x.v(K+C*(V-.56),O-.63,X+G*(V-.56),2369063);x.v(K+C*V,O+te,X+G*V,ce(4079676,8879717,.5+N(K,X))),x.v(K+C*(V+.56),O-.63,X+G*(V+.56),2565666),k&&(p(K-(h-f)/m,X-(y-M)/m,K,X,1.27,1),x.f.push(R-3,R-2,R,R,R-2,R+1,R-2,R-1,R+1,R+1,R-1,R+2)),k=!0}}let ie=new Pe({vertexColors:!0});function ge(f,M){let h=[],y=[],L,C;for(let m=0;m<f.length;m+=2){let k=f[m],W=f[m+1],K=(f[m+2]??k)-k,X=(f[m+3]??W)-W,O=vt(K,X),te=O?-X/O:L,V=O?K/O:C;m||(L=te,C=V);let R=M/(1+L*te+C*V);for(let J of[-1,1]){let Z=k+J*R*(L+te),se=W+J*R*(C+V);h.push([Z,Ie+1.21,se]),y.push([Z,Ie-1,se])}L=te,C=V,m&&(s(d,10130309,h[m-2],h[m-1],h[m+1],h[m]),s(d,5855060,y[m-2],h[m-2],h[m],y[m]),s(d,5855060,y[m+1],h[m+1],h[m-1],y[m-1]))}let G=h.length-1;s(d,5855060,y[G-1],h[G-1],h[G],y[G])}ge([-311,-404,-291,-478,-208,-524,-165,-509],2.1),ge([-256,-327,-196,-379,-193,-436,-157,-463],1.8),ge([-303,-389,-245,-434],3.3),ge([-339,-367,-388,-414,-435,-413],1.9);function we(f,M,h,y,L){let C=(G,m,k,W,K)=>d.pole([f,M+G*y,h],[f,M+m*y,h],k*y,W*y,K,8,!0);C(-.13,.7,.18,.115,L),C(.69,.76,.16,.16,L),C(.76,.91,.085,.085,4474704),C(.91,1,.12,.018,L)}we(-165,Ie+1.21,-509,5.3,11552566),we(-157,Ie+1.21,-463,4.7,14143932),we(207,Ie+44,-1084,7.3,14604488),B(d,198,Ie+43,-1089,.24,4,2.6,3.7,9656128,14076853,.92);function De(f,M,h,y,L){let C=ht(h)*y,G=_e(h)*y,m=(R,J,Z)=>[f+C*R-G*J,Ie+y*Z,M+G*R+C*J],k=[m(-5,-1.47,1),m(2.5,-1.61,1.07),m(5.9,0,1.66),m(2.5,1.61,1.07),m(-5,1.47,1)],W=[m(-4.6,-1,-.65),m(2,-1.1,-.65),m(4.4,0,-.65),m(2,1.1,-.65),m(-4.6,1,-.65)];for(let R=0;R<5;R++){let J=(R+1)%5;s(d,L,W[R],k[R],k[J],W[J])}s(d,13616545,k[0],k[4],k[3],k[1]),s(d,15063230,k[1],k[3],k[2]);let K=(R,J,Z)=>[m(.54-J,-Z,R),m(.54+J,-Z,R),m(.54+J,Z,R),m(.54-J,Z,R)],X=K(.94,1.78,1.15),O=K(1.98,1.56,1.04),te=K(2.75,1.49,1);for(let R=0;R<4;R++){let J=(R+1)%4;s(d,16050642,X[R],O[R],O[J],X[J]),s(d,2505545,O[R],te[R],te[J],O[J])}let V=K(2.75,1.8,1.24);s(d,15657173,V[0],V[3],V[2],V[1]),d.pole(m(-.45,0,2.7),m(-.45,0,5.7),.15*y,.1*y,14669759,4),t||d.pole(m(-1.72,0,1),m(-4.9,0,3.94),.12*y,.09*y,11962186,4)}let He=[[-236,-431,.83,1.13],[-247,-423,.68,.96],[-255,-416,.78,.98],[-271,-425,-2.1,1.13],[-237,-360,-2.37,.87],[-220,-376,-2.2,1],[-205,-414,3.06,1.22],[-208,-429,-.23,.94],[-178,-490,.34,1.26],[-134,-367,1.12,1.07],[-99,-224,-.25,.88],[-244,189,.57,.95],[-122,282,-.95,1.12]];for(let[f,M]of He.entries())t&&(f===1||f===4||f===7)||De(...M,[1987422,3364217,9781296,3503754,4612954][f%5]);d.mesh(e,"성산항 · 방파제와 어선 · 우도등대",ie);let Ge=new xe;for(let[f,M,h,y,L]of[[-163,-293,16,8,3],[-146,-301,6,5,1.7],[-238,-577,13,21,4],[-265,-602,6,11,2],[-410,66,21,11,2.3],[-335,231,18,8,2],[-182,206,12,19,3.6],[-188,233,6,9,1.9],[-268,806,34,28,6],[-303,-1187,30,16,3.6]])Ge.patch(t?11:17,3,(C,G)=>{let m=C*fe,k=ht(m),W=_e(m),K=N(4*k,4*W+f),X=G*(1+.2*K+.12*_e(m*3));Ge.v(f+h*X*k,Ie+ee(L,-2,G**1.6)+L*G*.46*K,M+y*X*W,ce(3684408,7827546,.31+.35*K+.24*(1-G)))},!0);Ge.mesh(e,"여 · 현무암초",ie);for(let[f,M,h,y,L]of[...q,[-149,-7,0,1],[-155,20,.3,1],[-166,-62,.6,1],[-189,-85,1,.5],[-321,-47,1,.3],[-286,13,-1,1],[-302,-107,1,.2]]){let C=f>-213&&dt(M)<108,G=L||1.9+o()*1.53,m=L?1:C?t?2:4:t?1:2,k=ce(3232834,9671492,o());for(let W=0;W<m;W++){let K=(W-(m-1)*.5)*G*.62,X=(o()-.5)*G*.8,O=f+h*K-y*X,te=M+y*K+h*X,V=G*(W===0?.95:.51+.37*o()),R=V*(.64+.58*o());if(!be(O,te,V*.79))continue;let J=v(O,te),Z=L?5:C?t?6:8:5,se=o()*fe,Re=C&&!L,nt=Re&&O>-190&&dt(te)<72&&(!t||!W),st=x.p.length/3,Be=nt?3:Re?2:1,Ue=k.clone().multiplyScalar(.68+.48*o());p(O,te,O,te,V+1.15,1);for(let le=0;le<Z;le++){let Q=se+fe*le/Z,U=V*(.87+.24*o()),oe=U*ht(Q),ve=U*_e(Q)*.88;x.v(O+oe,J-.42,te+ve,1518884),Re&&x.v(O+oe*.84-.19*V,J+R*(.45+.32*o()),te+ve*.79,ce(2376245,Ue,.44+.42*o())),nt&&x.v(O+oe*.51-.26*V,J+R*(.84+.09*_e(3*Q)),te+ve*.46+.11*V,Ue)}let at=x.v(O-V*.29,J+R,te+.16*V,Ue);for(let le=0;le<Z;le++){let Q=st+le*Be,U=st+(le+1)%Z*Be;for(let oe=0;oe<Be-1;oe++)x.f.push(Q+oe,Q+oe+1,U+oe,U+oe,Q+oe+1,U+oe+1);x.f.push(Q+Be-1,at,U+Be-1)}}}let Te=x.mesh(e,"성산리 · 슬레이트 지붕과 방풍림",ie);Te.geometry.computeBoundingBox();let We=new It,Fe=new Nt;function Ne(f,M){We.setFromProjectionMatrix(Fe.multiplyMatrices(M.projectionMatrix,M.matrixWorldInverse)),Te.visible=We.intersectsBox(Te.geometry.boundingBox)}return Ne.dispose=()=>i.dispose(),Ne}function Go(e,t,o,r){let n=Ve(70611),c=[],{sin:i,cos:u,abs:p}=Math,a=Qe(new Pe({vertexColors:!0,side:Ze}),"seong-treads-1",{surface:`
  vec2 p=vStoneP.xz;
  float rings=grit(vec2(62.*p.x+1.8*grit(p*4.),p.y*2.2));
  diffuseColor.rgb*=.98+.26*rings+.17*grit(p*13.)+.14*grit(p*3.8);
 `}),l=(F,v,A,g=!1)=>{let s=F.mesh(e,"성산 · "+v,A);s.receiveShadow=!0,s.geometry.computeBoundingBox(),c.push({m:s,detail:g})},x=new Pe({vertexColors:!0,side:Ze});function d(F,v,A,g,s,S,B=1){let D=F.v(...v,S);F.v(...A,S);let I=S.clone().multiplyScalar(B);F.v(...g,I),F.v(...s,I),F.f.push(D,D+1,D+2,D,D+2,D+3)}function b(F,v,A=0,g=.39){let s=me(F)+v*(Ee(F)+g);return[-F,ot(F,s)+A,s]}for(let[F,v]of[[11.75,16],[16,40],[40,64],[64,88],[88,108],[108,117.5]]){let A=new xe,g=new xe,s=new xe,S=Math.round((v-F)*4);for(let B=0;B<S;B++){let D=F+B*.25,I=D+.25,H=D+.125,q=ce(7820091,11831395,.19+.55*n()),E=(j,Ce,be=0)=>{let ie=me(j)+Ce*(Ee(j)+.52);return[-j,ot(H,ie)+.011+be,ie]},re=E(D,-1),ne=E(D,1),Y=E(I,1),he=E(I,-1),ue=q.clone().multiplyScalar(.44);d(A,re,ne,Y,he,q,.93),d(A,he,Y,E(I,1,-.25),E(I,-1,-.25),ue,.58);for(let j of[-1,1])if(d(A,E(D,j),E(I,j),E(I,j,-1.85),E(D,j,-1.85),ue,.28),!t){let[Ce,be,ie]=E(H,j);s.pole([Ce,be,ie-j*.32],[Ce,be+.009,ie-j*.32],.024,.019,5129273,6,!0)}if(s.pole(he,Y,.011,.011,4731944,4),B%4===0&&D>=12.25)for(let j of[-1,1]){let Ce=b(D,j,-.34),be=b(D,j,.97);g.pole(Ce,be,.073,.065,5652785,6,!0),s.pole(b(D,j,.83),b(D,j,.9),.072,.073,3685433,6),s.pole(b(D,j,.93),b(D,j,.96),.068,.068,13346933,6)}}for(let B of[-1,1])for(let D=Math.max(F,12.25);D<v;D+=.5){let I=Math.min(v,D+.5);for(let[H,q,E]of[[.97,.053,10057302],[.61,.017,6840921],[.31,.014,6840921],[-.1,.09,5454122]])g.pole(b(D,B,H),b(I,B,H),q,q,E,t?4:6)}if(v>wt)for(let B of[.32,.63,.97])g.pole(b(v,-1,B),b(v,1,B),.04,.04,8675907,6);if(v>wt)for(let B=-27;B<=-11;B+=2)g.pole([-v,ot(v,B)-.23,B],[-v,ot(v,B)+.97,B],.075,.065,6375222,6,!0);l(A,"서녘 계단과 전망 데크",a),l(g,"계단 손스침",x),l(s,"디딤판 쇠못과 이음매",x,!0)}let T=new xe,_=new xe;for(let[F,v,A,g]of[[39,1,8,2.4],[36,1,5,1.65],[44,1,3,1.9],[65,-1,5.4,2.1],[88,1,4,2.3],[92,1,3,1.8],[23,-1,4.2,1.9]]){let s=-F,S=me(F)+v*(Ee(F)+g+3.8),B=ot(F,S)-2.8,D=t?14:25;T.patch(t?11:18,D,(I,H)=>{let q=I*fe,E=u(q),re=i(q),ne=N(H*18,F),Y=g*(1-.62*H+.14*N(E*3+F,re*4+H)+.13*ne)*(1-H**12),he=ce(3945775,11637358,.53+.41*ne+.28*N(E*6+H*8,re*4)).multiplyScalar(.7+.32*H+.09*E);T.v(s+E*Y+.5*H,B+H*(A+3)+Y*.18*re,S+re*Y*.78,he)},!0)}for(let F=0;F<(t?540:1050);F++){let v=18+97*n(),A=-v,g=n()>.5?1:-1,s=me(v)+g*(Ee(v)+1.5+n()**2*11),S=o(A,s),B=.24+.68*n();if(F%4===0){r.push([A,S-.12,s,.72*B,B,.88*B,n()<.5?5325623:7563093,n()*fe]);continue}for(let D=0;D<(t?5:10);D++){let I=n()*fe,H=.022+.024*n(),q=B*(.42+n()),E=.36*u(I),re=.35*i(I),ne=_.v(A+E*.23-H,S-.24,s+re*.23,5522984);_.v(A+E*.23+H,S-.23,s+re*.23+.02,8026171),_.v(A+E+.18,S+q,s+re,n()<.24?15191200:12362849),_.f.push(ne,ne+1,ne+2)}}for(let[F,v,A]of[[108,-1,15],[108,1,15],[84,1,7]])for(let g=0;g<4;g++)for(let s=0;s<A;s++){let S=F+s*.57+.27*(g%2),B=me(S)+v*(Ee(S)+1.1+.09*n());r.push([-S,ot(S,B)-.35+g*.23,B,.32+n()*.06,.18,.3,n()<.64?4210489:7498077,n()*.5])}l(T,"선바위의 풍화 단면",a),l(_,"바위틈의 마른 풀",x,!0);let w=new xe,P=gt(-114,-19)+.028;for(let F=0;F<64;F++){let v=fe*F/64,A=fe*(F+1)/64,g=(S,B)=>[-114+B*u(S),P,-19+B*i(S)],s=ce(13015377,15718820,n());d(w,g(v,1.81),g(v,1.87),g(A,1.87),g(A,1.81),s),F%8===0&&d(w,g(v-.28,.39),g(v,F%16?1.06:1.68),g(v+.28,.39),g(v,0),s,.62)}return l(w,"서쪽 들머리 방위표",x,!0),(F,v,A)=>{for(let{m:g,detail:s}of c){let S=g.geometry.boundingBox;g.visible=v.intersectsBox(S)&&(!s||S.distanceToPoint(F.position)<(t||A<.75?20:36)+(g.visible?4:0))}}}var Yo=[["서쪽 등산로",[8,9,10,11]],["정상과 분화구",[3,2]],["북쪽 바닷길",[4,6,5]],["남쪽 절벽길",[1,7,0]]],{hypot:Ro,abs:Lo}=Math;function wo(){let e,t=()=>{e?.remove(),e=null};function o(r,n){r.clear(),t();let c=e=document.createElement("dialog");c.id="seongsanTrail",c.setAttribute("aria-labelledby","summitTitle"),c.innerHTML=`<style>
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
  </style><header><button type="button" autofocus>닫기</button><h2 id="summitTitle">성산일출봉 산책</h2><p>목적지를 고르면 걸어가요. 직접 움직이면 멈춰요.</p></header>`,c.querySelector("button").onclick=()=>c.close(),c.onclose=()=>{e===c&&t()};let i=n.x<-20?[1,0,2,3]:[0,1,2,3];for(let p of i){let[a,l]=Yo[p],x=document.createElement("h3");x.textContent=a,c.append(x);for(let d of l){let b=At[d],T=document.createElement("button"),_=document.createElement("span");T.dataset.stop=d,T.textContent=b.title;let w=oo(n,b).reduce((F,v,A,g)=>{let s=g[A-1]||n;return F+Ro(v.x-s.x,v.z-s.z)},0),P=Math.round(gt(b.x,b.z)-gt(n.x,n.z));w<.15?(_.textContent="현재 위치",T.dataset.here=""):_.textContent=(Lo(P)>1?`${P>0?"↑":"↓"} ${Lo(P)} m  ·  `:"")+Math.ceil(w)+" m",T.append(_),T.onclick=()=>{c.close(),r.walk(b)},c.append(T)}}let u=document.createElement("footer");u.textContent="↑ 오르막   ↓ 내리막  ·  게임 속 높이 차와 이동 거리예요.",c.append(u),document.body.append(c),c.showModal()}return{label:"성산 산책",route:oo,open:o,outlook:r=>At.find((n,c)=>c!==3&&Ro(r.x-n.x,r.z-n.z)<1.3),dispose:t}}var Mr=Object.freeze({latitude:36.0767677,longitude:129.5687222}),so=Math.PI/180,ao=16/60*so,Sr=-50/60*so;var Cr=9*36e5,{sin:Tr,cos:Fr,tan:Jo,atan2:Br,asin:Ar,sqrt:_r,floor:Gr}=Math;function er(e){return 1.02/(60*Jo((e+10.3/(e+5.11))*so))}var Rr=34/60/er(-50/60);var Do=`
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
`;var io=512;function tr(e,t,o){let r=t?384:640,n=r/io,c=new Uint8Array(r*r).fill(255);function i(p){let[a,l]=p.at(-1);for(let[x,d]of p){let b=Math.ceil(2*n*Math.hypot(x-a,d-l));for(let T=0;T<b;T++){let _=Math.floor(r/2+n*(a+(x-a)*T/b)),w=Math.floor(r/2+n*(l+(d-l)*T/b));_>=0&&_<r&&w>=0&&w<r&&(c[w*r+_]=0)}a=x,l=d}}i(Array.from({length:512},(p,a)=>e(a*Math.PI/256)));for(let{geometry:p}of o){let a=p.attributes.position.array,l=p.index?.array;for(let x=0;x<(l?.length??a.length/3);x+=3){let d=3*(l?l[x]:x),b=3*(l?l[x+1]:x+1),T=3*(l?l[x+2]:x+2);if(a[d+1]<-60==a[b+1]<-60&&a[d+1]<-60==a[T+1]<-60)continue;let _=[];for(let[w,P]of[[d,b],[b,T],[T,d]])if(a[w+1]<-60!=a[P+1]<-60){let F=(-60-a[w+1])/(a[P+1]-a[w+1]);_.push([a[w]+F*(a[P]-a[w]),a[w+2]+F*(a[P+2]-a[w+2])])}i(_)}}for(let p of[1,-1]){let a=p*r;for(let l=p>0?r+1:c.length-r-2;l>=r+1&&l<c.length-r-1;l+=p)c[l]=Math.min(c[l],c[l-p]+3,c[l-a]+3,c[l-a-p]+4,c[l-a+p]+4)}let u=new St(c,r,r,qt);return u.magFilter=u.minFilter=Ct,u.needsUpdate=!0,u}var co=9e3;function or(e){let t=e?34:55,o=[];for(let i=0;i<=t;i++)o.push(220*i/t);for(let i=7;o.at(-1)+i<co;i*=1.41)o.push(o.at(-1)+i);o.push(co);let r=o.slice(1).reverse().map(i=>-i).concat(o),n=r.length,c=new go(1,1,n-1,n-1);for(let i=0;i<n;i++)for(let u=0;u<n;u++)c.attributes.position.setXYZ(i*n+u,r[u],0,r[i]);return c.deleteAttribute("uv"),c.deleteAttribute("normal"),c.computeBoundingSphere(),c}var rr=`
 #include <common>
 #include <logdepthbuf_pars_vertex>
 ${Do}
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
  if(max(abs(p.x),abs(p.y))>=${co}.0)surface.y=cameraPosition.y;
  gl_Position=projectionMatrix*viewMatrix*vec4(surface,1.);
  #include <logdepthbuf_vertex>
 }
`,nr=`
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
  float gap=reach*texture2D(coast,.5+p/${io}.0).r;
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
`;function ko(e,t,o){let{root:r,site:n,low:c,light:i,scene:u}=e,p=tr(t,c,o),a=u.getObjectByName("Local atmosphere")?.material.uniforms.field.value.clone(),l={coast:{value:p},reach:{value:85*io/p.image.width},field:{value:a??null},horizon:{value:null},seconds:{value:0},sunlight:{value:i.sun},solarRGB:i.solarRGB,airColor:{value:new Le(10001582)},airDensity:{value:32e-5},beam:{value:0}},x=new yo({uniforms:l,defines:c?{SMALL:1}:{},vertexShader:rr,fragmentShader:nr}),d=new Ut(or(c),x);d.name="성산 · 제주 해협",d.userData.noHorizon=!0,d.position.y=-60,d.onBeforeRender=()=>{l.horizon.value=u.environment},r.add(d);function b({t:T=i.clock.value,sun:_=i.sun},w){l.seconds.value=T,l.sunlight.value=_;let P=Math.asin(Zt.clamp(_.y,-1,1)),F=n.horizon?.(Math.atan2(_.z,_.x))??0;l.beam.value=Zt.smoothstep(P-Math.max(0,F),-ao,ao),u.fog&&(l.airColor.value.copy(u.fog.color),l.airDensity.value=u.fog.density??32e-5)}return b.dispose=()=>{l.horizon.value=null},b}var{sin:Dt,cos:sr,abs:rt,min:Kt,max:Po}=Math;function Gt(e,t){let o=Kt(ct,Po(tt,-t)),r=e-Se(o),n=rt(o+10),c=Po(0,rt(r)-qe(o)-.55),i=rt(o+t),u=Bt(e,-o);if(!c&&!i)return u;let p=N(.069*e,.081*t)+.38*N(.28*e,.19*t)+.11*N(.84*e,.52*t),a=r>0,l=z(52,94,n),x=a?ee(41,19,l):104+.13*o,d=z(0,x,c+p*Kt(4,.14*c)),b=ee(u,-64+p*4,d)+Kt(1,.11*c)*(p*3.6+.74*Dt(t*.33+e*.08));if(e>=-12||e<=-136||t>19||t<-54)return ee(b,-68+p*3,z(0,17,i));let T=-e,_=rt(t-me(T))-Ee(T),w=z(0,4,c)*z(12,17,T)*z(136,117,T)*z(21,3,_),P=ot(T,t)-1.29+z(1,10,_)*(2.6*p+1.6*Dt(e*.24+t*.42));return ee(ee(b,P,w),-68+p*3,z(0,17,i))}function ar({root:e,stone:t,low:o,rock:r,light:n},c){let i=Ve(23731),u=[],p=[],a=[],l=Qe(t(16777215,1.42),"seongsan-path-1",{field:!0,surface:`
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
 `}),x=Qe(new Pe({vertexColors:!0,side:Ze}),"jeju-eulalia-1",{field:!0,uniforms:{breeze:n.clock},declarations:"uniform float breeze;",motion:`
   float gust=.42+.29*sin(2.2*breeze+.51*position.z+.71*position.x)+.21*sin(3.75*breeze+.89*position.x);
   transformed.xz+=vField*vField*vec2(.27,.09)*gust;
 `}),d=o?14:22,b=o?13:19;function T(v,A,g){let s=new xe,S=o?43:56;s.patch(d+S+b,g?14:2*(A-v),(D,I,H)=>{let q=ee(v,A,I),E=qe(q)+.44,re=Se(q),ne=-q-(g||0)*20*(g<0?1-I:I),Y=H<S?-E-145*((S-H)/S)**1.32:H>d+S?E+50*((H-d-S)/b)**2:E*(2*(H-S)/d-1),he=re+Y,ue=Gt(he,ne),j=N(.47*he,.5*ne)+.32*N(1.7*he,2.1*ne),Ce=N(he*.093,ne*.083),be=rt(Y)-E,ie=z(1.45,E-.93,rt(Y)+.44*j),ge=ce(5456437,12950122,.49+.23*j).lerp(ce(4476969,12887641,.44+.37*Ce+.28*j),ie);ge.lerp(ce(2959913,9006416,.54+.35*Ce+.22*j),z(2.3,13,be)*(.52+.48*z(-.5,.3,j))),ge.multiplyScalar((.93+.14*j)*(1-.35*z(-51,-60,ue))*(1-.3*z(-1,.2,be)*z(2,.4,be))),s.v(he,ue,ne,ge,Y)},!0);let B=s.mesh(e,"성산 · 서쪽 탐방로",l);B.receiveShadow=!0,B.geometry.computeBoundingBox(),u.push(B),c.push(B)}T(tt,tt,-1),T(ct,ct,1);let _=Qe(new mo({vertexColors:!0,roughness:.84,side:Ze}),"jeju-weathered-rail",{surface:`
  vec2 p=vStoneP.xz+vStoneP.y*.13;
  diffuseColor.rgb*=.91+.26*grit(p*21.)+.23*grit(vec2(p.x*60.,vStoneP.y*4.+p.y*3.));
 `});for(let v=tt;v<ct;v+=25){let A=v+25;T(v,A);let g=new xe,s=new xe;for(let D of[-1,1]){let I;for(let H=0;H<=16;H++){let q=ee(v,A,H/16),E=Se(q)+D*(qe(q)+.43),re=Gt(E,-q),ne=[E,re+.85,-q];if(D<0&&rt(q-24)<3.35){I=null;continue}if((H||v===tt)&&(g.pole([E,re-.26,-q],ne,.084,.078,6309686,6,!0),g.pole([E,re+.77,-q],[E,re+.82,-q],.081,.085,5130304,6)),I)for(let Y of[0,.37]){let he=[I[0],I[1]-Y,I[2]],ue=[E,ne[1]-Y,-q],j=Y?.014:.045;g.pole(he,ue,j,j,Y?8416337:8807494,o?4:6)}I=ne}for(let H=0;H<(o?110:246);H++){let q=ee(v,A,i()),E=qe(q)+.14+i()**2*5.8,re=Se(q)+D*E,ne=-q,Y=Gt(re,ne)-.035;if(D<0&&rt(q-24)<3.5)continue;let he=.55+.32*N(.25*re,.32*ne)+.32*i(),ue=ce(6706220,11965516,i());for(let j=0;j<(o?4:7);j++){let Ce=fe*i(),be=.07+.24*i(),ie=he*(.35+.73*i()),ge=.18*be+.026,we=.018+.012*i(),De=be*sr(Ce),He=be*Dt(Ce),Ge=re+De*.3,Te=ne+He*.3,We=ue.clone().multiplyScalar(1.28),Fe=s.v(Ge-we,Y,Te-ge*.25,ue,0);if(s.v(Ge+we,Y,Te+ge*.25,ue,0),s.v(Ge+De*.31-we*.5,Y+ie*.66,Te+He*.31,We,ie*.5),s.v(Ge+De*.31+we*.5,Y+ie*.66,Te+He*.31,We,ie*.5),s.v(Ge+De,Y+ie,Te+He,We,ie),s.f.push(Fe,Fe+1,Fe+2,Fe+1,Fe+3,Fe+2,Fe+2,Fe+3,Fe+4),!j&&i()<.63){let Ne=s.v(Ge+De,Y+ie-.03,Te+He,13741945,ie);s.v(Ge+De+.062,Y+ie+.12,Te+He+.035,16770223,ie+.12),s.v(Ge+De+.024,Y+ie+.14,Te+He-.02,16178607,ie+.14),s.v(Ge+De+.12,Y+ie+.23,Te+He+.07,16773070,ie+.23),s.f.push(Ne,Ne+1,Ne+2,Ne+2,Ne+1,Ne+3)}}}}let S=g.mesh(e,"성산 · 나무 난간",_,!0);S.geometry.computeBoundingBox(),u.push(S);let B=s.mesh(e,"성산 · 바람에 휘는 참억새",x);B.geometry.computeBoundingBox(),B.geometry.boundingBox.expandByScalar(.48),p.push([v+12.5,B])}for(let[v,A]of[[-141,-118],[-80,-59],[-19,20],[67,89],[117,144]])for(let g=0;g<3;g++)for(let s=v+.32*(g%2);s<A;s+=.61){let S=N(.38*s,g),B=N(.63*s,5),D=.28+i()*.092,I=Se(s)-qe(s)-1.24+.16*Dt(s*.7)+.09*S,H=Gt(I,-s),q=.155+i()*.043,E=i()+.23*B;g===2&&(B<-.61||Kt(s-v,A-s)<.58)||a.push([I,H+.084+.235*g+.041*S,-s+.073*S,D*(1.12-.102*g),q*(1.12-.08*g+.13*S),.43+.065*S,E<.27?3618871:E<.65?5328971:E<.94?6905681:8749149,.23*Dt(s)+.41*S])}for(let v=0;v<(o?490:990);v++){let A=ee(tt,ct,i()),g=Se(A)+(i()<.67?1:-1)*(qe(A)+1.55+19*i()**2),s=Gt(g,-A),S=.18+.96*i()**2;g>5&&g<18&&A>-13&&A<-3||s>-62&&(-g<9||rt(me(-g)+A)>Ee(-g)+1.5)&&a.push([g,s-.11,-A,S,.86*S,.78*S,i()<.64?5261374:7562325,i()*fe])}let w=Go(e,o,Gt,a);r(a);let P=new It,F=new Nt;return({quality:v},A)=>{P.setFromProjectionMatrix(F.multiplyMatrices(A.projectionMatrix,A.matrixWorldInverse)),w(A,P,v);for(let g of u)g.visible=P.intersectsBox(g.geometry.boundingBox);for(let[g,s]of p)s.visible=rt(A.position.z+g)<(v<.75?30:o?44:62)+(s.visible?6:0)&&P.intersectsBox(s.geometry.boundingBox)}}function zo(e){let t=Ao(e),o=_o(e),r=[],n=ar(e,r),c=ko(e,Fo,r),i=wo();return{height:gt,nav:Mo,trail:i,photo:{...At[2],first:!0},offset:-5.7,tick(u){n(u,e.camera),t?.(u,e.camera),o?.(u,e.camera),c?.(u,e.camera)},dispose(){i.dispose(),c?.dispose?.(),o?.dispose?.(),t?.dispose?.()}}}worldResult=zo(worldContext);worldResult.schedule={dawn:1798755132179,rise:1798756572179,contact:1798756572179,full:1798756773229,end:1798757266055};
return worldResult}
