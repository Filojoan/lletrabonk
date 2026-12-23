# Llista d'elements gràfics per dissenyar

Inventari dels atacs i dels elements del camp de joc que ara es dibuixen amb formes geomètriques des del codi i que l'autor vol substituir per sprites en el mateix estil *pixel art* dels personatges (decisió de l'autor, 17-12-2026; vegeu `docs/disseny.md`).

Llista elaborada per Claude a partir del codi del joc (versió 0.2.0-dev). Les mides són les que ocupa cada element **dins el joc** amb el zoom normal; convé dissenyar-los més grans (×4 o més) i reduir-los després, com s'ha fet amb els personatges. Les indicacions de fotogrames i de format són suggeriments de Claude, no decisions de l'autor.

**Consell general:** tot el que el joc fa girar segons la direcció de l'atac (projectils, talls, ràfegues) s'ha de dibuixar **mirant cap a la dreta** (→). El codi ja s'encarrega de girar-lo.

---

## 1. Armes (12)

**Disseny de l'autor i prompts per generar-les:** `docs/prompts-armes.md` (17-12-2026). **Estat (18-12-2026):** les dotze armes ja tenen el sprite de l'autor al joc. La Flama del Canigó ja és la versió 2, més petita (18-12-2026). La columna «Sprite que caldria» d'aquesta taula era una proposta inicial; mana el disseny de l'autor.

