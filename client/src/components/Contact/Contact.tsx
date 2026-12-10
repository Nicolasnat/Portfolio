import { useEffect, useRef, useState } from 'react';
import { EDITORIAL_EASE, gsap } from '../../lib/gsap';
import './Contact.css';

const EMAIL = 'nicolas.natario0@gmail.com';

export default function Contact() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();

    mm.add(
      {
        motion: '(prefers-reduced-motion: no-preference)',
        reduce: '(prefers-reduced-motion: reduce)',
      },
      (context) => {
        const { reduce } = context.conditions ?? {};
        const topRule = section.querySelector('.contact-top-rule');
        const inner = section.querySelector('.contact-inner');

        if (reduce) {
          gsap.fromTo(
            inner,
            { opacity: 0 },
            { opacity: 1, duration: 0.35, scrollTrigger: { trigger: section, start: 'top 85%', once: true } }
          );
          return;
        }

        if (topRule) {
          gsap.fromTo(
            topRule,
            { scaleX: 0 },
            {
              scaleX: 1,
              duration: 0.6,
              ease: EDITORIAL_EASE,
              scrollTrigger: { trigger: section, start: 'top 85%', once: true },
            }
          );
        }

        if (inner) {
          gsap.fromTo(
            inner,
            { y: 20, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.56,
              ease: EDITORIAL_EASE,
              clearProps: 'transform',
              scrollTrigger: { trigger: section, start: 'top 85%', once: true },
            }
          );
        }
      }
    );

    return () => {
      mm.revert();
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = EMAIL;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }

    setCopied(true);
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => {
      setCopied(false);
      timerRef.current = null;
    }, 2000);
  };

  return (
    <section className="contact-section" id="contato" ref={sectionRef}>
      <div className="contact-top-rule" aria-hidden="true" />
      <div className="contact-ellipse" aria-hidden="true" />

      <div className="contact-inner container">
        <h2 className="contact-display">
          VAMOS CONSTRUIR
          <br />
          JUNTOS
        </h2>

        <a
          href={`mailto:${EMAIL}`}
          className="btn-crimson contact-cta"
        >
          <span>Entrar em contato</span>
          <span className="btn-crimson-badge" aria-hidden="true">
            <span className="btn-crimson-arrow">↗</span>
          </span>
        </a>

        <div className="contact-center-grid">
          <div className="contact-meta contact-meta--left">
            <span className="contact-meta-label">HORÁRIO LOCAL</span>
            <span className="contact-meta-value">Recife, PE · BRT (UTC-3)</span>
          </div>

          <div className="contact-portrait-card" aria-label="Retrato pessoal de Nicolas Natário">
            <div className="contact-portrait-ellipse" aria-hidden="true" />
            <div className="contact-silhouette" aria-hidden="true">
              <div className="contact-silhouette-head" />
              <div className="contact-silhouette-body" />
            </div>
            <span className="contact-portrait-caption">
              RETRATO
              <br />
              PESSOAL
            </span>
          </div>

          <div className="contact-meta contact-meta--right">
            <span className="contact-meta-label">ESCREVA PARA</span>
            <button
              type="button"
              className="contact-meta-value contact-email-btn"
              onClick={handleCopyEmail}
              title="Clique para copiar o e-mail"
            >
              <span>{EMAIL}</span>
              {copied && (
                <span className="contact-copied-badge" role="status" aria-live="polite">
                  ✓ Copiado
                </span>
              )}
            </button>
          </div>
        </div>

        <nav className="contact-socials" aria-label="Links sociais">
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-social-link"
          >
            GITHUB <span aria-hidden="true">↗</span>
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-social-link"
          >
            LINKEDIN <span aria-hidden="true">↗</span>
          </a>
          <button
            type="button"
            className="contact-social-link"
            onClick={handleCopyEmail}
          >
            {copied ? '✓ COPIADO' : 'E-MAIL ↗'}
          </button>
        </nav>
      </div>
    </section>
  );
}
