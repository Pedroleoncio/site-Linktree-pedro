import { Navigate, NavLink, Route, Routes } from 'react-router-dom'
import { FaArrowRightFromBracket } from 'react-icons/fa6'
import { useAuth } from '../../lib/auth'
import { supabaseAtivo } from '../../lib/supabase'
import {
  GRUPOS_LINK, TIPOS_PRODUTO,
  type EbookGratuito, type GrupoLink, type LinkPerfil, type Produto, type TipoProduto,
} from '../../lib/types'
import { Icon, ICONES_LINK } from '../../components/Icon'
import { Gerenciador } from './Gerenciador'
import { AdminBlog } from './AdminBlog'
import { Campo, CampoArquivo, Check } from './campos'

function Produtos() {
  return (
    <Gerenciador<Produto>
      tabela="produtos"
      titulo="Produtos da loja"
      vazio={{ tipo: 'ebook', titulo: '', descricao: '', capa_url: null, preco_exibido: '', url_checkout: '', plataforma: 'Hotmart', destaque: false, ativo: true, ordem: 0 }}
      colunas={(p) => (
        <>
          <p className="truncate font-medium">{p.titulo}</p>
          <p className="truncate text-xs text-white/60">
            {TIPOS_PRODUTO.find((t) => t.value === p.tipo)?.label} · {p.preco_exibido || 'sem preço'} · {p.plataforma}
            {p.destaque && <span className="ml-2 text-gold">★ destaque</span>}
          </p>
        </>
      )}
      formulario={(v, set) => (
        <>
          <div className="grid gap-4 sm:grid-cols-2">
            <Campo label="Tipo">
              <select className="input" value={v.tipo} onChange={(e) => set('tipo', e.target.value as TipoProduto)}>
                {TIPOS_PRODUTO.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}
              </select>
            </Campo>
            <Campo label="Título">
              <input className="input" required value={v.titulo} onChange={(e) => set('titulo', e.target.value)} />
            </Campo>
          </div>
          <Campo label="Descrição">
            <textarea className="input min-h-24" value={v.descricao} onChange={(e) => set('descricao', e.target.value)} />
          </Campo>
          <CampoArquivo label="Capa (imagem)" bucket="capas" accept="image/*" valor={v.capa_url ?? ''} onChange={(u) => set('capa_url', u || null)} />
          <div className="grid gap-4 sm:grid-cols-3">
            <Campo label="Link de checkout" dica="Ex.: link de pagamento da Hotmart">
              <input className="input" type="url" required value={v.url_checkout} onChange={(e) => set('url_checkout', e.target.value)} />
            </Campo>
            <Campo label="Plataforma">
              <input className="input" value={v.plataforma} onChange={(e) => set('plataforma', e.target.value)} />
            </Campo>
            <Campo label="Preço exibido" dica="Texto livre, ex.: R$ 47,00">
              <input className="input" value={v.preco_exibido ?? ''} onChange={(e) => set('preco_exibido', e.target.value)} />
            </Campo>
          </div>
          <div className="flex flex-wrap items-center gap-6">
            <Campo label="Ordem">
              <input className="input w-24" type="number" value={v.ordem} onChange={(e) => set('ordem', Number(e.target.value))} />
            </Campo>
            <Check label="Ativo (visível no site)" checked={v.ativo} onChange={(x) => set('ativo', x)} />
            <Check label="Destaque na página inicial" checked={v.destaque} onChange={(x) => set('destaque', x)} />
          </div>
        </>
      )}
    />
  )
}

function EbooksGratis() {
  return (
    <Gerenciador<EbookGratuito>
      tabela="ebooks_gratuitos"
      titulo="E-books gratuitos"
      vazio={{ titulo: '', descricao: '', capa_url: null, arquivo_url: '', ativo: true, ordem: 0 }}
      colunas={(e) => (
        <>
          <p className="truncate font-medium">{e.titulo}</p>
          <p className="truncate text-xs text-white/60">{e.arquivo_url}</p>
        </>
      )}
      formulario={(v, set) => (
        <>
          <Campo label="Título">
            <input className="input" required value={v.titulo} onChange={(e) => set('titulo', e.target.value)} />
          </Campo>
          <Campo label="Descrição">
            <textarea className="input min-h-24" value={v.descricao} onChange={(e) => set('descricao', e.target.value)} />
          </Campo>
          <CampoArquivo label="Arquivo do e-book (PDF)" bucket="ebooks" accept="application/pdf" obrigatorio valor={v.arquivo_url} onChange={(u) => set('arquivo_url', u)} />
          <CampoArquivo label="Capa (imagem)" bucket="capas" accept="image/*" valor={v.capa_url ?? ''} onChange={(u) => set('capa_url', u || null)} />
          <div className="flex flex-wrap items-center gap-6">
            <Campo label="Ordem">
              <input className="input w-24" type="number" value={v.ordem} onChange={(e) => set('ordem', Number(e.target.value))} />
            </Campo>
            <Check label="Ativo (visível no site)" checked={v.ativo} onChange={(x) => set('ativo', x)} />
          </div>
        </>
      )}
    />
  )
}

