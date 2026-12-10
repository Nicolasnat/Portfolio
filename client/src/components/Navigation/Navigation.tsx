import { useState, useEffect } from 'react';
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
  const [activeSection, setActiveSection] = useState<string>('');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);

      const scrollPos = window.scrollY + window.innerHeight * 0.35;
      let current = '';

      for (const item of links) {
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= scrollPos) {
          current = item.id;
        }
      }

      if (window.scrollY < 200) {
        current = '';
      }

      setActiveSection(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
    setOpen(false);
  };

  return (
    <header className={`navigation ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-container container">
        <a
          href="#inicio"
          className="nav-brand"
          aria-label="Nicolas Natário — Início"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        >
          <span className="nav-brand-text">NN</span>
          <span className="nav-brand-dot" aria-hidden="true" />
        </a>

        <nav className="nav-pill" aria-label="Navegação principal">
          <ul className="nav-pill-list">
            {links.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className={`nav-pill-link ${isActive ? 'is-active' : ''}`}
                    aria-current={isActive ? 'location' : undefined}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo(item.href);
                    }}
                  >
                    {item.label}
                    <span className="nav-pill-active-dot" aria-hidden="true" />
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
            Ver CV
          </a>
        </nav>

        <div className="nav-actions">
          <a
            href="#contato"
            className="btn-crimson nav-cta"
            onClick={(e) => {
              e.preventDefault();
              scrollTo('#contato');
            }}
          >
            <span>Entrar em contato</span>
            <span className="btn-crimson-badge" aria-hidden="true">
              <span className="btn-crimson-arrow">↗</span>
            </span>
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
          </button>
        </div>
      </div>

      {open && (
        <div className="nav-mobile-overlay" onClick={() => setOpen(false)}>
          <div className="nav-mobile-menu" onClick={(e) => e.stopPropagation()}>
            <ul>
              {links.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className={activeSection === item.id ? 'is-active' : ''}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo(item.href);
                    }}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="/cv.pdf"
                  className="nav-mobile-cv"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Ver CV
                </a>
              </li>
            </ul>
            <a
              href="#contato"
              className="btn-crimson"
              onClick={(e) => {
                e.preventDefault();
                scrollTo('#contato');
              }}
            >
              <span>Entrar em contato</span>
              <span className="btn-crimson-badge" aria-hidden="true">
                <span className="btn-crimson-arrow">↗</span>
              </span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
