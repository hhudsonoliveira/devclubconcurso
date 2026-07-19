/* ============================================================
   render.js — Renderização data-driven das seções
   ------------------------------------------------------------
   Lê os dados de data/content.js e GERA o HTML dos blocos que
   se repetem (cursos, empresas, depoimentos, tutores, números,
   manifesto). É o coração do padrão "data-driven":
     dados (content.js)  →  render.js  →  DOM

   Por que fazer assim (defesa na entrevista):
     • separa DADOS de APRESENTAÇÃO;
     • adicionar um curso/depoimento = adicionar um objeto;
     • mostra domínio de manipulação de DOM sem framework.

   Rodo isto ANTES das animações, para que o ScrollTrigger
   encontre os elementos já no lugar.
   ============================================================ */

window.DC = window.DC || {};

window.DC.render = function () {
  const c = window.DC.content;
  if (!c) return; // sem dados, não renderiza (falha silenciosa e segura)

  renderCompanies(c.empresas);
  renderCourses(c.cursos);
  renderMethod(c.metodologia);
  renderManifesto(c.manifesto);
  renderStats(c.numeros);
  renderTestimonials(c.depoimentos);
  renderTutors(c.tutores);
  renderFaq(c.faq);
};

/* ------------------------------------------------------------
   Empresas: duas faixas em marquee. Duplico a lista dentro de
   cada faixa para o loop CSS (-50%) ser contínuo, sem "salto".
   ------------------------------------------------------------ */
function renderCompanies(empresas) {
  if (!empresas) return;
  const track1 = document.getElementById("companies-track-1");
  const track2 = document.getElementById("companies-track-2");

  const toItems = (list) =>
    list.map((nome) => `<span class="marquee__item">${nome}</span>`).join("");

  // duplico (item + item) para o marquee emendar sem falha visual
  if (track1) track1.innerHTML = toItems(empresas) + toItems(empresas);
  if (track2) {
    const rev = [...empresas].reverse(); // 2ª faixa em outra ordem
    track2.innerHTML = toItems(rev) + toItems(rev);
  }
}

/* ------------------------------------------------------------
   Cursos: cards com número, título, meta, descrição e tags.
   data-tilt marca o card para receber o efeito 3D (animations.js).
   ------------------------------------------------------------ */
function renderCourses(cursos) {
  const grid = document.getElementById("courses-grid");
  if (!grid || !cursos) return;

  grid.innerHTML = cursos
    .map(
      (curso) => `
      <article class="course is-interactive" data-tilt data-reveal>
        <span class="course__code" aria-hidden="true">${curso.code}</span>
        <div class="course__body">
          <h3 class="course__title">${curso.titulo}</h3>
          <p class="course__meta">
            <span>⏱ ${curso.duracao}</span>
            <span>◆ ${curso.nivel}</span>
          </p>
          <p class="course__desc">${curso.descricao}</p>
          <ul class="course__tags" role="list">
            ${curso.tags.map((t) => `<li>${t}</li>`).join("")}
          </ul>
        </div>
        <span class="course__arrow" aria-hidden="true">→</span>
      </article>`
    )
    .join("");
}

/* ------------------------------------------------------------
   Metodologia: passo a passo numerado (uma lista ordenada <ol>,
   semanticamente correta por representar uma sequência).
   ------------------------------------------------------------ */
function renderMethod(passos) {
  const el = document.getElementById("method-steps");
  if (!el || !passos) return;

  el.innerHTML = passos
    .map(
      (p) => `
      <li class="method__step" data-reveal>
        <span class="method__num" aria-hidden="true">${p.code}</span>
        <div class="method__content">
          <h3 class="method__title">${p.titulo}</h3>
          <p class="method__desc">${p.desc}</p>
        </div>
      </li>`
    )
    .join("");
}

/* ------------------------------------------------------------
   FAQ: uso <details>/<summary> NATIVOS. Ganho acessibilidade e
   o "abrir/fechar" funciona mesmo sem JavaScript. O js/faq.js só
   ADICIONA uma animação de altura por cima (progressive
   enhancement).
   ------------------------------------------------------------ */
function renderFaq(faq) {
  const el = document.getElementById("faq-list");
  if (!el || !faq) return;

  el.innerHTML = faq
    .map(
      (item) => `
      <details class="faq__item" data-reveal>
        <summary class="faq__q">
          <span>${item.q}</span>
          <span class="faq__icon" aria-hidden="true">+</span>
        </summary>
        <div class="faq__answer"><p>${item.a}</p></div>
      </details>`
    )
    .join("");
}

