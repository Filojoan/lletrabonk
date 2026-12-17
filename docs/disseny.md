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
