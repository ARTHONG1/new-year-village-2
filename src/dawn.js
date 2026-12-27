import * as T from 'three'

const SEA = -2.7

// A periodic field shared by both materials. RG = short-wave slopes,
// B = multi-octave density, A = gaps between adjacent foam cells.
function fieldTexture() {
  const size = 256
  const data = new Uint8ClampedArray(size * size * 4)
  const height = new Float32Array(size * size)
  const density = new Float32Array(size * size)
  let seed = 748913
  const random = () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
    return seed / 4294967296
  }
  const smooth = t => t * t * (3 - 2 * t)
  for (let cells = 4; cells <= 128; cells *= 2) {
    const lattice = Float32Array.from({ length: cells * cells }, () => random() - 0.5)
    const step = cells / size
    const gain = 0.57 ** Math.log2(cells / 4)
    for (let y = 0; y < size; y++) {
      const j = Math.floor(y * step)
      const v = smooth(y * step - j)
      const row = j * cells, next = ((j + 1) % cells) * cells
      for (let x = 0; x < size; x++) {
        const i = Math.floor(x * step), k = (i + 1) % cells
        const u = smooth(x * step - i)
        const a = lattice[row + i] * (1 - u) + lattice[row + k] * u
        const b = lattice[next + i] * (1 - u) + lattice[next + k] * u
        const value = (a + v * (b - a)) * gain
        density[y * size + x] += value
        if (cells >= 16) height[y * size + x] += value
      }
    }
  }

  const points = Float32Array.from({ length: 16 * 16 * 2 }, random)
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const i = y * size + x
      const dx = height[y * size + ((x + 1) & 255)] - height[y * size + ((x - 1) & 255)]
      const dy = height[(i + size) & 65535] - height[(i - size) & 65535]
      let first = 8, second = 8
      for (let j = (y >> 4) - 1; j <= (y >> 4) + 1; j++) {
        for (let k = (x >> 4) - 1; k <= (x >> 4) + 1; k++) {
          const id = 2 * ((j & 15) * 16 + (k & 15))
          const a = k + points[id] - x / 16
          const b = j + points[id + 1] - y / 16
          const dist = a * a + b * b
          second = Math.min(second, Math.max(first, dist))
          first = Math.min(first, dist)
        }
      }
      data[4 * i] = 127.5 + 1230 * dx
      data[4 * i + 1] = 127.5 + 1230 * dy
      data[4 * i + 2] = 127.5 + 160 * density[i]
      data[4 * i + 3] = 330 * (Math.sqrt(second) - Math.sqrt(first))
    }
  }
  const texture = new T.DataTexture(new Uint8Array(data.buffer), size, size)
  texture.wrapS = texture.wrapT = T.RepeatWrapping
  texture.magFilter = T.LinearFilter
  texture.minFilter = T.LinearMipmapLinearFilter
  texture.generateMipmaps = true
  texture.needsUpdate = true
  return texture
}

const output = /* glsl */ `
    gl_FragColor = vec4(radiance, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    // Interleaved gradient noise, at most half an output code value.
    float grain = fract(52.982 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
    gl_FragColor.rgb += (grain - 0.5) / 255.0;
`

const skyVertex = /* glsl */ `
  varying vec3 sight;
  void main() {
    sight = position;
    vec4 clip = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.0);
    gl_Position = clip.xyww;
  }
`

function seaGeometry(low) {
  function axis(start, end, spacing) {
    const a = []
    for (let i = start; i < end; i += spacing) a.push(i)
    a.push(end)
    for (let s = spacing; s < 395; s *= 1.205) {
      a.unshift(a[0] - s)
      a.push(a[a.length - 1] + s)
    }
    return a
  }
  const xs = axis(68, 163, low ? .9 : .51)
  const zs = axis(-91, 72, low ? 1.21 : .73)
  const plane = new T.PlaneGeometry(1, 1, xs.length - 1, zs.length - 1)
  const p = plane.attributes.position
  for (let j = 0; j < zs.length; j++) {
    for (let i = 0; i < xs.length; i++) p.setXYZ(j * xs.length + i, xs[i], SEA, zs[j])
  }
  plane.deleteAttribute('normal')
  plane.deleteAttribute('uv')
  return plane
}

