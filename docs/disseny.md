# Registre de disseny de Lletrabonk

Autor del concepte i de les decisions de disseny: **Joan González Sastre**.
Aquest document recull, amb data, les decisions creatives de l'autor que han donat forma al joc. La programació s'ha fet amb l'assistència de Claude (Anthropic), seguint aquestes indicacions.

## 2026-12-15 · Concepte inicial

- Fer un joc del gènere *bonk* (supervivència per onades amb atac automàtic) que funcioni en local, sense servidor ni classificacions.
- Prioritats: animació, progrés infinit dels personatges i nivell incremental.
- Temàtica: un aspecte de la llengua o de la literatura catalana.
- Resultat: prototip 1, amb autors de la literatura catalana com a personatges i errors lingüístics (barbarismes, faltes, calcs, anglicismes) com a enemics.

## 2026-12-16 · Estructura de capítols i dilema moral

Valoració de l'autor després de jugar el prototip 1: l'inici és més difícil, però si s'allarga la partida es torna fàcil.

Decisions de l'autor:

- Cada capítol té un **temps límit** i diversos caps difícils.
- En vèncer l'últim cap apareix un **portal** al capítol següent, i així successivament.
- El temps continua corrent. Quan s'esgota, el jugador **tria** entre passar el portal o quedar-se a pujar nivells, amb un nombre d'enemics que creix **exponencialment** i un risc cada cop més gran.
- Afegir habilitats, bonificacions i **objectes de mapa** amb bonificacions exclusives o perjudicis.
- El jugador ha de **sentir que pot beneficiar la llengua o malmetre-la**.

Respostes de l'autor a les preguntes de concreció:

| Pregunta | Decisió |
|---|---|
| Quan s'obre el portal? | Quan cau el gran cap; s'hi pot entrar quan es vulgui. |
| Què passa si s'acaba el temps sense vèncer el gran cap? | El gran cap continua en el temps afegit i el portal no s'obre fins que cau. |
| Es conserva el progrés en passar el portal? | Sí: nivell, armes i toms. |
| Durada i caps per capítol | 6 minuts i 3 caps. |

Resultat: prototip 2.

## 2026-12-16 · Versió alfa

- Publicar una versió alfa en un repositori de GitHub amb el nom de l'autor i l'enllaç al seu perfil.
- Llicència no comercial (PolyForm Noncommercial 1.0.0).
- Fer servir tipografies del sistema per no dependre de cap tipografia de tercers.
- Previst: incorporar gràfics propis de l'autor.

## 2026-12-16 (vespre) · Valoració de joc i línies de canvi

Declaració de l'autor: *totes les idees d'aquest apartat són pròpies de Joan González Sastre, sense intervenció de cap IA. La IA només l'ajudarà a programar-les.*

Text de l'autor, tal com el va formular:

1. Les armes no han de tenir progressió infinita perquè el jugador esdevé massa poderós.
2. Els enemics, quan el jugador arriba a un nivell elevat, per sobre de 70, són pocs i no suposen molta dificultat si el jugador es mou.
3. He jugat fins al nivell V i no he tengut dificultats per arribar-hi. En cap moment m'he sentit en perill perquè les armes pujaven i pujaven de nivell sense límit. I els objectes també.
4. Hem d'establir límit de pujada de nivell d'armes i d'objectes.
5. El mapa ha d'oferir l'oportunitat de canviar els objectes per una arma extra, per exemple.
6. Els tres caps principals de cada nivell seran criatures i éssers fantàstics del folklore de la cultura catalana. Així quedarà tot molt més inserit en el món catalanoparlant. Faré propostes.
7. El joc necessita un toc més creatiu en la interfície gràfica, en els fons i en els menús. Faré propostes.

Estat: pendent d'implementar. Les propostes concretes dels punts 6 i 7 les farà l'autor.

## 2026-12-16 (nit) · Decisions de l'autor sobre els límits, el Follet, la dificultat, els caps i les paraules

Declaració de l'autor: *idees pròpies, pensades de manera autònoma, sense intervenció de cap IA. La IA les programa.*

Respostes de l'autor, tal com les va formular:

1. **Nivell màxim de les armes:** «Crec que una bona xifra és 10. De moment, perquè he arribat a acumular 30 nivells d'arma.»
2. **Límit dels toms:** «El podem establir igualment en 10. Provaré així.»
3. **Què són els «objectes» limitats:** «Sí, volia dir els beneficis i toms.»
4. **Quan tot és al màxim:** «Pot sortir a l'atzar.»
5. **Intercanvi al mapa:** «L'objecte serà "El pacte amb el Follet". El jugador entrega 3 beneficis o toms (per exemple, sort, experiència i velocitat) a canvi d'un espai d'arma extra. En el mapa apareixerà seguidament qualque arma.»
6. **Dificultat als nivells alts:** «Tenint en compte les capacitats dels ordinadors actuals i dels mòbils actuals, crec que se poden incrementar els enemics en pantalla. Explora aquesta possibilitat.» · «Els enemics haurien de ser més resistents a mesura que pugen els nivells del jugador.» · «Hi ha d'haver enemics amb comportaments diferents als actuals. Més varietat.»
7. **Caps:** «Els personatges que faran de caps principals dels nivells seran, com he dit, personatges del folklore català: dimonis, mòpies, follets, gegants, cíclops, bruixes...»
8. **Inventari de paraules:** «M'interessa que augmentis l'inventari de paraules que apareixen en el joc. Actualment es repeteixen molt. Les paraules poden estar mal escrites per moltes raons (dobles esses, dobles eles, dobles erres, faltes d'accents, faltes de dièresi, faltes de guionets, confusió entre V i B, anglicismes, barbarismes del francès, de l'italià, etc.).»

### Com s'ha programat (versió 0.2.0-dev)

Decisions de programació preses per Claude per aplicar les idees de l'autor, pendents de la seva revisió:

