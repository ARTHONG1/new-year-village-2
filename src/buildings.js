import * as T from 'three'

function randomStream(seed) {
  return () => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296)
}

function tile(data, w, h, low) {
  const map = new T.DataTexture(new Uint8Array(data.buffer), w, h)
  map.wrapS = map.wrapT = T.RepeatWrapping
  map.magFilter = T.LinearFilter
  map.minFilter = T.LinearMipmapLinearFilter
  map.generateMipmaps = true
  map.anisotropy = low ? 1 : 4
  map.needsUpdate = true
  return map
}

// Periodic salt bloom, vertical wash, stipple and sand. The same small, linear
// texture is sampled in metres on paint, masonry, glazing and galvanised steel.
function weatherMap(low) {
  const size = low ? 128 : 256, random = randomStream(9321)
  const data = new Uint8ClampedArray(size * size * 4)
  const lattice = Float32Array.from({ length: size * size }, () => random() - .5)
  function field(u, v, w, h) {
    const x = u*w, y = v*h, i = Math.floor(x), j = Math.floor(y)
    const a = j*size, b = (j+1)%h*size, k = (i+1)%w
    const p = lattice[a+i]*(1-x+i) + lattice[a+k]*(x-i)
    const q = lattice[b+i]*(1-x+i) + lattice[b+k]*(x-i)
    return p + (q-p)*(y-j)
  }
  for (let y=0; y<size; y++) for (let x=0; x<size; x++) {
    const u=x/size, v=y/size, i=4*(y*size+x)
    data[i]   = 128 + 173*field(u,v,8,8) + 91*field(u,v,32,32)
    data[i+1] = 128 + 159*field(u,v,64,4) + 113*field(u,v,128,16)
    data[i+2] = 128 + 225*field(u,v,64,64)
    data[i+3] = random()*255
  }
  return tile(data, size, size, low)
}

// Eight rows of limewashed brick. Keep the recessed, rounded joint separate
// from paint colour; its normal must change the light, not bake in an azimuth.
function masonry(low) {
  const w=512, h=256, random=randomStream(714)
  const wash=new Uint8ClampedArray(w*h*4), normal=new Uint8ClampedArray(w*h*4)
  const relief=new Float32Array(w*h), units=Float32Array.from({length:64}, random)
  for (let y=0; y<h; y++) for (let x=0; x<w; x++) {
    const j=y>>5, rowX=(x+(j%2)*32)%w, u=rowX%64+.5, v=y%32+.5
    const brick=units[j*8+(rowX>>6)]-.5, sand=random()-.5, i=y*w+x
    const a=Math.min(u,64-u)*1.375, b=Math.min(v,32-v)
    const d=Math.min(a,b)-.085*Math.max(0,3-Math.abs(a-b))**2 + .55*sand
    const fill=T.MathUtils.smoothstep(d,.65,3.6)
    const value=201+43*fill+brick*10+9*sand
    wash[4*i]=value; wash[4*i+1]=value; wash[4*i+2]=value-6*(1-fill); wash[4*i+3]=255
    relief[i]=fill*(.0024+.0007*brick)+.00032*sand
  }
  for (let y=0; y<h; y++) for (let x=0; x<w; x++) {
    const i=y*w+x, l=y*w+(x+w-1)%w, r=y*w+(x+1)%w
    const dx=(relief[l]-relief[r])*w/(2*1.76)
    const dy=(relief[(i+w*h-w)%(w*h)]-relief[(i+w)%(w*h)])*h/(2*.64)
    normal[4*i]=127.5*(1+dx); normal[4*i+1]=127.5*(1+dy)
    normal[4*i+2]=normal[4*i+3]=255
  }
  return { map: tile(wash,w,h,low), normalMap: tile(normal,w,h,low) }
}

