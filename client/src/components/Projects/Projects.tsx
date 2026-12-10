import { useCallback, useEffect, useRef, useState } from 'react';
import { EDITORIAL_EASE, gsap, prefersReducedMotion, ScrollTrigger } from '../../lib/gsap';
import './Projects.css';

type ProjectId = 'origem' | 'eshop' | 'dive' | 'invita' | 'nexus' | 'nicflix';

interface Project {
  id: ProjectId;
  title: string;
  url: string;
  description: string;
  stack: string;
  href?: string;
  problem: string;
  solution: string;
  contribution: string;
}

const AUTO_ROTATE_SECONDS = 4.8; // 4800ms por slide

const projects: Project[] = [
  {
    id: 'origem',
    title: 'Projeto Integrador Origem',
    url: 'origem.cesar.school / catalogo',
    description:
      'Marketplace de artesanato pernambucano desenvolvido em equipe, unindo catálogo digital, fluxo de compra e rastreabilidade de pedidos.',
    stack: 'Next.js · TypeScript · Node.js · Prisma · PostgreSQL',
    href: 'https://github.com/Samara020/Projeto-Integrador-Origem',
    problem:
      'Artesãos pernambucanos enfrentam barreiras para estruturar um marketplace confiável com histórico claro de pedidos.',
    solution:
      'Construção colaborativa na CESAR School em Next.js, TypeScript, Node.js, Prisma ORM e PostgreSQL — cobrindo catálogo de peças, carrinho, histórico e detalhamento de cada compra.',
    contribution:
      'Atuação documentada no ajuste da numeração dos pedidos exibida tanto no histórico quanto na tela individual de detalhe (github.com/Samara020/Projeto-Integrador-Origem).',
  },
  {
    id: 'eshop',
    title: 'Focus E-Shop',
    url: 'focus-eshop / vitrine & gestao',
    description:
      'Plataforma web de gestão comercial e loja digital estruturada para clareza de catálogo e operação de vendas.',
    stack: 'React · Next.js · TypeScript',
    problem:
      'Pequenas operações comerciais precisam de vitrine rápida integrada a um resumo de vendas claro e sem fricção.',
    solution:
      'Aplicação web em React, Next.js e TypeScript com catálogo modular, filtragem direta e painel de resumo comercial em tempo real.',
    contribution:
      'Arquitetura de produto, componentes de interface e organização de estado desenvolvidos na Focus Solutions.',
  },
  {
    id: 'dive',
    title: 'D1VE E-Sports',
    url: 'dive.gg / torneios & chaves',
    description:
      'Aplicação dedicada à organização e acompanhamento de torneios de e-sports com foco em legibilidade de chaves e partidas.',
    stack: 'Next.js · TypeScript · Web UI',
    problem:
      'Campeonatos amadores e semi-profissionais sofrem com chaves desorganizadas e difícil leitura em dispositivos variados.',
    solution:
      'Interface web focada em brackets legíveis, progresso de eliminatórias e acompanhamento direto das partidas até a final.',
    contribution:
      'Design estrutural de chaves de torneio e implementação front-end completa em Next.js e TypeScript.',
  },
  {
    id: 'invita',
    title: 'InVita',
    url: 'invita.app / controle pessoal',
    description:
      'Sistema web voltado ao controle financeiro e organização pessoal com interface limpa e fluxo previsível.',
    stack: 'TypeScript · Node.js · PostgreSQL',
    problem:
      'Planilhas manuais dificultam visualizar entradas, reserva e rotina financeira de forma consistente ao longo do mês.',
    solution:
      'Sistema full-stack com backend em Node.js e PostgreSQL, entregando painéis objetivos e registro confiável de movimentações.',
    contribution:
      'Modelagem relacional em PostgreSQL, APIs REST tipadas em TypeScript e construção da interface web.',
  },
  {
    id: 'nexus',
    title: 'N.E.X.U.S',
    url: 'nexus / workspace ia local',
    description:
      'Ambiente híbrido combinando terminal, interface gráfica e automações executadas com modelos locais.',
    stack: 'Python · Ollama · CLI + GUI',
    problem:
      'Fluxos de IA frequentemente dependem de APIs externas, gerando latência, custos recorrentes e exposição de dados locais.',
    solution:
      'Workspace local em Python integrado ao Ollama, unindo assistente de linha de comando, GUI e módulos de automação offline.',
    contribution:
      'Concepção da arquitetura híbrida CLI + GUI, orquestração de modelos locais via Ollama e automações de produtividade.',
  },
  {
    id: 'nicflix',
    title: 'NicFlix',
    url: 'nicflix.edu / catalogo de estudos',
    description:
      'Aplicação web educacional inspirada em catálogos de streaming para organização de trilhas de estudo.',
    stack: 'HTML · CSS · JavaScript',
    problem:
      'Conteúdos de estudo dispersos dificultam manter continuidade e acompanhar progresso por trilha.',
    solution:
      'Catálogo web familiar inspirado em plataformas de streaming, com barra de progresso e cards organizados por tema.',
    contribution:
      'Implementação completa em HTML, CSS e JavaScript puro com foco em clareza visual e navegação fluida.',
  },
];

