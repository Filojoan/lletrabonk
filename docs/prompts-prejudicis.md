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

# Segon i tercer prejudici: el talp i la rata

**Idees de l'autor (26-12-2026):** les dues criatures, l'ona sonora, el forat a terra, el tret de virus i la rapinyada en con. Les seves paraules exactes són a `docs/disseny.md`. L'autor va demanar a Claude que pensés un atac més per a cada criatura (per al talp, va suggerir «potser unes arenes movedisses»).

**Estat (26-12-2026):** l'autor ha generat els dos fulls, els retrats i les tretze peces dels atacs, i ja són al joc (`assets/caps/talp.webp`, `assets/caps/rata.webp`, `assets/mapa/talp-*.webp` i `rata-*.webp`). L'atac «La plaga» i les xifres són propostes de Claude pendents de revisió de l'autor. Les xifres definitives són a `docs/disseny.md`; els retrats es reserven per a l'enciclopèdia.

**Ordre recomanat:** primer els dos animals (apartats 3 i 5). Els atacs fan servir el full de l'animal com a referència; per tant, van després.

## 3. El talp · segon prejudici · `talp`

**Idea de l'autor:** «UN TALP. Animal que no hi veu, o hi veu molt poc.»

**Disseny proposat per Claude:**

- Un talp gegant i musculós, de pèl gris blavós fosc, amb dues urpes de cavar enormes, de color d'ivori.
- Porta unes **ulleres de ferro amb els vidres negres i esquerdats**: un prejudici no hi veu perquè no hi vol veure.
- Té **pàgines en blanc** clavades a les urpes i arrels enredades al pèl: ha cavat per davall de tot sense mirar què destruïa.
- El morro és de color de terra cuita, no rosa: el rosa es confon amb el fons magenta.

Surt al capítol II, damunt gespa verda i camins marrons. Per això el pèl és blavós i no marró.

### Passos

1. Obre una conversa nova a Gemini amb Nano Banana 3.
2. Puja-hi `assets/originals/dimoni-fotogrames.png` (Image 1) i `assets/originals/aranya-fotogrames.png` (Image 2). Enganxa el prompt 3.1 i repeteix-lo fins que el talp t'agradi.
3. Desa la imatge triada i obre una altra conversa. Puja-hi la imatge triada (Image 1) i `aranya-fotogrames.png` (Image 2), i enganxa el prompt 3.2.
4. Desa el full com a `assets/originals/talp-fotogrames.png`, tal com surt de Gemini: sense retocs ni captures de pantalla.
5. Opcional: el retrat (prompt 3.3), per a l'enciclopèdia de criatures, com a `assets/originals/talp-retrat.png`.

### 3.1 Disseny del talp

```
Create one pixel-art boss character for a 2D game.
Image 1 and Image 2 are style references only: match their pixel density, level of detail, dark outline, muscular shading and menacing mood exactly, so that this creature looks like it belongs to the same set of bosses. Do not copy their characters or objects.
Character: a gigantic, terrifying, brutal mole, a blind digging monster. Massive, low, barrel-shaped body with huge shoulders, thick neck and no visible ears, covered in short, dense blue-grey fur (#3B4258 main, #6B7590 lighter fur, #262B3D shadows). Short, strong hind legs and a short stubby tail.
Claws: two enormous, spade-like front paws, wider than its head, turned outwards, each with five long, thick, curved ivory digging claws (#EFE3C4, shading #B8A579), chipped and dirty with dark soil.
Head: long, pointed snout with a wet terracotta-brown nose (#A6532E), stiff whiskers, and an open mouth full of small, sharp, crooked ivory teeth. It cannot see: over its eyes it wears heavy, round, rusty iron goggles (#7A5A3C, highlights #B98A55) with completely black, cracked lenses. A single cold pale-blue glint (#CFE8FF) on each lens. No visible eyes.
Details: two or three torn, completely blank book pages (#F3E9CF) skewered on the claws, a few broken roots tangled in the fur of its back, and crumbs of dark soil on its shoulders.
Pose: standing on its hind legs and leaning forward on one front paw, body facing right in three-quarter side view, the other front paw raised and open, head stretched forward as if it were listening for its prey.
Composition: one creature, centred, whole body visible, slightly wider than tall, small empty margin on every side. Aspect ratio 1:1.
The silhouette must read clearly when the creature is shown only 130 pixels tall: huge pale claws, pointed snout and round black goggles against the blue-grey body. It must look dangerous, never cute or funny.
Style: detailed retro pixel art (16-bit era), crisp square pixels, 1-pixel dark outline in #1A1D2E around the whole silhouette, light from the top left. No blur, no soft glow, no semi-transparent pixels.
Background: one flat uniform colour #FF00FF (pure magenta) filling the whole canvas, also between the legs and the claws. No floor, no cast shadow, no scenery. Never use magenta, pink or purple inside the creature.
No text, no letters, no numbers, no symbols, no signature.
```

### 3.2 Full de fotogrames

```
Image 1 is the exact creature design: keep the same proportions, colours, goggles, claws, blank pages, roots, outline thickness and pixel size in every frame. Do not redesign it. The sheet layout must be like the spider sheet: 8 poses on flat magenta.
Create a pixel-art sprite sheet of this mole as a grid of 4 columns × 2 rows of equal square cells. Canvas aspect ratio 2:1.
Row 1, left to right, a heavy walk cycle facing right: (1) left front paw forward and planted, right hind leg forward, (2) passing pose, body slightly higher, (3) right front paw forward and planted, left hind leg forward, (4) passing pose, body slightly higher.
Row 2, left to right: (5) idle, leaning on both front paws, head low, sniffing, mouth closed, (6) idle breathing, body slightly lower, snout slightly raised, mouth slightly open, (7) hurt: the whole body recoils backwards to the left, one front paw covering the goggles, teeth clenched, (8) special attack: rears up on its hind legs, both huge front paws raised high and wide, mouth fully open in a monstrous scream.
In every frame the mole faces right in three-quarter side view. It has exactly two front paws with five claws each and two hind legs. Do not draw sound waves, holes or flying earth: the game adds them.
Same creature size, same scale and the same ground line in every cell. The whole mole stays well inside its own cell, with an empty magenta margin of at least 8% of the cell on each side. Nothing touches or crosses its cell border. No grid lines, no numbers, no labels.
Style: detailed retro pixel art (16-bit era), crisp square pixels, 1-pixel #1A1D2E dark outline, light from the top left. No blur, no soft glow, no semi-transparent pixels, no motion lines.
Background: one flat uniform #FF00FF magenta behind all cells, also between the legs. No floor, no cast shadow, no loose objects. Never use magenta, pink or purple inside the creature.
No text, no letters, no numbers, no signature.
```

