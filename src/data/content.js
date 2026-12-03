export const WHATSAPP_NUMBER = '5571997318168'
export const PHONE_LABEL = '(71) 99731-8168'
export const INSTAGRAM = 'https://www.instagram.com/draednaalves'

export const wa = (msg = 'Olá, Dra. Edna! Vim pelo site e gostaria de agendar uma consulta.') =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`

export const nav = [
  { id: 'atendimentos', label: 'Atendimentos' },
  { id: 'como-funciona', label: 'Como funciona' },
  { id: 'sobre', label: 'Sobre' },
  { id: 'duvidas', label: 'Dúvidas' },
  { id: 'contato', label: 'Contato' },
]

export const pilares = [
  { k: 'Tempo', big: 'Sem pressa', d: 'Consulta com tempo para todas as demandas.' },
  { k: 'Escuta', big: 'Sua história', d: 'Família, rotina e contexto de vida.' },
  { k: 'Laudo', big: '1 semana', d: 'Assinatura eletrônica válida no país.' },
  { k: 'Suporte', big: 'WhatsApp', d: 'Direto, até a próxima consulta.' },
]

export const etapas = [
  { quando: 'Antes', t: 'Escalas de rastreio', d: 'Você responde em casa, antes da consulta.' },
  { quando: 'Consulta', t: 'Consulta médica completa', d: 'Tempo adequado para todas as demandas.' },
  { quando: 'Até 1 semana', t: 'Laudo médico', d: 'Dentro das normas, para garantir direitos.' },
  { quando: 'Depois', t: 'Suporte no WhatsApp', d: 'Até a próxima consulta.' },
]

export const atendimentos = [
  {
    id: 'autismo',
    tag: 'Autismo',
    t: 'Consulta em autismo',
    d: 'Diagnóstico em 3 etapas, com laudo.',
    meta: [
      ['Público', 'Todas as idades'],
      ['Formato', 'Online'],
      ['Laudo', 'Até 1 semana'],
    ],
    img: '/images/atendimento-autismo.webp',
    msg: 'Olá, Dra. Edna! Gostaria de agendar uma consulta em autismo.',
  },
  {
    id: 'saude-mental',
    tag: 'Saúde mental',
    t: 'Consulta em saúde mental',
    d: 'Plano de cuidado feito para a sua rotina.',
    meta: [
      ['Público', 'Crianças a adultos'],
      ['Formato', 'Online'],
      ['Suporte', 'WhatsApp'],
    ],
    img: '/images/atendimento-saude.webp',
    msg: 'Olá, Dra. Edna! Gostaria de agendar uma consulta em saúde mental.',
  },
  {
    id: 'palestras',
    tag: 'Palestras',
    t: 'Palestras e eventos',
    d: 'Autismo, TDAH e saúde mental em linguagem clara.',
    meta: [
      ['Para', 'Escolas e clínicas'],
      ['Também', 'Instituições'],
      ['E', 'Eventos'],
    ],
    img: '/images/atendimento-palestras.webp',
    msg: 'Olá, Dra. Edna! Gostaria de solicitar uma palestra ou convidá-la para um evento.',
  },
]

export const comecar = [
  { label: 'Suspeito de autismo', to: 'autismo' },
  { label: 'Ansiedade, emoções, rotina', to: 'saude-mental' },
  { label: 'Quero uma palestra', to: 'palestras' },
]

export const sobre = {
  titulo: 'Médica e mãe atípica.',
  texto:
    'O autismo deixou de ser tema de estudo quando entrou na minha casa. Hoje, acolho famílias e adultos que nunca tiveram uma resposta.',
  destaques: [
    ['PUC-PR', 'Pós-graduação em Transtorno do Espectro Autista'],
    ['Afya', 'Especializando em Psiquiatria Adulto e Infantil'],
    ['Livro', 'Coautora sobre Autismo em bebês'],
  ],
  citacao: 'Cuidar da saúde mental é compreender o todo com responsabilidade, ciência e humanidade.',
}

export const premios = [
  { ano: '2016', t: 'Prêmio InovaSUS', quem: 'Ministério da Saúde' },
  { ano: '2016', t: 'Menção Honrosa', quem: 'Abrasco · Congresso de Ciências Sociais e Humanas' },
  { ano: '2012', t: 'Prêmio Qualidade e Excelência na Saúde Pública', quem: '' },
  { ano: '2012', t: 'Homenagem por responsabilidade social', quem: 'SESAB' },
  { ano: '2011', t: 'Honra ao Mérito por serviços prestados à comunidade', quem: '' },
]

export const formacao = [
  {
    grupo: 'Graduação',
    itens: ['Medicina — Centro Universitário ZARNS', 'Administração — Faculdades Integradas do Extremo Sul da Bahia'],
  },
  {
    grupo: 'Pós-graduação',
    itens: [
      'Transtorno do Espectro Autista — PUC-PR / Artmed',
      'Administração Hospitalar e Serviços de Saúde — UFBA',
      'Gestão da Atenção Básica e Serviços de Saúde — Escola Bahiana de Saúde Pública',
      'Administração Hospitalar — Faculdade São Camilo',
      'Psiquiatria Adulto e Infantil (em curso) — Afya Salvador BA',
    ],
  },
  {
    grupo: 'Certificações e cursos',
    itens: [
      'Certificação Thiago Castro — neurociência aplicada ao TEA',
      'Acompanhamento Terapêutico — Instituto Singular',
      'Suporte Avançado de Vida em Pediatria — American Heart Association',
      'Canabidiol e Autismo — iEPSIS',
      'TDAH, desenvolvimento infantil e comportamento',
    ],
  },
]

export const faq = [
  {
    q: 'Como funciona a consulta de autismo?',
    a: 'Três etapas, no mesmo valor: escalas antes, consulta completa e laudo.',
  },
  {
    q: 'Em quanto tempo recebo o laudo?',
    a: 'Em até 1 semana, com assinatura eletrônica válida no país. O laudo físico, por Sedex, é pago à parte.',
  },
  { q: 'O atendimento é online?', a: 'Sim. E o laudo vale em todo o território nacional.' },
  { q: 'Quem a Dra. Edna atende?', a: 'Crianças, adolescentes e adultos.' },
  {
    q: 'Atende convênio?',
    a: 'Não. Emito nota fiscal e relatório para você pedir reembolso ao seu plano.',
  },
  { q: 'Tem suporte depois da consulta?', a: 'Sim, pelo WhatsApp, até a próxima consulta.' },
]
