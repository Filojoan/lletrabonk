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
