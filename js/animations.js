/* ============================================================
   animations.js — Animações com GSAP
   ------------------------------------------------------------
   Concentro aqui as animações feitas com GSAP. Por enquanto:
   a "entrada" do hero (timeline que revela os elementos em
   sequência depois que o loader sai).

   Por que GSAP? É o padrão da indústria para motion na web:
   controla timelines com precisão, roda em 60fps (usa
   requestAnimationFrame por baixo) e tem a API mais legível
   para eu explicar cada passo.
   ============================================================ */

window.DC = window.DC || {};

/* Timeline de entrada do hero. Retorna a timeline caso eu queira
   encadear algo depois. */
window.DC.heroIntro = function () {
  /* Guarda dupla:
       • se o usuário prefere menos movimento, OU
       • se o GSAP não carregou (ex.: offline / CDN fora do ar)
     eu simplesmente NÃO animo. Como o CSS nunca esconde esses
     elementos, eles já aparecem naturalmente — o site continua
     100% funcional sem a animação (degradação graciosa). */
  if (window.DC.reducedMotion || !window.gsap) return;

  /* Uma timeline agrupa várias animações com controle de tempo.
     defaults: valores aplicados a todos os "tweens" da timeline. */
  const tl = gsap.timeline({
    defaults: { ease: "power3.out", duration: 0.9 },
  });

  tl
    /* Nav desce do topo */
    .from(".nav", { y: -40, opacity: 0, duration: 0.6 })

    /* Eyebrow ("// formação full stack") aparece */
    .from(".hero__eyebrow", { y: 20, opacity: 0, duration: 0.6 }, "-=0.2")

    /* Título: cada palavra sobe de dentro da sua máscara.
       stagger = atraso em cascata entre as palavras. */
    .from(
      ".hero__title .word",
      { yPercent: 120, duration: 1, stagger: 0.12 },
      "-=0.2"
    )

    /* Subtítulo e botões entram juntos, levemente escalonados */
    .from(".hero__subtitle", { y: 24, opacity: 0 }, "-=0.5")
    .from(".hero__actions", { y: 24, opacity: 0 }, "-=0.6")

    /* Estatísticas sobem em cascata */
    .from(
      ".hero__stat",
      { y: 24, opacity: 0, stagger: 0.1, duration: 0.6 },
      "-=0.4"
    )

    /* Indicador de scroll surge por último */
    .from(".hero__scroll", { opacity: 0, duration: 0.6 }, "-=0.2");

  return tl;
};

/* ============================================================
   REVEAL NO SCROLL
   Todo elemento com [data-reveal] (e os cabeçalhos de seção)
   começa invisível/deslocado e sobe suavemente quando entra na
   tela. Uso ScrollTrigger.batch: ele agrupa os elementos que
   aparecem juntos e aplica um stagger — bem mais performático do
   que criar um ScrollTrigger por card.
   ============================================================ */
window.DC.initScrollReveal = function () {
  const targets = "[data-reveal], .section__head";

  /* Sem GSAP ou movimento reduzido: garanto tudo visível e saio */
  if (window.DC.reducedMotion || !window.gsap || !window.ScrollTrigger) {
    document.querySelectorAll(targets).forEach((el) => {
      el.style.opacity = 1;
      el.style.transform = "none";
    });
    return;
  }

  /* Estado inicial: escondido e 40px abaixo */
  gsap.set(targets, { opacity: 0, y: 40 });

  /* batch = anima em lote conforme os elementos entram na viewport */
  ScrollTrigger.batch(targets, {
    start: "top 88%",
    onEnter: (batch) =>
      gsap.to(batch, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: "power3.out",
        stagger: 0.1, // cascata entre os itens do mesmo lote
        overwrite: true,
        /* clearProps: "transform" remove o transform inline no fim.
           Isso é importante: sem ele, o transform que o GSAP deixa
           venceria (por especificidade) o transform do :hover no CSS,
           quebrando o efeito de "levantar" o card ao passar o mouse. */
        clearProps: "transform",
      }),
  });
};

/* ============================================================
   TILT 3D nos cards de curso
   Ao mover o mouse sobre o card, calculo a posição relativa
   (0→1 nos dois eixos) e converto em rotação nos eixos X e Y.
   Também atualizo duas variáveis CSS (--mx/--my) que posicionam
   um brilho ("glare") que segue o cursor.
   ============================================================ */
window.DC.initTilt = function () {
  if (window.DC.reducedMotion) return; // sem 3D se pediram menos movimento

  const MAX = 8; // rotação máxima em graus
  const cards = document.querySelectorAll("[data-tilt]");

  cards.forEach((card) => {
    /* Gerencio a transição do transform via JS (não no CSS) para
       não conflitar com o GSAP durante o reveal. Enquanto o mouse
       se move, o tilt é quase instantâneo (snappy). */
    card.addEventListener("mouseenter", () => {
      card.style.transition = "transform 0.08s linear";
    });

    card.addEventListener("mousemove", (e) => {
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width; // 0 (esq) → 1 (dir)
      const py = (e.clientY - r.top) / r.height; // 0 (topo) → 1 (base)

      const rotY = (px - 0.5) * MAX * 2; // esquerda/direita
      const rotX = (0.5 - py) * MAX * 2; // cima/baixo (invertido)

      card.style.transform =
        `perspective(800px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateY(-6px)`;

      /* posição do brilho que segue o mouse (usado no CSS) */
      card.style.setProperty("--mx", px * 100 + "%");
      card.style.setProperty("--my", py * 100 + "%");
    });

    /* Ao sair, uso uma transição mais longa para a volta ser suave,
       e limpo o transform (volta ao estado neutro do CSS). */
    card.addEventListener("mouseleave", () => {
      card.style.transition = "transform 0.5s var(--ease-out)";
      card.style.transform = "";
    });
  });
};

/* ============================================================
   MANIFESTO — palavras que "acendem" no scroll
   Cada palavra começa apagada (cinza). Conforme a seção passa
   pela tela, elas ganham cor em cascata. scrub:true amarra a
   animação à barra de rolagem (avança/volta com o scroll).
   ============================================================ */
window.DC.initManifesto = function () {
  const words = document.querySelectorAll(".manifesto__word");
  if (!words.length) return;

  /* Sem animação: deixo as palavras já na cor final */
  if (window.DC.reducedMotion || !window.gsap || !window.ScrollTrigger) {
    words.forEach((w) => (w.style.color = "var(--text)"));
    return;
  }

  gsap.to(words, {
    color: "#f4f4f5",         // cor final (clara)
    stagger: 0.4,             // uma após a outra
    ease: "none",
    scrollTrigger: {
      trigger: "#manifesto",
      start: "top 65%",
      end: "bottom 75%",
      scrub: true,            // liga o progresso ao scroll
    },
  });
};
