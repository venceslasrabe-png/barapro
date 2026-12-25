import { useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { ASSETS, CONTACT } from '../data/barapro';

export function FounderSection() {
  const [photoFailed, setPhotoFailed] = useState(false);

  return (
    <section
      id="qui"
      className="border-t border-[var(--line)] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid items-center gap-10 md:grid-cols-12 lg:gap-14">
          <div className="md:col-span-5 lg:col-span-4">
            {photoFailed ? (
              <div className="flex aspect-[3/4] w-full flex-col items-center justify-center rounded-xl border border-[var(--line)] bg-[var(--surface-subtle)] p-6 text-center">
                <span className="font-display text-3xl font-bold text-[var(--ink)]">
                  SR
                </span>
                <span className="mt-2 text-sm text-[var(--muted)]">
                  {CONTACT.founderName}
                </span>
              </div>
            ) : (
              <img
                src={ASSETS.founderPhoto}
                alt="Smith Rabe assis, en costume bleu nuit"
                loading="lazy"
                referrerPolicy="no-referrer"
                onError={() => setPhotoFailed(true)}
                className="aspect-[3/4] w-full max-w-[360px] rounded-xl border border-[var(--line)] object-cover object-top"
              />
            )}
          </div>

          <div className="md:col-span-7 lg:col-span-8">
            <h2 className="text-[clamp(1.85rem,3.6vw,2.6rem)] font-bold leading-tight text-[var(--ink)]">
              Qui je suis
            </h2>
            <p className="mt-4 max-w-[58ch] text-lg leading-relaxed text-[var(--ink)]">
              {CONTACT.founderName}, développeur web et fondateur de{' '}
              {CONTACT.agencyName}, à {CONTACT.city}.
            </p>
            <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-[var(--muted)]">
              Je conçois des logiciels de gestion pensés pour la réalité des
              entreprises, PME et établissements d’Afrique francophone : paie en
              FCFA, comptabilité SYSCOHADA, contrôle de caisse et suivi
              d’équipes. Avec BaraPro, pas de support anonyme ni de solution
              figée — vous avez un interlocuteur unique qui déploie l’outil sur
              vos procédures, forme vos équipes et le fait évoluer à mesure que
              votre activité grandit.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-[var(--line)] pt-6 text-sm">
              <a
                href={CONTACT.appUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-semibold text-[var(--ink)] transition-colors hover:text-[var(--brand)]"
              >
                Ouvrir la plateforme BaraPro
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={`mailto:${CONTACT.email}`}
                className="text-[var(--muted)] transition-colors hover:text-[var(--ink)]"
              >
                {CONTACT.email}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
