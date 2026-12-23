# Prompts per als gràfics dels autors · Nano Banana 3

Guia de producció dels gràfics dels 9 autors jugables de Lletrabonk.
Autor de la direcció artística: **Joan González Sastre**. Versió del document: 2026-12-16.

Cada autor tindrà dues peces:

| Peça | On surt | Format |
|---|---|---|
| **Retrat** | Carta de selecció, pantalla final, crèdits | Il·lustració de tinta i aquarel·la, quadrada (1:1) |
| **Sprite** | Camp de joc (substitueix el cercle amb inicials) | Animal en pixel art, full de 8 fotogrames (4 × 2) |

**Estat (18-12-2026):** ja hi ha al joc els retrats i els sprites dels nou autors.

El retrat de **Pompeu Fabra ja està fet** (original: `assets/originals/fabra-retrat.jpg`; versió del joc: `assets/retrats/fabra.webp`) i és la referència d'estil de tots els altres.

Els prompts són en anglès perquè el model segueix amb més precisió les especificacions tècniques (graella, píxels, fons). Es poden enganxar tal com estan.

---

## 1. Flux de treball

### Retrats (8 autors)

1. Obre Gemini i tria Nano Banana 3.
2. Puja el retrat de Fabra. Al prompt és la **Image 1** (només referència d'estil).
3. Enganxa el prompt de retrat de l'autor.
4. Si cal retocar, demana **un sol canvi per torn** («make the beard shorter, keep everything else identical»).
5. Desa la imatge tal com surt de l'eina a `assets/originals/<id>-retrat.jpg` (o `.png`). La versió reduïda que fa servir el joc, `assets/retrats/<id>.webp`, la crea `tools/sprites.py` (vegeu `assets/README.md`).

### Sprites (9 autors)

Fes-los en **tres torns** dins la mateixa conversa:

1. **Sprite mestre.** Enganxa el prompt «Sprite mestre» de l'autor. Repeteix fins que t'agradi: aquest dibuix fixa el disseny.
2. **Full de fotogrames.** Enganxa el prompt «Full de fotogrames» (el mestre de la resposta anterior és la Image 1).
3. **Fons transparent.** Escriu: `Make the background transparent. Keep every sprite pixel exactly as it is.` Desa el PNG tal com surt a `assets/originals/<id>-fotogrames.png`. El full final del joc, `assets/sprites/<id>.png`, el crea `tools/sprites.py`.

Fes **Fabra primer**. Quan el tinguis, passa-me'l i el provo dins el joc abans de fer els altres vuit: així comprovem mida, llegibilitat i animació amb un sol personatge.

Per als altres autors, puja també el sprite mestre de Fabra com a **Image 2** (només referència d'estil). Ja ho indiquen els prompts.

### Què faig jo amb els fitxers

No cal que siguin perfectes. Quan me'ls passis:

- retallo els 8 fotogrames i els alineo a la mateixa línia de terra;
- ajusto els píxels a una graella neta de 32 × 32 i limito la paleta;
- si el fons no és transparent, trec el magenta;
- genero el fotograma blanc de quan rep un cop i el gir cap a l'esquerra;
- reduïsc els retrats i els passo a WebP perquè el joc no pesi.

### Registre d'autoria

Per a cada imatge, apunta a `assets/README.md` la data, l'eina (Nano Banana 3) i què hi has canviat tu (elecció d'animal, retocs, correccions). Les variants descartades no cal desar-les al projecte (decisió de l'autor, 23-12-2026).

---

## 2. Blocs d'estil comuns

Ja estan inclosos dins de cada prompt. Es repeteixen aquí per si vols ajustar-los tots alhora.

### Estil dels sprites

```
Style: crisp retro pixel art (16-bit era), designed on a 32×32 pixel grid and upscaled with nearest-neighbour so every pixel is a sharp solid square. No anti-aliasing, no blur, no gradients, no noisy dithering, no text, no letters, no signature.
Palette: at most 16 flat colours. 1-pixel dark outline in #1A1D2E around the whole silhouette. Simple two-tone shading, light from the top left.
Proportions: chibi, big head (about 45% of the height), short body, a silhouette that reads clearly at 32 pixels.
Background: one flat uniform colour #FF00FF (pure magenta) filling the whole canvas, no floor, no shadow, no scenery.
```

### Estil dels retrats

```
Image 1 is a style reference only: copy its medium, ink line work, watercolour washes, colour temperature, warm cream paper and lighting. Do not copy the person.
Framing: square 1:1, head-and-shoulders bust from mid-chest up, three-quarter view turned slightly to the right, eyes towards the viewer, top of the head about 10% below the top edge, same scale as Image 1.
Medium: hand-drawn dark ink outlines with soft watercolour washes on plain warm cream paper (#F3EBDD). Plain background, no frame, no text, no signature.
Include one small splash of blue ink, as in Image 1.
```

---

## 3. Fitxes dels autors

Color d'accent = color de l'autor dins el joc. Mantenir-lo ajuda que la carta, el sprite i l'arma lliguin.

### 3.1 Pompeu Fabra · `fabra` · #1F3FBF

**Animal: mussol.** Saviesa, ulleres rodones i un diccionari: és el mateix Fabra del retrat en versió ocell.
**Retrat:** fet.

**Sprite mestre**

```
Create one pixel-art game character sprite.
Character: a small wise owl inspired by the Catalan linguist Pompeu Fabra. Round silver-grey feathered head, white feather tufts like a bushy moustache and a short pointed white beard, thin round gold-rimmed spectacles, brown herringbone tweed jacket, white shirt collar and a sky-blue bow tie. Under one wing it holds a black fountain pen with a gold nib, with a tiny blue ink drop above the nib. Accent colour #1F3FBF on the pen and bow-tie shading.
Pose: idle, standing, body facing right in three-quarter side view, friendly and dignified.
Composition: one character, centred, full body visible, small empty margin. Aspect ratio 1:1.
Style: crisp retro pixel art (16-bit era), designed on a 32×32 pixel grid and upscaled with nearest-neighbour so every pixel is a sharp solid square. No anti-aliasing, no blur, no gradients, no noisy dithering, no text, no letters, no signature.
Palette: at most 16 flat colours. 1-pixel dark outline in #1A1D2E around the whole silhouette. Simple two-tone shading, light from the top left.
Proportions: chibi, big head (about 45% of the height), short body, a silhouette that reads clearly at 32 pixels.
Background: one flat uniform colour #FF00FF (pure magenta) filling the whole canvas, no floor, no shadow, no scenery.
```

**Full de fotogrames**

```
Image 1 is the exact character design: keep the same proportions, colours, outline thickness and pixel size. Do not redesign it.
Create a pixel-art sprite sheet of this character as a grid of 4 columns × 2 rows of equal square cells. Aspect ratio 2:1.
Row 1, left to right, walk cycle facing right: (1) right foot forward, (2) passing pose with the body 1 pixel higher, (3) left foot forward, (4) passing pose with the body 1 pixel higher.
Row 2, left to right: (5) idle, (6) idle breathing with the body 1 pixel lower, (7) hurt: recoils backwards with eyes shut, (8) special attack: raises the fountain pen high while a small open blue dictionary floats above its head.
Same size, same scale and the same ground line in every cell. The character never touches or crosses its cell border. No grid lines, no numbers, no labels.
Style: crisp retro pixel art on a 32×32 pixel grid per cell, nearest-neighbour upscaling, sharp square pixels, no anti-aliasing, no blur, no gradients, at most 16 flat colours, 1-pixel #1A1D2E outline.
Background: one flat uniform #FF00FF magenta behind all cells.
```

### 3.2 Ramon Llull · `llull` · #7A2E8F

**Animal: guineu, Na Renart.** És la protagonista del *Llibre de les bèsties*, del mateix Llull.

**Retrat**

```
Image 1 is a style reference only: copy its medium, ink line work, watercolour washes, colour temperature, warm cream paper and lighting. Do not copy the person.
Create a portrait illustration of Ramon Llull, the 13th–14th century Majorcan philosopher and writer, as he appears in medieval depictions: elderly man with a long flowing white beard, balding head, deep thoughtful eyes, wearing a simple brown hooded friar's habit with a rope belt. He holds up a circular parchment disc of his Ars Magna, made of concentric rings with the letters B C D E F G H I K around the edge. Accent colour #7A2E8F in a ribbon tied to the disc.
Framing: square 1:1, head-and-shoulders bust from mid-chest up, three-quarter view turned slightly to the right, eyes towards the viewer, top of the head about 10% below the top edge, same scale as Image 1.
Medium: hand-drawn dark ink outlines with soft watercolour washes on plain warm cream paper (#F3EBDD). Plain background, no frame, no other text, no signature.
Include one small splash of blue ink, as in Image 1.
```

**Sprite mestre**

```
Image 2 is a style reference only (pixel size, outline, shading, palette treatment). Do not copy that character.
Create one pixel-art game character sprite.
Character: Na Renart, a clever red fox from Ramon Llull's Book of the Beasts, standing upright. Orange-red fur, white chest and tail tip, small white beard tuft on the chin, wearing a short brown hooded friar's robe with a purple sash (#7A2E8F). It carries a small round parchment wheel with concentric rings (simple marks only, no readable letters).
Pose: idle, standing, body facing right in three-quarter side view, sly and curious.
Composition: one character, centred, full body visible, small empty margin. Aspect ratio 1:1.
Style: crisp retro pixel art (16-bit era), designed on a 32×32 pixel grid and upscaled with nearest-neighbour so every pixel is a sharp solid square. No anti-aliasing, no blur, no gradients, no noisy dithering, no text, no letters, no signature.
Palette: at most 16 flat colours. 1-pixel dark outline in #1A1D2E around the whole silhouette. Simple two-tone shading, light from the top left.
Proportions: chibi, big head (about 45% of the height), short body, a silhouette that reads clearly at 32 pixels.
Background: one flat uniform colour #FF00FF (pure magenta) filling the whole canvas, no floor, no shadow, no scenery.
```

**Full de fotogrames:** el mateix prompt que Fabra, canviant el fotograma 8 per:
`(8) special attack: holds the parchment wheel above its head, spinning and glowing purple.`

### 3.3 Tirant lo Blanc · `tirant` · #B3261E

**Animal: ermini blanc amb armadura.** «Lo Blanc», animal heràldic i valent malgrat la mida.

**Retrat**

```
Image 1 is a style reference only: copy its medium, ink line work, watercolour washes, colour temperature, warm cream paper and lighting. Do not copy the person.
Create a portrait illustration of Tirant lo Blanc, the fictional knight hero of Joanot Martorell's 15th-century Valencian novel. Original design, not based on any actor: a young confident knight with short light-brown hair and a determined gaze, polished steel plate armour, a white surcoat over the breastplate and a red cape (#B3261E) on his shoulders. He holds a sword upright in front of his chest.
Framing: square 1:1, head-and-shoulders bust from mid-chest up, three-quarter view turned slightly to the right, eyes towards the viewer, top of the head about 10% below the top edge, same scale as Image 1.
Medium: hand-drawn dark ink outlines with soft watercolour washes on plain warm cream paper (#F3EBDD). Plain background, no frame, no text, no signature.
Include one small splash of blue ink, as in Image 1.
```

**Sprite mestre**

```
Image 2 is a style reference only (pixel size, outline, shading, palette treatment). Do not copy that character.
Create one pixel-art game character sprite.
Character: a brave white ermine knight inspired by Tirant lo Blanc. Snow-white fur with a black tail tip, small steel helmet with the visor up, steel breastplate over a white surcoat, red cape (#B3261E), holding a short sword.
Pose: idle, standing, body facing right in three-quarter side view, proud and ready.
Composition: one character, centred, full body visible, small empty margin. Aspect ratio 1:1.
Style: crisp retro pixel art (16-bit era), designed on a 32×32 pixel grid and upscaled with nearest-neighbour so every pixel is a sharp solid square. No anti-aliasing, no blur, no gradients, no noisy dithering, no text, no letters, no signature.
Palette: at most 16 flat colours. 1-pixel dark outline in #1A1D2E around the whole silhouette. Simple two-tone shading, light from the top left.
Proportions: chibi, big head (about 45% of the height), short body, a silhouette that reads clearly at 32 pixels.
Background: one flat uniform colour #FF00FF (pure magenta) filling the whole canvas, no floor, no shadow, no scenery.
```

**Full de fotogrames:** fotograma 8:
`(8) special attack: charges forward with the sword pointing ahead and the red cape flying behind.`

### 3.4 Mercè Rodoreda · `rodoreda` · #1D7A5C

**Animal: colom.** *La plaça del Diamant*. La flor recorda la seva passió pels jardins.

**Retrat**

```
Image 1 is a style reference only: copy its medium, ink line work, watercolour washes, colour temperature, warm cream paper and lighting. Do not copy the person.
Create a portrait illustration of the Catalan novelist Mercè Rodoreda, with a likeness based on her mid-20th-century photographs: short wavy dark hair, warm thoughtful expression, a dark dress with a deep green scarf (#1D7A5C). A grey pigeon perches on her shoulder and she holds a single red camellia.
Framing: square 1:1, head-and-shoulders bust from mid-chest up, three-quarter view turned slightly to the right, eyes towards the viewer, top of the head about 10% below the top edge, same scale as Image 1.
Medium: hand-drawn dark ink outlines with soft watercolour washes on plain warm cream paper (#F3EBDD). Plain background, no frame, no text, no signature.
Include one small splash of blue ink, as in Image 1.
```

**Sprite mestre**

```
Image 2 is a style reference only (pixel size, outline, shading, palette treatment). Do not copy that character.
Create one pixel-art game character sprite.
Character: a plump city pigeon inspired by Mercè Rodoreda. Soft blue-grey feathers, iridescent green neck (#1D7A5C), small pink feet, a little deep-green scarf, carrying a tiny red flower in its beak.
Pose: idle, standing, body facing right in three-quarter side view, gentle and alert.
Composition: one character, centred, full body visible, small empty margin. Aspect ratio 1:1.
Style: crisp retro pixel art (16-bit era), designed on a 32×32 pixel grid and upscaled with nearest-neighbour so every pixel is a sharp solid square. No anti-aliasing, no blur, no gradients, no noisy dithering, no text, no letters, no signature.
Palette: at most 16 flat colours. 1-pixel dark outline in #1A1D2E around the whole silhouette. Simple two-tone shading, light from the top left.
Proportions: chibi, big head (about 45% of the height), short body, a silhouette that reads clearly at 32 pixels.
Background: one flat uniform colour #FF00FF (pure magenta) filling the whole canvas, no floor, no shadow, no scenery.
```

**Full de fotogrames:** fotograma 8:
`(8) special attack: wings spread wide with a ring of tiny white doves flying around it.`

### 3.5 Jacint Verdaguer · `verdaguer` · #C2560C

**Animal: isard del Canigó.** L'animal del Pirineu, amb la flama del poema.

**Retrat**

```
Image 1 is a style reference only: copy its medium, ink line work, watercolour washes, colour temperature, warm cream paper and lighting. Do not copy the person.
Create a portrait illustration of the 19th-century Catalan poet and priest Jacint Verdaguer, with a likeness based on his historical photographs: round face, short dark hair, gentle eyes, black cassock with a white clerical collar. He holds a small burning torch whose orange flame (#C2560C) lights one side of his face.
Framing: square 1:1, head-and-shoulders bust from mid-chest up, three-quarter view turned slightly to the right, eyes towards the viewer, top of the head about 10% below the top edge, same scale as Image 1.
Medium: hand-drawn dark ink outlines with soft watercolour washes on plain warm cream paper (#F3EBDD). Plain background, no frame, no text, no signature.
Include one small splash of blue ink, as in Image 1.
```

**Sprite mestre**

```
Image 2 is a style reference only (pixel size, outline, shading, palette treatment). Do not copy that character.
Create one pixel-art game character sprite.
Character: a Pyrenean chamois (isard) inspired by the poet Jacint Verdaguer, standing upright. Tan coat with the typical dark and white face stripes, short hooked black horns, a short black cassock-like cape with a white collar, holding a small torch with an orange flame (#C2560C).
Pose: idle, standing, body facing right in three-quarter side view, calm and steady.
Composition: one character, centred, full body visible, small empty margin. Aspect ratio 1:1.
Style: crisp retro pixel art (16-bit era), designed on a 32×32 pixel grid and upscaled with nearest-neighbour so every pixel is a sharp solid square. No anti-aliasing, no blur, no gradients, no noisy dithering, no text, no letters, no signature.
Palette: at most 16 flat colours. 1-pixel dark outline in #1A1D2E around the whole silhouette. Simple two-tone shading, light from the top left.
Proportions: chibi, big head (about 45% of the height), short body, a silhouette that reads clearly at 32 pixels.
Background: one flat uniform colour #FF00FF (pure magenta) filling the whole canvas, no floor, no shadow, no scenery.
```

**Full de fotogrames:** fotograma 8:
`(8) special attack: rears up on its hind legs holding the torch high with a big orange flame.`

### 3.6 Ausiàs March · `march` · #2B8AC2

**Animal: falcó.** Ausiàs March va ser falconer major del rei Alfons el Magnànim; les ales fan de veles.

**Retrat**

```
Image 1 is a style reference only: copy its medium, ink line work, watercolour washes, colour temperature, warm cream paper and lighting. Do not copy the person.
Create a portrait illustration of Ausiàs March, the 15th-century Valencian knight and poet. No authentic portrait of him exists, so create an original, period-accurate design: a man in his forties with shoulder-length dark hair and a short beard, a deep blue doublet (#2B8AC2) with a small chaperon hat, and a leather falconer's glove on one hand with a peregrine falcon perched on it.
Framing: square 1:1, head-and-shoulders bust from mid-chest up, three-quarter view turned slightly to the right, eyes towards the viewer, top of the head about 10% below the top edge, same scale as Image 1.
Medium: hand-drawn dark ink outlines with soft watercolour washes on plain warm cream paper (#F3EBDD). Plain background, no frame, no text, no signature.
Include one small splash of blue ink, as in Image 1.
```

**Sprite mestre**

```
Image 2 is a style reference only (pixel size, outline, shading, palette treatment). Do not copy that character.
Create one pixel-art game character sprite.
Character: a peregrine falcon inspired by the poet Ausiàs March, standing on its feet. Slate-grey back, pale barred chest, yellow beak and feet, dark "moustache" marks under the eyes, wearing a small blue medieval chaperon hat and a short blue cloak (#2B8AC2).
Pose: idle, standing, body facing right in three-quarter side view, noble and sharp-eyed.
Composition: one character, centred, full body visible, small empty margin. Aspect ratio 1:1.
Style: crisp retro pixel art (16-bit era), designed on a 32×32 pixel grid and upscaled with nearest-neighbour so every pixel is a sharp solid square. No anti-aliasing, no blur, no gradients, no noisy dithering, no text, no letters, no signature.
Palette: at most 16 flat colours. 1-pixel dark outline in #1A1D2E around the whole silhouette. Simple two-tone shading, light from the top left.
Proportions: chibi, big head (about 45% of the height), short body, a silhouette that reads clearly at 32 pixels.
Background: one flat uniform colour #FF00FF (pure magenta) filling the whole canvas, no floor, no shadow, no scenery.
```

**Full de fotogrames:** fotograma 1–4 com a petits salts en lloc de passes, i fotograma 8:
`Row 1 is a hopping walk: (1) crouch, (2) small hop up, (3) landing, (4) crouch.` · `(8) special attack: wings spread wide like ship sails, with white wind lines around it.`

### 3.7 Miquel Costa i Llobera · `costa` · #2E7D32

**Animal: cabra salvatge mallorquina.** Viu als penya-segats de la Serra de Tramuntana, com el pi de Formentor.

**Retrat**

```
Image 1 is a style reference only: copy its medium, ink line work, watercolour washes, colour temperature, warm cream paper and lighting. Do not copy the person.
Create a portrait illustration of the Majorcan poet and priest Miquel Costa i Llobera (1854–1922), with a likeness based on his historical photographs: slim face, short dark hair, serious and gentle expression, black cassock with a white clerical collar. He holds a small sprig of Aleppo pine with a pine cone (#2E7D32 needles).
Framing: square 1:1, head-and-shoulders bust from mid-chest up, three-quarter view turned slightly to the right, eyes towards the viewer, top of the head about 10% below the top edge, same scale as Image 1.
Medium: hand-drawn dark ink outlines with soft watercolour washes on plain warm cream paper (#F3EBDD). Plain background, no frame, no text, no signature.
Include one small splash of blue ink, as in Image 1.
```

**Sprite mestre**

```
Image 2 is a style reference only (pixel size, outline, shading, palette treatment). Do not copy that character.
Create one pixel-art game character sprite.
Character: a Majorcan wild goat inspired by the poet Miquel Costa i Llobera, standing upright. Dark brown and black coat, long backward-curving horns, small beard, a short black cassock-like cape with a white collar, holding a small pine sprig with green needles (#2E7D32).
Pose: idle, standing, body facing right in three-quarter side view, sturdy and serene.
Composition: one character, centred, full body visible, small empty margin. Aspect ratio 1:1.
Style: crisp retro pixel art (16-bit era), designed on a 32×32 pixel grid and upscaled with nearest-neighbour so every pixel is a sharp solid square. No anti-aliasing, no blur, no gradients, no noisy dithering, no text, no letters, no signature.
Palette: at most 16 flat colours. 1-pixel dark outline in #1A1D2E around the whole silhouette. Simple two-tone shading, light from the top left.
Proportions: chibi, big head (about 45% of the height), short body, a silhouette that reads clearly at 32 pixels.
Background: one flat uniform colour #FF00FF (pure magenta) filling the whole canvas, no floor, no shadow, no scenery.
```

**Full de fotogrames:** fotograma 8:
`(8) special attack: stamps a hoof on the ground while green pine roots burst out around it.`

### 3.8 Maria Antònia Salvà · `salva` · #8A3BD1

**Animal: puput.** Ocell del camp mallorquí, amb l'espiga d'*Espigues en flor*.

**Retrat**

```
Image 1 is a style reference only: copy its medium, ink line work, watercolour washes, colour temperature, warm cream paper and lighting. Do not copy the person.
Create a portrait illustration of the Majorcan poet Maria Antònia Salvà (1869–1958), with a likeness based on her historical photographs: hair gathered in a low bun, calm and kind expression, a modest dark early-20th-century dress with a lace collar and a purple shawl (#8A3BD1). She holds a small bunch of golden wheat ears.
Framing: square 1:1, head-and-shoulders bust from mid-chest up, three-quarter view turned slightly to the right, eyes towards the viewer, top of the head about 10% below the top edge, same scale as Image 1.
Medium: hand-drawn dark ink outlines with soft watercolour washes on plain warm cream paper (#F3EBDD). Plain background, no frame, no text, no signature.
Include one small splash of blue ink, as in Image 1.
```

**Sprite mestre**

```
Image 2 is a style reference only (pixel size, outline, shading, palette treatment). Do not copy that character.
Create one pixel-art game character sprite.
Character: a hoopoe bird inspired by the poet Maria Antònia Salvà. Warm pinkish-orange body, black-and-white striped wings, a tall fan-shaped crest with black tips, long thin curved beak, a small purple shawl (#8A3BD1), carrying one golden wheat ear.
Pose: idle, standing, body facing right in three-quarter side view, graceful and bright.
Composition: one character, centred, full body visible, small empty margin. Aspect ratio 1:1.
Style: crisp retro pixel art (16-bit era), designed on a 32×32 pixel grid and upscaled with nearest-neighbour so every pixel is a sharp solid square. No anti-aliasing, no blur, no gradients, no noisy dithering, no text, no letters, no signature.
Palette: at most 16 flat colours. 1-pixel dark outline in #1A1D2E around the whole silhouette. Simple two-tone shading, light from the top left.
Proportions: chibi, big head (about 45% of the height), short body, a silhouette that reads clearly at 32 pixels.
Background: one flat uniform colour #FF00FF (pure magenta) filling the whole canvas, no floor, no shadow, no scenery.
```

**Full de fotogrames:** fotograma 8:
`(8) special attack: crest fully raised, singing, with small purple musical notes around it.`

### 3.9 Víctor Català · `catala` · #9C4A12

**Animal: teixó.** Solitari i de muntanya, com *Solitud*. El barret d'home recorda el pseudònim masculí de Caterina Albert.

**Retrat**

```
Image 1 is a style reference only: copy its medium, ink line work, watercolour washes, colour temperature, warm cream paper and lighting. Do not copy the person.
Create a portrait illustration of Caterina Albert, the Catalan writer who published as Víctor Català (1869–1966), with a likeness based on her historical photographs: hair gathered in a bun, strong and serious gaze, a dark high-collared dress and a rust-brown shawl (#9C4A12). She holds a writing quill.
Framing: square 1:1, head-and-shoulders bust from mid-chest up, three-quarter view turned slightly to the right, eyes towards the viewer, top of the head about 10% below the top edge, same scale as Image 1.
Medium: hand-drawn dark ink outlines with soft watercolour washes on plain warm cream paper (#F3EBDD). Plain background, no frame, no text, no signature.
Include one small splash of blue ink, as in Image 1.
```

**Sprite mestre**

```
Image 2 is a style reference only (pixel size, outline, shading, palette treatment). Do not copy that character.
Create one pixel-art game character sprite.
Character: a badger inspired by the writer Víctor Català, standing upright. Grey body, black-and-white striped face, wearing a small black bowler hat and a rust-brown coat (#9C4A12), holding a large wooden boomerang shaped like an apostrophe mark.
Pose: idle, standing, body facing right in three-quarter side view, determined and independent.
Composition: one character, centred, full body visible, small empty margin. Aspect ratio 1:1.
Style: crisp retro pixel art (16-bit era), designed on a 32×32 pixel grid and upscaled with nearest-neighbour so every pixel is a sharp solid square. No anti-aliasing, no blur, no gradients, no noisy dithering, no text, no letters, no signature.
Palette: at most 16 flat colours. 1-pixel dark outline in #1A1D2E around the whole silhouette. Simple two-tone shading, light from the top left.
Proportions: chibi, big head (about 45% of the height), short body, a silhouette that reads clearly at 32 pixels.
Background: one flat uniform colour #FF00FF (pure magenta) filling the whole canvas, no floor, no shadow, no scenery.
```

**Full de fotogrames:** fotograma 8:
`(8) special attack: throws the apostrophe boomerang in a spinning arc with motion lines.`

---

## 4. Si el resultat no surt bé

| Problema | Què escriure al torn següent |
|---|---|
| Píxels borrosos o amb vores suaus | `Redraw with hard-edged square pixels only, no anti-aliasing, no smoothing.` |
| Massa detall, sembla una il·lustració | `Simplify: fewer pixels, bigger shapes, as if drawn on a 32×32 grid.` |
| Els fotogrames tenen mides diferents | `Make the character exactly the same size and on the same ground line in all 8 cells.` |
| El personatge canvia entre fotogrames | `Keep the design from Image 1 identical in every frame; only the pose changes.` |
| Apareixen lletres o números | `Remove all text, letters and numbers.` |
| El fons no és pla | `Replace the background with one flat #FF00FF colour.` |
| Al retrat la persona no s'assembla | Puja una foto històrica de l'autor com a Image 2 i escriu: `Use Image 2 for the face likeness only.` |

## 5. Variant: ninots dels autors en lloc d'animals

Si prefereixes que el sprite sigui el mateix autor en versió ninot de cap gran, canvia el paràgraf `Character:` del sprite mestre per:

```
Character: a chibi pixel-art version of the person in Image 3 (the portrait), keeping their most recognisable features — hairstyle, glasses, beard, clothing and the object they hold.
```

i puja el retrat de l'autor com a Image 3.

## 6. Noms de fitxers

```
assets/
  originals/ fabra-retrat.jpg  fabra-fotogrames.png  …   (tal com surten de Nano Banana 3)
  retrats/   fabra.webp  llull.webp  tirant.webp  rodoreda.webp  verdaguer.webp
             march.webp  costa.webp  salva.webp   catala.webp
  sprites/   fabra.png  llull.png  …   (un full d'una fila de 8 fotogrames per autor)
```