- **Límits:** armes fins al nivell 10; cada tom fins a 10 vegades (Còpies i Rebot mantenen el límit de 3); cada tracte del mapa que dona beneficis acumulables es pot acceptar fins a 10 vegades. Quan no queda res per millorar, les cartes, els cofres, l'Ateneu i el Mestre donen una recompensa a l'atzar: vida, tinta o vitalitat.
- **Pacte amb el Follet:** objecte daurat del mapa; apareix quan el jugador té almenys 3 toms diferents. Cada tom triat perd un nivell (l'efecte es desfà de veritat). Espais d'arma: de 6 fins a 9. L'arma que deixa és una que el jugador encara no té.
- **Més enemics:** el límit d'enemics en pantalla s'adapta al dispositiu. Comença a 340 a l'ordinador (240 al mòbil) i puja de 40 en 40 mentre el joc vagi sobrat, fins a 650 (420 al mòbil); si el dispositiu s'alenteix, baixa.
- **Més resistents:** la vida dels enemics es multiplica per 1 + 0,035·(nivell−1) + 0,0006·(nivell−1)² (×1,9 al nivell 20; ×6,3 al nivell 70). També apareixen un 2% més d'enemics per nivell i fan un 1% més de dany per nivell.
- **Comportaments nous**, un per categoria d'error: dobles consonants es dupliquen una vegada; dièresi avança en zigzag; guionets fan envestides avisades; B/V es parteix en una «b» i una «v»; mots francesos reben la meitat de dany; mots italians encerclen el jugador i s'hi abalancen.
- **Caps del folklore:** follet (salts i es multiplica), bruixa (espirals i invocacions), dimoni (anells de foc i fogueres sota el jugador), mòpia (invisible fins que apareix de cop), cíclop (ventalls de trets i envestides) i gegant (cops de peu en cercle). Ordre per capítol: I follet, bruixa, dimoni; II mòpia, cíclop, gegant; i torna a començar.
- **Paraules:** de 27 a 115 errors amb la forma correcta, en 10 categories. Cal que l'autor, com a filòleg, en revisi la llista.

## 2026-12-17 · Sprites per als atacs, el portal i els objectes

Paraules de l'autor:

- «Vull dissenyar, com he fet amb els personatges, un sprite que representi cada atac perquè no siguin tot línies de colors sense formes com les actuals.»
- «A més, també dissenyaré sprites en el mateix estil pixel art per al portal i la resta d'elements.»

Estat: l'autor en farà el disseny. Claude n'ha preparat l'inventari a `docs/llista-sprites.md` (llista dels elements, què es veu ara i mida al joc); les indicacions de fotogrames i format d'aquell document són suggeriments de Claude.

## 2026-12-17 · Norma de referència: l'Institut d'Estudis Catalans

Claude va observar que el joc compta com a errors «café», «francés», «anglés» i «pagés», i va citar l'Acadèmia Valenciana de la Llengua, que les admet. Resposta de l'autor, tal com la va formular:

- «L'Acadèmia Valenciana de la Llengua no ha d'influir en aquest joc. Ens regim per les normes ortogràfiques i gramaticals de l'Institut d'Estudis Catalans (IEC), que és la màxima autoritat en llengua catalana.»
- «Estudia la possibilitat d'investigar l'API del Diccionari de l'IEC per fer un buidatge de més paraules.»

### Comprovacions de Claude (17-12-2026)

- **Les quatre formes, segons l'IEC:** el document *Novetats de l'Ortografia catalana* dels serveis lingüístics de l'IEC (apartat 4.4.1) diu que en la tradició valenciana «és habitual i acceptable l'ús de l'accent agut (en comptes del greu) sobre la e tònica corresponent, d'acord amb la pronúncia pròpia dels parlars occidentals», i en dona com a exemples, entre d'altres, *café*, *cortés* i *francés*. *Anglés* i *pagés* no surten a la llista d'exemples, però segueixen el mateix patró. El DIEC2 recull les entrades amb accent greu (*cafè*, *francès*, *anglès*, *pagès*). Pendent de decisió de l'autor: si aquestes quatre paraules continuen sent enemics.
- **Diccionari de l'IEC (DIEC2):** no té cap API pública documentada. La web fa servir internament dues adreces que retornen dades (autocompletat i article), però l'avís legal del diccionari (dlc.iec.cat/infolegal) prohibeix «sense l'autorització escrita dels titulars del copyright, l'extracció, la reutilització i la reproducció en qualsevol mena de suport o el tractament informàtic del contingut d'aquesta base de dades». Per tant, no se'n farà cap buidatge sense autorització escrita de l'IEC.

## 2026-12-17 · Disseny dels sprites de les armes

Especificacions de l'autor, tal com les va formular:

1. **Diccionari normatiu:** «Ha de ser un llibre de color vermell tancat amb una Ç a la portada.»
2. **Roda de l'Ars Magna:** «Disc circular de color de fusta clara. Amb inscripcions de lletres (A, R, S, M, G, N).»
3. **Espasa de Tirant:** «Efecte de color vermell sang en forma de tall circular (un terç de circumferència). El tall incrementa en alguns píxels la seva gruixa des de l'inici al final.»
4. **Coloms de la plaça:** «Colom de color blanc i gris amb les ales obertes. Porta una rosa al bec.»
5. **Accents oberts i tancats:** «Accents oberts (`) i tancats ('), de color verd bosc.»
6. **Punt volat:** «Punt clarament diferenciat de color daurat. Té unes ales petites a cada costat perquè vola.»
7. **Flama del Canigó:** «Muntanyes de roca calcària que es troben en flames. La muntanya central se salva i té neu (és el Canigó). Les muntanyes tenen forma circular i el Canigó està enmig.»
8. **Veles e vents:** «Ventall que genera una ràfega de vent en forma de con frontal.»
9. **Pi de Formentor:** «Arrels d'arbre de color marró amb una base verdosa. La base té forma circular i les arrels estan enmig.»
10. **Rima consonant:** «Llamp de color groc i blau cel en forma allargada. Com un llam de tempesta.»
11. **Apòstrof boomerang:** «Forma d'apòstrof normatiu de color taronja. Simula un boomerang.»
12. **Guionet:** «Línia que simula una llança. Pal de color platejat i a cada extrem té una punta de llança daurada.»

### Com s'han concretat els prompts

Claude ha redactat els prompts en anglès a `docs/prompts-armes.md`. Hi ha afegit, com a decisions pròpies pendents de revisió de l'autor: els codis de color exactes, la mida en píxels de cada sprite, el nombre de fotogrames i què canvia en cadascun, el punt de vista (per exemple, el colom vist des de dalt perquè el joc el gira en la direcció del vol), els detalls que l'especificació no fixa (el color de la Ç, l'ordre de les lletres de la roda, el ventall de ratlles blanques i blaves, el gruix de 2 a 10 píxels del tall) i la interpretació de l'accent tancat com a accent agut (´). També hi proposa alguns canvis de programació (apartat 7 d'aquell document).

## 2026-12-17 · Primers gràfics nous dins el joc

L'autor ha generat amb Nano Banana 3 els retrats de Verdaguer, Ausiàs March i Costa i Llobera, els fulls de fotogrames de Verdaguer i March, i els sprites del Diccionari normatiu i de la Roda de l'Ars Magna.

### Com s'ha programat

Decisions de programació de Claude, pendents de revisió de l'autor:

- **Falcó d'Ausiàs March:** com que camina a salts, els quatre fotogrames de caminar conserven la diferència d'alçada que tenen a l'original (si s'alineassin a terra, el salt desapareixeria). L'alçada del cos es mesura amb els fotogrames de repòs.
- **Diccionari:** el llibre fa 22 px d'amplada al joc (creix amb l'Àrea, com abans) i continua girant mentre vola.
- **Roda de l'Ars Magna:** cada disc fa 32 px al joc (abans 26 px); la zona on fa mal no canvia. Les lletres B–K que portava cada disc ja no surten. Els discs giren amb l'òrbita de manera que la A sempre mira cap a fora.

## 2026-12-17 (migdia) · Sprites de nou armes més

L'autor ha generat amb Nano Banana 3, a partir del seu disseny de cada arma (vegeu l'entrada «Disseny dels sprites de les armes» d'aquest mateix dia), i ha triat els sprites de l'Espasa de Tirant, els Coloms de la plaça, els Accents oberts i tancats, el Punt volat, la Flama del Canigó, Veles e vents, el Pi de Formentor, la Rima consonant i l'Apòstrof boomerang. Amb el Diccionari i la Roda, ja són onze de les dotze armes; falta el Guionet. Els originals són a `assets/originals/` i el registre de cada imatge, a `assets/README.md`.

Els dibuixos respecten les especificacions de l'autor: el tall s'engruixeix del principi al final; el colom porta la rosa al bec; els accents són verd bosc; el punt volat és daurat i té ales; el Canigó nevat queda enmig de les muntanyes en flames i no crema; les arrels surten del mig d'una base verda circular; el llamp és groc i blau cel; l'apòstrof és taronja.

### Com s'ha programat

Decisions de programació de Claude, pendents de revisió de l'autor (el detall és a l'apartat 7 de `docs/prompts-armes.md`):

- Animacions: tall en 4 fotogrames (0,2 s), vent en 4 (0,4 s), arrels que creixen i després agafen, flama que espurneja, aleteig del colom i del punt volat, llamp que canvia de variant i s'estira d'enemic a enemic.
- El ventall de Veles e vents es dibuixa a part i sempre de la mateixa mida; només el vent creix amb l'abast.
- Els accents ja no giren. Quan el jugador mira a l'esquerra, el tall i el ventall es giren perquè no quedin cap per avall.
- **Pendent de l'autor:** el dibuix del tall de l'espasa cobreix uns 150°, mentre que la zona on fa mal és de 117° (143° des del nivell 7).

## 2026-12-17 (tarda) · Interfície, tipografia i cap del prejudici

Declaració de l'autor: «Idees meves, pròpies.»

Text de l'autor, tal com el va formular:

1. «Redissenyar la interfície gràfica. El disseny actual és massa pla. El disseny de quadern de línies és original, però hauríem de trobar un asset lliure de drets d'autor que representi un terra d'acord amb l'època de cada capítol. Les homilies d'organyà no pot ser un quadern dels anys 2000.»
2. «La font de lletra és mala de llegir per a persones amb dificultats com la dislèxia. Les paraules són poc reconeixibles. Podem usar una font adequada encara que tengui drets d'ús. Simplement esmentam la font.»
3. «La UI de vida, punts, fases i objectes està situada molt als extrems i el jugador no copsa tota la informació.»
4. «Vull implementar un enemic poderós final després de les 3 fases. Entre capítol i capítol. L'enemic el trobarà el jugador després de passar a través del portal. En un mapa més petit, una sala més limitada. Representarà un prejudici lingüístic. Si el jugador el derrota en menys d'un minut o un minut guanyarà 1000 de tinta. Si el derrota entre 1 i 2 minuts guanyarà 300 de tinta. I si el derrota en més de 2 minuts guanyarà 100 de tinta. Quan el derroti el joc mostrarà una explicació (que aportaré jo, no la inventis!) quant al prejudici lingüístic que representa l'enemic poderós. Després passarà al capítol 2, i així successivament. Capítol, 3 fases dins el capítol i boss per canviar de capítol.»

L'autor va demanar a Claude que en planificàs la implementació, que proposàs un disseny de la pàgina inicial i de la interfície del mapa, i que cercàs recursos gràfics lliures de drets per al mapa, els atacs i els marcs de les paraules.

Respostes de l'autor a les preguntes de concreció (Claude va presentar les opcions; l'autor va triar):

| Pregunta | Decisió de l'autor |
|---|---|
| Tipografia | Atkinson Hyperlegible Next, per a tot el joc |
| Origen del terra de cada època | Només paquets CC0 (domini públic) |
| Distribució de la informació a la pantalla | «A · Centre compacte»: targeta a dalt al centre, vida i ultimate sota el personatge, armes a baix al centre |
| Recompensa del cap del prejudici | Xifra fixa (1000, 300 o 100), sense multiplicadors, desada en el moment de vèncer el cap |

Aquesta decisió substitueix la de l'apartat «Versió alfa» (16-12-2026) de fer servir només les tipografies del sistema.

### Recerca de Claude (17-12-2026)

- **Tipografia.** Atkinson Hyperlegible Next (Braille Institute, 2025) es distribueix amb la SIL Open Font License 1.1 i no declara cap nom de font reservat. Es pot incloure dins el joc si s'hi adjunta el text de la llicència (`assets/fonts/OFL.txt`). Els estudis sobre OpenDyslexic (Wery i Diliberto, 2017; Rello i Baeza-Yates, 2013) no hi troben cap millora de la lectura. La guia de la British Dyslexia Association (2023) recomana una lletra sense gràcies, més espai entre lletres i entre paraules, i evitar la cursiva.
- **Recursos CC0** (domini públic, sense atribució obligatòria): Kenney (kenney.nl), que inclou els marcs «Fantasy UI Borders» i el «Particle Pack»; el paquet «Ninja Adventure» de Pixel-boy; i les textures d'ambientCG.

### Suggeriments de Claude (no són idees de l'autor; pendents de la seva decisió)

- Una opció de lectura «Lletra més espaiada».
- Una pantalla «Prejudicis» al menú per rellegir les explicacions dels prejudicis vençuts.
- Possibles prejudicis, només com a punt de partida: «El català no serveix fora de casa», «El valencià (o el mallorquí) no és català», «Només parla bé qui parla com a la capital», «Canviar de llengua és de bona educació», «Les llengües petites estan condemnades a morir», «El català és un dialecte», «Hi ha llengües més riques que d'altres». Els noms definitius i les explicacions són de l'autor.

### Com s'ha programat (fases 1 a 3)

Decisions de programació de Claude, pendents de revisió de l'autor:

- **Tipografia.** Es fa servir el fitxer oficial de la tipografia, sense modificar-lo (`assets/fonts/`, 114 KB), també per al títol, que abans era manuscrit. Espai entre lletres del 3% als menús i del 6% de la mida al camp de joc; paraules dels enemics de 16 px com a mínim, en seminegreta, amb el subratllat vermell un poc més avall. La tipografia no inclou la «ŀ» precompostada, però el joc no la fa servir: escriu la ela geminada amb el punt volat (l·l).
- **HUD.** La targeta fa com a màxim 560 px d'amplada i s'aparta perquè no tapi el botó de pausa. La xifra de vida només surt 2,5 s després de rebre un cop, o sempre si la vida és per sota del 30%. Al mòbil, la fila d'armes va a l'esquerra i ocupa dues files si no hi cap.
- **Sala del prejudici:**
  - Sala de 1000 × 700 unitats; la cura del 50% del portal es fa en entrar-hi.
  - Rellotge: compta només mentre es juga (s'atura a la pausa i a les cartes) i el tram de tinta es decideix amb els segons sencers que mostra (1:00,9 encara dona 1000).
  - Vida del cap: el dany per segon que el jugador va fer al gran cap del capítol, multiplicat per 60 s (entre 0,6 i 2,5 vegades la vida del gran cap). Aquesta xifra substitueix la proposta del pla (dany mitjà del darrer minut × 75 s), perquè el dany repartit entre molts enemics no s'assembla al que es pot fer a un sol cap.
  - Tres fases: ventalls de trets apuntats, anells i invocacions d'errors; des del 66% de vida, una espiral de trets; des del 33%, envestides i cops a terra avisats.
  - En vèncer-lo desapareixen els errors invocats i els trets; no deixa cofre ni dona la tinta habitual dels caps, només la xifra fixa.
  - Mentre l'autor no doni la llista, hi ha un sol prejudici provisional, «EL PREJUDICI», sense explicació («Explicació pendent de l'autor»).

## 2026-12-17 (vespre) · Terres, prejudicis i pàgina inicial

Respostes de l'autor, tal com les va formular:

1. **Terres** (a partir de la làmina de mostra que va preparar Claude amb rajoles CC0 de Kenney):
   - «Les Homilies d'Organyà: B»
   - «El llibre de les bèsties: C»
   - «El Segle d'Or Valencià: A»
   - «La Decadència: A»
   - «La Renaixença: C»
   - «El Modernisme: C»
   - «El Noucentisme: A»
   - «La Postguerra: C»
   - «La literatura d'avui: C»
2. **Prejudicis:** «Els he d'acabar de pensar bé. De moment l'enemic té per nom PREJUDICI 1, PREJUDICI 2, etc.»
3. **Propostes de Claude:** «Em semblen correctes les propostes que fas al pla quant a la lletra i el disseny de llibre obert. Ha de quedar adequat amb el joc.»
4. **Objectiu del joc:** «L'objectiu és salvar la llengua. Defensar-la.»

En un missatge a part, l'autor va completar la llista: «Les Avantguardes: B».

### Com s'ha programat (decisions de Claude, pendents de revisió de l'autor)

**Terres.** Cada terra és un bloc de 8 × 8 rajoles de 16 px (`assets/terra/`, generat amb `tools/sprites.py terres` a partir de `tools/terres.json`), que es repeteix ampliat ×3 sense suavitzar, perquè es vegi com a pixel art. A sobre hi ha un vel de paper clar (35% d'opacitat; 60% als tres escaquers, Segle d'Or, Modernisme i Avantguardes, perquè tenen tant de contrast que dificultaven la lectura de les paraules). Les taques de tinta de la vitalitat baixa continuen sobre el terra. La sala del prejudici fa servir el terra del capítol en què s'entra. Si la imatge no carrega, torna el quadern de línies.

**Observació per a l'autor:** els terres triats per a les Homilies (B) i per a la Renaixença (C) surten gairebé iguals (lloses grises). Si en vol canviar un, n'hi ha prou de dir quina altra opció de la làmina prefereix.

**Marcs** (Kenney, *Fantasy UI Borders*, CC0):

| Lloc | Marc | Color |
|---|---|---|
| Paraules dels enemics | panel-border-009 (simple) | el de la categoria d'error |
| Enemics d'elit | panel-border-012 | daurat fosc (#8a6200) |
| Caps del folklore | panel-border-020 (ornamentat) | el del cap |
| Gran cap i prejudicis | panel-border-024 (el més ornamentat) | el del cap o prejudici |
| Targeta del HUD | panel-border-014 | tinta (#1a1d2e) |
| Panells dels menús | panel-border-014 | tinta (#1a1d2e) |

Les formes correctes (quan es corregeix una paraula) no porten el subratllat ondulat vermell.

**Efectes** (Kenney, *Particle Pack*, CC0): els trets dels enemics tenen un halo vermell al voltant del cercle amb «!» (que es manté, amb una vora fosca, perquè es vegin sobre qualsevol terra); les fogueres del Dimoni tenen dues flames que giren dins el cercle d'avís.

**Prejudicis.** Deu noms provisionals, PREJUDICI 1 … PREJUDICI 10 (ids `p1`…`p10`), un per capítol; després del desè tornen a començar. Colors foscos diferents per a cadascun. El text de l'explicació continua buit («Explicació pendent de l'autor»).

**Pàgina inicial (llibre obert).**

- El lema «Salva la llengua. Defensa-la.» és una adaptació de Claude de les paraules de l'autor («L'objectiu és salvar la llengua. Defensar-la.»), en imperatiu perquè s'adreça al jugador. L'autor el pot canviar.
- Pàgina esquerra: títol, lema, una presentació breu (text nou de Claude), el botó «Juga» i vuit botons en dues columnes: Biblioteca, Glossari, Prejudicis, Com es juga, El teu quadern, Desa o carrega, Crèdits i So.
- Pàgina dreta: el retrat de l'autor triat, amb el botó «Canvia d'autor», i quatre xifres (tinta, rècord, glossari i prejudicis vençuts). Les estadístiques completes són a «El teu quadern».
- Pantalla «Prejudicis»: els deu prejudicis, amb les vegades que s'ha vençut cadascun, el millor temps i l'explicació (o «pendent de l'autor»). Els que encara no s'han vençut només mostren el nom.
- Al mòbil, la pàgina dreta va a dalt i compacta, perquè el botó «Juga» es vegi sense desplaçar la pantalla.
- Fons: el terra de l'època del capítol rècord, que es desplaça a poc a poc. Hi passen paraules errònies; de tant en tant, una es ratlla en vermell i es converteix en la forma correcta, en verd.

**Lletra més espaiada** (proposta de Claude que l'autor va aprovar). Botó a la pausa i a «Com es juga». Als menús: espai entre lletres de 0,1 em, entre paraules de 0,35 em i interlineat de 1,7. Al camp de joc: el doble d'espai entre lletres i paraules dels enemics de 18 px com a mínim. L'opció es desa.

## 2026-12-18 · Guionet i nova Flama del Canigó

L'autor ha generat amb Nano Banana 3 i ha triat el sprite del Guionet (llança amb pal platejat i una punta daurada a cada extrem, segons la seva especificació del 17-12-2026). Ja tenen sprite les dotze armes.

Paraules de l'autor sobre la Flama del Canigó:

- «El sprite de la Flama del Canigó és massa gran i invasiu.»
- «Ha de ser una muntanya imponent (el Canigó), amb una foguera a dalt. Al seu voltant pot haver-hi altres formacions rocoses, però no com amb l'estil actual. El Canigó és un far d'esperança, un símbol.»

Estat: Claude n'ha redactat el prompt (versió 2, apartat 4.7 bis de `docs/prompts-armes.md`). L'autor generarà la imatge.

### Com s'ha programat i concretat

Decisions de Claude, pendents de revisió de l'autor:

- **Guionet:** la llança fa 56 px de llarg al joc, creix amb l'Àrea i gira cap on va.
- **Prompt de la Flama, versió 2:** una sola muntanya de granit gris, sense neu; al cim, una foguera de troncs (com la de la Flama del Canigó de Sant Joan); la llum de far es fa amb raigs curts i guspires; al peu, tres o quatre roques baixes i separades que no cremen; 4 fotogrames en què només es mou el foc.
- **Com es veurà quan arribi:** el dibuix farà uns dos terços de l'amplada de la zona on crema (ara la cobreix sencera), i un cercle taronja molt suau, dibuixat amb codi, marcarà fins on fa mal.

## 2026-12-18 (tarda) · Gràfics de tots els autors i Flama del Canigó nova

L'autor ha generat amb Nano Banana 3 i ha triat:

- els retrats de Maria Antònia Salvà i de Víctor Català;
- els fulls de fotogrames de Costa i Llobera, de Salvà i de Català;
- la versió 2 de la Flama del Canigó, segons la seva especificació del mateix dia: una muntanya imponent amb una foguera al cim, com un far d'esperança, i roques al voltant.

Amb aquests gràfics, els nou autors tenen retrat i sprite, i les dotze armes tenen dibuix propi.

### Com s'ha programat

Decisions de programació de Claude, pendents de revisió de l'autor:

- **Flama del Canigó:** el dibuix fa dos terços del diàmetre de la zona on crema, amb el peu de la muntanya al centre de la zona. Un cercle taronja suau, amb la vora vermella, marca fins on fa mal. La imatge generada porta una mica de neu a les vessants: el prompt no la demanava, però s'ha mantingut perquè l'autor ha triat aquesta imatge.
- **Sprite de Salvà:** el fons magenta s'ha tret amb un mode nou de l'eina, més estricte, perquè el mode normal hauria esborrat el fulard lila i les notes musicals.
- **Original de la Flama antiga:** la versió 2 es va desar amb el mateix nom que la versió 1; l'original de la versió 1 s'ha recuperat del repositori de GitHub i es conserva com a `assets/originals/flama-canigo-arma-v1.png`.

## 2026-12-18 (vespre) · Sprite del Follet i enciclopèdia de criatures

L'autor ha generat amb Nano Banana 3 i ha triat dos fulls de fotogrames del Follet (versió gran i versió petita) i el seu retrat.

Paraules de l'autor:

- «Implementar sprites i retrats dels caps de les fases i dels canvis de capítols.»
- «Aplica els sprites del follet que hi ha a la carpeta de assets originals. El retrat encara no l'apliquis enlloc perquè he tengut una idea de crear una espècie d'enciclopèdia de criatures, un inventari.»
- «Has de tenir en compte que el Follet té versió gran i petita, quan es duplica.»
- «Vull que el follet sigui més gran que el personatge protagonista. És un cap de fase. Fes els ajustos necessaris perquè es noti que és un cap i que les col·lisions i jugabilitat s'ha d'adequar. Al menys hauria de ser el doble de gran que el personatge protagonista.»

Estat: el Follet ja té sprite al joc. L'enciclopèdia de criatures queda pendent de les indicacions de l'autor; el retrat del Follet no s'usa enlloc fins aleshores.

### Com s'ha programat

Decisions de programació de Claude, pendents de revisió de l'autor:

- **Mida:** el Follet gran fa 128 px d'alçada al joc (l'autor protagonista en fa 58: 2,2 vegades més). Cadascun dels tres follets petits de la fase 2 en fa 76 (1,3 vegades el protagonista).
- **Col·lisions:** el cercle de col·lisió és al centre del cos, amb un radi de 50 px per al gran i de 30 per als petits. Les armes hi toquen dins aquest radi; el Follet fa mal per contacte quan la distància al jugador és inferior al 85% d'aquest radi més el radi del jugador (la mateixa regla que la resta d'enemics). Abans, com a targeta de text, el radi era de 56.
- **Que es noti que és un cap:** ombra i anell del color del cap als peus (daurat si fos el gran cap del capítol), centelleig blanc quan rep un cop i, en morir, la figura amb cara de dolor que s'esvaeix ratllada en vermell. Els follets petits porten una barra de vida sota els peus; la barra del grup continua a dalt de la pantalla.
- **Animació:** fotogrames 1–4 quan camina; 5–6 quan està atrapat per les arrels del Pi; el 7 (cara de dolor) quan es multiplica; el 8 (tocant la flauta, amb notes) mentre prepara el salt i just després, quan dispara l'anell. Sempre mira cap al jugador.
- **Fase 2:** el Follet gran es converteix en un de petit i en surten dos més, com fins ara; el text «Es multiplica!» es mostra sota els seus peus perquè no tapi el de «FASE 2».
- El comportament (salts, anells de trets, velocitat i vida) no canvia.

## 2026-12-19 i 2026-12-20 · Comptes i classificacions en línia

Aquesta decisió canvia la del concepte inicial (15-12-2026): «que funcioni en local, sense servidor ni classificacions». El joc continua funcionant en local i sense connexió; la part en línia és opcional.

Paraules de l'autor (19-12-2026):

- «Publicació del web en línia (ja està en línia) amb l'opció d'emmagatzemar usuaris i contrasenyes per poder establir una classificació de les millors puntuacions (paraules corregides) i dels capítols avançats.»
- «Els usuaris i contrasenyes haurien de poder emmagatzemar-se de manera segura, però això és un joc modest, no calen dades de registre com un web professional. Ara bé, el jugador no ha de poder modificar les classificacions de cap manera.»
- Com a referència, l'autor va esmentar que en un altre joc del gènere els jugadors poden accedir al seu compte des de diferents dispositius i continuar el seu progrés.

Respostes de l'autor a les preguntes de Claude (19-12-2026):

| Pregunta | Decisió |
|---|---|
| Correu electrònic als comptes? | No: només nom d'usuari i contrasenya. Qui l'oblidi no la pot recuperar, però l'autor la hi pot canviar. |
| Progrés en diversos dispositius? | Sí, en una segona fase, després de les classificacions. |
| Quines classificacions? | Més errors corregits en una partida, capítol més alt i una classificació per període (setmana o mes, pendent de decidir). |
| Hi jugaran alumnes menors d'edat? | El joc és per al públic general. |

Paraules de l'autor en acceptar el pla de Claude (20-12-2026):

- «Accept el pla que em proposes.»
- «Les còpies de seguretat en CSV no inclouen els comptes. Si s'hagués de restaurar, es perdrien els usuaris i les contrasenyes. Seria millor una còpia completa amb l'eina de Supabase (supabase db dump), o bé acceptar aquest risc de manera conscient.»
- «Comptes creats per bots: no hi ha cap captcha. Per començar es pot acceptar, perquè els comptes bloquejats i el límit de partides per hora ja ajuden.»
- «Partides que queden obertes quan algú tanca la pestanya: convé una neteja automàtica, per exemple marcar-les com a abandonades passades 48 h.»
- «Les normes de CLAUDE.md quant a crear comptes i usuaris les podem canviar. L'aplicació té bona acollida i ara val la pena afegir les classificacions.»
- Altres observacions de l'autor: la classificació d'errors és la més fàcil de falsejar i dependrà de la moderació, i la de capítols és més sòlida perquè depèn del temps real; les dades públiques s'han de limitar a columnes segures i a 100 files; cal revisar els límits per adreça IP de Supabase; i cal confirmar que no hi ha cap manera d'arribar a un capítol nou abans dels 300 s.

L'autor ha creat el compte de Supabase (amb el seu compte de GitHub) i el projecte `Lletrabonk`, dins l'organització `lletrabonk`, a Frankfurt.

### Com s'ha programat (decisions de Claude, pendents de revisió de l'autor)

- **Servei:** Supabase, pla gratuït (base de dades PostgreSQL i comptes). El joc continua a GitHub Pages. Es van descartar Firebase (validar al servidor demana un pla de pagament) i un servidor propi (més risc d'errors de seguretat i més manteniment).
- **Comptes sense correu:** Supabase demana una adreça electrònica; el joc en fa servir una d'inventada, `nom@jugadors.lletrabonk.invalid`, que no rep mai res (el domini `.invalid` està reservat i no existeix). Noms de 3 a 16 caràcters, només `a-z`, `0-9` i `_`, perquè formen part d'aquesta adreça. Hi ha una llista de paraules prohibides que l'autor pot ampliar.
- **Seguretat:** cap jugador no pot llegir ni escriure les taules directament; tot passa per funcions del servidor (`servidor/esquema.sql`).
- **Comprovació feta al codi del joc (20-12-2026):** no hi ha cap manera d'arribar a un capítol nou abans dels 300 s. El gran cap només surt quan el rellotge del capítol arriba a 300 s; l'única porta al capítol següent és gran cap → portal → sala del prejudici → continuar; i el temps de joc no avança mai més de pressa que el rellotge real.
- **Comprovacions del servidor:**
  - El temps de joc no pot superar el temps real des de l'inici de la partida, amb un marge de 30 s per als retards de la xarxa.
  - Per arribar al capítol N calen com a mínim 300·(N−1) s de joc, i el joc ha d'haver enviat una «fita» en entrar a cada capítol nou.
  - Les fites es comproven respecte a l'inici de la partida i no entre elles, perquè una fita que arriba tard per un tall de xarxa no faci rebutjar una partida legítima.
  - Màxim de 30 partides per hora i compte; una partida pot estar oberta 48 h com a màxim.
- **Sostre d'errors corregits:** 500 per segon de joc + 2000. Mesura del 20-12-2026: un jugador simulat invulnerable, amb nou armes al nivell 10, tots els toms al màxim, nivell 1000 i la llengua en perill no passa d'uns 170 errors per segon, perquè el joc no fa aparèixer més de 150 enemics per segon. El sostre només atura xifres impossibles; les trampes creïbles depenen de la moderació (`servidor/revisio.sql`).
- **Classificacions:** la millor partida de cada jugador; 100 files com a màxim; només nom, autor jugat, capítol, errors, temps i data. Desempat: menys temps de joc i, després, qui hi ha arribat abans. La setmana comença el dilluns i el mes, el dia 1, amb l'hora de Madrid i Palma. La pestanya que es mostra primer és la de capítols, la més sòlida.
- **Capítol de la classificació:** el capítol on era el jugador en acabar la partida (`G.chapter`). El rècord desat al navegador (`save.maxChapter`) ja puja quan s'obre el portal; són dues xifres diferents.
- **Partides que no compten:** les començades sense connexió i aquelles en què s'ha fet servir el ganxo de proves `__lb` des de la consola.
- **Neteja:** una tasca diària marca com a abandonades les partides obertes de més de 48 h; també es fa cada vegada que el jugador comença una partida.
- **L'adreça del compte no es pot canviar:** una prova del 20-12-2026 va mostrar que Supabase només ho impedia de retruc (no pot enviar l'avís a una adreça inventada). L'esquema ho bloqueja explícitament.
- **Canviar la contrasenya:** el jugador la pot canviar des de la pantalla Compte quan ha entrat; si l'oblida, l'autor n'hi pot posar una de nova (`servidor/revisio.sql`).
- **Menú:** dos botons nous a la graella, «Classificació» i «Compte» (el segon mostra el nom quan s'ha entrat), i la frase del peu de la pàgina dreta canvia a «El progrés es desa en aquest navegador. La classificació en línia és opcional.». La resta del menú no canvia.
- **Pantalla de la classificació:** pestanyes «Capítol més alt» (la primera) i «Errors corregits», i dos períodes: «Sempre» i «Aquesta setmana» (decisió de l'autor, 20-12-2026; vegeu més avall). Cada fila mostra el nom, l'autor jugat, el capítol, els errors i el temps; la fila pròpia es ressalta i, si el jugador és fora dels 100 primers, se li diu la posició.
- **Pantalla final:** una línia diu si la partida ha entrat a la classificació (i la millor posició del jugador), per què no compta, o que s'enviarà quan torni la connexió.
- **Política de privadesa** (`#sPrivadesa`): text de Claude; convé que l'autor el revisi (i, si cal, algú expert) abans de publicar. Hi consta com a contacte el perfil de GitHub de l'autor: pendent que l'autor triï el canal per demanar una contrasenya nova o exercir els drets.

### Decisions de l'autor del 20-12-2026 (vespre)

Paraules de l'autor:

- Sobre la classificació per període: «Mostra només la de "Aquesta setmana".»
- Sobre el contacte per demanar una contrasenya nova: «Posaries un mail de contacte? Puc crear una adreça de mail per als jocs. Per exemple a tutamail o a protonmail. Que sigui lletrabonk@...»
- Sobre les còpies de seguretat: «Em sembla bé la proposta de Github Actions.»
- Sobre els *magic links* (inici de sessió per correu, que el joc no fa servir), que Claude va suggerir desactivar: «Desactivat.»

Estat: la pestanya «Aquest mes» s'ha tret del joc (el servidor encara la sap calcular). L'adreça de contacte i les còpies queden pendents.

Paraules de l'autor en llegir la política de privadesa i en aprovar les còpies (20-12-2026):

- «La política de privadesa em sembla bé. Realment no és important el tema de l'edat. El joc es pot difondre entre un públic general. No hi ha perill de res per continguts. Els usuaris no poden modificar el joc.»
- Sobre el repositori privat de còpies: «Crea el que necessitis».

Claude va crear el repositori privat `Filojoan/lletrabonk-copies` amb la tasca setmanal (GitHub Actions; eina de Supabase 3.7.0, fixada).

Assaig de restauració (20-12-2026): l'autor va crear el projecte de proves `lletrabonk-assaig`. Una còpia restaurada amb la tasca «Restauració» del repositori privat va funcionar sencera: un compte de prova va entrar amb la seva contrasenya, la classificació i les funcions del joc anaven bé i les taules continuaven tancades. Es va comprovar que la còpia no inclou els disparadors sobre `auth.users` ni la tasca diària; la restauració els refà amb l'esquema de Lletrabonk.

Adreça de contacte (20-12-2026). Paraules de l'autor: «L'adreça és lletrabonk@protonmail.com. Actualitza-la i després publica la versió actual del joc.» S'ha posat a la política de privadesa (responsable i drets) i a la pantalla Compte (contrasenya oblidada).

## 2026-12-20 · Benvinguda amb compte o convidat i classificació al menú

Paraules de l'autor:

- «Com que en l'estat actual ja hi ha la possibilitat de crear un compte i de veure la classificació, voldria fer aquest apartat més visible.»
- «A la pantalla inicial mostra un menú inicial que demani al jugador si vol jugar com a Convidat (sense compte ni classificació) o vol accedir amb compte (usuari+contrasenya existent o crear un compte nou).»
- «Una vegada el jugador accedeix com a convidat o amb el compte, veu la pàgina adjunta. Però a la pàgina és difícil veure la classificació, i no incentiva a jugar.»
- «Planifica una taula visible, i amb l'estil del joc en un lateral o cantó a la qual es vegin els 20 primers classificats.»

Respostes de l'autor a les preguntes de Claude (opcions proposades per Claude):

| Pregunta | Decisió |
|---|---|
| Quan surt la benvinguda? | Si no hi ha cap sessió iniciada. Qui ja ha entrat va directament al llibre; el convidat la veu cada vegada que obre el joc. |
| On va la taula a l'ordinador? | En una fitxa a la dreta del llibre. |
| Quina classificació mostra? | Capítol més alt, amb les pestanyes «Aquesta setmana» (la primera) i «Sempre». |
| I al mòbil? | Sota els botons, els 10 primers i un botó cap a la classificació completa. |

### Com s'ha programat (decisions de Claude, pendents de revisió de l'autor)

- **Benvinguda** (`#sInici`): llibre obert amb el títol i el lema a l'esquerra; a la dreta, la fitxa «Juga amb el teu compte» (nom, contrasenya, «Entra» i «Crea el compte», amb les mateixes notes que la pantalla Compte, inclòs l'enllaç a la política de privadesa); a sota del títol, la fitxa «Juga com a convidat». Al mòbil, una columna: títol, compte i convidat. Si es vol entrar més tard, el botó del menú diu «Entra amb compte» (abans «Compte») quan no s'ha entrat.
- **Fitxa de la classificació** (`#menuRank`): 300 px d'amplada, a la mateixa alçada que el llibre. Cada fila porta la posició, un retrat petit de l'autor jugat, el nom i el capítol en xifres romanes. Els tres primers duen una estrella i la posició en or, plata i bronze; la fila pròpia es ressalta. Peu: als convidats, «Juga amb un compte per sortir-hi.» i el botó «Entra amb compte»; a qui ha entrat i no surt a la llista, la seva posició o «Encara no hi surts. Juga una partida!»; a tothom, «Classificació completa», que obre la pantalla Classificació amb el mateix període.
- **Pantalles estretes:** per sota de 1180 px d'amplada (també les tauletes, on la fitxa lateral ja no hi cap bé), la taula va sota els botons del menú amb els 10 primers.
- **Peticions al servidor:** la taula es demana en obrir el menú i es guarda 60 s; es torna a demanar després d'una partida desada i en entrar, sortir o esborrar el compte. Sense connexió, la fitxa ho diu i el joc funciona igual.
- **Política de privadesa:** com que ara el menú demana la classificació també als convidats, la frase inicial diu que el navegador la demana al servidor «quan es mostra la classificació (al menú o a la seva pantalla)». El botó «Compte» de la política de privadesa ara és «Enrere» i torna a la pantalla d'on s'ha obert (benvinguda, Compte o Crèdits).
- No ha calgut canviar el servidor ni el desament.


## 2026-12-20 · Sprites de la bruixa, el dimoni, el cíclop i el gegant

L'autor ha generat amb Nano Banana 3 i ha triat els fulls de fotogrames i els retrats de la bruixa, el dimoni, el cíclop i el gegant.

Paraules de l'autor:

- «Afegeix les imatges noves corresponents a la bruixa, el dimoni, el cíclop i el gegant.»
- «Hi ha els retrats i els sprites en fotogrames.»

Estat: els quatre caps ja tenen sprite al joc. Els retrats, com el del Follet, es reserven per a l'enciclopèdia de criatures (idea de l'autor, 18-12-2026) i no s'usen enlloc fins que l'autor en doni les indicacions.

