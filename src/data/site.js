// Conteúdo da landing page. Edite aqui para atualizar textos e contatos em todo o site.

export const contato = {
  telefone: '(27) 99927-8089',
  whatsapp: '5527999278089',
  email: 'camposlirioesouza@gmail.com',
  endereco: 'Rua José Alexandre Buaiz, 300, sala 910',
  edificio: 'Ed. Work Center, sala 910',
  bairroCidade: 'Enseada do Suá, Vitória/ES',
  mapa: 'https://www.google.com/maps/search/?api=1&query=Rua+Jos%C3%A9+Alexandre+Buaiz%2C+300%2C+Vit%C3%B3ria+-+ES%2C+29050-545',
}

export const whatsappUrl = (texto) =>
  `https://wa.me/${contato.whatsapp}` + (texto ? `?text=${encodeURIComponent(texto)}` : '')

export const navegacao = [
  { href: '#escritorio', label: 'Sobre' },
  { href: '#areas', label: 'Áreas de Atuação' },
  { href: '#como-trabalhamos', label: 'Como Trabalhamos' },
  { href: '#equipe', label: 'Equipe' },
  { href: '#contato', label: 'Contato' },
]

export const pilares = [
  { icone: 'scale', titulo: 'Ética', texto: 'Atuação em estrita observância ao Código de Ética e Disciplina da OAB.' },
  { icone: 'shield', titulo: 'Transparência', texto: 'Informação clara sobre cada etapa, prazos e possibilidades do caso.' },
  { icone: 'user', titulo: 'Dedicação', texto: 'Atendimento próximo e estudo aprofundado de cada demanda.' },
]

export const areas = [
  { titulo: 'Direito Tributário', texto: 'Planejamento tributário, defesas em autos de infração, recuperação de tributos e contencioso administrativo e judicial.' },
  { titulo: 'Direito Trabalhista', texto: 'Assessoria a empregados e empregadores, reclamações trabalhistas, defesas e acordos.' },
  { titulo: 'Mediação e Negociação', texto: 'Condução de negociações e mediações para a solução consensual de conflitos, com segurança jurídica.' },
  { titulo: 'Falência e Recuperação Judicial', texto: 'Pedidos de recuperação judicial e autofalência, habilitação e impugnação de créditos e representação de credores em assembleias.' },
  { titulo: 'Sucessão e Planejamento Sucessório', texto: 'Inventários, partilhas, testamentos, doações e estruturação patrimonial e de holdings familiares.' },
  { titulo: 'Direito Eleitoral', texto: 'Assessoria a candidatos e partidos, registro de candidaturas, prestação de contas e atuação perante a Justiça Eleitoral.' },
]

export const equipe = [
  { nome: 'Naiara Guimarães Campos Lirio', iniciais: 'NL', cargo: 'Advogada', oab: 'OAB/ES 16.941', bio: 'Sócia da Campos Lirio & Souza Advogados Associados.', cartao: '/cartoes/naiara/', avatar: '' },
  { nome: 'Arthur Moura de Souza', iniciais: 'AS', cargo: 'Advogado', oab: 'OAB/ES 20.168', bio: 'Sócio da Campos Lirio & Souza Advogados Associados.', cartao: '/cartoes/arthur/', avatar: 'accent' },
]

export const etapas = [
  { titulo: 'Diagnóstico', texto: 'Escuta atenta, análise de documentos e compreensão completa da situação jurídica e do contexto do cliente.' },
  { titulo: 'Estratégia', texto: 'Apresentação dos caminhos possíveis, com seus riscos, custos e prazos, para uma decisão bem informada.' },
  { titulo: 'Execução', texto: 'Condução técnica do caso, judicial ou extrajudicial, com rigor na elaboração de cada peça e no cumprimento dos prazos.' },
  { titulo: 'Acompanhamento', texto: 'Comunicação constante sobre o andamento, com relatórios claros e atendimento próximo até a conclusão.' },
]
