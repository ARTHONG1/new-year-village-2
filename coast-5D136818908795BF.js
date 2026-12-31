/*haleakala*/export function build(worldContext){let worldResult;
var zt=H("BufferGeometry");var N=H("Color");var Fo=H("Data3DTexture");var _o=H("DataTexture");var Bo=H("DoubleSide");var xt=H("Float32BufferAttribute");var Go=H("InstancedBufferAttribute"),Ro=H("InstancedBufferGeometry");var _e=H("LinearFilter");var Lo=H("LinearMipmapLinearFilter");var ne=H("MathUtils");var Lt=H("Mesh"),Do=H("MeshBasicMaterial");var ae=H("MeshStandardMaterial");var ko=H("RedFormat");var Be=H("RepeatWrapping");var Eo=H("ShaderMaterial");var Po=H("SphereGeometry");var Kt=H("Uniform");var Xt=H("Vector3"),Io=H("Vector4");function H(t){return worldContext.T[t]}var Tr=`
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
  }`,to=new WeakMap;function eo({root:t,light:e,low:o}){if(!to.has(t)){let s=o?5:8,p=()=>new Kt(Array.from({length:s},()=>new Io));to.set(t,{count:s,centers:p(),axes:p(),rays:p(),uniforms:{vapor:new Kt(null),time:e.clock,opening:new Kt(1.52),sun:new Kt(e.sun)}})}return to.get(t)}var oo=`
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
  ${oo}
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
  }`;function Uo(t){let{root:e,light:o,low:s,random:p}=t,c=eo(t),u=32,a=new Uint8Array(u**3);for(let d=0;d<a.length;d++)a[d]=p()*256;let n=new Fo(a,u,u,u);n.format=ko,n.minFilter=n.magFilter=_e,n.wrapS=n.wrapT=n.wrapR=Be,n.needsUpdate=!0;let r=[];function l(d,g,C,x,m,S,M=1/0){let A=d*Math.PI/180,_=Math.sin(A),R=-Math.cos(A),F=[g*_,C,g*R,x,m,S];r.push(F),M<c.count&&(c.centers.value[M].set(F[0],C,F[2],1/m),c.axes.value[M].set(_/x,R/x,-R/S,_/S))}for(let d=0;d<20;d++)l(18*d+6,3830+135*Math.cos(d*2.7),-168+38*Math.sin(d*3.7),307+108*p(),138+45*p(),834+104*p());l(63,2910,-124,288,111,561,5),l(84,2850,-113,297,137,704,0),l(99,2990,-93,282,145,548,1),l(109,2790,-51,231,134,381,2),l(122,2880,-53,268,119,470,3),l(137,2660,-121,274,108,532),l(90,2360,-166,187,86,512),l(102,2200,-123,198,91,380),l(110,1940,-88,154,62,187),l(48,2540,-136,336,159,589,6),l(53,1930,-184,245,137,393,4),l(58,1550,-194,186,104,243),l(49,1270,-197,213,92,249,7),l(53,984,-199,174,76,155),l(48,771,-188,136,53,145),r.sort((d,g)=>g[0]**2+g[2]**2-d[0]**2-d[2]**2);let i=new Po(1,s?10:14,s?7:10),f=new Ro().copy(i);i.dispose();for(let[d,g]of[["bank",0],["extent",3]]){let C=new Float32Array(r.flatMap(x=>x.slice(g,g+3)));f.setAttribute(d,new Go(C,3))}f.instanceCount=r.length;let h=s?8:12;c.uniforms.vapor.value=n;let v={...c.uniforms,sunlight:o.solarRGB,budget:new Kt(h)},y=new Eo({uniforms:v,defines:{MAX_STEPS:h},vertexShader:Tr,fragmentShader:Sr,transparent:!0,depthTest:!0,depthWrite:!1}),b=new Lt(f,y);b.name="Koʻolau · 무역풍 운해",b.userData.noHorizon=!0,b.frustumCulled=!1,b.renderOrder=-4,e.add(b);function T(d){v.sun.value=d;for(let g=0;g<c.count;g++){let C=c.axes.value[g],x=c.rays.value[g];x.set(C.x*d.x+C.y*d.z,c.centers.value[g].w*d.y,C.z*d.x+C.w*d.z,0),x.w=1/Math.max(x.lengthSq(),1e-12)}}return T(o.sun),{tick({sun:d,quality:g=1}){T(d),v.opening.value=.82+.7*ne.smoothstep(d.y,-.084,-.018),v.budget.value=h*ne.clamp(g,.7,1)}}}var Mr=`
  varying vec3 vHalaRock;
  varying vec2 vHalaVent;
  ${oo}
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
  vec2 halaChips(vec2 p, float pixel, float wear, float grit, float sorting,
                 inout vec3 albedo, inout float cavity) {
    float fade = 1.-smoothstep(.07,.31,pixel);
    if (fade <= 0.) return vec2(0.);
    vec3 seed = halaSeed(floor(p));
    // Leave some fines bare; the edge of a wash catches coarser fragments.
    fade *= smoothstep(.12,.31,fract(seed.x*7.83+seed.y)+sorting*.42);
    vec2 d = fract(p)-.5-.32*(seed.xy-.5);
    float angle = 6.28*fract(seed.z*11.73);
    vec2 axis = vec2(cos(angle),sin(angle));
    mat2 rot = mat2(axis,-axis.y,axis.x);
    vec2 q = rot*d;
    q.y *= 1.06+.65*seed.x;
    vec2 s = abs(q);
    float radius = (.066+.128*seed.y*seed.y+.046*sorting)*(1.-.31*wear);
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
    float sorting = clamp(.39*basalt+.81*scree.x-.58*seam.x+.22-.49*packedAsh,-.65,1.);
    grad += halaChips(halaTurn*p*8.47,px*8.47,packedAsh,grit.x,sorting,color,halaCavity)*halaTurn;
    #ifndef HALA_LOW
      grad += halaChips(p*23.3+14.,px*23.3,packedAsh,grit.x,-.54*sorting,color,halaCavity);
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
`;function No(t){let{stone:e,low:o}=t,s=eo(t),p=e(16777215,1.37);return p.normalScale.setScalar(.62),p.defines.HALA_BANKS=s.count,p.customProgramCacheKey=()=>`hala-scoria-5:${s.count}:${o}`,p.onBeforeCompile=c=>{Object.assign(c.uniforms,s.uniforms,{halaBank:s.centers,halaAxes:s.axes,halaRay:s.rays}),c.vertexShader=`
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
      `).replace("#include <normal_fragment_maps>",Ar).replace("#include <lights_fragment_end>",wr)},p}var{abs:Dt,sin:X,cos:rt,exp:Fr,max:kt,min:Qt,hypot:cn}=Math,tt=(t,e,o)=>{let s=kt(0,Qt(1,(o-t)/(e-t)));return s*s*(3-2*s)},Ht=-430,Ot=218,Nt=[[-510,252,-101],[-430,208,-81],[-400,190,-76],[-360,187,-67],[-311,138,-54],[-274,128,-43],[-228,142,-25],[-192,111,-19],[-163,76,-23],[-119,63,-20],[-87,38,-13],[-58,12,-6],[-33,10,-2],[-16,0,-.04],[-8,0,-.016],[0,0,0],[14,0,.028],[23,-.9,-.25],[51,-6,-5.9],[75,-10,-12.1],[110,9,-16],[149,36,-22],[172,34,-24.3],[205,55,-30.2],[260,70,-41]];function ro(t,e){let o=0,s=Nt.length-1;for(;o+1<s;){let f=o+s>>1;Nt[f][0]<=e?o=f:s=f}let p=Nt[o],c=Nt[s],u=c[0]-p[0],a=Qt(1,kt(0,(e-p[0])/u)),n=(c[t]-p[t])/u;function r(f,h){let v=(h[t]-f[t])/(h[0]-f[0]);return v*n>0?2*v*n/(v+n):0}let l=r(Nt[kt(0,o-1)],p),i=r(c,Nt[Qt(s+1,Nt.length-1)]);return p[t]+a*u*(l+a*(3*n-2*l-i+a*(l+i-2*n)))}var ot=(t,e)=>Fr(-(t*t)/(e*e)),it=t=>ro(1,t),ce=t=>1-tt(14,32,Dt(t)),Ge=t=>4.5*ot(t+420,22)+4.8*ot(t+197,15)+3.7*ot(t+92,17)+4*ot(t-73,13)+4*ot(t-206,16),no=t=>tt(32,81,Dt(t))*(.36+.64*tt(0,40,Qt(t-Ht,Ot-t)));function wt(t){let e=ce(t);return it(t)-12*e-(1-e)*(8.2+1.4*rt(t*.14)+Ge(t)+1.2*X(t*.042))-no(t)*(26+3*rt(.042*t)+3*X(.019*t)+6*ot(t+145,40))}function Et(t){let e=ce(t);return it(t)+4*e+(1-e)*(8.6+1.2*X(t*.066)+Ge(t)+1.4*rt(t*.086))+no(t)*(25+3*X(.05*t)+4*ot(t+310,30)+6*ot(t-115,33))}function Oo(t){return t<0?-tt(-410,-331,t)*(1-tt(-108,-32,t))*(19+3.7*rt(t*.056)+2.1*X(t*.093)):tt(32,96,t)*(1-tt(144,203,t))*(21+3.6*X(t*.081)+2.4*rt(t*.024))}var dt=t=>it(t)+Oo(t);function Zt(t,e,o){let s=o?.width??1.32+.17*rt(e*.42)+.16*X(e*.19)+Ge(e)*.55+ce(e)*2.3,p=1-tt(s*.45,s+.55,Dt(t-(o?.track??it(e)-.28*X(e*.29)-.081*rt(e*1.91)))),c=o?.fork??dt(e),u=Dt(c-(o?.c??it(e))),a=Dt(t-c-.16*rt(.34*e));return kt(p,tt(.1,1.25,u)*(1-tt(.58,1.97+.29*rt(e*.26),a)))}function qo(t){let e=it(t),o=ce(t);return{c:e,t:o,fork:e+Oo(t),west:wt(t),east:Et(t),level:ro(2,t),width:1.32+.17*rt(t*.42)+.16*X(t*.19)+Ge(t)*.55+o*2.3,track:e-.28*X(t*.29)-.081*rt(t*1.91)}}function ie(t,e,o){let s=o?.c??it(e),p=t-s,c=Dt(p),u=o?.t??ce(e),a=tt(1.3,7.5,c),n=1-u,r=X(.62*t+.18*e)*rt(.48*e-.2*t)+.46*rt(.76*e+.87*t)+.31*X(1.41*t-.85*e),l=tt(4,14,c)*no(e),i=(o?.fork??dt(e))-s,h=ot(p-.49*i,4.9)*tt(4,17,Dt(i))*(1.1+1.4*ot(e+183,21)+.55*rt(.125*e)),v=.44*X(.151*p+.061*e)+.37*X(.235*p-.032*e)+h,y=-.012*p+n*(.044*X(.137*e)*p-.014*p*Qt(c,11)-.29*kt(0,-p-3)*ot(e-76,22)+(.16*r*a+.09*X(.31*e+.48*t))*(1-.7*l)+l*v),b=ot(e+253,28)*tt(6,15,-p),T=(o?.level??ro(2,e))+y*(1-b)+b*2.96+.014*n*r+.043*(1-Zt(t,e,o))*n,d=kt(0,t-(o?.east??Et(e)),(o?.west??wt(e))-t),g=tt(0,3,d)*(1-ot(t+20,9)*ot(e+9,8));return T+g*(.26*r+.46*X(t*.28+e*.18)-.42*d)}function Vo(t,e){return Number.isFinite(t)&&Number.isFinite(e)&&e>=Ht&&e<=Ot&&t>=wt(e)-1e-7&&t<=Et(e)+1e-7}var Ho=t=>kt(Ht,Qt(Ot,t));function _r(t,e,o){let s=kt(1,Math.ceil(Math.hypot(e,o)/.13));e/=s,o/=s;for(let p=0;p<s;p++){let c=t.x+e,u=Ho(t.z+o);if(c<wt(u)||c>Et(u)){let a=c<wt(u)?wt:Et,n=(a(t.z+.05)-a(t.z-.05))*10;u=Ho(t.z+(o+n*(c-a(t.z)))/(1+n*n)),c=a(u)}t.x=c,t.z=u}}function Wo(t,e,o,s){let p=Math.ceil(Math.hypot(o,s)/.12);for(let c=1;c<=p;c++)if(!Vo(t+o*c/p,e+s*c/p))return(c-1)/p;return 1}var jo={valid:Vo,move:_r,sight:Wo},le=[[-423,"북쪽 화산재 고개",94,-9,40],[-193,"두 번째 화산 능선",87,-10,42],[-9.3,"푸우의 붉은 고리",79,-10.5,42,3.45],[0,"정상 일출 전망점",114.32,0,21],[75,"서남쪽 천문대 조망",262,4.3,22],[208,"남쪽 용암 어깨",118,-1,41],[-304,"굳은 용암의 물결",91,-11,33],[-93,"코올라우 구름길",48,-7,35],[3.2,"은검초와 현무암",103,-25,47,3.2],[-7,"붉은 언덕 대피소",263,3,39,-6],[146,"새벽빛 안부",109,2,41],[-57,"계곡의 첫 굽이",78,-10,27],[-358,"검은 용암 둑",119,-8,44,dt(-358)],[-263,"현무암 돌물결",167,5,47,dt(-263)],[-172,"바람막이 바위등",57,-4,42,dt(-172)],[-105,"구름이 열린 모퉁이",51,-9,40,dt(-105)],[69,"동쪽 화산재 굽이",77,-12,43,dt(69)],[111,"분화구 전망턱",94,-13,39,dt(111)],[158,"용암이 갈라진 길",134,-6,46,dt(158)],[184,"두 길이 만나는 언덕",114,0,32,dt(184)]].map(([t,e,o,s,p,c=it(t)],u)=>({x:c,z:t,title:e,az:o,pitch:s,fov:p,first:!0,...u>=12?{via:"bypass"}:{}}));function ao(t,e){let o=e.z-t.z,s=[];if(Math.abs(o)<6&&Wo(t.x,t.z,e.x-t.x,o)===1)return[e];let p=e.via==="bypass"?dt:it,c=a=>{let n=s.at(-1)||t;Math.hypot(n.x-a.x,n.z-a.z)>.065&&s.push(a)};c({x:p(t.z),z:t.z});let u=Math.ceil(Dt(o)/1.65);for(let a=1;a<=u;a++){let n=t.z+o*(a/u);c({x:p(n),z:n})}return s.length&&Math.hypot(s.at(-1).x-e.x,s.at(-1).z-e.z)<.07&&s.pop(),[...s,e]}var{sin:et,cos:yt,sqrt:Re,hypot:zo,min:Jt,max:Le,abs:$t,PI:Qo}=Math,pe=2*Qo;function xe(t){return()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296}function so(){return{p:[],c:[],uv:[],flex:[],faces:[]}}function Br(t){let e=new ae({vertexColors:!0,side:Bo,roughness:.76});return e.customProgramCacheKey=()=>"ahinahina-2",e.onBeforeCompile=o=>{o.uniforms.tradeTime=t.clock,o.vertexShader=`attribute float flex;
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
      #include <opaque_fragment>`)},e}function Gr(t,{x:e,y:o,z:s,r:p,seed:c},u,a){let n=xe(c),r=s===3.84,l=r?a?86:136:Math.round((a?39:70)*(.48+1.2*p)),i=Math.ceil(.23*l),f=pe*n(),h=r?a?4:6:a?2:4,v=new N(8823710),y=new N(15134703),b=new N(5715756),T=new N(12819046),d=t.p.length/3;for(let g=0;g<9;g++){let C=pe*g/9,x=p*yt(C),m=p*et(C),S=e+.32*x,M=s+.32*m;t.p.push(S,u(S,M)-.12*p,M,e+.18*x,o+.29*p,s+.18*m),t.c.push(.028,.015,.011,.105,.062,.038),t.uv.push(0,0,0,0),t.flex.push(0,0);let A=d+g*2,_=d+(g+1)%9*2;t.faces.push(A,A+1,_,_,A+1,_+1),g>0&&g<8&&t.faces.push(d+1,_+1,A+1)}for(let g=0;g<l+i;g++){let C=g>=l,x=(g+.5)/l,m=g*2.399963+f+.12*(n()-.5),S=yt(m),M=et(m),A=p*(C?.42+.36*n():.88+.19*n()-.2*(1-x)**6),_=C?1.45+.3*n():1.55*Re(x)+.11*(n()-.5),R=C?.84+.41*n():.19+.27*x+.1*n(),F=(n()-.5)*1.4,w=p*(.044+.021*n())*(a?1.29:1),B=C?b.clone().lerp(T,n()**2):v.clone().lerp(y,.16+.61*n()+.2*(1-x)),D=A*et(_),k=A*yt(_),q=u(e+S*D,s+M*D)-o,V=C?Jt(h,3):h,z=!C&&x>.76&&g%4===0;for(let st=0;st<=V;st++){let E=st/V,bt=st===V,Wt=D*E-.12*k*R*E*(1-E),pt=p*(C?.25:.22)+k*E+A*R*E*(.58-E)+q*E*E*(C?.96:.63*x),K=w*(.45+.68*et(Qo*E))*(1-.53*E*E),P=F*E,ct=_+R*(2*E-.58),W=t.p.length/3;for(let U=bt?0:-1;U<=(bt?0:1);U++){let J=bt?0:U===0?(.74-.31*E)*K:0,Mt=Wt-yt(ct)*(J+U*K*et(P)),ut=U*K*yt(P)+.06*A*F*E*E;t.p.push(e+S*Mt-M*ut,o+pt+et(ct)*(J+U*K*et(P)),s+M*Mt+S*ut);let ft=(.19+.87*Re(E))*(U===0?1.14:U>0?.94:.74),At=z&&bt?T:B;t.c.push(At.r*ft,At.g*ft,At.b*ft),t.uv.push(U,C?-E:E),t.flex.push(A*E*E*(C?.21:1))}if(st)for(let U=0;U<2;U++){let J=W-3+U;t.faces.push(J,J+1,bt?W:W+U),bt||t.faces.push(J+1,W+U+1,W+U)}}}}function Rr(t){let e=t?128:256,o=e-1,s=xe(4858545),p=new Float32Array(e*e),c=(r,l)=>(l&o)*e+(r&o);for(let r=0;r<p.length;r++)p[r]=.24*(s()-.5);for(let r=0;r<1800;r++){let l=s()*e,i=s()*e,f=(.8+6*s()**5)*e/256,h=.6+.65*s();for(let v=Math.floor(i-1.4*f);v<=i+1.4*f;v++)for(let y=Math.floor(l-1.2*f);y<=l+1.2*f;y++){let b=((y-l)**2+((v-i)/h)**2)/(f*f)+.21*(s()-.5);b<1.1&&(p[c(y,v)]+=Jt(1,f*.6)*(b<.63?-Re(.63-b):.13))}}for(let r=0;r<13;r++){let l=s()*e,i=s()*e;for(let f=0;f<7;f++){let h=l+(s()-.5)*e*.14,v=i+(s()-.5)*e*.11,y=(.01+.026*s())*e;for(let b=Math.floor(v-y);b<=v+y;b++)for(let T=Math.floor(h-y);T<=h+y;T++){let d=c(T,b),g=((T-h)**2+1.8*(b-v)**2)/(y*y)+.34*p[d];g<1&&(p[d]+=g<.72?-.62*(1-g*g):.105)}}}let u=new Uint8Array(e*e*4),a=new Uint8Array(u.length);for(let r=0;r<e;r++)for(let l=0;l<e;l++){let i=c(l,r),f=p[i],h=p[c(l-1,r)]-p[c(l+1,r)],v=p[c(l,r-1)]-p[c(l,r+1)],y=127/Re(1+h*h+v*v),b=Jt(255,Le(35,219+211*f)),T=Le(0,Jt(1,3*f));u[4*i]=b,u[4*i+1]=b*(1-.1*T),u[4*i+2]=b*(1-.19*T),a[4*i]=128+y*h,a[4*i+1]=128+y*v,a[4*i+2]=128+y,u[4*i+3]=a[4*i+3]=255}function n(r){let l=new _o(r,e,e);return l.wrapS=l.wrapT=Be,l.magFilter=_e,l.minFilter=Lo,l.generateMipmaps=l.needsUpdate=!0,l}return new ae({vertexColors:!0,flatShading:!0,roughness:.91,map:n(u),normalMap:n(a)})}var Ko=[4470843,5523273,4340545,7294016,5783100,8409146,9523767,5457994];function Lr(t,e,o,s){let{x:p,y:c,z:u,r:a,seed:n}=e,r=xe(n),l=new N(Ko[Math.floor(r()*Ko.length)]),i=a>.34&&r()<.62,f=i?1.25+.43*et(.34*u)+.51*r():pe*r(),h=yt(f),v=et(f),y=(i?.32:.51)+.42*r(),b=a<(s?.15:.085),T=a*(b?.33+.52*r():i?.48+.41*r():.58+.61*r()),d=T*(b?.07:.06+.4*r()**2),g=.33*(r()-.5),C=.44*(r()-.5),x=b?4:s?5:6+Math.floor(r()*3),m=!b&&a>(s?.72:.36),S=t.p.length/3;function M(w,B,D,k){let q=p+a*(h*w-v*B),V=u+a*(v*w+h*B),z=c+D*T-d+(D<=0?1:.39)*(o(q,V)-c)+a*(w*g+B*C)*Le(0,D);t.p.push(q,z,V),t.c.push(l.r*k,l.g*k,l.b*k),t.uv.push(2.1*(a*w+.53*(z-c)),2.1*(a*B-.79*(z-c)))}let A=i?.69+.17*r():.35+.36*r(),_=(i?.17:.4)*(r()-.5);for(let w=0;w<x;w++){let B=pe*(w+.38*r())/x,D=.74+.25*r(),k=D*yt(B),q=y*D*et(B);M(k*.96,q*.96,-.21,.36),m&&M(k,q,.28+.24*r(),.71+.26*r()),b||M(k*A+_,q*A,.71+.21*r(),.85+.44*r())}let R=t.p.length/3,F=(R-S)/x;M(_,0,i?.87:1,1.17);for(let w=0;w<x;w++){let B=S+w*F,D=S+(w+1)%x*F;for(let k=0;k<F-1;k++)t.faces.push(B+k,B+k+1,D+k,D+k,B+k+1,D+k+1);t.faces.push(B+F-1,R,D+F-1)}return{yaw:f,ratio:y}}function Xo(t,{x:e,y:o,z:s,r:p},c,u,{yaw:a=0,ratio:n=1}={}){let r=t.p.length/3,l=yt(a),i=et(a),f=Jt(.018,.004+.06*p);t.p.push(e,o+f,s),t.c.push(.014,.009,.016,.72);let h=u>=8?3:1;for(let v=1;v<=h;v++){let y=p*(v===h?1.31:v===1?.54:.89),b=t.p.length/3,T=v===h?0:v===1?.48:.19;for(let d=0;d<u;d++){let g=pe*d/u,C=yt(g)*y,x=et(g)*y*(.16+.84*n),m=e+l*C-i*x,S=s+i*C+l*x,M=b+d,A=b+(d+1)%u;t.p.push(m,c(m,S)+f,S),t.c.push(.014,.009,.016,T),v===1?t.faces.push(r,A,M):t.faces.push(M-u,A-u,M,M,A-u,A)}}}function co(t,e,o,s,p,c=!1){if(!e.p.length)return;let u=new zt,a=(r,l,i)=>u.setAttribute(r,new xt(l,i));a("position",e.p,3),a("color",e.c,c?4:3),e.uv.length&&a("uv",e.uv,2),e.flex.length&&a("flex",e.flex,1),u.setIndex(e.faces),c||u.computeVertexNormals(),u.computeBoundingSphere();let n=new Lt(u,p);return n.name=s,n.castShadow=n.receiveShadow=!c,n.userData.noHorizon=!0,n.userData.maui=o,t.add(n),n}function Zo(t,{height:e,centre:o,west:s,east:p,north:c,south:u}){let{root:a,light:n,low:r}=t,l=xe(9642077),i=Br(n),f=Rr(r),h=new Do({vertexColors:!0,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),v=new Map,y=[],b=[],T=(x,m)=>x<0?s(m):p(m);function d(x,m,S,M=!1){let A=S*1.33+.065;if(m<c+A||m>u-A||zo(x+21,m+9)<6.4+A||x+A>-20&&x-A<-12&&m+A>-13.1&&m-A<-1.65)return;let _=x<o(m)?-1:1,R=Le(2,Math.ceil(A/.2));for(let B=0;B<=R;B++){let D=m+A*(2*B/R-1),k=_*(x-T(_,D));if(k<A||k>6.2-A)return}if(Zt(x,m)>0||Zt(x-_*A,m)>0||y.some(B=>zo(x-B.x,m-B.z)<1.05*(B.r+S)))return;let F=e(x,m);if(x>0&&$t(m-.45*x)<1.2*S+.07*x&&F+S*1.5>1.45-.03*x)return;let w={x,y:F,z:m,r:S,seed:Math.imul(Math.round(x*1e3),7919)^Math.imul(Math.round(m*1e3),3571)};M?y.push(w):b.push(w)}d(5.7,3.84,.49,!0),d(5.02,4.46,.197,!0),d(5.16,-4.76,.33,!0),d(5.78,-11.92,.46,!0),d(-13.29,8.26,.39,!0),d(-12.75,8.81,.19,!0);for(let x=c+8;x<u-4;x+=19+l()*23){if($t(x)<17)continue;let m=l()<.5?-1:1,S=T(m,x)+m*(1.24+l()*.78);d(S,x,.29+l()*.19,!0),l()<.47&&d(S-.25*m,x+.77,.16+l()*.084,!0)}d(6.38,4.92,.82),d(5.38,2.55,.48),d(4.61,3.36,.126),d(5.1,-.87,.69),d(6.38,-2.23,.97);for(let x of[-1,1])for(let m=c+2;m<u-2;m+=($t(m)<15?.59:2.34)*(.56+1.15*l())){let S=.18+.89*l()**2,M=T(x,m)+x*(.26+1.54*S+3.6*l()**2),A=$t(m)<16,_=l()*4294967296>>>0,R=xe(_),F=.49+.29*et(m*.38+x*2)+.22*yt(.91*m+.6*M)+.19*et(.119*m+x);if(F<.19)continue;let w=S*Jt(1.14,.32+F),B=et(m*.41+x);F>.34&&d(M,m,w),F>.67&&d(M+.56*x*w,m+w*1.04,w*(.43+.45*R()));let D=Math.round((A?r?10:23:r?4:11)*(.38+F));for(let k=0;k<D;k++){let q=R(),V=.31+.96*q,z=M+x*(q*(1.31+w*1.8)-.32),st=m+B*q+V*(R()+R()-1)*1.75,E=.02+(.086+.18*w)*(1-.58*q)*R()**2;d(z,st,E)}}b.sort((x,m)=>m.r-x.r);function g(x){let m=Math.floor((x+27)/54);return v.has(m)||v.set(m,{herbs:so(),rocks:so(),ao:so()}),v.get(m)}for(let x of y){let{herbs:m,ao:S}=g(x.z);Gr(m,x,e,r),Xo(S,x,e,10)}for(let x of b){let m=g(x.z),{rocks:S,ao:M}=m;x.r<.14&&(m.large??(m.large=S.faces.length));let A=Lr(S,x,e,r);(x.r>(r?.15:.08)||$t(x.z)<13)&&Xo(M,x,e,x.r>.46?9:x.r>.14?6:4,A)}let C=[];for(let[x,{herbs:m,rocks:S,ao:M,large:A}]of v){let _=co(a,m,"silversword","ʻĀhinahina · 은검초",i),R=co(a,S,"basalt","ʻAʻā · 현무암 너덜",f),F=co(a,M,"contact","접지 그늘",h,!0);C.push({z:x*54,blades:_,lavaField:R,shadow:F,large:A,near:!0})}return function(){if(!t.camera)return;let m=t.camera.position.z;for(let S of C){let M=$t(m-S.z)-27,{blades:A,lavaField:_,shadow:R,large:F}=S,w=M<(r?44:69)+(S.near?10:0);w!==S.near&&(S.near=w,R&&(R.visible=w),_&&F!=null&&_.geometry.setDrawRange(0,w?1/0:F)),A&&(A.visible=M<(r?72:116)+(A.visible?12:0)),_&&(_.visible=M<(r?168:270)+(_.visible?18:0))}}}var{sin:fe,cos:It,tan:$o,PI:$}=Math,Dr=2*$,Yt=(t,e)=>new N(t).multiplyScalar(e);function Tt(t,e,o){let s=It(o),p=fe(o);return(c,u,a)=>[t+s*c+p*a,u,e-p*c+s*a]}function Pt(t,e=!1){let o=[],s=[],p=[],c=[],u=new Xt,a=new Xt,n=new Xt,r=new N;function l(h,v,y,b,T){let d=o.length/3;c.push(d,d+1,d+2),T&&c.push(d,d+2,d+3),e&&(u.fromArray(v),n.fromArray(y).sub(u).cross(a.fromArray(b).sub(u))),r.set(h);for(let g of T?[v,y,b,T]:[v,y,b])if(o.push(...g),s.push(r.r,r.g,r.b),e){let[C,x,m]=g;Math.abs(n.y)>Math.max(Math.abs(n.x),Math.abs(n.z))?p.push(C,m):p.push(Math.abs(n.x)>Math.abs(n.z)?m:C,x)}}function i(h,v,y,b,T,d,g,C){let x=M=>[h(y-d/2,b-g/2,M),h(y+d/2,b-g/2,M),h(y+d/2,b+g/2,M),h(y-d/2,b+g/2,M)],m=x(T+C/2),S=x(T-C/2);l(v,...m),l(v,...S.slice().reverse());for(let M=0;M<4;M++){let A=(M+1)%4;l(v,S[M],S[A],m[A],m[M])}}function f(h,v,y,b=!1,T=!0){let d=new zt;d.setAttribute("position",new xt(o,3)),d.setAttribute("color",new xt(s,3)),e&&d.setAttribute("uv",new xt(p,2)),d.setIndex(c),d.computeVertexNormals(),d.computeBoundingSphere();let g=new Lt(d,y);g.userData.maui=t,g.name=v,g.receiveShadow=!0,g.castShadow=T,b&&(g.userData.noHorizon=!0),h.add(g)}return{face:l,box:i,mount:f}}function de(t,e,o,s){for(let p=1;p<s.length;p++){let[c,u]=s[p-1],[a,n,r]=s[p],l=e(-u*o,c,u),i=e(u*o,c,u),f=e(n*o,a,n);n===0?t.face(r,l,i,f):u===0?t.face(r,l,f,e(-n*o,a,n)):t.face(r,l,i,f,e(-n*o,a,n))}}var ue=$/8,ht=$o(ue),Ct=5*ht,De=[7428176,6903373,5326664,9201746,5721420,7758425,5654597,9598305];function kr(t,e,o,s,p,c){let u=[.26,.535,.731,.995,1.18];for(let a=0;a<u.length-1;a++){let n=u[a],r=u[a+1]-n,l=Math.max(2,Math.round((s-o)/(a%2?.49:.64))),i=o;for(let f=0;f<l;f++){let h=f===l-1?s:o+(s-o)*(f+1+c()*.42-.21)/l,v=5.217+.044*c(),y=.017+.023*c(),b=Yt(De[Math.floor(c()*De.length)],.84+.31*c()),T=[[i+.009,n+.008],[h-.009,n+.008],[h-.009,n+r-.008],[i+.009,n+r-.008]],d=T.map(([x,m],S)=>e(x+(S===1||S===2?-1:1)*y*(.5+c()),m+(S<2?1:-1)*(.009+.022*c()),v+.012*c())),g=T.map(([x,m])=>e(x,m,p?5.135:v-.024)),C=Yt(b,.51);for(let x=0;x<4;x++){let m=(x+1)%4;p||t.face(C,e(...T[x],5.13),e(...T[m],5.13),g[m],g[x]),t.face(Yt(b,x===0?.54:.83),g[x],g[m],d[m],d[x])}t.face(b,...d),i=h}}}function Er(t,e,o,s,p,c){de(t,o,ht,[[-4,5.87],[.17,5.87,5260354],[.255,5.79,9336676],[.255,0,7955542]]);for(let[u,a]of s?[[-1,-.61/Ct],[.61/Ct,1]]:[[-1,1]]){let n=(l,i)=>[o(u*ht*i,l,i),o(a*ht*i,l,i)],r=n(.255,5.155);for(let[l,i,f]of[[1.17,5.155,3747890],[1.17,5.31,5522244],[1.245,5.31,9861474],[1.285,5.27,11573116],[1.285,4.77,9993831],[1.2,4.77,6705222],[1.2,4.85,4339002],[.255,4.85,5851716]]){let h=n(l,i);t.face(f,...r,h[1],h[0]),r=h}kr(e,o,u===-1?-5.19*ht:.65,a===1?5.19*ht:-.65,p,c)}}var te=5455156,Z=3747632,ke=10913896;function Pr(t,e,o,s,p){let c=(...n)=>t.box(o,...n);function u(n,r,l){let i=(n+r)/2,f=r-n,h=(y,b,T)=>e.face(T,o(n,y,5),o(r,y,5),o(r,b,5),o(n,b,5)),v=Yt(11126736,1+.08*i);if(h(l,2.49,v),h(2.49,2.85,8690855),(!s||i!==0)&&(c(Z,i,2.49,5,f,.058,.105),!p)){c(ke,i,2.476,5.058,f,.014,.019);for(let y of[-1,1])c(2631467,i+y*(f/2-.055),1.935,5.018,.023,1.078,.046),c(9531217,i+y*f*.28,2.766,5.041,.093,.049,.062)}}let a=s?.61:Ct/3;for(let n of[-1,1]){c(te,n*a,s?1.625:2.14,5,s?.147:.092,s?2.74:1.73,.166),c(ke,n*a,s?1.625:2.14,5.09,.026,s?2.74:1.73,.021);let r=n*(Ct+a)*.5;c(Z,r,1.331,5,Ct-a,.096,.194),p||c(9336162,r,1.378,5.07,Ct-a,.028,.078)}if(c(Z,0,2.882,5,Ct*2,.134,.185),c(8544333,0,2.815,5.077,Ct*2,.027,.065),u(-Ct,-a,1.33),u(a,Ct,1.33),!s)c(Z,0,1.331,5,2*a,.096,.194),u(-a,a,1.33);else{for(let n of[-.626,.626])c(6309693,n,.77,5.02,.136,1.03,.58);c(9731430,0,.296,5.05,1.16,.08,.33),c(8609352,0,1.665,5.19,.985,.042,.054);for(let n of[-1,1])c(Z,.482*n,1.665,5.122,.048,.046,.156);c(te,0,.602,5,1.104,.55,.128),c(Z,0,.88,5,1.104,.093,.152),c(te,0,2.48,5,1.104,.123,.16),c(10059617,.431,1.361,5.141,.04,.395,.051);for(let n of[1.176,1.546])c(Z,.431,n,5.066,.042,.042,.124);u(-a,a,.88)}}function Ir(t,e,o,s,p){de(t,o,ht,[[3.61,0],[2.942,4.89,5587001],[2.942,5.11,Z],[3.046,5.11,Z],[3.09,5.78,6900023],[3.26,5.78,5258553],[3.26,5.82,3747374],[3.322,5.82,9269602],[3.322,5.75,5522242]]);let c=(a,n,r=0)=>o(a,3.322+.173*(5.75-n)+r,n),u=s?6:10;for(let a=0;a<u;a++){let n=ht*(2*a/u-1),r=n+2*ht/u,l=Yt(7361611,.82+.29*p());for(let[h,v,y]of[[5.75,5.45,.82],[5.45,1.085,1]])t.face(Yt(l,y),c(n*h,h),c(r*h,h),c(r*v,v),c(n*v,v));let i=(h,v,y)=>c(n*h+v,h,y),f=a?.019:.035;e.face(4732727,i(5.75,-f,0),i(5.75,0,.043),i(1.09,0,.043),i(1.09,-f,0)),e.face(9794657,i(5.75,0,.043),i(5.75,f,0),i(1.09,f,0),i(1.09,0,.043))}de(t,o,ht,[[4.085,1.11],[4.203,1.11,3419954],[4.203,1.215,Z],[4.251,1.215,9795430],[4.274,0,6310212]]),e.box(o,9005656,0,4.16,1.124,.91,.022,.045);for(let a of[-1.56,0,1.56])e.box(o,te,a,3.011,5.38,.125,.16,.72)}function Ur(t,e,o,s,p){let c=5/It(ue);if(t.box(o,te,0,2.138,c,.236,1.71,.275),t.box(o,Z,0,1.375,c,.253,.185,.295),t.box(o,7885889,0,2.898,c,.314,.236,.33),t.box(o,4995380,0,1.724,3.24,.208,2.94,.208),t.box(o,Z,0,2.85,3.24,.241,.112,.241),t.box(e,6506297,0,3,3.24*It(ue),2*3.24*fe(ue),.262,.19),!s&&!p){for(let u of[-1.08,1.08])t.box(e,Z,u,.453,4.38,.117,.402,.354);for(let u of[4.24,4.4,4.56])t.box(e,9726791,0,.68,u,2.61,.071,.139)}}function Nr(t,e,o,s,p){let c=Tt(-21,-9,$/2),u=Tt(-21,-9,$/4);t.box(c,4207928,.65,-.48,6.02,6.1,1.72,.41);for(let i=0;i<4;i++){let f=i%2?10:8,h=-2.4;for(let v=1;v<=f;v++){let y=v===f?3.7:-2.4+6.1*(v+.37*(p()-.5))/f,b=De[Math.floor(p()*De.length)];t.box(c,b,(h+y)/2,.28-.198*i,6.22,y-h-.014,.186,.17+.08*p()),h=y}}for(let i=0;i<7;i++)t.box(c,9468007,-1.93+.87*i,.426,6.09,.862,.116,.64);for(let i=0;i<=4;i++){let f=.255-.147*i,h=6.05+.36*i;t.box(u,5719625,0,(f-1.08)/2,h,1.94,f+.92,.36),t.box(u,10192238,0,f-.04,h,2.02,.08,.392),s||e.box(u,13215865,0,f+.002,h+.123,1.92,.006,.037)}let a=(i,f,h)=>u(i,f-(h-6.05)*.147/.36,h);for(let i of[-.86,.86]){for(let f of[6.05,7.49])e.box(a,Z,i,.42,f,.061,.92,.061),e.box(a,7363404,i,.029,f,.127,.065,.127);e.box(a,5653821,i,.87,6.77,.078,.072,1.79),e.box(a,ke,i,.91,6.77,.067,.018,1.79),e.box(a,Z,i,.47,6.77,.042,.041,1.44)}let n=Tt(-13.94,-11.84,$/2);o.box(n,te,0,.52,0,.16,1.65,.148),o.box(n,Z,0,.13,0,.204,.38,.195),o.box(n,12227942,0,1.092,.107,.94,.454,.086),o.box(n,4928815,0,1.092,.152,.902,.416,.019);let r=(i,f)=>n(i,f,.164),l=16768665;for(let i=0;i<10;i++){let f=h=>n(.19+.111*It(h),1.105+.111*fe(h),.1625);o.face(15835720,n(.19,1.105,.1625),f(i*$/10),f((i+1)*$/10))}if(o.face(l,r(-.02,.996),r(.28,.996),r(.124,1.138)),o.face(13076827,r(.23,.996),r(.385,.996),r(.286,1.076)),o.face(l,r(-.39,1.1),r(-.245,.988),r(-.245,1.213)),o.box(n,l,-.152,1.1,.164,.19,.055,.006),!s)for(let i of[-.414,.414])o.box(n,ke,i,1.097,.165,.02,.02,.014)}function Hr(t,e,o,s,p){let c=p?4:6,u=p?8:14,a=.21,n=Math.round(u*.58),r=(l,i,f=1)=>e(s*fe(l),o+f*s*It(l)*fe(i),f*s*It(l)*It(i));for(let l=0;l<u;l++){let i=$*l/u,f=$*(l+1)/u,h=(b,T,d,g=1,C=g)=>{let x=r(T,i,g),m=r(d,i,C),S=r(d,f,C),M=r(T,f,g);T===-$/2?t.face(b,x,m,S):d===$/2?t.face(b,x,m,M):t.face(b,x,m,S,M)};for(let b of[-1,1])for(let T=0;T<c;T++){let d=x=>x===c?$/2:a+($/2-a)*x/c,g=b*d(T),C=b*d(T+1);h((T+l)%5?15657696:14605526,Math.min(g,C),Math.max(g,C))}let v=l<n,y=v?.9:1.046;h(v?2436925:13290440,-a,a,y);for(let b of[-1,1]){let T=b*a,d=b*(a+.058);h(7633282,T,T,b>0?y:1.072,b>0?1.072:y),h(15921126,Math.min(T,d),Math.max(T,d),1.072),h(9212570,d,d,b>0?1.072:1,b>0?1:1.072)}l===n&&t.face(10067874,r(-a,i,.9),r(a,i,.9),r(a,i,y),r(-a,i,y))}}function Or(t,e){let o=[[-203,126,7.8,.1,2.54],[-218,105,5.4,1.4,1.63],[-213,83,5.25,-.2,2.12],[-227,69,4.4,-2.2,.93],[-237,139,3.9,-4.5,2.72]],s=e?16:24,p=Dr/s,c=$o(p/2),u=It(p/2);for(let[a,n,r,l,i]of o){let f=l+1.43*r,h=u*r,v=l-1;for(let b=0;b<8;b++){let T=Tt(a,n,b*$/4);de(t,T,ht,[[-42,1.61*r],[v,1.12*r,6903116],[l,1.092*r,9338995],[l+.105,1.092*r,5459536],[l+.105,.82*r,13023920]])}for(let b=0;b<s;b++){let T=Tt(a,n,i+b*p);de(t,T,c,[[l,h],[l+r*.26,h,10656918],[f-1.04,h,13881028],[f-.68,h,b%3===1?4739426:12565173],[f-.68,h*1.05,3752011],[f-.49,h*1.05,9408145],[f-.49,h*1.015,3422533],[f+.07,h*1.015,4278359],[f+.07,h*1.07,6053994],[f+.19,h*1.07,13552837],[f+.19,.84*h,7567748]]),!e&&b%4===1&&t.box(T,7632762,0,f-1.62,h,.082*r,.99,.056*r)}Hr(t,Tt(a,n,i),f+.19,r,e);let y=Tt(a,n,i-.94);if(t.box(y,11446691,0,l+.636*r,r,.396*r,1.27*r,.31*r),!e)for(let b=0;b<3;b++)t.box(y,5725284,0,l+(.91+.072*b)*r,1.157*r,.295*r,.039*r,.017*r);t.box(y,7564909,0,l+1.28*r,r,.41*r,.071*r,.342*r)}}function Jo({root:t,stone:e,low:o}){let s=Pt("shelter"),p=Pt("masonry",!0),c=Pt("frame"),u=Pt("windows"),a=Pt("retaining-steps",!0),n=Pt("rails"),r=Pt("trail-marker"),l=Pt("domes"),i=3055,f=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296;for(let b=0;b<8;b++){let T=b*$/4,d=Tt(-21,-9,T),g=b===1;Er(s,p,d,g,o,f),Pr(c,u,d,g,o),Ur(c,d,Tt(-21,-9,T+ue),g,o)}for(let b=0;b<8;b++)Ir(s,c,Tt(-21,-9,b*$/4),o,f);Nr(a,n,r,o,f),Or(l,o);let h=b=>new ae({vertexColors:!0,...b});s.mount(t,"Puʻuʻulaʻula · 정상 대피소",h({roughness:.79}));let v=e(16777215,1.27);p.mount(t,"현무암 조적 외벽",v,!0),a.mount(t,"현무암 축대와 계단",v,!0),n.mount(t,"대피소 · 계단 난간",h({roughness:.46,metalness:.38}),!0),r.mount(t,"정상 탐방로 표지",h({roughness:.77}),!0),c.mount(t,"대피소 · 골조와 이음매",h({roughness:.62}),!0);let y=h({metalness:.73,roughness:.115,transparent:!0,opacity:.44,depthWrite:!1,envMapIntensity:1.45});y.onBeforeCompile=b=>{b.fragmentShader=b.fragmentShader.replace("#include <opaque_fragment>",`
      float grazing=1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.);
      diffuseColor.a+=.47*grazing*grazing;
      #include <opaque_fragment>`)},u.mount(t,"정상 전망창",y,!0,!1),l.mount(t,"Haleakalā Observatory",h({roughness:.59}),!1,!1)}var{sin:lt,cos:qt,exp:qr,floor:Yo,min:tr,max:lo,abs:St,imul:io,PI:Vr}=Math,Pe=(t,e,o)=>t+(e-t)*o,_t=t=>lo(0,tr(1,t)),po=t=>t*t*(3-2*t),I=(t,e,o)=>po(_t((o-t)/(e-t))),j=t=>qr(-t*t);function Ee(t,e){let o=io(t,1597334677)^io(e,3812015801);return o=io(o^o>>>16,2246822519),(o^o>>>13)/2147483648}function Ft(t,e){let o=Yo(t),s=Yo(e),p=po(t-o),c=po(e-s);return Pe(Pe(Ee(o,s),Ee(o+1,s),p),Pe(Ee(o,s+1),Ee(o+1,s+1),p),c)}var Wr=[[649,-250,138,110,-154,71,.403,12146231,4.84,.16,.34,.57],[820,-177,132,101,-175,54,.32,8800566,4.08,.73,.24,.43],[1072,-295,205,162,-166,89,.39,12214850,5.29,.38,.29,.51],[998,18,183,152,-172,74,.36,10505010,4.97,.26,.38,.62],[1326,-563,116,91,-205,58,.3,8210754,4.42,.82,.18,.39],[1536,-246,143,112,-210,65,.38,10315598,5.19,.61,.34,.46],[1718,-290,155,114,-213,64,.47,11817782,3.28,.47,.27,.37],[1828,24,165,101,-210,60,.26,8671300,5.06,.68,.15,.47],[735,-427,76,57,-187,37,.31,7357770,3.82,.91,.32,.32],[966,-494,99,66,-199,45,.42,10837318,5.66,.53,.41,.48],[806,-30,68,48,-187,33,.29,7356471,4.69,.09,.13,.59],[1235,-92,91,79,-216,51,.34,9261110,3.39,.45,.26,.54],[1386,124,104,67,-227,56,.46,11367505,4.61,.76,.45,.36],[1928,-536,112,71,-224,49,.28,6832451,5.43,.31,.23,.53]],jr=[[192,27,40],[144,22,32],[176,24,37],[160,24,35],[104,18,26],[80,15,22]],zr=[[128,17,26],[96,14,21],[112,16,23],[104,15,23],[68,12,16],[52,10,14]];function er(t,e,o){let s=new N,p=new N(3485240),c=new N(2170150),u=new N(15047260),a=new N(11963508),n=new N(8609106),r=new N(10696482),l=new N(5325907);Wr.forEach(([i,f,h,v,y,b,T,d,g,C,x,m],S)=>{let[M,A,_]=(t.low?zr:jr)[S<4?S:S<8?4:5],R=new N(d),F=S*37+13,w=F*.63,B=.32+.24*C+.12*lt(w),D=S%2?-1:1,k=g+D*(.86+.44*qt(w)),q=g-D*(1.53+.61*qt(w)),V=.12+.105*C,z=.018+.096*C*C,st=m+.093*(1-C),E=I(80,148,M),bt=Array.from({length:M},(pt,K)=>{let P=2*Vr*K/M,ct=lt(P),W=-qt(P),U=qt(P-g),J=Ft(2.8*ct+F,2.8*W),Mt=Ft(8*ct,8*W+F),ut=2*lt((P-g)*.5)/B,ft=j(ut*ut)*(.89+.11*Mt),At=j((St(ut)-1.12)*4.1),me=Math.atan2(lt(P-q),qt(P-q)),ge=_t(1-St(me)/V),be=T*(1+.12*lt(2*P+w)+.083*J+.046*Mt+.11*ft-.055*U+.093*ge),L=1+.126*qt(3*P-w)+.086*J+.044*lt(5*P+F)+.13*U,Y=-.078*U-x*ft+.069*J+.037*Mt+.043*At+.036*lt(4*P+w)+.016*Ft(19*ct+F,19*W),Gt=I(-.43,1.37,W-ct+.39*J),vt=.071*J+.034*lt(3*P-w);return{a:P,u:ct,v:W,lip:be,base:L,rim:Y,breachCut:ft,crag:Mt,spur:J,offset:me,lee:Gt,dip:vt}}),Wt=Array.from({length:A+_+1},(pt,K)=>{let P=K<A?(K-A)/A:(K-A)/_;return P<0?P*(.43-.57*P):P*(.46+.89*P)});e.rings(M,A+_,(pt,K)=>{let{a:P,u:ct,v:W,lip:U,base:J,rim:Mt,breachCut:ut,crag:ft,spur:At,offset:me,lee:ge,dip:be}=bt[pt],L=Wt[K],Y=lo(0,L),Gt=tr(1,1+L),vt=I(.06,.86,Gt),ho=L<0?U*Gt:Pe(U,J,Y),Ue=i+h*ct*ho,Ne=f+v*W*ho,mo=Ft(.16*Ue,.16*Ne),Ut=Ft(.046*Ue,.046*Ne),jt=Ft(ct*4+F+L*1.4,W*4-L*2.3),He=P+.067*jt+.082*Y*At,Oe=lt(He),qe=qt(He),ve=Ft(7.3*Oe+F+L*.76,7.3*qe-L*.45),oe=Ft(15*Oe-L*.68,15*qe+F+L*.91),ye=E?E*Ft(29*Oe+L,29*qe+F+L*1.3):0,Ve=j((ve+.22*oe)*4.6),We=j((oe+.17*ye)*5.4),Ce=.56*ve+.31*oe+.13*ye,Te=I(-.03,.28,L)*(1-I(.79,1.21,L)),go=me-D*Y*(.24+.14*jt),bo=St(go)/(V+Y*(.057+.09*Y)),pr=_t(1-bo)*I(-.39,-.03,L)*(1-I(.05,.87,L)),xr=_t(1-St(go+D*(.47-.89*Y))/(.64*V))*I(.01,.28,L)*(1-I(.39,.55,L)),Rt=lo(pr,.41*xr),vo=_t(1-bo*.53)*I(.46,.83,L)*(1-I(.86,1.14,L)),re=2*lt((He-g-D*.14*Y)*.5)/(B*(.5+.84*Y)),ur=j((Y-.56)*5)*j(re*3.8),Se=j(re*re)*(1-ur)*I(-.1,.32,L)*(1-I(.84,1.28,L)),je=j((St(re)-1.02)*5)*Te,yo=j((St(re)-.52)*6)*Te,fr=k+D*(.27*Y+.09*lt(6*Y))+.043*jt,Co=St(2*lt((P-fr)*.5)),ze=Co/(.067+.135*Y+.024*Ut),To=I(-.18,.19,L)*(1-I(.86,1.31,L)),Ke=j(ze*ze)*To,So=j((ze-1.12)*4)*To,Xe=j(Co/.072)*I(-.33,-.04,L)*(1-I(.03,.42,L)),Me=L+.044*jt+.022*oe+.017*ft,Qe=(1-ut)*(1-Rt),Mo=j((Me+.19)/.051)*(.66+.34*ve)*Qe,dr=j((Me+.11)/.035)*(1-.65*ut),Ae=0,Ze=0;if(L<0){let Fe=Me+be+.047*Ut;Ae=j((Fe+.43)/(.095+.032*At))*vt*Qe,Ze=j((Fe+.31)/.047)*(.67-.33*ft)*Qe}else{let Fe=_t(.81*Ve+.49*We+1.7*Rt+.61*je-.29*ge);Ae=j((Me-.36+be+.15*Rt)/.107)*Fe*(1-Se)}let hr=1-I(.04,.76,L),mr=L*L/(St(L)+z),gr=1-Gt*Gt*(C+(1-C)*Gt),br=L<0?st*gr*St(L)/(St(L)+z):mr*(1.18+z-.18*Y),$e=ge*Te*(1-Rt)*(1-Ke),Je=(.58+.76*C)*Te*(1-.56*Se)*(1-.38*$e),Ao=vt*hr,vr=Mt*Ao-br+.034*Mo-.063*Xe+Je*(.075*Ce-.048*Ve-.024*We)+Ao*(.022*Ce+.008*ye)+.032*je+.019*yo+Se*(.101*I(.09,.68,L)-.029+.013*oe)+.031*So-Ke*(.039-.029*Ut)-(.128+.071*C)*Rt+.034*vo+.023*Ae-.018*Ze,yr=y+b*vr+(.71*Ut+.36*mo)*(.41+.59*vt)-66*I(.97,1.35,L),we=j(L/(.157+.042*ft+.025*C))*(1-.74*ut)*(1-.82*Xe)*(1-.91*Rt),wo=(1-I(.09,.99,Gt))*(1-.58*ut*vt)*(1-.73*Rt),Ye=I(-.67,.85,At+.56*ve+.26*Ut),Cr=I(-.22,.77,lt(2*P+w+.55*jt)+.52*Ce+.3*Ut);s.copy(R).lerp(n,.38*C+.22*I(.35,1,L)),s.lerp(l,.45*C*vt*(1-Ye)+.22*$e),s.lerp(u,.24*Ye*vt+.33*we+.21*dr+.38*Ze),s.lerp(r,.69*Mo+.24*we*Ye),s.lerp(p,_t(.47*vt*Cr*(1-.66*we)+.78*Ae+.63*Rt)),s.lerp(a,_t(Se*(.43+.12*jt+.17*C)+.12*yo+.39*vo+.18*$e)),s.lerp(p,.72*Ke+.19*So+.06*je),s.lerp(c,_t(.86*wo+.54*Xe+.37*Je*Ve+.22*Je*We)),s.multiplyScalar(.96+.14*Ut+.095*mo+vt*(.22*Ce+.072*ye)),e.point(Ue,yr,Ne,s),o.push(we,wo)})})}var{hypot:uo}=Math,{sin:mt,cos:fo,abs:nt,floor:Vt,max:Q,min:Ie,atan2:Kr,exp:Xr,PI:nr}=Math,yn=nr*2,he=nr/180,at=(t,e,o)=>t+(e-t)*o,G=(t,e,o)=>ne.smoothstep(o,t,e),xo=t=>Xr(-t*t),ee=(t,e,o)=>Q(t,e)+.25*o*Q(0,1-nt(e-t)/o)**2,gt=t=>new N(t);function Bt(t,e){let o=Math.imul(t,198491317)^Math.imul(e,6542989);return o=Math.imul(o^o>>>16,73244475),((o^o>>>16)>>>0)/2147483648-1}function O(t,e){let o=Vt(t),s=Vt(e),p=G(0,1,t-o),c=G(0,1,e-s);return at(at(Bt(o,s),Bt(o+1,s),p),at(Bt(o,s+1),Bt(o+1,s+1),p),c)}var Qr=[0,-5,17,-4.5,32,-3.6,40,-4.2,45,-5.1,51,-7.8,55,-7.2,60,-5.4,64,-4.5,70,-2.45,75,-3.3,80,-5.7,87,-5.9,92,-6.2,97,-3.95,102,-6,106,-5.3,109,-4.5,110,-3.6,112,-3.5,113,-2.55,114,-1.02,117,-1.01,120,-.93,122,-.35,126,-.56,130,-.52,134,-1.7,140,-4.8,145,-7,161,-8,180,-6,202,-4.1,219,-5,234,-2,248,-.45,256,-1.3,263,-5.8,287,-7,310,-6.7,341,-6,360,-5];function or(t,e){let o=2;for(;o<e.length-2&&t>e[o];)o+=2;return at(e[o-1],e[o+1],(t-e[o-2])/(e[o]-e[o-2]))}function ar(t){let e=or(t,[0,1090,24,580,34,243,42,580,51,1980,70,2250,85,2660,92,2490,99,1500,106,1090,110,854,114,502,121,292,133,238,149,435,178,572,201,850,231,345,244,217,265,404,282,710,360,1090]),o=t*he,s=G(98,112,t)*(1-G(138,155,t)),p=e*(1+at(.046*mt(27*o)+.024*fo(63*o+1)+.013*mt(109*o),.073*O(t*.19,31)+.021*O(t*.52,7),s)),c=1.65+p*Math.tan(he*(or(t,Qr)+.11*mt(53*o)+.058*mt(161*o)));return{a:t,dx:mt(o),dz:-fo(o),distance:p,height:c}}var rr=(t,e)=>-.012*t+.002*e;function sr(t,e){let{a:o,dx:s,dz:p,distance:c,height:u}=e,a=s*t,n=p*t,r=Q(a-5.15,-a-14,nt(n)-15.8);if(r<=0)return rr(a,n);let l=O(a*.24,n*.24)+.39*O(a*.73,n*.73),i=O(a*.034,n*.034)+.32*O(a*.097,n*.097),f=O(a*.007,n*.007),h=.22+.24*G(.12,.75,s)+.075*fo(5*o*he+.9),v=rr(a,n)+G(0,3,r)*(.17*l+.24*i)-Q(0,r-1.2)*h*(1-.18*i-.15*f)*(1-xo((a+20)/10)*xo((n+9)/10));if(t<24)return v;let y=xo((o-51)/9)*G(820,2010,t),b=-223-40*G(590,1370,a)-17*mt(n*.004+.78*mt(.006*a))-85*y-175*G(1740,2950,t),T=ee(b+6*f+1.8*i,v,78),d=nt(c-t),g=(1-nt(O(a*.011+f*.48,n*.011)))*.27+.064*i,C=u-d*(t>c?.34:.48+g)+Ie(1,d/120)*f*19,x=ee(T,C,41),m=-59-.122*t-.62*nt(n-.28*a-21*mt(a*.009)-11*f)+4*i,S=ee(x,m,26),M=-3.85-Q(0,Math.hypot(a+218,.48*(n-105))-19)*.91+i*1.75;return at(v,ee(S,M,14),G(24,112,t))-640*G(2710,3470,t)}function cr(){let t=[],e=[],o=[],s=[];function p(a,n,r,l){let i=t.length/3;return t.push(a,n,r),e.push(l.r,l.g,l.b),o.push(a,r),i}function c(a,n,r){let l=t.length/3;r(0,0);for(let i=1;i<=n;i++){let f=t.length/3;for(let h=0;h<a;h++){r(h,i);let v=f+h,y=f+(h+1)%a;i===1?s.push(l,y,v):s.push(v-a,y-a,v,y-a,y,v)}}}function u(a,n,r,l=!1){let i=new zt;i.setAttribute("position",new xt(t,3)),i.setAttribute("color",new xt(e,3)),i.setAttribute("uv",new xt(o,2)),i.setIndex(s),i.computeVertexNormals(),i.computeBoundingSphere();let f=new Lt(i,r);return f.name=n,f.castShadow=l,f.receiveShadow=!0,a.add(f),f}return{point:p,rings:c,mesh:u,faces:s}}function ir(t,e,o){if(e>-130||t<0||t>665)return o;let s=t-it(e);if(s<0||s>465)return o;let p=ie(it(e),e)-.42*Q(0,s-7)+Ie(1,s/85)*(8*O(t*.031,e*.029)+3*O(t*.15,e*.082));return at(o,-ee(-p,-o,10),G(130,245,-e)*G(0,9,s)*(1-G(286,465,s)))}var Zr=[[106,1.65,2.1,245],[114.8,.92,-1.7,194],[119.5,1.52,2.4,141],[126,.77,-1.1,102],[131.4,1.32,2.55,128],[139,2.2,-2,158]];function $r(t,e,o,s,p,c,u,a){let n=t.distance-e;if(n<0||n>270||e<86)return o;let r=O(t.a*.71,e*.061),l=O(t.a*.32,e*.023),i=0,f=0,h=0;for(let[g,C,x,m]of Zr){if(nt(t.a-g)>8||n>m)continue;let S=n/m,M=G(.32,.91,S),A=1-G(.78,1,S),_=t.a-g-x*S+.47*l+.16*r,R=C*(.74+1.18*M+.26*r+.21*l),F=nt(_)/R,w=nt(_+x*(1.42-3.1*S))/(C*.66),B=Q(0,1-F,.72*(1-w)*(1-G(.34,.51,S)));i=Q(i,B*A*(1-.86*M)),f=Q(f,A*(.31+.69*M)*Q(B,1-F/(1+1.24*M))),h=Q(h,A*(1-G(.04,.79,nt(F-1.06)))*G(.06,.29,S))}let v=G(-.24,.57,l+.44*r)*(1-G(12,49,n+12*r))*(1-i),y=G(0,10,n)*G(86,123,e)*G(99,105,t.a)*(1-G(143,150,t.a));o+=y*(3.4*v-10*i+3.7*f+1.6*h),s.lerp(Jr,.76*v+.42*h*(1-v)).lerp(Yr,Ie(.88,f*(1.27+.31*r))).multiplyScalar(1-.34*i+.11*r);let b=u*1787+a,T=.5+.5*Bt(b,17),d=v>.29&&n>1;if(T<(d?.79*v:.52*h+.28*f)*(c?.86:1)){let g=.5+.5*Bt(b,19),C=Bt(b,21),x=d?1.6+3.7*g:.32+(c?2.2:1.86)*g*g*(1-.5*f),m=x*(.69+.28*C),S=x*(d?1.8+.53*r:1.14+.31*C);p.push([t.dx*e,o-m*(.34+.31*Bt(b,29)),t.dz*e,S,m,x*.83,C<-.28?4207930:C>.41?9326646:6372918,-t.a*he+.58*r+(d?.17:1.3)*Bt(b,31)])}return o}var Jr=gt(4601144),Yr=gt(13937284);function tn(t,e){let{low:o,root:s}=t,p=cr(),c=[],u=[0],a=(T,d,g)=>{let C=o?g:Math.round(g*1.58);for(let x=0;x<C;x++)c.push(ar(at(T,d,x/C)))};a(0,38,49),a(38,51,24),a(51,70,18),a(70,95,25),a(95,110,21),a(110,114,8),a(114,122,18),a(122,135,28),a(135,160,24),a(160,210,55),a(210,360,53);let n=(T,d)=>{let g=u.at(-1),C=o?d:Math.round(1.45*d);for(let x=1;x<=C;x++)u.push(at(g,T,x/C))};n(21,21),n(68,14),n(328,47),n(560,23),n(1300,27),n(2300,21),n(3470,9);for(let T of c){let d=u.findIndex(C=>C>=T.distance),g=T.distance-u[d-1]<u[d]-T.distance?d-1:d;T.shift=T.distance-u[g],T.at=g}let r=gt(10177586),l=gt(11634023),i=gt(4209475),f=gt(9004630),h=new N,v=[];p.rings(c.length,u.length-1,(T,d)=>{let g=c[T],C=u[d]+g.shift*Q(0,1-nt(d-g.at)/3),x=C*g.dx,m=C*g.dz,S=Q(0,x-Et(m),wt(m)-x,Ht-m,m-Ot),M=ir(x,m,sr(C,g))-76*(1-G(16,41,S)),A=O(x*.009,m*.008),_=O(x*.045,m*.045),R=O(x*.31,m*.31),F=nt(m+148+mt(x*.007)*107+A*87+_*15),w=G(14,145,C),B=G(110,220,-M);h.copy(r).lerp(l,G(-.78,.87,A+.44*_)),h.lerp(i,.81*B*(1-G(40,106,F))),h.lerp(i,.63*G(.27,.93,_+.32*A)*w+.13*B),h.lerp(f,(1-w)*(.78+.18*R)).multiplyScalar(.91+.1*R+.11*_);let D=g.a>99&&g.a<150&&S>76;p.point(x,D?$r(g,C,M,h,v,o,T,d):M,m,h)});let y=new Array(2*(1+c.length*(u.length-1))).fill(0);er(t,p,y),p.mesh(s,"Keoneheʻeheʻe · 화산재 골짜기와 푸우 군",e).geometry.setAttribute("vent",new xt(y,2)),t.rock(v)}function en(t,e,o,s){let p=(Kr(t,-e)/he+360)%360,c=uo(t,e),u=ir(t,e,sr(c,ar(p))),a=Q(0,s-7),n=G(6,26,s),r=o-a*(.36+.16*O(t*.086,e*.08)),l=nt(O(t*.028+O(t*.012,e*.014),e*.037)),i=ee(r,u+3.2*l,9);return at(o,i,n)-G(43,75,s)*Q(46,i-u+35)}function on({low:t,root:e},o){let s=gt(0),p=gt(9786166),c=gt(4209474),u=gt(13077607),a=gt(10322804),n=t?86:126,r=t?7:10,l=t?9:13,i=1+n+2*(r+l),f=[],h=[-516,-438,-393,-348,-303,-258,-213,-168,-123,-78,-33,14,59,104,149,194,226,306];for(let v=1;v<h.length;v++){let y=cr(),b=[],T=h[v-1],d=h[v],g=v===1||v===h.length-1?28:Math.ceil((d-T)/(t?.46:.34));for(let x=0;x<=g;x++){let m=at(T,d,x/g),S=qo(m),M=S.west,A=S.east;for(let _=0;_<i;_++){let R=_-r-l,F=Q(-R,R-n,0),w=F<=r?8*F/r:8+68*((F-r)/l)**1.47,B=R<0?M-w:R>n?A+w:R<n/2?at(M,S.c,2*R/n):at(S.c,A,2*R/n-1),D=ie(B,m,S),k=Q(w,Ht-m,m-Ot),q=k>6?en(B,m,D,k):D,V=O(B*.091,m*.083),z=O(B*.41,m*.29),st=Zt(B,m,S)*(1-G(0,13,k));s.copy(p).lerp(c,G(-.88,.67,V+.22*z+.17*mt(m*.083))).lerp(u,.31*G(-.54,.51,z)).lerp(a,st*.77).multiplyScalar(.91+.14*z+.12*V);let E=G(-.59,.72,.56*mt(1.7*q+.07*m+.74*V)+V+.38*z),bt=G(3,14,nt(B-S.c))*(1-st);s.lerp(B<S.c?c:p,bt*(.19+.33*E));let Wt=q;if(w>0){let K=G(0,16,w),P=m+.24*w+1.34*V,ct=nt(O(P*.14,2.3+.021*w)+.1*z),W=(1-G(.014,.13+.36*K,ct))*G(0,2,w)*(1-G(18,43,w));Wt+=W*(K*.95-.41)*G(5,10,w),s.lerp(u,W*(.23+.58*K)).multiplyScalar(1-.27*W*(1-K))}let pt=y.point(B,Wt,m,s);b.push(-1,st),_&&x&&y.faces.push(pt-i-1,pt-1,pt-i,pt-i,pt-1,pt)}}let C=y.mesh(e,"Maui · Red Hill "+v,o,!0);C.geometry.setAttribute("vent",new xt(b,2)),C.userData.noHorizon=!0,f.push({a:T,b:d,m:g,xyz:C.geometry.attributes.position.array})}return(v,y)=>{let{a:b,b:T,m:d,xyz:g}=f[h.findIndex(D=>D>y)-1],C=(y-b)*d/(T-b),x=Ie(d-1,Vt(C)),m=C-x,S=i*3,M=x*S,A=v>g[M+3*(r+l+n/2)],_=M+3*(A?i-1-r-l:r+l),R=at(g[_],g[_+S],m),F=(v-R)*(A?1:-1)*r/8;if(F<0||F>=r)return ie(v,y);let w=_+3*(A?Vt(F):-1-Vt(F))+1,B=A?F-Vt(F):1-(F-Vt(F));return B+m<=1?g[w]*(1-B-m)+g[w+3]*B+g[w+S]*m:g[w+S+3]*(B+m-1)+g[w+3]*(1-m)+g[w+S]*(1-B)}}function rn(){let t,e="화산길 산책";function o(s,p){s.clear(),t?.remove(),t=document.createElement("dialog"),t.id="haleakalaTrail",t.setAttribute("aria-label","할레아칼라 · 붉은 화산길"),t.style.cssText="background:#211e29;color:#fff5de;border:1px solid #d6c7a8;border-radius:18px;width:min(355px,90vw);max-height:83dvh;padding:18px;box-sizing:border-box;overflow:auto;margin:auto",t.innerHTML='<strong style="font-size:18px">할레아칼라 · 구름 위 화산길</strong><p style="font-size:13px;color:#eed6be;line-height:1.55">능선과 샛길은 고개와 용암 어깨에서 다시 만나요.<br>목적지를 누르면 걷고, 직접 움직이면 안내가 끝나요.</p>';function c(u,a,n){let r=document.createElement("button"),l=a?{...le[u],via:"bypass"}:le[u];if(r.style.cssText="color:inherit;background:#ffffff0c;border:1px solid #ffffff24;display:flex;align-items:center;justify-content:space-between;width:100%;border-radius:10px;gap:8px;min-height:44px;white-space:normal;word-break:keep-all;line-height:1.35;font-size:14px;padding:7px 12px;margin-top:5px",l){a?r.dataset.loop=a:r.dataset.stop=u,r.textContent=n||l.title;let i=document.createElement("span");i.style.cssText="flex:none;color:#ffbe90;font-variant-numeric:tabular-nums";let f=ao(p,l).reduce((h,v,y,b)=>h+uo(v.x-(b[y-1]||p).x,v.z-(b[y-1]||p).z),0);i.textContent=f<.15?"현재 위치":`${Math.round(f)} m`,r.append(i)}else r.textContent="닫기";r.onclick=()=>{t.close(),l&&s.walk(l)},t.append(r)}c(3),c(5),c(p.z>110?3:5,"bypass",p.z>110?"분화구 길로 정상까지":"분화구 길로 용암 어깨까지"),c(0),c(p.z<-213?3:0,"basalt",p.z<-213?"현무암 길로 정상까지":"현무암 길로 북쪽 고개까지");for(let[u,a]of[["붉은 언덕 정상",[9,2,8]],["남쪽 · 분화구 길",[4,16,17,10,18,19]],["북쪽 · 현무암 길",[11,7,15,14,1,13,6,12]]]){let n=document.createElement("h3");n.style.cssText="font-size:14px;color:#ffbe90;margin:16px 0 4px",n.textContent=u,t.append(n);for(let r of a)c(r)}c(-1),document.body.append(t),t.showModal()}return{label:e,route:ao,open:o,outlook:s=>le.find((p,c)=>c!==3&&uo(s.x-p.x,s.z-p.z)<1.3),dispose(){t?.remove()}}}function lr(t){let e=No(t);tn(t,e);let o=on(t,e);Jo(t);let s=Uo(t),p=Zo(t,{height:o,centre:it,west:wt,east:Et,north:Ht,south:Ot}),c=rn(),u=t.scene.children.find(l=>l.isDirectionalLight&&l.castShadow),a=u?.target.position.clone(),n=new Xt;function r(l,i,f){u&&(n.set(l,i,f).sub(u.target.position),n.lengthSq()!==0&&(u.target.position.add(n),u.position.add(n),t.renderer.shadowMap.needsUpdate=!0))}return{height:ie,nav:jo,trail:c,offset:-5.2,photo:le[2],tick(l){let{x:i,y:f,z:h}=t.camera.position;r(Math.round(i/10)*10,Math.round(f/10)*10,Math.round(h/10)*10),p?.(l),s.tick(l)},dispose(){a&&r(a.x,a.y,a.z),s.dispose?.(),c.dispose()}}}worldResult=lr(worldContext);worldResult.schedule={dawn:1798821452791,rise:1798822892791,contact:1798822892791,full:1798823067393,end:1798823493741};
return worldResult}
