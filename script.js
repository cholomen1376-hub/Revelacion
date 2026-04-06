document.addEventListener("DOMContentLoaded", () => {

  // 🎉 ANIMACIÓN AL ENTRAR
  document.body.style.opacity = 0;

  setTimeout(() => {
    document.body.style.transition = "opacity 1.5s";
    document.body.style.opacity = 1;
  }, 200);

  // ⏳ CUENTA REGRESIVA
  const fechaEvento = new Date("May 20, 2026 17:00:00").getTime();
  const contadorElemento = document.getElementById("contador");

  if (contadorElemento) {
    setInterval(() => {
      const ahora = new Date().getTime();
      const diferencia = fechaEvento - ahora;

      if (diferencia <= 0) {
        contadorElemento.innerText = "🎉 ¡Es hoy! 🎉";
        return;
      }

      const dias = Math.floor(diferencia / (1000 * 60 * 60 * 24));
      const horas = Math.floor((diferencia % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutos = Math.floor((diferencia % (1000 * 60 * 60)) / (1000 * 60));

      contadorElemento.innerText =
        `Faltan ${dias} días ${horas} horas ${minutos} minutos`;
    }, 1000);
  }

  // 🎊 CONFETTI AUTOMÁTICO
  if (typeof confetti === "function") {
    setTimeout(() => {
      confetti({
        particleCount: 150,
        spread: 100,
        origin: { y: 0.6 }
      });
    }, 800);
  }

});

// 🎉 CONFETTI AL PRESIONAR BOTÓN
function lanzarConfetti() {
  if (typeof confetti === "function") {
    confetti({
      particleCount: 200,
      spread: 120
    });
  }
}