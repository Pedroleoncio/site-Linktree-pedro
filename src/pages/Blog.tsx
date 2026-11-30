import { useEffect, useMemo, useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { FaArrowLeft, FaCheck, FaChevronDown, FaLink, FaLinkedin, FaMagnifyingGlass, FaShareNodes, FaWhatsapp, FaXTwitter } from 'react-icons/fa6'
import { dataExtenso, edicaoAtual, sumario, tempoLeitura, usePosts } from '../lib/blog'
import { EDITORIAS, type Editoria, type Post } from '../lib/types'
import { JORNAL } from '../data/jornal'
import { Icon } from '../components/Icon'
import { Markdown } from '../components/Markdown'
import { Estado } from '../components/ui'

const editoria = (e: Editoria) => EDITORIAS.find((x) => x.value === e) ?? EDITORIAS[0]

function useTitulo(titulo: string) {
  useEffect(() => {
    const anterior = document.title
    document.title = titulo
    return () => {
      document.title = anterior
    }
  }, [titulo])
}

// ---------- Peças reutilizadas ----------

function Capa({ p, className = '' }: { p: Post; className?: string }) {
  return p.capa_url ? (
    <img src={p.capa_url} alt="" loading="lazy" className={`w-full object-cover ${className}`} />
  ) : (
    <div className={`flex w-full items-center justify-center bg-gradient-to-br from-navy-600 via-navy-800 to-navy-950 text-4xl text-cyan/50 ${className}`}>
      <Icon name={editoria(p.editoria).icone} />
    </div>
  )
}

function Selo({ e }: { e: Editoria }) {
  return (
    <Link to={`/blog?editoria=${e}`} className="text-xs font-semibold uppercase tracking-wider text-gold hover:underline">
      {editoria(e).label}
    </Link>
  )
}

function Meta({ p }: { p: Post }) {
  return (
    <p className="text-xs text-white/55">
      {dataExtenso(p.publicado_em)} · {tempoLeitura(p.conteudo)} min de leitura
    </p>
  )
}

function CardMateria({ p }: { p: Post }) {
  return (
    <article className="group">
      <Link to={`/blog/${p.slug}`} className="block overflow-hidden rounded-2xl">
        <Capa p={p} className="aspect-video transition duration-500 group-hover:scale-105" />
      </Link>
      <div className="mt-3">
        <Selo e={p.editoria} />
        <h3 className="mt-1 font-semibold leading-snug">
          <Link to={`/blog/${p.slug}`} className="hover:text-cyan">{p.titulo}</Link>
        </h3>
        <p className="mt-1 line-clamp-2 text-sm text-white/70">{p.resumo}</p>
        <div className="mt-2"><Meta p={p} /></div>
      </div>
    </article>
  )
}

function CardDica({ p }: { p: Post }) {
  const [aberto, setAberto] = useState(false)
  return (
    <article className="card flex flex-col border-gold/25 p-5">
      <span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gold">
        <Icon name="fire" /> Dica rápida
      </span>
      <h3 className="mt-2 font-semibold leading-snug">{p.titulo}</h3>
      {aberto ? <div className="mt-3"><Markdown compacto>{p.conteudo}</Markdown></div> : <p className="mt-2 text-sm text-white/70">{p.resumo}</p>}
      <div className="mt-auto flex items-center justify-between pt-4">
        <button type="button" onClick={() => setAberto((v) => !v)} aria-expanded={aberto} className="flex items-center gap-1 text-sm text-cyan">
          {aberto ? 'Fechar' : 'Ler dica'} <FaChevronDown className={`text-xs transition ${aberto ? 'rotate-180' : ''}`} />
        </button>
        <Link to={`/blog/${p.slug}`} aria-label={`Abrir página da dica: ${p.titulo}`} className="text-white/50 hover:text-cyan">
          <FaShareNodes />
        </Link>
      </div>
    </article>
  )
}

function Compartilhar({ titulo, url }: { titulo: string; url: string }) {
  const [copiado, setCopiado] = useState(false)
  const t = encodeURIComponent(titulo)
  const u = encodeURIComponent(url)
  const redes = [
    { label: 'WhatsApp', icone: <FaWhatsapp />, href: `https://wa.me/?text=${t}%20${u}` },
    { label: 'LinkedIn', icone: <FaLinkedin />, href: `https://www.linkedin.com/sharing/share-offsite/?url=${u}` },
    { label: 'X', icone: <FaXTwitter />, href: `https://twitter.com/intent/tweet?text=${t}&url=${u}` },
  ]

  async function copiar() {
    try {
      await navigator.clipboard.writeText(url)
      setCopiado(true)
      setTimeout(() => setCopiado(false), 2000)
    } catch {
      prompt('Copie o link:', url)
    }
  }

  const btn = 'flex h-10 w-10 items-center justify-center rounded-full border border-cyan/30 text-white/80 transition hover:border-cyan hover:bg-cyan hover:text-navy-950'
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="mr-1 text-sm text-white/60">Compartilhe:</span>
      {redes.map((r) => (
        <a key={r.label} href={r.href} target="_blank" rel="noopener noreferrer" aria-label={`Compartilhar no ${r.label}`} className={btn}>
          {r.icone}
        </a>
      ))}
      <button type="button" onClick={copiar} aria-label="Copiar link" className={btn}>
        {copiado ? <FaCheck /> : <FaLink />}
      </button>
      {'share' in navigator && (
        <button type="button" onClick={() => navigator.share({ title: titulo, url }).catch(() => {})} aria-label="Mais opções de compartilhamento" className={`${btn} sm:hidden`}>
          <FaShareNodes />
        </button>
      )}
    </div>
  )
}

