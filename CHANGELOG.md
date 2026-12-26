# Registre de canvis

## [0.2.0-dev] · en desenvolupament

**Fluïdesa i visibilitat (26-12-2026):** observació de l'autor (vegeu `docs/disseny.md`).
- El joc anava lent a Chrome, Brave i Edge quan hi havia molts elements en pantalla, fins i tot en ordinadors potents. La causa era la manera de pintar el terra, i ja està corregida.
- Els trets enemics es veuen sempre: van damunt de tot i tenen una vora blanca i fosca.
- Els focs de la Flama del Canigó es tornen més transparents com més n'hi ha, i no es dibuixen més de 120 números de dany alhora.
- Si un dispositiu va lent, el joc abaixa sol el detall dels gràfics abans de reduir el nombre d'enemics.

**Segon i tercer prejudicis, el talp i la rata (26-12-2026):** idees i textos de l'autor (vegeu `docs/disseny.md`).
- Al final del capítol II, un talp («Girar la llengua per “educació”»), amb tres atacs especials: «Ona sonora» (atordeix i desorienta), «Forat a terra» (surt de sota els peus del jugador) i «Arenes movedisses» (xuclen cap al centre).
- Al final del capítol III, una rata («El català és una llengua minoritària»): «Tret de virus» (es repliquen i infecten), «Rapinyada» (un con davant la rata) i «La plaga» (una horda de rates que només deixa un forat).
- En vèncer-los, el joc mostra l'explicació de l'autor. Tots els gràfics són imatges de l'autor.

**Primer prejudici, «La utilitat» (25-12-2026):** idea de l'autor (vegeu `docs/disseny.md`).
- El prejudici «Hi ha llengües més útils que d'altres» és una aranya, al final del capítol I, amb tres atacs especials: «No ets útil» (anell de foc que s'ha de travessar esquivant), «Teranyina lingüística» (teranyines que alenteixen) i «Fil d'aranya» (un fil que es trenca corrent). Entremig, llança bolles de teranyina.
- En vèncer-la, el joc mostra l'explicació escrita per l'autor. També es pot rellegir a la pantalla «Prejudicis».
- El combat dura més, els cops no maten fàcilment i ningú no la pot vèncer sense haver vist els tres atacs.
- La sala del prejudici és més gran: 1500 × 1000.
- L'aranya i tots els seus atacs tenen imatges de l'autor: teranyines, bolles, anell de flames, corda, lligams i capoll.

**Dificultat (23-12-2026):** observació de l'autor (vegeu `docs/disseny.md`).
- Cap cop no treu més del 65% de la vida màxima. Abans, els grans caps podien matar d'un sol cop un jugador amb tota la vida.
- El joc és una mica més fàcil als capítols alts: les marques d'abans i d'ara no són del tot comparables.

**Terres, elements sòlids i menús nous (23-12-2026):** petició i tria de l'autor (vegeu `docs/disseny.md`).
- *Terres:* cada època té un terra nou, més gran i amb més detall, sense el vel blanc que l'apagava.
- *Elements sòlids:* arbres, roques, columnes, fonts, bancs… aturen el jugador i els enemics. Els trets, les armes i els caps hi passen.
- *Menús:* aspecte de manuscrit antic, amb pergamí, marc ornamentat i botons de cuir. La disposició és la mateixa.
- *Llegibilitat:* textos dels menús amb prou contrast sobre el pergamí i botons desactivats que es poden llegir. Al mòbil, la taula de la classificació ja no surt de la pantalla.
- *Crèdits:* s'admeten recursos amb llicència CC0, CC-BY i OGA-BY, citant sempre els autors: LPC Revised, ambientCG i Kenney.

**300 paraules (23-12-2026):** petició de l'autor (vegeu `docs/disseny.md`).
- La llista d'errors passa de 113 a 300 paraules, repartides entre les deu categories.
- `docs/paraules.md` explica què vol dir el signe de cada categoria.

**Cops mestres i recompte d'errors (23-12-2026):** decisions de l'autor (vegeu `docs/disseny.md`).
- L'atac especial es diu ara **cop mestre**, i cada autor en té un de propi: discs gegants (Llull), càrrega (Tirant), coloms (Rodoreda), focs (Verdaguer), onades de vent (March), arrels que curen (Costa i Llobera), un llamp de 40 salts (Salvà) i el temps aturat (Víctor Català). Fabra continua corregint tota la pantalla, ara amb el doble d'experiència. L'explicació surt a la fitxa de cada autor.
- «Errors corregits» només compta paraules: ja no hi sumen la «b» i la «v» soltes ni els caps, i ara hi compten els rètols i la publicitat corregits.
- *Llengua:* «boutique» i «mozzarella» surten de la llista d'errors, perquè són al diccionari de l'IEC (113 paraules). A la pausa, «esquiva» passa a «evasió».

