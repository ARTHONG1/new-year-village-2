import * as T from 'three'
import {columns, sound} from './saju-reading.js'

// Hand-cut skeletons in a 100-square. Each trail runs from the heel to the lifted tip.
// The brush and the ink on the actual curved mesh use these very same coordinates.
export const trails = {
  甲: [[16,15,20,62],[17,17,80,12,77,58],[21,39,76,34],[20,59,77,55],[48,17,49,69,47,94]],
  乙: [[19,22,66,14,43,39,21,66,17,78,24,86,50,87,82,81,85,75,83,61]],
  丙: [[9,16,89,11],[15,38,17,88],[16,40,84,33,84,78,81,89,65,80],[51,15,47,46,42,57,28,73],[48,48,60,55,70,68]],
  丁: [[10,19,89,12],[54,18,55,72,52,88,34,78]],
  戊: [[21,34,21,56,17,73,7,89],[20,34,85,26],[46,7,53,38,62,65,76,82,89,89,91,70],[81,43,66,64,48,80,32,88],[65,9,77,17]],
  己: [[20,19,73,13,69,50],[25,51,73,47],[21,46,23,79,28,85,53,87,83,82,84,65]],
  庚: [[45,6,54,16],[16,26,89,19],[18,25,20,58,14,78,7,89],[32,40,77,36,75,61],[25,51,91,45],[31,64,76,60],[49,27,51,54,46,73,36,83,21,91],[53,64,67,78,92,88]],
  辛: [[42,5,53,14],[13,25,83,18],[28,32,37,44],[71,26,59,46],[9,52,91,45],[18,71,83,65],[49,51,50,94]],
  壬: [[73,11,51,19,19,25],[50,22,50,81],[16,52,81,46],[8,86,91,79]],
  癸: [[13,16,39,12,30,32,20,45,5,53],[10,26,22,34],[56,9,71,31,91,46],[74,9,62,20],[85,22,72,31],[30,46,68,43],[13,64,87,58],[50,46,44,69,32,82,13,92],[52,69,66,76,83,91]],
  子: [[19,18,76,12,48,38],[46,34,53,51,55,74,48,89,31,80],[9,55,91,48]],
  丑: [[18,19,73,13,69,79],[37,19,34,53,26,84],[12,52,83,45],[5,87,93,80]],
  寅: [[45,4,52,12],[16,16,13,31],[17,20,87,15,80,29],[28,33,71,29],[20,44,23,74],[21,44,77,40,75,71],[24,57,75,54],[23,71,76,68],[49,33,50,68],[39,77,26,87,11,93],[62,76,76,81,88,91]],
  卯: [[39,10,13,23],[13,22,14,70,34,59],[36,29,37,62,31,78,16,93],[54,17,55,93],[54,19,85,16,84,62,81,72,68,64]],
  辰: [[16,15,81,10],[17,15,18,52,14,72,6,87],[31,34,74,29],[22,53,88,45],[35,53,35,87,56,75],[82,55,64,67],[51,51,64,70,77,82,93,87]],
  巳: [[20,18,76,13,72,52],[20,51,76,48],[19,17,21,76,26,84,48,88,83,82,84,64]],
  午: [[33,6,25,24,11,43],[26,28,79,22],[7,56,92,49],[51,28,51,94]],
  未: [[18,32,78,25],[8,54,90,48],[47,6,50,94],[46,52,31,70,8,86],[54,52,72,70,93,81]],
  申: [[17,22,20,71],[17,24,79,18,76,69],[21,45,76,40],[20,68,77,63],[48,5,50,93]],
  酉: [[9,15,90,10],[15,35,18,91],[16,37,84,31,81,88],[40,15,39,49,33,59,22,67],[59,14,60,54,66,57,79,54],[21,72,79,68],[19,88,82,84]],
  戌: [[18,34,19,59,14,78,5,90],[17,34,85,26],[24,59,47,55],[47,7,55,46,65,70,82,86,90,89,91,71],[82,43,61,68,45,82,30,90],[66,10,78,17]],
  亥: [[42,6,53,17],[10,28,88,22],[43,29,22,51,57,46],[66,34,43,60,14,74],[81,45,61,67,42,81,17,93],[60,71,74,78,88,91]]
}

