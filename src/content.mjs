// Content of the hub pages. Text in two languages has the form { en: "...", pt: "..." }.

export const siteUrl = "https://iamfabri.com";

export const externalMenu = [
  { title: { en: "Portfolio", pt: "Portfólio" }, url: { en: "https://iamfabri.com/portfolio/", pt: "https://iamfabri.com/portfolio/pt-br/" } },
  { title: { en: "English", pt: "Inglês" }, url: "https://iamfabri.com/english/" },
  { title: { en: "Portuguese", pt: "Português" }, url: "https://iamfabri.com/portugues/" },
];

export const featuredGame = {
  title: "Farol VII",
  subtitle: "While We Are Remembered",
  url: "https://iamfabri.com/farol7/",
  image: "assets/farol-vii.jpg",
  imageAlt: {
    en: "Lira, in a hooded blue cloak, holds a lit lantern under a night sky",
    pt: "Lira, de capa azul com capuz, segura um lampião aceso sob o céu noturno",
  },
  text: {
    en: "A story about remembering, and being remembered. Follow Lira in the 2D narrative game I'm making in Godot.",
    pt: "Uma história sobre lembrar, e ser lembrado. Acompanhe Lira no jogo narrativo 2D que estou criando na Godot.",
  },
  tag: { en: "In development", pt: "Em desenvolvimento" },
};

export const games = [
  {
    title: "O ET de Varginha",
    url: "https://iamfabri.com/et-varginha-game-2d/",
    image: "assets/game-et-varginha.jpg",
    tag: { en: "Mystery", pt: "Mistério" },
    text: {
      en: "January 1996. You are a radio intern with one night to investigate strange events in a Brazilian town.",
      pt: "Janeiro de 1996. Você é estagiária de uma rádio e tem uma noite para investigar acontecimentos estranhos.",
    },
  },
  {
    title: "Exchange Program Game",
    url: "https://iamfabri.com/exchange-program-game/",
    image: "assets/game-exchange.jpg",
    tag: { en: "Classroom, English", pt: "Sala de aula, inglês" },
    text: {
      en: "Travel through airports and cities, talk to people in English and collect new words in your backpack.",
      pt: "Passe por aeroportos e cidades, converse em inglês e guarde palavras novas na mochila.",
    },
  },
  {
    title: "The Vault Riddle",
    url: "https://iamfabri.com/vault-riddle/",
    image: "assets/game-vault-riddle.jpg",
    tag: { en: "Classroom, math", pt: "Sala de aula, matemática" },
    text: {
      en: "Solve riddles to find the vault code, then watch each solution unfold in a 2D platform game.",
      pt: "Resolva enigmas para achar o código do cofre e veja cada solução passo a passo em um jogo de plataforma.",
    },
  },
  {
    title: "Escolha e Crie",
    url: { en: "https://iamfabri.com/escolha-e-crie/en/", pt: "https://iamfabri.com/escolha-e-crie/" },
    image: "assets/game-escolha-e-crie.jpg",
    tag: { en: "Classroom, writing", pt: "Sala de aula, escrita" },
    text: {
      en: "Choose who, where and what happens to create a story, then play it as a short 2D game.",
      pt: "Escolha quem, onde e o que acontece para criar uma história e depois jogue essa história.",
    },
  },
];

export const projects = [
  {
    title: "Monitor Test",
    url: { en: "https://iamfabri.com/monitor-test/", pt: "https://iamfabri.com/monitor-test/pt-br/" },
    image: "assets/project-monitor-test.jpg",
    tag: { en: "Web tool", pt: "Ferramenta web" },
    text: {
      en: "Six screen tests that run in the browser: dead pixels, ghosting, gradients, black and white levels, geometry and text sharpness.",
      pt: "Seis testes de tela que rodam no navegador: pixel morto, ghosting, degradês, preto e branco, geometria e nitidez de texto.",
    },
  },
  {
    title: { en: "BBQ Calculator", pt: "Calculadora de Churrasco" },
    url: { en: "https://iamfabri.com/calculadora-de-churrasco/en/", pt: "https://iamfabri.com/calculadora-de-churrasco/" },
    image: "assets/project-calculadora.jpg",
    tag: { en: "Web tool", pt: "Ferramenta web" },
    text: {
      en: "Say who is coming and how long it lasts, and get the shopping list: meat, drinks, charcoal and ice.",
      pt: "Diga quem vai e quanto tempo dura, e receba a lista de compras: carne, bebida, carvão e gelo.",
    },
  },
  {
    title: "Lighthouse Statusline",
    url: "https://github.com/iamfabri/lighthouse-statusline",
    image: "assets/project-lighthouse.jpg",
    tag: { en: "Developer tool", pt: "Ferramenta para devs" },
    text: {
      en: "A status line for Claude Code that shows context and usage limits before you reach them.",
      pt: "Uma barra de status para o Claude Code que mostra o contexto e os limites de uso antes de você chegar neles.",
    },
  },
  {
    title: "Jogo CDU",
    url: "https://github.com/iamfabri/jogo-cdu",
    image: "assets/project-cdu.jpg",
    tag: { en: "Python, education", pt: "Python, educação" },
    text: {
      en: "A terminal game in Portuguese that helps third graders practice hundreds, tens and ones.",
      pt: "Um jogo de terminal para o 3º ano praticar centenas, dezenas e unidades.",
    },
  },
];

