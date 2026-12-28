/*wainui*/export function build(worldContext){let worldResult;
var xe=N("BufferGeometry");var ce=N("Color");var P=N("DoubleSide");var J=N("Float32BufferAttribute");var ie=N("MathUtils");var ue=N("Mesh");var me=N("MeshStandardMaterial");var H=N("Vector3");function N(e){return worldContext.T[e]}var I=Math.PI*2,{sin:s,cos:F,hypot:fe,exp:ye,abs:V,min:he,max:Q}=Math,X=ie.lerp,y=(e,t,l)=>ie.smoothstep(l,e,t);var v=(e,t=1)=>new ce(e).multiplyScalar(t),Y=(e,t,l,p,S)=>[e+S*s(p),t,l+S*F(p)],E=(e=.9,t={})=>new me({vertexColors:!0,roughness:e,...t});function Z(e,t,...l){let p=[t];for(let[S,C]of l){let x=e?Math.ceil(C*.66):C;for(let u=1;u<=x;u++)p.push(X(t,S,u/x));t=S}return p}function D(){let e=[],t=[],l=[],p=[],S=new ce;function C(r,a=r[3],i=r[4]??r[0],m=r[5]??r[2]){return e.push(r[0],r[1],r[2]),l.push(i,m),S.set(a),t.push(S.r,S.g,S.b),e.length/3-1}function x(r,a,i,m,o){let n=C(r,o);C(a,o),C(i,o),p.push(n,n+1,n+2),m&&(C(m,o),p.push(n,n+2,n+3))}function u(r,a,i,m=!1){for(let o=0;o<=a;o++)for(let n=0;n<=r;n++){let d=C(i(n,o));if(!n||!o)continue;let g=d-r-2,T=m?d-1:g+1,A=m?g+1:d-1;p.push(g,A,T,T,A,d)}}function h(r,a,i,m,o,n,d,g=0){let T=F(g)*m/2,A=-s(g)*m/2,f=s(g)*n/2,M=F(g)*n/2,B=b=>[[r-T-f,a+b,i-A-M],[r-T+f,a+b,i-A+M],[r+T+f,a+b,i+A+M],[r+T-f,a+b,i+A-M]],R=B(-o/2),L=B(o/2);x(...L,d),x(...R.reverse(),d),R.reverse();for(let b=0;b<4;b++){let G=(b+1)%4;x(R[b],R[G],L[G],L[b],d)}}function _(r,a,i,m,o=6,n=i){let d=new H().fromArray(a).sub(new H().fromArray(r)).normalize(),g=V(d.y)<.95?new H(0,1,0):new H(0,0,1);g.cross(d).normalize();let T=new H().crossVectors(d,g),A=e.length/3;for(let f=0;f<o;f++){let M=I*f/o,B=g.x*F(M)+T.x*s(M),R=g.y*F(M)+T.y*s(M),L=g.z*F(M)+T.z*s(M);C([r[0]+i*B,r[1]+i*R,r[2]+i*L],m),C([a[0]+n*B,a[1]+n*R,a[2]+n*L],m);let b=A+2*f,G=A+2*((f+1)%o);p.push(b,G,b+1,b+1,G,G+1),f>0&&f<o-1&&p.push(A,G,b,A+1,b+1,G+1)}}function c(r,a,i=E(),m=!1){if(!e.length)return;let o=new xe;o.setAttribute("position",new J(e,3)),o.setAttribute("color",new J(t,3)),o.setAttribute("uv",new J(l,2)),o.setIndex(p),o.computeVertexNormals(),o.computeBoundingSphere();let n=new ue(o,i);return n.name=a,n.castShadow=m,n.receiveShadow=!0,r.add(n),n}return{point:C,face:x,surface:u,box:h,pole:_,finish:c,idx:p}}function W(e,t,l,{vs:p="",vert:S="",fs:C="",color:x="",rough:u="",normal:h="",out:_=""}){return e.customProgramCacheKey=()=>t,e.onBeforeCompile=c=>{Object.assign(c.uniforms,l),c.vertexShader=p+`
`+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
${S}`),c.fragmentShader=C+`
`+c.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
${x}`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
${u}`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
${h}`).replace("#include <opaque_fragment>",`${_}
#include <opaque_fragment>`)},e}var ee=`
float shoreHash(vec2 p) {
  vec3 h=fract(p.xyx*vec3(.1031,.11369,.13787));
  h+=dot(h,h.yzx+19.19);
  return fract((h.x+h.y)*h.z);
}
float drift(vec2 p) {
  vec2 i=floor(p), u=fract(p); u=u*u*(3.-2.*u);
  return mix(mix(shoreHash(i),shoreHash(i+vec2(1,0)),u.x),
             mix(shoreHash(i+vec2(0,1)),shoreHash(i+1.),u.x),u.y);
}`;function ge(e,t){let l=D(),p=e.random;function S(x,u,h,_,c,r,a,i,m=1){let o=v(a,.48),n=v(i),d=v(a).lerp(n,.32),g=p()*I;for(let T=0;T<c;T++){let A=g+2.39996*T,f=(T+p())/c,M=_*(.67+p()*.45),B=M*(.21+.77*f)*m,R=s(A),L=F(A),b=r*M*(.55+.6*p()),G=L*b,O=-R*b,z=.05*M,$=x+.34*B*R,j=h+.34*B*L,se=u+M*(.67-.22*f),U=l.point([x-G,u,h-O],o,g,0);l.point([x+G,u,h+O],o,g,0),l.point([$-G*.73,se,j-O*.73],d,g,z),l.point([$+G*.73,se-.03*M,j+O*.73],d,g,z),l.point([x+B*R-.07*M,u+M*(1.02-.88*f*f),h+B*L],n,g,z*1.6),l.idx.push(U,U+1,U+2,U+2,U+1,U+3,U+2,U+3,U+4)}}function C(x=!0){let u=W(E(.85,{side:P}),"pacific-foliage",{breeze:e.light.clock},{vs:"uniform float breeze;",vert:`float gust=sin(1.84*breeze+.52*position.x+.41*position.z+uv.x);
        transformed.xz+=vec2(-.72,.44)*uv.y*(gust+.4*sin(gust*3.+breeze));`});return l.finish(e.root,t,u,x)}return{rosette:S,finish:C}}var re=F(41*Math.PI/180),ne=s(41*Math.PI/180),K=-2.42,q=(e,t,l)=>[re*e+ne*l,t,ne*e-re*l],te=[[-2840,437],[-2200,667],[-1950,826],[-1800,769],[-1630,519],[-1260,298],[-920,119],[-540,37],[-250,8],[0,0],[390,6],[820,59],[1470,205],[1720,268],[1840,391],[1930,521],[2020,657],[2120,688],[2290,466],[2390,246],[2610,216],[3250,334]];function k(e){let t=1;for(;t<te.length-1&&e>te[t][0];)t++;let[l,p]=te[t-1],[S,C]=te[t];return 23+X(p,C,y(l,S,e))+.41*s(.114*e)+.23*s(.28*e)+.94*s(.031*e)+y(265,1940,V(e))*(8*s(.027*e)+4*F(.089*e)+2*s(.164*e))}var Ce=e=>Q(y(1610,1930,e)*(1-y(2250,2550,e)),y(1160,1640,-e)*(1-y(2030,2320,-e))),oe=(e,t)=>s(.14*e+.17*t)+.56*F(.26*e-.041*t)+.42*s(.69*t+.36*e);function ae(e,t){let l=(.013*s(4*e+.5*s(t*1.42)+t*.51)+.016*s(1.2*e+t*.63))*X(.18,1,y(-16,-8,e)),p=K-he(12,e)*.1052+(.036*oe(e,t)+l)*y(0,12,fe(e+23,t))-.063*Q(0,-e-26);if(e>-31&&V(t)<1100)return p;let S=Ce(t),C=34+3*s(.033*t)-14*S+12*(1-y(19,60,V(t))),x=-e-C,h=y(0,16,x)*(1-y(17,66,x))*(5.8+1.16*s(.087*t)+.53*oe(e,t)),_=s(.007*e+.004*t)+.62*F(.019*t-.009*e)+.28*s(.031*e+.045*t),c=y(78,720,x)*(74+23*_+19*s(.0046*t+.0037*e))*(1-.56*S),a=(t>0?49+8*F(.011*(t-1890))+4*s(.038*t):50)*S*y(0,84+18*s(.025*t),x+13)*(.87+.116*_+.033*oe(e,t)),i=p+c+h+a-.039*Q(0,x-60);return X(i,K-12,Q(y(2920,3225,t),y(2430,2835,-t),y(2340,2790,-e)))}var pe=(e,t)=>{let l=ne*e-re*t;return ae(re*e+ne*t-k(l),l)},w=(e,t,l=0)=>q(e,ae(e-k(t),t)+l,t),le=`
uniform float coastTime;
float train(float v,float t){
  return t*.709+.47*sin(.139*v+.14*t)+.19*sin(.031*v-.082*t)+.024*v;
}
float front(float v,float t){
  float p=train(v,t);
  float amp=4.1+.86*sin(.177*t-.082*v)+.45*cos(.043*v+.253*t);
  return -5.93-amp*sin(p+.19*cos(p))-.32*sin(.97*v+.49*t)-.16*sin(2.3*v-.7*t);
}`;function Se(e){let{low:t,root:l,light:p}=e,S=D(),C=Z(t,-2820,[-610,9],[-140,10],[-52,11],[-38,9],[-28,13],[-16,19],[-8,10],[1,9],[35,3]),x=Z(t,-2840,[-2090,9],[-1480,24],[-600,12],[-108,10],[-24,12],[24,66],[122,13],[1370,16],[1730,9],[2300,30],[3250,11]),u=v(13740922),h=v(8752199),_=v(7956059);S.surface(C.length-1,x.length-1,(r,a)=>{let i=C[r],m=x[a],o=ae(i,m),n=Ce(m),d=oe(i,m),g=v(u,.968+.041*d).lerp(h,y(1.25,5.2,o+d*.48)).lerp(v(3494979,.81+.18*d),y(14,93,o+8*s(.028*m+.042*i))).lerp(_,n*(1-y(12,51,o+4*d)));return[...q(i+k(m),o,m),g,i,m]},!0);let c=W(E(.95),"wainui-sand",{coastTime:p.clock},{vs:"varying vec4 beachUV;",vert:"beachUV=vec4(uv,position.xz);",fs:`varying vec4 beachUV; ${ee} ${le}`,color:`vec2 sv=beachUV.xy;
      float s=sv.x, v=sv.y;
      float distanceToEye=length(vViewPosition);
      float edge=front(v,coastTime);
      float fine=1.-smoothstep(9.,42.,distanceToEye);
      float dune=1.-smoothstep(-46.,-32.,s);
      float grains=drift(beachUV.zw*123.);
      float fleck=drift(sv*vec2(5.,1.3));
      float sandbar=sin(s*13.4+.64*v+3.1*fleck);
      float strand=smoothstep(-24.,-8.,s+1.25*fleck);
      float passed=smoothstep(edge-.43,edge+.19,s+.23*grains);
      float edge1=front(v,coastTime-1.3), edge2=front(v,coastTime-2.73);
      float damp=max(passed,.80*smoothstep(edge1-.72,edge1+.19,s));
      damp=max(damp,.53*smoothstep(edge2-.68,edge2+.25,s));
      float film=max(damp,.12*strand);
      float remnants=(1.-passed)*damp*smoothstep(.53,.82,drift(sv*vec2(2.,1.3)+fine*grains*.48));
      float iron=1.-smoothstep(.03,.49,abs(s+15.2-.62*sin(.48*v)-fleck));
      float fluting=1.-smoothstep(.02,.13,1.-abs(sandbar));
      diffuseColor.rgb*=mix(vec3(1.),vec3(.46,.423,.405),strand*.68+film*.31);
      diffuseColor.rgb*=.955+.084*fleck+fine*(.34*(grains-.48)-.045*fluting-.32*iron);
      diffuseColor.rgb*=1.+dune*(drift(beachUV.zw*.27)-.5)*.43;
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.68,.803,.85),remnants*remnants);`,rough:"roughnessFactor=mix(.91,.075,smoothstep(.08,.76,film));",normal:`vec2 micro=vec2(grains-.5,drift(beachUV.zw*77.)-.5);
      vec2 tilt=micro*fine*.24+.043*cos(13.4*s+.64*v+fleck*3.1)*vec2(.75,.66);
      float glaze=smoothstep(.18,.85,film);
      normal=normalize(mix(normal,mat3(viewMatrix)*vec3(0,1,0),glaze*.94)+
             mat3(viewMatrix)*vec3(tilt.x,0.,tilt.y)*(1.-.87*glaze));`});S.finish(l,"Wainui · beach, black sand laminae & foredune",c)}function Ae(e){let{low:t,root:l,light:p}=e,S=D(),C=Z(t,-13,[-1,22],[11,19],[57,62],[96,20],[159,10]),x=Z(t,-500,[-162,10],[-47,22],[47,71],[162,22],[500,10]);S.surface(C.length-1,x.length-1,(c,r)=>{let a=C[c],i=x[r];return[...q(k(i)+a,ae(a,i),i),16777215,a,i]},!0);let u="varying vec4 breaker; varying vec3 washNormal; varying vec2 strip;",h=W(E(.25,{transparent:!0,depthWrite:!1,side:P,forceSinglePass:!0}),"wainui-shoaling",{coastTime:p.clock},{vs:`${u} ${le}
        vec4 roll(float s,float v){
          float a=train(v,coastTime)+.288*s+.23*sin(.16*s+.147*v)+.083*s*sin(.023*v)*.12;
          float chop=.51+.28*sin(.029*v-.11*coastTime+.073*s)+.16*cos(.14*v+.21*coastTime-.12*s);
          float swell=smoothstep(-1.,13.,s)*(1.-smoothstep(81.,155.,s));
          float cap=smoothstep(.51,.98,cos(a));
          float peak=pow(.5+.5*cos(a+.48*sin(a)),4.);
          float depth=(.06+.16*chop)*swell+(.54+.61*chop)*swell*peak;
          depth+=.045*smoothstep(-5.,0.,s)*(1.+sin(.95*s+.37*v+.8*coastTime));
          return vec4(depth,chop,cap,sin(a));
        }`,vert:`strip=uv;
        float s=uv.x,v=uv.y;
        vec4 swell=roll(s,v);
        float water=swell.x;
        float edge=front(v,coastTime);
        float rise=smoothstep(edge,edge+2.8,s);
        float slide=.71*swell.z*smoothstep(6.,15.,s)*swell.y;
        transformed.y=max(-2.42,position.y)+.021+rise*(water+.044);
        transformed.xz-=vec2(.75471,.65606)*slide;
        float du=(roll(s+.18,v).x-water)/.18-.083*(1.-smoothstep(-2.,1.,s));
        float dv=(roll(s,v+.23).x-water)/.23;
        washNormal=normalize(vec3(-du*.75471-dv*.65606,1.,-du*.65606+dv*.75471));
        breaker=vec4(swell.yzw,edge);`,fs:`${u} ${le} ${ee}`,color:`float s=strip.x,v=strip.y;
        vec2 q=strip+vec2(.9*coastTime,.12*coastTime);
        float large=drift(q*vec2(.52,.24));
        float crack=drift(q*vec2(1.49,.91)+large*2.4);
        float spray=drift(q*5.72+crack);
        float salt=.56*large+.31*crack+.13*spray;
        float gap=s-breaker.w+.68*(crack-.49)+.18*(spray-.5);
        float edgeAA=min(.31,.04+fwidth(gap));
        if(gap < -edgeAA)discard;
        float run=1.-smoothstep(.04,.68+salt*2.39,gap);
        float bubbles=smoothstep(.25,.55,salt+.16*run);
        float fringe=(.61+.39*bubbles)*(1.-smoothstep(.02,.21+crack*.27,gap));
        float crest=breaker.y*smoothstep(1.,8.,s);
        float trail=smoothstep(.07,.91,breaker.z)*smoothstep(1.,7.,s);
        float foam=max(fringe,run*bubbles);
        float line=crest*(.73+.51*breaker.x)+trail*.37*(.64+large);
        foam=max(foam,smoothstep(.57,.88,salt*.74+line)*(.71+.29*spray));
        float offshore=smoothstep(-.35,14.,s);
        vec3 depth=mix(vec3(.16,.31,.32),vec3(.021,.142,.18),offshore);
        depth+=vec3(.02,.145,.131)*crest;
        diffuseColor.rgb=mix(depth,vec3(.84,.934,.916)*(.74+.26*spray),foam);
        float fade=(1.-smoothstep(94.,155.,s))*(1.-smoothstep(198.,489.,abs(v)));
        diffuseColor.a=fade*smoothstep(-edgeAA,edgeAA,gap)*
          mix(.21+.35*offshore+.14*crest,.97,foam);`,rough:"roughnessFactor=mix(.115,.71,foam);",out:"outgoingLight*=1.+.42*foam;",normal:`vec3 ripple=vec3(crack-.5,0.,spray-.5)*(.108+.38*foam);
        normal=normalize(mat3(viewMatrix)*(washNormal+ripple));`}),_=S.finish(l,"Wainui · plunging sandbar waves & run-up",h);_.geometry.boundingSphere.radius+=2,_.userData.noHorizon=!0,_.renderOrder=3}function _e(e){let t=e.random,l=D(),p=D(),S=e.low?78:176;for(let u of[-1,1])for(let h=0;h<S;h++){let _=t(),c=u*((u>0?1735:1470)+_*457+42*s(22*_)),r=k(c)-46+205*t()**2+36*s(.037*c),a=8+27*t(),i=1.15+t()**2*7+22*y(4,85,k(c)-r);l.surface(6,3,(m,o)=>{let n=I*m/6,d=a*(1+.21*s(3*n+h))*[1.14,1,.79,.011][o],g=K+[-7,.6,i,i+1.1][o]+.08*d*s(n);return[...q(r+d*.68*F(n),g,c+d*s(n)+d*.45*F(n)),v(6706250,[.24,.46,.74,1][o]),r+d,g]},!0),r>k(c)&&p.surface(9,1,(m,o)=>{let n=I*m/9,d=a*(1+.29*s(3*n+h))*(o?1.64:.77);return[...q(r+.71*d*F(n),K+.25,c+d*s(n)),16777215,o,h]})}l.finish(e.root,"Makorori Reef & Tuahine · raised shelves",e.stone(16777215,.024));let C=W(E(.57,{transparent:!0,depthWrite:!1,side:P,forceSinglePass:!0}),"wainui-platform",{coastTime:e.light.clock},{vs:"varying vec2 skirt;",vert:"skirt=uv;",fs:"varying vec2 skirt; uniform float coastTime;",color:"diffuseColor.a=(1.-skirt.x)*(.49+.28*sin(coastTime+skirt.y*3.-skirt.x));"}),x=p.finish(e.root,"Broken water over the two reefs",C);x.userData.noHorizon=!0}function Me(e){let{low:t,root:l,random:p}=e,S=D(),C=D(),x=D(),u=[[-4,18,5.2,.21],[4.9,12.6,3.2,.16],[2.4,-22,5.1,.19],[-4.5,-17,2.7,.14],[-4,26,6.4,.26]];for(let[c,r,a,i]of u){let m=.19*(p()-.5),o=p()>.5?12166541:9667447,n=(g,T=0,A=0)=>{let f=a*(g-.5),M=c+m*f+.16*s(g*5.4);return w(M+T,r+f,i*(.63+.34*s(g*5.4))+A)},d=t?9:14;S.surface(d,14,(g,T)=>{let A=T/14,f=g/d*I,M=i*(T===0||T===14?.04:1+.13*F(4*f+T*.2)-.25*A);return[...n(A,M*s(f),M*F(f)),v(T===0||T===14?14271651:o,.91+.13*F(5*f)+p()*.07),f,A]});for(let g=0;g<6;g++){let T=p()*.64+.17,A=(p()-.5)*1.5,f=n(T+.08,A,.15+.21*p());S.pole(n(T),f,i*.4,o,7,.043),S.pole(f,[f[0]+.08,f[1]+.035,f[2]+.14],.042,12889483,5,.023)}}for(let c=0;c<(t?125:247);c++){let r=(p()-.5)*65,a=2.6+1.4*F(.32*r)+2*p(),i=w(a,r,.014),m=1.94+p()*1.08,o=Y(...i,m,.046+.33*p());if(o[1]=pe(o[0],o[2])+.018,S.pole(i,o,.007+.012*p(),p()<.6?8610631:11310198,4,.006),c%3===0)for(let n=0;n<3;n++){let d=p()*5;x.surface(6,1,(T,A)=>{let f=i[0]+.099*T*F(m+n)+.024*s(T*2.4+d)*A,M=i[2]+.085*T*s(m+n)+.021*A;return[f,pe(f,M)+.026+.019*s(T*3+d+A),M,v(n===1?7488548:7099431,.69+.35*A)]})}}for(let c=0;c<(t?9:16);c++){let[r,a,i]=u[c%u.length],m=2.4*c,o=r+.49*F(m),n=a+.38*i*s(m);for(let d=0;d<5;d++){let g=m+.67*d,T=.62+.32*s(17*c+3*d),A=t?6:10,f=F(g),M=s(g);x.surface(A,3,(R,L)=>{let b=R/A,G=L/1.5-1,O=.7*s(7*b+d)+.19*s(19*b+m),z=(.012+.055*s(Math.PI*b)**.6)*(1+.18*s(24*b)),$=.085*s(6*b+d)*b+G*z*F(O),j=.022+.019*G*G+.039*(1+s(9*b+m+d))*(1-b)+z*G*s(O);return[...w(o+T*b*f-$*M,n+T*b*M+$*f,j),v(L===0||L===3?9920810:5719072,.65+.32*b+.16*F(14*b+d))]});let B=w(o+.092*f,n+.092*M,.038);x.pole(w(o,n,.063),B,.029,5388066,5,.016),x.pole(B,w(o+.18*f,n+.16*M,-.01),.017,7816729,4,.006)}}let h=W(E(.85,{side:P}),"wainui-timber",{},{vs:"varying vec2 fibre;",vert:"fibre=uv;",fs:`varying vec2 fibre; ${ee}`,color:"float split=drift(fibre*vec2(33.,5.));diffuseColor.rgb*=.72+.51*split-.21*smoothstep(.88,.99,split);"});S.finish(l,"Cast timber · sun-bleached fibre",h,!0),x.finish(l,"Fine strand of washed kelp",E(.49,{side:P}));let _=[15257274,8609615,14866624,6445410,11108718];for(let c=0;c<(t?184:407);c++){let r=p()*42-21,a=p()*15-4+.71*s(r*.69),[i,m,o]=w(a,r,.012),n=I*p(),d=_[c%5],g=.014+.055*p()**2,T=t?6:10;C.surface(T,2,(A,f)=>{let M=n+1.68*A/T,B=[.04,.63,1][f]*g,R=[.01,.31,.043][f]+A%2*.041;return[i+B*s(M),m+g*R,o+B*F(M),v(d,.82+A%2*.24)]})}C.finish(l,"Shell valves · old swash edge",E(.51,{side:P}))}function be(e){let{low:t,random:l,root:p}=e,S=ge(e,"Pīngao & spinifex"),C=D(),x=D();for(let u=0;u<(t?375:763);u++){let h=(l()-.5)*(u%4?103:440),_=k(h)-36-l()*14,[c,r,a]=w(_,h,-.18);if(c>-13.35&&c<5.35&&V(a)<15.35)continue;let i=.58+l()*.75,m=l()>.45;if(S.rosette(c,r,a,i,t?7:11,.023+l()*.024,m?9661232:6583613,m?15119456:13090945,1.29),u%9===2&&V(h)<38){let o=[c+.28,r+i*1.54,a+.12];C.pole([c,r,a],o,.014,11833418,4,.008);for(let n=0;n<6;n++)C.pole(o,Y(o[0],o[1]+.08*F(n*4),o[2],I*n/6,.088),.014,15060616,4,.004)}}S.finish(!1),C.finish(p,"Spinifex · rolling seed heads",E(.72),!0);for(let u=0;u<34;u++){let h=u*35-735+l()*12,_=k(h)-69-l()*17,[c,r,a]=w(_,h),i=3.6+l()*2.1,m=[13882306,8622474,10791849,14536630][u%4];x.box(c,r+i/2-1.8,a,10,i+3.6,14,m,-.716),x.box(c,r+i,a,11,.34,15,4676190,-.716);for(let o=-1;o<=1;o++)x.box(...q(_+5.05,r+i-1.4,h+o*4),.19,1.9,2.82,2572882,-.716);for(let o=0;o<3;o++){let[n,d,g]=w(_+l()*9,h+8+4*o),T=4+5*l();x.surface(7,3,(A,f)=>[...Y(n,d+T*[-.29,.41,1,1.3][f],g,A*I/7,T*[.46,.74,.54,.01][f]*(.83+l()*.42)),v(4085555,.58+.19*f)],!0)}}for(let u=0;u<54;u++){let h=-830-u*6,_=k(h)-31,c=w(_,h,-1.5);x.pole(c,[c[0],c[1]+4,c[2]],.22,6444102,6),x.box(...w(_+1,h,.35),2.4,2,6.8,6577493,-.79+.15*l())}x.finish(p,"Dune-top homes · southern revetment")}function Fe({root:e,random:t,low:l}){let p=[];for(let C=0;C<(l?3:5);C++){let x=D(),u=D(),h=14935001;x.pole([0,0,.14],[0,0,-.13],.026,h,8,.053),x.pole([0,.011,-.12],[0,.018,-.2],.052,2699570,7,.03),x.pole([0,.012,-.19],[0,.006,-.27],.016,12405543,5,.002);for(let a of[-1,1])x.face([0,.014,.076],[a*.088,.037,.275],[a*.057,.02,.097],null,h);u.face([0,0,-.081],[.212,.044,-.106],[.217,.039,.028],[0,0,.095],h),u.face([.212,.044,-.106],[.366,0,.022],[.365,-.003,.074],[.217,.039,.028],12371653),u.face([.366,0,.022],[.45,-.022,.15],[.365,-.003,.074],null,3620675);let _=x.finish(e,"Tara · crossing the breakers",E(.7,{side:P})),c=u.finish(_,"Pinions",E(.81,{side:P})),r=c.clone();r.scale.x=-1,_.add(r),_.visible=!1,p.push({body:_,wing:c,other:r,seed:t()*I})}function S({t:C,sun:x}){for(let u=0;u<p.length;u++){let{body:h,wing:_,other:c,seed:r}=p[u],a=.071*C+u*.056,i=84*s(a)+4*u,m=55+13*F(a)+1.8*u+3*s(2*a);h.position.fromArray(q(m,K+2.7+.51*s(C*.86+r)+.74*F(a*3.1),i)),h.rotation.y=-.716+Math.atan2(13*s(a)-6*F(2*a),84*F(a)),h.rotation.z=.13*s(a*2+r),_.rotation.z=.11+.54*s(C*13+r)*y(.02,.7,s(C*1.4+r)),c.rotation.z=-_.rotation.z,h.visible=x.y>-.1}}return S}function Te(e){e.water(K,{color:1132634,wave:.86,foam:!1}),Se(e),Ae(e),_e(e),Me(e),be(e);let t=Fe(e);return{height:pe,offset:0,photo:{x:3.8,z:13.15,az:56,pitch:-4.2,title:"마코로리 곶 · 물러가는 파도"},tick:t}}worldResult=Te(worldContext);worldResult.schedule={dawn:1798734125506,rise:1798735565506,contact:1798735565506,full:1798735786849,end:1798736320096};
return worldResult}
