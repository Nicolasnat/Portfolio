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

// Velocidade de rotação contínua (cards por segundo — 1 volta completa de 6 cards em ~34s)
const AUTO_SPIN_SPEED = 0.175;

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

function wrapCircular(value: number, total: number): number {
  return ((value % total) + total) % total;
}

function getSignedDelta(index: number, position: number, total: number): number {
  let delta = wrapCircular(index - position, total);
  if (delta > total / 2) delta -= total;
  return delta;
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
  const stageRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const progressFillRef = useRef<HTMLDivElement | null>(null);
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const dialogRef = useRef<HTMLDivElement | null>(null);

  // Estado contínuo de rotação 3D (tipo ticker contínuo + drag ao vivo com inércia)
  const posRef = useRef(0);
  const velocityRef = useRef(0);
  const navTweenRef = useRef<gsap.core.Tween | null>(null);

  const isHoveredRef = useRef(false);
  const hoveredCardIdxRef = useRef<number | null>(null);
  const isDraggingRef = useRef(false);
  const hasDraggedRef = useRef(false);
  const isInViewRef = useRef(false);
  const isTabHiddenRef = useRef(false);
  const isModalOpenRef = useRef(false);
  const isMobileRef = useRef(typeof window !== 'undefined' ? window.innerWidth <= 768 : false);

  const dragStartXRef = useRef(0);
  const lastPointerXRef = useRef(0);
  const lastPointerTimeRef = useRef(0);
  const lastActiveRef = useRef(0);

  const [activeIndex, setActiveIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const total = projects.length;

  useEffect(() => {
    isModalOpenRef.current = selectedProject !== null;
  }, [selectedProject]);

  // Aplica a geometria 3D orbital contínua a todos os 6 cards a 60fps
  const renderCarouselFrame = useCallback(() => {
    const pos = posRef.current;
    const reduced = prefersReducedMotion();
    const mobile = isMobileRef.current;
    const nearestIdx = wrapCircular(Math.round(pos), total);

    if (nearestIdx !== lastActiveRef.current) {
      lastActiveRef.current = nearestIdx;
      setActiveIndex(nearestIdx);
    }

    // Barra de progresso contínua sincronizada com o giro
    if (progressFillRef.current) {
      const normalized = wrapCircular(pos, total) / total;
      const fillRatio = Math.max(0.06, normalized);
      progressFillRef.current.style.transform = `scaleX(${fillRatio.toFixed(4)})`;
    }

    cardRefs.current.forEach((card, idx) => {
      if (!card) return;
      const delta = getSignedDelta(idx, pos, total);
      const absDelta = Math.abs(delta);
      const isFront = absDelta < 0.45;

      card.classList.toggle('is-center', isFront);
      card.classList.toggle('is-side', !isFront);

      if (reduced) {
        card.style.transform = 'translate3d(0, 0, 0)';
        card.style.opacity = idx === nearestIdx ? '1' : '0';
        card.style.filter = 'none';
        card.style.zIndex = idx === nearestIdx ? '30' : '1';
        card.style.pointerEvents = idx === nearestIdx ? 'auto' : 'none';
        return;
      }

      if (mobile) {
        const step = Math.min(window.innerWidth * 0.92, 370);
        const x = delta * step;
        const scale = Math.max(0.9, 1 - absDelta * 0.08);
        const opacity = Math.max(0, 1 - absDelta * 0.85);
        card.style.transform = `translate3d(${x.toFixed(1)}px, 0, 0) scale(${scale.toFixed(4)})`;
        card.style.opacity = opacity.toFixed(3);
        card.style.filter = 'none';
        card.style.zIndex = String(Math.round(30 - absDelta * 10));
        card.style.pointerEvents = absDelta < 1.2 ? 'auto' : 'none';
        return;
      }

      // Órbita 3D contínua (cilindro suave em 360° sem pausas nem saltos)
      const angle = (delta / total) * Math.PI * 2;
      const sinA = Math.sin(angle);
      const cosA = Math.cos(angle); // 1 na frente, -1 atrás
      const depthFactor = (cosA + 1) * 0.5; // 1 na frente → 0 atrás

      const radiusX = 485;
      const radiusZ = 225;
      const x = sinA * radiusX;
      const z = (cosA - 1) * radiusZ;
      const rotY = -sinA * 34;
      const scale = 0.68 + 0.32 * depthFactor;

      // Hover nos cards laterais ±1 aumenta nitidez/opacidade suavemente
      const isHoveredSide = hoveredCardIdxRef.current === idx && !isFront && absDelta < 1.5;
      const baseOpacity = Math.max(0, Math.min(1, Math.pow(depthFactor, 1.55) * 1.15 - 0.08));
      const opacity = isHoveredSide ? Math.min(0.85, baseOpacity + 0.22) : baseOpacity;

      const baseBlur = absDelta <= 0.15 ? 0 : Math.min(5.5, (absDelta - 0.15) * 2.4);
      const blur = isHoveredSide ? Math.min(baseBlur, 1) : baseBlur;

      const liftY = hoveredCardIdxRef.current === idx && isFront && !isDraggingRef.current ? -4 : 0;

      card.style.transform = `translate3d(${x.toFixed(2)}px, ${liftY}px, ${z.toFixed(2)}px) rotateY(${rotY.toFixed(2)}deg) scale(${scale.toFixed(4)})`;
      card.style.opacity = opacity.toFixed(3);
      card.style.filter = blur > 0.05 ? `blur(${blur.toFixed(2)}px)` : 'none';
      card.style.zIndex = String(Math.round(depthFactor * 30));
      card.style.pointerEvents = opacity > 0.12 ? 'auto' : 'none';
    });
  }, [total]);

  // Navega suavemente via GSAP para um índice alvo (usado por setas, dots, teclado e clique lateral)
  const animateToPosition = useCallback(
    (targetPos: number) => {
      navTweenRef.current?.kill();
      velocityRef.current = 0;

      if (prefersReducedMotion()) {
        posRef.current = wrapCircular(targetPos, total);
        renderCarouselFrame();
        return;
      }

      const proxy = { pos: posRef.current };
      navTweenRef.current = gsap.to(proxy, {
        pos: targetPos,
        duration: 0.65,
        ease: EDITORIAL_EASE,
        onUpdate: () => {
          posRef.current = proxy.pos;
        },
        onComplete: () => {
          navTweenRef.current = null;
        },
      });
    },
    [renderCarouselFrame, total]
  );

  const goNext = useCallback(() => {
    const target = Math.round(posRef.current) + 1;
    animateToPosition(target);
  }, [animateToPosition]);

  const goPrev = useCallback(() => {
    const target = Math.round(posRef.current) - 1;
    animateToPosition(target);
  }, [animateToPosition]);

  const goToIndex = useCallback(
    (idx: number) => {
      const delta = getSignedDelta(idx, posRef.current, total);
      animateToPosition(posRef.current + delta);
    },
    [animateToPosition, total]
  );

  // Loop contínuo 60fps via gsap.ticker (gira continuamente como as faixas vermelhas + inércia de drag)
  useEffect(() => {
    const onResize = () => {
      isMobileRef.current = window.innerWidth <= 768;
      renderCarouselFrame();
    };
    const onVisibility = () => {
      isTabHiddenRef.current = document.hidden;
    };

    onResize();
    onVisibility();

    const tick = (_time: number, deltaTime: number) => {
      const dt = Math.min(deltaTime / 1000, 0.05);

      if (!isDraggingRef.current && !navTweenRef.current) {
        // Aplica inércia residual após soltar o drag
        if (Math.abs(velocityRef.current) > 0.002) {
          posRef.current += velocityRef.current * dt;
          velocityRef.current *= Math.pow(0.06, dt); // desaceleração suave
        } else {
          velocityRef.current = 0;
          const canAutoSpin =
            !prefersReducedMotion() &&
            !isHoveredRef.current &&
            !isModalOpenRef.current &&
            !isTabHiddenRef.current &&
            isInViewRef.current;

          if (canAutoSpin) {
            posRef.current += AUTO_SPIN_SPEED * dt;
          }
        }
      }

      renderCarouselFrame();
    };

    gsap.ticker.add(tick);
    window.addEventListener('resize', onResize, { passive: true });
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      gsap.ticker.remove(tick);
      navTweenRef.current?.kill();
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [renderCarouselFrame]);

  // Monitora se a seção está na viewport
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const st = ScrollTrigger.create({
      trigger: section,
      start: 'top 92%',
      end: 'bottom 8%',
      onEnter: () => {
        isInViewRef.current = true;
      },
      onEnterBack: () => {
        isInViewRef.current = true;
      },
      onLeave: () => {
        isInViewRef.current = false;
      },
      onLeaveBack: () => {
        isInViewRef.current = false;
      },
    });

    return () => st.kill();
  }, []);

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

  // Modal Estudo de Caso (320ms ease-out)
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

  // Drag ao vivo em tempo real (mouse e touch) + inércia suave ao soltar
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    navTweenRef.current?.kill();
    navTweenRef.current = null;

    isDraggingRef.current = true;
    hasDraggedRef.current = false;
    setIsDragging(true);

    dragStartXRef.current = e.clientX;
    lastPointerXRef.current = e.clientX;
    lastPointerTimeRef.current = performance.now();
    velocityRef.current = 0;

    stageRef.current?.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;

    const totalDelta = e.clientX - dragStartXRef.current;
    if (Math.abs(totalDelta) > 6) {
      hasDraggedRef.current = true;
    }

    const now = performance.now();
    const dt = Math.max(0.008, (now - lastPointerTimeRef.current) / 1000);
    const dx = e.clientX - lastPointerXRef.current;
    const pixelsPerCard = isMobileRef.current ? 280 : 380;
    const cardDelta = -dx / pixelsPerCard;

    posRef.current += cardDelta;
    velocityRef.current = Math.max(-6, Math.min(6, cardDelta / dt));

    lastPointerXRef.current = e.clientX;
    lastPointerTimeRef.current = now;
  };

  const endDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    setIsDragging(false);

    if (stageRef.current?.hasPointerCapture(e.pointerId)) {
      stageRef.current.releasePointerCapture(e.pointerId);
    }

    if (prefersReducedMotion()) {
      velocityRef.current = 0;
      posRef.current = Math.round(posRef.current);
      renderCarouselFrame();
    }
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

  // Hover no card (zoom mockup + botão [↗] invertido)
  const handleCardEnter = (card: HTMLElement, idx: number) => {
    hoveredCardIdxRef.current = idx;
    if (isDraggingRef.current) return;

    const reduced = prefersReducedMotion();
    const delta = Math.abs(getSignedDelta(idx, posRef.current, total));
    if (delta < 0.45) {
      const mockupEl = card.querySelector('.mockup-body');
      const btnEl = card.querySelector('.btn-card-arrow');
      const arrowEl = card.querySelector('.btn-card-arrow-icon');

      if (!reduced) {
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
    }
  };

  const handleCardLeave = (card: HTMLElement, idx: number) => {
    if (hoveredCardIdxRef.current === idx) {
      hoveredCardIdxRef.current = null;
    }

    const mockupEl = card.querySelector('.mockup-body');
    const btnEl = card.querySelector('.btn-card-arrow');
    const arrowEl = card.querySelector('.btn-card-arrow-icon');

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
              onMouseEnter={() => {
                isHoveredRef.current = true;
              }}
              onMouseLeave={() => {
                isHoveredRef.current = false;
              }}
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

        {/* Carrossel 3D Contínuo (gira continuamente + drag ao vivo com inércia) */}
        <div
          className="projects-3d-wrapper"
          onMouseEnter={() => {
            isHoveredRef.current = true;
          }}
          onMouseLeave={() => {
            isHoveredRef.current = false;
          }}
        >
          <div
            ref={stageRef}
            className={`projects-3d-stage ${isDragging ? 'is-dragging' : ''}`}
            role="region"
            aria-roledescription="carousel"
            aria-label="Projetos selecionados"
            tabIndex={0}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={endDrag}
            onPointerCancel={endDrag}
            onKeyDown={handleStageKeyDown}
          >
            {projects.map((project, idx) => (
              <article
                key={project.id}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                className={`project-3d-card ${idx === activeIndex ? 'is-center' : 'is-side'}`}
                data-interactive="true"
                aria-current={idx === activeIndex ? 'true' : undefined}
                onClick={() => {
                  if (hasDraggedRef.current) {
                    hasDraggedRef.current = false;
                    return;
                  }
                  const dist = Math.abs(getSignedDelta(idx, posRef.current, total));
                  if (dist >= 0.45) {
                    goToIndex(idx);
                    return;
                  }
                  setSelectedProject(project);
                }}
                onMouseEnter={(e) => handleCardEnter(e.currentTarget, idx)}
                onMouseLeave={(e) => handleCardLeave(e.currentTarget, idx)}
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
            ))}
          </div>

          {/* Máscaras laterais 80px para #09090B */}
          <div className="projects-3d-fade projects-3d-fade--left" aria-hidden="true" />
          <div className="projects-3d-fade projects-3d-fade--right" aria-hidden="true" />

          {/* Rodapé: Dots clicáveis + Barra de progresso contínua */}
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
                    onClick={() => goToIndex(idx)}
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
