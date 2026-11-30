import { useRef, useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import {
  FaArrowUpRightFromSquare, FaBold, FaCode, FaHeading, FaImage, FaItalic, FaLink, FaListOl, FaListUl, FaPen, FaPlus,
  FaQuoteLeft, FaTrash,
} from 'react-icons/fa6'
import { dataExtenso, excluirPost, salvarPost, situacao, slugify, tempoLeitura, usePosts } from '../../lib/blog'
import { enviarArquivo } from '../../lib/data'
import { EDITORIAS, type Editoria, type FormatoPost, type Post } from '../../lib/types'
import { JORNAL } from '../../data/jornal'
import { Markdown } from '../../components/Markdown'
import { Campo, CampoArquivo, Check } from './campos'

type Rascunho = Omit<Post, 'id'> & { id?: string }

const novo = (): Rascunho => ({
  slug: '',
  titulo: '',
  resumo: '',
  conteudo: '',
  capa_url: null,
  editoria: 'ia',
  formato: 'materia',
  tags: [],
  autor: JORNAL.autorPadrao,
  destaque: false,
  status: 'rascunho',
  publicado_em: new Date().toISOString(),
})

// <input type="datetime-local"> trabalha com horário local sem fuso: 'YYYY-MM-DDTHH:mm'
const paraInput = (iso: string) => {
  const d = new Date(iso)
  return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 16)
}

const COR_SITUACAO = {
  Rascunho: 'bg-white/10 text-white/70',
  Agendado: 'bg-gold/15 text-gold',
  Publicado: 'bg-whats/15 text-whats',
}

