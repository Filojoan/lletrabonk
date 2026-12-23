-- =====================================================================
-- Lletrabonk · esquema del servidor (Supabase / PostgreSQL)
-- © 2026 Joan González Sastre · PolyForm Noncommercial 1.0.0
--
-- Comptes d'usuari i classificacions en línia.
-- Com s'aplica: Supabase → SQL Editor → enganxa tot el fitxer → Run.
-- Es pot tornar a executar sense perdre dades (crea el que falta i
-- reescriu les funcions).
--
-- Regles de seguretat d'aquest fitxer:
--  · Cap jugador no pot llegir ni escriure directament les taules
--    (RLS activa sense cap política, i permisos retirats).
--  · Tot passa per funcions SECURITY DEFINER amb search_path buit: per
--    això totes les taules i funcions pròpies s'escriuen amb el nom
--    complet (public.…, auth.…).
--  · Cap comprovació no es fia del rellotge del jugador: només de
--    l'hora del servidor (now()).
-- =====================================================================

-- ---------------------------------------------------------------------
-- 1. TAULES
-- ---------------------------------------------------------------------

-- Perfil públic de cada compte. El nom és la part de l'adreça interna
-- abans de l'arrova (nom@jugadors.lletrabonk.invalid): no hi ha correu.
create table if not exists public.perfils (
  id         uuid primary key references auth.users (id) on delete cascade,
  nom        text not null unique check (nom ~ '^[a-z0-9_]{3,16}$'),
  bloquejat  boolean not null default false,
  creat      timestamptz not null default now()
);

-- Paraules que no poden aparèixer dins un nom d'usuari (es busquen com a
-- fragment). L'autor la pot ampliar des del Table Editor.
create table if not exists public.noms_prohibits (
  paraula text primary key check (paraula ~ '^[a-z0-9_]{2,16}$')
);

-- Una fila per partida. estat: oberta → acabada | rebutjada | abandonada.
create table if not exists public.partides (
  id              uuid primary key default gen_random_uuid(),
  usuari          uuid not null references public.perfils (id) on delete cascade,
  autor           text not null check (autor ~ '^[a-z]{2,20}$'),
  versio_joc      text not null check (versio_joc ~ '^[0-9A-Za-z.\-]{1,20}$'),
  inici_servidor  timestamptz not null default now(),
  fi_servidor     timestamptz,
  t_joc           double precision,
  capitol         integer,
  errors          integer,
  nivell          integer,
  estat           text not null default 'oberta'
                  check (estat in ('oberta', 'acabada', 'rebutjada', 'abandonada')),
  motiu           text,
  amagada         boolean not null default false
);
create index if not exists partides_usuari_inici on public.partides (usuari, inici_servidor);
create index if not exists partides_acabades on public.partides (estat, fi_servidor);
-- Per a les classificacions: només les partides que hi poden sortir.
create index if not exists partides_ranquing on public.partides (usuari, capitol desc, errors desc)
  where estat = 'acabada' and not amagada;

-- Una fita cada vegada que el jugador entra en un capítol nou (2, 3, …).
create table if not exists public.fites (
  partida  uuid not null references public.partides (id) on delete cascade,
  capitol  integer not null check (capitol >= 2),
  t_joc    double precision not null,
  errors   integer not null,
  hora     timestamptz not null default now(),
  primary key (partida, capitol)
);

-- ---------------------------------------------------------------------
-- 2. SEGURETAT DE LES TAULES
-- ---------------------------------------------------------------------
alter table public.perfils        enable row level security;
alter table public.noms_prohibits enable row level security;
alter table public.partides       enable row level security;
alter table public.fites          enable row level security;
-- Supabase dona permisos sobre les taules noves de «public» als rols
-- anon i authenticated: es retiren tots.
revoke all on table public.perfils, public.noms_prohibits, public.partides, public.fites
  from anon, authenticated;

-- ---------------------------------------------------------------------
-- 3. CONSTANTS DEL JOC (vegeu docs/disseny.md, 20-12-2026)
-- ---------------------------------------------------------------------
-- 300 s: el gran cap no surt fins als 300 s de cada capítol (BOSS_AT a js/dades.js).
-- 30 s: marge per al retard de la xarxa en començar la partida.
-- 48 h: durada màxima d'una partida oberta.
-- 30: partides que es poden començar en una hora.
-- 500·t + 2000: sostre d'errors corregits (el màxim mesurat amb un jugador
--   invulnerable i amb tot al màxim és d'uns 170 per segon).