export const collaborations = [
  {
    title: "Claudia Cordeiro Oficial",
    url: "https://iamfabri.com/claudia-cordeiro/",
    image: "assets/project-claudia.jpg",
    tag: { en: "Website, in Portuguese", pt: "Site" },
    text: {
      en: "The landing page of Claudia Cordeiro's YouTube channel.",
      pt: "A página do canal da Claudia Cordeiro no YouTube.",
    },
  },
];

export const channels = [
  {
    title: "Fabri",
    url: "https://youtube.com/@iamfabri",
    text: { en: "Reflections and life", pt: "Reflexões e vida" },
  },
  {
    title: "Teacher Fabri",
    url: "https://youtube.com/@teacher-fabri",
    text: { en: "Education", pt: "Educação" },
  },
  {
    title: "Fabri Shorts",
    url: "https://youtube.com/@shorts-fabri",
    text: { en: "Pocket version of the Fabri universe", pt: "Versão de bolso do universo Fabri" },
  },
  {
    title: "Init Fabri",
    url: "https://youtube.com/@initfabri",
    text: { en: "Gaming", pt: "Games" },
  },
  {
    title: "Eliterate",
    url: "https://youtube.com/@eliterate.stream",
    text: { en: "Poetry and literature", pt: "Poesia e literatura" },
  },
  {
    title: "Ineffable",
    url: "https://youtube.com/@ineffable.sounds",
    text: { en: "Lo-fi and chill", pt: "Lo-fi e chill" },
  },
  {
    title: "Fabri Sessions",
    url: "https://youtube.com/@fabri.sessions",
    text: { en: "Music", pt: "Música" },
  },
];

export const profiles = [
  { title: "GitHub", url: "https://github.com/iamfabri" },
  { title: "LinkedIn", url: "https://www.linkedin.com/in/iamfabri/" },
];

// The About page.
export const about = {
  intro: {
    en: "I'm from Varginha, in Minas Gerais, Brazil. I teach languages, make games and write software, and I like to put the three together: some of my games were born in my classroom.",
    pt: "Sou de Varginha, Minas Gerais. Ensino idiomas, crio jogos e desenvolvo software, e gosto de juntar os três: alguns dos meus jogos nasceram na minha sala de aula.",
  },
  path: [
    { when: "2010", en: "First computer courses: the basics, then PC building and repair.", pt: "Primeiros cursos de computador: o básico, depois montagem e manutenção." },
    { when: "2017", en: "Started studying Languages, working at a cinema on the side.", pt: "Comecei Letras, trabalhando em um cinema ao mesmo tempo." },
    { when: "2018", en: "First time abroad: volunteering in Lima, teaching English.", pt: "Primeira vez fora do país: voluntariado em Lima, ensinando inglês." },
    { when: "2019", en: "Worked as an English and Spanish teacher at a language school.", pt: "Professor de inglês e espanhol em uma escola de idiomas." },
    { when: "2020", en: "First cruise ship, entertaining guests.", pt: "Primeiro navio de cruzeiro, no entretenimento dos hóspedes." },
    { when: "2023", en: "Back to sea, now in Europe. Started Systems Analysis and Development.", pt: "De volta ao mar, agora na Europa. Comecei Análise e Desenvolvimento de Sistemas." },
    { when: { en: "Today", pt: "Hoje" }, en: "Teaching in Varginha and building games, with Farol VII ahead.", pt: "Dando aula em Varginha e criando jogos, com o Farol VII pela frente.", url: "https://iamfabri.com/farol7/" },
  ],
  languages: [
    { en: "Portuguese (native)", pt: "Português (nativo)" },
    { en: "English", pt: "Inglês" },
    { en: "Spanish", pt: "Espanhol" },
  ],
  countries: [
    { flag: "br", en: "Brazil", pt: "Brasil" },
    { flag: "pe", en: "Peru", pt: "Peru" },
    { flag: "uy", en: "Uruguay", pt: "Uruguai" },
    { flag: "ar", en: "Argentina", pt: "Argentina" },
    { flag: "ch", en: "Switzerland", pt: "Suíça" },
    { flag: "en", en: "England", pt: "Inglaterra" },
    { flag: "es", en: "Spain", pt: "Espanha" },
    { flag: "pt", en: "Portugal", pt: "Portugal" },
    { flag: "cl", en: "Chile", pt: "Chile" },
  ],
};

