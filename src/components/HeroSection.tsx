import { useState } from 'react';
import { ArrowRight, Check, Play } from 'lucide-react';
import {
  ASSETS,
  CONTACT,
  DEFAULT_DEMO_MESSAGE,
  buildWhatsAppUrl,
} from '../data/barapro';
import { SoftwarePreview } from './SoftwarePreview';

export function HeroSection() {
  const [avatarFailed, setAvatarFailed] = useState(false);

  return (
    <section
      id="top"
      className="mx-auto max-w-6xl px-4 pt-10 pb-14 sm:px-8 sm:pt-16 sm:pb-24"
    >
      <div className="grid items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
        {/* Left column: Value proposition */}
        <div className="flex min-w-0 flex-col justify-center lg:col-span-6">
          <div className="mb-7 flex items-center gap-3.5">
            {avatarFailed ? (
              <div
                aria-hidden="true"
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[var(--surface-subtle)] font-semibold text-[var(--ink)]"
              >
                SR
              </div>
            ) : (
              <img
                src={ASSETS.founderPhoto}
                alt={CONTACT.founderName}
                referrerPolicy="no-referrer"
                onError={() => setAvatarFailed(true)}
                className="h-12 w-12 shrink-0 rounded-full border border-[var(--line)] object-cover object-[52%_18%]"
              />
            )}
            <div className="text-sm leading-snug">
              <p className="font-semibold text-[var(--ink)]">
                {CONTACT.founderName}
              </p>
              <p className="text-[var(--muted)]">
                Développeur de BaraPro · {CONTACT.city}
              </p>
            </div>
          </div>

          <h1 className="text-[clamp(2.15rem,7.5vw,4.1rem)] font-extrabold leading-[1.04] text-[var(--ink)]">
            Moins de cahiers. Plus de contrôle.
          </h1>

          <p className="mt-5 max-w-[54ch] text-base leading-relaxed text-[var(--muted)] sm:text-lg">
            BaraPro réunit la paie, la caisse, le stock, la comptabilité et la
            guérite de votre entreprise. Je vous le montre directement sur vos
            propres situations.
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
            <a
              href={buildWhatsAppUrl(DEFAULT_DEMO_MESSAGE)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-[var(--brand)] px-5 py-3 text-center text-sm font-semibold text-white transition-colors hover:bg-[var(--brand-hover)] sm:w-auto sm:whitespace-nowrap sm:px-6"
            >
              Parlons de votre entreprise
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>

            <a
              href="#video"
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg border border-[var(--line)] bg-[var(--surface)] px-5 py-3 text-center text-sm font-semibold text-[var(--ink)] transition-colors hover:border-[var(--ink)]/40 sm:w-auto sm:whitespace-nowrap"
            >
              <Play className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              Regarder d’abord
            </a>
          </div>

          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 border-t border-[var(--line)] pt-6 text-sm text-[var(--muted)]">
            <li className="inline-flex items-center gap-1.5">
              <Check className="h-4 w-4 text-[var(--brand)]" aria-hidden="true" />
              Paie en FCFA
            </li>
            <li className="inline-flex items-center gap-1.5">
              <Check className="h-4 w-4 text-[var(--brand)]" aria-hidden="true" />
              Comptabilité SYSCOHADA
            </li>
            <li className="inline-flex items-center gap-1.5">
              <Check className="h-4 w-4 text-[var(--brand)]" aria-hidden="true" />
              Accès par rôle
            </li>
          </ul>
        </div>

        {/* Right column: Interactive live preview */}
        <div className="min-w-0 lg:col-span-6">
          <SoftwarePreview />
        </div>
      </div>

      {/* Key structural facts bar */}
      <div className="mt-14 grid grid-cols-2 gap-6 border-t border-[var(--line)] pt-8 sm:grid-cols-4">
        <div>
          <p className="font-display text-2xl font-bold tabular-nums text-[var(--ink)]">
            16
          </p>
          <p className="mt-0.5 text-sm text-[var(--muted)]">
            Rubriques intégrées
          </p>
        </div>
        <div>
          <p className="font-display text-2xl font-bold tabular-nums text-[var(--ink)]">
            11
          </p>
          <p className="mt-0.5 text-sm text-[var(--muted)]">
            Rôles préconfigurés
          </p>
        </div>
        <div>
          <p className="font-display text-2xl font-bold text-[var(--ink)]">
            FCFA
          </p>
          <p className="mt-0.5 text-sm text-[var(--muted)]">
            Paie et trésorerie
          </p>
        </div>
        <div>
          <p className="font-display text-2xl font-bold text-[var(--ink)]">
            Cloud
          </p>
          <p className="mt-0.5 text-sm text-[var(--muted)]">
            Multi-entreprises
          </p>
        </div>
      </div>
    </section>
  );
}
