import { ArrowUpRight } from 'lucide-react';
import { CASES, ONBOARDING_STEPS, buildWhatsAppUrl } from '../data/barapro';

export function CaseStudiesSection() {
  return (
    <section
      id="cas"
      className="border-t border-[var(--line)] bg-[var(--surface-subtle)]/50 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Use cases */}
        <div className="max-w-2xl">
          <h2 className="text-[clamp(1.85rem,3.6vw,2.6rem)] font-bold leading-tight text-[var(--ink)]">
            Choisissez votre cas
          </h2>
          <p className="mt-3 text-base text-[var(--muted)] sm:text-lg">
            Votre message WhatsApp est déjà prêt selon votre activité.
          </p>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {CASES.map((item) => (
            <a
              key={item.id}
              href={buildWhatsAppUrl(item.whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between rounded-xl border border-[var(--line)] bg-[var(--surface)] p-6 transition-colors hover:border-[var(--brand)]"
            >
              <div>
                <h3 className="text-xl font-bold leading-snug text-[var(--ink)]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--muted)]">
                  {item.description}
                </p>
              </div>
              <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--brand)]">
                {item.ctaLabel}
                <ArrowUpRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </span>
            </a>
          ))}
        </div>

        {/* 3-step onboarding */}
        <div className="mt-20 border-t border-[var(--line)] pt-14">
          <h2 className="text-[clamp(1.65rem,3vw,2.2rem)] font-bold text-[var(--ink)]">
            Comment on commence
          </h2>
          <ol className="mt-8 grid gap-8 md:grid-cols-3">
            {ONBOARDING_STEPS.map((step) => (
              <li
                key={step.number}
                className="border-t border-[var(--line)] pt-5"
              >
                <span className="font-display text-3xl font-extrabold tabular-nums text-[var(--brand)]">
                  {step.number}
                </span>
                <h3 className="mt-2 text-lg font-bold text-[var(--ink)]">
                  {step.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--muted)]">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
