import { useEffect, useRef } from 'react';
import { gsap, hasFinePointer, prefersReducedMotion } from '../../lib/gsap';
import './CursorTrail.css';

interface TrailPoint {
  x: number;
  y: number;
  time: number;
}

const INTERACTIVE_SELECTOR = 'a, button, [data-interactive]';
const TRAIL_LIFETIME_MS = 280;
const LERP_FACTOR = 0.14;

export default function CursorTrail() {
  const spotlightRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    // Ativo somente em desktop (pointer: fine + hover: hover) e sem reduced-motion
    if (!hasFinePointer() || prefersReducedMotion()) return;

    const spotlight = spotlightRef.current;
    const ring = ringRef.current;
    const canvas = canvasRef.current;
    if (!spotlight || !ring || !canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    const resizeCanvas = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resizeCanvas();

    let mouseX = -300;
    let mouseY = -300;
    let ringX = -300;
    let ringY = -300;
    let visible = false;
    let isHoveringInteractive = false;
    const points: TrailPoint[] = [];

    const setInteractiveState = (hovering: boolean) => {
      if (hovering === isHoveringInteractive) return;
      isHoveringInteractive = hovering;
      gsap.to(ring, {
        scale: hovering ? 38 / 26 : 1,
        borderColor: hovering ? 'rgba(225, 29, 46, 0.25)' : 'rgba(225, 29, 46, 0.65)',
        duration: 0.2,
        ease: 'power2.out',
        overwrite: 'auto',
      });
    };

    const onPointerMove = (e: PointerEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      if (!visible) {
        visible = true;
        ringX = mouseX;
        ringY = mouseY;
        spotlight.style.opacity = '1';
        ring.style.opacity = '1';
      }

      // Spotlight Carmesim segue direto via translate3d
      spotlight.style.transform = `translate3d(${mouseX - 130}px, ${mouseY - 130}px, 0)`;

      const now = performance.now();
      const last = points[points.length - 1];
      if (!last || Math.hypot(mouseX - last.x, mouseY - last.y) > 2) {
        points.push({ x: mouseX, y: mouseY, time: now });
        if (points.length > 42) points.shift();
      }

      const target = e.target as Element | null;
      setInteractiveState(Boolean(target && target.closest(INTERACTIVE_SELECTOR)));
    };

    const onPointerLeave = () => {
      visible = false;
      spotlight.style.opacity = '0';
      ring.style.opacity = '0';
      setInteractiveState(false);
    };

    const renderFrame = () => {
      const now = performance.now();

      // Anel de Precisão com inércia (lerp: 0.14) via translate3d
      if (visible) {
        ringX += (mouseX - ringX) * LERP_FACTOR;
        ringY += (mouseY - ringY) * LERP_FACTOR;
        ring.style.transform = `translate3d(${ringX - 13}px, ${ringY - 13}px, 0)`;
      }

      // Remove pontos expirados (> 280ms) para dissolver suavemente quando o mouse para
      while (points.length > 0 && now - points[0].time > TRAIL_LIFETIME_MS) {
        points.shift();
      }

      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      if (points.length > 1) {
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';

        for (let i = 1; i < points.length; i++) {
          const p0 = points[i - 1];
          const p1 = points[i];
          const age = now - p1.time;
          const life = Math.max(0, 1 - age / TRAIL_LIFETIME_MS);
          const ratio = i / (points.length - 1);
          const factor = life * ratio;

          const width = 2.5 * factor;
          const alpha = 0.75 * factor;
          if (width <= 0.05 || alpha <= 0.01) continue;

          ctx.beginPath();
          ctx.moveTo(p0.x, p0.y);
          ctx.lineTo(p1.x, p1.y);
          ctx.strokeStyle = `rgba(225, 29, 46, ${alpha.toFixed(3)})`;
          ctx.lineWidth = width;
          ctx.stroke();
        }
      }
    };

    gsap.ticker.add(renderFrame);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('pointerleave', onPointerLeave);
    window.addEventListener('resize', resizeCanvas, { passive: true });

    return () => {
      gsap.ticker.remove(renderFrame);
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('pointerleave', onPointerLeave);
      window.removeEventListener('resize', resizeCanvas);
    };
  }, []);

  return (
    <div className="cursor-trail-layer" aria-hidden="true">
      <div className="cursor-spotlight" ref={spotlightRef} />
      <canvas className="cursor-trail-canvas" ref={canvasRef} />
      <div className="cursor-precision-ring" ref={ringRef} />
    </div>
  );
}
