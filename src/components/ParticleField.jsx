import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';
import { useIsMobile } from '../hooks/useMediaQuery.js';

// Lightweight canvas field: soft dots + faint links, gently repelled by the pointer.
// Also drifts a few floating code glyphs. Paused when off-screen or tab hidden.
const GLYPHS = ['</>', '{ }', '( )', '#', '=>', '[ ]'];
const DEFAULT_COLORS = ['#F3D982', '#C77C59', '#F5EBCB'];

export default function ParticleField({ colors = DEFAULT_COLORS }) {
  const canvasRef = useRef(null);
  const reduce = useReducedMotion();
  const mobile = useIsMobile();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || reduce) return undefined;
    const ctx = canvas.getContext('2d');
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 0, h = 0, raf, running = true, visible = true;
    const mouse = { x: -999, y: -999 };

    const count = mobile ? 18 : 46;
    const glyphCount = mobile ? 3 : 6;
    let dots = [];
    let glyphs = [];

    const rand = (a, b) => a + Math.random() * (b - a);

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      w = r.width;
      h = r.height;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      dots = Array.from({ length: count }, () => ({
        x: rand(0, w), y: rand(0, h), vx: rand(-0.12, 0.12), vy: rand(-0.12, 0.12),
        r: rand(1.2, 2.6), c: colors[Math.floor(Math.random() * colors.length)],
      }));
      glyphs = Array.from({ length: glyphCount }, (_, i) => ({
        x: rand(0, w), y: rand(0, h), vy: rand(-0.12, -0.04), t: GLYPHS[i % GLYPHS.length],
        s: rand(14, 22), a: rand(0.12, 0.24),
      }));
    };

    const draw = () => {
      if (!running) return;
      raf = requestAnimationFrame(draw);
      if (!visible) return;
      ctx.clearRect(0, 0, w, h);

      for (const d of dots) {
        d.x += d.vx; d.y += d.vy;
        if (d.x < 0 || d.x > w) d.vx *= -1;
        if (d.y < 0 || d.y > h) d.vy *= -1;
        const dx = d.x - mouse.x, dy = d.y - mouse.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 110) {
          d.x += (dx / dist) * 1.1;
          d.y += (dy / dist) * 1.1;
        }
        ctx.globalAlpha = 0.65;
        ctx.fillStyle = d.c;
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!mobile) {
        ctx.lineWidth = 0.6;
        for (let i = 0; i < dots.length; i++) {
          for (let j = i + 1; j < dots.length; j++) {
            const a = dots[i], b = dots[j];
            const dist = Math.hypot(a.x - b.x, a.y - b.y);
            if (dist < 100) {
              ctx.globalAlpha = (1 - dist / 100) * 0.22;
              ctx.strokeStyle = '#F5EBCB';
              ctx.beginPath();
              ctx.moveTo(a.x, a.y);
              ctx.lineTo(b.x, b.y);
              ctx.stroke();
            }
          }
        }
      }

      ctx.font = '500 16px "Inter Variable", monospace';
      for (const g of glyphs) {
        g.y += g.vy;
        if (g.y < -30) { g.y = h + 20; g.x = rand(0, w); }
        ctx.globalAlpha = g.a;
        ctx.fillStyle = '#F5EBCB';
        ctx.font = `500 ${g.s}px ui-monospace, "SF Mono", Menlo, monospace`;
        ctx.fillText(g.t, g.x, g.y);
      }
      ctx.globalAlpha = 1;
    };

    const onMove = (e) => {
      const r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
    };
    const onLeave = () => { mouse.x = -999; mouse.y = -999; };
    const onVis = () => { visible = !document.hidden; };

    resize();
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
    io.observe(canvas);
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    canvas.parentElement.addEventListener('mousemove', onMove);
    canvas.parentElement.addEventListener('mouseleave', onLeave);
    document.addEventListener('visibilitychange', onVis);
    draw();

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      canvas.parentElement?.removeEventListener('mousemove', onMove);
      canvas.parentElement?.removeEventListener('mouseleave', onLeave);
      document.removeEventListener('visibilitychange', onVis);
    };
  }, [reduce, mobile, colors]);

  return <canvas ref={canvasRef} className="particles" aria-hidden="true" />;
}