function getCircularOffset(index: number, activeIndex: number, total: number): number {
  let offset = (index - activeIndex + total) % total;
  if (offset > total / 2) offset -= total;
  return offset;
}

function ProjectMockup({ id }: { id: ProjectId }) {
  switch (id) {
    case 'origem':
      return (
        <div className="mockup-body mockup-origem">
          <span className="m-kicker">ORIGEM · ARTESANATO PERNAMBUCANO</span>
          <p className="m-heading">Catálogo &amp; Rastreamento de Pedidos</p>
          <div className="m-origem-grid">
            <div className="m-origem-card m-origem-card--accent">
              <div className="m-origem-thumb m-origem-thumb--red" />
              <span className="m-card-label">Cerâmica Tracunhaém</span>
            </div>
            <div className="m-origem-card">
              <div className="m-origem-thumb" />
              <span className="m-card-label">Renda Renascença</span>
              <span className="m-card-sub">Catálogo Regional</span>
            </div>
            <div className="m-origem-card">
              <div className="m-origem-thumb" />
              <span className="m-card-label">Xilogravura PE</span>
              <span className="m-card-sub">Artesão Local</span>
            </div>
          </div>
        </div>
      );

    case 'eshop':
      return (
        <div className="mockup-body mockup-eshop">
          <span className="m-kicker">FOCUS E-SHOP · CATÁLOGO COMERCIAL</span>
          <div className="m-eshop-layout">
            <div className="m-eshop-grid">
              {[0, 1, 2, 3].map((idx) => (
                <div key={idx} className="m-eshop-tile">
                  <div className="m-line m-line--short" />
                  <div className="m-line m-line--tiny" />
                </div>
              ))}
            </div>
            <div className="m-eshop-summary">
              <span className="m-kicker m-kicker--xs">RESUMO DA VENDA</span>
              <div className="m-line" />
              <div className="m-line m-line--short" />
              <div className="m-eshop-cta" />
            </div>
          </div>
        </div>
      );

    case 'dive':
      return (
        <div className="mockup-body mockup-dive">
          <span className="m-kicker">D1VE E-SPORTS · CHAVE DE TORNEIO</span>
          <div className="m-bracket">
            <div className="m-bracket-col">
              {[0, 1, 2, 3].map((idx) => (
                <div key={idx} className="m-match">
                  <span className="m-line m-line--short" />
                  <span className="m-dot-red" />
                </div>
              ))}
            </div>
            <div className="m-bracket-col m-bracket-col--semi">
              {[0, 1].map((idx) => (
                <div key={idx} className="m-match">
                  <span className="m-line m-line--short" />
                  <span className="m-dot-red" />
                </div>
              ))}
            </div>
            <div className="m-bracket-col m-bracket-col--final">
              <div className="m-match m-match--final">
                <span className="m-kicker m-kicker--xs">FINAL</span>
              </div>
            </div>
          </div>
        </div>
      );

    case 'invita':
      return (
        <div className="mockup-body mockup-invita">
          <span className="m-kicker">INVITA · ORGANIZAÇÃO PESSOAL &amp; FINANCEIRA</span>
          <div className="m-invita-kpis">
            <div className="m-kpi">
              <span className="m-kpi-label">ENTRADAS</span>
              <div className="m-bar-track"><div className="m-bar-fill m-bar-fill--white" /></div>
            </div>
            <div className="m-kpi">
              <span className="m-kpi-label">RESERVA</span>
              <div className="m-bar-track"><div className="m-bar-fill m-bar-fill--red" /></div>
            </div>
            <div className="m-kpi">
              <span className="m-kpi-label">ROTINA</span>
              <div className="m-bar-track"><div className="m-bar-fill m-bar-fill--white" /></div>
            </div>
          </div>
          <div className="m-invita-rows">
            <div className="m-row"><span className="m-line m-line--mid" /><span className="m-pill-red" /></div>
            <div className="m-row"><span className="m-line m-line--long" /><span className="m-pill-muted" /></div>
            <div className="m-row"><span className="m-line m-line--mid" /><span className="m-pill-muted" /></div>
          </div>
        </div>
      );

    case 'nexus':
      return (
        <div className="mockup-body mockup-nexus">
          <span className="m-kicker">N.E.X.U.S · WORKSPACE LOCAL (PYTHON + OLLAMA)</span>
          <div className="m-nexus-layout">
            <div className="m-nexus-sidebar">
              <span className="m-kpi-label">MÓDULOS</span>
              <span className="m-mod m-mod--active">Assistente Local</span>
              <span className="m-mod">Automação</span>
              <span className="m-mod">Documentos</span>
            </div>
            <div className="m-nexus-main">
              <span className="m-card-label">Fluxo de Ferramentas Locais</span>
              <div className="m-nexus-box" />
            </div>
          </div>
        </div>
      );

    case 'nicflix':
      return (
        <div className="mockup-body mockup-nicflix">
          <span className="m-kicker">NICFLIX · PLATAFORMA EDUCACIONAL</span>
          <div className="m-nicflix-hero">
            <div className="m-line m-line--mid" />
            <div className="m-nicflix-progress">
              <div className="m-nicflix-progress-fill" />
            </div>
          </div>
          <div className="m-nicflix-cards">
            <div className="m-nicflix-card" />
            <div className="m-nicflix-card" />
            <div className="m-nicflix-card" />
          </div>
        </div>
      );
  }
}

