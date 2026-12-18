# Prompts per als sprites de les armes · Nano Banana 3

Guia de producció dels gràfics de les 12 armes de Lletrabonk.
Disseny de cada arma: **Joan González Sastre** (especificacions del 17-12-2026, copiades literalment a cada fitxa i a `docs/disseny.md`). Redacció dels prompts en anglès, mides, colors exactes i animacions: **Claude**, a partir d'aquestes especificacions i pendent de revisió de l'autor.

Els prompts són en anglès perquè el model segueix millor les especificacions tècniques. Es poden enganxar tal com estan.

---

## 1. Flux de treball

1. Obre Gemini i tria Nano Banana 3.
2. Puja `assets/originals/fabra-fotogrames.png` (el full original del mussol). Als prompts és la **Image 1** i només serveix de referència d'estil: mida dels píxels, contorn i ombres. Així les armes lliguen amb els personatges.
3. Enganxa el prompt de l'arma. Repeteix-lo fins que t'agradi.
4. Si cal retocar, demana **un sol canvi per torn** (taula de l'apartat 5).
5. Deixa el fons magenta (#FF00FF): l'eina el treu sola. Si prefereixes demanar el fons transparent, escriu: `Make the background transparent. Keep every sprite pixel exactly as it is.`
6. Desa la imatge tal com surt a `assets/originals/arma-<clau>.png` (per exemple, `arma-dicc.png`) i anota-la a `assets/README.md`.
7. Passa-me-la: la retallaré, la reduiré a la mida del joc i la posaré al lloc de les formes actuals.

Fes **primer el Diccionari normatiu**. El provarem dins el joc abans de fer els altres: així comprovem que la mida i el gruix del contorn s'assemblen als dels personatges.

---

## 2. Mides

L'eina de generació no fa imatges de mida exacta (sempre surten grans, d'uns 1.000 px). Per això cada prompt indica **la graella de píxels** sobre la qual s'ha de dibuixar l'objecte: aquesta xifra fixa la mida dels «quadrets» i fa que totes les armes tinguin la mateixa densitat de píxels que els personatges. Després jo reduiré cada imatge a la seva mida final.

- **Graella de disseny:** quants píxels de dibuix té l'objecte. És aproximadament la mida que tindrà al joc (1 píxel de dibuix ≈ 1 píxel de pantalla, com els personatges, que fan 58 px d'alçada).
- **Fitxer final:** el doble de la graella, perquè es vegi nítid a les pantalles d'alta densitat (mòbils i portàtils moderns), igual que els fulls dels personatges.

| # | Arma | Graella de disseny (per fotograma) | Fotogrames | Distribució i proporció de la imatge | Mida al joc |
|---|---|---|---|---|---|
| 1 | Diccionari normatiu | 22 × 28 | 1 | 1 cel·la · 1:1 | 22 × 28 px (gira en volar) |
| 2 | Roda de l'Ars Magna | 32 × 32 | 1 | 1 cel·la · 1:1 | 32 px de diàmetre (creix amb l'Àrea) |
| 3 | Espasa de Tirant | 60 × 180 | 4 | 4 columnes × 1 fila · 4:3 | De 60 × 180 px (nivell 1) a 105 × 320 px (nivell 10), i més amb l'Àrea |
| 4 | Coloms de la plaça | 24 × 24 | 2 | 2 × 1 · 2:1 | 24 × 24 px |
| 5 | Accents oberts i tancats | 12 × 16 | 2 (un per accent) | 2 × 1 · 2:1 | 12 × 16 px |
| 6 | Punt volat | 20 × 12 | 2 | 2 × 1 · 2:1 | 20 × 12 px |
| 7 | Flama del Canigó | 128 × 128 | 4 | 2 × 2 · 1:1 | De 100 a 190 px de diàmetre, i més amb l'Àrea |
| 8 | Veles e vents | 128 × 128 | 4 | 2 × 2 · 1:1 | Abast de 170 a 278 px, i més amb l'Àrea |
| 9 | Pi de Formentor | 96 × 96 | 4 | 2 × 2 · 1:1 | De 96 a 168 px de diàmetre, i més amb l'Àrea |
| 10 | Rima consonant | 96 × 18 | 3 variants | 1 columna × 3 files · 16:9 | S'estira entre enemics (fins a 400 px); 12–18 px de gruix |
| 11 | Apòstrof boomerang | 18 × 28 | 1 | 1 cel·la · 1:1 | 18 × 28 px (gira en volar) |
| 12 | Guionet | 48 × 10 | 1 | 1 cel·la · 21:9 | 48 × 10 px |

Les armes que creixen (Espasa, Flama, Veles e vents, Pi) es dibuixen a la mida del nivell 1 i el joc les amplia.

---

## 3. Regles comunes que ja porten tots els prompts

- **Contorn fosc d'1 píxel (#1A1D2E)** a tot arreu, també als efectes (tall, vent, llamp, foc). El fons del joc és paper crema: sense contorn, el groc, el blanc i el blau cel no es veurien.
- **Res de transparències, resplendors suaus ni línies de velocitat.** El joc ja fa les esvaïdes i el moviment. Si l'eina hi posa resplendors, l'eina que treu el fons magenta les deixa brutes.
- **Sense magenta ni rosa dins el dibuix**, perquè no s'esborri amb el fons.
- **Orientació.** Els objectes que el joc fa girar en la direcció de l'atac es dibuixen **mirant cap a la dreta** (colom, espasa, ventall, llamp, guionet). Els que giren sobre si mateixos es dibuixen **drets i centrats** (diccionari, roda, apòstrof). Els accents i el punt volat no giren: es dibuixen tal com s'escriuen.

