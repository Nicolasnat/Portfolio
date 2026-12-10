import { useEffect, useRef } from 'react';
import { EDITORIAL_EASE, gsap } from '../../lib/gsap';
import './Skills.css';

interface SkillCategory {
  number: string;
  label: string;
  items: string[];
}

const marqueeItems = [
  'TYPESCRIPT',
  'REACT & NEXT.JS',
  'NODE.JS & FASTIFY',
  'POSTGRESQL',
  'SPRING BOOT',
  'PRISMA',
  'PYTHON & OLLAMA',
];

const skillCategories: SkillCategory[] = [
  {
    number: '01',
    label: 'LINGUAGENS',
    items: ['TypeScript', 'JavaScript', 'Java', 'Python'],
  },
  {
    number: '02',
    label: 'FRONTEND',
    items: ['React', 'Next.js', 'Angular', 'HTML & CSS'],
  },
  {
    number: '03',
    label: 'BACKEND & DADOS',
    items: ['Node.js', 'Fastify', 'Spring Boot', 'PostgreSQL', 'Prisma', 'APIs REST'],
  },
  {
    number: '04',
    label: 'INTERESSES & P&D',
    items: ['IA & Ollama', 'Automações', 'Embarcados', 'Wearables', 'AR & Computação Espacial'],
  },
];

export default function Skills() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const marqueeTrackRef = useRef<HTMLDivElement | null>(null);
  const marqueeTweenRef = useRef<gsap.core.Tween | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();

    mm.add(
      {
        isDesktop: '(min-width: 641px) and (prefers-reduced-motion: no-preference)',
        isMobile: '(max-width: 640px) and (prefers-reduced-motion: no-preference)',
        reduce: '(prefers-reduced-motion: reduce)',
      },
      (context) => {
        const { isDesktop, reduce } = context.conditions ?? {};
        const cols = section.querySelectorAll('.skills-column');
        const rule = section.querySelector('.gsap-rule-x');

        if (reduce) {
          gsap.fromTo(
            cols,
            { opacity: 0 },
            { opacity: 1, duration: 0.35, scrollTrigger: { trigger: section, start: 'top 85%', once: true } }
          );
          marqueeTweenRef.current = null;
          return;
        }

        // Marquee infinito via GSAP repeat: -1
        const track = marqueeTrackRef.current;
        if (track) {
          gsap.set(track, { xPercent: 0 });
          marqueeTweenRef.current = gsap.to(track, {
            xPercent: -50,
            duration: isDesktop ? 28 : 20,
            ease: 'none',
            repeat: -1,
            force3D: true,
          });
        }

        if (rule) {
          gsap.fromTo(
            rule,
            { scaleX: 0 },
            {
              scaleX: 1,
              duration: 0.48,
              ease: EDITORIAL_EASE,
              scrollTrigger: { trigger: section.querySelector('.skills-grid'), start: 'top 85%', once: true },
            }
          );
        }

        gsap.fromTo(
          cols,
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.56,
            stagger: 0.08,
            ease: EDITORIAL_EASE,
            clearProps: 'transform',
            scrollTrigger: { trigger: section.querySelector('.skills-grid'), start: 'top 85%', once: true },
          }
        );
      },
      sectionRef
    );

    return () => {
      marqueeTweenRef.current = null;
      mm.revert();
    };
  }, []);

  return (
    <section className="skills-section" id="competencias" ref={sectionRef}>
      <div className="container">
        <span className="eyebrow">
          <span className="eyebrow-star" aria-hidden="true">✦</span>
          05 · COMPETÊNCIAS TÉCNICAS
        </span>
      </div>

      {/* Giant White Anton Marquee (GSAP repeat: -1, paused no hover) */}
      <div
        className="skills-marquee"
        aria-hidden="true"
        onMouseEnter={() => marqueeTweenRef.current?.pause()}
        onMouseLeave={() => marqueeTweenRef.current?.resume()}
      >
        <div className="skills-marquee-track" ref={marqueeTrackRef}>
          <div className="skills-marquee-group">
            {marqueeItems.map((item, idx) => (
              <span key={`a-${idx}`} className="skills-marquee-item">
                <span>{item}</span>
                <span className="skills-marquee-star">✦</span>
              </span>
            ))}
          </div>
          <div className="skills-marquee-group">
            {marqueeItems.map((item, idx) => (
              <span key={`b-${idx}`} className="skills-marquee-item">
                <span>{item}</span>
                <span className="skills-marquee-star">✦</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="container">
        <div className="skills-grid">
          <span className="gsap-rule-x" aria-hidden="true" />
          {skillCategories.map((category) => (
            <div key={category.number} className="skills-column">
              <h3 className="skills-column-label">
                {category.number} · {category.label}
              </h3>
              <ul className="skills-list">
                {category.items.map((item) => (
                  <li key={item} className="skills-list-item">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
