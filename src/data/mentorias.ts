/*
 * Conteúdo das páginas de mentoria, migrado literalmente de legacy/*.html.
 * É conteúdo editorial estável, por isso fica em código e não no banco.
 */

export const WHATSAPP_PADRAO = 'https://wa.me/558192651174'

export interface Topico {
  icone: string
  titulo: string
  texto: string
}

export interface Mentoria {
  slug: string
  nomeCard: string
  resumoCard: string
  iconeCard: string
  titulo: string
  subtitulo: string
  listada: boolean // aparece na lista de /mentoria
  topicos?: Topico[]
  texto?: {
    icone: string
    chamada: string
    paragrafos: string[]
    aprendizadoTitulo: string
    aprendizados: string[]
    fechamento: string
  }
  cta: string
  whatsapp: string
}

export const mentorias: Mentoria[] = [
  {
    slug: 'transicao',
    nomeCard: 'Iniciantes',
    resumoCard: 'Primeira vaga da estratégia à contratação',
    iconeCard: 'arrow-right',
    titulo: 'Transição para TI',
    subtitulo: 'Saia da dúvida e entre na área com direção',
    listada: true,
    texto: {
      icone: 'rocket',
      chamada: 'Chegou a hora de mudar de vida',
      paragrafos: [
        'Você não precisa de anos para entrar na área de TI. Você precisa de um plano certo.',
        'A maioria das pessoas trava porque aprende de forma aleatória, sem direção, sem estratégia e sem entender o que o mercado realmente cobra.',
      ],
      aprendizadoTitulo: 'Aqui você vai descobrir exatamente:',
      aprendizados: [
        'Por onde começar',
        'O que estudar (sem perder tempo)',
        'Como se posicionar mesmo sendo iniciante',
        'Como conquistar sua primeira oportunidade',
      ],
      fechamento: 'Se você quer sair do zero ou mudar de área, essa mentoria vai encurtar anos do seu caminho.',
    },
    cta: 'Quero começar minha transição',
    whatsapp: WHATSAPP_PADRAO,
  },
  {
    slug: 'crescimento',
    nomeCard: 'Crescimento',
    resumoCard: 'Evolua na carreira com direção',
    iconeCard: 'chart',
    titulo: 'Crescimento na Carreira',
    subtitulo: 'Evolua com estratégia e posicionamento',
    listada: true,
    topicos: [
      { icone: 'arrow-up', titulo: 'Plano de Crescimento', texto: 'Defina metas claras para evolução profissional.' },
      { icone: 'users', titulo: 'Networking Estratégico', texto: 'Construa conexões que abrem oportunidades.' },
      { icone: 'code', titulo: 'Especialização Técnica', texto: 'Se destaque dominando tecnologias de alto valor.' },
      { icone: 'briefcase', titulo: 'Promoção e Salário', texto: 'Aprenda a negociar crescimento e reconhecimento.' },
      { icone: 'star', titulo: 'Marca Pessoal', texto: 'Se torne referência dentro da sua área.' },
    ],
    cta: 'Agendar Mentoria',
    // ATENÇÃO: no site original esta página usava um número diferente das demais. Confirmar qual é o correto.
    whatsapp: 'https://wa.me/5581995935475',
  },
  {
    slug: 'automacao',
    nomeCard: 'Automação',
    resumoCard: 'Ganhe produtividade e destaque',
    iconeCard: 'cogs',
    titulo: 'Automação',
    subtitulo: 'Trabalhe menos no operacional e mais no estratégico',
    listada: true,
    texto: {
      icone: 'cogs',
      chamada: 'Pare de fazer manual o que pode ser automático',
      paragrafos: [
        'Se você ainda perde tempo com tarefas repetitivas, está desperdiçando o ativo mais valioso: seu tempo.',
        'Profissionais que crescem não trabalham mais. Eles trabalham de forma inteligente.',
      ],
      aprendizadoTitulo: 'Aqui você vai aprender:',
      aprendizados: [
        'Automatizar tarefas do dia a dia',
        'Criar fluxos que trabalham por você',
        'Usar ferramentas que aumentam sua produtividade',
        'Se destacar como profissional estratégico',
      ],
      fechamento: 'Quem automatiza, entrega mais. Quem entrega mais, cresce mais.',
    },
    cta: 'Quero automatizar meu trabalho',
    whatsapp: WHATSAPP_PADRAO,
  },
  {
    slug: 'posicionamento',
    nomeCard: 'Posicionamento',
    resumoCard: 'LinkedIn, CV e entrevistas',
    iconeCard: 'user-tie',
    titulo: 'Posicionamento Profissional',
    subtitulo: 'Se destaque e seja escolhido',
    listada: true,
    texto: {
      icone: 'user-tie',
      chamada: 'Se posicione ou continue invisível',
      paragrafos: [
        'Não basta saber fazer. Se você não aparece, não é lembrado.',
        'Muitos profissionais ficam anos estagnados porque não sabem mostrar valor, não sabem se comunicar e não sabem se vender.',
        'O mercado não escolhe o melhor técnico. Escolhe quem sabe se posicionar.',
      ],
      aprendizadoTitulo: 'Aqui você vai aprender:',
      aprendizados: [
        'Como montar um LinkedIn que atrai recrutadores',
        'Como criar um currículo que destaca seu valor',
        'Como se vender em entrevistas com segurança',
        'Como se posicionar como profissional mesmo sendo iniciante',
      ],
      fechamento: 'Quem se posiciona, cresce. Quem não aparece, fica para trás.',
    },
    cta: 'Quero me posicionar melhor',
    whatsapp: WHATSAPP_PADRAO,
  },
  {
    // Página existia no site original (iniciantes.html), mas nenhuma outra página apontava para ela.
    // Mantida acessível em /mentoria/iniciantes, fora da lista. Decidir se lista, funde com "transicao" ou remove.
    slug: 'iniciantes',
    nomeCard: 'Mentoria para Iniciantes',
    resumoCard: 'Construa sua carreira em TI do zero até a primeira vaga',
    iconeCard: 'graduate',
    titulo: 'Mentoria para Iniciantes',
    subtitulo: 'Construa sua carreira em TI do zero até a primeira vaga',
    listada: false,
    topicos: [
      { icone: 'graduate', titulo: 'Para quem é?', texto: 'Sem experiência, perdido na área ou quer entrar rápido no mercado.' },
      { icone: 'alert', titulo: 'Problemas comuns', texto: 'Não sabe o que estudar, currículo fraco ou dificuldade em entrevistas.' },
      { icone: 'bulb', titulo: 'O que você vai aprender', texto: 'Plano de estudos, currículo, LinkedIn e preparação para entrevistas.' },
      { icone: 'fire', titulo: 'Diferencial', texto: 'Acompanhamento estratégico com foco na sua primeira vaga.' },
    ],
    cta: 'Quero começar agora',
    whatsapp: WHATSAPP_PADRAO,
  },
]
