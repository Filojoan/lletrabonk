#!/usr/bin/env python3
"""Prepara els gràfics dels autors per a Lletrabonk.

Ús:
  python tools/sprites.py full <imatge.png> <id> [--magenta]
      Processa un full de 4 x 2 fotogrames (fons transparent o, amb --magenta, fons #FF00FF)
      i desa assets/sprites/<id>.webp. Escriu la línia que cal posar a SPRITES dins js/art.js.
      Amb --salt, els fotogrames de caminar (1-4) conserven l'alçada relativa entre ells
      (per a personatges que caminen a salts) i l'alçada del cos es mesura amb els fotogrames 5-7.
      Amb --carpeta <nom>, desa el full a assets/<nom>/<id>.webp en lloc d'assets/sprites/ (per exemple,
      --carpeta caps per als caps). Amb --cos <px>, el cos fa <px> d'alçada al full en lloc de 112
      (els caps es dibuixen més grans que els autors i necessiten més resolució).
      Amb --estricte (juntament amb --magenta), el fons es treu per distància al color #FF00FF:
      cal quan el dibuix té liles o morats, que el mode normal esborraria. També val per a «arma».
  python tools/sprites.py retrat <imatge.jpg> <id>
      Redueix un retrat a 384 x 384 i desa assets/retrats/<id>.webp.
  python tools/sprites.py arma <imatge.png> <id> <amplada> [--graella CxF] [--sense-retall] [--separa-esquerra <amplada>]
                                [--carpeta <nom>] [--retall-propi]
      Treu el fons magenta d'un sprite d'arma, el retalla i el desa a assets/armes/<id>.webp.
      <amplada> és l'amplada de cada fotograma al fitxer final (en general, el doble de la que
      tindrà al joc; més si l'efecte creix amb el nivell).
      --graella CxF: la imatge és un full de C columnes per F files; els fotogrames es llegeixen
        per files (d'esquerra a dreta i de dalt a baix) i es desen en una sola fila. Tots es
        retallen amb la mateixa caixa perquè no es moguin.
      --sense-retall: conserva cada cel·la sencera (per exemple, el llamp, que ha de tocar les vores).
      --separa-esquerra <amplada>: treu de tots els fotogrames l'objecte de l'esquerra del primer
        (el ventall de Veles e vents) i el desa a part com a <id>-objecte.webp.
      --carpeta <nom>: desa a assets/<nom>/ en lloc d'assets/armes/ (per exemple, --carpeta mapa
        per al cofre, el tret enemic i les lletres d'experiència).
      --retall-propi: cada cel·la es retalla amb la seva pròpia caixa, quadrada i centrada, i es
        desa a <amplada> x <amplada>. Serveix per a peces diferents i gairebé rodones (les tres
        lletres d'experiència), no per a fotogrames d'una animació.

  python tools/sprites.py terres tools/terres.json --paquets <carpeta>
      Compon el terra de cada època amb rajoles de 16 px dels paquets CC0 de Kenney (descomprimits
      dins <carpeta>) i desa assets/terra/<clau>.png: un bloc de 8 x 8 rajoles que es repeteix.
      Les variants es trien a l'atzar però sempre igual (llavor fixa), de manera que el resultat
      és idèntic cada vegada.
  python tools/sprites.py ui tools/ui.json --paquets <carpeta>
      Copia els marcs (Kenney · Fantasy UI Borders) i converteix els efectes (Kenney · Particle Pack)
      a assets/ui/. Els marcs es poden tenyir d'un color; els efectes passen de blanc sobre negre
      a blanc amb transparència.

Requereix: pip install pillow numpy scipy
"""
import io, json, os, sys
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


def treu_magenta_estricte(img):
    """Treu el fons #FF00FF mirant la distància de cada píxel a aquest color.
    Conserva els liles i morats del dibuix (per exemple, el fulard de Salvà), que
    treu_magenta confondria amb el fons."""
    a = np.array(img.convert('RGB')).astype(np.int32)
    R, G, B = a[..., 0], a[..., 1], a[..., 2]
    d = np.sqrt((R - 254) ** 2 + G ** 2 + (B - 254) ** 2)
    al = np.where(d >= 90, 255, 0).astype(np.uint8)
    out = a.astype(float)
    prop = ndimage.binary_dilation(al == 0, iterations=2)
    spill = prop & (al > 0) & (G < 30) & (np.minimum(R, B) - G > 25)
    out[..., 0] = np.where(spill, np.minimum(out[..., 0], G + 25), out[..., 0])
    out[..., 2] = np.where(spill, np.minimum(out[..., 2], G + 25), out[..., 2])
    lab, n = ndimage.label(al > 0)
    if n:
        mides = ndimage.sum(al > 0, lab, range(1, n + 1))
        al[np.isin(lab, np.nonzero(mides < 20)[0] + 1)] = 0
    return Image.fromarray(np.dstack([np.clip(out, 0, 255).astype(np.uint8), al]))


