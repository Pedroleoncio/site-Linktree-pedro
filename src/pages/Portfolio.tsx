import { useState, type ReactNode } from 'react'
import { FaArrowUpRightFromSquare, FaDownload, FaEnvelope, FaLocationDot } from 'react-icons/fa6'
import { useLista } from '../lib/data'
import { GRUPOS_LINK, type LinkPerfil } from '../lib/types'
import { Icon } from '../components/Icon'
import { EXPERIENCIAS, HABILIDADES, NUMEROS, PERFIL, PROJETOS, SOBRE } from '../data/portfolio'

const SECOES = [
  { id: 'sobre', label: 'Sobre' },
  { id: 'habilidades', label: 'Habilidades' },
  { id: 'trajetoria', label: 'Trajetória' },
  { id: 'projetos', label: 'Projetos' },
  { id: 'contato', label: 'Contato' },
]

function Secao({ id, titulo, children }: { id: string; titulo: string; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-24 py-12">
      <h2 className="mb-8 flex items-center gap-3 text-2xl font-semibold">
        <span className="h-px w-8 bg-cyan" aria-hidden="true" />
        {titulo}
      </h2>
      {children}
    </section>
  )
}

function Foto() {
  const [falhou, setFalhou] = useState(false)
  const iniciais = PERFIL.nome
    .split(' ')
    .map((p) => p[0])
    .slice(0, 2)
    .join('')

  return (
    <div className="relative mx-auto w-48 shrink-0 sm:w-60">
      <div className="absolute -inset-1 rounded-full bg-gradient-to-tr from-cyan to-gold opacity-70 blur-md" aria-hidden="true" />
      {falhou ? (
        <div className="relative flex aspect-square items-center justify-center rounded-full border-4 border-navy-950 bg-navy-800 text-5xl font-semibold text-cyan">
          {iniciais}
        </div>
      ) : (
        <img
          src={PERFIL.foto}
          alt={`Foto de ${PERFIL.nome}`}
          onError={() => setFalhou(true)}
          className="relative aspect-square w-full rounded-full border-4 border-navy-950 object-cover"
        />
      )}
    </div>
  )
}

