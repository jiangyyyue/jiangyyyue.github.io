/**
 * Subtle Kinetic Neural Constellation Background
 * Designed for low visual noise and refined cyber-editorial depth.
 */
(function initAmbientCanvas() {
  const canvas = document.getElementById("ambientCanvas");
  if (!canvas) return;

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced) return;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);
  let particles = [];
  const mouse = { x: -9999, y: -9999 };

  function getPalette() {
    const isLight = document.documentElement.getAttribute("data-theme") === "light";
    return isLight
      ? {
          nodeA: "rgba(2, 132, 199, 0.42)",
          nodeB: "rgba(192, 38, 211, 0.35)",
          line: "rgba(2, 132, 199, ",
        }
      : {
          nodeA: "rgba(0, 229, 255, 0.48)",
          nodeB: "rgba(236, 72, 153, 0.42)",
          line: "rgba(0, 229, 255, ",
        };
  }

  function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const count = Math.min(54, Math.max(24, Math.floor((width * height) / 28000)));
    particles = Array.from({ length: count }, (_, idx) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.28,
      vy: (Math.random() - 0.5) * 0.28,
      r: Math.random() * 1.6 + 0.8,
      alt: idx % 3 === 0,
    }));
  }

  function step() {
    ctx.clearRect(0, 0, width, height);
    const palette = getPalette();
    const maxDist = 148;

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];

      // Subtle mouse repulsion
      const dxm = p.x - mouse.x;
      const dym = p.y - mouse.y;
      const dm = Math.hypot(dxm, dym);
      if (dm < 120 && dm > 0.01) {
        const push = ((120 - dm) / 120) * 0.04;
        p.vx += (dxm / dm) * push;
        p.vy += (dym / dm) * push;
      }

      // Gentle damping
      p.vx *= 0.992;
      p.vy *= 0.992;
      if (Math.hypot(p.vx, p.vy) < 0.08) {
        p.vx += (Math.random() - 0.5) * 0.02;
        p.vy += (Math.random() - 0.5) * 0.02;
      }

      p.x += p.vx;
      p.y += p.vy;

      if (p.x < -10) p.x = width + 10;
      if (p.x > width + 10) p.x = -10;
      if (p.y < -10) p.y = height + 10;
      if (p.y > height + 10) p.y = -10;

      // Connect nearby nodes
      for (let j = i + 1; j < particles.length; j++) {
        const q = particles[j];
        const dist = Math.hypot(p.x - q.x, p.y - q.y);
        if (dist < maxDist) {
          const alpha = (1 - dist / maxDist) * 0.14;
          ctx.beginPath();
          ctx.strokeStyle = `${palette.line}${alpha.toFixed(3)})`;
          ctx.lineWidth = 0.8;
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.stroke();
        }
      }

      ctx.beginPath();
      ctx.fillStyle = p.alt ? palette.nodeB : palette.nodeA;
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    }

    requestAnimationFrame(step);
  }

  window.addEventListener("resize", resize);
  window.addEventListener("mousemove", (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });
  window.addEventListener("mouseleave", () => {
    mouse.x = -9999;
    mouse.y = -9999;
  });

  resize();
  requestAnimationFrame(step);
})();
