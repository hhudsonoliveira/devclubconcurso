/* ============================================================
   content.js — Fonte única de conteúdo (100% fictício)
   ------------------------------------------------------------
   TODO o texto/dados do site vive aqui, separado da apresentação.
   Padrão "data-driven": o JS lê estes objetos e gera o HTML das
   seções. Vantagens que dá pra defender na entrevista:
     • trocar conteúdo = editar um objeto (não caçar no HTML);
     • separa DADOS de VISUAL (Single Source of Truth);
     • mostra domínio de manipulação de DOM sem framework.

   Uso "script clássico" (não ES module) de propósito: assim o
   site abre direto no file:// sem precisar de servidor. Exponho
   o conteúdo num namespace global para os outros scripts lerem.
   ============================================================ */

window.DC = window.DC || {};

window.DC.content = {
  /* ---------- Marca / navegação ---------- */
  brand: { name: "devclub" },

  nav: [
    { label: "Formações", href: "#formacoes" },
    { label: "Manifesto", href: "#manifesto" },
    { label: "Depoimentos", href: "#depoimentos" },
    { label: "Tutores", href: "#tutores" },
  ],

  /* ---------- Hero ---------- */
  hero: {
    eyebrow: "// formação full stack",
    titleLines: ["Transforme", "código em", "carreira"],
    subtitle:
      "A formação que leva você do zero absoluto ao primeiro emprego como dev. " +
      "Projetos reais, mentoria de verdade e uma comunidade que não te deixa desistir.",
    ctaPrimary: { label: "Começar agora", href: "#formacoes" },
    ctaGhost: { label: "Ver formações", href: "#formacoes" },
    stats: [
      { value: "38k+", label: "alunos formados" },
      { value: "92%",  label: "empregabilidade" },
      { value: "4.9",  label: "nota média" },
    ],
  },

  /* ---------- Formações / Cursos (para o próximo incremento) ---------- */
  cursos: [
    {
      code: "01",
      titulo: "Full Stack Master",
      duracao: "12 meses",
      nivel: "Do zero ao pleno",
      descricao:
        "Front-end, back-end, banco de dados e deploy. A jornada completa para virar dev full stack empregável.",
      tags: ["HTML/CSS", "JavaScript", "Node", "React", "SQL"],
    },
    {
      code: "02",
      titulo: "Front-end Pro",
      duracao: "6 meses",
      nivel: "Iniciante → Júnior",
      descricao:
        "Interfaces modernas, responsivas e animadas. Foco em performance, acessibilidade e o famoso 'olho'.",
      tags: ["CSS avançado", "JS", "GSAP", "UI/UX"],
    },
    {
      code: "03",
      titulo: "Back-end & APIs",
      duracao: "6 meses",
      nivel: "Intermediário",
      descricao:
        "Construa APIs escaláveis, seguras e testadas. Arquitetura, bancos de dados e boas práticas de produção.",
      tags: ["Node", "Express", "PostgreSQL", "Docker"],
    },
    {
      code: "04",
      titulo: "Mobile com React Native",
      duracao: "5 meses",
      nivel: "Intermediário",
      descricao:
        "Um código, dois apps. Publique na App Store e Play Store com uma base de código só.",
      tags: ["React Native", "Expo", "APIs"],
    },
    {
      code: "05",
      titulo: "Data & IA para Devs",
      duracao: "7 meses",
      nivel: "Intermediário → Avançado",
      descricao:
        "Do Python à integração com modelos de IA. Analise dados e construa produtos inteligentes de verdade.",
      tags: ["Python", "Pandas", "APIs de IA"],
    },
    {
      code: "06",
      titulo: "Carreira & Entrevistas",
      duracao: "2 meses",
      nivel: "Todos os níveis",
      descricao:
        "Portfólio matador, LinkedIn otimizado e simulações de entrevista técnica até você passar.",
      tags: ["Portfólio", "Soft skills", "Mock interviews"],
    },
  ],

  /* ---------- Manifesto / Quem somos ---------- */
  manifesto: {
    kicker: "Quem somos",
    texto:
      "A gente não vende curso. A gente forma gente que muda de vida através do código.",
    sign: "— o time DevClub",
    /* Parágrafos de história (renderizados um a um) */
    intro: [
      "O DevClub nasceu em 2018 de uma inquietação simples: por que aprender a programar precisa ser tão confuso e solitário? Cansados de tutoriais soltos que não levavam a lugar nenhum, criamos um caminho claro — do primeiro “Olá, mundo” até a primeira vaga.",
      "Hoje somos uma comunidade de mais de 38 mil alunos, com tutores que vivem o mercado e uma obsessão só: te ver empregado. Não importa de onde você vem — importa aonde você quer chegar.",
    ],
    /* Pilares / valores. 'icon' referencia um ícone SVG do render.js */
    pilares: [
      {
        icon: "code",
        titulo: "Mão na massa desde o dia 1",
        desc: "Você aprende construindo projetos reais — não decorando teoria que some na semana seguinte.",
      },
      {
        icon: "community",
        titulo: "Comunidade que segura sua mão",
        desc: "Suporte diário no Discord e uma galera que não te deixa desistir quando o bug aperta.",
      },
      {
        icon: "mentor",
        titulo: "Mentoria de quem faz",
        desc: "Tutores sênior que trabalham (ou trabalharam) nas empresas onde você quer entrar.",
      },
      {
        icon: "target",
        titulo: "Foco total em te empregar",
        desc: "Portfólio, currículo e simulações de entrevista até o dia do “sim, você foi contratado”.",
      },
    ],
  },

  /* ---------- Depoimentos ---------- */
  depoimentos: [
    { nome: "Marina Alves", cargo: "Front-end Jr @ Nubox", texto: "Entrei sem saber ligar o VS Code. Saí empregada em 8 meses. Surreal.", avatar: "MA" },
    { nome: "Diego Torres", cargo: "Full Stack @ Ravent", texto: "O suporte da comunidade é o diferencial. Nunca fiquei travado sozinho.", avatar: "DT" },
    { nome: "Bianca Souza", cargo: "Dev @ Lumino", texto: "Troquei o caixa de supermercado por R$6k/mês codando. Sem exagero.", avatar: "BS" },
    { nome: "Rafael Nunes", cargo: "Back-end @ Kortex", texto: "Os projetos reais fizeram meu portfólio se destacar em toda entrevista.", avatar: "RN" },
    { nome: "Letícia Prado", cargo: "Mobile @ Findr", texto: "Método direto ao ponto. Zero enrolação, 100% mão na massa.", avatar: "LP" },
    { nome: "Gustavo Lima", cargo: "Dev @ Vexa", texto: "Melhor investimento que já fiz. Recuperei o valor no 1º mês de salário.", avatar: "GL" },
  ],

  /* ---------- Empresas que contratam (logos = texto estilizado) ---------- */
  empresas: ["Nubox", "Ravent", "Lumino", "Kortex", "Findr", "Vexa", "Orbita", "Pilar", "Zenit", "Cortex"],

  /* ---------- Tutores ---------- */
  tutores: [
    { nome: "Rodrigo Maia", papel: "Head de Front-end", bio: "Ex-big tech, 12 anos de estrada. Vive de CSS e café.", avatar: "RM" },
    { nome: "Aline Castro", papel: "Lead Back-end", bio: "Especialista em APIs que aguentam Black Friday.", avatar: "AC" },
    { nome: "Pedro Rocha", papel: "Mentor de Carreira", bio: "Já ajudou 2.000+ alunos a passarem em entrevista.", avatar: "PR" },
    { nome: "Camila Dias", papel: "UI/UX & Motion", bio: "Design que converte e anima na medida certa.", avatar: "CD" },
    { nome: "Thiago Melo", papel: "Data & IA", bio: "Transforma dado bruto em decisão de produto.", avatar: "TM" },
    { nome: "Júlia Fernandes", papel: "Mobile Lead", bio: "Apps com milhões de downloads no currículo.", avatar: "JF" },
  ],

  /* ---------- Números / impacto (contadores animados) ---------- */
  numeros: [
    { valor: 38000, sufixo: "+", label: "Alunos formados" },
    { valor: 92,    sufixo: "%", label: "Taxa de empregabilidade" },
    { valor: 500,   sufixo: "+", label: "Empresas parceiras" },
    { valor: 4.9,   sufixo: "",  label: "Nota média (de 5)", decimais: 1 },
  ],

  /* ---------- Metodologia / Como funciona (passo a passo) ---------- */
  metodologia: [
    {
      code: "01",
      titulo: "Fundamentos sólidos",
      desc: "Você começa do absoluto zero: lógica de programação, HTML, CSS e JavaScript. Sem pular etapas, sem decoreba.",
    },
    {
      code: "02",
      titulo: "Projetos reais",
      desc: "A cada módulo você constrói projetos de verdade — os mesmos que empresas usam — e eles já viram portfólio.",
    },
    {
      code: "03",
      titulo: "Mentoria ao vivo",
      desc: "Tutores sênior tiram suas dúvidas em encontros semanais ao vivo e numa comunidade ativa no Discord.",
    },
    {
      code: "04",
      titulo: "Portfólio & GitHub",
      desc: "Você termina com um portfólio que impressiona recrutador e um GitHub ativo, com commits de verdade.",
    },
    {
      code: "05",
      titulo: "Pronto para as vagas",
      desc: "Simulações de entrevista técnica, currículo e LinkedIn otimizados — te acompanhamos até a contratação.",
    },
  ],

  /* ---------- FAQ (perguntas frequentes) ---------- */
  faq: [
    {
      q: "Preciso saber programar para começar?",
      a: "Não. A formação foi desenhada para quem parte do zero. A gente te leva do primeiro 'Olá, mundo' até o primeiro emprego como dev.",
    },
    {
      q: "Quanto tempo leva para conseguir um emprego?",
      a: "Depende da sua dedicação, mas alunos dedicados costumam conseguir a primeira vaga entre 6 e 12 meses de estudo consistente.",
    },
    {
      q: "As aulas são ao vivo ou gravadas?",
      a: "As duas coisas: você tem todo o conteúdo gravado para estudar no seu ritmo e encontros ao vivo semanais com os tutores.",
    },
    {
      q: "Por quanto tempo tenho acesso ao conteúdo?",
      a: "O acesso é vitalício. Você entra uma vez e revisita o conteúdo — sempre atualizado — quando e quantas vezes quiser.",
    },
    {
      q: "Recebo algum certificado?",
      a: "Sim. Ao concluir cada formação você recebe um certificado de conclusão para incluir no currículo e no LinkedIn.",
    },
    {
      q: "E se eu não gostar da formação?",
      a: "Você tem 7 dias de garantia incondicional. Se não for para você, devolvemos 100% do valor investido, sem perguntas.",
    },
  ],

  /* ---------- CTA final ---------- */
  cta: {
    titulo: "Sua vaga de dev começa hoje",
    subtitulo: "Matrículas abertas por tempo limitado. Bora?",
    botao: { label: "Quero começar", href: "#" },
  },
};
