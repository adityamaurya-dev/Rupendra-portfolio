import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { GlobeHemisphereEast, MapPin, MusicNotes, Translate, Trophy } from '@phosphor-icons/react';
import { PROFILE } from '../data/resume';
import { TiltCard } from './TiltCard';

const ITEMS = [
  {
    icon: MapPin,
    label: 'Location',
    value: PROFILE.location,
  },
  {
    icon: GlobeHemisphereEast,
    label: 'Nationality',
    value: PROFILE.nationality,
  },
  {
    icon: Translate,
    label: 'Languages',
    value: PROFILE.languages.join(' and '),
  },
  {
    icon: Trophy,
    label: 'Interests',
    value: PROFILE.interests.join(' · '),
    secondaryIcon: MusicNotes,
  },
];

export function Profile() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      gsap.from('.profile-card', {
        y: 24,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true,
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="profile"
      ref={sectionRef}
      className="relative px-4 py-20 sm:px-6 lg:px-8"
      aria-labelledby="profile-heading"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.28em] text-cyanGlow">
              06 / Personal Snapshot
            </p>
            <h2
              id="profile-heading"
              className="mt-2 font-display text-[clamp(2rem,4vw,3rem)] font-bold uppercase tracking-[-0.02em] text-white"
            >
              Personal <span className="text-electric-cyan">Profile</span>
            </h2>
          </div>
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-slate-400">
            Professional Details Only
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ITEMS.map(({ icon: Icon, label, value, secondaryIcon: Secondary }) => (
            <TiltCard key={label} className="profile-card p-6" maxTilt={6}>
              <div className="flex items-center gap-2 text-cyanGlow">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyanGlow/30 bg-electric/15">
                  <Icon size={20} weight="duotone" aria-hidden="true" />
                </span>
                {Secondary && (
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-electric/30 bg-cyanGlow/10">
                    <Secondary size={20} weight="duotone" aria-hidden="true" />
                  </span>
                )}
              </div>
              <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.22em] text-slate-400">
                {label}
              </p>
              <p className="mt-1.5 font-display text-lg font-semibold text-white">{value}</p>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}
