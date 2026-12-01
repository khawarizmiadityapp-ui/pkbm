import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { animate, hover, press, scroll } from 'motion';

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

let lenisInstance: Lenis | null = null;
let tickerCallback: ((time: number) => void) | null = null;

function isReducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function isCoarsePointer(): boolean {
  return window.matchMedia('(pointer: coarse)').matches;
}

function initLenis(): Lenis | null {
  if (lenisInstance || isCoarsePointer()) return lenisInstance;

  const lenis = new Lenis({
    duration: 1.1,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    syncTouch: false,
  });

  lenis.on('scroll', ScrollTrigger.update);

  tickerCallback = (time: number) => {
    lenis.raf(time * 1000);
  };
  gsap.ticker.add(tickerCallback);
  gsap.ticker.lagSmoothing(0);

  // Smooth anchor scrolling with Lenis on desktop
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

function destroyLenis() {
  if (tickerCallback) {
    gsap.ticker.remove(tickerCallback);
    tickerCallback = null;
  }
  if (lenisInstance) {
    lenisInstance.destroy();
    lenisInstance = null;
  }
}

function initScrollProgress() {
  const bar = document.getElementById('scroll-progress-bar');
  if (!bar) return;

  scroll(animate(bar, { scaleX: [0, 1] }, { ease: 'linear' }));
}

function playHeroTextTimeline(replayOnly = false, isMobile = false) {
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
      { yPercent: isMobile ? 60 : 115, opacity: 0 },
      {
        yPercent: 0,
        opacity: 1,
        duration: isMobile ? 0.55 : 0.85,
        stagger: isMobile ? 0.04 : 0.065,
        clearProps: 'transform',
      },
    );
  }

  if (heroDescWords.length > 0) {
    tl.fromTo(
      heroDescWords,
      { yPercent: isMobile ? 45 : 100, opacity: 0 },
      {
        yPercent: 0,
        opacity: 1,
        duration: isMobile ? 0.45 : 0.65,
        stagger: isMobile ? 0.015 : 0.025,
        ease: 'power3.out',
        clearProps: 'transform',
      },
      heroWords.length > 0 ? '-=0.4' : 0,
    );
  }

  if (replayOnly) return tl;

  if (heroItems.length > 0) {
    tl.fromTo(
      heroItems,
      { y: isMobile ? 16 : 26, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: isMobile ? 0.5 : 0.75,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform',
      },
      '-=0.35',
    );
  }

  if (heroBadges.length > 0) {
    tl.fromTo(
      heroBadges,
      { y: 12, opacity: 0, scale: 0.94 },
      {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 0.45,
        stagger: 0.06,
        ease: 'back.out(1.5)',
        clearProps: 'transform',
      },
      '-=0.3',
    );
  }

  if (heroControls) {
    tl.fromTo(
      heroControls,
      { y: 14, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.55,
        ease: 'power3.out',
        clearProps: 'transform',
      },
      '-=0.3',
    );
  }

  if (heroStats) {
    tl.fromTo(
      heroStats,
      { y: isMobile ? 20 : 34, opacity: 0, scale: 0.98 },
      {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: isMobile ? 0.55 : 0.8,
        ease: 'power3.out',
        clearProps: 'transform',
      },
      '-=0.35',
    );
  }

  return tl;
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
      duration: 1.4,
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

function initGsapScrollReveals(isMobile: boolean) {
  const dist = isMobile ? 18 : 30;
  const dur = isMobile ? 0.55 : 0.78;

  document.querySelectorAll<HTMLElement>('[data-gsap-reveal]').forEach((el) => {
    const direction = el.dataset.gsapReveal || 'up';
    // On narrow mobile screens, convert horizontal slides to vertical to avoid horizontal overflow
    const xOffset = isMobile ? 0 : direction === 'left' ? -dist : direction === 'right' ? dist : 0;
    const yOffset = isMobile ? dist : direction === 'up' ? dist : direction === 'down' ? -dist : 0;

    gsap.fromTo(
      el,
      { x: xOffset, y: yOffset, opacity: 0 },
      {
        x: 0,
        y: 0,
        opacity: 1,
        duration: dur,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: el,
          start: 'top 88%',
          once: true,
        },
      },
    );
  });

  document.querySelectorAll<HTMLElement>('[data-gsap-stagger-group]').forEach((group) => {
    const items = group.querySelectorAll<HTMLElement>('[data-gsap-stagger-item]');
    if (items.length === 0) return;

    gsap.fromTo(
      items,
      { y: isMobile ? 20 : 32, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: isMobile ? 0.5 : 0.7,
        stagger: isMobile ? 0.06 : 0.09,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: group,
          start: 'top 86%',
          once: true,
        },
      },
    );
  });
}