### Com s'ha programat

Decisions de programació de Claude, pendents de revisió de l'autor (seguint la indicació de l'autor del 18-12-2026 que els caps siguin com a mínim el doble del protagonista):

- **Mides (alçada del cos al joc; el protagonista en fa 58):** bruixa 128 px, cíclop 136, dimoni 150 i gegant 160. El dimoni i el gegant són els grans caps del capítol I i del II, i per això són els més grans.
- **Col·lisions (radi):** bruixa 46, cíclop 50, dimoni i gegant 56 (el màxim que permet el joc). Les ales del dimoni i el mall del gegant queden fora del cercle, perquè el jugador no rebi mal en tocar-los.
- **Bruixa:** als fotogrames de caminar vola amb l'escombra; al joc s'enlaira 16 px per sobre de la seva ombra i es gronxa una mica.
- **Fotograma d'atac:** la bruixa, quan invoca enemics; el dimoni, quan llança l'anell de foc i les fogueres; el cíclop, quan dispara el ventall i mentre envesteix; el gegant, mentre prepara el cop de peu. Tots fan el fotograma de cop rebut quan passen a la fase 2.
- El comportament dels caps (patrons, vida i velocitat) no canvia.

## 2026-12-20 (vespre) · Sprite de la mòpia i enciclopèdia de criatures al compte

