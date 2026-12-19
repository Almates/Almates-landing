// Hilos de datos alrededor de la demo. El puntero y el scroll cambian la curva.
(() => {
  const canvas = document.getElementById('scene');
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const hero = document.getElementById('inicio');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let width,
    height,
    time = 0,
    pointer = 0,
    offset = 0,
    last = 0,
    frame = 0,
    visible = true;
  function resize() {
    const ratio = Math.min(1.6, devicePixelRatio);
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    wake();
  }
  function draw(now) {
    frame = 0;
    if (!visible || document.hidden) return;
    const dt = last ? Math.min(0.08, (now - last) / 1000) : 0;
    if (!motion.matches && dt && dt < 0.032) {
      frame = requestAnimationFrame(draw);
      return;
    }
    last = now;
    if (!motion.matches) time += dt;
    offset += (pointer - offset) * Math.min(1, dt * 3);
    const speed = motion.matches ? 0 : scrollY / height;
    const tilt = motion.matches ? 0 : offset;
    const shift = Math.sin(time * 0.55) * 0.039 + speed * 0.17;
    ctx.clearRect(0, 0, width, height);
    const mobile = width <= 760;
    const color = ctx.createLinearGradient(0, 0, width, 0);
    color.addColorStop(0, '#2159df00');
    color.addColorStop(0.35, '#2066ed44');
    color.addColorStop(0.6, '#61aaffaa');
    color.addColorStop(0.86, '#266cff88');
    color.addColorStop(1, '#4da3ffe0');
    function point(x, band) {
      const y =
        (mobile ? 0.68 : 0.65) +
        0.24 * Math.sin(x * 4.9 + shift * 3.2) -
        0.07 * x +
        tilt * 0.065 +
        (0.3 + 0.19 * Math.sin(x * 7 + time * 0.4)) * (band - 0.5) +
        Math.cos(band * 3 + x * 9 + time * 0.75) * 0.075;
      return [x * width, (y + speed * 0.09) * height];
    }
    ctx.lineWidth = 1;
    ctx.strokeStyle = color;
    for (let j = 0; j < 39; j++) {
      const band = j / 38;
      ctx.beginPath();
      for (let i = 0; i <= 105; i++) ctx.lineTo(...point(i / 105, band));
      ctx.globalAlpha = 0.22 + 0.37 * Math.sin(Math.PI * band);
      ctx.stroke();
      if (j % 4 === 0) {
        const x = (j * 0.261 + 0.3 + time * (0.025 + j * 0.0009)) % 1;
        const [a, b] = point(x, band);
        ctx.globalAlpha = Math.min(1, x * 2);
        ctx.beginPath();
        ctx.arc(a, b, 1.9, 0, Math.PI * 2);
        ctx.fillStyle = '#a4dcff';
        ctx.fill();
      }
    }
    if (!motion.matches) wake();
  }
  function wake() {
    if (!frame && visible && !document.hidden) frame = requestAnimationFrame(draw);
  }
  hero.addEventListener('pointermove', (e) => {
    pointer = e.clientY / innerHeight - 0.5;
  });
  hero.addEventListener('pointerleave', () => {
    pointer = 0;
  });
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    wake();
  }).observe(hero);
  new ResizeObserver(resize).observe(hero);
  document.addEventListener('visibilitychange', wake);
  motion.addEventListener('change', wake);
  resize();
})();
