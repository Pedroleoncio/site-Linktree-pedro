import { useLista } from '../lib/data'
import type { Produto } from '../lib/types'
import { Container, Estado, PageHeader, ProdutoCard } from '../components/ui'

export function Cursos() {
  const { dados, carregando, erro } = useLista<Produto>('produtos')
  const cursos = dados.filter((p) => p.tipo === 'curso')

  return (
    <Container>
      <PageHeader icone="graduation-cap" titulo="Cursos" />
      <Estado carregando={carregando} erro={erro} vazio={cursos.length === 0} msgVazio="Em breve novos cursos disponíveis 🚀" />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {cursos.map((p) => (
          <ProdutoCard key={p.id} p={p} />
        ))}
      </div>
    </Container>
  )
}
