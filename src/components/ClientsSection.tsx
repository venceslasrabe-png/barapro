import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { CLIENT_REFERENCES, type ClientReference } from '../data/barapro';

function ClientLogo({ client }: { client: ClientReference }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <span className="font-display text-lg font-bold text-[#111110]">
        {client.name}
      </span>
    );
  }

  return (
    <img
      src={client.logo}
      alt={`Logo ${client.name}`}
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={client.logoClassName}
    />
  );
}

export function ClientsSection() {
  return (
    <section
      id="clients"
      aria-labelledby="clients-heading"
      className="border-t border-[var(--line)] bg-[var(--bg)] py-14 sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
          <h2
            id="clients-heading"
            className="text-xl font-bold text-[var(--ink)] sm:text-2xl"
          >
            Nos clients
          </h2>
          <p className="text-sm text-[var(--muted)]">
            Entreprises et établissements accompagnés
          </p>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {CLIENT_REFERENCES.map((client) => (
            <a
              key={client.id}
              href={client.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 transition-colors hover:border-[var(--brand)]"
            >
              <div>
                <div className="flex h-24 items-center justify-center rounded-xl border border-[#eceae6] bg-white px-5 py-3">
                  <ClientLogo client={client} />
                </div>

                <div className="mt-4 flex items-start justify-between gap-3">
                  <h3 className="text-base font-bold leading-snug text-[var(--ink)] group-hover:text-[var(--brand)]">
                    {client.name}
                  </h3>
                  <ArrowUpRight
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--muted)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--brand)]"
                    aria-hidden="true"
                  />
                </div>
                <p className="mt-1 text-xs text-[var(--muted)]">
                  {client.note}
                </p>
              </div>

              <p className="mt-4 border-t border-[var(--line)] pt-3 font-mono text-xs text-[var(--muted)] group-hover:text-[var(--ink)]">
                {client.domain}
              </p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
