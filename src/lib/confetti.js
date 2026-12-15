/*
  Lluvia de estrellas de colores sobre un <canvas> de pantalla completa.

  Uso:
    const confetti = createConfetti(canvas, colores);
    confetti.burst();
    confetti.destroy();
*/
export function createConfetti(cv, colors = ['#ffd36b', '#ff5c8d', '#1f4fa0', '#7a3f22', '#ffffff']) {
  const cx = cv.getContext('2d');
  let bits = [], raf = 0;
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function size() { cv.width = window.innerWidth; cv.height = window.innerHeight; }
  window.addEventListener('resize', size);
  size();

  function star(r) {
    cx.beginPath();
    for (let i = 0; i < 10; i++) {
      const a = (i * Math.PI) / 5 - Math.PI / 2, q = i % 2 ? r / 2.3 : r;
      cx.lineTo(Math.cos(a) * q, Math.sin(a) * q);
    }
    cx.closePath();
    cx.fill();
  }

  function loop() {
    cx.clearRect(0, 0, cv.width, cv.height);
    bits = bits.filter((b) => b.y < cv.height + 20);
    for (const b of bits) {
      b.vy += 0.32; b.vx *= 0.99; b.x += b.vx; b.y += b.vy; b.a += 0.1;
      cx.save(); cx.translate(b.x, b.y); cx.rotate(b.a); cx.fillStyle = b.c; star(b.r); cx.restore();
    }
    raf = bits.length ? requestAnimationFrame(loop) : 0;
  }

  return {
    burst() {
      if (still) return;
      for (let i = 0; i < 120; i++) {
        bits.push({
          x: window.innerWidth / 2, y: window.innerHeight / 3,
          vx: (Math.random() - 0.5) * 13, vy: Math.random() * -13 - 4,
          r: Math.random() * 7 + 5, c: colors[i % colors.length], a: Math.random() * 6,
        });
      }
      if (!raf) loop();
    },
    destroy() {
      window.removeEventListener('resize', size);
      if (raf) cancelAnimationFrame(raf);
    },
  };
}
