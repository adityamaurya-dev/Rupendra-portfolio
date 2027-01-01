import { useEffect, useState } from 'react';

/**
 * Minimal precision custom cursor for desktop fine pointers only.
 * Automatically disabled on touch/mobile devices and prefers-reduced-motion.
 */
export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!finePointer.matches || reduced.matches) return;

    setEnabled(true);
    document.body.classList.add('has-custom-cursor');

    const dot = document.getElementById('custom-cursor-dot');
    const ring = document.getElementById('custom-cursor-ring');
    const glow = document.getElementById('custom-cursor-glow');

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ringX = mouseX;
    let ringY = mouseY;
    let rafId = 0;

    const onMove = (e: PointerEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      setVisible(true);
      if (dot) {
        dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
      }
      if (glow) {
        glow.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
      }
    };

    const onOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      const interactive = Boolean(
        target.closest('a, button, [role="button"], input, label, [data-cursor="hover"]')
      );
      setHovering(interactive);
    };

    const onLeave = () => setVisible(false);

    const tick = () => {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;
      if (ring) {
        ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('mouseover', onOver, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    rafId = requestAnimationFrame(tick);

    return () => {
      document.body.classList.remove('has-custom-cursor');
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('mouseover', onOver);
      document.removeEventListener('mouseleave', onLeave);
      cancelAnimationFrame(rafId);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[90] overflow-hidden" aria-hidden="true">
      {/* Subtle radial ambient glow following pointer */}
      <div
        id="custom-cursor-glow"
        className="fixed left-0 top-0 h-[360px] w-[360px] rounded-full transition-opacity duration-300"
        style={{
          opacity: visible ? 0.55 : 0,
          background:
            'radial-gradient(circle, rgba(8, 123, 255, 0.16) 0%, rgba(0, 217, 255, 0.05) 38%, transparent 72%)',
        }}
      />
      {/* Trailing precision ring */}
      <div
        id="custom-cursor-ring"
        className={`fixed left-0 top-0 rounded-full border transition-[width,height,border-color,opacity] duration-200 ${
          hovering
            ? 'h-12 w-12 border-cyanGlow/90 bg-cyanGlow/10'
            : 'h-8 w-8 border-electric/65'
        }`}
        style={{ opacity: visible ? 1 : 0 }}
      />
      {/* Core reticle dot */}
      <div
        id="custom-cursor-dot"
        className={`fixed left-0 top-0 h-1.5 w-1.5 rounded-full transition-opacity duration-200 ${
          hovering ? 'bg-white' : 'bg-cyanGlow'
        }`}
        style={{
          opacity: visible ? 1 : 0,
          boxShadow: '0 0 10px rgba(0, 217, 255, 0.9)',
        }}
      />
    </div>
  );
}
