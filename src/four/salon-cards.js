import * as T from 'three'
import { drawCard } from './deck.js'

const PI = Math.PI, { sin, cos } = Math
const ease = v => T.MathUtils.smootherstep(v, 0, 1)
const mix = T.MathUtils.lerp
const width = 1.18, height = width * 1.7

// Shallow bevel and a separate rounded print on each side. The back of a face-up
// card is the same impression used on the 78 instances, not a mirrored front.
function stock() {
  const shape = new T.Shape(), x = width / 2, y = height / 2, r = .055
  shape.moveTo(-x + r, -y)
  shape.lineTo(x - r, -y).quadraticCurveTo(x, -y, x, -y + r)
  shape.lineTo(x, y - r).quadraticCurveTo(x, y, x - r, y)
  shape.lineTo(-x + r, y).quadraticCurveTo(-x, y, -x, y - r)
  shape.lineTo(-x, -y + r).quadraticCurveTo(-x, -y, -x + r, -y)
  const face = new T.ShapeGeometry(shape, 4), uv = face.attributes.uv
  for (let i = 0; i < uv.count; i++) uv.setXY(i, .5 + uv.getX(i) / width, .5 + uv.getY(i) / height)
  face.translate(0, 0, .009)
  const rim = new T.ExtrudeGeometry(shape, { depth: .008, curveSegments: 3, bevelSegments: 1, bevelSize: .004, bevelThickness: .004 })
  rim.translate(0, 0, -.004)
  return { face, rim }
}

// Gold pigments and raised ruling are resolved from the *actual* engraved
// print, in linear colour. Only the gilt gets a polished moving highlight.
function foil(id, low, gleam) {
  const map = new T.CanvasTexture(drawCard(id, id === -1 ? 384 : low ? 384 : 560))
  map.colorSpace = T.SRGBColorSpace
  map.anisotropy = low ? 2 : 4
  const print = new T.MeshStandardMaterial({ map })
  print.onBeforeCompile = shader => {
    shader.uniforms.salonLight = gleam
    shader.fragmentShader = `uniform float salonLight;\n${shader.fragmentShader}`
      .replace('#include <roughnessmap_fragment>', `
        #include <roughnessmap_fragment>
        vec3 ink = diffuseColor.rgb;
        float gilt = smoothstep(.13,.5,ink.r) * smoothstep(.05,.22,ink.g) * smoothstep(.024,.22,ink.r-ink.b);
        vec2 rimDist = min(vMapUv, 1.-vMapUv) * vec2(1.,1.7);
        float ruling = 1.-smoothstep(.004,.012,min(rimDist.x,rimDist.y));
        gilt = max(gilt,ruling);
        diffuseColor.rgb = mix(ink,vec3(.99,.61,.19),ruling);
        roughnessFactor = mix(.66,.25,gilt);`)
      .replace('#include <metalnessmap_fragment>', `
        #include <metalnessmap_fragment>
        metalnessFactor = .58*gilt;`)
      .replace('#include <emissivemap_fragment>', `
        #include <emissivemap_fragment>
        float band = abs(vViewPosition.x + .47*vViewPosition.y + .16*vMapUv.x - salonLight);
        float flash = 1.-smoothstep(.0,.22,band);
        float shine = 1.-smoothstep(.0,1.32,band);
        totalEmissiveRadiance += diffuseColor.rgb*(.115+gilt*(.23+.78*shine+1.15*flash));`)
  }
  return print
}