**Revisió general del joc (22-12-2026):** errors, seguretat, càrrega i gràfics (vegeu `docs/disseny.md`).
- *Partides i progrés:*
  - Si es tanca la pestanya a mitja partida, ja no es perd la tinta, el glossari ni la classificació: es cobren en tornar a obrir el joc.
  - Amb dues pestanyes obertes, una ja no esborra el progrés de l'altra ni en tanca el compte.
  - Un error temporal del servidor ja no fa perdre la partida: es torna a enviar.
  - El missatge del final ja no diu que no hi ha connexió quan la partida s'ha desat bé.
- *Comoditat:*
  - El personatge continua caminant després de triar una carta, i un segon dit ja no pren el control de la palanca.
  - Els portàtils amb pantalla tàctil comencen en mode d'ordinador.
  - Opció nova «Menys moviment». Avís quan un tom o una millora de la Biblioteca ja és al topall.
  - Si es toquen alhora el Diccionari i un tracte, ja no es perd la tria del Diccionari.
- *Classificació:* al «Capítol més alt», els empats es resolen a favor de qui hi arriba abans.
- *Gràfics:* decoració dispersa a cada terra, paraules amb peus i un signe que n'indica la categoria, pas de pàgina entre capítols, vora vermella amb poca vida, lluïssor daurada a les armes de nivell 10 i textos daurats més foscos, que es llegeixen millor.
- *Càrrega:* les imatges ocupen 2,4 MB en lloc de 8,7, i les dels caps només es baixen quan s'acosta el seu capítol.
- *Seguretat:* les funcions del joc ja no es poden cridar des de la consola del navegador; política de seguretat de contingut; un codi de desament maliciós ja no pot penjar el joc ni afegir paraules falses al glossari.
- *Llengua:* «vénen» → «venen» (ortografia de l'IEC).
- *Codi:* el joc se separa en fitxers (`js/` i `css/`), sense compilació, i hi ha proves automàtiques (`tools/prova.js`).

**Foguera del Dimoni i bassal de la Bruixa (21-12-2026):** imatges de l'autor (vegeu `docs/disseny.md`).
- Les fogueres del Dimoni són ara un cercle de terra cremada amb esquerdes de lava i flames a la vora, i les àrees verdes de la Bruixa, un bassal de beuratge verinós que bull. Totes dues estan animades.
- El dibuix coincideix amb la zona on fan mal. L'avís d'abans (el cercle discontinu) no canvia.

**Atacs de fase del Follet, la Bruixa i el Dimoni (21-12-2026):** idees de l'autor (vegeu `docs/disseny.md`).
- El Follet toca la flauta: s'atura i les paraules properes corren cap a ell més ràpides. Quan es triplica, els tres follets petits són més ràpids i cadascun toca la flauta pel seu compte.
- La Bruixa fa aparèixer àrees verdes al seu voltant, que fan mal si el jugador hi és dins. A la fase 2 en fa més i és més ràpida.
- El Dimoni, a la fase 2, fa el doble de mal amb tots els atacs i les fogueres són més grans.
- Els atacs d'abans es mantenen.

**Prompt de l'àrea verda de la Bruixa (21-12-2026):** petició de l'autor.
- `docs/prompts-mapa.md`, apartat 4.6: prompt de Nano Banana 3 per a les àrees verdes de la Bruixa (bassal de beuratge verinós que bull, 4 fotogrames). Encara no hi ha cap canvi al joc.

**Prompt de la foguera del Dimoni (21-12-2026):** petició de l'autor.
- `docs/prompts-mapa.md`, apartat 4.5: prompt de Nano Banana 3 per a les àrees de foc que deixa el Dimoni (terra cremada amb esquerdes de lava i flames a la vora, 4 fotogrames). Encara no hi ha cap canvi al joc.

**Títol nou (21-12-2026):** imatge de l'autor (vegeu `docs/disseny.md`).
- El menú i la benvinguda mostren el títol dibuixat de la proposta 3: «Lletra» en blau i «bonk» en vermell dins una estrella de còmic, picada pel diccionari de la Ç. Si la imatge no carrega, torna el títol en text.

**Portal i objectes del mapa nous (21-12-2026):** imatges de l'autor (vegeu `docs/disseny.md`).
- El portal és un arc de mig punt de pedra; el remolí daurat i blanc gira a dins.
- Els 13 objectes del mapa tenen dibuix nou. El Rètol i la Publicitat s'allarguen segons la paraula; l'Arma del Follet és una soca amb un drap de retalls i, a sobre, l'arma que deixa.
- Nova versió de les fitxes de les lletres d'experiència.

**Cofre, tret enemic i lletres d'experiència nous (20-12-2026):** imatges de l'autor (vegeu `docs/disseny.md`).
- El cofre és un bagul de fusta amb detalls d'or; el tret enemic, una bola de foc que gira cap on va (sense el «!»); les lletres, tecles de màquina d'escriure blaves, verdes i daurades.
- Les fitxes de les lletres són una mica més grans (20 px; 26 px les grosses), perquè els accents i la cedilla es llegeixin bé.
- Prompt nou per al disc del remolí del portal, que el joc farà girar darrere l'arc.

**Prompts dels elements del mapa (20-12-2026):** especificacions de l'autor (vegeu `docs/disseny.md`).
- Document nou `docs/prompts-mapa.md`: prompts de Nano Banana 3 per al portal, el cofre, les lletres d'experiència, el tret enemic, els 13 objectes del mapa i cinc propostes de títol. Encara no hi ha cap canvi al joc.

**Sprite de la mòpia (20-12-2026):** imatge de l'autor.
- La mòpia té sprite animat, de la mida de la bruixa. Continua gairebé invisible mentre es mou; quan apareix de cop al costat del jugador, buida el gerro d'aigua mentre dispara.
- Ja tenen sprite tots els caps del folklore. El retrat de la mòpia es reserva per a l'enciclopèdia de criatures.

**Sprites de la bruixa, el dimoni, el cíclop i el gegant (20-12-2026):** imatges de l'autor.
- Els quatre caps tenen sprite animat, més del doble d'alts que el personatge; els grans caps del capítol (el dimoni i el gegant) són els més grans. La bruixa camina volant amb l'escombra.
- Cada cap fa el seu fotograma d'atac quan ataca (invocacions de la bruixa, anells i fogueres del dimoni, ventalls de trets del cíclop, cops de peu del gegant) i el de cop rebut quan passa a la fase 2.
- El text «FASE 2» surt per sobre del cap dibuixat. Si una imatge no carrega, el cap torna a ser una targeta de text. Els retrats es reserven per a l'enciclopèdia de criatures.

**Benvinguda i classificació al menú (20-12-2026):** idea de l'autor (vegeu `docs/disseny.md`).
- Pantalla de benvinguda quan no hi ha sessió: jugar com a convidat o entrar amb compte (o crear-ne un).
- Fitxa a la dreta del menú amb els 20 primers per capítol més alt, d'aquesta setmana o de sempre; a les pantalles estretes, els 10 primers sota els botons.
- El botó «Compte» del menú diu «Entra amb compte» quan no s'ha entrat. La política de privadesa explica que el menú demana la classificació al servidor; el seu botó «Enrere» torna a la pantalla d'on s'ha obert.

**Comptes i classificacions en línia (20-12-2026):** decisió de l'autor (vegeu `docs/disseny.md`).
- Comptes amb nom i contrasenya, sense correu (pantalla «Compte»): crear, entrar, sortir, canviar la contrasenya i esborrar el compte.
- Classificació («Classificació»): capítol més alt i errors corregits en una partida, de sempre i de la setmana.
- Cada partida es comprova al servidor amb l'hora del servidor; la pantalla final diu si ha entrat a la classificació.
- Política de privadesa al joc. El joc continua funcionant igual sense connexió i sense compte.
- Carpeta nova `servidor/`: esquema de Supabase, tasca de neteja i consultes de moderació per a l'autor.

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
- Sprite del Guionet (llança platejada amb dues puntes daurades): ja tenen dibuix propi les dotze armes.
- Retrats de Maria Antònia Salvà i Víctor Català, i sprites animats de Costa i Llobera (cabra salvatge), Salvà (puput) i Català (teixó): ja tenen gràfics els nou autors.
- Flama del Canigó, versió 2: una sola muntanya amb una foguera al cim, més petita (dos terços de la zona on crema), i un cercle suau que marca la zona.
- **Sprite del Follet** (cap del folklore): una versió gran, més del doble d'alta que el personatge, i una de petita per als tres follets de la fase 2. Camina, toca la flauta quan salta i dispara, fa cara de dolor en multiplicar-se i mira sempre cap al jugador. Té una ombra i un anell del seu color als peus, un centelleig blanc quan rep un cop i, en morir, deixa la seva figura ratllada. La zona de col·lisió s'ajusta al cos dibuixat, i els follets petits porten una barra de vida pròpia. Si la imatge no carrega, el Follet torna a ser una targeta de text.
- `tools/sprites.py full`: opcions `--carpeta` (per desar els caps a `assets/caps/`) i `--cos` (alçada del cos al full).
- `tools/sprites.py --estricte`: treu el fons magenta sense esborrar els liles del dibuix.
- `docs/prompts-armes.md`: prompt de la versió 2 de la Flama del Canigó (una sola muntanya amb una foguera al cim), més petita i menys invasiva.
- Els accents ja no giren en volar, perquè es distingeixi l'obert del tancat.
- `tools/sprites.py arma` processa fulls de diversos fotogrames (`--graella`), cel·les senceres (`--sense-retall`) i objectes separats (`--separa-esquerra`); l'amplada indicada és ara la del fitxer final.

Interfície, lletra i cap del prejudici (idees de l'autor, 17-12-2026; vegeu `docs/disseny.md`):

- Tipografia **Atkinson Hyperlegible Next** (SIL Open Font License 1.1) per a tot el joc, inclosa a `assets/fonts/` amb el text de la llicència. Més espai entre lletres i entre paraules, i paraules dels enemics de 16 px com a mínim. Si la lletra no carrega, el joc fa servir la del sistema.
- HUD «Centre compacte»: una targeta a dalt al centre amb el capítol, el rellotge, els caps, la vitalitat, la paraula objectiu i l'experiència. La vida, la ultimate i l'esquiva van sota el personatge, i les armes (amb el seu sprite) i els toms, en una fila a baix al centre. Les fletxes indiquen també el que queda tapat per la targeta.
- **Sala del prejudici**: el portal porta a una sala tancada amb un cap que representa un prejudici lingüístic. Tinta fixa segons el temps (1000 fins a 1:00, 300 fins a 2:00, 100 si es triga més), desada en el moment de vèncer-lo. Després es mostra l'explicació del prejudici (text pendent de l'autor) i es passa al capítol següent.
- Desament: camp nou `prej` (prejudicis vençuts i millor temps); els desaments antics continuen carregant.
- Títol del menú més petit, perquè no se surti de la columna amb la lletra nova.

Terres, marcs i pàgina inicial (respostes de l'autor, 17-12-2026):

- **Terra de cada època** en lloc del quadern: rajoles CC0 de Kenney triades per l'autor (`assets/terra/`), amb un vel clar perquè les paraules es llegeixin. Si no carreguen, torna el quadern. La sala del prejudici fa servir el terra del capítol.
- **Marcs CC0** (Kenney, *Fantasy UI Borders*) a les paraules dels enemics (del color de la categoria; daurat per als elits; ornamentats per als caps), a la targeta del HUD i als panells dels menús.
- **Efectes CC0** (Kenney, *Particle Pack*): halo als trets dels enemics i foc a les fogueres del Dimoni.
- Prejudicis amb noms provisionals **PREJUDICI 1 … PREJUDICI 10**, un per capítol.
- **Pàgina inicial de llibre obert**: a l'esquerra, el títol, el lema «Salva la llengua. Defensa-la.», el botó «Juga» i la resta d'opcions; a la dreta, el retrat de l'autor triat i quatre xifres. Pantalles noves «El teu quadern» (totes les estadístiques) i «Prejudicis» (els vençuts, amb el millor temps i l'explicació). Al fons, el terra de l'època del rècord i errors que es ratllen i es corregeixen.
- Opció **«Lletra més espaiada»** (a la pausa i a «Com es juga»): més espai entre lletres i paraules, i paraules dels enemics de 18 px com a mínim. Es desa (`spaced`).
- `tools/sprites.py`: ordres `terres` i `ui`, amb `tools/terres.json` i `tools/ui.json`. Llicències dels paquets a `assets/llicencies/`. Crèdits actualitzats.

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