Qualsevol personatge pot obtenir **qualsevol de les 12 armes** en pujar de nivell (fins a 6 espais d'arma, o 9 amb el Follet). Nou d'aquestes armes són les inicials dels nou autors; tres (**Accents**, **Punt volat** i **Guionet**) no són inicials de cap autor i només s'obtenen durant la partida.

| # | Arma | Autor que la porta d'inici | Què es veu ara | Sprite que caldria | Mida al joc |
|---|---|---|---|---|---|
| 1 | **Diccionari normatiu** | Pompeu Fabra | Rectangle blau (llibre) que gira mentre vola cap a l'enemic | Llibre tancat volant. 1 imatge (el codi el fa girar) | ≈ 18 × 13 px |
| 2 | **Roda de l'Ars Magna** | Ramon Llull | Cercles morats amb les lletres B, C, D, E, F, G, H, I, K que orbiten al voltant del jugador, i una circumferència fina que marca l'òrbita | Disc o medalló lul·lià. O bé 1 disc buit (la lletra la posa el codi), o bé 9 discs, un per lletra | ≈ 26 px de diàmetre (creix amb l'Àrea) |
| 3 | **Espasa de Tirant** | Tirant lo Blanc | Arc vermell (tall en mitja lluna) davant del jugador; a partir del nivell 4, també enrere | Tall d'espasa en forma d'arc, mirant a la dreta. 3–4 fotogrames (apareix i s'esvaeix en 0,2 s) | Radi de 105 a 186 px; obertura ≈ 117° (≈ 143° des del nivell 7) |
| 4 | **Coloms de la plaça** | Mercè Rodoreda | Colom blanc triangular que bat les ales i persegueix l'enemic | Colom volant mirant a la dreta. 2–4 fotogrames d'aleteig | ≈ 20 px |
| 5 | **Accents oberts i tancats** | — | Bastonets blaus inclinats que surten en totes direccions | **2 sprites:** accent tancat (´) i accent obert (`) | ≈ 18 × 7 px |
| 6 | **Punt volat** | — | Aura: cercle de punts discontinus al voltant del jugador i 6 punts que hi giren | El punt volat (·) que gira. Opcional: la vora de l'aura | Punt ≈ 6 px; aura de 62 a 152 px de radi |
| 7 | **Flama del Canigó** | Jacint Verdaguer | Cercle taronja amb 5 flames vermelles que s'apaguen a poc a poc | Flama animada (3–4 fotogrames) i, si vols, una taca de terra cremada per a la base | Flama ≈ 16 × 20 px; zona de 50 a 95 px de radi |
| 8 | **Veles e vents** | Ausiàs March | 4 arcs blaus en forma de ventall davant del jugador | Ràfega de vent (o vela inflada) en ventall, mirant a la dreta. 3–4 fotogrames | Abast de 170 a 278 px; obertura ≈ 75°–100° |
| 9 | **Pi de Formentor** | Miquel Costa i Llobera | 7 línies verdes corbes que surten d'un punt (arrels); el·lipse verda als peus dels enemics atrapats | **2 sprites:** arrels que surten de terra (3–4 fotogrames) i anell d'arrels que agafa l'enemic pels peus | Arrels de 48 a 84 px de radi |
| 10 | **Rima consonant** | Maria Antònia Salvà | Raig morat i blanc en ziga-zaga que salta d'enemic en enemic | El raig té llargada variable, així que no pot ser una sola imatge: **un tros de raig** que es pugui repetir i **un petit esclat** (nota, signe…) sobre cada enemic tocat | Tros ≈ 16–24 px; esclat ≈ 20 px |
| 11 | **Apòstrof boomerang** | Víctor Català | Apòstrof marró que gira mentre va i torna | Apòstrof. 1 imatge (el codi el fa girar) | ≈ 26 px d'alçada |
| 12 | **Guionet** | — | Línia negra amb el centre groc (llança) | Guionet en forma de llança, horitzontal i mirant a la dreta | ≈ 44 × 7 px |

### Cops mestres (9)

Des del 23-12-2026 cada autor té un cop mestre propi, dibuixat amb codi i amb els sprites de les armes (el disc, el colom, el foc, les arrels…). Tots comencen amb una **ona circular** del color de l'autor. No cal cap dibuix nou; si en vols de propis, serien 9 dissenys:

| Autor | Cop mestre |
|---|---|
| Pompeu Fabra | Normes ortogràfiques |
| Ramon Llull | Art General |
| Tirant lo Blanc | Càrrega de Constantinoble |
| Mercè Rodoreda | Vol de la plaça |
| Jacint Verdaguer | Flama del Pirineu |
| Ausiàs March | Mar de veles |
| Miquel Costa i Llobera | Arrels de Formentor |
| Maria Antònia Salvà | Espigues en flor |
| Víctor Català | Solitud |

Mentre la fa, el personatge ja mostra el fotograma 8 del seu full (atac especial).

---

## 2. Portal

**Prompts (20-12-2026):** el portal, el cofre, les lletres d'experiència, el tret enemic, els objectes del mapa i el títol tenen els prompts a `docs/prompts-mapa.md` (especificacions de l'autor per al portal, el cofre, les lletres, el tret i el títol; propostes de Claude per als objectes).

**Estat (21-12-2026):** el cofre, el tret enemic, les lletres d'experiència, el portal i els 13 objectes del mapa ja són al joc. El títol (proposta 3) també hi és des del 21-12-2026 al vespre.

| Element | Què es veu ara | Sprite que caldria | Mida al joc |
|---|---|---|---|
| **Portal al capítol següent** | 3 arcs (blau, groc i morat) que giren dins un cercle blau translúcid; a sobre, el rètol «Portal · capítol II» | Portal animat (4–8 fotogrames, o una imatge que el codi faci girar). El rètol de text el continuaria posant el codi | ≈ 96 px de diàmetre |

---

## 3. Objectes del mapa (13)

Ara tots porten al darrere una **aureola** de color (verda els bons, morada els dolents, daurada el Follet) i el **nom escrit a sobre**. L'aureola i el nom els pot continuar fent el codi; el que cal és el dibuix de l'objecte.

| # | Objecte | Tipus | Què es veu ara | Mida al joc |
|---|---|---|---|---|
| 1 | **Diccionari obert** | bo | Llibre obert blanc amb ratlles blaves | ≈ 42 × 27 px |
| 2 | **Ateneu popular** | bo | Edifici clàssic amb frontó i tres columnes. Al voltant, un cercle discontinu on cal quedar-se 5 s (aquest cercle i la barra de progrés els fa el codi) | Edifici ≈ 40 × 32 px; cercle de 88 px de radi |
| 3 | **Rosa i llibre** | bo | Llibre blau amb una rosa vermella a sobre | ≈ 30 × 36 px |
| 4 | **Mestre d'escola** | bo | Pissarra amb «l·l à é» i dues potes | ≈ 42 × 34 px |
| 5 | **Rètol per corregir** | bo | Rètol blau amb dos pals i una paraula mal escrita | **Atenció:** la paraula canvia cada vegada; cal un rètol **buit** i el codi hi escriurà la paraula. L'amplada varia segons la paraula (convé que es pugui estirar: dos extrems i un tros central) |
| 6 | **Font del Canigó** | bo | Font de pedra amb dos dolls d'aigua | ≈ 40 × 30 px |
| 7 | **Traductor automàtic** | dolent | Aparell (tauleta/mòbil) gris amb «A→Z» | ≈ 26 × 38 px |
| 8 | **Cofre de calcs** | dolent | Cofre morat amb pany groc | ≈ 36 × 26 px. Convé que es distingeixi bé del cofre groc d'experiència (vegeu §4) |
| 9 | **Publicitat amb faltes** | dolent | Cartell groc amb una paraula en vermell | Igual que el Rètol: cartell **buit** i estirable; la paraula la posa el codi |
| 10 | **Altaveu d'anglicismes** | dolent | Altaveu blau amb ones morades | ≈ 42 × 30 px |
| 11 | **Pacte del barbarisme** | dolent | Pergamí amb línies i un segell de lacre vermell | ≈ 32 × 32 px |
| 12 | **Pacte amb el Follet** | neutre | Follet petit amb barret vermell i guspires grogues | ≈ 36 × 46 px. Ha de ser diferent del cap *El Follet* (§6) o, si vols, una versió petita i simpàtica del mateix personatge |
| 13 | **Arma del Follet** | — | Quadrat del color de l'arma amb l'abreviatura (DIC, ARS…) i una lluïssor groga | Pot fer servir **la icona de l'arma** que toqui (vegeu §7); el codi hi posaria la lluïssor |

---

## 4. Recompenses i lletres

| Element | Què es veu ara | Sprite que caldria | Mida al joc |
|---|---|---|---|
| **Cofre** (el deixen els enemics d'elit i els caps) | Caixa groga amb tapa i pany | Cofre tancat. Opcional: 2 fotogrames per al balanceig | ≈ 36 × 28 px |
| **Lletra d'experiència normal** | Cercle blau amb una lletra blanca | **Fitxa buida**; la lletra la posa el codi | ≈ 18 px |
| **Lletra d'experiència grossa** (enemics d'elit i caps) | Cercle verd amb una lletra blanca | Fitxa buida grossa | ≈ 24 px |
| **Lletra de la paraula objectiu** | Cercle groc amb una lletra negra | Fitxa buida daurada | ≈ 18 px (o 24 px si és grossa) |

Les fitxes han de ser **buides** perquè les lletres possibles són moltes (A–Z, À, É, Ç…) i el codi les escriu a sobre.

---

## 5. Atacs dels enemics i dels caps

| Element | Qui el fa | Què es veu ara | Mida al joc |
|---|---|---|---|
| **Tret enemic** | Enemics anglicismes i tots els caps | Bola vermella amb un «!» blanc | ≈ 14–16 px |
| **Foguera del Dimoni** | El Dimoni | Primer, un cercle vermell discontinu d'avís; després, un cercle de foc amb 7 flames | ≈ 144 px de diàmetre. Caldrien 2 sprites: **avís** i **foc** (animat) |
| **Cop de peu del Gegant** | El Gegant | Cercle marró discontinu que s'omple durant 1 s abans del cop | ≈ 380 px de diàmetre. Pot quedar en codi o fer-se'n un sprite d'avís |
| **Envestida del Cíclop** | El Cíclop | Rectangle vermell translúcid que marca el camí | ≈ 392 px de llarg. Recomanació: deixar-ho en codi |
| **Lloc d'aparició** | El Follet (quan salta) i la Mòpia | Cercle blau discontinu on apareixerà el cap | Recomanació: deixar-ho en codi |
| **Avís d'envestida** | Enemics de guionet | Un «!» vermell sobre l'enemic | Pot ser un sprite petit (≈ 12 × 18 px) |

Els avisos (cercles discontinus) són importants per jugar: si es fan amb sprite, han de continuar sent molt clars.

---

## 6. Caps del folklore (6)

Ja consta com a pendent al `CLAUDE.md`. Ara són targetes de text amb el nom.

| Cap | Capítols on apareix | Particularitats per al dibuix |
|---|---|---|
| **El Follet** | I, III, V… (1r cap) | A la fase 2 es divideix en **tres follets més petits** |
| **La Bruixa** | I, III, V… (2n cap) | Fa espirals de trets i invoca enemics |
| **El Dimoni** | I, III, V… (gran cap) | Anells de foc i fogueres |
| **La Mòpia** | II, IV, VI… (1r cap) | Gairebé **invisible** mentre es mou (el codi la fa translúcida) |
| **El Cíclop** | II, IV, VI… (2n cap) | Un sol ull; envestides a la fase 2 |
| **El Gegant** | II, IV, VI… (gran cap) | Lent; cops de peu en cercle |

Mida al joc: com a màxim ≈ 110 px d'amplada (el codi no admet un radi de col·lisió més gran de 56 px). Si es fan amb fulls de fotogrames com els personatges, suggeriment de Claude: caminar, cop rebut, atac i un fotograma per a la fase 2 (més enfadat).

---

## 7. Interfície (opcional; pendent de les propostes de l'autor)

El `CLAUDE.md` diu que l'autor farà propostes per a la interfície, el HUD i els menús. Si hi vols posar icones *pixel art*, aquests són els llocs on ara hi ha només text:

| Element | On surt | Quantes | Què hi ha ara |
|---|---|---|---|
| **Icones d'arma** | HUD (a dalt a l'esquerra), cartes de nivell, Arma del Follet | 12 | Quadrat de color amb l'abreviatura (DIC, ARS, ESP, COL, ACC, L·L, FLA, VEL, PI, RIM, L', —) |
| **Icones de tom** | Cartes de nivell, Diccionari obert, Mestre d'escola, Follet | 16 | Requadre amb la paraula «TOM» |
| **Icones de recompensa a l'atzar** | Cartes quan tot és al màxim | 3 (Repòs a la biblioteca, Gota de tinta, Lectura en veu alta) | Requadre amb un «+» |
| **Icones de la Biblioteca** | Tenda entre partides | 10 | Només text |
| **Fons de llibreta** | Camp de joc | 1 | Ratlles blaves, marge vermell i forats d'anella dibuixats pel codi |

---

## 8. Coses que **no** cal dissenyar

- **Les paraules dels enemics.** Són el nucli del joc (s'han de poder llegir i corregir) i el codi les escriu amb la lletra manuscrita. Com a molt, es podria dissenyar un **marc de targeta** per categoria (10) i un per als enemics d'elit, però el text ha de continuar sent text.
- **L'enemic ratllat en morir** (la ratlla vermella la fa el codi).
- **Partícules, números de dany, ombra i fletxeta de direcció del jugador, fletxes a la vora de la pantalla**: són efectes petits i fan més bon servei en codi.

---

## Recompte

| Grup | Sprites mínims |
|---|---|
| Armes | 15 (12 armes, més el 2n accent, l'anell d'arrels del Pi i l'esclat de la Rima) |
| Cops mestres amb dibuix propi (opcional) | 9 |
| Portal | 1 |
| Objectes del mapa | 12 (l'Arma del Follet pot reaprofitar les icones d'arma) |
| Cofre i fitxes de lletra | 4 |
| Atacs enemics | 3–4 (tret, avís i foc de la foguera, «!») |
| Caps | 6 (més fotogrames) |
| Icones d'interfície (opcional) | fins a 41 |
