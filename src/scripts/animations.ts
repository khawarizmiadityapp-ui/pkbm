import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { animate, hover, press, scroll } from 'motion';

gsap.registerPlugin(ScrollTrigger);

let lenisInstance: Lenis | null = null;
let tickerCallback: ((time: number) => void) | null = null;

function initLenis(): Lenis | null {
  if (lenisInstance) return lenisInstance;

  const lenis = new Lenis({
    duration: 1.15,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    touchMultiplier: 1.5,
  });

  lenis.on('scroll', ScrollTrigger.update);

  tickerCallback = (time: number) => {
    lenis.raf(time * 1000);
  };
  gsap.ticker.add(tickerCallback);
  gsap.ticker.lagSmoothing(0);

  // Smooth anchor scrolling with Lenis
  document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (event) => {
      const targetId = anchor.getAttribute('href');
      if (!targetId || targetId === '#') return;
      const targetEl = document.querySelector<HTMLElement>(targetId);
      if (!targetEl) return;

      event.preventDefault();
      lenis.scrollTo(targetEl, { offset: -72 });
    });
  });

  lenisInstance = lenis;
  return lenis;
}

function initScrollProgress() {
  const bar = document.getElementById('scroll-progress-bar');
  if (!bar) return;

  scroll(animate(bar, { scaleX: [0, 1] }, { ease: 'linear' }));
}

function playHeroTextTimeline(replayOnly = false) {
  const heroWords = document.querySelectorAll<HTMLElement>('[data-hero-word]');
  const heroDescWords = document.querySelectorAll<HTMLElement>('[data-hero-desc-word]');
  const heroItems = document.querySelectorAll<HTMLElement>('[data-hero-stagger]');
  const heroBadges = document.querySelectorAll<HTMLElement>('[data-hero-badge]');
  const heroControls = document.querySelector<HTMLElement>('[data-hero-controls]');
  const heroStats = document.querySelector<HTMLElement>('[data-hero-stats]');

  gsap.killTweensOf([heroWords, heroDescWords]);

  const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });

  if (heroWords.length > 0) {
    tl.fromTo(
      heroWords,
      { yPercent: 115, opacity: 0 },
      {
        yPercent: 0,
        opacity: 1,
        duration: 0.85,
        stagger: 0.065,
        clearProps: 'transform',
      },
    );
  }

  if (heroDescWords.length > 0) {
    tl.fromTo(
      heroDescWords,
      { yPercent: 100, opacity: 0 },
      {
        yPercent: 0,
        opacity: 1,
        duration: 0.65,
        stagger: 0.025,
        ease: 'power3.out',
        clearProps: 'transform',
      },
      heroWords.length > 0 ? '-=0.5' : 0,
    );
  }

  if (replayOnly) return tl;

  if (heroItems.length > 0) {
    tl.fromTo(
      heroItems,
      { y: 26, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.75,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform',
      },
      '-=0.45',
    );
  }

  if (heroBadges.length > 0) {
    tl.fromTo(
      heroBadges,
      { y: 16, opacity: 0, scale: 0.92 },
      {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 0.55,
        stagger: 0.08,
        ease: 'back.out(1.6)',
        clearProps: 'transform',
      },
      '-=0.4',
    );
  }

  if (heroControls) {
    tl.fromTo(
      heroControls,
      { y: 18, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.65,
        ease: 'power3.out',
        clearProps: 'transform',
      },
      '-=0.35',
    );
  }

  if (heroStats) {
    tl.fromTo(
      heroStats,
      { y: 36, opacity: 0, scale: 0.97 },
      {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 0.85,
        ease: 'power3.out',
        clearProps: 'transform',
      },
      '-=0.45',
    );
  }

  return tl;
}

function initHeroAnimations() {
  const heroEmblem = document.querySelector<HTMLElement>('[data-hero-emblem]');
  const heroContent = document.querySelector<HTMLElement>('[data-hero-content]');
  const heroSection = heroContent?.closest('section') ?? null;

  playHeroTextTimeline(false);

  window.addEventListener('pkbm:hero-text-replay', () => {
    playHeroTextTimeline(true);
  });

  if (heroEmblem) {
    gsap.fromTo(
      heroEmblem,
      { scale: 0.85, opacity: 0 },
      { scale: 1, opacity: 0.14, duration: 1.2, ease: 'power2.out' },
    );
    gsap.to(heroEmblem, {
      rotation: 360,
      duration: 90,
      repeat: -1,
      ease: 'none',
    });
  }

  // Multi-layer scroll parallax on hero foreground
  if (heroContent && heroSection) {
    gsap.to(heroContent, {
      y: 42,
      opacity: 0.3,
      ease: 'none',
      scrollTrigger: {
        trigger: heroSection,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
      },
    });
  }
}

