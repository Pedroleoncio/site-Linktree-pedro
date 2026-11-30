// /blog/:slug passa por aqui (ver vercel.json): devolve o mesmo index.html do site,
// mas com título, resumo e imagem da matéria nas meta tags, para a prévia ao compartilhar o link.
import { injetarMeta } from './_og'
import { seedPosts } from '../src/data/seed-blog'

export const config = { runtime: 'edge' }

interface Resumo {
  titulo: string
  resumo: string
  capa_url: string | null
}

async function buscarPost(slug: string): Promise<Resumo | null> {
  const url = process.env.VITE_SUPABASE_URL
  const chave = process.env.VITE_SUPABASE_ANON_KEY
  if (!url || !chave) {
    const p = seedPosts.find((x) => x.slug === slug && x.status === 'publicado')
    return p ?? null
  }
  // A anon key só enxerga posts publicados (RLS em supabase/blog.sql).
  const r = await fetch(`${url}/rest/v1/posts?slug=eq.${encodeURIComponent(slug)}&select=titulo,resumo,capa_url&limit=1`, {
    headers: { apikey: chave, Authorization: `Bearer ${chave}` },
  })
  if (!r.ok) return null
  const [p] = (await r.json()) as Resumo[]
  return p ?? null
}

export default async function handler(req: Request) {
  const pedido = new URL(req.url)
  const slug = pedido.searchParams.get('slug') ?? ''
  const html = await (await fetch(new URL('/index.html', pedido.origin))).text()

  let post: Resumo | null = null
  try {
    post = await buscarPost(slug)
  } catch {
    // Sem a matéria, a página segue com as meta tags padrão; o React mostra "não encontrada".
  }

  const corpo = post
    ? injetarMeta(html, {
        titulo: `${post.titulo} · Workspaceti News`,
        descricao: post.resumo,
        imagem: post.capa_url ?? `${pedido.origin}/img/logo.png`,
        url: `${pedido.origin}/blog/${slug}`,
      })
    : html

  return new Response(corpo, {
    headers: {
      'content-type': 'text/html; charset=utf-8',
      'cache-control': 'public, s-maxage=300, stale-while-revalidate=86400',
    },
  })
}
