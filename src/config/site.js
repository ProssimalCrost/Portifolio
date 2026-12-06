/**
 * Conteúdo editável do site.
 * Para trocar o nome da marca, telefone, links ou textos, mexa só aqui.
 */

export const site = {
  brand: {
    name: 'Theylon Augusto', // troque pelo nome da marca quando definir
    descriptor: 'Engenharia de Software',
  },
  contact: {
    phone: '5531935005003',
    phoneLabel: '(31) 9 3500-5003',
    email: 'theylon.silva@hotmail.com',
    city: 'Timóteo, MG',
  },
  social: {
    linkedin: 'https://www.linkedin.com/in/theylon-siqueira-44a327257',
    github: 'https://github.com/ProssimalCrost',
  },
}

export const navLinks = [
  { id: 'stack', label: 'Stack' },
  { id: 'servicos', label: 'Serviços' },
  { id: 'projetos', label: 'Projetos' },
  { id: 'processo', label: 'Como trabalho' },
  { id: 'contato', label: 'Contato' },
]

export const heroProof = [
  'Proposta com escopo, prazo e valor definidos antes de começar',
  'Entregas por etapa, com acompanhamento em cada uma',
  'Código limpo, versionado e documentado',
]

/* ---------- Serviços ---------- */
export const services = [
  {
    id: 'sistemas',
    title: 'Sistemas web sob medida',
    text: 'Painéis, sistemas de gestão e portais que substituem planilhas e processos manuais.',
    tags: ['React', 'Next.js', 'Node.js', 'PostgreSQL'],
  },
  {
    id: 'sites',
    title: 'Sites e landing pages',
    text: 'Páginas rápidas e responsivas, prontas para campanhas de anúncios e para buscadores.',
    tags: ['Next.js', 'React', 'Tailwind'],
  },
  {
    id: 'apis',
    title: 'APIs e integrações',
    text: 'Back-ends REST e em tempo real que ligam o seu sistema às outras ferramentas da empresa.',
    tags: ['Node.js', 'WebSocket', 'REST'],
  },
  {
    id: 'automacao',
    title: 'Automação de processos',
    text: 'Scripts e rotinas que eliminam tarefas repetitivas e reduzem erros de digitação e conferência.',
    tags: ['Python', 'Node.js', 'Bash'],
  },
  {
    id: 'evolucao',
    title: 'Manutenção e evolução',
    text: 'Correções, refatoração e novas funcionalidades em sistemas que a sua empresa já usa.',
    tags: ['Clean Code', 'Git', 'Testes'],
  },
  {
    id: 'infra',
    title: 'Infraestrutura e suporte de TI',
    text: 'Redes LAN, cabeamento estruturado, computadores e servidores configurados para não parar.',
    tags: ['Redes', 'Hardware', 'Linux'],
  },
]

/* ---------- Stack ---------- */
// `icon`: chave em src/components/ui/ToolIcon.jsx (marca ou glifo genérico)
export const skillGroups = [
  {
    id: 'front',
    title: 'Front-end',
    hint: 'Interfaces rápidas, responsivas e acessíveis.',
    span: 7,
    depth: 34,
    tools: [
      { name: 'React', icon: 'react' },
      { name: 'Next.js', icon: 'nextjs' },
      { name: 'TypeScript', icon: 'typescript' },
      { name: 'JavaScript', icon: 'javascript' },
      { name: 'HTML5', icon: 'html5' },
      { name: 'CSS3', icon: 'css' },
      { name: 'Tailwind CSS', icon: 'tailwind' },
      { name: 'Material UI', icon: 'mui' },
      { name: 'Styled Components', icon: 'styledcomponents' },
      { name: 'Bootstrap', icon: 'bootstrap' },
      { name: 'Vite', icon: 'vite' },
    ],
  },
  {
    id: 'back',
    title: 'Back-end e APIs',
    hint: 'Regras de negócio, integrações e tempo real.',
    span: 5,
    depth: 68,
    tools: [
      { name: 'Node.js', icon: 'nodejs' },
      { name: 'Express', icon: 'express' },
      { name: 'Python', icon: 'python' },
      { name: 'PHP', icon: 'php' },
      { name: 'Laravel', icon: 'laravel' },
      { name: '.NET (C#)', icon: 'dotnet' },
      { name: 'API REST', icon: 'api' },
      { name: 'WebSocket', icon: 'socketio' },
      { name: 'GraphQL', icon: 'graphql' },
    ],
  },
  {
    id: 'dados',
    title: 'Banco de dados',
    hint: 'Modelagem, consultas e persistência confiável.',
    span: 4,
    depth: 18,
    tools: [
      { name: 'PostgreSQL', icon: 'postgresql' },
      { name: 'MongoDB', icon: 'mongodb' },
      { name: 'SQLite', icon: 'sqlite' },
      { name: 'Prisma', icon: 'prisma' },
      { name: 'Drizzle ORM', icon: 'drizzle' },
      { name: 'Firebase', icon: 'firebase' },
    ],
  },
  {
    id: 'devops',
    title: 'DevOps e nuvem',
    hint: 'Versionamento, deploy e ambientes reproduzíveis.',
    span: 4,
    depth: 52,
    tools: [
      { name: 'Docker', icon: 'docker' },
      { name: 'Git', icon: 'git' },
      { name: 'GitHub', icon: 'github' },
      { name: 'CI/CD', icon: 'githubactions' },
      { name: 'Netlify', icon: 'netlify' },
      { name: 'Linux', icon: 'linux' },
      { name: 'Bash', icon: 'gnubash' },
      { name: 'AWS', icon: 'cloud' },
      { name: 'Azure', icon: 'cloud' },
    ],
  },
  {
    id: 'qualidade',
    title: 'Qualidade e processo',
    hint: 'Testes, entregas em etapas e comunicação clara.',
    span: 4,
    depth: 30,
    tools: [
      { name: 'Jest', icon: 'jest' },
      { name: 'Cypress', icon: 'cypress' },
      { name: 'Postman', icon: 'postman' },
      { name: 'Figma', icon: 'figma' },
      { name: 'Jira', icon: 'jira' },
      { name: 'Notion', icon: 'notion' },
      { name: 'Scrum e Kanban', icon: 'agile' },
      { name: 'Clean Code', icon: 'clean' },
      { name: 'Design Patterns', icon: 'patterns' },
    ],
  },
]

