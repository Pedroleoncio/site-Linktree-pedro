import { useLista } from '../lib/data'
import { GRUPOS_LINK, type LinkPerfil } from '../lib/types'
import { Icon } from '../components/Icon'
import { Container, Estado, PageHeader } from '../components/ui'

export function Portfolio() {
  const { dados, carregando, erro } = useLista<LinkPerfil>('links')

  return (
    <Container estreito>
      <PageHeader icone="briefcase" titulo="Portfólio e redes" subtitulo="Onde me encontrar e acompanhar meu trabalho." />
      <Estado carregando={carregando} erro={erro} vazio={dados.length === 0} msgVazio="Nenhum link cadastrado." />
      {GRUPOS_LINK.map((g) => {
        const itens = dados.filter((l) => l.grupo === g.value)
        if (itens.length === 0) return null
        return (
          <section key={g.value} className="mb-6">
            <h2 className="mb-2 text-sm uppercase tracking-wider text-white/60">{g.label}</h2>
            <div className="grid gap-2.5">
              {itens.map((l) => (
                <a
                  key={l.id}
                  href={l.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={l.icone === 'whatsapp' ? 'btn-whats' : 'btn-link'}
                >
                  <Icon name={l.icone} /> {l.rotulo}
                </a>
              ))}
            </div>
          </section>
        )
      })}
    </Container>
  )
}
