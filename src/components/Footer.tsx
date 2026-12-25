import { Moon, Sun } from 'lucide-react';
import { ASSETS, CONTACT, DEFAULT_DEMO_MESSAGE, buildWhatsAppUrl } from '../data/barapro';

interface FooterProps {
  isDark: boolean;
  onToggleTheme: () => void;
}

export function Footer({ isDark, onToggleTheme }: FooterProps) {
  return (
    <footer className="border-t border-[var(--line)] bg-[var(--surface-subtle)]/40 py-10 pb-24 sm:pb-12">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-5">
          <a
            href="#top"
            className="inline-flex w-fit items-center rounded-md bg-white px-2 py-1"
            aria-label="BaraPro"
          >
            <img
              src={ASSETS.logo}
              alt="BaraPro"
              referrerPolicy="no-referrer"
              className="h-6 w-auto object-contain"
            />
          </a>
          <p className="text-xs text-[var(--muted)]">
            © {new Date().getFullYear()} {CONTACT.agencyName} · {CONTACT.city}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-[var(--muted)]">
          <a
            href={buildWhatsAppUrl(DEFAULT_DEMO_MESSAGE)}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[var(--ink)]"
          >
            {CONTACT.whatsappDisplay}
          </a>
          <a
            href={`mailto:${CONTACT.email}`}
            className="transition-colors hover:text-[var(--ink)]"
          >
            E-mail
          </a>
          <a
            href={CONTACT.appUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[var(--ink)]"
          >
            Ouvrir BaraPro
          </a>
          <button
            type="button"
            onClick={onToggleTheme}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--line)] bg-[var(--surface)] px-2.5 py-1.5 text-xs font-medium text-[var(--ink)] transition-colors hover:border-[var(--brand)]"
            aria-label={isDark ? 'Passer en mode clair' : 'Passer en mode sombre'}
          >
            {isDark ? (
              <>
                <Sun className="h-3.5 w-3.5" aria-hidden="true" />
                Clair
              </>
            ) : (
              <>
                <Moon className="h-3.5 w-3.5" aria-hidden="true" />
                Sombre
              </>
            )}
          </button>
        </div>
      </div>
    </footer>
  );
}
