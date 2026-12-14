// Fondo generativo permanente. No se destruye al navegar entre pantallas.
window.addEventListener("load", () => {
  const canvas = document.getElementById("hydra-canvas");
  try {
    const hydra = new Hydra({
      canvas,
      detectAudio: false,
      makeGlobal: true,
      autoLoop: true
    });

    // Podés experimentar cambiando las funciones, escalas y colores.
    osc(9, 0.04, 1.2)
      .color(1, 0.05, 0.35)
      .rotate(0, 0.08)
      .modulate(noise(2, 0.15), 0.25)
      .blend(
        osc(3, 0.08, 0.7).color(0.05, 0.1, 1).kaleid(4),
        0.35
      )
      .out();
  } catch (error) {
    console.error("No se pudo iniciar Hydra:", error);
    document.body.classList.add("hydra-error");
  }
});
