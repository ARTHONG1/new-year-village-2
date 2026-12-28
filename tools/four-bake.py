"""Bake the four interiors' relief and turned lotus spindle. From the repository root:

"$HOME/Library/VibeCoding/AgentTools/procedural-3d/.venv/bin/python" tools/four-bake.py
Add --check to regenerate and compare in memory without writing the module.
"""

import argparse
import base64
import json
import struct
import zlib
from pathlib import Path

import bpy
import numpy as np


SEED = 270104
OUTPUT = Path(__file__).resolve().parents[1] / 'src/four/fired.js'
TAU = 2 * np.pi


def unit(v):
    return v / np.linalg.norm(v, axis=-1, keepdims=True)


def ease(x):
    a = np.clip(x, 0, 1)
    return a * a * (3 - 2 * a)


def wrap(x):
    return (x + .5) % 1 - .5


def ridge(x):
    return np.exp(-x*x)


class Tile:
    """Heights are in texels, evaluated at the centers of a toroidal UV domain."""

    def __init__(self, w, h, seed):
        self.rng = np.random.default_rng(seed)
        self.w, self.h = w, h
        y, x = np.indices((h, w))
        self.u, self.v = (x + .5) / w, (y + .5) / h

    def noise(self, nx, ny=None, *, u=None, v=None):
        ny = ny or nx
        a = self.rng.uniform(-1, 1, (ny, nx))
        x = (self.u if u is None else u) * nx
        y = (self.v if v is None else v) * ny
        i, j = np.floor(x).astype(int), np.floor(y).astype(int)
        fx, fy = ease(x - i), ease(y - j)
        p = a[j % ny, i % nx] * (1 - fx) + a[j % ny, (i + 1) % nx] * fx
        q = a[(j + 1) % ny, i % nx] * (1 - fx) + a[(j + 1) % ny, (i + 1) % nx] * fx
        return p * (1 - fy) + q * fy

    def filaments(self, count, length, width, bend, spread=np.pi):
        """Splat tapered, bowed fibers (or scratches) in small, wrapped rectangles."""
        out = np.zeros((self.h, self.w))
        rand = self.rng.uniform
        for _ in range(count):
            x, y = rand(0, self.w), rand(0, self.h)
            a = rand(-spread, spread)
            c, s = np.cos(a), np.sin(a)
            l, r = length * rand(.2, 1), width * rand(.5, 1.1)
            curve = bend * rand(-1, 1)
            dx, dy = abs(l*c) + 3*r + abs(curve), abs(l*s) + 3*r + abs(curve)
            j, i = np.ogrid[int(y-dy)-1:int(y+dy)+2, int(x-dx)-1:int(x+dx)+2]
            t = ((i-x)*c + (j-y)*s) / l
            d = (j-y)*c - (i-x)*s - curve * (1-t*t)
            out[j % self.h, i % self.w] += rand(.25, 1) * ridge(d/r) * ease(1 - t*t)
        return out


def brass(t):
    # Gilt armillary band: rolled lip, twin incisions, punched scale and compass roses.
    u, v, n = t.u, t.v, t.noise
    tarnish = .6*n(6, 5) + .32*n(17, 20) + .18*n(51, 39)
    edge = np.abs(wrap(v)) + .003*n(40, 24)
    polish = ridge(edge/.061)
    lip = ridge((edge-.033)/.024) * (.81 + .21*n(14, 8))
    cuts = ridge((edge-.071)/.006) + .56*ridge((edge-.09)/.005)
    length = .038 + .052*ridge(wrap(6*u)/.09)
    ticks = ridge(wrap(24*u)/.10) * ease((edge-.10)/.013) * ease((.114+length-edge)/.011)
    x, y = wrap(3*u-.5)*t.w/3, (v-.5)*t.h
    r = np.hypot(x, y)
    star = (np.abs(x / 14)**.64 + np.abs(y / 24)**.64 - 1)
    etch = ridge(star/.077) + .72*ridge((r-4)/.85) + .5*ridge((r-27)/.94)
    scuff = t.filaments(215, 16, .68, .54, .43) + t.filaments(84, 9, .62, .26)
    oxide = ease((tarnish-.14)*2.6) * (1 - polish)
    pits = ease((n(107, 97)-.17)*1.7) * oxide
    grooves = cuts + .87*ticks + .76*etch
    h = .57*lip - .55*grooves - .34*scuff - .24*pits + .16*tarnish + .063*n(31, 129)
    rough = .365 - .172*polish + .16*oxide + .13*grooves + .10*scuff + .045*n(16, 54)
    return h, rough


