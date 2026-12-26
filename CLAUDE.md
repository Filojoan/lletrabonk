# CLAUDE.md · Lletrabonk

Guia per a Claude Code. Llegeix-la sencera abans de tocar res. Recull les regles, els límits i les decisions establertes amb l'autor fins a la versió **0.2.0-dev** (17 de desembre de 2026).

---

## 1. Què és el projecte

**Lletrabonk** és un joc de supervivència per onades (gènere *bonk* o *survivors-like*, a l'estil de Megabonk o PokeBonk) sobre la llengua i la literatura catalanes. El jugador tria un autor de la literatura catalana, es mou per una llibreta infinita i les armes ataquen soles uns enemics que són **errors lingüístics** (barbarismes, faltes, calcs, anglicismes…). Quan en mata un, apareix la forma correcta i s'apunta al glossari.

- **Autor i titular dels drets:** Joan González Sastre ([github.com/Filojoan](https://github.com/Filojoan)). Repositori: `github.com/Filojoan/lletrabonk`.
- **L'autor és filòleg, no programador.** Explica-li les coses en català planer, sense jerga innecessària. Quan calgui que faci alguna cosa (Git, GitHub, provar el joc), dona-li els passos concrets.
- **Llicència:** PolyForm Noncommercial 1.0.0 (`LICENSE.md`). Ús no comercial lliure; l'ús comercial requereix permís de l'autor.
- **Versió publicada:** `0.1.0-alpha` (a GitHub des del 16-12-2026). **Versió en curs:** `0.2.0-dev`.

---

## 2. Regles d'autoria (obligatòries)

Aquestes regles són la base de la protecció de l'obra. No les saltis mai.

1. **Les idees de disseny de l'autor són seves.** Quan l'autor proposi una idea, regla o canvi de joc, registra-la a `docs/disseny.md` **amb data i copiant literalment les seves paraules** (entre cometes o en llista), i amb la declaració que són idees pròpies sense intervenció de cap IA si ell ho diu així.
2. **Separa sempre el que decideix l'autor del que decideix Claude.** Quan programis una idea de l'autor i hagis de prendre decisions concretes (xifres, comportaments, ordre, colors…), escriu-les en un apartat a part titulat «Com s'ha programat» o similar, indicant que són decisions de programació de Claude pendents de revisió de l'autor.
3. **No atribueixis a l'autor el que no ha fet, ni a Claude el que és de l'autor.** Exemple real: els animals dels sprites es van concretar en converses entre l'autor i Claude a partir de referències literàries conegudes, i l'autor els va aprovar. No escriguis «elecció de l'autor» ni «idea de Claude»: escriu el que va passar.
4. **Registre d'imatges:** cada imatge nova s'anota a la taula de `assets/README.md` (fitxer, eina, data, feina de l'autor i processament). Fins ara, l'autor ha generat cada imatge amb **Nano Banana 3** (Gemini) unes 3 vegades i n'ha triat la que li agradava. Si fa retocs a mà, s'anoten a l'apartat «Retocs fets a mà». Les imatges originals, tal com surten de l'eina, es guarden a `assets/originals/`.
   **Recursos de tercers:** només amb llicència **CC0, CC-BY o OGA-BY** (decisió de l'autor, 23-12-2026; substitueix «només CC0»), **citant sempre els autors**, també els de CC0. Cadascun s'anota a `assets/README.md` (paquet, autors, adreça, llicència, data, fitxers i canvis fets) i la llicència del paquet va a `assets/llicencies/`. **No** s'admeten les que prohibeixen redistribuir els fitxers (el repositori és públic), les «share-alike» (CC-BY-SA), la GPL ni les «no derivades» (ND). Aquests gràfics conserven la seva llicència: no passen a PolyForm.
5. **Transparència sobre la IA:** els crèdits del joc i el README diuen que la programació es fa amb l'assistència de Claude (Anthropic) sota la direcció de l'autor, i que els gràfics es generen amb Nano Banana 3 amb direcció artística de l'autor. Mantén-ho.
6. **Contingut de tercers:** no incloguis textos d'obres amb drets vigents (per exemple, Rodoreda va morir el 1983: només referències breus com «Coloms de la plaça»), ni personatges, logotips o noms de marques d'altres (cap referència a Pokémon ni a PokeBonk). Els noms d'autors històrics i els títols d'obres de domini públic («Veles e vents») es poden fer servir com a homenatge.
7. **Diccionari de l'IEC (DIEC2):** es pot consultar com qualsevol lector, però el seu avís legal prohibeix extreure'n contingut o fer-ne «tractament informàtic» sense autorització escrita de l'IEC. No en facis buidatges ni eines que en descarreguin dades si l'autor no té aquesta autorització.

---

## 3. Regles tècniques del projecte

- **Joc en fitxers, sense compilació** (decisió de l'autor, 22-12-2026; substitueix «un sol fitxer»): `index.html` (HTML), `css/joc.css` i `js/*.js`, carregats amb `<script src>` normals i en ordre. **Mai mòduls** (`type="module"`, `import`): no funcionen amb doble clic. No hi ha npm, ni frameworks, ni dependències externes. **No n'afegeixis** sense que l'autor ho demani.
- **Com es comparteixen les coses entre fitxers:** cada fitxer és una funció tancada en mode estricte que rep l'objecte intern `L`. Dalt hi ha què agafa dels fitxers anteriors (`const {…}=L`) i baix què exporta (`Object.assign(L,{…})`), què agafa dels posteriors (`L.link`) i la còpia de les variables que canvien (`L.sync`). Si fas servir en un fitxer una cosa d'un altre, afegeix-la als dos llocs. **Les variables compartides que canvien** (`G`, `state`, `save`, `isTouch`, `selChar`, `W`, `H`, `DPR`, `ZOOM`, `RS`, `wantDash`, `wantUlt`, `tancMsg`, `lbUsed`, `resetArmed`) s'assignen **sempre** amb `set({nom:valor})`, mai directament; canviar-ne una propietat (`G.t=…`) és normal. `main.js` esborra `L` de `window` al final: només ha de quedar visible `__lb`.
- **Versions:** les etiquetes `<script>` i `<link>` porten `?v=<versió>` (si la versió no canvia, afegeix-hi un número: `0.2.0-dev.2`, `.3`…). **En cada publicació cal canviar-lo a totes**, perquè el navegador no barregi fitxers vells i nous.
- **Política de seguretat (CSP):** a la capçalera d'`index.html`. Només deixa carregar fitxers propis i connectar amb Supabase. No hi pot haver codi JavaScript dins l'HTML (ni `<script>` en línia ni `onclick="…"`).
- **Ha de funcionar sense servidor ni connexió**, obrint `index.html` amb doble clic (`file://`) en Chrome, Firefox, Safari o Edge, i també a GitHub Pages.
- **Comptes i classificacions en línia** (decisió de l'autor, 19 i 20-12-2026; vegeu `docs/disseny.md`): l'**única** connexió a internet permesa és la del projecte Supabase de Lletrabonk (`https://nkuduphpineuswqfvvfw.supabase.co`), amb `fetch` directe a la seva API i **sense cap biblioteca externa**. És opcional: sense connexió, el joc funciona igual i només desapareix la part en línia. Al codi hi va només la clau pública (`sb_publishable_…`); **la clau secreta i la contrasenya de la base de dades no han d'aparèixer mai** al joc, al repositori ni a la conversa. Els jugadors no escriuen mai directament a les taules: tot passa per les funcions de `servidor/esquema.sql` (`SECURITY DEFINER`, `search_path` buit i noms complets `public.…`, `auth.…`). Cada canvi a l'esquema s'ha de provar amb `curl` cridant cada funció almenys una vegada. I s'ha de copiar també al repositori privat de còpies (`Filojoan/lletrabonk-copies`, `restauracio/lletrabonk-esquema.sql`), que el fa servir per restaurar. La sessió es desa fora de `save` (que s'exporta en el codi de desament).
- **Tipografia: Atkinson Hyperlegible Next** (decisió de l'autor, 17-12-2026, per a les persones amb dislèxia; substitueix la decisió anterior de fer servir només les del sistema). El fitxer oficial, sense modificar, és a `assets/fonts/AtkinsonHyperlegibleNext.ttf`, amb `assets/fonts/OFL.txt` (SIL Open Font License 1.1: la llicència ha d'acompanyar sempre el fitxer; no el retallis ni el modifiquis). Al codi: constant `FONT` i variables CSS `--txt` i `--hand`. Mai no la carreguis d'internet. Espai entre lletres: `LSP(mida)` i `setLS(ctx,…)`. Les paraules dels enemics fan com a mínim 16 px. Opció «Lletra més espaiada» (`save.spaced`, classe `body.spaced`): `LSP` passa de 0,06 a 0,12 de la mida i les paraules dels enemics, a 18 px com a mínim; en canviar-la, cal buidar `spriteCache` (`applySpaced`).
- **Imatges:** es carreguen per ruta relativa des de `assets/`. Si una imatge no carrega, el joc ha de continuar funcionant (l'autor sense sprite es dibuixa com un cercle amb inicials; sense `assets/terra/` torna el quadern de línies; sense `assets/ui/`, les vores dibuixades amb codi i els menús amb colors plans; sense les peces, els elements sòlids són roques dibuixades: mai invisibles). Terres: `loadTerra(era)` (carrega l'època i la següent), `floorPattern(era)` i `drawPaper(…,era,vel)`; marcs: `nineSlice(g,clau,color,x,y,w,h,mida,tall)` (`color` nul: sense tenyir; `tall`: mida de les cantonades al fitxer) i `tinted(clau,color)`. Menús: variables de `:root` a `css/joc.css`; els textos amb color de categoria, raresa o arma passen per `fosc(color)` perquè es llegeixin sobre el pergamí (mínim 4,5:1).
- **Fluïdesa** (26-12-2026): no facis mai `createPattern` directament d'una imatge, sinó d'una còpia en un llenç (`floorPattern`): al Chromium, un patró fet d'una imatge treu el llenç de la targeta gràfica i tot va fins a 40 vegades més lent. El temps de pintar no surt a `performance.now()` dins el bucle: cal mirar la durada total del fotograma en un navegador real. Agrupa els dibuixos de la mateixa imatge i fes servir `qualitat(ample, desti)` per als que es repeteixen molt. Els trets enemics es dibuixen els darrers, damunt de tot.
- **Idioma:** tots els textos del joc, del codi (comentaris) i de la documentació són en **català normatiu**. La norma de referència és la de l'**Institut d'Estudis Catalans** (ortografia, gramàtica i DIEC2); l'AVL no s'hi té en compte (decisió de l'autor, 17-12-2026). Revisa ortografia i concordances (és un joc sobre la llengua: un error al joc és especialment greu). Quan citis literalment l'autor a `docs/disseny.md`, respecta la seva forma (és balear: «tenguis», «derrotam»… no ho «corregeixis»).
- **Avís de copyright:** la capçalera d'`index.html`, la de cada fitxer de `js/` i `css/` i la pantalla de Crèdits porten «© 2026 Joan González Sastre» i la llicència. No les treguis.
- **Desament:** `localStorage` amb la clau `lletrabonk_v2` (si no existeix, es migra de `lletrabonk_v1`). Tota lectura passa per `sanitize()`. Si afegeixes camps al desament, afegeix-los a `defaultSave()` i a `sanitize()` perquè els desaments antics continuïn carregant. **No canviïs la clau** sense un pla de migració.
- **Ganxo de proves:** `window.__lb` (un `Proxy`: qualsevol accés fa que les partides deixin de comptar per a la classificació) exposa l'estat i funcions útils per depurar des de la consola (`__lb.start('fabra')`, `__lb.G`, `__lb.spawnEnemy(...)`, `__lb.makeBoss(...)`, `__lb.PERF`…). És inofensiu; mantén-lo actualitzat si canvies noms.

---

## 4. Estructura del repositori

```
index.html              Pantalles (HTML), política de seguretat i ordre de càrrega dels fitxers
css/joc.css             Estils
js/nucli.js             Objecte intern `L`, `set` i utilitats
js/dades.js             Paraules, caps, prejudicis, èpoques, autors, toms, objectes i Biblioteca (el fitxer que pot editar l'autor)
js/desament.js          Progrés al navegador
js/art.js               Imatges, llenç i dibuixos en memòria
js/so.js                Sons sintetitzats
js/obstacles.js         Elements sòlids: `SOLIDS`, `solidAt`, `pushOut`, `voreja` (enemics), `mou` (jugador) i el seu dibuix
js/armes.js             Les 12 armes i els topalls
js/cops.js              Cops mestres: `COPS`, `tryUlt`, `updateUlt`
js/caps.js              Caps i prejudicis: aparició, càrrega dels sprites i patrons
js/prejudicis.js        Caps de la sala: part comuna (registre `SALA`, atacs especials, fases, protecció) i l'aranya (`ARANYA`)
js/talp.js              El talp, segon prejudici: xifres (`TALP`), patrons i dibuix
js/rata.js              La rata, tercer prejudici: xifres (`RATA`), patrons i dibuix
js/partida.js           Estat `G` i regles
js/dibuix.js            Tot el que es dibuixa al llenç
js/pantalles.js         Cartes, decisions, pausa, final i menús
js/linia.js             Comptes i classificacions
js/main.js              Teclat, ratolí, dit, bucle, arrencada i `__lb`
README.md               Presentació pública (català)
CHANGELOG.md            Registre de canvis per versió
LICENSE.md              PolyForm Noncommercial 1.0.0 amb l'avís obligatori a nom de l'autor
CLAUDE.md               Aquest document
docs/disseny.md         Registre de decisions de disseny de l'autor (amb dates i cites literals)
docs/paraules.md        Llista de paraules del joc (generada; no l'editis a mà)
docs/mostra-decoracio.png Làmina numerada de la decoració dels terres (perquè l'autor triï)
docs/mostra-mapa-1.png, -2.png, mostra-escala.png, mostra-menus.png  Làmines amb què l'autor va triar els terres, les peces i els menús (23-12-2026)
docs/prompts-sprites.md Guia de prompts de Nano Banana 3 per als retrats i sprites dels autors
docs/llista-sprites.md  Inventari d'atacs, portal i objectes que l'autor vol redibuixar en pixel art
docs/prompts-armes.md   Prompts de Nano Banana 3 per als sprites de les 12 armes (disseny de l'autor)
docs/prompts-prejudicis.md Prompts de Nano Banana 3 per als caps dels prejudicis (l'aranya, el talp, la rata i els seus atacs)
docs/prompts-mapa.md    Prompts de Nano Banana 3 per al portal, el cofre, les lletres, el tret enemic, els objectes del mapa i el títol
assets/README.md        Registre d'autoria i procés de cada imatge
assets/originals/       Imatges tal com surten de Nano Banana 3
assets/retrats/<id>.webp   Retrats 384×384 per a les cartes de selecció i la pantalla final
assets/sprites/<id>.webp    Fulls de 8 fotogrames per al camp de joc
assets/fonts/            Tipografia Atkinson Hyperlegible Next i la seva llicència (OFL.txt)
assets/terra/<època>.webp Terra de cada època (1024×1024, LPC Revised, tria de l'autor), i `<època>-peces.webp`, els seus 8 elements sòlids; carregats a `TERRA`. Els `.png` (Kenney) ja no es fan servir
assets/ui/               `tapes.png` (marc dels menús i del HUD), `pergami.webp` i `cuir.webp` (els carrega el CSS), marcs de paraules (`marc-*.png`) i efectes (`fx-*.png`) de Kenney, carregats a `UI`
assets/llicencies/       Llicència de cada paquet de tercers
tools/terres.json        Rajoles i peces de cada terra (per a `python tools/sprites.py terres`)
tools/ui.json            Marcs, textures i efectes (per a `python tools/sprites.py ui`)
assets/caps/<clau>.webp     Sprites dels caps (8 fotogrames), amb les mides a `BOSS_SPRITES`; es carreguen per capítols a `BART` (`loadBosses`, `loadBossArt`); mida al joc a `BOSS_LOOK`
assets/armes/<clau>.webp    Sprites de les 12 armes, carregats a `WEAPON_ART`/`WART` i dibuixats amb `wdraw`
assets/mapa/<clau>.webp     Cofre, tret enemic (`foc`, 2 fotogrames), lletres d'experiència (`lletres`, 3 fitxes), portal (`portal`, arc buit, i `remoli`, disc que gira darrere; `PORTAL_GEO`), àrees dels caps (`foguera` i `bassal`, 4 fotogrames; `HAZ_GEO`: el terra coincideix amb el cercle `h.r` on fan mal) i objectes (`obj-<clau>`; mides a `OBJ_W`, rètols de 3 trossos a `OBJ_SIGN`; `drawObjArt`), carregats a `MART` (`martOk`)
assets/titol/titol.webp     Títol del joc (proposta 3), al menú i a la benvinguda (`h1.logo`; si no carrega, classe `noimg` i torna el text)
tools/sprites.py        Processa fulls de fotogrames, retrats i sprites d'arma (Python: pillow, numpy, scipy)
tools/prova.js          Proves automàtiques (Node, sense instal·lar res); vegeu la secció 8
tools/paraules.js       Regenera docs/paraules.md i comprova la llista (Node)
servidor/esquema.sql    Taules, seguretat i funcions de Supabase (comptes i classificacions)
servidor/cron.sql       Tasca diària de neteja de partides abandonades
servidor/revisio.sql    Consultes de moderació per a l'autor
servidor/README.md      Posada en marxa, seguretat i moderació (per a l'autor)
```

---

## 5. Regles de joc establertes

### 5.1 Estructura de la partida (decisions de l'autor, 16-12-2026)

- **Capítols de 6 minuts** (`CH_TIME=360`), amb **3 caps** a 1:30, 3:20 i 5:00 (`BOSS_AT=[90,200,300]`). El tercer és el **gran cap**.
- Quan cau el gran cap s'obre un **portal**. El jugador hi pot entrar **quan vulgui**; en entrar, tria entre passar al capítol següent o quedar-se.
- Si el rellotge arriba a zero sense haver vençut el gran cap, el gran cap continua (s'enfureix) i el portal no s'obre fins que cau.
- **Temps afegit:** quan s'acaba el rellotge, els enemics creixen de manera exponencial, però l'experiència i la tinta també. Quedar-s'hi és una aposta.
- En passar el portal **es conserva tot**: nivell, armes, toms i vitalitat. Es recupera un 50% de la vida i l'experiència de les lletres que quedaven a terra.
- **Sala del prejudici** (idea de l'autor, 17-12-2026): el portal no porta directament al capítol següent sinó a una sala tancada amb un cap que representa un prejudici lingüístic. Vegeu 5.14.
- Les partides **sempre comencen al capítol I**. El capítol més alt queda com a rècord.
- Els capítols són infinits: segueixen les èpoques de la literatura (`ERES`) i, després de la desena, tornen a començar com a «reedició II, III…».

### 5.2 Límits (decisions de l'autor, 16-12-2026)

| Element | Límit | Constant |
|---|---|---|
| Nivell de cada arma | **10** | `WEAPON_MAX` |
| Vegades que es pot acumular cada tom | **10** (Còpies i Rebot: 3) | `TOME_MAX`, `T.max` |
| Vegades que es pot acceptar cada tracte del mapa amb beneficis acumulables | 10 | `DEAL_MAX` |
| Espais d'arma | 6 d'inici, fins a 9 amb el Follet | `BASE_SLOTS`, `MAX_SLOTS`, `G.maxW` |

- Quan no queda res per millorar, les cartes de nivell, els cofres, l'Ateneu i el Mestre donen una **recompensa a l'atzar** (decisió de l'autor): vida (+30%), tinta o vitalitat (+5). Són les `FILLERS`.
- Les millores permanents de la **Biblioteca** (tenda entre partides) **no tenen límit**; cada nivell costa més (`shopCost`).

### 5.3 Pacte amb el Follet (idea de l'autor, 16-12-2026)

- Objecte del mapa (`OBJS.follet`, color daurat). Apareix només si el jugador té **almenys 3 toms diferents** i menys de 9 espais d'arma.
- El jugador entrega **3 toms diferents**; cadascun perd un nivell (l'efecte es desfà de veritat amb `removeTome`). A canvi guanya **un espai d'arma** i el Follet deixa al mapa una arma que encara no té (`OBJS.armanova`).
- Si el jugador diu «Ara no», el Follet espera uns segons abans de tornar-ho a proposar.

### 5.4 Dificultat (idees de l'autor; xifres decidides per Claude)

- **Més enemics en pantalla:** límit adaptatiu (`PERF`). Comença a 340 a l'ordinador i 240 al mòbil; puja de 40 en 40 mentre el temps de càlcul per fotograma sigui inferior a 7 ms, fins a 650 (ordinador) o 420 (mòbil); baixa de 50 en 50 si supera els 12 ms. Amb més de 650 la pantalla esdevé il·legible. Des del 26-12-2026, `perfTick` també mira la durada total del fotograma: si passa de 24 ms, primer baixa el detall (`DET.n`: 1 sense halos i amb 40 números; 2, també amb el llenç al 70% de resolució) i, si no n'hi ha prou, el límit d'enemics; quan torna a anar fluid, el detall puja sol.
- **Enemics més resistents segons el nivell del jugador:** `levelMul = 1 + 0,035·(nivell−1) + 0,0006·(nivell−1)²` (×1,9 al nivell 20; ×6,3 al nivell 70). També: +2% d'aparicions i +1% de dany per nivell.
- Escalat per capítol: vida ×3,2 i dany ×1,6 per capítol; dins el capítol, vida ×(1 + temps/110) i dany ×(1 + temps/200). Tinta ×1,35 per capítol.
- Temps afegit: vida ×1,5 i dany ×1,3 cada 20 s; aparicions ×1,4 cada 15 s; un enemic d'elit cada 10 s; experiència i tinta ×(1 + temps afegit/30).
- **Topall per cop** (`COP_MAX`, decisió de Claude del 23-12-2026, pendent de revisió): cap cop no treu més del 65% de la vida màxima, després de l'armadura. Evita la mort d'un sol cop dels grans caps; mesures a `docs/disseny.md`.
- Enemics d'elit (cada 45 s): ×10 vida, ×1,5 dany, ×15 experiència, vora daurada, deixen un cofre.

### 5.5 Vitalitat de la llengua (idea de l'autor: «el jugador ha de sentir que pot beneficiar la llengua o malmetre-la»)

- Barra de 0 a 100 que comença a 50 (+3 per nivell de la millora «Escola de llengua»).
- **Llengua viva (≥70):** +15% d'experiència, més raresa a les cartes, +0,5 de vida/s.
- **Estable (30–69):** sense efectes.
- **Llengua malmesa (<30):** aparicions ×1,4 i vida dels enemics ×1,25. **En perill (≤10):** ×1,8 i ×1,5. Per sota de 40, el full s'omple de taques de tinta.
- La tinta final es multiplica per `0,7 + vitalitat/100·0,8` (entre ×0,7 i ×1,5).
- Completar una paraula objectiu: +2. Rebutjar un tracte dolent: +3.

### 5.6 Objectes del mapa

Apareixen cada 16 s/(1 + Fortuna), com a màxim 6 alhora. Els verds s'activen en tocar-los; els morats obren una decisió (acceptar el tracte o rebutjar-lo i corregir-lo).

| Clau | Nom | Tipus | Vitalitat | Efecte |
|---|---|---|---|---|
| `dicc` | Diccionari obert | bo | +3 | Tria 1 tom entre 3 (rar o millor) |
| `ateneu` | Ateneu popular | bo | +8 | Cal quedar-s'hi 5 s; millora una arma i cura un 30% |
| `rosa` | Rosa i llibre | bo | +4 | Atreu totes les lletres i cura un 20% |
| `mestre` | Mestre d'escola | bo | +5 | Duplica un tom (si no és al màxim) |
| `retol` | Rètol per corregir | bo | +6 | Corregeix una paraula (va al glossari) i dona experiència |
| `font` | Font del Canigó | bo | +3 | Cura tota la vida |
| `traductor` | Traductor automàtic | dolent | −12 | +35% de dany; els enemics deixen un 20% menys de lletres |
| `calcs` | Cofre de calcs | dolent | −10 | Tom llegendari; enemics un 15% més ràpids |
| `publi` | Publicitat amb faltes | dolent | −8 | Tinta immediata |
| `altaveu` | Altaveu d'anglicismes | dolent | −10 | +1 projectil; molts més anglicismes |
| `pacte` | Pacte del barbarisme | dolent | −20 | Cura total i 3 nivells de cop |
| `follet` | Pacte amb el Follet | neutre | 0 | Vegeu 5.3 |
| `armanova` | Arma del Follet | — | 0 | Només apareix després del pacte |

**Elements sòlids** (idea de l'autor, 23-12-2026; xifres de Claude pendents de revisió): arbres, roques, columnes, fonts… de cada època. **Aturen el jugador i els enemics; els trets, les armes i els caps hi passen** (decisió de l'autor). Una peça com a màxim per casella de 360 px (`SOL_C`), en un 45% (`SOL_P`), a 90 px de la vora (`SOL_M`) i a 220 px de l'inici (`SOL_INICI`); cap a la sala del prejudici. Tot el que aparegui al mapa i s'hagi d'agafar ha de passar per `pushOut`.

### 5.7 Caps del folklore català (idea de l'autor: «dimonis, mòpies, follets, gegants, cíclops, bruixes…»)

Patrons decidits per Claude, pendents de revisió de l'autor; la flauta del Follet, les àrees verdes de la Bruixa i la fase 2 de la Bruixa i del Dimoni són idees de l'autor (21-12-2026), amb xifres de Claude (vegeu `docs/disseny.md`). Cada cap passa a la **fase 2** quan li queda la meitat de la vida (més ràpid i més agressiu). Ordre: capítol I → follet, bruixa, **dimoni**; capítol II → mòpia, cíclop, **gegant**; i torna a començar (`FOLK`). Vida: 700 × [1; 1,6; 3,2] × escalat.

| Clau | Nom | Patró |
|---|---|---|
| `follet` | El Follet | Salta a prop del jugador i dispara en anell; toca la flauta (`FLAUTA`, `e.flute`): s'atura i les paraules properes corren cap a ell (×1,7). A la fase 2 es multiplica en tres follets petits, més ràpids (×1,6 de la velocitat base), que també toquen la flauta |
| `bruixa` | La Bruixa | Espiral contínua de trets (doble a la fase 2), invocacions i bassals verds al seu voltant (`G.hazards` amb `kind:'verd'`; sprite `bassal`). A la fase 2, velocitat ×1,6 i més àrees |
| `dimoni` | El Dimoni | Anells de foc i fogueres avisades sota el jugador (`G.hazards` amb `kind:'foc'`; sprite `foguera`). A la fase 2, doble de mal a tot (`e.dmg*=2`, una sola vegada) i fogueres de 108 px en lloc de 72 |
| `mopia` | La Mòpia | Gairebé invisible mentre es mou; apareix de cop a prop i dispara |
| `ciclop` | El Cíclop | Ventalls de trets apuntats; envestides a la fase 2 |
| `gegant` | El Gegant | Lent; cops de peu en cercle avisats que fan mal dins el radi |

**Sprites dels caps:** el Follet ja en té (18-12-2026): versió gran (cos de 128 px al joc, més del doble dels 58 px de l'autor; radi de col·lisió 50) i versió petita per als tres follets de la fase 2 (76 px; radi 30). La bruixa, el dimoni, el cíclop, el gegant i la mòpia en tenen des del 20-12-2026 (cos de 128, 150, 136, 160 i 128 px; radi 46, 56, 50, 56 i 46; els grans caps, el dimoni i el gegant, són els més grans). La bruixa camina volant amb l'escombra: mentre fa els fotogrames 0-3 s'enlaira 16 px (`fly` a `BOSS_LOOK`). La mòpia es dibuixa gairebé transparent mentre és invisible. Els prejudicis encara es dibuixen com a targetes de text. Cada cap té un aspecte (`e.look`, clau de `BOSS_LOOK`); `bossArt(e)` torna el sprite si s'ha carregat i, si no, el cap es dibuixa com a targeta (`enemySprite`). Dibuix: `drawBoss` (peus a `e.y + h/2`, de manera que el cercle de col·lisió queda al centre del cos; ombra i anell del color del cap, daurat si és el gran cap); fotogrames a `bossFrame` (6 en canviar de fase, `e.hurtT`; 7 mentre ataca, `e.tele`, `e.atkT`, `e.charge`, `e.slam`; 4-5 si està atrapat; 0-3 caminant); mira cap al jugador (`e.flipX`); centelleig blanc en rebre un cop (`bossWhite`); en morir deixa la seva figura ratllada (`bossDeadSprite`). Els follets petits porten una barra de vida pròpia.

### 5.8 Enemics: categories d'error (idea de l'autor sobre l'inventari; comportaments decidits per Claude)

300 paraules en 10 categories, cadascuna amb un comportament propi i un signe (camp `ic`, validats per l'autor el 23-12-2026; el significat és a `docs/paraules.md`). La llista completa és a `docs/paraules.md`. **L'autor, com a filòleg, ha de validar les paraules.**

| Clau | Signe | Categoria | Comportament | Apareix a partir de |
|---|:-:|---|---|---|
| `barb` | ñ | Barbarisme castellà | Persegueix | 0 s |
| `falta` | à | Falta d'accent | Ràpid i fràgil | 20 s |
| `calc` | = | Calc del castellà | Lent i resistent | 45 s |
| `doble` | 2 | Dobles consonants i ela geminada | Es duplica una vegada | 65 s |
| `angl` | w | Anglicisme | Dispara de lluny | 85 s |
| `dier` | ï | Falta de dièresi | Zigzag | 110 s |
| `guio` | - | Guionet de més o de menys | Envestides avisades amb «!» | 135 s |
| `bv` | v | Confusió entre B i V | En morir es parteix en una «b» i una «v» | 160 s |
| `gal` | œ | Mot francès sense adaptar | Rep la meitat de dany | 190 s |
| `ital` | z | Mot italià sense adaptar | Encercla el jugador i s'hi abalança | 220 s |
| `mini` | — | Lletra solta (intern) | Ràpid; no surt al glossari | — |

Els temps d'aparició s'acceleren als capítols alts (×(1 + 0,35·(capítol−1))).

### 5.9 Autors jugables

| Autor | Clau | Arma inicial | Passiva | Cop mestre | Vida | Cost (tinta) |
|---|---|---|---|---|---|---|
| Pompeu Fabra | `fabra` | Diccionari normatiu (`dicc`) | +10% de dany | Normes ortogràfiques | 100 | 0 |
| Ramon Llull | `llull` | Roda de l'Ars Magna (`roda`) | +15% d'àrea | Art General | 100 | 150 |
| Tirant lo Blanc | `tirant` | Espasa de Tirant (`espasa`) | +40 de vida i 2 d'armadura | Càrrega de Constantinoble | 140 | 300 |
| Mercè Rodoreda | `rodoreda` | Coloms de la plaça (`coloms`) | +10% de velocitat, +25% d'imant | Vol de la plaça | 100 | 500 |
| Jacint Verdaguer | `verdaguer` | Flama del Canigó (`flama`) | +15% d'experiència | Flama del Pirineu | 100 | 800 |
| Ausiàs March | `march` | Veles e vents (`veles`) | +15% de velocitat d'atac | Mar de veles | 100 | 1100 |
| Miquel Costa i Llobera | `costa` | Pi de Formentor (`pi`) | +20 de vida, +0,3 de vida/s | Arrels de Formentor | 120 | 1400 |
| Maria Antònia Salvà | `salva` | Rima consonant (`rima`) | +15% de durada, +10% d'experiència | Espigues en flor | 100 | 1800 |
| Víctor Català | `catala` | Apòstrof boomerang (`apos`) | +8% de crític | Solitud | 100 | 2300 |

**Cops mestres** (nom triat per l'autor el 23-12-2026; no diguis mai «ultimate» ni «ulti» al joc ni a la documentació, tret de les cites i dels noms interns `ult`, `ultFx`…, que es mantenen pels desaments). Cada autor en té un de propi (`COPS`, a `js/cops.js`; descripció al camp `ultd` de `CHARS`), segons la taula aprovada per l'autor; xifres de Claude a `docs/disseny.md`. Tots treuen un 12% de vida als caps una sola vegada. `G.ultFx` és el cop en marxa; el dibuix és a `drawCop`.

### 5.10 Armes (12)

| Clau | Nom | Nivell 1 | Nivell 10 (màxim) |
|---|---|---|---|
| `dicc` | Diccionari normatiu | Dany 14 · 1 projectil · perfora 0 | Dany 59 · 4 projectils · perfora 5 |
| `roda` | Roda de l'Ars Magna | Dany 12 · 2 lletres · radi 72 | Dany 48 · 7 lletres · radi 144 |
| `espasa` | Espasa de Tirant | Dany 20 · abast 105 | Dany 83 · abast 186 · doble tall |
| `coloms` | Coloms de la plaça | Dany 12 · 2 coloms | Dany 48 · 6 coloms · perforen |
| `accents` | Accents oberts i tancats | Dany 7 · 2 accents · perforen 1 | Dany 34 · 7 accents · perforen 4 |
| `punt` | Punt volat | Dany 4 cada 0,5 s · radi 62 | Dany 26,5 cada 0,3 s · radi 152 |
| `flama` | Flama del Canigó | Dany 8 per cremada · 1 foc · radi 50 | Dany 35 per cremada · 4 focs · radi 95 |
| `veles` | Veles e vents | Dany 8 · abast 170 | Dany 35 · abast 278 |
| `pi` | Pi de Formentor | Dany 14 · 2 arrels · atrapa 1,2 s | Dany 59 · 6 arrels · atrapa 2,1 s |
| `rima` | Rima consonant | Dany 10 · salta 3 cops | Dany 46 · salta 10 cops |
| `apos` | Apòstrof boomerang | Dany 12 · 1 apòstrof · abast 240 | Dany 57 · 4 apòstrofs · abast 348 |
| `guio` | Guionet | Dany 16 · 1 guionet | Dany 70 · 3 guionets |

### 5.11 Toms (16)

Cada tom té quatre rareses (Comú ×1, Rar ×1,5, Èpic ×2,2, Llegendari ×3,5) que multipliquen el valor base.

| Clau | Nom | Valor base | Màxim |
|---|---|---|---|
| `forca` | Tom de Força | +10% de dany | 10 |
| `cadencia` | Tom de Cadència | +8% de velocitat d'atac | 10 |
| `area` | Tom d'Àrea | +10% d'àrea | 10 |
| `rapidesa` | Tom de Rapidesa | +7% de velocitat | 10 |
| `imant` | Tom d'Imant | +20% de radi de recollida | 10 |
| `vida` | Tom de Vida | +20 de vida màxima | 10 |
| `regen` | Tom de Regeneració | +0,6 de vida per segon | 10 |
| `saviesa` | Tom de Saviesa | +10% d'experiència | 10 |
| `sort` | Tom de Sort | +4% de crític i més raresa | 10 |
| `armadura` | Tom d'Armadura | +1,5 d'armadura | 10 |
| `evasio` | Tom d'Evasió | +4% d'esquivar un cop (màx. efectiu 60%) | 10 |
| `durada` | Tom de Durada | +12% de durada dels efectes | 10 |
| `fortuna` | Tom de Fortuna | +12% més objectes i elits | 10 |
| `malediccio` | Tom de Maledicció | +10% enemics, +15% experiència | 10 |
| `copies` | Tom de Còpies | +1 projectil a les armes de tret | 3 |
| `rebot` | Tom de Rebot | +1 rebot (diccionaris, accents, coloms) | 3 |

Topalls efectius al codi: cadència ×4, àrea ×3, durada ×3, velocitat ×2,5.

### 5.12 Biblioteca (millores permanents, sense límit)

Vida (+10), Dany (+5%), Velocitat (+3%), Imant (+8%), Experiència (+5%), Regeneració (+0,2/s), Inspiració (+6% de càrrega del cop mestre), Escola de llengua (+3 de vitalitat inicial), Mecenatge (+8% de tinta) i Esborrany (+1 canvi d'opcions). Cost: `base · creixement^nivell`.

### 5.13 Altres mecàniques

- **Paraula objectiu:** a dalt de la pantalla hi ha una paraula (FABRA, CANIGÓ…). Un 30% de les lletres que cauen són la següent que falta (en groc). Completar-la cura un 25%, dona +20 de cop mestre, +2 de vitalitat i experiència.
- **Errors corregits** (`G.kills`, `corregeix`): un per cada paraula de `CORR` corregida, inclosos el rètol i la publicitat. No compten les lletres soltes (`mini`), els caps ni els prejudicis («de la manera més objectiva», 23-12-2026).
- **Esquivar:** 2,2 s de recàrrega, invulnerable 0,25 s.
- **Experiència per nivell:** `5 + 4·n + 0,55·n²`.
- **Tinta de la partida:** per enemic, per segon, per cap (25 o 80), per paraula i per nivell, tot multiplicat pel capítol, el temps afegit i la vitalitat, més la tinta directa (Publicitat, cartes de recompensa).

### 5.14 Sala del prejudici (idea de l'autor, 17-12-2026)

- Decisions de l'autor: sala més petita i tancada, després del portal i abans del capítol següent; un cap que representa un **prejudici lingüístic**; tinta segons el temps: **1000** fins a 1:00, **300** fins a 2:00 i **100** si es triga més. És una **xifra fixa**, sense multiplicadors, que es desa (`save.tinta`) en el moment de vèncer-lo. En vèncer-lo, el joc mostra l'explicació del prejudici, **que escriu l'autor**: no n'inventis cap. Després, capítol següent.
- Dades: `PREJUDICIS` (`id`, `name`, `col`, `text`; `text:''` = «Explicació pendent de l'autor»), `PREJ_REWARD`, `prejReward(t)` (segons sencers del rellotge), `frase` (el prejudici), `cap` (clau a `BOSSK`; buit = cap provisional `prej`), `prejDe(capítol)`, `ARENA_W`×`ARENA_H` = 1500×1000. Un per capítol. El primer (`p1`) és «LA UTILITAT»; el segon i el tercer són el talp i la rata; els altres set tenen encara noms provisionals, «PREJUDICI 4» … «PREJUDICI 10» (ids `p4`…`p10`, decisió de l'autor). Pantalla `#sPrejList` (menú «Prejudicis»): els vençuts, amb el millor temps i l'explicació.
- Codi: `enterArena` (des de l'opció del portal), `arenaLogic`, `arenaWalls`, `arenaWin` (desa la tinta i `save.prej`), `openPrej` (pantalla `#sPrej`, estat `choice`, `G.prejOpen`), `prejContinue` → `nextChapter`. Dins la sala avança `G.arena.t` i no `G.ct`; no apareixen enemics, objectes ni caps del folklore.
- **L'aranya, «La utilitat»** (`p1`, idea de l'autor, 25-12-2026; `js/prejudicis.js`): atacs especials `anell` («No ets útil», cal travessar-lo esquivant), `tela` («Teranyina lingüística», `G.hazards` amb `kind:'tela'`, alenteix) i `fil` («Fil d'aranya», cal córrer per trencar-lo), a `e.esp`; bolles de teranyina (`G.eprojs` amb `kind:'seda'`). El text de l'explicació és de l'autor: **no el canviïs** sense consultar-l'hi. Objectiu de l'autor: un repte petit i assumible, i que sempre es visquin els tres atacs. Per això `e.minHp` (capoll) no deixa baixar la vida fins que els ha fet, i cada cop té topall (`hurtPlayer(dmg,max)`; `ARANYA.mal`, `e.cop`, `b.cap`). Tot el que tregui vida a un cap ha de respectar `e.minHp`.
- **El talp** (`p2`, «EL GIR», nom de l'autor) i **la rata** (`p3`, «MINORIA?», nom de l'autor), idees de l'autor (26-12-2026). Talp: `ona` (deixa `p.atur`: 0,5 s aturdit i 1 s desorientat, `trontolla`), `forat` (`e.sota`: davall terra no rep mal ni en fa) i `arenes` (`G.hazards`, xuclen). Rata: `virus` (es repliquen; `p.infec`, `infeccio`), `urpa` (con) i `plaga` (`e.files`; idea de Claude a petició de l'autor). Textos de l'autor: el del talp, resumit per Claude (pendent que el validi); el de la rata, amb retocs que l'autor va acceptar; originals sencers a `docs/disseny.md`.
- **Per afegir un altre prejudici:** fitxer propi a `js/` que omple `SALA.<clau>` (`inicia`, `ai`, `cos`, `fx`, `sobre`…), `SALA.zones` i `SALA.bales`; `BOSSK`, `BOSS_SPRITES`, `BOSS_LOOK`, `BOSS_FX` i `PREJUDICIS`; etiqueta `<script>` després de `prejudicis.js`; proves a `tools/prova.js`.
- Decisions de Claude pendents de revisió: vida del cap = dany per segon fet al gran cap × 60 s (× 130, × 85 i × 68 als capítols I, II i III, mesurat) (`G.finalFight`); cap provisional amb tres fases (`bossAI`, `case 'prej'`); xifres de l'aranya.

---

## 6. Arquitectura del codi

Seccions (comentaris `// =====`) i fitxer on són: UTILITATS a `nucli`; DADES, tenda i toms a `dades`; ART i LLENÇ a `art`; ARMES a `armes`; COPS MESTRES a `cops`; CAPS DE LA SALA i L'ARANYA a `prejudicis`, EL TALP a `talp`, LA RATA a `rata`; DESAMENT a `desament`; SO a `so`; PARTIDA a `partida` i `caps`; ELEMENTS SÒLIDS a `obstacles`; CARTES, DECISIONS, PAUSA I FINAL i PANTALLES a `pantalles`; DIBUIX a `dibuix`; EN LÍNIA a `linia`; ESDEVENIMENTS i BUCLE a `main`.

| Secció | Contingut |
|---|---|
| UTILITATS | `rand`, `pick`, `clamp`, `fmt` (nombres grans amb K, M, B…), `fmt1`, `fmtTime`, `roman`, `esc` |
| DADES | `ETYPES` (errors i paraules), `BEH_INFO`, `CORR` (error → forma correcta), `BOSSK`, `FOLK`, `ERES`, `TARGETS`, `CH_TIME`, `BOSS_AT`, `BOSS_MULT`, `CHARS` |
| ART DELS AUTORS | `SPRITES` (metadades dels fulls), `PORTRAITS`, càrrega d'imatges a `ART` |
| Tenda i toms | `SHOP`, `RARITIES`, `TOMES`, `OBJS` |
| ARMES | `WEAPONS` (cada arma té `st(L)`, `info(s)` i `update(w,dt)`), constants de límits |
| DESAMENT | `defaultSave`, `sanitize`, `loadSave`, `persist` |
| LLENÇ | mida i zoom, memòria cau de sprites (`getSprite`, `cardSprite`, `enemySprite`, `gemSprite`) |
| SO | sons sintetitzats amb WebAudio (`SFX`, `sfx(nom)`); no hi ha fitxers d'àudio |
| PARTIDA | estat `G`, escalats, `PERF`, `newRun`, graella espacial, enemics, caps, projectils, objectes, Follet, portal, efectes, `update(dt)` |
| CARTES | `genChoices`, `genDict`, `FILLERS`, `renderLevel`, `choose` |
| DECISIONS | `openChoice` / `resolveChoice` (tractes dolents i portal) |
| PAUSA I FINAL | `pauseGame`, `gameOver` (càlcul de tinta) |
| DIBUIX | fons de llibreta, `drawObj`, `render`, `drawHUD` (el HUD es dibuixa al llenç) |
| PANTALLES | `SCREENS`, `showScreen`, menús en HTML (`#sInici` benvinguda, `#sMenu`, `#sSelect`, `#sShop`, `#sGloss`, `#sHelp`, `#sSave`, `#sCredits`, `#sQuadern`, `#sPrejList`, `#sCompte`, `#sClass`, `#sPrivadesa`, `#sPrej`, `#sLevel`, `#sChoice`, `#sFollet`, `#sPause`, `#sOver`) |
| EN LÍNIA | Comptes i classificacions amb Supabase (opcional). `NET` (sessió), `netReq`, `netToken` (renova la sessió), `netRpc`, `netSignup`/`netLogin`/`netLogout`/`netChangePw`/`netDelete`; partides: `netStart` (a `startRun`), `netFita` (a `nextChapter`), `netFinish` (a `gameOver`, escriu a `#overNet`), cua `netQueue`/`netFlush`; pantalles `renderCompte`, `renderClass`; benvinguda (`#sInici`, surt a l'arrencada si no hi ha sessió; `compteAct(kind, f)` amb `CU_F`/`IN_F`); taula del menú `renderMenuRank` (estat `MR`, 60 s de memòria; `#menuRank` 20 files, `#menuRankM` 10 per sota de 1180 px). Claus de `localStorage`: `lletrabonk_compte` (sessió) i `lletrabonk_pendent` (fites i finals per enviar), **mai dins `save`**. `G.tocada`: la partida no compta (s'ha accedit a `window.__lb`, que ara és un `Proxy` que marca `lbUsed`) |
| ESDEVENIMENTS | teclat, ratolí, tàctil (palanca virtual), botons |
| BUCLE | `loop` amb `requestAnimationFrame`; mesura el rendiment per a `PERF` |

**Estats** (`state`): `menu`, `playing`, `levelup`, `choice` (tractes, portal, Follet i pantalla del prejudici), `paused`, `gameover`. Només `playing` fa avançar el joc.

**Llistes d'entitats de `G`** (`enemies`, `projs`, `eprojs`, `gems`, `zones`, `chests`, `parts`, `floaters`, `slashes`, `deadFx`, `gusts`, `roots`, `bolts`, `objs`, `hazards`): s'eliminen marcant `dead=true` i es compacten a `cleanup()`. **Si crees una llista nova**, afegeix-la a `newRun`, a `ARRS` i a la neteja de `nextChapter`.

**Graella espacial:** `buildGrid()` i `query(x,y,r,fn)` amb cel·les de 64 px. El radi de qualsevol enemic o cap ha de ser ≤ `MAXR-4` (56).

**Temps:** `G.t` és el temps total de la partida; `G.ct` és el temps dins el capítol (és el que fa servir el rellotge, els caps i l'escalat).

---

## 7. Com fer els canvis habituals

### Afegir o corregir paraules
1. Edita `ETYPES[clau].words` a `js/dades.js` (`'error':'forma correcta'`). Les claus han de ser úniques i cap forma correcta ha d'aparèixer també com a error.
2. Executa `node tools/paraules.js`: regenera `docs/paraules.md` i avisa si hi ha repeticions.
3. El glossari i el comptador (`GLOSS_TOTAL`) s'actualitzen sols.

### Afegir un autor amb gràfics
1. L'autor genera el retrat i el full de 8 fotogrames amb `docs/prompts-sprites.md`.
2. `python tools/sprites.py full <full.png> <id>` (afegeix `--magenta` si el fons és #FF00FF, `--estricte` si el dibuix té liles o morats, com el fulard de Salvà, i `--salt` si el personatge camina a salts, com el falcó de March) i `python tools/sprites.py retrat <retrat.jpg> <id>`.
3. Copia la línia que escriu l'eina a `SPRITES` i afegeix el retrat a `PORTRAITS`.
4. Desa els originals a `assets/originals/` i anota'ls a `assets/README.md`.

Format dels fulls: 8 fotogrames en una fila (0–3 caminar, 4–5 repòs, 6 cop rebut, 7 atac especial), cos de 112 px d'alçada; al joc el cos es dibuixa a 58 px (`BODY_H`) i es gira quan el jugador va cap a l'esquerra.

### Afegir una arma
Entrada a `WEAPONS` amb `name`, `ab` (abreviatura de 3 caràcters per al HUD), `color`, `desc`, `st(L)`, `info(s)` i `update(w,dt)`. Si fa servir un projectil nou, cal dibuixar-lo a `render` i, si s'ha de moure diferent, tractar-lo a `updateProjs`. Respecta el límit de nivell 10.

### Afegir un tipus d'enemic
Entrada a `ETYPES` amb `name`, `ic` (signe de la categoria, un caràcter), `color`, `beh`, `unlock`, `w`, estadístiques i `words`. Si el comportament és nou: afegeix-lo a `BEH_INFO` i programa'l a `updateEnemies` (branca `beh===...`).

### Afegir un cap
Entrada a `BOSSK`, posició a `FOLK`, `case` a `bossAI` (retorna `true` si controla el seu propi moviment) i, si té avisos visuals, dibuixa'ls a «avisos dels caps» dins `render`.

Sprite d'un cap: `python tools/sprites.py full <full.png> <clau> --magenta --carpeta caps --cos 256` (`--cos 160` per a una versió petita). Copia la línia que escriu l'eina a `BOSS_SPRITES` i afegeix l'aspecte a `BOSS_LOOK` (`art`, `h` alçada del cos al joc, `r` radi de col·lisió, com a màxim `MAXR-4` = 56). Si l'aspecte té la mateixa clau que el cap a `BOSSK`, `makeBoss` l'aplica sol; si no, passa-l'hi com a darrer argument (com fa `splitFollet` amb `follet-petit`). Anota l'original a `assets/README.md`.

### Afegir un objecte del mapa
Entrada a `OBJS` (`good: true` verd, `false` morat, `null` neutre), dibuix a `drawObj`, efecte a `applyGood` o `applyBad`, i regles d'aparició a `pickObjKind` si cal.

---

## 8. Com provar

1. Executa `node tools/prova.js` (menys d'un minut; `partides` i `regles` en fan només una part): juga partides simulades amb els nou autors i comprova els errors ja corregits, el desament, les trampes, la xarxa i que no falti cap fitxer. **Ha de sortir «0 malament» abans de cada publicació.** Si corregeixes un error nou, afegeix-hi una prova. Per a canvis que no han de tocar les regles (dibuix, estructura), compara `node tools/prova.js empremta` abans i després: ha de sortir idèntic.
2. Obre `index.html` al navegador amb la consola oberta: no hi ha d'haver cap error.
3. Prova en mida d'ordinador i de mòbil (390 × 780 amb tàctil).
4. Per accelerar proves des de la consola: `__lb.start('fabra')`, `__lb.G.ct=290` (salta al gran cap), `__lb.G.p.hp=__lb.G.p.maxHp=1e6` (invulnerable), `__lb.enterArena()` (sala del prejudici).
5. Si pots, fes servir Playwright amb Chrome sense finestra per automatitzar-ho i fer captures.
6. Per cada canvi de regles, comprova també: límits (armes 10, toms 10), Follet, portal, temps afegit, glossari i desament.
7. **Part en línia.** Qualsevol accés a `window.__lb` fa que les partides deixin de comptar: per provar una partida «legítima», fes una còpia del joc al scratchpad que exposi l'objecte `LB` (a `js/main.js`) sense el `Proxy`, o controla el joc només amb clics i tecles. El servidor compara el temps de joc amb el temps real: les proves amb temps virtual (`--virtual-time-budget`) són rebutjades, i cal fer-les en temps real (Chromium amb `--remote-debugging-port`; el bucle del joc avança sol). Proves del servidor: comptes de prova `prova_claude_*`, que s'esborren en acabar (`esborra_compte`). Cada canvi a `servidor/esquema.sql` l'ha d'executar l'autor a l'editor SQL de Supabase; després, crida cada funció almenys una vegada.

---

## 9. Procés de treball amb l'autor

- **Pregunta abans de canviar una decisió de l'autor** (seccions 5.1–5.3, 5.5 i el sentit de 5.4, 5.7 i 5.8). Les xifres i els patrons que va decidir Claude es poden ajustar, però avisa'l i registra-ho.
- **Les idees noves les proposa l'autor.** Si li suggereixes alguna cosa, deixa clar que és un suggeriment teu i, si l'accepta, registra-ho com a tal.
- Cada canvi rellevant va a `CHANGELOG.md` (secció de la versió en curs) i, si és de disseny, a `docs/disseny.md`.
- No facis `git commit` ni `git push` si l'autor no ho demana. Quan ho demani, explica-li en una frase què s'enviarà.
- Mantén el README al dia quan canviïn les xifres públiques (nombre d'autors, armes, paraules…).

---

## 10. Pendent

- **Terres, elements sòlids i menús nous** (fets el 23-12-2026 amb la tria de l'autor; vegeu `docs/disseny.md`): l'autor ha de revisar jugant les xifres dels elements sòlids i l'aspecte dels menús. Codi de les làmines, fora del repositori: `/home/joan/.claude/plans/lletrabonk-mostres/`.
- **Revisió de l'autor** (vegeu `docs/disseny.md`, 23-12-2026): equilibri dels nou cops mestres, que comprovarà jugant i amb les proves dels jugadors. La decoració dels terres i els signes de les categories estan acceptats.
- **Servidor:** l'autor va executar el nou `servidor/esquema.sql` a Supabase el 23-12-2026; provat amb comptes de prova (desempat, fites, classificacions i accessos anònims rebutjats), i `restauracio/lletrabonk-esquema.sql` del repositori de còpies ja és igual.
- **Prejudicis lingüístics:** fet el primer, «La utilitat» (l'aranya, 25-12-2026): sprite i atacs fets amb imatges de l'autor (`assets/mapa/aranya-*.webp`, a `MART`; es carreguen amb `BOSS_FX`); falta que l'autor en revisi les xifres jugant. Fets també el segon, **el talp**, i el tercer, **la rata** (26-12-2026), amb imatges i textos de l'autor: el text de la rata ja és acceptat (vespre del 26-12-2026); falta que validi el resum del text del talp i les xifres. Per als altres set, l'autor ha de donar la criatura, els atacs, el nom, la frase i l'explicació.
- **Revisió de l'autor** de les decisions visuals de Claude del 17-12-2026 (vespre): marcs de cada tipus de paraula, efectes, colors dels prejudicis, lema «Salva la llengua. Defensa-la.» (vegeu `docs/disseny.md`).

- **Interfície i menús:** el HUD segueix la distribució «Centre compacte» i la pàgina inicial és el llibre obert, tots dos aprovats per l'autor (17-12-2026). La resta de menús no es redissenya sense les seves indicacions.
- **Sprites dels caps del folklore:** fets tots els del folklore (Follet gran i petit, bruixa, dimoni, mòpia, cíclop i gegant); falten els prejudicis.
- **Atacs de fase dels caps** (idea de l'autor, 21-12-2026): fets el Follet, la Bruixa i el Dimoni, amb els sprites de la foguera i del bassal; falten el gegant, la mòpia i el cíclop.
- **Enciclopèdia de criatures** (idea de l'autor, 18-12-2026; concretada el 20-12-2026): un inventari de criatures amb els retrats dels caps, que el jugador **desbloqueja a mesura que avança** i que **apareix a la fitxa del seu compte**. Els retrats del Follet, la bruixa, el dimoni, la mòpia, el cíclop, el gegant, l'aranya, el talp i la rata (`assets/originals/<clau>-retrat.png`) es reserven per a aquesta enciclopèdia. No la programis fins que l'autor escrigui les definicions i explicacions de cada criatura (no n'inventis cap).
- **Sprites dels atacs, del portal i dels objectes del mapa** (idea de l'autor, 17-12-2026; inventari a `docs/llista-sprites.md`). Les armes ja tenen el disseny de l'autor i els prompts a `docs/prompts-armes.md`; ja hi són totes dotze. La Flama del Canigó ja és la versió 2 (18-12-2026). Fets: el cofre, el tret enemic i les lletres d'experiència (20-12-2026; fitxes de 20 px i 26 px les grosses; `gemSprite`), el portal i els 13 objectes del mapa (21-12-2026), i el títol (proposta 3, triada per l'autor «de moment», 21-12-2026; prompts a `docs/prompts-mapa.md`) (`python tools/sprites.py arma <imatge> <clau> <amplada del fitxer> [--graella CxF] [--sense-retall] [--separa-esquerra <amplada>] [--carpeta mapa|titol] [--retall-propi]`).
- **Revisió filològica de les 300 paraules** (`docs/paraules.md`; les 187 darreres les va proposar Claude i l'autor les va acceptar el 23-12-2026; si hi detecta cap errada, es corregirà). No es pot fer cap buidatge del DIEC2 (secció 2, punt 7): per ampliar la llista, contrasta-la amb el diccionari lliure de Softcatalà i consulta al DIEC2 només casos solts. Casos que l'autor ha de mirar especialment: «dona igual», «en quant a», les hipercorreccions «egoïsme» i «traduïr», l'adaptació «tiramisú», i «café», «francés», «anglés» i «pagés», que l'IEC considera acceptables amb accent agut (vegeu `docs/disseny.md`, 17-12-2026).
- **Equilibri** després que l'autor jugui amb els límits nous i amb el topall per cop. Cal mirar si March, Víctor Català i Tirant van curts de força contra el primer gran cap.
- **Comptes i classificacions** (20-12-2026): l'autor ha triat la classificació «Aquesta setmana» (no la del mes) i les còpies amb GitHub Actions al repositori privat `Filojoan/lletrabonk-copies` (fetes i assajades el 20-12-2026; vegeu `servidor/README.md`); desempat de «Capítol més alt» decidit el 22-12-2026 (arribar-hi abans); queden pendents els noms amb accents o no, la revisió de la política de privadesa (`#sPrivadesa`).
- **Fase 2: progrés al núvol** (pla aprovat per l'autor el 21-12-2026; **no s'implementa fins que ho digui**, ara toca provar mecàniques amb jugadors). Gratuït, al mateix projecte Supabase: taula `progres`, funcions `llegeix_progres` i `desa_progres`, i `p_tinta` a `acaba_partida`. Decisions de l'autor, entre opcions proposades per Claude: comprovacions bàsiques al servidor contra les trampes, i, si hi ha dos dispositius, s'ajunta el millor de cada un. Pla complet: `/home/joan/.claude/plans/aquesta-fase-2-de-tidy-thompson.md` (fora del repositori).
- Publicar la `0.2.0` a GitHub quan l'autor ho decideixi (etiqueta `v0.2.0`).
