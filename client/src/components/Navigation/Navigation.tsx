import { useCallback, useEffect, useRef, useState } from 'react';
import { EDITORIAL_EASE, gsap, prefersReducedMotion, ScrollTrigger } from '../../lib/gsap';
import './Navigation.css';

const links = [
  { id: 'sobre', href: '#sobre', label: 'Sobre' },
  { id: 'projetos', href: '#projetos', label: 'Projetos' },
  { id: 'trajetoria', href: '#trajetoria', label: 'Trajetória' },
  { id: 'contato', href: '#contato', label: 'Contato' },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>('');
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const pillRef = useRef<HTMLElement | null>(null);
  const capsuleRef = useRef<HTMLDivElement | null>(null);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const mobileOverlayRef = useRef<HTMLDivElement | null>(null);
  const mobileLinksRef = useRef<HTMLUListElement | null>(null);

  // Move a cápsula deslizante interna via GSAP para o link alvo
  const moveCapsuleTo = useCallback((targetId: string | null, immediate = false) => {
    const capsule = capsuleRef.current;
    const pill = pillRef.current;
    if (!capsule || !pill) return;

    if (!targetId) {
      if (immediate || prefersReducedMotion()) {
        gsap.set(capsule, { opacity: 0 });
      } else {
        gsap.to(capsule, { opacity: 0, duration: 0.2, ease: 'power2.out', overwrite: 'auto' });
      }
      return;
    }

    const linkEl = linkRefs.current[targetId];
    if (!linkEl) return;

    const pillRect = pill.getBoundingClientRect();
    const linkRect = linkEl.getBoundingClientRect();
    const x = linkRect.left - pillRect.left;
    const width = linkRect.width;

    if (immediate || prefersReducedMotion()) {
      gsap.set(capsule, { x, width, opacity: 1 });
    } else {
      gsap.to(capsule, {
        x,
        width,
        opacity: 1,
        duration: 0.28,
        ease: EDITORIAL_EASE,
        force3D: true,
        overwrite: 'auto',
      });
    }
  }, []);

  // Scroll Spy com GSAP ScrollTrigger + estado scrolled da topbar
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    const triggers: ScrollTrigger[] = [];

    links.forEach((item) => {
      const target = document.getElementById(item.id);
      if (!target) return;

      const st = ScrollTrigger.create({
        trigger: target,
        start: 'top 42%',
        end: 'bottom 42%',
        onEnter: () => setActiveId(item.id),
        onEnterBack: () => setActiveId(item.id),
      });
      triggers.push(st);
    });

    // Limpa estado ativo ao voltar para o topo (#inicio)
    const heroEl = document.getElementById('inicio');
    if (heroEl) {
      triggers.push(
        ScrollTrigger.create({
          trigger: heroEl,
          start: 'top top',
          end: 'bottom 45%',
          onEnter: () => setActiveId(''),
          onEnterBack: () => setActiveId(''),
        })
      );
    }

    return () => {
      window.removeEventListener('scroll', onScroll);
      triggers.forEach((t) => t.kill());
    };
  }, []);

  // Sincroniza cápsula deslizante com hover ou seção ativa do Scroll Spy
  useEffect(() => {
    const target = hoveredId ?? (activeId || null);
    moveCapsuleTo(target);
  }, [hoveredId, activeId, moveCapsuleTo]);

  // Recalcula posição da cápsula em resize
  useEffect(() => {
    const onResize = () => {
      const target = hoveredId ?? (activeId || null);
      moveCapsuleTo(target, true);
    };
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, [hoveredId, activeId, moveCapsuleTo]);

  // Animação GSAP do overlay mobile (240ms ease-out + stagger 50ms nos links)
  useEffect(() => {
    if (!open) return;
    const overlay = mobileOverlayRef.current;
    const list = mobileLinksRef.current;
    const reduced = prefersReducedMotion();

    const ctx = gsap.context(() => {
      if (overlay) {
        gsap.fromTo(
          overlay,
          { opacity: 0 },
          { opacity: 1, duration: 0.24, ease: 'power2.out' }
        );
      }

      if (list) {
        const items = list.querySelectorAll('.nav-mobile-item');
        gsap.fromTo(
          items,
          reduced ? { opacity: 0 } : { y: 16, opacity: 0 },
          reduced
            ? { opacity: 1, duration: 0.2, ease: 'power2.out' }
            : {
                y: 0,
                opacity: 1,
                duration: 0.32,
                stagger: 0.05,
                ease: EDITORIAL_EASE,
                force3D: true,
              }
        );
      }
    });

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      ctx.revert();
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
    setOpen(false);
  };

  const handlePillMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const pill = pillRef.current;
    if (!pill) return;
    const rect = pill.getBoundingClientRect();
    const x = e.clientX - rect.left;
    pill.style.setProperty('--nav-x', `${x.toFixed(1)}px`);
  };

  return (
    <header className={`navigation ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-container container">
        {/* Esquerda: Monograma NN (Anton 28px) + quadrado 7×7px #E11D2E */}
        <a
          href="#inicio"
          className="nav-brand"
          aria-label="Nicolas Natário — Início"
          onClick={(e) => {
            e.preventDefault();
            scrollTo('#inicio');
          }}
        >
          <span className="nav-brand-text">NN</span>
          <span className="nav-brand-dot" aria-hidden="true" />
        </a>

        {/* Centro: Floating Pill com vidro fosco, Border Spotlight e Cápsula Deslizante */}
        <nav
          ref={pillRef}
          className="nav-pill"
          aria-label="Navegação principal"
          onMouseMove={handlePillMouseMove}
          onMouseLeave={() => setHoveredId(null)}
        >
          {/* Cápsula deslizante interna + filete carmesim na base */}
          <div className="nav-capsule" ref={capsuleRef} aria-hidden="true">
            <span className="nav-capsule-line" />
          </div>

          <ul className="nav-pill-list">
            {links.map((item) => {
              const isActive = activeId === item.id;
              const isHighlighted = hoveredId ? hoveredId === item.id : isActive;
              return (
                <li key={item.href}>
                  <a
                    ref={(el) => {
                      linkRefs.current[item.id] = el;
                    }}
                    href={item.href}
                    className={`nav-pill-link ${isHighlighted ? 'is-active' : ''}`}
                    aria-current={isActive ? 'location' : undefined}
                    onMouseEnter={() => setHoveredId(item.id)}
                    onFocus={() => setHoveredId(item.id)}
                    onBlur={() => setHoveredId(null)}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo(item.href);
                    }}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>

          <span className="nav-pill-divider" aria-hidden="true" />

          <a
            href="/cv.pdf"
            className="nav-pill-cv"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>Ver CV</span>
            <span className="nav-pill-cv-arrow" aria-hidden="true">↗</span>
          </a>
        </nav>

        {/* Direita: CTA Pill Desktop + Compact Mobile Actions */}
        <div className="nav-actions">
          <a
            href="#contato"
            className="nav-cta-pill"
            onClick={(e) => {
              e.preventDefault();
              scrollTo('#contato');
            }}
          >
            <span className="nav-cta-label">Entrar em contato</span>
            <span className="nav-cta-badge" aria-hidden="true">
              <span className="nav-cta-arrow">↗</span>
            </span>
          </a>

          <a
            href="#contato"
            className="nav-mobile-cta"
            onClick={(e) => {
              e.preventDefault();
              scrollTo('#contato');
            }}
          >
            CONTATO ↗
          </a>

          <button
            type="button"
            className={`nav-toggle ${open ? 'is-open' : ''}`}
            aria-label={open ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={open}
            onClick={() => setOpen((prev) => !prev)}
          >
            <span className="bar" />
            <span className="bar" />
            <span className="bar" />
          </button>
        </div>
      </div>

      {/* Mobile Overlay (≤ 768px) */}
      {open && (
        <div
          ref={mobileOverlayRef}
          className="nav-mobile-overlay"
          onClick={() => setOpen(false)}
        >
          <div className="nav-mobile-menu" onClick={(e) => e.stopPropagation()}>
            <ul ref={mobileLinksRef}>
              {links.map((item) => (
                <li key={item.href} className="nav-mobile-item">
                  <a
                    href={item.href}
                    className={`nav-mobile-link ${activeId === item.id ? 'is-active' : ''}`}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo(item.href);
                    }}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li className="nav-mobile-item">
                <a
                  href="/cv.pdf"
                  className="nav-mobile-cv"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Ver CV ↗
                </a>
              </li>
            </ul>
          </div>
        </div>
      )}
    </header>
  );
}
