import { useEffect, useRef, useState } from 'react';
import { gsap, ScrollTrigger } from '../../lib/gsap';

const navItems = [
  { id: 'sobre', label: 'Sobre' },
  { id: 'projetos', label: 'Projetos' },
  { id: 'trajetoria', label: 'Trajetória' },
  { id: 'contato', label: 'Contato' },
];

export default function FloatingNav() {
  const [activeId, setActiveId] = useState<string>('');

  useEffect(() => {
    const ctx = gsap.context(() => {
      navItems.forEach((item) => {
        ScrollTrigger.create({
          trigger: `#${item.id}`,
          start: 'top 25%',
          end: 'bottom 25%',
          onEnter: () => setActiveId(item.id),
          onEnterBack: () => setActiveId(item.id),
          onLeave: () => {
            if (activeId === item.id) setActiveId('');
          },
          onLeaveBack: () => {
            if (activeId === item.id) setActiveId('');
          },
        });
      });
    });

    return () => ctx.revert();
  }, [activeId]);

  return (
    <nav className="floating-nav" aria-label="Navegação rápida">
      {navItems.map((item) => (
        <button
          key={item.id}
          type="button"
          className={`floating-pill ${activeId === item.id ? 'active' : ''}`}
          aria-label={item.label}
          aria-current={activeId === item.id ? 'location' : undefined}
          onClick={() => {
            const el = document.getElementById(item.id);
            if (el) {
              el.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
          }}
        >
          <span className="dot" aria-hidden="true" />
        </button>
      ))}
    </nav>
  );
}
