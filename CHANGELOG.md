# Registre de canvis

## [0.2.0-dev] · en desenvolupament

Decisions de disseny de l'autor (vegeu `docs/disseny.md`):

- Armes fins al nivell 10 i toms fins a 10 vegades; recompenses a l'atzar (vida, tinta o vitalitat) quan tot és al màxim.
- Pacte amb el Follet: tres toms diferents a canvi d'un espai d'arma (fins a 9) i una arma nova al mapa.
- Més enemics en pantalla segons la capacitat del dispositiu, més resistents com més nivell té el jugador.
- Sis comportaments d'enemic nous.
- Caps del folklore català: follet, bruixa, dimoni, mòpia, cíclop i gegant.
- 115 paraules en 10 categories d'error (abans 27).

- Retrats a les cartes de selecció i a la pantalla final: Fabra, Llull, Tirant i Rodoreda.
- Sprites animats al camp de joc en lloc del cercle amb inicials (mussol, guineu, ermini i colom): caminar, repòs, cop rebut i atac especial, amb gir cap a l'esquerra.
- Tots els cossos es mostren a la mateixa alçada, encara que l'atac especial tingui efectes per sobre del cap.
- Eina `tools/sprites.py` per processar fulls de fotogrames i retrats (també amb fons magenta).
- Si un autor encara no té gràfics, el joc fa servir el cercle de sempre.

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
