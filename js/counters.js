/* ============================================================
   counters.js — Contadores animados na seção de Números
   ------------------------------------------------------------
   Quando um número entra na tela (via ScrollTrigger), animo seu
   valor de 0 até o alvo. Mesmo truque do loader: animo um objeto
   {v:0} e, a cada frame, escrevo o valor formatado no elemento.

   Lê os metadados de cada número dos atributos data-* que o
   render.js colocou (alvo, sufixo, casas decimais).
   ============================================================ */

window.DC = window.DC || {};

window.DC.initCounters = function () {
  const els = document.querySelectorAll(".stat__value");
  if (!els.length) return;

  els.forEach((el) => {
    const target = parseFloat(el.dataset.target) || 0;
    const decimals = parseInt(el.dataset.decimals, 10) || 0;
    const suffix = el.dataset.suffix || "";

    /* Formata o número no padrão brasileiro:
         • com casas decimais → usa vírgula (ex.: 4,9)
         • inteiro grande → separador de milhar (ex.: 38.000) */
    const format = (n) =>
      decimals > 0
        ? n.toFixed(decimals).replace(".", ",")
        : Math.round(n).toLocaleString("pt-BR");

    /* Sem GSAP/ScrollTrigger ou com movimento reduzido: mostro o
       valor final direto, sem animar. */
    if (window.DC.reducedMotion || !window.gsap || !window.ScrollTrigger) {
      el.textContent = format(target) + suffix;
      return;
    }

    const obj = { v: 0 };

    /* once:true → anima uma única vez, quando o número aparece */
    ScrollTrigger.create({
      trigger: el,
      start: "top 85%",
      once: true,
      onEnter: () => {
        gsap.to(obj, {
          v: target,
          duration: 1.6,
          ease: "power2.out",
          onUpdate: () => {
            el.textContent = format(obj.v) + suffix;
          },
        });
      },
    });
  });
};
