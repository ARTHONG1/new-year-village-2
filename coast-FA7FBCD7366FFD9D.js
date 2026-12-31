/*haleakala*/export function build(worldContext){let worldResult;
var zt=q("BufferGeometry");var H=q("Color");var Fo=q("Data3DTexture");var _o=q("DataTexture");var Bo=q("DoubleSide");var mt=q("Float32BufferAttribute");var Go=q("InstancedBufferAttribute"),Ro=q("InstancedBufferGeometry");var _e=q("LinearFilter");var Lo=q("LinearMipmapLinearFilter");var ne=q("MathUtils");var kt=q("Mesh"),Do=q("MeshBasicMaterial");var ae=q("MeshStandardMaterial");var ko=q("RedFormat");var Be=q("RepeatWrapping");var Eo=q("ShaderMaterial");var Po=q("SphereGeometry");var Kt=q("Uniform");var Xt=q("Vector3"),Io=q("Vector4");function q(t){return worldContext.T[t]}var Tr=`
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
  }`,oo=new WeakMap;function ro({root:t,light:e,low:o}){if(!oo.has(t)){let c=o?5:8,p=()=>new Kt(Array.from({length:c},()=>new Io));oo.set(t,{count:c,centers:p(),axes:p(),rays:p(),uniforms:{vapor:new Kt(null),time:e.clock,opening:new Kt(1.52),sun:new Kt(e.sun)}})}return oo.get(t)}var no=`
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
  ${no}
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
  }`;function Uo(t){let{root:e,light:o,low:c,random:p}=t,s=ro(t),u=32,a=new Uint8Array(u**3);for(let h=0;h<a.length;h++)a[h]=p()*256;let n=new Fo(a,u,u,u);n.format=ko,n.minFilter=n.magFilter=_e,n.wrapS=n.wrapT=n.wrapR=Be,n.needsUpdate=!0;let r=[];function l(h,m,T,x,g,C,M=1/0){let w=h*Math.PI/180,G=Math.sin(w),L=-Math.cos(w),A=[m*G,T,m*L,x,g,C];r.push(A),M<s.count&&(s.centers.value[M].set(A[0],T,A[2],1/g),s.axes.value[M].set(G/x,L/x,-L/C,G/C))}for(let h=0;h<20;h++)l(18*h+6,3830+135*Math.cos(h*2.7),-168+38*Math.sin(h*3.7),307+108*p(),138+45*p(),834+104*p());l(63,2910,-124,288,111,561,5),l(84,2850,-113,297,137,704,0),l(99,2990,-93,282,145,548,1),l(109,2790,-51,231,134,381,2),l(122,2880,-53,268,119,470,3),l(137,2660,-121,274,108,532),l(90,2360,-166,187,86,512),l(102,2200,-123,198,91,380),l(110,1940,-88,154,62,187),l(48,2540,-136,336,159,589,6),l(53,1930,-184,245,137,393,4),l(58,1550,-194,186,104,243),l(49,1270,-197,213,92,249,7),l(53,984,-199,174,76,155),l(48,771,-188,136,53,145),r.sort((h,m)=>m[0]**2+m[2]**2-h[0]**2-h[2]**2);let i=new Po(1,c?10:14,c?7:10),f=new Ro().copy(i);i.dispose();for(let[h,m]of[["bank",0],["extent",3]]){let T=new Float32Array(r.flatMap(x=>x.slice(m,m+3)));f.setAttribute(h,new Go(T,3))}f.instanceCount=r.length;let d=c?8:12;s.uniforms.vapor.value=n;let b={...s.uniforms,sunlight:o.solarRGB,budget:new Kt(d)},y=new Eo({uniforms:b,defines:{MAX_STEPS:d},vertexShader:Tr,fragmentShader:Sr,transparent:!0,depthTest:!0,depthWrite:!1}),v=new kt(f,y);v.name="Koʻolau · 무역풍 운해",v.userData.noHorizon=!0,v.frustumCulled=!1,v.renderOrder=-4,e.add(v);function S(h){b.sun.value=h;for(let m=0;m<s.count;m++){let T=s.axes.value[m],x=s.rays.value[m];x.set(T.x*h.x+T.y*h.z,s.centers.value[m].w*h.y,T.z*h.x+T.w*h.z,0),x.w=1/Math.max(x.lengthSq(),1e-12)}}return S(o.sun),{tick({sun:h,quality:m=1}){S(h),b.opening.value=.82+.7*ne.smoothstep(h.y,-.084,-.018),b.budget.value=d*ne.clamp(m,.7,1)}}}var Mr=`
  varying vec2 vHalaFace;
  varying vec3 vHalaRock;
  varying vec2 vHalaVent;
  ${no}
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
`,wr=`
  #include <normal_fragment_maps>
  float halaCavity = 1.;
  {
    vec2 p = vHalaRock.xz;
    // Use the same unrolled metres as the basalt normal/ORM maps. Keep
    // continental flow, ash elevations and the old trail in world space.
    vec2 face = vHalaFace;
    vec3 axis = nonPerturbedNormal * mat3(viewMatrix);
    float px = max(length(dFdx(vHalaRock)),length(dFdy(vHalaRock)));
    float slope = smoothstep(.035,.46,1.-axis.y);
    float wear = vHalaVent.x < 0. ? clamp(vHalaVent.y,0.,1.) : 0.;
    float rim = max(0.,vHalaVent.x);
    float throat = vHalaVent.x < 0. ? 0. : vHalaVent.y;
    vec3 flow = halaField(p*.009+18.7,px*.009);
    vec3 iron = halaField(halaTurn*p*.033+flow.x*.63,px*.044);
    vec3 seam = halaField(face*.139+iron.x*.41,px*.18);
    vec3 scree = halaField(halaTurn*face*.69+seam.x*.28,px*.83);
    vec3 clinker = halaField(face*3.42+scree.x*.27,px*4.);
    vec3 grit = halaField(halaTurn*face*19.7,px*19.7);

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
    vec3 joints = halaJoints(halaTurn*face*1.52+.22*clinker.x+.054*grit.x,px*2.6,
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
    grad += halaChips(halaTurn*face*8.47,px*8.47,packedAsh,grit.x,sorting,color,halaCavity)*halaTurn;
    #ifndef HALA_LOW
      grad += halaChips(face*23.3+14.,px*23.3,packedAsh,grit.x,-.54*sorting,color,halaCavity);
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
`,Ar=`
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
`;function No(t){let{stone:e,low:o}=t,c=ro(t),p=e(16777215,1.37);return p.normalScale.setScalar(.62),p.defines.HALA_BANKS=c.count,p.customProgramCacheKey=()=>`hala-scoria-6:${c.count}:${o}`,p.onBeforeCompile=s=>{Object.assign(s.uniforms,c.uniforms,{halaBank:c.centers,halaAxes:c.axes,halaRay:c.rays}),s.vertexShader=`
      attribute vec2 vent;
      varying vec2 vHalaVent;
      varying vec2 vHalaFace;
      varying vec3 vHalaRock;
    `+s.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vHalaRock = position;
      vHalaFace = uv;
      vHalaVent = vent;
    `),s.fragmentShader=(o?`#define HALA_LOW
`:"")+Mr+s.fragmentShader.replace("#include <color_fragment>",`
        vec3 halaMapTint = diffuseColor.rgb;
        #include <color_fragment>
      `).replace("#include <normal_fragment_maps>",wr).replace("#include <lights_fragment_end>",Ar)},p}var{abs:Et,sin:tt,cos:xt,exp:Fr,max:Pt,min:Qt,hypot:pn}=Math,st=(t,e,o)=>{let c=Pt(0,Qt(1,(o-t)/(e-t)));return c*c*(3-2*c)},gt=-430,Vt=218,qt=[[-510,252,-101],[-430,208,-81],[-400,190,-76],[-360,187,-67],[-311,138,-54],[-274,128,-43],[-228,142,-25],[-192,111,-19],[-163,76,-23],[-119,63,-20],[-87,38,-13],[-58,12,-6],[-33,10,-2],[-16,0,-.04],[-8,0,-.016],[0,0,0],[14,0,.028],[23,-.9,-.25],[51,-6,-5.9],[75,-10,-12.1],[110,9,-16],[149,36,-22],[172,34,-24.3],[205,55,-30.2],[260,70,-41]];function ao(t,e){let o=0,c=qt.length-1;for(;o+1<c;){let f=o+c>>1;qt[f][0]<=e?o=f:c=f}let p=qt[o],s=qt[c],u=s[0]-p[0],a=Qt(1,Pt(0,(e-p[0])/u)),n=(s[t]-p[t])/u;function r(f,d){let b=(d[t]-f[t])/(d[0]-f[0]);return b*n>0?2*b*n/(b+n):0}let l=r(qt[Pt(0,o-1)],p),i=r(s,qt[Qt(c+1,qt.length-1)]);return p[t]+a*u*(l+a*(3*n-2*l-i+a*(l+i-2*n)))}var pt=(t,e)=>Fr(-(t*t)/(e*e)),ut=t=>ao(1,t),ce=t=>1-st(14,32,Et(t)),Ge=t=>4.5*pt(t+420,22)+4.8*pt(t+197,15)+3.7*pt(t+92,17)+4*pt(t-73,13)+4*pt(t-206,16),so=t=>st(32,81,Et(t))*(.36+.64*st(0,40,Qt(t-gt,Vt-t)));function Bt(t){let e=ce(t);return ut(t)-12*e-(1-e)*(8.2+1.4*xt(t*.14)+Ge(t)+1.2*tt(t*.042))-so(t)*(26+3*xt(.042*t)+3*tt(.019*t)+6*pt(t+145,40))}function It(t){let e=ce(t);return ut(t)+4*e+(1-e)*(8.6+1.2*tt(t*.066)+Ge(t)+1.4*xt(t*.086))+so(t)*(25+3*tt(.05*t)+4*pt(t+310,30)+6*pt(t-115,33))}function Oo(t){return t<0?-st(-410,-331,t)*(1-st(-108,-32,t))*(19+3.7*xt(t*.056)+2.1*tt(t*.093)):st(32,96,t)*(1-st(144,203,t))*(21+3.6*tt(t*.081)+2.4*xt(t*.024))}var bt=t=>ut(t)+Oo(t);function Zt(t,e,o){let c=o?.width??1.32+.17*xt(e*.42)+.16*tt(e*.19)+Ge(e)*.55+ce(e)*2.3,p=1-st(c*.45,c+.55,Et(t-(o?.track??ut(e)-.28*tt(e*.29)-.081*xt(e*1.91)))),s=o?.fork??bt(e),u=Et(s-(o?.c??ut(e))),a=Et(t-s-.16*xt(.34*e));return Pt(p,st(.1,1.25,u)*(1-st(.58,1.97+.29*xt(e*.26),a)))}function qo(t){let e=ut(t),o=ce(t);return{c:e,t:o,fork:e+Oo(t),west:Bt(t),east:It(t),level:ao(2,t),width:1.32+.17*xt(t*.42)+.16*tt(t*.19)+Ge(t)*.55+o*2.3,track:e-.28*tt(t*.29)-.081*xt(t*1.91)}}function ie(t,e,o){let c=o?.c??ut(e),p=t-c,s=Et(p),u=o?.t??ce(e),a=st(1.3,7.5,s),n=1-u,r=tt(.62*t+.18*e)*xt(.48*e-.2*t)+.46*xt(.76*e+.87*t)+.31*tt(1.41*t-.85*e),l=st(4,14,s)*so(e),i=(o?.fork??bt(e))-c,d=pt(p-.49*i,4.9)*st(4,17,Et(i))*(1.1+1.4*pt(e+183,21)+.55*xt(.125*e)),b=.44*tt(.151*p+.061*e)+.37*tt(.235*p-.032*e)+d,y=-.012*p+n*(.044*tt(.137*e)*p-.014*p*Qt(s,11)-.29*Pt(0,-p-3)*pt(e-76,22)+(.16*r*a+.09*tt(.31*e+.48*t))*(1-.7*l)+l*b),v=pt(e+253,28)*st(6,15,-p),S=(o?.level??ao(2,e))+y*(1-v)+v*2.96+.014*n*r+.043*(1-Zt(t,e,o))*n,h=Pt(0,t-(o?.east??It(e)),(o?.west??Bt(e))-t),m=st(0,3,h)*(1-pt(t+20,9)*pt(e+9,8));return S+m*(.26*r+.46*tt(t*.28+e*.18)-.42*h)}function Vo(t,e){return Number.isFinite(t)&&Number.isFinite(e)&&e>=gt&&e<=Vt&&t>=Bt(e)-1e-7&&t<=It(e)+1e-7}var Ho=t=>Pt(gt,Qt(Vt,t));function _r(t,e,o){let c=Pt(1,Math.ceil(Math.hypot(e,o)/.13));e/=c,o/=c;for(let p=0;p<c;p++){let s=t.x+e,u=Ho(t.z+o);if(s<Bt(u)||s>It(u)){let a=s<Bt(u)?Bt:It,n=(a(t.z+.05)-a(t.z-.05))*10;u=Ho(t.z+(o+n*(s-a(t.z)))/(1+n*n)),s=a(u)}t.x=s,t.z=u}}function jo(t,e,o,c){let p=Math.ceil(Math.hypot(o,c)/.12);for(let s=1;s<=p;s++)if(!Vo(t+o*s/p,e+c*s/p))return(s-1)/p;return 1}var Wo={valid:Vo,move:_r,sight:jo},le=[[-423,"북쪽 화산재 고개",94,-9,40],[-193,"두 번째 화산 능선",87,-10,42],[-9.3,"푸우의 붉은 고리",79,-10.5,42,3.45],[0,"정상 일출 전망점",114.32,0,21],[75,"서남쪽 천문대 조망",262,4.3,22],[208,"남쪽 용암 어깨",118,-1,41],[-304,"굳은 용암의 물결",91,-11,33],[-93,"코올라우 구름길",48,-7,35],[3.2,"은검초와 현무암",103,-25,47,3.2],[-7,"붉은 언덕 대피소",263,3,39,-6],[146,"새벽빛 안부",109,2,41],[-57,"계곡의 첫 굽이",78,-10,27],[-358,"검은 용암 둑",119,-8,44,bt(-358)],[-263,"현무암 돌물결",167,5,47,bt(-263)],[-172,"바람막이 바위등",57,-4,42,bt(-172)],[-105,"구름이 열린 모퉁이",51,-9,40,bt(-105)],[69,"동쪽 화산재 굽이",77,-12,43,bt(69)],[111,"분화구 전망턱",94,-13,39,bt(111)],[158,"용암이 갈라진 길",134,-6,46,bt(158)],[184,"두 길이 만나는 언덕",114,0,32,bt(184)]].map(([t,e,o,c,p,s=ut(t)],u)=>({x:s,z:t,title:e,az:o,pitch:c,fov:p,first:!0,...u>=12?{via:"bypass"}:{}}));function co(t,e){let o=e.z-t.z,c=[];if(Math.abs(o)<6&&jo(t.x,t.z,e.x-t.x,o)===1)return[e];let p=e.via==="bypass"?bt:ut,s=a=>{let n=c.at(-1)||t;Math.hypot(n.x-a.x,n.z-a.z)>.065&&c.push(a)};s({x:p(t.z),z:t.z});let u=Math.ceil(Et(o)/1.65);for(let a=1;a<=u;a++){let n=t.z+o*(a/u);s({x:p(n),z:n})}return c.length&&Math.hypot(c.at(-1).x-e.x,c.at(-1).z-e.z)<.07&&c.pop(),[...c,e]}var{sin:ct,cos:Mt,sqrt:Re,hypot:zo,min:Jt,max:Le,abs:$t,PI:Qo}=Math,pe=2*Qo;function xe(t){return()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296}function io(){return{p:[],c:[],uv:[],flex:[],faces:[]}}function Br(t){let e=new ae({vertexColors:!0,side:Bo,roughness:.76});return e.customProgramCacheKey=()=>"ahinahina-2",e.onBeforeCompile=o=>{o.uniforms.tradeTime=t.clock,o.vertexShader=`attribute float flex;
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
      #include <opaque_fragment>`)},e}function Gr(t,{x:e,y:o,z:c,r:p,seed:s},u,a){let n=xe(s),r=c===3.84,l=r?a?86:136:Math.round((a?39:70)*(.48+1.2*p)),i=Math.ceil(.23*l),f=pe*n(),d=r?a?4:6:a?2:4,b=new H(8823710),y=new H(15134703),v=new H(5715756),S=new H(12819046),h=t.p.length/3;for(let m=0;m<9;m++){let T=pe*m/9,x=p*Mt(T),g=p*ct(T),C=e+.32*x,M=c+.32*g;t.p.push(C,u(C,M)-.12*p,M,e+.18*x,o+.29*p,c+.18*g),t.c.push(.028,.015,.011,.105,.062,.038),t.uv.push(0,0,0,0),t.flex.push(0,0);let w=h+m*2,G=h+(m+1)%9*2;t.faces.push(w,w+1,G,G,w+1,G+1),m>0&&m<8&&t.faces.push(h+1,G+1,w+1)}for(let m=0;m<l+i;m++){let T=m>=l,x=(m+.5)/l,g=m*2.399963+f+.12*(n()-.5),C=Mt(g),M=ct(g),w=p*(T?.42+.36*n():.88+.19*n()-.2*(1-x)**6),G=T?1.45+.3*n():1.55*Re(x)+.11*(n()-.5),L=T?.84+.41*n():.19+.27*x+.1*n(),A=(n()-.5)*1.4,F=p*(.044+.021*n())*(a?1.29:1),B=T?v.clone().lerp(S,n()**2):b.clone().lerp(y,.16+.61*n()+.2*(1-x)),R=w*ct(G),k=w*Mt(G),V=u(e+C*R,c+M*R)-o,et=T?Jt(d,3):d,W=!T&&x>.76&&m%4===0;for(let $=0;$<=et;$++){let E=$/et,Ct=$===et,ee=R*E-.12*k*L*E*(1-E),Tt=p*(T?.25:.22)+k*E+w*L*E*(.58-E)+V*E*E*(T?.96:.63*x),J=F*(.45+.68*ct(Qo*E))*(1-.53*E*E),P=A*E,K=G+L*(2*E-.58),O=t.p.length/3;for(let I=Ct?0:-1;I<=(Ct?0:1);I++){let z=Ct?0:I===0?(.74-.31*E)*J:0,Y=ee-Mt(K)*(z+I*J*ct(P)),it=I*J*Mt(P)+.06*w*A*E*E;t.p.push(e+C*Y-M*it,o+Tt+ct(K)*(z+I*J*ct(P)),c+M*Y+C*it);let lt=(.19+.87*Re(E))*(I===0?1.14:I>0?.94:.74),ht=W&&Ct?S:B;t.c.push(ht.r*lt,ht.g*lt,ht.b*lt),t.uv.push(I,T?-E:E),t.flex.push(w*E*E*(T?.21:1))}if($)for(let I=0;I<2;I++){let z=O-3+I;t.faces.push(z,z+1,Ct?O:O+I),Ct||t.faces.push(z+1,O+I+1,O+I)}}}}function Rr(t){let e=t?128:256,o=e-1,c=xe(4858545),p=new Float32Array(e*e),s=(r,l)=>(l&o)*e+(r&o);for(let r=0;r<p.length;r++)p[r]=.24*(c()-.5);for(let r=0;r<1800;r++){let l=c()*e,i=c()*e,f=(.8+6*c()**5)*e/256,d=.6+.65*c();for(let b=Math.floor(i-1.4*f);b<=i+1.4*f;b++)for(let y=Math.floor(l-1.2*f);y<=l+1.2*f;y++){let v=((y-l)**2+((b-i)/d)**2)/(f*f)+.21*(c()-.5);v<1.1&&(p[s(y,b)]+=Jt(1,f*.6)*(v<.63?-Re(.63-v):.13))}}for(let r=0;r<13;r++){let l=c()*e,i=c()*e;for(let f=0;f<7;f++){let d=l+(c()-.5)*e*.14,b=i+(c()-.5)*e*.11,y=(.01+.026*c())*e;for(let v=Math.floor(b-y);v<=b+y;v++)for(let S=Math.floor(d-y);S<=d+y;S++){let h=s(S,v),m=((S-d)**2+1.8*(v-b)**2)/(y*y)+.34*p[h];m<1&&(p[h]+=m<.72?-.62*(1-m*m):.105)}}}let u=new Uint8Array(e*e*4),a=new Uint8Array(u.length);for(let r=0;r<e;r++)for(let l=0;l<e;l++){let i=s(l,r),f=p[i],d=p[s(l-1,r)]-p[s(l+1,r)],b=p[s(l,r-1)]-p[s(l,r+1)],y=127/Re(1+d*d+b*b),v=Jt(255,Le(35,219+211*f)),S=Le(0,Jt(1,3*f));u[4*i]=v,u[4*i+1]=v*(1-.1*S),u[4*i+2]=v*(1-.19*S),a[4*i]=128+y*d,a[4*i+1]=128+y*b,a[4*i+2]=128+y,u[4*i+3]=a[4*i+3]=255}function n(r){let l=new _o(r,e,e);return l.wrapS=l.wrapT=Be,l.magFilter=_e,l.minFilter=Lo,l.generateMipmaps=l.needsUpdate=!0,l}return new ae({vertexColors:!0,flatShading:!0,roughness:.91,map:n(u),normalMap:n(a)})}var Ko=[4470843,5523273,4340545,7294016,5783100,8409146,9523767,5457994];function Lr(t,e,o,c){let{x:p,y:s,z:u,r:a,seed:n}=e,r=xe(n),l=new H(Ko[Math.floor(r()*Ko.length)]),i=a>.34&&r()<.62,f=i?1.25+.43*ct(.34*u)+.51*r():pe*r(),d=Mt(f),b=ct(f),y=(i?.32:.51)+.42*r(),v=a<(c?.15:.085),S=a*(v?.33+.52*r():i?.48+.41*r():.58+.61*r()),h=S*(v?.07:.06+.4*r()**2),m=.33*(r()-.5),T=.44*(r()-.5),x=v?4:c?5:6+Math.floor(r()*3),g=!v&&a>(c?.72:.36),C=t.p.length/3;function M(F,B,R,k){let V=p+a*(d*F-b*B),et=u+a*(b*F+d*B),W=s+R*S-h+(R<=0?1:.39)*(o(V,et)-s)+a*(F*m+B*T)*Le(0,R);t.p.push(V,W,et),t.c.push(l.r*k,l.g*k,l.b*k),t.uv.push(2.1*(a*F+.53*(W-s)),2.1*(a*B-.79*(W-s)))}let w=i?.69+.17*r():.35+.36*r(),G=(i?.17:.4)*(r()-.5);for(let F=0;F<x;F++){let B=pe*(F+.38*r())/x,R=.74+.25*r(),k=R*Mt(B),V=y*R*ct(B);M(k*.96,V*.96,-.21,.36),g&&M(k,V,.28+.24*r(),.71+.26*r()),v||M(k*w+G,V*w,.71+.21*r(),.85+.44*r())}let L=t.p.length/3,A=(L-C)/x;M(G,0,i?.87:1,1.17);for(let F=0;F<x;F++){let B=C+F*A,R=C+(F+1)%x*A;for(let k=0;k<A-1;k++)t.faces.push(B+k,B+k+1,R+k,R+k,B+k+1,R+k+1);t.faces.push(B+A-1,L,R+A-1)}return{yaw:f,ratio:y}}function Xo(t,{x:e,y:o,z:c,r:p},s,u,{yaw:a=0,ratio:n=1}={}){let r=t.p.length/3,l=Mt(a),i=ct(a),f=Jt(.018,.004+.06*p);t.p.push(e,o+f,c),t.c.push(.014,.009,.016,.72);let d=u>=8?3:1;for(let b=1;b<=d;b++){let y=p*(b===d?1.31:b===1?.54:.89),v=t.p.length/3,S=b===d?0:b===1?.48:.19;for(let h=0;h<u;h++){let m=pe*h/u,T=Mt(m)*y,x=ct(m)*y*(.16+.84*n),g=e+l*T-i*x,C=c+i*T+l*x,M=v+h,w=v+(h+1)%u;t.p.push(g,s(g,C)+f,C),t.c.push(.014,.009,.016,S),b===1?t.faces.push(r,w,M):t.faces.push(M-u,w-u,M,M,w-u,w)}}}function lo(t,e,o,c,p,s=!1){if(!e.p.length)return;let u=new zt,a=(r,l,i)=>u.setAttribute(r,new mt(l,i));a("position",e.p,3),a("color",e.c,s?4:3),e.uv.length&&a("uv",e.uv,2),e.flex.length&&a("flex",e.flex,1),u.setIndex(e.faces),s||u.computeVertexNormals(),u.computeBoundingSphere();let n=new kt(u,p);return n.name=c,n.castShadow=n.receiveShadow=!s,n.userData.noHorizon=!0,n.userData.maui=o,t.add(n),n}function Zo(t,{height:e,centre:o,west:c,east:p,north:s,south:u}){let{root:a,light:n,low:r}=t,l=xe(9642077),i=Br(n),f=Rr(r),d=new Do({vertexColors:!0,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),b=new Map,y=[],v=[],S=(x,g)=>x<0?c(g):p(g);function h(x,g,C,M=!1){let w=C*1.33+.065;if(g<s+w||g>u-w||zo(x+21,g+9)<6.4+w||x+w>-20&&x-w<-12&&g+w>-13.1&&g-w<-1.65)return;let G=x<o(g)?-1:1,L=Le(2,Math.ceil(w/.2));for(let B=0;B<=L;B++){let R=g+w*(2*B/L-1),k=G*(x-S(G,R));if(k<w||k>6.2-w)return}if(Zt(x,g)>0||Zt(x-G*w,g)>0||y.some(B=>zo(x-B.x,g-B.z)<1.05*(B.r+C)))return;let A=e(x,g);if(x>0&&$t(g-.45*x)<1.2*C+.07*x&&A+C*1.5>1.45-.03*x)return;let F={x,y:A,z:g,r:C,seed:Math.imul(Math.round(x*1e3),7919)^Math.imul(Math.round(g*1e3),3571)};M?y.push(F):v.push(F)}h(5.7,3.84,.49,!0),h(5.02,4.46,.197,!0),h(5.16,-4.76,.33,!0),h(5.78,-11.92,.46,!0),h(-13.29,8.26,.39,!0),h(-12.75,8.81,.19,!0);for(let x=s+8;x<u-4;x+=19+l()*23){if($t(x)<17)continue;let g=l()<.5?-1:1,C=S(g,x)+g*(1.24+l()*.78);h(C,x,.29+l()*.19,!0),l()<.47&&h(C-.25*g,x+.77,.16+l()*.084,!0)}h(6.38,4.92,.82),h(5.38,2.55,.48),h(4.61,3.36,.126),h(5.1,-.87,.69),h(6.38,-2.23,.97);for(let x of[-1,1])for(let g=s+2;g<u-2;g+=($t(g)<15?.59:2.34)*(.56+1.15*l())){let C=.18+.89*l()**2,M=S(x,g)+x*(.26+1.54*C+3.6*l()**2),w=$t(g)<16,G=l()*4294967296>>>0,L=xe(G),A=.49+.29*ct(g*.38+x*2)+.22*Mt(.91*g+.6*M)+.19*ct(.119*g+x);if(A<.19)continue;let F=C*Jt(1.14,.32+A),B=ct(g*.41+x);A>.34&&h(M,g,F),A>.67&&h(M+.56*x*F,g+F*1.04,F*(.43+.45*L()));let R=Math.round((w?r?10:23:r?4:11)*(.38+A));for(let k=0;k<R;k++){let V=L(),et=.31+.96*V,W=M+x*(V*(1.31+F*1.8)-.32),$=g+B*V+et*(L()+L()-1)*1.75,E=.02+(.086+.18*F)*(1-.58*V)*L()**2;h(W,$,E)}}for(let[x,g]of[[-411,1],[-386,-1],[-371,1],[-358,-1],[-347,1],[-334,-1]]){let C=S(g,x)+g*2.24;h(C,x,.94),h(C+.85*g,x+.82,.63),h(C-.52*g,x-1.04,.41),h(C+1.63*g,x+.51,.28)}v.sort((x,g)=>g.r-x.r);function m(x){let g=Math.floor((x+27)/54);return b.has(g)||b.set(g,{herbs:io(),rocks:io(),ao:io()}),b.get(g)}for(let x of y){let{herbs:g,ao:C}=m(x.z);Gr(g,x,e,r),Xo(C,x,e,10)}for(let x of v){let g=m(x.z),{rocks:C,ao:M}=g;x.r<.14&&(g.large??(g.large=C.faces.length));let w=Lr(C,x,e,r);(x.r>(r?.15:.08)||$t(x.z)<13)&&Xo(M,x,e,x.r>.46?9:x.r>.14?6:4,w)}let T=[];for(let[x,{herbs:g,rocks:C,ao:M,large:w}]of b){let G=lo(a,g,"silversword","ʻĀhinahina · 은검초",i),L=lo(a,C,"basalt","ʻAʻā · 현무암 너덜",f),A=lo(a,M,"contact","접지 그늘",d,!0);T.push({z:x*54,blades:G,lavaField:L,shadow:A,large:w,near:!0})}return function(){if(!t.camera)return;let g=t.camera.position.z;for(let C of T){let M=$t(g-C.z)-27,{blades:w,lavaField:G,shadow:L,large:A}=C,F=M<(r?44:69)+(C.near?10:0);F!==C.near&&(C.near=F,L&&(L.visible=F),G&&A!=null&&G.geometry.setDrawRange(0,F?1/0:A)),w&&(w.visible=M<(r?72:116)+(w.visible?12:0)),G&&(G.visible=M<(r?168:270)+(G.visible?18:0))}}}var{sin:fe,cos:Nt,tan:$o,PI:rt}=Math,Dr=2*rt,Yt=(t,e)=>new H(t).multiplyScalar(e);function At(t,e,o){let c=Nt(o),p=fe(o);return(s,u,a)=>[t+c*s+p*a,u,e-p*s+c*a]}function Ut(t,e=!1){let o=[],c=[],p=[],s=[],u=new Xt,a=new Xt,n=new Xt,r=new H;function l(d,b,y,v,S){let h=o.length/3;s.push(h,h+1,h+2),S&&s.push(h,h+2,h+3),e&&(u.fromArray(b),n.fromArray(y).sub(u).cross(a.fromArray(v).sub(u))),r.set(d);for(let m of S?[b,y,v,S]:[b,y,v])if(o.push(...m),c.push(r.r,r.g,r.b),e){let[T,x,g]=m;Math.abs(n.y)>Math.max(Math.abs(n.x),Math.abs(n.z))?p.push(T,g):p.push(Math.abs(n.x)>Math.abs(n.z)?g:T,x)}}function i(d,b,y,v,S,h,m,T){let x=M=>[d(y-h/2,v-m/2,M),d(y+h/2,v-m/2,M),d(y+h/2,v+m/2,M),d(y-h/2,v+m/2,M)],g=x(S+T/2),C=x(S-T/2);l(b,...g),l(b,...C.slice().reverse());for(let M=0;M<4;M++){let w=(M+1)%4;l(b,C[M],C[w],g[w],g[M])}}function f(d,b,y,v=!1,S=!0){let h=new zt;h.setAttribute("position",new mt(o,3)),h.setAttribute("color",new mt(c,3)),e&&h.setAttribute("uv",new mt(p,2)),h.setIndex(s),h.computeVertexNormals(),h.computeBoundingSphere();let m=new kt(h,y);m.userData.maui=t,m.name=b,m.receiveShadow=!0,m.castShadow=S,v&&(m.userData.noHorizon=!0),d.add(m)}return{face:l,box:i,mount:f}}function de(t,e,o,c){for(let p=1;p<c.length;p++){let[s,u]=c[p-1],[a,n,r]=c[p],l=e(-u*o,s,u),i=e(u*o,s,u),f=e(n*o,a,n);n===0?t.face(r,l,i,f):u===0?t.face(r,l,f,e(-n*o,a,n)):t.face(r,l,i,f,e(-n*o,a,n))}}var ue=rt/8,yt=$o(ue),wt=5*yt,De=[7428176,6903373,5326664,9201746,5721420,7758425,5654597,9598305];function kr(t,e,o,c,p,s){let u=[.26,.535,.731,.995,1.18];for(let a=0;a<u.length-1;a++){let n=u[a],r=u[a+1]-n,l=Math.max(2,Math.round((c-o)/(a%2?.49:.64))),i=o;for(let f=0;f<l;f++){let d=f===l-1?c:o+(c-o)*(f+1+s()*.42-.21)/l,b=5.217+.044*s(),y=.017+.023*s(),v=Yt(De[Math.floor(s()*De.length)],.84+.31*s()),S=[[i+.009,n+.008],[d-.009,n+.008],[d-.009,n+r-.008],[i+.009,n+r-.008]],h=S.map(([x,g],C)=>e(x+(C===1||C===2?-1:1)*y*(.5+s()),g+(C<2?1:-1)*(.009+.022*s()),b+.012*s())),m=S.map(([x,g])=>e(x,g,p?5.135:b-.024)),T=Yt(v,.51);for(let x=0;x<4;x++){let g=(x+1)%4;p||t.face(T,e(...S[x],5.13),e(...S[g],5.13),m[g],m[x]),t.face(Yt(v,x===0?.54:.83),m[x],m[g],h[g],h[x])}t.face(v,...h),i=d}}}function Er(t,e,o,c,p,s){de(t,o,yt,[[-4,5.87],[.17,5.87,5260354],[.255,5.79,9336676],[.255,0,7955542]]);for(let[u,a]of c?[[-1,-.61/wt],[.61/wt,1]]:[[-1,1]]){let n=(l,i)=>[o(u*yt*i,l,i),o(a*yt*i,l,i)],r=n(.255,5.155);for(let[l,i,f]of[[1.17,5.155,3747890],[1.17,5.31,5522244],[1.245,5.31,9861474],[1.285,5.27,11573116],[1.285,4.77,9993831],[1.2,4.77,6705222],[1.2,4.85,4339002],[.255,4.85,5851716]]){let d=n(l,i);t.face(f,...r,d[1],d[0]),r=d}kr(e,o,u===-1?-5.19*yt:.65,a===1?5.19*yt:-.65,p,s)}}var te=5455156,ot=3747632,ke=10913896;function Pr(t,e,o,c,p){let s=(...n)=>t.box(o,...n);function u(n,r,l){let i=(n+r)/2,f=r-n,d=(y,v,S)=>e.face(S,o(n,y,5),o(r,y,5),o(r,v,5),o(n,v,5)),b=Yt(11126736,1+.08*i);if(d(l,2.49,b),d(2.49,2.85,8690855),(!c||i!==0)&&(s(ot,i,2.49,5,f,.058,.105),!p)){s(ke,i,2.476,5.058,f,.014,.019);for(let y of[-1,1])s(2631467,i+y*(f/2-.055),1.935,5.018,.023,1.078,.046),s(9531217,i+y*f*.28,2.766,5.041,.093,.049,.062)}}let a=c?.61:wt/3;for(let n of[-1,1]){s(te,n*a,c?1.625:2.14,5,c?.147:.092,c?2.74:1.73,.166),s(ke,n*a,c?1.625:2.14,5.09,.026,c?2.74:1.73,.021);let r=n*(wt+a)*.5;s(ot,r,1.331,5,wt-a,.096,.194),p||s(9336162,r,1.378,5.07,wt-a,.028,.078)}if(s(ot,0,2.882,5,wt*2,.134,.185),s(8544333,0,2.815,5.077,wt*2,.027,.065),u(-wt,-a,1.33),u(a,wt,1.33),!c)s(ot,0,1.331,5,2*a,.096,.194),u(-a,a,1.33);else{for(let n of[-.626,.626])s(6309693,n,.77,5.02,.136,1.03,.58);s(9731430,0,.296,5.05,1.16,.08,.33),s(8609352,0,1.665,5.19,.985,.042,.054);for(let n of[-1,1])s(ot,.482*n,1.665,5.122,.048,.046,.156);s(te,0,.602,5,1.104,.55,.128),s(ot,0,.88,5,1.104,.093,.152),s(te,0,2.48,5,1.104,.123,.16),s(10059617,.431,1.361,5.141,.04,.395,.051);for(let n of[1.176,1.546])s(ot,.431,n,5.066,.042,.042,.124);u(-a,a,.88)}}function Ir(t,e,o,c,p){de(t,o,yt,[[3.61,0],[2.942,4.89,5587001],[2.942,5.11,ot],[3.046,5.11,ot],[3.09,5.78,6900023],[3.26,5.78,5258553],[3.26,5.82,3747374],[3.322,5.82,9269602],[3.322,5.75,5522242]]);let s=(a,n,r=0)=>o(a,3.322+.173*(5.75-n)+r,n),u=c?6:10;for(let a=0;a<u;a++){let n=yt*(2*a/u-1),r=n+2*yt/u,l=Yt(7361611,.82+.29*p());for(let[d,b,y]of[[5.75,5.45,.82],[5.45,1.085,1]])t.face(Yt(l,y),s(n*d,d),s(r*d,d),s(r*b,b),s(n*b,b));let i=(d,b,y)=>s(n*d+b,d,y),f=a?.019:.035;e.face(4732727,i(5.75,-f,0),i(5.75,0,.043),i(1.09,0,.043),i(1.09,-f,0)),e.face(9794657,i(5.75,0,.043),i(5.75,f,0),i(1.09,f,0),i(1.09,0,.043))}de(t,o,yt,[[4.085,1.11],[4.203,1.11,3419954],[4.203,1.215,ot],[4.251,1.215,9795430],[4.274,0,6310212]]),e.box(o,9005656,0,4.16,1.124,.91,.022,.045);for(let a of[-1.56,0,1.56])e.box(o,te,a,3.011,5.38,.125,.16,.72)}function Ur(t,e,o,c,p){let s=5/Nt(ue);if(t.box(o,te,0,2.138,s,.236,1.71,.275),t.box(o,ot,0,1.375,s,.253,.185,.295),t.box(o,7885889,0,2.898,s,.314,.236,.33),t.box(o,4995380,0,1.724,3.24,.208,2.94,.208),t.box(o,ot,0,2.85,3.24,.241,.112,.241),t.box(e,6506297,0,3,3.24*Nt(ue),2*3.24*fe(ue),.262,.19),!c&&!p){for(let u of[-1.08,1.08])t.box(e,ot,u,.453,4.38,.117,.402,.354);for(let u of[4.24,4.4,4.56])t.box(e,9726791,0,.68,u,2.61,.071,.139)}}function Nr(t,e,o,c,p){let s=At(-21,-9,rt/2),u=At(-21,-9,rt/4);t.box(s,4207928,.65,-.48,6.02,6.1,1.72,.41);for(let i=0;i<4;i++){let f=i%2?10:8,d=-2.4;for(let b=1;b<=f;b++){let y=b===f?3.7:-2.4+6.1*(b+.37*(p()-.5))/f,v=De[Math.floor(p()*De.length)];t.box(s,v,(d+y)/2,.28-.198*i,6.22,y-d-.014,.186,.17+.08*p()),d=y}}for(let i=0;i<7;i++)t.box(s,9468007,-1.93+.87*i,.426,6.09,.862,.116,.64);for(let i=0;i<=4;i++){let f=.255-.147*i,d=6.05+.36*i;t.box(u,5719625,0,(f-1.08)/2,d,1.94,f+.92,.36),t.box(u,10192238,0,f-.04,d,2.02,.08,.392),c||e.box(u,13215865,0,f+.002,d+.123,1.92,.006,.037)}let a=(i,f,d)=>u(i,f-(d-6.05)*.147/.36,d);for(let i of[-.86,.86]){for(let f of[6.05,7.49])e.box(a,ot,i,.42,f,.061,.92,.061),e.box(a,7363404,i,.029,f,.127,.065,.127);e.box(a,5653821,i,.87,6.77,.078,.072,1.79),e.box(a,ke,i,.91,6.77,.067,.018,1.79),e.box(a,ot,i,.47,6.77,.042,.041,1.44)}let n=At(-13.94,-11.84,rt/2);o.box(n,te,0,.52,0,.16,1.65,.148),o.box(n,ot,0,.13,0,.204,.38,.195),o.box(n,12227942,0,1.092,.107,.94,.454,.086),o.box(n,4928815,0,1.092,.152,.902,.416,.019);let r=(i,f)=>n(i,f,.164),l=16768665;for(let i=0;i<10;i++){let f=d=>n(.19+.111*Nt(d),1.105+.111*fe(d),.1625);o.face(15835720,n(.19,1.105,.1625),f(i*rt/10),f((i+1)*rt/10))}if(o.face(l,r(-.02,.996),r(.28,.996),r(.124,1.138)),o.face(13076827,r(.23,.996),r(.385,.996),r(.286,1.076)),o.face(l,r(-.39,1.1),r(-.245,.988),r(-.245,1.213)),o.box(n,l,-.152,1.1,.164,.19,.055,.006),!c)for(let i of[-.414,.414])o.box(n,ke,i,1.097,.165,.02,.02,.014)}function Hr(t,e,o,c,p){let s=p?4:6,u=p?8:14,a=.21,n=Math.round(u*.58),r=(l,i,f=1)=>e(c*fe(l),o+f*c*Nt(l)*fe(i),f*c*Nt(l)*Nt(i));for(let l=0;l<u;l++){let i=rt*l/u,f=rt*(l+1)/u,d=(v,S,h,m=1,T=m)=>{let x=r(S,i,m),g=r(h,i,T),C=r(h,f,T),M=r(S,f,m);S===-rt/2?t.face(v,x,g,C):h===rt/2?t.face(v,x,g,M):t.face(v,x,g,C,M)};for(let v of[-1,1])for(let S=0;S<s;S++){let h=x=>x===s?rt/2:a+(rt/2-a)*x/s,m=v*h(S),T=v*h(S+1);d((S+l)%5?15657696:14605526,Math.min(m,T),Math.max(m,T))}let b=l<n,y=b?.9:1.046;d(b?2436925:13290440,-a,a,y);for(let v of[-1,1]){let S=v*a,h=v*(a+.058);d(7633282,S,S,v>0?y:1.072,v>0?1.072:y),d(15921126,Math.min(S,h),Math.max(S,h),1.072),d(9212570,h,h,v>0?1.072:1,v>0?1:1.072)}l===n&&t.face(10067874,r(-a,i,.9),r(a,i,.9),r(a,i,y),r(-a,i,y))}}function Or(t,e){let o=[[-203,126,7.8,.1,2.54],[-218,105,5.4,1.4,1.63],[-213,83,5.25,-.2,2.12],[-227,69,4.4,-2.2,.93],[-237,139,3.9,-4.5,2.72]],c=e?16:24,p=Dr/c,s=$o(p/2),u=Nt(p/2);for(let[a,n,r,l,i]of o){let f=l+1.43*r,d=u*r,b=l-1;for(let v=0;v<8;v++){let S=At(a,n,v*rt/4);de(t,S,yt,[[-42,1.61*r],[b,1.12*r,6903116],[l,1.092*r,9338995],[l+.105,1.092*r,5459536],[l+.105,.82*r,13023920]])}for(let v=0;v<c;v++){let S=At(a,n,i+v*p);de(t,S,s,[[l,d],[l+r*.26,d,10656918],[f-1.04,d,13881028],[f-.68,d,v%3===1?4739426:12565173],[f-.68,d*1.05,3752011],[f-.49,d*1.05,9408145],[f-.49,d*1.015,3422533],[f+.07,d*1.015,4278359],[f+.07,d*1.07,6053994],[f+.19,d*1.07,13552837],[f+.19,.84*d,7567748]]),!e&&v%4===1&&t.box(S,7632762,0,f-1.62,d,.082*r,.99,.056*r)}Hr(t,At(a,n,i),f+.19,r,e);let y=At(a,n,i-.94);if(t.box(y,11446691,0,l+.636*r,r,.396*r,1.27*r,.31*r),!e)for(let v=0;v<3;v++)t.box(y,5725284,0,l+(.91+.072*v)*r,1.157*r,.295*r,.039*r,.017*r);t.box(y,7564909,0,l+1.28*r,r,.41*r,.071*r,.342*r)}}function Jo({root:t,stone:e,low:o}){let c=Ut("shelter"),p=Ut("masonry",!0),s=Ut("frame"),u=Ut("windows"),a=Ut("retaining-steps",!0),n=Ut("rails"),r=Ut("trail-marker"),l=Ut("domes"),i=3055,f=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296;for(let v=0;v<8;v++){let S=v*rt/4,h=At(-21,-9,S),m=v===1;Er(c,p,h,m,o,f),Pr(s,u,h,m,o),Ur(s,h,At(-21,-9,S+ue),m,o)}for(let v=0;v<8;v++)Ir(c,s,At(-21,-9,v*rt/4),o,f);Nr(a,n,r,o,f),Or(l,o);let d=v=>new ae({vertexColors:!0,...v});c.mount(t,"Puʻuʻulaʻula · 정상 대피소",d({roughness:.79}));let b=e(16777215,1.27);p.mount(t,"현무암 조적 외벽",b,!0),a.mount(t,"현무암 축대와 계단",b,!0),n.mount(t,"대피소 · 계단 난간",d({roughness:.46,metalness:.38}),!0),r.mount(t,"정상 탐방로 표지",d({roughness:.77}),!0),s.mount(t,"대피소 · 골조와 이음매",d({roughness:.62}),!0);let y=d({metalness:.73,roughness:.115,transparent:!0,opacity:.44,depthWrite:!1,envMapIntensity:1.45});y.onBeforeCompile=v=>{v.fragmentShader=v.fragmentShader.replace("#include <opaque_fragment>",`
      float grazing=1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.);
      diffuseColor.a+=.47*grazing*grazing;
      #include <opaque_fragment>`)},u.mount(t,"정상 전망창",y,!0,!1),l.mount(t,"Haleakalā Observatory",d({roughness:.59}),!1,!1)}var{sin:ft,cos:jt,exp:qr,floor:Yo,min:tr,max:xo,abs:Ft,imul:po,PI:Vr}=Math,Pe=(t,e,o)=>t+(e-t)*o,Rt=t=>xo(0,tr(1,t)),uo=t=>t*t*(3-2*t),N=(t,e,o)=>uo(Rt((o-t)/(e-t))),X=t=>qr(-t*t);function Ee(t,e){let o=po(t,1597334677)^po(e,3812015801);return o=po(o^o>>>16,2246822519),(o^o>>>13)/2147483648}function Gt(t,e){let o=Yo(t),c=Yo(e),p=uo(t-o),s=uo(e-c);return Pe(Pe(Ee(o,c),Ee(o+1,c),p),Pe(Ee(o,c+1),Ee(o+1,c+1),p),s)}var jr=[[649,-250,138,110,-154,71,.403,12146231,4.84,.16,.34,.57],[820,-177,132,101,-175,54,.32,8800566,4.08,.73,.24,.43],[1072,-295,205,162,-166,89,.39,12214850,5.29,.38,.29,.51],[998,18,183,152,-172,74,.36,10505010,4.97,.26,.38,.62],[1326,-563,116,91,-205,58,.3,8210754,4.42,.82,.18,.39],[1536,-246,143,112,-210,65,.38,10315598,5.19,.61,.34,.46],[1718,-290,155,114,-213,64,.47,11817782,3.28,.47,.27,.37],[1828,24,165,101,-210,60,.26,8671300,5.06,.68,.15,.47],[735,-427,76,57,-187,37,.31,7357770,3.82,.91,.32,.32],[966,-494,99,66,-199,45,.42,10837318,5.66,.53,.41,.48],[806,-30,68,48,-187,33,.29,7356471,4.69,.09,.13,.59],[1235,-92,91,79,-216,51,.34,9261110,3.39,.45,.26,.54],[1386,124,104,67,-227,56,.46,11367505,4.61,.76,.45,.36],[1928,-536,112,71,-224,49,.28,6832451,5.43,.31,.23,.53]],Wr=[[192,27,40],[144,22,32],[176,24,37],[160,24,35],[104,18,26],[80,15,22]],zr=[[128,17,26],[96,14,21],[112,16,23],[104,15,23],[68,12,16],[52,10,14]];function er(t,e,o){let c=new H,p=new H(3485240),s=new H(2170150),u=new H(15047260),a=new H(11963508),n=new H(8609106),r=new H(10696482),l=new H(5325907);jr.forEach(([i,f,d,b,y,v,S,h,m,T,x,g],C)=>{let[M,w,G]=(t.low?zr:Wr)[C<4?C:C<8?4:5],L=new H(h),A=C*37+13,F=A*.63,B=.32+.24*T+.12*ft(F),R=C%2?-1:1,k=m+R*(.86+.44*jt(F)),V=m-R*(1.53+.61*jt(F)),et=.12+.105*T,W=.018+.096*T*T,$=g+.093*(1-T),E=N(80,148,M),Ct=Array.from({length:M},(Tt,J)=>{let P=2*Vr*J/M,K=ft(P),O=-jt(P),I=jt(P-m),z=Gt(2.8*K+A,2.8*O),Y=Gt(8*K,8*O+A),it=2*ft((P-m)*.5)/B,lt=X(it*it)*(.89+.11*Y),ht=X((Ft(it)-1.12)*4.1),me=Math.atan2(ft(P-V),jt(P-V)),ge=Rt(1-Ft(me)/et),ve=S*(1+.12*ft(2*P+F)+.083*z+.046*Y+.11*lt-.055*I+.093*ge),D=1+.126*jt(3*P-F)+.086*z+.044*ft(5*P+A)+.13*I,at=-.078*I-x*lt+.069*z+.037*Y+.043*ht+.036*ft(4*P+F)+.016*Gt(19*K+A,19*O),Lt=N(-.43,1.37,O-K+.39*z),St=.071*z+.034*ft(3*P-F);return{a:P,u:K,v:O,lip:ve,base:D,rim:at,breachCut:lt,crag:Y,spur:z,offset:me,lee:Lt,dip:St}}),ee=Array.from({length:w+G+1},(Tt,J)=>{let P=J<w?(J-w)/w:(J-w)/G;return P<0?P*(.43-.57*P):P*(.46+.89*P)});e.rings(M,w+G,(Tt,J)=>{let{a:P,u:K,v:O,lip:I,base:z,rim:Y,breachCut:it,crag:lt,spur:ht,offset:me,lee:ge,dip:ve}=Ct[Tt],D=ee[J],at=xo(0,D),Lt=tr(1,1+D),St=N(.06,.86,Lt),ho=D<0?I*Lt:Pe(I,z,at),He=i+d*K*ho,Oe=f+b*O*ho,mo=Gt(.16*He,.16*Oe),Ot=Gt(.046*He,.046*Oe),Wt=Gt(K*4+A+D*1.4,O*4-D*2.3),qe=P+.067*Wt+.082*at*ht,Ve=ft(qe),je=jt(qe),be=Gt(7.3*Ve+A+D*.76,7.3*je-D*.45),oe=Gt(15*Ve-D*.68,15*je+A+D*.91),ye=E?E*Gt(29*Ve+D,29*je+A+D*1.3):0,We=X((be+.22*oe)*4.6),ze=X((oe+.17*ye)*5.4),Ce=.56*be+.31*oe+.13*ye,Te=N(-.03,.28,D)*(1-N(.79,1.21,D)),go=me-R*at*(.24+.14*Wt),vo=Ft(go)/(et+at*(.057+.09*at)),pr=Rt(1-vo)*N(-.39,-.03,D)*(1-N(.05,.87,D)),xr=Rt(1-Ft(go+R*(.47-.89*at))/(.64*et))*N(.01,.28,D)*(1-N(.39,.55,D)),Dt=xo(pr,.41*xr),bo=Rt(1-vo*.53)*N(.46,.83,D)*(1-N(.86,1.14,D)),re=2*ft((qe-m-R*.14*at)*.5)/(B*(.5+.84*at)),ur=X((at-.56)*5)*X(re*3.8),Se=X(re*re)*(1-ur)*N(-.1,.32,D)*(1-N(.84,1.28,D)),Ke=X((Ft(re)-1.02)*5)*Te,yo=X((Ft(re)-.52)*6)*Te,fr=k+R*(.27*at+.09*ft(6*at))+.043*Wt,Co=Ft(2*ft((P-fr)*.5)),Xe=Co/(.067+.135*at+.024*Ot),To=N(-.18,.19,D)*(1-N(.86,1.31,D)),Qe=X(Xe*Xe)*To,So=X((Xe-1.12)*4)*To,Ze=X(Co/.072)*N(-.33,-.04,D)*(1-N(.03,.42,D)),Me=D+.044*Wt+.022*oe+.017*lt,$e=(1-it)*(1-Dt),Mo=X((Me+.19)/.051)*(.66+.34*be)*$e,dr=X((Me+.11)/.035)*(1-.65*it),we=0,Je=0;if(D<0){let Fe=Me+ve+.047*Ot;we=X((Fe+.43)/(.095+.032*ht))*St*$e,Je=X((Fe+.31)/.047)*(.67-.33*lt)*$e}else{let Fe=Rt(.81*We+.49*ze+1.7*Dt+.61*Ke-.29*ge);we=X((Me-.36+ve+.15*Dt)/.107)*Fe*(1-Se)}let hr=1-N(.04,.76,D),mr=D*D/(Ft(D)+W),gr=1-Lt*Lt*(T+(1-T)*Lt),vr=D<0?$*gr*Ft(D)/(Ft(D)+W):mr*(1.18+W-.18*at),Ye=ge*Te*(1-Dt)*(1-Qe),to=(.58+.76*T)*Te*(1-.56*Se)*(1-.38*Ye),wo=St*hr,br=Y*wo-vr+.034*Mo-.063*Ze+to*(.075*Ce-.048*We-.024*ze)+wo*(.022*Ce+.008*ye)+.032*Ke+.019*yo+Se*(.101*N(.09,.68,D)-.029+.013*oe)+.031*So-Qe*(.039-.029*Ot)-(.128+.071*T)*Dt+.034*bo+.023*we-.018*Je,yr=y+v*br+(.71*Ot+.36*mo)*(.41+.59*St)-66*N(.97,1.35,D),Ae=X(D/(.157+.042*lt+.025*T))*(1-.74*it)*(1-.82*Ze)*(1-.91*Dt),Ao=(1-N(.09,.99,Lt))*(1-.58*it*St)*(1-.73*Dt),eo=N(-.67,.85,ht+.56*be+.26*Ot),Cr=N(-.22,.77,ft(2*P+F+.55*Wt)+.52*Ce+.3*Ot);c.copy(L).lerp(n,.38*T+.22*N(.35,1,D)),c.lerp(l,.45*T*St*(1-eo)+.22*Ye),c.lerp(u,.24*eo*St+.33*Ae+.21*dr+.38*Je),c.lerp(r,.69*Mo+.24*Ae*eo),c.lerp(p,Rt(.47*St*Cr*(1-.66*Ae)+.78*we+.63*Dt)),c.lerp(a,Rt(Se*(.43+.12*Wt+.17*T)+.12*yo+.39*bo+.18*Ye)),c.lerp(p,.72*Qe+.19*So+.06*Ke),c.lerp(s,Rt(.86*Ao+.54*Ze+.37*to*We+.22*to*ze)),c.multiplyScalar(.96+.14*Ot+.095*mo+St*(.22*Ce+.072*ye)),e.point(He,yr,Oe,c),o.push(Ae,Ao)})})}var{hypot:Ie}=Math,{sin:vt,cos:Ue,abs:Z,floor:Ht,max:j,min:Ne,atan2:Kr,exp:Xr,PI:nr}=Math,Qr=nr*2,he=nr/180,nt=(t,e,o)=>t+(e-t)*o,_=(t,e,o)=>ne.smoothstep(o,t,e),fo=t=>Xr(-t*t),_t=(t,e,o)=>j(t,e)+.25*o*j(0,1-Z(e-t)/o)**2,dt=t=>new H(t);function Q(t,e){let o=Math.imul(t,198491317)^Math.imul(e,6542989);return o=Math.imul(o^o>>>16,73244475),((o^o>>>16)>>>0)/2147483648-1}function U(t,e){let o=Ht(t),c=Ht(e),p=_(0,1,t-o),s=_(0,1,e-c);return nt(nt(Q(o,c),Q(o+1,c),p),nt(Q(o,c+1),Q(o+1,c+1),p),s)}var Zr=[0,-5,17,-4.5,32,-3.6,40,-4.2,45,-5.1,51,-7.8,55,-7.2,60,-5.4,64,-4.5,70,-2.45,75,-3.3,80,-5.7,87,-5.9,92,-6.2,97,-3.95,102,-6,106,-5.3,109,-4.5,110,-3.6,112,-3.5,113,-2.55,114,-1.02,117,-1.01,120,-.93,122,-.35,126,-.56,130,-.52,134,-1.7,140,-4.8,145,-7,161,-8,180,-6,202,-4.1,219,-5,234,-2,248,-.45,256,-1.3,263,-5.8,287,-7,310,-6.7,341,-6,360,-5];function or(t,e){let o=2;for(;o<e.length-2&&t>e[o];)o+=2;return nt(e[o-1],e[o+1],(t-e[o-2])/(e[o]-e[o-2]))}function ar(t){let e=or(t,[0,1090,24,580,34,243,42,580,51,1980,70,2250,85,2660,92,2490,99,1500,106,1090,110,854,114,502,121,292,133,238,149,435,178,572,201,850,231,345,244,217,265,404,282,710,360,1090]),o=t*he,c=_(98,112,t)*(1-_(138,155,t)),p=e*(1+nt(.046*vt(27*o)+.024*Ue(63*o+1)+.013*vt(109*o),.073*U(t*.19,31)+.021*U(t*.52,7),c)),s=1.65+p*Math.tan(he*(or(t,Zr)+.11*vt(53*o)+.058*vt(161*o)));return{a:t,dx:vt(o),dz:-Ue(o),distance:p,height:s}}var rr=(t,e)=>-.012*t+.002*e;function sr(t,e){let{a:o,dx:c,dz:p,distance:s,height:u}=e,a=c*t,n=p*t,r=j(a-5.15,-a-14,Z(n)-15.8);if(r<=0)return rr(a,n);let l=U(a*.24,n*.24)+.39*U(a*.73,n*.73),i=U(a*.034,n*.034)+.32*U(a*.097,n*.097),f=U(a*.007,n*.007),d=.22+.24*_(.12,.75,c)+.075*Ue(5*o*he+.9),b=rr(a,n)+_(0,3,r)*(.17*l+.24*i)-j(0,r-1.2)*d*(1-.18*i-.15*f)*(1-fo((a+20)/10)*fo((n+9)/10));if(t<24)return b;let y=fo((o-51)/9)*_(820,2010,t),v=-223-40*_(590,1370,a)-17*vt(n*.004+.78*vt(.006*a))-85*y-175*_(1740,2950,t),S=_t(v+6*f+1.8*i,b,78),h=Z(s-t),m=(1-Z(U(a*.011+f*.48,n*.011)))*.27+.064*i,T=u-h*(t>s?.34:.48+m)+Ne(1,h/120)*f*19,x=_t(S,T,41),g=-59-.122*t-.62*Z(n-.28*a-21*vt(a*.009)-11*f)+4*i,C=_t(x,g,26),M=-3.85-j(0,Math.hypot(a+218,.48*(n-105))-19)*.91+i*1.75;return nt(b,_t(C,M,14),_(24,112,t))-640*_(2710,3470,t)}function cr(){let t=[],e=[],o=[],c=[];function p(a,n,r,l,i=r){let f=t.length/3;return t.push(a,n,r),e.push(l.r,l.g,l.b),o.push(a,i),f}function s(a,n,r){let l=t.length/3;r(0,0);for(let i=1;i<=n;i++){let f=t.length/3;for(let d=0;d<a;d++){r(d,i);let b=f+d,y=f+(d+1)%a;i===1?c.push(l,y,b):c.push(b-a,y-a,b,y-a,y,b)}}}function u(a,n,r,l=!1){let i=new zt;i.setAttribute("position",new mt(t,3)),i.setAttribute("color",new mt(e,3)),i.setAttribute("uv",new mt(o,2)),i.setIndex(c),i.computeVertexNormals(),i.computeBoundingSphere();let f=new kt(i,r);return f.name=n,f.castShadow=l,f.receiveShadow=!0,a.add(f),f}return{point:p,rings:s,mesh:u,faces:c,xyz:t}}function ir(t,e,o){if(e>-130||t<0)return o;let c=.8*t-.6*e,p=.6*t+.8*e,s=_(760,900,c)*(1-_(1240,1510,c))*(1-_(110,205,Z(p+150)));if(s>0){let i=p+150+9*U(t*.014,e*.014),f=(v,S,h,m,T)=>T-j(0,Ie((c-v)/m,(i-S)/h)-.42)*h,d=_t(f(989,-19,74,103,-109),f(1125,4,91,168,-128),23),b=_t(f(950,47,51,64,-144),f(1036,-73,57,89,-139),17),y=_t(d,b,12)+5*U(t*.034,e*.029);o=nt(o,_t(-248+8*U(t*.012,e*.017),y,28),s)}let u=gt-e,a=t-ut(gt)-.46*u,n=_(0,16,u)*(1-_(54,106,u))*(1-_(35,80,Z(a)));if(n>0){let i=44*_(3,39,u+3*U(t*.115,e*.06));o=nt(o,-82+i-1.05*j(0,Z(a)-6)+2.4*U(t*.12,e*.1),n)}let r=t-ut(e);if(r<0||r>465)return o;let l=ie(ut(e),e)-.42*j(0,r-7)+Ne(1,r/85)*(8*U(t*.031,e*.029)+3*U(t*.15,e*.082));return nt(o,-_t(-l,-o,10),_(130,245,-e)*_(0,9,r)*(1-_(286,465,r))*(1-n))}var $r=[[106,1.65,2.1,245],[114.8,.92,-1.7,194],[119.5,1.52,2.4,141],[126,.77,-1.1,102],[131.4,1.32,2.55,128],[139,2.2,-2,158]];function Jr(t,e,o,c,p,s,u,a){let n=t.distance-e;if(n<0||n>270||e<86)return o;let r=U(t.a*.71,e*.061),l=U(t.a*.32,e*.023),i=0,f=0,d=0;for(let[m,T,x,g]of $r){if(Z(t.a-m)>8||n>g)continue;let C=n/g,M=_(.32,.91,C),w=1-_(.78,1,C),G=t.a-m-x*C+.47*l+.16*r,L=T*(.74+1.18*M+.26*r+.21*l),A=Z(G)/L,F=Z(G+x*(1.42-3.1*C))/(T*.66),B=j(0,1-A,.72*(1-F)*(1-_(.34,.51,C)));i=j(i,B*w*(1-.86*M)),f=j(f,w*(.31+.69*M)*j(B,1-A/(1+1.24*M))),d=j(d,w*(1-_(.04,.79,Z(A-1.06)))*_(.06,.29,C))}let b=_(-.24,.57,l+.44*r)*(1-_(12,49,n+12*r))*(1-i),y=_(0,10,n)*_(86,123,e)*_(99,105,t.a)*(1-_(143,150,t.a));o+=y*(3.4*b-10*i+3.7*f+1.6*d),c.lerp(Yr,.76*b+.42*d*(1-b)).lerp(tn,Ne(.88,f*(1.27+.31*r))).multiplyScalar(1-.34*i+.11*r);let v=u*1787+a,S=.5+.5*Q(v,17),h=b>.29&&n>1;if(S<(h?.79*b:.52*d+.28*f)*(s?.86:1)){let m=.5+.5*Q(v,19),T=Q(v,21),x=h?1.6+3.7*m:.32+(s?2.2:1.86)*m*m*(1-.5*f),g=x*(.69+.28*T),C=x*(h?1.8+.53*r:1.14+.31*T);p.push([t.dx*e,o-g*(.34+.31*Q(v,29)),t.dz*e,C,g,x*.83,T<-.28?4207930:T>.41?9326646:6372918,-t.a*he+.58*r+(h?.17:1.3)*Q(v,31)])}return o}var Yr=dt(4601144),tn=dt(13937284);function en(t,e){let{low:o,root:c}=t,p=cr(),s=[],u=[0],a=(S,h,m)=>{let T=o?m:Math.round(m*1.58);for(let x=0;x<T;x++)s.push(ar(nt(S,h,x/T)))};a(0,38,49),a(38,51,24),a(51,70,18),a(70,95,25),a(95,110,21),a(110,114,8),a(114,122,18),a(122,135,28),a(135,160,24),a(160,210,55),a(210,360,53);let n=(S,h)=>{let m=u.at(-1),T=o?h:Math.round(1.45*h);for(let x=1;x<=T;x++)u.push(nt(m,S,x/T))};n(21,21),n(68,14),n(328,47),n(560,23),n(1300,27),n(2300,21),n(3470,9);for(let S of s){let h=u.findIndex(T=>T>=S.distance),m=S.distance-u[h-1]<u[h]-S.distance?h-1:h;S.shift=S.distance-u[m],S.at=m}let r=dt(10177586),l=dt(11634023),i=dt(4209475),f=dt(9004630),d=new H,b=[];p.rings(s.length,u.length-1,(S,h)=>{let m=s[S],T=u[h]+m.shift*j(0,1-Z(h-m.at)/3),x=T*m.dx,g=T*m.dz,C=j(0,x-It(g),Bt(g)-x,gt-g,g-Vt),M=ir(x,g,sr(T,m))-76*(1-_(16,41,C)),w=U(x*.009,g*.008),G=U(x*.045,g*.045),L=U(x*.31,g*.31),A=Z(g+148+vt(x*.007)*107+w*87+G*15),F=_(14,145,T),B=_(110,220,-M);d.copy(r).lerp(l,_(-.78,.87,w+.44*G)),d.lerp(i,.81*B*(1-_(40,106,A))),d.lerp(i,.63*_(.27,.93,G+.32*w)*F+.13*B),d.lerp(f,(1-F)*(.78+.18*L)).multiplyScalar(.91+.1*L+.11*G);let R=m.a>99&&m.a<150&&C>76;p.point(x,R?Jr(m,T,M,d,b,o,S,h):M,g,d)});let y=new Array(2*(1+s.length*(u.length-1))).fill(0);er(t,p,y),p.mesh(c,"Keoneheʻeheʻe · 화산재 골짜기와 푸우 군",e).geometry.setAttribute("vent",new mt(y,2)),t.rock(b)}function on(t,e,o,c){let p=(Kr(t,-e)/he+360)%360,s=Ie(t,e),u=ir(t,e,sr(s,ar(p))),a=j(0,c-7),n=_(6,26,c),r=o-a*(.36+.16*U(t*.086,e*.08)),l=Z(U(t*.028+U(t*.012,e*.014),e*.037)),i=_t(r,u+3.2*l,9);return nt(o,i,n)-_(43,75,c)*j(46,i-u+35)}function rn(t,e,o,c,p,s,u){let a=dt(Q(u,3)>.53?7686974:4208960),n=dt(0),r=6,l=Q(u,5)*.43,i=s*(.66+.19*Q(u,6)),f;for(let d=0;d<r;d++){let b=l+Qr*(d+.14*Q(u,d+7))/r,y=s*Ue(b),v=.67*s*vt(b),S=.76+.12*Q(u,d+20);for(let h=0;h<2;h++){let m=h?S:1,T=c+(h?i-.19*v+.09*y:-i);n.copy(a).multiplyScalar(h?1.17+.21*Q(u,31+d):.34);let x=t.point(o+y*m,T,p+v*m,n,p+v*m-.72*(T-c));e.push(-1,0),f??(f=x)}}for(let d=0;d<r;d++){let b=f+2*d,y=f+2*((d+1)%r);t.faces.push(b,b+1,y,y,b+1,y+1),d&&d<r-1&&t.faces.push(f,b,y,f+1,y+1,b+1)}}function nn({low:t,root:e},o){let c=dt(0),p=dt(9786166),s=dt(4209474),u=dt(13077607),a=dt(10322804),n=t?86:126,r=t?7:10,l=t?9:13,i=1+n+2*(r+l),f=[],d=[-516,-438,-393,-348,-303,-258,-213,-168,-123,-78,-33,14,59,104,149,194,226,306];for(let b=1;b<d.length;b++){let y=cr(),v=[],S=d[b-1],h=d[b],m=b===1?21:b===d.length-1?28:Math.ceil((h-S)/(t?.46:.34));for(let x=0;x<=m;x++){let g=b===1?(x<7?2*x:x+7)/28:x/m,C=nt(S,h,g),M=qo(C),w=M.west,G=M.east;for(let L=0;L<i;L++){let A=L-r-l,F=j(-A,A-n,0),B=F<=r?8*F/r:8+68*((F-r)/l)**1.47,R=A<0?w-B:A>n?G+B:A<n/2?nt(w,M.c,2*A/n):nt(M.c,G,2*A/n-1),k=ie(R,C,M),V=j(B,gt-C,C-Vt),et=V>6?on(R,C,k,V):k,W=U(R*.091,C*.083),$=U(R*.41,C*.29),E=Zt(R,C,M)*(1-_(0,13,V));c.copy(p).lerp(s,_(-.88,.67,W+.22*$+.17*vt(C*.083))).lerp(u,.31*_(-.54,.51,$)).lerp(a,E*.77).multiplyScalar(.91+.14*$+.12*W);let Ct=_(-.59,.72,.56*vt(1.7*et+.07*C+.74*W)+W+.38*$),ee=_(3,14,Z(R-M.c))*(1-E);c.lerp(R<M.c?s:p,ee*(.19+.33*Ct));let Tt=et;if(B>0){let O=_(0,16,B),I=C+.24*B+1.34*W,z=Z(U(I*.14,2.3+.021*B)+.1*$),Y=(1-_(.014,.13+.36*O,z))*_(0,2,B)*(1-_(18,43,B));Tt+=Y*(O*.95-.41)*_(5,10,B),c.lerp(u,Y*(.23+.58*O)).multiplyScalar(1-.27*Y*(1-O))}let J=_(6,15,gt-C)*(1-_(39,53,gt-C))*(1-_(21,38,B));if(J>0){let O=R+.23*C+W,I=et+.14*R+1.6*W,z=Z(U(O*.19,I*.075)+.14*$),Y=1-_(.025,.16,z),it=I/7.3+.13*$,lt=it-Ht(it),ht=_(.67,.94,lt);Tt+=J*((ht-lt)*3.7-1.7*Y),c.lerp(s,J*(.48+.41*Y)).multiplyScalar(1+J*(.24*ht-.52*Y))}let P=C-.78*j(0,Tt+82)*_(0,10,gt-C),K=y.point(R,Tt,C,c,P);v.push(-1,E),L&&x&&y.faces.push(K-i-1,K-1,K-i,K-i,K-1,K)}}if(b===1)for(let x=m-10;x<=m-2;x++)for(let g=0;g<(t?3:5);g++){let C=(m-x)*19+g,M=.49+.34*Q(x,5)+.14*Q(C,1),w=x*i+l+r+Math.round(n*M),[G,L,A]=y.xyz.slice(3*w,3*w+3),F=(g===0?2.28:1.14)+.68*Q(C,2);rn(y,v,G,L,A,F,C)}let T=y.mesh(e,"Maui · Red Hill "+b,o,!0);T.geometry.setAttribute("vent",new mt(v,2)),T.userData.noHorizon=!0,f.push({a:S,b:h,m,xyz:T.geometry.attributes.position.array})}return(b,y)=>{let{a:v,b:S,m:h,xyz:m}=f[d.findIndex(R=>R>y)-1],T=(y-v)*h/(S-v),x=Ne(h-1,Ht(T)),g=T-x,C=i*3,M=x*C,w=b>m[M+3*(r+l+n/2)],G=M+3*(w?i-1-r-l:r+l),L=nt(m[G],m[G+C],g),A=(b-L)*(w?1:-1)*r/8;if(A<0||A>=r)return ie(b,y);let F=G+3*(w?Ht(A):-1-Ht(A))+1,B=w?A-Ht(A):1-(A-Ht(A));return B+g<=1?m[F]*(1-B-g)+m[F+3]*B+m[F+C]*g:m[F+C+3]*(B+g-1)+m[F+3]*(1-g)+m[F+C]*(1-B)}}function an(){let t,e="화산길 산책";function o(c,p){c.clear(),t?.remove(),t=document.createElement("dialog"),t.id="haleakalaTrail",t.setAttribute("aria-label","할레아칼라 · 붉은 화산길"),t.style.cssText="background:#211e29;color:#fff5de;border:1px solid #d6c7a8;border-radius:18px;width:min(355px,90vw);max-height:83dvh;padding:18px;box-sizing:border-box;overflow:auto;margin:auto",t.innerHTML='<strong style="font-size:18px">할레아칼라 · 구름 위 화산길</strong><p style="font-size:13px;color:#eed6be;line-height:1.55">능선과 샛길은 고개와 용암 어깨에서 다시 만나요.<br>목적지를 누르면 걷고, 직접 움직이면 안내가 끝나요.</p>';function s(u,a,n){let r=document.createElement("button"),l=a?{...le[u],via:"bypass"}:le[u];if(r.style.cssText="color:inherit;background:#ffffff0c;border:1px solid #ffffff24;display:flex;align-items:center;justify-content:space-between;width:100%;border-radius:10px;gap:8px;min-height:44px;white-space:normal;word-break:keep-all;line-height:1.35;font-size:14px;padding:7px 12px;margin-top:5px",l){a?r.dataset.loop=a:r.dataset.stop=u,r.textContent=n||l.title;let i=document.createElement("span");i.style.cssText="flex:none;color:#ffbe90;font-variant-numeric:tabular-nums";let f=co(p,l).reduce((d,b,y,v)=>d+Ie(b.x-(v[y-1]||p).x,b.z-(v[y-1]||p).z),0);i.textContent=f<.15?"현재 위치":`${Math.round(f)} m`,r.append(i)}else r.textContent="닫기";r.onclick=()=>{t.close(),l&&c.walk(l)},t.append(r)}s(3),s(5),s(p.z>110?3:5,"bypass",p.z>110?"분화구 길로 정상까지":"분화구 길로 용암 어깨까지"),s(0),s(p.z<-213?3:0,"basalt",p.z<-213?"현무암 길로 정상까지":"현무암 길로 북쪽 고개까지");for(let[u,a]of[["붉은 언덕 정상",[9,2,8]],["남쪽 · 분화구 길",[4,16,17,10,18,19]],["북쪽 · 현무암 길",[11,7,15,14,1,13,6,12]]]){let n=document.createElement("h3");n.style.cssText="font-size:14px;color:#ffbe90;margin:16px 0 4px",n.textContent=u,t.append(n);for(let r of a)s(r)}s(-1),document.body.append(t),t.showModal()}return{label:e,route:co,open:o,outlook:c=>le.find((p,s)=>s!==3&&Ie(c.x-p.x,c.z-p.z)<1.3),dispose(){t?.remove()}}}function lr(t){let e=No(t);en(t,e);let o=nn(t,e);Jo(t);let c=Uo(t),p=Zo(t,{height:o,centre:ut,west:Bt,east:It,north:gt,south:Vt}),s=an(),u=t.scene.children.find(l=>l.isDirectionalLight&&l.castShadow),a=u?.target.position.clone(),n=new Xt;function r(l,i,f){u&&(n.set(l,i,f).sub(u.target.position),n.lengthSq()!==0&&(u.target.position.add(n),u.position.add(n),t.renderer.shadowMap.needsUpdate=!0))}return{height:ie,nav:Wo,trail:s,offset:-5.2,photo:le[2],tick(l){let{x:i,y:f,z:d}=t.camera.position;r(Math.round(i/10)*10,Math.round(f/10)*10,Math.round(d/10)*10),p?.(l),c.tick(l)},dispose(){a&&r(a.x,a.y,a.z),c.dispose?.(),s.dispose()}}}worldResult=lr(worldContext);worldResult.schedule={dawn:1798821452791,rise:1798822892791,contact:1798822892791,full:1798823067393,end:1798823493741};
return worldResult}
