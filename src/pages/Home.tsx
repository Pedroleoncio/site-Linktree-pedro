import { Link } from 'react-router-dom'
import { useLista } from '../lib/data'
import type { LinkPerfil, Produto } from '../lib/types'
import { Icon } from '../components/Icon'
import { Container, ProdutoCard } from '../components/ui'

// Mesmos atalhos do index.html original + Loja (nova).
const ATALHOS = [
  { to: '/loja', icone: 'store', label: 'Loja' },
  { to: '/cursos', icone: 'graduation-cap', label: 'Cursos' },
  { to: '/ebooks', icone: 'book', label: 'eBooks' },
  { to: '/blog', icone: 'globe', label: 'Blog · Workspaceti News' },
  { to: '/mentoria', icone: 'bullseye', label: 'Mentoria' },
  { to: '/servicos', icone: 'code-alt', label: 'Serviços' },
]

export function Home() {
  const { dados: links } = useLista<LinkPerfil>('links')
  const { dados: produtos } = useLista<Produto>('produtos')
  const destaques = produtos.filter((p) => p.destaque).slice(0, 3)

  return (
    <>
      <section className="mx-auto flex max-w-md flex-col items-center px-4 pb-10 pt-12 text-center">
        <img
          src="/img/logo.webp"
          alt="Logo Workspaceti"
          width={140}
          height={140}
          className="mb-4 w-28 rounded-full shadow-[0_0_30px_rgb(244_197_66/0.7)] motion-safe:animate-[pulse-soft_2s_infinite] sm:w-36"
        />
        <h1 className="text-2xl font-semibold">@workspaceti</h1>
        <p className="mb-6 text-white/80">Tecnologia e Negócios</p>

        <div className="grid w-full gap-2.5">
          {ATALHOS.map((a) => (
            <Link key={a.to} to={a.to} className="btn-link">
              <Icon name={a.icone} /> {a.label}
            </Link>
          ))}
          {links.map((l) =>
            l.icone === 'whatsapp' ? (
              <a key={l.id} href={l.url} target="_blank" rel="noopener noreferrer" className="btn-whats">
                <Icon name="whatsapp" /> {l.rotulo}
              </a>
            ) : (
              <a key={l.id} href={l.url} target="_blank" rel="noopener noreferrer" className="btn-link">
                <Icon name={l.icone} /> {l.rotulo}
              </a>
            ),
          )}
        </div>
      </section>

      {destaques.length > 0 && (
        <Container>
          <div className="mb-6 flex items-end justify-between">
            <h2 className="text-xl font-semibold">Em destaque</h2>
            <Link to="/loja" className="text-sm text-cyan">Ver loja completa →</Link>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {destaques.map((p) => (
              <ProdutoCard key={p.id} p={p} />
            ))}
          </div>
        </Container>
      )}
    </>
  )
}
