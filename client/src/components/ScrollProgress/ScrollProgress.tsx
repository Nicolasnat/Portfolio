import { useEffect, useRef, useState } from 'react';
import { gsap, ScrollTrigger } from '../../lib/gsap';

export default function ScrollProgress() {
  const progressRef = useRef<HTMLDivElement | null>(null);
  const [, setScrolled] = useState(0);

  useEffect(() => {
    const el = progressRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      gsap.to(el, {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: 'body',
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.3,
          onUpdate: (self) => setScrolled(self.progress),
        },
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <div className="scroll-progress" ref={progressRef} aria-hidden="true" />
  );
}
