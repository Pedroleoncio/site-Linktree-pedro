// Arquivos com "_" na pasta api/ não viram rotas na Vercel: este é só um módulo auxiliar.

export interface MetaPagina {
  titulo: string
  descricao: string
  imagem: string // URL absoluta
  url: string
}

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

/** Troca <title>/description do index.html e acrescenta as tags Open Graph usadas por WhatsApp, LinkedIn, X etc. */
export function injetarMeta(html: string, m: MetaPagina) {
  const tags = [
    `<meta property="og:type" content="article" />`,
    `<meta property="og:site_name" content="Workspaceti" />`,
    `<meta property="og:title" content="${esc(m.titulo)}" />`,
    `<meta property="og:description" content="${esc(m.descricao)}" />`,
    `<meta property="og:image" content="${esc(m.imagem)}" />`,
    `<meta property="og:url" content="${esc(m.url)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<link rel="canonical" href="${esc(m.url)}" />`,
  ].join('\n    ')

  return html
    .replace(/<meta property="og:[^>]*>\s*/g, '')
    .replace(/<meta name="twitter:[^>]*>\s*/g, '')
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(m.titulo)}</title>`)
    .replace(/<meta name="description"[^>]*>/, `<meta name="description" content="${esc(m.descricao)}" />`)
    .replace('</head>', `    ${tags}\n  </head>`)
}
