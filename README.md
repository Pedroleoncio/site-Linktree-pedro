# Workspaceti — site (v2, React)

Site pessoal / linktree da Workspaceti com **loja** (checkout na Hotmart), **e-books gratuitos**, **mentoria**, **menu de portfólio** e **área administrativa**.

Stack: React 19 + Vite + TypeScript + Tailwind CSS 4 · Supabase (banco, login e arquivos) · deploy estático (Vercel/Netlify).

## Rodar localmente

```bash
npm install
npm run dev        # http://localhost:5173
```

Sem configurar nada, o site já funciona com os dados de `src/data/seed.ts` (o conteúdo do site antigo). A área admin só funciona com o Supabase configurado.

## Ativar o admin (Supabase)

1. Crie um projeto em <https://supabase.com>.
2. **SQL Editor** → rode `supabase/schema.sql`, `supabase/seed.sql`, `supabase/blog.sql` e (opcional, matérias de teste) `supabase/seed-blog.sql`.
3. **Authentication > Users > Add user** → crie seu usuário (e-mail + senha forte, "Auto confirm").
4. Rode `supabase/criar-admin.sql` trocando `[SEU-EMAIL-AQUI]`.
5. **Authentication > Providers > Email** → desative *Allow new users to sign up*.
6. Copie `.env.example` para `.env.local` e preencha com **Project Settings > API** (URL e `anon` key).
7. `npm run dev` → acesse `/admin`.

> A `anon key` é pública por design (vai no JavaScript do site). Quem protege os dados são as políticas RLS do `schema.sql`: visitante só lê registros ativos; só usuários da tabela `admins` gravam. **Nunca** use a `service_role` key no front-end.

## Rotas

| Rota | Conteúdo |
|---|---|
| `/` | Linktree (atalhos + redes) e produtos em destaque |
| `/loja` | Todos os produtos, com filtro por tipo |
| `/ebooks` | E-books gratuitos (download) + e-books pagos |
| `/cursos` | Produtos do tipo curso |
| `/mentoria`, `/mentoria/:slug` | Trilhas de mentoria (conteúdo em `src/data/mentorias.ts`) |
| `/portfolio` | Portfólio pessoal (conteúdo em `src/data/portfolio.ts`) + links |
| `/blog` | Capa do jornal *Workspaceti News*: manchete, últimas, dicas rápidas, editorias, busca (`?editoria=`, `?tag=`, `?q=`) |
| `/blog/:slug` | Matéria: sumário, barra de leitura, compartilhamento, "leia também" |
| `/admin` | Painel: Blog · Loja · E-books gratuitos · Links |

Os endereços antigos (`/ebooks.html`, `/crescimento.html` etc.) redirecionam para as rotas novas.

## Blog (Workspaceti News)

- Nome, slogan e data da Edição nº 1: `src/data/jornal.ts`. Editorias: `EDITORIAS` em `src/lib/types.ts` (se mudar, ajuste também o `check` em `supabase/blog.sql`).
- Texto em Markdown. **Data futura = agendado**: o RLS só libera a matéria ao público quando a data chega.
- **Manchete** = a matéria mais recente marcada como "candidata a manchete" (ou a mais recente, se nenhuma estiver marcada).
- **Prévia ao compartilhar** (WhatsApp/LinkedIn): `api/blog-meta.ts` (função da Vercel) injeta título, resumo e capa da matéria no HTML de `/blog/:slug`. Na Vercel, cadastre `VITE_SUPABASE_URL` e `VITE_SUPABASE_ANON_KEY` em *Environment Variables* — a função usa as mesmas variáveis.
- Matérias de teste: `src/data/seed-blog.ts` (modo local). Após editar, `node scripts/gerar-seed-blog.ts` regenera `supabase/seed-blog.sql`.

## Paleta (tokens em `src/styles/index.css`)

| Token | Cor | Uso |
|---|---|---|
| `navy-950` | `#0b1f33` | fundo base |
| `navy-800` | `#133b5c` | superfície / gradiente |
| `navy-600` | `#1c5d85` | cards |
| `cyan` | `#00d4ff` | destaque principal (bordas, links, foco) |
| `gold` | `#f4c542` | destaque secundário (hover de card, preço, selo) |
| `whats` | `#25d366` | CTA WhatsApp |

## Deploy

- **Vercel** (recomendado; funciona com repositório privado no plano gratuito): importar o repositório, framework *Vite*, adicionar as variáveis `VITE_SUPABASE_URL` e `VITE_SUPABASE_ANON_KEY`. O `vercel.json` já trata as rotas do SPA.
- **Netlify**: build `npm run build`, pasta `dist`. O `public/_redirects` já trata as rotas.

## Estrutura

```
src/
  components/   Layout (menu + portfólio), Icon, ui (cards, estados)
  data/         seed.ts (fallback sem banco), mentorias.ts (conteúdo editorial)
  lib/          supabase, data (CRUD + upload), auth, types
  pages/        páginas públicas + admin/
supabase/       schema.sql, seed.sql, criar-admin.sql
legacy/         site HTML original (referência; pode ser apagado após a migração)
```