def wood(t):
    # Quarter-sawn walnut. Bent earlywood vessels wrap around a closed pin knot.
    u, v, n = t.u, t.v, t.noise
    dx, dy = wrap(u-.34), wrap(v-.39)
    knot = np.hypot(dx/.131, dy/.069)
    g = v + .021*n(3, 4) + .007*n(5, 13) + .002*n(9, 48)
    g -= .94*dy*ridge(knot*.55)
    wave = 12*g + .17*n(4, 17, v=g)
    grain = ridge(wrap(wave)/.112)
    vessels = ease((n(51, 116, v=g)+.06)*1.77) * (.31 + .69*grain)
    long = n(9, 95, v=g) + .46*n(19, 131, v=g)
    rays = ridge(wrap(g*47 + .16*n(6, 47, v=g))/.185)
    heart = ridge(knot*1.8)
    whorl = ridge(wrap(knot*2.15 + .16*n(6, 21))/.15) * ridge(.74*knot)
    h = .38*n(4, 15, v=g) + .165*long - .25*grain - .36*vessels - .092*rays
    h -= .6*heart + .43*whorl
    rough = .399 + .080*grain + .19*vessels + .059*long + .074*whorl + .052*n(4, 9)
    return h, rough


def end(t):
    # Off-center pith. Ease the outer rings into the adjacent cut without a hard border.
    n = t.noise
    x, y = wrap(t.u-.427), wrap(t.v-.554)

    def radius(a):
        d = np.maximum(0, np.abs(a)-.37)
        return np.abs(a) - d*d/.26

    r = np.hypot(radius(x)*.98, radius(y)*1.04)
    phase = 22*(r + .016*n(4) + .005*n(13) + .0017*n(41)) + .19*np.sin(r*47)
    late = ridge(wrap(phase)/.135)
    pores = ease((n(132)+.03)*2.1) * (.28 + .72*late)
    # Hairline radial checks, tapering out before the wrap.
    cracks = 0
    for a, lo, hi in ((.39,.13,.37), (2.38,.03,.29), (2.85,.23,.39), (4.69,.06,.34)):
        along = x*np.cos(a) + y*np.sin(a)
        across = y*np.cos(a) - x*np.sin(a) + .008*n(12) + .004*n(38)
        cracks += ridge(across/.0046) * ease((along-lo)/.067) * ease((hi-along)/.038)
    spokes = ridge(wrap(53*np.arctan2(y, x)/TAU + .14*n(9))/.177) * ease((.39-r)*11)
    h = .143*np.sin(TAU*phase) - .23*late - .302*pores - .086*spokes - .84*cracks + .077*n(69)
    return h, .529 + .086*late + .076*pores + .121*cracks + .053*n(8)


def paper(t):
    # Wet laid mulberry pulp: bruised bundles, shorter beaten fibers and a bamboo screen.
    n = t.noise
    fiber = t.filaments(1040, 15, .76, 2.2)
    knots = t.filaments(195, 21, 1.42, 2.3, .65)
    pulp = .49*n(11) + .32*n(38) + .26*n(101)
    screen = ridge(wrap(28*t.v + .054*n(6, 22))/.151)
    h = .247*pulp + .203*fiber + .164*knots - .056*screen + .06*n(161)
    return h, .822 + .081*pulp + .073*fiber - .046*knots + .036*n(95)


