# Prompts per als caps dels prejudicis · Nano Banana 3

Caps de la sala del prejudici. Cada prejudici nou s'hi afegeix com un apartat més.

## 1. L'aranya · «La utilitat» · `aranya`

**Idea de l'autor (25-12-2026):** representar el prejudici «Hi ha llengües més útils que d'altres» amb una aranya «temible, perillosa i violenta». L'autor va donar a Claude «100% de llibertat absoluta» per proposar el prompt.

**Disseny proposat per Claude**, acceptat per l'autor (25-12-2026):

- Una aranya enorme, negra i peluda, amb plaques de llautó a l'esquena i a les potes, com una màquina que només sap comptar.
- A l'abdomen, una **moneda d'or esquerdada** que crema per dins: mesura les llengües com si fossin diners. L'esquerda és del mateix foc que l'anell de «No ets útil».
- Del cos li pengen **llibres embolicats en seda**: les llengües que ha declarat inútils.
- Vuit ulls vermells encesos, ullals d'ivori llargs i les dues potes del davant acabades en dalla.

L'estil és el dels altres caps (pixel art detallat, contorn fosc, fons magenta). Per això s'hi adjunten els fulls del Dimoni i de la Mòpia.

### Passos

1. Obre una conversa nova a Gemini amb Nano Banana 3.
2. Puja-hi `assets/originals/dimoni-fotogrames.png` (Image 1) i `assets/originals/mopia-fotogrames.png` (Image 2). Enganxa el prompt 1.1 i repeteix-lo fins que l'aranya t'agradi.
3. A la mateixa conversa, enganxa el prompt 1.2. Si has obert una conversa nova, puja-hi l'aranya triada com a Image 1 i `dimoni-fotogrames.png` com a Image 2.
4. Desa el full com a `assets/originals/aranya-fotogrames.png`. El fitxer ha de ser el que dona Gemini, sense retocs ni captures de pantalla.
5. Opcional: el retrat (prompt 1.3), per a l'enciclopèdia de criatures, com a `assets/originals/aranya-retrat.png`.

### 1.1 Disseny de l'aranya

```
Create one pixel-art boss character for a 2D game.
Image 1 and Image 2 are style references only: match their pixel density, level of detail, dark outline, muscular shading and menacing mood exactly, so that this creature looks like it belongs to the same set of bosses. Do not copy their characters or objects.
Character: a gigantic, terrifying, violent spider, the queen of a dark lair. Heavy, powerful, low predatory body covered in coarse black-brown bristles (#1E1719 main, #3A2C35 lighter fur). Exactly eight long, thick, jointed legs with dull brass armour bands at the joints (#C98A00, shadows #7A5200). The two front legs are longer and end in curved, blade-like scythe claws. Eight glowing blood-red eyes of different sizes (#FF2A1C) clustered on the head, the two front ones much bigger, glaring with rage. Two huge curved ivory fangs (#EFE3C4), wide open, dripping pale venom.
Abdomen: large, round and raised, with one big round gold coin embedded in its back like an armour plate (#C98A00, light #F2C14E). The coin is plain, with no writing, and is split by a jagged crack that glows from inside like molten lava (#FF8A1F with a red #D8312B edge).
Trophies: two or three small closed books wrapped tightly in white silk hang from threads under the abdomen, like captured prey. Their covers are plain.
Pose: standing on its eight legs, body facing right in three-quarter side view, front legs half raised, crouched and ready to pounce.
Composition: one creature, centred, the whole body and all eight legs visible, wider than tall, small empty margin on every side. Aspect ratio 1:1.
Style: detailed retro pixel art (16-bit era), crisp square pixels, 1-pixel dark outline in #1A1D2E around the whole silhouette, light from the top left. No blur, no soft glow, no semi-transparent pixels. The silhouette must read clearly when the creature is shown only 130 pixels tall: thick legs, clear gaps between them, bright eyes and a bright coin against the dark body.
Background: one flat uniform colour #FF00FF (pure magenta) filling the whole canvas, also between the legs. No floor, no cast shadow, no web in the background, no scenery. Never use magenta, pink or purple inside the creature.
No text, no letters, no numbers, no symbols on the coin or the books, no signature.
```

### 1.2 Full de fotogrames

