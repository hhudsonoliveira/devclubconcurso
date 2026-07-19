/* ============================================================
   cursor.js — Cursor customizado + botões magnéticos
   ------------------------------------------------------------
   Dois efeitos "premium" que aumentam muito a sensação de
   polimento:
     1) Cursor custom: um anel que segue o mouse com atraso
        (interpolação linear) + um ponto que gruda no mouse.
     2) Botões magnéticos: o botão "puxa" na direção do cursor
        quando o mouse chega perto.

   Tudo em JS puro. Nada de framework — dá pra explicar linha
   a linha na entrevista.
   ============================================================ */

window.DC = window.DC || {};

window.DC.initCursor = function () {
  const ring = document.getElementById("cursor");
  const dot = document.getElementById("cursor-dot");
  if (!ring || !dot) return;

  /* Dispositivos de toque não têm mouse: escondo o cursor custom.
     matchMedia("(pointer: fine)") = existe um ponteiro preciso? */
  const hasFinePointer = window.matchMedia("(pointer: fine)").matches;
  if (!hasFinePointer) {
    document.body.classList.add("no-cursor");
    return;
  }

  /* Posições-alvo (onde o mouse está) e atuais (onde o anel está).
     A diferença entre elas é o que cria o "atraso" suave. */
  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let ringX = mouseX;
  let ringY = mouseY;

  /* Atualizo o alvo a cada movimento do mouse */
  window.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    /* O ponto central gruda instantaneamente no mouse */
    dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
  });

  /* Loop de animação: a cada frame, o anel se aproxima do alvo
     por uma fração (0.18). Isso é uma interpolação linear (lerp):
        atual += (alvo - atual) * fator
     Fator baixo = mais "arrasto"; alto = mais responsivo. */
  function render() {
    ringX += (mouseX - ringX) * 0.18;
    ringY += (mouseY - ringY) * 0.18;
    ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
    requestAnimationFrame(render); // sincroniza com a taxa de refresh (60fps)
  }
  requestAnimationFrame(render);

  /* Ao passar por qualquer elemento "clicável", o anel cresce.
     Uso delegação de eventos: um listener no documento cuida de
     todos os alvos, em vez de um listener por elemento. */
  const hoverSelector = "a, button, .btn, .is-interactive";
  document.addEventListener("mouseover", (e) => {
    if (e.target.closest(hoverSelector)) ring.classList.add("is-hover");
  });
  document.addEventListener("mouseout", (e) => {
    if (e.target.closest(hoverSelector)) ring.classList.remove("is-hover");
  });
};

/* ------------------------------------------------------------
   Botões magnéticos: dado um elemento, quando o mouse se move
   dentro dele, deslocamos o botão em direção ao cursor. Ao sair,
   ele volta suavemente ao lugar (via transition no CSS).
   ------------------------------------------------------------ */
window.DC.initMagnetic = function () {
  /* Se o usuário prefere menos movimento, não aplico o efeito */
  if (window.DC.reducedMotion) return;

  const magnets = document.querySelectorAll(".btn-magnetic");

  magnets.forEach((magnet) => {
    const strength = 0.4;   // quão longe o botão acompanha o mouse
    const inner = magnet.querySelector("span"); // conteúdo interno

    magnet.addEventListener("mousemove", (e) => {
      const rect = magnet.getBoundingClientRect();
      /* Distância do cursor até o CENTRO do botão */
      const relX = e.clientX - (rect.left + rect.width / 2);
      const relY = e.clientY - (rect.top + rect.height / 2);

      magnet.style.transform = `translate(${relX * strength}px, ${relY * strength}px)`;
      /* o texto interno se move um pouco mais = profundidade */
      if (inner) {
        inner.style.transform = `translate(${relX * strength * 0.35}px, ${relY * strength * 0.35}px)`;
      }
    });

    /* Ao sair, zera os deslocamentos (o CSS anima a volta) */
    magnet.addEventListener("mouseleave", () => {
      magnet.style.transform = "translate(0, 0)";
      if (inner) inner.style.transform = "translate(0, 0)";
    });
  });
};
