import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../data/barapro';

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="border-t border-[var(--line)] bg-[var(--surface-subtle)]/50 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="text-[clamp(1.85rem,3.6vw,2.6rem)] font-bold leading-tight text-[var(--ink)]">
              Questions fréquentes
            </h2>
            <p className="mt-3 text-base text-[var(--muted)]">
              L’essentiel avant de planifier votre démonstration.
            </p>
          </div>

          <div className="lg:col-span-8">
            <div className="border-t border-[var(--line)]">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openIndex === idx;
                return (
                  <div
                    key={item.question}
                    className="border-b border-[var(--line)]"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-answer-${idx}`}
                      className="flex w-full items-center justify-between gap-4 py-5 text-left text-base font-semibold text-[var(--ink)] transition-colors hover:text-[var(--brand)] sm:text-lg"
                    >
                      <span>{item.question}</span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-[var(--muted)] transition-transform ${
                          isOpen ? 'rotate-180 text-[var(--brand)]' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <div
                        id={`faq-answer-${idx}`}
                        className="pb-5 pr-8 text-base leading-relaxed text-[var(--muted)]"
                      >
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