const common = /* glsl */ `
 uniform vec3 sunlight;
 uniform float seconds;
 uniform float quality;
 uniform sampler2D field;
 const vec3 gold = vec3(1.,.486,.084);
 const mat2 wind = mat2(.889,-.458,.458,.889);
 float density(vec2 p){return texture2D(field,p).b;}
 float sq(float x){return x*x;}
 // A low layer of marine mist, direction-dependent in world space. Both
 // hemispheres meet continuously, even if you walk all the way round the pier.
 float vapour(vec3 d){
  vec2 p=d.xz*2.9+vec2(3.1,33.2)*d.y+seconds*vec2(.00041,-.00004);
  return .63*density(p)+.37*density(p*vec2(2.14,3.3));
 }
 // The last few arc minutes are dominated by the same irregular sea mist
 // on both sides of the geometric horizon, not by the edge of the grid.
 vec3 inversion(vec3 d,float mist){
  float towards=pow(max(dot(d.xz,sunlight.xz),0.),3.);
  return mix(vec3(.158,.155,.208),vec3(.453,.147,.045),towards)*(.82+.4*mist);
 }
 vec3 airLight(vec3 d){
  float h=max(d.y,0.),a=length(d-sunlight),east=pow(max(dot(d.xz,sunlight.xz),0.),3.);
  float progress=smoothstep(.055,.164,sunlight.y);
  vec3 blue=mix(vec3(.026,.075,.183),vec3(.169,.244,.391),exp(-5.4*h));
  vec3 low=mix(vec3(.353,.31,.396),vec3(1.014,.263,.019),east);
  float rayleigh=exp(-h*(10.4-2.1*east));
  // The low eastern column has a longer path through aerosol than the zenith.
  vec3 extinction=vec3(1.)-vec3(.09,.21,.62)*east*exp(-sq((h-.108)/.128))*(1.-.5*progress);
  vec3 base=mix(blue*extinction*(1.+.36*progress),low,rayleigh);
  base+=vec3(.25,.068,.013)*exp(-sq((h-.032)/.041))*east;
  base+=mix(vec3(.22,.093,.051),vec3(.405,.191,.026),east)*exp(-4.7*a);
  base+=vec3(.181,.162,.057)*east*smoothstep(.024,.175,h)*exp(-sq(h/.32));
  return base;
 }
`