const W = 1440, H = 780
const xOf = i => W / 2 + (1.5 - i) * 272
const ease = n => Math.max(0, Math.min(n, 1))
function frame(c, rand) {
  const shade = c.createLinearGradient(0, 0, 0, H)
  shade.addColorStop(0, '#cba066'); shade.addColorStop(.17, '#ffebc5')
  shade.addColorStop(.65, '#ffefcf'); shade.addColorStop(1, '#dfb379')
  c.fillStyle = shade; c.fillRect(0, 0, W, H)
  // Indigo silk borders with a two-thread brocade and a repeating blossom.
  c.fillStyle = '#215050'
  for (const x of [0, W - 122]) {
    c.fillRect(x, 0, 122, H)
    c.strokeStyle = '#c6a35e'; c.lineWidth = 2
    for (let y = -110; y < H + 110; y += 103) {
      c.beginPath(); c.moveTo(x, y); c.lineTo(x + 61, y + 51); c.lineTo(x + 122, y)
      c.lineTo(x + 61, y - 51); c.closePath(); c.stroke()
      for (let a = 0; a < 6; a++) {
        const b = a * Math.PI / 3 + .52
        c.beginPath(); c.ellipse(x + 61 + Math.cos(b) * 14, y + Math.sin(b) * 14, 12, 6, b, 0, 7); c.stroke()
      }
    }
    for (const n of [5, 12, 110, 117]) c.strokeRect(x + n, 0, 1, H)
  }
  // A pale landscape washed into the lower margin of the hanji.
  for (let d = 0; d < 4; d++) {
    c.fillStyle = ['#38575720', '#48716935', '#365d5344', '#27444d46'][d]
    c.beginPath(); c.moveTo(123, H)
    for (let x = 123; x < W - 122; x += 5) {
      const k = x * .011 + d * 17
      c.lineTo(x, 679 + 25 * d + 24 * Math.sin(k) + 18 * Math.sin(k * 1.65) - 32 * Math.cos(k / 2) - rand() * 6)
    }
    c.lineTo(W - 122, H); c.fill()
  }
  for (let i = 0; i < 7600; i++) {
    c.fillStyle = i % 2 ? '#fffceb32' : '#69372a16'
    c.save(); c.translate(rand() * W, rand() * H); c.rotate(rand() * 2 - 1); c.fillRect(0, 0, 1 + rand() * 8, 1); c.restore()
  }
  c.strokeStyle = '#a75e3d'; c.lineWidth = 3; c.strokeRect(142, 21, W - 284, H - 42)
  c.lineWidth = 1.5; c.strokeRect(151, 31, W - 302, H - 62)
  for (let i = 0; i < 3; i++) {
    const x = xOf(i) - 136
    c.fillStyle = '#95422855'; c.fillRect(x - 1, 81, 2, 607)
    for (const y of [71, 698]) {
      c.save(); c.translate(x, y); c.rotate(.785); c.fillRect(-5, -5, 10, 10); c.restore()
    }
  }
  c.textAlign = 'center'; c.fillStyle = '#8d3221'; c.font = 'bold 46px serif'
  columns.forEach((label, i) => c.fillText(label, xOf(i), 115))
}
function deposit(path, points, x, y, rand) {
  for (let i = 2; i < points.length; i += 2) {
    const u = points[i - 2], v = points[i - 1], dx = points[i] - u, dy = points[i+1] - v
    const count = Math.ceil(Math.hypot(dx, dy) / 1.7)
    for (let j = 0; j <= count; j++) {
      const p = j / count, a = (i - 2 + 2 * p) / (points.length - 2)
      const r = (5.8 + 3.8 * Math.sin(3.8 * a + .45) + rand() * .9) * (Math.abs(dx) > Math.abs(dy) ? .88 : 1.13)
      path.push([x + (u + dx * p - 50) * 2.08, y + (v + dy * p - 50) * 2.08, r, rand()])
    }
  }
}

export function inkPage(low) {
  const canvas = document.createElement('canvas')
  canvas.width = low ? 960 : W; canvas.height = low ? 520 : H
  const c = canvas.getContext('2d', {alpha: false})
  c.scale(canvas.width / W, canvas.height / H)
  const map = new T.CanvasTexture(canvas)
  map.colorSpace = T.SRGBColorSpace; map.anisotropy = low ? 1 : 4
  const paths = []
  let written, bloom, dots, stamped
  function prepare(pillars) {
    let seed = 0x2076aa
    const rand = () => ((seed = Math.imul(1664525, seed) + 1013904223 >>> 0) / 4294967296)
    frame(c, rand)
    written = bloom = 0; dots = []; paths.length = 0; stamped = false
    pillars.forEach((pair, i) => {
      const x = xOf(i)
      c.textAlign = 'center'; c.font = 'bold 45px serif'; c.fillStyle = '#4b2a1a'
      if (!pair) {
        c.fillStyle = '#977759'; c.fillText('미정', x, 409)
      } else {
        c.fillText(sound(pair), x, 666)
        ;[...pair].forEach((glyph, row) => {
          const path = []
          for (const points of trails[glyph]) deposit(path, points, x, 248 + 236 * row, rand)
          paths.push({start: dots.length, count: path.length})
          dots.push(...path)
        })
      }
    })
    map.needsUpdate = true
  }
  function count(p) {
    const amount = ease(p) * paths.length, path = paths[Math.floor(amount)]
    return !path ? dots.length : path.start + Math.floor(path.count * ease((amount % 1) / .87))
  }
  function dab([x, y, radius, pressure], wet) {
    // Offset translucent fringe wicks out after the darker centre; dry gaps at lifted tips.
    if (wet) {
      c.fillStyle = '#34251a19'
      c.beginPath(); c.arc(x + pressure - .5, y, radius * 1.36 + pressure * 2, 0, 7); c.fill()
      c.fillStyle = '#332c2299'; c.fillRect(x + radius * 1.25, y - 1, pressure * 3, 1.7)
    } else {
      c.fillStyle = pressure > .76 ? '#2c211acf' : '#191819'
      c.beginPath(); c.ellipse(x, y, radius * 1.23, radius * .86, -.64, 0, 7); c.fill()
    }
  }
  function write(p) {
    const stop = count(p), through = count(p - .03)
    if (written !== stop || bloom !== through) map.needsUpdate = true
    while (written < stop) dab(dots[written++], false)
    while (bloom < through) dab(dots[bloom++], true)
    if (p >= 1.04 && !stamped) {
      c.save(); c.translate(206, 628); c.rotate(-.075)
      c.strokeStyle = '#a5231f'; c.lineWidth = 6; c.strokeRect(-36, -59, 72, 118)
      c.font = 'bold 49px serif'; c.fillStyle = '#a5231f'; c.fillText('새', 0, -7); c.fillText('해', 0, 44)
      c.restore(); stamped = true; map.needsUpdate = true
    }
    const tip = dots[Math.max(0, stop - 1)]
    if (!tip) return
    const next = dots[stop] ?? tip, phase = (ease(p) * paths.length) % 1
    const lift = ease((phase - .87) / .13)
    return [(tip[0] + lift*(next[0]-tip[0])) / W, (tip[1] + lift*(next[1]-tip[1])) / H, lift]
  }
  return {map, prepare, write}
}
