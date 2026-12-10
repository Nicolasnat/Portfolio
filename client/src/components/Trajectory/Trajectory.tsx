import { useEffect, useRef } from 'react';
import { EDITORIAL_EASE, gsap } from '../../lib/gsap';
import './Trajectory.css';

interface TrajectoryItem {
  period: string;
  description: string;
}

const trajectoryItems: TrajectoryItem[] = [
  {
    period: '2022–2024',
    description:
      'Base técnica na ETE Porto Digital — fundamentos de lógica, web e banco de dados.',
  },
  {
    period: '2025',
    description:
      'Jovem Aprendiz (organização operacional) + Projeto Integrador Origem na CESAR School.',
  },
  {
    period: '2026–atual',
    description:
      'Fundação da Focus Solutions e desenvolvimento contínuo de aplicações full-stack.',
  },
];

interface EducationItem {
  status: string;
  institution: string;
  course: string;
}

const educationItems: EducationItem[] = [
  {
    status: 'EM ANDAMENTO',
    institution: 'CESAR School',
    course: 'Análise e Desenvolvimento de Sistemas (Tecnólogo)',
  },
  {
    status: '2022–2024',
    institution: 'ETE Porto Digital',
    course: 'Técnico em Desenvolvimento de Sistemas',
  },
];

export default function Trajectory() {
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
        const rows = section.querySelectorAll('.trajectory-row');
        const rules = section.querySelectorAll('.gsap-rule-x');
        const thread = section.querySelector('.trajectory-thread-y');
        const eduCards = section.querySelectorAll('.education-card');
        const eduBars = section.querySelectorAll('.gsap-bar-y');

        if (reduce) {
          gsap.fromTo(
            [...rows, ...eduCards],
            { opacity: 0 },
            { opacity: 1, duration: 0.35, scrollTrigger: { trigger: section, start: 'top 85%', once: true } }
          );
          return;
        }

        gsap.fromTo(
          rows,
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.56,
            stagger: 0.08,
            ease: EDITORIAL_EASE,
            clearProps: 'transform',
            scrollTrigger: { trigger: section.querySelector('.trajectory-rows'), start: 'top 85%', once: true },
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
            scrollTrigger: { trigger: section.querySelector('.trajectory-rows'), start: 'top 85%', once: true },
          }
        );

        if (thread) {
          gsap.fromTo(
            thread,
            { scaleY: 0 },
            {
              scaleY: 1,
              duration: 0.5,
              ease: EDITORIAL_EASE,
              scrollTrigger: { trigger: section.querySelector('.trajectory-rows'), start: 'top 85%', once: true },
            }
          );
        }

        gsap.fromTo(
          eduCards,
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.56,
            stagger: 0.08,
            ease: EDITORIAL_EASE,
            clearProps: 'transform',
            scrollTrigger: { trigger: section.querySelector('.education-cards'), start: 'top 85%', once: true },
          }
        );

        gsap.fromTo(
          eduBars,
          { scaleY: 0 },
          {
            scaleY: 1,
            duration: 0.48,
            stagger: 0.08,
            ease: EDITORIAL_EASE,
            scrollTrigger: { trigger: section.querySelector('.education-cards'), start: 'top 85%', once: true },
          }
        );
      }
    );

    return () => mm.revert();
  }, []);

  return (
    <section className="trajectory-section" id="trajetoria" ref={sectionRef}>
      <div className="container">
        <div className="trajectory-grid">
          {/* Coluna Esquerda: 06 · MINHA TRAJETÓRIA */}
          <div className="trajectory-col">
            <span className="eyebrow">
              <span className="eyebrow-star" aria-hidden="true">✦</span>
              06 · MINHA TRAJETÓRIA
            </span>
            <h2 className="trajectory-heading">
              Uma evolução constante
              <br />
              do técnico ao produto.
            </h2>

            <div className="trajectory-rows">
              <span className="trajectory-thread-y" aria-hidden="true" />
              {trajectoryItems.map((item) => (
                <div key={item.period} className="trajectory-row">
                  <span className="gsap-rule-x" aria-hidden="true" />
                  <span className="trajectory-period">{item.period}</span>
                  <p className="trajectory-desc">{item.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Coluna Direita: 07 · FORMAÇÃO ACADÊMICA */}
          <div className="trajectory-col">
            <span className="eyebrow">
              <span className="eyebrow-star" aria-hidden="true">✦</span>
              07 · FORMAÇÃO ACADÊMICA
            </span>
            <h2 className="trajectory-heading">
              Base acadêmica sólida
              <br />
              em Recife, PE.
            </h2>

            <div className="education-cards">
              {educationItems.map((edu) => (
                <article key={edu.institution} className="education-card">
                  <span className="gsap-bar-y" aria-hidden="true" />
                  <span className="education-status">{edu.status}</span>
                  <h3 className="education-institution">{edu.institution}</h3>
                  <p className="education-course">{edu.course}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
