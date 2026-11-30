import type { ReactNode } from 'react'
import { FaArrowUpRightFromSquare, FaDownload } from 'react-icons/fa6'
import type { EbookGratuito, Produto } from '../lib/types'
import { TIPOS_PRODUTO } from '../lib/types'
import { Icon } from './Icon'

export function PageHeader({ titulo, subtitulo, icone }: { titulo: string; subtitulo?: string; icone?: string }) {
  return (
    <div className="mb-8 text-center">
      {icone && (
        <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full border border-cyan/40 text-2xl text-cyan">
          <Icon name={icone} />
        </div>
      )}
      <h1 className="text-2xl font-semibold sm:text-3xl">{titulo}</h1>
      {subtitulo && <p className="mx-auto mt-2 max-w-xl text-white/75">{subtitulo}</p>}
    </div>
  )
}

export function Container({ children, estreito = false }: { children: ReactNode; estreito?: boolean }) {
  return <div className={`mx-auto px-4 py-10 ${estreito ? 'max-w-lg' : 'max-w-6xl'}`}>{children}</div>
}

export function Estado({ carregando, erro, vazio, msgVazio }: { carregando: boolean; erro: string | null; vazio: boolean; msgVazio: string }) {
  if (carregando) {
    return (
      <div className="flex justify-center py-16" role="status" aria-label="Carregando">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-navy-800 border-t-cyan" />
      </div>
    )
  }
  if (erro) return <p className="card p-6 text-center text-red-300">Não foi possível carregar: {erro}</p>
  if (vazio) return <p className="card p-8 text-center text-white/80">{msgVazio}</p>
  return null
}

function Capa({ url, alt }: { url: string | null; alt: string }) {
  return url ? (
    <img src={url} alt={alt} loading="lazy" className="aspect-[3/4] w-full rounded-xl object-cover" />
  ) : (
    <div className="flex aspect-[3/4] w-full items-center justify-center rounded-xl bg-gradient-to-br from-navy-600 to-navy-950">
      <img src="/img/logo.webp" alt="" className="w-1/3 rounded-full opacity-80" />
    </div>
  )
}

export function ProdutoCard({ p }: { p: Produto }) {
  const tipo = TIPOS_PRODUTO.find((t) => t.value === p.tipo)?.label ?? p.tipo
  return (
    <article className="card flex flex-col p-4 transition hover:border-cyan/60">
      <div className="relative">
        <Capa url={p.capa_url} alt={p.titulo} />
        <span className="absolute left-2 top-2 rounded-full bg-navy-950/85 px-2 py-0.5 text-xs text-cyan">{tipo}</span>
        {p.destaque && (
          <span className="absolute right-2 top-2 rounded-full bg-gold px-2 py-0.5 text-xs font-semibold text-navy-950">Destaque</span>
        )}
      </div>
      <h3 className="mt-4 font-semibold">{p.titulo}</h3>
      <p className="mt-1 line-clamp-3 flex-1 text-sm text-white/70">{p.descricao}</p>
      {p.preco_exibido && <p className="mt-3 text-lg font-semibold text-gold">{p.preco_exibido}</p>}
      <a href={p.url_checkout} target="_blank" rel="noopener noreferrer" className="btn-link mt-3 text-sm">
        Comprar {p.plataforma && <span className="text-xs opacity-70">na {p.plataforma}</span>}
        <FaArrowUpRightFromSquare className="text-xs" />
      </a>
    </article>
  )
}

export function EbookCard({ e }: { e: EbookGratuito }) {
  return (
    <article className="card flex flex-col p-4 sm:flex-row sm:gap-5">
      <div className="mx-auto w-40 shrink-0 sm:mx-0">
        <Capa url={e.capa_url} alt={e.titulo} />
      </div>
      <div className="mt-4 flex flex-1 flex-col sm:mt-0">
        <span className="w-fit rounded-full bg-whats/15 px-2 py-0.5 text-xs text-whats">Gratuito</span>
        <h3 className="mt-2 text-lg font-semibold">{e.titulo}</h3>
        <p className="mt-1 flex-1 text-sm text-white/75">{e.descricao}</p>
        <a href={e.arquivo_url} download target="_blank" rel="noopener noreferrer" className="btn-link mt-4 text-sm">
          <FaDownload /> Baixar e-book (PDF)
        </a>
      </div>
    </article>
  )
}
