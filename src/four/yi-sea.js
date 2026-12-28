import * as T from 'three'
import {sunAt} from '../solar.js'

// South-east opening. Each crest samples this same sky along its reflected
// view ray. No cubemap, canvas capture or second render pass for the water.
const air = `
uniform float clock, day, dusk;
uniform vec3 sun;
varying vec3 world;
float hash21(vec2 p){
  vec3 q=fract(p.xyx*vec3(.1031,.1030,.0973));
  q+=dot(q,q.yzx+33.33);
  return fract((q.x+q.y)*q.z);
}
float field(vec2 p){
  vec2 i=floor(p); vec2 f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(hash21(i),hash21(i+vec2(1,0)),f.x),mix(hash21(i+vec2(0,1)),hash21(i+1.),f.x),f.y);
}
vec3 sky(vec3 ray){
  float y=max(ray.y,0.);
  vec3 zenith=mix(vec3(.005,.012,.045),vec3(.038,.18,.42),day);
  vec3 horizon=mix(vec3(.047,.096,.18),vec3(.67,1.04,1.4),day);
  horizon=mix(horizon,vec3(1.17,.46,.18),dusk*.83);
  vec3 col=mix(horizon,zenith,1.-exp(-y*6.));
  float d=length(ray-sun);
  col+=vec3(1.24,.42,.14)*exp(-7.*d)*dusk;
  col+=vec3(.66,.51,.31)*day*exp(-13.*d);
  return col;
}
vec3 finishSun(vec3 ray){
  float d=length(ray-sun);
  return vec3(10.,7.,4.)*smoothstep(-.07,.015,sun.y)*((1.-smoothstep(.013,.015,d))+exp(-d*50.)*.34);
}
`
const finish = `
  gl_FragColor=vec4(col,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`