const skyFragment = /* glsl */ `
 ${common}
 varying vec3 sight;
 // The slant through the cloud layer changes with altitude. Integrate
 // extinction and self-shadow along three to five samples of a sheared bank.
 float cloud(vec2 p, float z){
  vec2 uv=p+vec2(.044,-.029)*z;
  float n=density(uv);
  float wr=density(uv*3.82+.03*z);
  float f=.52*n+.251*wr+.229*density(uv*15.41+vec2(wr*.16,n*.085));
  return smoothstep(.504,.644,f-.12*sq(z));
 }
 void main(){
  vec3 d=normalize(sight);
  float h=max(d.y,0.), a=length(d-sunlight);
  float east=max(0.,dot(d.xz,sunlight.xz));
  float mist=vapour(d);
  vec3 radiance=airLight(d);
  vec2 drift=seconds*vec2(-.00043,.000094);
  vec2 p=wind*d.xz;
  vec2 high=p*vec2(.135,.044)/(h+.091)+drift;
  high.y+=.15*(density(high*.74)-.5);
  float silk=.64*density(high)+.23*density(high*vec2(2.3,5.1))+.13*density(high*vec2(4.7,12.5));
  vec3 ice=mix(vec3(.42,.44,.55),vec3(1.07,.471,.178),east*exp(-2.5*h));
  radiance=mix(radiance,ice,.53*smoothstep(.485,.752,silk)*smoothstep(.025,.25,h));
  vec2 uv=p*vec2(.052,.14)/(h+.082)+drift*2.6+vec2(.23,.48);
  uv.y+=.062*(density(uv*.73)-.5);
  float mass=0.,rim=0.,tr=1.;
  #ifdef LIGHTWEIGHT
   const int STEPS=3;
  #else
   const int STEPS=5;
  #endif
  float count=quality<.72?2.:min(float(STEPS),quality<.85?3.:5.);
  for(int i=0;i<STEPS;i++){
   if(float(i)>=count)break;
   float z=(float(i)+.5)*2./count-1.;
   vec2 q=uv+p*z*.023/(h+.21);
   float rho=cloud(q,z);
   float alpha=1.-exp(-rho*2.3/count);
   float optical=density(q+wind*sunlight.xz*.041+z*.008);
   rim+=tr*alpha*clamp(1.93-2.64*optical-.39*rho,.018,1.);
   mass+=tr*alpha;tr*=1.-alpha;
  }
  vec3 shadow=mix(vec3(.085,.10,.171),vec3(.137,.095,.107),east);
  vec3 fire=mix(vec3(.295,.299,.361),vec3(1.22,.629,.081),east*exp(-2.28*h));
  float masking=smoothstep(.009,.055,h)*mix(.32,1.,smoothstep(.026,.125,a));
  // Wispy, scoured underside. Retain a smaller scale than the integrated
  // density so the brightest fringes are not just blurred cloud outlines.
  float filaments=density(uv*vec2(29.,53.)+vec2(silk,drift.y)-drift*7.);
  float broken=clamp(.79+.54*filaments,.8,1.24);
  radiance=mix(radiance,shadow,masking*mass*.91)+fire*rim*masking*broken;
  radiance+=fire*.054*east*smoothstep(.12,.19,h);
  // A cooler, irregular inversion layer separates the warm gap from the sea.
  float driftMist=density(d.xz*vec2(7.7,10.4)+h*vec2(12.,92.)+drift*.8);
  float bank=1.-smoothstep(-.002,.0045,d.y-.007*(mist+.62*driftMist-.67));
  float fog=smoothstep(.31,.79,mist*.73+.27*driftMist)*exp(-h*54.);
  radiance=mix(radiance,mix(vec3(.156,.157,.201),vec3(.36,.116,.037),east),fog*.77);
  radiance=mix(radiance,mix(vec3(.093,.099,.134),vec3(.215,.063,.029),east),bank*(.28+.46*mist));
  // A veiled solar aureole and a finite photosphere; no screen-space bloom.
  float corona=.44*exp(-8.9*a)+1.26*exp(-31.*a)+2.53*exp(-125.*a);
  float transmission=(1.-.68*mass*masking)*(1.-.38*fog);
  radiance+=corona*gold*transmission;
  float discAngle=length((d-sunlight)*vec3(1.,1.045,1.));
  float aa=max(.00013,.55*fwidth(discAngle));
  float disc=1.-smoothstep(.00695-aa,.00695+aa,discAngle);
  radiance+=vec3(28.,17.,5.3)*disc*transmission;
  float humid=smoothstep(-.002+.0026*(mist-.5),.003+.0038*(mist-.5),d.y);
  radiance=mix(inversion(d,mist),radiance,humid);
  #ifdef PROBE
   radiance=mix(vec3(.047,.052,.068)+vec3(.074,.052,.029)*east,radiance,smoothstep(-.065,.015,d.y));
  #endif
  ${output}
 }
`

