# Lletrabonk

**Un joc de supervivència per onades sobre la llengua catalana.**
Versió 0.2.0 en desenvolupament (darrera versió publicada: 0.1.0-alpha) · © 2026 Joan González Sastre · [github.com/Filojoan](https://github.com/Filojoan)

Els barbarismes, les faltes, els calcs i els anglicismes envaeixen la llibreta. Tries un autor de la literatura catalana, les armes ataquen soles i tu et mous, reculls lletres i tries millores. Cada capítol té tres caps; quan cau el gran cap s'obre un portal que porta a la sala d'un prejudici lingüístic i, després, al capítol següent. Pel camí, cada objecte que trobes pot cuidar la llengua o malmetre-la.

## Com s'hi juga

No cal instal·lar res ni connexió a internet.

1. Baixa el joc sencer: a GitHub, botó verd **Code** → **Download ZIP**, i descomprimeix-lo.
2. Obre `index.html` amb un navegador modern (Chrome, Firefox, Safari o Edge).

Cal la carpeta sencera: `index.html` necessita al costat les carpetes `js/` (el codi), `css/` (els estils) i `assets/` (els gràfics).

| Acció | Teclat | Pantalla tàctil |
|---|---|---|
| Moure's | WASD o fletxes | Arrossegar el dit |
| Esquivar | Maj o K | Botó ESQUIVA |
| Cop mestre | Espai o E | Botó COP MESTRE |
| Pausa | Esc o P | Botó Pausa |
| Triar carta | 1, 2, 3 · R per canviar | Tocar la carta |

## Què hi ha en aquesta versió

- **Capítols de 6 minuts** amb tres caps (1:30, 3:20 i el gran cap als 5:00) i un portal al capítol següent.
- **Sala del prejudici** entre capítol i capítol: un cap que representa un prejudici lingüístic. Com més de pressa el vencis, més tinta (1000, 300 o 100). El primer és «La utilitat» («Hi ha llengües més útils que d'altres»), en forma d'aranya; el segon, «Girar la llengua per “educació”», un talp; i el tercer, «El català és una llengua minoritària», una rata.
- **Lletra llegible** per a persones amb dislèxia (Atkinson Hyperlegible Next) i informació de la partida agrupada al centre de la pantalla.
- **Temps afegit**: si et quedes quan s'acaba el rellotge, els enemics creixen de manera exponencial, però l'experiència i la tinta també.
- **Vitalitat de la llengua** (0–100): llengua viva, estable, malmesa o en perill, amb efectes sobre la partida i sobre la tinta final.
- **12 objectes de mapa**: 6 que ajuden la llengua, 5 tractes que donen poder a canvi de malmetre-la (es poden acceptar o rebutjar) i el Pacte amb el Follet.
- **9 autors**, **12 armes** (fins al nivell 10), **16 toms** (fins a 10 vegades) i **6 caps del folklore català** amb patrons propis i segona fase.
- **Un cop mestre propi per a cada autor**: discs gegants, coloms, focs, onades de vent, arrels que curen, el temps aturat…
- **300 errors** en 10 categories (barbarismes, accents, dièresi, dobles consonants, guionets, B/V, anglicismes, mots francesos i italians, calcs), cadascuna amb un comportament propi.
- **Pacte amb el Follet**: tres toms a canvi d'un espai d'arma.
- **Retrats i sprites animats dels nou autors:** Pompeu Fabra, Ramon Llull, Tirant lo Blanc, Mercè Rodoreda, Jacint Verdaguer, Ausiàs March, Miquel Costa i Llobera, Maria Antònia Salvà i Víctor Català.
- **Sprites de les armes** dissenyats per l'autor: les dotze armes tenen dibuix propi en pixel art.
- **Progrés permanent**: Biblioteca de millores sense límit, glossari de correccions i desament al navegador amb codi d'exportació.
- **Opcions de comoditat**: lletra més espaiada i menys moviment (sense sacsejades ni parpelleigs), i un signe a cada paraula que n'indica la categoria, per no dependre només del color (vegeu [què vol dir cada signe](docs/paraules.md)).
- **Comptes i classificació en línia** (opcional): amb un nom i una contrasenya, sense correu, les partides entren a la classificació del capítol més alt i dels errors corregits (de sempre i de la setmana). El servidor comprova cada partida. En obrir el joc es pot triar entre jugar com a convidat o entrar amb el compte, i el menú mostra els 20 primers de la setmana. Sense compte o sense connexió, el joc funciona igual. La política de privadesa és dins el joc; el detall tècnic és a [`servidor/`](servidor/README.md).

## Estat

És una **versió alfa**: el joc és complet i jugable, però l'equilibri (dificultat dels caps i dels capítols alts) encara s'ha d'ajustar. Els comentaris i informes d'errors són benvinguts a [Issues](https://github.com/Filojoan/lletrabonk/issues).

## Com s'ha fet

Concepte, disseny del joc i direcció: **Joan González Sastre**. La programació s'ha fet amb l'assistència de Claude (Anthropic), sota la direcció de l'autor. El registre de les decisions de disseny és a [`docs/disseny.md`](docs/disseny.md).

Els retrats i els sprites dels autors i de les armes s'han generat amb Nano Banana 3 (Google), amb direcció artística de l'autor. El registre de cada imatge és a [`assets/README.md`](assets/README.md).

Tipografia: [Atkinson Hyperlegible Next](https://github.com/googlefonts/atkinson-hyperlegible-next), de Braille Institute i col·laboradors, amb la SIL Open Font License 1.1 (el text de la llicència és a [`assets/fonts/OFL.txt`](assets/fonts/OFL.txt)). Terres, elements del mapa i marc dels menús: [LPC Revised](https://github.com/ElizaWy/LPC), d'Eliza Wyatt (DeathsDarling), Lanea Zimmerman (Sharm), BlueCarrot16, Hyptosis i altres, amb llicència [OGA-BY 3.0](assets/llicencies/OGA-BY-3.0.txt); peces retallades i modificades, amb els crèdits de cada full a [`assets/llicencies/lpc-revised.txt`](assets/llicencies/lpc-revised.txt). Pergamí i cuir dels menús: [ambientCG](https://ambientcg.com) (CC0). Marcs de les paraules i efectes: [Kenney](https://kenney.nl) (CC0). Aquests gràfics conserven la seva llicència i no passen a PolyForm; detall a [`assets/README.md`](assets/README.md). Els sons es generen al moment; el joc no inclou cap fitxer d'àudio.

Els autors de la literatura catalana que hi apareixen són un homenatge; cap institució ni hereu no està vinculat amb aquest projecte.

## Llicència

Copyright © 2026 Joan González Sastre.

Aquest projecte es distribueix sota la **[PolyForm Noncommercial License 1.0.0](LICENSE.md)**:

- ✅ Hi pots jugar, estudiar el codi, modificar-lo i compartir-lo **sense finalitat comercial**, mantenint l'avís de copyright.
- ❌ Qualsevol **ús comercial** (vendre'l, incloure'l en un producte o servei de pagament, publicitat…) necessita permís escrit de l'autor.

Per a permisos, obre una *issue* o contacta amb l'autor a través de [GitHub](https://github.com/Filojoan).

El nom «Lletrabonk» identifica aquest projecte i no es pot fer servir per a obres derivades sense permís.
