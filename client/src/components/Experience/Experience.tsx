import { useEffect, useRef } from 'react';
import { EDITORIAL_EASE, gsap } from '../../lib/gsap';
import './Experience.css';

interface ExperienceItem {
  period: string;
  title: string;
  description: string;
}

const experiences: ExperienceItem[] = [
  {
    period: '2026-atual',
    title: 'Focus Solutions — Fundador & Desenvolvedor',
    description:
      'Planejamento de produto, arquitetura e desenvolvimento de aplicações web (Focus E-Shop, D1VE E-Sports, InVita).',
  },
  {
    period: 'Abr-Out 2025',
    title: 'Jovem Aprendiz — Assistente Administrativo',
    description:
      'Organização operacional, rotinas administrativas e apoio estruturado em ambiente corporativo.',
  },
];

export default function Experience() {
  const sectionRef = useRef<HTMLElement | null>(null);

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
        const header = section.querySelector('.experience-header');
        const items = section.querySelectorAll('.experience-item');
        const rules = section.querySelectorAll('.gsap-rule-x');

        if (reduce) {
          gsap.fromTo(
            [header, ...items].filter(Boolean),
            { opacity: 0 },
            { opacity: 1, duration: 0.35, scrollTrigger: { trigger: section, start: 'top 85%', once: true } }
          );
          return;
        }

        if (header) {
          gsap.fromTo(
            header,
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

        gsap.fromTo(
          items,
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.56,
            stagger: 0.08,
            ease: EDITORIAL_EASE,
            clearProps: 'transform',
            scrollTrigger: { trigger: section.querySelector('.experience-list'), start: 'top 85%', once: true },
          }
        );

        gsap.fromTo(
          rules,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 0.48,
            stagger: 0.08,
            ease: EDITORIAL_EASE,
            scrollTrigger: { trigger: section.querySelector('.experience-list'), start: 'top 85%', once: true },
          }
        );
      }
    );

    return () => mm.revert();
  }, []);

  return (
    <section className="experience-band" id="experiencia" ref={sectionRef}>
      <div className="container">
        <div className="experience-layout">
          <div className="experience-header">
            <span className="eyebrow">
              <span className="eyebrow-star" aria-hidden="true">✦</span>
              04 · EXPERIÊNCIA PROFISSIONAL
            </span>
            <h2 className="experience-title">
              Prática real em produto
              <br />
              e ambiente corporativo.
            </h2>
          </div>

          <div className="experience-list">
            {experiences.map((item) => (
              <article key={item.period} className="experience-item">
                <span className="gsap-rule-x" aria-hidden="true" />
                <span className="experience-period">{item.period}</span>
                <h3 className="experience-item-title">{item.title}</h3>
                <p className="experience-item-desc">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