export default function Projects() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const progressFillRef = useRef<HTMLDivElement | null>(null);
  const autoTweenRef = useRef<gsap.core.Tween | null>(null);
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const dialogRef = useRef<HTMLDivElement | null>(null);

  // Drag / swipe state
  const pointerDownRef = useRef(false);
  const hasDraggedRef = useRef(false);
  const dragStartXRef = useRef(0);

  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const [isTabHidden, setIsTabHidden] = useState(false);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth <= 768 : false
  );
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const total = projects.length;

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  // Monitora breakpoint mobile (≤ 768px) e document.hidden
  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth <= 768);
    const onVisibility = () => setIsTabHidden(document.hidden);

    onResize();
    onVisibility();
    window.addEventListener('resize', onResize, { passive: true });
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  // Monitora visibilidade da seção na viewport para pausar auto-rotação fora da tela
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const st = ScrollTrigger.create({
      trigger: section,
      start: 'top 90%',
      end: 'bottom 10%',
      onEnter: () => setIsInView(true),
      onEnterBack: () => setIsInView(true),
      onLeave: () => setIsInView(false),
      onLeaveBack: () => setIsInView(false),
    });

    return () => st.kill();
  }, []);

  // Posiciona e anima todos os 6 cards em 3D (0.65s cubic-bezier(0.22, 1, 0.36, 1))
  const layoutCards = useCallback(
    (immediate = false) => {
      const reduced = prefersReducedMotion();

      cardRefs.current.forEach((card, idx) => {
        if (!card) return;
        const offset = getCircularOffset(idx, activeIndex, total);

        if (reduced) {
          gsap.to(card, {
            x: 0,
            y: 0,
            z: 0,
            rotationY: 0,
            scale: 1,
            opacity: offset === 0 ? 1 : 0,
            filter: 'blur(0px)',
            zIndex: offset === 0 ? 30 : 1,
            duration: immediate ? 0 : 0.2,
            ease: 'power2.out',
            overwrite: 'auto',
          });
          return;
        }

        if (isMobile) {
          const step = Math.min(window.innerWidth * 0.92, 370);
          const isCenter = offset === 0;
          gsap.to(card, {
            x: offset * step,
            y: 0,
            z: 0,
            rotationY: 0,
            scale: isCenter ? 1 : 0.94,
            opacity: isCenter ? 1 : Math.abs(offset) === 1 ? 0.25 : 0,
            filter: 'blur(0px)',
            zIndex: isCenter ? 30 : 10,
            duration: immediate ? 0 : 0.5,
            ease: EDITORIAL_EASE,
            force3D: true,
            overwrite: 'auto',
          });
          return;
        }

        // Desktop 3D coverflow orbital
        let x = 0;
        let z = 0;
        let rotationY = 0;
        let scale = 1;
        let opacity = 1;
        let blur = 0;
        let zIndex = 30;

        if (offset === 0) {
          x = 0;
          z = 0;
          rotationY = 0;
          scale = 1;
          opacity = 1;
          blur = 0;
          zIndex = 30;
        } else if (Math.abs(offset) === 1) {
          x = offset * 396;
          z = -170;
          rotationY = offset * -24;
          scale = 0.86;
          opacity = 0.55;
          blur = 2.5;
          zIndex = 20;
        } else if (Math.abs(offset) === 2) {
          x = offset * 336;
          z = -330;
          rotationY = offset * -34;
          scale = 0.72;
          opacity = 0.16;
          blur = 5;
          zIndex = 10;
        } else {
          // offset === 3 (oposto traseiro)
          x = 0;
          z = -440;
          rotationY = 0;
          scale = 0.62;
          opacity = 0;
          blur = 6;
          zIndex = 1;
        }

        gsap.to(card, {
          x,
          y: 0,
          z,
          rotationY,
          scale,
          opacity,
          filter: `blur(${blur}px)`,
          zIndex,
          duration: immediate ? 0 : 0.65,
          ease: EDITORIAL_EASE,
          force3D: true,
          overwrite: 'auto',
        });
      });
    },
    [activeIndex, isMobile, total]
  );

  // Atualiza layout 3D ao mudar activeIndex ou breakpoint
  useEffect(() => {
    layoutCards(false);
  }, [layoutCards]);

  // Posição inicial sem flash
  useEffect(() => {
    layoutCards(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Auto-rotação (4800ms) sincronizada com barra de progresso scaleX(0 → 1) linear
  const shouldPause =
    isHovered || isDragging || selectedProject !== null || !isInView || isTabHidden;

  useEffect(() => {
    const fill = progressFillRef.current;
    autoTweenRef.current?.kill();
    autoTweenRef.current = null;

    if (prefersReducedMotion()) {
      if (fill) {
        gsap.set(fill, { scaleX: (activeIndex + 1) / total });
      }
      return;
    }

    if (!fill) return;

    const tween = gsap.fromTo(
      fill,
      { scaleX: 0 },
      {
        scaleX: 1,
        duration: AUTO_ROTATE_SECONDS,
        ease: 'none',
        force3D: true,
        onComplete: () => {
          setActiveIndex((prev) => (prev + 1) % total);
        },
      }
    );

    if (shouldPause) {
      tween.pause();
    }

    autoTweenRef.current = tween;

    return () => {
      tween.kill();
    };
    // Reinicia apenas quando o slide muda; pause/resume é tratado no effect abaixo
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeIndex, total]);

  // Pausa / retoma a barra + timer sem zerar o progresso acumulado
  useEffect(() => {
    const tween = autoTweenRef.current;
    if (!tween) return;
    if (shouldPause) {
      tween.pause();
    } else {
      tween.resume();
    }
  }, [shouldPause]);

  // Reveal de entrada da seção via GSAP ScrollTrigger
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
        const header = section.querySelector('.projects-header');
        const wrapper = section.querySelector('.projects-3d-wrapper');

        if (reduce) {
          gsap.fromTo(
            [header, wrapper].filter(Boolean),
            { opacity: 0 },
            {
              opacity: 1,
              duration: 0.35,
              ease: 'power1.out',
              scrollTrigger: { trigger: section, start: 'top 85%', once: true },
            }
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

        if (wrapper) {
          gsap.fromTo(
            wrapper,
            { y: 20, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.56,
              delay: 0.08,
              ease: EDITORIAL_EASE,
              clearProps: 'transform',
              scrollTrigger: { trigger: section, start: 'top 85%', once: true },
            }
          );
        }
      },
      sectionRef
    );

    return () => mm.revert();
  }, []);

  // Modal Estudo de Caso (320ms ease-out, crossfade + translateY 12px → 0)
  useEffect(() => {
    if (!selectedProject) return;

    const reduced = prefersReducedMotion();
    const ctx = gsap.context(() => {
      if (overlayRef.current) {
        gsap.fromTo(
          overlayRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.32, ease: 'power2.out' }
        );
      }
      if (dialogRef.current) {
        gsap.fromTo(
          dialogRef.current,
          reduced ? { opacity: 0 } : { opacity: 0, y: 12 },
          reduced
            ? { opacity: 1, duration: 0.25, ease: 'power2.out' }
            : { opacity: 1, y: 0, duration: 0.32, ease: 'power2.out' }
        );
      }
    });

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      ctx.revert();
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedProject]);

  // Drag / Swipe horizontal (diferencia drag de clique)
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    pointerDownRef.current = true;
    hasDraggedRef.current = false;
    dragStartXRef.current = e.clientX;
    setIsDragging(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!pointerDownRef.current) return;
    const deltaX = e.clientX - dragStartXRef.current;
    if (Math.abs(deltaX) > 6) {
      hasDraggedRef.current = true;
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!pointerDownRef.current) return;
    pointerDownRef.current = false;
    setIsDragging(false);

    const deltaX = e.clientX - dragStartXRef.current;
    if (Math.abs(deltaX) >= 48) {
      if (deltaX < 0) {
        goNext();
      } else {
        goPrev();
      }
    }
  };

  const handlePointerCancel = () => {
    pointerDownRef.current = false;
    setIsDragging(false);
  };

  // Teclado ArrowLeft / ArrowRight
  const handleStageKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      goNext();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goPrev();
    }
  };

  // Hover no card central e nos cards laterais ±1
  const handleCardEnter = (card: HTMLElement, offset: number) => {
    if (pointerDownRef.current) return;
    const reduced = prefersReducedMotion();

    if (offset === 0) {
      const mockupEl = card.querySelector('.mockup-body');
      const btnEl = card.querySelector('.btn-card-arrow');
      const arrowEl = card.querySelector('.btn-card-arrow-icon');

      if (!reduced) {
        gsap.to(card, { y: -4, duration: 0.2, ease: 'power2.out', overwrite: 'auto' });
        if (mockupEl) {
          gsap.to(mockupEl, { scale: 1.03, duration: 0.45, ease: 'power2.out', force3D: true, overwrite: 'auto' });
        }
        if (arrowEl) {
          gsap.to(arrowEl, { x: 2, y: -2, duration: 0.2, ease: 'power2.out', overwrite: 'auto' });
        }
      }

      if (btnEl) {
        gsap.to(btnEl, {
          backgroundColor: '#E11D2E',
          borderColor: '#E11D2E',
          color: '#FFFFFF',
          duration: 0.2,
          ease: 'power2.out',
          overwrite: 'auto',
        });
      }
    } else if (Math.abs(offset) === 1 && !isMobile && !reduced) {
      // Hover cards ±1: opacity 0.55 → 0.78, blur(2.5px) → blur(1px) em 220ms ease-out
      gsap.to(card, {
        opacity: 0.78,
        filter: 'blur(1px)',
        duration: 0.22,
        ease: 'power2.out',
        overwrite: 'auto',
      });
    }
  };

  const handleCardLeave = (card: HTMLElement, offset: number) => {
    const reduced = prefersReducedMotion();

    if (offset === 0) {
      const mockupEl = card.querySelector('.mockup-body');
      const btnEl = card.querySelector('.btn-card-arrow');
      const arrowEl = card.querySelector('.btn-card-arrow-icon');

      gsap.to(card, { y: 0, duration: 0.2, ease: 'power2.out', overwrite: 'auto' });
      if (mockupEl) {
        gsap.to(mockupEl, { scale: 1, duration: 0.45, ease: 'power2.out', force3D: true, overwrite: 'auto' });
      }
      if (btnEl) {
        gsap.to(btnEl, {
          backgroundColor: '#131317',
          borderColor: 'rgba(248, 248, 246, 0.14)',
          color: '#E11D2E',
          duration: 0.2,
          ease: 'power2.out',
          overwrite: 'auto',
        });
      }
      if (arrowEl) {
        gsap.to(arrowEl, { x: 0, y: 0, duration: 0.2, ease: 'power2.out', overwrite: 'auto' });
      }
    } else if (Math.abs(offset) === 1 && !isMobile && !reduced) {
      gsap.to(card, {
        opacity: 0.55,
        filter: 'blur(2.5px)',
        duration: 0.22,
        ease: 'power2.out',
        overwrite: 'auto',
      });
    }
  };

  const formattedCurrent = String(activeIndex + 1).padStart(2, '0');
  const formattedTotal = String(total).padStart(2, '0');

  return (
    <section className="projects-section" id="projetos" ref={sectionRef}>
      {/* Bolsão Rubi Sutil + Cluster de dots #E11D2E (32×32px) atrás do lado direito da galeria */}
      <div className="projects-backdrop" aria-hidden="true">
        <div className="projects-ruby-pocket" />
        <div className="projects-dot-cluster" />
      </div>

      <div className="container projects-container">
        <div className="projects-header">
          <div className="projects-header-left">
            <span className="eyebrow">
              <span className="eyebrow-star" aria-hidden="true">✦</span>
              03 · PROJETOS SELECIONADOS
            </span>
            <h2 className="projects-title">
              Projetos que construí e
              <br />
              <span className="projects-title-accent">acompanhei de perto.</span>
            </h2>
          </div>

          <div className="projects-header-right">
            <p className="projects-subtitle">
              Aplicações reais desenvolvidas na CESAR School, Focus Solutions e
              estudos pessoais. Cada projeto comunica contexto, contribuição
              verificada e stack.
            </p>

            {/* Controles Topo Direito: Contador 01 / 06 + Setas 40×40px (loop infinito) */}
            <div
              className="carousel-controls"
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
            >
              <div className="carousel-counter" aria-live="polite">
                <span className="carousel-counter-current">{formattedCurrent}</span>
                <span className="carousel-counter-total"> / {formattedTotal}</span>
              </div>

              <div className="carousel-nav-buttons">
                <button
                  type="button"
                  className="carousel-nav-btn"
                  aria-label="Projeto anterior"
                  onClick={goPrev}
                >
                  ←
                </button>
                <button
                  type="button"
                  className="carousel-nav-btn"
                  aria-label="Próximo projeto"
                  onClick={goNext}
                >
                  →
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Carrossel 3D com Rotação Automática */}
        <div
          className="projects-3d-wrapper"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <div
            className={`projects-3d-stage ${isDragging ? 'is-dragging' : ''}`}
            role="region"
            aria-roledescription="carousel"
            aria-label="Projetos selecionados"
            tabIndex={0}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerCancel}
            onKeyDown={handleStageKeyDown}
          >
            {projects.map((project, idx) => {
              const offset = getCircularOffset(idx, activeIndex, total);
              const isCenter = offset === 0;

              return (
                <article
                  key={project.id}
                  ref={(el) => {
                    cardRefs.current[idx] = el;
                  }}
                  className={`project-3d-card ${isCenter ? 'is-center' : 'is-side'}`}
                  data-interactive="true"
                  aria-current={isCenter ? 'true' : undefined}
                  onClick={() => {
                    if (hasDraggedRef.current) {
                      hasDraggedRef.current = false;
                      return;
                    }
                    if (!isCenter) {
                      setActiveIndex(idx);
                      return;
                    }
                    setSelectedProject(project);
                  }}
                  onMouseEnter={(e) => handleCardEnter(e.currentTarget, offset)}
                  onMouseLeave={(e) => handleCardLeave(e.currentTarget, offset)}
                >
                  <div className="project-window">
                    <div className="project-window-bar">
                      <div className="project-window-dots" aria-hidden="true">
                        <span className="dot" />
                        <span className="dot" />
                        <span className="dot" />
                      </div>
                      <span className="project-window-url">{project.url}</span>
                    </div>
                    <div className="project-window-viewport">
                      <ProjectMockup id={project.id} />
                    </div>
                  </div>

                  <div className="project-meta">
                    <div className="project-title-row">
                      <h3 className="project-title">{project.title}</h3>
                      <button
                        type="button"
                        className="btn-card-arrow"
                        aria-label={`Abrir estudo de caso: ${project.title}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          if (hasDraggedRef.current) return;
                          setSelectedProject(project);
                        }}
                      >
                        <span className="btn-card-arrow-icon" aria-hidden="true">↗</span>
                      </button>
                    </div>
                    <p className="project-description">{project.description}</p>
                    <p className="project-stack">{project.stack}</p>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Máscaras laterais 80px para #09090B */}
          <div className="projects-3d-fade projects-3d-fade--left" aria-hidden="true" />
          <div className="projects-3d-fade projects-3d-fade--right" aria-hidden="true" />

          {/* Rodapé: Dots clicáveis + Barra de progresso 4800ms */}
          <div className="carousel-footer">
            <div className="carousel-dots" role="tablist" aria-label="Selecionar projeto">
              {projects.map((project, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={project.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Ir para ${project.title}`}
                    className={`carousel-dot ${isActive ? 'is-active' : ''}`}
                    onClick={() => setActiveIndex(idx)}
                  />
                );
              })}
            </div>

            <div className="carousel-progress-track" aria-hidden="true">
              <div className="carousel-progress-fill" ref={progressFillRef} />
            </div>
          </div>
        </div>
      </div>

      {/* Modal Estudo de Caso (GSAP 320ms ease-out) */}
      {selectedProject && (
        <div
          ref={overlayRef}
          className="case-study-overlay"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
          onClick={() => setSelectedProject(null)}
        >
          <div
            ref={dialogRef}
            className="case-study-dialog"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="case-study-head">
              <div>
                <span className="eyebrow">
                  <span className="eyebrow-star" aria-hidden="true">✦</span>
                  ESTUDO DE CASO
                </span>
                <h3 id="case-study-title" className="case-study-title">
                  {selectedProject.title}
                </h3>
                <p className="case-study-stack">{selectedProject.stack}</p>
              </div>
              <button
                type="button"
                className="case-study-close"
                aria-label="Fechar estudo de caso"
                onClick={() => setSelectedProject(null)}
              >
                ×
              </button>
            </div>

            <div className="case-study-body">
              <div className="case-study-row">
                <span className="case-study-label">01 · O PROBLEMA</span>
                <p className="case-study-text">{selectedProject.problem}</p>
              </div>
              <div className="case-study-row">
                <span className="case-study-label">02 · A SOLUÇÃO</span>
                <p className="case-study-text">{selectedProject.solution}</p>
              </div>
              <div className="case-study-row">
                <span className="case-study-label">03 · CONTRIBUIÇÃO VERIFICADA</span>
                <p className="case-study-text">{selectedProject.contribution}</p>
              </div>
            </div>

            <div className="case-study-actions">
              {selectedProject.href ? (
                <a
                  href={selectedProject.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-crimson"
                >
                  <span>Ver repositório</span>
                  <span className="btn-crimson-badge" aria-hidden="true">
                    <span className="btn-crimson-arrow">↗</span>
                  </span>
                </a>
              ) : (
                <a
                  href="#contato"
                  className="btn-crimson"
                  onClick={() => setSelectedProject(null)}
                >
                  <span>Conversar sobre este projeto</span>
                  <span className="btn-crimson-badge" aria-hidden="true">
                    <span className="btn-crimson-arrow">↗</span>
                  </span>
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