---

## 4. Fitxes de les armes

### 4.1 Diccionari normatiu · `dicc`

**Especificació de l'autor:** «Ha de ser un llibre de color vermell tancat amb una Ç a la portada.»

**Decisions de Claude:** vermell #C62828; la Ç, daurada; llibre vist de cara (la portada mirant l'espectador) i en vertical, perquè la Ç es llegeixi mentre gira.

**Com es mou:** vola recte cap a l'enemic més proper i gira sobre si mateix.

```
Create one pixel-art game sprite: a flying projectile for a top-down survival game.
Object: a closed hardcover dictionary seen straight from the front, flat, with the front cover facing the viewer. Deep red cloth cover (#C62828, shading #8E1B1B), a slightly darker red spine band along the left edge, and a thin strip of cream page edges (#F3EBDD) visible along the right edge and the bottom edge. In the centre of the cover, one large capital letter Ç (C with cedilla) in gold (#F2C230, shading #B8860B) with its own 1-pixel dark outline. The cedilla hook must be clearly visible and attached under the bottom of the C. The Ç is the only letter on the sprite.
Size: the book is drawn on a grid of 22 pixels wide × 28 pixels tall (portrait), centred on a 1:1 canvas with an empty margin of at least 15% on every side.
Motion: in the game this sprite spins while it flies, so draw it perfectly upright, still and centred, with no motion lines, no speed effects and no shadow.
Image 1 is a style reference only: match its pixel density, 1-pixel dark outline, two-tone shading and flat palette treatment. Do not copy the owl or any of its objects.
Style: crisp retro pixel art (16-bit era), upscaled with nearest-neighbour so every pixel is a sharp solid square. No anti-aliasing, no blur, no gradients, no soft glow, no semi-transparent pixels, no noisy dithering.
Outline: 1-pixel dark outline in #1A1D2E around every shape, so the sprite stays readable on light cream paper. Simple two-tone shading, light from the top left.
Background: one flat uniform colour #FF00FF (pure magenta) filling the whole canvas, no floor, no cast shadow, no scenery. Never use magenta or pink inside the sprite.
No other text, no numbers, no signature.
```

### 4.2 Roda de l'Ars Magna · `roda`

**Especificació de l'autor:** «Disc circular de color de fusta clara. Amb inscripcions de lletres (A, R, S, M, G, N).»

**Decisions de Claude:** fusta #D9B382; lletres cremades en marró fosc, dretes i en l'ordre A, R, S, M, G, N, en el sentit de les agulles del rellotge començant per dalt; vora i botó central a l'estil de les rodes de Llull.

**Com es mou:** diversos discs giren en òrbita al voltant del jugador. El joc també pot fer girar cada disc sobre si mateix.

**Atenció:** amb 32 px de diàmetre, les sis lletres faran uns 7 px d'alçada. Es reconeixeran a les pantalles bones, però seran petites.

```
Create one pixel-art game sprite: a small disc that orbits the hero in a top-down survival game.
Object: a round wooden disc inspired by the rotating wheels of Ramon Llull's Ars Magna, seen straight from above, perfectly circular. Light natural wood (#D9B382, shading #B98A55, a few subtle wood-grain lines in #A47447). Concentric design: a slightly raised outer rim, a ring band carrying six capital letters, and a small round hub in the centre with a dark wooden pin. The six letters are A, R, S, M, G, N, evenly spaced around the ring band, clockwise starting at the top, in exactly this order, each letter exactly once. They are burned into the wood in dark brown (#5A3A1E), bold blocky pixel capitals about 7 pixels tall, all standing upright and readable. No other letters or symbols.
Size: the disc is drawn on a grid of 32 × 32 pixels, centred on a 1:1 canvas with an empty margin of at least 15% on every side.
Motion: the game moves the disc around the hero and may rotate it, so draw it still and centred, with no motion lines.
Image 1 is a style reference only: match its pixel density, 1-pixel dark outline, two-tone shading and flat palette treatment. Do not copy the owl or any of its objects.
Style: crisp retro pixel art (16-bit era), upscaled with nearest-neighbour so every pixel is a sharp solid square. No anti-aliasing, no blur, no gradients, no soft glow, no semi-transparent pixels, no noisy dithering.
Outline: 1-pixel dark outline in #1A1D2E around every shape, so the sprite stays readable on light cream paper. Simple two-tone shading, light from the top left.
Background: one flat uniform colour #FF00FF (pure magenta) filling the whole canvas, no floor, no cast shadow, no scenery. Never use magenta or pink inside the sprite.
No numbers, no signature.
```

### 4.3 Espasa de Tirant · `espasa`

**Especificació de l'autor:** «Efecte de color vermell sang en forma de tall circular (un terç de circumferència). El tall incrementa en alguns píxels la seva gruixa des de l'inici al final.»

**Decisions de Claude:** vermell sang #8A0303 amb vora clara #C1121F; gruix de 2 px a l'inici i 10 px al final; tall de dalt a baix; 4 fotogrames (comença, avança, complet, es desfà).

**Com es mou:** apareix davant del jugador, en la direcció on mira, i dura 0,2 s. A partir del nivell 4 també surt un segon tall cap enrere.