/** Textarea de Markdown com barra de formatação e envio de imagens no meio do texto. */
function EditorMarkdown({ valor, onChange }: { valor: string; onChange: (v: string) => void }) {
  const ref = useRef<HTMLTextAreaElement>(null)
  const [aba, setAba] = useState<'escrever' | 'previa'>('escrever')
  const [enviando, setEnviando] = useState(false)
  const [erro, setErro] = useState<string | null>(null)

  function inserir(antes: string, depois = '', exemplo = '') {
    const el = ref.current
    if (!el) return
    const { selectionStart: ini, selectionEnd: fim } = el
    const selecionado = valor.slice(ini, fim) || exemplo
    onChange(valor.slice(0, ini) + antes + selecionado + depois + valor.slice(fim))
    requestAnimationFrame(() => {
      el.focus()
      el.setSelectionRange(ini + antes.length, ini + antes.length + selecionado.length)
    })
  }

  /** Prefixa cada linha selecionada (títulos, listas, citações). */
  function prefixar(prefixo: (i: number) => string) {
    const el = ref.current
    if (!el) return
    const ini = valor.lastIndexOf('\n', el.selectionStart - 1) + 1
    const fim = el.selectionEnd
    const linhas = valor.slice(ini, fim).split('\n').map((l, i) => prefixo(i) + l)
    onChange(valor.slice(0, ini) + linhas.join('\n') + valor.slice(fim))
    requestAnimationFrame(() => el.focus())
  }

  async function enviarImagem(f: File | undefined) {
    if (!f) return
    setErro(null)
    setEnviando(true)
    try {
      const url = await enviarArquivo('capas', f)
      inserir(`\n![${f.name.replace(/\.[^.]+$/, '')}](${url})\n`)
    } catch (e) {
      setErro(e instanceof Error ? e.message : 'Falha no upload.')
    } finally {
      setEnviando(false)
    }
  }

  const ferramentas = [
    { icone: <FaHeading />, titulo: 'Subtítulo (aparece no sumário)', acao: () => prefixar(() => '## ') },
    { icone: <FaBold />, titulo: 'Negrito', acao: () => inserir('**', '**', 'texto') },
    { icone: <FaItalic />, titulo: 'Itálico', acao: () => inserir('*', '*', 'texto') },
    { icone: <FaLink />, titulo: 'Link', acao: () => inserir('[', '](https://)', 'texto do link') },
    { icone: <FaListUl />, titulo: 'Lista', acao: () => prefixar(() => '- ') },
    { icone: <FaListOl />, titulo: 'Lista numerada', acao: () => prefixar((i) => `${i + 1}. `) },
    { icone: <FaQuoteLeft />, titulo: 'Citação / destaque', acao: () => prefixar(() => '> ') },
    { icone: <FaCode />, titulo: 'Bloco de código', acao: () => inserir('\n```\n', '\n```\n', 'código') },
  ]

  const abaCls = (a: typeof aba) => `rounded-full px-3 py-1 text-sm ${aba === a ? 'bg-cyan text-navy-950' : 'text-white/70 hover:text-cyan'}`

  return (
    <div>
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
        <span className="label mb-0">Texto da matéria</span>
        <div className="flex gap-1">
          <button type="button" className={abaCls('escrever')} onClick={() => setAba('escrever')}>Escrever</button>
          <button type="button" className={abaCls('previa')} onClick={() => setAba('previa')}>Pré-visualizar</button>
        </div>
      </div>

      {aba === 'escrever' ? (
        <div className="overflow-hidden rounded-lg border border-cyan/30 focus-within:border-cyan">
          <div className="flex flex-wrap gap-0.5 border-b border-cyan/20 bg-navy-900/80 p-1">
            {ferramentas.map((f) => (
              <button key={f.titulo} type="button" title={f.titulo} aria-label={f.titulo} onClick={f.acao} className="rounded p-2 text-white/75 hover:bg-white/10 hover:text-cyan">
                {f.icone}
              </button>
            ))}
            <label title="Inserir imagem no texto" className="flex cursor-pointer items-center gap-1.5 rounded p-2 text-sm text-white/75 hover:bg-white/10 hover:text-cyan">
              <FaImage /> {enviando ? 'Enviando…' : 'Imagem'}
              <input type="file" accept="image/*" className="sr-only" disabled={enviando} onChange={(e) => { void enviarImagem(e.target.files?.[0]); e.target.value = '' }} />
            </label>
          </div>
          <textarea
            ref={ref}
            value={valor}
            onChange={(e) => onChange(e.target.value)}
            required
            placeholder={'Escreva aqui. Dicas:\n## Subtítulo\n**negrito**, *itálico*, - listas, > citação'}
            className="min-h-96 w-full resize-y bg-navy-950/60 p-3 font-mono text-sm leading-relaxed text-white placeholder:text-white/35 focus:outline-none"
          />
        </div>
      ) : (
        <div className="min-h-96 rounded-lg border border-cyan/30 bg-navy-950/40 p-5">
          {valor.trim() ? <Markdown>{valor}</Markdown> : <p className="text-sm text-white/50">Nada para pré-visualizar ainda.</p>}
        </div>
      )}
      <p className="mt-1 flex justify-between text-xs text-white/50">
        <span>Formatação em Markdown. Use os botões acima ou digite direto.</span>
        <span>{tempoLeitura(valor)} min de leitura</span>
      </p>
      {erro && <p className="mt-1 text-xs text-red-300">{erro}</p>}
    </div>
  )
}

