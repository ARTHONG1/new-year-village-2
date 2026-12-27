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

const common = /* glsl */ `
  uniform vec3 sunlight;
  uniform float seconds;
  uniform sampler2D field;
  const vec3 amber = vec3(1.0, 0.375, 0.087);
  const vec3 deepWater = vec3(0.014, 0.064, 0.086);
  const vec3 zenith = vec3(0.024, 0.097, 0.265);
  vec3 horizon(float east) {
    return mix(vec3(0.58, 0.425, 0.46), vec3(1.55, 0.437, 0.115), east);
  }
`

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

const skyFragment = /* glsl */ `
  ${common}
  varying vec3 sight;
  void main() {
    vec3 d = normalize(sight);
    float h = max(0.0, d.y);
    float east = max(0.0, dot(d.xz, sunlight.xz));
    float toward = east * east;
    float angle = length(d - sunlight);
    float edge = max(0.0003, 0.55 * fwidth(angle));
    float disc = 1.0 - smoothstep(0.009 - edge, 0.009 + edge, angle);
    float halo = 0.63 * exp(-5.5 * angle) + 1.44 * exp(-27.0 * angle)
               + 2.65 * exp(-123.0 * angle);
    vec3 blue = mix(zenith, vec3(0.22, 0.425, 0.73), exp(-3.55 * h));
    vec3 air = mix(blue, vec3(0.76, 0.327, 0.307), (0.46 + 0.2 * toward) * exp(-3.7 * h));
    air = mix(air, horizon(toward), exp(-h * (10.0 - 4.2 * toward)));
    air += amber * halo;

    // Two cloud decks at different apparent altitudes. The finite denominator
    // bends the layers into the haze instead of aliasing at the vanishing line.
    vec2 drift = seconds * vec2(-0.00028, 0.00009);
    vec2 q = d.xz / (h + 0.096);
    vec2 upper = vec2(dot(q, vec2(0.43, -0.90)), dot(q, vec2(0.90, 0.43)));
    upper *= vec2(0.093, 0.31);
    upper += drift;
    float warp = texture2D(field, upper * 0.53).b;
    upper.y += 0.23 * warp;
    float veil = texture2D(field, upper).b;
    float fibers = texture2D(field, upper * vec2(2.13, 4.71) + 0.4 * drift).b;
    float ice = smoothstep(0.47, 0.84, 0.73 * veil + 0.27 * fibers);
    vec3 highLight = mix(vec3(0.59, 0.591, 0.731), vec3(1.72, 0.78, 0.49), exp(-3.8 * h));
    air = mix(air, highLight + amber * halo, 0.61 * ice * smoothstep(0.045, 0.3, h));

    vec2 lowUV = 0.073 * d.xz / (h + 0.048) + 3.1 * drift;
    lowUV += vec2(0.015, 0.032) * fibers;
    float bank = texture2D(field, lowUV).b;
    float billow = texture2D(field, lowUV * 3.71 - drift).b;
    float cloud = bank * 0.67 + billow * 0.33;
    #ifndef LIGHTWEIGHT
      cloud += (texture2D(field, lowUV * 11.8 + drift).b - 0.5) * 0.14;
    #endif
    float cover = smoothstep(0.448, 0.705, cloud + 0.09 * exp(-28.0 * h));
    cover *= exp(-4.6 * h) * smoothstep(0.0, 0.021, h);
    cover *= smoothstep(0.013, 0.108, angle);
    float relief = texture2D(field, lowUV * 0.963 + 0.10 * drift).b;
    float rim = clamp(0.56 + 2.8 * (bank - relief) - 1.2 * (cloud - 0.55), 0.0, 1.0);
    vec3 shade = mix(vec3(0.23, 0.221, 0.305), vec3(0.53, 0.289, 0.29), toward);
    vec3 fire = mix(vec3(0.86, 0.54, 0.51), vec3(1.95, 0.66, 0.243), toward);
    vec3 radiance = mix(air, mix(shade, fire, rim) + 0.34 * amber * halo, cover);
    radiance += vec3(17.0, 9.0, 3.7) * disc;
    ${output}
  }
`

// Fixed world-space sampling avoids swimming and re-tessellation during walks.
// Concentrate the grid around the cliffs, hand and pier; flatten distant rings.
function seaGeometry(low) {
  function axis(start, end, spacing) {
    const a = []
    for (let i = start; i < end; i += spacing) a.push(i)
    a.push(end)
    for (let s = spacing; s < 850; s *= 1.34) {
      a.unshift(a[0] - s)
      a.push(a[a.length - 1] + s)
    }
    return a
  }
  const xs = axis(68, 163, low ? 1 : 0.6)
  const zs = axis(-91, 72, low ? 1.5 : 0.9)
  const plane = new T.PlaneGeometry(1, 1, xs.length - 1, zs.length - 1)
  const p = plane.attributes.position
  for (let j = 0; j < zs.length; j++) {
    for (let i = 0; i < xs.length; i++) p.setXYZ(j * xs.length + i, xs[i], SEA, zs[j])
  }
  plane.deleteAttribute('normal')
  plane.deleteAttribute('uv')
  return plane
}