export const infraGroup = {
  title: 'Infraestrutura e suporte de TI',
  hint: 'Rede, hardware e suporte para o ambiente da empresa não parar.',
  tools: [
    { name: 'Redes LAN', icon: 'router' },
    { name: 'Cabeamento estruturado', icon: 'cable' },
    { name: 'Roteadores e switches', icon: 'dns' },
    { name: 'Manutenção de hardware e software', icon: 'build' },
  ],
  result:
    'Como coordenador de TI, a configuração da rede (LAN, cabeamento, roteadores e switches) aumentou a estabilidade em 35% e reduziu as quedas em 50%.',
}

/* ---------- Projetos ---------- */
export const projects = [
  {
    id: 'agroorder',
    kind: 'Sistema de gestão',
    title: 'AgroOrder',
    text: 'Novo sistema desenvolvido para substituir o antigo, que funcionava em DOS, com Python e PostgreSQL.',
    stack: ['Python', 'PostgreSQL'],
    hue: [95, 160],
  },
  {
    id: 'atendimento-express',
    kind: 'Sistema web',
    title: 'AtendimentoExpress',
    text: 'Sistema web para gerenciamento de atendimentos reais, com comunicação em tempo real via WebSocket.',
    stack: ['Next.js', 'TypeScript', 'PostgreSQL', 'WebSocket'],
    hue: [265, 300],
  },
  {
    id: 'pizzaria',
    kind: 'Sistema de gestão',
    title: 'Sistema de Pizzaria',
    text: 'Aplicação full stack de gestão para pizzaria, com back-end em Node.js e banco PostgreSQL.',
    stack: ['Next.js', 'Node.js', 'Prisma', 'PostgreSQL'],
    hue: [18, 330],
  },
  {
    id: 'getapet',
    kind: 'Sistema web',
    title: 'GetaPet',
    text: 'Sistema de adoção de animais, full stack, com comunicação em tempo real via WebSocket.',
    stack: ['Next.js', 'Prisma', 'PostgreSQL', 'WebSocket'],
    hue: [172, 215],
  },
  {
    id: 'asseit-site',
    kind: 'Site institucional',
    title: 'Site institucional ASSEIT',
    text: 'Site institucional desenvolvido para a empresa contratante, em Next.js com Tailwind CSS.',
    stack: ['Next.js', 'Tailwind CSS'],
    hue: [205, 255],
    href: 'https://asseit.com.br',
    hrefLabel: 'asseit.com.br',
  },
  {
    id: 'piscinas',
    kind: 'Aplicativo',
    title: 'App de controle de piscinas',
    text: 'Aplicativo para controle de piscinas.',
    stack: [],
    hue: [190, 225],
  },
  {
    id: 'maquinas',
    kind: 'Aplicativo',
    title: 'App de aluguel de máquinas',
    text: 'Aplicativo para controle de aluguel de máquinas para construção civil.',
    stack: [],
    hue: [35, 12],
  },
  {
    id: 'myfinances',
    kind: 'App front-end',
    title: 'MyFinancesSystem',
    text: 'Front-end de um sistema de controle de finanças, em React com TypeScript.',
    stack: ['React', 'TypeScript', 'Vite', 'Styled Components'],
    hue: [150, 190],
  },
  {
    id: 'acai',
    kind: 'Landing page',
    title: 'Página de divulgação de açaí',
    text: 'Página de divulgação de açaí, em React com TypeScript e Vite.',
    stack: ['React', 'TypeScript', 'Vite'],
    hue: [285, 325],
  },
]

/* ---------- Processo ---------- */
export const steps = [
  {
    title: 'Conversa e diagnóstico',
    text: 'Você explica o problema. Eu levanto requisitos, entendo o fluxo da sua empresa e aponto o que vale construir primeiro.',
  },
  {
    title: 'Proposta fechada',
    text: 'Escopo, prazo e valor por escrito, antes de qualquer linha de código. Sem surpresas no meio do caminho.',
  },
  {
    title: 'Desenvolvimento por etapas',
    text: 'Entregas curtas e testáveis, em ciclos de Scrum ou Kanban. Você vê o sistema funcionando e ajusta a direção.',
  },
  {
    title: 'Publicação e suporte',
    text: 'Deploy, documentação e treinamento. Depois da entrega, continuo disponível para correções e evoluções.',
  },
]