def stone(t):
    # Water-darkened coastal stone. Distort a broken mineral network and soften its rims.
    u, v, n = t.u, t.v, t.noise
    rock = .67*n(4) + .34*n(11) + .18*n(19)
    x = 5*u + .17*n(7) + .052*n(28)
    y = 4*v + .19*n(8) + .049*n(25)
    i, j = np.floor(x).astype(int), np.floor(y).astype(int)
    seed = t.rng.uniform(.08, .92, (4, 5, 2))
    near = far = np.full_like(x, np.inf)
    for a in (-1, 0, 1):
        for b in (-1, 0, 1):
            sx, sy = seed[(j+b) % 4, (i+a) % 5].transpose(2, 0, 1)
            d = np.hypot(x-i-a-sx, y-j-b-sy)
            far, near = np.minimum(far, np.maximum(near, d)), np.minimum(near, d)
    fracture = ridge((far-near)/.052) * ease(.41 + 1.31*n(6))
    grit = .21*n(39) + .155*n(72) + .133*n(132)
    holes = ease((n(65) - .45)*2.4)
    water = ease(.32 - 1.48*rock + .21*n(14) + .28*fracture)
    h = 1.55*rock + (.37*n(23) + grit - .53*holes) * (1-.43*water) - .84*fracture
    return h, .603 - .362*water + .094*n(17) + .086*holes + .11*grit


def cloth(t):
    # Interlaced warp/weft, twisted plies and a gathered diagonal fold.
    n = t.noise
    fold = wrap(t.u - t.v + .061*n(3))
    tuck = ridge((fold + .055)/.058) - .82*ridge(fold/.037)
    x = 24*t.u + .158*n(3, 5) + .16*tuck
    y = 24*t.v + .122*n(5, 4) - .1*tuck
    warp, weft = ridge(wrap(x)/.388), ridge(wrap(y)/.388)
    over = ease(.5 + 1.32*np.cos(np.pi*x)*np.cos(np.pi*y))
    thread = np.maximum(warp*(.59+.41*over), weft*(1-.41*over))
    twist = over*np.sin(TAU*(x*3+y)) + (1-over)*np.sin(TAU*(y*3-x))
    fuzz = .074*t.filaments(309, 6, .79, .92) + .068*n(132)
    h = .82*thread + .050*twist + 1.03*tuck + .47*n(4, 5) + fuzz
    return h, .937 - .154*thread + .032*twist + .049*n(12) + fuzz*.38


def ambient(height):
    """Local horizon occlusion only, with wrap. No sky, scene shadow or view lighting."""
    blocked = 0
    for j, i in ((0, 1), (1, 0), (1, 1), (1, -1)):
        # Opposite horizons cancel on an inclined plane, not in a cavity.
        span = 0
        for sign in (-1, 1):
            horizon = -np.inf
            for k in (1, 2, 4, 7, 12, 20):
                delta = np.roll(height, (j*k*sign, i*k*sign), (0, 1)) - height
                horizon = np.maximum(horizon, delta / (k*np.hypot(i, j)))
            span += np.arctan(horizon)
        blocked += np.maximum(span, 0)
    return np.clip(1 - blocked*.238, .43, 1)


def mesh(name, xyz, faces):
    data = bpy.data.meshes.new(name)
    data.from_pydata(xyz.tolist(), [], faces, shade_flat=False)
    data.update()
    if data.validate():
        raise ValueError(f'{name}: invalid mesh')
    return data


def link(data):
    obj = bpy.data.objects.new(data.name, data)
    bpy.context.collection.objects.link(obj)
    mat = bpy.data.materials.new(data.name)
    data.materials.append(mat)
    obj.select_set(True)
    return obj, mat