export function Portfolio() {
  const { dados: links } = useLista<LinkPerfil>('links')

  return (
    <div className="mx-auto max-w-5xl px-4">
      {/* Hero */}
      <section className="flex flex-col items-center gap-10 pb-10 pt-14 text-center md:flex-row md:text-left">
        <Foto />
        <div className="flex-1">
          {PERFIL.disponivel && (
            <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-whats/40 bg-whats/10 px-3 py-1 text-xs text-whats">
              <span className="h-2 w-2 rounded-full bg-whats motion-safe:animate-pulse" /> Disponível para projetos
            </span>
          )}
          <p className="text-white/70">Olá, eu sou</p>
          <h1 className="bg-gradient-to-r from-white to-cyan bg-clip-text text-4xl font-bold text-transparent sm:text-5xl">
            {PERFIL.nome}
          </h1>
          <p className="mt-2 text-lg text-cyan">{PERFIL.cargo}</p>
          <p className="mt-1 flex items-center justify-center gap-1.5 text-sm text-white/60 md:justify-start">
            <FaLocationDot /> {PERFIL.localizacao}
          </p>
          <p className="mt-5 max-w-xl text-white/80">{PERFIL.resumo}</p>

          <div className="mt-6 flex flex-wrap justify-center gap-3 md:justify-start">
            <a href="#contato" className="btn-link px-6 py-2.5">
              <FaEnvelope /> Fale comigo
            </a>
            {PERFIL.curriculo && (
              <a href={PERFIL.curriculo} download className="btn-link px-6 py-2.5">
                <FaDownload /> Currículo
              </a>
            )}
          </div>
        </div>
      </section>

      {/* Navegação interna */}
      <nav aria-label="Seções do portfólio" className="sticky top-[61px] z-30 -mx-4 overflow-x-auto border-y border-cyan/10 bg-navy-950/80 px-4 backdrop-blur-md">
        <ul className="flex justify-center gap-1 py-2 text-sm">
          {SECOES.map((s) => (
            <li key={s.id}>
              <a href={`#${s.id}`} className="block whitespace-nowrap rounded-full px-3 py-1.5 text-white/75 hover:text-cyan">
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <Secao id="sobre" titulo="Sobre mim">
        <div className="grid gap-8 md:grid-cols-[2fr_1fr]">
          <div className="space-y-4 text-white/80">
            {SOBRE.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
          <div className="grid grid-cols-3 gap-3 md:grid-cols-1">
            {NUMEROS.map((n) => (
              <div key={n.rotulo} className="card p-4 text-center">
                <p className="text-2xl font-bold text-gold">{n.valor}</p>
                <p className="text-xs text-white/70">{n.rotulo}</p>
              </div>
            ))}
          </div>
        </div>
      </Secao>

      <Secao id="habilidades" titulo="Habilidades">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {HABILIDADES.map((h) => (
            <article key={h.titulo} className="card p-5 transition hover:-translate-y-1 hover:border-cyan/60">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-cyan/10 text-cyan">
                <Icon name={h.icone} />
              </div>
              <h3 className="font-semibold">{h.titulo}</h3>
              <ul className="mt-3 flex flex-wrap gap-1.5">
                {h.itens.map((i) => (
                  <li key={i} className="rounded-full bg-white/10 px-2.5 py-0.5 text-xs text-white/80">{i}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </Secao>

      <Secao id="trajetoria" titulo="Trajetória">
        <ol className="relative ml-3 border-l border-cyan/30">
          {EXPERIENCIAS.map((e, i) => (
            <li key={i} className="mb-8 ml-6 last:mb-0">
              <span className="absolute -left-[7px] mt-1.5 h-3.5 w-3.5 rounded-full border-2 border-navy-950 bg-cyan" aria-hidden="true" />
              <p className="text-xs uppercase tracking-wider text-gold">{e.periodo}</p>
              <h3 className="mt-1 font-semibold">
                {e.cargo} <span className="font-normal text-white/60">· {e.empresa}</span>
              </h3>
              <p className="mt-1 text-sm text-white/75">{e.descricao}</p>
            </li>
          ))}
        </ol>
      </Secao>

      <Secao id="projetos" titulo="Projetos">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {PROJETOS.map((p) => (
            <article key={p.titulo} className="card flex flex-col overflow-hidden transition hover:-translate-y-1 hover:border-cyan/60">
              {p.imagem ? (
                <img src={p.imagem} alt="" loading="lazy" className="aspect-video w-full object-cover" />
              ) : (
                <div className="flex aspect-video items-center justify-center bg-gradient-to-br from-navy-600 to-navy-950 text-3xl text-cyan/60">
                  <Icon name="code" />
                </div>
              )}
              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-semibold">{p.titulo}</h3>
                <p className="mt-1 flex-1 text-sm text-white/70">{p.descricao}</p>
                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {p.tags.map((t) => (
                    <li key={t} className="rounded-full border border-cyan/30 px-2 py-0.5 text-xs text-cyan">{t}</li>
                  ))}
                </ul>
                {p.link && (
                  <a href={p.link} className="mt-4 inline-flex items-center gap-1.5 text-sm text-gold hover:underline">
                    Ver projeto <FaArrowUpRightFromSquare className="text-xs" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </Secao>

      <Secao id="contato" titulo="Contato e redes">
        <div className="card p-6 sm:p-8">
          <p className="text-white/80">Quer conversar sobre um projeto, mentoria ou parceria? Me chame por um dos canais abaixo.</p>
          <a href={`mailto:${PERFIL.email}`} className="mt-3 inline-flex items-center gap-2 text-cyan hover:underline">
            <FaEnvelope /> {PERFIL.email}
          </a>
          {GRUPOS_LINK.map((g) => {
            const itens = links.filter((l) => l.grupo === g.value)
            if (itens.length === 0) return null
            return (
              <div key={g.value} className="mt-6">
                <h3 className="mb-2 text-sm uppercase tracking-wider text-white/60">{g.label}</h3>
                <div className="grid gap-2.5 sm:grid-cols-2">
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
              </div>
            )
          })}
        </div>
      </Secao>
    </div>
  )
}
