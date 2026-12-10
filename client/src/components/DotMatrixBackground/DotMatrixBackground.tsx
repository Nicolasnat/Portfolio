import { useEffect, useRef } from 'react';
import { hasFinePointer, prefersReducedMotion } from '../../lib/gsap';
import './DotMatrixBackground.css';

const LERP_FACTOR = 0.18;

export default function DotMatrixBackground() {
  const reactiveRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    // Ativo apenas em desktop (pointer: fine + hover: hover) e sem reduced-motion
    if (!hasFinePointer() || prefersReducedMotion()) return;

    const reactiveLayer = reactiveRef.current;
    if (!reactiveLayer) return;

    let targetX = -400;
    let targetY = -400;
    let currentX = -400;
    let currentY = -400;
    let isPointerActive = false;
    let rafId = 0;

    const tick = () => {
      rafId = window.requestAnimationFrame(tick);

      if (!isPointerActive) return;

      currentX += (targetX - currentX) * LERP_FACTOR;
      currentY += (targetY - currentY) * LERP_FACTOR;

      reactiveLayer.style.setProperty('--dot-x', `${currentX.toFixed(1)}px`);
      reactiveLayer.style.setProperty('--dot-y', `${currentY.toFixed(1)}px`);
    };

    const onPointerMove = (e: PointerEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;

      if (!isPointerActive) {
        isPointerActive = true;
        currentX = targetX;
        currentY = targetY;
        reactiveLayer.style.setProperty('--dot-x', `${currentX}px`);
        reactiveLayer.style.setProperty('--dot-y', `${currentY}px`);
        reactiveLayer.style.opacity = '1';
      }
    };

    const onPointerLeave = () => {
      isPointerActive = false;
      reactiveLayer.style.opacity = '0';
    };

    rafId = window.requestAnimationFrame(tick);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('pointerleave', onPointerLeave);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('pointerleave', onPointerLeave);
    };
  }, []);

  return (
    <>
      <div className="dot-matrix-bg" aria-hidden="true">
        {/* 1. Grid base de dots finos em rgba(248, 248, 246, 0.06) */}
        <div className="dot-matrix-base" />

        {/* Clusters de seção em #E11D2E opacity: 0.4 */}
        <div className="dot-matrix-cluster dot-matrix-cluster--top" />
        <div className="dot-matrix-cluster dot-matrix-cluster--mid" />

        {/* Camada reativa: máscara radial 240px seguindo ponteiro com lerp 0.18 */}
        <div className="dot-matrix-reactive" ref={reactiveRef} />
      </div>

      {/* 2. Textura Film Grain Global (SVG noise finíssimo, opacity 0.035) */}
      <svg className="film-grain-overlay" aria-hidden="true">
        <filter id="proposal-d-film-grain">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.82"
            numOctaves="3"
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#proposal-d-film-grain)" />
      </svg>
    </>
  );
}
