// All the texts of the site. Both languages must have the same shape (TypeScript checks it).
export type Lang = 'en' | 'pt'
export type ChatLine = { from: 'customer' | 'bot'; text: string; options?: string[] }
export type ProjectId = 'whatsapp-ai' | 'whatsapp-menu' | 'leads' | 'trend-radar'

type Project = { id: ProjectId; name: string; problem: string; does: string; tools: string[]; repo: string; media: string }

type Content = {
  nav: { work: string; process: string; about: string; contact: string; skip: string }
  theme: { toDark: string; toLight: string }
  langLabel: string
  hero: { role: string; line: string; linkedin: string; github: string; photoAlt: string }
  flow: {
    title: string
    pause: string
    play: string
    message: { label: string; text: string }
    ai: { label: string; rows: [string, string][] }
    code: { label: string; rows: [string, string][]; total: [string, string] }
    person: { label: string; text: string; accept: string; decline: string; accepted: string }
  }
  work: {
    title: string
    intro: string
    problem: string
    does: string
    code: string
    pause: string
    play: string
    skills: { name: string; line: string; projects: Project[] }[]
  }
  enter: { command: string; count: string }
  chatHeader: string
  chats: Record<'whatsapp-ai' | 'whatsapp-menu', ChatLine[]>
  process: { title: string; steps: { name: string; text: string; file: string; lines: [string, string][] }[] }
  about: { title: string; text: string[]; stackTitle: string; stack: [string, string][] }
  contact: {
    title: string
    line: string
    linkedin: string
    formTitle: string
    name: string
    email: string
    message: string
    send: string
    sending: string
    errors: { name: string; email: string; message: string }
    failed: string
    failedLink: string
    thanksTitle: string
    thanksText: string
    close: string
  }
}

const repo = (name: string) => `https://github.com/DavidMessmore/${name}`

