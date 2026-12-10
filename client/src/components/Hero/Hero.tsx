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

        const step0 = section.querySelectorAll('.hero-step-0');
        const step90 = section.querySelectorAll('.hero-step-90');
        const step160 = section.querySelectorAll('.hero-step-160');

        if (reduceMotion) {
          // Acessibilidade: apenas fade de opacidade, sem translação, sem parallax e sem ticker
          gsap.fromTo(
            [...step0, ...step90, ...step160],
            { opacity: 0 },
            { opacity: 1, duration: 0.3, ease: 'power1.out' }
          );
          tickerTweenRef.current = null;
          return;
        }

        // 1. HERO REVEAL — gsap.fromTo com coreografia escalonada (0ms, +90ms, +160ms)
        gsap.fromTo(
          step0,
          { y: 18, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.65, delay: 0, ease: EDITORIAL_EASE, clearProps: 'transform' }
        );

        gsap.fromTo(
          step90,
          { y: 18, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.65, delay: 0.09, ease: EDITORIAL_EASE, clearProps: 'transform' }
        );

        gsap.fromTo(
          step160,
          { y: 18, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.65, delay: 0.16, ease: EDITORIAL_EASE, clearProps: 'transform' }
        );

        // 5. PARALLAX 2D DISCRETO — ScrollTrigger, translate3d, máximo ±24px apenas na moldura do retrato
        const parallaxFrame = section.querySelector('.hero-portrait-parallax');
        if (parallaxFrame) {
          gsap.fromTo(
            parallaxFrame,
            { y: -24 },
            {
              y: 24,
              ease: 'none',
              force3D: true,
              scrollTrigger: {
                trigger: section,
                start: 'top top',
                end: 'bottom top',
                scrub: true,
              },
            }
          );
        }

        // 3. TICKER INFINITO — gsap.to repeat: -1, xPercent: -50, 28s desktop / 20s mobile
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
      <div className="hero-inner container">
        <div className="hero-stage">
          <div className="hero-top">
            <p className="hero-greeting hero-step-0">
              <span className="hero-greeting-accent">Olá,</span> eu sou
            </p>

            <h1 className="hero-display hero-step-0 name-gradient-mask" aria-label="Nicolas Natario">
              NICOLAS NATARIO
            </h1>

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

      {/* Full-bleed Crimson Ticker (GSAP repeat: -1, paused no hover) */}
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
