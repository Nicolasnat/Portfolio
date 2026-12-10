import { useEffect, useRef } from 'react';
import { EDITORIAL_EASE, gsap } from '../../lib/gsap';
import './Hero.css';

const tickerItems = [
  'FULL-STACK',
  'BACKEND',
  'ENGENHARIA DE SOFTWARE',
  'IA LOCAL',
  'FULL-STACK',
  'BACKEND',
  'ENGENHARIA DE SOFTWARE',
  'IA LOCAL',
];

export default function Hero() {
  const heroRef = useRef<HTMLElement | null>(null);
  const tickerTrackRef = useRef<HTMLDivElement | null>(null);
  const tickerTweenRef = useRef<gsap.core.Tween | null>(null);

  useEffect(() => {
    const section = heroRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();

    mm.add(
      {
        isDesktop: '(min-width: 641px) and (prefers-reduced-motion: no-preference)',
        isMobile: '(max-width: 640px) and (prefers-reduced-motion: no-preference)',
        reduceMotion: '(prefers-reduced-motion: reduce)',
      },
      (context) => {
        const { isDesktop, reduceMotion } = context.conditions ?? {};

        const greeting = section.querySelector('.hero-greeting');
        const display = section.querySelector('.hero-display');
        const step90 = section.querySelectorAll('.hero-step-90');
        const step160 = section.querySelectorAll('.hero-step-160');

        const auraLoad = section.querySelector('.hero-aura-load');
        const auraIdle = section.querySelector('.hero-aura-idle');
        const auraScroll = section.querySelector('.hero-aura-scroll');
        const ringOuter = section.querySelector('.hero-ring--outer');
        const ringInner = section.querySelector('.hero-ring--inner');
        const crosshairs = section.querySelectorAll('.hero-crosshair');

        if (reduceMotion) {
          gsap.fromTo(
            [greeting, display, ...step90, ...step160].filter(Boolean),
            { opacity: 0 },
            { opacity: 1, duration: 0.3, ease: 'power1.out' }
          );
          tickerTweenRef.current = null;
          return;
        }

        // Aura Hero (Load): scale(0.75) opacity(0) → scale(1) opacity(1), 1100ms
        if (auraLoad) {
          gsap.fromTo(
            auraLoad,
            { scale: 0.75, opacity: 0 },
            { scale: 1, opacity: 1, duration: 1.1, ease: EDITORIAL_EASE, force3D: true }
          );
        }

        // Aura Hero (Idle): scale(1) ↔ scale(1.06), 8000ms ease-in-out infinite alternate
        if (auraIdle) {
          gsap.fromTo(
            auraIdle,
            { scale: 1 },
            {
              scale: 1.06,
              duration: 8,
              ease: 'sine.inOut',
              repeat: -1,
              yoyo: true,
              force3D: true,
            }
          );
        }

        // Aura Hero (Scroll 0→500px): scale(1→1.25), translateY(0→60px), opacity(1→0.2)
        if (auraScroll) {
          gsap.fromTo(
            auraScroll,
            { scale: 1, y: 0, opacity: 1 },
            {
              scale: 1.25,
              y: 60,
              opacity: 0.2,
              ease: 'none',
              force3D: true,
              scrollTrigger: {
                trigger: document.documentElement,
                start: 0,
                end: 500,
                scrub: true,
              },
            }
          );
        }

        // Anéis de Calibração: Externo 0→360deg (75s) · Interno 360→0deg (55s)
        if (ringOuter) {
          gsap.fromTo(
            ringOuter,
            { rotation: 0 },
            { rotation: 360, duration: 75, ease: 'none', repeat: -1, force3D: true }
          );
        }

        if (ringInner) {
          gsap.fromTo(
            ringInner,
            { rotation: 360 },
            { rotation: 0, duration: 55, ease: 'none', repeat: -1, force3D: true }
          );
        }

        // Crosshairs #E11D2E: opacity 0.35 ↔ 0.75, 4000ms ease-in-out infinite alternate
        if (crosshairs.length > 0) {
          gsap.fromTo(
            crosshairs,
            { opacity: 0.35 },
            {
              opacity: 0.75,
              duration: 4,
              ease: 'sine.inOut',
              repeat: -1,
              yoyo: true,
            }
          );
        }

        // Saudação (0ms)
        if (greeting) {
          gsap.fromTo(
            greeting,
            { y: 18, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.65, delay: 0, ease: EDITORIAL_EASE, clearProps: 'transform' }
          );
        }

        // Hero NICOLAS (Load): clip-path inset(100% 0 0 0) → inset(0), 650ms, delay 60ms
        if (display) {
          gsap.fromTo(
            display,
            { clipPath: 'inset(100% 0% 0% 0%)', opacity: 0 },
            {
              clipPath: 'inset(0% 0% 0% 0%)',
              opacity: 1,
              duration: 0.65,
              delay: 0.06,
              ease: EDITORIAL_EASE,
            }
          );
        }

        // Retrato + subtítulo (+90ms)
        gsap.fromTo(
          step90,
          { y: 18, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.65, delay: 0.09, ease: EDITORIAL_EASE, clearProps: 'transform' }
        );

        // Bio + link + status (+160ms)
        gsap.fromTo(
          step160,
          { y: 18, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.65, delay: 0.16, ease: EDITORIAL_EASE, clearProps: 'transform' }
        );

        // Hero Parallax (0→450px): NICOLAS translate3d(0,-24px,0) · Retrato translate3d(0,+16px,0)
        const displayParallax = section.querySelector('.hero-display-parallax');
        if (displayParallax) {
          gsap.fromTo(
            displayParallax,
            { y: 0 },
            {
              y: -24,
              ease: 'none',
              force3D: true,
              scrollTrigger: {
                trigger: document.documentElement,
                start: 0,
                end: 450,
                scrub: true,
              },
            }
          );
        }

        const portraitParallax = section.querySelector('.hero-portrait-parallax');
        if (portraitParallax) {
          gsap.fromTo(
            portraitParallax,
            { y: 0 },
            {
              y: 16,
              ease: 'none',
              force3D: true,
              scrollTrigger: {
                trigger: document.documentElement,
                start: 0,
                end: 450,
                scrub: true,
              },
            }
          );
        }

        // Ticker Vermelho (122px): 28s desktop / 20s mobile, paused no hover
        const track = tickerTrackRef.current;
        if (track) {
          gsap.set(track, { xPercent: 0 });
          tickerTweenRef.current = gsap.to(track, {
            xPercent: -50,
            duration: isDesktop ? 28 : 20,
            ease: 'none',
            repeat: -1,
            force3D: true,
          });
        }
      },
      heroRef
    );

    return () => {
      tickerTweenRef.current = null;
      mm.revert();
    };
  }, []);

  const scrollToProjects = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    document.getElementById('projetos')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="hero" id="inicio" ref={heroRef}>
      <div className="hero-backdrop" aria-hidden="true">
        <div className="hero-aura-scroll">
          <div className="hero-aura-load">
            {/* Aura Carmesim Multicamada (Halo Externo Rubi 820×700 + Núcleo Carmesim 560×540) */}
            <div className="hero-aura-idle">
              <div className="hero-halo-ruby" />
              <div className="hero-core-crimson" />
            </div>

            {/* Cluster de dots vermelhos 620×620px (#E11D2E opacity: 0.75) */}
            <div className="hero-dot-cluster" />

            {/* Anéis de Calibração Espacial (680px / 520px) */}
            <svg className="hero-ring hero-ring--outer" viewBox="0 0 680 680" fill="none">
              <circle
                cx="340"
                cy="340"
                r="338"
                stroke="rgba(248, 248, 246, 0.08)"
                strokeWidth="1"
                strokeDasharray="4 10"
              />
            </svg>

            <svg className="hero-ring hero-ring--inner" viewBox="0 0 520 520" fill="none">
              <circle
                cx="260"
                cy="260"
                r="258"
                stroke="rgba(225, 29, 46, 0.22)"
                strokeWidth="1"
                strokeDasharray="24 14"
              />
            </svg>

            {/* Crosshairs #E11D2E */}
            <span className="hero-crosshair hero-crosshair--tl">+</span>
            <span className="hero-crosshair hero-crosshair--tr">+</span>
            <span className="hero-crosshair hero-crosshair--bl">+</span>
            <span className="hero-crosshair hero-crosshair--br">+</span>
          </div>
        </div>

        {/* Telemetria de margem (IBM Plex Mono 9px, rgba(248,248,246,0.18)) */}
        <span className="hero-telemetry hero-telemetry--tr">8.05°S · 34.88°W</span>
        <span className="hero-telemetry hero-telemetry--bl">SYS // 01</span>
      </div>

      <div className="hero-inner container">
        <div className="hero-stage">
          <div className="hero-top">
            <p className="hero-greeting">
              <span className="hero-greeting-accent">Olá,</span> eu sou
            </p>

            <div className="hero-display-parallax">
              <h1 className="hero-display" aria-label="Nicolas Natario">
                NICOLAS NATARIO
              </h1>
            </div>

            <div className="hero-portrait-wrap" aria-label="Retrato editorial de Nicolas Natário">
              <div className="hero-portrait-parallax">
                <div className="hero-portrait-card hero-step-90">
                  <div className="hero-portrait-ellipse" aria-hidden="true" />
                  <div className="hero-portrait-silhouette" aria-hidden="true">
                    <div className="silhouette-head" />
                    <div className="silhouette-body" />
                  </div>
                  <div className="hero-portrait-caption">
                    <span>RETRATO EDITORIAL</span>
                    <span>NICOLAS NATÁRIO</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="hero-meta-block">
            <h2 className="hero-role hero-step-90">
              Desenvolvedor Full-Stack &amp; Backend.
            </h2>
            <p className="hero-description hero-step-160">
              Estudante de ADS na CESAR School e fundador da Focus Solutions.
              Construo aplicações web do banco de dados à interface, explorando
              também IA local e automações.
            </p>

            <div className="hero-footer-row hero-step-160">
              <a href="#projetos" className="hero-projects-link" onClick={scrollToProjects}>
                Ver projetos selecionados <span aria-hidden="true">↘</span>
              </a>

              <span className="hero-status">
                <span className="hero-status-dot" aria-hidden="true" />
                Recife, PE · Aberto a Estágio / Júnior
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Full-bleed Crimson Ticker (122px, GSAP repeat: -1, paused no hover) */}
      <div
        className="hero-ticker"
        aria-hidden="true"
        onMouseEnter={() => tickerTweenRef.current?.pause()}
        onMouseLeave={() => tickerTweenRef.current?.resume()}
      >
        <div className="hero-ticker-track" ref={tickerTrackRef}>
          <div className="hero-ticker-group">
            {tickerItems.map((item, idx) => (
              <span key={`a-${idx}`} className="hero-ticker-item">
                <span>{item}</span>
                <span className="hero-ticker-star">✦</span>
              </span>
            ))}
          </div>
          <div className="hero-ticker-group">
            {tickerItems.map((item, idx) => (
              <span key={`b-${idx}`} className="hero-ticker-item">
                <span>{item}</span>
                <span className="hero-ticker-star">✦</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