```
Create a pixel-art animation sheet of a sword-slash effect for a top-down survival game.
Effect: a sharp crescent slash of blood-red energy (#8A0303 main colour, #C1121F lighter inner edge, #4A0000 darkest outer edge), shaped as exactly one third of a circle (a 120° arc). The arc curves like a closing bracket ")": its convex side points to the right, its concave side faces left towards the hero, and its two tips point up-left and down-left. The centre of that circle lies to the left, outside the cell.
Thickness: the slash grows thicker from start to end. At the top tip, where the cut begins, it is 2 pixels thick and comes to a sharp point; it widens steadily, a few pixels at a time, until it is 10 pixels thick at the bottom end, where the cut finishes with a blunt pointed end.
Animation, 4 frames in one row, left to right (the swing travels from top to bottom):
(1) only the top third of the arc is drawn, thin, the cut just starting;
(2) the top two thirds of the arc;
(3) the complete arc at full thickness, the strongest frame;
(4) the complete arc breaking into small red pixel fragments along its length, as if dissolving (use fewer pixels, not transparency).
Size: each cell is 60 pixels wide × 180 pixels tall (1:3). The complete arc spans almost the whole height of the cell. The arc keeps exactly the same position and curvature in every cell; only how much of it is drawn changes.
Layout: a sheet of 4 columns × 1 row of equal cells, canvas aspect ratio 4:3. Nothing touches or crosses its cell border. No grid lines, no numbers, no labels.
No sword, no hero, no text.
Image 1 is a style reference only: match its pixel density, 1-pixel dark outline, two-tone shading and flat palette treatment. Do not copy the owl or any of its objects.
Style: crisp retro pixel art (16-bit era), upscaled with nearest-neighbour so every pixel is a sharp solid square. No anti-aliasing, no blur, no gradients, no soft glow, no semi-transparent pixels, no noisy dithering, no motion lines.
Outline: 1-pixel dark outline in #1A1D2E around every shape, so the effect stays readable on light cream paper. Simple two-tone shading, light from the top left.
Background: one flat uniform colour #FF00FF (pure magenta) filling the whole canvas, no floor, no cast shadow, no scenery. Never use magenta or pink inside the sprite.
```

### 4.4 Coloms de la plaça · `coloms`

**Especificació de l'autor:** «Colom de color blanc i gris amb les ales obertes. Porta una rosa al bec.»

**Decisions de Claude:** colom vist **des de dalt** i mirant cap a la dreta, perquè el joc el gira en la direcció del vol (vist de perfil, quan anàs cap a l'esquerra, quedaria cap per avall). Dos fotogrames d'aleteig amb les ales sempre obertes. Rosa vermella fosca #C62828 amb tija verda.

**Com es mou:** surt volant i persegueix l'error més proper, girant cap on va.

```
Create a pixel-art animation sheet of a flying dove projectile for a top-down survival game.
Object: a white dove seen from directly above (top-down view), flying towards the right: head and beak on the right, tail on the left, both wings fully open, one spread towards the top of the cell and the other towards the bottom. White feathers (#FFFFFF) with light-grey shading (#C9CED6), darker grey wing tips and tail tip (#8A909C), and a small dark eye. In its beak it carries one small deep-red rose (#C62828 petals, #8E1B1B shading) with a short green stem and one leaf (#2E7D32): the bloom just in front of the beak, clearly visible.
Animation, 2 frames side by side (a wing-beat loop): (1) wings fully open and stretched wide; (2) wings still open but swept slightly back towards the tail and a little shorter. The body, head, rose and tail stay identical in both frames.
Size: each cell is drawn on a grid of 24 × 24 pixels; the wingspan fills about 22 pixels and the body, from tail to rose, about 20 pixels.
Layout: a sheet of 2 columns × 1 row of equal square cells, canvas aspect ratio 2:1. Same scale and same centre point in both cells. Nothing touches or crosses its cell border. No grid lines, no numbers, no labels.
Motion: the game rotates the dove to face its flight direction, which is why it must be seen from above and point to the right. No motion lines.
Image 1 is a style reference only: match its pixel density, 1-pixel dark outline, two-tone shading and flat palette treatment. Do not copy the owl or any of its objects.
Style: crisp retro pixel art (16-bit era), upscaled with nearest-neighbour so every pixel is a sharp solid square. No anti-aliasing, no blur, no gradients, no soft glow, no semi-transparent pixels, no noisy dithering.
Outline: 1-pixel dark outline in #1A1D2E around every shape, so the sprite stays readable on light cream paper. Simple two-tone shading, light from the top left.
Background: one flat uniform colour #FF00FF (pure magenta) filling the whole canvas, no floor, no cast shadow, no scenery. Never use magenta or pink inside the sprite.
No text, no letters, no numbers, no signature.
```

### 4.5 Accents oberts i tancats · `accents`

**Especificació de l'autor:** «Accents oberts (`) i tancats ('), de color verd bosc.»

**Decisions de Claude:** l'accent tancat és l'agut (´), que puja cap a la dreta; l'accent obert és el greu (`), que baixa cap a la dreta. Tenen la forma de les lletres d'impremta: gruixuts a dalt i acabats en punta a baix. Verd bosc #228B22. Al joc **no giraran** (ara giren), perquè si giressin no es podria distingir l'un de l'altre.

**Com es mou:** surten en totes direccions alhora, alternant obert i tancat, i travessen enemics.

