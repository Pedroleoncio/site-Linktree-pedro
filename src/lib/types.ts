export type TipoProduto = 'ebook' | 'curso' | 'livro' | 'mentoria' | 'outro'

export const TIPOS_PRODUTO: { value: TipoProduto; label: string }[] = [
  { value: 'ebook', label: 'E-book' },
  { value: 'curso', label: 'Curso' },
  { value: 'livro', label: 'Livro' },
  { value: 'mentoria', label: 'Mentoria' },
  { value: 'outro', label: 'Outro' },
]

export interface Produto {
  id: string
  tipo: TipoProduto
  titulo: string
  descricao: string
  capa_url: string | null
  preco_exibido: string | null // texto livre: "R$ 47,00", "12x de R$ 9,70"
  url_checkout: string         // link da Hotmart (ou outra plataforma)
  plataforma: string           // "hotmart", "kiwify", "amazon"...
  destaque: boolean
  ativo: boolean
  ordem: number
}

export interface EbookGratuito {
  id: string
  titulo: string
  descricao: string
  capa_url: string | null
  arquivo_url: string
  ativo: boolean
  ordem: number
}

export type GrupoLink = 'social' | 'portfolio' | 'comunidade' | 'contato'

export const GRUPOS_LINK: { value: GrupoLink; label: string }[] = [
  { value: 'social', label: 'Redes sociais' },
  { value: 'portfolio', label: 'Portfólio' },
  { value: 'comunidade', label: 'Comunidade' },
  { value: 'contato', label: 'Contato' },
]

export interface LinkPerfil {
  id: string
  rotulo: string
  url: string
  icone: string // chave de src/components/Icon.tsx
  grupo: GrupoLink
  ativo: boolean
  ordem: number
}

export type Tabela = 'produtos' | 'ebooks_gratuitos' | 'links'
