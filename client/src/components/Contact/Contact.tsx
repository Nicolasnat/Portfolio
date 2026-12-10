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
        const stageLights = section.querySelectorAll('.contact-stage-light, .contact-portrait-aura');
        const ringOuter = section.querySelector('.contact-ring--outer');
        const ringInner = section.querySelector('.contact-ring--inner');
        const displayLines = section.querySelectorAll('.contact-display-line');
        const restContent = section.querySelectorAll('.contact-cta, .contact-center-grid, .contact-socials');

        if (reduce) {
          gsap.fromTo(
            [...stageLights, ...displayLines, ...restContent],
            { opacity: 0 },
            { opacity: 1, duration: 0.4, scrollTrigger: { trigger: section, start: 'top 85%', once: true } }
          );
          return;
        }

        // Aura & Palco Rodapé: opacity(0 → 1) ao entrar na viewport, 800ms ease-out, once: true
        if (stageLights.length > 0) {
          gsap.fromTo(
            stageLights,
            { opacity: 0 },
            {
              opacity: 1,
              duration: 0.8,
              ease: 'power2.out',
              scrollTrigger: { trigger: section, start: 'top 85%', once: true },
            }
          );
        }

        // Anéis Concêntricos Rodapé: Externo 0→360deg (70s) · Interno 360→0deg (50s)
        if (ringOuter) {
          gsap.fromTo(
            ringOuter,
            { rotation: 0 },
            { rotation: 360, duration: 70, ease: 'none', repeat: -1, force3D: true }
          );
        }

        if (ringInner) {
          gsap.fromTo(
            ringInner,
            { rotation: 360 },
            { rotation: 0, duration: 50, ease: 'none', repeat: -1, force3D: true }
          );
        }

        if (topRule) {
          gsap.fromTo(
            topRule,
            { scaleX: 0 },
            {
              scaleX: 1,
              duration: 0.48,
              ease: EDITORIAL_EASE,
              scrollTrigger: { trigger: section, start: 'top 85%', once: true },
            }
          );
        }

        // Rodapé VAMOS CONSTRUIR: 2 linhas sobem via overflow: hidden (translateY 100%→0, stagger 100ms, 650ms)
        if (displayLines.length > 0) {
          gsap.fromTo(
            displayLines,
            { yPercent: 100, opacity: 0 },
            {
              yPercent: 0,
              opacity: 1,
              duration: 0.65,
              stagger: 0.1,
              ease: EDITORIAL_EASE,
              force3D: true,
              scrollTrigger: { trigger: section, start: 'top 85%', once: true },
            }
          );
        }

        if (restContent.length > 0) {
          gsap.fromTo(
            restContent,
            { y: 20, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.56,
              stagger: 0.08,
              delay: 0.12,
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

      {/* Palco de Luz: elipse horizontal 960×320px, #E11D2E, opacity 0.24, blur(130px), top: -140px */}
      <div className="contact-stage-light" aria-hidden="true">
        <div className="contact-stage-ellipse" />
      </div>

      <div className="contact-inner container">
        <h2 className="contact-display">
          <span className="contact-display-mask">
            <span className="contact-display-line">VAMOS CONSTRUIR</span>
          </span>
          <span className="contact-display-mask">
            <span className="contact-display-line">JUNTOS</span>
          </span>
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

          <div className="contact-portrait-stage">
            {/* Aura Dupla (560×520 rubi + 360×340 carmesim) + Anéis Concêntricos (520px / 340px) */}
            <div className="contact-portrait-aura" aria-hidden="true">
              <div className="contact-aura-outer" />
              <div className="contact-aura-core" />

              <svg className="contact-ring contact-ring--outer" viewBox="0 0 520 520" fill="none">
                <circle
                  cx="260"
                  cy="260"
                  r="258"
                  stroke="rgba(248, 248, 246, 0.07)"
                  strokeWidth="1"
                  strokeDasharray="4 10"
                />
              </svg>

              <svg className="contact-ring contact-ring--inner" viewBox="0 0 340 340" fill="none">
                <circle
                  cx="170"
                  cy="170"
                  r="168"
                  stroke="rgba(225, 29, 46, 0.24)"
                  strokeWidth="1"
                  strokeDasharray="20 12"
                />
              </svg>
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