```
Image 1 is the exact creature design (the spider you have just drawn): keep the same proportions, colours, eyes, coin, silk-wrapped books, brass bands, outline thickness and pixel size in every frame. Do not redesign it. The sheet layout must be like the demon sheet: 8 poses on flat magenta.
Create a pixel-art sprite sheet of this spider as a grid of 4 columns × 2 rows of equal square cells. Canvas aspect ratio 2:1.
Row 1, left to right, a scuttling walk cycle facing right: (1) legs 1, 3, 5 and 7 forward and the others back, (2) passing pose with the legs gathered and the body slightly higher, (3) legs 2, 4, 6 and 8 forward and the others back, (4) passing pose with the legs gathered and the body slightly higher.
Row 2, left to right: (5) idle, crouched, front legs half raised, fangs closed, (6) idle breathing, body slightly lower, fangs slightly open, (7) hurt: the whole body recoils backwards to the left, front legs folded over the face, eyes shut tight, (8) special attack: rears up on its back legs, both scythe front legs raised high and wide, fangs fully open in a violent scream, the crack in the coin blazing bright orange, and a few taut strands of white silk stretched between the two front claws.
In every frame the spider faces right in three-quarter side view and has exactly eight legs.
Same creature size, same scale and the same ground line in every cell. The whole spider, including every leg tip, claw and silk strand, stays well inside its own cell, with an empty magenta margin of at least 8% of the cell on each side. Nothing touches or crosses a cell border. No grid lines, no numbers, no labels.
Style: detailed retro pixel art (16-bit era), crisp square pixels, 1-pixel #1A1D2E dark outline, light from the top left. No blur, no soft glow, no semi-transparent pixels, no motion lines.
Background: one flat uniform #FF00FF magenta behind all cells, also between the legs. No floor, no cast shadow, no webs behind the creature. Never use magenta, pink or purple inside the creature.
No text, no letters, no numbers, no signature.
```

### 1.3 Retrat (opcional, per a l'enciclopèdia)

Puja-hi `assets/originals/dimoni-retrat.png` com a Image 1 i l'aranya triada com a Image 2.

```
Image 1 is a style reference only: copy its medium, line work, colouring, paper, lighting, framing and level of detail. Do not copy the character.
Image 2 is the exact creature design: keep its black-brown bristles, eight glowing red eyes, huge ivory fangs, brass leg bands, cracked glowing gold coin on the abdomen and silk-wrapped books.
Create a portrait of this gigantic spider boss, seen from the front in a slight three-quarter view, leaning towards the viewer. The head, the open fangs and the two raised scythe front legs fill the upper half; the cracked coin glows behind the head. One silk-wrapped book hangs from a front claw. Terrifying, intelligent and cruel.
Vertical format, aspect ratio 3:4, same scale and margins as Image 1.
No text, no letters, no numbers, no symbols on the coin or the book, no signature.
```

### Si el resultat no surt bé

| Problema | Què escriure al torn següent |
|---|---|
| No té vuit potes | `The spider must have exactly eight legs: four on each side of the body. Redraw it with all eight clearly visible.` |
| Fa gràcia o sembla de dibuixos animats | `Make it far more threatening: lower and heavier body, longer fangs, angrier eyes, sharper claws. No cute features.` |
| Surt vista des de dalt | `Draw it from the side in three-quarter view, facing right, like the demon in the reference, not from above.` |
| Les potes toquen la vora o la cel·la del costat | `Make the spider 20% smaller in every cell so all legs stay inside with an empty magenta margin.` |
| Els fotogrames tenen mides diferents | `Make the spider exactly the same size and on the same ground line in all 8 cells.` |
| Hi ha magenta tenyit entre les potes o ombres a terra | `Replace everything that is not the spider with one flat #FF00FF colour, also between the legs. No shadow.` |
| La moneda o els llibres porten lletres | `Remove all text, numbers and symbols from the coin and the books.` |

**Estat (25-12-2026):** l'autor ha generat el full i el retrat. El full ja és al joc (`assets/caps/aranya.webp`); el retrat es reserva per a l'enciclopèdia de criatures. Si el sprite no carrega, el joc dibuixa una aranya amb codi.

## 2. Els atacs de l'aranya

**Petició de l'autor (25-12-2026):** «Hauria de crear assets pels atacs de l'aranya. Genera prompts.» Els dibuixos següents són **proposta de Claude**.

**Estat (25-12-2026):** l'autor ha generat les sis peces i ja són al joc (`assets/mapa/aranya-*.webp`).

| # | Peça | Atac | Mida al joc | Nom del fitxer a `assets/originals/` |
|---|---|---|---|---|
| 2.1 | Flama | No ets útil | 34 px d'amplada, repetida tot al voltant | `aranya-flama.png` |
| 2.2 | Teranyina | Teranyina lingüística | Cercle de 184 px | `aranya-tela.png` |
| 2.3 | Bolla de teranyina | Atac normal | 22 px, més la cua | `aranya-bolla.png` |
| 2.4 | Fil | Fil d'aranya | 14 px de gruix, tan llarg com calgui | `aranya-fil.png` |
| 2.5 | Lligams | Fil d'aranya (jugador lligat) | 48 px d'amplada | `aranya-lligams.png` |
| 2.6 | Capoll | L'aranya es protegeix | 190 px d'amplada | `aranya-capoll.png` |

