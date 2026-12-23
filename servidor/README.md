# Servidor de Lletrabonk (comptes i classificacions)

Els comptes i les classificacions en línia es desen a **Supabase** (pla gratuït), al projecte `Lletrabonk` de l'organització `lletrabonk`, a Frankfurt (UE). El joc continua a GitHub Pages i funciona igual sense connexió: la part en línia és opcional.

| Fitxer | Per a què serveix |
|---|---|
| `esquema.sql` | Taules, seguretat i funcions. S'enganxa a l'editor SQL de Supabase. Es pot tornar a executar sense perdre dades. |
| `cron.sql` | Tasca diària que tanca les partides que han quedat obertes més de 48 h. |
| `revisio.sql` | Consulta de moderació (només llegeix). |

**Mai no posis al joc, al repositori ni en cap conversa la clau secreta (`sb_secret_…` o `service_role`) ni la contrasenya de la base de dades.** Al joc només hi va l'adreça del projecte i la clau pública (`sb_publishable_…`), que és pública per disseny: la seguretat la donen les regles d'`esquema.sql`.

## Com funciona la seguretat

- Els jugadors **no poden llegir ni escriure directament cap taula**. Tot passa per funcions del servidor que comproven les dades.
- Les contrasenyes les desa Supabase xifrades (bcrypt): ningú no les pot llegir, tampoc l'autor.
- Els comptes no tenen correu. Internament, Supabase hi veu una adreça inventada (`nom@jugadors.lletrabonk.invalid`) que no rep mai cap missatge. Per això **no es pot recuperar una contrasenya oblidada**; l'autor la pot canviar (vegeu «Moderació»).
- Cada partida comença i acaba amb l'hora del servidor. El servidor rebutja:
  - un temps de joc més llarg que el temps real;
  - un capítol al qual no es pot haver arribat (el gran cap no surt fins als 300 s de cada capítol);
  - partides sense una fita per cada capítol;
  - més de 500 errors corregits per segon (el màxim real mesurat és d'uns 170).
- **Límit conegut:** qui sàpiga programar pot fer trampes «creïbles», sobretot a la classificació d'errors (per exemple, fer-se invulnerable des de la consola del navegador i jugar una partida llarga). Cap joc de navegador no ho pot impedir del tot. Per això hi ha la moderació. La classificació de capítols és més sòlida, perquè depèn del temps real.

## Posada en marxa (un sol cop)

1. **Authentication → Sign In / Providers → Email**
   - **Enable Email provider:** activat. És el mecanisme de nom i contrasenya, encara que no s'enviï cap correu.
   - **Confirm email:** desactivat.
   - **Minimum password length:** 8.
   - Desa (Save).
2. **Authentication → Rate Limits:** mira els límits per adreça IP. Per defecte, 30 registres cada 5 minuts i 150 inicis de sessió cada 5 minuts. Si molta gent juga des de la mateixa xarxa (una aula, una wifi pública) i rep l'avís «Massa intents», es poden apujar aquí.
3. **SQL Editor → New query:** enganxa tot `esquema.sql` i prem **Run**. Ha de dir «Success. No rows returned».
4. **Integrations → Cron → Enable**. Després, a l'editor SQL, enganxa `cron.sql` i prem **Run**.
5. A l'editor SQL, enganxa `revisio.sql`, prem **Save** i posa-li el nom «Revisió».

## Com s'ordena la classificació

- **Capítol més alt:** primer, el capítol. Si hi ha empat, qui ha entrat més de pressa al darrer capítol (temps de joc de la seva última fita) i, després, més errors corregits. Al capítol I, on encara no hi ha cap fita, decideixen els errors. Decisió de l'autor (22-12-2026).
- **Errors corregits:** el nombre d'errors.

La consulta F de `revisio.sql` busca partides del mateix compte que se solapen en el temps. No es rebutgen soles, perquè una partida legítima pot haver quedat pendent d'enviar.

## Moderació

La classificació d'errors depèn de la moderació. Una vegada a la setmana, o quan algú avisi:

1. **SQL Editor → Revisió → Run.** Mira les columnes `errors_per_minut`, `nivell` i `partides_del_compte`. Desconfia, per exemple, de xifres molt per sobre de la resta, de molts errors amb un nivell baix o d'un compte nou amb una sola partida enorme.
2. **Amagar una partida:** Table Editor → `partides` → busca-la pel camp `id` → posa `amagada` a `true`. També es pot fer amb l'ordre C de `revisio.sql`.
3. **Bloquejar un compte:** Table Editor → `perfils` → posa `bloquejat` a `true`. El compte desapareix de les classificacions i no pot començar partides noves.
4. **Canviar la contrasenya d'un jugador que l'ha oblidada** (els jugadors escriuen a lletrabonk@protonmail.com; abans, demana-li dades que només sap qui hi juga, com quan va crear el compte i amb quin autor juga més): a l'editor SQL, l'ordre E de `revisio.sql` (canvia el nom i la contrasenya nova, treu els `--` del començament de les línies i prem Run). Fes-la arribar al jugador per un canal privat.
5. **Prohibir paraules dins els noms:** Table Editor → `noms_prohibits` → Insert row (en minúscules, sense accents). Només afecta els comptes nous. Un compte existent amb un nom ofensiu es bloqueja (pas 3) o s'esborra (Authentication → Users → Delete user).

## Si el projecte es posa en pausa

En el pla gratuït, Supabase posa el projecte en pausa després d'**una setmana sense activitat**. El joc continua funcionant, però sense classificacions. Per reactivar-lo: tauler de Supabase → projecte → **Restore**.

## Còpies de seguretat

El pla gratuït de Supabase no en fa. Decisió de l'autor (20-12-2026): còpia completa setmanal amb GitHub Actions al repositori **privat** [`Filojoan/lletrabonk-copies`](https://github.com/Filojoan/lletrabonk-copies).

- Cada dilluns es copien els rols, l'esquema i les dades, **comptes inclosos** (esquema `auth`). Les còpies es guarden 90 dies com a artefactes de cada execució.
- La connexió a la base de dades és el secret `SUPABASE_DB_URL` del repositori privat (*Session pooler*, perquè les màquines de GitHub no tenen IPv6). Si canvies la contrasenya de la base de dades, cal actualitzar-lo.
- Per fer-ne una ara: repositori privat → Actions → **Còpia de seguretat** → **Run workflow**.
- **Assaig de restauració fet el 20-12-2026:** una còpia restaurada en un projecte nou (`lletrabonk-assaig`, esborrat després) va funcionar sencera; un compte restaurat va poder entrar amb la seva contrasenya.

### Com es restaura (si mai calgués)

La còpia **no inclou** els dos disparadors sobre `auth.users` (creació del perfil i bloqueig de l'adreça) ni la tasca diària: la tasca de restauració els refà amb una còpia d'`esquema.sql` i `cron.sql` que hi ha al repositori privat (`restauracio/lletrabonk-esquema.sql` i `lletrabonk-cron.sql`). **Cada vegada que canviï `servidor/esquema.sql`, cal copiar-lo també allà.**

1. Crea un projecte nou a Supabase (Frankfurt) i repeteix-hi la «Posada en marxa» d'aquest document, passos 1 i 2: Email activat, «Confirm email» desactivat, mínim de 8 caràcters i, a més, els *magic links* desactivats. **No hi executis `esquema.sql`**: ho fa la restauració.
2. Activa-hi Integrations → Cron.
3. Al repositori privat, posa la connexió del projecte nou (*Session pooler*) al secret `ASSAIG_DB_URL`.
4. Actions → **Restauració** → Run workflow, amb el número de l'execució de la còpia (és a l'adreça de l'execució: `…/actions/runs/NÚMERO`).
5. Al joc, canvia `NET_URL` i `NET_KEY` (a `js/linia.js`) i l'adreça de `connect-src` a la capçalera d'`index.html`, per l'adreça i la clau pública del projecte nou, i publica'l.
