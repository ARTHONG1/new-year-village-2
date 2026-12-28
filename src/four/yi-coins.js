import * as T from 'three'
import {R, H} from './yi-throw.js'

// Continuous cross-section: square punch, raised collar, sunken field, rounded lip.
// Hand-built rings keep the hole, even when the coin is seen from its edge.
function blank(segments) {
  const shape = [
    [.068, -.023, 1], [.068, .023, 1], [.071, .031, 1], [.083, .031, 1],
    [.087, .022, 1], [.15, .022, 0], [R-.045, .022, 0], [R-.039, .031, 0],
    [R-.033, H, 0], [R-.012, H, 0], [R-.003, H-.006, 0], [R, .016, 0], [R, -.016, 0]
  ]
  for (let i = 10; i > 0; i--) {
    const [r, y, f] = shape[i]
    if (i !== 1) shape.push([r, -y, f])
  }
  const pts = [], colors = [], uv = [], indices = []
  const geom = new T.BufferGeometry()
  for (let j = 0; j < shape.length; j++) {
    const [r, y, square] = shape[j]
    for (let i = 0; i < segments; i++) {
      const a = i / segments * Math.PI * 2, x = Math.cos(a), z = Math.sin(a)
      const d = square ? r / Math.max(Math.abs(x), Math.abs(z)) : r * (1 + .003 * Math.sin(17*a) + .002 * Math.sin(7*a))
      pts.push(x*d, y, z*d)
      uv.push(.5+x*d*1.52, .5+z*d*1.52)
      const recessed = Math.abs(y) < .026
      const wear = .95 + .09*Math.sin(16*a+3*j) + .14*Math.cos(5*a-2*j)
      if (recessed) {
        const dark = r === .15 ? .42 : .24
        const oxide = Math.max(0, .5 * Math.sin(a*8+j) * Math.sin(a*4-j))
        colors.push(wear*dark*(1-oxide), wear*dark*(1+oxide), wear*dark*(1+oxide*2.8))
      } else colors.push(1.18*wear, 1.17*wear, 1.12*wear)
      const left = j*segments, right = (j+1)%shape.length*segments, next = (i+1)%segments
      indices.push(left+i, left+next, right+i, right+i, left+next, right+next)
    }
  }
  geom.setAttribute('position', new T.Float32BufferAttribute(pts, 3))
  geom.setAttribute('color', new T.Float32BufferAttribute(colors, 3))
  geom.setAttribute('uv', new T.Float32BufferAttribute(uv, 2))
  geom.setIndex(indices)
  geom.computeVertexNormals()
  return geom
}

// Cast relief, not text textures: stylised 常 平 通 寶, and a single crescent
// with a constellation on the reverse. Stroke coordinates use a 12x12 grid.
const seal = [
  '1032 6063 B193 1513B3B5 4547979545 676C 2B28A8AB',
  '11B1 2345 A385 616C 07C7',
  '0022 0525280A 282A5BBB 41B177 6574 45B5BA 454A 4878B8 756A',
  '5061 0302B2B3 1454 2545 1656 3136 8475 84B4 8586B6 9594 272AAAA727 28A8 29A9 4A1C 8ABC'
]

function relief() {
  const pos = [], index = []
  function stroke(x0, z0, x1, z1, w, side) {
    const d = Math.hypot(x1-x0, z1-z0) || 1
    const dx = (x1-x0)/d, dz = (z1-z0)/d
    const i = pos.length/3
    for (const [x,z] of [[x0-dx*w*.55, z0-dz*w*.55], [x1+dx*w*.4,z1+dz*w*.4]]) {
      for (const [offset, height] of [[-1,.021],[-.56,.029],[.48,.029],[1,.021]]) {
        pos.push(x-dz*w*offset, height*side, z+dx*w*offset)
      }
    }
    for (let k = i; k < i+3; k++) {
      if (side > 0) index.push(k,k+1,k+4,k+4,k+1,k+5)
      else index.push(k,k+4,k+1,k+4,k+5,k+1)
    }
  }
  const centers = [[0,-.186],[0,.186],[.183,0],[-.183,0]]
  for (let i = 0; i < seal.length; i++) {
    const [x,z] = centers[i]
    for (const path of seal[i].split(' ')) {
      const p = [...path].map(c => (parseInt(c, 16) - 6)*.012)
      for (let j=2; j<p.length; j+=2) stroke(x+p[j-2],z+p[j-1],x+p[j],z+p[j+1],i===1?.009:.007,1)
    }
  }
  for (let i=0; i<32; i++) {
    const a = (i-16)*.085, b = a+.085
    stroke(.209*Math.sin(a),-.209*Math.cos(a),.209*Math.sin(b),-.209*Math.cos(b),.005+.032*Math.cos(a),-1)
  }
  for (const [x,z] of [[0,.19],[.132,.138],[-.132,.138]]) {
    for (let i=0; i<8; i++) {
      const a = i*Math.PI/4
      stroke(x,z,x+.024*Math.cos(a),z+.024*Math.sin(a),.011,-1)
    }
  }
  const g = new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
  g.setIndex(index)
  g.computeVertexNormals()
  return g
}

export function coins(ctx) {
  const {scene, low, material} = ctx
  const metal = material('brass', 0xd09a4c)
  metal.vertexColors = true
  metal.roughness = .43
  metal.metalness = .78
  const reliefMetal = new T.MeshStandardMaterial({color:0xffc36d,metalness:.73,roughness:.36, side:T.DoubleSide})
  const body = blank(low ? 48 : 88), design = relief()
  const shadow = new T.PlaneGeometry(.84,.84).rotateX(-Math.PI/2)
  const soft = new T.ShaderMaterial({
    vertexShader:`varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`varying vec2 v;void main(){float r=length(v-.5);float a=(1.-smoothstep(.31,.5,r))*smoothstep(.035,.095,r);gl_FragColor=vec4(.03,.013,.004,a*.73);}`,
    transparent:true, depthWrite:false
  })
  const list = [0,1,2].map(i => {
    const mesh = new T.Mesh(body, metal)
    mesh.name = `yi-coin-${i}`
    mesh.castShadow = mesh.receiveShadow = true
    mesh.add(new T.Mesh(design,reliefMetal))
    const shade = new T.Mesh(shadow,soft)
    scene.add(mesh,shade)
    return {mesh,shade}
  })
  return poses => {
    list.forEach(({mesh,shade}, i) => {
      const {p, q} = poses[i]
      if (Array.isArray(p)) {
        mesh.position.fromArray(p)
        mesh.quaternion.fromArray(q)
      } else {
        mesh.position.copy(p)
        mesh.quaternion.copy(q)
      }
      shade.position.set(mesh.position.x,.0018,mesh.position.z)
      shade.visible = mesh.position.y < .11
    })
  }
}
