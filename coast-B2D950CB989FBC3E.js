/*seongsan*/export function build(worldContext){let worldResult;
var fo=Object.defineProperty;var uo=(e,t,o)=>t in e?fo(e,t,{enumerable:!0,configurable:!0,writable:!0,value:o}):e[t]=o;var it=(e,t,o)=>uo(e,typeof t!="symbol"?t+"":t,o);var Ut=ue("BufferGeometry");var ve=ue("Color");var Qe=ue("DataTexture");var Le=ue("DoubleSide");var qt=ue("Float32BufferAttribute");var ut=ue("Frustum");var $e=ue("LinearFilter");var Ot=ue("LinearMipmapLinearFilter");var Tt=ue("MathUtils");var dt=ue("Matrix4");var ht=ue("Mesh");var be=ue("MeshLambertMaterial");var Ht=ue("MeshStandardMaterial");var jt=ue("PlaneGeometry");var Vt=ue("RGFormat");var mt=ue("RedFormat");var Wt=ue("ShaderMaterial");var je=ue("Vector3");function ue(e){return worldContext.T[e]}var Eo=Math.PI/180,ie=2*Math.PI,$=(e,t,o)=>e+o*(t-e),Je=e=>Math.max(0,Math.min(e,1)),ye=e=>Math.exp(-e*e);function P(e,t,o){let r=Je((o-e)/(t-e));return r*r*(3-2*r)}function Ke(e,t){let o=2;for(;o<t.length&&e>t[o];)o+=2;return o===t.length?t[o-1]:$(t[o-1],t[o+1],Je((e-t[o-2])/(t[o]-t[o-2])))}function Ge(e){return()=>(e=1664525*e+1013904223>>>0)/4294967296}function gt(e,t){let o=Math.imul(e,1261560445)^Math.imul(t,472329787),r=Math.imul(o^o>>>14,2146121005);return(Math.imul(r^r>>>15,2221713035)>>>0)/2147483648-1}function N(e,t){let o=Math.floor(e),r=Math.floor(t),n=P(o,o+1,e),s=P(r,r+1,t);return $($(gt(o,r),gt(o+1,r),n),$(gt(o,r+1),gt(o+1,r+1),n),s)}var ee=(e,t=e,o=0,r=1)=>new ve(e).lerp(new ve(t),Je(o)).multiplyScalar(r),se=class{constructor(){it(this,"p",[]);it(this,"c",[]);it(this,"f",[]);it(this,"data",[])}v(t,o,r,n,s){let i=this.p.length/3;return this.p.push(t,o,r),typeof n=="number"&&(n=new ve(n)),this.c.push(n.r,n.g,n.b),s!==void 0&&this.data.push(s),i}patch(t,o,r,n=!1){let s=t+1;for(let i=0;i<=o;i++)for(let f=0;f<=t;f++){if(r(f/t,i/o,f,i),!f||!i)continue;let l=this.p.length/3-1,a=l-(n?1:s),p=l-(n?s:1);this.f.push(l,a,p,a,l-s-1,p)}}pole(t,o,r,n,s,i=5,f=!1){let l=new je(o[0]-t[0],o[1]-t[1],o[2]-t[2]).normalize(),a=Math.abs(l.z)<.91?new je(0,0,1):new je(1,0,0);a.cross(l).normalize();let p=new je().crossVectors(l,a),x=this.p.length/3;for(let d=0;d<i;d++){let b=ie*d/i,T=Math.cos(b),G=Math.sin(b),L=a.x*T+p.x*G,k=a.y*T+p.y*G,F=a.z*T+p.z*G,g=this.v(t[0]+L*r,t[1]+k*r,t[2]+F*r,s);this.v(o[0]+L*n,o[1]+k*n,o[2]+F*n,s);let B=x+2*((d+1)%i);this.f.push(g,B,g+1),n>0&&this.f.push(B,B+1,g+1),f&&d>0&&d+1<i&&this.f.push(x,B,g,x+1,g+1,B+1)}}mesh(t,o,r,n=!1){let s=new Ut,i=(a,p,x)=>s.setAttribute(a,new qt(p,x));i("position",this.p,3),i("color",this.c,3),this.data.length&&i("field",this.data,1),s.setIndex(this.f),s.computeVertexNormals();let f=s.attributes.normal;for(let a=0;a<f.count;a++)f.getX(a)===0&&f.getY(a)===0&&f.getZ(a)===0&&f.setXYZ(a,0,1,0);let l=new ht(s,r??new be({vertexColors:!0,side:Le}));return l.name=o,l.receiveShadow=l.castShadow=n,t.add(l),l}},ho=`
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
`;function we(e,t,{field:o=!1,surface:r="",motion:n="",uniforms:s={},declarations:i=""}={}){return e.customProgramCacheKey=()=>t,e.onBeforeCompile=f=>{Object.assign(f.uniforms,s);let l=`varying vec3 vStoneP;
${o?"varying float vField;":""}
${i}
`;f.vertexShader=l+(o?`attribute float field;
`:"")+f.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vStoneP = position;
${o?"vField = field;":""}
${n}`),f.fragmentShader=l+ho+f.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
${r}`)},e}var{min:Ve,max:ke,abs:ze,hypot:_t,sin:bt,cos:Gt,PI:At}=Math,Ee=-148,qe=152;function Pe(e){return e=Ve(1,ke(0,e)),e*e*(3-2*e)}function De(e,t,o){return ze(e-t)>=o?0:.5+.5*Gt((e-t)*At/o)}function de(e){let t=Pe((ze(e)-16)/128);return-4-(e<0?53:61)*t+t*(7*bt(.092*e)+3*Gt(.17*e))+2*De(e,0,9)}function Fe(e){return 4.2+5.2*(1-Pe((ze(e)-15)/18))+5.1*De(e,-142,17)+4.7*De(e,-72,14)+5.9*De(e,69,15)+6.3*De(e,147,15)+4*De(e,109,15)+3.9*De(e,-110,14)}function et(e,t){let o=-t,r=ze(o),n=Ve(1,ke(0,(r-16)/125)),s=e-de(o),i=n-bt(4*At*n)/(4*At);return-(o<0?49:53)*i+.029*bt(.46*t)*Gt(.31*e)+.009*bt(.62*e)-65e-5*(s*s-4)}function yt(e,t){return Number.isFinite(e)&&Number.isFinite(t)&&-t>=Ee&&-t<=qe&&ze(e-de(-t))<=Fe(-t)+1e-7}var Mt=9,pt=117,mo=[16,36,40,60,64,84,88,108];function le(e){return-24+14*Pe((e-16)/20)-13*Pe((e-40)/20)+16*Pe((e-64)/20)-12*Pe((e-88)/20)}function Me(e){return 1.72+1.55*De(e,38,6)+2.25*De(e,62,7)+2*De(e,86,7)+6.5*Pe((e-104)/8)}function Ie(e,t){if(e<16)return et(-e,t)*(1-Pe((e-13.5)/2.5))-.48*Pe((e-13.5)/2.5);let o=0;for(let r=0;r<8;r+=2){let n=ke(0,Ve(20,e-mo[r])),s=Ve(n,20-n);o+=(n+(s<1?(1-s)**2*.5*(n<10?1:-1):0)-.5)*.65}return-.48-o}function Xe(e,t){let o=-e;if(o<=13.5||o>122)return et(e,t);let r=ze(t-le(o))-Me(o);if(r>=6)return et(e,t);let n=Pe(1-(ke(0,r-2)+ke(0,o-119))/4);return Ie(o,t)*n+et(e,t)*(1-n)}function go(e,t){return-e>=Mt&&-e<=pt&&ze(t-le(-e))<=Me(-e)+1e-7}function Rt(e,t){return yt(e,t)||go(e,t)}function vo(e,t,o){let r=ke(1,Math.ceil(_t(t,o)/.16));t/=r,o/=r;for(let n=0;n<r;n++){let s=-e.x-t,i=e.z+o;if(Rt(-s,i)){e.x=-s,e.z=i;continue}if(!yt(e.x,e.z)){let x=Math.sign(i-le(s)),d=L=>le(L)+x*Me(L),b=-e.x,T=(d(b+.05)-d(b-.05))*10,G=ke(Mt,Ve(pt,b+(-t+T*(i-d(b)))/(1+T*T)));e.x=-G,e.z=ke(le(G)-Me(G),Ve(le(G)+Me(G),i));continue}let f=Ve(qe,ke(Ee,-e.z-o)),l=e.x+t,a=l-de(f),p=Math.sign(a);if(ze(a)>Fe(f)){let x=-e.z,d=T=>de(T)+p*Fe(T),b=(d(x+.05)-d(x-.05))*10;f=Ve(qe,ke(Ee,x+(b*(l-d(x))-o)/(1+b*b))),l=de(f)+p*Fe(f)}e.x=l,e.z=-f}}function Kt(e,t,o,r){let n=Math.ceil(_t(o,r)/.14);for(let s=1;s<=n;s++)if(!Rt(e+o*s/n,t+r*s/n))return(s-1)/n;return 1}var Xt={valid:Rt,move:vo,sight:Kt},tt=[[-142,"남쪽 해식절벽",47,5],[-72,"성곽바위 고갯길",59,0],[-9,"분화구 전망대",77,-10],[0,"정상 일출마루",113,1],[69,"억새 능선",119,6],[147,"우뭇개 물가",135,4],[109,"우도 쪽 전망대",8,-3],[-110,"한라산 조망터",277,-1]].map(([e,t,o,r])=>({x:e===0?0:e===-9?3.95:de(e)+(e===-72||e===69?Fe(e)-3:e===-110?3-Fe(e):0),z:-e,az:o,pitch:r,title:t}));for(let[e,t,o,r]of[[114,"성산 서쪽 들머리",77,17],[86,"돌담 쉼터",273,-6],[62,"성산리 전망 데크",256,-10],[38,"선바위 고개",119,18]])tt.push({x:-e,z:le(e),title:t,az:o,pitch:r});function Ft(e,t){let o=[],r=Math.sign(e.z-t.z),n=(s,i)=>o.push({x:s,z:i});if(Math.abs(t.z-e.z)>1||Kt(e.x,e.z,t.x-e.x,t.z-e.z)<1){Math.abs(e.x-de(-e.z))>1.5&&n(de(-e.z),e.z);for(let s=-e.z+r*1.5;r&&r*(s+t.z)<0;s+=r*1.5)n(de(s),-s);Math.abs(t.x-de(-t.z))>1.5&&n(de(-t.z),t.z)}return n(t.x,t.z),o}var vt={x:-Mt,z:le(Mt)};function Bt(e,t){let o=[],r=-e.x,n=-t.x,s=Math.sign(n-r);ze(e.z-le(r))>.1&&o.push({x:-r,z:le(r)});for(let i=r+s*1.5;s&&s*(n-i)>0;i+=s*1.5)o.push({x:-i,z:le(i)});return ze(t.z-le(n))>.1&&o.push({x:-n,z:le(n)}),o.push({x:t.x,z:t.z}),o}function Lt(e,t){if(_t(t.x-e.x,t.z-e.z)<.1)return[t];let o=!yt(e.x,e.z),r=!yt(t.x,t.z);return o&&r?Bt(e,t):o?Bt(e,vt).concat(Ft(vt,t)):r?Ft(e,vt).concat(Bt(vt,t)):Ft(e,t)}var{sin:Be,cos:ot,abs:Zt,min:He,max:Oe,hypot:Qt,atan2:bo}=Math,wt=-29.66,$t=e=>e?{n:192,inside:34,outside:21}:{n:320,inside:54,outside:32};function Dt(e){let t=ot(e),o=Be(e),r=P(.52,.97,-t),n=N(9*t,9*o),s=N(31*t,31*o),i=N(72*t,72*o),f=1/Qt(t/75,o/58.3)+(1-r)*(2.3*n+1.2*s+.55*i),l=ye((e+.99)/.34)+ye((e-.13)/.37)+ye((e-1.43)/.27),a=13+11*l+5*N(5*t,5*o)+2.7*s+1.6*i+P(.2,.72,-t)*(17+12*o)+14*ye((e-2.34)/.25),p=He(f+a,(82.6+1.1*n+.3*s)/Oe(.01,-t)),x=-14.6+2.15*Be(5*e+.8)+2.5*n+1.65*s+i,d=$(x,-2-4.4*P(0,10,Zt(o*f))-6.6*P(15,40,Zt(o*f)),r);return{u:t,v:o,west:r,rim:f,foot:p,lip:d,ribs:s,joint:i,worn:n,cape:l}}function Yt(e){let{u:t,v:o,foot:r}=Dt(bo(Be(e),ot(e)));return[91+t*r,-11+o*r]}function yo(e){let t=new se,{n:o,inside:r,outside:n}=$t(e),s=new ve(13086331),i=new ve(3490870);t.v(91,wt,-11,7829582,1);for(let l=0;l<o;l++){let a=ie*l/o,{u:p,v:x,west:d,rim:b,foot:T,lip:G,ribs:L,joint:k,worn:F,cape:g}=Dt(a>Math.PI?a-ie:a),B=N(5*p+3,5*x-2),m=1-.8*d;for(let c=1;c<=r+n+1;c++){let M=He(1,c/r),A=Oe(0,(c-r)/n),w=M*b,I=91+p*w,O=-11+x*w,U=N(I*.13,O*.13),z=N(I*.58,O*.58),X=N(I*.047+8,O*.047),Y=P(.23,.78,M),K=.56*X+.19*U+.8*(1-M)*B,ne=N(12*p-x*K,12*x+p*K),pe=N(27*p+.65*ne-1.3*x*K,27*x+1.3*p*K),H=Y*(.78*ye(3.7*ne)+.47*ye(4.8*pe)),he=Y*(1.65*L+2.7*B+1.2*pe-4.9*H),xe=M**(2.86+.39*F+.28*d),te=1.32*X+.83*U+.31*z+m*he,fe=wt+Oe(.35*M,(G-wt)*xe+Be(Math.PI*M)*M*te),Ae=1-P(.7,.98,M-.24*d+.14*L+.1*U-.19*H+.06*z+.076*B),ge=w;if(A>0){fe=$(G,-60,A);let S=Be(.89*(fe+.16*b)+1.4*F)+.36*Be(1.63*fe+4*x),_=N(39*p+.017*fe,39*x+.032*fe),y=Be(Math.PI*He(1,A)),R=(.092*k+.096*_+.036*S-.046*g-.063*ye(5*_))*y,v=.44*A+.34*P(0,.22,A)+.22*P(.73,1,A)+R;ge=$(b,T,Je($(v,A**.68,d*.73))),Ae*=1-P(.015,.19+.23*d,A+.05*_)}let h=P(-54,-60,fe),C=N(6*p+fe*.19,6*x-fe*.21),u=ee(3947065,10717555,.46+.23*L+.17*k+.37*C+.17*z);if(Ae>0){let S=N(.034*I+.018*O+.26*U,.112*O-.049*I+.62*X),_=P(-.37,.5,.7*S+.47*X+.21*U+.14*z+.39*M-.22-.68*H),y=P(.22,.69,.7*H-.47*X-.29*U+.2*z+.12*Y),R=ee(5790521,9933656,.52+.48*U+.32*S+.24*z);R.lerp(s,.88*_).lerp(i,.88*y),u.lerp(R,Ae)}u.multiplyScalar((.98+.19*z+.13*U-.23*H*Ae)*(1-.59*h)),t.v(91+ge*p,fe,-11+ge*x,u,Ae)}}let f=r+n+1;for(let l=0;l<o;l++){let a=1+l*f,p=1+(l+1)%o*f;t.f.push(0,p,a);for(let x=1;x<f;x++)t.f.push(a+x-1,p+x-1,a+x,p+x-1,p+x,a+x)}return t}function Jt(e,t,o,r,n,s,i,f,l,a,p){let x=e.p.length/3,d=ot(l),b=Be(l),T=t()-.5,G=t()-.5,L=.17+t()*.54,k=s-n,F=t()*ie,g=Array.from({length:p},(m,c)=>{let M=F+ie*(c+.34*t())/p,A=.78+.36*t();return[A*ot(M),A*Be(M),t()]});for(let m=0;m<=a;m++){let c=m/a,M=Be((n+k*c+.16*Qt(o-91,r+11))*.89),A=1-.29*c-.29*c**6+.092*M+.053*Be(m*2.3+F);for(let w=0;w<p;w++){let[I,O,U]=g[w],z=A*(.91+.16*t()-.19*ye(6*(U-.5))),X=i*(I*z+T*c),Y=f*(O*z+.24*G*c),K=n+k*c*(1-(.049+.17*I*G+.102*U)*c**2),ne=ee(3552569,11112311,L+.22*U+.12*c+.14*M,.49+.48*c+.17*t()),pe=e.v(o+X*d-Y*b,K,r+X*b+Y*d,ne,0),H=pe+(w===p-1?1-p:1);m&&e.f.push(pe-p,pe,H-p,H-p,pe,H)}}let B=e.v(o+i*T*d-f*.24*G*b,s,r+i*T*b+f*.24*G*d,ee(7168084,12230528,L),0);for(let m=0;m<p;m++){let c=x+m,M=x+(m+1)%p;e.f.push(B,M+a*p,c+a*p),m>0&&m<p-1&&e.f.push(x,c,M)}}function Mo(e){let t=new se,o=Ge(18201),r=[[-2.39,-8],[-2.17,-9],[-1.95,-6],[-1.79,-11],[-1.48,-5],[-1.29,-8],[-1.06,-4],[-.91,-8],[-.72,-6],[-.55,-9],[-.39,.5],[-.26,-3],[-.08,-8],[.17,-5],[.34,.24],[.44,-4],[.68,-7],[.86,-5],[1.09,-9],[1.37,-8],[1.74,-9],[2.15,-8]];for(let[n,[s,i]]of r.entries()){let f=.06+.056*o();for(let l=0;l<4+n%2;l++){let a=s+(l%2?1:-1)*Math.ceil(l/2)*f*(.38+.3*o()),{u:p,v:x,rim:d,lip:b}=Dt(a),T=d+(o()-.63)*3.6,G=l?1.3+o()*2.6:3.5+o()*1.9,L=l?$(He(i-3,b),i,.17+.65*o()):i;Jt(t,Ge(1037+n*11+l),91+T*p,-11+T*x,He(L-4,b-5)-2,L,G,G*(.56+.56*o()),a+.42*o(),e?4:7,e?7:10)}}return t}function So(e,t,o){let r=Ge(27182),n=new se,{n:s,inside:i,outside:f}=$t(o),l=2*(i+f)+1;function a(x,d){let b=3*(x*l+2*d-1+(r()<.5?0:1)),T=e.f[b],G=e.f[b+1],L=e.f[b+2],k=r(),F=r()*(1-k),g=(B,m,c)=>B[m*T+c]*(1-k-F)+B[m*G+c]*k+B[m*L+c]*F;return[g(e.p,3,0),g(e.p,3,1),g(e.p,3,2),g(e.data,1,0)]}for(let x=0;x<(o?285:688);x++){let d=i-1+(x%3===0?Math.floor(r()*f):-Math.floor(r()*.23*i)),[b,T,G,L]=a(Math.floor(s*r()),d);if(b<10)continue;let k=(.25+1.32*r()**2)*(1-.64*L);Jt(t,r,b,G,T-1.2*k,T+k*(.35+r()),k,.93*k,r()*ie,1,5)}let p=o?6965:17530;for(let x=0;x<(o?1800:4500)&&n.f.length<3*p;x++){let d=Math.floor(s*(x%3?.5+(r()-.5)*.19:r())),b=Math.floor(i*(1-(x%3?.45:.8)*r())),[T,G,L,k]=a(d,b);if(k<.54)continue;let F=N(.115*T,.23*L-.1*T);if(F<-.49)continue;let g=(.18+.37*r())*(1+.45*F),B=ee(9011273,14929823,.39+.52*F+.39*r());for(let m=0;m<5;m++){let c=r()*ie,M=g*ot(c),A=g*Be(c),w=.055+r()*.061,I=n.v(T+.28*M-w*A,G-.1,L+.28*A+w*M,5260579);n.v(T+.28*M+w*A,G-.1,L+.28*A-w*M,5853481),n.v(T+.72*M+.43*g,G+g*(.49+.51*r()),L+.72*A+.16*g,B),n.f.push(I,I+1,I+2)}}return n}function Co(e,t){let o=t?256:512,r=o/216,n=new Uint8Array(o*o);for(let{p:f,f:l}of e)for(let a=0;a<l.length;a+=3){let p=l[a]*3,x=l[a+1]*3,d=l[a+2]*3,b=f[p]*r-.5,T=(f[p+2]+119)*r-.5,G=(f[x]-f[p])*r,L=(f[x+2]-f[p+2])*r,k=(f[d]-f[p])*r,F=(f[d+2]-f[p+2])*r,g=G*F-L*k;if(g>=-1e-7)continue;let B=He(o-1,b+Oe(0,G,k)),m=He(o-1,T+Oe(0,L,F));for(let c=Oe(0,Math.ceil(T+He(0,L,F)));c<=m;c++)for(let M=Oe(0,Math.ceil(b+He(0,G,k)));M<=B;M++){let A=((M-b)*F-(c-T)*k)/g,w=((c-T)*G-(M-b)*L)/g;if(A<0||w<0||A+w>1)continue;let I=f[p+1]+A*(f[x+1]-f[p+1])+w*(f[d+1]-f[p+1]);n[M+o*c]=Oe(n[M+o*c],Math.round((I+62)*4))}}let s=Array.from({length:8},(f,l)=>{let a=r*ot(l*ie/8),p=r*Be(l*ie/8),x=d=>Math.round(d*a)+o*Math.round(d*p);return[x(1.65),x(6.5)]});for(let{p:f,c:l}of e)for(let a=0;a<f.length;a+=3){let p=Math.floor(f[a]*r)+o*Math.floor((f[a+2]+119)*r),x=f[a+1]+62.22,d=0;for(let b=0;b<8;b++){let T=s[b],G=(n[p+T[0]]||0)*.25-x,L=(n[p+T[1]]||0)*.25-x;d+=Je(Oe(G*.62,L*.13))}l[a]*=1-.099*d,l[a+1]*=1-.09*d,l[a+2]*=1-.074*d}let i=new Qe(n,o,o,mt);return i.minFilter=i.magFilter=$e,i.needsUpdate=!0,i}function To(e,t,o){let r=we(new be({vertexColors:!0}),"seongsan-beds-"+o,{field:!0,uniforms:{coneHeights:{value:e},coneSun:{value:t}},declarations:`uniform sampler2D coneHeights;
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
    `});r.coneHeights=e;let n=r.onBeforeCompile;return r.onBeforeCompile=s=>{n(s),s.fragmentShader=s.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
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
          rimLight*rimLight*(1.-vShelter)*smoothstep(-.02,.07,coneSun.y);`)},r}function eo({root:e,low:t,light:o}){let r=yo(t),n=Mo(t),s=So(r,n,t),i=new je().copy(o?.sun??new je(.89,.1,.46)),f=To(Co([r,n],t),i,t);return r.mesh(e,"성산일출봉 · 분화구와 삼면 해식애",f,!0),n.mesh(e,"성산일출봉 · 아흔아홉 봉우리와 낙석",f,!0),s.mesh(e,"성산일출봉 · 억새 군락",new be({vertexColors:!0,side:Le})).receiveShadow=!0,({sun:l=o?.sun}={})=>{l&&i.copy(l)}}var{abs:St,sin:me,cos:We,max:Ze,min:_e,hypot:rt}=Math,Se=-60;function Fo(e){return we(new be({vertexColors:!0}),"seongsan-batdam-3",{field:!0,uniforms:{lanes:{value:e}},declarations:"uniform sampler2D lanes;",surface:`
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
    `})}function Bo(e,t){let o=new se,r=new se,n=new ve(8816787),s=[-5400,0,-4100,33,-2720,44,-1980,65,-1230,81,-460,101,180,122,580,148,880,169,1e3,187,1100,192,1160,187,1230,189,1420,156,1750,132,2300,99,3410,72,4100,32,4900,0];o.patch(t?108:168,t?6:10,(l,a)=>{let p=2*l-1,x=1120+5250*p*(.46+.54*St(p)),d=N(x*.006+a*2,4*a),b=N(x*.021+a*3,3*a),T=-3950+1940*a+96*d,G=Ke(x,s)+6*d+3*b+2*N(x*.053,6),L=$(G,-67,a**.81)+me(a*Math.PI)*(18*d+10*b)-104*P(.87,1,St(p)),k=ee(5396842,7960708,.38+.22*b+.31*d);k.lerp(new ve(13288637),.76*P(118,187,L+16*b+10*d)),o.v(T,L,x,k)},!0);let i=t?108:168;for(let l=0;l<=i;l++){let a=o.v(o.p[l*3]-470,-69,o.p[3*l+2],5527401);l&&o.f.push(l-1,a-1,a,l-1,a,l)}o.patch(t?68:108,3,(l,a)=>{let p=$(-3450,3790,l),x=N(p*.004,5+a),d=77+24*x+10*N(p*.018,7)-23*ye((p-914)/490),b=-2780+895*a+186*x,T=Se-13+d*(1-a**1.4)*P(0,.15,_e(l,1-l));o.v(b,T,p,ee(5397352,9539738,.2+.24*x+.55*a))},!0);for(let[l,a,p,x,d,b]of[[-1640,-3110,640,711,89,1],[-2210,-2410,740,490,103,3],[-1110,-1730,319,421,56,1],[-1520,-1260,383,430,77,5],[-1260,-1e3,284,283,54,4],[-2410,-975,520,745,104,2],[-2100,-423,420,412,82,0],[-1390,-317,272,312,49,2],[-2730,98,534,640,97,4],[-1740,341,377,356,60,3],[-1160,594,250,224,43,1],[-2120,1120,416,545,77,1],[-1510,1380,351,305,68,4],[-1120,1850,269,413,52,5],[-2220,2460,712,544,91,2],[-1640,3080,480,580,83,1],[-1160,3600,320,432,59,4]]){let T=P(1200,3300,rt(l,a)),G=T>.35;r.patch(t?G?12:14:G?18:25,t?G?3:4:G?5:6,(L,k)=>{let F=ie*L,g=me(F),B=We(F),m=N(7*B+k,7*g-k),c=k*(1+.09*me(3*F+l)+.052*m),M=ye((1-We(F-b))*4),A=1-P(.2,1,k)-.19*ye(k*5)-.26*M*ye((k-.37)*3),w=(d+12)*A*(1+k*(.16*g+.13*m)),I=ee(3161916,8290395,.36+.35*m+.23*g+.18*k);I.lerp(n,.56*T+.28*P(.42,1,k)),r.v(l+p*c*B,Se-9+w,a+x*c*g,I)},!0)}let f=new be({vertexColors:!0});o.mesh(e,"한라산 · 백록담 동릉",f),r.mesh(e,"제주 동부 · 오름군",f)}function to({root:e,low:t}){Bo(e,t);let o=Ge(385048),r=t?256:512,n=r/300,s=new Uint8Array(r*r*4),i=new Qe(s,r,r*2,Vt);i.magFilter=$e,i.minFilter=Ot,i.generateMipmaps=!0,i.needsUpdate=!0;let f=Fo(i);function l(h,C,u,S,_,y,R=1){let v=u-h,D=S-C,V=v*v+D*D||1,q=_e(r,Math.ceil((408+Ze(h,u)+_)*n)),J=_e(2*r,Math.ceil((448+Ze(C,S)+_)*n));for(let Z=Ze(0,Math.floor((448+_e(C,S)-_)*n));Z<J;Z++)for(let Q=Ze(0,Math.floor((408+_e(h,u)-_)*n));Q<q;Q++){let E=(Q+.5)/n-408-h,j=(Z+.5)/n-448-C,W=Ze(0,_e(1,(v*E+D*j)/V)),oe=2*(Z*r+Q)+y,re=(E-W*v)**2+(j-W*D)**2;s[oe]=Ze(s[oe],255*R*P(_*_,.2*_*_,re))}}let a=new se,p=new se,x=new se,d=new se,b=new ve(4209978),T=new ve(10589564),G=[-4520,-3110,-3220,-1710,-2090,-1230,-1530,-1090,-1190,-743,-880,-636,-645,-467,-522,-555,-400,-492,-306,-581,-129,-626,83,-604,236,-498,314,-405,405,-448,563,-525,744,-496,873,-307,947,-224,1040,-362,1114,-413,1310,-628,1530,-519,1820,-794,2260,-988,2980,-1338,4340,-2850];a.patch(t?14:26,t?68:116,(h,C)=>{let u=2*C-1,S=4400*u*(.16+.84*u*u),_=Ke(S,G)+23*N(.009*S,8)+12*N(.051*S,3),y=1-h,R=74*y+2770*y**3,v=_-R,D=N(v*.009,S*.01),V=N(v*.0021,S*.0028),q=5+R*.021+P(0,480,R)*(13*V+4*D),J=$(-5,q,P(0,20,R))-95*P(.76,1,y)-86*P(3550,4360,St(S)),Z=ee(7564360,3557694,.49+.41*D+.19*V);Z.lerp(S>120&&S<780?T:b,1-P(6,24,R)),a.v(v,Se+J,S,Z,P(7,29,R)*P(1140,112,R))}),a.patch(t?6:8,t?18:32,(h,C)=>{let u=36+350*C,S=-284-211*C+16*me(6*C)+(h-.5)*(56+29*We(7*C)+68*C*C),_=$(-5,3.5+.51*me(C*11),P(0,.26,_e(h,1-h)));a.v(S,Se+_,u,ee(4473664,8552549,.38+.4*N(u*.05,h*6)),.23)});let L=[-442,-330,-403,-368,-321,-355,-284,-397,-218,-362,-127,-386,-48,-348,29,-362,104,-309,132,-275,149,-251],k=[-442,-323,-415,-288,-362,-267,-339,-222,-296,-237,-228,-202,-187,-224,-115,-171,-74,-151,-29,-126,16,-127,54,-156,88,-158,118,-212,149,-243];function F(h){return[Ke(h,L)+6*N(h*.066,1),_e(-125,Ke(h,k)+5*N(h*.08,6))]}function g(h,C){let[u,S]=F(C),_=_e(h-u,S-h),y=4.2+1.06*N(.027*h,.021*C)+.51*me(.061*C+.016*h);return Se+$(-3,y,P(0,11,_))}a.patch(t?16:26,t?62:105,(h,C)=>{let u=$(-442,149,C),[S,_]=F(u),y=$(S,_,h-.065*me(ie*h)),R=g(y,u),v=.5+.39*N(.052*y,.049*u),D=ee(4344377,9667425,v).lerp(b,P(-55,-60,R));a.v(y,R,u,D,-.01-.81*P(-59,-55,R)*P(-.38,.43,N(y*.026,u*.018)))}),a.mesh(e,"성산리 · 광치기 · 신양만",f);let B=[-2050,-111,-1910,-295,-1720,-362,-1560,-324,-1400,-364,-1250,-252,-1130,-200,-1060,-45,-1010,74,-990,154],m=[-2050,-91,-1910,22,-1740,195,-1550,213,-1440,329,-1350,303,-1220,344,-1140,303,-1070,311,-1010,219,-990,165];p.patch(t?18:28,t?32:50,(h,C)=>{let u=-990-1060*(1-C)**1.52,S=Ke(u,B),_=Ke(u,m),y=$(S,_,h)+_e(10,(_-S)*.05)*N(u*.035,h*6),R=_e(h*(_-S),(1-h)*(_-S),u+2050,-990-u),v=rt((y-207)/209,(u+1084)/169),D=P(-1130,-1040,u),V=N(.025*y,.021*u),q=1-P(.16,1.11,v),J=7+5*N(.007*y,.006*u)+2*V+q*(37+4*V+9*D),Z=D*q,Q=$(44,J,P(.15,.32,v))+Z*(3*V+1.8*me(.19*y)),E=ee(5792067,10127450,.54+.31*V+.14*q),j=P(0,22-10*Z,R),W=ee(3682874,9465430,.42+.32*V+.22*me(y*.13));E.lerp(W,Z*(1-P(14,44,R))).lerp(b,1-P(1,12,R)),p.v(y,Se+$(-5,Q,j),u,E,(1-q)*P(7,32,R))}),p.mesh(e,"우도 · 쇠머리오름",f);function c(h,C,...u){let S=h.p.length/3;for(let _ of u)h.v(..._,C);h.f.push(S,S+1,S+2),u.length===4&&h.f.push(S,S+2,S+3)}let M=[4347241,4739154,3233137,7500139,4682350,6848659,10769722,9140582,4147281,5464923,3370128,8931124];function A(h,C,u,S,_,y,R,v,D,V,q,J=!1){let Z=We(_),Q=me(_),E=(ae,ce,Te)=>[C+Z*ae-Q*ce,Te,S+Q*ae+Z*ce],j=(ae,ce=0)=>[E(-y-ce,-R-ce,ae),E(y+ce,-R-ce,ae),E(y+ce,R+ce,ae),E(-y-ce,R+ce,ae)],W=j(u+v),oe=j(u-1.35);for(let ae=0;ae<4;ae++){let ce=(ae+1)%4;if(c(h,V,oe[ae],W[ae],W[ce],oe[ce]),h===x){let Te=h.c.length;for(let Re=1;Re<=3;Re++)h.c[Te-Re]*=.22,h.c[Te-9-Re]*=.22}}if(J){let ce=y+.045,Te=-R-.045,Re=(xt,at,ft)=>c(h,3425352,E(xt,Te,u+ft),E(xt,Te,u+v*.79),E(at,Te,u+v*.79),E(at,Te,u+ft));Re(-y*.76,y*.09,v*.34),Re(y*.28,y*.61,-.16),c(h,3425352,E(ce,-R*.54,u+v*.35),E(ce,-R*.54,u+v*.77),E(ce,R*.47,u+v*.77),E(ce,R*.47,u+v*.35))}let re=J?j(u+v,.19):W;if(!q)return c(h,D,re[0],re[3],re[2],re[1]);let Ue=E(-y*.62,0,u+v+q),Ce=E(y*.62,0,u+v+q);c(h,D,re[0],Ue,Ce,re[1]),c(h,D,re[1],Ce,re[2]),c(h,D,re[2],Ce,Ue,re[3]),c(h,D,re[3],Ue,re[0])}let w=[[3.6,-321,-416,-304,-356,-310,-300,-278,-245,-285,-186,-255,-125,-261,-63,-237,-12,-254,39,-283,80,-267,122],[2.7,-304,-356,-265,-324,-251,-272,-278,-245,-244,-210,-255,-125],[2.2,-310,-300,-353,-274,-341,-209,-285,-186,-325,-123,-309,-85,-261,-63],[2.7,-255,-125,-211,-106,-188,-67,-196,-33,-167,4,-184,48,-233,80,-283,80],[3.1,-140,-19,-161,-24,-196,-33,-237,-12,-282,-25,-327,-7,-312,44,-283,80],[2.2,-261,-63,-222,-81,-188,-67,-164,-48,-161,-24,-167,4,-210,21,-237,-12],[2.3,-254,39,-210,21,-184,48,-197,86,-233,80,-267,122],[1.8,-325,-123,-297,-54,-282,-25,-254,39,-312,44],[1.7,-211,-106,-222,-81,-196,-33,-210,21,-233,80]],I=[],O=[],U=[],z=[];for(let[h,...C]of w)for(let u=2;u<C.length;u+=2){let S=C[u-2],_=C[u-1],y=C[u],R=C[u+1],v=rt(y-S,R-_),D=(y-S)/v,V=(R-_)/v;I.push({x:S,z:_,c:D,s:V,len:v,r:h}),l(S,_,y,R,h+1.1,1,.93),l(S,_,y,R,h,0,h>3?.76:1)}function X(h,C,u){let[S,_]=F(C);if(h<S+13+u||h>_-13-u||C>122||C<-392)return!1;for(let y of I){let R=h-y.x,v=C-y.z,D=Ze(0,_e(y.len,y.c*R+y.s*v));if((R-D*y.c)**2+(v-D*y.s)**2<(u+y.r*.84)**2)return!1}for(let y of O)if((y.x-h)**2+(y.z-C)**2<(u+y.r+.55)**2)return!1;return O.push({x:h,z:C,r:u}),!0}let Y=Ge(2105);for(let{x:h,z:C,c:u,s:S,len:_,r:y}of I)for(let R of[-1,1]){let v=(q,J)=>[h+u*q-R*S*J,C+S*q+R*u*J],D=4+o()*6,V=M[Math.floor(o()*M.length)];for(;D<_-3;){let q=C<-235&&o()<.43,J=o()<.28,Z=(q?5:2.35)+o()*2.25,Q=1.63+o()*1.16,E=rt(Z,Q),j=y+E+1+o()*3,[W,oe]=v(D,j),re=D;if(D+=E*2+1.2+o()*3.1,o()<.22){X(W,oe,3)&&U.push([W,oe,u,S]),D+=o()*10;continue}if(!X(W,oe,E))continue;let Ue=g(W,oe),Ce=W>-236&&St(oe)<121,ae=Math.atan2(S,u)+(J?Math.PI/2:0)+.31*(o()-.5),ce=!q&&o()<.32,Te=ce&&o()<.49,Re=(Te?4.65:q?3.05:1.85)+o()*1.24,xt=ce?ee(5536114,12627601,o()):o()<.36?V:M[Math.floor(o()*M.length)],at=ee(6642768,14207406,.18+.81*o()),ft=ce?0:.52+Q*o()*.48,lo=Y()<(Ce?.93:.55)||Te||q,[st,ct]=v(re+1,j+E+3.4),xo=!ce&&re%3<1.35&&X(st,ct,2.92);if(t&&!lo)continue;let It=We(ae)*Z,Nt=me(ae)*Z;l(W-It,oe-Nt,W+It,oe+Nt,Q+2.1,1),A(x,W,Ue,oe,ae,Z,Q,Re,xt,at,ft,Ce||!t&&W>-285),Te&&A(x,W+.38,Ue+Re,oe-.44,ae,Z*.47,Q*.52,1.08,9800567,at,0),xo&&(A(x,st,g(st,ct),ct,ae+1.54,2.44,1.45,1.85,V,9732716,.54,Ce),l(st,ct,st,ct,4,1)),(Ce||!t&&re%4<1)&&z.push([...v(re-E,y+1),...v(re+E-1,y+1)])}}for(let h of[[-146,-15,-151,-7,-153,7,-146,16],[-151,-29,-158,-32,-159,-44],[-160,14,-166,27,-166,39],[-179,-78,-193,-91,-197,-106],[-317,-36,-335,-47,-328,-71],[-281,7,-297,22,-303,34],[-268,-100,-285,-114,-304,-120],[-239,-161,-247,-181,-230,-194]])for(let C=2;C<h.length;C+=2)z.push(h.slice(C-2,C+2));for(let[h,C,u,S]of z){let _=rt(u-h,S-C),y=(C-S)/_,R=(u-h)/_,v=Math.ceil(_/(t?4:h>-190?1.45:2.7));l(h,C,u,S,1.78,1);for(let D=0;D<=v;D++){let V=$(h,u,D/v),q=$(C,S,D/v),J=g(V,q),Z=1.05+.24*N(V*2,q),Q=.15*me(V+q),E=x.v(V+y*(Q-.56),J-.63,q+R*(Q-.56),2369063);x.v(V+y*Q,J+Z,q+R*Q,ee(4079676,8879717,.5+N(V,q))),x.v(V+y*(Q+.56),J-.63,q+R*(Q+.56),2565666),D&&x.f.push(E-3,E-2,E,E,E-2,E+1,E-2,E-1,E+1,E+1,E-1,E+2)}}let K=new be({vertexColors:!0});function ne(h,C){let u=[],S=[],_,y;for(let v=0;v<h.length;v+=2){let D=h[v],V=h[v+1],q=(h[v+2]??D)-D,J=(h[v+3]??V)-V,Z=rt(q,J),Q=Z?-J/Z:_,E=Z?q/Z:y;v||(_=Q,y=E);let j=C/(1+_*Q+y*E);for(let W of[-1,1]){let oe=D+W*j*(_+Q),re=V+W*j*(y+E);u.push([oe,Se+1.21,re]),S.push([oe,Se-1,re])}_=Q,y=E,v&&(c(d,10130309,u[v-2],u[v-1],u[v+1],u[v]),c(d,5855060,S[v-2],u[v-2],u[v],S[v]),c(d,5855060,S[v+1],u[v+1],u[v-1],S[v-1]))}let R=u.length-1;c(d,5855060,S[R-1],u[R-1],u[R],S[R])}ne([-311,-404,-291,-478,-208,-524,-165,-509],2.1),ne([-256,-327,-196,-379,-193,-436,-157,-463],1.8),ne([-303,-389,-245,-434],3.3),ne([-339,-367,-388,-414,-435,-413],1.9);function pe(h,C,u,S,_){let y=(R,v,D,V,q)=>d.pole([h,C+R*S,u],[h,C+v*S,u],D*S,V*S,q,8,!0);y(-.13,.7,.18,.115,_),y(.69,.76,.16,.16,_),y(.76,.91,.085,.085,4474704),y(.91,1,.12,.018,_)}pe(-165,Se+1.21,-509,5.3,11552566),pe(-157,Se+1.21,-463,4.7,14143932),pe(207,Se+44,-1084,7.3,14604488),A(d,198,Se+43,-1089,.24,4,2.6,3.7,9656128,14076853,.92);function H(h,C,u,S,_){let y=We(u)*S,R=me(u)*S,v=(j,W,oe)=>[h+y*j-R*W,Se+S*oe,C+R*j+y*W],D=[v(-5,-1.47,1),v(2.5,-1.61,1.07),v(5.9,0,1.66),v(2.5,1.61,1.07),v(-5,1.47,1)],V=[v(-4.6,-1,-.65),v(2,-1.1,-.65),v(4.4,0,-.65),v(2,1.1,-.65),v(-4.6,1,-.65)];for(let j=0;j<5;j++){let W=(j+1)%5;c(d,_,V[j],D[j],D[W],V[W])}c(d,13616545,D[0],D[4],D[3],D[1]),c(d,15063230,D[1],D[3],D[2]);let q=(j,W,oe)=>[v(.54-W,-oe,j),v(.54+W,-oe,j),v(.54+W,oe,j),v(.54-W,oe,j)],J=q(.94,1.78,1.15),Z=q(1.98,1.56,1.04),Q=q(2.75,1.49,1);for(let j=0;j<4;j++){let W=(j+1)%4;c(d,16050642,J[j],Z[j],Z[W],J[W]),c(d,2505545,Z[j],Q[j],Q[W],Z[W])}let E=q(2.75,1.8,1.24);c(d,15657173,E[0],E[3],E[2],E[1]),d.pole(v(-.45,0,2.7),v(-.45,0,5.7),.15*S,.1*S,14669759,4),t||d.pole(v(-1.72,0,1),v(-4.9,0,3.94),.12*S,.09*S,11962186,4)}let he=[[-236,-431,.83,1.13],[-247,-423,.68,.96],[-255,-416,.78,.98],[-271,-425,-2.1,1.13],[-237,-360,-2.37,.87],[-220,-376,-2.2,1],[-205,-414,3.06,1.22],[-208,-429,-.23,.94],[-178,-490,.34,1.26],[-134,-367,1.12,1.07],[-99,-224,-.25,.88],[-244,189,.57,.95],[-122,282,-.95,1.12]];for(let[h,C]of he.entries())t&&(h===1||h===4||h===7)||H(...C,[1987422,3364217,9781296,3503754,4612954][h%5]);d.mesh(e,"성산항 · 방파제와 어선 · 우도등대",K);let xe=new se;for(let[h,C,u,S,_]of[[-163,-293,16,8,3],[-146,-301,6,5,1.7],[-238,-577,13,21,4],[-265,-602,6,11,2],[-410,66,21,11,2.3],[-335,231,18,8,2],[-182,206,12,19,3.6],[-188,233,6,9,1.9],[-268,806,34,28,6],[-303,-1187,30,16,3.6]])xe.patch(t?11:17,3,(y,R)=>{let v=y*ie,D=We(v),V=me(v),q=N(4*D,4*V+h),J=R*(1+.2*q+.12*me(v*3));xe.v(h+u*J*D,Se+$(_,-2,R**1.6)+_*R*.46*q,C+S*J*V,ee(3684408,7827546,.31+.35*q+.24*(1-R)))},!0);xe.mesh(e,"여 · 현무암초",K);for(let[h,C,u,S]of[...U,[-149,-7,0,1],[-155,20,.3,1],[-166,-62,.6,1],[-189,-85,1,.5],[-321,-47,1,.3],[-286,13,-1,1],[-302,-107,1,.2]]){let _=1.7+o()*2.8,y=t?2:4;for(let R=0;R<y;R++){let v=(R-(y-1)*.5)*2.25,D=h+u*v,V=C+S*v,q=g(D,V),J=_*(.54+.53*o()),Z=ee(2442296,7633212,o());l(D,V,D,V,J+1.54,1);let Q=x.p.length/3,E=t?5:7;for(let j=0;j<E;j++){let W=ie*j/E,oe=J*(.72+.46*o()),re=oe*We(W),Ue=oe*me(W);x.v(D+re,q-.62,V+Ue,1583393),x.v(D+re-.43,q+J*(.48+.47*o()),V+Ue*.87,Z);let Ce=Q+2*j,ae=Q+2*((j+1)%E);x.f.push(Ce,Ce+1,ae,ae,Ce+1,ae+1),j>0&&j<E-1&&x.f.push(Q+1,ae+1,Ce+1)}}}let te=x.mesh(e,"성산리 · 슬레이트 지붕과 방풍림",K);te.geometry.computeBoundingBox();let fe=new ut,Ae=new dt;function ge(h,C){fe.setFromProjectionMatrix(Ae.multiplyMatrices(C.projectionMatrix,C.matrixWorldInverse)),te.visible=fe.intersectsBox(te.geometry.boundingBox)}return ge.dispose=()=>i.dispose(),ge}function oo(e,t,o,r){let n=Ge(70611),s=[],{sin:i,cos:f,abs:l}=Math,a=we(new be({vertexColors:!0,side:Le}),"seong-treads-1",{surface:`
  vec2 p=vStoneP.xz;
  float rings=grit(vec2(62.*p.x+1.8*grit(p*4.),p.y*2.2));
  diffuseColor.rgb*=.98+.26*rings+.17*grit(p*13.)+.14*grit(p*3.8);
 `}),p=(F,g,B,m=!1)=>{let c=F.mesh(e,"성산 · "+g,B);c.receiveShadow=!0,c.geometry.computeBoundingBox(),s.push({m:c,detail:m})},x=new be({vertexColors:!0,side:Le});function d(F,g,B,m,c,M,A=1){let w=F.v(...g,M);F.v(...B,M);let I=M.clone().multiplyScalar(A);F.v(...m,I),F.v(...c,I),F.f.push(w,w+1,w+2,w,w+2,w+3)}function b(F,g,B=0,m=.39){let c=le(F)+g*(Me(F)+m);return[-F,Ie(F,c)+B,c]}for(let[F,g]of[[11.75,16],[16,40],[40,64],[64,88],[88,108],[108,117.5]]){let B=new se,m=new se,c=new se,M=Math.round((g-F)*4);for(let A=0;A<M;A++){let w=F+A*.25,I=w+.25,O=w+.125,U=ee(7820091,11831395,.19+.55*n()),z=(H,he,xe=0)=>{let te=le(H)+he*(Me(H)+.52);return[-H,Ie(O,te)+.011+xe,te]},X=z(w,-1),Y=z(w,1),K=z(I,1),ne=z(I,-1),pe=U.clone().multiplyScalar(.44);d(B,X,Y,K,ne,U,.93),d(B,ne,K,z(I,1,-.25),z(I,-1,-.25),pe,.58);for(let H of[-1,1])if(d(B,z(w,H),z(I,H),z(I,H,-1.85),z(w,H,-1.85),pe,.28),!t){let[he,xe,te]=z(O,H);c.pole([he,xe,te-H*.32],[he,xe+.009,te-H*.32],.024,.019,5129273,6,!0)}if(c.pole(ne,K,.011,.011,4731944,4),A%4===0&&w>=12.25)for(let H of[-1,1]){let he=b(w,H,-.34),xe=b(w,H,.97);m.pole(he,xe,.073,.065,5652785,6,!0),c.pole(b(w,H,.83),b(w,H,.9),.072,.073,3685433,6),c.pole(b(w,H,.93),b(w,H,.96),.068,.068,13346933,6)}}for(let A of[-1,1])for(let w=Math.max(F,12.25);w<g;w+=.5){let I=Math.min(g,w+.5);for(let[O,U,z]of[[.97,.053,10057302],[.61,.017,6840921],[.31,.014,6840921],[-.1,.09,5454122]])m.pole(b(w,A,O),b(I,A,O),U,U,z,t?4:6)}if(g>pt)for(let A of[.32,.63,.97])m.pole(b(g,-1,A),b(g,1,A),.04,.04,8675907,6);if(g>pt)for(let A=-27;A<=-11;A+=2)m.pole([-g,Ie(g,A)-.23,A],[-g,Ie(g,A)+.97,A],.075,.065,6375222,6,!0);p(B,"서녘 계단과 전망 데크",a),p(m,"계단 손스침",x),p(c,"디딤판 쇠못과 이음매",x,!0)}let T=new se,G=new se;for(let[F,g,B,m]of[[39,1,8,2.4],[36,1,5,1.65],[44,1,3,1.9],[65,-1,5.4,2.1],[88,1,4,2.3],[92,1,3,1.8],[23,-1,4.2,1.9]]){let c=-F,M=le(F)+g*(Me(F)+m+3.8),A=Ie(F,M)-2.8,w=t?14:25;T.patch(t?11:18,w,(I,O)=>{let U=I*ie,z=f(U),X=i(U),Y=N(O*18,F),K=m*(1-.62*O+.14*N(z*3+F,X*4+O)+.13*Y)*(1-O**12),ne=ee(3945775,11637358,.53+.41*Y+.28*N(z*6+O*8,X*4)).multiplyScalar(.7+.32*O+.09*z);T.v(c+z*K+.5*O,A+O*(B+3)+K*.18*X,M+X*K*.78,ne)},!0)}for(let F=0;F<(t?540:1050);F++){let g=18+97*n(),B=-g,m=n()>.5?1:-1,c=le(g)+m*(Me(g)+1.5+n()**2*11),M=o(B,c),A=.24+.68*n();if(F%4===0){r.push([B,M-.12,c,.72*A,A,.88*A,n()<.5?5325623:7563093,n()*ie]);continue}for(let w=0;w<(t?5:10);w++){let I=n()*ie,O=.022+.024*n(),U=A*(.42+n()),z=.36*f(I),X=.35*i(I),Y=G.v(B+z*.23-O,M-.24,c+X*.23,5522984);G.v(B+z*.23+O,M-.23,c+X*.23+.02,8026171),G.v(B+z+.18,M+U,c+X,n()<.24?15191200:12362849),G.f.push(Y,Y+1,Y+2)}}for(let[F,g,B]of[[108,-1,15],[108,1,15],[84,1,7]])for(let m=0;m<4;m++)for(let c=0;c<B;c++){let M=F+c*.57+.27*(m%2),A=le(M)+g*(Me(M)+1.1+.09*n());r.push([-M,Ie(M,A)-.35+m*.23,A,.32+n()*.06,.18,.3,n()<.64?4210489:7498077,n()*.5])}p(T,"선바위의 풍화 단면",a),p(G,"바위틈의 마른 풀",x,!0);let L=new se,k=Xe(-114,-19)+.028;for(let F=0;F<64;F++){let g=ie*F/64,B=ie*(F+1)/64,m=(M,A)=>[-114+A*f(M),k,-19+A*i(M)],c=ee(13015377,15718820,n());d(L,m(g,1.81),m(g,1.87),m(B,1.87),m(B,1.81),c),F%8===0&&d(L,m(g-.28,.39),m(g,F%16?1.06:1.68),m(g+.28,.39),m(g,0),c,.62)}return p(L,"서쪽 들머리 방위표",x,!0),(F,g,B)=>{for(let{m,detail:c}of s){let M=m.geometry.boundingBox;m.visible=g.intersectsBox(M)&&(!c||M.distanceToPoint(F.position)<(t||B<.75?20:36)+(m.visible?4:0))}}}var Ao=[["서쪽 등산로",[8,9,10,11]],["정상과 분화구",[3,2]],["북쪽 바닷길",[4,6,5]],["남쪽 절벽길",[1,7,0]]],{hypot:ro,abs:no}=Math;function ao(){let e,t=()=>{e?.remove(),e=null};function o(r,n){r.clear(),t();let s=e=document.createElement("dialog");s.id="seongsanTrail",s.setAttribute("aria-labelledby","summitTitle"),s.innerHTML=`<style>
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
  </style><header><button type="button" autofocus>닫기</button><h2 id="summitTitle">성산일출봉 산책</h2><p>목적지를 고르면 걸어가요. 직접 움직이면 멈춰요.</p></header>`,s.querySelector("button").onclick=()=>s.close(),s.onclose=()=>{e===s&&t()};let i=n.x<-20?[1,0,2,3]:[0,1,2,3];for(let l of i){let[a,p]=Ao[l],x=document.createElement("h3");x.textContent=a,s.append(x);for(let d of p){let b=tt[d],T=document.createElement("button"),G=document.createElement("span");T.dataset.stop=d,T.textContent=b.title;let L=Lt(n,b).reduce((F,g,B,m)=>{let c=m[B-1]||n;return F+ro(g.x-c.x,g.z-c.z)},0),k=Math.round(Xe(b.x,b.z)-Xe(n.x,n.z));L<.15?(G.textContent="현재 위치",T.dataset.here=""):G.textContent=(no(k)>1?`${k>0?"↑":"↓"} ${no(k)} m  ·  `:"")+Math.ceil(L)+" m",T.append(G),T.onclick=()=>{s.close(),r.walk(b)},s.append(T)}}let f=document.createElement("footer");f.textContent="↑ 오르막   ↓ 내리막  ·  게임 속 높이 차와 이동 거리예요.",s.append(f),document.body.append(s),s.showModal()}return{label:"성산 산책",route:Lt,open:o,outlook:r=>tt.find((n,s)=>s!==3&&ro(r.x-n.x,r.z-n.z)<1.3),dispose:t}}var Qo=Object.freeze({latitude:36.0767677,longitude:129.5687222}),kt=Math.PI/180,Pt=16/60*kt,$o=-50/60*kt;var Yo=9*36e5,{sin:Jo,cos:er,tan:_o,atan2:tr,asin:or,sqrt:rr,floor:nr}=Math;function Go(e){return 1.02/(60*_o((e+10.3/(e+5.11))*kt))}var ar=34/60/Go(-50/60);var so=`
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
`;var Et=512;function Ro(e,t,o){let r=t?384:640,n=r/Et,s=new Uint8Array(r*r).fill(255);function i(l){let[a,p]=l.at(-1);for(let[x,d]of l){let b=Math.ceil(2*n*Math.hypot(x-a,d-p));for(let T=0;T<b;T++){let G=Math.floor(r/2+n*(a+(x-a)*T/b)),L=Math.floor(r/2+n*(p+(d-p)*T/b));G>=0&&G<r&&L>=0&&L<r&&(s[L*r+G]=0)}a=x,p=d}}i(Array.from({length:512},(l,a)=>e(a*Math.PI/256)));for(let{geometry:l}of o){let a=l.attributes.position.array,p=l.index?.array;for(let x=0;x<(p?.length??a.length/3);x+=3){let d=3*(p?p[x]:x),b=3*(p?p[x+1]:x+1),T=3*(p?p[x+2]:x+2);if(a[d+1]<-60==a[b+1]<-60&&a[d+1]<-60==a[T+1]<-60)continue;let G=[];for(let[L,k]of[[d,b],[b,T],[T,d]])if(a[L+1]<-60!=a[k+1]<-60){let F=(-60-a[L+1])/(a[k+1]-a[L+1]);G.push([a[L]+F*(a[k]-a[L]),a[L+2]+F*(a[k+2]-a[L+2])])}i(G)}}for(let l of[1,-1]){let a=l*r;for(let p=l>0?r+1:s.length-r-2;p>=r+1&&p<s.length-r-1;p+=l)s[p]=Math.min(s[p],s[p-l]+3,s[p-a]+3,s[p-a-l]+4,s[p-a+l]+4)}let f=new Qe(s,r,r,mt);return f.magFilter=f.minFilter=$e,f.needsUpdate=!0,f}var zt=9e3;function Lo(e){let t=e?34:55,o=[];for(let i=0;i<=t;i++)o.push(220*i/t);for(let i=7;o.at(-1)+i<zt;i*=1.41)o.push(o.at(-1)+i);o.push(zt);let r=o.slice(1).reverse().map(i=>-i).concat(o),n=r.length,s=new jt(1,1,n-1,n-1);for(let i=0;i<n;i++)for(let f=0;f<n;f++)s.attributes.position.setXYZ(i*n+f,r[f],0,r[i]);return s.deleteAttribute("uv"),s.deleteAttribute("normal"),s.computeBoundingSphere(),s}var wo=`
 #include <common>
 #include <logdepthbuf_pars_vertex>
 ${so}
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
  if(max(abs(p.x),abs(p.y))>=${zt}.0)surface.y=cameraPosition.y;
  gl_Position=projectionMatrix*viewMatrix*vec4(surface,1.);
  #include <logdepthbuf_vertex>
 }
`,Do=`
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
  float gap=reach*texture2D(coast,.5+p/${Et}.0).r;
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
`;function co(e,t,o){let{root:r,site:n,low:s,light:i,scene:f}=e,l=Ro(t,s,o),a=f.getObjectByName("Local atmosphere")?.material.uniforms.field.value.clone(),p={coast:{value:l},reach:{value:85*Et/l.image.width},field:{value:a??null},horizon:{value:null},seconds:{value:0},sunlight:{value:i.sun},solarRGB:i.solarRGB,airColor:{value:new ve(10001582)},airDensity:{value:32e-5},beam:{value:0}},x=new Wt({uniforms:p,defines:s?{SMALL:1}:{},vertexShader:wo,fragmentShader:Do}),d=new ht(Lo(s),x);d.name="성산 · 제주 해협",d.userData.noHorizon=!0,d.position.y=-60,d.onBeforeRender=()=>{p.horizon.value=f.environment},r.add(d);function b({t:T=i.clock.value,sun:G=i.sun},L){p.seconds.value=T,p.sunlight.value=G;let k=Math.asin(Tt.clamp(G.y,-1,1)),F=n.horizon?.(Math.atan2(G.z,G.x))??0;p.beam.value=Tt.smoothstep(k-Math.max(0,F),-Pt,Pt),f.fog&&(p.airColor.value.copy(f.fog.color),p.airDensity.value=f.fog.density??32e-5)}return b.dispose=()=>{p.horizon.value=null},b}var{sin:lt,cos:ko,abs:Ne,min:Ct,max:io}=Math;function nt(e,t){let o=Ct(qe,io(Ee,-t)),r=e-de(o),n=Ne(o+10),s=io(0,Ne(r)-Fe(o)-.55),i=Ne(o+t),f=et(e,-o);if(!s&&!i)return f;let l=N(.069*e,.081*t)+.38*N(.28*e,.19*t)+.11*N(.84*e,.52*t),a=r>0,p=P(52,94,n),x=a?$(41,19,p):104+.13*o,d=P(0,x,s+l*Ct(4,.14*s)),b=$(f,-64+l*4,d)+Ct(1,.11*s)*(l*3.6+.74*lt(t*.33+e*.08));if(e>=-12||e<=-136||t>19||t<-54)return $(b,-68+l*3,P(0,17,i));let T=-e,G=Ne(t-le(T))-Me(T),L=P(0,4,s)*P(12,17,T)*P(136,117,T)*P(21,3,G),k=Ie(T,t)-1.29+P(1,10,G)*(2.6*l+1.6*lt(e*.24+t*.42));return $($(b,k,L),-68+l*3,P(0,17,i))}function Po({root:e,stone:t,low:o,rock:r,light:n},s){let i=Ge(23731),f=[],l=[],a=[],p=we(t(16777215,1.42),"seongsan-path-1",{field:!0,surface:`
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
 `}),x=we(new be({vertexColors:!0,side:Le}),"jeju-eulalia-1",{field:!0,uniforms:{breeze:n.clock},declarations:"uniform float breeze;",motion:`
   float gust=.42+.29*sin(2.2*breeze+.51*position.z+.71*position.x)+.21*sin(3.75*breeze+.89*position.x);
   transformed.xz+=vField*vField*vec2(.27,.09)*gust;
 `}),d=o?14:22,b=o?13:19;function T(g,B,m){let c=new se,M=o?43:56;c.patch(d+M+b,m?14:2*(B-g),(w,I,O)=>{let U=$(g,B,I),z=Fe(U)+.44,X=de(U),Y=-U-(m||0)*20*(m<0?1-I:I),K=O<M?-z-145*((M-O)/M)**1.32:O>d+M?z+50*((O-d-M)/b)**2:z*(2*(O-M)/d-1),ne=X+K,pe=nt(ne,Y),H=N(.47*ne,.5*Y)+.32*N(1.7*ne,2.1*Y),he=N(ne*.093,Y*.083),xe=Ne(K)-z,te=P(1.45,z-.93,Ne(K)+.44*H),fe=ee(5456437,12950122,.49+.23*H).lerp(ee(4476969,12887641,.44+.37*he+.28*H),te);fe.lerp(ee(2959913,9006416,.54+.35*he+.22*H),P(2.3,13,xe)*(.52+.48*P(-.5,.3,H))),fe.multiplyScalar((.93+.14*H)*(1-.35*P(-51,-60,pe))*(1-.3*P(-1,.2,xe)*P(2,.4,xe))),c.v(ne,pe,Y,fe,K)},!0);let A=c.mesh(e,"성산 · 서쪽 탐방로",p);A.receiveShadow=!0,A.geometry.computeBoundingBox(),f.push(A),s.push(A)}T(Ee,Ee,-1),T(qe,qe,1);let G=we(new Ht({vertexColors:!0,roughness:.84,side:Le}),"jeju-weathered-rail",{surface:`
  vec2 p=vStoneP.xz+vStoneP.y*.13;
  diffuseColor.rgb*=.91+.26*grit(p*21.)+.23*grit(vec2(p.x*60.,vStoneP.y*4.+p.y*3.));
 `});for(let g=Ee;g<qe;g+=25){let B=g+25;T(g,B);let m=new se,c=new se;for(let w of[-1,1]){let I;for(let O=0;O<=16;O++){let U=$(g,B,O/16),z=de(U)+w*(Fe(U)+.43),X=nt(z,-U),Y=[z,X+.85,-U];if(w<0&&Ne(U-24)<3.35){I=null;continue}if((O||g===Ee)&&(m.pole([z,X-.26,-U],Y,.084,.078,6309686,6,!0),m.pole([z,X+.77,-U],[z,X+.82,-U],.081,.085,5130304,6)),I)for(let K of[0,.37]){let ne=[I[0],I[1]-K,I[2]],pe=[z,Y[1]-K,-U],H=K?.014:.045;m.pole(ne,pe,H,H,K?8416337:8807494,o?4:6)}I=Y}for(let O=0;O<(o?110:246);O++){let U=$(g,B,i()),z=Fe(U)+.14+i()**2*5.8,X=de(U)+w*z,Y=-U,K=nt(X,Y)-.035;if(w<0&&Ne(U-24)<3.5)continue;let ne=.55+.32*N(.25*X,.32*Y)+.32*i(),pe=ee(6706220,11965516,i());for(let H=0;H<(o?4:7);H++){let he=ie*i(),xe=.07+.24*i(),te=ne*(.35+.73*i()),fe=.18*xe+.026,Ae=.018+.012*i(),ge=xe*ko(he),h=xe*lt(he),C=X+ge*.3,u=Y+h*.3,S=pe.clone().multiplyScalar(1.28),_=c.v(C-Ae,K,u-fe*.25,pe,0);if(c.v(C+Ae,K,u+fe*.25,pe,0),c.v(C+ge*.31-Ae*.5,K+te*.66,u+h*.31,S,te*.5),c.v(C+ge*.31+Ae*.5,K+te*.66,u+h*.31,S,te*.5),c.v(C+ge,K+te,u+h,S,te),c.f.push(_,_+1,_+2,_+1,_+3,_+2,_+2,_+3,_+4),!H&&i()<.63){let y=c.v(C+ge,K+te-.03,u+h,13741945,te);c.v(C+ge+.062,K+te+.12,u+h+.035,16770223,te+.12),c.v(C+ge+.024,K+te+.14,u+h-.02,16178607,te+.14),c.v(C+ge+.12,K+te+.23,u+h+.07,16773070,te+.23),c.f.push(y,y+1,y+2,y+2,y+1,y+3)}}}}let M=m.mesh(e,"성산 · 나무 난간",G,!0);M.geometry.computeBoundingBox(),f.push(M);let A=c.mesh(e,"성산 · 바람에 휘는 참억새",x);A.geometry.computeBoundingBox(),A.geometry.boundingBox.expandByScalar(.48),l.push([g+12.5,A])}for(let[g,B]of[[-141,-118],[-80,-59],[-19,20],[67,89],[117,144]])for(let m=0;m<3;m++)for(let c=g+.32*(m%2);c<B;c+=.61){let M=N(.38*c,m),A=N(.63*c,5),w=.28+i()*.092,I=de(c)-Fe(c)-1.24+.16*lt(c*.7)+.09*M,O=nt(I,-c),U=.155+i()*.043,z=i()+.23*A;m===2&&(A<-.61||Ct(c-g,B-c)<.58)||a.push([I,O+.084+.235*m+.041*M,-c+.073*M,w*(1.12-.102*m),U*(1.12-.08*m+.13*M),.43+.065*M,z<.27?3618871:z<.65?5328971:z<.94?6905681:8749149,.23*lt(c)+.41*M])}for(let g=0;g<(o?490:990);g++){let B=$(Ee,qe,i()),m=de(B)+(i()<.67?1:-1)*(Fe(B)+1.55+19*i()**2),c=nt(m,-B),M=.18+.96*i()**2;m>5&&m<18&&B>-13&&B<-3||c>-62&&(-m<9||Ne(le(-m)+B)>Me(-m)+1.5)&&a.push([m,c-.11,-B,M,.86*M,.78*M,i()<.64?5261374:7562325,i()*ie])}let L=oo(e,o,nt,a);r(a);let k=new ut,F=new dt;return({quality:g},B)=>{k.setFromProjectionMatrix(F.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse)),L(B,k,g);for(let m of f)m.visible=k.intersectsBox(m.geometry.boundingBox);for(let[m,c]of l)c.visible=Ne(B.position.z+m)<(g<.75?30:o?44:62)+(c.visible?6:0)&&k.intersectsBox(c.geometry.boundingBox)}}function po(e){let t=eo(e),o=to(e),r=[],n=Po(e,r),s=co(e,Yt,r),i=ao();return{height:Xe,nav:Xt,trail:i,photo:{...tt[2],first:!0},offset:-5.7,tick(f){n(f,e.camera),t?.(f,e.camera),o?.(f,e.camera),s?.(f,e.camera)},dispose(){i.dispose(),s?.dispose?.(),o?.dispose?.(),t?.dispose?.()}}}worldResult=po(worldContext);worldResult.schedule={dawn:1798755132179,rise:1798756572179,contact:1798756572179,full:1798756773229,end:1798757266055};
return worldResult}