def desa_webp(img, desti):
    """Desa en WebP: sense pèrdua si el fitxer és petit o gairebé igual de petit; si no, amb qualitat 90 i transparència exacta."""
    exacte, bo = io.BytesIO(), io.BytesIO()
    img.save(exacte, 'WEBP', lossless=True, quality=100, method=6, exact=True)
    img.save(bo, 'WEBP', quality=90, alpha_quality=100, method=6)
    tria = exacte if len(exacte.getvalue()) <= max(20000, 1.35 * len(bo.getvalue())) else bo
    with open(desti, 'wb') as f:
        f.write(tria.getvalue())


def full(ruta, ident, magenta, salt=False, estricte=False, carpeta='sprites', cos=BODY):
    img = Image.open(ruta)
    img = (treu_magenta_estricte(img) if estricte else treu_magenta(img)) if magenta else img.convert('RGBA')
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
    terra_salt = max(b[3] for b in caixes[:4])
    alineats = []
    for i, (c, b) in enumerate(zip(cel, caixes)):
        dy = base - (terra_salt if salt and i < 4 else b[3])
        n = np.zeros_like(c)
        if dy > 0:
            n[dy:] = c[:-dy]
        else:
            n = c
        alineats.append(n)
    x0 = min(b[0] for b in caixes); x1 = max(b[2] for b in caixes)
    dalt = min(np.nonzero(s[..., 3] > 0)[0].min() for s in alineats)
    dalt7 = min(np.nonzero(s[..., 3] > 0)[0].min() for s in (alineats[4:7] if salt else alineats[:7]))
    m = 4
    retalls = [Image.fromarray(s[max(0, dalt - m):base + 1, max(0, x0 - m):x1 + m + 1]) for s in alineats]
    w0, h0 = retalls[0].size
    esc = cos / (base - dalt7)
    fw, fh = round(w0 * esc), round(h0 * esc)
    sortida = Image.new('RGBA', (fw * 8, fh))
    for i, r in enumerate(retalls):
        sortida.paste(r.resize((fw, fh), Image.LANCZOS), (i * fw, 0))
    os.makedirs(os.path.join(ARREL, 'assets', carpeta), exist_ok=True)
    desti = os.path.join(ARREL, 'assets', carpeta, ident + '.webp')
    desa_webp(sortida, desti)
    al = np.array(retalls[4])[..., 3]
    cx = np.nonzero(al[al.shape[0] // 2:] > 0)[1].mean() / w0
    print('Desat', desti)
    print('Afegeix a ' + ('SPRITES' if carpeta == 'sprites' else 'BOSS_SPRITES') + ':', json.dumps({ident: {'fw': fw, 'fh': fh, 'body': cos, 'frames': 8, 'cx': round(cx, 3)}}, separators=(',', ':'))[1:-1])


def arma(ruta, ident, amplada, cols=1, files=1, retall=True, separa=0, estricte=False, carpeta='armes', propi=False):
    img = np.array((treu_magenta_estricte if estricte else treu_magenta)(Image.open(ruta)))
    H, W = img.shape[:2]
    cw, ch = W // cols, H // files
    cel = [img[r * ch:(r + 1) * ch, c * cw:(c + 1) * cw].copy() for r in range(files) for c in range(cols)]
    desti_dir = os.path.join(ARREL, 'assets', carpeta)
    os.makedirs(desti_dir, exist_ok=True)
    if separa:
        lab, n = ndimage.label(cel[0][..., 3] > 0)
        mides = ndimage.sum(np.ones_like(lab), lab, range(1, n + 1))
        grans = [k + 1 for k in range(n) if mides[k] > 0.002 * cw * ch]
        esq = min(grans, key=lambda k: np.nonzero(lab == k)[1].min())
        ys, xs = np.nonzero(lab == esq)
        caixa = (xs.min(), ys.min(), xs.max(), ys.max())
        obj = cel[0][caixa[1]:caixa[3] + 1, caixa[0]:caixa[2] + 1].copy()
        obj[lab[caixa[1]:caixa[3] + 1, caixa[0]:caixa[2] + 1] != esq] = 0
        o = Image.fromarray(obj)
        oh = round(o.size[1] * separa / o.size[0])
        desa_webp(o.resize((separa, oh), Image.LANCZOS), os.path.join(desti_dir, ident + '-objecte.webp'))
        print(f'Objecte separat: caixa a la cel·la {caixa}; desat {ident}-objecte.webp ({separa} x {oh} px)')
        for c in cel:
            lb, m = ndimage.label(c[..., 3] > 0)
            for k in range(1, m + 1):
                yy, xx = np.nonzero(lb == k)
                if caixa[0] <= xx.mean() <= caixa[2] and caixa[1] <= yy.mean() <= caixa[3]:
                    c[lb == k] = 0
    if propi:
        sortida = Image.new('RGBA', (amplada * len(cel), amplada))
        for i, c in enumerate(cel):
            ys, xs = np.nonzero(c[..., 3] > 0)
            if not len(xs):
                sys.exit(f'El fotograma {i + 1} és buit.')
            if xs.min() == 0 or ys.min() == 0 or xs.max() == cw - 1 or ys.max() == ch - 1:
                print(f'Avís: el fotograma {i + 1} toca la vora de la seva cel·la.')
            costat = max(xs.max() - xs.min(), ys.max() - ys.min()) + 1 + 4
            q = np.zeros((costat, costat, 4), np.uint8)
            tros = c[ys.min():ys.max() + 1, xs.min():xs.max() + 1]
            ox, oy = (costat - tros.shape[1]) // 2, (costat - tros.shape[0]) // 2
            q[oy:oy + tros.shape[0], ox:ox + tros.shape[1]] = tros
            print(f'Fotograma {i + 1}: caixa x {xs.min()}-{xs.max()}, y {ys.min()}-{ys.max()}; quadrat de {costat} px')
            sortida.paste(Image.fromarray(q).resize((amplada, amplada), Image.LANCZOS), (i * amplada, 0))
        desti = os.path.join(desti_dir, ident + '.webp')
        desa_webp(sortida, desti)
        print('Desat', desti, f'({len(cel)} fotogrames de {amplada} x {amplada} px)')
        return
    if retall:
        caixes = []
        for i, c in enumerate(cel):
            ys, xs = np.nonzero(c[..., 3] > 0)
            if not len(xs):
                sys.exit(f'El fotograma {i + 1} és buit.')
            caixes.append((xs.min(), ys.min(), xs.max(), ys.max()))
            if xs.min() == 0 or ys.min() == 0 or xs.max() == cw - 1 or ys.max() == ch - 1:
                print(f'Avís: el fotograma {i + 1} toca la vora de la seva cel·la.')
        x0 = max(0, min(b[0] for b in caixes) - 2); y0 = max(0, min(b[1] for b in caixes) - 2)
        x1 = min(cw, max(b[2] for b in caixes) + 3); y1 = min(ch, max(b[3] for b in caixes) + 3)
    else:
        x0, y0, x1, y1 = 0, 0, cw, ch
    print(f'Caixa de retall dins la cel·la: x {x0}-{x1}, y {y0}-{y1} (cel·la {cw} x {ch})')
    w = amplada
    h = round((y1 - y0) * w / (x1 - x0))
    sortida = Image.new('RGBA', (w * len(cel), h))
    for i, c in enumerate(cel):
        sortida.paste(Image.fromarray(c[y0:y1, x0:x1]).resize((w, h), Image.LANCZOS), (i * w, 0))
    desti = os.path.join(desti_dir, ident + '.webp')
    desa_webp(sortida, desti)
    print('Desat', desti, f'({len(cel)} fotogrames de {w} x {h} px)')


def retrat(ruta, ident):
    os.makedirs(os.path.join(ARREL, 'assets', 'retrats'), exist_ok=True)
    desti = os.path.join(ARREL, 'assets', 'retrats', ident + '.webp')
    Image.open(ruta).convert('RGB').resize((384, 384), Image.LANCZOS).save(desti, quality=85)
    print('Desat', desti, '· afegeix', f"{ident}:'assets/retrats/{ident}.webp'", 'a PORTRAITS')


def terres(config, paquets):
    import random
    with open(config, encoding='utf-8') as f:
        cfg = json.load(f)
    fulls = {}
    def rajola(paq, c, r):
        if paq not in fulls:
            fulls[paq] = Image.open(os.path.join(paquets, cfg['paquets'][paq]['fitxer'])).convert('RGBA')
        st = 16 + cfg['paquets'][paq]['separacio']
        return fulls[paq].crop((c * st, r * st, c * st + 16, r * st + 16))
    desti_dir = os.path.join(ARREL, 'assets', 'terra')
    os.makedirs(desti_dir, exist_ok=True)
    for i, t in enumerate(cfg['terres']):
        rnd = random.Random(1000 + i)
        rj = t['rajoles']
        bloc = Image.new('RGBA', (128, 128))
        for y in range(8):
            for x in range(8):
                if t.get('escaquer'):
                    q = rj[(x + y) % 2]
                else:
                    v = rnd.random() * sum(q[3] for q in rj)
                    for q in rj:
                        v -= q[3]
                        if v <= 0:
                            break
                bloc.paste(rajola(q[0], q[1], q[2]), (x * 16, y * 16))
        desti = os.path.join(desti_dir, t['clau'] + '.png')
        bloc.save(desti, optimize=True)
        print('Desat', desti, '·', t['epoca'], '· opció', t['opcio'])
    # peces de decoració: una fila per terra, recolzades al peu de la casella (16 x 32 px)
    dec = Image.new('RGBA', (16 * 6, 32 * len(cfg['terres'])))
    for i, t in enumerate(cfg['terres']):
        for j, (paq, c, r, alt) in enumerate(t.get('decoracio', [])[:6]):
            for k in range(alt):
                dec.paste(rajola(paq, c, r + k), (j * 16, i * 32 + 32 - (alt - k) * 16))
    desti = os.path.join(desti_dir, 'decoracio.png')
    dec.save(desti, optimize=True)
    print('Desat', desti)


def ui(config, paquets):
    with open(config, encoding='utf-8') as f:
        cfg = json.load(f)
    desti_dir = os.path.join(ARREL, 'assets', 'ui')
    os.makedirs(desti_dir, exist_ok=True)
    ruta = lambda e: os.path.join(paquets, cfg['paquets'][e['paquet']]['carpeta'], e['fitxer'])
    for m in cfg['marcs']:
        a = np.array(Image.open(ruta(m)).convert('RGBA'))
        if m.get('tint'):
            h = m['tint'].lstrip('#')
            a[..., :3] = [int(h[i:i + 2], 16) for i in (0, 2, 4)]
        Image.fromarray(a).save(os.path.join(desti_dir, m['clau'] + '.png'), optimize=True)
        print('Desat', m['clau'] + '.png', '·', m['us'])
    for e in cfg['efectes']:
        lum = Image.open(ruta(e)).convert('L').resize((e['mida'], e['mida']), Image.LANCZOS)
        out = Image.new('RGBA', lum.size, (255, 255, 255, 0))
        out.putalpha(lum)
        out.save(os.path.join(desti_dir, e['clau'] + '.png'), optimize=True)
        print('Desat', e['clau'] + '.png', '·', e['us'])


if __name__ == '__main__':
    if len(sys.argv) >= 3 and sys.argv[1] == 'ui':
        if '--paquets' not in sys.argv:
            sys.exit('Falta --paquets <carpeta>.')
        ui(sys.argv[2], sys.argv[sys.argv.index('--paquets') + 1])
        sys.exit(0)
    if len(sys.argv) >= 3 and sys.argv[1] == 'terres':
        if '--paquets' not in sys.argv:
            sys.exit('Falta --paquets <carpeta>.')
        terres(sys.argv[2], sys.argv[sys.argv.index('--paquets') + 1])
        sys.exit(0)
    if len(sys.argv) < 4 or sys.argv[1] not in ('full', 'retrat', 'arma') or (sys.argv[1] == 'arma' and len(sys.argv) < 5):
        sys.exit(__doc__)
    if sys.argv[1] == 'full':
        carpeta = sys.argv[sys.argv.index('--carpeta') + 1] if '--carpeta' in sys.argv else 'sprites'
        cos = int(sys.argv[sys.argv.index('--cos') + 1]) if '--cos' in sys.argv else BODY
        full(sys.argv[2], sys.argv[3], '--magenta' in sys.argv, '--salt' in sys.argv, '--estricte' in sys.argv, carpeta, cos)
    elif sys.argv[1] == 'arma':
        cols = files = 1
        if '--graella' in sys.argv:
            cols, files = (int(v) for v in sys.argv[sys.argv.index('--graella') + 1].lower().split('x'))
        separa = int(sys.argv[sys.argv.index('--separa-esquerra') + 1]) if '--separa-esquerra' in sys.argv else 0
        carpeta = sys.argv[sys.argv.index('--carpeta') + 1] if '--carpeta' in sys.argv else 'armes'
        arma(sys.argv[2], sys.argv[3], int(sys.argv[4]), cols, files, '--sense-retall' not in sys.argv, separa, '--estricte' in sys.argv,
             carpeta, '--retall-propi' in sys.argv)
    else:
        retrat(sys.argv[2], sys.argv[3])