function initDesktopParallax() {
  const heroEmblem = document.querySelector<HTMLElement>('[data-hero-emblem]');
  const heroContent = document.querySelector<HTMLElement>('[data-hero-content]');
  const heroSection = heroContent?.closest('section') ?? null;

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

  if (heroContent && heroSection) {
    gsap.to(heroContent, {
      y: 40,
      opacity: 0.35,
      ease: 'none',
      scrollTrigger: {
        trigger: heroSection,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
      },
    });
  }

  document.querySelectorAll<HTMLElement>('[data-parallax]').forEach((el) => {
    const speed = parseFloat(el.dataset.parallax || '0.15');
    const distance = speed * 150;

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

  document.querySelectorAll<HTMLElement>('[data-parallax-img]').forEach((img) => {
    gsap.fromTo(
      img,
      { yPercent: -7, scale: 1.1 },
      {
        yPercent: 7,
        scale: 1.1,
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

  document.querySelectorAll<HTMLElement>('[data-parallax-book]').forEach((book) => {
    const depth = parseFloat(book.dataset.parallaxBook || '1');
    gsap.to(book, {
      y: -16 * depth,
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
  const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  document.querySelectorAll<HTMLElement>('[data-motion-button]').forEach((btn) => {
    if (canHover) {
      hover(btn, () => {
        animate(btn, { scale: 1.03, y: -1 }, { type: 'spring', stiffness: 420, damping: 24 });
        return () => {
          animate(btn, { scale: 1, y: 0 }, { type: 'spring', stiffness: 420, damping: 26 });
        };
      });
    }

    press(btn, () => {
      animate(btn, { scale: 0.96 }, { type: 'spring', stiffness: 500, damping: 28 });
      return () => {
        animate(btn, { scale: 1 }, { type: 'spring', stiffness: 420, damping: 24 });
      };
    });
  });

  if (!canHover) return;

  document.querySelectorAll<HTMLElement>('[data-motion-card]').forEach((card) => {
    hover(card, () => {
      animate(card, { y: -6 }, { type: 'spring', stiffness: 320, damping: 22 });
      return () => {
        animate(card, { y: 0 }, { type: 'spring', stiffness: 320, damping: 24 });
      };
    });
  });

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
  if (isReducedMotion()) {
    destroyLenis();
    return;
  }

  initScrollProgress();
  initCountUp();
  initMotionInteractions();

  const mm = gsap.matchMedia();

  // Desktop: Lenis smooth scroll + full Parallax + crisp GSAP reveals
  mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
    initLenis();
    playHeroTextTimeline(false, false);
    initGsapScrollReveals(false);
    initDesktopParallax();

    const onReplay = () => playHeroTextTimeline(true, false);
    window.addEventListener('pkbm:hero-text-replay', onReplay);

    return () => {
      window.removeEventListener('pkbm:hero-text-replay', onReplay);
      destroyLenis();
    };
  });

  // Mobile: native touch scroll (no Lenis hijack), no heavy parallax scrub, lighter/faster reveals
  mm.add('(max-width: 767px) and (prefers-reduced-motion: no-preference)', () => {
    destroyLenis();
    playHeroTextTimeline(false, true);
    initGsapScrollReveals(true);

    const onReplay = () => playHeroTextTimeline(true, true);
    window.addEventListener('pkbm:hero-text-replay', onReplay);

    return () => {
      window.removeEventListener('pkbm:hero-text-replay', onReplay);
    };
  });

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
