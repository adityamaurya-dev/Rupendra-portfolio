import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { GraduationCap } from '@phosphor-icons/react';
import { EDUCATION } from '../data/resume';

export function Education() {
  const sectionRef = useRef<HTMLElement>(null);
  const beamRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      if (beamRef.current) {
        gsap.fromTo(
          beamRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            transformOrigin: 'top center',
            scrollTrigger: {
              trigger: '.edu-timeline',
              start: 'top 72%',
              end: 'bottom 78%',
              scrub: 0.4,
            },
          }
        );
      }

      gsap.from('.edu-item', {
        y: 26,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.edu-timeline',
          start: 'top 78%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="education"
      ref={sectionRef}
      className="relative px-4 py-24 sm:px-6 sm:py-32 lg:px-8"
      aria-labelledby="education-heading"
    >
      <div className="mx-auto max-w-7xl">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.28em] text-cyanGlow">
            04 / Academic Foundation
          </p>
          <h2
            id="education-heading"
            className="mt-3 font-display text-[clamp(2.2rem,4.5vw,3.6rem)] font-bold uppercase tracking-[-0.02em] text-white"
          >
            Education &amp; <span className="text-electric-cyan">Qualifications</span>
          </h2>
        </div>

        <div className="edu-timeline relative mt-14">
          {/* Center line on md+, left line on mobile */}
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-4 top-2 w-[2px] bg-white/10 md:left-1/2 md:-translate-x-1/2"
          />
          <div
            ref={beamRef}
            aria-hidden="true"
            className="absolute bottom-2 left-4 top-2 w-[2px] origin-top bg-gradient-to-b from-cyanGlow via-electric to-cyanGlow shadow-[0_0_16px_rgba(0,217,255,0.8)] md:left-1/2 md:-translate-x-1/2"
          />

          <ol className="space-y-6 md:space-y-8">
            {EDUCATION.map((edu, idx) => {
              const isLeft = idx % 2 === 0;
              return (
                <li
                  key={`${edu.qualification}-${edu.year}`}
                  className={`edu-item relative grid grid-cols-1 md:grid-cols-2 md:gap-12`}
                >
                  {/* Node */}
                  <div
                    aria-hidden="true"
                    className="absolute left-4 top-7 z-10 flex h-4 w-4 -translate-x-1/2 items-center justify-center rounded-full border border-cyanGlow bg-obsidian shadow-[0_0_18px_rgba(0,217,255,0.95)] md:left-1/2"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-cyanGlow" />
                  </div>

                  <div
                    className={`pl-11 md:pl-0 ${
                      isLeft ? 'md:col-start-1 md:pr-8 md:text-right' : 'md:col-start-2 md:pl-8'
                    }`}
                  >
                    <article className="glass-panel glass-panel-hover rounded-2xl p-5 sm:p-6">
                      <div
                        className={`flex flex-wrap items-center gap-2.5 ${
                          isLeft ? 'md:justify-end' : 'justify-start'
                        }`}
                      >
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-cyanGlow/30 bg-electric/15 px-3 py-0.5 font-mono text-[11px] font-medium text-cyanGlow">
                          <GraduationCap size={13} weight="duotone" aria-hidden="true" />
                          {edu.year}
                        </span>
                        <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-slate-300">
                          {edu.tag}
                        </span>
                      </div>

                      <h3 className="mt-3 font-display text-lg font-semibold leading-snug text-white">
                        {edu.qualification}
                      </h3>

                      {edu.institution && (
                        <p className="mt-1.5 text-sm text-slate-300">{edu.institution}</p>
                      )}
                    </article>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
