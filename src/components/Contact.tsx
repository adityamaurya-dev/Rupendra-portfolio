import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import {
  ArrowUpRight,
  Check,
  Copy,
  EnvelopeSimple,
  MapPin,
  Phone,
} from '@phosphor-icons/react';
import { PROFILE } from '../data/resume';
import { MagneticButton } from './MagneticButton';
import { TiltCard } from './TiltCard';

export function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const [copied, setCopied] = useState<'phone' | 'email' | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      gsap.from('.contact-reveal', {
        y: 32,
        opacity: 0,
        duration: 0.75,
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

  const copyValue = async (type: 'phone' | 'email', text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(type);
      window.setTimeout(() => setCopied(null), 2200);
    } catch {
      // Fallback ignored gracefully
    }
  };

  return (
    <footer
      id="contact"
      ref={sectionRef}
      className="relative overflow-hidden border-t border-white/10 px-4 pb-12 pt-24 sm:px-6 sm:pt-32 lg:px-8"
      aria-labelledby="contact-heading"
    >
      {/* Ambient electric base glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[-180px] left-1/2 -z-10 h-[460px] w-[960px] -translate-x-1/2 rounded-full bg-electric/20 blur-[140px]"
      />

      <div className="mx-auto max-w-7xl">
        <div className="glass-panel relative overflow-hidden rounded-[2rem] p-8 sm:p-12 lg:p-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-[-120px] top-[-120px] h-80 w-80 rounded-full bg-cyanGlow/15 blur-[100px]"
          />

          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="contact-reveal font-mono text-xs uppercase tracking-[0.28em] text-cyanGlow">
                07 / Reach Out
              </p>
              <h2
                id="contact-heading"
                className="contact-reveal mt-3 font-display text-[clamp(2.5rem,5.5vw,4.5rem)] font-bold uppercase leading-[0.98] tracking-[-0.03em] text-white"
              >
                Let&apos;s <span className="text-radiant">Connect</span>
              </h2>
              <p className="contact-reveal mt-5 max-w-md text-base leading-relaxed text-slate-300 sm:text-lg">
                Feel free to connect with me for professional opportunities and discussions.
              </p>

              <div className="contact-reveal mt-8 flex flex-wrap gap-4">
                <MagneticButton href={PROFILE.phoneHref} variant="primary">
                  <Phone size={17} weight="duotone" aria-hidden="true" />
                  Call Now
                </MagneticButton>
                <MagneticButton href={PROFILE.emailHref} variant="secondary">
                  <EnvelopeSimple size={17} weight="duotone" aria-hidden="true" />
                  Send Email
                </MagneticButton>
              </div>
            </div>

            <div className="contact-reveal grid grid-cols-1 gap-4 lg:col-span-6">
              {/* Phone Card */}
              <TiltCard className="p-5 sm:p-6" maxTilt={4}>
                <div className="flex items-center justify-between gap-4">
                  <a
                    href={PROFILE.phoneHref}
                    className="group flex min-w-0 items-center gap-4"
                  >
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-cyanGlow/35 bg-electric/15 text-cyanGlow transition group-hover:scale-105">
                      <Phone size={22} weight="duotone" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-slate-400">
                        Phone
                      </p>
                      <p className="mt-0.5 flex items-center gap-1.5 font-display text-lg font-semibold text-white transition group-hover:text-cyanGlow sm:text-xl">
                        {PROFILE.phone}
                        <ArrowUpRight size={16} aria-hidden="true" />
                      </p>
                    </div>
                  </a>
                  <button
                    type="button"
                    onClick={() => copyValue('phone', PROFILE.phone)}
                    aria-label="Copy phone number"
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-slate-300 transition hover:border-cyanGlow/50 hover:text-cyanGlow"
                  >
                    {copied === 'phone' ? <Check size={17} /> : <Copy size={17} />}
                  </button>
                </div>
              </TiltCard>

              {/* Email Card */}
              <TiltCard className="p-5 sm:p-6" maxTilt={4}>
                <div className="flex items-center justify-between gap-4">
                  <a
                    href={PROFILE.emailHref}
                    className="group flex min-w-0 items-center gap-4"
                  >
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-cyanGlow/35 bg-electric/15 text-cyanGlow transition group-hover:scale-105">
                      <EnvelopeSimple size={22} weight="duotone" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-slate-400">
                        Email
                      </p>
                      <p className="mt-0.5 flex items-center gap-1.5 break-all font-display text-base font-semibold text-white transition group-hover:text-cyanGlow sm:text-lg">
                        {PROFILE.email}
                        <ArrowUpRight size={15} className="shrink-0" aria-hidden="true" />
                      </p>
                    </div>
                  </a>
                  <button
                    type="button"
                    onClick={() => copyValue('email', PROFILE.email)}
                    aria-label="Copy email address"
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-slate-300 transition hover:border-cyanGlow/50 hover:text-cyanGlow"
                  >
                    {copied === 'email' ? <Check size={17} /> : <Copy size={17} />}
                  </button>
                </div>
              </TiltCard>

              {/* Location Card */}
              <TiltCard className="p-5 sm:p-6" maxTilt={4}>
                <div className="flex items-center gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-cyanGlow/35 bg-electric/15 text-cyanGlow">
                    <MapPin size={22} weight="duotone" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-slate-400">
                      Location
                    </p>
                    <p className="mt-0.5 font-display text-base font-semibold text-white sm:text-lg">
                      {PROFILE.location}
                    </p>
                  </div>
                </div>
              </TiltCard>
            </div>
          </div>

          <div aria-live="polite" className="sr-only">
            {copied === 'phone' ? 'Phone number copied to clipboard.' : ''}
            {copied === 'email' ? 'Email address copied to clipboard.' : ''}
          </div>
        </div>

        {/* Clean minimal footer without invented social links */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-slate-400 sm:flex-row">
          <p className="font-display text-sm font-medium text-slate-200">
            © {new Date().getFullYear()} {PROFILE.fullName}
          </p>
          <p className="font-mono text-[11px] uppercase tracking-[0.2em]">
            X-Ray Technician · {PROFILE.shortLocation}
          </p>
          <a
            href="#top"
            className="font-mono text-[11px] uppercase tracking-[0.2em] text-cyanGlow transition hover:text-white"
          >
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
