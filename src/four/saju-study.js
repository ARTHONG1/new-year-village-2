import * as T from 'three'
import {inkPage} from './saju-ink.js'

const pi = Math.PI, half = pi / 2, mix = T.MathUtils.lerp
const smooth = (x, a = 0, b = 1) => T.MathUtils.smoothstep(x, a, b)
const pageWidth = 4, pageDepth = pageWidth * 780 / 1440, surface = .041
const grain = 0x6ec725

function softShadow() {
  const c = document.createElement('canvas'); c.width = c.height = 96
  const pen = c.getContext('2d'), g = pen.createRadialGradient(48, 48, 0, 48, 48, 48)
  g.addColorStop(0, '#180d08e9'); g.addColorStop(.55, '#180d08b5'); g.addColorStop(1, '#180d0800')
  pen.fillStyle = g; pen.fillRect(0, 0, 96, 96)
  const map = new T.CanvasTexture(c); map.colorSpace = T.SRGBColorSpace
  return new T.MeshBasicMaterial({map, opacity: .78, transparent: true, depthWrite: false})
}

// Paper lantern: a darker hem at each end, irregular fibres and plum-shadow cutwork.
function lanternPaper() {
  const c = document.createElement('canvas'); c.width = 384; c.height = 512
  const pen = c.getContext('2d'), g = pen.createLinearGradient(0, 0, 0, 512)
  for (const [y, color] of [[0,'#a53f19'],[.17,'#f99239'],[.52,'#ffdea0'],[.79,'#ffb65e'],[1,'#a34411']]) g.addColorStop(y, color)
  pen.fillStyle = g; pen.fillRect(0, 0, 384, 512)
  for (let i = 0; i < 4600; i++) {
    pen.fillStyle = i % 2 ? '#63282218' : '#ffe9ce24'
    pen.fillRect((i * 231.783) % 384, (i * 11.07) % 512, 1.5, 2 + i % 10)
  }
  pen.strokeStyle = '#70291780'; pen.lineWidth = 5
  pen.beginPath(); pen.moveTo(0, 455); pen.bezierCurveTo(150, 391, 163, 194, 353, 144)
  pen.moveTo(166, 299); pen.lineTo(146, 232); pen.lineTo(158, 153); pen.moveTo(148, 329); pen.lineTo(249, 338); pen.lineTo(364, 298); pen.stroke()
  for (const [x,y] of [[148,209],[283,168],[110,360],[321,315],[202,259],[159,141]]) {
    pen.fillStyle = '#9f2b1ca8'
    for (let a = 0; a < 5; a++) {
      const t = 2 * pi * a / 5
      pen.beginPath(); pen.arc(x + 14 * Math.cos(t), y + 14 * Math.sin(t), 11, 0, 7); pen.fill()
    }
    pen.fillStyle = '#fff4c5'; pen.beginPath(); pen.arc(x, y, 7, 0, 7); pen.fill()
  }
  const tex = new T.CanvasTexture(c); tex.colorSpace = T.SRGBColorSpace
  tex.wrapS = T.RepeatWrapping; tex.repeat.x = 4
  return tex
}

function studioLights(scene, low) {
  const sun = new T.DirectionalLight(0xffdfa1, 3.75)
  sun.position.set(-4.7, 5.1, -6); sun.target.position.set(0, 0, .3)
  const area = 4.55, pixels = low ? 512 : 1024
  Object.assign(sun.shadow.camera, {left:-area,right:area,top:area,bottom:-area,near:.1,far:16})
  sun.shadow.camera.updateProjectionMatrix(); sun.castShadow = true
  sun.shadow.mapSize.set(pixels, pixels); sun.shadow.normalBias = .013; sun.shadow.bias = -.00025; sun.shadow.radius = 2.4
  const reflected = new T.DirectionalLight(0xffe7c3, .85); reflected.position.set(3, 4, 2)
  const flame = new T.PointLight(0xff922f, 5.6, 5.4, 2); flame.position.set(-2.54, .99, -.7)
  scene.add(sun, sun.target, reflected, flame, new T.HemisphereLight(0xffecd3, 0x613025, .83))
  return flame
}

