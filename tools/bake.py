"""Regenerate src/grain.js in memory, without intermediate assets:
"$HOME/Library/VibeCoding/AgentTools/procedural-3d/.venv/bin/python" tools/bake.py
"""
from base64 import b64encode
from gzip import compress
from pathlib import Path

import bpy
import numpy as np

N, SEED, PAD = 128, 82171, 14


def aggregate():
    # Units are texels. Work on a torus, including the fine fracture noise.
    rng = np.random.default_rng(SEED)
    y, x = np.indices((N, N))

    def noise(steps):
        a = rng.standard_normal(x.shape)
        for _ in range(steps):
            for axis in (0, 1):
                a = (2*a + np.roll(a, 1, axis) + np.roll(a, -1, axis)) / 4
        return a / a.std()

    # Different minerals cleave at different levels. Rounded, tilted crystal
    # facets sit in a more porous matrix; a few have spalled into deep pits.
    grain = noise(1)
    h = .18*noise(9) + .10*grain + .055*noise(0)
    rough = .79 + .043*grain
    warp_x, warp_y = .34*noise(4), .34*noise(4)
    for _ in range(670):
        u, v = rng.uniform(0, N, 2)
        dx = (x + warp_x - u + N/2) % N - N/2
        dy = (y + warp_y - v + N/2) % N - N/2
        angle = rng.uniform(0, np.pi)
        c, s = np.cos(angle), np.sin(angle)
        a = (dx*c + dy*s) / rng.uniform(1.1, 4.6)
        b = (dy*c - dx*s) / rng.uniform(.9, 2.7)
        facet = np.clip(1.1 - .8*(a**4 + b**4), 0, 1)
        pit = rng.random() < .18
        lift = rng.uniform(-.94, -.38) if pit else rng.uniform(.20, .69)
        h = h*(1 - .45*facet) + facet*(lift + .19*a - .11*b)
        polish = .89 if pit else rng.uniform(.39, .72)
        rough += facet*(polish - rough)
    return h, np.clip(rough, .32, .94)


def mesh(name, points, faces):
    geo = bpy.data.meshes.new(name)
    geo.from_pydata(points, [], faces)
    obj = bpy.data.objects.new(name, geo)
    bpy.context.collection.objects.link(obj)
    mat = bpy.data.materials.new(name)
    geo.materials.append(mat)
    obj.select_set(True)
    return geo, mat.node_tree


def bake(h, rough):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    scene = bpy.context.scene
    scene.render.engine = 'CYCLES'
    scene.cycles.device = 'CPU'
    scene.cycles.samples = 1
    scene.cycles.seed = SEED
    scene.cycles.use_denoising = False
    scene.cycles.use_adaptive_sampling = False
    print('Blender', bpy.app.version_string, scene.render.engine, scene.cycles.device)

    # Continue the same surface a full AO radius past all four sides.
    size = N + 2*PAD
    y, x = np.indices((size, size)) - PAD
    points = np.stack((x+.5, y+.5, h[y % N, x % N]), axis=-1)
    faces = [(i, i+1, i+1+size, i+size) for j in range(size-1)
             for i in range(j*size, j*size+size-1)]
    high, tree = mesh('Relief', points.reshape(-1, 3).tolist(), faces)
    high.polygons.foreach_set('use_smooth', np.ones(len(faces), dtype=bool))
    attr = high.attributes.new('polish', 'FLOAT', 'POINT')
    attr.data.foreach_set('value', rough[y % N, x % N].astype('f').ravel())
    value = tree.nodes.new('ShaderNodeAttribute')
    value.attribute_name = attr.name
    tree.links.new(value.outputs['Fac'], tree.nodes['Principled BSDF'].inputs['Roughness'])

    bpy.ops.mesh.primitive_plane_add(size=N, location=(N/2, N/2, 0))
    target = bpy.context.object
    bpy.data.objects['Relief'].select_set(True)
    mat = bpy.data.materials.new('Receiver')
    target.data.materials.append(mat)
    nodes = mat.node_tree.nodes
    image = bpy.data.images.new('Linear', N, N, float_buffer=True)
    image.colorspace_settings.name = 'Non-Color'
    nodes.active = dest = nodes.new('ShaderNodeTexImage')
    dest.image = image

    def project(kind):
        result = bpy.ops.object.bake(type=kind, use_selected_to_active=True,
            cage_extrusion=4, max_ray_distance=9, margin=0, normal_space='TANGENT',
            normal_r='POS_X', normal_g='POS_Y', normal_b='POS_Z')
        assert result == {'FINISHED'}
        pixels = np.empty(N*N*4, dtype='f')
        image.pixels.foreach_get(pixels)
        return pixels.reshape(N, N, 4)

    normal = project('NORMAL')[..., :2]
    roughness = project('ROUGHNESS')[..., 0]
    # Evaluate Cycles' ray-traced AO as emission to bound its distance and
    # prevent scene lights or color management from contaminating visibility.
    ao = tree.nodes.new('ShaderNodeAmbientOcclusion')
    ao.inputs['Distance'].default_value = PAD-2
    ao.samples = 128
    emit = tree.nodes.new('ShaderNodeEmission')
    tree.links.new(ao.outputs['AO'], emit.inputs['Color'])
    tree.links.new(emit.outputs[0], tree.nodes['Material Output'].inputs['Surface'])
    visibility = project('EMIT')[..., 0]
    return np.dstack((normal, visibility, roughness))


