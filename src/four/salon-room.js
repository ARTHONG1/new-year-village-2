import * as T from 'three'

// The tide salon. One scene unit is roughly a handspan. The lighting, fully
// modelled doors and curtains all live in the same space as the tabletop.
const PI = Math.PI, TAU = PI * 2, { sin, cos } = Math
function clothMesh(w, h, nx, ny, sculpt) {
  const g = new T.PlaneGeometry(w, h, nx, ny), p = g.attributes.position
  for (let i = 0; i < p.count; ++i) {
    const x = p.getX(i), y = p.getY(i)
    p.setXYZ(i, ...sculpt(x, y))
  }
  g.computeVertexNormals()
  return g
}
function halo() {
  const tile = document.createElement('canvas')
  tile.width = tile.height = 96
  const g = tile.getContext('2d'), grad = g.createRadialGradient(48, 48, 0, 48, 48, 48)
  for (const [p, a] of [[0, 1], [.14, .62], [.44, .15], [1, 0]]) grad.addColorStop(p, `rgba(255,255,255,${a})`)
  g.fillStyle = grad
  g.fillRect(0, 0, 96, 96)
  return new T.CanvasTexture(tile)
}
export function salon({ scene, material, ornament, low, reduced }) {
  scene.background = new T.Color(0x0f1420)
  scene.environmentIntensity = .55
  const metal = material('brass', 0xf5bd67), dark = material('wood', 0x421e1c, 2, 1)
  const nut = material('wood', 0x975139, 2, 3), grain = material('end', 0x623125, 1, 1)
  const wine = material('cloth', 0x7d1233, 4, 4), damask = material('cloth', 0x692139, 2, 3)
  const plain = (color, roughness = .46, metalness = 0) => new T.MeshStandardMaterial({ color, roughness, metalness })
  const gold = plain(0xffcf7c, .28, .79), thread = plain(0xd89551, .52, .45), ebony = plain(0x211629)
  const jade = plain(0x38868c, .16, .33), pearl = plain(0xeab992, .24, .2)
  const candle = plain(0xffd68d), lid = plain(0xffab4a)
  candle.emissive.setHex(0x623112); lid.emissive.setHex(0x994118)
  const box = new T.BoxGeometry(), oval = new T.SphereGeometry(1, low ? 8 : 12, low ? 5 : 7)
  const disk = new T.CylinderGeometry(1, 1, 1, low ? 32 : 64), oct = new T.OctahedronGeometry(1)
  const hoop = new T.TorusGeometry(1, .009, 4, low ? 42 : 72)
  const braid = new T.TorusGeometry(1, .012, 3, low ? 18 : 26)
  const spindle = ornament(metal).geometry
  const nodes = new Map(), dummy = new T.Object3D()
  // Batch repeated solids separately per parent so the doors remain articulated.
  function piece(g, m, x, y, z, w, h, d, rx = 0, ry = 0, rz = 0, root = scene) {
    const key = `${root.id}:${g.id}:${m.id}`
    if (!nodes.has(key)) nodes.set(key, { g, m, root, transforms: [] })
    dummy.position.set(x, y, z); dummy.scale.set(w, h, d)
    dummy.rotation.set(rx, ry, rz, 'YXZ'); dummy.updateMatrix()
    nodes.get(key).transforms.push(dummy.matrix.clone())
  }
  const ring = (x, y, z, r, mat = thread) => piece(hoop, mat, x, y, z, r, r, r, -PI / 2)
  // Oval, moulded walnut top, rolled edge and a woven runner with biased folds.
  piece(disk, dark, 0, -.39, .04, 6.32, .59, 4.69)
  piece(disk, metal, 0, -.22, .04, 6.47, .052, 4.78)
  piece(disk, grain, 0, -.115, .04, 6.54, .164, 4.84)
  piece(disk, nut, 0, -.036, .04, 6.5, .072, 4.8)
  piece(hoop, metal, 0, -.018, .04, 6.12, 4.49, 4, -PI / 2)
  const n = low ? 40 : 68
  const cloth = clothMesh(8.22, 6.94, n, n, (x, y) => {
    const z = .26 - y, margin = Math.max(0, (Math.abs(x) - 3.3) / .81, (z - 2.52) / 1.21)
    const fold = margin * (.028 * sin(x * 12 + y * 4) + .021 * cos(x * 4 - y * 9))
    return [x * (1 - .14 * Math.max(0, Math.abs(y) - 2.72) ** 2), .038 + fold, z]
  })
  piece(cloth, wine, 0, 0, 0, 1, 1, 1)
  for (const s of [-1, 1]) {
    for (const x of [3.72, 3.94]) piece(box, thread, x * s, .069, .08, .018, .012, 5.74)
    for (let j = 0; j < 23; j++) {
      const z = -2.66 + j * .244
      piece(oct, thread, s * 3.83, .079, z, .077, .017, .097)
      if (j % 2) piece(oct, jade, s * 3.83, .092, z, .042, .012, .047)
    }
    for (const z of [2.72, 2.87]) piece(box, thread, 0, .067, .08 + z * s, 7.88, .01, .016)
  }
  for (const r of [1.48, 1.56, 2.31, 2.41]) ring(0, .048, 0, r)
  for (let i = 0; i < 48; i++) {
    const a = i * TAU / 48, s = sin(a), c = cos(a)
    piece(oct, thread, 2.17 * s, .05, 2.17 * c, .047, .009, i % 4 ? .084 : .25, 0, a)
    if (i % 4 === 0) {
      piece(oct, thread, 1.78 * s, .051, 1.78 * c, .148, .011, .45, 0, a)
      piece(oct, jade, 1.78 * s, .06, 1.78 * c, .083, .011, .24, 0, a)
      for (const side of [-1, 1]) piece(braid, thread, 1.85 * s, .05, 1.85 * c, .215, .43, .43, -PI / 2, a + side * .31)
    }
  }
  // Candles: the lip, molten pool, individual drips and wick are real solids.
  const flames = [], glowMap = halo()
  const fire = new T.MeshBasicMaterial({ color: 0xffeb9d, toneMapped: false })
  const core = new T.MeshBasicMaterial({ color: 0xfffceb, toneMapped: false })
  const taper = new T.LatheGeometry([[0, 0], [.044, .013], [.065, .056], [.054, .113], [.023, .179], [0, .27]].map(a => new T.Vector2(...a)), 10)
  const glows = new T.SpriteMaterial({ color: 0xff8d39, opacity: .6, map: glowMap, depthWrite: false, blending: T.AdditiveBlending })
  function lightCandle(x, z, stem, h, r, k) {
    const onCloth = Math.abs(x) < 4.07, base = onCloth ? .09 : .012
    const y = base + stem, top = y + h
    piece(disk, metal, x, base + .03, z, r * 1.66, .075, r * 1.66)
    piece(spindle, metal, x, base, z, r * 2.74, stem, r * 2.74)
    for (const [dy, m, w] of [[-.05, dark, 1.28], [0, metal, 1.46], [.04, gold, 1.28]]) piece(disk, m, x, y + dy, z, r * w, .05, r * w)
    piece(disk, candle, x, y + h * .5, z, r, h, r)
    piece(disk, lid, x, top + .003, z, r * .78, .012, r * .78)
    for (let i = 0; i < 7; i++) {
      const a = i * 2.4 + k * .37, l = h * (.05 + .12 * cos(a * 3.6) ** 2)
      piece(oval, candle, x + r * .93 * sin(a), top - l + .012, z + r * .93 * cos(a), .038, l + .029, .033)
    }
    piece(box, ebony, x, top + .052, z, .02, .115, .021, .18, .07, -.15)
    piece(oval, core, x, top + .116, z + .032, .035, .072, .035)
    const flame = new T.Mesh(taper, fire), glow = new T.Sprite(glows)
    glow.position.set(x, top + .145, z + .08); flame.position.set(x, top + .061, z)
    scene.add(flame, glow); flames.push({ flame, glow })
  }
  lightCandle(-3.41, -1.17, .27, .81, .213, 0)
  lightCandle(-4.26, -.66, .84, .73, .185, 1)
  lightCandle(-4.32, .16, .22, .46, .23, 2)
  lightCandle(3.56, -1.03, .56, .63, .213, 3)
  lightCandle(4.31, -.61, .19, .48, .243, 4)
  lightCandle(4.06, -1.71, 1.15, .67, .16, 5)
  // A necklace, a little copper tray and gem-set finials near the pools of wax.
  for (let i = 0; i < 32; ++i) {
    const u = i / 31
    piece(oval, i % 6 === 0 ? gold : pearl, -4.35 + 1.86 * u, .142, -1.42 - .62 * sin(PI * u * 1.45), .052, .047, .052)
  }
  piece(disk, metal, 2.83, .103, -1.7, .49, .049, .41)
  for (let i = 0; i < 7; ++i) {
    const a = i * 2.399
    piece(oct, i % 3 ? jade : pearl, 2.83 + .11 * Math.sqrt(i) * sin(a), .23, -1.7 + .094 * Math.sqrt(i) * cos(a), .102, .57 - .056 * i, .13, cos(a) * .4, a, .24)
  }
  // Recessed moon window, curved velvet drapes, pilasters, books, floor.
  const night = plain(0x152747), pane = plain(0x152f42), moon = plain(0xbad4e0)
  pane.emissive.setHex(0x203755); moon.emissive.setHex(0xd8e8fd)
  piece(box, dark, 0, -2.65, -2, 25, .24, 22)
  piece(box, night, 0, 2, -6.7, 28, 16, .2)
  piece(disk, pane, 0, 2.18, -6.01, 2.63, .2, 2.63, PI / 2)
  for (const r of [2.41, 2.58, 2.66]) piece(hoop, metal, 0, 2.18, -5.87, r, r, r)
  for (let i = -2; i <= 2; i++) {
    const h = 2 * Math.sqrt(2.41 ** 2 - i * i)
    piece(box, dark, i, 2.18, -5.82, .059, h, .07)
    piece(box, dark, 0, 2.18 + i, -5.83, h, .059, .07)
  }
  piece(oval, moon, -.55, 2.72, -5.88, .345, .345, .016)
  for (let i = 0; i < 48; i++) {
    const a = i * 2.4, r = .33 * Math.sqrt(i)
    piece(oct, moon, r * cos(a), 2.18 + r * sin(a), -5.885, .019, i % 4 ? .017 : .048, .01)
  }
  const curtain = clothMesh(4.75, 8.3, n, 18, (x, y) => {
    const tie = Math.exp(-.5 * (y + 1.15) ** 2)
    return [x * (1 - .23 * tie), y, .22 * cos(x * 6.5 + .24 * sin(y * 1.3)) + .11 * sin(15 * x - y * .37)]
  })
  for (const s of [-1, 1]) {
    piece(curtain, damask, s * 4.47, 2.64, -5.07, 1, 1, 1)
    piece(box, nut, s * 7.43, 2, -4.81, 2.51, 8, .68)
    piece(spindle, dark, s * 6.14, -1, -4, 1.25, 7.3, 1.25)
    for (let i = 0; i < 5; i++) {
      const y = i * 1.1 - .5
      piece(box, dark, s * 7.53, y, -4.12, 2.62, .13, .74)
      for (let j = 0; j < 9; ++j) {
        const h = .65 + .22 * cos(12 * i + j * 1.7)
        piece(box, [wine, dark, jade, grain][(i + j) % 4], s * (6.66 + j * .224), y + h / 2 + .065, -4.11, .211, h, .53)
      }
    }
    piece(spindle, metal, 2.48 * s, .12, -4.63, .55, 1.44, .55)
  }
  piece(box, dark, 0, -.42, -5.4, 7.35, .76, .69)
  // Twin pivoting doors. A split rosette and overlapping mouldings frame the opening.
  const doors = []
  if (!reduced) for (const s of [-1, 1]) {
    const leaf = new T.Group()
    scene.add(leaf); doors.push({ s, leaf })
    const plank = (g, m, x, y, z, w, h, d, a = 0) => piece(g, m, x * -s, y, z, w, h, d, 0, 0, a * s, leaf)
    plank(box, dark, 1.7, 2.4, 0, 3.4, 7.7, .31)
    plank(box, nut, 1.66, 2.4, .12, 2.94, 6.91, .15)
    for (const x of [.33, 2.84, 3.28]) {
      plank(box, grain, x, 2.4, .206, .136, 7.17, .105)
      plank(box, metal, x, 2.4, .259, .039, 7.16, .043)
    }
    plank(spindle, metal, .83, -.41, .3, .54, 5.46, .54)
    for (const y of [.59, 4.28]) {
      plank(box, dark, 1.86, y, .19, 2.07, .143, .141)
      plank(box, metal, 1.86, y, .264, 1.96, .041, .03)
    }
    plank(oval, dark, 1.91, 2.44, .226, .84, 1.61, .065)
    for (const r of [.73, .81]) plank(hoop, gold, 1.91, 2.44, .307, r, r * 1.81, r)
    for (let i = 0; i < 16; i++) {
      const a = i * TAU / 16
      plank(oct, metal, 1.91 + .42 * sin(a), 2.44 + .82 * cos(a), .315, .085, i % 2 ? .21 : .334, .066, a)
    }
    plank(oval, jade, 1.91, 2.44, .33, .258, .379, .164)
    plank(spindle, metal, 3.04, 1.66, .42, .28, 1.25, .28)
    plank(oval, gold, 3.05, 2.29, .394, .198, .198, .198)
    plank(hoop, gold, 3.05, 1.81, .484, .22, .31, 1.5)
    for (let j = 0; j < 17; j++) plank(oval, metal, 3.27, .27 * j, .268, .036, .036, .036)
  }
  for (const { g, m, root, transforms } of nodes.values()) {
    const mesh = new T.InstancedMesh(g, m, transforms.length)
    transforms.forEach((matrix, i) => mesh.setMatrixAt(i, matrix))
    mesh.castShadow = root === scene && g !== hoop && m !== thread && g !== cloth && g !== curtain && !(g === spindle && m === dark)
    mesh.receiveShadow = true
    root.add(mesh)
  }
  nodes.clear()
  const key = new T.DirectionalLight(0xffe2bb, 2.1)
  key.position.set(-2.6, 7.7, 3.1)
  key.castShadow = true
  key.shadow.mapSize.setScalar(low ? 512 : 1024)
  Object.assign(key.shadow.camera, { left: -5.9, right: 5.9, top: 5.6, bottom: -5.6, near: .2, far: 17 })
  key.shadow.normalBias = .012; key.shadow.bias = -.00015; key.shadow.radius = 2
  const cool = new T.DirectionalLight(0x8db9fb, .9)
  cool.position.set(1, 3.3, -4.4)
  const lamps = [-1, 1].map(s => {
    const light = new T.PointLight(0xff9846, 4, 6, 2)
    light.position.set(3.67 * s, 1.47, -.81)
    scene.add(light); return light
  })
  scene.add(key, key.target, cool, new T.HemisphereLight(0xffebe1, 0x93546e, .73))
  return (t, door, z) => {
    for (const { s, leaf } of doors) {
      leaf.visible = door < 1
      leaf.position.set(s * 3.4, 0, z)
      leaf.rotation.y = s * door * 1.72
    }
    for (let i = 0; i < flames.length; ++i) {
      const { flame, glow } = flames[i]
      const pulse = 1 + .085 * sin(11.3 * t + i) + .061 * cos(19.8 * t + 2.3 * i)
      flame.scale.y = pulse
      flame.rotation.z = .122 * sin(9.1 * t + i) - .113
      glow.scale.setScalar(1.05 * pulse)
      if (i < 2) lamps[i].intensity = 4.6 * pulse
    }
  }
}
