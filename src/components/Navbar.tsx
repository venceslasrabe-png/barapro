import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { ASSETS, DEFAULT_DEMO_MESSAGE, buildWhatsAppUrl } from '../data/barapro';

const NAV_LINKS = [
  { href: '#video', id: 'video', label: 'La vidéo' },
  { href: '#matrice', id: 'matrice', label: 'Accès' },
  { href: '#cas', id: 'cas', label: 'Votre cas' },
  { href: '#qui', id: 'qui', label: 'Fondateur' },
  { href: '#faq', id: 'faq', label: 'Questions' },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [progress, setProgress] = useState(0);
  const [activeId, setActiveId] = useState<string>('');

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0);

      let current = '';
      for (const link of NAV_LINKS) {
        const el = document.getElementById(link.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 140) {
            current = link.id;
          }
        }
      }
      setActiveId(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--line)] bg-[var(--bg)]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-5 sm:px-8">
        {/* Zone 1: Brand logo only */}
        <a
          href="#top"
          className="inline-flex shrink-0 items-center rounded-md bg-white px-2 py-1"
          aria-label="BaraPro — Accueil"
        >
          <img
            src={ASSETS.logo}
            alt="BaraPro"
            referrerPolicy="no-referrer"
            className="h-7 w-auto object-contain"
          />
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="Navigation principale"
          className="hidden items-center gap-7 md:flex"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={isActive ? 'true' : undefined}
                className={`shrink-0 whitespace-nowrap text-sm transition-colors ${
                  isActive
                    ? 'font-semibold text-[var(--brand)]'
                    : 'font-medium text-[var(--muted)] hover:text-[var(--ink)]'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex shrink-0 items-center gap-3">
          <a
            href={buildWhatsAppUrl(DEFAULT_DEMO_MESSAGE)}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden shrink-0 whitespace-nowrap rounded-lg bg-[var(--brand)] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[var(--brand-hover)] sm:inline-flex"
          >
            Voir une démo
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--line)] text-[var(--ink)] transition-colors hover:bg-[var(--surface-subtle)] md:hidden"
            aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Scroll reading progress hairline (compositor-only scaleX) */}
      <div
        aria-hidden="true"
        className="pointer-events-none h-[2px] w-full origin-left bg-[var(--brand)] transition-transform duration-100 ease-out"
        style={{ transform: `scaleX(${progress})` }}
      />

      {/* Mobile navigation drawer */}
      {menuOpen && (
        <nav
          aria-label="Navigation mobile"
          className="border-t border-[var(--line)] bg-[var(--surface)] px-5 py-4 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className={`rounded-lg px-3 py-2.5 text-base font-medium transition-colors hover:bg-[var(--surface-subtle)] ${
                  activeId === link.id
                    ? 'text-[var(--brand)]'
                    : 'text-[var(--ink)]'
                }`}
              >
                {link.label}
              </a>
            ))}
            <a
              href={buildWhatsAppUrl(DEFAULT_DEMO_MESSAGE)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="mt-2 inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[var(--brand)] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--brand-hover)]"
            >
              Voir une démo sur WhatsApp
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