function Links() {
  return (
    <Gerenciador<LinkPerfil>
      tabela="links"
      titulo="Links (portfólio, redes, comunidade)"
      vazio={{ rotulo: '', url: '', icone: 'link', grupo: 'portfolio', ativo: true, ordem: 0 }}
      colunas={(l) => (
        <div className="flex items-center gap-3">
          <Icon name={l.icone} className="shrink-0 text-cyan" />
          <div className="min-w-0">
            <p className="truncate font-medium">{l.rotulo}</p>
            <p className="truncate text-xs text-white/60">{GRUPOS_LINK.find((g) => g.value === l.grupo)?.label} · {l.url}</p>
          </div>
        </div>
      )}
      formulario={(v, set) => (
        <>
          <div className="grid gap-4 sm:grid-cols-2">
            <Campo label="Rótulo">
              <input className="input" required value={v.rotulo} onChange={(e) => set('rotulo', e.target.value)} />
            </Campo>
            <Campo label="URL">
              <input className="input" type="url" required value={v.url} onChange={(e) => set('url', e.target.value)} />
            </Campo>
            <Campo label="Ícone">
              <select className="input" value={v.icone} onChange={(e) => set('icone', e.target.value)}>
                {ICONES_LINK.map((i) => <option key={i} value={i}>{i}</option>)}
              </select>
            </Campo>
            <Campo label="Grupo">
              <select className="input" value={v.grupo} onChange={(e) => set('grupo', e.target.value as GrupoLink)}>
                {GRUPOS_LINK.map((g) => <option key={g.value} value={g.value}>{g.label}</option>)}
              </select>
            </Campo>
          </div>
          <div className="flex flex-wrap items-center gap-6">
            <Campo label="Ordem">
              <input className="input w-24" type="number" value={v.ordem} onChange={(e) => set('ordem', Number(e.target.value))} />
            </Campo>
            <Check label="Ativo (visível no site)" checked={v.ativo} onChange={(x) => set('ativo', x)} />
          </div>
        </>
      )}
    />
  )
}

const ABAS = [
  { to: 'blog', label: 'Blog' },
  { to: 'produtos', label: 'Loja' },
  { to: 'ebooks', label: 'E-books gratuitos' },
  { to: 'links', label: 'Links' },
]

export function Admin() {
  const { session, isAdmin, carregando, sair } = useAuth()

  if (!supabaseAtivo) return <Navigate to="/admin/login" replace />
  if (carregando) return <p className="py-16 text-center text-white/60">Verificando acesso…</p>
  if (!session || !isAdmin) return <Navigate to="/admin/login" replace />

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold">Painel administrativo</h1>
          <p className="text-xs text-white/50">{session.user.email}</p>
        </div>
        <button type="button" onClick={sair} className="flex items-center gap-2 text-sm text-white/70 hover:text-cyan">
          <FaArrowRightFromBracket /> Sair
        </button>
      </div>

      <nav className="mb-6 flex gap-2 overflow-x-auto border-b border-cyan/15 pb-2">
        {ABAS.map((a) => (
          <NavLink
            key={a.to}
            to={`/admin/${a.to}`}
            className={({ isActive }) =>
              `whitespace-nowrap rounded-full px-4 py-1.5 text-sm ${isActive ? 'bg-cyan text-navy-950' : 'text-white/80 hover:text-cyan'}`
            }
          >
            {a.label}
          </NavLink>
        ))}
      </nav>

      <Routes>
        <Route index element={<Navigate to="/admin/blog" replace />} />
        <Route path="produtos" element={<Produtos />} />
        <Route path="ebooks" element={<EbooksGratis />} />
        <Route path="links" element={<Links />} />
        <Route path="blog" element={<AdminBlog />} />
      </Routes>
    </div>
  )
}