// Deep-water dispersion. Independent swell trains, cross sea and shorter
// wind chop have different directions and group velocities; no FFT buffers.
const seaVertex=/* glsl */ `
 uniform float seconds;
 varying vec3 surface;
 varying vec2 gradient;
 varying float breaking;
 void train(vec2 p,vec4 kx,vec4 kz,vec4 amplitude,vec4 offsets,float skew){
  vec4 k=sqrt(kx*kx+kz*kz);
  vec4 theta=kx*p.x+kz*p.y+seconds*sqrt(9.81*k)+offsets;
  vec4 c=cos(theta),s=sin(theta);
  vec4 slope=c*amplitude*(1.+.34*s);
  gradient+=vec2(dot(slope,kx),dot(slope,kz));
  vec4 sideways=skew*c*amplitude/k;
  surface.xz+=vec2(dot(sideways,kx),dot(sideways,kz));
  surface.y+=dot(amplitude,s+.17*(s*s-.5));
  breaking+=dot(amplitude*k,s);
 }
 void main(){
  surface=position;gradient=vec2(0.);breaking=0.;vec2 p=position.xz;
  float D=length(p-cameraPosition.xz);
  float edge=length(max(abs(p-vec2(115.,-9.))-vec2(46.,80.),0.));
  float shelf=1.-smoothstep(11.,93.,edge);
  float g=1.-smoothstep(110.,680.,D);
  train(p,vec4(.234,.372,.478,.303),vec4(.12,-.052,.266,-.288),vec4(.126,.098,.066,.049)*g,vec4(1.,3.,5.,.4),.68);
  train(p,vec4(.812,1.12,.739,1.64),vec4(-.238,.545,.73,.14),vec4(.063,.036,.027,.018)*shelf,vec4(.4,5.,.9,2.2),.52);
  surface.y-=min(1.1,D*D*.00000035);
  gl_Position=projectionMatrix*viewMatrix*vec4(surface,1.);
 }
`

