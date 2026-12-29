/*haleakala*/export function build(worldContext){let worldResult;
var _e=P("BufferGeometry");var E=P("Color");var Jt=P("Data3DTexture");var $t=P("DataTexture");var Yt=P("DoubleSide");var z=P("Float32BufferAttribute");var eo=P("InstancedBufferAttribute"),to=P("InstancedBufferGeometry");var rt=P("LinearFilter");var oo=P("LinearMipmapLinearFilter");var Ne=P("MathUtils");var he=P("Mesh"),ro=P("MeshBasicMaterial");var Oe=P("MeshStandardMaterial");var no=P("RedFormat");var nt=P("RepeatWrapping");var ao=P("ShaderMaterial");var so=P("SphereGeometry");var Te=P("Uniform");var Be=P("Vector3");function P(e){return worldContext.T[e]}var Xo=`
  varying vec3 vHalaRock;
  varying vec2 vHalaVent;
  uniform vec3 halaSun;
  const mat2 halaTurn = mat2(.8,.6,-.6,.8);

  vec3 halaSeed(vec2 p) {
    vec3 h = fract(p.xyx * vec3(.1031,.1030,.0973));
    h += dot(h,h.yxz+33.33);
    return fract((h.xxy+h.yxx)*h.zyx);
  }

  // Return signed value and the two analytic partials for surface relief.
  vec3 halaField(vec2 p, float footprint) {
    float fade = 1.-smoothstep(.26,1.09,footprint);
    if (fade <= 0.) return vec3(0.);
    vec2 i = floor(p), f = fract(p), t = f*f*(3.-2.*f);
    vec4 k = vec4(halaSeed(i).x,halaSeed(i+vec2(1.,0.)).x,
                  halaSeed(i+vec2(0.,1.)).x,halaSeed(i+1.).x);
    vec2 rows = mix(k.xz,k.yw,t.x);
    vec2 grad = vec2(mix(k.y-k.x,k.w-k.z,t.y),rows.y-rows.x);
    return fade*vec3(mix(rows.x,rows.y,t.y)-.5,6.*f*(1.-f)*grad);
  }

  // The two closest cooling centres give a broken network of joints.
  // Distance to their bisector sets the black core and the spalled bevel.
  vec3 halaJoints(vec2 p, float pixel, float exposure, inout float cavity) {
    float fade = exposure*(1.-smoothstep(.044,.21,pixel));
    if (fade <= 0.) return vec3(0.);
    vec2 cell = floor(p), f = fract(p);
    vec2 a = vec2(4.), b = a;
    for (int j=-1; j<=1; ++j) for (int i=-1; i<=1; ++i) {
      vec2 o = vec2(float(i),float(j));
      vec2 d = o + .18 + .64*halaSeed(cell+o).xy - f;
      if (dot(d,d)<dot(a,a)) { b=a; a=d; }
      else if (dot(d,d)<dot(b,b)) b=d;
    }
    vec2 inward = normalize(a-b);
    float edge = .5*dot(a+b,inward);
    float w = .008+.58*pixel;
    float slit = (1.-smoothstep(.015-w,.015+w,edge))*min(1.,.023/w);
    float bevel = 1.-smoothstep(0.,.088+w,edge);
    cavity *= 1.-fade*(.46*slit+.21*bevel);
    return fade*vec3(.13*bevel*(1.-slit)-.24*slit, inward*.47*bevel*(1.-slit));
  }

  // Half-buried angular lapilli. Keep even the contact ring inside the
  // jittered cell, so there is no need to sample the eight neighbours.
  vec2 halaChips(vec2 p, float pixel, float wear, float grit,
                 inout vec3 albedo, inout float cavity) {
    float fade = 1.-smoothstep(.07,.31,pixel);
    if (fade <= 0.) return vec2(0.);
    vec3 seed = halaSeed(floor(p));
    vec2 d = fract(p)-.5-.32*(seed.xy-.5);
    float angle = 6.28*fract(seed.z*11.73);
    vec2 axis = vec2(cos(angle),sin(angle));
    mat2 rot = mat2(axis,-axis.y,axis.x);
    vec2 q = rot*d;
    q.y *= 1.06+.65*seed.x;
    vec2 s = abs(q);
    float radius = (.079+.144*seed.y*seed.y)*(1.-.27*wear);
    float dist = max(max(s.x,s.y),.74*s.x+.68*s.y)+.032*grit;
    float edge = dist-radius;
    float aa = .009+.56*pixel;
    float body = (1.-smoothstep(-aa,aa,edge))*fade;
    float foot = (1.-smoothstep(-aa,.074+aa,edge))*fade;
    // Suppress any remaining filter tail before the cell boundary.
    float limit = 1.-smoothstep(.32,.34,max(abs(d.x),abs(d.y)));
    foot *= limit;
    body *= limit;
    float pumice = smoothstep(.77,.97,seed.z);
    vec3 chip = mix(vec3(.057,.043,.042),vec3(.31,.126,.061),seed.z);
    chip = mix(chip,vec3(.44,.353,.258),pumice);
    chip = mix(chip,vec3(.091,.082,.078),wear*(1.-pumice)*.79);
    float crown = 1.-smoothstep(.24*radius,radius+aa,dist);
    albedo = mix(albedo,chip*(.74+.41*crown+.38*grit),body*.87);
    cavity *= 1.-.52*(foot-body)-.23*body*(1.-crown);
    return ((q*vec2(1.,1.24))*rot)*(-.57*body/(radius+aa));
  }
`,Qo=`
  #include <normal_fragment_maps>
  float halaCavity = 1.;
  {
    vec2 p = vHalaRock.xz;
    vec3 axis = nonPerturbedNormal * mat3(viewMatrix);
    float px = max(length(dFdx(vHalaRock)),length(dFdy(vHalaRock)));
    float slope = smoothstep(.035,.46,1.-axis.y);
    float wear = vHalaVent.x < 0. ? clamp(vHalaVent.y,0.,1.) : 0.;
    vec3 flow = halaField(p*.009+18.7,px*.009);
    vec3 iron = halaField(halaTurn*p*.033+flow.x*.63,px*.044);
    vec3 seam = halaField(p*.139+iron.x*.41,px*.18);
    vec3 scree = halaField(halaTurn*p*.69+seam.x*.28,px*.83);
    vec3 clinker = halaField(p*3.42+scree.x*.27,px*4.);
    vec3 grit = halaField(halaTurn*p*19.7,px*19.7);

    // Slightly dipping, unequally spaced ash falls. Stratify by actual
    // elevation, so beds turn around the cone and break in its gullies.
    float z = vHalaRock.y+dot(p,vec2(.047,-.031)) + 24.*flow.x+6.8*iron.x+1.9*seam.x;
    float run = dot(p,vec2(.69,.72));
    vec3 bed = halaField(vec2(run*.018,z*.153),px*.18);
    vec3 ledge = halaField(vec2(run*.132,z*.74+scree.x*.32),px*1.04);
    float exposed = (.24+.76*slope)*(1.-wear);
    float stripe = exposed*(.63*bed.x+.37*ledge.x);
    float oxide = smoothstep(-.25,.41,iron.x+.57*flow.x+stripe+.4*scree.x);
    float basalt = smoothstep(.02,.49,-seam.x-.55*iron.x+.62*clinker.x);
    vec3 color = diffuseColor.rgb;
    color *= mix(vec3(.83,.88,.99),vec3(1.29,1.02,.79),oxide);
    color *= mix(vec3(1.),vec3(.49,.66,.81),basalt*.87);
    color += vec3(.054,.024,.006)*oxide*(.41+exposed);
    color *= max(.33,1.04+stripe+.36*seam.x+.41*scree.x+.37*clinker.x+.31*grit.x);

    // Distant Sliding Sands switchback, distinct from the walked mesh.
    float trace = abs(p.y+31.+.43*p.x+24.*sin(p.x*.024+1.1)+4.6*sin(p.x*.075));
    float w = .24+.55*px;
    float dust = (1.-smoothstep(1.-w,1.+w,trace+.37*scree.x))*min(1.,1.3/w)
      *smoothstep(49.,101.,p.x)*(1.-smoothstep(392.,485.,p.x));
    color = mix(color,vec3(.51,.337,.214),dust*.58);
    float packedAsh = smoothstep(.01,1.,wear+wear*(1.-wear)*(.83*clinker.x+.66*grit.x));
    vec3 fines = vec3(.22,.195,.174)*(.96+.21*scree.x+.25*clinker.x+.36*grit.x);
    color = mix(color,fines*halaMapTint,packedAsh*.94);

    vec2 grad = .064*seam.yz+.094*(scree.yz*halaTurn)+.135*clinker.yz+.112*(grit.yz*halaTurn);
    grad *= 1.-.71*packedAsh;
    vec3 joints = halaJoints(halaTurn*p*1.52+.22*clinker.x+.054*grit.x,px*2.6,
                            (.15+.85*basalt)*(1.-packedAsh),halaCavity);
    color *= 1.+joints.x;
    grad += joints.yz*halaTurn;
    grad += halaChips(halaTurn*p*8.47,px*8.47,packedAsh,grit.x,color,halaCavity)*halaTurn;
    #ifndef HALA_LOW
      grad += halaChips(p*23.3+14.,px*23.3,packedAsh,grit.x,color,halaCavity);
    #endif
    diffuseColor.rgb = color;
    vec3 relief = vec3(grad.x,exposed*(.14*bed.z+.105*ledge.z),grad.y);
    relief -= axis*dot(relief,axis);
    vec3 base = mix(normal,nonPerturbedNormal,.37*packedAsh);
    normal = normalize(base-mat3(viewMatrix)*relief);
    roughnessFactor = clamp(roughnessFactor+.08*packedAsh+.16*(1.-halaCavity),.57,1.);
  }
`,Zo=`
  #include <lights_fragment_end>
  {
    vec2 cone = vHalaVent.x < 0. ? vec2(0.) : clamp(vHalaVent,0.,1.);
    float depth = smoothstep(24.,223.,-vHalaRock.y);
    float dawn = smoothstep(-.015,.024,halaSun.y);
    float beam = mix(1.,.09+.91*smoothstep(.019,.135,halaSun.y),depth);
    beam = mix(beam,1.,cone.x*dawn)*(1.-.64*cone.y);
    float facing = dot(nonPerturbedNormal * mat3(viewMatrix),halaSun);
    float lee = 1.-smoothstep(-.47,.27,facing);
    float gold = dawn*(1.-smoothstep(.08,.32,halaSun.y));
    float shade = max(depth*(1.-beam),lee*.64);
    vec3 sky = mix(vec3(1.),vec3(.63,.76,.97),shade);
    sky *= (1.+.37*cone.x-.57*cone.y)*halaCavity;
    reflectedLight.directDiffuse *= beam*halaCavity
      * (1.+gold*vec3(.17,.09,.015)*(.55+cone.x));
    reflectedLight.directSpecular *= beam*halaCavity;
    reflectedLight.indirectDiffuse *= sky;
    reflectedLight.indirectSpecular *= halaCavity*(1.-.52*cone.y);
  }
`;function co(e){let{stone:t,light:o,low:a}=e,c=t(16777215,1.37);return c.normalScale.setScalar(.62),c.customProgramCacheKey=()=>`hala-scoria-3:${a?1:0}`,c.onBeforeCompile=s=>{s.uniforms.halaSun=new Te(o.sun),s.vertexShader=`
      attribute vec2 vent;
      varying vec2 vHalaVent;
      varying vec3 vHalaRock;
    `+s.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vHalaRock = position;
      vHalaVent = vent;
    `),s.fragmentShader=(a?`#define HALA_LOW
`:"")+Xo+s.fragmentShader.replace("#include <color_fragment>",`
        vec3 halaMapTint = diffuseColor.rgb;
        #include <color_fragment>
      `).replace("#include <normal_fragment_maps>",Qo).replace("#include <lights_fragment_end>",Zo)},c}var Jo=`
  attribute vec3 bank, extent;
  varying vec3 here, center, axes;
  varying vec2 radial;
  void main(){
    center=bank;
    axes=extent;
    radial=normalize(bank.xz);
    vec3 p=position*axes;
    p.xz=mat2(radial,vec2(-radial.y,radial.x))*p.xz;
    here=center+p;
    gl_Position=projectionMatrix*viewMatrix*vec4(here,1.);
  }`,$o=`
  uniform highp sampler3D vapor;
  uniform vec3 sun, sunlight;
  uniform float time, opening, budget;
  varying vec3 here, center, axes;
  varying vec2 radial;

  float vaporAt(vec3 q){return textureLod(vapor,q,0.).r-.5;}
  vec3 localDir(vec3 v){
    return vec3(dot(v.xz,radial),v.y,dot(v.xz,vec2(-radial.y,radial.x)))/axes;
  }
  // The return flow at cloud base is slower than the torn streamers above.
  // A separate wind for each octave avoids stretching the field over time.
  vec3 trades(vec3 p){
    return vec3(.80*p.x-.60*p.z,p.y,.60*p.x+.80*p.z);
  }
  void main(){
    vec3 view=normalize(here-cameraPosition);
    vec3 ro=localDir(cameraPosition-center), rd=localDir(view);
    float scale=1./length(rd);
    rd*=scale;
    float b=dot(ro,rd);
    vec3 mid=ro-rd*b;
    float h=1.-dot(mid,mid);
    if(h<=0.) discard;
    float chord=sqrt(h);
    float outer=smoothstep(2700.,3800.,length(center.xz));
    float side=max(0.,dot(view,sun));
    float downwind=pow(side,21.);
    float dawn=smoothstep(-.155,.008,sun.y), day=smoothstep(.026,.29,sun.y);
    float gold=smoothstep(-.087,-.006,sun.y)*(1.-day);
    vec3 shadow=mix(vec3(.003,.006,.014),vec3(.065,.081,.163),dawn);
    shadow=mix(shadow,vec3(.27,.383,.572),day);
    vec3 bounce=mix(vec3(.011,.018,.036),vec3(.365,.367,.533),dawn);
    bounce=mix(bounce,vec3(.94,.548,.492),gold*(.32+.49*side));
    bounce=mix(bounce,vec3(.69,.818,1.),day);
    vec3 rim=mix(vec3(.019,.03,.06),vec3(.85,.819,.9),dawn);
    rim=mix(rim,vec3(.8,.5,.31)+sunlight*(1.15+downwind),gold*(.36+.64*side));
    rim=mix(rim,vec3(1.52,1.59,1.72),day);

    // Work in world metres. The same field crosses every volume boundary;
    // the ellipse only bounds the integral and tapers the moisture supply.
    float count=floor(budget-2.*outer+.5);
    float stepSize=2.*chord/count;
    vec3 ds=rd*stepSize;
    vec3 start=mid-rd*chord+.5*ds;
    vec3 rayStep=view*(scale*stepSize);
    vec3 origin=cameraPosition-view*((b+chord)*scale)+.5*rayStep;
    vec3 freq=vec3(.000234,.000506,.000369);
    vec3 flow=trades(origin)*freq+time*vec3(.00194,-.00023,-.00032);
    vec3 delta=trades(rayStep)*freq;
    vec3 lightStep=trades(sun)*freq;
    vec3 localLight=localDir(sun);
    float opacity=0., fill=0., beam=0.;
    for(int i=0;i<MAX_STEPS;i++){
      if(float(i)>=count || opacity>.986) break;
      float t=float(i);
      vec3 p=start+t*ds;
      vec3 spot=origin+t*rayStep;
      vec3 q=flow+t*delta;
      float mass=vaporAt(q);
      vec3 fold=q*2.41+vec3(time*.00154,.29,-.17);
      float billow=vaporAt(fold);
      float lace=vaporAt(q*6.13+vec3(time*.0041,.118+mass*.03,billow*.026));
      float cloud=.87*mass+.48*billow+.245*lace;
      // The ESE saddle is a fixed cleft, not a mask tracked to the disc.
      // Leave the high part of the notch open even before first contact.
      float crossGap=abs(dot(spot.xz,vec2(-.41151,.9114)));
      float gap=(1.-smoothstep(104.,340.+billow*115.,crossGap))
               *smoothstep(-.045,-.019,spot.y/max(spot.x,1.));
      float envelope=dot(p,p)+.13*p.y;
      float density=smoothstep(-.19,.24,.46-.87*envelope+cloud-opening*gap);
      density*=1.-smoothstep(.70,.98,dot(p,p));
      if(density<.003) continue;
      // Probe the next curl and the bank behind it towards the real sun.
      // Shadow tails run almost horizontally at dawn; thin tips transmit amber.
      float nearMass=vaporAt(q+lightStep*49.);
      float shade=vaporAt(q+lightStep*153.);
      vec3 lit=p+localLight*113.;
      float cover=smoothstep(-.24,.42,.44-.75*dot(lit,lit)+.79*shade+.35*nearMass);
      float lift=.43+.61*p.y+.33*(mass-nearMass)+.2*billow;
      float light=smoothstep(.23,.93,lift+.24*(1.-density)-.28*cover);
      float a=(1.-opacity)*(1.-exp2(-density*stepSize*5.3));
      fill+=a*clamp(lift+.09-.29*cover,0.,1.);
      beam+=a*light;
      opacity+=a;
    }
    if(opacity<.004) discard;
    vec3 color=mix(shadow,bounce,fill/opacity);
    color=mix(color,rim,beam/opacity);
    color=mix(color,bounce,outer*.29);
    color+=gold*downwind*vec3(.72,.272,.111)*(.12+.88*(1.-opacity));
    gl_FragColor=vec4(color,opacity);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`;function io({root:e,light:t,low:o,random:a}){let s=new Uint8Array(32768);for(let y=0;y<s.length;y++)s[y]=a()*256;let l=new Jt(s,32,32,32);l.format=no,l.minFilter=l.magFilter=rt,l.wrapS=l.wrapT=l.wrapR=nt,l.needsUpdate=!0;let n=[];function r(y,C,g,h,T,d){let p=y*Math.PI/180;n.push([C*Math.sin(p),g,-C*Math.cos(p),h,T,d])}for(let y=0;y<20;y++)r(18*y+6,3830+135*Math.cos(y*2.7),-168+38*Math.sin(y*3.7),307+108*a(),138+45*a(),834+104*a());r(63,2910,-124,288,111,561),r(84,2850,-113,297,137,704),r(99,2990,-93,282,145,548),r(109,2790,-51,231,134,381),r(122,2880,-53,268,119,470),r(137,2660,-121,274,108,532),r(90,2360,-166,187,86,512),r(102,2200,-123,198,91,380),r(110,1940,-88,154,62,187),r(48,2540,-136,336,159,589),r(53,1930,-184,245,137,393),r(58,1550,-194,186,104,243),r(49,1270,-197,213,92,249),r(53,984,-199,174,76,155),r(48,771,-188,136,53,145),n.sort((y,C)=>C[0]**2+C[2]**2-y[0]**2-y[2]**2);let i=new so(1,o?10:14,o?7:10),x=new to().copy(i);i.dispose();for(let[y,C]of[["bank",0],["extent",3]]){let g=new Float32Array(n.flatMap(h=>h.slice(C,C+3)));x.setAttribute(y,new eo(g,3))}x.instanceCount=n.length;let u=o?8:12,f={vapor:new Te(l),time:t.clock,sunlight:t.solarRGB,sun:new Te(t.sun),opening:new Te(1.52),budget:new Te(u)},m=new ao({uniforms:f,defines:{MAX_STEPS:u},vertexShader:Jo,fragmentShader:$o,transparent:!0,depthTest:!0,depthWrite:!1}),v=new he(x,m);return v.name="Koʻolau · 무역풍 운해",v.userData.noHorizon=!0,v.frustumCulled=!1,v.renderOrder=-4,e.add(v),{tick({sun:y,quality:C=1}){f.sun.value=y,f.opening.value=.82+.7*Ne.smoothstep(y.y,-.084,-.018),f.budget.value=u*Ne.clamp(C,.7,1)}}}var{sin:$,cos:xe,sqrt:at,hypot:po,min:At,max:uo,abs:He,PI:fo}=Math,we=2*fo;function qe(e){return()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296}function St(){return{p:[],c:[],uv:[],flex:[],faces:[]}}function Yo(e){let t=new Oe({vertexColors:!0,side:Yt,roughness:.76});return t.customProgramCacheKey=()=>"ahinahina-1",t.onBeforeCompile=o=>{o.uniforms.tradeTime=e.clock,o.vertexShader=`attribute float flex;
      uniform float tradeTime;
      varying vec2 nap;
    `+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      nap=uv;
      float gust=sin(tradeTime*1.84+position.z*1.39+position.x*.7);
      float flutter=sin(tradeTime*4.37+position.x*11.2-position.z*6.5);
      transformed.xz+=flex*vec2(-.018-.017*gust-.007*flutter,.008*gust+.004*flutter);`),o.fragmentShader=`varying vec2 nap;
`+o.fragmentShader.replace("#include <opaque_fragment>",`
      float thread=nap.x*13.+.55*sin(nap.y*13.+nap.x*3.);
      float fibre=sin(thread*3.8)*sin(thread*2.3+nap.y*7.);
      float silk=clamp(nap.y*2.,0.,1.)*(1.+.28*fibre*(1.-smoothstep(.09,.68,fwidth(thread))));
      vec3 toEye=normalize(vViewPosition);
      float rim=pow(1.-clamp(dot(normal,toEye),0.,1.),2.);
      float fringe=smoothstep(.62,.99,abs(nap.x));
      outgoingLight*=1.+silk*(.34*rim+.13*fringe);
      #if NUM_DIR_LIGHTS > 0
        float scatter=pow(max(0.,dot(-toEye,directionalLights[0].direction)),5.);
        outgoingLight+=directionalLights[0].color*diffuseColor.rgb*silk*scatter*(.045+.12*rim+.07*fringe);
      #endif
      #include <opaque_fragment>`)},t}function er(e,{x:t,y:o,z:a,r:c,seed:s},l,n){let r=qe(s),i=a===3.84,x=i?n?86:136:Math.round((n?39:70)*(.48+1.2*c)),u=Math.ceil(.23*x),f=we*r(),m=i?n?4:6:n?2:4,v=new E(8823710),y=new E(15134703),C=new E(5715756),g=new E(12819046),h=e.p.length/3;for(let T=0;T<9;T++){let d=we*T/9,p=c*xe(d),b=c*$(d),M=t+.32*p,_=a+.32*b;e.p.push(M,l(M,_)-.12*c,_,t+.18*p,o+.29*c,a+.18*b),e.c.push(.028,.015,.011,.105,.062,.038),e.uv.push(0,0,0,0),e.flex.push(0,0);let B=h+T*2,S=h+(T+1)%9*2;e.faces.push(B,B+1,S,S,B+1,S+1),T>0&&T<8&&e.faces.push(h+1,S+1,B+1)}for(let T=0;T<x+u;T++){let d=T>=x,p=(T+.5)/x,b=T*2.399963+f+.12*(r()-.5),M=xe(b),_=$(b),B=c*(d?.42+.36*r():.88+.19*r()-.2*(1-p)**6),S=d?1.45+.3*r():1.55*at(p)+.11*(r()-.5),G=d?.84+.41*r():.19+.27*p+.1*r(),R=(r()-.5)*1.4,w=c*(.044+.021*r())*(n?1.29:1),D=d?C.clone().lerp(g,r()**2):v.clone().lerp(y,.13+.78*r()),I=B*$(S),ne=B*xe(S),Ae=l(t+M*I,a+_*I)-o,Q=d?At(m,3):m;for(let U=0;U<=Q;U++){let A=U/Q,V=U===Q,le=I*A-.12*ne*G*A*(1-A),me=c*(d?.25:.22)+ne*A+B*G*A*(.58-A)+Ae*A*A*(d?.96:.63*p),Z=w*(.45+.68*$(fo*A))*(1-.53*A*A),ae=R*A,J=S+G*(2*A-.58),j=e.p.length/3;for(let k=V?0:-1;k<=(V?0:1);k++){let F=V?0:k===0?.59*Z:0,q=le-$(J)*(F+k*Z*$(ae)),se=k*Z*xe(ae)+.06*B*R*A*A;e.p.push(t+M*q-_*se,o+me+xe(J)*(F+k*Z*$(ae)),a+_*q+M*se);let ce=(.19+.87*at(A))*(k===0?1.14:k>0?.94:.74);e.c.push(D.r*ce,D.g*ce,D.b*ce),e.uv.push(k,d?-A:A),e.flex.push(B*A*A*(d?.21:1))}if(U)for(let k=0;k<2;k++){let F=j-3+k;e.faces.push(F,F+1,V?j:j+k),V||e.faces.push(F+1,j+k+1,j+k)}}}}function tr(e){let t=e?128:256,o=t-1,a=qe(4858545),c=new Float32Array(t*t),s=(i,x)=>(x&o)*t+(i&o);for(let i=0;i<c.length;i++)c[i]=.24*(a()-.5);for(let i=0;i<1800;i++){let x=a()*t,u=a()*t,f=(.8+6*a()**5)*t/256,m=.6+.65*a();for(let v=Math.floor(u-1.4*f);v<=u+1.4*f;v++)for(let y=Math.floor(x-1.2*f);y<=x+1.2*f;y++){let C=((y-x)**2+((v-u)/m)**2)/(f*f)+.21*(a()-.5);C<1.1&&(c[s(y,v)]+=At(1,f*.6)*(C<.63?-at(.63-C):.13))}}let l=new Uint8Array(t*t*4),n=new Uint8Array(l.length);for(let i=0;i<t;i++)for(let x=0;x<t;x++){let u=s(x,i),f=c[u],m=c[s(x-1,i)]-c[s(x+1,i)],v=c[s(x,i-1)]-c[s(x,i+1)],y=127/at(1+m*m+v*v),C=At(255,uo(35,219+211*f));l[4*u]=l[4*u+1]=l[4*u+2]=C,n[4*u]=128+y*m,n[4*u+1]=128+y*v,n[4*u+2]=128+y,l[4*u+3]=n[4*u+3]=255}function r(i){let x=new $t(i,t,t);return x.wrapS=x.wrapT=nt,x.magFilter=rt,x.minFilter=oo,x.generateMipmaps=x.needsUpdate=!0,x}return new Oe({vertexColors:!0,flatShading:!0,roughness:.91,map:r(l),normalMap:r(n)})}var lo=[4470843,5523273,4340545,7294016,5783100,8409146,9523767,5457994];function or(e,{x:t,y:o,z:a,r:c,seed:s},l,n){let r=qe(s),i=new E(lo[Math.floor(r()*lo.length)]),x=we*r(),u=xe(x),f=$(x),m=.5+.44*r(),v=c<(n?.15:.085),y=c*(v?.35+.43*r():.45+.67*r()),C=.36*(r()-.5),g=.54*(r()-.5),h=v?4:n?5:6+Math.floor(r()*3),T=!v&&c>(n?.72:.36),d=e.p.length/3;function p(S,G,R,w){let D=t+c*(u*S-f*G),I=a+c*(f*S+u*G),ne=o+R*y+(R<=0?1:.29)*(l(D,I)-o)+c*(S*C+G*g)*uo(0,R);e.p.push(D,ne,I),e.c.push(i.r*w,i.g*w,i.b*w),e.uv.push(2.1*(c*S+.53*(ne-o)),2.1*(c*G-.79*(ne-o)))}let b=.35+.36*r(),M=.4*(r()-.5);for(let S=0;S<h;S++){let G=we*(S+.38*r())/h,R=.74+.25*r(),w=R*xe(G),D=m*R*$(G);p(w*.96,D*.96,-.21,.36),T&&p(w,D,.28+.24*r(),.71+.26*r()),v||p(w*b+M,D*b,.71+.21*r(),.85+.44*r())}let _=e.p.length/3,B=(_-d)/h;p(M,0,1,1.17);for(let S=0;S<h;S++){let G=d+S*B,R=d+(S+1)%h*B;for(let w=0;w<B-1;w++)e.faces.push(G+w,G+w+1,R+w,R+w,G+w+1,R+w+1);e.faces.push(G+B-1,_,R+B-1)}}function xo(e,{x:t,y:o,z:a,r:c},s,l){let n=e.p.length/3;e.p.push(t,o+.016,a),e.c.push(0,0,0,.78);for(let r=0;r<l;r++){let i=we*r/l,x=t+xe(i)*c*1.32,u=a+$(i)*c*1.32;e.p.push(x,s(x,u)+.016,u),e.c.push(0,0,0,0),e.faces.push(n,n+1+(r+1)%l,n+1+r)}}function Mt(e,t,o,a,c=!1){if(!t.p.length)return;let s=new _e,l=(r,i,x)=>s.setAttribute(r,new z(i,x));l("position",t.p,3),l("color",t.c,c?4:3),t.uv.length&&l("uv",t.uv,2),t.flex.length&&l("flex",t.flex,1),s.setIndex(t.faces),c||s.computeVertexNormals(),s.computeBoundingSphere();let n=new he(s,a);n.name=o,n.castShadow=n.receiveShadow=!c,n.userData.noHorizon=!0,e.add(n)}function mo(e,{height:t,centre:o,west:a,east:c,north:s,south:l}){let{root:n,light:r,low:i}=e,x=qe(9642077),u=Yo(r),f=tr(i),m=new ro({vertexColors:!0,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),v=new Map,y=[],C=[],g=(d,p)=>d<0?a(p):c(p);function h(d,p,b,M=!1){let _=b*1.33+.04;if(p<s+_||p>l-_||po(d+21,p+9)<6.4+_)return;let B=d<o(p)?-1:1;for(let R of[p,p-_,p+_]){let w=B*(d-g(B,R));if(w<_||w>7-_)return}if(y.some(R=>po(d-R.x,p-R.z)<1.05*(R.r+b)))return;let S=t(d,p);if(d>0&&He(p-.45*d)<1.2*b+.07*d&&S+b*1.5>1.45-.03*d)return;let G={x:d,y:S,z:p,r:b,seed:Math.imul(Math.round(d*1e3),7919)^Math.imul(Math.round(p*1e3),3571)};M?y.push(G):C.push(G)}h(5.7,3.84,.49,!0),h(5.02,4.46,.197,!0),h(5.16,-4.76,.33,!0),h(5.78,-11.92,.46,!0),h(-13.29,8.26,.39,!0),h(-12.75,8.81,.19,!0);for(let d=s+8;d<l-4;d+=19+x()*23){if(He(d)<17)continue;let p=x()<.5?-1:1,b=g(p,d)+p*(1.24+x()*.78);h(b,d,.29+x()*.19,!0),x()<.47&&h(b-.25*p,d+.77,.16+x()*.084,!0)}h(6.38,4.92,.82),h(5.38,2.55,.48),h(4.61,3.36,.126),h(5.1,-.87,.69),h(6.38,-2.23,.97);for(let d of[-1,1])for(let p=s+2;p<l-2;p+=(He(p)<15?.59:2.34)*(.56+1.15*x())){let b=.18+.89*x()**2,M=g(d,p)+d*(.26+1.54*b+3.6*x()**2),_=He(p)<16,B=x()*4294967296>>>0,S=qe(B);h(M,p,b);let G=_?18:9;for(let R=0;R<G;R++){let w=we*S(),D=.7*b+S()**2*1.65,I=R===0?.12+.25*S():.022+.088*S()**2;if(i&&R>=(_?8:3))break;h(M+xe(w)*D,p+$(w)*D,I)}}function T(d){let p=Math.floor((d+27)/54);return v.has(p)||v.set(p,{herbs:St(),rocks:St(),ao:St()}),v.get(p)}for(let d of y){let{herbs:p,ao:b}=T(d.z);er(p,d,t,i),xo(b,d,t,10)}for(let d of C){let{rocks:p,ao:b}=T(d.z);or(p,d,t,i),(d.r>(i?.15:.08)||He(d.z)<13)&&xo(b,d,t,d.r>.46?9:d.r>.14?6:4)}for(let{herbs:d,rocks:p,ao:b}of v.values())Mt(n,d,"ʻĀhinahina · 은검초",u),Mt(n,p,"ʻAʻā · 현무암 너덜",f),Mt(n,b,"접지 그늘",m,!0);return function(){}}var{sin:Ft,cos:Re,tan:go,PI:ge}=Math,rr=2*ge,We=(e,t)=>new E(e).multiplyScalar(t);function Le(e,t,o){let a=Re(o),c=Ft(o);return(s,l,n)=>[e+a*s+c*n,l,t-c*s+a*n]}function Ve(e=!1){let t=[],o=[],a=[],c=[],s=new Be,l=new Be,n=new Be,r=new E;function i(f,m,v,y,C){let g=t.length/3;c.push(g,g+1,g+2),C&&c.push(g,g+2,g+3),e&&(s.fromArray(m),n.fromArray(v).sub(s).cross(l.fromArray(y).sub(s))),r.set(f);for(let h of C?[m,v,y,C]:[m,v,y])if(t.push(...h),o.push(r.r,r.g,r.b),e){let[T,d,p]=h;Math.abs(n.y)>Math.max(Math.abs(n.x),Math.abs(n.z))?a.push(T,p):a.push(Math.abs(n.x)>Math.abs(n.z)?p:T,d)}}function x(f,m,v,y,C,g,h,T){let d=M=>[f(v-g/2,y-h/2,M),f(v+g/2,y-h/2,M),f(v+g/2,y+h/2,M),f(v-g/2,y+h/2,M)],p=d(C+T/2),b=d(C-T/2);i(m,...p),i(m,...b.slice().reverse());for(let M=0;M<4;M++){let _=(M+1)%4;i(m,b[M],b[_],p[_],p[M])}}function u(f,m,v,y=!1,C=!0){let g=new _e;g.setAttribute("position",new z(t,3)),g.setAttribute("color",new z(o,3)),e&&g.setAttribute("uv",new z(a,2)),g.setIndex(c),g.computeVertexNormals(),g.computeBoundingSphere();let h=new he(g,v);h.name=m,h.receiveShadow=!0,h.castShadow=C,y&&(h.userData.noHorizon=!0),f.add(h)}return{face:i,box:x,mount:u}}function Ke(e,t,o,a){for(let c=1;c<a.length;c++){let[s,l]=a[c-1],[n,r,i]=a[c],x=t(-l*o,s,l),u=t(l*o,s,l),f=t(r*o,n,r);r===0?e.face(i,x,u,f):l===0?e.face(i,x,f,t(-r*o,n,r)):e.face(i,x,u,f,t(-r*o,n,r))}}var je=ge/8,Y=go(je),ie=5*Y,ho=[7428176,6903373,5326664,9201746,5721420,7758425,5654597,9598305];function nr(e,t,o,a,c,s){let l=[.26,.535,.731,.995,1.18];for(let n=0;n<l.length-1;n++){let r=l[n],i=l[n+1]-r,x=Math.max(2,Math.round((a-o)/(n%2?.49:.64))),u=o;for(let f=0;f<x;f++){let m=f===x-1?a:o+(a-o)*(f+1+s()*.42-.21)/x,v=5.217+.044*s(),y=.017+.023*s(),C=We(ho[Math.floor(s()*ho.length)],.84+.31*s()),g=[[u+.009,r+.008],[m-.009,r+.008],[m-.009,r+i-.008],[u+.009,r+i-.008]],h=g.map(([p,b],M)=>t(p+(M===1||M===2?-1:1)*y*(.5+s()),b+(M<2?1:-1)*(.009+.022*s()),v+.012*s())),T=g.map(([p,b])=>t(p,b,c?5.135:v-.024)),d=We(C,.51);for(let p=0;p<4;p++){let b=(p+1)%4;c||e.face(d,t(...g[p],5.13),t(...g[b],5.13),T[b],T[p]),e.face(We(C,p===0?.54:.83),T[p],T[b],h[b],h[p])}e.face(C,...h),u=m}}}function ar(e,t,o,a,c,s){Ke(e,o,Y,[[-4,5.87],[.17,5.87,5260354],[.255,5.79,9336676],[.255,0,7955542]]);for(let[l,n]of a?[[-1,-.61/ie],[.61/ie,1]]:[[-1,1]]){let r=(x,u)=>[o(l*Y*u,x,u),o(n*Y*u,x,u)],i=r(.255,5.155);for(let[x,u,f]of[[1.17,5.155,3747890],[1.17,5.31,5522244],[1.245,5.31,9861474],[1.285,5.27,11573116],[1.285,4.77,9993831],[1.2,4.77,6705222],[1.2,4.85,4339002],[.255,4.85,5851716]]){let m=r(x,u);e.face(f,...i,m[1],m[0]),i=m}nr(t,o,l===-1?-5.19*Y:.65,n===1?5.19*Y:-.65,c,s)}}var ze=5455156,K=3747632,sr=10913896;function cr(e,t,o,a,c){let s=(...r)=>e.box(o,...r),l=(r,i,x,u)=>t.face(12308177,o(r,x,5),o(i,x,5),o(i,u,5),o(r,u,5)),n=a?.61:ie/3;for(let r of[-1,1]){s(ze,r*n,a?1.625:2.14,5,a?.147:.092,a?2.74:1.73,.166),s(sr,r*n,a?1.625:2.14,5.09,.026,a?2.74:1.73,.021);let i=r*(ie+n)*.5;s(K,i,1.331,5,ie-n,.096,.194),c||s(9336162,i,1.378,5.07,ie-n,.028,.078)}if(s(K,0,2.882,5,ie*2,.134,.185),s(8544333,0,2.815,5.077,ie*2,.027,.065),l(-ie,-n,1.33,2.85),l(n,ie,1.33,2.85),!a)s(K,0,1.331,5,2*n,.096,.194),l(-n,n,1.33,2.85);else{for(let r of[-.626,.626])s(6309693,r,.77,5.02,.136,1.03,.58);s(9731430,0,.296,5.05,1.16,.08,.33),s(8609352,0,1.665,5.19,.985,.042,.054);for(let r of[-1,1])s(K,.482*r,1.665,5.122,.048,.046,.156);s(ze,0,.602,5,1.104,.55,.128),s(K,0,.88,5,1.104,.093,.152),s(ze,0,2.48,5,1.104,.123,.16),s(10059617,.431,1.361,5.141,.04,.395,.051);for(let r of[1.176,1.546])s(K,.431,r,5.066,.042,.042,.124);l(-n,n,.88,2.85)}}function ir(e,t,o,a,c){Ke(e,o,Y,[[3.61,0],[2.942,4.89,5587001],[2.942,5.11,K],[3.046,5.11,K],[3.09,5.78,6900023],[3.26,5.78,5258553],[3.26,5.82,3747374],[3.322,5.82,9269602],[3.322,5.75,5522242]]);let s=(n,r,i=0)=>o(n,3.322+.173*(5.75-r)+i,r),l=a?6:10;for(let n=0;n<l;n++){let r=Y*(2*n/l-1),i=r+2*Y/l,x=We(7361611,.82+.29*c());for(let[m,v,y]of[[5.75,5.45,.82],[5.45,1.085,1]])e.face(We(x,y),s(r*m,m),s(i*m,m),s(i*v,v),s(r*v,v));let u=(m,v,y)=>s(r*m+v,m,y),f=n?.019:.035;t.face(4732727,u(5.75,-f,0),u(5.75,0,.043),u(1.09,0,.043),u(1.09,-f,0)),t.face(9794657,u(5.75,0,.043),u(5.75,f,0),u(1.09,f,0),u(1.09,0,.043))}Ke(e,o,Y,[[4.085,1.11],[4.203,1.11,3419954],[4.203,1.215,K],[4.251,1.215,9795430],[4.274,0,6310212]]),t.box(o,9005656,0,4.16,1.124,.91,.022,.045);for(let n of[-1.56,0,1.56])t.box(o,ze,n,3.011,5.38,.125,.16,.72)}function pr(e,t,o,a,c){let s=5/Re(je);if(e.box(o,ze,0,2.138,s,.236,1.71,.275),e.box(o,K,0,1.375,s,.253,.185,.295),e.box(o,7885889,0,2.898,s,.314,.236,.33),e.box(o,4995380,0,1.724,3.24,.208,2.94,.208),e.box(o,K,0,2.85,3.24,.241,.112,.241),e.box(t,6506297,0,3,3.24*Re(je),2*3.24*Ft(je),.262,.19),!a&&!c){for(let l of[-1.08,1.08])e.box(t,K,l,.453,4.38,.117,.402,.354);for(let l of[4.24,4.4,4.56])e.box(t,9726791,0,.68,l,2.61,.071,.139)}}function lr(e,t){let o=[[-203,126,7.8,.1,2.54],[-218,105,5.4,1.4,1.63],[-213,83,5.25,-.2,2.12],[-227,69,4.4,-2.2,.93],[-237,139,3.9,-4.5,2.72]],a=t?12:20,c=rr/a,s=go(c/2),l=Re(c/2);for(let[n,r,i,x,u]of o){let f=x+1.43*i,m=l*i,v=x-1;for(let C=0;C<8;C++){let g=Le(n,r,C*ge/4);Ke(e,g,Y,[[-42,1.61*i],[v,1.12*i,6903116],[x,1.092*i,9338995],[x+.105,1.092*i,5459536],[x+.105,.82*i,13023920]])}for(let C=0;C<a;C++){let g=Le(n,r,u+C*c);Ke(e,g,s,[[x,m],[x+i*.26,m,10656918],[f-1.04,m,13881028],[f-.68,m,C%3===1?5330018:12565173],[f-.68,m*1.037,3752011],[f+.19,m*1.037,5264737],[f+.19,C===0?m*.955:m,9802124]]);let h=C===0,T=t?4:7,d=(p,b,M)=>p>=ge/2?g(0,f+.19+i,0):g(b*s*m*Re(p)*M,f+.19+i*Ft(p)*M,m*Re(p)*M);for(let p=0;p<T;p++){let b=ge*.5*p/T,M=ge*.5*(p+1)/T,_=h?3226181:C%4===2?14605526:15657696,B=h?.955:1;if(e.face(_,d(b,-1,B),d(b,1,B),d(M,1,B),p+1<T?d(M,-1,B):null),h)for(let S of[-1,1]){let G=S===1?.955:1.055,R=S===1?1.055:.955;e.face(10658979,d(b,S,G),d(b,S,R),d(M,S,R),p+1<T?d(M,S,G):null)}}}let y=Le(n,r,u-.94);e.box(y,11446691,0,x+.636*i,i,.396*i,1.27*i,.31*i),e.box(y,7564909,0,x+1.28*i,i,.41*i,.071*i,.342*i)}}function vo({root:e,stone:t,low:o}){let a=Ve(),c=Ve(!0),s=Ve(),l=Ve(),n=Ve(),r=3055,i=()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296;for(let u=0;u<8;u++){let f=u*ge/4,m=Le(-21,-9,f),v=u===1;ar(a,c,m,v,o,i),cr(s,l,m,v,o),pr(s,m,Le(-21,-9,f+je),v,o)}for(let u=0;u<8;u++)ir(a,s,Le(-21,-9,u*ge/4),o,i);lr(n,o);let x=u=>new Oe({vertexColors:!0,...u});a.mount(e,"Puʻuʻulaʻula · 정상 대피소",x({roughness:.79})),c.mount(e,"현무암 조적 외벽",t(16777215,1.27),!0),s.mount(e,"대피소 · 골조와 이음매",x({roughness:.62}),!0),l.mount(e,"정상 전망창",x({metalness:.79,roughness:.125,transparent:!0,opacity:.54,depthWrite:!1,envMapIntensity:1.32}),!0,!1),n.mount(e,"Haleakalā Observatory",x({roughness:.59}),!1,!1)}var{sin:ee,cos:Xe,exp:xr,floor:bo,min:yo,max:To,abs:Ce,imul:_t,PI:ur}=Math,ct=(e,t,o)=>e+(t-e)*o,Co=e=>To(0,yo(1,e)),Bt=e=>e*e*(3-2*e),N=(e,t,o)=>Bt(Co((o-e)/(t-e))),H=e=>xr(-e*e);function st(e,t){let o=_t(e,1597334677)^_t(t,3812015801);return o=_t(o^o>>>16,2246822519),(o^o>>>13)/2147483648}function ue(e,t){let o=bo(e),a=bo(t),c=Bt(e-o),s=Bt(t-a);return ct(ct(st(o,a),st(o+1,a),c),ct(st(o,a+1),st(o+1,a+1),c),s)}var dr=[[649,-250,138,110,-154,71,.403,12146231,4.84,.16,.34,.57],[820,-177,132,101,-175,54,.32,8800566,4.08,.73,.24,.43],[1072,-295,205,162,-166,89,.39,12214850,5.29,.38,.29,.51],[998,18,183,152,-172,74,.36,10505010,4.97,.26,.38,.62],[1326,-563,116,91,-205,58,.3,8210754,4.42,.82,.18,.39],[1536,-246,143,112,-210,65,.38,10315598,5.19,.61,.34,.46],[1718,-290,155,114,-213,64,.47,11817782,3.28,.47,.27,.37],[1828,24,165,101,-210,60,.26,8671300,5.06,.68,.15,.47],[735,-427,76,57,-187,37,.31,7357770,3.82,.91,.32,.32],[966,-494,99,66,-199,45,.42,10837318,5.66,.53,.41,.48],[806,-30,68,48,-187,33,.29,7356471,4.69,.09,.13,.59],[1235,-92,91,79,-216,51,.34,9261110,3.39,.45,.26,.54],[1386,124,104,67,-227,56,.46,11367505,4.61,.76,.45,.36],[1928,-536,112,71,-224,49,.28,6832451,5.43,.31,.23,.53]],fr=[[192,27,40],[144,22,32],[176,24,37],[160,24,35],[104,18,26],[80,15,22]],mr=[[128,17,26],[96,14,21],[112,16,23],[104,15,23],[68,12,16],[52,10,14]];function So(e,t,o){let a=new E,c=new E(3485240),s=new E(2170150),l=new E(15047260),n=new E(11963508),r=new E(8609106);dr.forEach(([i,x,u,f,m,v,y,C,g,h,T,d],p)=>{let[b,M,_]=(e.low?mr:fr)[p<4?p:p<8?4:5],B=new E(C),S=p*37+13,G=S*.63,R=.32+.24*h+.12*ee(G),w=p%2?-1:1,D=g+w*(.86+.44*Xe(G)),I=.018+.096*h*h,ne=Array.from({length:b},(Q,U)=>{let A=2*ur*U/b,V=ee(A),le=-Xe(A),me=Xe(A-g),Z=ue(2.8*V+S,2.8*le),ae=ue(8*V,8*le+S),J=2*ee((A-g)*.5)/R,j=H(J*J)*(.89+.11*ae),k=H((Ce(J)-1.12)*4.1),F=y*(1+.12*ee(2*A+G)+.083*Z+.046*ae+.11*j-.055*me),q=1+.126*Xe(3*A-G)+.086*Z+.044*ee(5*A+S)+.13*me,se=-.078*me-T*j+.069*Z+.037*ae+.043*k+.036*ee(4*A+G)+.016*ue(19*V+S,19*le);return{a:A,u:V,v:le,lip:F,base:q,rim:se,breachCut:j,crag:ae,spur:Z}}),Ae=Array.from({length:M+_+1},(Q,U)=>{let A=U<M?(U-M)/M:(U-M)/_;return A<0?A*(.43-.57*A):A*(.46+.89*A)});t.rings(b,M+_,(Q,U)=>{let{a:A,u:V,v:le,lip:me,base:Z,rim:ae,breachCut:J,crag:j,spur:k}=ne[Q],F=Ae[U],q=To(0,F),se=yo(1,1+F),ce=N(.06,.86,se),It=F<0?me*se:ct(me,Z,q),ut=i+u*V*It,dt=x+f*le*It,Ut=ue(.16*ut,.16*dt),Fe=ue(.046*ut,.046*dt),Pe=ue(V*4+S+F*1.4,le*4-F*2.3),ft=A+.067*Pe+.082*q*k,mt=ee(ft),ht=Xe(ft),et=ue(7.3*mt+S+F*.76,7.3*ht-F*.45),Ie=ue(15*mt-F*.68,15*ht+S+F*.91),tt=ue(29*mt+F,29*ht+S+F*1.3),Nt=H((et+.22*Ie)*4.6),Ot=H((Ie+.17*tt)*5.4),ot=.56*et+.31*Ie+.13*tt,gt=N(-.03,.28,F)*(1-N(.79,1.21,F)),Ue=2*ee((ft-g-w*.14*q)*.5)/(R*(.5+.84*q)),Io=H((q-.56)*5)*H(Ue*3.8),vt=H(Ue*Ue)*(1-Io)*N(-.1,.32,F)*(1-N(.84,1.28,F)),Ht=H((Ce(Ue)-1.02)*5)*gt,qt=H((Ce(Ue)-.52)*6)*gt,Uo=D+w*(.27*q+.09*ee(6*q))+.043*Pe,Vt=Ce(2*ee((A-Uo)*.5)),bt=Vt/(.067+.135*q+.024*Fe),Wt=N(-.18,.19,F)*(1-N(.86,1.31,F)),jt=H(bt*bt)*Wt,zt=H((bt-1.12)*4)*Wt,yt=H(Vt/.072)*N(-.33,-.04,F)*(1-N(.03,.42,F)),Kt=F+.044*Pe+.022*Ie+.017*j,Xt=H((Kt+.19)/.051)*(.66+.34*et)*(1-J),No=H((Kt+.11)/.035)*(1-.65*J),Oo=1-N(.04,.76,F),Ho=F*F/(Ce(F)+I),qo=1-se*(.16+.84*se),Vo=F<0?d*qo*Ce(F)/(Ce(F)+I):Ho*(1.18+I-.18*q),Tt=(.58+.76*h)*gt*(1-.56*vt),Qt=ce*Oo,Wo=ae*Qt-Vo+.034*Xt-.063*yt+Tt*(.075*ot-.048*Nt-.024*Ot)+Qt*(.022*ot+.008*tt)+.032*Ht+.019*qt+vt*(.101*N(.09,.68,F)-.029+.013*Ie)+.031*zt-jt*(.039-.029*Fe),jo=m+v*Wo+(.71*Fe+.36*Ut)*(.41+.59*ce)-66*N(.97,1.35,F),Ct=H(F/(.157+.042*j+.025*h))*(1-.74*J)*(1-.82*yt),Zt=(1-N(.09,.99,se))*(1-.58*J*ce),zo=N(-.67,.85,k+.56*et+.26*Fe),Ko=N(-.22,.77,ee(2*A+G+.55*Pe)+.52*ot+.3*Fe);a.copy(B).lerp(r,.38*h+.22*N(.35,1,F)),a.lerp(l,.28*zo*ce+.46*Ct+.19*No),a.lerp(c,ce*(.45*Ko+.33*Xt)*(1-.66*Ct)),a.lerp(n,vt*(.43+.12*Pe+.17*h)+.12*qt),a.lerp(c,.72*jt+.19*zt+.06*Ht),a.lerp(s,Co(.86*Zt+.54*yt+.37*Tt*Nt+.22*Tt*Ot)),a.multiplyScalar(.96+.14*Fe+.095*Ut+ce*(.22*ot+.072*tt)),t.point(ut,jo,dt,a),o.push(Ct,Zt)})})}var{abs:pt,sin:te,cos:be,exp:hr,max:Me,min:Qe,hypot:wr}=Math,it=(e,t,o)=>{let a=Me(0,Qe(1,(o-e)/(t-e)));return a*a*(3-2*a)},De=-430,ke=218,Se=[[-510,252,-101],[-430,208,-81],[-400,190,-76],[-360,187,-67],[-311,138,-54],[-274,128,-43],[-228,142,-25],[-192,111,-19],[-163,76,-23],[-119,63,-20],[-87,38,-13],[-58,12,-6],[-33,10,-2],[-16,0,-.04],[-8,0,-.016],[0,0,0],[14,0,.028],[23,-.9,-.25],[51,-6,-5.9],[75,-10,-12.1],[110,9,-16],[149,36,-22],[172,34,-24.3],[205,55,-30.2],[260,70,-41]];function Gt(e,t){let o=0,a=Se.length-1;for(;o+1<a;){let f=o+a>>1;Se[f][0]<=t?o=f:a=f}let c=Se[o],s=Se[a],l=s[0]-c[0],n=Qe(1,Me(0,(t-c[0])/l)),r=(s[e]-c[e])/l;function i(f,m){let v=(m[e]-f[e])/(m[0]-f[0]);return v*r>0?2*v*r/(v+r):0}let x=i(Se[Me(0,o-1)],c),u=i(s,Se[Qe(a+1,Se.length-1)]);return c[e]+n*l*(x+n*(3*r-2*x-u+n*(x+u-2*r)))}var ve=(e,t)=>hr(-(e*e)/(t*t)),X=e=>Gt(1,e),Ze=e=>1-it(14,32,pt(e)),lt=e=>4.5*ve(e+420,22)+4.8*ve(e+197,15)+3.7*ve(e+92,17)+4*ve(e-73,13)+4*ve(e-206,16);function de(e){let t=Ze(e);return X(e)-12*t-(1-t)*(8.2+1.4*be(e*.14)+lt(e)+1.2*te(e*.042))}function ye(e){let t=Ze(e);return X(e)+4*t+(1-t)*(8.6+1.2*te(e*.066)+lt(e)+1.4*be(e*.086))}function wt(e,t,o){let a=o?.width??1.32+.17*be(t*.42)+.16*te(t*.19)+lt(t)*.55+Ze(t)*2.3;return 1-it(a*.45,a+.55,pt(e-(o?.track??X(t)-.28*te(t*.29)-.081*be(t*1.91))))}function Ao(e){let t=X(e),o=Ze(e);return{c:t,t:o,west:de(e),east:ye(e),level:Gt(2,e),width:1.32+.17*be(e*.42)+.16*te(e*.19)+lt(e)*.55+o*2.3,track:t-.28*te(e*.29)-.081*be(e*1.91)}}function Je(e,t,o){let a=o?.c??X(t),c=e-a,s=pt(c),l=o?.t??Ze(t),n=it(1.3,7.5,s),r=1-l,i=te(.62*e+.18*t)*be(.48*t-.2*e)+.46*be(.76*t+.87*e)+.31*te(1.41*e-.85*t),x=-.012*c+r*(.044*te(.137*t)*c-.014*c*Qe(s,11)-.29*Me(0,-c-3)*ve(t-76,22)+.16*i*n+.09*te(.31*t+.48*e)),u=(o?.level??Gt(2,t))+x+.014*r*i+.043*(1-wt(e,t,o))*r,f=Me(0,e-(o?.east??ye(t)),(o?.west??de(t))-e),m=it(0,3,f)*(1-ve(e+20,9)*ve(t+9,8));return u+m*(.26*i+.46*te(e*.28+t*.18)-.42*f)}function Fo(e,t){return Number.isFinite(e)&&Number.isFinite(t)&&t>=De&&t<=ke&&e>=de(t)-1e-7&&e<=ye(t)+1e-7}var Mo=e=>Me(De,Qe(ke,e));function gr(e,t,o){let a=Me(1,Math.ceil(Math.hypot(t,o)/.13));t/=a,o/=a;for(let c=0;c<a;c++){let s=e.x+t,l=Mo(e.z+o);if(s<de(l)||s>ye(l)){let n=s<de(l)?de:ye,r=(n(e.z+.05)-n(e.z-.05))*10;l=Mo(e.z+(o+r*(s-n(e.z)))/(1+r*r)),s=n(l)}e.x=s,e.z=l}}function _o(e,t,o,a){let c=Math.ceil(Math.hypot(o,a)/.12);for(let s=1;s<=c;s++)if(!Fo(e+o*s/c,t+a*s/c))return(s-1)/c;return 1}var Bo={valid:Fo,move:gr,sight:_o},xt=[[-423,"북쪽 화산재 고개",94,-9,40],[-193,"두 번째 화산 능선",87,-10,42],[-9.3,"푸우의 붉은 고리",79,-10.5,42,3.45],[0,"정상 일출 전망점",114.32,0,21],[75,"서남쪽 천문대 조망",262,4.3,22],[208,"남쪽 용암 어깨",118,-1,41],[-304,"굳은 용암의 물결",91,-11,33],[-93,"코올라우 구름길",48,-7,35],[3.2,"은검초와 현무암",103,-25,47,3.2],[-7,"붉은 언덕 대피소",263,3,39,-6],[146,"새벽빛 안부",109,2,41],[-57,"계곡의 첫 굽이",78,-10,27]].map(([e,t,o,a,c,s=X(e)])=>({x:s,z:e,title:t,az:o,pitch:a,fov:c,first:!0}));function Rt(e,t){let o=t.z-e.z,a=[];if(Math.abs(o)<6&&_o(e.x,e.z,t.x-e.x,o)===1)return[t];let c=l=>{let n=a.at(-1)||e;Math.hypot(n.x-l.x,n.z-l.z)>.065&&a.push(l)};c({x:X(e.z),z:e.z});let s=Math.ceil(pt(o)/3);for(let l=1;l<=s;l++){let n=e.z+o*(l/s);c({x:X(n),z:n})}return a.length&&Math.hypot(a.at(-1).x-t.x,a.at(-1).z-t.z)<.07&&a.pop(),[...a,t]}var{hypot:Dt}=Math,{sin:oe,cos:kt,abs:pe,floor:Et,max:W,min:Ro,atan2:vr,exp:br,PI:Lo}=Math,Ur=Lo*2,Ye=Lo/180,re=(e,t,o)=>e+(t-e)*o,L=(e,t,o)=>Ne.smoothstep(o,e,t),Lt=e=>br(-e*e),Ee=(e,t,o)=>W(e,t)+.25*o*W(0,1-pe(t-e)/o)**2,fe=e=>new E(e);function $e(e,t){let o=Math.imul(e,198491317)^Math.imul(t,6542989);return o=Math.imul(o^o>>>16,73244475),((o^o>>>16)>>>0)/2147483648-1}function O(e,t){let o=Et(e),a=Et(t),c=L(0,1,e-o),s=L(0,1,t-a);return re(re($e(o,a),$e(o+1,a),c),re($e(o,a+1),$e(o+1,a+1),c),s)}var yr=[0,-5,17,-4.5,32,-3.6,40,-4.2,45,-5.1,51,-7.8,55,-7.2,60,-5.4,64,-4.5,70,-2.45,75,-3.3,80,-5.7,87,-5.9,92,-6.2,97,-3.95,102,-6,106,-5.3,109,-4.5,110,-3.6,112,-3.5,113,-2.55,114,-1.02,117,-1.01,120,-.93,122,-.35,126,-.56,130,-.52,134,-1.7,140,-4.8,145,-7,161,-8,180,-6,202,-4.1,219,-5,234,-2,248,-.45,256,-1.3,263,-5.8,287,-7,310,-6.7,341,-6,360,-5];function Go(e,t){let o=2;for(;o<t.length-2&&e>t[o];)o+=2;return re(t[o-1],t[o+1],(e-t[o-2])/(t[o]-t[o-2]))}function Do(e){let t=Go(e,[0,1090,24,580,34,243,42,580,51,1980,70,2250,85,2660,92,2490,99,1500,106,1090,110,854,114,502,121,292,133,238,149,435,178,572,201,850,231,345,244,217,265,404,282,710,360,1090]),o=e*Ye,a=t*(1+.046*oe(27*o)+.024*kt(63*o+1)+.013*oe(109*o)),c=1.65+a*Math.tan(Ye*(Go(e,yr)+.11*oe(53*o)+.058*oe(161*o)));return{a:e,dx:oe(o),dz:-kt(o),distance:a,height:c}}var wo=(e,t)=>-.012*e+.002*t;function Pt(e,t){let{a:o,dx:a,dz:c,distance:s,height:l}=t,n=a*e,r=c*e,i=W(n-5.15,-n-14,pe(r)-15.8);if(i<=0)return wo(n,r);let x=O(n*.24,r*.24)+.39*O(n*.73,r*.73),u=O(n*.034,r*.034)+.32*O(n*.097,r*.097),f=O(n*.007,r*.007),m=.22+.24*L(.12,.75,a)+.075*kt(5*o*Ye+.9),v=wo(n,r)+L(0,3,i)*(.17*x+.24*u)-W(0,i-1.2)*m*(1-.18*u-.15*f)*(1-Lt((n+20)/10)*Lt((r+9)/10));if(e<24)return v;let y=Lt((o-51)/9)*L(820,2010,e),C=-223-40*L(590,1370,n)-17*oe(r*.004+.78*oe(.006*n))-85*y-175*L(1740,2950,e),g=Ee(C+6*f+1.8*u,v,78),h=pe(s-e),T=(1-pe(O(n*.011+f*.48,r*.011)))*.27+.064*u,d=l-h*(e>s?.34:.48+T)+Ro(1,h/120)*f*19,p=Ee(g,d,41),b=-59-.122*e-.62*pe(r-.28*n-21*oe(n*.009)-11*f)+4*u,M=Ee(p,b,26),_=-3.85-W(0,Math.hypot(n+218,.48*(r-105))-19)*.91+u*1.75;return re(v,Ee(M,_,14),L(24,112,e))-640*L(2710,3470,e)}function ko(){let e=[],t=[],o=[],a=[];function c(n,r,i,x){let u=e.length/3;return e.push(n,r,i),t.push(x.r,x.g,x.b),o.push(n,i),u}function s(n,r,i){let x=e.length/3;i(0,0);for(let u=1;u<=r;u++){let f=e.length/3;for(let m=0;m<n;m++){i(m,u);let v=f+m,y=f+(m+1)%n;u===1?a.push(x,y,v):a.push(v-n,y-n,v,y-n,y,v)}}}function l(n,r,i,x=!1){let u=new _e;u.setAttribute("position",new z(e,3)),u.setAttribute("color",new z(t,3)),u.setAttribute("uv",new z(o,2)),u.setIndex(a),u.computeVertexNormals(),u.computeBoundingSphere();let f=new he(u,i);return f.name=r,f.castShadow=x,f.receiveShadow=!0,n.add(f),f}return{point:c,rings:s,mesh:l,faces:a}}function Eo(e,t,o){if(t>-130||e<0||e>665)return o;let a=e-X(t);if(a<0||a>465)return o;let c=Je(X(t),t)-.42*W(0,a-7)+Ro(1,a/85)*(8*O(e*.031,t*.029)+3*O(e*.15,t*.082));return re(o,-Ee(-c,-o,10),L(130,245,-t)*L(0,9,a)*(1-L(286,465,a)))}function Tr(e,t){let{low:o,root:a}=e,c=ko(),s=[],l=[0],n=(g,h,T)=>{let d=o?T:Math.round(T*1.58);for(let p=0;p<d;p++)s.push(Do(re(g,h,p/d)))};n(0,38,49),n(38,51,24),n(51,70,18),n(70,95,25),n(95,110,21),n(110,114,8),n(114,122,12),n(122,135,20),n(135,160,24),n(160,210,55),n(210,360,53);let r=(g,h)=>{let T=l.at(-1),d=o?h:Math.round(1.45*h);for(let p=1;p<=d;p++)l.push(re(T,g,p/d))};r(21,21),r(68,14),r(328,47),r(560,23),r(1300,27),r(2300,21),r(3470,9);for(let g of s){let h=l.findIndex(d=>d>=g.distance),T=g.distance-l[h-1]<l[h]-g.distance?h-1:h;g.shift=g.distance-l[T],g.at=T}let i=fe(10177586),x=fe(11634023),u=fe(4209475),f=fe(9004630),m=new E;c.rings(s.length,l.length-1,(g,h)=>{let T=s[g],d=l[h]+T.shift*W(0,1-pe(h-T.at)/3),p=d*T.dx,b=d*T.dz,M=W(0,p-ye(b),de(b)-p,De-b,b-ke),_=Eo(p,b,Pt(d,T))-76*(1-L(16,41,M)),B=O(p*.009,b*.008),S=O(p*.045,b*.045),G=O(p*.31,b*.31),R=pe(b+148+oe(p*.007)*107+B*87+S*15),w=L(14,145,d),D=L(110,220,-_);m.copy(i).lerp(x,L(-.78,.87,B+.44*S)),m.lerp(u,.81*D*(1-L(40,106,R))),m.lerp(u,.63*L(.27,.93,S+.32*B)*w+.13*D),m.lerp(f,(1-w)*(.78+.18*G)).multiplyScalar(.91+.1*G+.11*S),c.point(p,_,b,m)});let v=new Array(2*(1+s.length*(l.length-1))).fill(0);So(e,c,v),c.mesh(a,"Keoneheʻeheʻe · 화산재 골짜기와 푸우 군",t).geometry.setAttribute("vent",new z(v,2));let C=[];for(let g of s)if(!(g.a<99||g.a>142))for(let h=0;h<5;h++){let T=$e(Et(g.a*271),h),d=g.at-h;if(T<-.59||h===0&&T<.15)continue;let p=l[d]+g.shift*W(0,1-h/3),b=Pt(p,g),M=1.24+2.65*pe(T),_=M*(1.3+.9*pe(oe(g.a)));C.push([g.dx*p,b-.41*M,g.dz*p,_,M*.73,M,T>0?6501932:4469563,-g.a*Ye+.31*T])}e.rock(C)}function Cr(e,t,o,a){let c=(vr(e,-t)/Ye+360)%360,s=Dt(e,t),l=Eo(e,t,Pt(s,Do(c))),n=W(0,a-7),r=L(6,26,a),i=o-n*(.36+.16*O(e*.086,t*.08)),x=pe(O(e*.028+O(e*.012,t*.014),t*.037)),u=Ee(i,l+3.2*x,9);return re(o,u,r)-L(43,75,a)*W(46,u-l+35)}function Sr({low:e,root:t},o){let a=fe(0),c=fe(9786166),s=fe(4209474),l=fe(13077607),n=fe(10322804),r=e?42:62,i=e?8:11,x=e?10:15,u=1+r+2*(i+x),f=[-516,-438,-393,-348,-303,-258,-213,-168,-123,-78,-33,14,59,104,149,194,226,306];for(let m=1;m<f.length;m++){let v=ko(),y=[],C=f[m-1],g=f[m],h=m===1||m===f.length-1?28:Math.ceil((g-C)/(e?.49:.34));for(let d=0;d<=h;d++){let p=re(C,g,d/h),b=Ao(p),M=b.west,_=b.east;for(let B=0;B<u;B++){let S=B-i-x,G=W(-S,S-r,0),R=G<=i?8*G/i:8+68*((G-i)/x)**1.47,w=S<0?M-R:S>r?_+R:re(M,_,S/r),D=Je(w,p,b),I=W(R,De-p,p-ke),ne=I>6?Cr(w,p,D,I):D,Ae=O(w*.091,p*.083),Q=O(w*.41,p*.29),U=wt(w,p,b)*(1-L(0,13,I));a.copy(c).lerp(s,L(-.88,.67,Ae+.22*Q+.17*oe(p*.083))).lerp(l,.31*L(-.54,.51,Q)).lerp(n,U*.77).multiplyScalar(.91+.14*Q+.12*Ae);let A=v.point(w,ne,p,a);y.push(-1,U),B&&d&&v.faces.push(A-u-1,A-1,A-u,A-u,A-1,A)}}let T=v.mesh(t,"Maui · Red Hill "+m,o,!0);T.geometry.setAttribute("vent",new z(y,2)),T.userData.noHorizon=!0}}function Mr(){let e,t="화산길 산책";function o(a,c){a.clear(),e?.remove(),e=document.createElement("dialog"),e.id="haleakalaTrail",e.setAttribute("aria-label","할레아칼라 · 붉은 화산길"),e.style.cssText="background:#211e29;color:#fff5de;border:1px solid #d6c7a8;border-radius:18px;width:min(355px,90vw);max-height:83dvh;padding:18px;box-sizing:border-box;overflow:auto;margin:auto",e.innerHTML='<strong style="font-size:18px">할레아칼라 · 붉은 화산길</strong><p style="font-size:13px;color:#eed6be;line-height:1.55">정상에서 북쪽 고개와 남쪽 용암 능선까지 이어져요.<br>선택하면 걸어가요. 직접 조작하면 멈춰요.</p>';for(let s of[3,2,8,9,11,7,1,6,0,4,10,5,-1]){let l=document.createElement("button"),n=xt[s];if(l.style.cssText="color:inherit;background:#ffffff0c;border:1px solid #ffffff24;display:flex;align-items:center;justify-content:space-between;width:100%;border-radius:10px;gap:8px;min-height:44px;white-space:normal;word-break:keep-all;line-height:1.35;font-size:14px;padding:7px 12px;margin-top:5px",n){l.dataset.stop=s,l.textContent=n.title;let r=document.createElement("span");r.style.cssText="flex:none;color:#ffbe90;font-variant-numeric:tabular-nums";let i=Rt(c,n).reduce((x,u,f,m)=>x+Dt(u.x-(m[f-1]||c).x,u.z-(m[f-1]||c).z),0);r.textContent=i<.15?"현재 위치":`${Math.round(i)} m`,l.append(r)}else l.textContent="닫기";l.onclick=()=>{e.close(),n&&a.walk(n)},e.append(l)}document.body.append(e),e.showModal()}return{label:t,route:Rt,open:o,outlook:a=>xt.find((c,s)=>s!==3&&Dt(a.x-c.x,a.z-c.z)<1.3),dispose(){e?.remove()}}}function Po(e){let t=co(e);Tr(e,t),Sr(e,t),vo(e);let o=io(e),a=mo(e,{height:Je,centre:X,west:de,east:ye,north:De,south:ke}),c=Mr(),s=e.scene.children.find(i=>i.isDirectionalLight&&i.castShadow),l=s?.target.position.clone(),n=new Be;function r(i,x,u){s&&(n.set(i,x,u).sub(s.target.position),n.lengthSq()!==0&&(s.target.position.add(n),s.position.add(n),e.renderer.shadowMap.needsUpdate=!0))}return{height:Je,nav:Bo,trail:c,offset:-5.2,photo:xt[2],tick(i){let{x,y:u,z:f}=e.camera.position;r(Math.round(x/10)*10,Math.round(u/10)*10,Math.round(f/10)*10),a?.(i),o.tick(i)},dispose(){l&&r(l.x,l.y,l.z),o.dispose?.(),c.dispose()}}}worldResult=Po(worldContext);worldResult.schedule={dawn:1798821452791,rise:1798822892791,contact:1798822892791,full:1798823067393,end:1798823493741};
return worldResult}
