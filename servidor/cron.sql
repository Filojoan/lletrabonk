-- =====================================================================
-- Lletrabonk · tasca diària de neteja
-- © 2026 Joan González Sastre · PolyForm Noncommercial 1.0.0
--
-- Requisit: Supabase → Integrations → Cron → Enable (activa pg_cron).
-- Després: SQL Editor → enganxa aquest fitxer → Run.
-- Cada dia a les 03:17 (UTC) marca com a «abandonada» qualsevol partida
-- oberta de fa més de 48 h. Tornar-lo a executar no duplica la tasca:
-- una tasca amb el mateix nom se substitueix.
-- =====================================================================
select cron.schedule(
  'lletrabonk-neteja',
  '17 3 * * *',
  $$select public.neteja_partides()$$
);
