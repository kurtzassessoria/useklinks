
-- ════════════════════════════════════════════════════════════════════════
-- KLINKS GRÁTIS · migração (rode no SQL Editor ANTES de subir o site novo)
-- Pode rodar de novo sem quebrar nada. Não apaga nem altera páginas, fotos,
-- cliques ou contatos de ninguém.
-- Pré-requisito: supabase-schema.sql e supabase-planos.sql já rodados (já estão).
-- ════════════════════════════════════════════════════════════════════════

-- 1) TRANSIÇÃO DOS CLIENTES ATUAIS (roda UMA vez só) ──────────────────────
-- Quem já está no Pro com vencimento ganha pelo menos mais 30 dias de Pro;
-- cortesias (sem vencimento) continuam sem vencimento; páginas que hoje estão
-- como 'free' com dono ganham 30 dias de Pro para ninguém perder recurso de surpresa.
create table if not exists public.klinks_migrations (name text primary key, ran_at timestamptz default now());
alter table public.klinks_migrations enable row level security;
do $$ begin
  if not exists (select 1 from public.klinks_migrations where name = 'gratuito-2026-12') then
    update public.restaurants set plan_until = greatest(plan_until, now() + interval '30 days')
      where plan = 'pro' and plan_until is not null;
    update public.restaurants set plan = 'pro', plan_until = now() + interval '30 days'
      where plan = 'free' and (owner_id is not null or owner_email is not null);
    insert into public.klinks_migrations (name) values ('gratuito-2026-12');
  end if;
end $$;

-- 2) PLANO EFETIVO NA PÁGINA PÚBLICA ──────────────────────────────────────
-- 'pro' só enquanto não venceu; senão a página aparece como 'free'.
create or replace view public.public_pages as
  select slug,
         case when plan = 'pro' and (plan_until is null or plan_until > now()) then 'pro' else 'free' end as plan,
         config, updated_at
  from public.restaurants;
grant select on public.public_pages to anon, authenticated;

-- 3) CADASTRO GRÁTIS (código é opcional: com código válido já entra no Pro) ─
drop function if exists public.create_my_restaurant(text, jsonb, text);
create or replace function public.create_my_restaurant(p_slug text, p_config jsonb, p_code text) returns text
language plpgsql security definer set search_path = public as $$
declare uid uuid := auth.uid(); em text := auth.jwt()->>'email'; pl text; v_code text := upper(trim(coalesce(p_code, '')));
begin
  if uid is null then raise exception 'not_authenticated'; end if;
  if exists (select 1 from restaurants where owner_id = uid) then raise exception 'already_has_restaurant'; end if;
  if v_code <> '' then
    select a.plan into pl from access_codes a where a.code = v_code and a.used_at is null for update;
    if pl is null then raise exception 'invalid_code'; end if;
  end if;
  if not slug_available(p_slug) then raise exception 'slug_taken'; end if;
  insert into restaurants (slug, owner_id, owner_email, plan, plan_until, config)
    values (p_slug, uid, em, case when pl is null then 'free' else 'pro' end,
            case when pl is null then null else now() + klinks_plan_interval(pl) end, coalesce(p_config, '{}'));
  if pl is not null then update access_codes set used_slug = p_slug, used_at = now() where code = v_code; end if;
  return p_slug;
end $$;
grant execute on function public.create_my_restaurant(text, jsonb, text) to authenticated;

-- 4) ATIVAR O PRO COM CÓDIGO (dono logado, depois do pagamento) ───────────
create or replace function public.redeem_code(p_code text) returns timestamptz
language plpgsql security definer set search_path = public as $$
declare uid uuid := auth.uid(); v_code text := upper(trim(coalesce(p_code, ''))); pl text; s text; u timestamptz;
begin
  if uid is null then raise exception 'not_authenticated'; end if;
  select r.slug into s from restaurants r where r.owner_id = uid;
  if s is null then raise exception 'no_restaurant'; end if;
  select a.plan into pl from access_codes a where a.code = v_code and a.used_at is null for update;
  if pl is null then raise exception 'invalid_code'; end if;
  update restaurants set plan = 'pro',
      plan_until = case when plan = 'pro' and plan_until is null then null
                        else greatest(coalesce(plan_until, now()), now()) + klinks_plan_interval(pl) end
    where slug = s returning plan_until into u;
  update access_codes set used_slug = s, used_at = now() where code = v_code;
  return u;
end $$;
grant execute on function public.redeem_code(text) to authenticated;

-- 5) ADM ──────────────────────────────────────────────────────────────────
create or replace function public.admin_set_plan(p_slug text, p_plan text) returns void
language plpgsql security definer set search_path = public as $$
begin
  if not is_admin() then raise exception 'not_admin'; end if;
  update restaurants set plan = case when p_plan = 'free' then 'free' else 'pro' end, plan_until = null where slug = p_slug;
end $$;
grant execute on function public.admin_set_plan(text, text) to authenticated;

drop function if exists public.admin_get_restaurant(text);
create or replace function public.admin_get_restaurant(p_slug text) returns table(slug text, owner_email text, claimed boolean, config jsonb, plan text, plan_until timestamptz)
language plpgsql security definer set search_path = public stable as $$
begin
  if not is_admin() then raise exception 'not_admin'; end if;
  return query select r.slug, r.owner_email, r.owner_id is not null, r.config, r.plan, r.plan_until from restaurants r where r.slug = p_slug;
end $$;
grant execute on function public.admin_get_restaurant(text) to authenticated;

drop function if exists public.admin_list_restaurants();
create or replace function public.admin_list_restaurants() returns table(slug text, owner_email text, claimed boolean, name text, updated_at timestamptz, plan_until timestamptz, plan text)
language plpgsql security definer set search_path = public stable as $$
begin
  if not is_admin() then raise exception 'not_admin'; end if;
  return query select r.slug, r.owner_email, r.owner_id is not null, r.config->'profile'->>'name', r.updated_at, r.plan_until, r.plan from restaurants r order by r.updated_at desc nulls last;
end $$;
grant execute on function public.admin_list_restaurants() to authenticated;

-- 6) CONFERÊNCIA (opcional): quem está em qual plano ──────────────────────
-- select slug, plan, plan_until from restaurants order by plan, plan_until;