/* ------------------------------------------------------------
   Manifesto: quebro a frase em palavras e envolvo cada uma num
   <span>, para o efeito de "acender" palavra a palavra no scroll.
   ------------------------------------------------------------ */
function renderManifesto(manifesto) {
  if (!manifesto) return;

  /* 1) A frase de impacto, palavra a palavra (para o efeito acender) */
  const el = document.getElementById("manifesto-text");
  if (el) {
    el.innerHTML = manifesto.texto
      .split(" ")
      .map((palavra) => `<span class="manifesto__word">${palavra}</span>`)
      .join(" ");
  }

  /* 2) Parágrafos de história */
  const intro = document.getElementById("manifesto-intro");
  if (intro && manifesto.intro) {
    intro.innerHTML = manifesto.intro
      .map((p) => `<p data-reveal>${p}</p>`)
      .join("");
  }

  /* 3) Pilares/valores com ícone SVG.
     Guardo os ícones num mapa aqui (markup fica fora dos dados);
     'stroke: currentColor' faz o ícone herdar a cor do CSS. */
  const ICONS = {
    code: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 6 3 12l5 6"/><path d="M16 6l5 6-5 6"/></svg>',
    community: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8" r="3.2"/><path d="M15.3 5.6a3 3 0 0 1 0 5.8"/><path d="M3.5 20a5.5 5.5 0 0 1 11 0"/><path d="M17 20a5.5 5.5 0 0 0-3-4.9"/></svg>',
    mentor: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9.5 18h5"/><path d="M10 21h4"/><path d="M12 3a6 6 0 0 0-3.8 10.6c.8.7 1.3 1.5 1.3 2.4h5c0-.9.5-1.7 1.3-2.4A6 6 0 0 0 12 3z"/></svg>',
    target: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1"/></svg>',
  };

  const pillars = document.getElementById("pillars");
  if (pillars && manifesto.pilares) {
    pillars.innerHTML = manifesto.pilares
      .map(
        (p) => `
        <li class="pillar is-interactive" data-reveal>
          <span class="pillar__icon" aria-hidden="true">${ICONS[p.icon] || ""}</span>
          <h3 class="pillar__title">${p.titulo}</h3>
          <p class="pillar__desc">${p.desc}</p>
        </li>`
      )
      .join("");
  }
}

/* ------------------------------------------------------------
   Números: cada valor guarda seus metadados em data-* para o
   contador (counters.js) saber alvo, sufixo e casas decimais.
   ------------------------------------------------------------ */
function renderStats(numeros) {
  const grid = document.getElementById("stats-grid");
  if (!grid || !numeros) return;

  grid.innerHTML = numeros
    .map(
      (n) => `
      <div class="stat" data-reveal>
        <b class="stat__value"
           data-target="${n.valor}"
           data-suffix="${n.sufixo || ""}"
           data-decimals="${n.decimais || 0}">0</b>
        <span class="stat__label">${n.label}</span>
      </div>`
    )
    .join("");
}

/* ------------------------------------------------------------
   Depoimentos: cada card é um <figure> semântico com
   <blockquote> (o depoimento) e <figcaption> (o autor).
   ------------------------------------------------------------ */
function renderTestimonials(depoimentos) {
  const grid = document.getElementById("testimonials-grid");
  if (!grid || !depoimentos) return;

  grid.innerHTML = depoimentos
    .map(
      (d) => `
      <figure class="testimonial is-interactive" data-reveal>
        <blockquote class="testimonial__text">${d.texto}</blockquote>
        <figcaption class="testimonial__author">
          <span class="avatar" aria-hidden="true">${d.avatar}</span>
          <span class="testimonial__meta">
            <b>${d.nome}</b>
            <span>${d.cargo}</span>
          </span>
        </figcaption>
      </figure>`
    )
    .join("");
}

/* ------------------------------------------------------------
   Tutores: card com avatar (iniciais), nome, papel e bio.
   ------------------------------------------------------------ */
function renderTutors(tutores) {
  const grid = document.getElementById("tutors-grid");
  if (!grid || !tutores) return;

  grid.innerHTML = tutores
    .map(
      (t) => `
      <article class="tutor is-interactive" data-reveal>
        <span class="avatar avatar--lg" aria-hidden="true">${t.avatar}</span>
        <h3 class="tutor__name">${t.nome}</h3>
        <p class="tutor__role">${t.papel}</p>
        <p class="tutor__bio">${t.bio}</p>
      </article>`
    )
    .join("");
}
