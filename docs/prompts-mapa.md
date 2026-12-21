# Prompts per als elements del mapa · Nano Banana 3

Guia de producció dels gràfics del portal, el cofre, les lletres d'experiència, el tret enemic, la foguera del Dimoni, l'àrea verda de la Bruixa, els objectes del mapa i el títol del joc.

- **Especificacions de l'autor** (Joan González Sastre, 20-12-2026): portal, cofre, lletres d'experiència, tret enemic i títol. Es copien literalment a cada fitxa i a `docs/disseny.md`.
- **Objectes del mapa:** l'autor ha demanat els prompts, però no n'ha descrit el dibuix. El disseny de cada objecte és una **proposta de Claude** a partir del que es veu ara al joc (vegeu `docs/llista-sprites.md`), pendent de l'aprovació de l'autor.
- **Títol:** la proposta 1 és la idea actual de l'autor; les propostes 2 a 5 són suggeriments de Claude.
- Redacció dels prompts en anglès, mides, colors exactes i animacions: **Claude**, pendent de revisió de l'autor.

Els prompts són en anglès perquè el model segueix millor les especificacions tècniques. Es poden enganxar tal com estan.

---

## 1. Flux de treball

El mateix que per a les armes (`docs/prompts-armes.md`):

1. Obre Gemini i tria Nano Banana 3.
2. Puja `assets/originals/fabra-fotogrames.png`. Als prompts és la **Image 1** i només serveix de referència d'estil (mida dels píxels, contorn i ombres), perquè tot lligui amb els personatges i els caps.
3. **Només per al Pacte amb el Follet:** puja també `assets/originals/follet-fotogrames.png`. Al prompt és la **Image 2** i serveix perquè el Follet del mapa sigui el mateix personatge que el cap.
4. Enganxa el prompt. Repeteix-lo fins que t'agradi.
5. Si cal retocar, demana **un sol canvi per torn** (taula de l'apartat 7).
6. Deixa el fons magenta (#FF00FF): l'eina el treu sola.
7. Desa la imatge tal com surt a `assets/originals/` amb el nom de l'apartat 8 i anota-la a `assets/README.md`.
8. Passa-me-la: la retallaré, la reduiré a la mida del joc i la posaré al lloc del dibuix actual.

**Ordre recomanat:** primer el **cofre** i les **lletres**, que surten a cada partida; així provem dins el joc la mida dels objectes petits abans de fer-ne més.

---

## 2. Mides

Com a les armes, la **graella de disseny** és el nombre de píxels de dibuix de l'objecte, aproximadament la mida que tindrà al joc (els personatges fan 58 px d'alçada). L'eina fa imatges grans; jo les reduiré.

| # | Element | Graella de disseny | Fotogrames | Proporció de la imatge | Ara al joc |
|---|---|---|---|---|---|
| 4.1 | Portal | 96 × 96 per fotograma | 4 (2 × 2) | 1:1 | Cercle de 96 px |
| 4.2 | Cofre | 36 × 30 | 1 | 1:1 | 36 × 28 px |
| 4.3 | Lletres d'experiència | 18 × 18, 24 × 24 i 18 × 18 | 3 tipus (3 × 1) | 21:9 | 18 i 24 px |
| 4.4 | Tret enemic | 24 × 14 per fotograma | 2 (2 × 1) | 2:1 | 14–16 px |
| 4.5 | Foguera del Dimoni | 96 × 96 per fotograma | 4 (2 × 2) | 1:1 | Cercle de 144 px |
| 4.6 | Àrea verda de la Bruixa | 80 × 80 per fotograma | 4 (2 × 2) | 1:1 | Cercle de 120 px |
| 5.1 | Diccionari obert | 42 × 30 | 1 | 1:1 | 42 × 27 px |
| 5.2 | Ateneu popular | 44 × 36 | 1 | 1:1 | 40 × 32 px |
| 5.3 | Rosa i llibre | 36 × 30 | 1 | 1:1 | 30 × 36 px |
| 5.4 | Mestre d'escola | 40 × 40 | 1 | 1:1 | 42 × 34 px |
| 5.5 | Rètol per corregir | 64 × 32 (estirable) | 1 | 16:9 | Amplada segons la paraula |
| 5.6 | Font del Canigó | 40 × 36 | 1 | 1:1 | 40 × 30 px |
| 5.7 | Traductor automàtic | 26 × 38 | 1 | 1:1 | 26 × 38 px |
| 5.8 | Cofre de calcs | 36 × 28 | 1 | 1:1 | 36 × 26 px |
| 5.9 | Publicitat amb faltes | 64 × 32 (estirable) | 1 | 16:9 | Amplada segons la paraula |
| 5.10 | Altaveu d'anglicismes | 40 × 36 | 1 | 1:1 | 42 × 30 px |
| 5.11 | Pacte del barbarisme | 32 × 32 | 1 | 1:1 | 32 × 32 px |
| 5.12 | Pacte amb el Follet | 36 × 46 | 1 | 1:1 | 36 × 46 px |
| 5.13 | Arma del Follet (base) | 40 × 24 | 1 | 1:1 | 36 × 32 px |
| 6 | Títol | Unes 200 × 48 | 1 | 21:9 | 38–72 px d'alçada al menú |

---

## 3. Regles comunes que ja porten tots els prompts

- **Contorn fosc d'1 píxel (#1A1D2E)**: el fons del joc és paper crema i, sense contorn, el groc i el blanc no es veurien.
- **Res de transparències ni resplendors.** El joc ja dibuixa l'aureola dels objectes (verda, morada o daurada), el nom a sobre i la lluïssor dels trets.
- **Sense magenta ni rosa dins el dibuix.** Els objectes dolents són morat fosc (#5B2A6E): si l'eina en treu trossos amb el fons, ho arreglo jo amb `--estricte`.
- **Vista:** els objectes es veuen de cara i una mica des de dalt (tres quarts), drets a terra, com els personatges. El joc els fa gronxar: es dibuixen quiets.
- **Res de lletres** dins els dibuixos, llevat del «l·l» de la pissarra i del títol (amb la Ç del diccionari de la proposta 3). Les paraules del Rètol i de la Publicitat i les lletres de les fitxes les escriu el joc.

---

## 4. Elements del camp de joc

### 4.1 Portal

**Especificació de l'autor:** «Portal: Entrada en arc de mig punt. Estil clàssic. El fons ha de ser un remolí de color daurat i blanc.»

**Decisions de Claude:** portal de pedra calcària clara, exempt, amb dos pilars amb base i capitell senzills, arc de dovelles i clau de volta més grossa; un graó a terra. El remolí té quatre braços i gira 22,5° d'un fotograma al següent: com que els braços es repeteixen cada quart de volta, després del quart fotograma torna a quedar com al primer i el bucle no fa salt. El blanc és al centre.

**Com es veurà al joc:** substitueix els tres arcs de colors que giren. El rètol «Portal · capítol II» el continua escrivint el joc a sobre. La zona d'entrada no canvia.

```
Create a pixel-art animation sheet of a magic portal for a top-down survival game.
Object: a free-standing classical stone gateway with a semicircular (round, Roman) arch, seen from the front at a slight three-quarter top-down angle, standing upright on the ground. Two square pillars, each with a simple base and a simple moulded capital, carry a perfect half-circle arch made of carved stone blocks (voussoirs) with one larger keystone at the very top. A low stone step runs across the bottom. Pale limestone (#E8E2D4 light, #BDB3A0 shading, #8C826E dark joints and small cracks). No statues, no inscriptions, no doors, no vegetation.
Inside the arch: the whole opening is filled with a swirling vortex of gold and white: a spiral with four curved arms turning around the centre of the opening, white (#FFFFFF) and pale gold (#FFF3B0) near the centre, bright gold (#FFE14D, #F2C230) further out and dark gold (#B8860B) in the outermost bands. The vortex is made of solid pixel bands with hard edges, not a glow. It fills the opening exactly, up to the inner edge of the stones, and does not spill outside the arch.
Animation, 4 frames (a looping rotation): the stone gateway is identical and in exactly the same position in every frame; only the vortex changes, turning clockwise by 22.5° from one frame to the next, so that frame 4 leads smoothly back to frame 1.
Size: each frame is drawn on a grid of 96 × 96 pixels. The gateway is about 72 pixels wide and 92 pixels tall, centred horizontally, with its step near the bottom of the cell.
Layout: a sheet of 2 columns × 2 rows of equal square cells (frames 1 and 2 on the top row, frames 3 and 4 on the bottom row), canvas aspect ratio 1:1. Nothing touches or crosses its cell border. No grid lines, no numbers, no labels.
No characters, no light rays outside the arch, no text.
Image 1 is a style reference only: match its pixel density, 1-pixel dark outline, two-tone shading and flat palette treatment. Do not copy the owl or any of its objects.
Style: crisp retro pixel art (16-bit era), upscaled with nearest-neighbour so every pixel is a sharp solid square. No anti-aliasing, no blur, no gradients, no soft glow, no semi-transparent pixels, no noisy dithering.
Outline: 1-pixel dark outline in #1A1D2E around every shape, so the sprite stays readable on light cream paper. Simple two-tone shading, light from the top left.
Background: one flat uniform colour #FF00FF (pure magenta) filling the whole canvas, no floor, no cast shadow, no scenery. Never use magenta or pink inside the sprite.
```

**Estat (20-12-2026):** l'autor ha generat el portal (`assets/originals/mapa-portal.png`). L'arc ha sortit bé, però el remolí gairebé no gira: els fotogrames 1 i 4 són iguals, el 2 i el 3 també, i entre l'un i l'altre només canvia un 6% del remolí. L'autor ha triat la solució de l'apartat 4.1 bis.

### 4.1 bis Disc del remolí del portal

**Decisió de l'autor (20-12-2026):** conservar l'arc ja generat i fer girar el remolí amb el codi, a partir d'un disc de remolí generat a part.

**Decisions de Claude:** un sol dibuix (el gir el fa el joc); quatre braços iguals, perquè el gir sigui regular; sense contorn ni vora al voltant del disc, perquè només es veurà a través de l'arc. Cal pujar **Image 1** (`fabra-fotogrames.png`, estil) i **Image 2** (`mapa-portal.png`, perquè els colors i les bandes del remolí siguin els mateixos).

**Com es veurà al joc:** trauré el remolí de l'arc del primer fotograma i deixaré el forat buit. El disc girarà a poc a poc per darrere de l'arc i només es veurà dins l'obertura.

```
Create one pixel-art game sprite: a magic vortex disc for a portal in a top-down survival game.
Object: one perfectly round, flat disc seen straight from the front, filled with a swirling vortex of gold and white: a spiral with four curved arms turning around the exact centre of the disc. White (#FFFFFF) and pale gold (#FFF3B0) near the centre, bright gold (#FFE14D, #F2C230) further out, and dark gold (#B8860B) in the outermost bands. The four arms are identical and evenly spaced, one every quarter turn, so that the disc looks exactly the same after a quarter turn. The vortex is made of solid pixel bands with hard edges, not a glow.
Edge: the bands continue right up to the circular edge of the disc. No dark outline, no rim and no frame around the disc: in the game it is only seen through a stone arch that hides its edge.
Size: the disc is drawn on a grid of 96 × 96 pixels and fills the 1:1 canvas almost completely, centred, with a small empty margin of about 4% on every side.
Motion: the game rotates the disc, so draw it still, with no motion lines.
Image 1 is a style reference only: match its pixel density and flat palette treatment. Do not copy the owl or any of its objects.
Image 2 is the portal already made: match the gold and white colours and the style of the bands of the vortex inside its arch. Do not draw the stone arch.
Style: crisp retro pixel art (16-bit era), upscaled with nearest-neighbour so every pixel is a sharp solid square. No anti-aliasing, no blur, no gradients, no soft glow, no semi-transparent pixels, no noisy dithering.
Inside the disc, separate the bands with darker gold, not with a dark outline.
Background: one flat uniform colour #FF00FF (pure magenta) filling the canvas outside the disc, no scenery. Never use magenta or pink inside the disc.
No text, no letters, no numbers, no signature.
```

Si el resultat no surt bé:

| Problema | Què escriure al torn següent |
|---|---|
| El disc té una vora fosca o un marc | `Remove the dark outline and any rim around the disc; the bands reach the edge.` |
| Els braços no són iguals | `Make the four spiral arms identical and evenly spaced, one every quarter turn.` |
| Ha dibuixat també l'arc | `Draw only the round vortex disc, without the stone arch.` |

### 4.2 Cofre

**Especificació de l'autor:** «Cofre: Bagul de fusta i detalls d'or.»

**Decisions de Claude:** bagul tancat amb la tapa bombada; fusta marró càlida; daurats a les bandes, als cantons i a la placa del pany. Ha de ser ben diferent del **Cofre de calcs** (apartat 5.8), que és quadrat, morat i sense or.

**Com es veurà al joc:** substitueix la caixa groga que deixen els enemics d'elit i els caps. El joc el continua fent gronxar.

```
Create one pixel-art game sprite: a treasure chest reward for a top-down survival game.
Object: a closed wooden travel trunk with a rounded, domed lid, seen from the front at a slight three-quarter top-down angle, standing on the ground. Warm brown wooden planks (#8B5A2B main, #B07A45 highlight, #5E3A1A shading and plank lines). Gold details (#F2C230 main, #FFF3B0 highlight, #B8860B shading): metal bands across the lid and around the body, corner caps on the front corners, and a front lock plate with a dark keyhole in the centre, just under the lid. A thin dark line separates the lid from the body.
Size: drawn on a grid of 36 pixels wide × 30 pixels tall, centred on a 1:1 canvas with an empty margin of at least 15% on every side.
Motion: the game makes it bob gently, so draw it still and closed, with no motion lines and no sparkles.
Image 1 is a style reference only: match its pixel density, 1-pixel dark outline, two-tone shading and flat palette treatment. Do not copy the owl or any of its objects.
Style: crisp retro pixel art (16-bit era), upscaled with nearest-neighbour so every pixel is a sharp solid square. No anti-aliasing, no blur, no gradients, no soft glow, no semi-transparent pixels, no noisy dithering.
Outline: 1-pixel dark outline in #1A1D2E around every shape, so the sprite stays readable on light cream paper. Simple two-tone shading, light from the top left.
Background: one flat uniform colour #FF00FF (pure magenta) filling the whole canvas, no floor, no cast shadow, no scenery. Never use magenta or pink inside the sprite.
No text, no letters, no numbers, no signature.
```

### 4.3 Lletres d'experiència

**Especificació de l'autor:** «3 tipus de cercles per a l'experiència. Segueix els colors actuals (blau, verd i groc), però que siguin més originals.»

**Què és cada tipus ara al joc:**

| Tipus | Quan surt | Color actual | Lletra que hi escriu el joc | Mida |
|---|---|---|---|---|
| Normal | La deixa cada enemic | Blau #1F3FBF | Blanca | 18 px |
| Grossa | La deixen els enemics d'elit i els caps | Verd #1D7A5C | Blanca | 24 px |
| Daurada | És la lletra que falta de la paraula objectiu | Groc #FFE14D | Negra | 18 px (24 px si és grossa) |

**Molt important:** el joc escriu la lletra a sobre de cada fitxa (A–Z, À, É, Ç…), així que el centre de les fitxes ha de ser **llis, d'un sol color i buit**.

**Decisions de Claude:** dues propostes, perquè triïs:

- **Proposta A · Tecles de màquina d'escriure** (recomanada): fitxes rodones de tecla antiga, amb l'anella de metall. Lliga amb els escriptors i amb el paper del joc, i el centre ja és llis de manera natural.
- **Proposta B · Segells de lacre:** gotes de lacre amb la vora irregular i un cercle estampat. Atenció: el Pacte del barbarisme ja porta un segell de lacre vermell.

A les dues propostes, cada tipus es distingeix també **per la forma** i no només pel color (útil per a les persones amb daltonisme): la normal és senzilla, la grossa té quatre reblons i la daurada té la vora en forma de flor.

**Proposta A · Tecles de màquina d'escriure**

```
Create a pixel-art sprite sheet of three collectible letter tokens for a top-down survival game.
Each token is a round key from a vintage typewriter, seen straight from above: a flat round face inside a metal ring. The game will write a letter on top of each face later, so every face must be EMPTY: one flat uniform colour, with no letters, no symbols, no highlights, no shine and no texture inside the face.
Cell 1 (left), normal token: drawn on a grid of 18 × 18 pixels. Flat royal-blue face (#1F3FBF). A thin silver ring, 2 pixels wide, around it (#ECEFF4 highlight on the upper left, #C0C7D1 main, #8D95A3 shading on the lower right).
Cell 2 (middle), big token: drawn on a grid of 24 × 24 pixels. Flat dark-green face (#1D7A5C). A thicker silver ring, 3 pixels wide, with four small round rivets set into the ring at the top, right, bottom and left.
Cell 3 (right), golden token: drawn on a grid of 18 × 18 pixels. Flat bright-yellow face (#FFE14D). A gold ring, 2 pixels wide (#F2C230 main, #FFF3B0 highlight, #B8860B shading), whose outer edge is scalloped with eight small rounded bumps, like a little flower.
The three faces are perfect circles. The dark outline goes around the outside of each token and between the face and its ring.
Layout: a sheet of 3 equal square cells side by side in one row, centred on a canvas with aspect ratio 21:9, with empty magenta space around them. All three tokens are drawn at the same pixel scale, so the big token is visibly larger than the other two. Nothing touches or crosses its cell border. No grid lines, no numbers, no labels.
Image 1 is a style reference only: match its pixel density, 1-pixel dark outline, two-tone shading and flat palette treatment. Do not copy the owl or any of its objects.
Style: crisp retro pixel art (16-bit era), upscaled with nearest-neighbour so every pixel is a sharp solid square. No anti-aliasing, no blur, no gradients, no soft glow, no semi-transparent pixels, no noisy dithering.
Outline: 1-pixel dark outline in #1A1D2E around every shape, so the tokens stay readable on light cream paper. Simple two-tone shading on the rings only, light from the top left.
Background: one flat uniform colour #FF00FF (pure magenta) filling the whole canvas, no floor, no cast shadow, no scenery. Never use magenta or pink inside the sprites.
No text, no letters, no numbers, no signature.
```

**Proposta B · Segells de lacre**

```
Create a pixel-art sprite sheet of three collectible letter tokens for a top-down survival game.
Each token is a blob of sealing wax seen straight from above: a roughly round shape with a slightly irregular, wavy outer edge where the wax has spread, and inside it a raised stamped ring around a flat round centre. The game will write a letter on top of each centre later, so every centre must be EMPTY: one flat uniform colour, with no letters, no symbols, no highlights, no shine and no texture inside it.
Cell 1 (left), normal token: drawn on a grid of 18 × 18 pixels. Royal-blue wax; flat centre #1F3FBF; outer wax and stamped ring in #3D5FD6 (highlight) and #14297A (shading).
Cell 2 (middle), big token: drawn on a grid of 24 × 24 pixels. Dark-green wax; flat centre #1D7A5C; outer wax and stamped ring in #2E9E78 (highlight) and #12503C (shading). Four small round drops of wax stick out of the outer edge at the top, right, bottom and left.
Cell 3 (right), golden token: drawn on a grid of 18 × 18 pixels. Golden wax; flat centre #FFE14D; outer wax and stamped ring in #F2C230 (main) and #B8860B (shading). Its outer edge is scalloped with eight small rounded bumps, like a little flower.
The three centres are perfect circles, about two thirds of the width of their token.
Layout: a sheet of 3 equal square cells side by side in one row, centred on a canvas with aspect ratio 21:9, with empty magenta space around them. All three tokens are drawn at the same pixel scale, so the big token is visibly larger than the other two. Nothing touches or crosses its cell border. No grid lines, no numbers, no labels.
Image 1 is a style reference only: match its pixel density, 1-pixel dark outline, two-tone shading and flat palette treatment. Do not copy the owl or any of its objects.
Style: crisp retro pixel art (16-bit era), upscaled with nearest-neighbour so every pixel is a sharp solid square. No anti-aliasing, no blur, no gradients, no soft glow, no semi-transparent pixels, no noisy dithering.
Outline: 1-pixel dark outline in #1A1D2E around every shape, so the tokens stay readable on light cream paper. Simple two-tone shading on the outer wax only, light from the top left.
Background: one flat uniform colour #FF00FF (pure magenta) filling the whole canvas, no floor, no cast shadow, no scenery. Never use magenta or pink inside the sprites.
No text, no letters, no numbers, no signature.
```

**Com es veurà al joc:** el joc dibuixarà la fitxa i hi escriurà la lletra a sobre, com ara (blanca sobre el blau i el verd, negra sobre el groc). La daurada grossa serà la daurada ampliada a 24 px.

### 4.4 Tret enemic

**Especificació de l'autor:** «Atac enemic: petita bola de foc vermella i taronja.»

**Decisions de Claude:** bola rodona amb una cua curta de flames, mirant cap a la dreta (el joc la girarà cap on va). Només vermells i taronges. Dos fotogrames en què només es mou la cua. El «!» blanc que porta ara el tret desapareix: la bola de foc ja es reconeix com a perill.

**Com es veurà al joc:** la fan servir els enemics anglicismes i tots els caps. La lluïssor vermella del darrere la continua fent el joc.

```
Create a pixel-art animation sheet of a small fireball projectile for a top-down survival game.
Object: a small fireball flying towards the right: a round, solid ball of fire on the right side, about 12 pixels across, with a short tail of three or four flame tongues trailing behind it to the left. Red and orange only: a bright orange core (#FF8A1F, with a few #FFB04D lightest pixels in the centre of the ball), a red outer layer and red flame tongues (#D8312B), and dark red shading at the edges (#8E1B1B).
Animation, 2 frames side by side (a looping flicker): the ball stays exactly the same size and in the same place in both frames; only the flame tongues of the tail change shape.
Size: each frame is drawn on a grid of 24 pixels wide × 14 pixels tall, centred in its square cell.
Layout: a sheet of 2 columns × 1 row of equal square cells, canvas aspect ratio 2:1. Nothing touches or crosses its cell border. No grid lines, no numbers, no labels.
Motion: the game rotates the fireball to face its flight direction, which is why it must point to the right. No motion lines, no smoke, no sparks.
Image 1 is a style reference only: match its pixel density, 1-pixel dark outline, two-tone shading and flat palette treatment. Do not copy the owl or any of its objects.
Style: crisp retro pixel art (16-bit era), upscaled with nearest-neighbour so every pixel is a sharp solid square. No anti-aliasing, no blur, no gradients, no soft glow, no semi-transparent pixels, no noisy dithering.
Outline: 1-pixel dark outline in #1A1D2E around every shape, so the sprite stays readable on light cream paper. Simple two-tone shading, light from the top left.
Background: one flat uniform colour #FF00FF (pure magenta) filling the whole canvas, no floor, no cast shadow, no scenery. Never use magenta or pink inside the sprite.
No text, no letters, no numbers, no signature.
```

### 4.5 Foguera del Dimoni

**Petició de l'autor (21-12-2026):** un prompt per a les àrees de foc que genera el Dimoni quan ataca. No n'ha descrit el dibuix.

**Decisions de Claude**, pendents de l'aprovació de l'autor: un cercle de terra cremada vist des de dalt, amb esquerdes de lava que surten del centre, com les del cos del Dimoni i com les que fa la seva destral quan pica a terra (fotograma 8 del seu full), i una corona de flames a la vora. Els colors del foc són els del tret enemic (apartat 4.4), perquè l'atac es reconegui com del mateix món. Quatre fotogrames en bucle: el terra i les esquerdes no es mouen; només canvien les flames. Cal pujar **Image 1** (`fabra-fotogrames.png`, estil) i **Image 2** (`dimoni-fotogrames.png`, perquè les esquerdes de lava siguin les mateixes que les del Dimoni).

**Com es veurà al joc:** substitueix el foc de partícules de Kenney (`fx-foc`) i el cercle vermell translúcid; la foguera fa uns 150 px de diàmetre, la mida on fa mal. El cercle vermell discontinu d'avís que surt abans continuaria fent-lo el codi, perquè ha de ser molt clar (si el vols en sprite, es pot fer un prompt a part). L'esvaïment del final també el fa el joc.

```
Create a pixel-art animation sheet of a burning ground area for a top-down survival game. It is the fire trap left on the ground by a demon boss.
Object: a perfectly round patch of scorched, burning ground seen straight from above. The patch is a circle of charred dark earth (#3A2420 main, #24150F darker cracks and patches). From the centre, six or seven jagged cracks of glowing lava branch outwards towards the edge, like the cracks left when a heavy axe strikes the ground: bright orange cores (#FF8A1F, with a few #FFB04D lightest pixels) bordered by red (#D8312B). Around the whole rim of the circle, a crown of eight to ten flame tongues rises upwards (towards the top of the image): bright orange cores (#FF8A1F, #FFB04D), red outer flames (#D8312B) and dark red shading (#8E1B1B). The flames on the lower half of the rim overlap the ground patch; the flames on the upper half rise only a little beyond the circle. A few small glowing embers sit on the dark ground between the cracks.
Animation, 4 frames (a looping flicker): the ground patch, the cracks and the embers are identical and in exactly the same position in every frame; only the flame tongues change shape and height, so that frame 4 leads smoothly back to frame 1.
Size: each frame is drawn on a grid of 96 × 96 pixels. The circle of ground is about 84 pixels across, centred in its cell; the tips of the tallest flames stay at least 4 pixels inside the cell border.
Layout: a sheet of 2 columns × 2 rows of equal square cells (frames 1 and 2 on the top row, frames 3 and 4 on the bottom row), canvas aspect ratio 1:1. Nothing touches or crosses its cell border. No grid lines, no numbers, no labels.
No demon, no axe, no characters, no smoke, no sparks flying outside the circle.
Image 1 is a style reference only: match its pixel density, 1-pixel dark outline, two-tone shading and flat palette treatment. Do not copy the owl or any of its objects.
Image 2 is the demon boss who makes this fire: match the colour and style of the glowing lava cracks on his skin and under his axe in the last frame. Do not draw the demon.
Style: crisp retro pixel art (16-bit era), upscaled with nearest-neighbour so every pixel is a sharp solid square. No anti-aliasing, no blur, no gradients, no soft glow, no semi-transparent pixels, no noisy dithering.
Outline: 1-pixel dark outline in #1A1D2E around the ground patch and around every flame tongue, so the sprite stays readable on light cream paper. Simple two-tone shading.
Background: one flat uniform colour #FF00FF (pure magenta) filling the whole canvas, no floor outside the circle, no cast shadow, no scenery. Never use magenta or pink inside the sprite.
No text, no letters, no numbers, no signature.
```

Si el resultat no surt bé:

| Problema | Què escriure al torn següent |
|---|---|
| El cercle surt aixafat (oval), en perspectiva | `Draw the ground patch as a perfect circle seen straight from above, not an oval.` |
| El terra o les esquerdes canvien d'un fotograma a l'altre | `Keep the ground, the cracks and the embers exactly the same in every cell; only the flames move.` |
| Les flames tapen tot el terra | `Make the flames shorter so most of the dark ground and the lava cracks stay visible.` |
| Ha dibuixat el Dimoni o la destral | `Draw only the burning ground, without the demon and without the axe.` |

### 4.6 Àrea verda de la Bruixa

**Especificació de l'autor (21-12-2026):** «Bruixa: Fa aparèixer àrees de color verd per zones aleatòries al seu voltant (s'han d'esquivar). Generaré un sprite de zona verda, de moment cercle verd per defecte.»

**Decisions de Claude**, pendents de l'aprovació de l'autor: un bassal rodó de beuratge de bruixa, vist des de dalt, que bull: bombolles que s'inflen i esclaten. El verd és el verd llima dels ulls de la bruixa i de les espurnes que deixa l'escombra (fotograma 8 del seu full), amb ombres fosques perquè es vegi verinós i no es confongui amb l'aureola verda dels objectes bons. Quatre fotogrames en bucle: el bassal no es mou; només canvien les bombolles. Cal pujar **Image 1** (`fabra-fotogrames.png`, estil) i **Image 2** (`bruixa-fotogrames.png`, perquè el verd sigui el de la bruixa).

**Com es veurà al joc:** substitueix el cercle verd translúcid; el bassal fa uns 120 px de diàmetre, la mida on fa mal. El cercle verd discontinu d'avís que surt abans continuaria fent-lo el codi, com a la foguera del Dimoni. L'esvaïment del final també el fa el joc.

```
Create a pixel-art animation sheet of a poisonous puddle for a top-down survival game. It is a trap that a witch boss makes appear on the ground.
Object: a round puddle of bubbling green witch's brew seen straight from above, lying flat on the ground. The puddle is a circle with a slightly wavy, irregular edge, like spilled liquid. Toxic lime-green liquid: #5FA827 main, #9BE23A lighter swirls on the surface, #2F6B1E shading near the edge, and a darker rim of #1B3F14 all around the edge, where the brew is thicker. On the surface, five to seven round bubbles of different sizes (#9BE23A with one #E8FFB0 highlight pixel on the upper left of each), and two or three faint curved swirl lines in #9BE23A, as if the liquid were slowly stirred. A few tiny drops of the brew sit just outside the edge.
Animation, 4 frames (a looping boil): the puddle, its edge, the swirl lines and the drops are identical and in exactly the same position in every frame; only the bubbles change: they swell, pop into a small ring and appear again in other places, so that frame 4 leads smoothly back to frame 1.
Size: each frame is drawn on a grid of 80 × 80 pixels. The puddle is about 72 pixels across, centred in its cell; nothing goes closer than 3 pixels to the cell border.
Layout: a sheet of 2 columns × 2 rows of equal square cells (frames 1 and 2 on the top row, frames 3 and 4 on the bottom row), canvas aspect ratio 1:1. Nothing touches or crosses its cell border. No grid lines, no numbers, no labels.
No witch, no broom, no cauldron, no skulls, no characters, no smoke, no vapour clouds.
Image 1 is a style reference only: match its pixel density, 1-pixel dark outline, two-tone shading and flat palette treatment. Do not copy the owl or any of its objects.
Image 2 is the witch boss who makes this puddle: match the lime green of her glowing eyes and of the magic sparks behind her broom in the last frame. Do not draw the witch.
Style: crisp retro pixel art (16-bit era), upscaled with nearest-neighbour so every pixel is a sharp solid square. No anti-aliasing, no blur, no gradients, no soft glow, no semi-transparent pixels, no noisy dithering.
Outline: 1-pixel dark outline in #1A1D2E around the puddle and around every drop, so the sprite stays readable on light cream paper. Simple two-tone shading.
Background: one flat uniform colour #FF00FF (pure magenta) filling the whole canvas, no floor outside the puddle, no cast shadow, no scenery. Never use magenta, pink or purple inside the sprite.
No text, no letters, no numbers, no signature.
```

Si el resultat no surt bé:

| Problema | Què escriure al torn següent |
|---|---|
| El bassal surt aixafat (oval), en perspectiva | `Draw the puddle as a round shape seen straight from above, not an oval.` |
| El bassal canvia d'un fotograma a l'altre | `Keep the puddle, its edge and the drops exactly the same in every cell; only the bubbles change.` |
| Ha dibuixat la bruixa o una olla | `Draw only the puddle on the ground, without the witch and without a cauldron.` |
| El verd és massa alegre, sembla gespa | `Make the green more toxic: darker rim and shading, lime green only on the bubbles and swirls.` |

---

## 5. Objectes del mapa

**Petició de l'autor:** «Genera prompts per als objectes del mapa: Els que ajuden la llengua, Els que la malmeten, El pacte amb el follet, Arma del follet.»

Tots els dissenys d'aquest apartat són **propostes de Claude** a partir del que es veu ara al joc. Si en vols canviar algun, digues-me com el vols i reescriuré el prompt.

### 5.A Objectes que ajuden la llengua (verds)

#### 5.1 Diccionari obert · `dicc`

**Proposta de Claude:** el mateix diccionari vermell de l'arma de Fabra (tapes #C62828), ara obert, amb una cinta daurada de punt de llibre. Les ratlles de les pàgines són només ratlles, sense lletres.

```
Create one pixel-art game sprite: a map pickup for a top-down survival game.
Object: an open hardcover dictionary lying open on the ground, seen from the front at a slight three-quarter top-down angle, both pages up and gently curved from the spine. Deep red cover (#C62828, shading #8E1B1B) visible along the outer edges, cream pages (#F3EBDD, shading #D9CDB8) with a dark crease down the middle, and on each page four rows of short blue lines (#1F3FBF) that suggest printed text (lines only, no readable letters). A thin golden ribbon bookmark (#F2C230, shading #B8860B) hangs out of the bottom of the spine.
Size: drawn on a grid of 42 pixels wide × 30 pixels tall, centred on a 1:1 canvas with an empty margin of at least 15% on every side.
Motion: the game makes it bob gently, so draw it still, with no motion lines and no sparkles.
Image 1 is a style reference only: match its pixel density, 1-pixel dark outline, two-tone shading and flat palette treatment. Do not copy the owl or any of its objects.
Style: crisp retro pixel art (16-bit era), upscaled with nearest-neighbour so every pixel is a sharp solid square. No anti-aliasing, no blur, no gradients, no soft glow, no semi-transparent pixels, no noisy dithering.
Outline: 1-pixel dark outline in #1A1D2E around every shape, so the sprite stays readable on light cream paper. Simple two-tone shading, light from the top left.
Background: one flat uniform colour #FF00FF (pure magenta) filling the whole canvas, no floor, no cast shadow, no scenery. Never use magenta or pink inside the sprite.
No text, no letters, no numbers, no signature.
```

#### 5.2 Ateneu popular · `ateneu`

**Proposta de Claude:** edifici petit d'estil neoclàssic, com els ateneus de les viles: frontó, quatre columnes, porta d'arc i graons. El cercle on cal quedar-se 5 s i la barra de progrés els continua dibuixant el joc.

```
Create one pixel-art game sprite: a map building for a top-down survival game.
Object: a small neoclassical public building, the hall of a town's cultural society (an athenaeum), seen from the front at a slight three-quarter top-down angle. A triangular pediment on top with a plain round window in its centre, a plain frieze band under it, four white columns (#F3EBDD, shading #C9BFAE) across the front, a wooden arched door in the middle (#8B5A2B, shading #5E3A1A), and three wide stone steps at the bottom. Walls in warm pale stone (#E8D9B8, shading #C2AE84), roof edge in terracotta (#B5543A, shading #7F3A28).
Size: drawn on a grid of 44 pixels wide × 36 pixels tall, centred on a 1:1 canvas with an empty margin of at least 15% on every side.
Motion: the game makes it bob gently, so draw it still, with no motion lines.
Image 1 is a style reference only: match its pixel density, 1-pixel dark outline, two-tone shading and flat palette treatment. Do not copy the owl or any of its objects.
Style: crisp retro pixel art (16-bit era), upscaled with nearest-neighbour so every pixel is a sharp solid square. No anti-aliasing, no blur, no gradients, no soft glow, no semi-transparent pixels, no noisy dithering.
Outline: 1-pixel dark outline in #1A1D2E around every shape, so the sprite stays readable on light cream paper. Simple two-tone shading, light from the top left.
Background: one flat uniform colour #FF00FF (pure magenta) filling the whole canvas, no floor, no cast shadow, no scenery, no people. Never use magenta or pink inside the sprite.
No text, no letters, no numbers, no flags, no signature.
```

#### 5.3 Rosa i llibre · `rosa`

**Proposta de Claude:** el regal de Sant Jordi: un llibre blau tancat amb una rosa vermella al damunt, lligada amb una cinta de franges vermelles i grogues.

```
Create one pixel-art game sprite: a map pickup for a top-down survival game.
Object: a closed book lying flat on the ground, seen from the front at a slight three-quarter top-down angle: blue cover (#1F3FBF, shading #14297A) with cream page edges (#F3EBDD) along the side and the front. Lying diagonally across the cover, one red rose with its bloom at the upper right (#C62828 petals, #8E1B1B shading, a few #E04A3F lighter petal edges), a green stem and two leaves (#2E7D32, shading #1B5E20). A thin ribbon with red and yellow stripes (#D8312B and #FFE14D) is tied around the book and holds the rose in place, with a small bow on top.
Size: drawn on a grid of 36 pixels wide × 30 pixels tall, centred on a 1:1 canvas with an empty margin of at least 15% on every side.
Motion: the game makes it bob gently, so draw it still, with no motion lines and no sparkles.
Image 1 is a style reference only: match its pixel density, 1-pixel dark outline, two-tone shading and flat palette treatment. Do not copy the owl or any of its objects.
Style: crisp retro pixel art (16-bit era), upscaled with nearest-neighbour so every pixel is a sharp solid square. No anti-aliasing, no blur, no gradients, no soft glow, no semi-transparent pixels, no noisy dithering.
Outline: 1-pixel dark outline in #1A1D2E around every shape, so the sprite stays readable on light cream paper. Simple two-tone shading, light from the top left.
Background: one flat uniform colour #FF00FF (pure magenta) filling the whole canvas, no floor, no cast shadow, no scenery. Never use magenta or pink inside the sprite.
No text, no letters, no numbers, no signature.
```

#### 5.4 Mestre d'escola · `mestre`

**Proposta de Claude:** pissarra d'escola sobre un cavallet de fusta, amb una vareta repenjada. A la pissarra hi ha escrit amb guix només «l·l» (la ela geminada), com ara.

**Atenció:** és l'únic objecte amb lletres. Comprova bé que el punt volat sigui **a mitja altura** entre les dues eles, no a baix com un punt final.

```
Create one pixel-art game sprite: a map object for a top-down survival game.
Object: a small school blackboard on a wooden easel, seen from the front at a slight three-quarter top-down angle, standing on the ground. Dark green slate (#2F4F3E, shading #22392D) in a light wooden frame (#C89B6A, shading #9C7346), on three wooden easel legs, with a small chalk tray under the board holding one white chalk stick. A thin wooden pointer stick leans against the right leg.
On the board, written large in white chalk (#F3F3EE), exactly three characters, centred: a tall lowercase letter l, a single raised dot at mid-height (the Catalan middle dot ·), and another tall lowercase letter l: "l·l". The dot floats exactly halfway up the letters, not at the bottom. Nothing else is written on the board.
Size: drawn on a grid of 40 × 40 pixels, centred on a 1:1 canvas with an empty margin of at least 15% on every side.
Motion: the game makes it bob gently, so draw it still, with no motion lines.
Image 1 is a style reference only: match its pixel density, 1-pixel dark outline, two-tone shading and flat palette treatment. Do not copy the owl or any of its objects.
Style: crisp retro pixel art (16-bit era), upscaled with nearest-neighbour so every pixel is a sharp solid square. No anti-aliasing, no blur, no gradients, no soft glow, no semi-transparent pixels, no noisy dithering.
Outline: 1-pixel dark outline in #1A1D2E around every shape, so the sprite stays readable on light cream paper. Simple two-tone shading, light from the top left.
Background: one flat uniform colour #FF00FF (pure magenta) filling the whole canvas, no floor, no cast shadow, no scenery, no people. Never use magenta or pink inside the sprite.
No other text, no numbers, no signature.
```

#### 5.5 Rètol per corregir · `retol`

**Proposta de Claude:** rètol d'esmalt blau amb la vora blanca, sobre dos pals. Ha de ser **buit**, perquè el joc hi escriu la paraula mal escrita (en blanc), i **estirable**: la part del mig ha de ser igual d'un cap a l'altre, perquè el joc el pugui allargar segons la paraula. Jo el tallaré en tres trossos (cap esquerre, tros del mig i cap dret).

```
Create one pixel-art game sprite: a blank sign for a top-down survival game.
Object: a wide, horizontal, rectangular enamel sign seen straight from the front, standing on two short dark wooden posts (#4E342E, shading #2E1F1A) placed under its left and right ends. The sign has small rounded corners, a flat blue face (#1F3FBF) and a white border 2 pixels wide (#FFFFFF) just inside the dark outline.
The face must be completely EMPTY, because the game will write a word on it: no letters, no screws, no shine, no scratches, no texture.
The sign must be uniform along its length: apart from the two ends and the posts, every column of pixels in the middle is identical from left to right, so that the game can stretch it horizontally.
Size: the whole sprite is drawn on a grid of 64 pixels wide × 32 pixels tall: the sign panel is 64 × 20 pixels and the posts are 12 pixels long under it. Centred on a canvas with aspect ratio 16:9, with an empty margin around it.
Motion: the game makes it bob gently, so draw it still, with no motion lines.
Image 1 is a style reference only: match its pixel density, 1-pixel dark outline, two-tone shading and flat palette treatment. Do not copy the owl or any of its objects.
Style: crisp retro pixel art (16-bit era), upscaled with nearest-neighbour so every pixel is a sharp solid square. No anti-aliasing, no blur, no gradients, no soft glow, no semi-transparent pixels, no noisy dithering.
Outline: 1-pixel dark outline in #1A1D2E around every shape, so the sprite stays readable on light cream paper. Simple two-tone shading on the posts, light from the top left.
Background: one flat uniform colour #FF00FF (pure magenta) filling the whole canvas, no floor, no cast shadow, no scenery. Never use magenta or pink inside the sprite.
No text, no letters, no numbers, no signature.
```

#### 5.6 Font del Canigó · `font`

**Proposta de Claude:** font de pedra amb la pica rodona plena d'aigua i un pilar al mig rematat per un petit Canigó de pedra amb el cim blanc; dos dolls d'aigua cauen a la pica.

```
Create one pixel-art game sprite: a map object for a top-down survival game.
Object: a small stone mountain fountain seen from the front at a slight three-quarter top-down angle, standing on the ground. A round stone basin (#BDB3A0 light, #8C826E shading) full of clear blue water (#2B8AC2, with #7FC8F0 small ripples). In the centre of the basin rises a short stone pillar topped by a little carved stone mountain peak (grey rock #8C939C, shading #5F6670) whose tip is white (#FFFFFF, shading #C9D6E3). From the pillar, two arcs of water spout to the left and to the right and fall into the basin; the jets are solid pixel arcs of blue and white, not transparent.
Size: drawn on a grid of 40 pixels wide × 36 pixels tall, centred on a 1:1 canvas with an empty margin of at least 15% on every side.
Motion: the game makes it bob gently, so draw it still, with no motion lines and no splashes outside the basin.
Image 1 is a style reference only: match its pixel density, 1-pixel dark outline, two-tone shading and flat palette treatment. Do not copy the owl or any of its objects.
Style: crisp retro pixel art (16-bit era), upscaled with nearest-neighbour so every pixel is a sharp solid square. No anti-aliasing, no blur, no gradients, no soft glow, no semi-transparent pixels, no noisy dithering.
Outline: 1-pixel dark outline in #1A1D2E around every shape, so the sprite stays readable on light cream paper. Simple two-tone shading, light from the top left.
Background: one flat uniform colour #FF00FF (pure magenta) filling the whole canvas, no floor, no cast shadow, no scenery. Never use magenta or pink inside the sprite.
No text, no letters, no numbers, no signature.
```

### 5.B Objectes que malmeten la llengua (morats)

#### 5.7 Traductor automàtic · `traductor`

**Proposta de Claude:** aparell gris de mà amb la pantalla esquerdada; hi surten dues bafarades unides per una fletxa, i la de sota és plena de gargots vermells (la traducció ha sortit malament). Sense lletres ni marques.

```
Create one pixel-art game sprite: a map object for a top-down survival game.
Object: a grey handheld electronic translator device, standing upright, seen from the front at a slight three-quarter top-down angle. Dark grey plastic body with rounded corners (#3A3F52 main, #5A6078 highlight, #262A38 shading) and a light-blue screen (#BFE3F5). On the screen: two small speech bubbles, one at the upper left and one at the lower right, joined by a short curved arrow (#1A1D2E). The upper bubble holds three neat dark lines; the lower bubble is filled with broken, jumbled red scribbles (#D8312B), as if the translation went wrong. A small crack runs across one corner of the screen.
No real letters, no logos, no brand names.
Size: drawn on a grid of 26 pixels wide × 38 pixels tall, centred on a 1:1 canvas with an empty margin of at least 15% on every side.
Motion: the game makes it bob gently, so draw it still, with no motion lines and no glow.
Image 1 is a style reference only: match its pixel density, 1-pixel dark outline, two-tone shading and flat palette treatment. Do not copy the owl or any of its objects.
Style: crisp retro pixel art (16-bit era), upscaled with nearest-neighbour so every pixel is a sharp solid square. No anti-aliasing, no blur, no gradients, no soft glow, no semi-transparent pixels, no noisy dithering.
Outline: 1-pixel dark outline in #1A1D2E around every shape, so the sprite stays readable on light cream paper. Simple two-tone shading, light from the top left.
Background: one flat uniform colour #FF00FF (pure magenta) filling the whole canvas, no floor, no cast shadow, no scenery. Never use magenta or pink inside the sprite.
No text, no numbers, no signature.
```

#### 5.8 Cofre de calcs · `calcs`

**Proposta de Claude:** cofre quadrat de fusta morada fosca amb bandes de ferro, la tapa tort i fulls de paper de calcar que en sobresurten (els «calcs» són còpies). Sense gens d'or, perquè no es confongui amb el cofre bo.

```
Create one pixel-art game sprite: a cursed chest for a top-down survival game.
Object: a closed, box-shaped chest with a FLAT lid (not domed), seen from the front at a slight three-quarter top-down angle, standing on the ground. Dark purple wood (#5B2A6E main, #7A3F8F highlight, #3A1A47 shading) with dull grey iron bands and corner plates (#8D95A3, shading #5F6670) and a dull grey iron padlock on the front. The lid sits slightly crooked, and from under it stick out the edges of several thin sheets of tracing paper (#E8EEF0, shading #B8C2C6) covered with faint grey copied scribbles (#8D95A3). No gold and no yellow anywhere: it must look clearly different from a treasure chest.
Size: drawn on a grid of 36 pixels wide × 28 pixels tall, centred on a 1:1 canvas with an empty margin of at least 15% on every side.
Motion: the game makes it bob gently, so draw it still, with no motion lines and no glow.
Image 1 is a style reference only: match its pixel density, 1-pixel dark outline, two-tone shading and flat palette treatment. Do not copy the owl or any of its objects.
Style: crisp retro pixel art (16-bit era), upscaled with nearest-neighbour so every pixel is a sharp solid square. No anti-aliasing, no blur, no gradients, no soft glow, no semi-transparent pixels, no noisy dithering.
Outline: 1-pixel dark outline in #1A1D2E around every shape, so the sprite stays readable on light cream paper. Simple two-tone shading, light from the top left.
Background: one flat uniform colour #FF00FF (pure magenta) filling the whole canvas, no floor, no cast shadow, no scenery. Never use magenta or pink inside the sprite.
No text, no letters, no numbers, no signature.
```

#### 5.9 Publicitat amb faltes · `publi`

**Proposta de Claude:** cartell publicitari groc i cridaner, amb la vora vermella, clavat amb dues tatxes i sobre dues potes primes de metall. Com el Rètol, ha de ser **buit** (el joc hi escriu la paraula amb la falta, en vermell) i **estirable**. Es distingeix del Rètol pel color, per les tatxes i per les potes de metall.

```
Create one pixel-art game sprite: a blank advertising board for a top-down survival game.
Object: a wide, horizontal, rectangular cheap advertising board seen straight from the front, standing on two thin grey metal legs (#8D95A3, shading #5F6670) placed under its left and right ends. Square corners, a flat bright-yellow face (#FFE14D) and a red border 2 pixels wide (#D8312B) just inside the dark outline. Two small grey pins hold the top left and top right corners.
The face must be completely EMPTY, because the game will write a word on it: no letters, no stains, no shine, no texture.
The board must be uniform along its length: apart from the two ends and the legs, every column of pixels in the middle is identical from left to right, so that the game can stretch it horizontally.
Size: the whole sprite is drawn on a grid of 64 pixels wide × 32 pixels tall: the board is 64 × 20 pixels and the legs are 12 pixels long under it. Centred on a canvas with aspect ratio 16:9, with an empty margin around it.
Motion: the game makes it bob gently, so draw it still, with no motion lines.
Image 1 is a style reference only: match its pixel density, 1-pixel dark outline, two-tone shading and flat palette treatment. Do not copy the owl or any of its objects.
Style: crisp retro pixel art (16-bit era), upscaled with nearest-neighbour so every pixel is a sharp solid square. No anti-aliasing, no blur, no gradients, no soft glow, no semi-transparent pixels, no noisy dithering.
Outline: 1-pixel dark outline in #1A1D2E around every shape, so the sprite stays readable on light cream paper. Simple two-tone shading on the legs and pins, light from the top left.
Background: one flat uniform colour #FF00FF (pure magenta) filling the whole canvas, no floor, no cast shadow, no scenery. Never use magenta or pink inside the sprite.
No text, no letters, no numbers, no logos, no signature.
```

#### 5.10 Altaveu d'anglicismes · `altaveu`

**Proposta de Claude:** altaveu antic de botzina sobre un pal, que treu tres ones de so morades. Sense banderes ni lletres.

```
Create one pixel-art game sprite: a map object for a top-down survival game.
Object: an old-fashioned horn loudspeaker (a public-address horn) mounted on a short pole on a small round base, seen from the front at a slight three-quarter top-down angle, standing on the ground, with its wide bell opening facing to the right. Steel-blue metal (#0F6A8F main, #3C8DB0 highlight, #0A4A64 shading), dark inside the bell (#1A1D2E). Coming out of the bell, three curved sound-wave arcs, each one bigger than the last, in dark purple (#5B2A6E, with a #7A3F8F highlight), drawn as solid pixel arcs.
Size: drawn on a grid of 40 pixels wide × 36 pixels tall, centred on a 1:1 canvas with an empty margin of at least 15% on every side.
Motion: the game makes it bob gently, so draw it still, with no motion lines.
Image 1 is a style reference only: match its pixel density, 1-pixel dark outline, two-tone shading and flat palette treatment. Do not copy the owl or any of its objects.
Style: crisp retro pixel art (16-bit era), upscaled with nearest-neighbour so every pixel is a sharp solid square. No anti-aliasing, no blur, no gradients, no soft glow, no semi-transparent pixels, no noisy dithering.
Outline: 1-pixel dark outline in #1A1D2E around every shape, so the sprite stays readable on light cream paper. Simple two-tone shading, light from the top left.
Background: one flat uniform colour #FF00FF (pure magenta) filling the whole canvas, no floor, no cast shadow, no scenery. Never use magenta or pink inside the sprite.
No text, no letters, no numbers, no flags, no signature.
```

#### 5.11 Pacte del barbarisme · `pacte`

**Proposta de Claude:** contracte de pergamí antic, enrotllat a dalt i a baix, amb ratlles de tinta morada, un cantó socarrimat i un gran segell de lacre vermell amb una cinta morada.

```
Create one pixel-art game sprite: a map object for a top-down survival game.
Object: an old parchment contract standing upright, seen from the front, rolled at the top and at the bottom (#EFE3C4 parchment, #CDBE98 shading, #B8A77E rolled ends). On it, five rows of short dark-purple ink lines (#5B2A6E) that suggest handwriting (lines only, no readable letters). The lower left corner is scorched (#6B4A2B, with a dark #3B2A20 edge). At the lower right, a big round red wax seal (#B3261E, shading #7A1712, highlight #D8463B) with a short dark-purple ribbon (#5B2A6E) hanging from it.
Size: drawn on a grid of 32 × 32 pixels, centred on a 1:1 canvas with an empty margin of at least 15% on every side.
Motion: the game makes it bob gently, so draw it still, with no motion lines and no glow.
Image 1 is a style reference only: match its pixel density, 1-pixel dark outline, two-tone shading and flat palette treatment. Do not copy the owl or any of its objects.
Style: crisp retro pixel art (16-bit era), upscaled with nearest-neighbour so every pixel is a sharp solid square. No anti-aliasing, no blur, no gradients, no soft glow, no semi-transparent pixels, no noisy dithering.
Outline: 1-pixel dark outline in #1A1D2E around every shape, so the sprite stays readable on light cream paper. Simple two-tone shading, light from the top left.
Background: one flat uniform colour #FF00FF (pure magenta) filling the whole canvas, no floor, no cast shadow, no scenery. Never use magenta or pink inside the sprite.
No text, no letters, no numbers, no signature.
```

### 5.C Pacte amb el Follet (5.12) · `follet`

**Proposta de Claude:** el mateix Follet del cap (barret de retalls vermell, groc, verd i blau, orelles punxegudes, barba rogenca, armilla marró, calces verdes apedaçades, sabates de punta i flabiol), però **petit, assegut** en una soca i amb cara de pillet, que allarga la mà oberta per cobrar. Al costat, tres llibres petits apilats: els toms que demana. Que segui i no camini el distingeix del cap, i l'aureola daurada que hi posa el joc també.

Cal pujar **Image 1** (`fabra-fotogrames.png`, estil) i **Image 2** (`follet-fotogrames.png`, personatge).

```
Create one pixel-art game sprite: a friendly map character for a top-down survival game.
Character: the same goblin as in Image 2. Copy his design exactly: tall, pointed patchwork cap made of red, yellow, green and blue squares; pointed ears; reddish-brown hair and short beard; brown vest; patched green trousers; curled brown pointed shoes; a small wooden flute.
Pose: he is small and sitting on a low tree stump (#8B5A2B bark, #B07A45 top rings), seen from the front at a slight three-quarter top-down angle. He smiles slyly and holds his open right hand out towards the viewer, palm up, as if asking for payment; his left hand rests on his knee holding the flute. On the stump next to him stands a small stack of three closed books of different colours (red #C62828, blue #1F3FBF, green #2E7D32).
Size: the whole sprite, stump included, is drawn on a grid of 36 pixels wide × 46 pixels tall, centred on a 1:1 canvas with an empty margin of at least 15% on every side. Draw it with the pixel density of Image 1, not with the finer detail of Image 2.
Motion: the game makes it bob gently and adds its own sparkles, so draw it still, with no motion lines, no music notes and no sparkles.
Image 1 is a style reference only: match its pixel density, 1-pixel dark outline, two-tone shading and flat palette treatment. Do not copy the owl or any of its objects. Image 2 is the character reference only: copy the goblin's design, not his pose, size or the magenta background.
Style: crisp retro pixel art (16-bit era), upscaled with nearest-neighbour so every pixel is a sharp solid square. No anti-aliasing, no blur, no gradients, no soft glow, no semi-transparent pixels, no noisy dithering.
Outline: 1-pixel dark outline in #1A1D2E around every shape, so the sprite stays readable on light cream paper. Simple two-tone shading, light from the top left.
Background: one flat uniform colour #FF00FF (pure magenta) filling the whole canvas, no floor, no cast shadow, no scenery. Never use magenta or pink inside the sprite.
No text, no letters, no numbers, no signature.
```

### 5.D Arma del Follet (5.13) · `armanova`

**Proposta de Claude:** l'arma que deixa el Follet ja té dibuix (els sprites de les 12 armes). Per això no cal dibuixar-ne cap de nova: només una **base** on el joc posarà, surant a sobre, el sprite de l'arma que toqui. La base és una soca baixa coberta amb un drap de retalls dels colors del barret del Follet, perquè es vegi que és un regal seu.

```
Create one pixel-art game sprite: a small pedestal for a top-down survival game.
Object: a low, wide tree stump seen from the front at a slight three-quarter top-down angle (#8B5A2B bark, #5E3A1A shading, #B07A45 top with darker growth rings #8B5A2B). Draped over its flat top, a square of patchwork cloth made of red, yellow, green and blue patches (#C62828, #F2C230, #2E7D32, #1F3FBF), its corners hanging down over the sides of the stump. A few tiny golden sparkle pixels (#FFE14D) float around it.
Nothing stands on top of the cloth: the game will draw a floating weapon above it.
Size: drawn on a grid of 40 pixels wide × 24 pixels tall, centred on a 1:1 canvas with an empty margin of at least 15% on every side.
Motion: the game adds its own glow, so draw it still, with no motion lines and no glow.
Image 1 is a style reference only: match its pixel density, 1-pixel dark outline, two-tone shading and flat palette treatment. Do not copy the owl or any of its objects.
Style: crisp retro pixel art (16-bit era), upscaled with nearest-neighbour so every pixel is a sharp solid square. No anti-aliasing, no blur, no gradients, no soft glow, no semi-transparent pixels, no noisy dithering.
Outline: 1-pixel dark outline in #1A1D2E around every shape, so the sprite stays readable on light cream paper. Simple two-tone shading, light from the top left.
Background: one flat uniform colour #FF00FF (pure magenta) filling the whole canvas, no floor, no cast shadow, no scenery. Never use magenta or pink inside the sprite.
No text, no letters, no numbers, no signature.
```

**Alternativa:** si prefereixes que l'Arma del Follet sigui només el sprite de l'arma amb la lluïssor daurada, no cal generar res: ho puc fer jo amb els sprites que ja hi ha.

---

## 6. Títol del joc

**Especificació de l'autor:** «Títol del joc. M'agrada la idea actual de Lletra(en un color)+Bonk (en un altre color) i subratllat com una errada, però vull veure altres propostes.»

Ara, al menú, el títol és text: «Lletra» en blau tinta (#1F3FBF) i «bonk» en vermell (#D8312B) amb un subratllat ondulat vermell, com el dels correctors ortogràfics.

**Propostes:**

| # | Nom | Idea | Autoria |
|---|---|---|---|
| 1 | Subratllat d'errada | La idea actual, passada a pixel art | Idea de l'autor |
| 2 | Tipus mòbils | Cada lletra en un bloc de fusta d'impremta; el bloc de la «o» fa un bot | Suggeriment de Claude |
| 3 | Cop de diccionari | «bonk» esclata dins una estrella de còmic picada pel diccionari vermell de la Ç | Suggeriment de Claude |
| 4 | Caplletra i rúbrica | La primera L és una caplletra il·luminada de còdex; «bonk» va en vermell, com les rúbriques medievals | Suggeriment de Claude |
| 5 | Correcció de mestre | «Lletra» escrit en blau i «bonk» afegit a sobre en vermell amb el signe d'inserció (‸) dels correctors | Suggeriment de Claude |

**Coses a tenir en compte:**

- **L'ortografia és el que més falla** en aquestes eines. Comprova lletra per lletra que hi digui L-L-E-T-R-A-B-O-N-K. Si hi ha cap error, fes servir la frase de l'apartat 7.
- **Llegibilitat:** el joc vol ser bo per a les persones amb dislèxia. Les propostes 1, 2 i 5 són les més fàcils de llegir; la 4 (la caplletra) és la menys llegible.
- El títol en text continuarà dins el codi (amagat), perquè els lectors de pantalla el puguin llegir. El «2» petit que ara acompanya el títol el pot continuar posant el joc.

#### Proposta 1 · Subratllat d'errada

```
Create a pixel-art game title logo.
Text: the logo reads exactly "Lletrabonk", as one single word of 10 letters: a capital L followed by the lowercase letters l, e, t, r, a, b, o, n, k. Spell it exactly like this, letter by letter. No other words, letters or numbers.
Lettering: chunky, rounded, friendly pixel letters with a slight handwritten feel, as if written with a fountain pen; very clear and easy to read. The capital L is 32 pixels tall. The first six letters "Lletra" are royal blue ink (#1F3FBF main, #4A68E0 highlight, #14297A shading). The last four letters "bonk" are red ink (#D8312B main, #F0605A highlight, #9E1E19 shading). Directly under "bonk", and only under "bonk", runs a red wavy zigzag underline 2 pixels thick (#D8312B), exactly like the underline a spell-checker puts under a misspelt word. Every letter has a 1-pixel dark outline (#1A1D2E) and a solid dark drop shadow (#1A1D2E) offset 2 pixels down and to the right.
Size: the whole logo is drawn on a pixel grid of about 200 pixels wide × 48 pixels tall, centred on a canvas with aspect ratio 21:9, with an empty margin of at least 10% on every side.
Image 1 is a style reference only: match its pixel density, 1-pixel dark outline, two-tone shading and flat palette treatment. Do not copy the owl or any of its objects.
Style: crisp retro pixel art (16-bit era), upscaled with nearest-neighbour so every pixel is a sharp solid square. No anti-aliasing, no blur, no gradients, no soft glow, no semi-transparent pixels, no noisy dithering.
Background: one flat uniform colour #FF00FF (pure magenta) filling the whole canvas, no scenery. Never use magenta or pink inside the logo.
No characters, no icons, no signature.
```

#### Proposta 2 · Tipus mòbils

```
Create a pixel-art game title logo.
Text: the logo reads exactly "LLETRABONK", as one single word of 10 capital letters: L, L, E, T, R, A, B, O, N, K. Spell it exactly like this, letter by letter. No other words, letters or numbers.
Design: each letter is printed on its own small square block of movable type, like the wooden letterpress blocks of an old printing shop, seen from the front. The ten blocks stand side by side in one row, slightly uneven, a few of them tilted a little, as if they had just been set by hand. All letters read normally from left to right (not mirrored). The blocks are light wood (#D9B382 main, #F0D3A6 highlight, #A47447 shading and grain lines). The letters of the first six blocks "LLETRA" are deep blue ink (#1F3FBF, shading #14297A); the letters of the last four blocks "BONK" are red ink (#D8312B, shading #9E1E19). The "O" block is jumping a few pixels higher than the others, with two short dark impact marks under it, as if it had just been hit.
Size: each block is about 22 × 22 pixels, with letters about 16 pixels tall; the whole logo fits a pixel grid of about 240 pixels wide × 48 pixels tall, centred on a canvas with aspect ratio 21:9, with an empty margin of at least 10% on every side.
Image 1 is a style reference only: match its pixel density, 1-pixel dark outline, two-tone shading and flat palette treatment. Do not copy the owl or any of its objects.
Style: crisp retro pixel art (16-bit era), upscaled with nearest-neighbour so every pixel is a sharp solid square. No anti-aliasing, no blur, no gradients, no soft glow, no semi-transparent pixels, no noisy dithering.
Outline: 1-pixel dark outline in #1A1D2E around every block and every letter. Simple two-tone shading, light from the top left.
Background: one flat uniform colour #FF00FF (pure magenta) filling the whole canvas, no scenery. Never use magenta or pink inside the logo.
No characters, no signature.
```

#### Proposta 3 · Cop de diccionari

```
Create a pixel-art game title logo.
Text: the logo reads exactly "Lletrabonk", as one single word of 10 letters: a capital L followed by the lowercase letters l, e, t, r, a, b, o, n, k. Spell it exactly like this, letter by letter. No other words, letters or numbers.
Design: the first six letters "Lletra" are chunky, rounded pixel letters in royal blue (#1F3FBF main, #4A68E0 highlight, #14297A shading), sitting straight on the baseline; the capital L is 32 pixels tall. The last four letters "bonk" continue the same word without a gap, a little bigger, red (#D8312B main, #F0605A highlight, #9E1E19 shading), slightly tilted and bouncing, set inside a yellow comic-book impact star (#FFE14D, shading #F2C230) with sharp spikes and a dark outline, as if the word had just been hit. From the upper left, a small closed red hardcover book (#C62828, shading #8E1B1B) with a golden Ç on its cover (#F2C230) is striking the star. The word must remain perfectly readable as one word: the star sits behind "bonk" and does not cover any letter.
Size: the whole logo fits a pixel grid of about 220 pixels wide × 64 pixels tall, centred on a canvas with aspect ratio 21:9, with an empty margin of at least 10% on every side.
Image 1 is a style reference only: match its pixel density, 1-pixel dark outline, two-tone shading and flat palette treatment. Do not copy the owl or any of its objects.
Style: crisp retro pixel art (16-bit era), upscaled with nearest-neighbour so every pixel is a sharp solid square. No anti-aliasing, no blur, no gradients, no soft glow, no semi-transparent pixels, no noisy dithering.
Outline: 1-pixel dark outline in #1A1D2E around every letter and shape. Simple two-tone shading, light from the top left.
Background: one flat uniform colour #FF00FF (pure magenta) filling the whole canvas, no scenery. Never use magenta or pink inside the logo.
No characters, no other symbols, no signature.
```

#### Proposta 4 · Caplletra i rúbrica

```
Create a pixel-art game title logo.
Text: the logo reads exactly "Lletrabonk", as one single word of 10 letters: a capital L followed by the lowercase letters l, e, t, r, a, b, o, n, k. Spell it exactly like this, letter by letter. No other words, letters or numbers.
Design: the first letter, the capital L, is a large illuminated initial from a medieval manuscript: a gold letter L (#F2C230 main, #FFF3B0 highlight, #B8860B shading) on a square deep-blue panel (#1F3FBF, shading #14297A) decorated with a few small red and white vine curls (#D8312B, #FFFFFF); the panel is about 40 × 40 pixels. The next five letters "letra" follow on the same baseline in a clear, rounded book hand in dark ink (#1A1D2E with #3D4A73 shading), about 20 pixels tall for the tall letters. The last four letters "bonk" continue the same word without a gap, in the same hand but in red ink (#D8312B, shading #9E1E19), like the red rubrics of medieval manuscripts. All letters after the initial must be very clear and easy to read.
Size: the whole logo fits a pixel grid of about 200 pixels wide × 48 pixels tall, centred on a canvas with aspect ratio 21:9, with an empty margin of at least 10% on every side.
Image 1 is a style reference only: match its pixel density, 1-pixel dark outline, two-tone shading and flat palette treatment. Do not copy the owl or any of its objects.
Style: crisp retro pixel art (16-bit era), upscaled with nearest-neighbour so every pixel is a sharp solid square. No anti-aliasing, no blur, no gradients, no soft glow, no semi-transparent pixels, no noisy dithering.
Outline: 1-pixel dark outline in #1A1D2E around the initial panel and the red letters. Simple two-tone shading, light from the top left.
Background: one flat uniform colour #FF00FF (pure magenta) filling the whole canvas, no parchment, no scenery. Never use magenta or pink inside the logo.
No characters, no signature.
```

#### Proposta 5 · Correcció de mestre

```
Create a pixel-art game title logo.
Text: the logo shows exactly two pieces of text that together read "Lletrabonk": the word "Lletra" (a capital L followed by the lowercase letters l, e, t, r, a) and the word "bonk" (the lowercase letters b, o, n, k). Spell them exactly like this, letter by letter. No other words, letters or numbers.
Design: "Lletra" is written large on a baseline in royal-blue fountain-pen ink (#1F3FBF main, #4A68E0 highlight, #14297A shading), in chunky, rounded, handwritten-style pixel letters; the capital L is 32 pixels tall. Right after the final "a", on the baseline, there is a red insertion caret ‸ (an upside-down V, #D8312B), the proofreading mark a teacher uses to add a missing word. Just above and to the right of the caret, "bonk" is written in red pencil (#D8312B main, #9E1E19 shading), slightly smaller and slightly tilted, as if added by the teacher's correction. A thin red line links the tip of the caret to the beginning of "bonk".
Size: the whole logo fits a pixel grid of about 220 pixels wide × 64 pixels tall, centred on a canvas with aspect ratio 21:9, with an empty margin of at least 10% on every side.
Image 1 is a style reference only: match its pixel density, 1-pixel dark outline, two-tone shading and flat palette treatment. Do not copy the owl or any of its objects.
Style: crisp retro pixel art (16-bit era), upscaled with nearest-neighbour so every pixel is a sharp solid square. No anti-aliasing, no blur, no gradients, no soft glow, no semi-transparent pixels, no noisy dithering.
Outline: 1-pixel dark outline in #1A1D2E around every letter and mark.
Background: one flat uniform colour #FF00FF (pure magenta) filling the whole canvas, no paper, no scenery. Never use magenta or pink inside the logo.
No characters, no icons, no signature.
```

---

## 7. Si el resultat no surt bé

| Problema | Què escriure al torn següent |
|---|---|
| Píxels borrosos o amb vores suaus | `Redraw with hard-edged square pixels only, no anti-aliasing, no smoothing.` |
| Massa detall, sembla una il·lustració | `Simplify: fewer pixels, bigger shapes, as if drawn on the pixel grid given above.` |
| Hi ha resplendor o ombres transparents | `Remove the glow and any semi-transparent pixels. Solid pixels only.` |
| El fons no és pla | `Replace the background with one flat #FF00FF colour.` |
| Les fitxes o els cartells tenen lletres o brillantors al centre | `Make the face completely empty: one flat colour, no letters, no shine, no texture.` |
| La fitxa grossa no és més grossa | `Draw the green token clearly bigger than the other two, at the same pixel scale.` |
| El Rètol o la Publicitat tenen detalls al mig | `Keep the middle of the panel identical from left to right, so it can be stretched.` |
| El remolí del portal surt de l'arc | `Keep the vortex strictly inside the arch opening.` |
| Els fotogrames del portal no coincideixen | `Keep the stone gateway exactly the same in every cell; only the vortex turns.` |
| El cofre de calcs sembla un cofre del tresor | `Remove all gold and yellow; flat lid, dark purple wood and grey iron only.` |
| El punt de «l·l» és a baix | `Move the dot up so it floats exactly halfway up the two letters l.` |
| El Follet no s'assembla al cap | `Copy the goblin's cap, beard, clothes and flute exactly from Image 2.` |
| El títol té una lletra malament | `The text must read exactly Lletrabonk: L, l, e, t, r, a, b, o, n, k. Fix the spelling and change nothing else.` |
| Apareixen lletres que no hi han de ser | `Remove all text, letters and numbers except the ones I asked for.` |

---

## 8. Noms de fitxers

Desa a `assets/originals/` les imatges tal com surten de Nano Banana 3:

| Element | Fitxer |
|---|---|
| Portal | `mapa-portal.png` |
| Disc del remolí del portal | `mapa-remoli.png` |
| Cofre | `mapa-cofre.png` |
| Lletres d'experiència | `mapa-lletres.png` |
| Tret enemic | `mapa-foc.png` |
| Foguera del Dimoni | `mapa-foguera.png` |
| Àrea verda de la Bruixa | `mapa-bassal.png` |
| Objectes del mapa | `obj-dicc.png`, `obj-ateneu.png`, `obj-rosa.png`, `obj-mestre.png`, `obj-retol.png`, `obj-font.png`, `obj-traductor.png`, `obj-calcs.png`, `obj-publi.png`, `obj-altaveu.png`, `obj-pacte.png`, `obj-follet.png`, `obj-armanova.png` |
| Títol | `titol-1.png` … `titol-5.png` (el número de la proposta) |

La versió del joc (retallada i reduïda) la preparo jo, a `assets/mapa/`.

---

## 9. Com es farà servir al joc

Decisions de programació de Claude, pendents de revisió de l'autor:

- L'aureola de color, el nom de l'objecte, la descripció quan t'hi acostes, el cercle de l'Ateneu i el rètol del portal els continua dibuixant el joc.
- Les paraules del Rètol i de la Publicitat i les lletres de les fitxes les continua escrivint el joc, amb la tipografia Atkinson Hyperlegible Next.
- Si una imatge no carrega, el joc continuarà dibuixant la forma actual.

**Fet (21-12-2026):** el portal (arc buit i disc del remolí que gira darrere) i els 13 objectes del mapa ja són al joc (`assets/mapa/portal.png`, `remoli.png` i `obj-<clau>.png`). Les mides i el funcionament són a `docs/disseny.md` (21-12-2026).

**Fet (21-12-2026, vespre):** l'autor ha triat, de moment, la proposta 3 del títol («Cop de diccionari»). És al menú i a la benvinguda (`assets/titol/titol.png`).

**Fet (20-12-2026):** el cofre, el tret enemic i les lletres d'experiència ja són al joc (`assets/mapa/cofre.png`, `foc.png` i `lletres.png`; a les lletres, la proposta A, tecles de màquina d'escriure).

- **Cofre:** 38 px d'amplada; continua gronxant-se.
- **Tret enemic:** la bola fa el diàmetre del cercle on fa mal (més 2 px), gira cap on va i canvia de fotograma 10 vegades per segon. El «!» blanc desapareix. La lluïssor vermella del darrere continua.
- **Lletres:** la normal i la daurada passen de 18 a 20 px, i la grossa de 24 a 26 px, perquè els accents i la cedilla no toquin l'anella. La lletra la continua escrivint el joc, amb la mateixa mida que abans (12 px; 14 px a la grossa). La distància a la qual es recullen no canvia.