// ---------- Capa do jornal: /blog ----------

function Cabecalho() {
  const ed = edicaoAtual()
  const hoje = new Date().toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })
  return (
    <header className="border-b-4 border-double border-cyan/40 pb-5 pt-10 text-center">
      <p className="flex flex-wrap items-center justify-center gap-x-3 text-xs uppercase tracking-[0.2em] text-white/55">
        <span>Edição nº {ed.numero}</span>
        <span aria-hidden="true">·</span>
        <span>Semana de {ed.semanaDe}</span>
        <span aria-hidden="true" className="max-sm:hidden">·</span>
        <span className="max-sm:hidden">{hoje}</span>
      </p>
      <h1 className="mt-3 font-serif text-4xl font-bold tracking-tight sm:text-6xl">{JORNAL.nome}</h1>
      <p className="mt-2 text-sm italic text-white/70">{JORNAL.slogan}</p>
    </header>
  )
}

export function BlogCapa() {
  const { dados, carregando, erro } = usePosts()
  const [params, setParams] = useSearchParams()
  const filtroEditoria = params.get('editoria') as Editoria | null
  const filtroTag = params.get('tag')
  const busca = params.get('q') ?? ''
  const filtrando = Boolean(filtroEditoria || filtroTag || busca)

  useTitulo(`${JORNAL.nome} · Blog Workspaceti`)

  const resultados = useMemo(() => {
    const termo = busca.trim().toLowerCase()
    return dados.filter(
      (p) =>
        (!filtroEditoria || p.editoria === filtroEditoria) &&
        (!filtroTag || p.tags.includes(filtroTag)) &&
        (!termo || `${p.titulo} ${p.resumo} ${p.tags.join(' ')}`.toLowerCase().includes(termo)),
    )
  }, [dados, filtroEditoria, filtroTag, busca])

  const materias = dados.filter((p) => p.formato === 'materia')
  const dicas = dados.filter((p) => p.formato === 'dica')
  const manchete = materias.find((p) => p.destaque) ?? materias[0]
  const outras = materias.filter((p) => p !== manchete)
  const ultimas = dados.filter((p) => p !== manchete).slice(0, 5)

  const navCls = (ativo: boolean) =>
    `whitespace-nowrap rounded-full px-3 py-1.5 text-sm transition ${ativo ? 'bg-cyan text-navy-950' : 'text-white/75 hover:text-cyan'}`

  return (
    <div className="mx-auto max-w-6xl px-4 pb-16">
      <Cabecalho />

      <nav aria-label="Editorias" className="flex flex-col gap-3 border-b border-cyan/15 py-3 md:flex-row md:items-center">
        <ul className="flex flex-1 gap-1 overflow-x-auto">
          <li><Link to="/blog" className={navCls(!filtroEditoria && !filtroTag)}>Capa</Link></li>
          {EDITORIAS.map((e) => (
            <li key={e.value}>
              <Link to={`/blog?editoria=${e.value}`} className={navCls(filtroEditoria === e.value)}>{e.label}</Link>
            </li>
          ))}
        </ul>
        <label className="relative md:w-60">
          <span className="sr-only">Buscar no blog</span>
          <FaMagnifyingGlass className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-xs text-white/40" />
          <input
            type="search"
            className="input rounded-full py-1.5 pl-8 text-sm"
            placeholder="Buscar matérias…"
            value={busca}
            onChange={(e) => {
              const p = new URLSearchParams(params)
              if (e.target.value) p.set('q', e.target.value)
              else p.delete('q')
              setParams(p, { replace: true })
            }}
          />
        </label>
      </nav>

      <div className="mt-8">
        <Estado carregando={carregando} erro={erro} vazio={dados.length === 0} msgVazio="Nenhuma matéria publicada ainda. Volte em breve!" />
      </div>

      {!carregando && !erro && dados.length > 0 && filtrando && (
        <section>
          <h2 className="mb-6 text-xl font-semibold">
            {filtroEditoria ? editoria(filtroEditoria).label : filtroTag ? `#${filtroTag}` : 'Resultados da busca'}
            <span className="ml-2 text-sm font-normal text-white/50">{resultados.length} {resultados.length === 1 ? 'publicação' : 'publicações'}</span>
          </h2>
          {resultados.length === 0 ? (
            <p className="card p-8 text-center text-white/70">Nada encontrado. Tente outro termo ou editoria.</p>
          ) : (
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {resultados.map((p) => (p.formato === 'dica' ? <CardDica key={p.id} p={p} /> : <CardMateria key={p.id} p={p} />))}
            </div>
          )}
        </section>
      )}

      {!carregando && !erro && dados.length > 0 && !filtrando && (
        <>
          <section className="grid gap-10 lg:grid-cols-3">
            {manchete && (
              <article className="group lg:col-span-2">
                <Link to={`/blog/${manchete.slug}`} className="block overflow-hidden rounded-3xl">
                  <Capa p={manchete} className="aspect-[16/9] transition duration-700 group-hover:scale-105" />
                </Link>
                <div className="mt-5">
                  <Selo e={manchete.editoria} />
                  <h2 className="mt-2 font-serif text-3xl font-bold leading-tight sm:text-4xl">
                    <Link to={`/blog/${manchete.slug}`} className="hover:text-cyan">{manchete.titulo}</Link>
                  </h2>
                  <p className="mt-3 text-lg text-white/75">{manchete.resumo}</p>
                  <div className="mt-3"><Meta p={manchete} /></div>
                </div>
              </article>
            )}

            <aside className="lg:border-l lg:border-cyan/15 lg:pl-8">
              <h2 className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-cyan">Últimas</h2>
              <ol className="divide-y divide-white/10">
                {ultimas.map((p) => (
                  <li key={p.id} className="py-4 first:pt-0">
                    <Selo e={p.editoria} />
                    <Link to={`/blog/${p.slug}`} className="mt-1 block font-medium leading-snug hover:text-cyan">{p.titulo}</Link>
                    <p className="mt-1 text-xs text-white/50">{dataExtenso(p.publicado_em)}</p>
                  </li>
                ))}
              </ol>
            </aside>
          </section>

          {dicas.length > 0 && (
            <section className="mt-16">
              <div className="mb-5 flex items-end justify-between border-t border-cyan/15 pt-6">
                <h2 className="text-xl font-semibold">Dicas rápidas</h2>
                <Link to="/blog?editoria=dicas" className="text-sm text-cyan">Ver todas →</Link>
              </div>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {dicas.slice(0, 3).map((p) => <CardDica key={p.id} p={p} />)}
              </div>
            </section>
          )}

          {outras.length > 0 && (
            <section className="mt-16">
              <h2 className="mb-5 border-t border-cyan/15 pt-6 text-xl font-semibold">Mais matérias</h2>
              <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                {outras.map((p) => <CardMateria key={p.id} p={p} />)}
              </div>
            </section>
          )}
        </>
      )}
    </div>
  )
}

