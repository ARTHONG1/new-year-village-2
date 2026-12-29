/*seongsan*/export function build(worldContext){let worldResult;
var Tt=Object.defineProperty;var bt=(e,o,t)=>o in e?Tt(e,o,{enumerable:!0,configurable:!0,writable:!0,value:t}):e[o]=t;var _e=(e,o,t)=>bt(e,typeof o!="symbol"?o+"":o,t);var Je=$("BufferGeometry");var te=$("Color");var Re=$("DataTexture");var he=$("DoubleSide");var et=$("Float32BufferAttribute");var tt=$("Frustum");var Le=$("LinearFilter");var Ne=$("MathUtils");var ot=$("Matrix4");var we=$("Mesh");var re=$("MeshLambertMaterial");var rt=$("MeshStandardMaterial");var nt=$("PlaneGeometry");var De=$("RedFormat");var at=$("ShaderMaterial");var fe=$("Vector3");function $(e){return worldContext.T[e]}var Wt=Math.PI/180,Q=2*Math.PI,z=(e,o,t)=>e+t*(o-e),ge=e=>Math.max(0,Math.min(e,1)),ce=e=>Math.exp(-e*e);function G(e,o,t){let r=ge((t-e)/(o-e));return r*r*(3-2*r)}function ve(e,o){let t=2;for(;t<o.length&&e>o[t];)t+=2;return t===o.length?o[t-1]:z(o[t-1],o[t+1],ge((e-o[t-2])/(o[t]-o[t-2])))}function le(e){return()=>(e=1664525*e+1013904223>>>0)/4294967296}function Pe(e,o){let t=Math.imul(e,1261560445)^Math.imul(o,472329787),r=Math.imul(t^t>>>14,2146121005);return(Math.imul(r^r>>>15,2221713035)>>>0)/2147483648-1}function L(e,o){let t=Math.floor(e),r=Math.floor(o),p=G(t,t+1,e),a=G(r,r+1,o);return z(z(Pe(t,r),Pe(t+1,r),p),z(Pe(t,r+1),Pe(t+1,r+1),p),a)}var W=(e,o=e,t=0,r=1)=>new te(e).lerp(new te(o),ge(t)).multiplyScalar(r),K=class{constructor(){_e(this,"p",[]);_e(this,"c",[]);_e(this,"f",[]);_e(this,"data",[])}v(o,t,r,p,a){let n=this.p.length/3;return this.p.push(o,t,r),typeof p=="number"&&(p=new te(p)),this.c.push(p.r,p.g,p.b),a!==void 0&&this.data.push(a),n}patch(o,t,r,p=!1){let a=o+1;for(let n=0;n<=t;n++)for(let i=0;i<=o;i++){if(r(i/o,n/t,i,n),!i||!n)continue;let c=this.p.length/3-1,s=c-(p?1:a),l=c-(p?a:1);this.f.push(c,s,l,s,c-a-1,l)}}pole(o,t,r,p,a,n=5,i=!1){let c=new fe(t[0]-o[0],t[1]-o[1],t[2]-o[2]).normalize(),s=Math.abs(c.z)<.91?new fe(0,0,1):new fe(1,0,0);s.cross(c).normalize();let l=new fe().crossVectors(c,s),h=this.p.length/3;for(let m=0;m<n;m++){let g=Q*m/n,v=Math.cos(g),M=Math.sin(g),C=s.x*v+l.x*M,D=s.y*v+l.y*M,_=s.z*v+l.z*M,T=this.v(o[0]+C*r,o[1]+D*r,o[2]+_*r,a);this.v(t[0]+C*p,t[1]+D*p,t[2]+_*p,a);let F=h+2*((m+1)%n);this.f.push(T,F,T+1),p>0&&this.f.push(F,F+1,T+1),i&&m>0&&m+1<n&&this.f.push(h,F,T,h+1,T+1,F+1)}}mesh(o,t,r,p=!1){let a=new Je,n=(s,l,h)=>a.setAttribute(s,new et(l,h));n("position",this.p,3),n("color",this.c,3),this.data.length&&n("field",this.data,1),a.setIndex(this.f),a.computeVertexNormals();let i=a.attributes.normal;for(let s=0;s<i.count;s++)i.getX(s)===0&&i.getY(s)===0&&i.getZ(s)===0&&i.setXYZ(s,0,1,0);let c=new we(a,r??new re({vertexColors:!0,side:he}));return c.name=t,c.receiveShadow=c.castShadow=p,o.add(c),c}},Ft=`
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
`;function me(e,o,{field:t=!1,surface:r="",motion:p="",uniforms:a={},declarations:n=""}={}){return e.customProgramCacheKey=()=>o,e.onBeforeCompile=i=>{Object.assign(i.uniforms,a);let c=`varying vec3 vStoneP;
${t?"varying float vField;":""}
${n}
`;i.vertexShader=c+(t?`attribute float field;
`:"")+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vStoneP = position;
${t?"vField = field;":""}
${p}`),i.fragmentShader=c+Ft+i.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
${r}`)},e}var{min:Ee,max:Be,abs:Me,hypot:st,sin:ke,cos:qe,PI:Ue}=Math,ie=-148,xe=152;function ct(e){return e=Ee(1,Be(0,e)),e*e*(3-2*e)}function ye(e,o,t){return Me(e-o)>=t?0:.5+.5*qe((e-o)*Ue/t)}function Z(e){let o=ct((Me(e)-16)/128);return-4-(e<0?53:61)*o+o*(7*ke(.092*e)+3*qe(.17*e))+2*ye(e,0,9)}function J(e){return 4.2+5.2*(1-ct((Me(e)-15)/18))+5.1*ye(e,-142,17)+4.7*ye(e,-72,14)+5.9*ye(e,69,15)+6.3*ye(e,147,15)+4*ye(e,109,15)+3.9*ye(e,-110,14)}function Oe(e,o){let t=-o,r=Me(t),p=Ee(1,Be(0,(r-16)/125)),a=e-Z(t),n=p-ke(4*Ue*p)/(4*Ue);return-(t<0?49:53)*n+.029*ke(.46*o)*qe(.31*e)+.009*ke(.62*e)-65e-5*(a*a-4)}function it(e,o){return Number.isFinite(e)&&Number.isFinite(o)&&-o>=ie&&-o<=xe&&Me(e-Z(-o))<=J(-o)+1e-7}function _t(e,o,t){let r=Be(1,Math.ceil(st(o,t)/.16));o/=r,t/=r;for(let p=0;p<r;p++){let a=Ee(xe,Be(ie,-e.z-t)),n=e.x+o,i=n-Z(a),c=Math.sign(i);if(Me(i)>J(a)){let s=-e.z,l=m=>Z(m)+c*J(m),h=(l(s+.05)-l(s-.05))*10;a=Ee(xe,Be(ie,s+(h*(n-l(s))-t)/(1+h*h))),n=Z(a)+c*J(a)}e.x=n,e.z=-a}}function pt(e,o,t,r){let p=Math.ceil(st(t,r)/.14);for(let a=1;a<=p;a++)if(!it(e+t*a/p,o+r*a/p))return(a-1)/p;return 1}var lt={valid:it,move:_t,sight:pt},ze=[[-142,"남쪽 해식절벽",47,5],[-72,"성곽바위 고갯길",59,0],[-9,"분화구 전망대",77,-10],[0,"정상 일출마루",113,1],[69,"억새 능선",119,6],[147,"우뭇개 물가",135,4],[109,"우도 쪽 전망대",8,-3],[-110,"한라산 조망터",277,-1]].map(([e,o,t,r])=>({x:e===0?0:e===-9?3.95:Z(e)+(e===-72||e===69?J(e)-3:e===-110?3-J(e):0),z:-e,az:t,pitch:r,title:o}));function He(e,o){let t=[],r=Math.sign(e.z-o.z),p=(a,n)=>t.push({x:a,z:n});if(Math.abs(o.z-e.z)>1||pt(e.x,e.z,o.x-e.x,o.z-e.z)<1){Math.abs(e.x-Z(-e.z))>1.5&&p(Z(-e.z),e.z);for(let a=-e.z+r*1.5;r&&r*(a+o.z)<0;a+=r*1.5)p(Z(a),-a);Math.abs(o.x-Z(-o.z))>1.5&&p(Z(-o.z),o.z)}return p(o.x,o.z),t}var{sin:oe,cos:Te,abs:je,min:ue,max:de,hypot:At,atan2:Bt}=Math,Ve=-29.66,xt=e=>e?{n:192,inside:34,outside:21}:{n:320,inside:54,outside:32};function We(e){let o=Te(e),t=oe(e),r=G(.52,.97,-o),p=L(9*o,9*t),a=L(31*o,31*t),n=L(72*o,72*t),i=1/At(o/75,t/58.3)+(1-r)*(2.3*p+1.2*a+.55*n),c=ce((e+.99)/.34)+ce((e-.13)/.37)+ce((e-1.43)/.27),s=13+11*c+5*L(5*o,5*t)+2.7*a+1.6*n+G(.2,.72,-o)*(17+12*t)+14*ce((e-2.34)/.25),l=ue(i+s,(82.6+1.1*p+.3*a)/de(.01,-o)),h=-14.6+2.15*oe(5*e+.8)+2.5*p+1.65*a+n,m=z(h,-2-4.4*G(0,10,je(t*i))-6.6*G(15,40,je(t*i)),r);return{u:o,v:t,west:r,rim:i,foot:l,lip:m,ribs:a,joint:n,worn:p,cape:c}}function ut(e){let{u:o,v:t,foot:r}=We(Bt(oe(e),Te(e)));return[91+o*r,-11+t*r]}function Gt(e){let o=new K,{n:t,inside:r,outside:p}=xt(e);o.v(91,Ve,-11,7500600,1);for(let n=0;n<t;n++){let i=Q*n/t,{u:c,v:s,west:l,rim:h,foot:m,lip:g,ribs:v,joint:M,worn:C,cape:D}=We(i>Math.PI?i-Q:i);for(let _=1;_<=r+p+1;_++){let T=ue(1,_/r),F=de(0,(_-r)/p),d=T*h,A=91+c*d,E=-11+s*d,w=L(A*.13,E*.13),I=L(A*.58,E*.58),j=L(A*.047+8,E*.047),N=je(L(18*c+.85*w,18*s+.7*j)),f=ce(N*5)*G(.32,.83,T),S=T**(2.55+.34*C+.39*l),x=Ve+de(.35*T,(g-Ve)*S+oe(Math.PI*T)*T*(1.55*j+.93*w+.41*I+2.1*v-3.7*f)),u=1-G(.68,1.02,T-.24*l+.12*v+.08*w-.15*f+.058*I),B=d;if(F>0){x=z(g,-60,F);let q=oe(x*1.77+3*C)+.6*oe(x*3.5+4*s),V=L(49*c+.017*x,49*s+.032*x),H=oe(Math.PI*ue(1,F)),O=(.085*M+.075*V+.034*q-.046*D)*H,X=.44*F+.34*G(0,.22,F)+.22*G(.73,1,F)+O;B=z(h,m,ge(z(X,F**.68,l*.73))),u*=1-G(.015,.19+.23*l,F+.05*V)}let y=G(-54,-60,x),b=.51+.45*j+.35*w+.23*I,P=W(4608558,9605443,b).lerp(new te(12622420),ge(.26+.34*w+.21*I+.18*T)),R=W(4341051,9728602,.48+.21*v+.19*M+.28*L(c*43+x*.17,s*43-x*.19)).lerp(P,u).multiplyScalar((.93+.18*I+.12*w-.31*f)*(1-.59*y));o.v(91+B*c,x,-11+B*s,R,u)}}let a=r+p+1;for(let n=0;n<t;n++){let i=1+n*a,c=1+(n+1)%t*a;o.f.push(0,c,i);for(let s=1;s<a;s++)o.f.push(i+s-1,c+s-1,i+s,c+s-1,c+s,i+s)}return o}function ft(e,o,t,r,p,a,n,i,c,s,l){let h=e.p.length/3,m=Te(c),g=oe(c),v=o()-.5,M=o()-.5,C=.17+o()*.54,D=a-p,_=o()*Q,T=Array.from({length:l},(d,A)=>{let E=_+Q*(A+.34*o())/l,w=.78+.36*o();return[w*Te(E),w*oe(E),o()]});for(let d=0;d<=s;d++){let A=d/s,E=1-.36*A-.34*A**5+.095*oe(d*2.3+_);for(let w=0;w<l;w++){let[I,j,N]=T[w],f=E*(.88+.22*o()),S=n*(I*f+v*A),x=i*(j*f+.24*M*A),u=p+D*A*(1-(.086+.11*I*M+.13*N)*A**2),B=W(3749175,10058079,C+.17*N+.16*A,.51+.44*A+.19*o()),y=e.v(t+S*m-x*g,u,r+S*g+x*m,B,0),b=y+(w===l-1?1-l:1);d&&e.f.push(y-l,y,b-l,b-l,y,b)}}let F=e.v(t+n*v*m-i*.24*M*g,a,r+n*v*g+i*.24*M*m,W(6640196,11374959,C),0);for(let d=0;d<l;d++){let A=h+d,E=h+(d+1)%l;e.f.push(F,E+s*l,A+s*l),d>0&&d<l-1&&e.f.push(h,A,E)}}function Rt(e){let o=new K,t=le(18201),r=[[-2.39,-8],[-2.17,-9],[-1.95,-6],[-1.79,-11],[-1.48,-5],[-1.29,-8],[-1.06,-4],[-.91,-8],[-.72,-6],[-.55,-9],[-.39,.5],[-.26,-3],[-.08,-8],[.17,-5],[.34,.24],[.44,-4],[.68,-7],[.86,-5],[1.09,-9],[1.37,-8],[1.74,-9],[2.15,-8]];for(let[p,[a,n]]of r.entries()){let i=.06+.056*t();for(let c=0;c<4+p%2;c++){let s=a+(c%2?1:-1)*Math.ceil(c/2)*i*(.38+.3*t()),{u:l,v:h,rim:m,lip:g}=We(s),v=m+(t()-.63)*3.6,M=c?1.3+t()*2.6:3.5+t()*1.9,C=c?z(ue(n-3,g),n,.17+.65*t()):n;ft(o,le(1037+p*11+c),91+v*l,-11+v*h,ue(C-4,g-5)-2,C,M,M*(.56+.56*t()),s+.42*t(),e?4:7,e?7:10)}}return o}function Lt(e,o,t){let r=le(27182),p=new K,{n:a,inside:n,outside:i}=xt(t),c=2*(n+i)+1;function s(l,h){let m=3*(l*c+2*h-1+(r()<.5?0:1)),g=e.f[m],v=e.f[m+1],M=e.f[m+2],C=r(),D=r()*(1-C),_=(T,F,d)=>T[F*g+d]*(1-C-D)+T[F*v+d]*C+T[F*M+d]*D;return[_(e.p,3,0),_(e.p,3,1),_(e.p,3,2),_(e.data,1,0)]}for(let l=0;l<(t?285:688);l++){let h=n-1+(l%3===0?Math.floor(r()*i):-Math.floor(r()*.23*n)),[m,g,v,M]=s(Math.floor(a*r()),h);if(m<10)continue;let C=(.25+1.32*r()**2)*(1-.64*M);ft(o,r,m,v,g-1.2*C,g+C*(.35+r()),C,.93*C,r()*Q,1,5)}for(let l=0;l<(t?1500:3780);l++){let h=Math.floor(a*(l%3?.5+(r()-.5)*.19:r())),m=Math.floor(n*(.55+.449*r())),[g,v,M,C]=s(h,m);if(C<.54)continue;let D=.14+.33*r(),_=W(7828275,14924658,r());for(let T=0;T<5;T++){let F=r()*Q,d=D*Te(F),A=D*oe(F),E=.055+r()*.061,w=p.v(g+.28*d-E*A,v-.1,M+.28*A+E*d,5260579);p.v(g+.28*d+E*A,v-.1,M+.28*A-E*d,5853481),p.v(g+.83*d+.24*D,v+D*(.45+.55*r()),M+.83*A,_),p.f.push(w,w+1,w+2)}}return p}function wt(e,o){let t=o?256:512,r=t/216,p=new Uint8Array(t*t);for(let{p:n,f:i}of e)for(let c=0;c<i.length;c+=3){let s=i[c]*3,l=i[c+1]*3,h=i[c+2]*3,m=n[s]*r-.5,g=(n[s+2]+119)*r-.5,v=(n[l]-n[s])*r,M=(n[l+2]-n[s+2])*r,C=(n[h]-n[s])*r,D=(n[h+2]-n[s+2])*r,_=v*D-M*C;if(_>=-1e-7)continue;let T=ue(t-1,m+de(0,v,C)),F=ue(t-1,g+de(0,M,D));for(let d=de(0,Math.ceil(g+ue(0,M,D)));d<=F;d++)for(let A=de(0,Math.ceil(m+ue(0,v,C)));A<=T;A++){let E=((A-m)*D-(d-g)*C)/_,w=((d-g)*v-(A-m)*M)/_;if(E<0||w<0||E+w>1)continue;let I=n[s+1]+E*(n[l+1]-n[s+1])+w*(n[h+1]-n[s+1]);p[A+t*d]=de(p[A+t*d],Math.round((I+62)*4))}}for(let{p:n,c:i}of e)for(let c=0;c<n.length;c+=3){let s=Math.floor(n[c]*r),l=Math.floor((n[c+2]+119)*r),h=0;for(let g=0;g<8;g++){let v=g%2?2:5,M=Math.round(v*r*Te(g*Q/8)),C=Math.round(v*r*oe(g*Q/8)),D=(p[s+M+t*(l+C)]||0)*.25-62;h+=ge((D-n[c+1]-.14)/v)}let m=1-.085*h;i[c]*=m,i[c+1]*=m,i[c+2]*=m}let a=new Re(p,t,t,De);return a.minFilter=a.magFilter=Le,a.needsUpdate=!0,a}function Dt(e,o,t){let r=me(new re({vertexColors:!0}),"seongsan-beds-"+t,{field:!0,uniforms:{coneHeights:{value:e},coneSun:{value:o}},declarations:`uniform sampler2D coneHeights;
      uniform vec3 coneSun;
      varying float vShelter;`,motion:`
      vShelter=0.;
      vec3 beam=coneSun/max(.1,length(coneSun.xz));
      float reach=1.35;
      for(int i=0;i<${t?12:18};i++) {
        vec3 q=position+beam*reach;
        if(q.y>1. || coneSun.y<-.04 || vShelter>.99)break;
        float blockY=texture2D(coneHeights,(q.xz+vec2(0.,119.))/216.).r*63.75-62.;
        vShelter=max(vShelter,smoothstep(.19,1.05+.023*reach,blockY-q.y));
        reach=reach*${t?"1.34":"1.21"}+1.15;
      }`,surface:`
      vec2 s=vStoneP.xz+vec2(.34,-.55)*vStoneP.y;
      float warp=grit(.53*s), grain=grit(6.3*s);
      float beds=vStoneP.y+.14*length(vStoneP.xz-vec2(91.,-11.))+.47*warp+.054*grain;
      float layers=grit(vec2(.18*(s.x+s.y),3.1*beds));
      float seam=sin(5.7*beds+2.1*layers);
      float edge=(1.-smoothstep(.8,3.1,fwidth(5.7*beds)))*seam;
      float joints=grit(vStoneP.xz*1.6+.04*vStoneP.y);
      float tuff=.69*layers+.21*edge+.48*grain-.32*smoothstep(.24,.45,joints);
      float straw=grit(vec2(s.x-s.y,s.y+.29*s.x)*vec2(5.,17.));
      float sod=.43*warp+.37*joints+.52*grain+.63*straw;
      diffuseColor.rgb*=max(.32,1.+mix(tuff,sod,vField));
      diffuseColor.rgb*=mix(vec3(1.),vec3(.73,.80,.92),vShelter);
    `});r.coneHeights=e;let p=r.onBeforeCompile;return r.onBeforeCompile=a=>{p(a),a.fragmentShader=a.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
      vec3 faceN=normalize(cross(dFdx(vViewPosition),dFdy(vViewPosition)));
      normal=normalize(mix(normal,faceN,.64*(1.-vField)));
      normal=normalize(normal+mat3(viewMatrix)*vec3(grain,edge*.65+layers,joints)*(.49-.26*vField));`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
        reflectedLight.directDiffuse*=1.-.92*vShelter;`)},r}function mt({root:e,low:o,light:t}){let r=Gt(o),p=Rt(o),a=Lt(r,p,o),n=new fe().copy(t?.sun??new fe(.89,.1,.46)),i=Dt(wt([r,p],o),n,o);return r.mesh(e,"성산일출봉 · 분화구와 삼면 해식애",i,!0),p.mesh(e,"성산일출봉 · 아흔아홉 봉우리와 낙석",i,!0),a.mesh(e,"성산일출봉 · 억새 군락",new re({vertexColors:!0,side:he})).receiveShadow=!0,({sun:c=t?.sun}={})=>{c&&n.copy(c)}}var{abs:Ke,sin:ae,cos:Ce,max:Jt,min:be,hypot:dt}=Math,ne=-60;function Pt(){return me(new re({vertexColors:!0}),"seongsan-batdam-1",{field:!0,surface:`
      vec2 land = vStoneP.xz;
      vec2 q = mat2(.94,.342,-.342,.94)*land;
      q += vec2(15.*grit(land*.009),24.*grit(land.yx*.006));
      q /= vec2(15.,10.);
      vec2 footprint = max(fwidth(q),vec2(.001));
      q.x += mottledHash(vec2(floor(q.y),8.));
      vec2 edge = .5-abs(fract(q)-.5);
      vec2 wall = 1.-smoothstep(vec2(.0),.036+footprint*.55,edge);
      wall *= .036/(.036+footprint*.35);
      float crop = mottledHash(floor(q));
      float farFade = 1.-smoothstep(.32,1.35,max(footprint.x,footprint.y));
      vec3 plot = mix(vec3(.53,.71,.61),vec3(1.59,1.25,.95),crop);
      plot *= 1.-.62*max(wall.x,wall.y);
      diffuseColor.rgb *= mix(vec3(1.),plot,farFade*clamp(vField,0.,1.));
      diffuseColor.rgb *= 1.+.48*grit(land*.23)+.26*grit(land*.84);
    `})}function kt(e,o){let t=new K,r=new K,p=[-5400,0,-4100,33,-2720,44,-1980,65,-1230,81,-460,101,180,122,580,148,880,169,1e3,187,1100,192,1160,187,1230,189,1420,156,1750,132,2300,99,3410,72,4100,32,4900,0];t.patch(o?108:168,o?6:10,(i,c)=>{let s=2*i-1,l=1120+5250*s*(.46+.54*Ke(s)),h=L(l*.006+c*2,4*c),m=L(l*.021+c*3,3*c),g=-3950+1940*c+96*h,v=ve(l,p)+6*h+3*m+2*L(l*.053,6),M=z(v,-67,c**.81)+ae(c*Math.PI)*(18*h+10*m)-104*G(.87,1,Ke(s)),C=W(5396842,7960708,.38+.22*m+.31*h);C.lerp(new te(13288637),.76*G(118,187,M+16*m+10*h)),t.v(g,M,l,C)},!0);let a=o?108:168;for(let i=0;i<=a;i++){let c=t.v(t.p[i*3]-470,-69,t.p[3*i+2],5527401);i&&t.f.push(i-1,c-1,c,i-1,c,i)}for(let[i,c,s,l,h,m]of[[-1640,-3110,640,711,89,1],[-2210,-2410,740,490,103,3],[-1110,-1730,319,421,56,1],[-1520,-1260,383,430,77,5],[-1260,-1e3,284,283,54,4],[-2410,-975,520,745,104,2],[-2100,-423,420,412,82,0],[-1390,-317,272,312,49,2],[-2730,98,534,640,97,4],[-1740,341,377,356,60,3],[-1160,594,250,224,43,1],[-2120,1120,416,545,77,1],[-1510,1380,351,305,68,4],[-1120,1850,269,413,52,5],[-2220,2460,712,544,91,2],[-1640,3080,480,580,83,1],[-1160,3600,320,432,59,4]])r.patch(o?16:26,o?4:6,(g,v)=>{let M=Q*g,C=ae(M),D=Ce(M),_=L(7*D+v,7*C-v),T=v*(1+.09*ae(3*M+i)+.052*_),F=ce((1-Ce(M-m))*4),d=1-G(.2,1,v)-.19*ce(v*5)-.26*F*ce((v-.37)*3),A=(h+12)*d*(1+v*(.16*C+.13*_));r.v(i+s*T*D,ne-9+A,c+l*T*C,W(3754309,7897180,.32+.27*_+.22*C+.2*v))},!0);let n=new re({vertexColors:!0});t.mesh(e,"한라산 · 백록담 동릉",n),r.mesh(e,"제주 동부 · 오름군",n)}function ht({root:e,low:o}){kt(e,o);let t=le(385048),r=Pt(),p=new K,a=new K,n=new K,i=new K,c=new K,s=new K,l=new te(4209978),h=new te(10589564),m=[-4520,-3110,-3220,-1710,-2090,-1230,-1530,-1090,-1190,-743,-880,-636,-645,-467,-522,-555,-400,-492,-306,-581,-129,-626,83,-604,236,-498,314,-405,405,-448,563,-525,744,-496,873,-307,947,-224,1040,-362,1114,-413,1310,-628,1530,-519,1820,-794,2260,-988,2980,-1338,4340,-2850];p.patch(o?16:26,o?72:116,(f,S)=>{let x=2*S-1,u=4400*x*(.16+.84*x*x),B=ve(u,m)+23*L(.009*u,8)+12*L(.051*u,3),y=1-f,b=74*y+2770*y**3,P=B-b,k=L(P*.009,u*.01),R=L(P*.0021,u*.0028),q=5+b*.021+G(0,480,b)*(13*R+4*k),V=z(-5,q,G(0,20,b))-95*G(.76,1,y)-86*G(3550,4360,Ke(u)),H=W(7564360,3557694,.49+.41*k+.19*R);H.lerp(u>120&&u<780?h:l,1-G(6,24,b)),p.v(P,ne+V,u,H,G(7,29,b)*G(1140,112,b))}),p.patch(o?6:8,o?18:32,(f,S)=>{let x=36+350*S,u=-284-211*S+16*ae(6*S)+(f-.5)*(56+29*Ce(7*S)+68*S*S),B=z(-5,3.5+.51*ae(S*11),G(0,.26,be(f,1-f)));p.v(u,ne+B,x,W(4473664,8552549,.38+.4*L(x*.05,f*6)),.23)}),p.mesh(e,"광치기 · 신양만",r);let g=[-442,-330,-403,-368,-321,-355,-284,-397,-218,-362,-127,-386,-48,-348,29,-362,104,-309,132,-275,149,-251],v=[-442,-323,-415,-288,-362,-267,-339,-222,-296,-237,-228,-202,-187,-224,-115,-171,-74,-151,-29,-126,16,-127,54,-156,88,-158,118,-212,149,-243];function M(f){return[ve(f,g)+6*L(f*.066,1),be(-125,ve(f,v)+5*L(f*.08,6))]}function C(f,S){let[x,u]=M(S),B=be(f-x,u-f),y=4.2+1.06*L(.027*f,.021*S)+.51*ae(.061*S+.016*f);return ne+z(-3,y,G(0,11,B))}a.patch(o?16:26,o?68:105,(f,S)=>{let x=z(-442,149,S),[u,B]=M(x),y=z(u,B,f),b=C(y,x),P=.5+.39*L(.052*y,.049*x),k=W(4344377,9667425,P).lerp(l,G(-55,-60,b));a.v(y,b,x,k,.72)}),a.mesh(e,"성산리 · 해안단구",r);let D=[-2050,-111,-1910,-295,-1720,-362,-1560,-324,-1400,-364,-1250,-252,-1130,-200,-1060,-45,-1010,74,-990,154],_=[-2050,-91,-1910,22,-1740,195,-1550,213,-1440,329,-1350,303,-1220,344,-1140,303,-1070,311,-1010,219,-990,165];n.patch(o?18:28,o?32:50,(f,S)=>{let x=-990-1060*(1-S)**1.52,u=ve(x,D),B=ve(x,_),y=z(u,B,f)+be(10,(B-u)*.05)*L(x*.035,f*6),b=be(f*(B-u),(1-f)*(B-u),x+2050,-990-x),P=dt((y-207)/209,(x+1084)/169),k=G(-1130,-1040,x),R=L(.025*y,.021*x),q=1-G(.16,1.11,P),V=7+5*L(.007*y,.006*x)+2*R+q*(37+4*R+9*k),H=z(44,V,G(.15,.32,P)),O=W(5792067,10127450,.54+.31*R+.14*q);O.lerp(l,1-G(5,32,b)*(1-k*q*.88)),n.v(y,ne+z(-5,H,G(0,22,b)),x,O,(1-q)*G(7,32,b))}),n.mesh(e,"우도 · 쇠머리오름",r);function T(f,S,...x){let u=f.p.length/3;for(let B of x)f.v(...B,S);f.f.push(u,u+1,u+2),x.length===4&&f.f.push(u,u+2,u+3)}let F=[4740194,5594208,3425875,6841700,5266008,5793910,9001290,9866105];function d(f,S,x,u,B,y,b,P,k,R,q){let V=Ce(B),H=ae(B),O=(ee,pe,Mt)=>[S+V*ee-H*pe,Mt,u+H*ee+V*pe],X=[[-y,-b],[y,-b],[y,b],[-y,b]],U=X.map(([ee,pe])=>O(ee,pe,x+P)),Se=X.map(([ee,pe])=>O(ee,pe,x-1.35));for(let ee=0;ee<4;ee++){let pe=(ee+1)%4;T(f,R,Se[ee],U[ee],U[pe],Se[pe])}if(!q)return T(f,k,U[0],U[3],U[2],U[1]);let Y=O(-y*.62,0,x+P+q),se=O(y*.62,0,x+P+q);T(f,k,U[0],Y,se,U[1]),T(f,k,U[1],se,U[2]),T(f,k,U[2],se,Y,U[3]),T(f,k,U[3],Y,U[0])}let A=le(2105),E=0;for(let f=0;f<58;f++)for(let S=0;S<29;S++){let x=-336+7.7*f+3.6*Math.floor(f/6)+1.8*t(),u=-369+7.55*S+3*Math.floor(S/5)+11*ae(x*.019)+1.7*t(),[B,y]=M(x);if(u<B+17||u>be(y-15,-162)||t()>.53+.22*L(u*.023,x*.021))continue;let b=-.19*Ce(x*.019)+.2*(t()-.5),P=t()<.095,k=1.65+1.31*t(),R=1.2+.72*t(),q=P?3.2+t()*3:1.05+t()*.97,V=F[Math.floor(t()*F.length)],H=W(7828849,13089958,t()),O=P?0:.36+.32*t(),X=A()<.37||P;(!o||X)&&E<(o?246:510)&&(d(i,u,C(u,x),x,b,k,R,q,V,H,O),E++)}let w=new re({vertexColors:!0});i.mesh(e,"성산리 · 슬레이트 지붕",w);function I(f,S){for(let x=2;x<f.length;x+=2){let u=f[x-2],B=f[x-1],y=f[x]-u,b=f[x+1]-B;d(c,u+y/2,ne-1,B+b/2,Math.atan2(b,y),dt(y,b)/2+.38,S,2.21,9538944,5855060,0)}}I([-311,-404,-291,-478,-208,-524,-165,-509],2.1),I([-256,-327,-196,-379,-193,-436,-157,-463],1.8),I([-303,-389,-245,-434],3.3),I([-339,-367,-388,-414,-435,-413],1.9);function j(f,S,x,u,B){let y=(b,P,k,R,q)=>c.pole([f,S+b*u,x],[f,S+P*u,x],k*u,R*u,q,8,!0);y(-.13,.7,.18,.115,B),y(.69,.76,.16,.16,B),y(.76,.91,.085,.085,4474704),y(.91,1,.12,.018,B)}j(-165,ne+1.21,-509,5.3,11552566),j(-157,ne+1.21,-463,4.7,14143932),j(207,ne+44,-1084,7.3,14604488),c.mesh(e,"성산항 방파제 · 우도등대",w);let N=new K;for(let[f,S,x,u,B]of[[-163,-293,16,8,3],[-146,-301,6,5,1.7],[-238,-577,13,21,4],[-265,-602,6,11,2],[-410,66,21,11,2.3],[-335,231,18,8,2],[-182,206,12,19,3.6],[-188,233,6,9,1.9],[-268,806,34,28,6],[-303,-1187,30,16,3.6]])N.patch(o?11:17,3,(y,b)=>{let P=y*Q,k=Ce(P),R=ae(P),q=L(4*k,4*R+f),V=b*(1+.2*q+.12*ae(P*3));N.v(f+x*V*k,ne+z(B,-2,b**1.6)+B*b*.46*q,S+u*V*R,W(3684408,7827546,.31+.35*q+.24*(1-b)))},!0);N.mesh(e,"여 · 현무암초",w);for(let f=0;f<(o?44:110);f++){let S=-378+490*t(),[x,u]=M(S),B=z(x+16,u-15,t());for(let y=0;y<4;y++){let b=B+3.7*y-6,P=S+5*t(),k=C(b,P);if(k<ne+2||b>-143)continue;let R=1.34+2*t(),q=W(2503725,6186301,t()),V=s.v(b-.4,k+R,P,q),H=V+1;for(let O=0;O<7;O++){let X=Q*O/7,U=R*(.68+t()*.41);s.v(b+U*Ce(X),k-.66,P+U*ae(X),q.clone().multiplyScalar(.52)),s.f.push(V,H+(O+1)%7,H+O)}}}s.mesh(e,"성산리 · 방풍림",w)}var to=Object.freeze({latitude:36.0767677,longitude:129.5687222}),Xe=Math.PI/180,Ze=16/60*Xe,oo=-50/60*Xe;var ro=9*36e5,{sin:no,cos:ao,tan:Et,atan2:so,asin:co,sqrt:io,floor:po}=Math;function zt(e){return 1.02/(60*Et((e+10.3/(e+5.11))*Xe))}var lo=34/60/zt(-50/60);var gt=`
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
`;var $e=512;function It(e,o,t){let r=o?384:640,p=r/$e,a=new Uint8Array(r*r).fill(255);function n(c){let[s,l]=c.at(-1);for(let[h,m]of c){let g=Math.ceil(2*p*Math.hypot(h-s,m-l));for(let v=0;v<g;v++){let M=Math.floor(r/2+p*(s+(h-s)*v/g)),C=Math.floor(r/2+p*(l+(m-l)*v/g));a[C*r+M]=0}s=h,l=m}}n(Array.from({length:512},(c,s)=>e(s*Math.PI/256)));for(let{geometry:c}of t){let s=c.attributes.position.array,l=c.index?.array;for(let h=0;h<(l?.length??s.length/3);h+=3){let m=3*(l?l[h]:h),g=3*(l?l[h+1]:h+1),v=3*(l?l[h+2]:h+2);if(s[m+1]<-60==s[g+1]<-60&&s[m+1]<-60==s[v+1]<-60)continue;let M=[];for(let[C,D]of[[m,g],[g,v],[v,m]])if(s[C+1]<-60!=s[D+1]<-60){let _=(-60-s[C+1])/(s[D+1]-s[C+1]);M.push([s[C]+_*(s[D]-s[C]),s[C+2]+_*(s[D+2]-s[C+2])])}n(M)}}for(let c of[1,-1]){let s=c*r;for(let l=c>0?r+1:a.length-r-2;l>=r+1&&l<a.length-r-1;l+=c)a[l]=Math.min(a[l],a[l-c]+3,a[l-s]+3,a[l-s-c]+4,a[l-s+c]+4)}let i=new Re(a,r,r,De);return i.magFilter=i.minFilter=Le,i.needsUpdate=!0,i}var Qe=9e3;function Nt(e){let o=e?34:55,t=[];for(let n=0;n<=o;n++)t.push(220*n/o);for(let n=7;t.at(-1)+n<Qe;n*=1.41)t.push(t.at(-1)+n);t.push(Qe);let r=t.slice(1).reverse().map(n=>-n).concat(t),p=r.length,a=new nt(1,1,p-1,p-1);for(let n=0;n<p;n++)for(let i=0;i<p;i++)a.attributes.position.setXYZ(n*p+i,r[i],0,r[n]);return a.deleteAttribute("uv"),a.deleteAttribute("normal"),a.computeBoundingSphere(),a}var Ut=`
 #include <common>
 #include <logdepthbuf_pars_vertex>
 ${gt}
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
  if(max(abs(p.x),abs(p.y))>=${Qe}.0)surface.y=cameraPosition.y;
  gl_Position=projectionMatrix*viewMatrix*vec4(surface,1.);
  #include <logdepthbuf_vertex>
 }
`,qt=`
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
  float gap=reach*texture2D(coast,.5+p/${$e}.0).r;
  float pixel=max(length(dFdx(p)),length(dFdy(p)));
  float distant=smoothstep(1.,26.,pixel);

  // The sky's seamless field packs slopes, density and Voronoi gaps. The
  // three currents have different velocities and integer repeats in 2400 s.
  float cycle=seconds/2400.;
  vec4 gust=texture2D(field,p*vec2(.0045,.0024)+fract(vec2(32.,4.)*cycle));
  vec4 chop=texture2D(field,p*vec2(.018,.009)+fract(vec2(67.,17.)*cycle)+.034*gust.rg);
  vec4 crossSea=texture2D(field,turn*p*.038+fract(vec2(78.,-13.)*cycle)+.021*chop.rg);
  vec2 facets=.24*(chop.rg-.5)+.16*((crossSea.rg-.5)*turn);
  #ifndef SMALL
   vec2 ripple=texture2D(field,p*vec2(.103,.064)+.04*crossSea.gb+fract(vec2(134.,29.)*cycle)).rg;
   facets+=.095*(ripple-.5);
  #endif
  // Longer wave groups preserve a little modulation when the pixel footprint
  // spans many capillaries. Mip filtering takes over at grazing angles.
  vec2 slope=rollers.xy+.17*(gust.rg-.5)+facets*(.66+.59*gust.b);
  vec3 N=normalize(vec3(-slope.x,1.,-slope.y)),R=reflect(ray,N);
  float crestLight=clamp(.48+.66*rollers.z+1.9*dot(slope,sunlight.xz)+.32*(chop.b-.5),0.,1.);
  float exposure=1.-.77*shelter(p,sunlight);
  float waterDepth=max(0.,gap*(.7+.64*gust.b)+2.5*(chop.b-.5));
  float shelf=exp(-.064*waterDepth)*(1.-smoothstep(42.,62.,gap));
  vec3 body=mix(vec3(.004,.032,.075),vec3(.014,.31,.297),shelf);
  body*=(.045+light*(.39+.6*day))*(.64+.61*crestLight)*(.64+.36*exposure);
  body+=vec3(.003,.058,.074)*light*smoothstep(.68,1.,crestLight)*(.35+shelf);

  float grazing=clamp(-dot(ray,N),0.,1.);
  float fresnel=.021+.979*pow(1.-grazing,5.);
  float openSky=smoothstep(-.12,.035,R.y)*(1.-.86*shelter(p,R));
  vec3 sky=min(textureCube(horizon,vec3(R.x,abs(R.y)+.046,R.z)).rgb,vec3(1.65,1.29,1.12));
  vec3 reflection=mix(vec3(.022,.035,.049)*(.1+light),sky,openSky);
  vec3 radiance=mix(body,reflection,(.046+.78*fresnel)*(.75+.25*crestLight));

  // Integrate the finite beam over a facet lobe in solar tangent space.
  // Horizontal spread contracts near sunrise. Filter unresolved waves into
  // the lobe instead of aliasing the photosphere in the cube map.
  vec3 error=R-sunlight;
  vec2 side=vec2(-sunlight.z,sunlight.x)/max(.001,length(sunlight.xz));
  float lateral=dot(error.xz,side);
  float vertical2=max(0.,dot(error,error)-square(lateral));
  float variance=.00058+.0021*smoothstep(.17,2.6,pixel)+.009*distant;
  float width2=variance*(.21+.79*grazing)+min(.001,.063*square(fwidth(lateral)));
  float height2=variance+min(.012,.072*square(fwidth(R.y)));
  float glints=exp(-square(lateral)/width2-vertical2/height2)*inversesqrt(width2*height2);
  float glitter=exp(-square(lateral)/(.0013+.003*grazing)-vertical2/.037);
  float streak=smoothstep(.23,.89,.54*gust.b+.46*chop.b+2.1*facets.x);
  vec3 gold=mix(solarRGB,vec3(1.,.54,.21),.21*(1.-day));
  float spark=.0062*glints*(.17+.83*fresnel)+glitter*(.12+1.56*streak)*(1.-day);
  radiance+=gold*beam*exposure*spark*smoothstep(.05,.72,forward+.6*day);

  // A collapsing lip advances toward the foot, leaving broken rafts of
  // bubbles behind it. Warping in material space makes the lace drain away.
  vec2 flow=p*vec2(.086,.107)+fract(vec2(93.,22.)*cycle)+.089*chop.gb+.04*crossSea.rg;
  vec4 bubbles=texture2D(field,flow);
  float lace=1.-smoothstep(.04,.34+.12*min(pixel,1.),bubbles.a);
  float froth=smoothstep(.24,.81,.59*bubbles.b+.34*chop.b+.34*lace);
  float surge=sin(1.31947*seconds+4.6*gust.b+.71*chop.b);
  float edge=gap-2.55-1.16*surge-1.55*rollers.z-2.5*(chop.b-.5)-1.35*(crossSea.b-.5);
  float wash=1.-smoothstep(-.55,1.12,edge);
  float lip=1.-smoothstep(.11,.67+min(.8,pixel),abs(edge));
  float wake=(1.-smoothstep(1.,9.,edge))*smoothstep(.35,.82,chop.b+.23*gust.b);
  float white=wash*(.18+.62*froth)+lip*(.2+.39*lace)+wake*(.13+.34*lace)*froth;
  white+=.44*smoothstep(.78,.99,crestLight)*smoothstep(.59,.88,chop.b)*froth;
  vec3 spray=mix(vec3(.013,.023,.046),mix(vec3(.32,.37,.46),vec3(.73,.83,.92),day),light);
  spray+=.22*gold*beam*exposure*(.36+.64*forward);
  radiance=mix(radiance,spray*(.78+.43*bubbles.b),min(.98,white)*(1.-smoothstep(280.,610.,D)));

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
`;function vt(e,o,t){let{root:r,site:p,low:a,light:n,scene:i}=e,c=It(o,a,t),s=i.getObjectByName("Local atmosphere")?.material.uniforms.field.value.clone(),l={coast:{value:c},reach:{value:85*$e/c.image.width},field:{value:s??null},horizon:{value:null},seconds:{value:0},sunlight:{value:n.sun},solarRGB:n.solarRGB,airColor:{value:new te(10001582)},airDensity:{value:32e-5},beam:{value:0}},h=new at({uniforms:l,defines:a?{SMALL:1}:{},vertexShader:Ut,fragmentShader:qt}),m=new we(Nt(a),h);m.name="성산 · 제주 해협",m.userData.noHorizon=!0,m.position.y=-60,m.onBeforeRender=()=>{l.horizon.value=i.environment},r.add(m);function g({t:v=n.clock.value,sun:M=n.sun},C){l.seconds.value=v,l.sunlight.value=M;let D=Math.asin(Ne.clamp(M.y,-1,1)),_=p.horizon?.(Math.atan2(M.z,M.x))??0;l.beam.value=Ne.smoothstep(D-Math.max(0,_),-Ze,Ze),i.fog&&(l.airColor.value.copy(i.fog.color),l.airDensity.value=i.fog.density??32e-5)}return g.dispose=()=>{l.horizon.value=null},g}var{sin:Ie,cos:Ot,abs:Fe,min:Ye,max:yt,hypot:Ct}=Math;function Ge(e,o){let t=Ye(xe,yt(ie,-o)),r=e-Z(t),p=Fe(t+10),a=yt(0,Fe(r)-J(t)-.55),n=Fe(t+o),i=Oe(e,-t);if(!a&&!n)return i;let c=L(.069*e,.081*o)+.38*L(.28*e,.19*o)+.11*L(.84*e,.52*o),s=r>0,l=G(52,94,p),h=s?z(41,19,l):104+.13*t,m=G(0,h,a+c*Ye(4,.14*a)),g=z(i,-64+c*4,m)+Ye(1,.11*a)*(c*3.6+.74*Ie(o*.33+e*.08));return z(g,-68+c*3,G(0,17,n))}function Ht({root:e,stone:o,low:t,rock:r,light:p},a){let n=le(23731),i=[],c=[],s=[],l=me(o(16777215,1.42),"seongsan-path-1",{field:!0,surface:`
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
 `}),h=me(new re({vertexColors:!0,side:he}),"jeju-eulalia-1",{field:!0,uniforms:{breeze:p.clock},declarations:"uniform float breeze;",motion:`
   float gust=.42+.29*sin(2.2*breeze+.51*position.z+.71*position.x)+.21*sin(3.75*breeze+.89*position.x);
   transformed.xz+=vField*vField*vec2(.27,.09)*gust;
 `}),m=t?14:22,g=t?13:19;function v(_,T,F){let d=new K;d.patch(m+2*g,F?14:2*(T-_),(E,w,I)=>{let j=z(_,T,w),N=J(j)+.44,f=Z(j),S=-j-(F||0)*20*(F<0?1-w:w),x=I<g?-N-145*((g-I)/g)**2:I>m+g?N+50*((I-m-g)/g)**2:N*(2*(I-g)/m-1),u=f+x,B=Ge(u,S),y=L(.47*u,.5*S)+.32*L(1.7*u,2.1*S),b=L(u*.093,S*.083),P=Fe(x)-N,k=G(1.45,N-.93,Fe(x)+.44*y),R=W(5456437,12950122,.49+.23*y).lerp(W(4476969,12887641,.44+.37*b+.28*y),k);R.lerp(W(2959913,9006416,.54+.35*b+.22*y),G(2.3,13,P)*(.52+.48*G(-.5,.3,y))),R.multiplyScalar((.93+.14*y)*(1-.35*G(-51,-60,B))*(1-.3*G(-1,.2,P)*G(2,.4,P))),d.v(u,B,S,R,x)},!0);let A=d.mesh(e,"성산 · 서쪽 탐방로",l);A.receiveShadow=!0,A.geometry.computeBoundingBox(),i.push(A),a.push(A)}v(ie,ie,-1),v(xe,xe,1);let M=me(new rt({vertexColors:!0,roughness:.84,side:he}),"jeju-weathered-rail",{surface:`
  vec2 p=vStoneP.xz+vStoneP.y*.13;
  diffuseColor.rgb*=.91+.26*grit(p*21.)+.23*grit(vec2(p.x*60.,vStoneP.y*4.+p.y*3.));
 `});for(let _=ie;_<xe;_+=25){let T=_+25;v(_,T);let F=new K,d=new K;for(let w of[-1,1]){let I;for(let j=0;j<=16;j++){let N=z(_,T,j/16),f=Z(N)+w*(J(N)+.43),S=Ge(f,-N),x=[f,S+.85,-N];if((j||_===ie)&&(F.pole([f,S-.26,-N],x,.084,.078,6309686,6,!0),F.pole([f,S+.77,-N],[f,S+.82,-N],.081,.085,5130304,6)),I)for(let u of[0,.37]){let B=[I[0],I[1]-u,I[2]],y=[f,x[1]-u,-N],b=u?.014:.045;F.pole(B,y,b,b,u?8416337:8807494,t?4:6)}I=x}for(let j=0;j<(t?110:246);j++){let N=z(_,T,n()),f=J(N)+.14+n()**2*5.8,S=Z(N)+w*f,x=-N,u=Ge(S,x)-.035,B=.55+.32*L(.25*S,.32*x)+.32*n(),y=W(6706220,11965516,n());for(let b=0;b<(t?4:7);b++){let P=Q*n(),k=.07+.24*n(),R=B*(.35+.73*n()),q=.18*k+.026,V=.018+.012*n(),H=k*Ot(P),O=k*Ie(P),X=S+H*.3,U=x+O*.3,Se=y.clone().multiplyScalar(1.28),Y=d.v(X-V,u,U-q*.25,y,0);if(d.v(X+V,u,U+q*.25,y,0),d.v(X+H*.31-V*.5,u+R*.66,U+O*.31,Se,R*.5),d.v(X+H*.31+V*.5,u+R*.66,U+O*.31,Se,R*.5),d.v(X+H,u+R,U+O,Se,R),d.f.push(Y,Y+1,Y+2,Y+1,Y+3,Y+2,Y+2,Y+3,Y+4),!b&&n()<.63){let se=d.v(X+H,u+R-.03,U+O,13741945,R);d.v(X+H+.062,u+R+.12,U+O+.035,16770223,R+.12),d.v(X+H+.024,u+R+.14,U+O-.02,16178607,R+.14),d.v(X+H+.12,u+R+.23,U+O+.07,16773070,R+.23),d.f.push(se,se+1,se+2,se+2,se+1,se+3)}}}}let A=F.mesh(e,"성산 · 나무 난간",M,!0);A.geometry.computeBoundingBox(),i.push(A);let E=d.mesh(e,"성산 · 바람에 휘는 참억새",h);E.geometry.computeBoundingBox(),E.geometry.boundingBox.expandByScalar(.48),c.push([_+12.5,E])}for(let[_,T]of[[-141,-118],[-80,-59],[-19,20],[67,89],[117,144]])for(let F=0;F<3;F++)for(let d=_+.32*(F%2);d<T;d+=.61){let A=Z(d)-J(d)-1.2+.11*Ie(d*.7),E=Ge(A,-d),w=.28+n()*.092;s.push([A,E+.095+.24*F,-d,w,.156+n()*.043,.41,n()<.67?4605506:6905681,.22*Ie(d)])}for(let _=0;_<(t?490:990);_++){let T=z(ie,xe,n()),F=Z(T)+(n()<.67?1:-1)*(J(T)+1.55+19*n()**2),d=Ge(F,-T),A=.18+.96*n()**2;d>-62&&s.push([F,d-.11,-T,A,.86*A,.78*A,n()<.64?5261374:7562325,n()*Q])}r(s);let C=new tt,D=new ot;return({quality:_},T)=>{C.setFromProjectionMatrix(D.multiplyMatrices(T.projectionMatrix,T.matrixWorldInverse));for(let F of i)F.visible=C.intersectsBox(F.geometry.boundingBox);for(let[F,d]of c)d.visible=Fe(T.position.z+F)<(_<.75?30:t?44:62)+(d.visible?6:0)&&C.intersectsBox(d.geometry.boundingBox)}}function Vt(){let e,o="성산 산책";function t(r,p){r.clear(),e?.remove(),e=document.createElement("dialog"),e.id="seongsanTrail",e.setAttribute("aria-label","성산일출봉 산책"),e.style.cssText="background:#102328;color:#fff5de;border:1px solid #d6c7a8;border-radius:18px;width:min(355px,90vw);max-height:83dvh;padding:18px;box-sizing:border-box;overflow:auto;margin:auto",e.innerHTML='<strong style="font-size:18px">성산일출봉 산책</strong><p style="font-size:13px;color:#c6d8d4;line-height:1.55">조망점을 고르면 길을 따라 이동해요.<br>직접 움직이거나 성산 산책을 누르면 멈춰요.</p>';for(let a of[3,2,1,0,7,4,6,5,-1]){let n=document.createElement("button"),i=ze[a];if(n.style.cssText="color:inherit;background:#ffffff0c;border:1px solid #ffffff24;display:flex;align-items:center;justify-content:space-between;width:100%;border-radius:10px;min-height:42px;font-size:14px;padding:7px 12px;margin-top:5px",i){n.dataset.stop=a,n.textContent=i.title;let c=document.createElement("span");c.style.color="#ffd396";let s=He(p,i).reduce((l,h,m,g)=>l+Ct(h.x-(g[m-1]||p).x,h.z-(g[m-1]||p).z),0);c.textContent=s<.15?"현재 위치":`${Math.round(s)} m`,n.append(c)}else n.textContent="닫기";n.onclick=()=>{e.close(),i&&r.walk(i)},e.append(n)}document.body.append(e),e.showModal()}return{label:o,route:He,open:t,outlook:r=>ze.find((p,a)=>a!==3&&Ct(r.x-p.x,r.z-p.z)<1.3),dispose(){e?.remove()}}}function St(e){let o=mt(e),t=ht(e),r=[],p=Ht(e,r),a=vt(e,ut,r),n=Vt();return{height:Oe,nav:lt,trail:n,photo:{...ze[2],first:!0},offset:-5.7,tick(i){p(i,e.camera),o?.(i,e.camera),t?.(i,e.camera),a?.(i,e.camera)},dispose(){n.dispose(),a?.dispose?.(),t?.dispose?.(),o?.dispose?.()}}}worldResult=St(worldContext);worldResult.schedule={dawn:1798755132179,rise:1798756572179,contact:1798756572179,full:1798756773229,end:1798757266055};
return worldResult}
