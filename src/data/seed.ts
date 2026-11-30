import type { EbookGratuito, LinkPerfil, Produto } from '../lib/types'

/*
 * Dados usados quando o Supabase NÃO está configurado (.env.local vazio).
 * Conteúdo migrado exatamente do site original — nada inventado.
 * Depois de configurar o Supabase, rode supabase/seed.sql e gerencie tudo pelo /admin.
 */

export const seedEbooks: EbookGratuito[] = [
  {
    id: 'seed-guia-iniciantes',
    titulo: 'Guia para Iniciantes em Tecnologia',
    descricao:
      'Aprenda como começar do zero na área de TI — mesmo sem experiência, sem diploma e sem saber por onde começar.',
    capa_url: null,
    arquivo_url: '/ebooks/guia-iniciantes-tecnologia-workspaceti.pdf',
    ativo: true,
    ordem: 1,
  },
]

// Loja ainda vazia no site original ("Em breve novos cursos disponíveis").
export const seedProdutos: Produto[] = []

export const seedLinks: LinkPerfil[] = [
  { id: 'seed-youtube', rotulo: 'YouTube', url: 'https://youtube.com/@workspacetinegocios', icone: 'youtube', grupo: 'social', ativo: true, ordem: 1 },
  { id: 'seed-linkedin', rotulo: 'LinkedIn', url: 'https://www.linkedin.com/in/pedro-henrique-sis/', icone: 'linkedin', grupo: 'portfolio', ativo: true, ordem: 2 },
  { id: 'seed-github', rotulo: 'GitHub', url: 'https://github.com/Pedroleoncio', icone: 'github', grupo: 'portfolio', ativo: true, ordem: 3 },
  { id: 'seed-whatsapp', rotulo: 'Fale comigo', url: 'https://wa.me/558192651174', icone: 'whatsapp', grupo: 'contato', ativo: true, ordem: 4 },
  // Comunidade do WhatsApp: cadastrar pelo /admin quando tiver o link de convite.
]
