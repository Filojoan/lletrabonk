# Registre de canvis

## [0.2.0-dev] · en desenvolupament

Decisions de disseny de l'autor (vegeu `docs/disseny.md`):

- Armes fins al nivell 10 i toms fins a 10 vegades; recompenses a l'atzar (vida, tinta o vitalitat) quan tot és al màxim.
- Pacte amb el Follet: tres toms diferents a canvi d'un espai d'arma (fins a 9) i una arma nova al mapa.
- Més enemics en pantalla segons la capacitat del dispositiu, més resistents com més nivell té el jugador.
- Sis comportaments d'enemic nous.
- Caps del folklore català: follet, bruixa, dimoni, mòpia, cíclop i gegant.
- 115 paraules en 10 categories d'error (abans 27).
- Concordança de nombre als textos de les armes («1 foc», «1 apòstrof», «1 guionet»…).
- `CLAUDE.md` amb totes les regles i decisions del projecte, i eina `tools/paraules.js` per regenerar `docs/paraules.md`.

- Retrats a les cartes de selecció i a la pantalla final: Fabra, Llull, Tirant i Rodoreda.
- Sprites animats al camp de joc en lloc del cercle amb inicials (mussol, guineu, ermini i colom): caminar, repòs, cop rebut i atac especial, amb gir cap a l'esquerra.
- Tots els cossos es mostren a la mateixa alçada, encara que l'atac especial tingui efectes per sobre del cap.
- Eina `tools/sprites.py` per processar fulls de fotogrames i retrats (també amb fons magenta).
- Si un autor encara no té gràfics, el joc fa servir el cercle de sempre.
- Retrats de Verdaguer, Ausiàs March i Costa i Llobera; sprites animats de Verdaguer (isard) i March (falcó).
- Primers sprites d'arma: el Diccionari normatiu (llibre vermell amb una Ç) i la Roda de l'Ars Magna (disc de fusta amb A, R, S, M, G, N). Si no carreguen, es dibuixen les formes de sempre.
- `tools/sprites.py`: ordre `arma` per processar sprites d'arma i opció `--salt` per a personatges que caminen a salts.
- Sprites de nou armes més, segons el disseny de l'autor: Espasa de Tirant (tall animat), Coloms de la plaça (amb una rosa al bec), Accents oberts i tancats, Punt volat, Flama del Canigó, Veles e vents (ventall i ràfega), Pi de Formentor (arrels que creixen), Rima consonant (llamp) i Apòstrof boomerang. Només el Guionet manté la forma antiga.
- Els accents ja no giren en volar, perquè es distingeixi l'obert del tancat.
- `tools/sprites.py arma` processa fulls de diversos fotogrames (`--graella`), cel·les senceres (`--sense-retall`) i objectes separats (`--separa-esquerra`); l'amplada indicada és ara la del fitxer final.

Documentació:

- `docs/llista-sprites.md`: inventari dels atacs, el portal i els objectes que es redibuixaran en pixel art.
- `docs/prompts-armes.md`: prompts de Nano Banana 3 per als sprites de les 12 armes, a partir del disseny de l'autor.
- README: versió en curs, com baixar el joc amb la carpeta `assets/`, crèdit de Nano Banana 3 per als gràfics i correcció de «recols» → «reculls».
- `docs/prompts-sprites.md`: rutes correctes dels originals (`assets/originals/`) i dels fitxers del joc (`.webp` per als retrats).
- Norma de referència: l'IEC (decisió de l'autor, vegeu `docs/disseny.md`).

## [0.1.0-alpha] · 2026-12-16

Primera versió pública.

- Capítols de 6 minuts amb tres caps i portal al capítol següent; el progrés (nivell, armes, toms, vitalitat) es conserva entre capítols.
- Temps afegit exponencial quan s'acaba el rellotge, amb multiplicadors d'experiència i tinta.
- Vitalitat de la llengua i 11 objectes de mapa (6 beneficiosos, 5 tractes perjudicials que es poden acceptar o rebutjar).
- 9 autors, 12 armes, 16 toms i 4 caps amb patrons i segona fase.
- Biblioteca de millores permanents, glossari de correccions, desament local i codi d'exportació.
- Pantalla de crèdits i llicència.
- Tipografies del sistema: el joc ja no carrega cap tipografia externa i funciona del tot sense connexió.

## Versions internes anteriors

- **Prototip 2** (2026-12-16): capítols, caps, portal, temps afegit, vitalitat i objectes.
- **Prototip 1** (2026-12-15): bucle bàsic, 5 autors, 7 armes, capítols seleccionables.
