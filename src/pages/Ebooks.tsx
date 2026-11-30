import { Link } from 'react-router-dom'
import { useLista } from '../lib/data'
import type { EbookGratuito, Produto } from '../lib/types'
import { Container, EbookCard, Estado, PageHeader, ProdutoCard } from '../components/ui'

export function Ebooks() {
  const gratis = useLista<EbookGratuito>('ebooks_gratuitos')
  const produtos = useLista<Produto>('produtos')
  const pagos = produtos.dados.filter((p) => p.tipo === 'ebook')

  return (
    <Container>
      <PageHeader
        icone="book"
        titulo="eBooks"
        subtitulo="🎯 Conteúdo prático para quem quer entrar ou evoluir na área de Tecnologia."
      />

      <h2 className="mb-4 text-lg font-semibold">Gratuitos</h2>
      <Estado
        carregando={gratis.carregando}
        erro={gratis.erro}
        vazio={gratis.dados.length === 0}
        msgVazio="Em breve novos eBooks gratuitos."
      />
      <div className="grid gap-5 lg:grid-cols-2">
        {gratis.dados.map((e) => (
          <EbookCard key={e.id} e={e} />
        ))}
      </div>

      {pagos.length > 0 && (
        <>
          <h2 className="mb-4 mt-12 text-lg font-semibold">Premium</h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {pagos.map((p) => (
              <ProdutoCard key={p.id} p={p} />
            ))}
          </div>
        </>
      )}

      <p className="card mt-10 p-5 text-center text-sm text-white/80">
        🚀 Em breve novos eBooks e materiais exclusivos serão disponibilizados aqui. Fique ligado para mais conteúdos do
        WorkspaceTI. <Link to="/loja" className="text-cyan">Ver loja</Link>
      </p>
    </Container>
  )
}
