import { useEffect, useRef } from 'react';
import { EDITORIAL_EASE, gsap } from '../../lib/gsap';
import './About.css';

interface WorkPrinciple {
  number: string;
  title: string;
  description: string;
}

const principles: WorkPrinciple[] = [
  {
    number: '01',
    title: 'Comece pelo problema real.',
    description:
      'Antes do código, entendo o fluxo do usuário e o que precisa funcionar sem fricção.',
  },
  {
    number: '02',
    title: 'Dados consistentes primeiro.',
    description:
      'Modelagem relacional limpa e tipagem forte evitam bugs silenciosos em produção.',
  },
  {
    number: '03',
    title: 'Interface a serviço da leitura.',
    description:
      'Layout limpo, contraste firme e microinterações discretas que guiam sem distrair.',
  },
  {
    number: '04',
    title: 'Aprendizado contínuo em código.',
    description:
      'Cada projeto na CESAR School e Focus Solutions vira repertório prático verificável.',
  },
];

export default function About() {
  const aboutRef = useRef<HTMLElement | null>(null);
  const workRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const aboutEl = aboutRef.current;
    const workEl = workRef.current;
    if (!aboutEl || !workEl) return;

    const mm = gsap.matchMedia();

    mm.add(
      {
        motion: '(prefers-reduced-motion: no-preference)',
        reduce: '(prefers-reduced-motion: reduce)',
      },
      (context) => {
        const { reduce } = context.conditions ?? {};
        const aboutCopy = aboutEl.querySelector('.about-copy-col');
        const workHeader = workEl.querySelector('.work-header');
        const workItems = workEl.querySelectorAll('.work-item');
        const workRules = workEl.querySelectorAll('.gsap-rule-x');

        if (reduce) {
          gsap.fromTo(
            aboutCopy,
            { opacity: 0 },
            { opacity: 1, duration: 0.35, scrollTrigger: { trigger: aboutEl, start: 'top 85%', once: true } }
          );
          gsap.fromTo(
            [workHeader, ...workItems].filter(Boolean),
            { opacity: 0 },
            { opacity: 1, duration: 0.35, scrollTrigger: { trigger: workEl, start: 'top 85%', once: true } }
          );
          return;
        }

        // Sobre mim: lead 28px acende opacity 0.25 → 1 (scroll-linked 20%–65% viewport)
        const lead = aboutEl.querySelector('.about-lead');
        if (lead) {
          gsap.fromTo(
            lead,
            { opacity: 0.25 },
            {
              opacity: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: lead,
                start: 'top 80%',
                end: 'top 35%',
                scrub: true,
              },
            }
          );
        }

        const secondary = aboutEl.querySelector('.about-secondary');
        if (secondary) {
          gsap.fromTo(
            secondary,
            { y: 20, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.56,
              ease: EDITORIAL_EASE,
              clearProps: 'transform',
              scrollTrigger: { trigger: secondary, start: 'top 85%', once: true },
            }
          );
        }

        if (workHeader) {
          gsap.fromTo(
            workHeader,
            { y: 20, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.56,
              ease: EDITORIAL_EASE,
              clearProps: 'transform',
              scrollTrigger: { trigger: workEl, start: 'top 85%', once: true },
            }
          );
        }

        gsap.fromTo(
          workItems,
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.56,
            stagger: 0.08,
            ease: EDITORIAL_EASE,
            clearProps: 'transform',
            scrollTrigger: { trigger: workEl.querySelector('.work-grid'), start: 'top 85%', once: true },
          }
        );

        gsap.fromTo(
          workRules,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 0.48,
            stagger: 0.08,
            ease: EDITORIAL_EASE,
            scrollTrigger: { trigger: workEl.querySelector('.work-grid'), start: 'top 85%', once: true },
          }
        );
      }
    );

    return () => mm.revert();
  }, []);

  return (
    <>
      <section className="about-section" id="sobre" ref={aboutRef}>
        <div className="container">
          <div className="about-layout">
            <div className="about-eyebrow-col">
              <span className="eyebrow about-eyebrow">
                <span className="eyebrow-star" aria-hidden="true">✦</span>
                Sobre mim
              </span>
            </div>

            <div className="about-copy-col">
              <p className="about-lead">
                Sou Nicolas Natário, estudante de ADS na CESAR School e técnico pela
                ETE Porto Digital. Em início de carreira, foco em construir software web
                bem estruturado — do backend em Node.js e PostgreSQL a interfaces
                claras em React e Next.js.
              </p>
              <p className="about-secondary">
                Na Focus Solutions, transformo demandas reais em aplicações funcionais. Paralelamente, estudo inteligência
                artificial local (Python &amp; Ollama), automações, embarcados e computação espacial.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="work-band" id="como-trabalho" ref={workRef}>
        <div className="container">
          <div className="work-layout">
            <div className="work-header">
              <span className="eyebrow">
                <span className="eyebrow-star" aria-hidden="true">✦</span>
                COMO EU TRABALHO
              </span>
              <h2 className="work-title">
                Como eu construo
                <br />
                <span className="work-title-accent">software de verdade.</span>
              </h2>
            </div>

            <div className="work-grid">
              {principles.map((item) => (
                <article key={item.number} className="work-item">
                  <span className="gsap-rule-x" aria-hidden="true" />
                  <div className="work-item-head">
                    <span className="work-item-num">{item.number}</span>
                    <h3 className="work-item-title">{item.title}</h3>
                  </div>
                  <p className="work-item-desc">{item.description}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
