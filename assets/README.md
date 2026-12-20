# Gràfics

Gràfics dels autors. Els que encara no hi són es dibuixen amb codi (cercle amb inicials).

- `retrats/<id>.webp`: 384 × 384 px.
- `sprites/<id>.png`: una fila de 8 fotogrames de 128 px d'alçada (0-3 caminar, 4-5 repòs, 6 cop, 7 atac especial). Per afegir-ne un, cal la seva entrada a `SPRITES` dins `index.html`.
- `caps/<clau>.png`: sprites dels caps, amb el mateix format de 8 fotogrames que els autors però més resolució (el cos fa 256 px al full del Follet gran, 160 px al de la versió petita i 288 px als de la bruixa, el dimoni, el cíclop, el gegant i la mòpia). Per afegir-ne un, cal la seva entrada a `BOSS_SPRITES` i `BOSS_LOOK` dins `index.html`.
- `armes/<clau>.png`: sprites de les armes, en una fila de fotogrames. Els projectils es desen al doble de la mida que tenen al joc; els efectes que creixen amb el nivell (Espasa, Flama, Veles e vents, Pi, Rima), més grans. Per afegir-ne un, cal la seva entrada a `WEAPON_ART` dins `index.html` i el dibuix corresponent a `render`.
- `mapa/<clau>.png`: sprites del mapa (cofre, tret enemic i lletres d'experiència), al doble de la mida que tenen al joc o més. Es preparen amb `tools/sprites.py arma … --carpeta mapa` i es carreguen a `MART` dins `index.html`.

Per a cada imatge que s'hi afegeixi, anota aquí:

| Fitxer | Eina | Data | Feina de l'autor i processament |
|---|---|---|---|
| retrats/fabra.webp | Nano Banana 3 | 2026-12-16 | Generat per l'autor (unes 3 versions) i seleccionat entre elles; fa de referència d'estil per a la resta |
| retrats/llull.webp | Nano Banana 3 | 2026-12-16 | Generat per l'autor (unes 3 versions) amb el prompt de `docs/prompts-sprites.md` i seleccionat entre elles |
| retrats/tirant.webp | Nano Banana 3 | 2026-12-16 | Generat per l'autor (unes 3 versions) amb el prompt de `docs/prompts-sprites.md` i seleccionat entre elles |
| retrats/rodoreda.webp | Nano Banana 3 | 2026-12-16 | Generat per l'autor (unes 3 versions) amb el prompt de `docs/prompts-sprites.md` i seleccionat entre elles |
| sprites/fabra.png | Nano Banana 3 | 2026-12-16 | Animal acordat en el procés de disseny i aprovat per l'autor; generat per l'autor (unes 3 versions) i seleccionat entre elles; l'autor va demanar la correcció de la ploma als fotogrames 1–4; retall i alineació amb `tools/sprites.py` |
| sprites/llull.png | Nano Banana 3 | 2026-12-16 | Animal acordat en el procés de disseny i aprovat per l'autor; generat per l'autor (unes 3 versions) i seleccionat entre elles; retall i alineació amb `tools/sprites.py` |
| sprites/tirant.png | Nano Banana 3 | 2026-12-16 | Animal acordat en el procés de disseny i aprovat per l'autor; generat per l'autor (unes 3 versions) i seleccionat entre elles; retall i alineació amb `tools/sprites.py` |
| sprites/rodoreda.png | Nano Banana 3 | 2026-12-16 | Animal acordat en el procés de disseny i aprovat per l'autor; generat per l'autor (unes 3 versions) i seleccionat entre elles; fons magenta tret i retall amb `tools/sprites.py --magenta` |
| retrats/verdaguer.webp | Nano Banana 3 | 2026-12-17 | Generat per l'autor amb el prompt de `docs/prompts-sprites.md` i seleccionat; original `originals/verdaguer-retrat.png`; reducció amb `tools/sprites.py` |
| retrats/march.webp | Nano Banana 3 | 2026-12-17 | Generat per l'autor amb el prompt de `docs/prompts-sprites.md` i seleccionat; original `originals/march-retrat.png`; reducció amb `tools/sprites.py` |
| retrats/costa.webp | Nano Banana 3 | 2026-12-17 | Generat per l'autor amb el prompt de `docs/prompts-sprites.md` i seleccionat; original `originals/llobera-retrat.png`; reducció amb `tools/sprites.py` |
| sprites/verdaguer.png | Nano Banana 3 | 2026-12-17 | Animal acordat en el procés de disseny i aprovat per l'autor; generat per l'autor (sprite mestre `originals/verdaguer-sprite.png` i full `originals/verdaguer-fotogrames.png`); fons magenta tret i retall amb `tools/sprites.py --magenta` |
| sprites/march.png | Nano Banana 3 | 2026-12-17 | Animal acordat en el procés de disseny i aprovat per l'autor; generat per l'autor (sprite mestre `originals/march-sprite.png` i full `originals/march-fotogrames.png`, que camina a salts); fons magenta tret i retall amb `tools/sprites.py --magenta --salt` |
| armes/dicc.png | Nano Banana 3 | 2026-12-17 | Disseny de l'autor (llibre vermell amb una Ç); generat per l'autor amb el prompt de `docs/prompts-armes.md`; original `originals/arma-dicc.png`; fons magenta tret, retall i reducció amb `tools/sprites.py arma` |
| armes/roda.png | Nano Banana 3 | 2026-12-17 | Disseny de l'autor (disc de fusta amb les lletres A, R, S, M, G, N); generat per l'autor amb el prompt de `docs/prompts-armes.md`; original `originals/ars-magna-disc.png`; fons magenta tret, retall i reducció amb `tools/sprites.py arma` |
| armes/espasa.png | Nano Banana 3 | 2026-12-17 | Disseny de l'autor (tall circular vermell sang que s'engruixeix del principi al final; 4 fotogrames); generat per l'autor amb el prompt de `docs/prompts-armes.md`; original `originals/tirant-espasa-arma.png`; fons magenta tret, retall i reducció amb `tools/sprites.py arma` (`--graella 4x1`) |
| armes/coloms.png | Nano Banana 3 | 2026-12-17 | Disseny de l'autor (colom blanc i gris amb les ales obertes i una rosa al bec; 2 fotogrames d'aleteig); generat per l'autor amb el prompt de `docs/prompts-armes.md`; original `originals/colom-arma.png`; fons magenta tret, retall i reducció amb `tools/sprites.py arma` (`--graella 2x1`) |
| armes/accents.png | Nano Banana 3 | 2026-12-17 | Disseny de l'autor (accent obert (`) i accent tancat (´) de color verd bosc); generat per l'autor amb el prompt de `docs/prompts-armes.md`; original `originals/accents-obert-tancat-arma.png`; fons magenta tret, retall i reducció amb `tools/sprites.py arma` (`--graella 2x1`) |
| armes/punt.png | Nano Banana 3 | 2026-12-17 | Disseny de l'autor (punt volat daurat amb ales petites; 2 fotogrames d'aleteig); generat per l'autor amb el prompt de `docs/prompts-armes.md`; original `originals/punt-volat-arma.png`; fons magenta tret, retall i reducció amb `tools/sprites.py arma` (`--graella 2x1`) |
| armes/flama.png (versió 1, ja no s'usa) | Nano Banana 3 | 2026-12-17 | Disseny de l'autor (muntanyes calcàries en flames en cercle i el Canigó nevat enmig, que se salva; 4 fotogrames); generat per l'autor amb el prompt de `docs/prompts-armes.md`; original `originals/flama-canigo-arma-v1.png` (recuperat del repositori de GitHub, perquè la versió 2 es va desar amb el mateix nom); l'autor la va substituir el 18-12-2026 per massa gran i invasiva |
| armes/flama.png (versió 2) | Nano Banana 3 | 2026-12-18 | Disseny de l'autor (una muntanya imponent, el Canigó, amb una foguera al cim com a far d'esperança, i roques al voltant); generat per l'autor amb el prompt de l'apartat 4.7 bis de `docs/prompts-armes.md`; original `originals/flama-canigo-arma.png`; fons magenta tret, retall i reducció amb `tools/sprites.py arma` (`--graella 2x2`) |
| sprites/costa.png | Nano Banana 3 | 2026-12-18 | Animal acordat en el procés de disseny i aprovat per l'autor (cabra salvatge mallorquina); generat per l'autor; original `originals/llobera-fotogrames.png`; fons magenta tret i retall amb `tools/sprites.py --magenta` |
| retrats/salva.webp | Nano Banana 3 | 2026-12-18 | Generat per l'autor amb el prompt de `docs/prompts-sprites.md` i seleccionat; original `originals/salva-retrat.png`; reducció amb `tools/sprites.py` |
| sprites/salva.png | Nano Banana 3 | 2026-12-18 | Animal acordat en el procés de disseny i aprovat per l'autor (puput); generat per l'autor; original `originals/salva-fotogrames.png`; fons magenta tret amb `tools/sprites.py --magenta --estricte` (el mode normal hauria esborrat el fulard lila i les notes musicals) |
| retrats/catala.webp | Nano Banana 3 | 2026-12-18 | Generat per l'autor amb el prompt de `docs/prompts-sprites.md` i seleccionat; original `originals/catala-retrat.png`; reducció amb `tools/sprites.py` |
| sprites/catala.png | Nano Banana 3 | 2026-12-18 | Animal acordat en el procés de disseny i aprovat per l'autor (teixó); generat per l'autor; original `originals/catala-fotogrames.png`; fons magenta tret i retall amb `tools/sprites.py --magenta` |
| caps/follet.png | Nano Banana 3 | 2026-12-18 | Cap del folklore (el Follet, versió gran); generat per l'autor; original `originals/follet-fotogrames.png`; fons magenta tret i retall amb `tools/sprites.py full --magenta --carpeta caps --cos 256` |
| caps/follet-petit.png | Nano Banana 3 | 2026-12-18 | Cap del folklore (el Follet, versió petita, per a la fase 2, quan es multiplica); generat per l'autor; original `originals/follet-small-fotogrames.png`; fons magenta tret i retall amb `tools/sprites.py full --magenta --carpeta caps --cos 160` |
| (sense fitxer al joc) | Nano Banana 3 | 2026-12-18 | Retrat del Follet, generat per l'autor; original `originals/follet-retrat.png`. Encara no s'usa enlloc: l'autor el reserva per a una enciclopèdia de criatures |
| caps/bruixa.png | Nano Banana 3 | 2026-12-20 | Cap del folklore (la bruixa); generat per l'autor; original `originals/bruixa-fotogrames.png`; fons magenta tret i retall amb `tools/sprites.py full --magenta --carpeta caps --cos 288` |
| caps/dimoni.png | Nano Banana 3 | 2026-12-20 | Cap del folklore (el dimoni); generat per l'autor; original `originals/dimoni-fotogrames.png`; fons magenta tret i retall amb `tools/sprites.py full --magenta --carpeta caps --cos 288` |
| caps/ciclop.png | Nano Banana 3 | 2026-12-20 | Cap del folklore (el cíclop); generat per l'autor; original `originals/ciclop-fotogrames.png`; fons magenta tret i retall amb `tools/sprites.py full --magenta --carpeta caps --cos 288` |
| caps/gegant.png | Nano Banana 3 | 2026-12-20 | Cap del folklore (el gegant); generat per l'autor; original `originals/gegant-fotogrames.png`; fons magenta tret i retall amb `tools/sprites.py full --magenta --carpeta caps --cos 288` |
| caps/mopia.png | Nano Banana 3 | 2026-12-20 | Cap del folklore (la mòpia); generat per l'autor; original `originals/mopia-fotogrames.png`; fons magenta tret i retall amb `tools/sprites.py full --magenta --carpeta caps --cos 288` |
| (sense fitxer al joc) | Nano Banana 3 | 2026-12-18 | Retrat de la bruixa, generat per l'autor; original `originals/bruixa-retrat.png`. Encara no s'usa enlloc: es reserva per a l'enciclopèdia de criatures |
| (sense fitxer al joc) | Nano Banana 3 | 2026-12-20 | Retrat del dimoni, generat per l'autor; original `originals/dimoni-retrat.png`. Encara no s'usa enlloc: es reserva per a l'enciclopèdia de criatures |
| (sense fitxer al joc) | Nano Banana 3 | 2026-12-20 | Retrat del cíclop, generat per l'autor; original `originals/ciclop-retrat.png`. Encara no s'usa enlloc: es reserva per a l'enciclopèdia de criatures |
| (sense fitxer al joc) | Nano Banana 3 | 2026-12-20 | Retrat del gegant, generat per l'autor; original `originals/gegant-retrat.png`. Encara no s'usa enlloc: es reserva per a l'enciclopèdia de criatures |
| (sense fitxer al joc) | Nano Banana 3 | 2026-12-20 | Retrat de la mòpia, generat per l'autor; original `originals/mopia-retrat.png`. Encara no s'usa enlloc: es reserva per a l'enciclopèdia de criatures |
| armes/veles.png i armes/veles-objecte.png | Nano Banana 3 | 2026-12-17 | Disseny de l'autor (ventall que genera una ràfega de vent en con; 4 fotogrames); generat per l'autor amb el prompt de `docs/prompts-armes.md`; original `originals/veles-vents-arma.png`; fons magenta tret, retall i reducció amb `tools/sprites.py arma` (`--graella 2x2 --separa-esquerra`: el ventall es desa a part perquè no creixi amb l'abast del vent) |
| armes/pi.png | Nano Banana 3 | 2026-12-17 | Disseny de l'autor (arrels marrons enmig d'una base verda circular; 4 fotogrames); generat per l'autor amb el prompt de `docs/prompts-armes.md`; original `originals/pi-arrels-arma.png`; fons magenta tret, retall i reducció amb `tools/sprites.py arma` (`--graella 2x2`) |
| armes/rima.png | Nano Banana 3 | 2026-12-17 | Disseny de l'autor (llamp de tempesta groc i blau cel; 3 variants); generat per l'autor amb el prompt de `docs/prompts-armes.md`; original `originals/llamp-arma.png`; fons magenta tret, retall i reducció amb `tools/sprites.py arma` (`--graella 1x3 --sense-retall`) |
| armes/apos.png | Nano Banana 3 | 2026-12-17 | Disseny de l'autor (apòstrof normatiu taronja en forma de boomerang); generat per l'autor amb el prompt de `docs/prompts-armes.md`; original `originals/apostrof-arma.png`; fons magenta tret, retall i reducció amb `tools/sprites.py arma` |
| armes/guio.png | Nano Banana 3 | 2026-12-18 | Disseny de l'autor (llança amb pal platejat i una punta daurada a cada extrem); generat per l'autor amb el prompt de `docs/prompts-armes.md`; original `originals/spear-arma.png`; fons magenta tret, retall i reducció amb `tools/sprites.py arma` |
| mapa/cofre.png | Nano Banana 3 | 2026-12-20 | Disseny de l'autor (bagul de fusta amb detalls d'or); generat per l'autor amb el prompt de `docs/prompts-mapa.md`; original `originals/mapa-cofre.png`; fons magenta tret, retall i reducció amb `tools/sprites.py arma … 84 --carpeta mapa` |
| mapa/foc.png | Nano Banana 3 | 2026-12-20 | Disseny de l'autor (petita bola de foc vermella i taronja; 2 fotogrames); generat per l'autor amb el prompt de `docs/prompts-mapa.md`; original `originals/mapa-foc.png`; fons magenta tret, retall i reducció amb `tools/sprites.py arma … 72 --graella 2x1 --carpeta mapa` |
| mapa/lletres.png | Nano Banana 3 | 2026-12-20 | Especificació de l'autor (tres cercles d'experiència, blau, verd i groc, més originals); disseny de tecles de màquina d'escriure proposat per Claude; generat per l'autor amb el prompt de `docs/prompts-mapa.md`; original `originals/mapa-lletres.png`; fons magenta tret, retall i reducció amb `tools/sprites.py arma … 64 --graella 3x1 --retall-propi --carpeta mapa` (cada fitxa amb la seva caixa) |
| (encara sense fitxer al joc) | Nano Banana 3 | 2026-12-20 | Portal (arc de mig punt clàssic amb remolí daurat i blanc), disseny de l'autor; generat per l'autor amb el prompt de `docs/prompts-mapa.md`; original `originals/mapa-portal.png`. Pendent del disc del remolí (`docs/prompts-mapa.md`, apartat 4.1 bis) |