```
Create a pixel-art sprite sheet of two Catalan accent marks used as projectiles in a top-down survival game.
Cell 1 (left): a grave accent ` : a short, thick wedge slanting from the top left down to the bottom right, about 50° from horizontal, thick and rounded at its top-left end and tapering to a point at its bottom-right end.
Cell 2 (right): an acute accent ´ : the exact mirror image, slanting from the bottom left up to the top right, thick and rounded at its top-right end and tapering to a point at its bottom-left end.
Colour: forest green (#228B22 main, #145214 shading, #4CAF50 small highlight on the upper edge).
Size: each accent is drawn on a grid of 12 pixels wide × 16 pixels tall, centred in its square cell with an empty margin.
Layout: a sheet of 2 columns × 1 row of equal square cells, canvas aspect ratio 2:1. Same scale in both cells. Nothing touches or crosses its cell border. No grid lines, no numbers, no labels.
Motion: in the game they fly upright and are never rotated, so draw them exactly as they look in print, with no motion lines.
Image 1 is a style reference only: match its pixel density, 1-pixel dark outline, two-tone shading and flat palette treatment. Do not copy the owl or any of its objects.
Style: crisp retro pixel art (16-bit era), upscaled with nearest-neighbour so every pixel is a sharp solid square. No anti-aliasing, no blur, no gradients, no soft glow, no semi-transparent pixels, no noisy dithering.
Outline: 1-pixel dark outline in #1A1D2E around every shape, so the sprite stays readable on light cream paper. Simple two-tone shading, light from the top left.
Background: one flat uniform colour #FF00FF (pure magenta) filling the whole canvas, no floor, no cast shadow, no scenery. Never use magenta or pink inside the sprite.
No letters, no other marks, no numbers, no signature.
```

### 4.6 Punt volat · `punt`

**Especificació de l'autor:** «Punt clarament diferenciat de color daurat. Té unes ales petites a cada costat perquè vola.»

**Decisions de Claude:** daurat #F2C230; ales blanques i petites (cadascuna tan ampla com el punt); dos fotogrames d'aleteig.

**Com es mou:** diversos punts volats giren al voltant del jugador, dins l'aura que fa mal i alenteix els enemics. El cercle de l'aura el continua dibuixant el joc.

```
Create a pixel-art animation sheet of a small flying golden dot for a top-down survival game.
Object: the "punt volat" (the raised middle dot of the Catalan l·l): one perfectly round, solid golden dot (#F2C230 main, #B8860B shading, one small #FFF3B0 highlight at the top left). The dot is clearly the main shape. Two small white feathered wings (#FFFFFF, shading #C9CED6) are attached to its left and right sides, seen from the front; each wing is only about as wide as the dot.
Animation, 2 frames side by side (a wing-beat loop): (1) both wings raised up; (2) both wings lowered down. The dot stays exactly in the same place and the same shape in both frames.
Size: the dot is 8 × 8 pixels; with the wings, the whole sprite fits a grid of 20 pixels wide × 12 pixels tall, centred in each square cell.
Layout: a sheet of 2 columns × 1 row of equal square cells, canvas aspect ratio 2:1. Nothing touches or crosses its cell border. No grid lines, no numbers, no labels.
Motion: the game moves these dots in circles around the hero, so draw them still, with no motion lines.
Image 1 is a style reference only: match its pixel density, 1-pixel dark outline, two-tone shading and flat palette treatment. Do not copy the owl or any of its objects.
Style: crisp retro pixel art (16-bit era), upscaled with nearest-neighbour so every pixel is a sharp solid square. No anti-aliasing, no blur, no gradients, no soft glow, no semi-transparent pixels, no noisy dithering.
Outline: 1-pixel dark outline in #1A1D2E around every shape, so the sprite stays readable on light cream paper. Simple two-tone shading, light from the top left.
Background: one flat uniform colour #FF00FF (pure magenta) filling the whole canvas, no floor, no cast shadow, no scenery. Never use magenta or pink inside the sprite.
No text, no letters, no numbers, no signature.
```

### 4.7 Flama del Canigó · `flama` · versió 1

**Estat:** substituïda per la versió 2 el 18-12-2026; l'autor la va considerar massa gran i invasiva. L'original es conserva a `assets/originals/flama-canigo-arma-v1.png`.

**Especificació de l'autor:** «Muntanyes de roca calcària que es troben en flames. La muntanya central se salva i té neu (és el Canigó). Les muntanyes tenen forma circular i el Canigó està enmig.»

**Decisions de Claude:** vista des de dalt en tres quarts, com el camp de joc; entre sis i vuit muntanyes formant un anell; roca calcària clara #E3DCCB; el Canigó, de roca grisa més fosca i amb neu al terç de dalt; foc groc, taronja i vermell; sense fum (amagaria els enemics); 4 fotogrames en què només es mouen les flames.

**Com es mou:** apareix sota els enemics, crema durant uns 2,6 s i s'esvaeix. El joc repeteix els 4 fotogrames.

```
Create a pixel-art animation sheet of a ground fire zone for a top-down survival game.
Scene, seen from above at a three-quarter angle, as in classic top-down RPGs: a small circular mountain range. Six to eight low, pale limestone peaks (#E3DCCB light, #B8AE98 shade, #8C826E dark cracks) stand side by side in a closed ring, so the whole set has a round footprint. Between the ring and the centre there is a little scorched ground (#6B5B4B). In the exact centre, rising higher than all the others, stands the Canigó: a taller pointed mountain of grey rock (#9AA0A8, shading #6E747C) whose top third is covered by a white snow cap (#FFFFFF, shading #C9D6E3).
Fire: every peak of the outer ring is burning, with bright pixel flames on its slopes and summit (#FFE14D core, #FF8A1F middle, #D8312B outer tongues). The central Canigó is NOT burning: no flames and no smoke on it, its snow intact. It is the mountain that is saved.
Animation, 4 frames (a looping flicker): the mountains and the Canigó are identical in every frame; only the flame shapes change, rising and falling. Frame 4 must lead smoothly back to frame 1.
Size: each frame is drawn on a grid of 128 × 128 pixels; the ring of mountains fills a circle about 120 pixels across, centred in the cell.
Layout: a sheet of 2 columns × 2 rows of equal square cells (frames 1 and 2 on the top row, frames 3 and 4 on the bottom row), canvas aspect ratio 1:1. Same position of every mountain in all cells. Nothing touches or crosses its cell border. No grid lines, no numbers, no labels.
No smoke clouds, no ground outside the ring, no text.
Image 1 is a style reference only: match its pixel density, 1-pixel dark outline, two-tone shading and flat palette treatment. Do not copy the owl or any of its objects.
Style: crisp retro pixel art (16-bit era), upscaled with nearest-neighbour so every pixel is a sharp solid square. No anti-aliasing, no blur, no gradients, no soft glow, no semi-transparent pixels, no noisy dithering.
Outline: 1-pixel dark outline in #1A1D2E around every shape, so the sprite stays readable on light cream paper. Simple two-tone shading, light from the top left.
Background: one flat uniform colour #FF00FF (pure magenta) filling the whole canvas, no floor outside the scene, no cast shadow, no scenery. Never use magenta or pink inside the sprite.
```

### 4.7 bis Flama del Canigó · `flama` · versió 2

**Especificació de l'autor (18-12-2026):** «El sprite de la Flama del Canigó és massa gran i invasiu. Ha de ser una muntanya imponent (el Canigó), amb una foguera a dalt. Al seu voltant pot haver-hi altres formacions rocoses, però no com amb l'estil actual. El Canigó és un far d'esperança, un símbol.»

**Decisions de Claude:**
- Una sola muntanya alta i punxeguda de roca grisa, vista en tres quarts.
- Al cim, una foguera feta de troncs, com la de la Flama del Canigó de cada Sant Joan.
- La llum de far es fa amb raigs curts de píxels i guspires que pugen, sense resplendor transparent.
- Al peu hi ha només tres o quatre roques baixes i separades, que no cremen i no formen cap anell.
- La muntanya no porta neu, perquè la protagonista sigui la foguera. Si la vols amb neu, afegeix al prompt: `A few small patches of snow on the upper slopes, below the bonfire.`
- Hi ha 4 fotogrames: només es mouen el foc, els raigs i les guspires.
- Les roques són de 3 a 6 píxels d'alt, més baixes que el peu de la muntanya, perquè cap no superi els 96 píxels d'amplada de la graella.

**Com es veurà al joc (decisió de programació de Claude):**
- El dibuix farà uns **dos terços** de l'amplada de la zona on crema: de 65 a 125 px al nivell 1–10, i més amb l'Àrea. Ara en fa 1,05 vegades l'amplada.
- La zona on fa mal es marcarà amb un cercle taronja molt suau a terra, dibuixat amb codi, perquè el jugador sàpiga fins on crema.

```
Create a pixel-art animation sheet of a ground fire attack for a top-down survival game.
Scene, seen from above at a three-quarter angle, as in classic top-down RPGs: one single imposing mountain, the Canigó, standing alone. It is tall, steep and pointed, clearly the main shape: grey granite rock (#8C939C light, #5F6670 shade, #3E434B dark cracks), with a few ledges and rocky ridges on its slopes. Its base is a compact oval footprint.
Bonfire: on the very summit burns a bonfire made of a small stack of crossed brown logs (#6D4C41, shading #4E342E) with tall, bright pixel flames (#FFF3B0 core, #FFE14D inner flame, #FF8A1F middle, #D8312B outer tongues). The bonfire is like a beacon of hope: around the flames, short straight pixel rays of light (#FFF3B0 and #FFE14D, each ray 1 pixel wide) point outwards in a crown, and a few small sparks rise above the fire. Only the summit burns: the slopes of the mountain have no flames and no smoke.
Around the base: three or four small, low, separate rock formations (#A9A39A light, #7D776E shade), each one 3 to 6 pixels tall and lower than the foot of the mountain, scattered loosely around it. They do not touch each other, do not form a ring or a wall, and do not burn.
Animation, 4 frames (a looping beacon): the mountain and the rocks are identical in every frame; only the bonfire flames, the light rays and the sparks change: the flames rise and fall, the rays grow a little longer and shorter, the sparks move upwards. Frame 4 must lead smoothly back to frame 1.
Size: each frame is drawn on a grid of 96 × 96 pixels. The mountain with its bonfire is about 80 pixels tall and about 56 pixels wide at its base, centred horizontally, with its base in the lower part of the cell. The whole scene, rocks included, stays within 96 pixels wide.
Layout: a sheet of 2 columns × 2 rows of equal square cells (frames 1 and 2 on the top row, frames 3 and 4 on the bottom row), canvas aspect ratio 1:1. The mountain and the rocks are in exactly the same position in all cells. Nothing touches or crosses its cell border. No grid lines, no numbers, no labels.
No smoke clouds, no ground patch, no grass, no snow, no sky, no text.
Image 1 is a style reference only: match its pixel density, 1-pixel dark outline, two-tone shading and flat palette treatment. Do not copy the owl or any of its objects.
Style: crisp retro pixel art (16-bit era), upscaled with nearest-neighbour so every pixel is a sharp solid square. No anti-aliasing, no blur, no gradients, no soft glow, no semi-transparent pixels, no noisy dithering.
Outline: 1-pixel dark outline in #1A1D2E around every shape, so the sprite stays readable on light cream paper. Simple two-tone shading, light from the top left.
Background: one flat uniform colour #FF00FF (pure magenta) filling the whole canvas, no cast shadow, no scenery. Never use magenta or pink inside the sprite.
```

Si el resultat no surt bé:

| Problema | Què escriure al torn següent |
|---|---|
| Torna a fer un anell de muntanyes | `Only ONE mountain. The small rocks around it are low, separate boulders, not mountains and not a ring.` |
| Les vessants també cremen | `Remove every flame from the slopes. Only the bonfire on the summit burns.` |
| La muntanya no sembla imponent | `Make the mountain taller, steeper and more pointed; it must dominate the scene.` |
| La llum surt borrosa | `Draw the light as short solid pixel rays, no glow and no transparency.` |

**Estat:** al joc des del 18-12-2026. L'original és `assets/originals/flama-canigo-arma.png` i el de la versió 1, `assets/originals/flama-canigo-arma-v1.png`.

### 4.8 Veles e vents · `veles`

**Especificació de l'autor:** «Ventall que genera una ràfega de vent en forma de con frontal.»

**Decisions de Claude:** ventall de paper plegat a ratlles blanques i blaves (el blau #2B8AC2 és el color d'Ausiàs March al joc) amb varetes de fusta; con de 90° fet de línies i remolins de vent, no d'una taca transparent; 4 fotogrames en què la ràfega avança i es desfà.

**Com es mou:** surt del jugador cap on mira, dura 0,4 s, empeny els enemics i desfà els trets enemics que toca. El joc gira el full en la direcció del jugador.

```
Create a pixel-art animation sheet of a wind-gust attack for a top-down survival game.
Object: an open folding hand fan at the middle of the left edge of each cell: a half-circle of pleated paper with white and blue stripes (#FFFFFF / #2B8AC2) on light wooden ribs (#C89B6A), its handle pointing left and its open curved edge facing right.
Wind: from the fan, a strong gust blows forward in a cone shaped like a pie slice that opens 90° to the right: its upper edge goes 45° above horizontal and its lower edge 45° below, and its far edge is a curve. The gust is made of curved wind streaks and spirals in sky blue (#7FC8F0) and white, with medium blue (#2B8AC2) shading. The streaks are pixel lines with the dark outline, not a filled or transparent cone.
Animation, 4 frames (the gust travels outwards):
(1) the fan freshly opened, a small puff of wind just in front of it;
(2) wind streaks filling the first half of the cone;
(3) the full cone of wind, streaks reaching the far curved edge, the strongest frame;
(4) only thin broken wisps left near the far edge, the rest gone.
Size: each frame is drawn on a grid of 128 × 128 pixels; the fan is about 20 pixels tall and the far edge of the cone is about 85 pixels from the fan. The fan is in exactly the same place in every frame.
Layout: a sheet of 2 columns × 2 rows of equal square cells (frames 1 and 2 on the top row, frames 3 and 4 on the bottom row), canvas aspect ratio 1:1. Nothing touches or crosses its cell border. No grid lines, no numbers, no labels.
No hero, no text.
Image 1 is a style reference only: match its pixel density, 1-pixel dark outline, two-tone shading and flat palette treatment. Do not copy the owl or any of its objects.
Style: crisp retro pixel art (16-bit era), upscaled with nearest-neighbour so every pixel is a sharp solid square. No anti-aliasing, no blur, no gradients, no soft glow, no semi-transparent pixels, no noisy dithering.
Outline: 1-pixel dark outline in #1A1D2E around every shape, so the effect stays readable on light cream paper. Simple two-tone shading, light from the top left.
Background: one flat uniform colour #FF00FF (pure magenta) filling the whole canvas, no floor, no cast shadow, no scenery. Never use magenta or pink inside the sprite.
```

### 4.9 Pi de Formentor · `pi`

**Especificació de l'autor:** «Arrels d'arbre de color marró amb una base verdosa. La base té forma circular i les arrels estan enmig.»

**Decisions de Claude:** base de molsa i fulles de pi #5B8C3A; arrels marrons #6D4C41 que surten de terra i es retorcen com dits que agafen; vista des de dalt en tres quarts; 4 fotogrames de creixement. Els fotogrames 3 i 4 s'alternen mentre l'arrel atrapa.

**Com es mou:** surt sota un enemic, atrapa i fa mal a tots els que hi ha a dins, es manté uns 1,2–2,1 s i s'esvaeix.

```
Create a pixel-art animation sheet of a root-trap attack for a top-down survival game.
Scene, seen from above at a three-quarter angle: a clean circular patch of green ground made of moss and fallen pine needles (#5B8C3A main, #3E6B2A shading, #8DBF5A highlights). From the centre of the circle, thick brown tree roots (#6D4C41 main, #8D6E63 highlight, #4E342E shading) burst out of the earth, twisting upwards and outwards like grasping fingers, with knots and a few thin rootlets. Dark soil (#3B2A20) and small cracks where the roots break through.
Animation, 4 frames (the roots grow):
(1) only the green circle, with cracks in the centre and tiny root tips peeking out;
(2) the roots halfway out;
(3) the roots fully out, spread and curled, the strongest pose;
(4) the same as frame 3 with the root tips curled slightly further inwards, as if grabbing. Frames 3 and 4 will alternate in a loop, so they must match closely.
The green circle is identical in every frame and the roots always stay inside it.
Size: each frame is drawn on a grid of 96 × 96 pixels; the green circle is about 88 pixels across, centred in the cell.
Layout: a sheet of 2 columns × 2 rows of equal square cells (frames 1 and 2 on the top row, frames 3 and 4 on the bottom row), canvas aspect ratio 1:1. Nothing touches or crosses its cell border. No grid lines, no numbers, no labels.
No tree trunk, no leaves above the ground, no text.
Image 1 is a style reference only: match its pixel density, 1-pixel dark outline, two-tone shading and flat palette treatment. Do not copy the owl or any of its objects.
Style: crisp retro pixel art (16-bit era), upscaled with nearest-neighbour so every pixel is a sharp solid square. No anti-aliasing, no blur, no gradients, no soft glow, no semi-transparent pixels, no noisy dithering.
Outline: 1-pixel dark outline in #1A1D2E around every shape, so the sprite stays readable on light cream paper. Simple two-tone shading, light from the top left.
Background: one flat uniform colour #FF00FF (pure magenta) filling the whole canvas outside the green circle, no cast shadow, no scenery. Never use magenta or pink inside the sprite.
```

### 4.10 Rima consonant · `rima`

**Especificació de l'autor:** «Llamp de color groc i blau cel en forma allargada. Com un llam de tempesta.»

**Decisions de Claude:** centre groc #FFE14D i vora blau cel #7FD3FF; tres variants del mateix llamp amb ziga-zagues diferents. El joc l'estira d'un enemic a l'altre i canvia de variant a cada fotograma perquè sembli que espurneja.

**Com es mou:** salta del jugador a l'enemic més proper i, d'aquest, als següents (de 3 a 10 salts). Dura 0,2 s.

```
Create a pixel-art sprite sheet of a lightning-bolt chain effect for a top-down survival game.
Object: a long, thin, horizontal lightning bolt, like a storm lightning strike: a jagged zigzag with sharp angles and one or two short side forks, running from the left end to the right end of its band. Colours: bright yellow core (#FFE14D, with #FFF7B0 brightest centre pixels) and a sky-blue outer edge (#7FD3FF, shading #3AA0D8).
Three variants of the same bolt, with different zigzag patterns but the same thickness and colours, stacked vertically: one variant per horizontal band.
Size: each band is drawn on a grid of 96 pixels wide × 18 pixels tall. In every band, the two ends of the bolt sit exactly at the vertical centre of the band's left and right edges, and the zigzag stays inside the band.
Layout: a sheet of 1 column × 3 rows of equal bands, canvas aspect ratio 16:9. No grid lines, no numbers, no labels.
No clouds, no sky, no text.
Image 1 is a style reference only: match its pixel density, 1-pixel dark outline, two-tone shading and flat palette treatment. Do not copy the owl or any of its objects.
Style: crisp retro pixel art (16-bit era), upscaled with nearest-neighbour so every pixel is a sharp solid square. No anti-aliasing, no blur, no gradients, no soft glow, no semi-transparent pixels, no noisy dithering.
Outline: 1-pixel dark outline in #1A1D2E around the whole bolt, so it stays readable on light cream paper.
Background: one flat uniform colour #FF00FF (pure magenta) filling the whole canvas, no cast shadow, no scenery. Never use magenta or pink inside the sprite.
```

### 4.11 Apòstrof boomerang · `apos`

**Especificació de l'autor:** «Forma d'apòstrof normatiu de color taronja. Simula un boomerang.»

**Decisions de Claude:** apòstrof tipogràfic (’), amb el cap rodó a dalt i la cua corbada cap avall i a l'esquerra; taronja #F57C00 amb dues ratlles clares a la cua, com els boomerangs de fusta decorats.

**Com es mou:** surt cap a l'enemic més proper, torna cap al jugador i travessa tot el que troba. Gira ràpid sobre si mateix.

```
Create one pixel-art game sprite: a spinning boomerang projectile for a top-down survival game.
Object: a typographic apostrophe ’ (the curly right single quotation mark, shaped like a raised comma) made as a carved boomerang: a round, solid head at the top and a thick tail that curves down and to the left, tapering to a point. Orange (#F57C00 main, #FFA040 highlight along the upper-left edge, #B85C00 shading), with two thin lighter stripes (#FFC27A) across the tail, like the painted decoration of a wooden boomerang. It must clearly read as a curly apostrophe ’, not as a straight vertical mark '.
Size: drawn on a grid of 18 pixels wide × 28 pixels tall, centred on a 1:1 canvas with an empty margin of at least 15% on every side.
Motion: the game spins it fast while it flies out and back, so draw it upright, still and centred, with no motion lines.
Image 1 is a style reference only: match its pixel density, 1-pixel dark outline, two-tone shading and flat palette treatment. Do not copy the owl or any of its objects.
Style: crisp retro pixel art (16-bit era), upscaled with nearest-neighbour so every pixel is a sharp solid square. No anti-aliasing, no blur, no gradients, no soft glow, no semi-transparent pixels, no noisy dithering.
Outline: 1-pixel dark outline in #1A1D2E around every shape, so the sprite stays readable on light cream paper. Simple two-tone shading, light from the top left.
Background: one flat uniform colour #FF00FF (pure magenta) filling the whole canvas, no floor, no cast shadow, no scenery. Never use magenta or pink inside the sprite.
No text, no letters, no numbers, no signature.
```

### 4.12 Guionet · `guio`

**Especificació de l'autor:** «Línia que simula una llança. Pal de color platejat i a cada extrem té una punta de llança daurada.»

**Decisions de Claude:** pal platejat de 3 px de gruix; dues puntes daurades iguals en forma de fulla; simètric, perquè el joc el gira en la direcció del tir.

**Com es mou:** surt molt ràpid en línia recta cap a l'enemic més proper i travessa tota la fila.

```
Create one pixel-art game sprite: a spear projectile for a top-down survival game.
Object: a straight horizontal double-headed spear that looks like a hyphen "-": a thin, straight, polished silver shaft (#C0C7D1 main, #ECEFF4 highlight along the top, #8D95A3 shading along the bottom) with one golden leaf-shaped spearhead at each end (#F2C230 main, #FFF3B0 highlight, #B8860B shading), one pointing left and the other pointing right. Both spearheads are identical and the sprite is symmetrical left to right.
Size: drawn on a grid of 48 pixels long × 10 pixels tall: the shaft is 3 pixels thick, each spearhead is 9 pixels long and 10 pixels tall. Centred on a wide canvas with aspect ratio 21:9 and plenty of empty space around it.
Motion: the game rotates it towards its target and moves it very fast, so draw it still, with no motion lines and no speed trail.
Image 1 is a style reference only: match its pixel density, 1-pixel dark outline, two-tone shading and flat palette treatment. Do not copy the owl or any of its objects.
Style: crisp retro pixel art (16-bit era), upscaled with nearest-neighbour so every pixel is a sharp solid square. No anti-aliasing, no blur, no gradients, no soft glow, no semi-transparent pixels, no noisy dithering.
Outline: 1-pixel dark outline in #1A1D2E around every shape, so the sprite stays readable on light cream paper. Simple two-tone shading, light from the top left.
Background: one flat uniform colour #FF00FF (pure magenta) filling the whole canvas, no floor, no cast shadow, no scenery. Never use magenta or pink inside the sprite.
No text, no letters, no numbers, no signature.
```

---

## 5. Si el resultat no surt bé

| Problema | Què escriure al torn següent |
|---|---|
| Píxels borrosos o amb vores suaus | `Redraw with hard-edged square pixels only, no anti-aliasing, no smoothing.` |
| Massa detall, sembla una il·lustració | `Simplify: fewer pixels, bigger shapes, as if drawn on the pixel grid given above.` |
| Massa poc detall, quadrets massa grossos | `Use smaller pixels, matching the pixel size of Image 1.` |
| Els fotogrames no coincideixen | `Keep the object exactly the same size and in the same position in every cell; only the animation changes.` |
| Hi ha resplendor o ombres transparents | `Remove the glow and any semi-transparent pixels. Solid pixels only.` |
| Apareixen lletres que no hi han de ser | `Remove all text, letters and numbers except the ones I asked for.` |
| La Ç no té bé la cedilla | `Make the cedilla under the C larger and clearly attached to it.` |
| Les lletres de la roda estan malament o repetides | `The ring must show exactly A, R, S, M, G, N, once each, clockwise from the top.` |
| L'apòstrof sembla una coma o una ratlla recta | `Make it a curly apostrophe ’: round head on top, tail curving down to the left.` |
| El Canigó també crema | `Remove every flame from the central snowy mountain. Only the outer ring burns.` |
| El fons no és pla | `Replace the background with one flat #FF00FF colour.` |

---

## 6. Noms de fitxers

```
assets/
  originals/  arma-dicc.png  arma-roda.png  arma-espasa.png  arma-coloms.png
              arma-accents.png  arma-punt.png  arma-flama.png  arma-veles.png
              arma-pi.png  arma-rima.png  arma-apos.png  arma-guio.png   (tal com surten de Nano Banana 3)
  armes/      dicc.png  roda.png  …   (versió del joc, que preparo jo)
```

---

## 7. Canvis al joc

Estat a 18-12-2026: les dotze armes tenen sprite. La Flama del Canigó ja és la versió 2 (apartat 4.7 bis).

- **Flama del Canigó, versió 2 (fet):** el dibuix fa dos terços del diàmetre de la zona on crema, amb el peu de la muntanya al centre; un cercle taronja suau, amb la vora vermella, marca fins on fa mal.

- **Guionet (fet):** la llança fa 56 px de llarg al joc (abans la línia en feia 44), creix amb l'Àrea i gira cap on va.

Decisions de programació de Claude, pendents de revisió de l'autor:

- **Espasa:** la zona on fa mal el tall és de 117° (143° a partir del nivell 7). El dibuix generat cobreix uns 150°, una mica més que un terç de circumferència, perquè les puntes s'allarguen. **Pendent de decisió de l'autor:** deixar-ho així, ajustar la zona on fa mal o tornar a generar el dibuix més curt.
- **Roda de l'Ars Magna:** les lletres B–K que ara porta cada disc desapareixen; totes les rodes mostraran el disc de fusta amb A, R, S, M, G, N. Els discs es veuran una mica més grossos (32 px en lloc de 26 px); la zona on fan mal no canvia.
- **Accents:** ja no giren, perquè es pugui distingir sempre l'obert del tancat (fet).
- **Espasa i Veles e vents:** quan el jugador mira cap a l'esquerra, el dibuix es gira de manera que no quedi cap per avall i el tall vagi sempre de dalt a baix (fet).
- **Veles e vents:** el ventall es dibuixa a part, sempre de la mateixa mida (20 px), just davant del jugador; només el vent s'allarga fins a l'abast de l'arma (fet).
- **Animacions (fet):** tall de l'espasa, 4 fotogrames en 0,2 s; vent, 4 fotogrames en 0,4 s; arrels, creixen en 0,3 s i després es queden agafant; flama, 8 fotogrames per segon; colom i punt volat, aleteig; llamp, canvia de variant 20 vegades per segon i s'estira entre enemic i enemic.
- **Mides al joc (fet):** colom 22 px d'ample, accents 12 px, punt volat 32 px (ales incloses), apòstrof 18 px; la flama i les arrels ocupen el cercle on fan mal.
- **Colors de les cartes i del HUD:** cada arma té un color propi a les cartes de nivell i al HUD, i alguns no coincidiran amb els sprites nous (per exemple, el Diccionari és blau al HUD i el llibre serà vermell). Es poden canviar si l'autor ho vol.
- Si un sprite no carrega, el joc continuarà dibuixant la forma actual.
