import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowDown, ArrowUpRight, MapPin } from '@phosphor-icons/react';
import { PROFILE } from '../data/resume';
import { MagneticButton } from './MagneticButton';
import { PortraitFrame } from './PortraitFrame';

interface HeroProps {
  portraitSrc: string | null;
  onUploadPortrait: (dataUrl: string) => void;
}

export function Hero({ portraitSrc, onUploadPortrait }: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const portraitWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduced) return;

      gsap.from('.hero-stagger', {
        y: 28,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: 'expo.out',
        delay: 0.72,
        clearProps: 'transform,opacity',
      });

      gsap.from('.hero-portrait', {
        scale: 0.94,
        y: 30,
        opacity: 0,
        duration: 1.05,
        ease: 'expo.out',
        delay: 0.82,
        clearProps: 'transform,opacity',
      });

      // Subtle scroll-linked parallax on the portrait frame
      if (portraitWrapRef.current) {
        gsap.to(portraitWrapRef.current, {
          yPercent: 10,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
    }, sectionRef);

    // Subtle mouse parallax for portrait wrapper on fine pointers
    const onPointerMove = (e: PointerEvent) => {
      if (!portraitWrapRef.current) return;
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      gsap.to(portraitWrapRef.current, {
        x: nx * 18,
        rotateY: nx * 5,
        rotateX: -ny * 4,
        transformPerspective: 1000,
        duration: 0.7,
        ease: 'power2.out',
      });
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      ctx.revert();
    };
  }, []);

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative flex min-h-screen items-center overflow-hidden px-4 pb-16 pt-28 sm:px-6 lg:px-8"
      aria-label="Hero"
    >
      {/* Subtle hero radial electric backlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[720px] w-[960px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-25 blur-[130px]"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(8, 123, 255, 0.5) 0%, rgba(0, 217, 255, 0.15) 45%, transparent 72%)',
        }}
      />

      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Left Content Column */}
        <div className="order-2 lg:order-1 lg:col-span-7">
          <div className="hero-stagger inline-flex items-center gap-2 rounded-full border border-cyanGlow/30 bg-electric/10 px-4 py-1.5 backdrop-blur-md">
            <span className="h-2 w-2 rounded-full bg-cyanGlow shadow-[0_0_10px_#00D9FF]" />
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-cyanGlow">
              Radiology Department · Raebareli
            </span>
          </div>

          <h1 className="hero-stagger mt-6 font-display text-[clamp(2.65rem,6vw,5.4rem)] font-bold uppercase leading-[0.98] tracking-[-0.03em] text-white">
            <span className="block">Rupendra</span>
            <span className="block text-radiant">Kumar Maurya</span>
          </h1>

          <p className="hero-stagger mt-5 font-mono text-xs uppercase tracking-[0.24em] text-cyanGlow sm:text-sm">
            {PROFILE.title}
          </p>

          <p className="hero-stagger mt-6 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
            {PROFILE.tagline}
          </p>

          <div className="hero-stagger mt-9 flex flex-wrap items-center gap-4">
            <MagneticButton href="#experience" variant="primary">
              Explore My Experience
              <ArrowUpRight size={17} weight="bold" aria-hidden="true" />
            </MagneticButton>
            <MagneticButton href="#contact" variant="secondary">
              Contact Me
            </MagneticButton>
          </div>

          {/* Factual metadata strip strictly from resume */}
          <div className="hero-stagger mt-12 grid max-w-xl grid-cols-2 gap-4 border-t border-white/10 pt-7 sm:grid-cols-3">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-400">
                Hospital
              </p>
              <p className="mt-1 text-sm font-semibold text-white">Aarogya Hospital</p>
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-400">
                Tenure
              </p>
              <p className="mt-1 text-sm font-semibold text-white">2021 – 2026</p>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-400">
                Location
              </p>
              <p className="mt-1 inline-flex items-center gap-1 text-sm font-semibold text-white">
                <MapPin size={14} weight="duotone" className="text-cyanGlow" aria-hidden="true" />
                Raebareli, UP
              </p>
            </div>
          </div>
        </div>

        {/* Right Portrait Column */}
        <div className="order-1 lg:order-2 lg:col-span-5">
          <div ref={portraitWrapRef} className="hero-portrait will-change-transform">
            <PortraitFrame
              portraitSrc={portraitSrc}
              onUpload={onUploadPortrait}
              variant="hero"
              allowUpload
            />
          </div>
        </div>
      </div>

      {/* Animated scroll indicator */}
      <a
        href="#about"
        aria-label="Scroll to About Me"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-slate-400 transition hover:text-cyanGlow sm:flex"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.28em]">Scroll</span>
        <span className="h-9 w-[1px] origin-top bg-gradient-to-b from-cyanGlow to-transparent animate-pulse-line" />
        <ArrowDown size={14} aria-hidden="true" />
      </a>
    </section>
  );
}