const seaFragment=/* glsl */ `
 ${common}
 varying vec3 surface;
 varying vec2 gradient;
 varying float breaking;
 uniform sampler2D reflection;
 uniform sampler2D wetRocks;
 uniform mat4 mirrorVP;
 const vec2 hand=vec2(120.77,1.79);
 float mirror(vec2 slope,float D){
  vec4 h=mirrorVP*vec4(surface.x,-2.7,surface.z,1.);
  vec2 p=h.xy/max(.001,h.w)*.5+.5;
  vec2 toward=normalize(surface.xz-cameraPosition.xz);
  vec2 offset=vec2(dot(slope,vec2(-toward.y,toward.x)), -dot(slope,toward))*vec2(.184,.5)*min(1.,36./D);
  vec2 uv=p+offset;
  float area=min(min(uv.x,1.-uv.x),min(uv.y,1.-uv.y));
  return textureLod(reflection,uv,1.25+smoothstep(60.,140.,D)).a*smoothstep(0.,.027,area);
 }
 // Interference fronts reach the rocks at different times. Fast inflow,
 // slower dissipation, and old foam cells advected behind the new front.
 float surf(vec2 p,vec2 slope,float wave,float D){
  if(D>155.)return 0.;
  float t=seconds;
  float edge=89.-21.*smoothstep(31.,65.,p.y)+20.*smoothstep(38.,51.,-p.y)+.596*max(-51.-p.y,0.);
  float shore=p.x-edge;
  float wrist=length(p-hand)-1.28;
  vec2 atlas=(p-vec2(52.,-118.))/vec2(128.,256.);
  float edgeFade=smoothstep(0.,.025,min(min(atlas.x,1.-atlas.x),min(atlas.y,1.-atlas.y)));
  float ledge=2.25-3.*textureLod(wetRocks,atlas,0.).r*edgeFade;
  float pockets=density(p*.08+slope*.12+vec2(.04,.002)*t);
  float ebb=density(p*.155+vec2(-.008,.022)*t);
  float run=.49+.51*sin(1.68*t+1.72*shore+4.*ebb+wave*1.8);
  float wash=(1.-smoothstep(.16,5.3,shore+3.6*(pockets-.5)-1.42*run))*smoothstep(-2.5,-.4,shore);
  float splash=sin(2.04*t+2.4*ledge+3.7*pockets)+wave*2.;
  float swellWash=smoothstep(-.75,.17,ledge+.36*run)*(1.-smoothstep(.22,1.42,ledge-.32*splash+.69*(ebb-.5)));
  wash=max(wash*.69,swellWash);
  float impact=sin(2.2*t+wrist*2.9+3.7*pockets);
  wash=max(wash,1.-smoothstep(.04,1.45,wrist+.34*impact+1.7*(ebb-.5)-wave));
  vec2 flow=p+vec2(pockets,ebb)*.78+slope*.34+vec2(.16,.031)*t;
  vec2 foam=texture2D(field,flow*vec2(.23,.159)).ba;
  float bubbles=1.-smoothstep(.015,.275,foam.y);
  float remnant=1.-smoothstep(.04,.21,texture2D(field,flow*.72-vec2(.07,.026)*t).a);
  float lace=.3*bubbles+.185*remnant+.22*foam.x+.2*pockets+.14*ebb;
  float residue=wash*smoothstep(.45,.98,.428*wash+lace+.33*wave);
  float caps=smoothstep(.164,.294,breaking+.089*(pockets-.5)) * smoothstep(.35,.64,ebb);
  return clamp(residue*(.4+.6*bubbles)+caps*lace,0.,1.)*(1.-smoothstep(86.,150.,D));
 }
 void main(){
  vec3 delta=surface-cameraPosition;
  float D=length(delta),t=seconds;
  vec3 ray=delta/D;
  vec2 p=surface.xz,q=wind*p;
  // Mip-filter wind bands with different advection, direction and warp.
  // Gradients in wind coordinates are rotated back to world coordinates.
  vec2 drift=vec2(.032,-.003)*t;
  float farMix=smoothstep(68.,226.,D);
  vec2 trunk=texture2D(field,q*vec2(.014,.009)+drift*.55).rg-.5;
  // A short wave may move almost a whole texel in a phone frame. Integrate
  // the unresolved band as roughness rather than sampling its peaks at 30Hz.
  #ifdef LIGHTWEIGHT
   const float bias=.74,unresolved=.0027;
  #else
   const float bias=.18,unresolved=.00049;
  #endif
  // Cross-wind wavelets shear the long crests. Varying the transverse
  // wavelength avoids a stack of parallel highlights in the telephoto view.
  vec2 mid=texture2D(field,(q+trunk*.45)*vec2(.058,.047)+drift*1.32,-.38+bias).rg-.5;
  vec2 shortWave=texture2D(field,(q+trunk.yx*.126)*vec2(.146,.171)+drift*2.05,-.52+bias).rg-.5;
  vec2 capillary=texture2D(field,(wind*q)*vec2(.34,.47)+vec2(.071,.022)*t,-.44+bias).rg-.5;
  vec2 swell=gradient+trunk*vec2(.165,.103)*wind;
  #ifdef LIGHTWEIGHT
   vec2 ripples=mid*vec2(.258,.194)+shortWave*vec2(.206,.161)+capillary*vec2(.092,.085);
  #else
   vec2 ripples=mid*vec2(.291,.206)+shortWave*vec2(.285,.198)+capillary*vec2(.154,.123);
   ripples+=(texture2D(field,q*vec2(.59,.861)+drift*3.7,-.36).rg-.5)*vec2(.107,.101);
  #endif
  vec2 slope=swell+ripples*wind;
  vec3 n=normalize(vec3(-slope.x,1.,-slope.y)),r=reflect(ray,n);
  float facing=clamp(dot(n,-ray),0.,1.);
  float fresnel=.027+.973*pow(1.-facing,5.);
  float up=smoothstep(-.025,.165,r.y);
  float side=length(normalize(ray.xz)-normalize(sunlight.xz));
  float facingSun=exp(-6.6*side);
  vec3 sea=mix(vec3(.010,.020,.036),vec3(.026,.079,.098),clamp(.41+(surface.y+2.7)+1.4*dot(n,sunlight),0.,1.));
  vec3 sky=airLight(normalize(vec3(r.x,abs(r.y)+.068,r.z)));
  float trough=clamp(.8+2.15*dot(swell,normalize(sunlight.xz))+.56*breaking,.29,1.21);
  vec3 water=mix(sea,sky*(.51+.31*up),(.12+.74*fresnel)*(.12+.88*up))*trough;
  // Broaden the solar BRDF by the unresolved normal variance instead of
  // thresholding single-pixel highlights. Short and broad lobes conserve a
  // continuous field of broken gold through the foreground.
  vec3 err=r-sunlight;
  float foot=clamp(length(fwidth(p)),0.,1.7);
  float variance=.00056+unresolved+.0013*smoothstep(.024,.31,foot)+.00175*farMix;
  float d2=dot(err,err);
  float points=exp(-d2/variance)*(.0082/variance);
  float streak=exp(-d2/(.0062+.01*farMix))*.39;
  // Unresolved tilted facets still catch light at the foot of a swell.
  // Broadening is governed by footprint and approach, not screen position.
  float nearLobe=smoothstep(.065,.225,-ray.y);
  float flake=dot(mid,vec2(.87,.35))+.59*shortWave.x+.29*capillary.y;
  float facet=smoothstep(.023,.423,flake+.21*dot(swell,normalize(ray.xz)));
  float coronaPath=exp(-sq(side/(.075+.048*nearLobe)))*(.019+1.19*facet*(.34+nearLobe));
  water+=gold*(points+streak+coronaPath)*(.21+.79*sqrt(fresnel))*trough;
  float reflectionWeight=mirror(slope,D);
  water=mix(water,vec3(.011,.012,.016),reflectionWeight*(.49+.37*fresnel)*(1.-.48*facet));
  // The long-way footprint eventually spans many metres per pixel. Use a
  // cylindrical, continuous angular spectrum then, not flat fog-colour bands.
  vec2 band=ray.xz*vec2(5.8,6.7)+vec2(3.8,52.)*ray.y;
  float l=density(band+vec2(.003,.017)*t);
  vec3 fine=texture2D(field,band*vec2(1.76,2.5)+vec2(.012,.044)*t).rgb-.5;
  vec2 chop=texture2D(field,ray.xz*vec2(13.2,17.1)+vec2(7.,32.)*ray.y+vec2(.002,.023)*t,-.64).rg-.5;
  float facets=1.7*chop.x+.94*chop.y+1.35*fine.z+1.47*(l-.5)+1.26*breaking;
  float seaGrain=clamp(.81+facets,.15,1.94);
  vec3 offshore=mix(vec3(.039,.058,.091),vec3(.087,.048,.04),facingSun);
  offshore+=gold*(.052*facingSun+exp(-sq(side/.053))*(.186+1.27*smoothstep(.06,.82,facets)));
  float mist=vapour(ray);
  float haze=clamp(.15+.44*mist+.09*sin(ray.z*74.+l*2.),.12,.65);
  offshore=offshore*seaGrain+vec3(.045,.029,.025)*haze;
  // Extinction on the last stretch is strongest where sea fog is thick.
  // Keep the angular pattern shared across both sides of the horizon.
  float air=smoothstep(425.,1610.,D*(.59+mist));
  float edge=min(-.0036,-.0082+.0046*(mist-.5)+.0013*facets);
  float veil=smoothstep(edge,-.003,ray.y);
  water=mix(water,offshore,farMix);
  water=mix(water,inversion(ray,mist),mix(.46*air,1.,veil));
  float foam=surf(p,slope,surface.y+2.7,D);
  vec3 spume=mix(vec3(.222,.269,.33),vec3(.84,.57,.309),clamp(.29+2.7*dot(n,sunlight),0.,1.));
  vec3 radiance=mix(water,spume,foam);
  ${output}
 }
`

export function dawn(scene,sun,low,seconds=new T.Uniform(0),wetRocks=null){
 const quality=new T.Uniform(low?.78:1)
 const uniforms={seconds,quality,sunlight:new T.Uniform(sun),field:new T.Uniform(fieldTexture())}
 const defines=low?{LIGHTWEIGHT:1}:{}
 const sky=new T.Mesh(new T.BoxGeometry(),new T.ShaderMaterial({uniforms,defines,vertexShader:skyVertex,fragmentShader:skyFragment,side:T.BackSide,depthWrite:false}))
 const sea=new T.Mesh(seaGeometry(low),new T.ShaderMaterial({uniforms:{...uniforms,wetRocks:new T.Uniform(wetRocks),reflection:new T.Uniform(null),mirrorVP:new T.Uniform(new T.Matrix4())},defines,vertexShader:seaVertex,fragmentShader:seaFragment}))
 sky.name='Dawn sky';sea.name='East Sea';sky.frustumCulled=sea.frustumCulled=false
 sea.renderOrder=900;sky.renderOrder=901;scene.add(sky,sea)
 const update=(t,camera,scale=1)=>{seconds.value=t;quality.value=low?Math.min(.78,scale):scale}
 return Object.assign(update,{sky,sea})
}