L'autor ha generat amb Nano Banana 3 i ha triat el full de fotogrames i el retrat de la mòpia.

Paraules de l'autor:

- «He afegit el retrat i sprites de la mòpia. Processa les imatges.»
- «Els retrats serviran per una enciclopèdia que desbloquejarà el jugador a mesura que avanci en el joc. Haurà d'aparèixer a la seva fitxa del compte que tengui creat. Però encara he de definir les definicions i explicacions de les criatures.»

Estat: la mòpia ja té sprite al joc; ara tots els caps del folklore en tenen. L'enciclopèdia de criatures concreta la idea del 18-12-2026: es desbloqueja a mesura que el jugador avança i es mostra a la fitxa del seu compte. No es programa fins que l'autor escrigui les definicions i explicacions de cada criatura. Els retrats (Follet, bruixa, dimoni, mòpia, cíclop i gegant) es processaran per al joc en aquell moment.

### Com s'ha programat

Decisions de programació de Claude, pendents de revisió de l'autor:

- **Mida:** 128 px d'alçada al joc (com la bruixa; el protagonista en fa 58), radi de col·lisió 46. La mòpia és el primer cap del capítol II, no un gran cap.
- **Fotograma d'atac:** quan reapareix de cop al costat del jugador i dispara l'anell, buida el gerro (fotograma 7); també mentre es prepara per desaparèixer.
- La invisibilitat i el comportament del cap no canvien: mentre es mou, el sprite es dibuixa gairebé transparent.

## 2026-12-20 (nit) · Disseny del portal, el cofre, les lletres, el tret enemic i el títol

L'autor ha demanat els prompts de Nano Banana 3 per als elements del mapa, en el mateix estil *pixel art* dels personatges i dels enemics. Les especificacions són seves.

Paraules de l'autor:

- «Genera un prompt en estil pixel art d'acord amb l'estil pixel art dels personatges i dels enemics. Aquesta vegada fes-ho per als elements del mapa que apareixen:»
- «Portal: Entrada en arc de mig punt. Estil clàssic. El fons ha de ser un remolí de color daurat i blanc.»
- «Cofre: Bagul de fusta i detalls d'or.»
- «3 tipus de cercles per a l'experiència. Segueix els colors actuals (blau, verd i groc), però que siguin més originals.»
- «Atac enemic: petita bola de foc vermella i taronja.»
- «Genera prompts per als objectes del mapa: Els que ajuden la llengua, Els que la malmeten, El pacte amb el follet, Arma del follet»
- «Títol del joc. M'agrada la idea actual de Lletra(en un color)+Bonk (en un altre color) i subratllat com una errada, però vull veure altres propostes.»
- «Tot ho puc generar amb Nano Banana 3.»

Estat: prompts a `docs/prompts-mapa.md`. Les imatges encara no s'han generat.

### Propostes de Claude (pendents de la decisió de l'autor)

- **Objectes del mapa:** l'autor no n'ha descrit el dibuix. Claude n'ha proposat un per a cadascun a partir del que es veu ara al joc (per exemple, el Diccionari obert amb les tapes vermelles de l'arma de Fabra, la Rosa i llibre de Sant Jordi, el Cofre de calcs morat i amb paper de calcar perquè no es confongui amb el cofre bo).
- **Pacte amb el Follet:** el mateix personatge del cap, petit i assegut en una soca, demanant amb la mà oberta, amb tres toms al costat.
- **Arma del Follet:** una base (soca amb un drap de retalls dels colors del barret del Follet) sobre la qual el joc dibuixaria el sprite de l'arma; alternativa: només el sprite de l'arma amb la lluïssor.
- **Lletres d'experiència:** dues propostes, tecles de màquina d'escriure (recomanada) o segells de lacre; cada tipus es distingeix també per la forma, no només pel color.
- **Tret enemic:** desapareix el «!» blanc que porta ara.
- **Títol:** a més de la idea actual de l'autor (proposta 1), quatre suggeriments de Claude: tipus mòbils, cop de diccionari, caplletra i rúbrica, i correcció de mestre.

## 2026-12-20 (nit) · Cofre, tret enemic i lletres d'experiència al joc; disc del remolí del portal