// ---------- Matéria: /blog/:slug ----------

function BarraProgresso() {
  const [pct, setPct] = useState(0)
  useEffect(() => {
    const atualizar = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      setPct(max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0)
    }
    atualizar()
    window.addEventListener('scroll', atualizar, { passive: true })
    return () => window.removeEventListener('scroll', atualizar)
  }, [])
  return <div className="fixed left-0 top-0 z-50 h-1 bg-gradient-to-r from-cyan to-gold" style={{ width: `${pct}%` }} aria-hidden="true" />
}

export function BlogMateria() {
  const { slug } = useParams()
  const { dados, carregando, erro } = usePosts()
  const post = dados.find((p) => p.slug === slug)
  const indice = useMemo(() => (post ? sumario(post.conteudo) : []), [post])
  const relacionados = post
    ? [...dados.filter((p) => p !== post && p.editoria === post.editoria), ...dados.filter((p) => p !== post && p.editoria !== post.editoria)].slice(0, 3)
    : []

  useTitulo(post ? `${post.titulo} · ${JORNAL.nome}` : JORNAL.nome)

  if (carregando || erro) {
    return <div className="mx-auto max-w-3xl px-4 py-16"><Estado carregando={carregando} erro={erro} vazio={false} msgVazio="" /></div>
  }
  if (!post) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="text-2xl font-semibold">Matéria não encontrada</h1>
        <p className="mt-2 text-white/70">Ela pode ter sido removida ou ainda não foi publicada.</p>
        <Link to="/blog" className="btn-link mx-auto mt-6 w-fit px-6 py-2.5">Voltar para a capa</Link>
      </div>
    )
  }

  const url = `${window.location.origin}/blog/${post.slug}`

  return (
    <>
      <BarraProgresso />
      <article className="mx-auto max-w-6xl px-4 pb-16 pt-8">
        <Link to="/blog" className="inline-flex items-center gap-2 text-sm text-white/60 hover:text-cyan">
          <FaArrowLeft /> {JORNAL.nome}
        </Link>

        <header className="mx-auto mt-8 max-w-3xl text-center">
          <Selo e={post.editoria} />
          <h1 className="mt-3 font-serif text-3xl font-bold leading-tight sm:text-5xl">{post.titulo}</h1>
          <p className="mt-4 text-lg text-white/75">{post.resumo}</p>
          <p className="mt-4 text-sm text-white/55">
            Por <span className="text-white/85">{post.autor}</span> · {dataExtenso(post.publicado_em)} · {tempoLeitura(post.conteudo)} min de leitura
          </p>
          <div className="mt-5 flex justify-center"><Compartilhar titulo={post.titulo} url={url} /></div>
        </header>

        {post.capa_url && <img src={post.capa_url} alt="" className="mx-auto mt-10 aspect-[2/1] w-full max-w-4xl rounded-3xl object-cover" />}

        <div className="mx-auto mt-12 grid max-w-5xl gap-10 lg:grid-cols-[1fr_220px]">
          <div className="min-w-0 max-w-3xl text-[1.05rem]">
            <Markdown>{post.conteudo}</Markdown>

            {post.tags.length > 0 && (
              <ul className="mt-10 flex flex-wrap gap-2">
                {post.tags.map((t) => (
                  <li key={t}>
                    <Link to={`/blog?tag=${encodeURIComponent(t)}`} className="rounded-full border border-cyan/30 px-3 py-1 text-xs text-cyan hover:bg-cyan hover:text-navy-950">#{t}</Link>
                  </li>
                ))}
              </ul>
            )}

            <div className="mt-8 border-t border-cyan/15 pt-6"><Compartilhar titulo={post.titulo} url={url} /></div>
          </div>

          {indice.length > 1 && (
            <aside className="max-lg:hidden">
              <nav aria-label="Nesta matéria" className="sticky top-24">
                <h2 className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-cyan">Nesta matéria</h2>
                <ul className="space-y-2 border-l border-cyan/20 text-sm">
                  {indice.map((s) => (
                    <li key={s.id}>
                      <a href={`#${s.id}`} className="-ml-px block border-l border-transparent pl-3 text-white/65 hover:border-cyan hover:text-cyan">{s.texto}</a>
                    </li>
                  ))}
                </ul>
              </nav>
            </aside>
          )}
        </div>

        {relacionados.length > 0 && (
          <section className="mx-auto mt-20 max-w-5xl border-t-4 border-double border-cyan/30 pt-8">
            <h2 className="mb-6 text-xl font-semibold">Leia também</h2>
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {relacionados.map((p) => <CardMateria key={p.id} p={p} />)}
            </div>
          </section>
        )}
      </article>
    </>
  )
}
