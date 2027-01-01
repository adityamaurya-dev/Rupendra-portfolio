import { type ComponentType, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import {
  Aperture,
  ChatCircleText,
  Clock,
  Compass,
  Cpu,
  FlowArrow,
  Heart,
  Hospital,
  ShieldCheck,
  Target,
  Tooth,
  UsersThree,
} from '@phosphor-icons/react';
import { SKILLS, type SkillCategory, type SkillItem } from '../data/resume';
import { TiltCard } from './TiltCard';

const ICON_MAP: Record<SkillItem['icon'], ComponentType<{ size?: number; weight?: 'duotone'; 'aria-hidden'?: boolean | 'true' | 'false' }>> = {
  aperture: Aperture,
  tooth: Tooth,
  flow: FlowArrow,
  hospital: Hospital,
  chat: ChatCircleText,
  compass: Compass,
  heart: Heart,
  shield: ShieldCheck,
  users: UsersThree,
  clock: Clock,
  target: Target,
  cpu: Cpu,
};

const FILTERS: Array<'All' | SkillCategory> = [
  'All',
  'Medical Imaging',
  'Patient Care',
  'Professional Skills',
];

const CATEGORY_ACCENT: Record<SkillCategory, string> = {
  'Medical Imaging': 'text-cyanGlow border-cyanGlow/35 bg-cyanGlow/10',
  'Patient Care': 'text-sky-300 border-electric/40 bg-electric/15',
  'Professional Skills': 'text-indigo-200 border-indigo-400/35 bg-indigo-500/10',
};

export function Skills() {
  const [filter, setFilter] = useState<'All' | SkillCategory>('All');
  const sectionRef = useRef<HTMLElement>(null);

  const visibleSkills = filter === 'All' ? SKILLS : SKILLS.filter((s) => s.category === filter);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      gsap.from('.skill-heading', {
        y: 26,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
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
      id="skills"
      ref={sectionRef}
      className="relative px-4 py-24 sm:px-6 sm:py-32 lg:px-8"
      aria-labelledby="skills-heading"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="skill-heading font-mono text-xs uppercase tracking-[0.28em] text-cyanGlow">
              03 / Core Capabilities
            </p>
            <h2
              id="skills-heading"
              className="skill-heading mt-3 font-display text-[clamp(2.2rem,4.5vw,3.6rem)] font-bold uppercase tracking-[-0.02em] text-white"
            >
              Technical <span className="text-electric-cyan">Skills</span>
            </h2>
            <p className="skill-heading mt-4 text-base text-slate-300">
              Practical strengths across routine imaging support, patient-centered care, and
              clinical teamwork.
            </p>
          </div>

          {/* Filter pills */}
          <div
            role="tablist"
            aria-label="Filter skills by category"
            className="skill-heading flex flex-wrap gap-2"
          >
            {FILTERS.map((item) => {
              const active = filter === item;
              return (
                <button
                  key={item}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setFilter(item)}
                  className={`rounded-full border px-4 py-2 text-xs font-semibold tracking-wide transition ${
                    active
                      ? 'border-cyanGlow/70 bg-gradient-to-r from-electric/35 to-cyanGlow/25 text-white shadow-[0_0_24px_-8px_rgba(0,217,255,0.8)]'
                      : 'border-white/15 bg-navy-900/60 text-slate-300 hover:border-cyanGlow/40 hover:text-white'
                  }`}
                >
                  {item}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {visibleSkills.map((skill) => {
            const Icon = ICON_MAP[skill.icon];
            return (
              <TiltCard key={skill.id} className="flex flex-col p-6" maxTilt={7}>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-cyanGlow/30 bg-electric/15 text-cyanGlow transition-transform duration-300 group-hover:scale-110 group-hover:shadow-[0_0_22px_-4px_rgba(0,217,255,0.8)]">
                    <Icon size={22} weight="duotone" aria-hidden="true" />
                  </div>
                  <span
                    className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider ${CATEGORY_ACCENT[skill.category]}`}
                  >
                    {skill.category.split(' ')[0]}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-base font-semibold leading-snug text-white">
                  {skill.label}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-300">{skill.description}</p>
              </TiltCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