export function shoreline(ctx) {
  const {scene,low} = ctx
  const vector = new T.Vector3(), uniforms = {
    sun: {value:vector}, clock:{value:0}, day:{value:0}, dusk:{value:0}
  }
  const dome = new T.Mesh(new T.SphereGeometry(211,32,16), new T.ShaderMaterial({
    uniforms, side:T.BackSide, depthWrite:false,
    vertexShader:`varying vec3 world;
    void main(){world=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:air + `
    void main(){
      vec3 ray=normalize(world-cameraPosition);
      vec3 col=sky(ray);
      vec2 q=ray.xz/(max(ray.y,.0)+.044)*vec2(.73,1.6);
      q.x+=clock*.018;
      float clouds=field(q)*.55+field(q*2.4)*.27+field(q*5.)*.13+field(q*11.)*.05;
      float cover=smoothstep(.45,.79,clouds)*smoothstep(.0,.09,ray.y);
      col=mix(col,mix(vec3(.07,.1,.17),mix(vec3(1.5,1.46,1.4),vec3(1.42,.59,.32),dusk),day),cover*.65);
      col+=finishSun(ray)*(1.-.67*cover);
      vec2 stars=ray.xy*240.;float s=hash21(floor(stars));
      col+=vec3(.78,.86,1.)*step(.989,s)*(1.-smoothstep(.0,.25,length(fract(stars)-.5)))*(1.-day)*smoothstep(.04,.2,ray.y);
  ` + finish
  }))
  dome.renderOrder = -2
  scene.add(dome)

  // Squared depth spacing spends vertices in the near surf, not at the horizon.
  const g = new T.PlaneGeometry(1,1,low?72:144,low?60:108), p = g.attributes.position
  for (let i=0; i<p.count; i++) {
    const z = -1.2 - 134*(p.getY(i)+.5)**2
    p.setXYZ(i,p.getX(i)*(16-z*2.6),-2.34,z)
  }
  const water = new T.Mesh(g, new T.ShaderMaterial({uniforms,
    vertexShader:`uniform float clock;varying vec3 world;
      void main(){
        world=position;
        world.y+=.114*sin(.61*world.x+world.z*1.7-clock*1.8)+.08*sin(world.z*3.1-world.x*.45-clock*2.1);
        gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
      }`,
    fragmentShader:air + `
      void main(){
        vec3 toEye=normalize(cameraPosition-world);
        vec2 p=world.xz;
        float t=clock;
        vec2 ripple=vec2(field(p*vec2(1.52,5.)+vec2(.32,-1.)*t),field(p*vec2(2.35,6.1)+vec2(-.6,-1.8)*t))-.5;
        vec2 slope=vec2(.61,1.7)*.114*cos(.61*p.x+p.y*1.7-t*1.8)+vec2(-.45,3.1)*.08*cos(p.y*3.1-p.x*.45-t*2.1);
        vec3 N=normalize(vec3(-slope.x,1.,-slope.y)+.45*ripple.xyy*vec3(.8,0.,1.));
        vec3 ray=reflect(-toEye,N);
        ray.y=abs(ray.y);
        float facing=clamp(dot(N,toEye),0.,1.);
        vec3 deep=mix(vec3(.005,.025,.043),vec3(.012,.135,.165),day);
        float glimmer=length(sun-ray);
        vec3 flash=vec3(7.,4.2,2.)*exp(-18.*glimmer)*smoothstep(-.03,.05,sun.y);
        vec3 col=mix(deep,sky(ray),.13+.65*pow(1.-facing,3.5))+flash+finishSun(ray);
        col*=.84+.16*sin(p.y*2.3+.43*p.x-clock*2.45);
        float crest=smoothstep(-2.23,-2.125,world.y+.1*ripple.y);
        col+=vec3(.33,.47,.48)*crest*(.17+.83*day);
        col=mix(col,sky(normalize(world-cameraPosition)),smoothstep(50.,157.,-p.y)*.84);
    ` + finish
  }))
  scene.add(water)

  // Jagged wet basalt, with air perspective on further headlands.
  const shape = new T.DodecahedronGeometry(1,low ? 0 : 1)
  const vertices = shape.attributes.position
  for (let i=0;i<vertices.count;i++) {
    const x=vertices.getX(i),z=vertices.getZ(i),y=vertices.getY(i)
    vertices.setXYZ(i,x+.23*y,y*(1+.19*Math.sin(6*x+8*z)),z)
  }
  shape.computeVertexNormals()
  const dry = ctx.material('stone',0x313c40)
  dry.roughness = .29
  const ridge = new T.MeshStandardMaterial({color:0x465565,roughness:.98})
  function rocks(material, n, far) {
    const mesh = new T.InstancedMesh(shape,material,n)
    const o=new T.Object3D()
    for(let i=0;i<n;i++) {
      const k = far ? 4.7 : 1
      const x = (i%2 ? 1 : -1)*(4 + .39 * i)*k, z=far ? -52 + 8*Math.cos(i) : -7 - .87*i
      o.position.set(x,-2.64-.19*k,z)
      o.rotation.set(.15*Math.cos(i*5),i*1.14,.3*Math.sin(i))
      const h = far ? .69 + .24*Math.cos(i*2.7) : .49+.61*Math.cos(i*1.8)**2
      o.scale.set(k*(1.7+Math.sin(i)),k*h,k*1.72)
      o.updateMatrix()
      mesh.setMatrixAt(i,o.matrix)
    }
    scene.add(mesh)
  }
  rocks(dry,24,false)
  rocks(ridge,18,true)
  let previous = -Infinity
  return (t,ms) => {
    uniforms.clock.value = t
    if (Math.abs(ms-previous) > 5000) {
      previous = ms
      const s=sunAt(ms), az=s.yaw-.42
      vector.set(Math.sin(az)*Math.cos(s.apparent),s.y,-Math.cos(az)*Math.cos(s.apparent))
      uniforms.day.value = T.MathUtils.smoothstep(s.y,-.14,.21)
      uniforms.dusk.value = Math.exp(-((s.y/.23)**2))*T.MathUtils.smoothstep(s.y,-.18,-.02)
    }
    return uniforms
  }
}