def bake(name, height):
    """Project the (wrapped, densely tessellated) high surface onto an orthogonal receiver."""
    h, w = height.shape
    pad = 2
    z = np.pad(height, pad, mode='wrap')
    y, x = np.indices(z.shape) + .5 - pad
    xyz = np.stack([x, y, z], axis=-1).reshape(-1, 3)
    pitch = z.shape[1]
    k = np.arange(z.size).reshape(z.shape)[:-1, :-1].ravel()
    faces = np.stack([k, k+1, k+1+pitch, k+pitch], axis=-1)
    high, source = link(mesh(name, xyz, faces.tolist()))
    # A shared quad diagonal would bias the short slopes of long, narrow wood
    # vessels. Supply a symmetric tangent plane for each point on the surface.
    slopes = [(np.roll(z, 1, a)-np.roll(z, -1, a))*.5 for a in (1, 0)]
    frames = unit(np.dstack([*slopes, np.ones_like(z)]))
    high.data.normals_split_custom_set_from_vertices(frames.reshape(-1, 3).tolist())
    high.data.update()
    plane = np.array([[0, 0, 0], [w, 0, 0], [w, h, 0], [0, h, 0]])
    low, receiver = link(mesh('UV', plane, [(0, 1, 2, 3)]))
    low.data.uv_layers.new(name='UVMap').data.foreach_set('uv', [0, 0, 1, 0, 1, 1, 0, 1])
    bpy.context.view_layer.objects.active = low
    nodes = receiver.node_tree.nodes
    image = bpy.data.images.new(name, w, h, float_buffer=True)
    image.colorspace_settings.name = 'Non-Color'
    nodes.active = target = nodes.new('ShaderNodeTexImage')
    target.image = image
    cage = float(np.max(np.abs(height))) + 1
    status = bpy.ops.object.bake(type='NORMAL', use_selected_to_active=True,
        normal_space='TANGENT', normal_r='POS_X', normal_g='POS_Y', normal_b='POS_Z',
        margin=0, cage_extrusion=cage, max_ray_distance=2*cage, use_clear=True)
    if status != {'FINISHED'}:
        raise RuntimeError(f'Cycles failed on {name}: {status}')
    pixels = np.empty(h*w*4, dtype='f')
    image.pixels.foreach_get(pixels)
    for obj, mat in ((high, source), (low, receiver)):
        data = obj.data
        bpy.data.objects.remove(obj, do_unlink=True)
        bpy.data.meshes.remove(data)
        bpy.data.materials.remove(mat)
    bpy.data.images.remove(image)
    return pixels.reshape(h, w, 4)[..., :3]


def palette(rgb, colors):
    # Recursively split the bucket with the largest error. This keeps more precision
    # around flat surfaces than a fixed RGB grid, without adding browser-side code.
    pixels = rgb.reshape(-1, 3)

    def bucket(indices):
        subset = pixels[indices]
        error = np.sum((subset-subset.mean(axis=0))**2, axis=0)
        return float(error.max()), int(error.argmax()), indices

    buckets = [bucket(np.arange(len(pixels)))]
    while len(buckets) < colors:
        i = max(range(len(buckets)), key=lambda i: buckets[i][0])
        error, channel, ids = buckets.pop(i)
        if error < 1e-9:
            buckets.append((error, channel, ids))
            break
        values = pixels[ids, channel]
        left = values < values.mean()
        buckets.extend((bucket(ids[left]), bucket(ids[~left])))
    table, indexed = [], np.empty(len(pixels), dtype='u1')
    for code, (_, _, ids) in enumerate(buckets):
        indexed[ids] = code
        table.append(pixels[ids].mean(axis=0))
    return np.rint(np.clip(table, 0, 1)*255).astype('u1'), indexed.reshape(rgb.shape[:2])


def png(table, indexed):
    # No display transform or gamma chunk. PNG starts at the top, Blender at V=0.
    def chunk(tag, data):
        return struct.pack('>I', len(data)) + tag + data + struct.pack('>I', zlib.crc32(tag+data))

    h, w = indexed.shape
    header = struct.pack('>2I5B', w, h, 8, 3, 0, 0, 0)
    data = b''.join(b'\x00' + row.tobytes() for row in indexed[::-1])
    body = b'\x89PNG\r\n\x1a\n' + chunk(b'IHDR', header) + chunk(b'PLTE', table.tobytes())
    body += chunk(b'IDAT', zlib.compress(data, 9)) + chunk(b'IEND', b'')
    return 'data:image/png;base64,' + base64.b64encode(body).decode('ascii')


