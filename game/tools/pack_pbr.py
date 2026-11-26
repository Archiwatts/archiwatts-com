# Pack the city's photo-scanned surfaces (CC0, ambientCG) into two texture-array strips the game loads as sampler2DArray:
#   textures/pbr/alb.jpg : colour, ambient occlusion baked in            (one square layer per surface, stacked top to bottom)
#   textures/pbr/nr.jpg  : R,G = OpenGL normal x,y   B = roughness
# and the same at half size in textures/pbr/m/ for phones. Each layer is flipped vertically (the game uploads it without flipY,
# so it samples exactly like a TextureLoader image did). Two samplers replace twelve: the city shader stays under 16 texture units.
# Run: python -I pack_pbr.py <ambientCG download folder> <game/textures folder>
import sys, json, numpy as np
from PIL import Image

SRC, TEX = sys.argv[1].rstrip('/') + '/', sys.argv[2].rstrip('/') + '/'
# name, colour, normal, roughness (file or constant), ambient occlusion (file or None)
A = lambda n, ao=True: (SRC + f'{n}/{n}_1K-JPG_Color.jpg', SRC + f'{n}/{n}_1K-JPG_NormalGL.jpg', SRC + f'{n}/{n}_1K-JPG_Roughness.jpg', SRC + f'{n}/{n}_1K-JPG_AmbientOcclusion.jpg' if ao else None)
LAYERS = [
  ('brick',    *A('Bricks085')),                                                     # red brick, 28 courses a tile
  ('brickBuff', TEX + 'nz_brick.jpg', TEX + 'nz_brick_n.jpg', .86, None),             # Net Zero's buff brick (Bricks105)
  ('planks',   *A('Planks037A')),                                                    # deck boards
  ('wood',      TEX + 'nz_timber.jpg', TEX + 'nz_timber_n.jpg', .62, None),           # timber cladding (Wood092)
  ('concrete', *A('Concrete034', False)),
  ('plaster',  *A('Plaster001', False)),
  ('metal',    *A('Metal009', False)),
  ('paving',   *A('PavingStones128')),
  ('lawn',      TEX + 'grass_lawn.jpg', TEX + 'grass_lawn_n.jpg', .96, None),         # Grass001
  ('roof',      TEX + 'roof_clay.jpg', TEX + 'roof_clay_n.jpg', .78, None),           # RoofingTiles014A
  ('asphalt',   TEX + 'nz_asphalt.jpg', TEX + 'nz_asphalt_n.jpg', .9, None),          # Asphalt031
  ('stone',     TEX + 'stone.jpg', TEX + 'stone_n.jpg', .84, None),                   # ashlar
]

def load(f, size, mode='RGB'):
  return np.asarray(Image.open(f).convert(mode).resize((size, size), Image.LANCZOS), np.float32) / 255.

def pack(size, out):
  alb, nr, info = [], [], {}
  for name, col, nrm, rough, ao in LAYERS:
    c = load(col, size)
    if ao: c = c * (load(ao, size, 'L')[..., None] ** .6)                      # crevices darker: depth without geometry
    n = load(nrm, size)
    if isinstance(rough, str): r = load(rough, size, 'L')
    else:                                                                       # no roughness map: follow the colour (dirt and joints rougher)
      l = c.mean(2); r = np.clip(rough + (l.mean() - l) * .5, .3, 1.)
    alb.append(np.flipud(c)); nr.append(np.flipud(np.dstack([n[..., 0], n[..., 1], r])))
    lum = (c ** 2).mean(axis=(0, 1))                                            # the shader squares colour (gamma 2): mean in that space
    info[name] = {'layer': len(info), 'mean': [round(float(v), 4) for v in lum], 'rough': round(float(r.mean()), 3)}
  for arr, f, q in ((alb, 'alb.jpg', 84), (nr, 'nr.jpg', 80)):
    Image.fromarray((np.clip(np.vstack(arr), 0, 1) * 255 + .5).astype(np.uint8)).save(out + f, quality=q, optimize=True, progressive=False, subsampling=0 if f == 'nr.jpg' else 2)
  return info

import os
os.makedirs(TEX + 'pbr/m', exist_ok=True)
info = pack(1024, TEX + 'pbr/'); pack(512, TEX + 'pbr/m/')
print(json.dumps(info))
