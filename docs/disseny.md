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