def material(draw, w, h, seed):
    name = draw.__name__
    height, rough = draw(Tile(w, h, seed))
    normal = bake(name, height)
    orm = np.dstack([ambient(height), np.clip(rough, .12, .99), np.ones_like(height)])
    nt, ni = palette(normal.astype('d'), 256)
    ot, oi = palette(orm, 128)
    normals = nt[ni]/127.5 - 1
    assert np.abs(np.linalg.norm(normals, axis=-1)-1).max() < .03
    assert np.all(ot[:, 2] == 255) and np.all(normals[..., 2] > 0)
    corr = []
    for channel, axis in enumerate((1, 0)):
        slope = np.roll(height, 1, axis) - np.roll(height, -1, axis)
        corr.append(np.corrcoef(slope.ravel(), normals[..., channel].ravel())[0, 1])
    assert min(corr) > .96, (name, corr)
    for field in (normals[..., :2], ot[oi, :2].astype(float)):
        for axis in (0, 1):
            step = np.abs(field - np.roll(field, 1, axis))
            # Pixel centers on opposite sides are neighbors, not duplicates.
            assert np.take(step, 0, axis).mean() < 1.9*step.mean(), name
    result = dict(normal=png(nt, ni), orm=png(ot, oi))
    print(f'{name:6} {w}×{h} | XY vs -dH/dUV {corr[0]:.3f} {corr[1]:.3f} | '
          f'AO min {ot[:,0].min()/255:.2f} | roughness mean {ot[oi,1].mean()/255:.2f} | '
          f'{sum(map(len, result.values()))/1024:.1f} KiB')
    return result


def lathe(r, y, theta):
    """Watertight side wall with shared seam vertices, increasing U clockwise."""
    xyz = np.stack((r*np.cos(theta), np.broadcast_to(y, r.shape), -r*np.sin(theta)), axis=-1)
    i = np.arange(r.size).reshape(r.shape)
    j = np.roll(i, -1, axis=1)
    faces = np.stack((i[:-1], j[:-1], j[1:], i[1:]), axis=-1)
    return xyz, faces.reshape(-1, 4).tolist()


def prototype():
    # Turned foot, flared lotus seat, pinched neck, beaded collar and blossom bud.
    # Shape the beads with cubic Hermite segments and horizontal tangent extrema.
    keys = np.array([
        [0,.421], [.009,.474], [.027,.5], [.044,.493], [.060,.434], [.074,.418],
        [.084,.455], [.099,.446], [.111,.374], [.141,.394], [.174,.402],
        [.226,.362], [.303,.237], [.339,.195], [.353,.201], [.374,.258],
        [.401,.243], [.419,.182], [.445,.141], [.515,.127], [.580,.149],
        [.608,.189], [.622,.228], [.636,.225], [.646,.188], [.660,.230],
        [.673,.221], [.690,.167], [.719,.184], [.765,.270], [.813,.291],
        [.864,.255], [.929,.145], [.946,.115], [.960,.147], [.980,.147], [1,.086]
    ])
    a, b = keys.T
    delta = np.diff(b)/np.diff(a)
    mid = .5*(delta[:-1]+delta[1:])
    mid[delta[:-1]*delta[1:] <= 0] = 0
    slope = np.r_[delta[0], mid, delta[-1]]
    y = np.linspace(0, 1, 461)[:, None]
    k = np.clip(np.searchsorted(a, y)-1, 0, len(a)-2)
    width = a[k+1]-a[k]
    t = (y-a[k])/width
    r = b[k] + (b[k+1]-b[k])*ease(t)
    r += width * t*(1-t) * ((1-t)*slope[k] - t*slope[k+1])
    angle = TAU*np.arange(224)/224
    # Eight cupped, overlapping leaves cut on the lower bell; a twisted blossom
    # above and engine-turned chasing on the throat with opposing hairlines.
    petal = 8*angle - 2.7*(y-.2)
    leaf = .5 + .5*np.cos(petal)
    tips = ease((.326 + .039*leaf - y)/.082) * ease((y-.109)/.074)
    bell = (.041*leaf - .011*ridge(np.sin(.5*petal)/.152))*tips
    bud = (np.cos(8*angle + (y-.8)*6) - .33*np.cos(16*angle + (y-.8)*12))
    bud *= .018*ridge((y-.821)/.085)
    chasing = (.010*np.cos(8*angle - 13*y) + .003*np.sin(24*angle + 78*y))*ridge((y-.513)/.081)
    radii = r + bell + bud + chasing
    radii *= .5/radii.max()
    xyz, faces = lathe(radii, y, angle)
    # Keep cap rims sharp. The prototype's separate end faces are reused as
    # radial UV islands in the reduced model, not smoothed into its outer lip.
    count = angle.size
    wall = radii.size
    caps = xyz[[0, -1]].reshape(-1, 3)
    faces += [list(range(wall+count-1, wall-1, -1)), list(range(wall+count, wall+2*count))]
    high = mesh('Lotus · master', np.vstack([xyz.reshape(-1, 3), caps]), faces)
    normals = np.empty((len(high.vertices), 3), dtype='f')
    high.vertices.foreach_get('normal', normals.ravel())
    return high, xyz, normals[:wall].reshape(xyz.shape), radii


