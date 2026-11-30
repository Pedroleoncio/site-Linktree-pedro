import { useState } from 'react'
import { useLista } from '../lib/data'
import { TIPOS_PRODUTO, type Produto, type TipoProduto } from '../lib/types'
import { Container, Estado, PageHeader, ProdutoCard } from '../components/ui'

export function Loja() {
  const { dados, carregando, erro } = useLista<Produto>('produtos')
  const [filtro, setFiltro] = useState<TipoProduto | 'todos'>('todos')

  const tiposComItens = TIPOS_PRODUTO.filter((t) => dados.some((p) => p.tipo === t.value))
  const visiveis = filtro === 'todos' ? dados : dados.filter((p) => p.tipo === filtro)

  return (
    <Container>
      <PageHeader icone="store" titulo="Loja" subtitulo="E-books, cursos, livros e materiais para acelerar sua carreira em tecnologia." />

      {tiposComItens.length > 1 && (
        <div className="mb-6 flex flex-wrap justify-center gap-2" role="tablist">
          {[{ value: 'todos' as const, label: 'Todos' }, ...tiposComItens].map((t) => (
            <button
              key={t.value}
              type="button"
              role="tab"
              aria-selected={filtro === t.value}
              onClick={() => setFiltro(t.value)}
              className={`rounded-full border px-4 py-1.5 text-sm transition ${
                filtro === t.value ? 'border-cyan bg-cyan text-navy-950' : 'border-cyan/40 text-white/85 hover:border-cyan'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      )}

      <Estado carregando={carregando} erro={erro} vazio={dados.length === 0} msgVazio="Em breve novos produtos disponíveis 🚀" />

      {!carregando && visiveis.length > 0 && (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visiveis.map((p) => (
            <ProdutoCard key={p.id} p={p} />
          ))}
        </div>
      )}
    </Container>
  )
}
