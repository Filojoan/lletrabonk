-- =====================================================================
-- Lletrabonk · consulta de moderació «Revisió»
-- Desa-la a Supabase → SQL Editor (botó «Save») per tenir-la a mà.
-- Només llegeix: no canvia res.
-- =====================================================================

-- A. Les 50 millors partides d'errors corregits, amb dades per detectar
--    xifres estranyes (errors per minut molt alts, nivell baix amb molts
--    errors, comptes nous amb poques partides…).
select f.nom,
       p.errors,
       round((p.errors / greatest(p.t_joc / 60, 1))::numeric, 0) as errors_per_minut,
       p.capitol,
       p.nivell,
       round((p.t_joc / 60)::numeric, 1)                             as minuts_de_joc,
       p.autor,
       p.versio_joc,
       p.fi_servidor                                                 as data,
       (select count(*) from public.partides q where q.usuari = p.usuari) as partides_del_compte,
       f.creat                                                       as compte_creat,
       p.amagada,
       f.bloquejat,
       p.id                                                          as id_partida,
       p.usuari                                                      as id_usuari
  from public.partides p
  join public.perfils f on f.id = p.usuari
 where p.estat = 'acabada'
 order by p.errors desc
 limit 50;

-- B. Partides rebutjades dels darrers 30 dies, amb el motiu.
-- select f.nom, p.motiu, p.capitol, p.errors, p.t_joc, p.inici_servidor, p.id
--   from public.partides p join public.perfils f on f.id = p.usuari
--  where p.estat = 'rebutjada' and p.inici_servidor > now() - interval '30 days'
--  order by p.inici_servidor desc;

-- C. Amagar una partida (canvia l'identificador):
-- update public.partides set amagada = true where id = '00000000-0000-0000-0000-000000000000';

-- D. Bloquejar un compte (no surt a les classificacions ni pot començar partides):
-- update public.perfils set bloquejat = true where nom = 'nom_del_jugador';

-- E. Posar una contrasenya nova a un jugador que l'ha oblidada (mínim 8
--    caràcters). Fes-la arribar al jugador per un canal privat.
-- update auth.users
--    set encrypted_password = extensions.crypt('contrasenya-nova', extensions.gen_salt('bf'))
--  where email = 'nom_del_jugador@jugadors.lletrabonk.invalid';
