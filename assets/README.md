# Gràfics

Gràfics dels autors. Els que encara no hi són es dibuixen amb codi (cercle amb inicials).

- `retrats/<id>.webp`: 384 × 384 px.
- `sprites/<id>.png`: una fila de 8 fotogrames de 128 px d'alçada (0-3 caminar, 4-5 repòs, 6 cop, 7 atac especial). Per afegir-ne un, cal la seva entrada a `SPRITES` dins `index.html`.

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