L'autor ha generat amb Nano Banana 3 el portal, el tret enemic, les lletres d'experiència i el cofre, amb els prompts de `docs/prompts-mapa.md`.

Paraules de l'autor:

- «Estic d'acord amb els prompts.»
- «Analitza la carpeta de assets perquè hi ha els arxius nous corresponents al portal, el tret enemic, les lletres d'experiència i el cofre.»
- «Creus que funcionarà correctament aquesta manera de funcionar? O crearà problemes a l'hora de carregar imatges sprites?»

Anàlisi de Claude: les imatges es poden fer servir i el sistema de càrrega no dona problemes (el joc no carrega els originals, sinó còpies petites; funciona obrint el fitxer i a GitHub Pages; si una imatge falta, es dibuixa la forma de sempre). El portal té un problema: només hi ha dos dibuixos diferents i el remolí gairebé no gira. Claude va proposar dues solucions (generar un disc de remolí a part que el joc faria girar darrere l'arc, o alternar els dos dibuixos) i fer les fitxes una mica més grans perquè els accents i la cedilla no toquin l'anella.

L'autor ha acceptat aquestes propostes de Claude: «Sí. Fes això mateix.» Per tant: el cofre, el tret i les lletres van al joc; les fitxes passen a 20 i 26 px; i el portal es completarà amb el disc del remolí (prompt a `docs/prompts-mapa.md`, apartat 4.1 bis).

### Com s'ha programat

Decisions de programació de Claude, pendents de revisió de l'autor:

- **Lletres:** es fa servir la proposta A (tecles de màquina d'escriure), que era la que l'autor ha generat. Normal i daurada, 20 px (abans 18); grossa, 26 px (abans 24); la daurada grossa és la daurada a 26 px. La lletra la continua escrivint el joc a sobre, amb la mateixa mida (12 px; 14 px a la grossa).
- **Cofre:** 38 px d'amplada, amb el gronxament de sempre.
- **Tret enemic:** el diàmetre de la bola és el del cercle on fa mal més 2 px; el dibuix gira cap on va el tret, amb el centre de la bola al punt exacte del tret; 10 fotogrames per segon. Es treu el «!» blanc i es manté la lluïssor vermella del darrere.
- **Eina:** `tools/sprites.py arma` té dues opcions noves: `--carpeta` (desa a una altra carpeta d'`assets/`) i `--retall-propi` (cada cel·la es retalla per separat, per a les tres fitxes de mides diferents).

## 2026-12-21 · Portal, objectes del mapa i lletres noves al joc

L'autor ha generat amb Nano Banana 3 els 13 objectes del mapa, el disc del remolí del portal i una segona versió del portal i de les lletres d'experiència, amb els prompts de `docs/prompts-mapa.md`.

Paraules de l'autor:

- «He afegit nous sprites dels objectes del joc.»
- «Processa les imatges noves i implementa-les al joc.»
- «Quan acabis actualitza el projecte de Github.»

Els dissenys dels objectes eren propostes de Claude, que l'autor va acceptar el 20-12-2026 («Estic d'acord amb els prompts») i que ha generat ell. El portal i les lletres segueixen les especificacions de l'autor del 20-12-2026.

### Com s'ha programat

Decisions de programació de Claude, pendents de revisió de l'autor:

- **Portal:** s'agafa l'arc del primer fotograma i se'n treu el remolí. El disc del remolí gira darrere l'arc (1,2 radiants per segon, una volta cada 5 s, en el sentit de les agulles del rellotge) i només es veu dins l'obertura. L'arc fa 104 px d'amplada i 114 d'alçada; el centre de l'obertura és el punt on s'entra al portal (la zona d'entrada no canvia). El rètol «Portal · capítol II» va just per sobre de l'arc.
- **Mida dels objectes (amplada al joc):** Diccionari obert 42 px, Ateneu 44, Rosa i llibre 36, Mestre 40, Font 40, Traductor 26, Cofre de calcs 38, Altaveu 40, Pacte del barbarisme 32, Pacte amb el Follet 38 i la soca de l'Arma del Follet 40; són les mides dels dibuixos d'abans. L'aureola de color, el nom, la descripció i el cercle de l'Ateneu no canvien.
- **Rètol i Publicitat:** es dibuixen en tres trossos (cap esquerre, tros del mig estirat i cap dret); el panell fa 24 px d'alçada i s'allarga segons la paraula, que el joc continua escrivint (blanca al Rètol i vermella a la Publicitat).
- **Arma del Follet:** sobre la soca sura la icona de l'arma, la mateixa que surt al HUD, amb la lluïssor groga. Com al HUD, és el primer fotograma de cada sprite: a l'Espasa de Tirant és només el començament del tall i a la Rima consonant, un llamp prim; es poden canviar si l'autor ho vol.
- **Lletres:** s'ha fet servir la segona versió de l'autor, amb les mateixes mides (20 px i 26 px les grosses).

## 2026-12-21 (vespre) · Títol del joc en imatge

L'autor ha triat la proposta 3 del títol («Cop de diccionari») i l'ha generada amb Nano Banana 3 amb el prompt de `docs/prompts-mapa.md` (apartat 6).

Paraules de l'autor:

- «He decidit implementar, de moment, el títol 3 al joc.»
- «Processa la imatge que trobaràs als assets.»
- «Quan acabis, actualitza la versió de github del projecte.»

La idea de base («Lletra» i «bonk» en dos colors) és de l'autor (20-12-2026); el disseny de la proposta 3 (l'estrella de còmic i el diccionari vermell amb la Ç) el va suggerir Claude, i l'autor l'ha triat.

### Com s'ha programat

Decisions de programació de Claude, pendents de revisió de l'autor:

- El títol en imatge substitueix el títol en text al menú i a la pantalla de benvinguda. Fa com a màxim 340 px d'amplada (unes 136 px d'alçada); al mòbil s'encongeix si no hi cap. El «2» petit continua al costat, a dalt a la dreta.
- La imatge porta el text alternatiu «Lletrabonk», perquè els lectors de pantalla el llegeixin.
- Si la imatge no carrega, torna el títol en text de sempre («Lletra» en blau i «bonk» en vermell amb el subratllat ondulat).
- El títol és més alt que el text d'abans: a les pantalles de portàtil (768–800 px d'alçada), el menú s'ha de desplaçar uns 60 px més que abans per veure els darrers botons.

## 2026-12-21 (nit) · Atacs de fase del Follet, la Bruixa i el Dimoni

L'autor comença a treballar els atacs dels caps del folklore pels tres del capítol I.

Paraules de l'autor:

- «Treballarem els atacs de fase: Follet, bruixa, dimoni, gegant, mòpia, cíclop...»
- «Follet: Quan fa sonar la flauta atreu les paraules cap a ell (incrementa la velocitat de les paraules). Aquesta situació posa en perill el jugador. Quan es triplica es mou més ràpid perquè torna més àgil.»
- «Bruixa: Fa aparèixer àrees de color verd per zones aleatòries al seu voltant (s'han d'esquivar). Generaré un sprite de zona verda, de moment cercle verd per defecte. Per sota del 50% de la vida guanya velocitat.»
- «Dimoni: Actualment genera àrea vermella. Pendent generar una àrea de foc sprite per implementar. El dimoni, però, quan baixa del 50% de la vida fa el doble de mal i les arees de foc són més grans.»

Respostes de l'autor a les preguntes de Claude (opcions proposades per Claude):

- Els atacs nous s'afegeixen als d'abans: el Follet continua saltant a prop del jugador i disparant l'anell, i la Bruixa continua amb l'espiral de trets i les invocacions.
- Quan el Follet toca la flauta, les paraules van cap al Follet.
- Quan es triplica, cada follet petit també toca la flauta.
- El doble de mal del Dimoni s'aplica a tot: fogueres, anells de foc i mal per contacte.

### Com s'ha programat

Decisions de programació de Claude, pendents de revisió de l'autor (xifres a la constant `FLAUTA` i a `bossAI`):

- **Flauta del Follet:** el Follet gran toca la flauta cada 7 s durant 3 s (la primera vegada, uns 5 s després d'aparèixer). Mentre toca, s'atura, no salta i fa el fotograma de la flauta. Les paraules que són a menys de 560 px (mitja pantalla, aproximadament) corren cap a ell un 70% més ràpid; quan ja són al seu costat (a 40 px de la seva vora), tornen a anar cap al jugador. Com que el Follet salta a prop del jugador, la multitud s'aplega al seu voltant. Es veu amb tres ones del color del Follet que s'eixamplen fins al radi d'atracció, notes musicals que pugen al seu costat i el rètol «La flauta!»; sona un arpegi agut.
- **Follets petits:** cadascun toca la flauta cada 8 s durant 2 s, amb un rellotge propi que comença a l'atzar (entre 2 i 6 s) perquè no toquin tots alhora. Es mouen a 136 (1,6 vegades la velocitat base del Follet; abans, 106), per sota de la del jugador (210).
- **Àrees verdes de la Bruixa:** cada 5 s, 3 àrees en punts a l'atzar entre 90 i 320 px de la bruixa; a la fase 2, 4 àrees cada 3,5 s. Cada àrea fa 60 px de radi, avisa durant 1 s amb un cercle verd discontinu i després fa mal durant 4 s (un 35% del mal del cap cada 0,4 s mentre el jugador hi és dins). De moment es dibuixen com un cercle verd, tal com ha demanat l'autor; quan doni el sprite, s'hi posarà.
- **Bruixa a la fase 2:** la seva velocitat es multiplica per 1,6 (de 50 a 80) en lloc de l'1,25 dels altres caps, amb el rètol «Més ràpida!».
- **Dimoni a la fase 2:** el mal es duplica una sola vegada en baixar del 50% de la vida, amb el rètol «Doble de mal!». Les fogueres passen de 72 a 108 px de radi. Quan el Dimoni és el gran cap i s'acaba el rellotge, ja s'enfureix i fa les fogueres grans, però el doble de mal només arriba quan baixa del 50% de la vida. Es mantenen els altres canvis de la fase 2 d'abans (anells més freqüents i de 16 trets, dues fogueres alhora).
- **Sprites pendents:** la zona verda i l'àrea de foc (prompts a `docs/prompts-mapa.md`, apartats 4.6 i 4.5). El joc no carrega cap fitxer fins que existeixin; mentrestant, el foc continua sent l'efecte de Kenney de sempre.

## 2026-12-21 (nit) · Sprites de la foguera del Dimoni i del bassal de la Bruixa

L'autor ha generat amb Nano Banana 3 la foguera del Dimoni i el bassal verd de la Bruixa, amb els prompts de `docs/prompts-mapa.md` (apartats 4.5 i 4.6), i els ha desat a `assets/originals/` (`mapa-foguera.png` i `mapa-bassal.png`).

Paraules de l'autor:

- «Revisa els assets. Hi ha les àres del dimoni i de la bruixa. Bassal i foguera.»
- «Implementa els sprites al joc, fes les proves necessàries, ajusta les mides. Prova-ho tot al màxim.»
- «Actualitza el projecte de Github quan acabis.»

Les àrees són idea de l'autor (vegeu l'entrada anterior); el dibuix de cada una el va proposar Claude als prompts, i l'autor les ha generades i posades al joc.

### Com s'ha programat

Decisions de programació de Claude, pendents de revisió de l'autor (constant `HAZ_GEO`):

- **Mides:** el terra de la foguera i el cos del bassal coincideixen exactament amb el cercle on fan mal: 144 px de diàmetre la foguera (216 a la fase 2 del Dimoni) i 120 px el bassal. Les flames de dalt de la foguera i les gotes de fora del bassal sobresurten del cercle i no fan mal.
- **Proporció:** els dos dibuixos van sortir una mica ovalats (la foguera, un 14% més ampla que alta; el bassal, un 12%). El joc els estira en vertical perquè siguin rodons, com el cercle on fan mal i el cercle d'avís. Si l'autor els prefereix sense estirar, només cal canviar els radis de `HAZ_GEO`.
- **Animació:** la foguera va a 8 fotogrames per segon (les flames bateguen) i el bassal a 4 (les bombolles bullen a poc a poc). Cada àrea comença en un fotograma diferent, perquè no bateguin totes alhora.
- **Aparició i esvaïment:** primer surt l'avís de sempre (el cercle discontinu, vermell o verd); després, el sprite apareix en 0,15 s i s'esvaeix durant el darrer mig segon.
- **Fitxers:** fotogrames de 384 px d'amplada a la foguera i de 288 px al bassal, uns dos cops la mida al joc, com la resta de gràfics del mapa. Si no carreguen, el joc dibuixa les àrees com abans (el foc de partícules i el cercle verd).

## 2026-12-22 · Revisió general, gràfics amb codi i separació en fitxers

Petició de l'autor (paraules literals):