def indexed(texels):
    # Weighted median cut: a single byte per texel; expand before filtering.
    pixels = texels.reshape(-1, 4)
    ids = np.empty(len(pixels), dtype='u1')
    palette = []

    def split(group, depth):
        data = pixels[group]
        if depth == 0:
            ids[group] = len(palette)
            palette.append(data.mean(axis=0))
            return
        axis = np.argmax(data.std(axis=0) * [1, 1, 1.8, .63])
        ordered = group[data[:, axis].argsort(kind='stable')]
        split(ordered[:len(group)//2], depth-1)
        split(ordered[len(group)//2:], depth-1)

    split(np.arange(len(pixels)), 8)
    # Refit centres so the rare deep voids and steep chips aren't averaged
    # away by the equal-size bins. Small blocks bound temporary memory.
    palette = np.array(palette, dtype='f')
    weights = np.array([1, 1, 1.8, .63], dtype='f')
    for _ in range(6):
        for i in range(0, len(pixels), 512):
            delta = (pixels[i:i+512, None] - palette) * weights
            ids[i:i+512] = np.einsum('ijk,ijk->ij', delta, delta).argmin(axis=1)
        counts = np.bincount(ids, minlength=256)
        used = counts > 0
        for channel in range(4):
            sums = np.bincount(ids, pixels[:, channel], minlength=256)
            palette[used, channel] = sums[used] / counts[used]
    return np.rint(np.clip(palette, 0, 1)*255).astype('u1'), ids


def generate():
    h, rough = aggregate()
    baked = bake(h, rough)
    palette, ids = indexed(baked)
    restored = palette[ids].reshape(N, N, 4) / 255
    for i, name in enumerate(('Nx', 'Ny', 'AO', 'Roughness')):
        a, b = baked[..., i], restored[..., i]
        print(f'{name}: baked {a.min():.3f}..{a.max():.3f}; indexed {b.min():.3f}..{b.max():.3f}')
        assert b.std() > .012
    # Blender float pixels start at bottom left. A rise along +U or +V
    # must tip the decoded normal the other way on the corresponding axis.
    for i, axis in enumerate((1, 0)):
        slope = np.roll(h, 1, axis) - np.roll(h, -1, axis)
        corr = np.corrcoef(slope.ravel(), restored[..., i].ravel())[0, 1]
        print('normal', 'XY'[i], 'vs -dH/d' + 'UV'[i], round(corr, 4))
        assert corr > .8
    data = b64encode(palette.tobytes() + ids.tobytes()).decode('ascii')
    output = Path(__file__).resolve().parents[1] / 'src/grain.js'
    source = f'''// Generated by tools/bake.py (seed {SEED}). 256 linear RGBA entries: normal XY, AO, roughness, then {N}² indices.
import {{ DataTexture, LinearFilter, LinearMipmapLinearFilter, NoColorSpace, RepeatWrapping }} from 'three'

const packed='{data}'
let grain
export function stoneGrain(){{
 if(grain)return grain
 const bytes=atob(packed),pixels=new Uint8Array({N}*{N}*4)
 for(let i=0;i<{N}*{N};i++){{
  const offset=4*bytes.charCodeAt(1024+i)
  for(let c=0;c<4;c++)pixels[4*i+c]=bytes.charCodeAt(offset+c)
 }}
 grain=new DataTexture(pixels,{N},{N})
 grain.colorSpace=NoColorSpace
 grain.flipY=false // Cycles and DataTexture both start at the lower left (+V = +Y).
 grain.wrapS=grain.wrapT=RepeatWrapping
 grain.generateMipmaps=true
 grain.minFilter=LinearMipmapLinearFilter
 grain.magFilter=LinearFilter
 grain.anisotropy=2
 grain.needsUpdate=true
 return grain
}}
'''
    print('gzip bytes:', len(compress(source.encode())))
    if output.exists() and output.read_text() == source:
        print('Identical to', output.name)
    else:
        output.write_text(source)


if __name__ == '__main__':
    generate()
