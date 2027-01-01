import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { CalendarBlank, CheckCircle, Hospital, MapPin } from '@phosphor-icons/react';
import { EXPERIENCE } from '../data/resume';
import { TiltCard } from './TiltCard';

export function Experience() {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      if (lineRef.current) {
        gsap.fromTo(
          lineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            transformOrigin: 'top center',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 68%',
              end: 'bottom 70%',
              scrub: 0.4,
            },
          }
        );
      }

      gsap.from('.exp-reveal', {
        y: 32,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 76%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative px-4 py-24 sm:px-6 sm:py-32 lg:px-8"
      aria-labelledby="experience-heading"
    >
      <div className="mx-auto max-w-7xl">
        <div className="max-w-2xl">
          <p className="exp-reveal font-mono text-xs uppercase tracking-[0.28em] text-cyanGlow">
            02 / Career Timeline
          </p>
          <h2
            id="experience-heading"
            className="exp-reveal mt-3 font-display text-[clamp(2.2rem,4.5vw,3.6rem)] font-bold uppercase tracking-[-0.02em] text-white"
          >
            Professional <span className="text-electric-cyan">Experience</span>
          </h2>
          <p className="exp-reveal mt-4 text-base text-slate-300">
            Hospital-based radiology experience supporting structured, patient-focused imaging
            workflows.
          </p>
        </div>

        <div className="relative mt-14 pl-8 sm:pl-14">
          {/* Background track */}
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-3 top-2 w-[2px] bg-white/10 sm:left-5"
          />
          {/* Animated electric-blue connecting beam */}
          <div
            ref={lineRef}
            aria-hidden="true"
            className="absolute bottom-2 left-3 top-2 w-[2px] origin-top bg-gradient-to-b from-electric via-cyanGlow to-electric shadow-[0_0_16px_rgba(0,217,255,0.85)] sm:left-5"
          />

          {EXPERIENCE.map((item) => (
            <div key={`${item.hospital}-${item.duration}`} className="relative pb-6">
              {/* Glowing timeline node */}
              <div
                aria-hidden="true"
                className="absolute -left-[29px] top-8 flex h-5 w-5 items-center justify-center rounded-full border border-cyanGlow bg-obsidian shadow-[0_0_20px_rgba(0,217,255,0.9)] sm:-left-[45px] sm:h-6 sm:w-6"
              >
                <span className="h-2 w-2 rounded-full bg-cyanGlow" />
              </div>

              <TiltCard className="exp-reveal p-7 sm:p-10" maxTilt={4}>
                <div className="flex flex-col gap-5 border-b border-white/10 pb-7 lg:flex-row lg:items-center lg:justify-between">
                  <div>
                    <div className="inline-flex items-center gap-2 rounded-full border border-electric/40 bg-electric/15 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.18em] text-cyanGlow">
                      <Hospital size={14} weight="duotone" aria-hidden="true" />
                      {item.department}
                    </div>
                    <h3 className="mt-4 font-display text-2xl font-bold uppercase tracking-tight text-white sm:text-4xl">
                      {item.hospital}
                    </h3>
                    <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-slate-300">
                      <span className="font-semibold text-white">{item.role}</span>
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin
                          size={15}
                          weight="duotone"
                          className="text-cyanGlow"
                          aria-hidden="true"
                        />
                        {item.location}
                      </span>
                    </div>
                  </div>

                  <div className="inline-flex shrink-0 items-center gap-2.5 self-start rounded-2xl border border-cyanGlow/30 bg-navy-900/80 px-5 py-3 lg:self-center">
                    <CalendarBlank
                      size={18}
                      weight="duotone"
                      className="text-cyanGlow"
                      aria-hidden="true"
                    />
                    <span className="font-mono text-xs font-medium tracking-wide text-slate-100 sm:text-sm">
                      {item.duration}
                    </span>
                  </div>
                </div>

                <div className="mt-8">
                  <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-slate-400">
                    Key Responsibilities
                  </p>
                  <ul className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
                    {item.responsibilities.map((resp) => (
                      <li
                        key={resp}
                        className="flex items-start gap-3.5 rounded-xl border border-white/10 bg-white/[0.03] p-4 transition hover:border-cyanGlow/35 hover:bg-electric/[0.06]"
                      >
                        <CheckCircle
                          size={20}
                          weight="duotone"
                          className="mt-0.5 shrink-0 text-cyanGlow"
                          aria-hidden="true"
                        />
                        <span className="text-sm leading-relaxed text-slate-200">{resp}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </TiltCard>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
