#!/usr/bin/env python3
"""Prepara els gràfics dels autors per a Lletrabonk.

Ús:
  python tools/sprites.py full <imatge.png> <id> [--magenta]
      Processa un full de 4 x 2 fotogrames (fons transparent o, amb --magenta, fons #FF00FF)
      i desa assets/sprites/<id>.png. Escriu la línia que cal posar a SPRITES dins index.html.
  python tools/sprites.py retrat <imatge.jpg> <id>
      Redueix un retrat a 384 x 384 i desa assets/retrats/<id>.webp.

Requereix: pip install pillow numpy scipy
"""
import json, os, sys
import numpy as np
from PIL import Image
from scipy import ndimage

ARREL = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BODY = 112  # alçada del cos en píxels dins el full final (sense efectes de l'atac especial)


def treu_magenta(img):
    a = np.array(img.convert('RGB')).astype(np.int32)
    R, G, B = a[..., 0], a[..., 1], a[..., 2]
    m = np.minimum(R, B) - G
    alpha = np.clip((105 - m) / 60, 0, 1)
    vora = (alpha > 0) & (alpha < 1)
    tinta = np.array([26, 29, 46])
    out = a.astype(float)
    for c in range(3):
        out[..., c] = np.where(vora, out[..., c] * alpha + tinta[c] * (1 - alpha), out[..., c])
    prop = ndimage.binary_dilation(alpha < 0.5, iterations=2)
    spill = (m > 25) & (alpha > 0) & prop
    out[..., 0] = np.where(spill, np.minimum(out[..., 0], G + 25), out[..., 0])
    out[..., 2] = np.where(spill, np.minimum(out[..., 2], G + 25), out[..., 2])
    al = np.where(alpha >= 0.5, 255, 0).astype(np.uint8)
    lab, n = ndimage.label(al > 0)
    if n:
        mides = ndimage.sum(al > 0, lab, range(1, n + 1))
        al[np.isin(lab, np.nonzero(mides < 20)[0] + 1)] = 0
    return Image.fromarray(np.dstack([np.clip(out, 0, 255).astype(np.uint8), al]))


def full(ruta, ident, magenta):
    img = Image.open(ruta)
    img = treu_magenta(img) if magenta else img.convert('RGBA')
    a = np.array(img)
    H, W = a.shape[:2]
    cw, ch = W // 4, H // 2
    cel = [a[r * ch:(r + 1) * ch, c * cw:(c + 1) * cw].copy() for r in range(2) for c in range(4)]
    caixes = []
    for i, c in enumerate(cel):
        c[..., 3][c[..., 3] < 40] = 0
        ys, xs = np.nonzero(c[..., 3] > 0)
        if not len(xs):
            sys.exit(f'El fotograma {i + 1} és buit.')
        caixes.append((xs.min(), ys.min(), xs.max(), ys.max()))
        if xs.min() == 0 or ys.min() == 0 or xs.max() == cw - 1 or ys.max() == ch - 1:
            print(f'Avís: el fotograma {i + 1} toca la vora de la seva cel·la.')
    base = max(b[3] for b in caixes)
    alineats = []
    for c, b in zip(cel, caixes):
        dy = base - b[3]
        n = np.zeros_like(c)
        if dy > 0:
            n[dy:] = c[:-dy]
        else:
            n = c
        alineats.append(n)
    x0 = min(b[0] for b in caixes); x1 = max(b[2] for b in caixes)
    dalt = min(np.nonzero(s[..., 3] > 0)[0].min() for s in alineats)
    dalt7 = min(np.nonzero(s[..., 3] > 0)[0].min() for s in alineats[:7])
    m = 4
    retalls = [Image.fromarray(s[max(0, dalt - m):base + 1, max(0, x0 - m):x1 + m + 1]) for s in alineats]
    w0, h0 = retalls[0].size
    esc = BODY / (base - dalt7)
    fw, fh = round(w0 * esc), round(h0 * esc)
    sortida = Image.new('RGBA', (fw * 8, fh))
    for i, r in enumerate(retalls):
        sortida.paste(r.resize((fw, fh), Image.LANCZOS), (i * fw, 0))
    os.makedirs(os.path.join(ARREL, 'assets', 'sprites'), exist_ok=True)
    desti = os.path.join(ARREL, 'assets', 'sprites', ident + '.png')
    sortida.save(desti, optimize=True)
    al = np.array(retalls[4])[..., 3]
    cx = np.nonzero(al[al.shape[0] // 2:] > 0)[1].mean() / w0
    print('Desat', desti)
    print('Afegeix a SPRITES:', json.dumps({ident: {'fw': fw, 'fh': fh, 'body': BODY, 'frames': 8, 'cx': round(cx, 3)}}, separators=(',', ':'))[1:-1])


def retrat(ruta, ident):
    os.makedirs(os.path.join(ARREL, 'assets', 'retrats'), exist_ok=True)
    desti = os.path.join(ARREL, 'assets', 'retrats', ident + '.webp')
    Image.open(ruta).convert('RGB').resize((384, 384), Image.LANCZOS).save(desti, quality=85)
    print('Desat', desti, '· afegeix', f"{ident}:'assets/retrats/{ident}.webp'", 'a PORTRAITS')


if __name__ == '__main__':
    if len(sys.argv) < 4 or sys.argv[1] not in ('full', 'retrat'):
        sys.exit(__doc__)
    if sys.argv[1] == 'full':
        full(sys.argv[2], sys.argv[3], '--magenta' in sys.argv)
    else:
        retrat(sys.argv[2], sys.argv[3])