// Fixed interface text.
export const ui = {
  tabTitle: { en: "Fabri | Languages, Games & Code", pt: "Fabri | Idiomas, Jogos e Código" },
  // Short line for the share card (WhatsApp, Discord). Search engines read tabTitle and description.
  shareText: { en: "Language lessons, games and code.", pt: "Aulas de idiomas, jogos e código." },
  description: {
    en: "Language lessons, games, software projects and YouTube channels by Fabrício Figueiredo (Fabri), teacher and developer.",
    pt: "Aulas de idiomas, jogos, projetos de software e canais no YouTube de Fabrício Figueiredo (Fabri), professor e desenvolvedor.",
  },
  skip: { en: "Skip to content", pt: "Pular para o conteúdo" },
  menu: { en: "Main", pt: "Principal" },
  menuButton: { en: "Menu", pt: "Menu" },
  language: { en: "Language", pt: "Idioma" },
  home: { en: "Home", pt: "Início" },
  games: { en: "Games", pt: "Jogos" },
  projects: { en: "Projects", pt: "Projetos" },
  channels: { en: "Channels", pt: "Canais" },
  about: { en: "About", pt: "Sobre" },
  poetry: { en: "Latitudes", pt: "Latitudes" },
  tagline: {
    en: "I teach languages, make games and write software.",
    pt: "Ensino idiomas, crio jogos e desenvolvo software.",
  },
  lantern: { en: "Light up the name", pt: "Iluminar o nome" },
  lightTheme: { en: "Light theme", pt: "Tema claro" },
  seeGames: { en: "See the games", pt: "Ver os jogos" },
  seeChannels: { en: "See the channels", pt: "Ver os canais" },
  pause: { en: "Pause animation", pt: "Pausar animação" },
  play: { en: "Play animation", pt: "Retomar animação" },
  visitGame: { en: "Visit the Farol VII page", pt: "Conhecer o Farol VII" },
  software: { en: "Software", pt: "Software" },
  moreAbout: { en: "More about me", pt: "Mais sobre mim" },
  trajectory: { en: "The story so far", pt: "Até aqui" },
  speaks: { en: "Languages", pt: "Idiomas" },
  places: { en: "Countries I've been to", pt: "Países que já visitei" },
  counting: { en: "and counting", pt: "e contando" },
  backHome: { en: "Home", pt: "Início" },
  collaborations: { en: "Collaborations", pt: "Colaborações" },
  footerLinks: { en: "Contact and privacy", pt: "Contato e privacidade" },
  aboutText: {
    en: [
      "I'm Fabrício Figueiredo, also known as Fabri, or “Teacher Fabri” and “Fessor Fabrício” to my students: a language teacher, game maker and developer from Minas Gerais, Brazil.",
      "I have degrees in Languages and in Systems Analysis and Development. Some of my games are classroom activities, and Farol VII is my own story.",
    ],
    pt: [
      "Sou Fabrício Figueiredo, também chamado de Fabri, ou “Teacher Fabri” e “Fessor Fabrício” pelos alunos: professor de idiomas, criador de jogos e desenvolvedor de Minas Gerais.",
      "Sou formado em Letras e em Análise e Desenvolvimento de Sistemas. Alguns dos meus jogos são atividades para a sala de aula, e Farol VII é uma história minha.",
    ],
  },
  signature: { en: "[[ THE HOLY GHOST IS REAL ]]", pt: "[[ THE HOLY GHOST IS REAL ]]" },
  rights: { en: "All rights reserved", pt: "Todos os direitos reservados" },
  moved: { en: "This page has moved. Go to the channels", pt: "Esta página mudou. Ir para os canais" },
};

// Contact and privacy pages.
export const contactEmail = "contato.iamfabri@gmail.com";