def spindle():
    high, xyz, normals, r = prototype()
    # Add rings at the worst silhouette errors, measured perpendicular to the
    # current segment across all azimuths. Preserve matching lobes and UV flow.
    rings = [0, int(np.argmax(r.max(axis=1))), len(r)-1]
    y = xyz[:, 0, 1]
    for _ in range(42-len(rings)):
        error = np.zeros(len(y))
        for i, j in zip(rings, rings[1:]):
            dy = y[j]-y[i]
            dr = r[j]-r[i]
            delta = (r[i:j]-r[i])*dy - (y[i:j]-y[i])[:, None]*dr
            error[i:j] = (np.abs(delta)/np.hypot(dy, dr)).max(axis=1)
        rings.append(int(error.argmax()))
        rings.sort()
    # Reduce 224 to 32 sectors. Duplicate U=1 for interpolation, not for normals.
    sectors = 32
    cols = np.arange(sectors+1) % sectors * (r.shape[1]//sectors)
    p = xyz[rings][:, cols]
    n = normals[rings][:, cols]
    # At very sharp beads the master normal can point into the coarser wall.
    # For those rings use the local angle bisector before duplicating the seam.
    wall = p[:, :-1]
    du = np.roll(wall, -1, 1) - np.roll(wall, 1, 1)
    dv = unit(np.diff(wall, axis=0))
    for i in range(1, len(rings)-1):
        if np.max(np.abs((dv[i-1:i+1]*n[i, :-1]).sum(axis=2))) > .95:
            n[i, :-1] = unit(np.cross(du[i], dv[i-1]+dv[i]))
            n[i, -1] = n[i, 0]
    # Parameterize V along the mean meridian so bevels keep their own texels.
    arc = np.r_[0, np.cumsum(np.linalg.norm(np.diff(p, axis=0), axis=2).mean(axis=1))]
    uv = np.stack(np.meshgrid(np.arange(sectors+1)/sectors, arc/arc[-1]), axis=-1)
    ids = np.arange(p.shape[0]*(sectors+1)).reshape(p.shape[:2])[:-1, :-1].ravel()
    faces = np.stack([ids, ids+1, ids+sectors+2, ids+sectors+1], axis=-1).tolist()
    pos, normal, uv = p.reshape(-1, 3), n.reshape(-1, 3), uv.reshape(-1, 2)
    for row, sign in ((0, -1), (-1, 1)):
        base = len(pos)
        cap = np.vstack([p[row, :-1], [0, p[row, 0, 1], 0]])
        pos = np.vstack([pos, cap])
        normal = np.vstack([normal, np.tile([0, sign, 0], (sectors+1, 1))])
        rim = cap[:, [0, 2]] * [1, -sign]
        uv = np.vstack([uv, .5 + .487*rim/np.linalg.norm(rim, axis=1).max()])
        for i in range(sectors):
            faces.append([base+sectors, base+i, base+(i+sign) % sectors])
    low = mesh('Lotus · web', pos, faces)
    low.normals_split_custom_set_from_vertices(normal.tolist())
    layer = low.uv_layers.new(name='UVMap')
    indices = np.empty(len(low.loops), dtype='i')
    low.loops.foreach_get('vertex_index', indices)
    layer.data.foreach_set('uv', uv[indices].astype('f').ravel())
    low.update()
    low.calc_loop_triangles()
    tri = np.empty((len(low.loop_triangles), 3), dtype='i')
    low.loop_triangles.foreach_get('vertices', tri.ravel())
    pos, normal, uv = (np.round(a.astype('d'), 5) for a in (pos, normal, uv))
    chord = pos[tri]
    outward = np.cross(chord[:, 1]-chord[:, 0], chord[:, 2]-chord[:, 0])
    assert np.all(np.linalg.norm(outward, axis=1) > 1e-8)
    assert np.all((unit(outward)[:, None] * normal[tri]).sum(axis=2) > .20)
    assert np.all(np.linalg.det(uv[tri[:, 1:]]-uv[tri[:, :1]]) > 0)
    assert np.isclose(np.hypot(pos[:, 0], pos[:, 2]).max(), .5)
    assert (pos[:, 1].min(), pos[:, 1].max()) == (0, 1)
    assert np.allclose(n[:, 0], n[:, -1]) and np.allclose(np.linalg.norm(normal, axis=1), 1)
    print(f'Lotus {len(high.loop_triangles):,} → {len(tri):,} triangles, {len(pos):,} vertices')
    for data in (high, low):
        bpy.data.meshes.remove(data)

    def flat(array):
        return [int(x) if x.is_integer() else float(x) for x in array.ravel()]

    return dict(position=flat(pos), uv=flat(uv), normal=flat(normal), index=tri.ravel().tolist())


def generate():
    if bpy.app.version != (5, 2, 6) or not bpy.app.build_options.cycles:
        raise RuntimeError('Use the shared Blender 5.2.6 LTS Python with Cycles')
    bpy.ops.wm.read_factory_settings(use_empty=True)
    scene = bpy.context.scene
    scene.render.engine = 'CYCLES'
    scene.render.threads_mode = 'FIXED'
    scene.render.threads = 2
    scene.cycles.device = 'CPU'
    scene.cycles.samples = 1
    scene.cycles.seed = SEED
    scene.cycles.use_denoising = False
    scene.cycles.use_adaptive_sampling = False
    print('Blender', bpy.app.version_string, scene.render.engine, 'CPU, seed', SEED)
    model = spindle()
    settings = [(brass, 192, 160), (wood, 240, 128), (end, 160, 160),
                (paper, 192, 192), (stone, 192, 192), (cloth, 192, 192)]
    maps = {fn.__name__: material(fn, w, h, SEED+i) for i, (fn, w, h) in enumerate(settings)}
    js = f'// Generated by tools/four-bake.py; bpy 5.2.6, Cycles, seed {SEED}. Linear PNGs; normal +Y.\n'
    for key, data in [('relief', maps), ('spindle', model)]:
        js += f'export const {key}=' + json.dumps(data, separators=(',', ':'), allow_nan=False) + '\n'
    assert len(js) <= 600*1024
    return js


if __name__ == '__main__':
    arg = argparse.ArgumentParser(description=__doc__)
    arg.add_argument('--check', action='store_true', help='compare with fired.js without writing')
    check = arg.parse_args().check
    content = generate()
    if not check:
        OUTPUT.parent.mkdir(parents=True, exist_ok=True)
        OUTPUT.write_text(content, encoding='ascii')
    if OUTPUT.read_bytes() != content.encode('ascii'):
        raise SystemExit('Mismatch: regenerate fired.js in the pinned environment')
    print(f'{OUTPUT.name} verified, {len(content):,} bytes')
