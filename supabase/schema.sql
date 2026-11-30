-- =====================================================================
-- Workspaceti — estrutura do banco (Supabase / Postgres)
-- Rodar UMA vez em: Supabase > SQL Editor > New query > colar > Run.
-- =====================================================================

-- ---------- Administradores ----------
create table if not exists public.admins (
  user_id uuid primary key references auth.users(id) on delete cascade,
  criado_em timestamptz not null default now()
);
alter table public.admins enable row level security;
-- Ninguém lê/escreve a tabela admins pela API; o cadastro é feito só pelo SQL Editor.

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (select 1 from public.admins where user_id = auth.uid());
$$;
grant execute on function public.is_admin() to anon, authenticated;

-- ---------- Produtos da loja (checkout externo: Hotmart etc.) ----------
create table if not exists public.produtos (
  id uuid primary key default gen_random_uuid(),
  tipo text not null default 'ebook' check (tipo in ('ebook','curso','livro','mentoria','outro')),
  titulo text not null,
  descricao text not null default '',
  capa_url text,
  preco_exibido text,
  url_checkout text not null,
  plataforma text not null default 'Hotmart',
  destaque boolean not null default false,
  ativo boolean not null default true,
  ordem int not null default 0,
  criado_em timestamptz not null default now()
);

-- ---------- E-books gratuitos ----------
create table if not exists public.ebooks_gratuitos (
  id uuid primary key default gen_random_uuid(),
  titulo text not null,
  descricao text not null default '',
  capa_url text,
  arquivo_url text not null,
  ativo boolean not null default true,
  ordem int not null default 0,
  criado_em timestamptz not null default now()
);

-- ---------- Links (portfólio, redes, comunidade, contato) ----------
create table if not exists public.links (
  id uuid primary key default gen_random_uuid(),
  rotulo text not null,
  url text not null,
  icone text not null default 'link',
  grupo text not null default 'portfolio' check (grupo in ('social','portfolio','comunidade','contato')),
  ativo boolean not null default true,
  ordem int not null default 0,
  criado_em timestamptz not null default now()
);

-- ---------- RLS: público lê só o que está ativo; admin faz tudo ----------
do $$
declare t text;
begin
  foreach t in array array['produtos','ebooks_gratuitos','links'] loop
    execute format('alter table public.%I enable row level security', t);
    execute format('drop policy if exists "leitura publica" on public.%I', t);
    execute format('drop policy if exists "admin total" on public.%I', t);
    execute format('create policy "leitura publica" on public.%I for select using (ativo or public.is_admin())', t);
    execute format('create policy "admin total" on public.%I for all to authenticated using (public.is_admin()) with check (public.is_admin())', t);
  end loop;
end $$;

-- ---------- Storage: buckets públicos para leitura, escrita só admin ----------
insert into storage.buckets (id, name, public)
values ('capas','capas', true), ('ebooks','ebooks', true)
on conflict (id) do nothing;

drop policy if exists "admin upload" on storage.objects;
drop policy if exists "admin altera" on storage.objects;
drop policy if exists "admin exclui" on storage.objects;
create policy "admin upload" on storage.objects for insert to authenticated
  with check (bucket_id in ('capas','ebooks') and public.is_admin());
create policy "admin altera" on storage.objects for update to authenticated
  using (bucket_id in ('capas','ebooks') and public.is_admin());
create policy "admin exclui" on storage.objects for delete to authenticated
  using (bucket_id in ('capas','ebooks') and public.is_admin());
