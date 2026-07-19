/* ============================================================
   hero-canvas.js — Partículas em <canvas> reativas ao mouse
   ------------------------------------------------------------
   Um "campo de estrelas" leve: pontos flutuando devagar; quando
   dois estão próximos, ligo uma linha entre eles (efeito
   "constelação"). O mouse repele as partículas por perto.

   Feito com Canvas 2D puro (SEM WebGL/three.js) de propósito:
     • zero dependências extras;
     • o loop de desenho é simples de explicar (limpar → mover →
       desenhar → repetir via requestAnimationFrame).
   Performance: nº de partículas escala com a área da tela e o
   loop pausa quando a aba não está visível.
   ============================================================ */

window.DC = window.DC || {};

window.DC.initHeroCanvas = function () {
  /* Respeita "prefers-reduced-motion": nada de animação de fundo */
  if (window.DC.reducedMotion) return;

  const canvas = document.querySelector(".hero__canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  let width, height;
  let particles = [];
  let animationId = null;

  /* Ponteiro: guardo a posição do mouse para repelir partículas.
     Começa "longe" (-9999) para não interferir antes de mexer. */
  const mouse = { x: -9999, y: -9999, radius: 130 };

  /* Cor do acento lida do CSS: se um dia eu trocar a paleta em
     variables.css, o canvas acompanha sozinho. */
  const accent =
    getComputedStyle(document.documentElement)
      .getPropertyValue("--accent")
      .trim() || "#b6ff00";

  /* ----- Ajusta o canvas ao tamanho do hero + densidade de tela -----
     Multiplico pela devicePixelRatio para ficar nítido em telas
     retina, mas limito a 2 para não pesar em telas 3x/4x. */
  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    width = rect.width;
    height = rect.height;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0); // desenho em coords CSS
    createParticles();
  }

  /* ----- Cria as partículas -----
     A quantidade é proporcional à área (1 a cada ~14.000px²),
     limitada entre 30 e 90 para telas muito pequenas/grandes. */
  function createParticles() {
    const count = Math.max(30, Math.min(90, Math.floor((width * height) / 14000)));
    particles = [];
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.4, // velocidade lenta
        vy: (Math.random() - 0.5) * 0.4,
        r: Math.random() * 1.6 + 0.6,    // raio do ponto
      });
    }
  }

  /* ----- Um passo da animação ----- */
  function step() {
    ctx.clearRect(0, 0, width, height); // limpa o frame anterior

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];

      /* Movimento constante */
      p.x += p.vx;
      p.y += p.vy;

      /* Bordas: ao sair de um lado, reaparece do outro (wrap) */
      if (p.x < 0) p.x = width;
      if (p.x > width) p.x = 0;
      if (p.y < 0) p.y = height;
      if (p.y > height) p.y = 0;

      /* Repulsão pelo mouse: se a partícula está dentro do raio
         do cursor, empurro na direção contrária. */
      const dx = p.x - mouse.x;
      const dy = p.y - mouse.y;
      const dist = Math.hypot(dx, dy);
      if (dist < mouse.radius) {
        const force = (mouse.radius - dist) / mouse.radius; // 0→1
        p.x += (dx / dist) * force * 2;
        p.y += (dy / dist) * force * 2;
      }

      /* Desenha o ponto */
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = accent;
      ctx.globalAlpha = 0.7;
      ctx.fill();

      /* Liga linhas às partículas próximas (constelação).
         Começo em j=i+1 para não checar o mesmo par duas vezes. */
      for (let j = i + 1; j < particles.length; j++) {
        const q = particles[j];
        const d = Math.hypot(p.x - q.x, p.y - q.y);
        if (d < 120) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.strokeStyle = accent;
          /* quanto mais perto, mais opaca a linha */
          ctx.globalAlpha = (1 - d / 120) * 0.18;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    }
    ctx.globalAlpha = 1; // restaura para não afetar outros desenhos
    animationId = requestAnimationFrame(step);
  }

  /* ----- Eventos ----- */
  window.addEventListener("mousemove", (e) => {
    const rect = canvas.getBoundingClientRect();
    mouse.x = e.clientX - rect.left;
    mouse.y = e.clientY - rect.top;
  });
  /* Ao sair do canvas, "afasto" o mouse para parar a repulsão */
  window.addEventListener("mouseout", () => {
    mouse.x = -9999;
    mouse.y = -9999;
  });

  /* Redimensionamento com debounce simples (evita recriar
     partículas a cada pixel durante o arraste da janela) */
  let resizeTimer;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(resize, 150);
  });

  /* Economia de recursos: pausa quando a aba fica oculta */
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      cancelAnimationFrame(animationId);
    } else {
      animationId = requestAnimationFrame(step);
    }
  });

  /* Start */
  resize();
  step();
};
