interface PortraitFrameProps {
  portraitSrc?: string | null;
  onUpload?: (dataUrl: string) => void;
  variant?: 'hero' | 'about';
  allowUpload?: boolean;
}

export function PortraitFrame({ variant = 'hero' }: PortraitFrameProps) {
  const isHero = variant === 'hero';

  return (
    <div
      className={`relative mx-auto w-full ${isHero ? 'max-w-[390px] sm:max-w-[420px]' : 'max-w-[400px]'
        }`}
    >
      {/* Ambient electric rim aura */}
      <div
        aria-hidden="true"
        className="absolute -inset-6 rounded-[2.2rem] bg-gradient-to-tr from-electric/30 via-transparent to-cyanGlow/25 blur-3xl opacity-80"
      />

      {/* Decorative rotating collimator ring */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-8 flex items-center justify-center"
      >
        <svg viewBox="0 0 400 400" className="h-full w-full animate-slow-spin opacity-35" fill="none">
          <circle cx="200" cy="200" r="188" stroke="url(#ringGrad)" strokeWidth="1" strokeDasharray="10 14" />
          <defs>
            <linearGradient id="ringGrad" x1="0" y1="0" x2="400" y2="400">
              <stop offset="0%" stopColor="#087BFF" />
              <stop offset="100%" stopColor="#00D9FF" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Main glass frame */}
      <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-cyanGlow/30 bg-[#070d19]/90 shadow-[0_32px_90px_-24px_rgba(0,0,0,0.95),0_0_50px_-18px_rgba(8,123,255,0.65)]">
        {/* Corner brackets */}
        <span aria-hidden="true" className="absolute left-4 top-4 z-20 h-5 w-5 border-l-2 border-t-2 border-cyanGlow/80" />
        <span aria-hidden="true" className="absolute right-4 top-4 z-20 h-5 w-5 border-r-2 border-t-2 border-cyanGlow/80" />
        <span aria-hidden="true" className="absolute bottom-4 left-4 z-20 h-5 w-5 border-b-2 border-l-2 border-cyanGlow/80" />
        <span aria-hidden="true" className="absolute bottom-4 right-4 z-20 h-5 w-5 border-b-2 border-r-2 border-cyanGlow/80" />

        <img
          src="/portrait.jpg"
          alt="Rupendra Kumar Maurya, X-Ray Technician and Radiology Professional"
          className="h-full w-full object-cover object-top"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(5,7,11,0.08) 0%, transparent 45%, rgba(5,7,11,0.72) 100%)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[2rem] ring-1 ring-inset ring-cyanGlow/25"
        />

        {/* Scanline overlay */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-20 h-20 animate-scan-sweep bg-gradient-to-b from-transparent via-cyanGlow/14 to-transparent"
        />

        {/* Bottom identity tag */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex items-end justify-between px-6 pb-5 pt-12">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-cyanGlow">
              Raebareli · UP
            </p>
            <p className="mt-0.5 font-display text-sm font-semibold text-white">
              Rupendra Kumar Maurya
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-cyanGlow/30 bg-obsidian/70 px-2.5 py-1 font-mono text-[10px] text-slate-200 backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full bg-cyanGlow shadow-[0_0_8px_#00D9FF]" />
            X-RAY
          </span>
        </div>
      </div>
    </div>
  );
}