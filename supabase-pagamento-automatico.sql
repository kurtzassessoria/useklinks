-- ════════════════════════════════════════════════════════════════════════
-- KLINKS · Pagamento automático (Cakto → Pro) e cadastro sem código
-- JÁ APLICADO no projeto Supabase "klinks" em 07/12/2026. Fica aqui como registro.
-- Webhook: Edge Function "cakto-webhook" (secret em CAKTO_WEBHOOK_SECRET).
-- ════════════════════════════════════════════════════════════════════════
create table if not exists public.cakto_events (
  dedupe_key text primary key, event text not null, email text, offer_id text,
  result text, payload jsonb, created_at timestamptz not null default now());
alter table public.cakto_events enable row level security;

create table if not exists public.pro_pendentes (
  email text primary key, plan_until timestamptz not null, updated_at timestamptz not null default now());
alter table public.pro_pendentes enable row level security;

create table if not exists public.cakto_offers (
  offer_id text primary key, months int not null check (months in (1,3,12)), note text);
alter table public.cakto_offers enable row level security;

create or replace function public.grant_pro(p_email text, p_months int)
returns text language plpgsql security definer set search_path = public as $$
declare n int; e text := lower(trim(p_email));
begin
  update restaurants
     set plan = 'pro',
         plan_until = greatest(coalesce(plan_until, now()), now()) + make_interval(months => p_months),
         updated_at = now()
   where lower(owner_email) = e;
  get diagnostics n = row_count;
  if n > 0 then return 'activated'; end if;
  insert into pro_pendentes(email, plan_until)
  values (e, now() + make_interval(months => p_months))
  on conflict (email) do update
    set plan_until = greatest(pro_pendentes.plan_until, now()) + make_interval(months => p_months), updated_at = now();
  return 'pending';
end $$;

create or replace function public.revoke_pro(p_email text)
returns text language plpgsql security definer set search_path = public as $$
declare e text := lower(trim(p_email));
begin
  update restaurants set plan = 'free', plan_until = now(), updated_at = now() where lower(owner_email) = e;
  delete from pro_pendentes where email = e;
  return 'revoked';
end $$;

create or replace function public.apply_pending_pro()
returns trigger language plpgsql security definer set search_path = public as $$
declare pend timestamptz;
begin
  if new.owner_email is null then return new; end if;
  select plan_until into pend from pro_pendentes where email = lower(trim(new.owner_email));
  if pend is not null and pend > now() then
    new.plan := 'pro'; new.plan_until := pend;
    delete from pro_pendentes where email = lower(trim(new.owner_email));
  end if;
  return new;
end $$;

drop trigger if exists trg_apply_pending_pro on public.restaurants;
create trigger trg_apply_pending_pro before insert or update of owner_email on public.restaurants
for each row execute function public.apply_pending_pro();

revoke all on function public.grant_pro(text,int) from public, anon, authenticated;
revoke all on function public.revoke_pro(text) from public, anon, authenticated;
revoke all on function public.apply_pending_pro() from public, anon, authenticated;
grant execute on function public.grant_pro(text,int) to service_role;
grant execute on function public.revoke_pro(text) to service_role;

-- Cadastro sem código: nasce grátis; com compra pendente, o trigger acima já a torna Pro.
create or replace function public.create_my_restaurant(p_slug text, p_config jsonb, p_code text default '')
returns text language plpgsql security definer set search_path = public as $$
declare uid uuid := auth.uid(); em text := lower(trim(auth.jwt()->>'email'));
begin
  if uid is null then raise exception 'not_authenticated'; end if;
  if exists (select 1 from restaurants where owner_id = uid) then raise exception 'already_has_restaurant'; end if;
  if not slug_available(p_slug) then raise exception 'slug_taken'; end if;
  insert into restaurants (slug, owner_id, owner_email, plan, plan_until, config)
    values (p_slug, uid, em, 'free', null, coalesce(p_config, '{}'));
  return p_slug;
end $$;
grant execute on function public.create_my_restaurant(text, jsonb, text) to authenticated;

create or replace view public.public_pages as
  select slug,
         case when plan = 'pro' and (plan_until is null or plan_until > now()) then 'pro' else 'free' end as plan,
         config, updated_at
  from public.restaurants;
grant select on public.public_pages to anon, authenticated;

-- O navegador só edita a coluna config; plano e vencimento só pelo servidor.
revoke update on public.restaurants from anon, authenticated;
grant update (config) on public.restaurants to authenticated;
