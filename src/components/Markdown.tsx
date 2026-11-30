import type { ReactNode } from 'react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { slugify } from '../lib/blog'

function texto(no: ReactNode): string {
  if (typeof no === 'string' || typeof no === 'number') return String(no)
  if (Array.isArray(no)) return no.map(texto).join('')
  if (no && typeof no === 'object' && 'props' in no) return texto((no.props as { children?: ReactNode }).children)
  return ''
}

/** Renderiza Markdown (com tabelas, listas de tarefa etc.). HTML bruto é ignorado por segurança. */
export function Markdown({ children, compacto = false }: { children: string; compacto?: boolean }) {
  return (
    <div className={`conteudo-jornal ${compacto ? 'compacto' : ''}`}>
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          h2: ({ children }) => <h2 id={slugify(texto(children))}>{children}</h2>,
          a: ({ href, children }) => {
            const externo = href?.startsWith('http')
            return (
              <a href={href} {...(externo ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
                {children}
              </a>
            )
          },
          img: ({ src, alt }) => <img src={typeof src === 'string' ? src : undefined} alt={alt ?? ''} loading="lazy" />,
          table: ({ children }) => (
            <div className="tabela">
              <table>{children}</table>
            </div>
          ),
        }}
      >
        {children}
      </ReactMarkdown>
    </div>
  )
}