function initCountUp() {
  const counters = document.querySelectorAll<HTMLElement>('[data-count-up]');
  counters.forEach((el) => {
    const rawText = el.dataset.countUp ?? el.textContent?.trim() ?? '';
    const match = rawText.match(/^([\d.,]+)(.*)$/);
    if (!match) return;

    const numericStr = match[1];
    const suffix = match[2] ?? '';
    const usesDotThousands = numericStr.includes('.');
    const targetValue = parseInt(numericStr.replace(/\./g, ''), 10);
    if (Number.isNaN(targetValue)) return;

    const obj = { val: 0 };
    gsap.to(obj, {
      val: targetValue,
      duration: 1.6,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 92%',
        once: true,
      },
      onUpdate: () => {
        const rounded = Math.round(obj.val);
        const formatted = usesDotThousands
          ? rounded.toLocaleString('id-ID')
          : String(rounded);
        el.textContent = `${formatted}${suffix}`;
      },
    });
  });
}

function initGsapScrollReveals() {
  // Single section/block reveals
  document.querySelectorAll<HTMLElement>('[data-gsap-reveal]').forEach((el) => {
    const direction = el.dataset.gsapReveal || 'up';
    const xOffset = direction === 'left' ? -32 : direction === 'right' ? 32 : 0;
    const yOffset = direction === 'up' ? 32 : direction === 'down' ? -32 : 0;

    gsap.fromTo(
      el,
      { x: xOffset, y: yOffset, opacity: 0 },
      {
        x: 0,
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: el,
          start: 'top 86%',
          once: true,
        },
      },
    );
  });

  // Staggered card/list groups
  document.querySelectorAll<HTMLElement>('[data-gsap-stagger-group]').forEach((group) => {
    const items = group.querySelectorAll<HTMLElement>('[data-gsap-stagger-item]');
    if (items.length === 0) return;

    gsap.fromTo(
      items,
      { y: 34, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.72,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: group,
          start: 'top 84%',
          once: true,
        },
      },
    );
  });
}

function initParallax() {
  // Generic vertical parallax layers
  document.querySelectorAll<HTMLElement>('[data-parallax]').forEach((el) => {
    const speed = parseFloat(el.dataset.parallax || '0.15');
    const distance = speed * 160;

    gsap.fromTo(
      el,
      { y: -distance * 0.35 },
      {
        y: distance,
        ease: 'none',
        scrollTrigger: {
          trigger: el.closest('section') ?? el,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      },
    );
  });

  // Subtle image parallax inside overflow-hidden containers
  document.querySelectorAll<HTMLElement>('[data-parallax-img]').forEach((img) => {
    gsap.fromTo(
      img,
      { yPercent: -8, scale: 1.12 },
      {
        yPercent: 8,
        scale: 1.12,
        ease: 'none',
        scrollTrigger: {
          trigger: img.parentElement ?? img,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      },
    );
  });

  // Fanned book covers depth parallax in Perpustakaan Digital
  document.querySelectorAll<HTMLElement>('[data-parallax-book]').forEach((book) => {
    const depth = parseFloat(book.dataset.parallaxBook || '1');
    gsap.to(book, {
      y: -18 * depth,
      ease: 'none',
      scrollTrigger: {
        trigger: book.closest('section') ?? book,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true,
      },
    });
  });
}

function initMotionInteractions() {
  // Tactile spring hover & press on buttons
  document.querySelectorAll<HTMLElement>('[data-motion-button]').forEach((btn) => {
    hover(btn, () => {
      animate(btn, { scale: 1.03, y: -1 }, { type: 'spring', stiffness: 420, damping: 24 });
      return () => {
        animate(btn, { scale: 1, y: 0 }, { type: 'spring', stiffness: 420, damping: 26 });
      };
    });

    press(btn, () => {
      animate(btn, { scale: 0.96 }, { type: 'spring', stiffness: 500, damping: 28 });
      return () => {
        animate(btn, { scale: 1 }, { type: 'spring', stiffness: 420, damping: 24 });
      };
    });
  });

  // Smooth spring lift on interactive cards
  document.querySelectorAll<HTMLElement>('[data-motion-card]').forEach((card) => {
    hover(card, () => {
      animate(card, { y: -6 }, { type: 'spring', stiffness: 320, damping: 22 });
      return () => {
        animate(card, { y: 0 }, { type: 'spring', stiffness: 320, damping: 24 });
      };
    });
  });

  // Gentle spring bounce on floating WhatsApp button
  document.querySelectorAll<HTMLElement>('[data-motion-float]').forEach((el) => {
    hover(el, () => {
      animate(el, { scale: 1.12, rotate: -6 }, { type: 'spring', stiffness: 380, damping: 18 });
      return () => {
        animate(el, { scale: 1, rotate: 0 }, { type: 'spring', stiffness: 380, damping: 20 });
      };
    });
  });
}

export function initSiteAnimations() {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) return;

  initLenis();
  initScrollProgress();
  initHeroAnimations();
  initCountUp();
  initGsapScrollReveals();
  initParallax();
  initMotionInteractions();

  // Refresh ScrollTrigger after images finish loading
  window.addEventListener('load', () => {
    ScrollTrigger.refresh();
  });
}

if (typeof window !== 'undefined') {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initSiteAnimations, { once: true });
  } else {
    initSiteAnimations();
  }
}
