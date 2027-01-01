import { useEffect, useState } from 'react';
import { List, X } from '@phosphor-icons/react';

const NAV_LINKS = [
  { href: '#about', label: 'About' },
  { href: '#experience', label: 'Experience' },
  { href: '#skills', label: 'Skills' },
  { href: '#education', label: 'Education' },
  { href: '#technology', label: 'Technology' },
  { href: '#contact', label: 'Contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>('');
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      const offsets = NAV_LINKS.map((link) => {
        const el = document.querySelector(link.href);
        if (!el) return { href: link.href, top: Infinity };
        return { href: link.href, top: Math.abs(el.getBoundingClientRect().top - 180) };
      });
      const nearest = offsets.sort((a, b) => a.top - b.top)[0];
      if (nearest && window.scrollY > 240) {
        setActive(nearest.href);
      } else {
        setActive('');
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? 'py-3' : 'py-5'
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className={`mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8`}
      >
        <div
          className={`flex w-full items-center justify-between rounded-full border px-4 py-2.5 transition-all duration-300 sm:px-6 ${
            scrolled
              ? 'border-cyanGlow/25 bg-[#070d19]/80 shadow-[0_14px_40px_-14px_rgba(0,0,0,0.9)] backdrop-blur-xl'
              : 'border-white/10 bg-[#070d19]/40 backdrop-blur-md'
          }`}
        >
          <a
            href="#top"
            className="flex items-center gap-2.5 font-display text-sm font-bold tracking-[0.14em] text-white transition hover:text-cyanGlow"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-full border border-cyanGlow/50 bg-electric/20 text-[10px] font-bold text-cyanGlow shadow-[0_0_16px_-2px_rgba(0,217,255,0.6)]">
              RM
            </span>
            <span className="hidden sm:inline">RUPENDRA</span>
          </a>

          <ul className="hidden items-center gap-1 md:flex">
            {NAV_LINKS.map((link) => {
              const isActive = active === link.href;
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-medium tracking-wide transition ${
                      isActive
                        ? 'bg-electric/20 text-cyanGlow ring-1 ring-cyanGlow/35'
                        : 'text-slate-300 hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2">
            <a
              href="#contact"
              className="hidden rounded-full border border-cyanGlow/45 bg-electric/20 px-4 py-1.5 text-xs font-semibold text-white transition hover:bg-electric/40 hover:shadow-cyan sm:inline-flex"
            >
              Connect
            </a>
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-slate-200 transition hover:border-cyanGlow/50 hover:text-white md:hidden"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X size={18} /> : <List size={18} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div className="mx-4 mt-2 rounded-2xl border border-cyanGlow/25 bg-[#070d19]/95 p-4 shadow-2xl backdrop-blur-xl md:hidden">
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="block rounded-xl px-4 py-3 text-sm font-medium text-slate-200 transition hover:bg-electric/20 hover:text-cyanGlow"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