function Formulario({ inicial, onFechar }: { inicial: Rascunho; onFechar: (msg?: string) => void }) {
  const [v, setV] = useState(inicial)
  const [slugManual, setSlugManual] = useState(Boolean(inicial.id))
  const [salvando, setSalvando] = useState(false)
  const [erro, setErro] = useState<string | null>(null)
  const set = <K extends keyof Rascunho>(k: K, valor: Rascunho[K]) => setV((x) => ({ ...x, [k]: valor }))

  async function gravar(status: Post['status']) {
    setSalvando(true)
    setErro(null)
    try {
      await salvarPost({ ...v, status, slug: v.slug || slugify(v.titulo) })
      const agendado = status === 'publicado' && new Date(v.publicado_em).getTime() > Date.now()
      onFechar(status === 'rascunho' ? 'Rascunho salvo.' : agendado ? `Agendado para ${dataExtenso(v.publicado_em)}.` : 'Matéria publicada!')
    } catch (e) {
      setErro(e instanceof Error ? e.message : 'Erro ao salvar.')
    } finally {
      setSalvando(false)
    }
  }

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const botao = (e.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null
    void gravar(botao?.value === 'rascunho' ? 'rascunho' : 'publicado')
  }

  return (
    <form onSubmit={onSubmit} className="card mb-6 grid gap-4 p-5">
      <h3 className="font-medium text-cyan">{v.id ? 'Editar matéria' : 'Nova matéria'}</h3>

      <fieldset className="flex flex-wrap gap-2">
        <legend className="label">Formato</legend>
        {([
          ['materia', 'Matéria', 'Texto completo, com página própria'],
          ['dica', 'Dica rápida', 'Nota curta, aparece como cartão na capa'],
        ] as [FormatoPost, string, string][]).map(([valor, nome, desc]) => (
          <label key={valor} className={`flex-1 cursor-pointer rounded-xl border p-3 text-sm ${v.formato === valor ? 'border-cyan bg-cyan/10' : 'border-white/15'}`}>
            <input type="radio" name="formato" className="sr-only" checked={v.formato === valor} onChange={() => set('formato', valor)} />
            <span className="block font-medium">{nome}</span>
            <span className="text-xs text-white/60">{desc}</span>
          </label>
        ))}
      </fieldset>

      <Campo label="Título">
        <input
          className="input text-lg"
          required
          value={v.titulo}
          onChange={(e) => {
            set('titulo', e.target.value)
            if (!slugManual) set('slug', slugify(e.target.value))
          }}
        />
      </Campo>
      <Campo label="Endereço (slug)" dica={`Link final: ${window.location.origin}/blog/${v.slug || '…'}`}>
        <input
          className="input font-mono text-sm"
          value={v.slug}
          onChange={(e) => {
            setSlugManual(true)
            set('slug', slugify(e.target.value))
          }}
        />
      </Campo>
      <Campo label="Resumo" dica="1 ou 2 frases. Aparece na capa e na prévia ao compartilhar.">
        <textarea className="input min-h-20" required maxLength={300} value={v.resumo} onChange={(e) => set('resumo', e.target.value)} />
      </Campo>

      <EditorMarkdown valor={v.conteudo} onChange={(c) => set('conteudo', c)} />

      <CampoArquivo label="Imagem de capa" bucket="capas" accept="image/*" valor={v.capa_url ?? ''} onChange={(u) => set('capa_url', u || null)} />

      <div className="grid gap-4 sm:grid-cols-2">
        <Campo label="Editoria">
          <select className="input" value={v.editoria} onChange={(e) => set('editoria', e.target.value as Editoria)}>
            {EDITORIAS.map((e) => <option key={e.value} value={e.value}>{e.label}</option>)}
          </select>
        </Campo>
        <Campo label="Tags" dica="Separadas por vírgula. Ex.: IA, Excel, produtividade">
          <input
            className="input"
            defaultValue={v.tags.join(', ')}
            onChange={(e) => set('tags', e.target.value.split(',').map((t) => t.trim()).filter(Boolean))}
          />
        </Campo>
        <Campo label="Autor">
          <input className="input" required value={v.autor} onChange={(e) => set('autor', e.target.value)} />
        </Campo>
        <Campo label="Data de publicação" dica="Data futura = a matéria aparece sozinha nesse dia e horário.">
          <input
            className="input"
            type="datetime-local"
            required
            value={paraInput(v.publicado_em)}
            onChange={(e) => e.target.value && set('publicado_em', new Date(e.target.value).toISOString())}
          />
        </Campo>
      </div>

      <Check label="Candidata a manchete (a mais recente marcada vira a manchete da capa)" checked={v.destaque} onChange={(x) => set('destaque', x)} />

      {erro && <p className="rounded-lg bg-red-500/15 px-3 py-2 text-sm text-red-300">{erro}</p>}

      <div className="flex flex-wrap gap-2 border-t border-white/10 pt-4">
        <button type="submit" value="publicado" disabled={salvando} className="btn-link px-6 py-2 text-sm disabled:opacity-50">
          {salvando ? 'Salvando…' : new Date(v.publicado_em).getTime() > Date.now() ? 'Agendar publicação' : 'Publicar'}
        </button>
        <button type="submit" value="rascunho" disabled={salvando} className="rounded-full border border-white/25 px-6 py-2 text-sm hover:border-white/60 disabled:opacity-50">
          Salvar rascunho
        </button>
        <button type="button" onClick={() => onFechar()} className="rounded-full px-6 py-2 text-sm text-white/70 hover:text-white">
          Cancelar
        </button>
      </div>
    </form>
  )
}