- «Analitza el projecte profundament: * Busca errors. * Busca bugs. * Busca vulnerabilitats. A continuació: * Proposa millores. * Proposa alternatives. * Proposa canvis. * Proposa elements futurs que es puguin afegir. * Escala el projecte. * Proposa millores gràfiques.»

Claude va presentar un pla i l'autor el va aprovar. Decisions de l'autor, **entre opcions proposades per Claude**:

| Pregunta | Decisió de l'autor |
|---|---|
| Què es fa primer | Millores gràfiques amb codi, càrrega més ràpida i comoditat de joc, a més dels errors |
| Desempat de «Capítol més alt» | «Arribar-hi abans»: qui entra més de pressa al darrer capítol i, si empaten, més errors corregits. Al capítol I decideixen els errors |
| Ampliació que es deixa planificada | Ultimates diferents per a cada autor (no es programa fins que l'autor en revisi la taula) |
| Estructura del codi | Separar-lo en fitxers, sense compilació. Substitueix la regla d'un sol fitxer |

### Com s'ha programat

Propostes i decisions de Claude, **pendents de revisió de l'autor**. Cap no canvia les regles: les partides de prova amb la mateixa llavor donen exactament les mateixes xifres abans i després.

- **Decoració del terra:** peces disperses de cada època (sis per terra) perquè es noti que el personatge avança. Són només dibuix: no aturen ningú ni es poden recollir. La tria és provisional: làmina numerada a `docs/mostra-decoracio.png`. Les peces són de Kenney (CC0). La Renaixença hi té avets, roques amb molsa i flors, i així es distingeix de les Homilies, que tenen un terra gairebé igual.
- **Paraules amb peus:** les paraules caminen i es balancegen una mica; s'aturen si queden atrapades o quan preparen una envestida.
- **Signe de cada categoria**, en un cercle a la cantonada de la paraula i al glossari, per no dependre només del color: ñ barbarisme castellà, à accent, = calc, 2 dobles consonants, w anglicisme, ï dièresi, - guionet, v B/V, œ mot francès, z mot italià. **L'autor, com a filòleg, els ha de validar** (camp `ic` d'`ETYPES`).
- **Pas de pàgina** de 0,75 s en canviar de capítol i en entrar a la sala del prejudici.
- **Vora vermella** per sota del 30% de vida, més intensa com menys en queda.
- **Armes al nivell 10:** halo daurat als projectils i a la Roda, vora daurada a les armes d'àrea i marc daurat a la fila d'armes.
- **Contrast:** els textos daurats passen de #c98a00 (2,9:1) a #8a6200; el mínim recomanat és 4,5:1.
- **Menys moviment:** opció a la pausa i a «Com es juga». Treu la sacsejada, els parpelleigs, el balanceig i el pas de pàgina. S'activa sola si el sistema ho demana.
- **Partida tancada a mitges:** en tornar a obrir el joc, se'n cobra la tinta una sola vegada, com si s'hagués abandonat.
- **Topalls:** les cartes i la Biblioteca avisen quan una millora ja no té més efecte. Les millores de la Biblioteca es poden continuar comprant, perquè l'autor va decidir que no tinguessin límit.

### Proposta: nou ultimates diferents (aprovada el 23-12-2026)

Suggeriment de Claude que l'autor ha acceptat com a línia de futur. Ara totes fan el mateix. Totes continuarien traient un 12% de vida als caps.

| Autor | Efecte proposat |
|---|---|
| Fabra | Corregeix tota la pantalla; les paraules donen el doble d'experiència |
| Llull | Nou discs gegants giren al seu voltant durant 6 s |
| Tirant | 3 s de càrrega invulnerable que arrasa el que toca |
| Rodoreda | 24 coloms que travessen els enemics |
| Verdaguer | Anell de vuit focs durant 5 s |
| March | Tres onades de vent en cercle que esborren els trets |
| Costa i Llobera | Arrels a tota la pantalla durant 4 s, i cura |
| Salvà | Llamp de 40 salts; atreu totes les lletres, que valen més |
| Víctor Català | El temps s'atura 4 s per als enemics i els trets |

### Per decidir (llengua i disseny)

