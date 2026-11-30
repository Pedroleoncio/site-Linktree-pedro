// Conteúdo da página /portfolio. Edite os textos aqui — o layout fica em src/pages/Portfolio.tsx.
// Foto: salve em public/img/perfil.webp (quadrada, ~600x600). Enquanto não existir, aparecem as iniciais.

export const PERFIL = {
  nome: 'Pedro Leoncio',
  cargo: 'Analista de TI · Sistemas, Dados e Automação com IA',
  localizacao: 'Brasil',
  foto: '/img/perfil.webp',
  resumo:
    'Ajudo empresas a ganhar eficiência conectando sistemas, dados e inteligência artificial. ' +
    'Atuo com ERP, BI, ITSM e automações que tiram o trabalho repetitivo das pessoas.',
  disponivel: true, // mostra o selo "Disponível para projetos"
  curriculo: '', // ex.: '/curriculo-pedro-leoncio.pdf' (coloque o PDF em public/). Vazio = botão oculto.
  email: 'contato@workspaceti.com.br', // TODO: confirme o e-mail público
}

export const SOBRE = [
  'Escreva aqui um parágrafo sobre sua trajetória: como começou em TI, o que te motiva e que tipo de problema gosta de resolver.',
  'Um segundo parágrafo sobre o momento atual: no que está focado, o que está estudando e como pode ajudar quem visita o site.',
]

export const NUMEROS = [
  { valor: '+X', rotulo: 'anos em TI' },
  { valor: '+X', rotulo: 'automações entregues' },
  { valor: '+X', rotulo: 'pessoas mentoradas' },
]

export const HABILIDADES: { icone: string; titulo: string; itens: string[] }[] = [
  { icone: 'cogs', titulo: 'Sistemas & ERP', itens: ['TOTVS Protheus', 'Integrações', 'Fluig'] },
  { icone: 'chart', titulo: 'Dados & BI', itens: ['Power BI', 'SQL', 'Excel avançado'] },
  { icone: 'rocket', titulo: 'Automação', itens: ['n8n', 'Power Automate', 'APIs REST'] },
  { icone: 'bulb', titulo: 'Inteligência Artificial', itens: ['Claude', 'ChatGPT', 'Gemini', 'Prompt engineering'] },
  { icone: 'users', titulo: 'Gestão de serviços', itens: ['ITIL 4', 'GLPI', 'SLA e indicadores'] },
  { icone: 'code-alt', titulo: 'Desenvolvimento', itens: ['React', 'TypeScript', 'Supabase'] },
]

export const EXPERIENCIAS: { periodo: string; cargo: string; empresa: string; descricao: string }[] = [
  {
    periodo: '20XX — atual',
    cargo: 'Cargo atual',
    empresa: 'Empresa',
    descricao: 'Principais responsabilidades e resultados (ex.: reduzi X% do tempo de atendimento automatizando chamados).',
  },
  {
    periodo: '20XX — 20XX',
    cargo: 'Cargo anterior',
    empresa: 'Empresa',
    descricao: 'O que você fazia e qual impacto gerou.',
  },
  {
    periodo: '20XX — 20XX',
    cargo: 'Formação',
    empresa: 'Instituição',
    descricao: 'Curso, especializações e certificações relevantes.',
  },
]

export const PROJETOS: { titulo: string; descricao: string; tags: string[]; imagem?: string; link?: string }[] = [
  {
    titulo: 'Automação de chamados GLPI',
    descricao: 'Abertura e notificação automática de chamados integrando GLPI, n8n e Teams.',
    tags: ['n8n', 'GLPI', 'Teams'],
  },
  {
    titulo: 'Dashboard de indicadores',
    descricao: 'Painel em Power BI com indicadores de operação para a diretoria.',
    tags: ['Power BI', 'SQL'],
  },
  {
    titulo: 'Site Workspaceti',
    descricao: 'Este site: loja, e-books, mentorias e área administrativa.',
    tags: ['React', 'Supabase', 'Tailwind'],
    link: '/',
  },
]