### 3.3 Retrat (opcional, per a l'enciclopèdia)

Puja-hi `assets/originals/dimoni-retrat.png` com a Image 1 i el talp triat com a Image 2.

```
Image 1 is a style reference only: copy its medium, line work, colouring, paper, lighting, framing and level of detail. Do not copy the character.
Image 2 is the exact creature design: keep its blue-grey fur, black cracked iron goggles, terracotta-brown nose, enormous ivory digging claws, blank torn pages and roots.
Create a portrait of this gigantic mole boss, seen from the front in a slight three-quarter view, leaning towards the viewer. The head and the two raised digging paws fill the upper half; the mouth is open and the black lenses reflect nothing but a cold glint. One blank torn page is skewered on a claw. Terrifying, stubborn and brutal.
Vertical format, aspect ratio 3:4, same scale and margins as Image 1.
Never use pink or purple in the creature. No text, no letters, no numbers, no symbols, no signature.
```

## 4. Els atacs del talp

### Com funcionarien (proposta de Claude)

| Atac | Què passa | Què ha de fer el jugador |
|---|---|---|
| **Ona sonora** (autor) | El talp crida i una ona circular creix des d'ell. Si toca el jugador, el deixa **1,5 segons** afectat: 0,5 s aturdit, sense poder caminar, i 1 s desorientat, amb els passos desviats. Fa poc mal. | Travessar l'ona esquivant, just quan arriba |
| **Forat a terra** (autor) | El talp s'enfonsa i un munt de terra persegueix el jugador. El munt s'atura, un cercle avisa durant 0,9 s i el talp surt de cop. | Sortir del cercle quan el munt s'atura |
| **Arenes movedisses** (suggeriment de l'autor) | S'obren clots d'arena que xuclen cap al centre. Qui hi arriba s'enfonsa i rep mal. | Caminar cap enfora o sortir-ne esquivant |
| **Terrossos** (Claude, atac normal) | Llança grapats de terra i pedres entre un atac i l'altre. | Apartar-se'n |

- **1,5 segons** és el punt mitjà del que va dir l'autor: es nota, però no lleva el control prou temps per sentir-se injust. Mentre dura, el talp no comença cap altre atac, i les armes del jugador continuen disparant.
- La **teranyina** de l'aranya només alenteix; les **arenes** estiren. Així els dos combats no s'assemblen.
- Després de sortir de terra, el talp queda uns instants quiet: és el moment de fer-li mal.

### Peces

| # | Peça | Atac | Mida al joc | Nom del fitxer a `assets/originals/` |
|---|---|---|---|---|
| 4.1 | Ona | Ona sonora | 40 px d'amplada, repetida en cercle | `talp-ona.png` |
| 4.2 | Estrelles | Ona sonora (jugador aturdit) | 52 px d'amplada | `talp-estrelles.png` |
| 4.3 | Munt | Forat a terra (el talp es mou per davall) | 80 px d'amplada | `talp-munt.png` |
| 4.4 | Forat | Forat a terra (entrada i sortida) | 180 px d'amplada | `talp-forat.png` |
| 4.5 | Erupció | Forat a terra (surt de cop) | 180 px d'amplada | `talp-erupcio.png` |
| 4.6 | Arenes | Arenes movedisses | Cercle de 200 px | `talp-arenes.png` |
| 4.7 | Terròs | Atac normal | 24 px | `talp-terros.png` |
| 4.8 | Cuirassa | El talp es protegeix fins que ha fet els tres atacs | 190 px d'amplada | `talp-cuirassa.png` |

**Passos, iguals per a totes:** conversa nova a Gemini amb Nano Banana 3; puja-hi `assets/originals/mapa-foguera.png` (**Image 1**, estil) i `assets/originals/talp-fotogrames.png` (**Image 2**, el talp); enganxa el prompt; desa la imatge tal com surt, amb el nom de la taula.

Els avisos (cercles discontinus) els dibuixa el joc. La terra es demana **molt fosca** i l'arena **groga clara**, perquè el terra del capítol II ja té camins marrons.

### 4.1 Ona de «Ona sonora»

Com la flama de l'aranya: no es dibuixa el cercle sencer, sinó un tros que el joc repeteix al voltant.

```
Create a pixel-art animation sheet of one single piece of a sound shock wave for a top-down survival game. The game repeats this piece many times side by side to build a growing ring of sound.
Object: one short piece of a solid shock wave, made of three stacked, thick, wavy bands of compressed air, one above the other. The top band is the brightest and has three sharp, short crests pointing up; the lower bands are thinner. Two or three tiny clods of dark earth jump above the crests.
Colours: pale cream (#FFF6D6) for the top band, light blue (#8FD8F2) for the middle band, deeper blue (#2F86B5) for the lower band, dark earth (#3A2820) for the clods.
The bottom is a flat, horizontal, solid base, and the left and right ends of every band are cut vertically at the same height, so that copies placed side by side join into one continuous wave.
Animation, 4 frames (a looping vibration): the base and both ends of the bands stay identical in every frame; only the crests and the clods move, so that frame 4 leads smoothly back to frame 1.
Size: each frame is drawn on a grid of 40 pixels wide × 36 pixels tall, centred in its cell.
Layout: a sheet of 4 columns × 1 row of equal square cells, canvas aspect ratio 4:1. Nothing touches or crosses its cell border. No grid lines, no numbers, no labels.
Only the piece of wave: no full ring, no musical notes, no lightning, no mole, no characters.
Image 1 is a style reference only: match its pixel density, dark outline and flat palette treatment. Do not draw fire or its ground patch.
Image 2 is the mole boss who makes this attack: match its menacing mood. Do not draw it.
Style: crisp retro pixel art (16-bit era), upscaled with nearest-neighbour so every pixel is a sharp solid square. No anti-aliasing, no blur, no gradients, no soft glow, no semi-transparent pixels, no noisy dithering.
Outline: 1-pixel dark outline in #1A1D2E around every shape. Simple two-tone shading, light from the top left.
Background: one flat uniform colour #FF00FF (pure magenta) filling the whole canvas. No floor, no shadow. Never use magenta, pink or purple inside the sprite.
No text, no letters, no numbers, no signature.
```

### 4.2 Estrelles del jugador aturdit

Es dibuixen damunt el cap de l'autor mentre està aturdit o desorientat.

```
Create a pixel-art animation sheet of a dizziness effect for a top-down survival game: small stars circling above the head of a character that is not drawn.
Object: three chunky five-pointed stars and two small round dots placed on an invisible flat horizontal ellipse, like a tilted halo. The stars at the front of the ellipse are bigger, those at the back are smaller. The centre of the ellipse is empty.
Colours: bright yellow stars (#FFE14D main, #FFFFFF highlights, #C98A00 shading), pale blue dots (#8FD8F2).
Animation, 4 frames (a looping turn): from one frame to the next every star advances the same distance around the ellipse, clockwise, so that frame 4 leads smoothly back to frame 1. The ellipse has the same size and position in every frame.
Size: each frame is drawn on a grid of 52 pixels wide × 26 pixels tall, centred in its cell. Each star is at least 9 pixels wide.
Layout: a sheet of 4 columns × 1 row of equal square cells, canvas aspect ratio 4:1. Nothing touches or crosses its cell border. No grid lines, no numbers, no labels.
Only the stars and dots: no head, no face, no character, no birds, no line drawing the ellipse, no motion lines.
Image 1 is a style reference only: match its pixel density, dark outline and flat palette treatment. Do not draw fire or its ground patch.
Image 2 is the mole boss who makes this attack: match its menacing mood. Do not draw it.
Style: crisp retro pixel art (16-bit era), upscaled with nearest-neighbour so every pixel is a sharp solid square. No anti-aliasing, no blur, no gradients, no soft glow, no semi-transparent pixels, no noisy dithering.
Outline: 1-pixel dark outline in #1A1D2E around every shape. Simple two-tone shading, light from the top left.
Background: one flat uniform colour #FF00FF (pure magenta) filling the whole canvas, also in the centre of the ellipse. No floor, no shadow. Never use magenta, pink or purple inside the sprite.
No text, no letters, no numbers, no signature.
```

### 4.3 Munt de terra que es mou

Es veu mentre el talp és davall terra. Mira cap a la dreta: el joc el gira cap on va.

```
Create a pixel-art animation sheet of a moving mound of earth for a top-down survival game: a giant mole is digging just below the surface, but it is not visible.
Object: one rounded, cracked mound of freshly dug soil, moving towards the right: the right side is steep and high, pushing up broken clods and two small stones; the left side goes down into a short trail of loose crumbs. A few torn blades of green grass (#5E9A2A) on top.
Colours: very dark, cold earth (#3A2820 main, #5A4032 lit clods, #211612 cracks), grey stones (#8A8F9C).
Animation, 2 frames side by side (a looping rumble): the mound keeps the same size, position and ground line; only the clods, the stones and the crumbs change.
Size: each frame is drawn on a grid of 80 pixels wide × 48 pixels tall, centred in its square cell.
Layout: a sheet of 2 columns × 1 row of equal square cells, canvas aspect ratio 2:1. Nothing touches or crosses its cell border. No grid lines, no numbers, no labels.
Only the mound: no mole, no claws, no eyes, no hole, no patch of ground around it, no dust cloud.
Image 1 is a style reference only: match its pixel density, dark outline and flat palette treatment. Do not draw fire or its ground patch.
Image 2 is the mole boss who makes this attack: match its menacing mood. Do not draw it.
Style: crisp retro pixel art (16-bit era), upscaled with nearest-neighbour so every pixel is a sharp solid square. No anti-aliasing, no blur, no gradients, no soft glow, no semi-transparent pixels, no noisy dithering.
Outline: 1-pixel dark outline in #1A1D2E around every shape. Simple two-tone shading, light from the top left.
Background: one flat uniform colour #FF00FF (pure magenta) filling the whole canvas. No floor, no shadow. Never use magenta, pink or purple inside the sprite.
No text, no letters, no numbers, no signature.
```

### 4.4 Forat

El joc hi enfonsa el talp i l'en fa sortir. La vora del davant li ha de tapar els peus.

```
Create one pixel-art hole in the ground for a top-down survival game, just dug by a giant mole.
Object: one large, wide, oval hole seen from above at a slight angle, like the ground patch in Image 1: about twice as wide as it is tall. The inside is almost black (#120D12), with a slightly lighter back wall of earth (#2A1C18) that shows three or four broken roots. All around it, a thick, raised, irregular rim of dug-up clods and stones; the front rim, at the bottom of the image, is the thickest and highest.
Colours: very dark, cold earth (#3A2820 main, #5A4032 lit clods, #211612 cracks), grey stones (#8A8F9C), pale broken roots (#A98C62).
Size: drawn on a grid of 180 pixels wide × 100 pixels tall, centred in the canvas.
Composition: one single hole, centred, canvas aspect ratio 1:1, empty magenta margin on every side.
Only the hole and its rim: no mole, no claws, no eyes in the dark, no grass field, no flat patch of ground around the rim.
Image 1 is a style reference only: match its pixel density, dark outline and flat palette treatment. Do not draw fire or its ground patch.
Image 2 is the mole boss who makes this attack: match its menacing mood. Do not draw it.
Style: crisp retro pixel art (16-bit era), upscaled with nearest-neighbour so every pixel is a sharp solid square. No anti-aliasing, no blur, no gradients, no soft glow, no semi-transparent pixels, no noisy dithering.
Outline: 1-pixel dark outline in #1A1D2E around every shape. Simple two-tone shading, light from the top left.
Background: one flat uniform colour #FF00FF (pure magenta) filling the whole canvas. No floor, no shadow. Never use magenta, pink or purple inside the sprite.
No text, no letters, no numbers, no signature.
```

### 4.5 Erupció de terra

Es veu un sol cop, quan el talp surt davall el jugador. El joc dibuixa el talp al mig.

```
Create a pixel-art animation sheet of an eruption of earth for a top-down survival game: the ground bursts open as something huge comes out from below. The creature itself is not drawn.
Animation, 4 frames, played once, in reading order: (1) the ground bulges and cracks, a low dome of clods with the first stones jumping; (2) violent burst: a tall crown of earth, stones and broken roots thrown up and outwards, open in the middle; (3) the crown at its widest, the pieces separated and starting to fall, the middle empty; (4) a low ring of settled clods with a few last pieces falling.
Colours: very dark, cold earth (#3A2820 main, #5A4032 lit clods, #211612 cracks), grey stones (#8A8F9C), pale broken roots (#A98C62), a few cream highlights (#FFF6D6) on the edges of frame 2.
The pieces are chunky: every clod or stone is at least 5 pixels wide. No fine dust.
Size: each frame is drawn on a grid of 180 pixels wide × 150 pixels tall, centred in its cell, with the same ground line and the same centre in all four frames.
Layout: a sheet of 2 columns × 2 rows of equal square cells, canvas aspect ratio 1:1. Nothing touches or crosses its cell border. No grid lines, no numbers, no labels.
Only earth, stones and roots: no mole, no claws, no characters, no fire, no smoke, no flat patch of ground.
Image 1 is a style reference only: match its pixel density, dark outline and flat palette treatment. Do not draw fire or its ground patch.
Image 2 is the mole boss who makes this attack: match its menacing mood. Do not draw it.
Style: crisp retro pixel art (16-bit era), upscaled with nearest-neighbour so every pixel is a sharp solid square. No anti-aliasing, no blur, no gradients, no soft glow, no semi-transparent pixels, no noisy dithering.
Outline: 1-pixel dark outline in #1A1D2E around every shape. Simple two-tone shading, light from the top left.
Background: one flat uniform colour #FF00FF (pure magenta) filling the whole canvas, also in the empty middle of the crown. No floor, no shadow. Never use magenta, pink or purple inside the sprite.
No text, no letters, no numbers, no signature.
```

### 4.6 Arenes movedisses

Un sol dibuix. El joc el fa girar a poc a poc cap al centre; per això no pot tenir llum d'un costat ni ombres.

```
Create one pixel-art ground trap for a top-down survival game: a pit of quicksand that swallows whoever steps on it.
Object: a perfectly round whirlpool of sand seen straight from directly above, as a flat circle, not in perspective. Four thick spiral bands of sand turn clockwise from the outer edge towards the centre and get narrower. At the centre, a small, round, almost black hole (#1E1512), about one sixth of the diameter. Around the whole pit, an irregular but circular rim of small clods of dark earth.
Trapped in the spirals: two half-sunk, blank, torn book pages (#FFFDF2) and one broken root.
Colours: pale yellow sand (#F0D98A light bands, #D9B75A main, #A97F34 grooves between the bands), dark earth rim (#3A2820, #5A4032).
Size: drawn on a grid of 128 × 128 pixels. The pit is a circle about 120 pixels across, centred in the canvas. Nothing goes beyond it.
Composition: one single pit, centred, canvas aspect ratio 1:1, small empty margin on every side.
Only the pit: no mole, no hands, no skulls, no characters, no plants, no ground around the rim.
Image 1 is a style reference only: match its pixel density, dark outline and flat palette treatment. Do not draw fire or its ground patch.
Image 2 is the mole boss who makes this attack: match its menacing mood. Do not draw it.
Style: crisp retro pixel art (16-bit era), upscaled with nearest-neighbour so every pixel is a sharp solid square. No anti-aliasing, no blur, no gradients, no soft glow, no semi-transparent pixels, no noisy dithering.
Outline: 1-pixel dark outline in #1A1D2E around every shape. Shading is the same on every side, with no light direction, because the game rotates this image.
Background: one flat uniform colour #FF00FF (pure magenta) filling the whole canvas, only outside the circle. No floor, no shadow. Never use magenta, pink or purple inside the sprite.
No text, no letters, no numbers, no signature.
```

### 4.7 Terròs

L'atac normal del talp. El joc el fa rodar mentre vola.

```
Create one small pixel-art projectile for a top-down survival game: a clod of earth thrown by a giant mole.
Object: one heavy, compact, roughly round lump of dark earth with two grey stones embedded in it, one pale broken root sticking out a little, and a few hard, angular edges. Solid, no holes.
Colours: very dark, cold earth (#3A2820 main, #6B4C3A lit faces, #211612 cracks), grey stones (#A9AEBB), pale root (#D9C08A). A thin cream highlight (#FFF6D6) along the upper edge, so that it is clearly visible on brown and green ground.
Size: drawn on a grid of 24 × 24 pixels, centred in the canvas.
Composition: one single object, canvas aspect ratio 1:1, empty margin on every side.
Only the clod: no trail, no dust, no motion lines, no mole, no hand.
Image 1 is a style reference only: match its pixel density, dark outline and flat palette treatment. Do not draw fire or its ground patch.
Image 2 is the mole boss who makes this attack: match its menacing mood. Do not draw it.
Style: crisp retro pixel art (16-bit era), upscaled with nearest-neighbour so every pixel is a sharp solid square. No anti-aliasing, no blur, no gradients, no soft glow, no semi-transparent pixels, no noisy dithering.
Outline: 1-pixel dark outline in #1A1D2E around every shape. Simple two-tone shading, light from the top left.
Background: one flat uniform colour #FF00FF (pure magenta) filling the whole canvas. No floor, no shadow. Never use magenta, pink or purple inside the sprite.
No text, no letters, no numbers, no signature.
```

### 4.8 Cuirassa de terra del talp

Fa la mateixa funció que el capoll de l'aranya: surt quan la vida no li pot baixar més fins que faci l'atac que falta. El talp s'ha de veure a dins.

```
Create one pixel-art overlay for a top-down survival game: a protective shell of floating rocks and hardened earth around an invisible large creature.
Object: only the shell: ten to twelve big, flat, angular plates of hardened earth and stone arranged in a wide oval ring, like the broken pieces of an armour, with thick pale roots joining some of them. The plates are bigger along the outer rim and at the bottom. The centre is completely open, so that the creature inside can be seen.
There are clear gaps between the plates; they cover less than a third of the area.
Colours: dark earth (#3A2820 main, #6B4C3A lit faces), grey stone (#8A8F9C, #C4C8D2 highlights), pale roots (#D9C08A).
Size: drawn on a grid of 190 pixels wide × 165 pixels tall, centred in the canvas.
Composition: canvas aspect ratio 1:1, empty margin on every side.
Do not draw the mole, any creature, eyes, claws or ground: only the plates and the roots.
Image 1 is a style reference only: match its pixel density, dark outline and flat palette treatment. Do not draw fire or its ground patch.
Image 2 is the mole boss who makes this attack: match its menacing mood. Do not draw it.
Style: crisp retro pixel art (16-bit era), upscaled with nearest-neighbour so every pixel is a sharp solid square. No anti-aliasing, no blur, no gradients, no soft glow, no semi-transparent pixels, no noisy dithering.
Outline: 1-pixel dark outline in #1A1D2E around every shape. Simple two-tone shading, light from the top left.
Background: one flat uniform colour #FF00FF (pure magenta) filling the whole canvas, also in the open centre and in every gap between the plates. No floor, no shadow. Never use magenta, pink or purple inside the sprite.
No text, no letters, no numbers, no signature.
```

## 5. La rata · tercer prejudici · `rata`

**Idea de l'autor:** «UNA RATA. Animal amb malalties, tòxic i repulsiu.»

**Disseny proposat per Claude:**

- Una rata gegant i geperuda, de pèl gris verdós, brut i amb clapes calbes.
- Té **bonys plens d'un verd malaltís** a l'esquena, el mateix verd dels virus: així es veu d'on surt l'atac.
- Ulls grocs, dents llargues i grogues, una orella esqueixada i **pàgines en blanc rosegades** penjant de la boca.
- La cua es demana **enrotllada damunt l'esquena**, perquè estirada no cabria a la cel·la. Cua i potes són de color de cuir, no rosa.
- És un animal, sense roba ni cap tret humà: la rata ha de representar **el prejudici**, i mai no s'ha de poder llegir com una burla de cap grup de parlants.

Surt al capítol III, damunt rajoles clares: el cos fosc i el verd hi destaquen bé.

### Passos

1. Obre una conversa nova a Gemini amb Nano Banana 3.
2. Puja-hi `assets/originals/dimoni-fotogrames.png` (Image 1) i `assets/originals/aranya-fotogrames.png` (Image 2). Enganxa el prompt 5.1 i repeteix-lo fins que la rata t'agradi.
3. Desa la imatge triada i obre una altra conversa. Puja-hi la imatge triada (Image 1) i `aranya-fotogrames.png` (Image 2), i enganxa el prompt 5.2.
4. Desa el full com a `assets/originals/rata-fotogrames.png`, tal com surt de Gemini: sense retocs ni captures de pantalla.
5. Opcional: el retrat (prompt 5.3), per a l'enciclopèdia de criatures, com a `assets/originals/rata-retrat.png`.

### 5.1 Disseny de la rata

```
Create one pixel-art boss character for a 2D game.
Image 1 and Image 2 are style references only: match their pixel density, level of detail, dark outline, muscular shading and menacing mood exactly, so that this creature looks like it belongs to the same set of bosses. Do not copy their characters or objects.
Character: a gigantic, repulsive, diseased rat, a carrier of plague. Lean but powerful, hunched body with a high arched back and visible ribs, covered in greasy, matted, spiky grey-green fur (#4A4B3C main, #77775C lighter fur, #2B2C25 shadows), with several bald, scarred patches of leathery skin (#A9825A).
Disease: five or six big, swollen, round boils on its back and shoulders, filled with glowing toxic green (#9BE04A main, #E2FF8A highlights, #4C8A1E shading). Thick green slime drips from two of them.
Head: long, narrow, vicious snout, wrinkled in a snarl; two huge, long, chipped yellow incisors (#E3C65A) and smaller sharp teeth; bulging sickly yellow eyes (#FFE14D) with tiny black pupils; one torn, ragged ear and one whole ear; stiff broken whiskers; green saliva. Chewed, completely blank scraps of book pages (#F3E9CF) hang from its mouth.
Limbs: four thin, sinewy, leathery legs (#A9825A, shading #6E4F34) with long, dirty, hooked, dark claws. A thick, scaly, ringed tail of the same leathery brown, curled up in an S over its back, close to the body.
It is a real animal monster: no clothes, no jewellery, no weapons, no crown, no human features.
Pose: crouched on its four legs, body facing right in three-quarter side view, one front claw raised, head low and forward, ready to pounce.
Composition: one creature, centred, whole body and whole tail visible, slightly wider than tall, small empty margin on every side. Aspect ratio 1:1.
The silhouette must read clearly when the creature is shown only 130 pixels tall: arched back with bright green boils, long snout, big yellow teeth and curled tail. It must look dangerous and disgusting, never cute or funny.
Style: detailed retro pixel art (16-bit era), crisp square pixels, 1-pixel dark outline in #1A1D2E around the whole silhouette, light from the top left. No blur, no soft glow, no semi-transparent pixels.
Background: one flat uniform colour #FF00FF (pure magenta) filling the whole canvas, also between the legs and inside the curl of the tail. No floor, no cast shadow, no scenery. Never use magenta, pink or purple inside the creature.
No text, no letters, no numbers, no symbols, no signature.
```

### 5.2 Full de fotogrames

```
Image 1 is the exact creature design: keep the same proportions, colours, green boils, yellow eyes and teeth, torn ear, blank page scraps, curled tail, outline thickness and pixel size in every frame. Do not redesign it. The sheet layout must be like the spider sheet: 8 poses on flat magenta.
Create a pixel-art sprite sheet of this rat as a grid of 4 columns × 2 rows of equal square cells. Canvas aspect ratio 2:1.
Row 1, left to right, a fast, crawling walk cycle on four legs facing right: (1) left front leg and right hind leg forward, (2) passing pose with the legs gathered and the back higher, (3) right front leg and left hind leg forward, (4) passing pose with the legs gathered and the back higher.
Row 2, left to right: (5) idle, crouched on four legs, head low, mouth closed, (6) idle breathing, back slightly lower, mouth slightly open, boils slightly bigger, (7) hurt: the whole body recoils backwards to the left, eyes shut tight, ears flat, (8) special attack: rears up on its hind legs, both front claws raised and spread, mouth fully open in a furious screech, the boils swollen and at their brightest green.
In every frame the rat faces right in three-quarter side view. It has exactly four legs and one tail, and the tail stays curled close to the body in every frame. Do not draw flying slime, viruses or claw marks: the game adds them.
Same creature size, same scale and the same ground line in every cell. The whole rat stays well inside its own cell, with an empty magenta margin of at least 8% of the cell on each side. Nothing touches or crosses its cell border. No grid lines, no numbers, no labels.
Style: detailed retro pixel art (16-bit era), crisp square pixels, 1-pixel #1A1D2E dark outline, light from the top left. No blur, no soft glow, no semi-transparent pixels, no motion lines.
Background: one flat uniform #FF00FF magenta behind all cells, also between the legs. No floor, no cast shadow, no loose objects. Never use magenta, pink or purple inside the creature.
No text, no letters, no numbers, no signature.
```

### 5.3 Retrat (opcional, per a l'enciclopèdia)

Puja-hi `assets/originals/dimoni-retrat.png` com a Image 1 i la rata triada com a Image 2.

```
Image 1 is a style reference only: copy its medium, line work, colouring, paper, lighting, framing and level of detail. Do not copy the character.
Image 2 is the exact creature design: keep its matted grey-green fur, glowing green boils, sickly yellow eyes, long chipped yellow incisors, torn ear, leathery brown skin and chewed blank pages.
Create a portrait of this gigantic rat boss, seen from the front in a slight three-quarter view, leaning towards the viewer. The head and the two raised front claws fill the upper half; the arched back with its glowing boils rises behind the head. Chewed, blank scraps of paper hang from the open mouth. Repulsive, sick and vicious. No clothes, no human features.
Vertical format, aspect ratio 3:4, same scale and margins as Image 1.
Never use pink or purple in the creature. No text, no letters, no numbers, no symbols, no signature.
```

## 6. Els atacs de la rata

### Com funcionarien (proposta de Claude)

| Atac | Què passa | Què ha de fer el jugador |
|---|---|---|
| **Tret de virus** (autor) | La rata escup un virus gros i lent que, com un virus de veritat, **es replica**: al cap d'un segon es divideix en tres de petits que surten en ventall. Si en toca un, el jugador queda **infectat** 3 s i perd vida a poc a poc. | Allunyar-se del virus gros abans que es divideixi |
| **Rapinyada** (autor) | Un con davant la rata avisa durant 0,7 s i les urpes l'escombren de cop. | Posar-se al costat o darrere la rata |
| **La plaga** (Claude) | L'atac més perillós. Una **horda de rates petites** travessa tota la sala, de paret a paret, i només deixa **un forat**. | Córrer cap al forat o travessar la fila esquivant |
| **Virus petits** (Claude, atac normal) | Entre un atac i l'altre, escup virus petits, d'un en un. Fan mal, però no infecten. | Apartar-se'n |

- **Per què la plaga:** els altres dos atacs s'eviten movent-se una mica; aquest obliga a mirar tota la sala. És el que lleva més vida, però avisa 1,5 s i el forat sempre surt on s'hi pot arribar caminant.
- A la primera fase passa una fila; a la segona, dues; a la tercera, tres, amb el forat canviat de lloc.
- La infecció tota sola no pot matar: es queda en 1 punt de vida.
- Els virus petits són el mateix dibuix que el gros, més petit: no cal cap altra imatge.

### Peces

| # | Peça | Atac | Mida al joc | Nom del fitxer a `assets/originals/` |
|---|---|---|---|---|
| 6.1 | Virus | Tret de virus i atac normal | 44 px el gros, 22 px els petits | `rata-virus.png` |
| 6.2 | Infecció | Jugador infectat | 48 px d'amplada | `rata-infeccio.png` |
| 6.3 | Rapinyada | Rapinyada | Con de 190 px de llarg | `rata-rapinyada.png` |
| 6.4 | Rata petita | La plaga | 48 px d'amplada, repetida en fila | `rata-petita.png` |
| 6.5 | Miasma | La rata es protegeix fins que ha fet els tres atacs | 190 px d'amplada | `rata-miasma.png` |

**Passos, iguals per a totes:** conversa nova a Gemini amb Nano Banana 3; puja-hi `assets/originals/mapa-foguera.png` (**Image 1**, estil) i `assets/originals/rata-fotogrames.png` (**Image 2**, la rata); enganxa el prompt; desa la imatge tal com surt, amb el nom de la taula.

Els avisos (el con i les fletxes de la plaga) els dibuixa el joc.

### 6.1 Virus

El joc el fa servir gros i petit. Per això les puntes han de ser poques i gruixudes.

```
Create a pixel-art animation sheet of a virus projectile for a top-down survival game.
Object: one round, solid virus particle: a heavy green ball with eight short, thick spikes around it, evenly spaced, each ending in a round knob. On the ball, three darker round craters and one glowing red core spot (#D8312B) a little off centre.
Colours: toxic green (#9BE04A main, #E2FF8A highlights, #4C8A1E shading), dark green craters (#2E5A14), yellow-green knobs (#D6F06A).
Animation, 2 frames side by side (a looping pulse): in the second frame the ball is 2 pixels wider and the spikes are 1 pixel shorter. The centre stays in exactly the same place.
Size: each frame is drawn on a grid of 36 × 36 pixels, centred in its square cell. Every spike is at least 3 pixels thick and every knob at least 5 pixels wide, because the game also shows this sprite at half size.
Layout: a sheet of 2 columns × 1 row of equal square cells, canvas aspect ratio 2:1. Nothing touches or crosses its cell border. No grid lines, no numbers, no labels.
Only the virus: no face, no eyes, no mouth, no trail, no drops, no cloud, no rat.
Image 1 is a style reference only: match its pixel density, dark outline and flat palette treatment. Do not draw fire or its ground patch.
Image 2 is the rat boss who makes this attack: match its menacing mood and the toxic green of its boils. Do not draw it.
Style: crisp retro pixel art (16-bit era), upscaled with nearest-neighbour so every pixel is a sharp solid square. No anti-aliasing, no blur, no gradients, no soft glow, no semi-transparent pixels, no noisy dithering.
Outline: 1-pixel dark outline in #1A1D2E around every shape. Simple two-tone shading, light from the top left.
Background: one flat uniform colour #FF00FF (pure magenta) filling the whole canvas, also between the spikes. No floor, no shadow. Never use magenta, pink or purple inside the sprite.
No text, no letters, no numbers, no signature.
```

### 6.2 Infecció del jugador

Es dibuixa damunt l'autor mentre està infectat. Ha de deixar veure el personatge.

```
Create a pixel-art animation sheet of an infection effect for a top-down survival game: toxic bubbles rising around a small character that is not drawn.
Object: five or six chunky round green bubbles of different sizes and two tiny spiky virus balls, floating around the edges of an empty central space, more of them at the bottom and on the sides.
The central space is empty, because the character will be seen through it. The bubbles cover less than a third of the area.
Colours: toxic green (#9BE04A main, #E2FF8A highlights, #4C8A1E shading), one tiny red dot (#D8312B) on each virus ball.
Animation, 4 frames (a looping rise): the bubbles go up a little in each frame, those at the top burst into two or three small pieces, and new ones appear at the bottom, so that frame 4 leads smoothly back to frame 1.
Size: each frame is drawn on a grid of 48 × 48 pixels, centred in its cell. Every bubble is at least 5 pixels wide.
Layout: a sheet of 4 columns × 1 row of equal square cells, canvas aspect ratio 4:1. Nothing touches or crosses its cell border. No grid lines, no numbers, no labels.
Do not draw any character, body, face, skull or cloud: only the bubbles and the virus balls. The bubbles are solid, not transparent.
Image 1 is a style reference only: match its pixel density, dark outline and flat palette treatment. Do not draw fire or its ground patch.
Image 2 is the rat boss who makes this attack: match its menacing mood and the toxic green of its boils. Do not draw it.
Style: crisp retro pixel art (16-bit era), upscaled with nearest-neighbour so every pixel is a sharp solid square. No anti-aliasing, no blur, no gradients, no soft glow, no semi-transparent pixels, no noisy dithering.
Outline: 1-pixel dark outline in #1A1D2E around every shape. Simple two-tone shading, light from the top left.
Background: one flat uniform colour #FF00FF (pure magenta) filling the whole canvas, also in the empty central space. No floor, no shadow. Never use magenta, pink or purple inside the sprite.
No text, no letters, no numbers, no signature.
```

### 6.3 Rapinyada

Es veu un sol cop. Mira cap a la dreta: el joc la gira cap on ataca la rata.

```
Create a pixel-art animation sheet of a claw swipe for a top-down survival game: the marks left in the air by the claws of a giant rat. The rat and its paw are not drawn.
Object: four thick, curved, parallel claw slashes, like four concentric arcs opening to the right. They are arcs of circles whose common centre is the middle of the left side of the cell. Together they fill a cone of about 100 degrees that points to the right, symmetrical above and below. Each slash is thick in the middle and ends in sharp points.
Colours: bone white core (#FFF6D6), blood-red edge (#D8312B), dark red shading (#8E1B1B), and a few chunky drops of toxic green slime (#9BE04A) near the tips.
Animation, 4 frames, played once, in reading order: (1) only the upper third of the slashes; (2) the four slashes complete, at their thickest and brightest, filling the whole cone; (3) the complete slashes, thinner and broken into pieces; (4) only a few small red and green fragments left along the arcs.
Size: each frame is drawn on a grid of 150 × 150 pixels. The common centre of the arcs is in exactly the same place in all four frames, and the outermost slash has the same radius in all of them.
Layout: a sheet of 2 columns × 2 rows of equal square cells, canvas aspect ratio 1:1. Nothing touches or crosses its cell border. No grid lines, no numbers, no labels.
Only the slashes and the drops: no rat, no paw, no fingers, no claws, no line around the cone, no motion blur.
Image 1 is a style reference only: match its pixel density, dark outline and flat palette treatment. Do not draw fire or its ground patch.
Image 2 is the rat boss who makes this attack: match its menacing mood and the toxic green of its boils. Do not draw it.
Style: crisp retro pixel art (16-bit era), upscaled with nearest-neighbour so every pixel is a sharp solid square. No anti-aliasing, no blur, no gradients, no soft glow, no semi-transparent pixels, no noisy dithering.
Outline: 1-pixel dark outline in #1A1D2E around every shape. Simple two-tone shading, light from the top left.
Background: one flat uniform colour #FF00FF (pure magenta) filling the whole canvas, also between the slashes. No floor, no shadow. Never use magenta, pink or purple inside the sprite.
No text, no letters, no numbers, no signature.
```

### 6.4 Rata petita de «La plaga»

El joc la repeteix moltes vegades per formar la fila. Corre cap a la dreta; per anar a l'esquerra, el joc la gira.

```
Create a pixel-art animation sheet of one small plague rat running, for a top-down survival game. The game repeats it many times to build a horde that crosses the room.
Object: one small, thin, vicious rat running at full speed towards the right, in side view: greasy dark fur (#3A3B30 main, #6A6A52 lighter fur), one glowing green boil on its back (#9BE04A), one bright yellow eye (#FFE14D), open mouth with two long yellow teeth, ears flat, leathery brown legs and tail (#A9825A). The tail is short and stretched backwards, slightly raised.
It belongs to the same family as the giant rat in Image 2, but it is simpler, so that it reads clearly at a very small size.
Animation, 4 frames (a looping gallop): (1) legs stretched forwards and backwards, body long and low, (2) front legs landing, back arched, (3) all four legs gathered under the body, (4) hind legs pushing off. Same size, same head height and same position in every frame, so that frame 4 leads smoothly back to frame 1.
Size: each frame is drawn on a grid of 48 pixels wide × 28 pixels tall, centred in its cell, the whole tail included.
Layout: a sheet of 4 columns × 1 row of equal square cells, canvas aspect ratio 4:1. Nothing touches or crosses its cell border. No grid lines, no numbers, no labels.
Only one rat per cell: no group, no dust, no slime trail, no motion lines, no clothes. It must look dangerous, never cute.
Image 1 is a style reference only: match its pixel density, dark outline and flat palette treatment. Do not draw fire or its ground patch.
Image 2 is the giant rat boss who calls this horde: use its colours. Do not draw it.
Style: crisp retro pixel art (16-bit era), upscaled with nearest-neighbour so every pixel is a sharp solid square. No anti-aliasing, no blur, no gradients, no soft glow, no semi-transparent pixels, no noisy dithering.
Outline: 1-pixel dark outline in #1A1D2E around every shape. Simple two-tone shading, light from the top left.
Background: one flat uniform colour #FF00FF (pure magenta) filling the whole canvas, also between the legs. No floor, no shadow. Never use magenta, pink or purple inside the sprite.
No text, no letters, no numbers, no signature.
```

### 6.5 Miasma de la rata

Fa la mateixa funció que el capoll de l'aranya. La rata s'ha de veure a dins.

```
Create one pixel-art overlay for a top-down survival game: a protective ring of toxic miasma around an invisible large creature.
Object: only the miasma: a wide oval ring made of thick, curling, solid puffs of toxic vapour, drawn like chunky cartoon clouds with clear edges, linked by strings of green slime. The puffs are bigger at the bottom and smaller at the top. Four or five round bubbles between them. The centre is completely open, so that the creature inside can be seen.
There are clear gaps between the puffs; they cover less than a third of the area.
Colours: toxic green (#9BE04A main, #E2FF8A highlights, #4C8A1E shading, #2E5A14 darkest folds).
Size: drawn on a grid of 190 pixels wide × 165 pixels tall, centred in the canvas.
Composition: canvas aspect ratio 1:1, empty margin on every side.
Do not draw the rat, any creature, eyes, skulls, faces or ground: only the vapour, the slime and the bubbles. The vapour is solid and opaque, not transparent.
Image 1 is a style reference only: match its pixel density, dark outline and flat palette treatment. Do not draw fire or its ground patch.
Image 2 is the rat boss who makes this attack: match its menacing mood and the toxic green of its boils. Do not draw it.
Style: crisp retro pixel art (16-bit era), upscaled with nearest-neighbour so every pixel is a sharp solid square. No anti-aliasing, no blur, no gradients, no soft glow, no semi-transparent pixels, no noisy dithering.
Outline: 1-pixel dark outline in #1A1D2E around every shape. Simple two-tone shading, light from the top left.
Background: one flat uniform colour #FF00FF (pure magenta) filling the whole canvas, also in the open centre and in every gap between the puffs. No floor, no shadow. Never use magenta, pink or purple inside the sprite.
No text, no letters, no numbers, no signature.
```

## 7. Si el talp, la rata o els seus atacs no surten bé

| Problema | Què escriure al torn següent |
|---|---|
| L'animal fa gràcia o sembla de dibuixos animats | `Make it far more threatening: heavier body, angrier expression, longer teeth and claws. No cute features.` |
| Hi ha rosa al morro, a les potes o a la cua | `Replace every pink or purple area of the creature with leathery brown (#A9825A). Keep everything else.` |
| Al talp se li veuen els ulls | `The lenses of the goggles are completely black and opaque. No visible eyes.` |
| El talp té menys o més urpes | `Each front paw must have exactly five claws.` |
| La cua de la rata surt de la cel·la | `Keep the tail curled in an S close to the back, fully inside the cell, in all 8 frames.` |
| La rata porta roba o sembla una persona | `Remove all clothes and human features. It is a real animal standing on four legs.` |
| Els fotogrames tenen mides diferents | `Make the creature exactly the same size and on the same ground line in all 8 cells.` |
| Una peça porta un tros de terra al voltant | `Remove the ground around the object. Keep only the object on flat magenta.` |
| Ha dibuixat l'animal dins un atac | `Remove the creature. Keep only the effect on flat magenta.` |
| Les arenes surten inclinades o ovalades | `Draw it as a perfect circle seen straight from above, not in perspective.` |
| El centre de la cuirassa o del miasma no és buit | `Leave the centre completely empty, filled with flat #FF00FF, so a creature can be seen through it.` |
| Fa vapor o bombolles transparents | `Use only solid, opaque pixels. No transparency.` |
| La imatge no surt amb la proporció demanada | Tria la proporció a Gemini. Si 4:1 no hi és, demana `a grid of 2 columns × 2 rows, canvas aspect ratio 1:1` |
