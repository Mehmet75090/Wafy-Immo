create type public.app_role as enum ('admin');

create table public.user_roles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  role public.app_role not null,
  unique (user_id, role)
);
grant select on public.user_roles to authenticated;
grant all on public.user_roles to service_role;
alter table public.user_roles enable row level security;
create policy "Users read their own roles" on public.user_roles for select to authenticated
  using (user_id = (select auth.uid()));

create or replace function public.has_role(_user_id uuid, _role public.app_role)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.user_roles where user_id = _user_id and role = _role)
$$;
revoke execute on function public.has_role(uuid, public.app_role) from public, anon;
grant execute on function public.has_role(uuid, public.app_role) to authenticated, service_role;

-- Allowlist of e-mail addresses that may become administrators. No policy: not readable through the API.
create table public.admin_emails (
  email text primary key,
  created_at timestamptz not null default now()
);
grant all on public.admin_emails to service_role;
alter table public.admin_emails enable row level security;

-- Gives the admin role to the signed-in user when their confirmed e-mail is on the allowlist.
create or replace function public.claim_admin()
returns boolean language plpgsql security definer set search_path = public as $$
declare
  _uid uuid := auth.uid();
  _allowed boolean;
begin
  if _uid is null then return false; end if;
  if public.has_role(_uid, 'admin') then return true; end if;
  select exists (
    select 1 from auth.users u
    join public.admin_emails a on lower(a.email) = lower(u.email)
    where u.id = _uid and u.email_confirmed_at is not null
  ) into _allowed;
  if _allowed then
    insert into public.user_roles (user_id, role) values (_uid, 'admin') on conflict do nothing;
  end if;
  return _allowed;
end $$;
revoke execute on function public.claim_admin() from public, anon;
grant execute on function public.claim_admin() to authenticated;

create table public.contracts (
  id uuid primary key default gen_random_uuid(),
  token text not null unique default (replace(gen_random_uuid()::text, '-', '') || replace(gen_random_uuid()::text, '-', '')),
  status text not null default 'en_attente' check (status in ('en_attente', 'accepte')),
  company_name text not null,
  legal_form text not null default '',
  address text not null default '',
  rc text not null default '',
  ice text not null default '',
  representative_name text not null default '',
  representative_role text not null default '',
  email text not null default '',
  whatsapp text not null default '',
  plan text not null check (plan in ('starter', 'pro', 'business')),
  formula text not null check (formula in ('annuelle', 'mensuelle')),
  installments integer not null default 1 check (installments between 1 and 3),
  options text[] not null default '{}',
  payment_method text not null default 'virement' check (payment_method in ('virement', 'cheque')),
  activation_date date,
  whatsapp_numbers text not null default '',
  billing_contact text not null default '',
  users_to_create text not null default '',
  accepted_at timestamptz,
  accepted_name text,
  accepted_ip text,
  created_by uuid default auth.uid(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index contracts_created_at_idx on public.contracts (created_at desc, id);
grant select, insert, update, delete on public.contracts to authenticated;
grant all on public.contracts to service_role;
alter table public.contracts enable row level security;

create policy "Admins read contracts" on public.contracts for select to authenticated
  using ((select public.has_role((select auth.uid()), 'admin')));
create policy "Admins create contracts" on public.contracts for insert to authenticated
  with check ((select public.has_role((select auth.uid()), 'admin')) and status = 'en_attente' and accepted_at is null);
create policy "Admins edit pending contracts" on public.contracts for update to authenticated
  using ((select public.has_role((select auth.uid()), 'admin')) and status = 'en_attente')
  with check ((select public.has_role((select auth.uid()), 'admin')) and status = 'en_attente' and accepted_at is null);
create policy "Admins delete pending contracts" on public.contracts for delete to authenticated
  using ((select public.has_role((select auth.uid()), 'admin')) and status = 'en_attente');

create or replace function public.contracts_touch()
returns trigger language plpgsql set search_path = public as $$
begin
  new.updated_at := now();
  new.token := old.token;
  return new;
end $$;
create trigger contracts_touch before update on public.contracts
  for each row execute function public.contracts_touch();

-- Public reading of ONE contract through its secret link.
create or replace function public.get_contract_by_token(_token text)
returns jsonb language sql stable security definer set search_path = public as $$
  select to_jsonb(c) - 'id' - 'created_by' - 'accepted_ip'
  from public.contracts c
  where length(_token) = 64 and c.token = _token
$$;
revoke execute on function public.get_contract_by_token(text) from public;
grant execute on function public.get_contract_by_token(text) to anon, authenticated;

-- Public acceptance of ONE contract through its secret link; only once.
create or replace function public.accept_contract(_token text, _signer_name text)
returns jsonb language plpgsql security definer set search_path = public as $$
declare
  _name text := btrim(coalesce(_signer_name, ''));
  _ip text;
  _row public.contracts;
begin
  if length(coalesce(_token, '')) <> 64 then raise exception 'contract_not_found'; end if;
  if length(_name) < 2 or length(_name) > 120 then raise exception 'signer_name_required'; end if;
  begin
    _ip := split_part(current_setting('request.headers', true)::json ->> 'x-forwarded-for', ',', 1);
  exception when others then _ip := null;
  end;
  update public.contracts
     set status = 'accepte', accepted_at = now(), accepted_name = _name, accepted_ip = _ip
   where token = _token and status = 'en_attente'
   returning * into _row;
  if not found then
    if exists (select 1 from public.contracts where token = _token) then
      raise exception 'contract_already_accepted';
    end if;
    raise exception 'contract_not_found';
  end if;
  return to_jsonb(_row) - 'id' - 'created_by' - 'accepted_ip';
end $$;
revoke execute on function public.accept_contract(text, text) from public;
grant execute on function public.accept_contract(text, text) to anon, authenticated;