-- ---------------------------------------------------------------------
-- 4. CREACIÓ DEL PERFIL (en registrar-se)
-- ---------------------------------------------------------------------
-- S'executa quan Supabase crea un compte. Si el nom no és vàlid, el
-- registre falla sencer: no queden comptes sense perfil.
create or replace function public.nou_compte()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_nom text;
begin
  if new.email is null
     or new.email !~ '^[a-z0-9_]{3,16}@jugadors\.lletrabonk\.invalid$' then
    raise exception 'lletrabonk: adreça no permesa';
  end if;
  v_nom := split_part(new.email, '@', 1);
  if exists (select 1 from public.noms_prohibits np
             where position(np.paraula in v_nom) > 0) then
    raise exception 'lletrabonk: nom no permès';
  end if;
  insert into public.perfils (id, nom) values (new.id, v_nom);
  return new;
end;
$$;

drop trigger if exists lletrabonk_nou_compte on auth.users;
create trigger lletrabonk_nou_compte
  after insert on auth.users
  for each row execute function public.nou_compte();

-- L'adreça interna és el nom d'usuari: no es pot canviar. Sense aquest
-- bloqueig, un jugador podria entrar amb un altre nom (o amb un nom
-- prohibit) mentre el perfil en mostra un altre.
create or replace function public.adreca_fixa()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if new.email is distinct from old.email then
    raise exception 'lletrabonk: l''adreça del compte no es pot canviar';
  end if;
  return new;
end;
$$;

drop trigger if exists lletrabonk_adreca_fixa on auth.users;
create trigger lletrabonk_adreca_fixa
  before update of email on auth.users
  for each row execute function public.adreca_fixa();

-- ---------------------------------------------------------------------
-- 5. FUNCIONS D'ESCRIPTURA (només jugadors amb sessió)
-- ---------------------------------------------------------------------

-- Comença una partida. Torna l'identificador que el joc ha de fer servir.
create or replace function public.comenca_partida(p_autor text, p_versio text)
returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_uid uuid := auth.uid();
  v_id  uuid;
begin
  if v_uid is null then
    raise exception 'lletrabonk: cal iniciar sessió';
  end if;
  if not exists (select 1 from public.perfils where id = v_uid and not bloquejat) then
    raise exception 'lletrabonk: compte no disponible';
  end if;
  -- Les partides pròpies obertes de fa més de 48 h queden abandonades.
  update public.partides
     set estat = 'abandonada', motiu = 'oberta més de 48 h'
   where usuari = v_uid and estat = 'oberta'
     and inici_servidor < now() - interval '48 hours';
  if (select count(*) from public.partides
       where usuari = v_uid and inici_servidor > now() - interval '1 hour') >= 30 then
    raise exception 'lletrabonk: massa partides en una hora';
  end if;
  insert into public.partides (usuari, autor, versio_joc)
  values (v_uid, p_autor, p_versio)
  returning id into v_id;
  return v_id;
end;
$$;

-- Fita: el jugador acaba d'entrar al capítol p_capitol.
-- Torna 'ok', o 'rebutjada' si la fita és impossible.
create or replace function public.fita(p_partida uuid, p_capitol integer,
                                       p_t double precision, p_errors integer)
returns text
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_uid   uuid := auth.uid();
  v_p     public.partides%rowtype;
  v_ant   public.fites%rowtype;
  v_motiu text;
begin
  select * into v_p from public.partides where id = p_partida and usuari = v_uid
     for update;
  if not found then
    raise exception 'lletrabonk: partida no trobada';
  end if;
  -- Reenviament d'una fita que ja s'havia desat (tall de xarxa): no fa res.
  if exists (select 1 from public.fites where partida = p_partida and capitol = p_capitol) then
    return 'ok';
  end if;
  if v_p.estat <> 'oberta' then
    return v_p.estat;
  end if;

  select * into v_ant from public.fites
   where partida = p_partida order by capitol desc limit 1;

  -- «between» també rebutja NaN i infinit (a Postgres, NaN és més gran que qualsevol nombre).
  if p_capitol is null or p_t is null or p_errors is null or not (p_t between 0 and 1e7) then
    v_motiu := 'fita incompleta';
  elsif p_capitol <> coalesce(v_ant.capitol, 1) + 1 then
    v_motiu := 'fita fora d''ordre';
  elsif p_t < 300.0 * (p_capitol - 1) then
    v_motiu := 'capítol massa ràpid';
  elsif p_t > extract(epoch from now() - v_p.inici_servidor)::double precision + 30 then
    v_motiu := 'temps de joc superior al temps real';
  elsif p_errors < coalesce(v_ant.errors, 0) or p_errors > 500 * p_t + 2000 then
    v_motiu := 'errors impossibles';
  elsif p_t < coalesce(v_ant.t_joc, 0) then
    v_motiu := 'temps de joc decreixent';
  end if;

  if v_motiu is not null then
    update public.partides
       set estat = 'rebutjada', motiu = v_motiu, fi_servidor = now()
     where id = p_partida;
    return 'rebutjada';
  end if;

  insert into public.fites (partida, capitol, t_joc, errors)
  values (p_partida, p_capitol, p_t, p_errors);
  return 'ok';
