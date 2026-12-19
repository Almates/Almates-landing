// Partículas en dos planos. El lienzo no calcula la textura de luz en cada cuadro.
(() => {
  const canvas = document.querySelector('#scene');
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const field = canvas.parentElement;
  const media = matchMedia('(prefers-reduced-motion: reduce)');
  let w,
    h,
    particles = [],
    frame = 0,
    inView = false,
    previous = 0,
    time = 0;
  let mx = 0,
    my = 0,
    dx = 0,
    dy = 0;
  function measure() {
    const scale = Math.min(2, devicePixelRatio);
    w = canvas.clientWidth;
    h = canvas.clientHeight;
    canvas.width = w * scale;
    canvas.height = h * scale;
    ctx.scale(scale, scale);
    particles = Array.from({ length: Math.round((w * h) / 4150) }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: Math.random() ** 3,
      s: Math.random() * 6.28,
    }));
    render();
  }
  // La trayectoria sigue las dos primeras curvas de design/light.cjs.
  function pulse(direction, route, phase) {
    const width = w * (matchMedia('(max-width:760px)').matches ? 1.12 : 1) * 1.018;
    const t0 = direction * (1.13 - phase * 0.89);
    if (Math.abs(t0) < 0.35) return;
    const y = (t) =>
      route === 0
        ? 0.82 - 0.49 * t * t + 0.047 * Math.sin(7 * t) - 0.036 * Math.cos(12 * t) - 0.026 * t
        : 0.837 - 0.34 * t * t - 0.09 * Math.cos(6 * t) - 0.04 * Math.sin(9 * t);
    const x = (t) => w / 2 + (t * width) / 2 - dx * 11;
    const py = (t) => h / 2 + (y(t) - 0.5) * h * 1.018 - dy * 8;
    const tail = t0 + direction * 0.16;
    const beam = ctx.createLinearGradient(x(tail), py(tail), x(t0), py(t0));
    beam.addColorStop(0, 'rgba(54,133,255,0)');
    beam.addColorStop(0.8, '#79c0ff');
    beam.addColorStop(1, '#fff');
    ctx.save();
    ctx.globalAlpha = (route === 0 ? 0.88 : 0.58) * Math.min(1, (Math.abs(t0) - 0.35) * 5);
    ctx.beginPath();
    for (let i = 0; i <= 32; i++) {
      const t = tail + ((t0 - tail) * i) / 32;
      ctx.lineTo(x(t), py(t));
    }
    ctx.strokeStyle = beam;
    ctx.lineWidth = 1.25;
    ctx.shadowColor = '#60b7ff';
    ctx.shadowBlur = 7;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(x(t0), py(t0), 1.65, 0, Math.PI * 2);
    ctx.fillStyle = '#f1f9ff';
    ctx.fill();
    ctx.restore();
  }
  function render() {
    ctx.clearRect(0, 0, w, h);
    if (!media.matches) {
      pulse(-1, 0, ((time + 1) % 6) / 6);
      pulse(1, 0, ((time + 4.5) % 7) / 7);
      pulse(1, 1, (time % 5) / 5);
      pulse(-1, 1, ((time + 3.05) % 5.5) / 5.5);
    }
    ctx.fillStyle = '#ceebff';
    for (const p of particles) {
      const f = 0.25 + p.r * 0.75;
      const x = w * p.x + dx * 29 * f;
      const y = ((p.y * h - ((time * 5 * f) % h) + h) % h) + dy * 17 * f;
      const opacity = (0.35 + 0.2 * Math.sin(time + p.s)) * f;
      ctx.globalAlpha = opacity * Math.min(1, Math.abs(x / w - 0.5) * 3 + 0.12);
      ctx.beginPath();
      ctx.arc(x, y, 0.3 + 0.95 * p.r, 0, Math.PI * 2);
      ctx.fill();
      if (p.r > 0.84) {
        ctx.globalAlpha *= 0.42;
        ctx.fillRect(x - 5, y - 0.3, 10, 0.6);
        ctx.fillRect(x - 0.3, y - 5, 0.6, 10);
      }
    }
  }
  function tick(now) {
    frame = requestAnimationFrame(tick);
    if (now - previous < 31) return;
    time += Math.min(50, now - previous) * 0.001;
    previous = now;
    dx += (mx - dx) * 0.075;
    dy += (my - dy) * 0.075;
    field.style.setProperty('--pointer-x', -dx * 11 + 'px');
    field.style.setProperty('--pointer-y', -dy * 8 + 'px');
    render();
  }
  function toggle() {
    cancelAnimationFrame(frame);
    if (inView && !document.hidden && !media.matches) frame = requestAnimationFrame(tick);
    else if (media.matches) {
      field.removeAttribute('style');
      dx = dy = 0;
      render();
    }
  }
  new ResizeObserver(measure).observe(canvas);
  new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    toggle();
  }).observe(canvas);
  window.addEventListener(
    'pointermove',
    (e) => {
      if (!inView || media.matches || e.pointerType === 'touch') return;
      mx = e.clientX / innerWidth - 0.5;
      my = e.clientY / innerHeight - 0.5;
    },
    { passive: true },
  );
  document.addEventListener('visibilitychange', toggle);
  media.addEventListener('change', toggle);
})();