const en: Content = {
  enter: { command: 'cd ./what-i-do', count: '4 projects' },
  nav: { work: 'What I do', process: 'How I work', about: 'About', contact: 'Contact', skip: 'Skip to content' },
  theme: { toDark: 'Switch to dark mode', toLight: 'Switch to light mode' },
  langLabel: 'Language',
  hero: {
    role: 'AI Automation Engineer',
    line: 'I build automations and AI agents that take repetitive work off people’s hands.',
    linkedin: 'Message me on LinkedIn',
    github: 'See my GitHub',
    photoAlt: 'David Messmore',
  },
  flow: {
    title: 'WhatsApp order, start to finish',
    pause: 'Pause animation',
    play: 'Play animation',
    message: { label: 'Customer writes', text: 'can I get 6 cheese breads and 2 baguettes, picking up tomorrow at 8' },
    ai: { label: 'AI understands', rows: [['cheese bread', '6'], ['baguette', '2'], ['pickup', 'tomorrow, 8:00']] },
    code: { label: 'Code calculates', rows: [['6 × 4.50', '27.00'], ['2 × 9.50', '19.00']], total: ['total', 'R$ 46.00'] },
    person: { label: 'A person decides', text: 'New order from Bia', accept: 'Accept', decline: 'Decline', accepted: 'Accepted' },
  },
  work: {
    title: 'What I do',
    intro: 'Pick a project to see it working.',
    problem: 'The problem',
    does: 'What it does',
    code: 'View the code',
    pause: 'Pause',
    play: 'Play',
    skills: [
      {
        name: 'AI agents',
        line: 'The AI understands people. The code does the math.',
        projects: [
          {
            id: 'whatsapp-ai',
            name: 'WhatsApp AI assistant',
            problem: 'A menu bot doesn’t understand people who write the way they talk, and an AI on its own can invent a price.',
            does: 'The AI turns the message into data, the code calculates the price and a person accepts or declines.',
            tools: ['n8n', 'Ollama or any OpenAI-compatible API', 'PostgreSQL', 'WhatsApp Cloud API', 'Docker'],
            repo: repo('whatsapp-ai-assistant-n8n'),
            media: 'Conversation from the project’s simulator, shortened and translated from Portuguese. The bakery and the customer are fictional.',
          },
        ],
      },
      {
        name: 'Process automation',
        line: 'When clear rules solve it, there is no need for AI.',
        projects: [
          {
            id: 'whatsapp-menu',
            name: 'WhatsApp customer service bot',
            problem: 'Orders, table bookings and appointments arrive by message, and someone has to stop and answer every one of them.',
            does: 'Takes the order or booking with buttons and fixed rules, no AI, and the team makes the final confirmation.',
            tools: ['n8n', 'PostgreSQL', 'WhatsApp Cloud API', 'Google Sheets', 'Docker'],
            repo: repo('atendimento-whatsapp-n8n'),
            media: 'Button flow from the simulator, shortened and translated from Portuguese. Fictional business.',
          },
          {
            id: 'leads',
            name: 'Lead capture with email confirmation',
            problem: 'Contact forms fill up with typos, fake addresses and spam, and the owner only finds out when the reply bounces.',
            does: 'Confirms the person’s email before counting the lead, handles duplicates and notifies the owner.',
            tools: ['n8n', 'Google Sheets', 'Gmail'],
            repo: repo('n8n-lead-capture'),
            media: 'From the form to the confirmed row in the sheet. Recorded with test data.',
          },
        ],
      },
      {
        name: 'Apps built with AI',
        line: 'I write the specification, and build in phases with a coding agent.',
        projects: [
          {
            id: 'trend-radar',
            name: 'Trend Radar',
            problem: 'It’s hard to tell what is really taking off in a YouTube niche, because a big channel gets views on anything.',
            does: 'A desktop app that finds videos far above their own channel’s normal and turns them into themes and ideas with AI.',
            tools: ['Electron', 'React', 'FastAPI', 'n8n', 'PostgreSQL', 'Gemini, Claude or Ollama', 'Docker'],
            repo: repo('trend-radar'),
            media: 'Demo with the “cooking” niche and public YouTube data. The app’s interface is in Portuguese.',
          },
        ],
      },
    ],
  },
  chatHeader: 'Padaria Pão Dourado',
  chats: {
    'whatsapp-ai': [
      { from: 'customer', text: 'can I get 6 cheese breads and 2 baguettes, picking up tomorrow at 8' },
      { from: 'bot', text: '*Check your order*\n6x Cheese bread: R$ 27.00\n2x Baguette: R$ 19.00\n\n*Total: R$ 46.00*' },
      { from: 'customer', text: 'actually, make it 5 cheese breads' },
      { from: 'bot', text: 'Now it’s 5x Cheese bread.\n\n*Total: R$ 41.50*\nPickup: tomorrow, at 08:00', options: ['Send order', 'Change', 'Cancel'] },
    ],
    'whatsapp-menu': [
      { from: 'bot', text: '*Chicken coxinha*\nR$ 7.50 each\nContains gluten and milk\n\n*How many would you like?*', options: ['1', '2', '3'] },
      { from: 'customer', text: '3' },
      { from: 'bot', text: '*Your cart*\n3x Chicken coxinha: R$ 22.50\n\nSubtotal: R$ 22.50', options: ['Keep shopping', 'Checkout', 'Clear'] },
    ],
  },
  process: {
    title: 'How I work',
    steps: [
      { name: 'Understand the process', text: 'I look at how the work is done today and where time gets lost, before opening any tool.', file: 'process.md', lines: [['//', 'how it works today'], ['1.', 'read the message'], ['2.', 'look up the price'], ['3.', 'copy it to the sheet'], ['=>', 'what can run by itself?']] },
      { name: 'Build and test', text: 'I build it in small parts and test the bad days too: duplicated data, services down, unexpected messages.', file: 'tests.log', lines: [['$', 'run tests'], ['✓', 'repeated order'], ['✓', 'AI offline'], ['✓', 'database down'], ['✓', 'message out of the script']] },
      { name: 'Deliver with documentation', text: 'You get the workflow running and a clear guide, so you don’t depend on me to understand it.', file: 'delivery/', lines: [['├─', 'workflows/'], ['├─', 'docs/how-it-works.md'], ['├─', 'docs/customize.md'], ['├─', '.env.example'], ['└─', 'README.md']] },
    ],
  },
  about: {
    title: 'About me',
    stackTitle: 'What I use',
    text: [
      'I’m David Messmore. I build automations and AI agents with n8n, and I like solutions that are simple to use and easy to explain.',
      'I came to automation through web development, mostly front end with React and Tailwind. I’ve also worked a lot with data, from cleaning it in Python to SQL and dashboards.',
      'I hold a bachelor’s degree in Science and Technology from UFBA, the Federal University of Bahia, where I now study Computer Science. That’s where my base in algorithms and data structures comes from, and it’s what helps me decide when a problem needs AI and when a simple rule is enough.',
    ],
    stack: [['Automation', 'n8n, AI agents, APIs'], ['Front end', 'React, JavaScript, Tailwind'], ['Data', 'Python, SQL, Power BI'], ['Foundations', 'Algorithms, data structures']],
  },
  contact: {
    title: 'Have a repetitive task to get rid of?',
    line: 'The fastest way to reach me is LinkedIn.',
    linkedin: 'Message me on LinkedIn',
    formTitle: 'Or write to me here',
    name: 'Name',
    email: 'Email',
    message: 'Message',
    send: 'Send message',
    sending: 'Sending…',
    errors: { name: 'Tell me your name.', email: 'Enter a valid email, like name@example.com.', message: 'Write your message.' },
    failed: 'Your message wasn’t sent, but your text is still here. Try again, or',
    failedLink: 'message me on LinkedIn',
    thanksTitle: 'Message sent',
    thanksText: 'Thank you for writing. I’ll reply to the email you gave me.',
    close: 'Close',
  },
}

