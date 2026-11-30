import { Link, Navigate, useParams } from 'react-router-dom'
import { FaArrowLeft, FaCircleCheck, FaWhatsapp } from 'react-icons/fa6'
import { mentorias, WHATSAPP_PADRAO } from '../data/mentorias'
import { Icon } from '../components/Icon'
import { Container, PageHeader } from '../components/ui'

export function MentoriaLista() {
  return (
    <Container estreito>
      <PageHeader icone="bullseye" titulo="Mentoria Workspaceti" subtitulo="Transforme sua carreira com estratégia" />
      <div className="grid gap-2.5">
        {mentorias
          .filter((m) => m.listada)
          .map((m) => (
            <Link key={m.slug} to={`/mentoria/${m.slug}`} className="card-hover flex items-start gap-3 p-4 text-white no-underline">
              <Icon name={m.iconeCard} className="mt-1 shrink-0" />
              <span>
                <span className="block font-medium">{m.nomeCard}</span>
                <span className="block text-sm opacity-85">{m.resumoCard}</span>
              </span>
            </Link>
          ))}
      </div>
      <a href={WHATSAPP_PADRAO} target="_blank" rel="noopener noreferrer" className="btn-whats mt-6">
        <FaWhatsapp /> Agendar Mentoria
      </a>
    </Container>
  )
}

export function MentoriaDetalhe() {
  const { slug } = useParams()
  const m = mentorias.find((x) => x.slug === slug)
  if (!m) return <Navigate to="/mentoria" replace />

  return (
    <Container estreito>
      <Link to="/mentoria" className="mb-4 inline-flex items-center gap-2 text-sm text-cyan">
        <FaArrowLeft /> Voltar
      </Link>
      <PageHeader titulo={m.titulo} subtitulo={m.subtitulo} />

      {m.topicos && (
        <div className="grid gap-2.5">
          {m.topicos.map((t) => (
            <div key={t.titulo} className="card-hover flex items-start gap-3 p-4">
              <Icon name={t.icone} className="mt-1 shrink-0" />
              <div>
                <h2 className="text-[15px] font-medium">{t.titulo}</h2>
                <p className="text-sm opacity-85">{t.texto}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {m.texto && (
        <div className="card p-6 text-center">
          <Icon name={m.texto.icone} className="mx-auto mb-3 text-3xl text-cyan" />
          <h2 className="mb-3 text-lg font-semibold">{m.texto.chamada}</h2>
          {m.texto.paragrafos.map((p) => (
            <p key={p} className="mb-3 text-sm leading-relaxed text-white/85">{p}</p>
          ))}
          <p className="mt-4 text-sm font-semibold">{m.texto.aprendizadoTitulo}</p>
          <ul className="mx-auto mt-3 max-w-sm space-y-2 text-left text-sm">
            {m.texto.aprendizados.map((a) => (
              <li key={a} className="flex gap-2">
                <FaCircleCheck className="mt-0.5 shrink-0 text-whats" /> {a}
              </li>
            ))}
          </ul>
          <p className="mt-5 text-sm italic text-gold">{m.texto.fechamento}</p>
        </div>
      )}

      <a href={m.whatsapp} target="_blank" rel="noopener noreferrer" className="btn-whats mt-6">
        <FaWhatsapp /> {m.cta}
      </a>
    </Container>
  )
}