export function cardTable({ scene, camera, state, low, reduced }) {
  const { face, rim } = stock(), gleam = { value: -6 }
  const back = foil(-1, low, gleam), edge = new T.MeshStandardMaterial({ color: 0xf8cb75, roughness: .21, metalness: .78 })
  const fan = new T.InstancedMesh(face, back, 78), edges = new T.InstancedMesh(rim, edge, 78)
  // Instance depth is a compressed stack pitch; only the raised prints and
  // perimeter need to be submitted when looking down at the fan.
  fan.receiveShadow = edges.receiveShadow = edges.castShadow = true
  scene.add(fan, edges)
  const dealt = [], ray = new T.Raycaster(), pointer = new T.Vector2(), slots = []
  const dummy = new T.Object3D(), start = new T.Object3D(), target = new T.Object3D()
  let stamp = ''
  function spread(open, slide) {
    const page = state.paged ? Math.floor(state.cursor / 13) : -1
    const key = [open, slide, page, state.cursor, state.picks.length].join('/')
    if (key === stamp) return
    stamp = key
    const count = page < 0 ? 78 : 13
    const radius = page < 0 ? 3.33 : 3.24
    slots.length = 0
    for (let i = 0; i < count; ++i) {
      const slot = i + Math.max(0, page) * 13
      if (state.picks.includes(slot)) continue
      const f = i / (count - 1), a = (f - .5) * 1.98 * open
      const at = state.cursor === slot ? open : 0
      const d = radius + at * .38
      dummy.position.set(d * sin(a), .096 + .244 * f + .204 * at + .15 * (1 - open),
        .02 + radius - d * cos(a) + slide * 1.46)
      dummy.rotation.set(-PI / 2 + at * .105, -a, 0, 'YXZ')
      dummy.scale.setScalar(1 - slide * .14)
      dummy.updateMatrix()
      fan.setMatrixAt(slots.length, dummy.matrix)
      // Thin the rim only in the fan so it never cuts through the next print.
      dummy.scale.z *= count === 78 ? .17 : .9
      dummy.updateMatrix(); edges.setMatrixAt(slots.length, dummy.matrix)
      slots.push(slot)
    }
    for (const mesh of [edges, fan]) {
      mesh.count = slots.length
      mesh.instanceMatrix.needsUpdate = true
      mesh.computeBoundingSphere()
    }
  }
  function deal(slot) {
    const i = slots.indexOf(slot)
    if (i !== -1) {
      fan.getMatrixAt(i, start.matrix)
      start.matrix.decompose(start.position, start.quaternion, start.scale)
    } else {
      start.position.set(0, .34, .2); start.rotation.set(-PI / 2, 0, 0); start.scale.setScalar(1)
    }
    const mark = foil(state.order[slot], low, gleam), group = new T.Group()
    const image = new T.Mesh(face, mark), reverse = new T.Mesh(face, back), border = new T.Mesh(rim, edge)
    image.rotation.y = PI
    border.castShadow = true
    group.add(image, reverse, border); scene.add(group)
    group.position.copy(start.position); group.quaternion.copy(start.quaternion)
    dealt.push({ group, image, mark })
  }
  function clear() {
    for (const { group, mark } of dealt) {
      scene.remove(group); mark.map.dispose(); mark.dispose()
    }
    dealt.length = 0
    stamp = ''
  }
  function atPoint(x, y) {
    pointer.set(x, y)
    ray.setFromCamera(pointer, camera)
    if (fan.visible) {
      const hit = ray.intersectObject(fan, false)[0]
      return hit ? { slot: slots[hit.instanceId] } : null
    }
    const onArt = ray.intersectObjects(dealt.filter(d => d.group.visible).map(d => d.image), false)[0]
    return onArt ? { index: dealt.findIndex(d => d.image === onArt.object) } : null
  }
  function tick(t, open, turning, complete, closeup, aspect, tiltX, tiltY) {
    const n = dealt.length, p = turning, one = n === 1, tiny = aspect < 1.22
    const spreadUp = ease(p / .57), finishing = complete ? ease((p - .5) * 2) : 0
    const push = n <= 1 ? n * spreadUp : 1
    const head = closeup === null ? -1 : closeup, depth = finishing
    gleam.value = reduced ? .52 : p < 1 ? mix(-6, 5, ease((p - .17) / .78)) : 6.3 * sin(t * .67) + .72 * tiltX
    fan.visible = edges.visible = finishing < 1
    if (fan.visible) spread(open, push + depth * .62)
    for (let i = 0; i < n; i++) {
      const { group } = dealt[i], newest = i === n - 1
      const u = newest ? ease(p / .68) : 1
      const flip = newest ? ease((p - .15) / .56) : 1
      const settle = newest ? ease((p - .68) / .32) : 1
      const focus = head === i, other = head >= 0 && !focus
      group.visible = !other
      const finalX = focus || one ? 0 : (i - (n - 1) / 2) * 2.34
      const endX = mix((i - (n - 1) / 2) * 1.94, finalX, depth)
      const endZ = mix(-.94, .38, depth)
      const endY = mix(1.01, focus || one ? 1.65 : 1.54, depth)
      const endScale = mix(1.36, focus ? (tiny ? 3.3 : 2.57) : one ? (tiny ? 2.86 : 2.22) : 1.835, depth)
      const pitch = mix(1.08, focus || one ? (tiny ? 1.2 : 1.1) : .9, depth)
      target.position.set(mix(0, endX, settle), mix(1.66, endY, settle), mix(.84, endZ, settle))
      target.rotation.set(-mix(PI / 2 - .1, pitch + tiltY * .055, u), PI * flip,
        mix(-.085, (i - (n - 1) / 2) * -.043, settle) + tiltX * .063, 'XZY')
      const scale = mix(newest ? start.scale.x : 1, mix(1.92, endScale, settle), u)
      if (newest && p < 1) {
        group.position.lerpVectors(start.position, target.position, u)
        group.position.y += .56 * sin(PI * u)
        // Lift first, then rotate around the long edge of the card.
        group.quaternion.slerpQuaternions(start.quaternion, target.quaternion, ease(p / .35))
      } else {
        group.position.copy(target.position); group.quaternion.copy(target.quaternion)
      }
      group.scale.setScalar(scale)
    }
  }
  return { atPoint, tick, clear, deal, layout: () => spread(1, state.picks.length ? 1 : 0) }
}
