import { type ReactNode, useRef } from 'react';
import gsap from 'gsap';

interface MagneticButtonProps {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'ghost';
  className?: string;
  ariaLabel?: string;
  type?: 'button' | 'submit' | 'reset';
}

export function MagneticButton({
  children,
  href,
  onClick,
  variant = 'primary',
  className = '',
  ariaLabel,
  type = 'button',
}: MagneticButtonProps) {
  const anchorRef = useRef<HTMLAnchorElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const getEl = () => anchorRef.current ?? buttonRef.current;

  const handleMove = (e: React.MouseEvent) => {
    const el = getEl();
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    const r = el.getBoundingClientRect();
    const x = e.clientX - r.left - r.width / 2;
    const y = e.clientY - r.top - r.height / 2;
    gsap.to(el, {
      x: x * 0.24,
      y: y * 0.24,
      duration: 0.35,
      ease: 'power2.out',
    });
  };

  const handleLeave = () => {
    const el = getEl();
    if (!el) return;
    gsap.to(el, {
      x: 0,
      y: 0,
      duration: 0.55,
      ease: 'elastic.out(1, 0.45)',
    });
  };

  const base =
    'group relative inline-flex items-center justify-center gap-2.5 rounded-full px-6 py-3.5 text-sm font-semibold tracking-wide transition-all duration-300 select-none overflow-hidden';

  const variants = {
    primary:
      'bg-gradient-to-r from-electric to-[#00a8ff] text-white shadow-[0_0_28px_-6px_rgba(8,123,255,0.75)] hover:shadow-[0_0_40px_-4px_rgba(0,217,255,0.75)] border border-cyanGlow/40',
    secondary:
      'glass-panel text-slate-100 border border-slate-400/25 hover:border-cyanGlow/55 hover:text-white hover:shadow-[0_0_30px_-10px_rgba(0,217,255,0.5)]',
    ghost:
      'text-slate-200 hover:text-cyanGlow border border-transparent hover:border-cyanGlow/25 px-4 py-2.5',
  };

  const inner = (
    <>
      {variant === 'primary' && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full"
        />
      )}
      <span className="relative z-10 inline-flex items-center gap-2.5">{children}</span>
    </>
  );

  if (href) {
    return (
      <a
        ref={anchorRef}
        href={href}
        onClick={onClick}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        aria-label={ariaLabel}
        className={`${base} ${variants[variant]} ${className}`}
      >
        {inner}
      </a>
    );
  }

  return (
    <button
      ref={buttonRef}
      type={type}
      onClick={onClick}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      aria-label={ariaLabel}
      className={`${base} ${variants[variant]} ${className}`}
    >
      {inner}
    </button>
  );
}
