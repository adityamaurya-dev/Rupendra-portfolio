import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Aperture, ShieldCheck, UsersThree } from '@phosphor-icons/react';
import { PROFILE } from '../data/resume';
import { PortraitFrame } from './PortraitFrame';
import { TiltCard } from './TiltCard';

interface AboutProps {
  portraitSrc: string | null;
  onUploadPortrait: (dataUrl: string) => void;
}

const HIGHLIGHTS = [
  {
    icon: Aperture,
    title: 'Routine Imaging Support',
    text: 'Familiarity with CR and dental X-ray equipment in organized hospital workflows.',
  },
  {
    icon: ShieldCheck,
    title: 'Safety & Comfort First',
    text: 'Clear instructions and steady attention to safe work practices for every patient.',
  },
  {
    icon: UsersThree,
    title: 'Clinical Coordination',
    text: 'Consistent collaboration with hospital teams for smooth radiology service.',
  },
];

export function About({ portraitSrc, onUploadPortrait }: AboutProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      gsap.from('.about-reveal', {
        y: 34,
        opacity: 0,
        duration: 0.75,
        stagger: 0.12,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 76%',
          once: true,
        },
      });

      gsap.to('.about-portrait-float', {
        y: -26,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative px-4 py-24 sm:px-6 sm:py-32 lg:px-8"
      aria-labelledby="about-heading"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Portrait side */}
          <div className="lg:col-span-5">
            <div className="about-portrait-float will-change-transform">
              <PortraitFrame
                portraitSrc={portraitSrc}
                onUpload={onUploadPortrait}
                variant="about"
                allowUpload={false}
              />
            </div>
          </div>

          {/* Narrative side */}
          <div className="lg:col-span-7">
            <p className="about-reveal font-mono text-xs uppercase tracking-[0.28em] text-cyanGlow">
              01 / Profile Introduction
            </p>
            <h2
              id="about-heading"
              className="about-reveal mt-3 font-display text-[clamp(2.2rem,4.5vw,3.6rem)] font-bold uppercase tracking-[-0.02em] text-white"
            >
              About <span className="text-electric-cyan">Me</span>
            </h2>

            <div className="about-reveal mt-7 space-y-5 text-base leading-relaxed text-slate-300 sm:text-lg">
              {PROFILE.about.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>

            <div className="about-reveal mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {HIGHLIGHTS.map(({ icon: Icon, title, text }) => (
                <TiltCard key={title} className="p-5" maxTilt={5}>
                  <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-cyanGlow/30 bg-electric/15 text-cyanGlow">
                    <Icon size={20} weight="duotone" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-sm font-semibold text-white">{title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-300">{text}</p>
                </TiltCard>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
