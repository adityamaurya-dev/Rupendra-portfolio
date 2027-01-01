import { useRef } from 'react';
import { Camera, UploadSimple } from '@phosphor-icons/react';

interface PortraitFrameProps {
  portraitSrc: string | null;
  onUpload: (dataUrl: string) => void;
  variant?: 'hero' | 'about';
  allowUpload?: boolean;
}

/**
 * Displays the user's real uploaded photograph without altering identity or features.
 * Never substitutes an AI-generated face. If no photo has been provided yet,
 * renders a futuristic radiology-inspired monogram frame with an instant local upload trigger.
 */
export function PortraitFrame({
  portraitSrc,
  onUpload,
  variant = 'hero',
  allowUpload = true,
}: PortraitFrameProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onUpload(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const isHero = variant === 'hero';

  return (
    <div
      className={`relative mx-auto w-full ${
        isHero ? 'max-w-[390px] sm:max-w-[420px]' : 'max-w-[400px]'
      }`}
    >
      {/* Ambient electric rim aura */}
      <div
        aria-hidden="true"
        className="absolute -inset-6 rounded-[2.2rem] bg-gradient-to-tr from-electric/30 via-transparent to-cyanGlow/25 blur-3xl opacity-80"
      />

      {/* Decorative rotating collimator ring behind frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-8 flex items-center justify-center"
      >
        <svg
          viewBox="0 0 400 400"
          className="h-full w-full animate-slow-spin opacity-35"
          fill="none"
        >
          <circle
            cx="200"
            cy="200"
            r="188"
            stroke="url(#ringGrad)"
            strokeWidth="1"
            strokeDasharray="10 14"
          />
          <defs>
            <linearGradient id="ringGrad" x1="0" y1="0" x2="400" y2="400">
              <stop offset="0%" stopColor="#087BFF" />
              <stop offset="100%" stopColor="#00D9FF" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Main glass frame */}
      <div
        className={`relative overflow-hidden rounded-[2rem] border border-cyanGlow/30 bg-[#070d19]/90 shadow-[0_32px_90px_-24px_rgba(0,0,0,0.95),0_0_50px_-18px_rgba(8,123,255,0.65)] ${
          isHero ? 'aspect-[4/5]' : 'aspect-[4/5]'
        }`}
      >
        {/* Corner precision brackets */}
        <span aria-hidden="true" className="absolute left-4 top-4 z-20 h-5 w-5 border-l-2 border-t-2 border-cyanGlow/80" />
        <span aria-hidden="true" className="absolute right-4 top-4 z-20 h-5 w-5 border-r-2 border-t-2 border-cyanGlow/80" />
        <span aria-hidden="true" className="absolute bottom-4 left-4 z-20 h-5 w-5 border-b-2 border-l-2 border-cyanGlow/80" />
        <span aria-hidden="true" className="absolute bottom-4 right-4 z-20 h-5 w-5 border-b-2 border-r-2 border-cyanGlow/80" />

        {portraitSrc ? (
          <>
            <img
              src={portraitSrc}
              alt="Rupendra Kumar Maurya, X-Ray Technician and Radiology Professional"
              className="h-full w-full object-cover object-top"
            />
            {/* Subtle lighting grade that preserves natural identity and skin tones */}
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
              className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-cyanGlow/25 rounded-[2rem]"
            />
            {allowUpload && (
              <button
                type="button"
                onClick={() => inputRef.current?.click()}
                className="absolute right-5 top-5 z-30 inline-flex items-center gap-1.5 rounded-full border border-cyanGlow/40 bg-obsidian/75 px-3 py-1.5 text-[11px] font-medium text-slate-100 backdrop-blur-md transition hover:border-cyanGlow hover:text-cyanGlow"
                aria-label="Replace portrait photograph"
              >
                <Camera size={14} weight="duotone" aria-hidden="true" />
                Change
              </button>
            )}
          </>
        ) : (
          <div className="relative flex h-full w-full flex-col items-center justify-center px-6 text-center">
            {/* Subtle radiology collimator grid backdrop */}
            <div
              aria-hidden="true"
              className="absolute inset-0 opacity-40"
              style={{
                backgroundImage:
                  'radial-gradient(circle at 50% 42%, rgba(8,123,255,0.28) 0%, rgba(5,7,11,0.1) 52%, transparent 72%), linear-gradient(to right, rgba(0,217,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,217,255,0.06) 1px, transparent 1px)',
                backgroundSize: '100% 100%, 36px 36px, 36px 36px',
              }}
            />

            {/* Monogram reticle */}
            <div className="relative mb-6 flex h-36 w-36 items-center justify-center rounded-full border border-electric/45 bg-navy-900/70 shadow-[0_0_50px_-10px_rgba(8,123,255,0.65)]">
              <div
                aria-hidden="true"
                className="absolute inset-2 rounded-full border border-dashed border-cyanGlow/45 animate-slow-spin-reverse"
              />
              <span className="font-display text-4xl font-bold tracking-[0.14em] text-radiant">
                RKM
              </span>
            </div>

            <p className="relative font-mono text-[11px] uppercase tracking-[0.26em] text-cyanGlow/90">
              Verified Portrait Slot
            </p>
            <p className="relative mt-2 max-w-[240px] text-sm leading-relaxed text-slate-300">
              Add your real photograph here — no AI-generated faces are ever substituted.
            </p>

            {allowUpload && (
              <button
                type="button"
                onClick={() => inputRef.current?.click()}
                className="relative z-20 mt-6 inline-flex items-center gap-2 rounded-full border border-cyanGlow/50 bg-electric/20 px-4 py-2 text-xs font-semibold text-white backdrop-blur-md transition hover:bg-electric/35 hover:shadow-cyan"
              >
                <UploadSimple size={15} weight="bold" aria-hidden="true" />
                Upload Real Photo
              </button>
            )}
            <p className="relative mt-3 font-mono text-[10px] text-slate-400">
              or place <code className="text-cyanGlow/90">public/portrait.jpg</code>
            </p>
          </div>
        )}

        {/* Sweeping cyan scanline overlay */}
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

        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="hidden"
          aria-label="Upload real portrait photograph"
        />
      </div>
    </div>
  );
}