// Positions are already in site coordinates. edgeDistance carries distances to
// left/bottom/right/top in 1/512 m units, so profiling doesn't depend on zoom.
function finishes(lighting, low) {
  const weather = new T.Uniform(weatherMap(low))
  const sun = new T.Uniform(lighting.sun ?? new T.Vector3())
  const clock = lighting.clock ?? new T.Uniform(0)
  function finish(kind, roughness, metalness, maps) {
    const material = new T.MeshStandardMaterial({vertexColors:true, roughness, metalness, ...maps})
    material.defines[kind] = 1
    if (low) material.defines.ARCH_LOW = 1
    material.onBeforeCompile = shader => {
      shader.uniforms.coastalWear = weather
      shader.uniforms.facadeSun = sun
      shader.uniforms.facadeTime = clock
      shader.vertexShader = `
        varying vec3 vCoat;
        #ifndef ARCH_BRICK
          attribute vec4 edgeDistance;
          varying vec4 vEdges;
        #endif
        #ifdef ARCH_GLASS
          varying vec2 vBay;
        #endif
      ` + shader.vertexShader.replace('#include <begin_vertex>', `
        #include <begin_vertex>
        float across = abs(normal.x) > .85 ? position.z : position.x;
        vec2 wallUV = abs(normal.y) > .7 ? position.xz : vec2(across,position.y);
        vCoat = vec3(wallUV,position.y);
        #ifndef ARCH_BRICK
          vEdges = edgeDistance * (1./512.);
        #endif
        #ifdef ARCH_GLASS
          vBay = uv;
        #endif`)
      shader.fragmentShader = `
        uniform sampler2D coastalWear;
        varying vec3 vCoat;
        #ifndef ARCH_BRICK
          varying vec4 vEdges;
        #endif
        #ifdef ARCH_GLASS
          uniform vec3 facadeSun;
          uniform float facadeTime;
          varying vec2 vBay;
        #endif
      ` + shader.fragmentShader.replace('#include <normal_fragment_maps>', `
        #include <normal_fragment_maps>
        vec4 wash = texture2D(coastalWear,vCoat.xy*vec2(.257,.151))-.5;
        #ifdef ARCH_LOW
          vec4 grain = wash;
        #else
          vec4 grain = texture2D(coastalWear,vCoat.xy*1.37)-.5;
        #endif
        float damp = 1.-smoothstep(.035,.65,vCoat.z+.21*wash.r+.09*wash.g);
        float runs = smoothstep(.08,.44,wash.g+.23*wash.r);
        #ifndef ARCH_BRICK
          vec2 edge = min(vEdges.xy,vEdges.zw);
          vec2 aa = max(fwidth(vEdges.xy),vec2(.0001));
        #endif
        #ifdef ARCH_GLASS
          // Sealant and accumulated salt along the bottom of a recessed pane.
          vec2 inset = smoothstep(vec2(.003),vec2(.044)+aa,edge);
          float seal = 1.-inset.x*inset.y;
          float film = .45*runs + (1.-smoothstep(0.,.16,vEdges.y))*(.55+wash.r);
          diffuseColor.rgb *= (.95-.54*seal+.16*wash.r)*(1.-.24*damp);
          roughnessFactor += .075*film+.1*seal+.035*grain.a;
          vec2 bow = (vEdges.xy-vEdges.zw)/max(vEdges.xy+vEdges.zw,vec2(.01));
          vec2 bend = .004*bow+.009*wash.rg+.005*(vBay-.5);
          normal = normalize(normal + mat3(viewMatrix)*vec3(bend.x,bend.y,-bend.x));
        #else
          float wear = .078*wash.r-.052*runs+.055*grain.b+.061*grain.a;
          diffuseColor.rgb *= (1.+wear)*(1.-damp*vec3(.36,.34,.32));
          roughnessFactor += .083*grain.r+.06*wash.g-.13*damp;
          #ifdef ARCH_BRICK
            float gap = vCoat.z > 19.5 ? 21.51-vCoat.z : min(19.15-vCoat.z,mod(3.75-vCoat.z,3.14));
            diffuseColor.rgb *= 1.-(.28+.13*runs)*exp(-max(0.,gap)*10.);
          #else
            // A filtered rolled edge catches the grazing key. Use face derivatives
            // rather than a fixed axis, including on diagonals and roof ribs.
            #ifdef ARCH_ALLOY
              float radius = .006;
              roughnessFactor += .11*runs;
              metalnessFactor *= 1.-.27*runs;
            #else
              float radius = .0035;
            #endif
            #if defined(ARCH_ALLOY) || !defined(ARCH_LOW)
              vec2 curve = (1.-smoothstep(vec2(0.),aa+radius,edge))*radius/(aa+radius);
              vec2 slope = sign(vEdges.xy-vEdges.zw)*curve;
              vec3 along = dFdy(vViewPosition)*dFdx(vEdges.y)-dFdx(vViewPosition)*dFdy(vEdges.y);
              along *= inversesqrt(max(1.e-22,dot(along,along)));
              normal = normalize(normal+.78*(slope.x*along+slope.y*cross(normal,along)));
            #endif
            normal = normalize(normal+mat3(viewMatrix)*vec3(grain.b,grain.a,grain.r)*.074);
          #endif
        #endif`)
      if (kind === 'ARCH_GLASS') shader.fragmentShader = shader.fragmentShader.replace('#include <opaque_fragment>', `
        // Reuse Three's filtered scene probe and shadowed key, including their
        // actual colour and intensity. No second sky, cube pass or painted sun.
        vec3 ray = transformDirectionByInverseViewMatrix(reflect(-geometryViewDir,normal),viewMatrix);
        float lobe = smoothstep(.988,1.,dot(ray,facadeSun));
        float facing = clamp(dot(geometryViewDir,normal),0.,1.);
        vec3 sky = reflectedLight.indirectSpecular * mix(1.42,3.65,facing);
        vec3 gleam = reflectedLight.directSpecular * (.73+.39*lobe);
        vec3 inside = totalDiffuse * (.48+.23*vBay.y);
        // A few warm rooms behind the glazing; grouped by bay, not by pixel.
        float lit = smoothstep(.84,.94,vBay.x)*(1.-.84*smoothstep(0.,1200.,facadeTime));
        inside += vec3(.108,.052,.018)*lit*(.73+.24*wash.r);
        outgoingLight = (inside+sky+gleam)*(1.-.68*seal-.08*film);
        #include <opaque_fragment>`)
    }
    return material
  }
  return {
    solid: finish('ARCH_COAT',.8,0), alloy: finish('ARCH_ALLOY',.32,.47),
    brick: finish('ARCH_BRICK',.84,0,masonry(low)), glass: finish('ARCH_GLASS',.165,.18)
  }
}

