/* ============================================================
   faq.js — Animação suave do acordeão de FAQ
   ------------------------------------------------------------
   O FAQ usa <details>/<summary> nativos: acessível e já funciona
   sozinho (abre/fecha ao clicar), até SEM JavaScript. Aqui eu só
   ADICIONO uma animação de altura por cima — o clássico
   "progressive enhancement": melhora quando dá, mas nunca é
   requisito para funcionar.

   Como o <details> nativo abre/fecha instantâneo, eu intercepto
   o clique, controlo o atributo `open` na mão e animo a altura
   do painel com GSAP (de 0 → altura real e vice-versa).
   ============================================================ */

window.DC = window.DC || {};

window.DC.initFaq = function () {
  const items = document.querySelectorAll(".faq__item");
  if (!items.length) return;

  /* Só animo se houver GSAP e o usuário não pediu menos movimento.
     Caso contrário, deixo o comportamento nativo (instantâneo). */
  const canAnimate = !window.DC.reducedMotion && !!window.gsap;

  items.forEach((item) => {
    const summary = item.querySelector("summary");
    const panel = item.querySelector(".faq__answer");
    if (!summary || !panel) return;

    summary.addEventListener("click", (e) => {
      if (!canAnimate) return; // fallback: nativo cuida de tudo

      e.preventDefault(); // impeço o toggle nativo p/ eu animar

      if (item.open) {
        /* Fechando: animo a altura até 0 e só então marco open=false
           (senão o navegador esconderia o conteúdo na hora). */
        gsap.to(panel, {
          height: 0,
          opacity: 0,
          duration: 0.3,
          ease: "power2.inOut",
          onComplete: () => {
            item.open = false;
            panel.style.height = ""; // limpo o estilo inline
          },
        });
      } else {
        /* Abrindo: abro primeiro (conteúdo passa a existir) e animo
           de 0 até a altura automática. */
        item.open = true;
        gsap.fromTo(
          panel,
          { height: 0, opacity: 0 },
          {
            height: "auto",
            opacity: 1,
            duration: 0.35,
            ease: "power2.out",
            onComplete: () => {
              panel.style.height = ""; // deixo a altura voltar a ser natural
            },
          }
        );
      }
    });
  });
};