const pt: Content = {
  enter: { command: 'cd ./o-que-eu-faço', count: '4 projetos' },
  nav: { work: 'O que eu faço', process: 'Como trabalho', about: 'Sobre', contact: 'Contato', skip: 'Ir para o conteúdo' },
  theme: { toDark: 'Mudar para o modo escuro', toLight: 'Mudar para o modo claro' },
  langLabel: 'Idioma',
  hero: {
    role: 'Especialista em Automação e Agentes de IA',
    line: 'Crio automações e agentes de IA que tiram o trabalho repetitivo das suas mãos.',
    linkedin: 'Me chama no LinkedIn',
    github: 'Ver meu GitHub',
    photoAlt: 'David Messmore',
  },
  flow: {
    title: 'Pedido no WhatsApp, do início ao fim',
    pause: 'Pausar animação',
    play: 'Continuar animação',
    message: { label: 'O cliente escreve', text: 'me vê 6 pães de queijo e 2 baguetes, vou buscar amanhã às 8' },
    ai: { label: 'A IA entende', rows: [['pão de queijo', '6'], ['baguete', '2'], ['retirada', 'amanhã, 8:00']] },
    code: { label: 'O código calcula', rows: [['6 × 4,50', '27,00'], ['2 × 9,50', '19,00']], total: ['total', 'R$ 46,00'] },
    person: { label: 'Uma pessoa decide', text: 'Pedido novo da Bia', accept: 'Aceitar', decline: 'Recusar', accepted: 'Aceito' },
  },
  work: {
    title: 'O que eu faço',
    intro: 'Escolha um projeto para ver funcionando.',
    problem: 'O problema',
    does: 'O que faz',
    code: 'Ver o código',
    pause: 'Pausar',
    play: 'Continuar',
    skills: [
      {
        name: 'Agentes de IA',
        line: 'A IA entende a pessoa. Quem faz a conta é o código.',
        projects: [
          {
            id: 'whatsapp-ai',
            name: 'Assistente de WhatsApp com IA',
            problem: 'Um bot só de menu não entende quem escreve do jeito que fala, e uma IA solta pode inventar um preço.',
            does: 'A IA transforma a mensagem em dados, o código calcula o preço e uma pessoa aceita ou recusa.',
            tools: ['n8n', 'Ollama ou API compatível com OpenAI', 'PostgreSQL', 'WhatsApp Cloud API', 'Docker'],
            repo: repo('whatsapp-ai-assistant-n8n'),
            media: 'Conversa feita no simulador do projeto, resumida. A padaria e a cliente são fictícias.',
          },
        ],
      },
      {
        name: 'Automação de processos',
        line: 'Quando uma regra clara resolve, não precisa de IA.',
        projects: [
          {
            id: 'whatsapp-menu',
            name: 'Atendimento automático no WhatsApp',
            problem: 'Pedido, reserva e agendamento chegam por mensagem, e alguém precisa parar o que está fazendo para responder um por um.',
            does: 'Anota o pedido ou a reserva com botões e regras fixas, sem IA, e a equipe dá a confirmação final.',
            tools: ['n8n', 'PostgreSQL', 'WhatsApp Cloud API', 'Google Sheets', 'Docker'],
            repo: repo('atendimento-whatsapp-n8n'),
            media: 'Atendimento por botões no simulador, resumido. Negócio fictício.',
          },
          {
            id: 'leads',
            name: 'Captação de leads com confirmação de e-mail',
            problem: 'Formulário de contato enche de e-mail errado, endereço falso e spam, e o dono só descobre quando a resposta volta.',
            does: 'Confirma o e-mail da pessoa antes de contar o lead, trata os repetidos e avisa o dono.',
            tools: ['n8n', 'Google Sheets', 'Gmail'],
            repo: repo('n8n-lead-capture'),
            media: 'Do formulário até a linha confirmada na planilha. Gravado com dados de teste.',
          },
        ],
      },
      {
        name: 'Apps criados com IA',
        line: 'Eu escrevo a especificação e construo em fases, com um agente de programação.',
        projects: [
          {
            id: 'trend-radar',
            name: 'Trend Radar',
            problem: 'É difícil saber o que está mesmo bombando num nicho do YouTube, porque canal grande tem view em qualquer coisa.',
            does: 'Um app para computador que acha os vídeos muito acima do normal do próprio canal e transforma isso em temas e ideias com IA.',
            tools: ['Electron', 'React', 'FastAPI', 'n8n', 'PostgreSQL', 'Gemini, Claude ou Ollama', 'Docker'],
            repo: repo('trend-radar'),
            media: 'Demonstração com o nicho “culinária” e dados públicos do YouTube.',
          },
        ],
      },
    ],
  },
  chatHeader: 'Padaria Pão Dourado',
  chats: {
    'whatsapp-ai': [
      { from: 'customer', text: 'me vê 6 pães de queijo e 2 baguetes, vou buscar amanhã às 8' },
      { from: 'bot', text: '*Confira o seu pedido*\n6x Pão de queijo: R$ 27,00\n2x Baguete: R$ 19,00\n\n*Total: R$ 46,00*' },
      { from: 'customer', text: 'na verdade são 5 pães de queijo' },
      { from: 'bot', text: 'Agora são 5x Pão de queijo.\n\n*Total: R$ 41,50*\nRetirada: amanhã, às 08:00', options: ['Enviar pedido', 'Alterar', 'Cancelar'] },
    ],
    'whatsapp-menu': [
      { from: 'bot', text: '*Coxinha de frango*\nR$ 7,50 / un\nContém glúten e leite\n\n*Quantos você quer?*', options: ['1', '2', '3'] },
      { from: 'customer', text: '3' },
      { from: 'bot', text: '*Seu carrinho*\n3x Coxinha de frango: R$ 22,50\n\nSubtotal: R$ 22,50', options: ['Continuar comprando', 'Finalizar', 'Limpar'] },
    ],
  },
  process: {
    title: 'Como trabalho',
    steps: [
      { name: 'Entender o processo', text: 'Vejo como o trabalho é feito hoje e onde se perde tempo, antes de abrir qualquer ferramenta.', file: 'processo.md', lines: [['//', 'como funciona hoje'], ['1.', 'ler a mensagem'], ['2.', 'procurar o preço'], ['3.', 'copiar para a planilha'], ['=>', 'o que pode rodar sozinho?']] },
      { name: 'Construir e testar', text: 'Monto em partes pequenas e testo também quando dá errado: dado repetido, serviço fora do ar, mensagem inesperada.', file: 'testes.log', lines: [['$', 'rodar testes'], ['✓', 'pedido repetido'], ['✓', 'IA fora do ar'], ['✓', 'banco fora do ar'], ['✓', 'mensagem fora do roteiro']] },
      { name: 'Entregar com documentação', text: 'Você recebe a automação rodando e um guia claro, sem depender de mim para entender como funciona.', file: 'entrega/', lines: [['├─', 'workflows/'], ['├─', 'docs/como-funciona.md'], ['├─', 'docs/personalizar.md'], ['├─', '.env.example'], ['└─', 'README.md']] },
    ],
  },
  about: {
    title: 'Sobre mim',
    stackTitle: 'O que eu uso',
    text: [
      'Sou o David Messmore. Crio automações e agentes de IA com n8n, e gosto de solução simples de usar e fácil de explicar.',
      'Cheguei na automação pelo desenvolvimento web, principalmente front end com React e Tailwind. Também já mexi bastante com dados, da limpeza em Python até SQL e dashboards.',
      'Sou formado em Ciência e Tecnologia pela UFBA, onde hoje curso Ciência da Computação. Vem daí minha base em algoritmos e estruturas de dados, que me ajuda a saber quando um problema pede IA e quando uma regra simples resolve.',
    ],
    stack: [['Automação', 'n8n, agentes de IA, APIs'], ['Front end', 'React, JavaScript, Tailwind'], ['Dados', 'Python, SQL, Power BI'], ['Fundamentos', 'Algoritmos, estruturas de dados']],
  },
  contact: {
    title: 'Tem uma tarefa repetitiva para eliminar?',
    line: 'O jeito mais rápido de falar comigo é pelo LinkedIn.',
    linkedin: 'Me chama no LinkedIn',
    formTitle: 'Ou escreva por aqui',
    name: 'Nome',
    email: 'E-mail',
    message: 'Mensagem',
    send: 'Enviar mensagem',
    sending: 'Enviando…',
    errors: { name: 'Me diga seu nome.', email: 'Digite um e-mail válido, como nome@exemplo.com.', message: 'Escreva sua mensagem.' },
    failed: 'Sua mensagem não foi enviada, mas o texto continua aqui. Tente de novo ou',
    failedLink: 'me chame no LinkedIn',
    thanksTitle: 'Mensagem enviada',
    thanksText: 'Obrigado pelo contato! Vou responder no e-mail que você informou.',
    close: 'Fechar',
  },
}

export const content: Record<Lang, Content> = { en, pt }
export type { Content, Project }