const seaVertex = /* glsl */ `
  uniform float seconds;
  varying vec3 surface;
  varying vec2 gradient;
  void main() {
    vec2 p = position.xz;
    vec4 kx = vec4(0.429, 0.671, 0.985, 1.432);
    vec4 kz = vec4(0.121, -0.379, 0.508, -0.177);
    vec4 phase = kx * p.x + kz * p.y + seconds * vec4(2.09, 2.75, 3.30, 3.76);
    vec2 beyond = max(abs(p - vec2(115.0, -10.0)) - vec2(47.0, 81.0), 0.0);
    float fade = 1.0 - smoothstep(0.0, 63.0, length(beyond));
    vec4 amplitude = vec4(0.102, 0.062, 0.035, 0.019) * fade;
    vec4 slope = cos(phase) * amplitude;
    gradient = vec2(dot(slope, kx), dot(slope, kz));
    surface = position;
    surface.y += dot(sin(phase), amplitude);
    gl_Position = projectionMatrix * viewMatrix * vec4(surface, 1.0);
  }
`

const seaFragment = /* glsl */ `
  ${common}
  uniform sampler2D reflection;
  varying vec3 surface;
  varying vec2 gradient;
  const vec2 hand = vec2(120.77, 1.79);
  const float seaLevel = ${SEA};

  // Continue the eye ray through the water into the virtual (inverted) plane.
  float reflectedHand(vec3 ray, vec2 slope) {
    float dx = hand.x - surface.x;
    if (dx * ray.x <= 0.0 || abs(ray.x) < 0.001) return 0.0;
    vec3 hit = surface + ray * (dx / ray.x);
    vec2 uv = vec2((hit.z - hand.y) / 12.0 + 0.5, (seaLevel - hit.y) / 10.0);
    float depth = clamp(uv.y, 0.0, 1.0);
    uv += vec2(slope.y * 0.39, slope.x * 0.84) * (0.24 + 1.2 * depth);
    if (any(lessThan(uv, vec2(0.0))) || any(greaterThan(uv, vec2(1.0)))) return 0.0;
    return textureLod(reflection, uv, 0.0).a * (0.83 - 0.51 * depth);
  }

  float surf(vec2 p, vec2 slope, float crest) {
    float z = p.y;
    float south = clamp((z - 31.0) / 34.0, 0.0, 1.0);
    float north = clamp((-38.0 - z) / 13.0, 0.0, 1.0);
    float coast = 89.0 - 21.0 * south + 20.0 * north + 0.596 * max(-51.0 - z, 0.0);
    float shore = p.x - coast;
    float shoreMask = smoothstep(-3.0, -0.8, shore) * (1.0 - smoothstep(85.0, 99.0, abs(z)));
    float wrist = length(p - hand) - 1.65;
    vec2 reef = (p - vec2(135.0, -44.0)) / vec2(14.0, 18.0);
    float shoal = length(reef);
    vec2 pier = abs(p - vec2(142.5, -67.5)) - vec2(34.5, 9.5);
    float wall = length(max(pier, vec2(0.0)));
    vec2 swell = vec2(seconds * 0.035, -seconds * 0.007);
    float pockets = texture2D(field, p * 0.036 + vec2(0.41, 0.12)).b;
    float chop = texture2D(field, p * 0.093 + swell).b;
    float broken = 0.66 * pockets + 0.34 * chop;
    float run = 0.5 + 0.5 * sin(1.56 * shore + 2.1 * seconds + pockets * 6.0);
    float wash = 1.0 - smoothstep(0.2, 4.8, shore + 3.6 * (chop - 0.5) - run);
    float stones = 1.0 - smoothstep(0.2, 3.8, abs(shore - 6.0 + 3.0 * (chop - 0.5)));
    wash = shoreMask * max(wash, stones * smoothstep(0.49, 0.7, pockets));
    wash = max(wash, (1.0 - smoothstep(0.76, 1.19, shoal)) * smoothstep(0.34, 0.63, pockets));
    wash = max(wash, 1.0 - smoothstep(0.0, 1.45, wall));
    float pulse = 0.38 * sin(seconds * 2.36 + 2.1 * wrist + chop * 4.0);
    wash = max(wash, 1.0 - smoothstep(0.1, 1.9, wrist + pulse + 1.5 * (chop - 0.5)));
    vec2 flow = p + slope * 0.32 + vec2(chop, pockets) * 0.86 + swell * 2.8;
    vec2 lace = texture2D(field, flow * vec2(0.23, 0.17)).ba;
    float net = 1.0 - smoothstep(0.01, 0.23, lace.y);
    #ifndef LIGHTWEIGHT
      net += 0.42 * (1.0 - smoothstep(0.0, 0.17, texture2D(field, flow * 0.73 - swell).a));
    #endif
    float foam = 0.57 * wash + 0.64 * broken + 0.34 * lace.x + crest * 0.64;
    return wash * smoothstep(0.78, 1.12, foam + 0.24 * net) * (0.61 + 0.39 * min(net, 1.0));
  }

  void main() {
    vec2 p = surface.xz;
    vec3 delta = surface - cameraPosition;
    float dist = length(delta);
    vec3 ray = delta / dist;
    vec2 drift = vec2(0.061, 0.011) * seconds;
    vec2 a = texture2D(field, p * vec2(0.039, 0.023) + drift * 0.58).rg - 0.5;
    mat2 turn = mat2(0.8, -0.6, 0.6, 0.8);
    vec2 b = texture2D(field, (turn * p) * vec2(0.084, 0.064) + drift).rg - 0.5;
    vec2 slope = gradient + vec2(0.232, 0.132) * a + (b * turn) * 0.151;
    #ifndef LIGHTWEIGHT
      vec2 ripple = texture2D(field, p * vec2(0.237, 0.164) + drift * 1.47).rg - 0.5;
      slope += 0.092 * ripple;
    #endif
    vec3 n = normalize(vec3(-slope.x, 1.0, -slope.y));
    vec3 reflected = reflect(ray, n);
    float grazing = 1.0 - clamp(dot(-ray, n), 0.0, 1.0);
    float fresnel = 0.038 + 0.962 * grazing * grazing * grazing * grazing * grazing;
    float east = max(0.0, dot(ray.xz, sunlight.xz));
    vec3 haze = horizon(east * east);
    float skyWeight = exp(-6.5 * abs(reflected.y));
    vec3 sky = mix(vec3(0.088, 0.179, 0.321), haze, skyWeight);
    float visibleSky = smoothstep(-0.065, 0.095, reflected.y);
    vec3 body = deepWater + vec3(0.009, 0.047, 0.051) * (0.52 + 2.1 * slope.x);
    vec3 water = mix(body, sky, (0.12 + 0.65 * fresnel) * (0.21 + 0.79 * visibleSky));

    // Widen the unresolved lobe at grazing angles as the texture mip levels
    // lose slope variance. A second, sharper lobe breaks the path into glints.
    vec3 error = reflected - sunlight;
    float blur = smoothstep(24.0, 175.0, dist);
    float width = mix(0.00032, 0.0052, blur);
    float r2 = dot(error, error);
    float glitter = exp(-r2 / width) * mix(11.0, 0.94, blur);
    float path = exp(-r2 * 61.0) * (0.64 + 0.48 * blur);
    water += amber * (glitter + path) * (0.36 + 0.64 * fresnel);
    float silhouette = reflectedHand(ray, slope);
    water = mix(water, vec3(0.023, 0.043, 0.053), silhouette);

    float foam = surf(p, slope, surface.y - seaLevel);
    vec3 froth = mix(vec3(0.49, 0.565, 0.65), vec3(1.23, 0.975, 0.78),
                     clamp(0.43 + 3.2 * dot(n, sunlight), 0.0, 1.0));
    water = mix(water, froth, foam);
    // Marine haze retains a narrow cool waterline against the luminous sky.
    float mist = 1.0 - exp(-0.0038 * 0.0038 * dist * dist);
    vec3 distant = mix(vec3(0.17, 0.229, 0.315), haze, 0.29);
    distant += amber * (0.24 * exp(-24.0 * (1.0 - east)) + 0.59 * exp(-244.0 * (1.0 - east)));
    vec3 radiance = mix(water, distant, mist * 0.88);
    ${output}
  }
`

export function dawn(scene, sun, low) {
  const seconds = new T.Uniform(0)
  const reflection = new T.Uniform(null)
  const uniforms = { seconds, sunlight: new T.Uniform(sun), field: new T.Uniform(fieldTexture()) }
  const defines = low ? { LIGHTWEIGHT: 1 } : {}
  const sky = new T.Mesh(new T.BoxGeometry(), new T.ShaderMaterial({
    uniforms, defines, vertexShader: skyVertex, fragmentShader: skyFragment,
    side: T.BackSide, depthWrite: false,
  }))
  const sea = new T.Mesh(seaGeometry(low), new T.ShaderMaterial({
    uniforms: { ...uniforms, reflection }, defines,
    vertexShader: seaVertex, fragmentShader: seaFragment,
  }))
  sky.name = 'Dawn sky'
  sea.name = 'East Sea'
  sky.frustumCulled = sea.frustumCulled = false
  // Let opaque land occlude expensive fragments before either material shades.
  sea.renderOrder = 900
  sky.renderOrder = 901
  scene.add(sky, sea)

  function update(timeSeconds, camera) {
    seconds.value = timeSeconds
    // Camera uniforms come from Three; the sky ignores translation in its shader.
  }
  update.reflection = reflection
  return update
}