Les imatges originals, tal com les va generar l'eina, són a `originals/`.

## Com s'han triat els animals

Els animals de cada autor surten de referències literàries i culturals conegudes (per exemple, Na Renart del *Llibre de les bèsties* de Llull o els coloms de *La plaça del Diamant*). Es van concretar en converses de disseny entre l'autor i Claude (Anthropic) i l'autor els va aprovar.

## Retocs fets a mà

Cap, de moment. Anoteu-los aquí si se'n fan.

## Com afegir un autor nou

```
python tools/sprites.py full el-meu-full.png verdaguer            # fons transparent
python tools/sprites.py full el-meu-full.png verdaguer --magenta  # fons #FF00FF
python tools/sprites.py retrat el-meu-retrat.jpg verdaguer
```

L'eina escriu la línia que cal afegir a `SPRITES` i `PORTRAITS` dins `index.html`.

## Recursos de tercers

Només s'hi admeten recursos amb llicència lliure (decisió de l'autor, 17-12-2026: per als gràfics, només CC0). Cada recurs s'anota aquí amb el text de la seva llicència al costat.

| Fitxer | Recurs | Autor | Origen | Llicència | Data |
|---|---|---|---|---|---|
| fonts/AtkinsonHyperlegibleNext.ttf | Tipografia Atkinson Hyperlegible Next (fitxer variable, gruixos 200–800), sense modificar | Braille Institute i col·laboradors («The Atkinson Hyperlegible Next Project Authors») | github.com/google/fonts (carpeta `ofl/atkinsonhyperlegiblenext`) | SIL Open Font License 1.1 (`fonts/OFL.txt`) | 2026-12-17 |
| terra/*.png (10 fitxers) | Terres de cada època: blocs de 8 × 8 rajoles de 16 px (128 × 128 px), compostos amb `tools/sprites.py terres tools/terres.json`. Les rajoles les va triar l'autor en una làmina de mostra; la composició és de Claude | Kenney (kenney.nl) · Roguelike RPG Pack, Tiny Dungeon i RPG Urban Pack | opengameart.org/content/roguelikerpg-pack · /tiny-dungeon · /rpg-urban-pack | CC0 1.0 (`llicencies/kenney-roguelike-rpg-pack.txt`, `kenney-tiny-dungeon.txt`, `kenney-rpg-urban-pack.txt`) | 2026-12-17 |
| ui/marc-*.png (6 fitxers) | Marcs de 9 trossos: paraules (panel-border-009), elits (012), caps (020), gran cap i prejudicis (024), HUD (014) i menús (014 tenyit de #1a1d2e). Fets amb `tools/sprites.py ui tools/ui.json` | Kenney (kenney.nl) · Fantasy UI Borders | opengameart.org/content/fantasy-ui-borders | CC0 1.0 (`llicencies/kenney-fantasy-ui-borders.txt`) | 2026-12-17 |
| ui/fx-orbe.png, ui/fx-foc.png | Halo dels trets enemics (circle_05, 64 px) i foc de les fogueres del Dimoni (fire_01, 96 px), passats de blanc sobre negre a blanc amb transparència | Kenney (kenney.nl) · Particle Pack | opengameart.org/content/particle-pack-80-sprites | CC0 1.0 (`llicencies/kenney-particle-pack.txt`) | 2026-12-17 |

Els paquets es van baixar d'OpenGameArt perquè kenney.nl no permet la baixada automàtica; són els mateixos fitxers i la mateixa llicència. Cada zip porta el seu `License.txt`, copiat a `llicencies/`.
