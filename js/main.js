/* ============================================================
   main.js — Ponto de entrada / orquestrador
   ------------------------------------------------------------
   É o "maestro": decide a ordem de inicialização de tudo.
   Mantenho a lógica de cada efeito em seu próprio arquivo
   (cursor, canvas, animações) e aqui só CHAMO cada um. Assim
   fica fácil dizer "esse arquivo faz X" na entrevista.

   Este é o ÚLTIMO script carregado — por isso pode contar que
   content.js, cursor.js, hero-canvas.js e animations.js já
   registraram suas funções no namespace global window.DC.
   ============================================================ */

(function () {
  "use strict";
  const DC = window.DC || (window.DC = {});

  /* Flag global de acessibilidade: o usuário pediu menos
     movimento? Todos os módulos consultam isto antes de animar. */
  DC.reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Espero o DOM estar pronto para acessar os elementos com segurança */
  document.addEventListener("DOMContentLoaded", init);

  function init() {
    /* Registro o plugin ScrollTrigger no GSAP (usado para animar
       no scroll). Faço com guarda: se o CDN falhar, não quebra. */
    if (window.gsap && window.ScrollTrigger) {
      gsap.registerPlugin(ScrollTrigger);
    }

    /* 1º) Renderizo as seções a partir dos dados (content.js).
       Precisa vir ANTES das animações, que buscam esses elementos. */
    DC.render();

    /* Efeitos globais */
    DC.initCursor();     // cursor customizado
    DC.initMagnetic();   // botões magnéticos
    DC.initHeroCanvas(); // partículas do hero

    /* Animações de scroll (dependem do DOM já renderizado) */
    DC.initScrollReveal(); // cards/seções sobem ao entrar na tela
    DC.initTilt();         // tilt 3D nos cards de curso
    DC.initManifesto();    // palavras que acendem no scroll
    DC.initCounters();     // contadores de números
    DC.initFaq();          // animação do acordeão de FAQ

    /* Nav ganha fundo sólido depois que o usuário rola um pouco */
    initNavScroll();

    /* Sequência de abertura: loader → intro do hero */
    runLoader();
  }

  /* Alterna a classe .is-scrolled na nav conforme a rolagem.
     Uso passive:true no listener para não travar o scroll. */
  function initNavScroll() {
    const nav = document.querySelector(".nav");
    if (!nav) return;
    const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll(); // estado inicial correto (caso a página já abra rolada)
  }

  /* ----------------------------------------------------------
     Loader: anima a barra de 0→100%, sobe a tela e então dispara
     a animação de entrada do hero.
     ---------------------------------------------------------- */
  function runLoader() {
    const loader = document.getElementById("loader");

    /* Sem loader no DOM? Só faço a intro. */
    if (!loader) {
      DC.heroIntro();
      return;
    }

    const fill = loader.querySelector(".loader__fill");
    const pct = loader.querySelector(".loader__pct");

    /* Sem GSAP ou com movimento reduzido: escondo o loader na
       hora, sem animação, e sigo. */
    if (DC.reducedMotion || !window.gsap) {
      loader.style.display = "none";
      DC.heroIntro();
      return;
    }

    /* Animo um objeto simples {v:0} de 0 a 100 e, a cada frame,
       reflito o valor na barra e no texto. Truque clássico do
       GSAP para "contar" números com suavidade. */
    const counter = { v: 0 };

    gsap
      .timeline()
      .to(counter, {
        v: 100,
        duration: 1.1,
        ease: "power1.inOut",
        onUpdate() {
          const val = Math.round(counter.v);
          if (fill) fill.style.width = val + "%";
          if (pct) pct.textContent = val + "%";
        },
      })
      /* Sobe o loader para fora da tela (efeito cortina) */
      .to(loader, { yPercent: -100, duration: 0.7, ease: "power3.inOut" }, "+=0.15")
      .set(loader, { display: "none" })
      /* Começo a intro do hero um pouco ANTES do loader sumir por
         completo, para as duas animações se sobreporem (mais fluido) */
      .add(DC.heroIntro, "-=0.35");
  }
})();
