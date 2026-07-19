# DevClub — Página Institucional

Página institucional **disruptiva** do DevClub, construída para o concurso de vaga
Full Stack. Uma experiência one-page com foco em impacto visual, animação fluida e
código simples de ler e explicar.

> **Stack:** HTML5 semântico · CSS puro moderno · JavaScript vanilla (ES6) · GSAP 3 + ScrollTrigger
> **Sem** framework, **sem** build, **sem** npm. Abre direto no navegador.

---

## 🎯 Por que HTML/CSS/JS puro + GSAP? (a justificativa que eu defendo)

- **Controle e clareza total.** Sem "mágica" de framework: eu leio e explico **cada
  linha**. Numa entrevista, consigo justificar toda decisão — que é exatamente o que
  o concurso pede.
- **GSAP é o padrão da indústria para motion.** Usado em sites premiados (Awwwards) e
  até em games. Roda animações em **60fps** porque usa `requestAnimationFrame` por
  baixo — muito mais performático do que animar "na mão" com JS.
- **Zero build, zero dependência de servidor.** Site 100% estático: carrega
  instantâneo, é fácil de hospedar e funciona offline (a única dependência externa é
  o GSAP via CDN).
- **Fundamentos em primeiro lugar.** HTML semântico, CSS moderno (custom properties,
  grid, flexbox, `clamp()`) e JS vanilla mostram domínio da base — não de um framework.

---

## 🗂️ Estrutura de arquivos

```
.
├── index.html            # One-page: HTML semântico de todas as seções
├── termos.html           # Página de Termos de Uso (fictícia)
├── privacidade.html      # Página de Política de Privacidade (fictícia)
├── css/
│   ├── variables.css     # Design tokens (cores, espaçamento, tipografia, tempos)
│   ├── reset.css         # Reset moderno + suporte a prefers-reduced-motion
│   ├── base.css          # Global: tipografia, cursor, loader, botões, utilitários
│   ├── sections.css      # Estilos por seção (nav, hero, cursos, faq, …)
│   └── legal.css         # Layout das páginas legais (termos/privacidade)
├── js/
│   ├── cursor.js         # Cursor customizado + botões magnéticos
│   ├── hero-canvas.js    # Partículas em <canvas> reativas ao mouse
│   ├── counters.js       # Contadores animados on-scroll
│   ├── faq.js            # Animação do acordeão de FAQ (progressive enhancement)
│   ├── render.js         # Gera o HTML das seções a partir dos dados
│   ├── animations.js     # Animações GSAP + ScrollTrigger (reveal, tilt, manifesto)
│   └── main.js           # Orquestrador: inicializa tudo na ordem certa
├── data/
│   └── content.js        # TODO o conteúdo fictício (fonte única de dados)
├── assets/
│   └── favicon.svg
└── README.md
```

### Decisões de organização
- **Conteúdo separado da apresentação** (`data/content.js`): trocar textos = editar um
  objeto, sem caçar no HTML. Mostra o padrão *data-driven* / *Single Source of Truth*.
- **CSS em camadas** (tokens → reset → base → seções): fácil achar "o que é global x o
  que é da seção X".
- **JS modular por responsabilidade**: cada arquivo faz uma coisa; `main.js` só chama.
- **Scripts clássicos (não ES modules)**: assim o site abre no `file://` sem servidor.

---

## ▶️ Como rodar localmente

**Opção 1 — abrir direto:** dê duplo-clique em `index.html`. Funciona.

**Opção 2 — Live Server (recomendado, recarrega ao salvar):**
1. No VS Code, instale a extensão **Live Server**.
2. Clique com o botão direito em `index.html` → **Open with Live Server**.

**Opção 3 — servidor local rápido (se tiver Python/Node):**
```bash
# Python
python -m http.server 5500
# ou Node
npx serve
```
Depois abra `http://localhost:5500`.

---

## 🚀 Como publicar (deploy)

O site é **estático** — publica em qualquer serviço de hospedagem estática.

### Vercel (mais rápido)
1. Suba o projeto para um repositório no GitHub.
2. Entre em [vercel.com](https://vercel.com) → **Add New → Project** → importe o repo.
3. Framework Preset: **Other**. Build Command: *(vazio)*. Output: *(raiz)*.
4. **Deploy**. Pronto — recebe uma URL pública.

> Sem Git? Instale a CLI (`npm i -g vercel`), rode `vercel` na pasta do projeto e siga o passo a passo.

### Netlify (arrastar e soltar)
1. Entre em [app.netlify.com/drop](https://app.netlify.com/drop).
2. **Arraste a pasta do projeto** para a área indicada. Deploy instantâneo.

### GitHub Pages
1. Suba o projeto para um repositório no GitHub.
2. **Settings → Pages → Branch: `main` / (root) → Save**.
3. A URL sai em `https://SEU-USUARIO.github.io/NOME-DO-REPO/`.

---

## ✅ Acessibilidade & responsividade

- **`prefers-reduced-motion`**: desliga animações para quem pede menos movimento.
- **HTML semântico**: `header`, `nav`, `main`, `section`, `dl`… e `aria-label` onde ajuda.
- **Foco visível** no estilo neon para navegação por teclado + link "pular para o conteúdo".
- **Tipografia fluida** com `clamp()` e layout responsivo (mobile-first).
- **Degradação graciosa**: se o GSAP não carregar, o conteúdo continua visível e usável.

---

## 🧱 Seções da página

- [x] **Loader + Hero** — partículas em canvas reativas ao mouse, cursor custom, botões magnéticos, título revelado em cortina
- [x] **Empresas que contratam** — marquee infinito de logos (2 faixas em sentidos opostos)
- [x] **Formações/Cursos** — cards com tilt 3D + brilho que segue o mouse + reveal no scroll
- [x] **Metodologia / Como funciona** — passo a passo em timeline vertical
- [x] **Manifesto / Quem somos** — frase cujas palavras "acendem" conforme o scroll
- [x] **Números / Impacto** — contadores animados on-scroll (formato pt-BR)
- [x] **Depoimentos** — grid de cards de alunos (nome, cargo, empresa)
- [x] **Tutores** — grid com microinterações no hover
- [x] **FAQ** — acordeão com `<details>` nativos (acessível) + animação suave
- [x] **CTA final + Footer** — chamada com aura neon + rodapé com links legais
- [x] **Termos de Uso + Política de Privacidade** — páginas separadas (fictícias, com aviso)
- [x] **Global** — smooth scroll nativo, nav com fundo ao rolar, `prefers-reduced-motion`

### Onde mexer no conteúdo
Tudo em [`data/content.js`](data/content.js): cursos, depoimentos, empresas, tutores e
números são objetos. Editar/adicionar um item ali reflete direto na página (o
[`js/render.js`](js/render.js) gera o HTML a partir desses dados).
