-- =====================================================================
-- Workspaceti — Blog / jornal (tabela posts)
-- Rodar UMA vez, depois do schema.sql: Supabase > SQL Editor > New query > colar > Run.
-- =====================================================================

create table if not exists public.posts (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  titulo text not null,
  resumo text not null default '',
  conteudo text not null default '',            -- Markdown
  capa_url text,
  editoria text not null default 'ia' check (editoria in ('ia','dicas','automacao','carreira','ferramentas')),
  formato text not null default 'materia' check (formato in ('materia','dica')),
  tags text[] not null default '{}',
  autor text not null default '',
  destaque boolean not null default false,
  status text not null default 'rascunho' check (status in ('rascunho','publicado')),
  publicado_em timestamptz not null default now(), -- data futura = agendado
  criado_em timestamptz not null default now(),
  atualizado_em timestamptz not null default now()
);

create index if not exists posts_publicacao_idx on public.posts (status, publicado_em desc);

create or replace function public.posts_atualizado_em()
returns trigger language plpgsql as $$
begin
  new.atualizado_em := now();
  return new;
end $$;

drop trigger if exists posts_atualizado_em on public.posts;
create trigger posts_atualizado_em before update on public.posts
  for each row execute function public.posts_atualizado_em();

-- RLS: público lê só o que está publicado e com data já alcançada; admin faz tudo.
alter table public.posts enable row level security;
drop policy if exists "leitura publica" on public.posts;
drop policy if exists "admin total" on public.posts;
create policy "leitura publica" on public.posts for select
  using ((status = 'publicado' and publicado_em <= now()) or public.is_admin());
create policy "admin total" on public.posts for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

-- Imagens do blog usam o bucket 'capas' já criado no schema.sql.