end;
$$;

-- Final de la partida. Torna {estat, motiu}.
create or replace function public.acaba_partida(p_partida uuid, p_t double precision,
                                                p_capitol integer, p_errors integer,
                                                p_nivell integer)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_uid    uuid := auth.uid();
  v_p      public.partides%rowtype;
  v_n      integer;
  v_max    integer;
  v_ult    public.fites%rowtype;
  v_motiu  text;
  v_real   double precision;
begin
  select * into v_p from public.partides where id = p_partida and usuari = v_uid
     for update;
  if not found then
    raise exception 'lletrabonk: partida no trobada';
  end if;
  -- Reenviament o partida ja tancada: es torna l'estat sense canviar res.
  if v_p.estat <> 'oberta' then
    return jsonb_build_object('estat', v_p.estat, 'motiu', v_p.motiu);
  end if;

  v_real := extract(epoch from now() - v_p.inici_servidor)::double precision;
  select count(*), max(capitol) into v_n, v_max from public.fites where partida = p_partida;
  select * into v_ult from public.fites where partida = p_partida order by capitol desc limit 1;

  if v_real > 48 * 3600 then
    update public.partides set estat = 'abandonada', motiu = 'oberta més de 48 h'
     where id = p_partida;
    return jsonb_build_object('estat', 'abandonada', 'motiu', 'oberta més de 48 h');
  end if;

  if p_t is null or p_capitol is null or p_errors is null or p_nivell is null
     or not (p_t between 0 and 1e7) or p_capitol < 1 or p_errors < 0
     or p_nivell < 1 or p_nivell > 100000 then
    v_motiu := 'dades incompletes';
  elsif p_t > v_real + 30 then
    v_motiu := 'temps de joc superior al temps real';
  elsif p_capitol > 1 + floor(p_t / 300.0) then
    v_motiu := 'capítol massa ràpid';
  elsif v_n <> p_capitol - 1 or coalesce(v_max, 1) <> p_capitol then
    v_motiu := 'falten fites dels capítols';
  elsif p_errors > 500 * p_t + 2000 then
    v_motiu := 'errors impossibles';
  elsif v_n > 0 and (p_errors < v_ult.errors or p_t < v_ult.t_joc) then
    v_motiu := 'dades finals anteriors a l''última fita';
  end if;

  update public.partides
     set fi_servidor = now(), t_joc = p_t, capitol = p_capitol, errors = p_errors,
         nivell = p_nivell,
         estat = case when v_motiu is null then 'acabada' else 'rebutjada' end,
         motiu = v_motiu
   where id = p_partida;

  return jsonb_build_object('estat', case when v_motiu is null then 'acabada' else 'rebutjada' end,
                            'motiu', v_motiu);
end;
$$;

-- Esborra el compte de qui la crida, amb el perfil, les partides i les fites.
create or replace function public.esborra_compte()
returns text
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_uid uuid := auth.uid();
begin
  if v_uid is null then
    raise exception 'lletrabonk: cal iniciar sessió';
  end if;
  delete from auth.users where id = v_uid;
  return 'esborrat';
end;
$$;