export const contactPage = {
  title: { en: "Contact", pt: "Contato" },
  intro: {
    en: "This site is always being reviewed and updated.",
    pt: "Este site está em revisão constante e é sempre atualizado.",
  },
  heading: {
    en: "Found a bug or a mistake?",
    pt: "Achou um erro ou um bug?",
  },
  detail: {
    en: "Tell me, and I will fix it as soon as I can. Say which page it is on and what looks wrong.",
    pt: "Me avise, que corrijo o mais rápido possível. Diga em qual página está e o que parece errado.",
  },
  more: {
    en: "Questions and suggestions are welcome too.",
    pt: "Dúvidas e sugestões também são bem-vindas.",
  },
  copy: { en: "Copy", pt: "Copiar" },
  copied: { en: "Copied!", pt: "Copiado!" },
};

export const privacyPage = {
  title: { en: "Privacy", pt: "Privacidade" },
  updated: { en: "Last updated", pt: "Última atualização" },
  date: { iso: "2026-12-27", en: "27 December 2026", pt: "27/12/2026" },
  github: {
    title: { en: "GitHub privacy statement", pt: "Declaração de privacidade do GitHub" },
    url: {
      en: "https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement",
      pt: "https://docs.github.com/pt/site-policy/privacy-policies/github-general-privacy-statement",
    },
  },
  sections: [
    {
      heading: { en: "Who is responsible", pt: "Quem é o responsável" },
      text: { en: "The site is run by Fabrício Figueiredo (Fabri).", pt: "O site é mantido por Fabrício Figueiredo (Fabri)." },
    },
    {
      heading: { en: "What this site does", pt: "O que este site faz" },
      items: [
        {
          en: "It does not ask you to sign up, log in or give personal data. The only exception is the optional Farol VII waiting list, described below.",
          pt: "Não pede cadastro, login nem dados pessoais. A única exceção é a lista de espera de Farol VII, que é opcional e está explicada abaixo.",
        },
        { en: "It does not use cookies or advertising. To count visits, it uses Cloudflare Web Analytics, which receives technical data about the visit, such as the page, where the visitor came from, the country, the browser and the type of device.", pt: "Não usa cookies nem anúncios. Para contar as visitas, usa o Cloudflare Web Analytics, que recebe dados técnicos do acesso, como a página, de onde a pessoa veio, o país, o navegador e o tipo de aparelho." },
        { en: "This page also covers the games and the Lucro do Frete app published at iamfabri.com. What you do in them stays only in your browser (local storage) and is not sent. The visit counter is on them too.", pt: "Esta página vale também para os jogos e o app Lucro do Frete publicados em iamfabri.com. O que você faz neles fica só no seu navegador (armazenamento local) e não é enviado. O contador de visitas também está neles." },
        {
          en: "The theme and animation buttons save your choice only in your browser (local storage). It is not sent to anyone.",
          pt: "Os botões de tema e de animação salvam a sua escolha só no seu navegador (armazenamento local). Ela não é enviada a ninguém.",
        },
      ],
    },
    {
      heading: { en: "Farol VII waiting list", pt: "Lista de espera de Farol VII" },
      text: {
        en: `If you join the waiting list on the Farol VII page, the email address you type is sent to Google Forms, a Google service, and is used only to send you news about Farol VII. To leave the list or delete your address, write to ${contactEmail}. That page also saves your language choice in your browser.`,
        pt: `Se você entrar na lista de espera pela página de Farol VII, o e-mail digitado é enviado ao Google Forms, um serviço do Google, e é usado só para mandar novidades sobre Farol VII. Para sair da lista ou apagar o seu endereço, escreva para ${contactEmail}. Essa página também salva no seu navegador o idioma que você escolher.`,
      },
    },
    {
      heading: { en: "If you write to me", pt: "Quando você me escreve" },
      text: {
        en: "I use your address and your message only to reply. They go through Gmail, a Google service. To see or delete what you sent me, ask at the same address.",
        pt: "Uso o seu endereço e a mensagem só para responder. Eles passam pelo Gmail, que é um serviço do Google. Para ver ou apagar o que você me mandou, peça pelo mesmo endereço.",
      },
    },
    {
      heading: { en: "Hosting", pt: "Hospedagem" },
      text: {
        en: "The site is hosted on GitHub Pages, and GitHub records the IP address of visitors for security reasons.",
        pt: "O site é hospedado no GitHub Pages, e o GitHub registra o endereço IP de quem visita, por motivos de segurança.",
      },
      github: true,
    },
    {
      heading: { en: "Links to other sites", pt: "Links para outros sites" },
      text: {
        en: "Some links lead to pages outside this site. There, each site’s own privacy rules apply.",
        pt: "Alguns links levam a páginas fora deste site. Nelas valem as regras de privacidade de cada um.",
      },
    },
    {
      heading: { en: "Changes", pt: "Mudanças" },
      text: {
        en: "If this changes, this page will be updated first.",
        pt: "Se isso mudar, esta página será atualizada antes.",
      },
    },
  ],
};
