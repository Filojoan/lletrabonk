# Gràfics

Gràfics dels autors. Els que encara no hi són es dibuixen amb codi (cercle amb inicials).

- `retrats/<id>.webp`: 384 × 384 px.
- `sprites/<id>.png`: una fila de 8 fotogrames de 128 px d'alçada (0-3 caminar, 4-5 repòs, 6 cop, 7 atac especial). Per afegir-ne un, cal la seva entrada a `SPRITES` dins `index.html`.
- `armes/<clau>.png`: sprites de les armes, en una fila de fotogrames. Els projectils es desen al doble de la mida que tenen al joc; els efectes que creixen amb el nivell (Espasa, Flama, Veles e vents, Pi, Rima), més grans. Per afegir-ne un, cal la seva entrada a `WEAPON_ART` dins `index.html` i el dibuix corresponent a `render`.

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
| armes/flama.png | Nano Banana 3 | 2026-12-17 | Disseny de l'autor (muntanyes calcàries en flames en cercle i el Canigó nevat enmig, que se salva; 4 fotogrames); generat per l'autor amb el prompt de `docs/prompts-armes.md`; original `originals/flama-canigo-arma.png`; fons magenta tret, retall i reducció amb `tools/sprites.py arma` (`--graella 2x2`) |
| armes/veles.png i armes/veles-objecte.png | Nano Banana 3 | 2026-12-17 | Disseny de l'autor (ventall que genera una ràfega de vent en con; 4 fotogrames); generat per l'autor amb el prompt de `docs/prompts-armes.md`; original `originals/veles-vents-arma.png`; fons magenta tret, retall i reducció amb `tools/sprites.py arma` (`--graella 2x2 --separa-esquerra`: el ventall es desa a part perquè no creixi amb l'abast del vent) |
| armes/pi.png | Nano Banana 3 | 2026-12-17 | Disseny de l'autor (arrels marrons enmig d'una base verda circular; 4 fotogrames); generat per l'autor amb el prompt de `docs/prompts-armes.md`; original `originals/pi-arrels-arma.png`; fons magenta tret, retall i reducció amb `tools/sprites.py arma` (`--graella 2x2`) |
| armes/rima.png | Nano Banana 3 | 2026-12-17 | Disseny de l'autor (llamp de tempesta groc i blau cel; 3 variants); generat per l'autor amb el prompt de `docs/prompts-armes.md`; original `originals/llamp-arma.png`; fons magenta tret, retall i reducció amb `tools/sprites.py arma` (`--graella 1x3 --sense-retall`) |
| armes/apos.png | Nano Banana 3 | 2026-12-17 | Disseny de l'autor (apòstrof normatiu taronja en forma de boomerang); generat per l'autor amb el prompt de `docs/prompts-armes.md`; original `originals/apostrof-arma.png`; fons magenta tret, retall i reducció amb `tools/sprites.py arma` |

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