Resolt el 23-12-2026 (vegeu l'entrada següent).

- «Ultimate» i «ULTI» són anglicismes en un joc que combat els anglicismes. Alternatives: «cop mestre», «art suprema».
- «savata», «boutique» i «mozzarella»: cal verificar que l'IEC no les admet. També «esquiva» com a nom, a la pausa.
- La «b» i la «v» que deixa un error de B/V compten com a errors corregits: una sola paraula en suma tres.

## 2026-12-23 · Cops mestres, recompte d'errors i verificació de paraules

Respostes de l'autor a les qüestions que havien quedat obertes el dia 22 (paraules literals):

| Qüestió | Resposta de l'autor |
|---|---|
| Decoració dels terres (`docs/mostra-decoracio.png`) | «Acceptada» |
| Signes de les categories | «Explica'm el seu significat.» |
| «Ultimate» i «ULTI» | «Cop mestre. Elimina ulti.» |
| «savata», «boutique», «mozzarella» i «esquiva» com a nom | «Verifica-les.» |
| Com es compten els errors de B/V | «Fes-ho de la manera més objectiva.» |
| Taula de nou ultimates diferents | «Em sembla correcta. Crec que és coherent amb la filosofia del joc que he dissenyat des de l'inici. Bona proposa a partir de les meves idees.» |
| Imatges d'`assets/descartades` i `prompts-sprites.md` de l'arrel | «Si no serveix per al joc, elimina-les.» |

El nom «cop mestre» era una de les alternatives que havia proposat Claude; l'autor l'ha triada. La taula d'efectes és una proposta de Claude feta a partir del disseny de l'autor (els autors, les armes i els noms de cada cop), i l'autor l'ha aprovada.

### Com s'ha programat

Decisions de programació de Claude, **pendents de revisió de l'autor**:

**Cops mestres** (`js/cops.js`). Tots fan una ona inicial que treu un 12% de vida als caps, una sola vegada, i donen 1 s d'invulnerabilitat. Mentre duren, la barra no es carrega.

| Autor | Cop mestre | Xifres |
|---|---|---|
| Fabra | Normes ortogràfiques | Corregeix tota la pantalla, esborra els trets i dobla l'experiència de les paraules corregides |
| Llull | Art General | Nou discs, a tres distàncies diferents, durant 6 s; corregeixen el que toquen |
| Tirant | Càrrega de Constantinoble | 3 s invulnerable, a ×1,9 de velocitat; corregeix tot el que té a menys de 78 px |
| Rodoreda | Vol de la plaça | 24 coloms durant 5 s, que travessen i corregeixen totes les paraules que troben |
| Verdaguer | Flama del Pirineu | Vuit focs en cercle que acompanyen el jugador durant 5 s |
| March | Mar de veles | Tres onades en 2,4 s; cadascuna empeny, esborra els trets i treu un 34% de vida, de manera que qui les rep totes tres queda corregit |
| Costa i Llobera | Arrels de Formentor | 4 s: atrapa tota la pantalla, treu un 30% de vida per segon als enemics i cura un 40% en total |
| Salvà | Espigues en flor | 40 salts en 0,8 s; després atreu totes les lletres, que valen un 50% més |
| Víctor Català | Solitud | El temps s'atura 4 s per als enemics, els caps, els trets i les àrees. El rellotge del capítol continua. És l'únic que no corregeix cap paraula per si sol: les armes continuen atacant |

En una prova amb 60 paraules molt resistents al voltant, Fabra, Rodoreda, Verdaguer, March i Costa les corregeixen totes; Llull, 57; Salvà, 40; Tirant, 16 (corrent en línia recta), i Català, cap. Cal veure jugant si queden equilibrats.

**Recompte d'errors.** Es compta un error cada vegada que una paraula de la llista es corregeix. Ja no compten les lletres soltes (la «b» i la «v»), els caps ni els prejudicis. Sí que compten el «Rètol per corregir» i la publicitat rebutjada i corregida, que abans no comptaven. La paraula que es duplica continua comptant dues vegades, perquè es corregeixen dues paraules. La tinta no canvia. Les partides que ja eren a la classificació es van comptar amb el criteri anterior.

**Paraules.** Consultades una per una al DIEC2 en línia:

| Paraula | Resultat | Què s'ha fet |
|---|---|---|
| savata | No hi és | Es queda com a error (→ sabata) |
| boutique | Hi és | Treta del joc |
| mozzarella | Hi és | Treta del joc |
| esquiva (nom) | No hi és com a nom | A la pausa ara diu «evasió», com el tom |

El joc passa de 115 a 113 paraules. Si l'autor vol recuperar alguna de les dues, només cal tornar-la a escriure a `js/dades.js`.

**Significat dels signes** (camp `ic` d'`ETYPES`; proposta de Claude, l'autor encara els ha de validar):

| Signe | Categoria | Per què |
|---|---|---|
| ñ | Barbarisme castellà | Lletra del castellà que el català no té |
| à | Falta d'accent | Una lletra accentuada |
| = | Calc del castellà | «Igual que»: copia l'estructura del castellà |
| 2 | Dobles consonants i ela geminada | Dues lletres |
| w | Anglicisme | En català, només surt en manlleus i noms estrangers |
| ï | Falta de dièresi | Una lletra amb dièresi |
| - | Guionet | El guionet mateix |
| v | Confusió entre B i V | Una de les dues lletres |
| œ | Mot francès | Lletra pròpia del francès |
| z | Mot italià | Per la doble zeta italiana (*pizza*) |

## 2026-12-23 (tarda) · Signes validats i ampliació a 300 paraules

Paraules literals de l'autor:

- Signes de les categories: «Validats. Hi estic d'acord. Fes constar l'equivalència dels signes a la documentació del joc per comprovar-los o recordarlos més endavant.»
- Cops mestres: «Forma part de les proves que faré més tard i de les proves que faran els jugadors.»
- Paraules: «Vull afegir més paraules.» «Realitza un buidatge de paraules al DIEC que siguin interessants d'incloure al joc. Han de ser paraules que puguin rebre l'assignació de qualque categoria d'errada de les actuals. Si ho necessites consulta webs externs. Seria interessant ampliar la llista fins a les 300 paraules. De moment.»
- Prejudicis: «Tasca meva pendent per aquests propers dies.»

### Com s'ha fet

- **Signes:** l'equivalència és a `docs/paraules.md`, a dalt de tot, i a la taula de la secció 5.8 de `CLAUDE.md`.
- **Sense buidatge del DIEC2:** l'avís legal de l'IEC no el permet sense autorització escrita. Les 187 paraules noves les ha proposades Claude; l'autor les ha acceptades (vegeu la resposta de sota).
- **Comprovació:** totes s'han contrastat amb el diccionari lliure de Softcatalà (el del corrector ortogràfic). L'error no hi pot ser com a paraula catalana i la forma correcta hi ha de ser; els calcs i les altres expressions de més d'una paraula, el corrector no els pot jutjar i s'han triat per criteri. El diccionari no s'ha copiat al projecte.
- **Consultes soltes al DIEC2:** «disfrutar», «vivenda», «barco», «parking» i «maestro» no hi són. El diccionari de Softcatalà, que també recull formes valencianes, admet les tres primeres; s'ha seguit l'IEC.
- **Descartades** perquè el diccionari admet la forma com a paraula catalana, encara que sigui amb un altre sentit: «selfie», «software», «hardware», «show», «hobby», «gavardina», «pomelo», «fontaner» i «calcetins», entre d'altres. També s'han descartat les faltes d'accent que coincideixen amb un verb («telefon», «pagina», «ultim»…).

### Resposta de l'autor

- «Disfrutar, vivenda i barco són errades. Poden aparèixer. Són gaudir, habitatge i vaixell. Softcatalà marca paraules poc genuïnes. La resta també les pots deixar.»
- «Actualitza el repositori amb les 300 paraules. Així serà més interessant el joc. Si detect qualque errada, ja la corregirem»

La llista queda acceptada, també les paraules d'abans que Claude havia assenyalat («musica», «historia», «nomes», «aixo», «gafes», «online», «feedback» i «fake»).

## 2026-12-23 (vespre) · Terres, elements sòlids i menús amb personalitat

Petició de l'autor (paraules literals):

- «Busca per internet repositoris d'assets gratuïts. Amb llicència per fer-ne ús. Inclourem sempre les referències dels autors.»
- «Backgrounds (el fons del mapa és molt pla i sense esperit).»
- «Elements del mapa amb entitat física (col·lisions), i amb major qualitat.»
- «Assets de interfície gràfica pels menús (els actuals són molt plans i uniformes, no tenen personalitat)»
- «A partir dels assets trobats o dels suggeriments, els usaré o modificaré, si l'autor ho permet.»

Decisions de l'autor, **entre opcions proposades per Claude**:

| Qüestió | Decisió de l'autor |
|---|---|
| Llicències | CC0 i amb citació (CC-BY, OGA-BY). Substitueix «només CC0», del 17-12-2026 |
| Què aturen els elements sòlids | El jugador i els enemics; els trets, les armes i els caps hi passen |
| Aire dels menús | Llibre antic: tapes de cuir, pergamí, cantoneres i botons amb relleu |
| Pressupost | Només paquets gratuïts |

### Com s'ha fet

Feina i tries de Claude, **pendents de la decisió de l'autor**:

- **Font principal:** *LPC Revised* (OGA-BY 3.0), perquè cobreix les deu èpoques amb un sol estil. Per als menús, textures d'ambientCG (CC0). Es van descartar paquets coneguts, com els de Cainos o *Tiny Swords*, perquè la seva llicència prohibeix redistribuir els fitxers i el repositori és públic.
- **Làmines de tria:** `docs/mostra-mapa-1.png` i `docs/mostra-mapa-2.png` (dos terres i vuit peces per època), `docs/mostra-escala.png` (mida ×1 o ×2) i `docs/mostra-menus.png` (A, còdex de cuir; B, manuscrit il·luminat). La tria de terres i peces de cada època és una proposta de Claude.
- **El vel:** els terres de la làmina no porten el vel blanc que ara tenen al joc (35–60%), que era una de les causes que es veiessin plans.
- El joc no canvia fins que l'autor respongui.

### Tria de l'autor (23-12-2026, després de veure les làmines)

Paraules literals de l'autor (la tria, posada en una sola línia):

> Homilies A · Bèsties A · Segle d'Or B · Decadència B · Renaixença B · Modernisme B · Noucentisme B · Avantguardes A · Postguerra A · Literatura avui B
> «Mida x1, la recomanada.»
> «Menús B, els recomanats.»
> «Executa i aplica els canvis usant al màxim les teves capacitats.»

L'autor no va demanar de treure cap peça: hi són totes vuit a cada època.

### Com s'ha programat

Decisions de programació de Claude, **pendents de revisió de l'autor**:

- **Terres:** un bloc de 1024 × 1024 px per època, sense vel. Els detalls petits (flors, bolets, papers) són dins el terra i no aturen ningú. El vel només queda, molt suau, darrere els menús.
- **On surten els elements sòlids:** el mapa es divideix en caselles de 360 px; un 45% en tenen un, sempre a 90 px o més de la vora. Així hi ha com a mínim 180 px entre peces i ningú no hi pot quedar tancat. No n'hi ha cap a menys de 220 px de l'inici del capítol ni a la sala del prejudici.
- **Topar-hi:** només atura la base de la peça (radi de 14 a 30 px), no la copa ni la part alta. Els enemics la voregen. Els objectes, els cofres, l'arma del Follet i el portal apareixen sempre fora de les peces.
- **Dibuix:** les peces van sota les paraules. Si el jugador passa per darrere d'una copa, es veu mig transparent damunt la seva figura. Si la imatge no carrega, surt una roca dibuixada.
- **Dificultat:** els elements sòlids no la canvien de manera apreciable (vegeu l'entrada següent). Una primera mesura, amb un jugador simulat massa maldestre, feia pensar que sí.
- **Menús:** la disposició i els textos no canvien. Els colors dels botons (vermell fosc, blau, verd, morat), el contrast dels textos i el marc de la targeta de la partida són tria de Claude.

## 2026-12-23 (nit) · Dificultat dels capítols alts

Observació i petició de l'autor (paraules literals):

- «La dificultat del joc escala bastant.»
- «A la versió anterior als canvis gràfics era difícil passar del capítol III al IV. Sense millores de la biblioteca. Amb millores de la biblioteca el joc avançarà molt millor. S'ha de tenir en compte.»
- «Ajusta la dificultat si creus que és necessari. Analitza quines opcions podem implementar, si cal.»

### Què s'ha mesurat

Claude va fer un jugador simulat que esquiva, tria cartes, recull objectes i travessa portals, i el va fer jugar amb els nou autors. No és una persona: serveix per comparar versions, no per predir fins on arribarà ningú.

- **Els elements sòlids no fan el joc més difícil:** capítol mitjà 2,78 abans i 2,97 ara (36 partides cada versió; la diferència és soroll).
- **La causa del mur:** el dany dels enemics es multiplica gairebé per 1,8 a cada capítol, i la vida del jugador només creix sumant. Al final del capítol III, tocar el gran cap treia uns 300 punts, i uns 600 si és el Dimoni a la fase 2, amb jugadors de 150 a 450 de vida. El Dimoni ja podia matar d'un sol cop al capítol I.

### Opcions estudiades

| Opció | Resultat |
|---|---|
| Menys dany per capítol (×1,45 en lloc de ×1,6) | Efecte petit: la mort d'un sol cop continua |
| Topall per cop, el 50% de la vida màxima | El mur desapareix, però sense Biblioteca queda massa fàcil |
| Topall del 50% i menys dany per capítol (×1,5) | No millora l'anterior |
| **Topall per cop, el 65% de la vida màxima** | **La triada** |

Capítol mitjà assolit amb la regla triada (partides diferents de les que van servir per descartar opcions):

| Biblioteca | Abans | Ara | Arriben al IV, abans → ara |
|---|---|---|---|
| Sense millores (45 partides) | 3,27 | 3,77 | 27% → 38% |
| Millores mitjanes, uns 2.450 de tinta (36) | 3,68 | 4,20 | 31% → 42% |
| Millores altes, uns 16.500 de tinta (36) | 4,83 | 5,17 | 75% → 75% |

### Com s'ha programat

Decisió de Claude, **pendent de revisió de l'autor**: `COP_MAX=.65`, a `js/partida.js`. S'aplica després de l'armadura i a tots els cops. Dos cops forts seguits continuen matant. No canvien ni la vida dels enemics, ni els caps, ni el doble de mal del Dimoni (idea de l'autor), ni la Biblioteca.

Per observar jugant: el simulador mor sovint amb el primer gran cap, sobretot amb Ausiàs March, Víctor Català i Tirant. Pot ser que juguin pitjor en mans del simulador o que els falti força al principi; no s'ha canviat res.

## 2026-12-25 · Primer prejudici: «La utilitat», l'aranya

Paraules de l'autor:

- «El primer prejudici serà: "Hi ha llengües més útils que d'altres". LA UTILITAT.»
- «He tengut la idea de representar el prejudici com una aranya. Tens 100% de llibertat absoluta per proposar-me un prompt per generar l'aranya amb Nano Banana 3 aplicant l'estil de la resta de personatges. L'aranya ha de ser temible, perillosa i violenta.»
- «Ha de tenir sufient vida com per estar a la sala una quantitat de temps suficient com per suposar un repte. Assumible, però un petit repte. Potser la manera és ajustar la potència dels seus atacs perquè no puguin eliminar el jugador fàcilment, però sí que suposin un repte per mecàniques.»
- «No ets útil: Envolta el jugador amb un anell de foc. Apareix al seu voltant. El jugador ha s'usar l'esquiva per evitar el mal.»
- «Teranyina lingüística: Limita el moviment del jugador i va més lent. Àrea de teranyines a terra.»
- «Fil d'aranya: Enllaça un fil de teranyina amb el jugador i el jugador ha de córrer per separar-se i trencar el fil.»
- «Entre aquests atacs, l'aranya pot usar atacs més normals com el llançament de bolles de teranyina (en comptes de les típiques bolles de foc.»
- «És molt important que el jugador pugui viure l'experiència dels atacs de l'aranya. Que no mori tan ràpid com per no rebre cap atac especial de l'aranya.»
- «Segurament haurem d'ajustar la mida de la sala del prejudici. És bastant petita.»
- Sobre l'explicació: «Explicació del prejudici. Que l'invalida com a vàlid. Incloure'l quan es venç el prejudici». El text és de l'autor (`PREJUDICIS[0].text`, a `js/dades.js`). Claude només en va llevar una coma entre subjecte i verb («optar a un lloc a l'administració també implica»), després de consultar-ho.
- En rebre l'aranya, els atacs i aquestes propostes: «Esic d'acord amb tot.»

### Com s'ha programat

Decisions de programació de Claude, **acceptades per l'autor** (25-12-2026; les xifres es poden ajustar quan s'hagi jugat):

- **On surt:** al final del capítol I (i, com que n'hi ha deu, altra vegada a l'XI, a l'XXI…). Els altres nou prejudicis encara tenen el cap provisional.
- **Sala:** 1500 × 1000 en lloc de 1000 × 700, per a tots els prejudicis. Teranyines decoratives a les cantonades quan hi ha l'aranya.
- **Ordre dels atacs:** el primer cop surten sempre en l'ordre en què els va escriure l'autor, i cada un amb una indicació curta («Esquiva…», «Corre i trenca el fil!»). Després, barrejats, amb 5,5, 4,6 o 3,8 s entre un i l'altre segons la fase.
- **No ets útil:** l'anell (radi 150) avisa 1,2 s seguint el jugador i es tanca en 1,25 s. Caminant no se'n surt; l'esquivada el travessa. Si el jugador acaba d'esquivar, l'avís s'allarga fins a 1,8 s perquè tengui l'esquivada a punt.
- **Teranyina lingüística:** una teranyina sota el jugador i 3, 4 o 6 més a prop, segons la fase; duren 9 s. A dins es camina al 45% de la velocitat. No fan mal i no alenteixen l'esquivada.
- **Fil d'aranya:** l'aranya s'acosta corrents, lliga el jugador i l'estira. El fil es trenca en sortir del cercle verd (440 px) i llavors l'aranya queda atordida 1,8 s. Si passen 5 s, arrossega el jugador i el mossega.
- **Atacs normals:** ventalls de 3 o 5 bolles de teranyina; des de la fase 2, envestides avisades; a la fase 3, també un anell de 12 bolles. No invoca paraules.
- **Mal:** cada cop té un topall propi, en part de la vida màxima del jugador: bolla 8%, tocar-la 14%, envestida 21%, anell 20%, mossegada 22%. Val per a qualsevol capítol.
- **Veure sempre els tres atacs:** la vida no baixa de 2/3, 1/3 i 6% fins que l'aranya ha fet el primer, el segon i el tercer atac especial. Mentrestant es veu dins un capoll de seda, i l'atac que falta surt de seguida.
- **Vida:** al capítol I, el dany per segon fet al gran cap × 130 s (abans × 60 s). Les sales dels altres capítols conserven la fórmula d'abans.
- **Aspecte:** sprite generat per l'autor el mateix dia (cos de 160 px, com el Gegant; radi 54). El dibuix (moneda d'or esquerdada, llibres embolicats en seda) el va proposar Claude al prompt. Si no carrega, surt una aranya dibuixada amb codi.
- **Gràfics dels atacs:** petició de l'autor (25-12-2026): «Hauria de crear assets pels atacs de l'aranya. Genera prompts.» Prompts de sis peces a `docs/prompts-prejudicis.md`, apartat 2. L'autor les va generar el mateix dia i ja són al joc; si una no carrega, l'atac es dibuixa amb codi.

### Què s'ha mesurat

Amb el jugador simulat, que no és una persona (sala del capítol I, partides sense millores de la Biblioteca):

| | Abans (cap provisional) | Ara (aranya) |
|---|---|---|
| Durada, valor del mig | 21 s | 57 s |
| La vencen en 1:00 o menys | 100% | 72% |
| Veuen els tres atacs especials | — | 100% (29 de 29) |
| Vida perduda, valor del mig | 15% | 40% |
| Hi moren | 0 de 25 | 0 de 29 |

## 2026-12-26 · Criatures del segon i del tercer prejudici: el talp i la rata

Paraules de l'autor:

- «Segon prejudici: UN TALP. Animal que no hi veu, o hi veu molt poc.»
  - «Ona sonora: aturdeix el jugador i queda desorientat durant 1 o 2 segons (decideix-ho).»
  - «Forat a terra: el talp desapareix, es fica dins terra i apareix en una àrea sota els peus del jugador.»
  - «Pensa un atac més. (potser unes arenes movedisses)...»
- «Tercer prejudici: UNA RATA. Animal amb malalties, tòxic i repulsiu.»
  - «Dispar de virus (pensa com podria ser)»
  - «Rapinyada en àrea de con frontal.»
  - «Pensa qualque atac més que sigui més perillós.»
- «Planifica els prompts dels animals que representen els prejudicis. Planifica els prompts dels atacs dels prejudicis. Jo prepararé els textos.»

### Propostes de Claude, pendents de revisió de l'autor

(Programades el mateix dia: vegeu l'entrada següent.) Els prompts són a `docs/prompts-prejudicis.md`, apartats 3 a 7.

- **Dibuix del talp:** pèl gris blavós, urpes enormes, ulleres de ferro amb els vidres negres i esquerdats, i pàgines en blanc clavades a les urpes.
- **Dibuix de la rata:** pèl gris verdós, bonys plens de verd tòxic, dents grogues i pàgines rosegades. Sense roba ni trets humans, perquè representi el prejudici i no cap grup de parlants.
- **Ona sonora:** 1,5 s en total (0,5 s aturdit i 1 s desorientat, amb els passos desviats). Es travessa esquivant. Mentre dura, el talp no comença cap altre atac.
- **Forat a terra:** un munt de terra persegueix el jugador, s'atura, avisa 0,9 s i el talp surt de cop. Després queda uns instants quiet.
- **Arenes movedisses** (suggeriment de l'autor): xuclen cap al centre, a diferència de les teranyines, que només alenteixen.
- **Tret de virus:** un virus gros i lent que al cap d'1 s es divideix en tres de petits; infecta 3 s i lleva vida a poc a poc, sense arribar a matar.
- **Rapinyada:** el con avisa 0,7 s.
- **La plaga** (idea de Claude, a petició de l'autor): una horda de rates petites travessa la sala i només deixa un forat, que sempre surt on s'hi pot arribar caminant. Una fila, dues o tres segons la fase.
- **Atacs normals:** terrossos (talp) i virus petits que no infecten (rata).
- **Veure sempre els tres atacs**, com amb l'aranya: una cuirassa de terra (talp) i un anell de miasma (rata) fan la funció del capoll.

## 2026-12-26 (tarda) · El talp i la rata, al joc

Paraules de l'autor:

- «Implementa els assets dels dos prejudicis nous, el talp i la rata.»
- «El text del TALP. L'has de resumir una mica perquè te'l donaré llarg. Fes una proposta si penses que és massa extens.»
- «El text de la RATA. Valora si s'entén prou bé.»

### Text original de l'autor per al talp

> Girar la llengua per "educació".
>
> Aquest prejudici té l’origen a la Revolució francesa. Quan es fa la revolució, a França hi havia devers la meitat de la població que parlava altres llengües (bretó, cors, alemany, occità, català, basc...). Les diferents llengües de França –excepte la de la República, que de seguida va quedar ben clar que era una de sola- eren denigrades amb termes pejoratius (“patois”, en deien, i encara molts en diuen). Mentre al francès se li atribuïen qualitats positives (era la llengua de la Il·lustració, de la llum, del progrés, de la ciència, i, per descomptat, de la Revolució i de la República), a les altres llengües se’ls atribuïen qualitats negatives (eren, paral·lelament, les llengües del passat, del retard, de la ignorància, del feudalisme, de l’abús antidemocràtic, de la superstició, etc). Totes les llengües, per tant, passaven a estar fortament connotades. En aquest context de forta connotació lingüística, parlar francès passava a ser cosa de persones ben educades. El model lingüístic de l’Estat espanyol es va anar construint com una còpia del francès. A l’Espanya pretesament liberal s’imposà el jacobinisme lingüístic, de manera que parlar una determinada llengua també va passar a estar connotat. I, per tant, hom va considerar que feia de bona educació parlar en castellà, especialment si hom parlava amb algú que utilitzava aquesta llengua. En aquesta pauta de comportament lingüístic es basa la desigualtat existent al model lingüístic propi de l’Estat espanyol i constitueix un element actiu en la minorització de la llengua catalana (i de les altres llengües existents al regne d’Espanya que l’Estat no considera com a oficials del propi estat). Per tant, pensar que necessàriament hem de respondre en castellà si ens hi parlen, siguin quines siguin les circumstàncies, constitueix un prejudici lingüístic, basat en consideracions de caire estrictament polític. Se supera fàcilment: basta practicar el bilingüisme actiu. Quan et parlin en castellà, contesta tranquil·lament en català. Veuràs que generalment t’entenen sense cap problema. I ajudaràs els no catalanoparlants a incorporar-se a la nostra comunitat lingüística.

### Text original de l'autor per a la rata

> El català és una llengua minoritària.
>
> Les llengües minoritàries són les llengües pròpies de les minories lingüístiques, és a dir, les llengües que han quedat residualitzades dins el seu propi territori històric i les llengües dels grups humans desplaçats d’un lloc a un altre que han estat en condicions de mantenir la llengua a través del temps. Dins el primer grup hi podríem incloure, per exemple, les llengües de les poblacions autòctones de l’Amèrica del Nord: el navaho, el xeroqui, el tomahawk, etc. I, en el segon, l’hebreu a l’àrea siberiana d’Ula Ude, l’italià a Croàcia o l’alemany a certes comunitats americanes. El català no està en una situació comparable amb cap d’aquestes. És la llengua territorial d’un espai que va entre Salses i Guardamar, de nord a sud, i entre Fraga i l’Alguer, d’oest a est. Compta amb més de nou milions de parlants, és la llengua de treball de més de quinze universitats, compta amb mitjans de comunicació propis i amb sistemes educatius... No s’assembla gens ni mica al que entenem per llengües minoritàries. La idea que el català és una llengua minoritària la volen promoure aquells que no accepten el procés de normalització del català per minar la nostra autoestima col·lectiva. Saben que la psicologia social juga un paper molt important a l’hora de mantenir i desenvolupar el paper social d’una llengua (o de no fer-ho). Per tant, aquesta consideració formaria part de la guerra psicològica a què estam sotmesos des de fa tres segles i que ha anat mutant d’acord amb els canvis socials i tecnològics.

### Què n'ha fet Claude (pendent de revisió de l'autor)

- **Talp:** resumit a dues terceres parts (224 paraules de 331), amb les paraules de l'autor i en quatre paràgrafs, com el de l'aranya. El darrer paràgraf, el del consell, és sencer.
- **Rata:** el text s'entén bé i no s'ha resumit. Canvis:
  - s'han tret dos exemples dubtosos: el «tomahawk», que és una destral i no una llengua (potser «mohawk»), i «l'hebreu a l'àrea siberiana d'Ula Ude» (la regió autònoma jueva de Sibèria és Birobidjan, i la llengua que s'hi associa és el jiddisch);
  - «juga un paper» i «el paper social» passen a «té un paper» i «la funció social»;
  - «per minar la nostra autoestima col·lectiva» va davant, perquè no sembli que és la normalització la que la mina;
  - «compta amb… compta amb» sense repetició.
- **Noms provisionals:** «L'EDUCACIÓ» (talp) i «LA MINORIA» (rata), fets com «LA UTILITAT». Les frases són els títols de l'autor.

### Com s'ha programat

Decisions de programació de Claude, **pendents de revisió de l'autor**. Codi: `js/talp.js` i `js/rata.js`; la part comuna amb l'aranya, a `js/prejudicis.js`.

- **On surten:** el talp, al final del capítol II; la rata, al final del III (i als XII, XIII, XXII…).
- **Ona sonora:** el talp crida 0,9 s i l'ona creix a 430 px/s. Lleva un 10% de vida i deixa el jugador 0,5 s aturdit i 1 s desorientat. Si el jugador acaba d'esquivar, l'ona espera que torni a tenir l'esquivada. Esquivar a prop de l'ona sempre compta, en qualsevol direcció.
- **Forat a terra:** 1,8 s de persecució com a màxim, avís de 0,9 s i un cercle de 105 px; lleva un 22%. Davall terra, el talp no rep mal de les armes. En sortir, queda 1,6 s quiet.
- **Arenes movedisses:** un clot sota el jugador i 2, 3 o 4 més, segons la fase; duren 8 s i mai no es toquen. Se'n surt caminant. Al centre lleven un 18% i el clot es tanca.
- **Tret de virus:** 1, 2 o 3 virus grossos segons la fase; cada un es divideix en tres al cap d'1 s. Els que infecten brillen. Cop del gros, 12%; dels petits, 7%; infecció, 2% per segon durant 3 s, i mai no mata.
- **Rapinyada:** la rata corre fins a prop, avisa 0,7 s i esgarrapa un con de 190 px; lleva un 20%. Des de la fase 2, dues seguides.
- **La plaga:** 1, 2 o 3 files segons la fase; avisa 1,5 s i pinta de verd el camí segur; lleva un 25%. Des de la fase 2, la rata també escup virus mentre passen.
- **Atacs normals:** ventalls de 3 o 5 terrossos (talp) i virus petits que apunten cap on va el jugador (rata).
- **Vida:** el dany per segon fet al gran cap × 85 (talp) i × 68 (rata).
- **Rapinyada, dibuix:** la imatge té tres urpades en diagonal; el joc la gira.

### Què s'ha mesurat

Amb el jugador simulat, que no és una persona (9 autors, 36 partides, amb algunes millores de la Biblioteca; no veu la meitat dels trets):

| | Aranya | Talp | Rata |
|---|---|---|---|
| Sales jugades | 22 | 20 | 17 |
| Durada, valor del mig | 57 s | 53 s | 60 s |
| La vencen en 1:00 o menys | 59% | 80% | 59% |
| Veuen els tres atacs especials | 100% | 100% | 100% |
| Vida perduda, valor del mig | 64% | 28% | 14% |
| Hi moren | 0 | 0 | 0 |

El simulador esquiva els avisos molt millor que una persona: la vida perduda real serà més alta, sobretot amb la rata.

## 2026-12-26 (vespre) · Text de la rata, revisat

L'autor va copiar la llista de canvis que Claude li havia proposat per al text de la rata i va respondre: «Fes aquests canvis i aplica els textos.»

- Els retocs de redacció («té un paper», «la funció social», la frase reordenada i «compta amb» sense repetició) queden **acceptats**.
- Els dos exemples que s'havien tret tornen al text, corregits: «el mohawk» en lloc de «el tomahawk», i «el jiddisch a l’àrea siberiana de Birobidjan» en lloc de «l’hebreu a l’àrea siberiana d’Ula Ude».
- Els noms «L'EDUCACIÓ» i «LA MINORIA» continuen sent provisionals.

## 2026-12-26 (nit) · Noms del segon i del tercer prejudici

Decisió de l'autor: «M'agrada més el nom de "El Gir" per al talp. I "Minoria?", amb el símbol ?, per a la RATA.»

Substitueixen els noms provisionals de Claude («L'EDUCACIÓ» i «LA MINORIA»). Al joc s'escriuen en majúscules, com «LA UTILITAT»: «EL GIR» i «MINORIA?».

## 2026-12-26 (nit) · Fluïdesa i visibilitat

Observacions de l'autor, jugant amb Maria Antònia Salvà al capítol III (nivells 152 a 192):

> El joc va lent. Molts elements en pantalla. Tenc un ordinador potent... No vull imaginar com va en un mòbil o ordinador menys potent... Avalua aquest fenomen. Recalcula. Planifica el que calgui. Però manca fluïdesa quan passa això.

> Aquí ja era mal de jugar... pocs fotogrames, molts elements en pantalla... Poca visibilitat... No es veuen els projectils dels enemics i acabes morint.

### Què passava

La causa principal no era el nombre d'elements. A Chrome, Brave i Edge, la manera de pintar el terra desactivava la targeta gràfica per a tot el camp de joc. A més, el joc no se n'adonava, perquè només mesurava el temps de càlcul i no el de pintar.

### Com s'ha programat

Decisions de programació de Claude, **pendents de revisió de l'autor**:

- **Terra:** es pinta a partir d'una còpia en memòria. Es veu igual.
- **Trets enemics:** damunt de tot, amb una vora blanca i fosca. Abans quedaven per sota dels trets propis i dels números.
- **Focs de la Flama del Canigó:** a partir de quatre en pantalla es fan més transparents, fins al 45%. El mal i la mida són els mateixos.
- **Números de dany:** com a màxim 120 alhora; els més antics no es dibuixen.
- **Detall automàtic:** per sota d'unes 42 imatges per segon, primer desapareixen els halos dels trets i es dibuixen menys números; després baixa la resolució; i només al final es redueix el límit d'enemics.
- Les regles, el dany i l'aparició d'enemics no canvien.

### Què s'ha mesurat

Escena simulada com la de l'autor (gran cap del capítol III, nivell 192), en imatges per segon:

| | Abans | Ara |
|---|---|---|
| Ordinador de l'autor, Chromium, 2560 × 1304 (sense límit de pantalla) | 10 | 412 |
| Mida de mòbil, processador 4 vegades més lent (targeta gràfica de l'ordinador) | 5 | 60 |
| Chromium sense targeta gràfica, 1366 × 768 | 32 | 41 |
| Firefox sense targeta gràfica, 2560 × 1304 | 37 | 46 |

No s'ha provat en cap mòbil real.

### Petició dels jugadors de mòbil

L'autor, en demanar la publicació: «Hi ha jugadors de mòbil que em demanaven mode baix rendiment. Segurament amb els canvis els funcionarà millor en mòbil.»

De moment no hi ha cap botó: el detall baixa sol quan el dispositiu va lent. Queda pendent saber com va en mòbils reals.