export function study(ctx) {
  const {scene, low, canvas, camera, ornament, reduced, signal, material} = ctx
  let seed = grain
  const rand = () => ((seed = Math.imul(1664525, seed) + 1013904223 >>> 0) / 4294967296)
  const flame = studioLights(scene, low)
  scene.background = new T.Color(0x311f17)
  const ink = inkPage(low)
  const stone = material('stone', 0x3e3a37, 2, 1), gold = material('brass', 0xe8ae52)
  const pine = material('wood', 0xffffff, 3, 1), end = material('end', 0xbd7133)
  const wood = material('wood', 0x522316), pale = material('paper', 0xffedcc)
  const silk = material('cloth', 0xffffff), white = new T.MeshStandardMaterial({roughness:.52})
  const celadon = new T.MeshStandardMaterial({color:0x6da89b, roughness:.18, metalness:.08})
  const inkBlack = new T.MeshStandardMaterial({color:0x121019, roughness:.105, metalness:.26})
  const jade = material('cloth', 0x1c5251, 5, 4), dark = 0x572618, red = 0x8b4331
  const glaze = new T.MeshStandardMaterial({color:0x8b1d14, roughness:.22})
  const cloth = material('cloth', 0x963629, 2, 3)
  const contactMat = softShadow(), contactPlane = new T.PlaneGeometry()
  const cube = new T.BoxGeometry(), pipe = new T.CylinderGeometry(.5, .5, 1, low ? 10 : 16)
  const bead = new T.SphereGeometry(.5,low ? 6 : 9,low ? 4 : 6)
  const batches = new Map(), tmp = new T.Object3D()
  function object(parent, geo, mat, x, y, z, cast = true) {
    const m = new T.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = cast; m.receiveShadow = true; parent.add(m); return m
  }
  function group(parent, x, y, z) {
    const root = new T.Group(); root.position.set(x, y, z); parent.add(root); return root
  }
  function contact(root, x, y, z, sx, sz) {
    const shadow = object(root, contactPlane, contactMat, x, y, z, false)
    shadow.rotation.x = -half; shadow.scale.set(sx,sz,1); return shadow
  }
  // Reused timbers, latticework, binding threads, blossoms and metalwork share draw calls.
  function place(geo, mat, color, x, y, z, sx, sy, sz, ry = 0, rz = 0, rx = 0) {
    tmp.position.set(x, y, z); tmp.scale.set(sx,sy,sz); tmp.rotation.set(rx,ry,rz,'YXZ'); tmp.updateMatrix()
    const key = geo.id + ':' + mat.id
    if (!batches.has(key)) batches.set(key, {geo, mat, items:[]})
    batches.get(key).items.push([tmp.matrix.clone(), new T.Color(color)])
  }
  const box = (...a) => place(cube, ...a), rod = (...a) => place(pipe, ...a)
  function flush() {
    for (const {geo, mat, items} of batches.values()) {
      const batch = new T.InstancedMesh(geo, mat, items.length)
      items.forEach(([matrix, color], i) => { batch.setMatrixAt(i, matrix); batch.setColorAt(i, color) })
      batch.computeBoundingSphere(); batch.castShadow = geo !== bead; batch.receiveShadow = true; scene.add(batch)
    }
    batches.clear()
  }
  function turned(root, mat, path, x, y, z, n = low ? 20 : 36, cast = true) {
    return object(root, new T.LatheGeometry(path.map(([r,v]) => new T.Vector2(r,v)), n), mat, x, y, z, cast)
  }
  function spindle(root, mat, x, y, z, diameter, height) {
    const m = ornament(mat); m.position.set(x,y,z); m.scale.set(diameter,height,diameter)
    m.castShadow = m.receiveShadow = true; root.add(m); return m
  }
  // Rear sliding doors are luminous hanji, not a painted shadow. The solar key passes
  // through the diffusion layer, while the solid muntins cast onto the desk and scroll.
  const diffuser = material('paper', 0xeab579,5,3)
  diffuser.emissive.setHex(0xffbb6c); diffuser.emissiveIntensity = .64
  object(scene, new T.PlaneGeometry(7.7, 5.65), diffuser, -2.48, 1.72, -3.84, false)
  for (let j = 0; j < 4; j++) {
    const mid = .26 - j * 1.79
    box(pine,dark,mid - .895,1.62,-3.63,.155,5.8,.28)
    for (let u = -2; u <= 2; u++) box(pine,red,mid + u*.302,1.7,-3.71,.049,5.3,.092)
    for (let k = -1; k < 7; k++) {
      const y = k * .84 + .13
      for (const dy of [0,.14]) box(pine,dark,mid,y+dy,-3.686,1.73,.049,.11)
      if (!low || j < 2) for (const x of [-.45,.45]) {
        box(pine,dark,mid+x,y+.49,-3.685,.034,.68,.08)
        box(pine,dark,mid+x,y+.49,-3.685,.30,.035,.08)
      }
    }
    for (const y of [.02,2.6,4.28]) box(pine,dark,mid,y,-3.65,1.8,.126,.196)
    rod(gold,0xffffff,mid+.72,.54,-3.52,.13,.035,.13,0,0,half)
  }
  for (const sign of [-1,1]) box(pine,dark,sign * 6.05,1.8,-.2,.25,6,8)
  box(pine,dark,0,4.62,-1.7,12,.33,.4)
  box(pine,0x31150f,0,-1.35,0,12.2,.24,9.8)
  box(pine,0x492219,3.65,1.56,-3.81,5,5.55,.24)
  for (let j = 0; j < 4; j++) {
    const x = 1.19 + 1.56*j
    box(pine,red,x,1.48,-3.18,.113,5.16,1.03)
    box(pine,dark,x,1.48,-2.61,.153,5.16,.085)
  }
  rod(pine,0x6e2e1b,1.04,1.5,-3.27,.36,5.3,.36)
  for (let row = 0; row < 4; row++) {
    const y = -.04 + row * .856
    box(pine,red,3.5,y,-3.18,4.77,.091,1.08)
    box(pine,dark,3.5,y-.04,-2.592,4.77,.14,.092)
    box(gold,0x936739,3.5,y-.02,-2.539,4.77,.014,.011)
    for (let cell = 0; cell < 3; cell++) {
      const x = 1.965 + 1.56 * cell
      if ((cell + row) % 4 === 0) {
        for (let dir of [-1,1]) {
          box(pine,0x793620,x + dir*.346,y+.427,-2.815,.671,.728,.35)
          box(pine,0x502016,x + dir*.346,y+.427,-2.625,.54,.575,.039)
          box(gold,0xe3ab77,x + dir*.098,y+.46,-2.589,.102,.147,.03)
          rod(gold,0xffde91,x + dir*.098,y+.46,-2.547,.058,.067,.058,0,0,half)
        }
        continue
      }
      let h = y + .048
      for (let b = 0; b < 5 + (cell + row) % 2; b++) {
        const shift = x - .06 + rand() * .12, width = .85 + rand() * .4, depth = -.06 + rand() * .12 - 2.69
        const thickness = .056 + rand()*.037, color = [0x233a40,0x563e2b,0x834834,0x495f5a,0x8a682e][(row*3+cell+b)%5]
        box(pale,0xdfb983,shift,h + .015 + thickness/2,depth-.32,width,thickness,.64)
        for (const dy of [0,thickness+.02]) box(silk,color,shift,h+dy,depth-.31,width+.04,.019,.67)
        box(silk,color,shift-width*.46,h+thickness*.5+.01,depth,.12,thickness,.045)
        if (!low) for (let i=1; i<=3; i++) box(silk,0xe3c387,shift-width*.47+.026*i,h+.011+thickness/2,depth+.026,.009,thickness+.04,.01)
        h += thickness+.033
      }
    }
  }
  // Broad low desk, mitred cherry surround, separate end grain and inset writing felt.
  const deskWood = material('wood',0x9f5532,5,1)
  for (let n=0; n<6; n++) {
    const z = (n-2.5) * .79
    box(deskWood, [0xe6d4c1,0xdbb99c,0xfceee0,0xfdf5e5,0xfffbf2,0xe1cab2][n],0,-.104,z,8.4,.208,.786)
    for (const d of [-1,1]) box(end,0xe7bf96,4.201*d,-.105,z,.016,.2,.782)
  }
  for (const z of [-2.394,2.394]) {
    box(pine,dark,0,-.08,z,8.59,.192,.085); box(gold,0xd3a26c,0,-.028,z,8.6,.012,.092)
  }
  box(pine,dark,0,-.28,0,8.28,.20,4.55)
  box(jade,0xffffff,0,.013,0,4.86,.024,2.96)
  for (const d of [-1,1]) {
    for (const pad of [.061,.091]) {
      box(gold,0xa89b70,0,.026,d*(1.48-pad),4.86-pad*2,.002,.009)
      box(gold,0xb19467,d*(2.43-pad),.026,0,.009,.002,2.96-pad*2)
    }
    for (const e of [-1,1]) {
      for (let k=0; k<2; k++) {
        box(gold,0xceaa71,d*2.267,.027,e*1.315,.109+k*.043,.002,.109+k*.043,.785)
        box(jade,0xffffff,d*2.267,.028+k*.001,e*1.315,.095+k*.044,.002,.095+k*.044,.785)
      }
    }
  }
  // Octagonal lantern with an openwork double cornice and turned finial.
  const lx = -2.57, lz = -.70
  contact(scene,lx,.002,lz,1.72,1.65)
  turned(scene,wood,[[0,0],[.55,0],[.55,.09],[.50,.11],[.442,.18],[.42,.26],[.49,.275],[.49,.33],[0,.33]],lx,0,lz,8)
  turned(scene,gold,[[.51,.103],[.52,.128],[.47,.155]],lx,0,lz,8)
  const shade = material('paper',0xc06d2c,3,3)
  shade.emissiveMap = lanternPaper(); shade.emissive.setHex(0xfff2cc); shade.emissiveIntensity = 2
  turned(scene,shade,[[.424,.318],[.434,.54],[.434,1.31],[.424,1.53]],lx,0,lz,8,false)
  for (let i = 0; i<8; i++) {
    const a = pi*i/4, dx = Math.sin(a), dz = Math.cos(a)
    box(pine,dark,lx+.441*dx,.929,lz+.441*dz,.05,1.23,.049,a)
    for (const y of [.424,1.42]) rod(gold,0xffda88,lx+.442*dx,y,lz+.442*dz,.077,.064,.077)
  }
  for (const y of [.36,.48,1.36,1.482]) turned(scene,wood,[[.436,0],[.454,.007],[.454,.034],[.436,.049]],lx,y,lz,8)
  turned(scene,wood,[[0,0],[.49,0],[.49,.05],[.55,.08],[.55,.134],[.447,.17],[.267,.25],[.223,.31],[0,.31]],lx,1.49,lz,8)
  turned(scene,gold,[[.553,0],[.553,.021],[.5,.048]],lx,1.605,lz,8)
  spindle(scene,gold,lx,1.76,lz,.278,.283)
  object(scene,new T.TorusGeometry(.124,.014,7,24),gold,lx,2.081,lz).rotation.y = .4
  // Celadon plum bottle, branched stems and hand-arranged five-petal blossoms.
  const vx = 2.69, vz = -1.43
  contact(scene,vx,.002,vz,1.1,1)
  turned(scene,celadon,[[0,0],[.20,.012],[.205,.07],[.246,.114],[.302,.205],[.34,.324],[.354,.45],[.341,.54],[.302,.65],[.234,.716],[.133,.772],[.105,.855],[.107,.97],[.144,1.007],[.138,1.049],[.098,1.049],[.069,.918]],vx,0,vz)
  for (const y of [.12,.68,.975]) {
    const r = y<.2 ? .258 : y<.9 ? .279 : .118
    object(scene,new T.TorusGeometry(r,.009,5,32),gold,vx,y,vz).rotation.x = half
  }
  function branch(x,y,z,angle,length,depth) {
    const dx = -Math.sin(angle)*length, dy = Math.cos(angle)*length
    const width = .012+.011*depth
    rod(pine,0x432119,x+dx/2,y+dy/2,z,width,length+.025,width,0,angle)
    if (depth > 0) {
      branch(x+dx,y+dy,z,angle + (rand()-.5)*.65,length*.81,depth-1)
      branch(x+dx*.79,y+dy*.79,z,angle + (rand()<.5 ? -.97 : .87),length*.58,depth-1)
    } else {
      const r = .027 + rand()*.024, px = x+dx, py = y+dy, pz = z+.01
      const color = rand() < .46 ? 0xc82c32 : 0xf29a88
      for (let i = 0; i < 5; i++) {
        const a = i * pi * .4
        place(bead,white,color,px+Math.sin(a)*r,py+Math.cos(a)*r,pz,r*1.72,r*1.9,r,0,-a)
      }
      place(bead,white,0xffc85a,px,py,pz+.024,r,r,r)
    }
  }
  for (const a of [-.41,.17,1.03]) branch(vx,.975,vz,a,a>1?.42:.55,low ? 3 : 4)
  // Inkwell carved into a river stone, ink stick and vermilion seal.
  const ix = 2.876, iz = .13
  contact(scene,ix,.002,iz,1.36,1.88)
  const well = group(scene,ix,0,iz); well.rotation.y = -.18; well.scale.z = 1.505
  turned(well,stone,[[0,.006],[.367,.006],[.417,.037],[.422,.133],[.412,.163],[.385,.181],[.329,.176],[.307,.137],[.298,.093],[0,.084]],0,0,0)
  turned(well,inkBlack,[[.308,.119],[.29,.112],[0,.112]],0,0,0)
  const stick = object(well,cube,inkBlack,.044,.208,-.144); stick.scale.set(.69,.076,.10); stick.rotation.y = -.13
  for (let n=0;n<6;n++) box(gold,0xa8733b,ix-.19+n*.07,.247,iz-.157+n*.018,.033,.003,.062,-.2)
  contact(scene,2.64,.002,1.283,.67,.75)
  box(glaze,0xffffff,2.64,.139,1.283,.35,.27,.35,-.33)
  box(gold,0xffffff,2.64,.203,1.283,.356,.019,.356,-.33)
  spindle(scene,glaze,2.64,.248,1.283,.29,.225)
  // Thread-bound volumes in the foreground, each with a silk cover and rubbed corners.
  for (let n=0; n<3; n++) {
    const x = -3.172 + .045*n, z = .91+.03*n, y = .011+n*.161, yaw = .17*n-.45
    const color = [0x57251d,0x755326,0x173949][n]
    box(pale,0xf7d8a3,x,y+.072,z,1.213,.125,1.748,yaw)
    for (const dy of [0,.143]) box(silk,color,x,y+dy,z,1.24,.016,1.783,yaw)
    const dx = Math.cos(yaw), dz = -Math.sin(yaw)
    box(silk,color,x-dx*.58,y+.072,z-dz*.58,.13,.145,1.783,yaw)
    for (let k=-3; k<=3; k++) box(silk,0xd9b27d,x-dx*.58-dz*k*.223,y+.075,z-dz*.58+dx*k*.223,.16,.165,.013,yaw)
    box(pale,0xffd88f,x+dx*.325+dz*.33,y+.154,z+dz*.325-dx*.33,.246,.004,.87,yaw)
    if (n===2) for (let k=0; k<5; k++) {
      const o = -.612+.121*k
      for (let j=0; j<3; j++) box(pine,0x371815,x+dx*.325-dz*o,y+.157,z+dz*.325+dx*o+j*.027,.062+rand()*.058,.002,.015,yaw+.08*j)
    }
  }
  flush()
  const brush = group(scene,0,0,0)
  turned(brush,inkBlack,[[0,0],[.012,.042],[.031,.087],[.041,.134],[.042,.185]],0,0,0)
  turned(brush,pale,[[.042,.184],[.046,.221],[.043,.251]],0,0,0)
  turned(brush,wood,[[.044,.25],[.055,.275],[.055,.41],[.047,.444],[.039,1.76],[.044,1.86],[.039,1.925],[0,1.94]],0,0,0)
  for (const y of [.253,.366,.408,1.724,1.816]) {
    const r = y<.6 ? .058 : .045
    turned(brush,gold,[[r,0],[r,.019]],0,y,0)
  }
  spindle(brush,gold,0,1.93,0,.091,.101)
  // Two freely rotating axles. Width and UV crop change together rather than stretching
  // the eight characters. A narrow roll of hanji curls upwards around either axle.
  const scroll = group(scene,0,0,0)
  const silkRoll = material('cloth',0xc19858,2,6)
  const rolls = [-1,1].map(sign => {
    const root = group(scroll,0,0,0), spool = group(root,0,0,0)
    spool.rotation.x = half
    turned(spool,silkRoll,[[.111,-1.083],[.111,1.083]],0,0,0)
    turned(spool,wood,[[0,-1.31],[.079,-1.31],[.079,1.31],[0,1.31]],0,0,0)
    for (const d of [-1,1]) {
      const cap = group(spool,0,0,0); if (d<0) cap.rotation.z = pi
      turned(cap,gold,[[.078,1.077],[.111,1.082],[.113,1.128],[.095,1.143],[.085,1.166],[.081,1.18]],0,0,0)
      turned(cap,wood,[[.077,1.155],[.094,1.207],[.103,1.269],[.094,1.31],[.083,1.323],[0,1.323]],0,0,0)
      turned(cap,jade,[[.111,.814],[.113,.82],[.113,1.069],[.111,1.071]],0,0,0)
      turned(cap,gold,[[.112,.98],[.115,.985],[.115,1.014],[.112,1.02]],0,0,0)
      turned(cap,gold,[[.096,1.297],[.1,1.311],[.092,1.338],[.078,1.342],[0,1.346]],0,0,0)
    }
    const shadow = contact(scroll,0,.028,0,.64,3.35)
    return {root, spool, shadow, sign}
  })
  const paper = material('paper',0xfff9e9,1,1)
  paper.map = ink.map
  const geom = new T.PlaneGeometry(pageWidth,pageDepth, low ? 32 : 64, low ? 6 : 12)
  geom.rotateX(-half)
  const {position: pos, uv, normal} = geom.attributes
  const original = uv.array.slice()
  for (const attr of [pos,uv,normal]) attr.setUsage(T.DynamicDrawUsage)
  const sheet = object(scroll, geom, paper,0,surface,0,false)
  sheet.name = '사주 · 한지'
  const tie = group(scroll,0,0,0)
  turned(tie,cloth,[[.201,-.245],[.201,.245]],0,.165,0).rotation.x = half
  tie.scale.x = 1.745
  for (const z of [-.212,.212]) turned(tie,gold,[[.203,-.008],[.203,.008]],0,.165,z).rotation.x = half
  const clasp = object(tie,cube,gold,0,.37,0); clasp.scale.set(.142,.028,.251); clasp.rotation.y = .44
  const stoneTop = object(tie,bead,celadon,0,.39,0); stoneTop.scale.set(.098,.069,.178)
  let previous = -1
  function unroll(p) {
    if (previous === p) return
    previous = p
    const extent = mix(.167,pageWidth/2,p)
    const r = .111 * (1.32 - .32*p)
    for (const {root,spool,shadow,sign} of rolls) {
      root.position.set(sign*extent,surface+r,0)
      root.rotation.z = -sign * (extent-.167) / .128
      spool.scale.x = spool.scale.z = r/.111
      shadow.position.x = sign*extent
    }
    for (let i=0; i<pos.count; i++) {
      const u = original[i*2], v = original[i*2+1], x = (u*2-1)*extent
      const curl = smooth(Math.abs(x),extent-.185,extent)
      pos.setX(i,x)
      pos.setY(i,.009*Math.sin(x*4.61 + .4*v) * Math.sin(pi*u) + .017*curl + (.055*(1-p))*Math.sin(3*pi*u)**2)
      uv.setX(i,.5+x/pageWidth)
    }
    pos.needsUpdate = uv.needsUpdate = true
    geom.computeVertexNormals(); geom.computeBoundingSphere()
  }
  const penMark = object(scroll,cube,glaze,0,.061,.813,false)
  penMark.scale.set(.295,.003,.009)
  const rollRay = new T.Raycaster(), cursor = new T.Vector2(), hover = new T.Vector2()
  function pointer(e) {
    const b = canvas.getBoundingClientRect()
    return cursor.set((e.clientX - b.left)/b.width*2 - 1, 1 - (e.clientY - b.top)/b.height*2)
  }
  const clear = () => cursor.set(0,0)
  if (!reduced) {
    canvas.addEventListener('pointermove',pointer,{signal})
    canvas.addEventListener('pointerleave',clear,{signal})
    canvas.addEventListener('pointercancel',clear,{signal})
  }
  function column(e) {
    rollRay.setFromCamera(pointer(e),camera)
    const hit = rollRay.intersectObject(sheet,false)[0]
    if (!hit?.uv) return -1
    return T.MathUtils.clamp(Math.round(1.5-(hit.uv.x-.5)*1440/272),0,3)
  }
  let aim = 0
  function draw(t, dt, w, h, seconds, selected) {
    const time = reduced ? 0 : t, ratio = Math.max(.45,w/Math.max(1,h))
    const p = smooth(seconds,.36,2.1), progress = (seconds-2.18)/3.9
    const cam = smooth(seconds,0,2.38)
    const damp = reduced ? 1 : 1-Math.exp(-dt*6)
    hover.lerp(cursor,damp); aim = mix(aim, selected < 0 ? 0 : .14*(1.5-selected),damp)
    const narrow = 1-smooth(ratio,.86,1.56)
    const bob = Math.sin(time*.52)
    const x = mix(.62 + .095*bob, -.09, cam) + hover.x*mix(.32,.18,cam)
    const angle = mix(.436 + narrow*.125,1.215+.028*bob,cam) + .032*hover.y
    // Frame by visible width as well as height. Avoid cropping either end of the paper.
    const visibleWidth = mix(Math.max(6.56,4.44*ratio),Math.max(5.57,3.82*ratio),cam)
    const focus = mix(.505,.035,cam), z = mix(-.30,0,cam)
    const distance = visibleWidth/(2*ratio*Math.tan(19.5*pi/180))
    camera.fov = 39; camera.aspect = ratio
    camera.position.set(x+aim,focus+distance*Math.sin(angle),z+distance*Math.cos(angle))
    camera.lookAt(aim,focus,z); camera.updateProjectionMatrix()
    flame.intensity = 5.35 + .205*Math.sin(time*5.3) + .136*Math.sin(time*8.72)
    shade.emissiveIntensity = 1.89 + .045*Math.sin(time*5.3)
    tie.visible = seconds < .36
    scroll.rotation.y = 1.24*(1-smooth(seconds,.08,1.20))
    const tied = 1-smooth(seconds,.08,.36)
    tie.scale.set(1.745,tied, tied); tie.position.y = .18*(1-tied)
    unroll(p)
    penMark.visible = selected >= 0
    if (selected >= 0) penMark.position.x = (1.5-selected)*272*pageWidth/1440
    const tip = progress >= 0 ? ink.write(progress) : null
    const lift = smooth(seconds,1.38,2.18)*(1-smooth(seconds,6.08,6.48))
    const liftHeight = Math.sin(lift*pi)
    const [u,v,f] = tip || [.5 + 408/1440, .20, 0]
    const buzz = lift*(1-lift)*2
    brush.position.set(mix(1.78,(u-.5)*pageWidth,lift),mix(.085,surface+.004,lift) + .55*liftHeight + .086*Math.sin(f*pi),mix(-1.71,(v-.5)*pageDepth,lift))
    brush.rotation.set(mix(0,-.22,lift),0,mix(half,.34+Math.sin(time*3.3)*.081,lift)+buzz*.12,'ZXY')
  }
  // Host traversal owns live geometries, instances, materials and both canvas maps.
  return {draw,column,prepare: ink.prepare}
}
