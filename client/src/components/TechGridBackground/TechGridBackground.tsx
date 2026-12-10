import { useEffect, useRef } from 'react';
import { gsap, STANDARD_EASE } from '../../lib/gsap';
import './TechGridBackground.css';

export default function TechGridBackground() {
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const traceA = root.querySelector('.tech-trace--a');
      const traceB = root.querySelector('.tech-trace--b');
      const traceC = root.querySelector('.tech-trace--c');

      // Feixe A — trilho vertical esquerdo (6.8s)
      if (traceA) {
        const tlA = gsap.timeline({ repeat: -1, repeatDelay: 0.6 });
        tlA
          .fromTo(
            traceA,
            { yPercent: -120, opacity: 0 },
            { yPercent: 180, opacity: 1, duration: 3.4, ease: STANDARD_EASE, force3D: true }
          )
          .to(traceA, {
            yPercent: 480,
            opacity: 0,
            duration: 3.4,
            ease: STANDARD_EASE,
            force3D: true,
          });
      }

      // Feixe B — trilho horizontal superior (7.6s)
      if (traceB) {
        const tlB = gsap.timeline({ repeat: -1, delay: 1.8, repeatDelay: 0.9 });
        tlB
          .fromTo(
            traceB,
            { xPercent: -120, opacity: 0 },
            { xPercent: 220, opacity: 1, duration: 3.8, ease: STANDARD_EASE, force3D: true }
          )
          .to(traceB, {
            xPercent: 540,
            opacity: 0,
            duration: 3.8,
            ease: STANDARD_EASE,
            force3D: true,
          });
      }

      // Feixe C — trilho vertical direito (8.6s)
      if (traceC) {
        const tlC = gsap.timeline({ repeat: -1, delay: 3.2, repeatDelay: 0.4 });
        tlC
          .fromTo(
            traceC,
            { yPercent: 460, opacity: 0 },
            { yPercent: 160, opacity: 1, duration: 4.3, ease: STANDARD_EASE, force3D: true }
          )
          .to(traceC, {
            yPercent: -140,
            opacity: 0,
            duration: 4.3,
            ease: STANDARD_EASE,
            force3D: true,
          });
      }
    });

    return () => mm.revert();
  }, []);

  return (
    <div className="tech-grid-bg" ref={rootRef} aria-hidden="true">
      <div className="tech-grid-mesh" />
      <div className="tech-grid-diagonal" />

      <div className="tech-rail tech-rail--left">
        <span className="tech-trace tech-trace--v tech-trace--a" />
      </div>

      <div className="tech-rail tech-rail--top">
        <span className="tech-trace tech-trace--h tech-trace--b" />
      </div>

      <div className="tech-rail tech-rail--right">
        <span className="tech-trace tech-trace--v tech-trace--c" />
      </div>
    </div>
  );
}