-- ---------------------------------------------------------------------
-- 6. FUNCIONS DE LECTURA (classificacions)
-- ---------------------------------------------------------------------
-- Rànquing intern: la millor partida acabada de cada jugador.
-- p_tipus: 'capitols' (capítol més alt; desempat: qui hi ha arribat abans, en
--                      temps de joc, i, després, més errors corregits. Al
--                      capítol I tothom hi arriba al segon 0: decideixen els
--                      errors. Decisió de l'autor, 22-12-2026)
--          'errors'   (més errors corregits; desempat: menys temps de joc)
-- p_periode: 'total', 'setmana' o 'mes' (hora de Madrid i Palma).
-- No és accessible des de fora: només la fan servir les dues següents.
create or replace function public.ranquing(p_tipus text, p_periode text)
returns table (posicio bigint, usuari uuid, nom text, autor text, capitol integer,
               errors integer, t_joc double precision, data timestamptz)
language sql
stable
security definer
set search_path = ''
as $$
  with filtrades as (
    select p.usuari, f.nom, p.autor, p.capitol, p.errors, p.t_joc, p.fi_servidor,
           -- v1, v2 (de més a menys) i v3 (de menys a més): criteris d'ordre
           case when p_tipus = 'capitols' then p.capitol else p.errors end as v1,
           case when p_tipus = 'capitols' then -coalesce(a.t_joc, 0) else -p.t_joc end as v2,
           case when p_tipus = 'capitols' then -p.errors else 0 end as v3
      from public.partides p
      join public.perfils f on f.id = p.usuari
      left join public.fites a on a.partida = p.id and a.capitol = p.capitol
     where p.estat = 'acabada' and not p.amagada and not f.bloquejat
       and p_tipus in ('capitols', 'errors')
       and case p_periode
             when 'total'   then true
             when 'setmana' then (p.fi_servidor at time zone 'Europe/Madrid')
                                 >= date_trunc('week', now() at time zone 'Europe/Madrid')
             when 'mes'     then (p.fi_servidor at time zone 'Europe/Madrid')
                                 >= date_trunc('month', now() at time zone 'Europe/Madrid')
             else false
           end
  ),
  millors as (
    select distinct on (usuari) *
      from filtrades
     order by usuari, v1 desc, v2 desc, v3 asc, fi_servidor asc
  )
  select row_number() over (order by v1 desc, v2 desc, v3 asc, fi_servidor asc) as posicio,
         usuari, nom, autor, capitol, errors, t_joc, fi_servidor as data
    from millors;
$$;

-- Classificació pública: com a màxim 100 files i només columnes segures.
create or replace function public.classificacio(p_tipus text, p_periode text)
returns table (posicio bigint, nom text, autor text, capitol integer,
               errors integer, t_joc double precision, data timestamptz)
language sql
stable
security definer
set search_path = ''
as $$
  select r.posicio, r.nom, r.autor, r.capitol, r.errors, r.t_joc, r.data
    from public.ranquing(p_tipus, p_periode) r
   order by r.posicio
   limit 100;
$$;

-- Posició de qui la crida (encara que sigui fora dels 100 primers).
create or replace function public.la_meva_posicio(p_tipus text, p_periode text)
returns table (posicio bigint, capitol integer, errors integer, t_joc double precision)
language sql
stable
security definer
set search_path = ''
as $$
  select r.posicio, r.capitol, r.errors, r.t_joc
    from public.ranquing(p_tipus, p_periode) r
   where r.usuari = auth.uid();
$$;

-- ---------------------------------------------------------------------
-- 7. NETEJA (la crida la tasca diària de cron.sql)
-- ---------------------------------------------------------------------
create or replace function public.neteja_partides()
returns integer
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_n integer;
begin
  update public.partides
     set estat = 'abandonada', motiu = 'oberta més de 48 h'
   where estat = 'oberta' and inici_servidor < now() - interval '48 hours';
  get diagnostics v_n = row_count;
  return v_n;
end;
$$;

-- ---------------------------------------------------------------------
-- 8. PERMISOS DE LES FUNCIONS
-- ---------------------------------------------------------------------
-- Postgres deixa executar qualsevol funció a tothom (PUBLIC) i Supabase
-- en dona permís a anon i authenticated: es retira a totes i es dona
-- només a qui toca.
revoke all on function public.nou_compte()                                      from public, anon, authenticated;
revoke all on function public.adreca_fixa()                                     from public, anon, authenticated;
revoke all on function public.comenca_partida(text, text)                       from public, anon, authenticated;
revoke all on function public.fita(uuid, integer, double precision, integer)    from public, anon, authenticated;
revoke all on function public.acaba_partida(uuid, double precision, integer, integer, integer) from public, anon, authenticated;
revoke all on function public.esborra_compte()                                  from public, anon, authenticated;
revoke all on function public.ranquing(text, text)                              from public, anon, authenticated;
revoke all on function public.classificacio(text, text)                         from public, anon, authenticated;
revoke all on function public.la_meva_posicio(text, text)                       from public, anon, authenticated;
revoke all on function public.neteja_partides()                                 from public, anon, authenticated;

grant execute on function public.comenca_partida(text, text)                    to authenticated;
grant execute on function public.fita(uuid, integer, double precision, integer) to authenticated;
grant execute on function public.acaba_partida(uuid, double precision, integer, integer, integer) to authenticated;
grant execute on function public.esborra_compte()                               to authenticated;
grant execute on function public.classificacio(text, text)                      to anon, authenticated;
grant execute on function public.la_meva_posicio(text, text)                    to authenticated;

-- ---------------------------------------------------------------------
-- 9. NOMS RESERVATS I PROHIBITS (llista inicial; l'autor la pot ampliar)
-- ---------------------------------------------------------------------
insert into public.noms_prohibits (paraula) values
  ('admin'), ('moderador'), ('lletrabonk'), ('supabase'),
  ('merda'), ('collons'), ('cabro'), ('fillde'), ('gilipoll'), ('imbecil'),
  ('putero'), ('zorra'), ('maricon'), ('subnormal'),
  ('fuck'), ('shit'), ('bitch'), ('nigg'), ('nazi'), ('hitler'), ('porn')
on conflict do nothing;
