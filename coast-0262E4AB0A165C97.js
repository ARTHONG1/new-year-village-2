/*wainui*/export function build(worldContext){let worldResult;
var xe=U("BufferGeometry");var ne=U("Color");var w=U("DoubleSide");var X=U("Float32BufferAttribute");var ae=U("MathUtils");var ue=U("Mesh");var me=U("MeshStandardMaterial");var q=U("Vector3");function U(e){return worldContext.T[e]}var P=Math.PI*2,{sin:u,cos:b,hypot:fe,exp:ye,abs:O,min:he,max:W}=Math,K=ae.lerp,F=(e,t,c)=>ae.smoothstep(c,e,t);var B=(e,t=1)=>new ne(e).multiplyScalar(t),Z=(e,t,c,a,C)=>[e+C*u(a),t,c+C*b(a)],D=(e=.9,t={})=>new me({vertexColors:!0,roughness:e,...t});function $(e,t,...c){let a=[t];for(let[C,f]of c){let x=e?Math.ceil(f*.66):f;for(let l=1;l<=x;l++)a.push(K(t,C,l/x));t=C}return a}function L(){let e=[],t=[],c=[],a=[],C=new ne;function f(r,s=r[3],i=r[4]??r[0],d=r[5]??r[2]){return e.push(r[0],r[1],r[2]),c.push(i,d),C.set(s),t.push(C.r,C.g,C.b),e.length/3-1}function x(r,s,i,d,o){let n=f(r,o);f(s,o),f(i,o),a.push(n,n+1,n+2),d&&(f(d,o),a.push(n,n+2,n+3))}function l(r,s,i,d=!1){for(let o=0;o<=s;o++)for(let n=0;n<=r;n++){let T=f(i(n,o));if(!n||!o)continue;let g=T-r-2,S=d?T-1:g+1,_=d?g+1:T-1;a.push(g,_,S,S,_,T)}}function m(r,s,i,d,o,n,T,g=0){let S=b(g)*d/2,_=-u(g)*d/2,h=u(g)*n/2,M=b(g)*n/2,G=y=>[[r-S-h,s+y,i-_-M],[r-S+h,s+y,i-_+M],[r+S+h,s+y,i+_+M],[r+S-h,s+y,i+_-M]],R=G(-o/2),E=G(o/2);x(...E,T),x(...R.reverse(),T),R.reverse();for(let y=0;y<4;y++){let v=(y+1)%4;x(R[y],R[v],E[v],E[y],T)}}function A(r,s,i,d,o=6,n=i){let T=new q().fromArray(s).sub(new q().fromArray(r)).normalize(),g=O(T.y)<.95?new q(0,1,0):new q(0,0,1);g.cross(T).normalize();let S=new q().crossVectors(T,g),_=e.length/3;for(let h=0;h<o;h++){let M=P*h/o,G=g.x*b(M)+S.x*u(M),R=g.y*b(M)+S.y*u(M),E=g.z*b(M)+S.z*u(M);f([r[0]+i*G,r[1]+i*R,r[2]+i*E],d),f([s[0]+n*G,s[1]+n*R,s[2]+n*E],d);let y=_+2*h,v=_+2*((h+1)%o);a.push(y,v,y+1,y+1,v,v+1),h>0&&h<o-1&&a.push(_,v,y,_+1,y+1,v+1)}}function p(r,s,i=D(),d=!1){if(!e.length)return;let o=new xe;o.setAttribute("position",new X(e,3)),o.setAttribute("color",new X(t,3)),o.setAttribute("uv",new X(c,2)),o.setIndex(a),o.computeVertexNormals(),o.computeBoundingSphere();let n=new ue(o,i);return n.name=s,n.castShadow=d,n.receiveShadow=!0,r.add(n),n}return{point:f,face:x,surface:l,box:m,pole:A,finish:p,idx:a}}function z(e,t,c,{vs:a="",vert:C="",fs:f="",color:x="",rough:l="",normal:m="",out:A=""}){return e.customProgramCacheKey=()=>t,e.onBeforeCompile=p=>{Object.assign(p.uniforms,c),p.vertexShader=a+`
`+p.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
${C}`),p.fragmentShader=f+`
`+p.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
${x}`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
${l}`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
${m}`).replace("#include <opaque_fragment>",`${A}
#include <opaque_fragment>`)},e}var j=`
float shoreHash(vec2 p) {
  vec3 h=fract(p.xyx*vec3(.1031,.11369,.13787));
  h+=dot(h,h.yzx+19.19);
  return fract((h.x+h.y)*h.z);
}
float drift(vec2 p) {
  vec2 i=floor(p), u=fract(p); u=u*u*(3.-2.*u);
  return mix(mix(shoreHash(i),shoreHash(i+vec2(1,0)),u.x),
             mix(shoreHash(i+vec2(0,1)),shoreHash(i+1.),u.x),u.y);
}`;function ge(e,t){let c=L(),a=e.random;function C(x,l,m,A,p,r,s,i,d=1){let o=B(s,.48),n=B(i),T=B(s).lerp(n,.32),g=a()*P;for(let S=0;S<p;S++){let _=g+2.39996*S,h=(S+a())/p,M=A*(.67+a()*.45),G=M*(.21+.77*h)*d,R=u(_),E=b(_),y=r*M*(.55+.6*a()),v=E*y,Q=-R*y,re=.05*M,ie=x+.34*G*R,pe=m+.34*G*E,le=l+M*(.67-.22*h),k=c.point([x-v,l,m-Q],o,g,0);c.point([x+v,l,m+Q],o,g,0),c.point([ie-v*.73,le,pe-Q*.73],T,g,re),c.point([ie+v*.73,le-.03*M,pe+Q*.73],T,g,re),c.point([x+G*R-.07*M,l+M*(1.02-.88*h*h),m+G*E],n,g,re*1.6),c.idx.push(k,k+1,k+2,k+2,k+1,k+3,k+2,k+3,k+4)}}function f(x=!0){let l=z(D(.85,{side:w}),"pacific-foliage",{breeze:e.light.clock},{vs:"uniform float breeze;",vert:`float gust=sin(1.84*breeze+.52*position.x+.41*position.z+uv.x);
        transformed.xz+=vec2(-.72,.44)*uv.y*(gust+.4*sin(gust*3.+breeze));`});return c.finish(e.root,t,l,x)}return{rosette:C,finish:f}}var ee=b(41*Math.PI/180),te=u(41*Math.PI/180),H=-2.42,V=(e,t,c)=>[ee*e+te*c,t,te*e-ee*c],J=[[-2840,437],[-2200,667],[-1950,826],[-1800,769],[-1630,519],[-1260,298],[-920,119],[-540,37],[-250,8],[0,0],[390,6],[820,59],[1470,205],[1720,268],[1840,391],[1930,521],[2020,657],[2120,688],[2290,466],[2390,246],[2610,216],[3250,334]];function I(e){let t=1;for(;t<J.length-1&&e>J[t][0];)t++;let[c,a]=J[t-1],[C,f]=J[t];return 23+K(a,f,F(c,C,e))+.41*u(.114*e)+.23*u(.28*e)+.94*u(.031*e)+F(265,1940,O(e))*(8*u(.027*e)+4*b(.089*e)+2*u(.164*e))}var Ce=e=>W(F(1610,1930,e)*(1-F(2250,2550,e)),F(1160,1640,-e)*(1-F(2030,2320,-e))),Y=(e,t)=>u(.14*e+.17*t)+.56*b(.26*e-.041*t)+.42*u(.69*t+.36*e);function oe(e,t){let c=(.013*u(4*e+.5*u(t*1.42)+t*.51)+.016*u(1.2*e+t*.63))*K(.18,1,F(-16,-8,e)),a=H-he(12,e)*.1052+(.036*Y(e,t)+c)*F(0,12,fe(e+23,t))-.063*W(0,-e-26);if(e>-31&&O(t)<1100)return a;let C=Ce(t),f=34+3*u(.033*t)-14*C+12*(1-F(19,60,O(t))),x=-e-f,m=F(0,16,x)*(1-F(17,66,x))*(5.8+1.16*u(.087*t)+.53*Y(e,t)),A=u(.007*e+.004*t)+.62*b(.019*t-.009*e)+.28*u(.031*e+.045*t),p=F(78,720,x)*(74+23*A+19*u(.0046*t+.0037*e))*(1-.56*C),s=(t>0?49+8*b(.011*(t-1890))+4*u(.038*t):50)*C*F(0,84+18*u(.025*t),x+13)*(.87+.116*A+.033*Y(e,t)),i=a+p+m+s-.039*W(0,x-60);return K(i,H-12,W(F(2920,3225,t),F(2430,2835,-t),F(2340,2790,-e)))}var se=(e,t)=>{let c=te*e-ee*t;return oe(ee*e+te*t-I(c),c)},N=(e,t,c=0)=>V(e,oe(e-I(t),t)+c,t),ce=`
uniform float coastTime;
float train(float v,float t){
  return t*.709+.47*sin(.139*v+.14*t)+.19*sin(.031*v-.082*t)+.024*v;
}
float front(float v,float t){
  float p=train(v,t);
  float amp=4.1+.86*sin(.177*t-.082*v)+.45*cos(.043*v+.253*t);
  return -5.93-amp*sin(p+.19*cos(p))-.32*sin(.97*v+.49*t)-.16*sin(2.3*v-.7*t);
}`;function Se(e){let{low:t,root:c,light:a}=e,C=L(),f=$(t,-2820,[-610,9],[-140,10],[-52,11],[-38,9],[-28,13],[-16,19],[-8,10],[1,9],[35,3]),x=$(t,-2840,[-2090,9],[-1480,24],[-600,12],[-108,10],[-24,12],[24,66],[122,13],[1370,16],[1730,9],[2300,30],[3250,11]),l=B(13740922),m=B(8752199),A=B(7956059);C.surface(f.length-1,x.length-1,(r,s)=>{let i=f[r],d=x[s],o=oe(i,d),n=Ce(d),T=Y(i,d),g=B(l,.968+.041*T).lerp(m,F(1.25,5.2,o+T*.48)).lerp(B(3494979,.81+.18*T),F(14,93,o+8*u(.028*d+.042*i))).lerp(A,n*(1-F(12,51,o+4*T)));return[...V(i+I(d),o,d),g,i,d]},!0);let p=z(D(.95),"wainui-sand",{coastTime:a.clock},{vs:"varying vec4 beachUV;",vert:"beachUV=vec4(uv,position.xz);",fs:`varying vec4 beachUV; ${j} ${ce}`,color:`vec2 sv=beachUV.xy;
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
             mat3(viewMatrix)*vec3(tilt.x,0.,tilt.y)*(1.-.87*glaze));`});C.finish(c,"Wainui · beach, black sand laminae & foredune",p)}function Ae(e){let{low:t,root:c,light:a}=e,C=L(),f=$(t,-13,[-1,22],[11,19],[57,62],[96,20],[159,10]),x=$(t,-500,[-162,10],[-47,22],[47,71],[162,22],[500,10]);C.surface(f.length-1,x.length-1,(p,r)=>{let s=f[p],i=x[r];return[...V(I(i)+s,oe(s,i),i),16777215,s,i]},!0);let l="varying vec4 breaker; varying vec3 washNormal; varying vec2 strip;",m=z(D(.25,{transparent:!0,depthWrite:!1,side:w,forceSinglePass:!0}),"wainui-shoaling",{coastTime:a.clock},{vs:`${l} ${ce}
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
        breaker=vec4(swell.yzw,edge);`,fs:`${l} ${ce} ${j}`,color:`float s=strip.x,v=strip.y;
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
        normal=normalize(mat3(viewMatrix)*(washNormal+ripple));`}),A=C.finish(c,"Wainui · plunging sandbar waves & run-up",m);A.geometry.boundingSphere.radius+=2,A.userData.noHorizon=!0,A.renderOrder=3}function _e(e){let t=e.random,c=L(),a=L(),C=e.low?78:176;for(let l of[-1,1])for(let m=0;m<C;m++){let A=t(),p=l*((l>0?1735:1470)+A*457+42*u(22*A)),r=I(p)-46+205*t()**2+36*u(.037*p),s=8+27*t(),i=1.15+t()**2*7+22*F(4,85,I(p)-r);c.surface(6,3,(d,o)=>{let n=P*d/6,T=s*(1+.21*u(3*n+m))*[1.14,1,.79,.011][o],g=H+[-7,.6,i,i+1.1][o]+.08*T*u(n);return[...V(r+T*.68*b(n),g,p+T*u(n)+T*.45*b(n)),B(6706250,[.24,.46,.74,1][o]),r+T,g]},!0),r>I(p)&&a.surface(9,1,(d,o)=>{let n=P*d/9,T=s*(1+.29*u(3*n+m))*(o?1.64:.77);return[...V(r+.71*T*b(n),H+.25,p+T*u(n)),16777215,o,m]})}c.finish(e.root,"Makorori Reef & Tuahine · raised shelves",e.stone(16777215,.024));let f=z(D(.57,{transparent:!0,depthWrite:!1,side:w,forceSinglePass:!0}),"wainui-platform",{coastTime:e.light.clock},{vs:"varying vec2 skirt;",vert:"skirt=uv;",fs:"varying vec2 skirt; uniform float coastTime;",color:"diffuseColor.a=(1.-skirt.x)*(.49+.28*sin(coastTime+skirt.y*3.-skirt.x));"}),x=a.finish(e.root,"Broken water over the two reefs",f);x.userData.noHorizon=!0}function Me(e){let{low:t,root:c,random:a}=e,C=L(),f=L(),x=L(),l=[[-4,18,5.2,.21],[4.9,12.6,3.2,.16],[2.4,-22,5.1,.19],[-4.5,-17,2.7,.14],[-4,26,6.4,.26]];for(let[p,r,s,i]of l){let d=.19*(a()-.5),o=a()>.5?12166541:9667447,n=(g,S=0,_=0)=>{let h=s*(g-.5),M=p+d*h+.16*u(g*5.4);return N(M+S,r+h,i*(.63+.34*u(g*5.4))+_)},T=t?9:14;C.surface(T,14,(g,S)=>{let _=S/14,h=g/T*P,M=i*(S===0||S===14?.04:1+.13*b(4*h+S*.2)-.25*_);return[...n(_,M*u(h),M*b(h)),B(S===0||S===14?14271651:o,.91+.13*b(5*h)+a()*.07),h,_]});for(let g=0;g<6;g++){let S=a()*.64+.17,_=(a()-.5)*1.5,h=n(S+.08,_,.15+.21*a());C.pole(n(S),h,i*.4,o,7,.043),C.pole(h,[h[0]+.08,h[1]+.035,h[2]+.14],.042,12889483,5,.023)}}for(let p=0;p<(t?125:247);p++){let r=(a()-.5)*65,s=2.6+1.4*b(.32*r)+2*a(),i=N(s,r,.014),d=1.94+a()*1.08,o=Z(...i,d,.046+.33*a());if(o[1]=se(o[0],o[2])+.018,C.pole(i,o,.007+.012*a(),a()<.6?8610631:11310198,4,.006),p%3===0)for(let n=0;n<3;n++){let T=a()*5;x.surface(6,1,(S,_)=>{let h=i[0]+.099*S*b(d+n)+.024*u(S*2.4+T)*_,M=i[2]+.085*S*u(d+n)+.021*_;return[h,se(h,M)+.026+.019*u(S*3+T+_),M,B(n===1?7488548:7099431,.69+.35*_)]})}}let m=z(D(.85,{side:w}),"wainui-timber",{},{vs:"varying vec2 fibre;",vert:"fibre=uv;",fs:`varying vec2 fibre; ${j}`,color:"float split=drift(fibre*vec2(33.,5.));diffuseColor.rgb*=.72+.51*split-.21*smoothstep(.88,.99,split);"});C.finish(c,"Cast timber · sun-bleached fibre",m,!0),x.finish(c,"Fine strand of washed kelp",D(.49,{side:w}));let A=[15257274,8609615,14866624,6445410,11108718];for(let p=0;p<(t?184:407);p++){let r=a()*42-21,s=a()*15-4+.71*u(r*.69),[i,d,o]=N(s,r,.012),n=P*a(),T=A[p%5],g=.014+.055*a()**2,S=t?6:10;f.surface(S,2,(_,h)=>{let M=n+1.68*_/S,G=[.04,.63,1][h]*g,R=[.01,.31,.043][h]+_%2*.041;return[i+G*u(M),d+g*R,o+G*b(M),B(T,.82+_%2*.24)]})}f.finish(c,"Shell valves · old swash edge",D(.51,{side:w}))}function be(e){let{low:t,random:c,root:a}=e,C=ge(e,"Pīngao & spinifex"),f=L(),x=L();for(let l=0;l<(t?375:763);l++){let m=(c()-.5)*(l%4?103:440),A=I(m)-36-c()*14,[p,r,s]=N(A,m,-.18);if(p>-13.35&&p<5.35&&O(s)<15.35)continue;let i=.58+c()*.75,d=c()>.45;if(C.rosette(p,r,s,i,t?7:11,.023+c()*.024,d?9661232:6583613,d?15119456:13090945,1.29),l%9===2&&O(m)<38){let o=[p+.28,r+i*1.54,s+.12];f.pole([p,r,s],o,.014,11833418,4,.008);for(let n=0;n<6;n++)f.pole(o,Z(o[0],o[1]+.08*b(n*4),o[2],P*n/6,.088),.014,15060616,4,.004)}}C.finish(!1),f.finish(a,"Spinifex · rolling seed heads",D(.72),!0);for(let l=0;l<34;l++){let m=l*35-735+c()*12,A=I(m)-69-c()*17,[p,r,s]=N(A,m),i=3.6+c()*2.1,d=[13882306,8622474,10791849,14536630][l%4];x.box(p,r+i/2-1.8,s,10,i+3.6,14,d,-.716),x.box(p,r+i,s,11,.34,15,4676190,-.716);for(let o=-1;o<=1;o++)x.box(...V(A+5.05,r+i-1.4,m+o*4),.19,1.9,2.82,2572882,-.716);for(let o=0;o<3;o++){let[n,T,g]=N(A+c()*9,m+8+4*o),S=4+5*c();x.surface(7,3,(_,h)=>[...Z(n,T+S*[-.29,.41,1,1.3][h],g,_*P/7,S*[.46,.74,.54,.01][h]*(.83+c()*.42)),B(4085555,.58+.19*h)],!0)}}for(let l=0;l<54;l++){let m=-830-l*6,A=I(m)-31,p=N(A,m,-1.5);x.pole(p,[p[0],p[1]+4,p[2]],.22,6444102,6),x.box(...N(A+1,m,.35),2.4,2,6.8,6577493,-.79+.15*c())}x.finish(a,"Dune-top homes · southern revetment")}function Fe({root:e,random:t,low:c}){let a=[];for(let f=0;f<(c?3:5);f++){let x=L(),l=L(),m=14935001;x.pole([0,0,.14],[0,0,-.13],.026,m,8,.053),x.pole([0,.011,-.12],[0,.018,-.2],.052,2699570,7,.03),x.pole([0,.012,-.19],[0,.006,-.27],.016,12405543,5,.002);for(let s of[-1,1])x.face([0,.014,.076],[s*.088,.037,.275],[s*.057,.02,.097],null,m);l.face([0,0,-.081],[.212,.044,-.106],[.217,.039,.028],[0,0,.095],m),l.face([.212,.044,-.106],[.366,0,.022],[.365,-.003,.074],[.217,.039,.028],12371653),l.face([.366,0,.022],[.45,-.022,.15],[.365,-.003,.074],null,3620675);let A=x.finish(e,"Tara · crossing the breakers",D(.7,{side:w})),p=l.finish(A,"Pinions",D(.81,{side:w})),r=p.clone();r.scale.x=-1,A.add(r),A.visible=!1,a.push({body:A,wing:p,other:r,seed:t()*P})}function C({t:f,sun:x}){for(let l=0;l<a.length;l++){let{body:m,wing:A,other:p,seed:r}=a[l],s=.071*f+l*.056,i=84*u(s)+4*l,d=55+13*b(s)+1.8*l+3*u(2*s);m.position.fromArray(V(d,H+2.7+.51*u(f*.86+r)+.74*b(s*3.1),i)),m.rotation.y=-.716+Math.atan2(13*u(s)-6*b(2*s),84*b(s)),m.rotation.z=.13*u(s*2+r),A.rotation.z=.11+.54*u(f*13+r)*F(.02,.7,u(f*1.4+r)),p.rotation.z=-A.rotation.z,m.visible=x.y>-.1}}return C}function Te(e){e.water(H,{color:1132634,wave:.86,foam:!1}),Se(e),Ae(e),_e(e),Me(e),be(e);let t=Fe(e);return{height:se,offset:0,photo:{x:3.8,z:13.15,az:56,pitch:-4.2,title:"마코로리 곶 · 물러가는 파도"},tick:t}}worldResult=Te(worldContext);worldResult.schedule={dawn:1798734125506,rise:1798735565506,contact:1798735565506,full:1798735786849,end:1798736320096};
return worldResult}
