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
      className="mx-auto max-w-6xl px-5 pt-12 pb-16 sm:px-8 sm:pt-16 sm:pb-24"
    >
      <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left column: Value proposition */}
        <div className="flex flex-col justify-center lg:col-span-6">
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

          <h1 className="text-[clamp(2.4rem,5vw,4.1rem)] font-extrabold leading-[1.03] text-[var(--ink)]">
            Moins de cahiers. Plus de contrôle.
          </h1>

          <p className="mt-5 max-w-[54ch] text-lg leading-relaxed text-[var(--muted)]">
            BaraPro réunit la paie, la caisse, le stock, la comptabilité et la
            guérite de votre entreprise. Je vous le montre directement sur vos
            propres situations.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href={buildWhatsAppUrl(DEFAULT_DEMO_MESSAGE)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[46px] items-center gap-2 whitespace-nowrap rounded-lg bg-[var(--brand)] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[var(--brand-hover)]"
            >
              Parlons de votre entreprise
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href="#video"
              className="inline-flex min-h-[46px] items-center gap-2 whitespace-nowrap rounded-lg border border-[var(--line)] bg-[var(--surface)] px-5 py-3 text-sm font-semibold text-[var(--ink)] transition-colors hover:border-[var(--ink)]/40"
            >
              <Play className="h-3.5 w-3.5" aria-hidden="true" />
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
        <div className="lg:col-span-6">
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