export function AdminBlog() {
  const { dados, carregando, erro, recarregar } = usePosts(true)
  const [editando, setEditando] = useState<Rascunho | null>(null)
  const [msg, setMsg] = useState<{ tipo: 'ok' | 'erro'; texto: string } | null>(null)

  async function onExcluir(p: Post) {
    if (!confirm(`Excluir "${p.titulo}"? Esta ação não pode ser desfeita.`)) return
    try {
      await excluirPost(p.id)
      setMsg({ tipo: 'ok', texto: 'Matéria excluída.' })
      recarregar()
    } catch (e) {
      setMsg({ tipo: 'erro', texto: e instanceof Error ? e.message : 'Erro ao excluir.' })
    }
  }

  return (
    <section>
      <div className="mb-4 flex items-center justify-between gap-3">
        <h2 className="text-lg font-semibold">Blog · {JORNAL.nome}</h2>
        {!editando && (
          <button type="button" onClick={() => { setMsg(null); setEditando(novo()) }} className="btn-link px-4 py-2 text-sm">
            <FaPlus /> Nova matéria
          </button>
        )}
      </div>

      {msg && <p className={`mb-4 rounded-lg px-3 py-2 text-sm ${msg.tipo === 'ok' ? 'bg-whats/15 text-whats' : 'bg-red-500/15 text-red-300'}`}>{msg.texto}</p>}

      {editando && (
        <Formulario
          key={editando.id ?? 'novo'}
          inicial={editando}
          onFechar={(texto) => {
            setEditando(null)
            if (texto) {
              setMsg({ tipo: 'ok', texto })
              recarregar()
            }
          }}
        />
      )}

      {carregando && <p className="text-sm text-white/60">Carregando…</p>}
      {erro && <p className="text-sm text-red-300">{erro}</p>}
      {!carregando && dados.length === 0 && <p className="card p-5 text-sm text-white/70">Nenhuma matéria ainda. Clique em “Nova matéria”.</p>}

      <ul className="grid gap-2">
        {dados.map((p) => {
          const s = situacao(p)
          return (
            <li key={p.id} className="card flex items-center gap-3 p-3">
              {p.capa_url ? (
                <img src={p.capa_url} alt="" className="h-12 w-16 shrink-0 rounded-lg object-cover" />
              ) : (
                <div className="h-12 w-16 shrink-0 rounded-lg bg-gradient-to-br from-navy-600 to-navy-950" />
              )}
              <div className="min-w-0 flex-1">
                <p className="truncate font-medium">
                  {p.destaque && <span className="mr-1 text-gold" title="Candidata a manchete">★</span>}
                  {p.titulo}
                </p>
                <p className="truncate text-xs text-white/60">
                  {EDITORIAS.find((e) => e.value === p.editoria)?.label} · {p.formato === 'dica' ? 'Dica rápida' : 'Matéria'} · {dataExtenso(p.publicado_em)}
                </p>
              </div>
              <span className={`shrink-0 rounded-full px-2 py-0.5 text-xs ${COR_SITUACAO[s]}`}>{s}</span>
              {s === 'Publicado' && (
                <Link to={`/blog/${p.slug}`} target="_blank" aria-label="Ver no site" className="rounded-full p-2 text-white/60 hover:bg-white/10 hover:text-cyan">
                  <FaArrowUpRightFromSquare />
                </Link>
              )}
              <button type="button" onClick={() => { setMsg(null); setEditando(p) }} aria-label="Editar" className="rounded-full p-2 text-cyan hover:bg-white/10">
                <FaPen />
              </button>
              <button type="button" onClick={() => onExcluir(p)} aria-label="Excluir" className="rounded-full p-2 text-red-300 hover:bg-white/10">
                <FaTrash />
              </button>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
