/*haleakala*/export function build(worldContext){let worldResult;
var qt=N("BufferGeometry");var U=N("Color");var Fo=N("Data3DTexture");var _o=N("DataTexture");var Bo=N("DoubleSide");var nt=N("Float32BufferAttribute");var Go=N("InstancedBufferAttribute"),Ro=N("InstancedBufferGeometry");var we=N("LinearFilter");var Lo=N("LinearMipmapLinearFilter");var ee=N("MathUtils");var Gt=N("Mesh"),Do=N("MeshBasicMaterial");var oe=N("MeshStandardMaterial");var ko=N("RedFormat");var Fe=N("RepeatWrapping");var Eo=N("ShaderMaterial");var Po=N("SphereGeometry");var Vt=N("Uniform");var jt=N("Vector3"),Io=N("Vector4");function N(t){return worldContext.T[t]}var Tr=`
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
  }`,Je=new WeakMap;function Ye({root:t,light:e,low:o}){if(!Je.has(t)){let a=o?5:8,p=()=>new Vt(Array.from({length:a},()=>new Io));Je.set(t,{count:a,centers:p(),axes:p(),rays:p(),uniforms:{vapor:new Vt(null),time:e.clock,opening:new Vt(1.52),sun:new Vt(e.sun)}})}return Je.get(t)}var to=`
  uniform highp sampler3D vapor;
  uniform float time, opening;
  uniform vec3 sun;
  float vaporAt(vec3 q){return textureLod(vapor,q,0.).r-.5;}
  vec3 trades(vec3 p){
    return vec3(.80*p.x-.60*p.z,p.y,.60*p.x+.80*p.z)*vec3(.000234,.000506,.000369);
  }
  vec3 moisture(vec3 p){return trades(p)+time*vec3(.00194,-.00023,-.00032);}
  vec3 curlAt(vec3 q){return q*2.41+vec3(time*.00154,.29,-.17);}
  // The ESE saddle is a fixed cleft in the inversion, not a painted sun.
  float cleft(vec3 spot,float billow){
    float span=abs(dot(spot.xz,vec2(-.41151,.9114)));
    return opening*(1.-smoothstep(104.,340.+billow*115.,span))
                  *smoothstep(-.045,-.019,spot.y/max(spot.x,1.));
  }
  float supply(vec3 p){return .46-.87*(dot(p,p)+.13*p.y);}

  // Project along the actual solar ray to its closest approach in unit-bank
  // space. A broad, single cross-section filters out small self-shadow tails.
  float sunCover(vec3 spot,vec3 p,vec4 ray){
    float t=max(0.,-dot(p,ray.xyz)*ray.w);
    p+=ray.xyz*t;
    float r2=dot(p,p);
    if(r2>=.98) return 0.;
    spot+=sun*t;
    vec3 q=moisture(spot);
    float billow=vaporAt(curlAt(q));
    float mass=supply(p)+.87*vaporAt(q)+.48*billow-cleft(spot,billow);
    return smoothstep(-.35,.31,mass)*(1.-smoothstep(.54,.98,r2));
  }
`,Sr=`
  ${to}
  uniform vec3 sunlight;
  uniform float budget;
  varying vec3 here, center, axes;
  varying vec2 radial;

  vec3 localDir(vec3 v){
    return vec3(dot(v.xz,radial),v.y,dot(v.xz,vec2(-radial.y,radial.x)))/axes;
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
    vec3 flow=moisture(origin), delta=trades(rayStep);
    vec3 lightStep=trades(sun), localLight=localDir(sun);
    float detail=1.-smoothstep(28.,99.,scale*stepSize);
    float opacity=0., fill=0., beam=0., fringe=0., mist=0.;
    for(int i=0;i<MAX_STEPS;i++){
      if(float(i)>=count || opacity>.986) break;
      float t=float(i);
      vec3 p=start+t*ds;
      vec3 spot=origin+t*rayStep;
      vec3 q=flow+t*delta;
      float mass=vaporAt(q);
      vec3 fold=curlAt(q);
      float billow=vaporAt(fold);
      // Sheared streamers peel off the crest; limit their contrast when a
      // march step spans several filaments, without jittering between frames.
      float lace=vaporAt(q*vec3(3.49,7.67,7.15)+vec3(time*.0031,.118+mass*.04,billow*.033));
      float cloud=.87*mass+.48*billow+(.16+.18*detail)*lace;
      float wet=supply(p)+cloud;
      mist+=stepSize*smoothstep(-.36,.46,wet);
      float density=smoothstep(-.19,.24,wet-cleft(spot,billow));
      density*=1.-smoothstep(.70,.98,dot(p,p));
      if(density<.003) continue;
      // Probe the next curl and the bank behind it towards the real sun.
      // Shadow tails run almost horizontally at dawn; thin tips transmit amber.
      float nearCurl=vaporAt(fold+lightStep*72.3);
      float shade=vaporAt(q+lightStep*121.);
      vec3 lit=p+localLight*121.;
      float cover=smoothstep(-.24,.42,supply(lit)+.87*shade+.36*nearCurl
                             -cleft(spot+sun*121.,nearCurl));
      float lip=smoothstep(-.11,.32,billow-nearCurl+.29*lace+.34*(mass-shade));
      float lift=.43+.61*p.y+.25*(mass-shade)+.2*billow;
      float light=smoothstep(.23,.93,lift+.24*(1.-density)-.28*cover);
      float a=(1.-opacity)*(1.-exp2(-density*stepSize*5.3));
      fill+=a*clamp(lift+.09-.29*cover,0.,1.);
      beam+=a*light;
      fringe+=a*(1.-cover)*(.24+.76*lip)*(1.-.81*density);
      opacity+=a;
    }
    // Thin haze on the lee side catches the beam through openings. Sample
    // along the view chord, not in screen space; leave the solar core clear.
    float shaft=0.;
    float scatter=gold*smoothstep(.72,.98,side)*(1.-smoothstep(.9993,.99994,side));
    if(scatter>.005 && opacity<.96){
      vec3 eye=cameraPosition-view*(b*scale);
      vec3 span=view*(chord*scale);
      vec4 ray=vec4(localLight,1./dot(localLight,localLight));
      float clear=1.-sunCover(eye-.78*span,mid-.78*chord*rd,ray);
      #if MAX_STEPS > 8
        clear=mix(clear,1.-sunCover(eye-.26*span,mid-.26*chord*rd,ray),.45);
      #endif
      shaft=.103*scatter*mist*clear*clear*(1.-smoothstep(.25,.96,opacity));
    }
    float alpha=opacity+(1.-opacity)*shaft;
    if(alpha<.004) discard;
    float weight=1./max(.0001,opacity);
    vec3 color=mix(shadow,bounce,fill*weight);
    color=mix(color,rim,beam*weight);
    color=mix(color,bounce,outer*.29);
    color+=gold*downwind*vec3(.72,.272,.111)*(.12+.88*(1.-opacity));
    color+=sunlight*fringe*weight*(gold*(.38+2.6*downwind)+day*(.53+.61*side));
    color=mix(color,vec3(.36,.24,.19)+sunlight*1.68,shaft/alpha);
    gl_FragColor=vec4(color,alpha);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`;function Uo(t){let{root:e,light:o,low:a,random:p}=t,c=Ye(t),u=32,n=new Uint8Array(u**3);for(let d=0;d<n.length;d++)n[d]=p()*256;let s=new Fo(n,u,u,u);s.format=ko,s.minFilter=s.magFilter=we,s.wrapS=s.wrapT=s.wrapR=Fe,s.needsUpdate=!0;let r=[];function l(d,m,T,x,g,S,A=1/0){let M=d*Math.PI/180,w=Math.sin(M),B=-Math.cos(M),_=[m*w,T,m*B,x,g,S];r.push(_),A<c.count&&(c.centers.value[A].set(_[0],T,_[2],1/g),c.axes.value[A].set(w/x,B/x,-B/S,w/S))}for(let d=0;d<20;d++)l(18*d+6,3830+135*Math.cos(d*2.7),-168+38*Math.sin(d*3.7),307+108*p(),138+45*p(),834+104*p());l(63,2910,-124,288,111,561,5),l(84,2850,-113,297,137,704,0),l(99,2990,-93,282,145,548,1),l(109,2790,-51,231,134,381,2),l(122,2880,-53,268,119,470,3),l(137,2660,-121,274,108,532),l(90,2360,-166,187,86,512),l(102,2200,-123,198,91,380),l(110,1940,-88,154,62,187),l(48,2540,-136,336,159,589,6),l(53,1930,-184,245,137,393,4),l(58,1550,-194,186,104,243),l(49,1270,-197,213,92,249,7),l(53,984,-199,174,76,155),l(48,771,-188,136,53,145),r.sort((d,m)=>m[0]**2+m[2]**2-d[0]**2-d[2]**2);let i=new Po(1,a?10:14,a?7:10),f=new Ro().copy(i);i.dispose();for(let[d,m]of[["bank",0],["extent",3]]){let T=new Float32Array(r.flatMap(x=>x.slice(m,m+3)));f.setAttribute(d,new Go(T,3))}f.instanceCount=r.length;let h=a?8:12;c.uniforms.vapor.value=s;let b={...c.uniforms,sunlight:o.solarRGB,budget:new Vt(h)},C=new Eo({uniforms:b,defines:{MAX_STEPS:h},vertexShader:Tr,fragmentShader:Sr,transparent:!0,depthTest:!0,depthWrite:!1}),v=new Gt(f,C);v.name="Koʻolau · 무역풍 운해",v.userData.noHorizon=!0,v.frustumCulled=!1,v.renderOrder=-4,e.add(v);function y(d){b.sun.value=d;for(let m=0;m<c.count;m++){let T=c.axes.value[m],x=c.rays.value[m];x.set(T.x*d.x+T.y*d.z,c.centers.value[m].w*d.y,T.z*d.x+T.w*d.z,0),x.w=1/Math.max(x.lengthSq(),1e-12)}}return y(o.sun),{tick({sun:d,quality:m=1}){y(d),b.opening.value=.82+.7*ee.smoothstep(d.y,-.084,-.018),b.budget.value=h*ee.clamp(m,.7,1)}}}var Mr=`
  varying vec3 vHalaRock;
  varying vec2 vHalaVent;
  ${to}
  uniform vec4 halaBank[HALA_BANKS], halaAxes[HALA_BANKS], halaRay[HALA_BANKS];

  float halaCloudShadow(vec3 rock){
    float fade=smoothstep(34.,119.,-rock.y)*smoothstep(-.04,.018,sun.y);
    if(fade<=0.) return 0.;
    float transmission=1.;
    for(int i=0;i<HALA_BANKS;i++){
      vec4 center=halaBank[i], axes=halaAxes[i];
      vec3 d=rock-center.xyz;
      vec3 p=vec3(dot(d.xz,axes.xy),d.y*center.w,dot(d.xz,axes.zw));
      transmission*=1.-.77*sunCover(rock,p,halaRay[i]);
    }
    return fade*(1.-transmission);
  }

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
    // a is the nearer centre. The interior distance must be positive or
    // every cell, including its crown, gets the soot of the fracture.
    float edge = -.5*dot(a+b,inward);
    float w = .006+.58*pixel;
    float width = .009+.014*exposure;
    float slit = (1.-smoothstep(width-w,width+w,edge))*min(1.,1.4*width/w);
    float bevel = (1.-smoothstep(.007,.081+w,edge))*(1.-slit);
    cavity *= 1.-fade*(.56*slit+.17*bevel);
    return fade*vec3(.22*bevel-.36*slit, inward*.57*bevel);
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
`,Ar=`
  #include <normal_fragment_maps>
  float halaCavity = 1.;
  {
    vec2 p = vHalaRock.xz;
    vec3 axis = nonPerturbedNormal * mat3(viewMatrix);
    float px = max(length(dFdx(vHalaRock)),length(dFdy(vHalaRock)));
    float slope = smoothstep(.035,.46,1.-axis.y);
    float wear = vHalaVent.x < 0. ? clamp(vHalaVent.y,0.,1.) : 0.;
    float rim = max(0.,vHalaVent.x);
    float throat = vHalaVent.x < 0. ? 0. : vHalaVent.y;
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
    float dz = max(abs(dFdx(z)),abs(dFdy(z)));
    vec3 bed = halaField(vec2(run*.018,z*.153),max(px*.018,dz*.153));
    vec3 ledge = halaField(vec2(run*.132,z*.74+scree.x*.32),max(px*.21,dz*.78));
    float exposed = min(1.,.17+.83*slope+.49*rim+.31*throat)*(1.-wear);
    float stripe = exposed*(.76*bed.x+.48*ledge.x);
    // Rain leaches shallow shelves; fresh spatter clings to the lip and
    // dark glass lines the throat. Let the vertex mineral colours show through.
    float weather = smoothstep(-.42,.52,flow.x-.58*iron.x-.4*stripe+.27-.47*slope-.43*rim);
    float oxide = smoothstep(-.29,.48,iron.x+.57*flow.x+stripe+.4*scree.x+.34*rim-.31*throat);
    float basalt = smoothstep(-.04,.53,-seam.x-.55*iron.x+.62*clinker.x+.19*slope+.41*throat-.13*weather);
    // Metre-scale cooling faults cut across the finer polygonal network.
    // Use the seam's local gradient to filter both lips down to a pixel.
    float fissure = seam.x+.21*bed.x+.065*scree.x;
    float fw = .012+.55*fwidth(fissure);
    float outcrop = (.26+.74*exposed)*(1.-wear)*smoothstep(-.28,.28,-iron.x+.21*slope+.28*throat);
    float fault = outcrop*(1.-smoothstep(.6,3.9,px));
    float cut = fault*(1.-smoothstep(.018-fw,.018+fw,abs(fissure)))*min(1.,.028/fw);
    float rind = fault*(1.-smoothstep(.012,.086+fw,abs(fissure)))*(1.-.83*cut);
    halaCavity *= 1.-.37*cut;
    vec3 color = diffuseColor.rgb;
    color *= mix(vec3(.83,.88,.99),vec3(1.29,1.02,.79),oxide);
    color *= mix(vec3(1.),vec3(.49,.66,.81),basalt*.87);
    color += vec3(.052,.023,.006)*oxide*(.39+exposed);
    color = mix(color,vec3(.30,.239,.201)*halaMapTint,.19*weather*(1.-basalt));
    color += rind*mix(vec3(.023,.014,.012),vec3(.12,.048,.013),oxide);
    color *= 1.-.43*cut;
    color *= max(.33,1.015+stripe+.36*seam.x+.41*scree.x+.37*clinker.x+.31*grit.x);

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
    grad += .28*rind*smoothstep(.0,.023,abs(fissure))*sign(fissure)*seam.yz;
    float crust = (.13+.87*basalt)*(1.-packedAsh);
    vec3 joints = halaJoints(halaTurn*p*1.52+.22*clinker.x+.054*grit.x,px*2.6,
                            crust*(1.-.32*weather),halaCavity);
    color *= 1.+joints.x;
    grad += joints.yz*halaTurn;
    // Pocked clinker, pale chipped rims and dust trapped in vesicles.
    float pores = smoothstep(.12,.395,-grit.x-.18*clinker.x)*(.23+.77*crust)*(1.-.78*packedAsh);
    float fleck = smoothstep(.22,.44,grit.x+.12*clinker.x)*(1.-packedAsh);
    color = color*(1.-.39*pores)+fleck*vec3(.091,.062,.033)*(.4+weather);
    halaCavity *= 1.-.34*pores;
    grad += .21*pores*(grit.yz*halaTurn);
    grad += halaChips(halaTurn*p*8.47,px*8.47,packedAsh,grit.x,color,halaCavity)*halaTurn;
    #ifndef HALA_LOW
      grad += halaChips(p*23.3+14.,px*23.3,packedAsh,grit.x,color,halaCavity);
    #endif
    diffuseColor.rgb = color;
    // Dip the relief with the strata, rather than just tinting the wall.
    vec2 dip = vec2(.047,-.031)+.216*flow.yz+.2244*(iron.yz*halaTurn)+.2641*seam.yz;
    float beds = exposed*(.19*bed.z+.152*ledge.z);
    vec3 relief = vec3(grad.x,beds,grad.y);
    relief.xz += beds*dip;
    relief -= axis*dot(relief,axis);
    vec3 base = mix(normal,nonPerturbedNormal,.37*packedAsh);
    normal = normalize(base-mat3(viewMatrix)*relief);
    roughnessFactor = clamp(roughnessFactor+.08*packedAsh+.20*(1.-halaCavity)
                            +.067*weather-.115*crust*(1.-weather),.57,1.);
  }
`,wr=`
  #include <lights_fragment_end>
  {
    vec2 cone = vHalaVent.x < 0. ? vec2(0.) : clamp(vHalaVent,0.,1.);
    float depth = smoothstep(24.,223.,-vHalaRock.y);
    float dawn = smoothstep(-.015,.024,sun.y);
    float beam = mix(1.,.09+.91*smoothstep(.019,.135,sun.y),depth);
    beam = mix(beam,1.,cone.x*dawn)*(1.-.64*cone.y);
    float cloud = vHalaVent.x < 0. ? 0. : halaCloudShadow(vHalaRock);
    beam *= 1.-cloud;
    float facing = dot(nonPerturbedNormal * mat3(viewMatrix),sun);
    float lee = 1.-smoothstep(-.47,.27,facing);
    float gold = dawn*(1.-smoothstep(.08,.32,sun.y));
    float shade = max(depth*(1.-beam),lee*.64);
    vec3 sky = mix(vec3(1.),vec3(.63,.76,.97),shade);
    sky *= (1.+.37*cone.x-.57*cone.y)*halaCavity;
    sky *= 1.-cloud*vec3(.24,.16,.083);
    reflectedLight.directDiffuse *= beam*halaCavity
      * (1.+gold*vec3(.17,.09,.015)*(.55+cone.x));
    reflectedLight.directSpecular *= beam*halaCavity;
    reflectedLight.indirectDiffuse *= sky;
    reflectedLight.indirectSpecular *= halaCavity*(1.-.52*cone.y);
  }
`;function No(t){let{stone:e,low:o}=t,a=Ye(t),p=e(16777215,1.37);return p.normalScale.setScalar(.62),p.defines.HALA_BANKS=a.count,p.customProgramCacheKey=()=>`hala-scoria-4:${a.count}`,p.onBeforeCompile=c=>{Object.assign(c.uniforms,a.uniforms,{halaBank:a.centers,halaAxes:a.axes,halaRay:a.rays}),c.vertexShader=`
      attribute vec2 vent;
      varying vec2 vHalaVent;
      varying vec3 vHalaRock;
    `+c.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vHalaRock = position;
      vHalaVent = vent;
    `),c.fragmentShader=(o?`#define HALA_LOW
`:"")+Mr+c.fragmentShader.replace("#include <color_fragment>",`
        vec3 halaMapTint = diffuseColor.rgb;
        #include <color_fragment>
      `).replace("#include <normal_fragment_maps>",Ar).replace("#include <lights_fragment_end>",wr)},p}var{abs:Rt,sin:O,cos:J,exp:Fr,max:Lt,min:Wt,hypot:rn}=Math,Q=(t,e,o)=>{let a=Lt(0,Wt(1,(o-t)/(e-t)));return a*a*(3-2*a)},Ut=-430,Nt=218,It=[[-510,252,-101],[-430,208,-81],[-400,190,-76],[-360,187,-67],[-311,138,-54],[-274,128,-43],[-228,142,-25],[-192,111,-19],[-163,76,-23],[-119,63,-20],[-87,38,-13],[-58,12,-6],[-33,10,-2],[-16,0,-.04],[-8,0,-.016],[0,0,0],[14,0,.028],[23,-.9,-.25],[51,-6,-5.9],[75,-10,-12.1],[110,9,-16],[149,36,-22],[172,34,-24.3],[205,55,-30.2],[260,70,-41]];function eo(t,e){let o=0,a=It.length-1;for(;o+1<a;){let f=o+a>>1;It[f][0]<=e?o=f:a=f}let p=It[o],c=It[a],u=c[0]-p[0],n=Wt(1,Lt(0,(e-p[0])/u)),s=(c[t]-p[t])/u;function r(f,h){let b=(h[t]-f[t])/(h[0]-f[0]);return b*s>0?2*b*s/(b+s):0}let l=r(It[Lt(0,o-1)],p),i=r(c,It[Wt(a+1,It.length-1)]);return p[t]+n*u*(l+n*(3*s-2*l-i+n*(l+i-2*s)))}var $=(t,e)=>Fr(-(t*t)/(e*e)),Y=t=>eo(1,t),ne=t=>1-Q(14,32,Rt(t)),_e=t=>4.5*$(t+420,22)+4.8*$(t+197,15)+3.7*$(t+92,17)+4*$(t-73,13)+4*$(t-206,16),oo=t=>Q(32,81,Rt(t))*(.36+.64*Q(0,40,Wt(t-Ut,Nt-t)));function Mt(t){let e=ne(t);return Y(t)-12*e-(1-e)*(8.2+1.4*J(t*.14)+_e(t)+1.2*O(t*.042))-oo(t)*(26+3*J(.042*t)+3*O(.019*t)+6*$(t+145,40))}function Dt(t){let e=ne(t);return Y(t)+4*e+(1-e)*(8.6+1.2*O(t*.066)+_e(t)+1.4*J(t*.086))+oo(t)*(25+3*O(.05*t)+4*$(t+310,30)+6*$(t-115,33))}function Oo(t){return t<0?-Q(-410,-331,t)*(1-Q(-108,-32,t))*(19+3.7*J(t*.056)+2.1*O(t*.093)):Q(32,96,t)*(1-Q(144,203,t))*(21+3.6*O(t*.081)+2.4*J(t*.024))}var ut=t=>Y(t)+Oo(t);function zt(t,e,o){let a=o?.width??1.32+.17*J(e*.42)+.16*O(e*.19)+_e(e)*.55+ne(e)*2.3,p=1-Q(a*.45,a+.55,Rt(t-(o?.track??Y(e)-.28*O(e*.29)-.081*J(e*1.91)))),c=o?.fork??ut(e),u=Rt(c-(o?.c??Y(e))),n=Rt(t-c-.16*J(.34*e));return Lt(p,Q(.1,1.25,u)*(1-Q(.58,1.97+.29*J(e*.26),n)))}function qo(t){let e=Y(t),o=ne(t);return{c:e,t:o,fork:e+Oo(t),west:Mt(t),east:Dt(t),level:eo(2,t),width:1.32+.17*J(t*.42)+.16*O(t*.19)+_e(t)*.55+o*2.3,track:e-.28*O(t*.29)-.081*J(t*1.91)}}function ae(t,e,o){let a=o?.c??Y(e),p=t-a,c=Rt(p),u=o?.t??ne(e),n=Q(1.3,7.5,c),s=1-u,r=O(.62*t+.18*e)*J(.48*e-.2*t)+.46*J(.76*e+.87*t)+.31*O(1.41*t-.85*e),l=Q(4,14,c)*oo(e),i=(o?.fork??ut(e))-a,h=$(p-.49*i,4.9)*Q(4,17,Rt(i))*(1.1+1.4*$(e+183,21)+.55*J(.125*e)),b=.44*O(.151*p+.061*e)+.37*O(.235*p-.032*e)+h,C=-.012*p+s*(.044*O(.137*e)*p-.014*p*Wt(c,11)-.29*Lt(0,-p-3)*$(e-76,22)+(.16*r*n+.09*O(.31*e+.48*t))*(1-.7*l)+l*b),v=$(e+253,28)*Q(6,15,-p),y=(o?.level??eo(2,e))+C*(1-v)+v*2.96+.014*s*r+.043*(1-zt(t,e,o))*s,d=Lt(0,t-(o?.east??Dt(e)),(o?.west??Mt(e))-t),m=Q(0,3,d)*(1-$(t+20,9)*$(e+9,8));return y+m*(.26*r+.46*O(t*.28+e*.18)-.42*d)}function Vo(t,e){return Number.isFinite(t)&&Number.isFinite(e)&&e>=Ut&&e<=Nt&&t>=Mt(e)-1e-7&&t<=Dt(e)+1e-7}var Ho=t=>Lt(Ut,Wt(Nt,t));function _r(t,e,o){let a=Lt(1,Math.ceil(Math.hypot(e,o)/.13));e/=a,o/=a;for(let p=0;p<a;p++){let c=t.x+e,u=Ho(t.z+o);if(c<Mt(u)||c>Dt(u)){let n=c<Mt(u)?Mt:Dt,s=(n(t.z+.05)-n(t.z-.05))*10;u=Ho(t.z+(o+s*(c-n(t.z)))/(1+s*s)),c=n(u)}t.x=c,t.z=u}}function jo(t,e,o,a){let p=Math.ceil(Math.hypot(o,a)/.12);for(let c=1;c<=p;c++)if(!Vo(t+o*c/p,e+a*c/p))return(c-1)/p;return 1}var Wo={valid:Vo,move:_r,sight:jo},se=[[-423,"북쪽 화산재 고개",94,-9,40],[-193,"두 번째 화산 능선",87,-10,42],[-9.3,"푸우의 붉은 고리",79,-10.5,42,3.45],[0,"정상 일출 전망점",114.32,0,21],[75,"서남쪽 천문대 조망",262,4.3,22],[208,"남쪽 용암 어깨",118,-1,41],[-304,"굳은 용암의 물결",91,-11,33],[-93,"코올라우 구름길",48,-7,35],[3.2,"은검초와 현무암",103,-25,47,3.2],[-7,"붉은 언덕 대피소",263,3,39,-6],[146,"새벽빛 안부",109,2,41],[-57,"계곡의 첫 굽이",78,-10,27],[-358,"검은 용암 둑",119,-8,44,ut(-358)],[-263,"현무암 돌물결",167,5,47,ut(-263)],[-172,"바람막이 바위등",57,-4,42,ut(-172)],[-105,"구름이 열린 모퉁이",51,-9,40,ut(-105)],[69,"동쪽 화산재 굽이",77,-12,43,ut(69)],[111,"분화구 전망턱",94,-13,39,ut(111)],[158,"용암이 갈라진 길",134,-6,46,ut(158)],[184,"두 길이 만나는 언덕",114,0,32,ut(184)]].map(([t,e,o,a,p,c=Y(t)],u)=>({x:c,z:t,title:e,az:o,pitch:a,fov:p,first:!0,...u>=12?{via:"bypass"}:{}}));function ro(t,e){let o=e.z-t.z,a=[];if(Math.abs(o)<6&&jo(t.x,t.z,e.x-t.x,o)===1)return[e];let p=e.via==="bypass"?ut:Y,c=n=>{let s=a.at(-1)||t;Math.hypot(s.x-n.x,s.z-n.z)>.065&&a.push(n)};c({x:p(t.z),z:t.z});let u=Math.ceil(Rt(o)/1.65);for(let n=1;n<=u;n++){let s=t.z+o*(n/u);c({x:p(s),z:s})}return a.length&&Math.hypot(a.at(-1).x-e.x,a.at(-1).z-e.z)<.07&&a.pop(),[...a,e]}var{sin:at,cos:mt,sqrt:Be,hypot:zo,min:ce,max:Ge,abs:Kt,PI:Qo}=Math,Xt=2*Qo;function ie(t){return()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296}function no(){return{p:[],c:[],uv:[],flex:[],faces:[]}}function Br(t){let e=new oe({vertexColors:!0,side:Bo,roughness:.76});return e.customProgramCacheKey=()=>"ahinahina-2",e.onBeforeCompile=o=>{o.uniforms.tradeTime=t.clock,o.vertexShader=`attribute float flex;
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
      float keel=1.-smoothstep(.025,.16+fwidth(nap.x),abs(nap.x));
      outgoingLight*=1.+silk*(.39*rim+.18*fringe+.12*keel);
      #if NUM_DIR_LIGHTS > 0
        float scatter=pow(max(0.,dot(-toEye,directionalLights[0].direction)),5.);
        outgoingLight+=directionalLights[0].color*diffuseColor.rgb*silk*scatter*(.045+.12*rim+.07*fringe);
      #endif
      #include <opaque_fragment>`)},e}function Gr(t,{x:e,y:o,z:a,r:p,seed:c},u,n){let s=ie(c),r=a===3.84,l=r?n?86:136:Math.round((n?39:70)*(.48+1.2*p)),i=Math.ceil(.23*l),f=Xt*s(),h=r?n?4:6:n?2:4,b=new U(8823710),C=new U(15134703),v=new U(5715756),y=new U(12819046),d=t.p.length/3;for(let m=0;m<9;m++){let T=Xt*m/9,x=p*mt(T),g=p*at(T),S=e+.32*x,A=a+.32*g;t.p.push(S,u(S,A)-.12*p,A,e+.18*x,o+.29*p,a+.18*g),t.c.push(.028,.015,.011,.105,.062,.038),t.uv.push(0,0,0,0),t.flex.push(0,0);let M=d+m*2,w=d+(m+1)%9*2;t.faces.push(M,M+1,w,w,M+1,w+1),m>0&&m<8&&t.faces.push(d+1,w+1,M+1)}for(let m=0;m<l+i;m++){let T=m>=l,x=(m+.5)/l,g=m*2.399963+f+.12*(s()-.5),S=mt(g),A=at(g),M=p*(T?.42+.36*s():.88+.19*s()-.2*(1-x)**6),w=T?1.45+.3*s():1.55*Be(x)+.11*(s()-.5),B=T?.84+.41*s():.19+.27*x+.1*s(),_=(s()-.5)*1.4,F=p*(.044+.021*s())*(n?1.29:1),R=T?v.clone().lerp(y,s()**2):b.clone().lerp(C,.16+.61*s()+.2*(1-x)),L=M*at(w),W=M*mt(w),ot=u(e+S*L,a+A*L)-o,it=T?ce(h,3):h,yt=!T&&x>.76&&m%4===0;for(let Ct=0;Ct<=it;Ct++){let D=Ct/it,z=Ct===it,Ee=L*D-.12*W*B*D*(1-D),Jt=p*(T?.25:.22)+W*D+M*B*D*(.58-D)+ot*D*D*(T?.96:.63*x),rt=F*(.45+.68*at(Qo*D))*(1-.53*D*D),k=_*D,lt=w+B*(2*D-.58),Z=t.p.length/3;for(let I=z?0:-1;I<=(z?0:1);I++){let K=z?0:I===0?(.74-.31*D)*rt:0,Tt=Ee-mt(lt)*(K+I*rt*at(k)),pt=I*rt*mt(k)+.06*M*_*D*D;t.p.push(e+S*Tt-A*pt,o+Jt+at(lt)*(K+I*rt*at(k)),a+A*Tt+S*pt);let xt=(.19+.87*Be(D))*(I===0?1.14:I>0?.94:.74),St=yt&&z?y:R;t.c.push(St.r*xt,St.g*xt,St.b*xt),t.uv.push(I,T?-D:D),t.flex.push(M*D*D*(T?.21:1))}if(Ct)for(let I=0;I<2;I++){let K=Z-3+I;t.faces.push(K,K+1,z?Z:Z+I),z||t.faces.push(K+1,Z+I+1,Z+I)}}}}function Rr(t){let e=t?128:256,o=e-1,a=ie(4858545),p=new Float32Array(e*e),c=(r,l)=>(l&o)*e+(r&o);for(let r=0;r<p.length;r++)p[r]=.24*(a()-.5);for(let r=0;r<1800;r++){let l=a()*e,i=a()*e,f=(.8+6*a()**5)*e/256,h=.6+.65*a();for(let b=Math.floor(i-1.4*f);b<=i+1.4*f;b++)for(let C=Math.floor(l-1.2*f);C<=l+1.2*f;C++){let v=((C-l)**2+((b-i)/h)**2)/(f*f)+.21*(a()-.5);v<1.1&&(p[c(C,b)]+=ce(1,f*.6)*(v<.63?-Be(.63-v):.13))}}for(let r=0;r<13;r++){let l=a()*e,i=a()*e;for(let f=0;f<7;f++){let h=l+(a()-.5)*e*.14,b=i+(a()-.5)*e*.11,C=(.01+.026*a())*e;for(let v=Math.floor(b-C);v<=b+C;v++)for(let y=Math.floor(h-C);y<=h+C;y++){let d=c(y,v),m=((y-h)**2+1.8*(v-b)**2)/(C*C)+.34*p[d];m<1&&(p[d]+=m<.72?-.62*(1-m*m):.105)}}}let u=new Uint8Array(e*e*4),n=new Uint8Array(u.length);for(let r=0;r<e;r++)for(let l=0;l<e;l++){let i=c(l,r),f=p[i],h=p[c(l-1,r)]-p[c(l+1,r)],b=p[c(l,r-1)]-p[c(l,r+1)],C=127/Be(1+h*h+b*b),v=ce(255,Ge(35,219+211*f)),y=Ge(0,ce(1,3*f));u[4*i]=v,u[4*i+1]=v*(1-.1*y),u[4*i+2]=v*(1-.19*y),n[4*i]=128+C*h,n[4*i+1]=128+C*b,n[4*i+2]=128+C,u[4*i+3]=n[4*i+3]=255}function s(r){let l=new _o(r,e,e);return l.wrapS=l.wrapT=Fe,l.magFilter=we,l.minFilter=Lo,l.generateMipmaps=l.needsUpdate=!0,l}return new oe({vertexColors:!0,flatShading:!0,roughness:.91,map:s(u),normalMap:s(n)})}var Ko=[4470843,5523273,4340545,7294016,5783100,8409146,9523767,5457994];function Lr(t,e,o,a){let{x:p,y:c,z:u,r:n,seed:s}=e,r=ie(s),l=new U(Ko[Math.floor(r()*Ko.length)]),i=Xt*r(),f=mt(i),h=at(i),b=.5+.44*r(),C=n<(a?.15:.085),v=n*(C?.35+.43*r():.45+.67*r()),y=.36*(r()-.5),d=.54*(r()-.5),m=C?4:a?5:6+Math.floor(r()*3),T=!C&&n>(a?.72:.36),x=t.p.length/3;function g(B,_,F,R){let L=p+n*(f*B-h*_),W=u+n*(h*B+f*_),ot=c+F*v+(F<=0?1:.29)*(o(L,W)-c)+n*(B*y+_*d)*Ge(0,F);t.p.push(L,ot,W),t.c.push(l.r*R,l.g*R,l.b*R),t.uv.push(2.1*(n*B+.53*(ot-c)),2.1*(n*_-.79*(ot-c)))}let S=.35+.36*r(),A=.4*(r()-.5);for(let B=0;B<m;B++){let _=Xt*(B+.38*r())/m,F=.74+.25*r(),R=F*mt(_),L=b*F*at(_);g(R*.96,L*.96,-.21,.36),T&&g(R,L,.28+.24*r(),.71+.26*r()),C||g(R*S+A,L*S,.71+.21*r(),.85+.44*r())}let M=t.p.length/3,w=(M-x)/m;g(A,0,1,1.17);for(let B=0;B<m;B++){let _=x+B*w,F=x+(B+1)%m*w;for(let R=0;R<w-1;R++)t.faces.push(_+R,_+R+1,F+R,F+R,_+R+1,F+R+1);t.faces.push(_+w-1,M,F+w-1)}return{yaw:i,ratio:b}}function Xo(t,{x:e,y:o,z:a,r:p},c,u,{yaw:n=0,ratio:s=1}={}){let r=t.p.length/3,l=mt(n),i=at(n),f=ce(.018,.004+.06*p);t.p.push(e,o+f,a),t.c.push(.014,.009,.016,.72);let h=u>=8?3:1;for(let b=1;b<=h;b++){let C=p*(b===h?1.31:b===1?.54:.89),v=t.p.length/3,y=b===h?0:b===1?.48:.19;for(let d=0;d<u;d++){let m=Xt*d/u,T=mt(m)*C,x=at(m)*C*(.16+.84*s),g=e+l*T-i*x,S=a+i*T+l*x,A=v+d,M=v+(d+1)%u;t.p.push(g,c(g,S)+f,S),t.c.push(.014,.009,.016,y),b===1?t.faces.push(r,M,A):t.faces.push(A-u,M-u,A,A,M-u,M)}}}function ao(t,e,o,a,p,c=!1){if(!e.p.length)return;let u=new qt,n=(r,l,i)=>u.setAttribute(r,new nt(l,i));n("position",e.p,3),n("color",e.c,c?4:3),e.uv.length&&n("uv",e.uv,2),e.flex.length&&n("flex",e.flex,1),u.setIndex(e.faces),c||u.computeVertexNormals(),u.computeBoundingSphere();let s=new Gt(u,p);return s.name=a,s.castShadow=s.receiveShadow=!c,s.userData.noHorizon=!0,s.userData.maui=o,t.add(s),s}function Zo(t,{height:e,centre:o,west:a,east:p,north:c,south:u}){let{root:n,light:s,low:r}=t,l=ie(9642077),i=Br(s),f=Rr(r),h=new Do({vertexColors:!0,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),b=new Map,C=[],v=[],y=(x,g)=>x<0?a(g):p(g);function d(x,g,S,A=!1){let M=S*1.33+.065;if(g<c+M||g>u-M||zo(x+21,g+9)<6.4+M||x+M>-20&&x-M<-12&&g+M>-13.1&&g-M<-1.65)return;let w=x<o(g)?-1:1,B=Ge(2,Math.ceil(M/.2));for(let R=0;R<=B;R++){let L=g+M*(2*R/B-1),W=w*(x-y(w,L));if(W<M||W>6.2-M)return}if(zt(x,g)>0||zt(x-w*M,g)>0||C.some(R=>zo(x-R.x,g-R.z)<1.05*(R.r+S)))return;let _=e(x,g);if(x>0&&Kt(g-.45*x)<1.2*S+.07*x&&_+S*1.5>1.45-.03*x)return;let F={x,y:_,z:g,r:S,seed:Math.imul(Math.round(x*1e3),7919)^Math.imul(Math.round(g*1e3),3571)};A?C.push(F):v.push(F)}d(5.7,3.84,.49,!0),d(5.02,4.46,.197,!0),d(5.16,-4.76,.33,!0),d(5.78,-11.92,.46,!0),d(-13.29,8.26,.39,!0),d(-12.75,8.81,.19,!0);for(let x=c+8;x<u-4;x+=19+l()*23){if(Kt(x)<17)continue;let g=l()<.5?-1:1,S=y(g,x)+g*(1.24+l()*.78);d(S,x,.29+l()*.19,!0),l()<.47&&d(S-.25*g,x+.77,.16+l()*.084,!0)}d(6.38,4.92,.82),d(5.38,2.55,.48),d(4.61,3.36,.126),d(5.1,-.87,.69),d(6.38,-2.23,.97);for(let x of[-1,1])for(let g=c+2;g<u-2;g+=(Kt(g)<15?.59:2.34)*(.56+1.15*l())){let S=.18+.89*l()**2,A=y(x,g)+x*(.26+1.54*S+3.6*l()**2),M=Kt(g)<16,w=l()*4294967296>>>0,B=ie(w);d(A,g,S);let _=M?18:9;for(let F=0;F<_;F++){let R=Xt*B(),L=.7*S+B()**2*1.65,W=F===0?.12+.25*B():.022+.088*B()**2;if(r&&F>=(M?8:3))break;d(A+mt(R)*L,g+at(R)*L,W)}}v.sort((x,g)=>g.r-x.r);function m(x){let g=Math.floor((x+27)/54);return b.has(g)||b.set(g,{herbs:no(),rocks:no(),ao:no()}),b.get(g)}for(let x of C){let{herbs:g,ao:S}=m(x.z);Gr(g,x,e,r),Xo(S,x,e,10)}for(let x of v){let g=m(x.z),{rocks:S,ao:A}=g;x.r<.14&&(g.large??(g.large=S.faces.length));let M=Lr(S,x,e,r);(x.r>(r?.15:.08)||Kt(x.z)<13)&&Xo(A,x,e,x.r>.46?9:x.r>.14?6:4,M)}let T=[];for(let[x,{herbs:g,rocks:S,ao:A,large:M}]of b){let w=ao(n,g,"silversword","ʻĀhinahina · 은검초",i),B=ao(n,S,"basalt","ʻAʻā · 현무암 너덜",f),_=ao(n,A,"contact","접지 그늘",h,!0);T.push({z:x*54,blades:w,lavaField:B,shadow:_,large:M,near:!0})}return function(){if(!t.camera)return;let g=t.camera.position.z;for(let S of T){let A=Kt(g-S.z)-27,{blades:M,lavaField:w,shadow:B,large:_}=S,F=A<(r?44:69)+(S.near?10:0);F!==S.near&&(S.near=F,B&&(B.visible=F),w&&_!=null&&w.geometry.setDrawRange(0,F?1/0:_)),M&&(M.visible=A<(r?72:116)+(M.visible?12:0)),w&&(w.visible=A<(r?168:270)+(w.visible?18:0))}}}var{sin:pe,cos:Et,tan:$o,PI:V}=Math,Dr=2*V,Qt=(t,e)=>new U(t).multiplyScalar(e);function vt(t,e,o){let a=Et(o),p=pe(o);return(c,u,n)=>[t+a*c+p*n,u,e-p*c+a*n]}function kt(t,e=!1){let o=[],a=[],p=[],c=[],u=new jt,n=new jt,s=new jt,r=new U;function l(h,b,C,v,y){let d=o.length/3;c.push(d,d+1,d+2),y&&c.push(d,d+2,d+3),e&&(u.fromArray(b),s.fromArray(C).sub(u).cross(n.fromArray(v).sub(u))),r.set(h);for(let m of y?[b,C,v,y]:[b,C,v])if(o.push(...m),a.push(r.r,r.g,r.b),e){let[T,x,g]=m;Math.abs(s.y)>Math.max(Math.abs(s.x),Math.abs(s.z))?p.push(T,g):p.push(Math.abs(s.x)>Math.abs(s.z)?g:T,x)}}function i(h,b,C,v,y,d,m,T){let x=A=>[h(C-d/2,v-m/2,A),h(C+d/2,v-m/2,A),h(C+d/2,v+m/2,A),h(C-d/2,v+m/2,A)],g=x(y+T/2),S=x(y-T/2);l(b,...g),l(b,...S.slice().reverse());for(let A=0;A<4;A++){let M=(A+1)%4;l(b,S[A],S[M],g[M],g[A])}}function f(h,b,C,v=!1,y=!0){let d=new qt;d.setAttribute("position",new nt(o,3)),d.setAttribute("color",new nt(a,3)),e&&d.setAttribute("uv",new nt(p,2)),d.setIndex(c),d.computeVertexNormals(),d.computeBoundingSphere();let m=new Gt(d,C);m.userData.maui=t,m.name=b,m.receiveShadow=!0,m.castShadow=y,v&&(m.userData.noHorizon=!0),h.add(m)}return{face:l,box:i,mount:f}}function xe(t,e,o,a){for(let p=1;p<a.length;p++){let[c,u]=a[p-1],[n,s,r]=a[p],l=e(-u*o,c,u),i=e(u*o,c,u),f=e(s*o,n,s);s===0?t.face(r,l,i,f):u===0?t.face(r,l,f,e(-s*o,n,s)):t.face(r,l,i,f,e(-s*o,n,s))}}var le=V/8,ft=$o(le),gt=5*ft,Re=[7428176,6903373,5326664,9201746,5721420,7758425,5654597,9598305];function kr(t,e,o,a,p,c){let u=[.26,.535,.731,.995,1.18];for(let n=0;n<u.length-1;n++){let s=u[n],r=u[n+1]-s,l=Math.max(2,Math.round((a-o)/(n%2?.49:.64))),i=o;for(let f=0;f<l;f++){let h=f===l-1?a:o+(a-o)*(f+1+c()*.42-.21)/l,b=5.217+.044*c(),C=.017+.023*c(),v=Qt(Re[Math.floor(c()*Re.length)],.84+.31*c()),y=[[i+.009,s+.008],[h-.009,s+.008],[h-.009,s+r-.008],[i+.009,s+r-.008]],d=y.map(([x,g],S)=>e(x+(S===1||S===2?-1:1)*C*(.5+c()),g+(S<2?1:-1)*(.009+.022*c()),b+.012*c())),m=y.map(([x,g])=>e(x,g,p?5.135:b-.024)),T=Qt(v,.51);for(let x=0;x<4;x++){let g=(x+1)%4;p||t.face(T,e(...y[x],5.13),e(...y[g],5.13),m[g],m[x]),t.face(Qt(v,x===0?.54:.83),m[x],m[g],d[g],d[x])}t.face(v,...d),i=h}}}function Er(t,e,o,a,p,c){xe(t,o,ft,[[-4,5.87],[.17,5.87,5260354],[.255,5.79,9336676],[.255,0,7955542]]);for(let[u,n]of a?[[-1,-.61/gt],[.61/gt,1]]:[[-1,1]]){let s=(l,i)=>[o(u*ft*i,l,i),o(n*ft*i,l,i)],r=s(.255,5.155);for(let[l,i,f]of[[1.17,5.155,3747890],[1.17,5.31,5522244],[1.245,5.31,9861474],[1.285,5.27,11573116],[1.285,4.77,9993831],[1.2,4.77,6705222],[1.2,4.85,4339002],[.255,4.85,5851716]]){let h=s(l,i);t.face(f,...r,h[1],h[0]),r=h}kr(e,o,u===-1?-5.19*ft:.65,n===1?5.19*ft:-.65,p,c)}}var Zt=5455156,q=3747632,Le=10913896;function Pr(t,e,o,a,p){let c=(...s)=>t.box(o,...s);function u(s,r,l){let i=(s+r)/2,f=r-s,h=(C,v,y)=>e.face(y,o(s,C,5),o(r,C,5),o(r,v,5),o(s,v,5)),b=Qt(11126736,1+.08*i);if(h(l,2.49,b),h(2.49,2.85,8690855),(!a||i!==0)&&(c(q,i,2.49,5,f,.058,.105),!p)){c(Le,i,2.476,5.058,f,.014,.019);for(let C of[-1,1])c(2631467,i+C*(f/2-.055),1.935,5.018,.023,1.078,.046),c(9531217,i+C*f*.28,2.766,5.041,.093,.049,.062)}}let n=a?.61:gt/3;for(let s of[-1,1]){c(Zt,s*n,a?1.625:2.14,5,a?.147:.092,a?2.74:1.73,.166),c(Le,s*n,a?1.625:2.14,5.09,.026,a?2.74:1.73,.021);let r=s*(gt+n)*.5;c(q,r,1.331,5,gt-n,.096,.194),p||c(9336162,r,1.378,5.07,gt-n,.028,.078)}if(c(q,0,2.882,5,gt*2,.134,.185),c(8544333,0,2.815,5.077,gt*2,.027,.065),u(-gt,-n,1.33),u(n,gt,1.33),!a)c(q,0,1.331,5,2*n,.096,.194),u(-n,n,1.33);else{for(let s of[-.626,.626])c(6309693,s,.77,5.02,.136,1.03,.58);c(9731430,0,.296,5.05,1.16,.08,.33),c(8609352,0,1.665,5.19,.985,.042,.054);for(let s of[-1,1])c(q,.482*s,1.665,5.122,.048,.046,.156);c(Zt,0,.602,5,1.104,.55,.128),c(q,0,.88,5,1.104,.093,.152),c(Zt,0,2.48,5,1.104,.123,.16),c(10059617,.431,1.361,5.141,.04,.395,.051);for(let s of[1.176,1.546])c(q,.431,s,5.066,.042,.042,.124);u(-n,n,.88)}}function Ir(t,e,o,a,p){xe(t,o,ft,[[3.61,0],[2.942,4.89,5587001],[2.942,5.11,q],[3.046,5.11,q],[3.09,5.78,6900023],[3.26,5.78,5258553],[3.26,5.82,3747374],[3.322,5.82,9269602],[3.322,5.75,5522242]]);let c=(n,s,r=0)=>o(n,3.322+.173*(5.75-s)+r,s),u=a?6:10;for(let n=0;n<u;n++){let s=ft*(2*n/u-1),r=s+2*ft/u,l=Qt(7361611,.82+.29*p());for(let[h,b,C]of[[5.75,5.45,.82],[5.45,1.085,1]])t.face(Qt(l,C),c(s*h,h),c(r*h,h),c(r*b,b),c(s*b,b));let i=(h,b,C)=>c(s*h+b,h,C),f=n?.019:.035;e.face(4732727,i(5.75,-f,0),i(5.75,0,.043),i(1.09,0,.043),i(1.09,-f,0)),e.face(9794657,i(5.75,0,.043),i(5.75,f,0),i(1.09,f,0),i(1.09,0,.043))}xe(t,o,ft,[[4.085,1.11],[4.203,1.11,3419954],[4.203,1.215,q],[4.251,1.215,9795430],[4.274,0,6310212]]),e.box(o,9005656,0,4.16,1.124,.91,.022,.045);for(let n of[-1.56,0,1.56])e.box(o,Zt,n,3.011,5.38,.125,.16,.72)}function Ur(t,e,o,a,p){let c=5/Et(le);if(t.box(o,Zt,0,2.138,c,.236,1.71,.275),t.box(o,q,0,1.375,c,.253,.185,.295),t.box(o,7885889,0,2.898,c,.314,.236,.33),t.box(o,4995380,0,1.724,3.24,.208,2.94,.208),t.box(o,q,0,2.85,3.24,.241,.112,.241),t.box(e,6506297,0,3,3.24*Et(le),2*3.24*pe(le),.262,.19),!a&&!p){for(let u of[-1.08,1.08])t.box(e,q,u,.453,4.38,.117,.402,.354);for(let u of[4.24,4.4,4.56])t.box(e,9726791,0,.68,u,2.61,.071,.139)}}function Nr(t,e,o,a,p){let c=vt(-21,-9,V/2),u=vt(-21,-9,V/4);t.box(c,4207928,.65,-.48,6.02,6.1,1.72,.41);for(let i=0;i<4;i++){let f=i%2?10:8,h=-2.4;for(let b=1;b<=f;b++){let C=b===f?3.7:-2.4+6.1*(b+.37*(p()-.5))/f,v=Re[Math.floor(p()*Re.length)];t.box(c,v,(h+C)/2,.28-.198*i,6.22,C-h-.014,.186,.17+.08*p()),h=C}}for(let i=0;i<7;i++)t.box(c,9468007,-1.93+.87*i,.426,6.09,.862,.116,.64);for(let i=0;i<=4;i++){let f=.255-.147*i,h=6.05+.36*i;t.box(u,5719625,0,(f-1.08)/2,h,1.94,f+.92,.36),t.box(u,10192238,0,f-.04,h,2.02,.08,.392),a||e.box(u,13215865,0,f+.002,h+.123,1.92,.006,.037)}let n=(i,f,h)=>u(i,f-(h-6.05)*.147/.36,h);for(let i of[-.86,.86]){for(let f of[6.05,7.49])e.box(n,q,i,.42,f,.061,.92,.061),e.box(n,7363404,i,.029,f,.127,.065,.127);e.box(n,5653821,i,.87,6.77,.078,.072,1.79),e.box(n,Le,i,.91,6.77,.067,.018,1.79),e.box(n,q,i,.47,6.77,.042,.041,1.44)}let s=vt(-13.94,-11.84,V/2);o.box(s,Zt,0,.52,0,.16,1.65,.148),o.box(s,q,0,.13,0,.204,.38,.195),o.box(s,12227942,0,1.092,.107,.94,.454,.086),o.box(s,4928815,0,1.092,.152,.902,.416,.019);let r=(i,f)=>s(i,f,.164),l=16768665;for(let i=0;i<10;i++){let f=h=>s(.19+.111*Et(h),1.105+.111*pe(h),.1625);o.face(15835720,s(.19,1.105,.1625),f(i*V/10),f((i+1)*V/10))}if(o.face(l,r(-.02,.996),r(.28,.996),r(.124,1.138)),o.face(13076827,r(.23,.996),r(.385,.996),r(.286,1.076)),o.face(l,r(-.39,1.1),r(-.245,.988),r(-.245,1.213)),o.box(s,l,-.152,1.1,.164,.19,.055,.006),!a)for(let i of[-.414,.414])o.box(s,Le,i,1.097,.165,.02,.02,.014)}function Hr(t,e,o,a,p){let c=p?4:6,u=p?8:14,n=.21,s=Math.round(u*.58),r=(l,i,f=1)=>e(a*pe(l),o+f*a*Et(l)*pe(i),f*a*Et(l)*Et(i));for(let l=0;l<u;l++){let i=V*l/u,f=V*(l+1)/u,h=(v,y,d,m=1,T=m)=>{let x=r(y,i,m),g=r(d,i,T),S=r(d,f,T),A=r(y,f,m);y===-V/2?t.face(v,x,g,S):d===V/2?t.face(v,x,g,A):t.face(v,x,g,S,A)};for(let v of[-1,1])for(let y=0;y<c;y++){let d=x=>x===c?V/2:n+(V/2-n)*x/c,m=v*d(y),T=v*d(y+1);h((y+l)%5?15657696:14605526,Math.min(m,T),Math.max(m,T))}let b=l<s,C=b?.9:1.046;h(b?2436925:13290440,-n,n,C);for(let v of[-1,1]){let y=v*n,d=v*(n+.058);h(7633282,y,y,v>0?C:1.072,v>0?1.072:C),h(15921126,Math.min(y,d),Math.max(y,d),1.072),h(9212570,d,d,v>0?1.072:1,v>0?1:1.072)}l===s&&t.face(10067874,r(-n,i,.9),r(n,i,.9),r(n,i,C),r(-n,i,C))}}function Or(t,e){let o=[[-203,126,7.8,.1,2.54],[-218,105,5.4,1.4,1.63],[-213,83,5.25,-.2,2.12],[-227,69,4.4,-2.2,.93],[-237,139,3.9,-4.5,2.72]],a=e?16:24,p=Dr/a,c=$o(p/2),u=Et(p/2);for(let[n,s,r,l,i]of o){let f=l+1.43*r,h=u*r,b=l-1;for(let v=0;v<8;v++){let y=vt(n,s,v*V/4);xe(t,y,ft,[[-42,1.61*r],[b,1.12*r,6903116],[l,1.092*r,9338995],[l+.105,1.092*r,5459536],[l+.105,.82*r,13023920]])}for(let v=0;v<a;v++){let y=vt(n,s,i+v*p);xe(t,y,c,[[l,h],[l+r*.26,h,10656918],[f-1.04,h,13881028],[f-.68,h,v%3===1?4739426:12565173],[f-.68,h*1.05,3752011],[f-.49,h*1.05,9408145],[f-.49,h*1.015,3422533],[f+.07,h*1.015,4278359],[f+.07,h*1.07,6053994],[f+.19,h*1.07,13552837],[f+.19,.84*h,7567748]]),!e&&v%4===1&&t.box(y,7632762,0,f-1.62,h,.082*r,.99,.056*r)}Hr(t,vt(n,s,i),f+.19,r,e);let C=vt(n,s,i-.94);if(t.box(C,11446691,0,l+.636*r,r,.396*r,1.27*r,.31*r),!e)for(let v=0;v<3;v++)t.box(C,5725284,0,l+(.91+.072*v)*r,1.157*r,.295*r,.039*r,.017*r);t.box(C,7564909,0,l+1.28*r,r,.41*r,.071*r,.342*r)}}function Jo({root:t,stone:e,low:o}){let a=kt("shelter"),p=kt("masonry",!0),c=kt("frame"),u=kt("windows"),n=kt("retaining-steps",!0),s=kt("rails"),r=kt("trail-marker"),l=kt("domes"),i=3055,f=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296;for(let v=0;v<8;v++){let y=v*V/4,d=vt(-21,-9,y),m=v===1;Er(a,p,d,m,o,f),Pr(c,u,d,m,o),Ur(c,d,vt(-21,-9,y+le),m,o)}for(let v=0;v<8;v++)Ir(a,c,vt(-21,-9,v*V/4),o,f);Nr(n,s,r,o,f),Or(l,o);let h=v=>new oe({vertexColors:!0,...v});a.mount(t,"Puʻuʻulaʻula · 정상 대피소",h({roughness:.79}));let b=e(16777215,1.27);p.mount(t,"현무암 조적 외벽",b,!0),n.mount(t,"현무암 축대와 계단",b,!0),s.mount(t,"대피소 · 계단 난간",h({roughness:.46,metalness:.38}),!0),r.mount(t,"정상 탐방로 표지",h({roughness:.77}),!0),c.mount(t,"대피소 · 골조와 이음매",h({roughness:.62}),!0);let C=h({metalness:.73,roughness:.115,transparent:!0,opacity:.44,depthWrite:!1,envMapIntensity:1.45});C.onBeforeCompile=v=>{v.fragmentShader=v.fragmentShader.replace("#include <opaque_fragment>",`
      float grazing=1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.);
      diffuseColor.a+=.47*grazing*grazing;
      #include <opaque_fragment>`)},u.mount(t,"정상 전망창",C,!0,!1),l.mount(t,"Haleakalā Observatory",h({roughness:.59}),!1,!1)}var{sin:tt,cos:Ht,exp:qr,floor:Yo,min:tr,max:co,abs:bt,imul:so,PI:Vr}=Math,ke=(t,e,o)=>t+(e-t)*o,wt=t=>co(0,tr(1,t)),io=t=>t*t*(3-2*t),E=(t,e,o)=>io(wt((o-t)/(e-t))),H=t=>qr(-t*t);function De(t,e){let o=so(t,1597334677)^so(e,3812015801);return o=so(o^o>>>16,2246822519),(o^o>>>13)/2147483648}function At(t,e){let o=Yo(t),a=Yo(e),p=io(t-o),c=io(e-a);return ke(ke(De(o,a),De(o+1,a),p),ke(De(o,a+1),De(o+1,a+1),p),c)}var jr=[[649,-250,138,110,-154,71,.403,12146231,4.84,.16,.34,.57],[820,-177,132,101,-175,54,.32,8800566,4.08,.73,.24,.43],[1072,-295,205,162,-166,89,.39,12214850,5.29,.38,.29,.51],[998,18,183,152,-172,74,.36,10505010,4.97,.26,.38,.62],[1326,-563,116,91,-205,58,.3,8210754,4.42,.82,.18,.39],[1536,-246,143,112,-210,65,.38,10315598,5.19,.61,.34,.46],[1718,-290,155,114,-213,64,.47,11817782,3.28,.47,.27,.37],[1828,24,165,101,-210,60,.26,8671300,5.06,.68,.15,.47],[735,-427,76,57,-187,37,.31,7357770,3.82,.91,.32,.32],[966,-494,99,66,-199,45,.42,10837318,5.66,.53,.41,.48],[806,-30,68,48,-187,33,.29,7356471,4.69,.09,.13,.59],[1235,-92,91,79,-216,51,.34,9261110,3.39,.45,.26,.54],[1386,124,104,67,-227,56,.46,11367505,4.61,.76,.45,.36],[1928,-536,112,71,-224,49,.28,6832451,5.43,.31,.23,.53]],Wr=[[192,27,40],[144,22,32],[176,24,37],[160,24,35],[104,18,26],[80,15,22]],zr=[[128,17,26],[96,14,21],[112,16,23],[104,15,23],[68,12,16],[52,10,14]];function er(t,e,o){let a=new U,p=new U(3485240),c=new U(2170150),u=new U(15047260),n=new U(11963508),s=new U(8609106),r=new U(10696482),l=new U(5325907);jr.forEach(([i,f,h,b,C,v,y,d,m,T,x,g],S)=>{let[A,M,w]=(t.low?zr:Wr)[S<4?S:S<8?4:5],B=new U(d),_=S*37+13,F=_*.63,R=.32+.24*T+.12*tt(F),L=S%2?-1:1,W=m+L*(.86+.44*Ht(F)),ot=m-L*(1.53+.61*Ht(F)),it=.12+.105*T,yt=.018+.096*T*T,Ct=g+.093*(1-T),D=E(80,148,A),z=Array.from({length:A},(Jt,rt)=>{let k=2*Vr*rt/A,lt=tt(k),Z=-Ht(k),I=Ht(k-m),K=At(2.8*lt+_,2.8*Z),Tt=At(8*lt,8*Z+_),pt=2*tt((k-m)*.5)/R,xt=H(pt*pt)*(.89+.11*Tt),St=H((bt(pt)-1.12)*4.1),de=Math.atan2(tt(k-ot),Ht(k-ot)),he=wt(1-bt(de)/it),me=y*(1+.12*tt(2*k+F)+.083*K+.046*Tt+.11*xt-.055*I+.093*he),G=1+.126*Ht(3*k-F)+.086*K+.044*tt(5*k+_)+.13*I,X=-.078*I-x*xt+.069*K+.037*Tt+.043*St+.036*tt(4*k+F)+.016*At(19*lt+_,19*Z),_t=E(-.43,1.37,Z-lt+.39*K),ht=.071*K+.034*tt(3*k-F);return{a:k,u:lt,v:Z,lip:me,base:G,rim:X,breachCut:xt,crag:Tt,spur:K,offset:de,lee:_t,dip:ht}}),Ee=Array.from({length:M+w+1},(Jt,rt)=>{let k=rt<M?(rt-M)/M:(rt-M)/w;return k<0?k*(.43-.57*k):k*(.46+.89*k)});e.rings(A,M+w,(Jt,rt)=>{let{a:k,u:lt,v:Z,lip:I,base:K,rim:Tt,breachCut:pt,crag:xt,spur:St,offset:de,lee:he,dip:me}=z[Jt],G=Ee[rt],X=co(0,G),_t=tr(1,1+G),ht=E(.06,.86,_t),ho=G<0?I*_t:ke(I,K,X),Pe=i+h*lt*ho,Ie=f+b*Z*ho,mo=At(.16*Pe,.16*Ie),Pt=At(.046*Pe,.046*Ie),Ot=At(lt*4+_+G*1.4,Z*4-G*2.3),Ue=k+.067*Ot+.082*X*St,Ne=tt(Ue),He=Ht(Ue),ge=At(7.3*Ne+_+G*.76,7.3*He-G*.45),Yt=At(15*Ne-G*.68,15*He+_+G*.91),ve=D?D*At(29*Ne+G,29*He+_+G*1.3):0,Oe=H((ge+.22*Yt)*4.6),qe=H((Yt+.17*ve)*5.4),be=.56*ge+.31*Yt+.13*ve,ye=E(-.03,.28,G)*(1-E(.79,1.21,G)),go=de-L*X*(.24+.14*Ot),vo=bt(go)/(it+X*(.057+.09*X)),pr=wt(1-vo)*E(-.39,-.03,G)*(1-E(.05,.87,G)),xr=wt(1-bt(go+L*(.47-.89*X))/(.64*it))*E(.01,.28,G)*(1-E(.39,.55,G)),Bt=co(pr,.41*xr),bo=wt(1-vo*.53)*E(.46,.83,G)*(1-E(.86,1.14,G)),te=2*tt((Ue-m-L*.14*X)*.5)/(R*(.5+.84*X)),ur=H((X-.56)*5)*H(te*3.8),Ce=H(te*te)*(1-ur)*E(-.1,.32,G)*(1-E(.84,1.28,G)),Ve=H((bt(te)-1.02)*5)*ye,yo=H((bt(te)-.52)*6)*ye,fr=W+L*(.27*X+.09*tt(6*X))+.043*Ot,Co=bt(2*tt((k-fr)*.5)),je=Co/(.067+.135*X+.024*Pt),To=E(-.18,.19,G)*(1-E(.86,1.31,G)),We=H(je*je)*To,So=H((je-1.12)*4)*To,ze=H(Co/.072)*E(-.33,-.04,G)*(1-E(.03,.42,G)),Te=G+.044*Ot+.022*Yt+.017*xt,Ke=(1-pt)*(1-Bt),Mo=H((Te+.19)/.051)*(.66+.34*ge)*Ke,dr=H((Te+.11)/.035)*(1-.65*pt),Se=0,Xe=0;if(G<0){let Ae=Te+me+.047*Pt;Se=H((Ae+.43)/(.095+.032*St))*ht*Ke,Xe=H((Ae+.31)/.047)*(.67-.33*xt)*Ke}else{let Ae=wt(.81*Oe+.49*qe+1.7*Bt+.61*Ve-.29*he);Se=H((Te-.36+me+.15*Bt)/.107)*Ae*(1-Ce)}let hr=1-E(.04,.76,G),mr=G*G/(bt(G)+yt),gr=1-_t*_t*(T+(1-T)*_t),vr=G<0?Ct*gr*bt(G)/(bt(G)+yt):mr*(1.18+yt-.18*X),Qe=he*ye*(1-Bt)*(1-We),Ze=(.58+.76*T)*ye*(1-.56*Ce)*(1-.38*Qe),Ao=ht*hr,br=Tt*Ao-vr+.034*Mo-.063*ze+Ze*(.075*be-.048*Oe-.024*qe)+Ao*(.022*be+.008*ve)+.032*Ve+.019*yo+Ce*(.101*E(.09,.68,G)-.029+.013*Yt)+.031*So-We*(.039-.029*Pt)-(.128+.071*T)*Bt+.034*bo+.023*Se-.018*Xe,yr=C+v*br+(.71*Pt+.36*mo)*(.41+.59*ht)-66*E(.97,1.35,G),Me=H(G/(.157+.042*xt+.025*T))*(1-.74*pt)*(1-.82*ze)*(1-.91*Bt),wo=(1-E(.09,.99,_t))*(1-.58*pt*ht)*(1-.73*Bt),$e=E(-.67,.85,St+.56*ge+.26*Pt),Cr=E(-.22,.77,tt(2*k+F+.55*Ot)+.52*be+.3*Pt);a.copy(B).lerp(s,.38*T+.22*E(.35,1,G)),a.lerp(l,.45*T*ht*(1-$e)+.22*Qe),a.lerp(u,.24*$e*ht+.33*Me+.21*dr+.38*Xe),a.lerp(r,.69*Mo+.24*Me*$e),a.lerp(p,wt(.47*ht*Cr*(1-.66*Me)+.78*Se+.63*Bt)),a.lerp(n,wt(Ce*(.43+.12*Ot+.17*T)+.12*yo+.39*bo+.18*Qe)),a.lerp(p,.72*We+.19*So+.06*Ve),a.lerp(c,wt(.86*wo+.54*ze+.37*Ze*Oe+.22*Ze*qe)),a.multiplyScalar(.96+.14*Pt+.095*mo+ht*(.22*be+.072*ve)),e.point(Pe,yr,Ie,a),o.push(Me,wo)})})}var{hypot:po}=Math,{sin:st,cos:xo,abs:dt,floor:uo,max:et,min:nr,atan2:Kr,exp:Xr,PI:ar}=Math,mn=ar*2,fe=ar/180,ct=(t,e,o)=>t+(e-t)*o,P=(t,e,o)=>ee.smoothstep(o,t,e),lo=t=>Xr(-t*t),$t=(t,e,o)=>et(t,e)+.25*o*et(0,1-dt(e-t)/o)**2,Ft=t=>new U(t);function ue(t,e){let o=Math.imul(t,198491317)^Math.imul(e,6542989);return o=Math.imul(o^o>>>16,73244475),((o^o>>>16)>>>0)/2147483648-1}function j(t,e){let o=uo(t),a=uo(e),p=P(0,1,t-o),c=P(0,1,e-a);return ct(ct(ue(o,a),ue(o+1,a),p),ct(ue(o,a+1),ue(o+1,a+1),p),c)}var Qr=[0,-5,17,-4.5,32,-3.6,40,-4.2,45,-5.1,51,-7.8,55,-7.2,60,-5.4,64,-4.5,70,-2.45,75,-3.3,80,-5.7,87,-5.9,92,-6.2,97,-3.95,102,-6,106,-5.3,109,-4.5,110,-3.6,112,-3.5,113,-2.55,114,-1.02,117,-1.01,120,-.93,122,-.35,126,-.56,130,-.52,134,-1.7,140,-4.8,145,-7,161,-8,180,-6,202,-4.1,219,-5,234,-2,248,-.45,256,-1.3,263,-5.8,287,-7,310,-6.7,341,-6,360,-5];function or(t,e){let o=2;for(;o<e.length-2&&t>e[o];)o+=2;return ct(e[o-1],e[o+1],(t-e[o-2])/(e[o]-e[o-2]))}function sr(t){let e=or(t,[0,1090,24,580,34,243,42,580,51,1980,70,2250,85,2660,92,2490,99,1500,106,1090,110,854,114,502,121,292,133,238,149,435,178,572,201,850,231,345,244,217,265,404,282,710,360,1090]),o=t*fe,a=e*(1+.046*st(27*o)+.024*xo(63*o+1)+.013*st(109*o)),p=1.65+a*Math.tan(fe*(or(t,Qr)+.11*st(53*o)+.058*st(161*o)));return{a:t,dx:st(o),dz:-xo(o),distance:a,height:p}}var rr=(t,e)=>-.012*t+.002*e;function fo(t,e){let{a:o,dx:a,dz:p,distance:c,height:u}=e,n=a*t,s=p*t,r=et(n-5.15,-n-14,dt(s)-15.8);if(r<=0)return rr(n,s);let l=j(n*.24,s*.24)+.39*j(n*.73,s*.73),i=j(n*.034,s*.034)+.32*j(n*.097,s*.097),f=j(n*.007,s*.007),h=.22+.24*P(.12,.75,a)+.075*xo(5*o*fe+.9),b=rr(n,s)+P(0,3,r)*(.17*l+.24*i)-et(0,r-1.2)*h*(1-.18*i-.15*f)*(1-lo((n+20)/10)*lo((s+9)/10));if(t<24)return b;let C=lo((o-51)/9)*P(820,2010,t),v=-223-40*P(590,1370,n)-17*st(s*.004+.78*st(.006*n))-85*C-175*P(1740,2950,t),y=$t(v+6*f+1.8*i,b,78),d=dt(c-t),m=(1-dt(j(n*.011+f*.48,s*.011)))*.27+.064*i,T=u-d*(t>c?.34:.48+m)+nr(1,d/120)*f*19,x=$t(y,T,41),g=-59-.122*t-.62*dt(s-.28*n-21*st(n*.009)-11*f)+4*i,S=$t(x,g,26),A=-3.85-et(0,Math.hypot(n+218,.48*(s-105))-19)*.91+i*1.75;return ct(b,$t(S,A,14),P(24,112,t))-640*P(2710,3470,t)}function cr(){let t=[],e=[],o=[],a=[];function p(n,s,r,l){let i=t.length/3;return t.push(n,s,r),e.push(l.r,l.g,l.b),o.push(n,r),i}function c(n,s,r){let l=t.length/3;r(0,0);for(let i=1;i<=s;i++){let f=t.length/3;for(let h=0;h<n;h++){r(h,i);let b=f+h,C=f+(h+1)%n;i===1?a.push(l,C,b):a.push(b-n,C-n,b,C-n,C,b)}}}function u(n,s,r,l=!1){let i=new qt;i.setAttribute("position",new nt(t,3)),i.setAttribute("color",new nt(e,3)),i.setAttribute("uv",new nt(o,2)),i.setIndex(a),i.computeVertexNormals(),i.computeBoundingSphere();let f=new Gt(i,r);return f.name=s,f.castShadow=l,f.receiveShadow=!0,n.add(f),f}return{point:p,rings:c,mesh:u,faces:a}}function ir(t,e,o){if(e>-130||t<0||t>665)return o;let a=t-Y(e);if(a<0||a>465)return o;let p=ae(Y(e),e)-.42*et(0,a-7)+nr(1,a/85)*(8*j(t*.031,e*.029)+3*j(t*.15,e*.082));return ct(o,-$t(-p,-o,10),P(130,245,-e)*P(0,9,a)*(1-P(286,465,a)))}function Zr(t,e){let{low:o,root:a}=t,p=cr(),c=[],u=[0],n=(y,d,m)=>{let T=o?m:Math.round(m*1.58);for(let x=0;x<T;x++)c.push(sr(ct(y,d,x/T)))};n(0,38,49),n(38,51,24),n(51,70,18),n(70,95,25),n(95,110,21),n(110,114,8),n(114,122,12),n(122,135,20),n(135,160,24),n(160,210,55),n(210,360,53);let s=(y,d)=>{let m=u.at(-1),T=o?d:Math.round(1.45*d);for(let x=1;x<=T;x++)u.push(ct(m,y,x/T))};s(21,21),s(68,14),s(328,47),s(560,23),s(1300,27),s(2300,21),s(3470,9);for(let y of c){let d=u.findIndex(T=>T>=y.distance),m=y.distance-u[d-1]<u[d]-y.distance?d-1:d;y.shift=y.distance-u[m],y.at=m}let r=Ft(10177586),l=Ft(11634023),i=Ft(4209475),f=Ft(9004630),h=new U;p.rings(c.length,u.length-1,(y,d)=>{let m=c[y],T=u[d]+m.shift*et(0,1-dt(d-m.at)/3),x=T*m.dx,g=T*m.dz,S=et(0,x-Dt(g),Mt(g)-x,Ut-g,g-Nt),A=ir(x,g,fo(T,m))-76*(1-P(16,41,S)),M=j(x*.009,g*.008),w=j(x*.045,g*.045),B=j(x*.31,g*.31),_=dt(g+148+st(x*.007)*107+M*87+w*15),F=P(14,145,T),R=P(110,220,-A);h.copy(r).lerp(l,P(-.78,.87,M+.44*w)),h.lerp(i,.81*R*(1-P(40,106,_))),h.lerp(i,.63*P(.27,.93,w+.32*M)*F+.13*R),h.lerp(f,(1-F)*(.78+.18*B)).multiplyScalar(.91+.1*B+.11*w),p.point(x,A,g,h)});let b=new Array(2*(1+c.length*(u.length-1))).fill(0);er(t,p,b),p.mesh(a,"Keoneheʻeheʻe · 화산재 골짜기와 푸우 군",e).geometry.setAttribute("vent",new nt(b,2));let v=[];for(let y of c)if(!(y.a<99||y.a>142))for(let d=0;d<5;d++){let m=ue(uo(y.a*271),d),T=y.at-d;if(m<-.59||d===0&&m<.15)continue;let x=u[T]+y.shift*et(0,1-d/3),g=fo(x,y),S=1.24+2.65*dt(m),A=S*(1.3+.9*dt(st(y.a)));v.push([y.dx*x,g-.41*S,y.dz*x,A,S*.73,S,m>0?6501932:4469563,-y.a*fe+.31*m])}t.rock(v)}function $r(t,e,o,a){let p=(Kr(t,-e)/fe+360)%360,c=po(t,e),u=ir(t,e,fo(c,sr(p))),n=et(0,a-7),s=P(6,26,a),r=o-n*(.36+.16*j(t*.086,e*.08)),l=dt(j(t*.028+j(t*.012,e*.014),e*.037)),i=$t(r,u+3.2*l,9);return ct(o,i,s)-P(43,75,a)*et(46,i-u+35)}function Jr({low:t,root:e},o){let a=Ft(0),p=Ft(9786166),c=Ft(4209474),u=Ft(13077607),n=Ft(10322804),s=t?86:126,r=t?7:10,l=t?9:13,i=1+s+2*(r+l),f=[-516,-438,-393,-348,-303,-258,-213,-168,-123,-78,-33,14,59,104,149,194,226,306];for(let h=1;h<f.length;h++){let b=cr(),C=[],v=f[h-1],y=f[h],d=h===1||h===f.length-1?28:Math.ceil((y-v)/(t?.46:.34));for(let T=0;T<=d;T++){let x=ct(v,y,T/d),g=qo(x),S=g.west,A=g.east;for(let M=0;M<i;M++){let w=M-r-l,B=et(-w,w-s,0),_=B<=r?8*B/r:8+68*((B-r)/l)**1.47,F=w<0?S-_:w>s?A+_:w<s/2?ct(S,g.c,2*w/s):ct(g.c,A,2*w/s-1),R=ae(F,x,g),L=et(_,Ut-x,x-Nt),W=L>6?$r(F,x,R,L):R,ot=j(F*.091,x*.083),it=j(F*.41,x*.29),yt=zt(F,x,g)*(1-P(0,13,L));a.copy(p).lerp(c,P(-.88,.67,ot+.22*it+.17*st(x*.083))).lerp(u,.31*P(-.54,.51,it)).lerp(n,yt*.77).multiplyScalar(.91+.14*it+.12*ot);let Ct=.5+.5*st(1.7*W+.07*x+.34*ot),D=P(3,14,dt(F-g.c))*(1-yt);a.lerp(F<g.c?c:p,D*(.19+.33*Ct));let z=b.point(F,W,x,a);C.push(-1,yt),M&&T&&b.faces.push(z-i-1,z-1,z-i,z-i,z-1,z)}}let m=b.mesh(e,"Maui · Red Hill "+h,o,!0);m.geometry.setAttribute("vent",new nt(C,2)),m.userData.noHorizon=!0}}function Yr(){let t,e="화산길 산책";function o(a,p){a.clear(),t?.remove(),t=document.createElement("dialog"),t.id="haleakalaTrail",t.setAttribute("aria-label","할레아칼라 · 붉은 화산길"),t.style.cssText="background:#211e29;color:#fff5de;border:1px solid #d6c7a8;border-radius:18px;width:min(355px,90vw);max-height:83dvh;padding:18px;box-sizing:border-box;overflow:auto;margin:auto",t.innerHTML='<strong style="font-size:18px">할레아칼라 · 구름 위 화산길</strong><p style="font-size:13px;color:#eed6be;line-height:1.55">능선과 샛길은 고개와 용암 어깨에서 다시 만나요.<br>목적지를 누르면 걷고, 직접 움직이면 안내가 끝나요.</p>';function c(u,n,s){let r=document.createElement("button"),l=n?{...se[u],via:"bypass"}:se[u];if(r.style.cssText="color:inherit;background:#ffffff0c;border:1px solid #ffffff24;display:flex;align-items:center;justify-content:space-between;width:100%;border-radius:10px;gap:8px;min-height:44px;white-space:normal;word-break:keep-all;line-height:1.35;font-size:14px;padding:7px 12px;margin-top:5px",l){n?r.dataset.loop=n:r.dataset.stop=u,r.textContent=s||l.title;let i=document.createElement("span");i.style.cssText="flex:none;color:#ffbe90;font-variant-numeric:tabular-nums";let f=ro(p,l).reduce((h,b,C,v)=>h+po(b.x-(v[C-1]||p).x,b.z-(v[C-1]||p).z),0);i.textContent=f<.15?"현재 위치":`${Math.round(f)} m`,r.append(i)}else r.textContent="닫기";r.onclick=()=>{t.close(),l&&a.walk(l)},t.append(r)}c(3),c(5),c(p.z>110?3:5,"bypass",p.z>110?"분화구 길로 정상까지":"분화구 길로 용암 어깨까지"),c(0),c(p.z<-213?3:0,"basalt",p.z<-213?"현무암 길로 정상까지":"현무암 길로 북쪽 고개까지");for(let[u,n]of[["붉은 언덕 정상",[9,2,8]],["남쪽 · 분화구 길",[4,16,17,10,18,19]],["북쪽 · 현무암 길",[11,7,15,14,1,13,6,12]]]){let s=document.createElement("h3");s.style.cssText="font-size:14px;color:#ffbe90;margin:16px 0 4px",s.textContent=u,t.append(s);for(let r of n)c(r)}c(-1),document.body.append(t),t.showModal()}return{label:e,route:ro,open:o,outlook:a=>se.find((p,c)=>c!==3&&po(a.x-p.x,a.z-p.z)<1.3),dispose(){t?.remove()}}}function lr(t){let e=No(t);Zr(t,e),Jr(t,e),Jo(t);let o=Uo(t),a=Zo(t,{height:ae,centre:Y,west:Mt,east:Dt,north:Ut,south:Nt}),p=Yr(),c=t.scene.children.find(r=>r.isDirectionalLight&&r.castShadow),u=c?.target.position.clone(),n=new jt;function s(r,l,i){c&&(n.set(r,l,i).sub(c.target.position),n.lengthSq()!==0&&(c.target.position.add(n),c.position.add(n),t.renderer.shadowMap.needsUpdate=!0))}return{height:ae,nav:Wo,trail:p,offset:-5.2,photo:se[2],tick(r){let{x:l,y:i,z:f}=t.camera.position;s(Math.round(l/10)*10,Math.round(i/10)*10,Math.round(f/10)*10),a?.(r),o.tick(r)},dispose(){u&&s(u.x,u.y,u.z),o.dispose?.(),p.dispose()}}}worldResult=lr(worldContext);worldResult.schedule={dawn:1798821452791,rise:1798822892791,contact:1798822892791,full:1798823067393,end:1798823493741};
return worldResult}