// East is +X. Facades are drawn looking at their local +Z face, in metres.
export function buildings(scene, block, lighting = {}, low = false) {
  const pi = Math.PI, east = pi / 2, north = pi, west = -east
  const { sin, cos, tan } = Math
  const white = 0xf4f1e8, stone = 0xb5b0a6, silver = 0xb9c3c8, zinc = 0x737e85
  const iron = 0x344048, seal = 0x22292c, pane = 0x42606b, warm = 0xad855b
  const group = new T.Group()
  group.name = '호미곶 건축'
  // The original site stream after 512 × 256 paint samples. Keep layout and
  // opening colours independent of material detail and device quality.
  const rand = randomStream(3264873162), detail = randomStream(1947)
  const { solid, alloy, brick, glass } = finishes(lighting,low)

  // One atlas for painted fascia lettering. No page elements or downloaded fonts.
  const atlas = typeof document !== 'undefined' ? document.createElement('canvas') : null
  let ctx, lettering
  const cells = new Map()
  if (atlas) {
    atlas.width = 2048
    atlas.height = 1024
    ctx = atlas.getContext('2d')
    const map = new T.CanvasTexture(atlas)
    map.colorSpace = T.SRGBColorSpace
    map.anisotropy = 4
    lettering = new T.MeshStandardMaterial({ map, alphaTest: .32, roughness: .6, vertexColors: true })
  }

  // Indexed flat-shaded patches batched by material and neighbourhood for frustum culling.
  const batches = new Map(), tint = new T.Color()
  let ox, oz, c, s
  function frame(x, z, yaw = 0) { ox = x; oz = z; c = cos(yaw); s = sin(yaw) }
  function flush(name) {
    for (const [material, b] of batches) {
      const g = new T.BufferGeometry()
      g.setAttribute('position', new T.Float32BufferAttribute(b.p, 3))
      g.setAttribute('color', new T.Uint8BufferAttribute(b.rgb, 3, true))
      if (b.uv.length) g.setAttribute('uv', new T.Float32BufferAttribute(b.uv, 2))
      if (b.edges.length) g.setAttribute('edgeDistance', new T.Uint16BufferAttribute(b.edges, 4))
      g.setIndex(b.index)
      g.computeVertexNormals()
      g.computeBoundingSphere()
      const mesh = new T.Mesh(g, material)
      mesh.name = name
      mesh.castShadow = material !== lettering
      mesh.receiveShadow = true
      mesh.matrixAutoUpdate = false
      group.add(mesh)
    }
    batches.clear()
  }
  function patch(points, color, material = solid, uv, shade) {
    let b = batches.get(material)
    if (!b) {
      b = { p: [], rgb: [], index: [], uv: [], edges: [] }
      batches.set(material, b)
    }
    const first = b.p.length / 3
    const profile = material === alloy || material === glass || (material === solid && !low)
    const quad = profile && points.length === 4
    const length = ([x,y,z]) => Math.round(512*Math.hypot(x-points[0][0],y-points[0][1],z-points[0][2]))
    const w = quad ? length(points[1]) : 0, h = quad ? length(points[3]) : 0
    const film = material === glass ? detail() : 0
    tint.setHex(color)
    for (let i = 0; i < points.length; i++) {
      const [x, y, z] = points[i]
      b.p.push(ox + x * c + z * s, y, oz + z * c - x * s)
      const k = 255 * (shade ? shade[i] : 1)
      b.rgb.push(Math.round(tint.r * k), Math.round(tint.g * k), Math.round(tint.b * k))
      if (material === glass) b.uv.push(uv ?? 0,film)
      else if (uv) b.uv.push(uv[i * 2], uv[i * 2 + 1])
      if (quad) {
        const u = i===1 || i===2 ? w : 0, v = i>=2 ? h : 0
        b.edges.push(u,v,w-u,h-v)
      } else if (profile) b.edges.push(512,512,512,512)
      if (i >= 2) b.index.push(first, first + i - 1, first + i)
    }
  }
  function panel(x, y, z, w, h, color, material, uv, shade) {
    const l = x - w / 2, r = l + w, a = y - h / 2, b = a + h
    patch([[l,a,z],[r,a,z],[r,b,z],[l,b,z]], color, material, uv, shade)
  }
  function prism(bottom, top, color, material, caps = true) {
    if (caps) {
      patch(bottom.slice().reverse(), color, material)
      patch(top, color, material)
    }
    for (let i = 0; i < bottom.length; i++) {
      const j = (i + 1) % bottom.length
      patch([bottom[i],bottom[j],top[j],top[i]], color, material)
    }
  }
  function box(x, y, z, w, h, d, color, material, caps) {
    const l = x - w / 2, r = l + w, f = z + d / 2, b = f - d
    const rect = v => [[l,v,f],[r,v,f],[r,v,b],[l,v,b]]
    prism(rect(y - h / 2), rect(y + h / 2), color, material, caps)
  }
  function bar(a, b, width, color, material = solid, depth = width) {
    const dir = new T.Vector3().fromArray(b).sub(new T.Vector3().fromArray(a)).normalize()
    const u = new T.Vector3(0, 0, 1)
    if (Math.abs(dir.z) > .96) u.set(0, 1, 0)
    u.cross(dir).normalize().multiplyScalar(width / 2)
    const v = dir.clone().cross(u).normalize().multiplyScalar(depth / 2)
    const cap = p => [[1,1],[-1,1],[-1,-1],[1,-1]].map(([i,j]) =>
      [p[0]+i*u.x+j*v.x,p[1]+i*u.y+j*v.y,p[2]+i*u.z+j*v.z])
    prism(cap(a), cap(b), color, material)
  }
  function label(text, x, y, z, w, h, color = white) {
    if (!ctx) return
    if (!cells.has(text)) cells.set(text, cells.size)
    const slot = cells.get(text)
    const l = (slot % 4) * 512, t = Math.floor(slot / 4) * 128
    ctx.clearRect(l, t, 512, 128)
    ctx.fillStyle = '#fff'
    ctx.font = '800 94px "Apple SD Gothic Neo", "Malgun Gothic", sans-serif'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText(text, l + 256, t + 68, 488)
    const a = (l+5)/2048, b = (l+507)/2048, v = 1-(t+124)/1024, u = 1-(t+4)/1024
    panel(x,y,z,w,h,color,lettering,[a,v,b,v,b,u,a,u])
  }
  // Radius arguments are measured to the flat, not the corner.
  function drum(x, z, n, y0, y1, r0, r1, color, material = solid, cap = true) {
    const step = 2*pi/n, k = tan(pi/n)
    const rim = []
    for (let i = 0; i < n; i++) {
      frame(x,z,i*step)
      const a = r0*k, b = r1*k
      // Centre the bond so a taper cuts bricks at the arrises instead of
      // stretching them across the diagonal of a triangulated face.
      const u = i*3/8
      const uv = material === brick ? [u-a/1.76,y0/.64,u+a/1.76,y0/.64,u+b/1.76,y1/.64,u-b/1.76,y1/.64] : null
      patch([[-a,y0,r0],[a,y0,r0],[b,y1,r1],[-b,y1,r1]], color, material, uv)
      rim.push([-b*c+r1*s,y1,r1*c+b*s])
    }
    frame(x,z)
    if (cap) patch(rim,color,material)
  }
  function guard(w,y,z,spacing,closed = true) {
    const n = Math.ceil(w/spacing)
    // Posts terminate inside the deck and handrail. Adjacent octants share a
    // corner post; open balconies need the last one as well.
    for (let i=0;i<n+(closed?0:1);i++)
      box(-w/2+w*i/n,y+.53,z,.042,1.06,.042,iron,alloy,false)
    for (const h of [.17,.59,1.04]) box(0,y+h,z,w+.025,h===1.04 ? .055 : .032,.045,h===1.04?0x48545a:iron,alloy)
  }

  // 1908 beacon: eight 3 m faces, continuous tapered shaft, six landings.
  function lighthouse() {
    const x=41, z=-63, k=tan(pi/8), r=1.5/k
    const course = (y,h,a,b,t=white,m=solid) => drum(x,z,8,y,y+h,a,b,t,m,false)
    const wall = y => r-.073*y
    block(x,z,7.68,3.35)
    block(x,z,3.35,7.68)
    block(x,z,5.72,5.72)
    course(0,.26,r+.24,r+.24,stone)
    course(.26,0,r+.24,r+.19,stone)
    course(.26,.25,r+.19,r+.05)
    course(.51,.18,r+.05,wall(.69))
    course(.69,18.46,wall(.69),wall(19.15),white,brick)
    for (const y of [3.75,6.89,10.03,13.17,16.31]) {
      const a=wall(y)
      course(y,0,a,a+.015,stone)
      course(y,.08,a+.015,a+.077,0xcac6bf)
      course(y+.08,.09,a+.077,a+.077)
      course(y+.17,.08,a+.077,wall(y+.25))
    }
    for (let side=0;side<8;side++) {
      frame(x,z,side*pi/4)
      // Narrow raised arrises, with projecting corbels beneath the gallery.
      const a=wall(.69), b=wall(19.15)
      bar([-a*k+.055,.69,a],[-b*k+.055,19.15,b],.104,0xedeae3,solid,.082)
      for (const f of [-1,1]) {
        box(f*.56,18.93,2.32,.24,.59,.35,white)
        bar([f*.56,18.62,2.26],[f*.56,19.23,2.78],.19,0xd8d4cb,solid,.23)
      }
      for (let floor=0;floor<6;floor++) {
        const door = side===0 && floor===0
        if (!door && (side%2 || (side===2 || side===6) && floor%2===0)) continue
        const y=door ? .45 : 1.05+floor*3.14, h=door?2.36:1.47, w=door?1.31:.79
        const d=wall(y)+.042, top=y+h, dt=wall(top)+.042
        const face=(width,dy0,dy1,offset,col,mat) => {
          const a=d-.073*dy0+offset,b=d-.073*dy1+offset
          patch([[-width/2,y+dy0,a],[width/2,y+dy0,a],[width/2,y+dy1,b],[-width/2,y+dy1,b]],col,mat)
        }
        face(w+.3,-.07,h+.14,0,0x8e8981)
        face(w+.06,0,h,.017,seal)
        face(w-.07,.055,h-.055,.03,door?0x3d4547:0x263f4c,door?solid:glass)
        for (const f of [-1,1]) {
          const dx=f*(w/2+.091)
          bar([dx,y,d+.061],[dx,top,dt+.061],.15,white,solid,.18)
          box(dx,top-.059,dt+.09,.226,.126,.24,white)
          box(dx,y+.094,d+.092,.205,.19,.23,white)
          const bead=f*(w/2-.024)
          bar([bead,y,d+.048],[bead,top,dt+.048],.034,door?iron:stone,alloy,.04)
          if (door) {
            for (const j of [.44,1.28]) box(f*.312,y+j,d-.073*j+.055,.49,.62,.065,0x555d5d)
            // Return the paired bronze pulls into the sloping door leaves.
            for (const j of [.92,1.2]) box(f*.112,y+j,d-.073*j+.07,.052,.042,.105,warm,alloy)
            box(f*.112,1.51,d+.04,.038,.34,.052,warm,alloy)
          }
        }
        bar([0,y,d+.055],[0,top,dt+.055],.048,door?seal:stone)
        for (const j of door?[.81]:[.38,.71]) box(0,y+h*j,d-.073*h*j+.06,w,.055,.05,stone)
        box(0,y-.055,d+.07,w+.49,.136,.39,white)
        box(0,y-.147,d+.048,w+.33,.05,.29,stone)
        box(0,top+.033,dt+.081,w+.54,.135,.38,white)
        box(0,top-.055,dt+.061,w+.32,.042,.25,0xd6d2c8)
        const half=w/2+.28, g=top+.118
        patch([[-half,g,dt+.1],[half,g,dt+.1],[0,g+.39,dt+.1]],0xdad7cc)
        for (const f of [-1,1]) bar([f*half,g,dt+.1],[0,g+.42,dt+.1],.107,white,solid,.35)
        box(0,g+.1,dt+.153,.132,.19,.163,white)
        if (door) {
          for (let j=0;j<3;j++) box(0,.067+j*.13,4.30-.275*j,2.06-j*.08,.14,.38,stone)
          block(x,z+4.08,2.06,.84)
          box(1.02,1.58,d-.066,.39,.57,.088,iron)
          for (const f of [-1,1]) for (const t of [-1,1])
            box(1.02+f*.158,1.58+t*.247,d-.02,.017,.017,.012,warm,alloy)
          label('호미곶등대',1.02,1.61,d-.016,.355,.127,0xeac491)
        }
      }
    }
    // Soffits are conspicuous looking up from the foot of the tower. Connect
    // stepped courses with horizontal annuli rather than leaving sky gaps.
    course(19.15,0,wall(19.15),2.26,stone)
    course(19.15,.23,2.26,2.76)
    course(19.38,.12,2.76,2.82,stone)
    course(19.5,0,2.82,2.94,stone)
    course(19.5,.25,2.94,2.94)
    course(19.75,0,2.94,2.98,iron,alloy)
    drum(x,z,8,19.75,19.82,2.98,2.98,zinc,alloy)
    course(19.82,1.69,1.98,1.9,white,brick)
    course(21.51,.27,1.9,2.33)
    course(21.78,0,2.33,2.39,stone)
    drum(x,z,8,21.78,21.97,2.39,2.39,white)
    for (let i=0;i<8;i++) {
      frame(x,z,i*pi/4)
      guard(5.72*k,19.82,2.86,.37)
      guard(4.56*k,21.97,2.28,.58)
      if (!(i%2)) {
        box(0,20.61,1.96,.69,1.46,.11,iron)
        panel(0,20.74,2.022,.57,1.01,pane,glass)
      }
    }
    const lantern=(y,h,a,b,t,m=alloy) => drum(x,z,16,y,y+h,a,b,t,m,false)
    lantern(21.97,.46,1.64,1.64,white,solid)
    lantern(22.43,0,1.64,1.7,zinc)
    lantern(22.43,.14,1.7,1.7,iron)
    lantern(22.57,0,1.7,1.53,zinc)
    lantern(22.57,1.74,1.53,1.53,0x709097,glass)
    for (let i=0;i<16;i++) {
      frame(x,z,i*pi/8)
      box(-1.53*tan(pi/16),23.44,1.55,.058,1.78,.075,iron,alloy)
      bar([-.3,22.57,1.55],[.3,24.31,1.55],.022,iron,alloy)
      box(0,23.44,1.55,.62,.028,.043,iron,alloy)
    }
    lantern(24.31,0,1.53,1.62,zinc)
    lantern(24.31,.16,1.62,1.86,iron)
    lantern(24.47,.09,1.86,1.86,zinc)
    lantern(24.56,.57,1.86,1.12,0x434d52)
    lantern(25.13,.34,1.12,.32,0x505d61)
    lantern(25.47,0,.32,.27,zinc)
    lantern(25.47,.17,.27,.27,iron)
    drum(x,z,16,25.64,25.64,.27,.055,zinc,alloy)
    drum(x,z,8,25.64,26.4,.046,.022,iron,alloy)
  }
  lighthouse()
  flush('호미곶등대')

  // Glazing strips with individual solar films, transoms, drip cap and deep sill.
  function windows(x,base,z,w,h,count,door=false,trim=silver) {
    const step=w/count, frameMat=trim===white?solid:alloy, room=detail()
    // Form returns on the exposed jambs and on each walk-up door mullion.
    // Spend the faces saved on the buried backs of the sill and drip cap.
    function jamb(px,i) {
      const r=i===count?.033:.0325
      panel(px,base+h/2,z+.066,r*2,h,trim,frameMat)
      for (const f of [-1,1]) {
        if (!door && (f<0 ? i!==0 : i!==count)) continue
        const dx=px+f*r, a=z+.066, b=z+.012
        const l=f<0?b:a, rZ=f<0?a:b
        patch([[dx,base,l],[dx,base,rZ],[dx,base+h,rZ],[dx,base+h,l]],trim,frameMat,null,[.71,.71,.62,.62])
      }
    }
    function ledge(y,width,height,front) {
      const l=x-width/2, r=x+width/2, a=y-height/2, b=y+height/2
      const rect = d => [[l,a,d],[r,a,d],[r,b,d],[l,b,d]]
      const rear=rect(z-.044), face=rect(front)
      patch(face,trim,frameMat)
      for(let i=0;i<4;i++) {
        const j=(i+1)%4
        patch([rear[i],rear[j],face[j],face[i]],trim,frameMat)
      }
    }
    panel(x,base+h/2,z+.018,w+.14,h+.15,seal)
    for(let i=0;i<count;i++) {
      const l=x-w/2+i*step
      const tone=[pane,0x425862,0x526873,0x364e59][Math.floor(rand()*4)]
      panel(l+step/2,base+h/2,z+.034,step-.055,h-.06,tone,glass,room,[.82,.82,.53,.53])
      jamb(l,i)
    }
    jamb(x+w/2,count)
    ledge(base,w+.17,.09,z+.166)
    ledge(base+h,w+.18,.092,z+.188)
    panel(x,base+h*.76,z+.074,w,.055,trim,frameMat)
    if (door) {
      for (const f of [-1,1]) {
        box(x+f*step,base+h*.38,z+.09,.08,h*.76,.1,trim,frameMat,false)
        box(x+f*.114,base+1.03,z+.146,.037,.59,.047,silver,alloy)
      }
      panel(x,base+.51,z+.084,step*2,.105,white)
    }
  }
  function equipment(x,y,z) {
    box(x,y+.14,z,2.38,.28,1.57,zinc)
    box(x,y+.77,z,2.16,1.14,1.31,0xd5d5cc)
    panel(x,y+.73,z+.662,1.88,.83,iron)
    for(let j=0;j<6;j++) panel(x,y+.39+j*.136,z+.68,1.9,.06,silver)
    box(x+1.55,y+.71,z,.99,.56,.65,silver,alloy)
    box(x+2,y+.49,z,.58,.97,.65,zinc,alloy)
  }
  function hip(w,h,d,rise,color) {
    const a=w/2+.38, b=d/2+.38, e=a*.64
    const roof=(x,z)=>[x,h,z], peak=x=>[x,h+rise,0]
    box(0,h-.103,0,2*a,.22,2*b,iron)
    for(const f of [-1,1]) {
      patch([roof(-a*f,b*f),roof(a*f,b*f),peak(e*f),peak(-e*f)],color,alloy)
      patch([roof(a*f,b*f),roof(a*f,-b*f),peak(e*f)],color,alloy)
      for(const k of [-1,1]) bar(peak(e*f),roof(a*f,k*b),.11,iron)
      for(let i=-Math.floor(e);i<=Math.floor(e);i++) bar(peak(i),roof(i,b*f),.046,zinc)
    }
    box(0,h+rise,0,e*2+.24,.155,.165,iron)
  }
  function shell(x,z,w,d,h,yaw,color) {
    const sideways=Math.abs(yaw)===east
    block(x,z,sideways?d:w,sideways?w:d)
    frame(x,z,yaw)
    box(0,h/2,0,w,h,d,color,solid,false)
    box(0,.238,0,w+.13,.48,d+.13,stone)
    box(0,h-.23,0,w+.14,.13,d+.14,zinc)
    box(0,h-.069,0,w+.32,.16,d+.32,white)
  }
  function lodge(x,z,w,d,yaw,h,pitched,title) {
    shell(x,z,w,d,h,yaw,white)
    if(pitched) hip(w,h+.12,d,1.54,0x586675)
    else equipment(w*.16,h,0)
    for(let side=0;side<4;side++) {
      frame(x,z,yaw+side*east)
      const width=side%2?d:w, front=(side%2?w:d)/2
      const count=2*Math.floor(width/7)+1
      for(let i=0;i<count;i++) {
        const entry=!side && i===(count-1)/2, px=(i-(count-1)/2)*width/count
        windows(px,entry ? .09 : .91,front,entry?2.16:width/count*.61,entry?2.64:1.73,2,entry,white)
      }
      for(const f of [-1,1]) box(f*(width/2-.28),h/2,front+.052,.102,h-.19,.105,zinc,alloy)
      if(!side) {
        box(0,2.98,front+.67,3.55,.168,1.58,zinc,alloy)
        for(const f of [-1,1]) bar([f*1.46,3.66,front],[f*1.46,3.02,front+1.35],.047,iron)
        if(title) label(title,0,4.39,front+.12,9,1.3,iron)
      }
    }
  }
  lodge(21,-75,18,16,0,4.11,true)
  lodge(24.5,-51.5,19,11,0,3.89,true)
  lodge(57.5,-60,12,15,west,3.82,false)
  lodge(57,-75,12,10,east,3.98,true)
  lodge(50.5,-85.5,19,11,north,4.04,false)
  lodge(19.5,-108,21,22,0,6.35,true,'등대역사관')
  flush('등대 관사와 역사관')

  // Museum wings around a south forecourt; glazed link and circular entry rotunda.
  function wing(x,z,w,d,h,yaw,color) {
    shell(x,z,w,d,h,yaw,color)
    for(let i=0;i<4;i++) {
      frame(x,z,yaw+i*east)
      const span=i%2?d:w, front=(i%2?w:d)/2
      const n=Math.max(2,Math.round(span/6))
      for(let j=0;j<n;j++) {
        const dx=(j+.5-n/2)*span/n
        box(dx-span/n/2+.24,h/2,front+.09,.34,h,.34,white)
        windows(dx,1.12,front,span/n*.65,2.35,3,false,iron)
        if(h>8) windows(dx,h-3.71,front,span/n*.78,2.26,3,false,iron)
      }
      box(0,4.24,front+.27,span+.32,.27,.82,silver,alloy)
      box(0,h+.26,front,span+.36,.55,.39,white)
    }
    frame(x,z,yaw)
    for(let j=-1;j<=1;j++) equipment(w*.26*j,h,0)
  }
  wing(-57,-155,122,30,9.25,0,0xd5d5d1)
  wing(-99,-125.5,38,29,11.72,0,0xb7bdbe)
  wing(-18,-127.5,44,25,7.26,0,0xede7da)
  wing(-60,-134,40,12,5.2,0,iron)
  const rotunda = (a,b,r,t,m=alloy) => drum(-60,-124,24,a,b,r,r,t,m)
  block(-60,-124,23,12)
  block(-60,-124,12,23)
  block(-60,-124,18,18)
  rotunda(0,.45,11.45,stone,solid)
  rotunda(.45,6.15,11.38,pane,glass)
  rotunda(6.15,7.99,11.87,white,solid)
  rotunda(7.99,8.26,12.28,silver)
  rotunda(8.26,10.2,8.1,pane,glass)
  drum(-60,-124,24,10.2,11.4,8.46,2.65,silver,alloy)
  for(let i=0;i<24;i++) {
    frame(-60,-124,pi*i/12)
    box(-1.50,3.24,11.43,.13,5.94,.24,silver,alloy)
    box(0,4.2,11.41,3.06,.09,.12,silver,alloy)
    box(-1.07,9.25,8.13,.09,2,.13,white)
  }
  frame(-60,-124)
  windows(0,.06,11.57,5.75,3.25,4,true)
  box(0,3.68,11.75,10.42,.38,2.42,white)
  box(0,7.02,11.78,13.12,1.7,.33,white)
  label('국립등대박물관',0,7.02,11.97,10.4,1.53,iron)
  flush('국립등대박물관')

  // East-facing crescent: segmented silver rainscreen and recessed ribbon windows.
  function memorial() {
    const x=-255,z=-11.5
    shell(-259,z,42,38,16.8,east,0xb8c1c5)
    for(const side of [-1,1]) {
      frame(-259,z+21*side,side>0?0:north)
      for(let j=0;j<3;j++) windows(0,2.17+4.71*j,0,34,2.42,18)
      for(let j=-4;j<=4;j++) box(j*4,8.37,.29,.32,16.73,.89,silver,alloy)
      box(0,16.97,0,38.4,.48,1.72,silver,alloy)
    }
    frame(-259,z,west)
    for(let j=0;j<3;j++) windows(0,2.1+4.72*j,19,38.75,2.3,20)
    for(const r of [-12,0,12]) equipment(r,16.85,6)
    const n=40, rx=40, rz=24.28, delta=2*pi/n
    // Strip collision follows the curved glazed ground floor.
    for(let j=0;j<16;j++) {
      const dz=(j-7.5)*rz/8, reach=rx*Math.sqrt(1-(dz/rz)**2)
      block(x+reach/2,z+dz,reach,rz/8)
    }
    const p=(i,y,r=0)=>[x+(rx+r)*cos(delta*i),y,z-(rz+r)*sin(delta*i)]
    frame(0,0)
    for(let i=-10;i<10;i++) {
      const surface=(low,high,inner,outer,t,m=alloy) => {
        patch([p(i,low,inner),p(i+1,low,inner),p(i+1,high,outer),p(i,high,outer)],t,m)
      }
      for(let j=0;j<4;j++) {
        const base=j*4.72, lip=1.15+j*.34
        surface(base,base+3.22,0,0,j===0?pane:0x54707c,glass)
        surface(base+3.22,base+3.32,0,lip,iron)
        surface(base+3.32,base+4.01,lip,lip+.13,0xc4cbcd)
        surface(base+4.01,base+4.06,lip+.13,lip+.13,zinc)
        surface(base+4.06,base+4.66,lip+.13,lip+.24,silver)
        surface(base+4.66,base+4.72,lip+.24,0,white)
        bar(p(i,base,.058),p(i,base+3.22,.058),.13,silver,alloy)
        bar(p(i,base+3.32,lip+.018),p(i,base+4.66,lip+.265),.049,zinc)
        for(const y of [1.02,2.48]) bar(p(i,base+y,.03),p(i+1,base+y,.03),.077,zinc)
      }
      patch([[x,18.88,z],p(i,18.88),p(i+1,18.88)],stone)
      bar(p(i,18.88),p(i,20.08),.09,zinc,alloy)
      for(const y of [19.32,20.07]) bar(p(i,y),p(i+1,y),.066,silver,alloy)
    }
    box(-247,18.01,z,16,1.74,42,silver,alloy)
    // Close both ends of the curved curtain wall where it returns to the west wing.
    for (const sign of [-1,1]) {
      box(x+.055,9.43,z+sign*22.46,.22,18.86,7.93,silver,alloy)
      box(x+7.85,9.44,z+sign*21.28,15.7,18.88,.46,zinc,alloy)
    }
    const cap=(a,b,r,t,m=alloy)=>drum(-241,z,32,a,b,r,r,t,m)
    cap(18.88,20.12,11.7,silver)
    cap(20.12,23.63,10.86,pane,glass)
    cap(23.63,24.24,12.44,white)
    drum(-241,z,32,24.24,25.77,12.44,3.75,silver,alloy)
    for(let i=0;i<32;i++) {
      frame(-241,z,pi*i/16)
      box(1.07,21.85,10.9,.14,3.61,.23,silver,alloy)
      bar([0,24.28,12.45],[0,25.8,3.72],.078,zinc)
    }
    frame(-215,z,east)
    windows(0,.05,.16,7.48,3.12,6,true)
    box(0,3.85,.48,16.5,.49,4.85,silver,alloy)
    box(0,8.72,1.51,17.47,1.31,.58,silver,alloy)
    label('새천년기념관',0,8.71,1.83,12.8,1.46,iron)
  }
  memorial()
  flush('새천년기념관')

  // Shell stage. Each arched rib flares out from the narrower rear service wall.
  function stage() {
    frame(-137.5,-44.5)
    block(-137.5,-44.5,45,21.9)
    block(-137.5,-44.5,46.5,7)
    box(0,.637,0,45,1.274,21.9,stone)
    box(0,1.31,0,45.38,.16,22.26,0xd4c9b7)
    box(0,5.2,-8,32,7.7,5,0x716d69)
    panel(0,5.24,-5.47,22.4,7.1,seal)
    panel(0,5.22,-5.43,21.87,6.64,0x293437)
    for(const f of [-1,1]) {
      for(let j=0;j<7;j++) box(f*(11.6+.64*j),5.29,-5.43,.53,7.66,.28,0xa47b5b)
      box(f*18.86,3.31,-6.2,5.4,3.9,8.3,white)
      box(f*18.86,5.3,-6.2,5.6,.21,8.5,zinc)
      box(f*18.86,2.65,-2.01,1.62,2.57,.18,iron)
      for(let j=0;j<7;j++) box(f*16.62,8.31+j*.42,4.1,.94,.38,.78,seal)
      bar([f*16.62,11.2,4.1],[f*16.62,13.36,4.1],.07,iron)
    }
    const arc=(i,j,offset=0)=>{
      const a=pi*(i/32-.5), t=j/8
      return [(18.4+6.1*t)*sin(a),1.41+(10.34+5.92*t)*cos(a)+offset,-11.5+23*t]
    }
    for(let i=0;i<32;i++) {
      for(let j=0;j<8;j++) {
        const skin = h=>[arc(i,j,h),arc(i+1,j,h),arc(i+1,j+1,h),arc(i,j+1,h)]
        patch(skin(0),0xced2d1)
        patch(skin(.35).reverse(),i%4?white:0xe1e5e6,alloy)
        if(i%2===0) bar(arc(i,j,.36),arc(i,j+1,.36),.09,zinc,alloy)
        if(j%2===0) bar(arc(i,j),arc(i+1,j),.19,silver,alloy)
      }
      bar(arc(i,8),arc(i+1,8),.67,white,solid,.48)
      bar(arc(i,8,-.94),arc(i+1,8,-.94),.18,silver,alloy)
      bar(arc(i,8,i%2?-.94:0),arc(i+1,8,i%2?0:-.94),.096,zinc,alloy)
      bar(arc(i,0),arc(i+1,0),.41,white)
    }
    for(const f of [-1,1]) {
      bar([f*21.35,1.31,-6],[f*24.45,1.31,11.5],1.02,white)
      block(-137.5+f*23.6,-37.75,2.52,9.5)
    }
    for(let j=0;j<4;j++) {
      const h=.33*(j+1)
      box(0,h/2,11.46-j*.32,27,h,.36,stone)
    }
    block(-137.5,-33.13,27,.66)
  }
  stage()
  flush('해맞이광장 야외무대')

  const shops = [
    '해맞이식당','바다마을','호미곶 기념품','해돋이 카페','동해 횟집','포항물회',
    '해풍 건어물','등대다방','구룡포 과메기','바다국수','돌문어집','새벽상회',
    '해맞이빵','문어라면','수평선','오징어구이','해안식당','해녀의 집',
  ]
  const fascia = [0x245271,0x953e32,0x325f58,0x594438,0x2f4348,0x993935]
  const plaster = [0xe9e3d5,0xcacac1,0xdad1bf,0xb79983,0x979f9f,0xe7e5e1]
  function shop(id,x,z,w,d,yaw,levels) {
    const color=fascia[id%6], h=4.51+(levels-1)*3.31+rand()*.43, f=d/2
    shell(x,z,w,d,h,yaw,plaster[(id*5)%6])
    const width=w-1.15
    windows(0,.1,f,width,2.76,2*Math.max(3,Math.round(width/2.8)),true,iron)
    box(0,3.65,f+.147,w-.29,1.04,.31,color)
    label(shops[id],0,3.68,f+.315,Math.min(w*.91,shops[id].length*1.08),1.04)
    box(0,4.211,f+.18,w-.09,.081,.51,silver,alloy)
    for(const side of [-1,1]) {
      box(side*(w/2-.26),1.52,f+.1,.39,3.04,.27,zinc)
      box(side*(w/2-.113),h*.5,f+.264,.092,h-.27,.11,silver,alloy)
      if(id%3===1) {
        box(side*w*.343,1.39,f+.09,1.34,.68,.03,color)
        label('영업중',side*w*.343,1.4,f+.111,1.17,.43)
      }
    }
    if(id%3!==1) {
      const n=Math.ceil(w/.57)
      for(let j=0;j<n;j++) {
        const a=(j/n-.5)*w, b=a+w/n, t=j%2 && id%2?white:color
        patch([[a,2.49,f+1.32],[b,2.49,f+1.32],[b,3.12,f+.19],[a,3.12,f+.19]],t)
        patch([[a,3.12,f+.19],[b,3.12,f+.19],[b,2.49,f+1.32],[a,2.49,f+1.32]],0xabaaa3)
        panel((a+b)/2,2.405,f+1.32,b-a,.175,t)
      }
      for(const side of [-1,1]) bar([side*width/2,2.98,f],[side*width/2,2.45,f+1.32],.046,iron)
    }
    for(let j=1;j<levels;j++) {
      const y=4.69+(j-1)*3.31
      windows(0,y,f,width,2.28,Math.ceil(width/1.52),false,id%2?white:iron)
      if(id%3===0) {
        box(0,y-.18,f+.42,width,.22,1.05,stone)
        guard(width,y-.09,f+.87,.63,false)
      }
    }
    if(id%5===2) hip(w,h+.12,d,1.19,0x5b6468)
    else {
      for(const side of [-1,1]) {
        box(0,h+.19,side*f,w,.45,.193,stone)
        box(side*w/2,h+.19,0,.19,.45,d,stone)
      }
      equipment(-w*.18,h,-d*.21)
      if(levels>1) {
        box(w*.233,h+1.21,-d*.17,3.24,2.42,3.7,stone)
        box(w*.233,h+2.47,-d*.17,3.56,.16,4.01,zinc)
      }
    }
    for(const side of [-1,1]) {
      frame(x,z,yaw+side*east)
      windows(0,1.03,w/2,d*.58,1.6,4)
      if(levels>1) windows(0,5.13,w/2,d*.74,1.74,5)
      box(-side*d*.32,h/2,w/2+.083,.082,h,.116,zinc,alloy)
    }
    frame(x,z,yaw+pi)
    windows(-w*.186,1.61,f,w*.38,.96,3)
    box(w*.303,1.206,f+.086,1.36,2.41,.18,zinc)
  }
  // The first row presents its shopfronts to the square; the return faces the sea.
  shop(0,-2.7,53.2,12.6,16.4,north,2)
  shop(1,11.45,52.8,12.5,14.7,north,1)
  shop(2,23.95,52.2,11.28,14.4,north,1)
  shop(3,38.86,52.23,15.42,14.46,north,2)
  shop(4,38.4,67.11,12.96,17.2,east,2)
  shop(5,39.4,82.65,13.83,15.2,east,1)
  shop(6,20.91,71.29,14.69,14.19,west,1)
  shop(7,-.54,79.05,14.56,15.27,0,2)
  flush('광장 상가')
  for(let j=0;j<5;j++) {
    const d=13.5+rand()*2.8
    shop(8+j,49-d/2,96+j*12,10.55+rand()*.99,d,east,[2,1,2,1,3][j])
    shop(13+j,19.54,96+j*12,10.32+rand()*.87,14.72,east,1+j%2)
  }
  flush('해안 상가')
  scene.add(group)
}