**Ordre recomanat:** 2.2, 2.3 i 2.1, que són els que més es veuen; després, el fil i els lligams; el capoll, al final.

**Passos, iguals per a tots:** conversa nova a Gemini amb Nano Banana 3; puja-hi `assets/originals/mapa-foguera.png` (**Image 1**, estil) i `assets/originals/aranya-fotogrames.png` (**Image 2**, colors); enganxa el prompt; desa la imatge tal com surt, amb el nom de la taula.

Els avisos (l'anell vermell i els cercles discontinus) els continuarà dibuixant el joc, perquè han de ser molt clars i coincidir exactament amb la zona de mal.

La seda es demana **gruixuda, blanca i amb contorn fosc**: els fils prims es perden en treure el fons magenta i no es veurien sobre els terres clars.

### 2.1 Flama de «No ets útil»

L'anell s'encongeix fins a tancar-se. Per això no es dibuixa l'anell sencer, sinó una sola flama que el joc repeteix en cercle.

```
Create a pixel-art animation sheet of one single flame for a top-down survival game. The game repeats this flame many times side by side to build a closing ring of fire.
Object: one upright tongue of fire with a wide, solid base and a sharp, slightly curved, aggressive tip pointing up, plus one smaller tongue on each side of the base. Bright orange core (#FF8A1F, with a few #FFE14D lightest pixels near the base), red outer flame (#D8312B) and dark red shading at the edges (#8E1B1B). It is the same fire that burns inside the cracked coin of the spider in Image 2.
The bottom of the flame is a flat, horizontal, solid base, so that copies placed side by side join into a continuous wall of fire.
Animation, 4 frames (a looping flicker): the base has exactly the same width and position in every frame; only the height and the tips of the tongues change, so that frame 4 leads smoothly back to frame 1.
Size: each frame is drawn on a grid of 32 pixels wide × 44 pixels tall, centred in its cell.
Layout: a sheet of 4 columns × 1 row of equal square cells, canvas aspect ratio 4:1. Nothing touches or crosses its cell border. No grid lines, no numbers, no labels.
Only the flame: no ring, no ground, no smoke, no loose sparks, no spider, no characters.
Image 1 is a style reference only: match its flames, pixel density, dark outline and flat two-tone palette. Do not draw its round ground patch.
Style: crisp retro pixel art (16-bit era), upscaled with nearest-neighbour so every pixel is a sharp solid square. No anti-aliasing, no blur, no gradients, no soft glow, no semi-transparent pixels, no noisy dithering.
Outline: 1-pixel dark outline in #1A1D2E around every shape. Simple two-tone shading, light from the top left.
Background: one flat uniform colour #FF00FF (pure magenta) filling the whole canvas, no floor, no shadow. Never use magenta, pink or purple inside the sprite.
No text, no letters, no numbers, no signature.
```

### 2.2 Teranyina de «Teranyina lingüística»

Un sol dibuix, quiet: el joc el fa aparèixer i esvair-se, i el gira perquè no surtin totes iguals.

```
Create one pixel-art ground trap for a top-down survival game: a giant sticky spider web lying flat on the ground.
Object: a perfectly round spider web seen straight from directly above, as a flat circle, not in perspective. Twelve thick radial strands go from the centre to the edge, joined by five concentric rings of silk that sag inwards between the strands. At the centre, a dense knot of tangled silk. A few thicker sticky clumps and small droplets of glue on the crossings. Two or three torn strands and one small, empty, silk-wrapped lump near the edge make it look old and dangerous.
The strands are thick: at least 3 pixels of light silk, clearly separated from each other, with wide open gaps between them.
Colours: off-white silk (#E9ECF5 main, #FFFFFF highlights, #AEB6CC shading).
Size: drawn on a grid of 128 × 128 pixels. The web is a circle about 120 pixels across, centred in the canvas. The outer ends of all twelve strands touch the same circle; nothing goes beyond it.
Composition: one single web, centred, canvas aspect ratio 1:1, small empty margin on every side.
Only the web: no spider, no insects, no characters, no ground, no branches, no rocks.
Image 1 is a style reference only: match its pixel density, dark outline and flat palette treatment. Do not draw fire or ground.
Image 2 is the spider boss who weaves this web: match her menacing mood and the white silk around the books. Do not draw her.
Style: crisp retro pixel art (16-bit era), upscaled with nearest-neighbour so every pixel is a sharp solid square. No anti-aliasing, no blur, no gradients, no soft glow, no semi-transparent pixels, no noisy dithering.
Outline: 1-pixel dark outline in #1A1D2E around every shape. Simple two-tone shading, light from the top left.
Background: one flat uniform colour #FF00FF (pure magenta) filling the whole canvas, also inside every gap of the web. No floor, no shadow, no translucent film between the strands. Never use magenta, pink or purple inside the sprite.
No text, no letters, no numbers, no signature.
```

### 2.3 Bolla de teranyina

Substitueix la bolla de foc. Ha de mirar cap a la dreta: el joc la gira cap on va.

```
Create a pixel-art animation sheet of a small spider-silk projectile for a top-down survival game.
Object: a tight, heavy ball of sticky spider silk flying towards the right: a round, solid ball on the right side, about 14 pixels across, tightly wrapped in crossing strands like a ball of yarn, with a short tail of three thick, wavy, torn strands of silk trailing behind it to the left. One tiny drop of pale green venom (#B8E08A) on the ball.
Colours: off-white silk (#FFFFFF highlights, #E9ECF5 main, #AEB6CC shading, #6F7894 lines between the strands).
Animation, 2 frames side by side (a looping flutter): the ball stays exactly the same size and in the same place in both frames; only the wrapped strands on the ball and the tail change.
Size: each frame is drawn on a grid of 30 pixels wide × 18 pixels tall, centred in its square cell.
Layout: a sheet of 2 columns × 1 row of equal square cells, canvas aspect ratio 2:1. Nothing touches or crosses its cell border. No grid lines, no numbers, no labels.
Only the silk ball: no spider, no web, no motion lines, no smoke.
Image 1 is a style reference only: match its pixel density, dark outline and flat palette treatment. Do not draw fire or ground.
Image 2 is the spider boss who shoots this ball. Do not draw her.
Style: crisp retro pixel art (16-bit era), upscaled with nearest-neighbour so every pixel is a sharp solid square. No anti-aliasing, no blur, no gradients, no soft glow, no semi-transparent pixels, no noisy dithering.
Outline: 1-pixel dark outline in #1A1D2E around every shape. Simple two-tone shading, light from the top left.
The dark outline goes all around the ball and the tail, so it is clearly visible on light and dark ground.
Background: one flat uniform colour #FF00FF (pure magenta) filling the whole canvas, no floor, no shadow. Never use magenta, pink or purple inside the sprite.
No text, no letters, no numbers, no signature.
```

### 2.4 Fil de «Fil d'aranya»

Un tros recte. El joc l'allarga entre l'aranya i el jugador, i el tenyeix a mesura que es tiba.

```
Create one pixel-art rope segment for a top-down survival game: a taut strand of spider silk.
Object: one perfectly straight, horizontal cord of spider silk that crosses the whole canvas from the left edge to the right edge. It is made of three thick strands twisted together like a rope, with a regular twist and the same thickness along its whole length. A few very short loose fibres stick out from it.
Both ends must touch the left and right edges of the canvas exactly at the middle of the height, with the same thickness and the same pattern, so that copies placed end to end continue seamlessly.
Colours: off-white silk (#FFFFFF highlights, #E9ECF5 main, #AEB6CC shading), with thin #6F7894 lines between the strands.
Size: drawn on a grid of 168 pixels wide × 72 pixels tall. The cord is about 12 pixels thick, centred vertically. The rest of the canvas is empty.
Composition: canvas aspect ratio 21:9. Only the cord: no knots, no drops, no web, no spider, no characters, no curve, no sag.
Image 1 is a style reference only: match its pixel density, dark outline and flat palette treatment. Do not draw fire or ground.
Style: crisp retro pixel art (16-bit era), upscaled with nearest-neighbour so every pixel is a sharp solid square. No anti-aliasing, no blur, no gradients, no soft glow, no semi-transparent pixels, no noisy dithering.
Outline: 1-pixel dark outline in #1A1D2E around every shape. Simple two-tone shading, light from the top left.
Background: one flat uniform colour #FF00FF (pure magenta) above and below the cord, no floor, no shadow. Never use magenta, pink or purple inside the sprite.
No text, no letters, no numbers, no signature.
```

### 2.5 Lligams del jugador

Es dibuixen damunt l'autor mentre el fil el té agafat. Han de deixar veure el personatge.

```
Create one pixel-art overlay for a top-down survival game: bands of spider silk wrapped around an invisible small character.
Object: only the silk bindings, as if they were wrapped around the body of a small, rounded character that is not drawn: four thick curved bands of silk, one above the other, each bulging slightly downwards in the middle, crossed by two diagonal bands. A small knot at the right side, where the main thread is attached. A few short loose ends.
Between the bands there are wide empty gaps, because the character will be seen through them. The bands cover less than half of the area.
Colours: off-white silk (#FFFFFF highlights, #E9ECF5 main, #AEB6CC shading).
Size: drawn on a grid of 48 pixels wide × 44 pixels tall, centred in the canvas. Every band is at least 4 pixels thick.
Composition: canvas aspect ratio 1:1, empty margin on every side.
Do not draw any character, body, animal, mummy, face or eyes: only the bands of silk.
Image 1 is a style reference only: match its pixel density, dark outline and flat palette treatment. Do not draw fire or ground.
Style: crisp retro pixel art (16-bit era), upscaled with nearest-neighbour so every pixel is a sharp solid square. No anti-aliasing, no blur, no gradients, no soft glow, no semi-transparent pixels, no noisy dithering.
Outline: 1-pixel dark outline in #1A1D2E around every shape. Simple two-tone shading, light from the top left.
Background: one flat uniform colour #FF00FF (pure magenta) filling the whole canvas, also in the gaps between the bands. No floor, no shadow. Never use magenta, pink or purple inside the sprite.
No text, no letters, no numbers, no signature.
```

### 2.6 Capoll de l'aranya

Surt damunt l'aranya quan la vida no li pot baixar més fins que faci l'atac que falta. L'aranya s'ha de veure a dins.

```
Create one pixel-art overlay for a top-down survival game: a protective cage of spider silk around an invisible large creature.
Object: only the silk: a big, wide, oval cocoon made of thick strands that wrap around in several directions and cross each other, like a half-finished cocoon seen from the side. The strands are denser along the outer rim and at the bottom and very open in the centre, so that the creature inside can be seen. Some strands anchor the cocoon to the ground on the left and right with short stretched ends.
There are wide empty gaps between the strands; the silk covers less than a third of the area.
Colours: off-white silk (#FFFFFF highlights, #E9ECF5 main, #AEB6CC shading), with a few golden glints (#F2C14E) on the crossings, like the coin of the spider in Image 2.
Size: drawn on a grid of 190 pixels wide × 165 pixels tall, centred in the canvas. Every strand is at least 4 pixels thick.
Composition: canvas aspect ratio 1:1, empty margin on every side.
Do not draw the spider, any creature, eggs, books, eyes or legs: only the silk.
Image 1 is a style reference only: match its pixel density, dark outline and flat palette treatment. Do not draw fire or ground.
Style: crisp retro pixel art (16-bit era), upscaled with nearest-neighbour so every pixel is a sharp solid square. No anti-aliasing, no blur, no gradients, no soft glow, no semi-transparent pixels, no noisy dithering.
Outline: 1-pixel dark outline in #1A1D2E around every shape. Simple two-tone shading, light from the top left.
Background: one flat uniform colour #FF00FF (pure magenta) filling the whole canvas, also in every gap between the strands. No floor, no shadow, no translucent film. Never use magenta, pink or purple inside the sprite.
No text, no letters, no numbers, no signature.
```

### Si el resultat no surt bé

| Problema | Què escriure al torn següent |
|---|---|
| Els fils són massa prims | `Make every strand twice as thick, at least 4 pixels, with a dark outline.` |
| Hi ha un vel blanc o gris entre els fils | `Fill every gap between the strands with flat #FF00FF. No translucent film.` |
| La teranyina surt inclinada o ovalada | `Draw it as a perfect circle seen straight from above, not in perspective.` |
| Ha dibuixat l'aranya, un personatge o el terra | `Remove everything except the silk. Keep only the object on flat magenta.` |
| La flama canvia de lloc entre fotogrames | `Keep the base of the flame identical and in the same position in all frames; only the tips move.` |
| La imatge no surt amb la proporció demanada | Tria la proporció a Gemini. Per a la flama, si 4:1 no hi és, demana `a grid of 2 columns × 2 rows, canvas aspect ratio 1:1` |
| El fil no arriba a les vores | `Extend the cord so it touches the left and right edges of the canvas.` |

### Com s'han processat

Amb `python tools/sprites.py arma … --carpeta mapa`; les ordres exactes són a `assets/README.md`. No ha calgut `--seda`, perquè els fils són gruixuts. El dibuix fet amb codi queda de reserva si una imatge no carrega.
