import {Quaternion, Vector3} from 'three'

// Unit mass. Y is up, the inscribed (3) side has local normal +Y.
export const R = .324, H = .033, RAIL = 1.56, HZ = 240
const step = 1 / HZ, axis = new Vector3(0, 1, 0)
const dv = new Vector3(), torque = new Vector3(), arm = new Vector3(), n = new Vector3()
const impulse = new Vector3(), spin = new Quaternion(), v = new Vector3()
const transverse = 12 / (3 * R * R + 4 * H * H), axial = 2 / (R * R)
const clamp = (v, max) => Math.max(-max, Math.min(max, v))
const empty = () => new Vector3()

export function face(q) {
  // Dot(world up, transformed face normal). This is also the mesh quaternion.
  return 1 - 2 * (q.x ** 2 + q.z ** 2) > 0 ? 3 : 2
}

function inverseI(c, a) {
  const dot = c.up.dot(a)
  return a.multiplyScalar(transverse).addScaledVector(c.up, (axial - transverse) * dot)
}

function apply(c, at, j) {
  c.v.add(j)
  c.w.add(inverseI(c, torque.crossVectors(at, j)))
}

function mass(c, at, normal) {
  torque.crossVectors(at, normal)
  return 1 / (1 + inverseI(c, torque).cross(at).dot(normal))
}

function flatten(c) {
  // Seat a nearly level coin by its *shortest* remaining rotation; never draw a face.
  spin.setFromUnitVectors(c.up, n.set(0, Math.sign(c.up.y) || 1, 0))
  c.q.premultiply(spin).normalize()
  c.up.copy(n)
  c.p.y = H
  c.v.y = c.w.x = c.w.z = 0
  c.flat = true
}

function floor(c, drag) {
  const {p, w, up, v: speed} = c
  const slope = Math.hypot(up.x, up.z)
  const reach = R * slope + H * Math.abs(up.y)
  if (p.y > reach + 1e-7) return
  c.hits++
  p.y = c.flat ? H : reach
  if (!c.flat) {
    // Lowest point of tilted cylinder: downhill rim of the lower circular face.
    const k = R * up.y / Math.max(1e-9, slope) - Math.sign(up.y) * H
    arm.set(k * up.x, -reach, k * up.z)
    dv.crossVectors(w, arm).add(speed)
    if (dv.y < 0) {
      const j = -dv.y * mass(c, arm, axis) * (dv.y < -1 ? 1.31 : 1)
      apply(c, arm, impulse.set(0, j, 0))
      dv.crossVectors(w, arm).add(speed).setY(0)
      const slip = dv.length()
      if (slip > 1e-8) {
        dv.divideScalar(slip)
        apply(c, arm, dv.multiplyScalar(-Math.min(.32 * j, slip * mass(c, arm, dv))))
      }
    }
    w.multiplyScalar(1 - .022 * drag)
    if ((slope < .09 && speed.y < .8 && Math.hypot(w.x, w.z) < 8) || drag >= 9) flatten(c)
  }
  if (c.flat) {
    speed.y = 0
    speed.setLength(Math.max(0, speed.length() - step * 6.6 * drag))
    w.y -= clamp(w.y, step * 18 * drag)
  }
}

// Conservative rim proxies keep the three inscriptions side by side (no stacks).
// Shared plane impulses at the two edges exchange drift, spin and sliding friction.
function rims(a, b) {
  const {p, w} = a
  const distance = b ? n.subVectors(p, b.p).setY(0).length() : n.set(-p.x, 0, -p.z).length()
  const depth = b ? R * 2 - distance : distance - (RAIL - R)
  if (depth <= 1e-8 || distance < 1e-9) return false
  if (b && Math.abs(p.y - b.p.y) > R * (Math.hypot(a.up.x, a.up.z) + Math.hypot(b.up.x, b.up.z)) + 2 * H) return false
  n.divideScalar(distance)
  p.addScaledVector(n, b ? depth / 2 : depth)
  if (b) b.p.addScaledVector(n, -depth / 2)
  dv.copy(a.v)
  if (b) dv.sub(b.v)
  const vn = dv.dot(n)
  if (vn >= 0) return false
  const j = -vn * (b ? .78 : 1.47)
  v.set(n.z, 0, -n.x)
  const slip = dv.dot(v) - R * (w.y + (b ? b.w.y : 0))
  const jt = clamp(-slip / (b ? 6 : 3), .24 * j)
  impulse.copy(n).multiplyScalar(j).addScaledVector(v, jt)
  a.v.add(impulse)
  w.y -= axial * jt * R
  if (b) {
    b.v.sub(impulse)
    b.w.y -= axial * jt * R
  }
  return true
}

function advance(toss) {
  const {coins} = toss
  const drag = 1 + Math.max(0, toss.steps / HZ - 1.4) * 8
  for (const c of coins) {
    if (!c.flat) c.v.y -= 16 * step
    c.p.addScaledVector(c.v, step)
    const angle = c.w.length()
    if (angle) {
      spin.setFromAxisAngle(v.copy(c.w).divideScalar(angle), step * angle)
      c.q.premultiply(spin).normalize()
      c.up.copy(axis).applyQuaternion(c.q)
    }
    floor(c, drag)
  }
  for (let pass = 0; pass < 3; pass++) {
    for (let i = 0; i < coins.length; i++) {
      if (rims(coins[i])) toss.walls++
      for (let j = 0; j < i; j++) if (rims(coins[i], coins[j])) toss.clinks++
    }
  }
  toss.steps++
  toss.still = coins.every(c => c.flat && c.v.lengthSq() < .0001 && c.w.lengthSq() < .0001)
  if (toss.still) for (const c of coins) {
    c.w.set(0, 0, 0)
    c.v.set(0, 0, 0)
  }
}

export function initial() {
  return [-1, 0, 1].map(i => ({
    p: [.8 * i, H, i ? -.13 : .28],
    q: new Quaternion().setFromAxisAngle(axis, .32 * i).toArray()
  }))
}

// Only the launch impulses are random. The same seed and starting poses replay
// the same collisions for a 30 Hz frame, a 60 Hz frame, reduced motion or skip.
export function cast(seed, poses = initial(), aim = 0) {
  const rand = () => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296)
  const coins = poses.map(({p, q}) => {
    const theta = rand() * Math.PI * 2, power = 21 + rand() * 20
    return {
      p: empty().fromArray(p), q: new Quaternion().fromArray(q), up: empty(),
      v: new Vector3((rand() - .5) * 2.5 - p[0] * .68 + aim * .48, 4.05 + rand() * 1.36, (rand() - .5) * 2.6 - p[2] * .72),
      w: new Vector3(power * Math.cos(theta), (rand() - .5) * 17, power * Math.sin(theta)),
      hits: 0, flat: false
    }
  })
  return {
    coins, steps: 0, clinks: 0, walls: 0, still: false,
    run(steps = HZ * 4) {
      while (!this.still && steps-- > 0) advance(this)
      return this.still
    },
    record() {
      if (!this.still) throw new Error('아직 엽전이 움직이고 있어요.')
      // Re-index the identical pieces left to right on the slab after crossing.
      const ordered = coins.slice().sort((a,b)=>a.p.x-b.p.x)
      const faces = ordered.map(c => face(c.q))
      const poses = ordered.map(c => ({p: c.p.toArray(), q: c.q.toArray()}))
      return {faces, poses, value: faces.reduce((a, b) => a + b)}
    }
  }
}
