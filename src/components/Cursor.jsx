import { useEffect, useRef } from 'react';
import { useFinePointer } from '../hooks/useMediaQuery.js';
import { useReducedMotion } from 'framer-motion';

// Subtle ring + dot cursor. Only on desktop pointers, off for reduced motion.
export default function Cursor() {
  const fine = useFinePointer();
  const reduce = useReducedMotion();
  const ring = useRef(null);
  const dot = useRef(null);

  useEffect(() => {
    if (!fine || reduce) return undefined;
    document.documentElement.classList.add('has-cursor');

    let tx = -100, ty = -100, rx = -100, ry = -100, scale = 1, raf;
    const move = (e) => {
      tx = e.clientX;
      ty = e.clientY;
      if (dot.current) dot.current.style.transform = `translate(${tx}px, ${ty}px)`;
      const t = e.target;
      const interactive = t.closest && t.closest('a, button, input, textarea, [data-cursor="hover"]');
      scale = interactive ? 1.7 : 1;
    };
    const loop = () => {
      rx += (tx - rx) * 0.18;
      ry += (ty - ry) * 0.18;
      if (ring.current) ring.current.style.transform = `translate(${rx - 17}px, ${ry - 17}px) scale(${scale})`;
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener('mousemove', move, { passive: true });
    raf = requestAnimationFrame(loop);
    return () => {
      document.documentElement.classList.remove('has-cursor');
      window.removeEventListener('mousemove', move);
      cancelAnimationFrame(raf);
    };
  }, [fine, reduce]);

  if (!fine || reduce) return null;
  return (
    <>
      <div ref={ring} className="cursor" aria-hidden="true" />
      <div ref={dot} className="cursor__dot" aria-hidden="true" />
    </>
  );
}
