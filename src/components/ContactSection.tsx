import { useMemo, useState } from 'react';
import { Check, Copy, Mail, MessageCircle, ShieldCheck } from 'lucide-react';
import { CONTACT, buildWhatsAppUrl } from '../data/barapro';

const MODULE_OPTIONS = [
  { id: 'paie', label: 'Paie & RH', roles: ['Ressources Humaines'] },
  { id: 'stock', label: 'Stock & Inventaire', roles: ['Magasinier'] },
  { id: 'caisse', label: 'Caisse & Trésorerie', roles: ['Caissier'] },
  {
    id: 'compta',
    label: 'Compta SYSCOHADA',
    roles: ['Chef Comptable / Comptable'],
  },
  { id: 'guerite', label: 'Guérite', roles: ['Agent Guérite'] },
] as const;

const TEAM_SIZES = ['1–5', '6–15', '16–40', '40+'] as const;

export function ContactSection() {
  const [name, setName] = useState('');
  const [activity, setActivity] = useState('');
  const [teamSize, setTeamSize] = useState<(typeof TEAM_SIZES)[number]>('6–15');
  const [selectedModules, setSelectedModules] = useState<string[]>([
    'paie',
    'caisse',
    'compta',
  ]);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  const toggleModule = (id: string) => {
    setSelectedModules((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const selectedLabels = useMemo(
    () =>
      MODULE_OPTIONS.filter((m) => selectedModules.includes(m.id)).map(
        (m) => m.label,
      ),
    [selectedModules],
  );

  const recommendedRoles = useMemo(() => {
    const roles = new Set<string>(['Administrateur']);
    for (const mod of MODULE_OPTIONS) {
      if (selectedModules.includes(mod.id)) {
        for (const r of mod.roles) roles.add(r);
      }
    }
    if (teamSize === '16–40' || teamSize === '40+') {
      roles.add('Directeur Général');
    }
    if (selectedModules.includes('compta') && teamSize !== '1–5') {
      roles.add('Auditeur / Expert-Comptable');
    }
    return Array.from(roles);
  }, [selectedModules, teamSize]);

  const hasCashAndAccounting =
    selectedModules.includes('caisse') && selectedModules.includes('compta');

  const composedMessage = useMemo(() => {
    const intro = name.trim()
      ? `Bonjour Smith, je suis ${name.trim()} et je viens du site BaraPro.`
      : 'Bonjour Smith, je viens du site BaraPro.';
    const act = activity.trim()
      ? ` Activité : ${activity.trim()} (${teamSize} utilisateurs envisagés).`
      : ` Équipe envisagée : ${teamSize} utilisateurs.`;
    const mods =
      selectedLabels.length > 0
        ? ` Rubriques : ${selectedLabels.join(', ')}.`
        : '';
    const rolesPart = ` Profils suggérés : ${recommendedRoles.join(', ')}.`;
    return `${intro}${act}${mods}${rolesPart}`;
  }, [name, activity, teamSize, selectedLabels, recommendedRoles]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(composedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setError(
        'Impossible de copier automatiquement. Utilisez le bouton WhatsApp ci-dessous.',
      );
    }
  };

  return (
    <section
      id="contact"
      className="border-t border-[var(--line)] bg-[var(--bg)] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-14">
          <div className="min-w-0 lg:col-span-5">
            <h2 className="text-[clamp(2rem,4vw,2.9rem)] font-extrabold leading-[1.06] text-[var(--ink)]">
              Montrez-moi votre casse-tête.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[var(--muted)]">
              Cochez les rubriques utiles : BaraPro vous suggère les rôles à
              prévoir et prépare votre message WhatsApp pour obtenir un devis
              écrit.
            </p>

            {/* Live recommended roles summary */}
            <div className="mt-7 rounded-2xl border border-[var(--line)] bg-[var(--surface-subtle)] p-5">
              <div className="flex items-center gap-2 text-sm font-semibold text-[var(--ink)]">
                <ShieldCheck
                  className="h-4 w-4 text-[var(--brand)]"
                  aria-hidden="true"
                />
                Rôles recommandés ({recommendedRoles.length})
              </div>
              <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
                {recommendedRoles.join(' · ')}
              </p>
              {hasCashAndAccounting && (
                <p className="mt-3 border-t border-[var(--line)] pt-3 text-xs leading-relaxed text-[var(--ink)]">
                  Séparation activée : le caissier ne voit pas la comptabilité
                  et le comptable ne voit pas la caisse.
                </p>
              )}
            </div>

            <div className="mt-7 space-y-2 border-t border-[var(--line)] pt-5 text-sm">
              <p className="font-semibold text-[var(--ink)]">
                WhatsApp :{' '}
                <a
                  href={buildWhatsAppUrl(composedMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono tabular-nums text-[var(--brand)] hover:underline"
                >
                  {CONTACT.whatsappDisplay}
                </a>
              </p>
              <p className="text-[var(--muted)]">
                E-mail :{' '}
                <a
                  href={`mailto:${CONTACT.email}?subject=${encodeURIComponent(
                    'Démonstration BaraPro',
                  )}&body=${encodeURIComponent(composedMessage)}`}
                  className="text-[var(--ink)] hover:text-[var(--brand)] hover:underline"
                >
                  {CONTACT.email}
                </a>
              </p>
            </div>
          </div>

          <div className="min-w-0 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 shadow-[0_10px_36px_rgba(17,17,16,0.05)] sm:p-8 lg:col-span-7 dark:shadow-none">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-sm font-medium text-[var(--ink)]"
                >
                  Votre nom (optionnel)
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    setError('');
                  }}
                  placeholder="Ex. Jean-Paul M."
                  className="mt-1.5 w-full rounded-lg border border-[var(--line)] bg-[var(--bg)] px-3.5 py-2.5 text-sm text-[var(--ink)] placeholder:text-[var(--muted)]/70 focus:border-[var(--brand)] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-activity"
                  className="block text-sm font-medium text-[var(--ink)]"
                >
                  Votre activité
                </label>
                <input
                  id="contact-activity"
                  type="text"
                  value={activity}
                  onChange={(e) => {
                    setActivity(e.target.value);
                    setError('');
                  }}
                  placeholder="Ex. Commerce, gardiennage, BTP…"
                  className="mt-1.5 w-full rounded-lg border border-[var(--line)] bg-[var(--bg)] px-3.5 py-2.5 text-sm text-[var(--ink)] placeholder:text-[var(--muted)]/70 focus:border-[var(--brand)] focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-5">
              <p className="text-sm font-medium text-[var(--ink)]">
                Nombre d’utilisateurs envisagé
              </p>
              <div className="mt-2 grid w-full grid-cols-4 rounded-lg border border-[var(--line)] bg-[var(--surface-subtle)] p-1 sm:inline-flex sm:w-auto">
                {TEAM_SIZES.map((size) => {
                  const active = size === teamSize;
                  return (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setTeamSize(size)}
                      aria-pressed={active}
                      className={`whitespace-nowrap rounded-md px-2 py-2 font-mono text-xs font-medium tabular-nums transition-colors sm:px-3.5 sm:py-1.5 ${
                        active
                          ? 'bg-[var(--surface)] text-[var(--ink)] shadow-xs'
                          : 'text-[var(--muted)] hover:text-[var(--ink)]'
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-5">
              <p className="text-sm font-medium text-[var(--ink)]">
                Rubriques à aborder
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {MODULE_OPTIONS.map((mod) => {
                  const active = selectedModules.includes(mod.id);
                  return (
                    <button
                      key={mod.id}
                      type="button"
                      onClick={() => toggleModule(mod.id)}
                      aria-pressed={active}
                      className={`max-w-full rounded-lg border px-3 py-2 text-xs font-semibold transition-colors ${
                        active
                          ? 'border-[var(--brand)] bg-[var(--brand-soft)] text-[var(--ink)]'
                          : 'border-[var(--line)] bg-[var(--bg)] text-[var(--muted)] hover:text-[var(--ink)]'
                      }`}
                    >
                      {mod.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-5 rounded-xl border border-[var(--line)] bg-[var(--surface-subtle)] p-4">
              <p className="mb-1 text-xs font-medium text-[var(--muted)]">
                Aperçu de votre message
              </p>
              <p className="text-sm leading-relaxed text-[var(--ink)]">
                {composedMessage}
              </p>
            </div>

            {error && (
              <p className="mt-3 text-xs font-medium text-[#b84306] dark:text-[#f8a06b]">
                {error}
              </p>
            )}

            <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
              <a
                href={buildWhatsAppUrl(composedMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[var(--brand)] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--brand-hover)] sm:w-auto"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                Envoyer sur WhatsApp
              </a>

              <div className="grid grid-cols-2 gap-2.5 sm:flex sm:gap-3">
                <a
                  href={`mailto:${CONTACT.email}?subject=${encodeURIComponent(
                    'Démonstration BaraPro',
                  )}&body=${encodeURIComponent(composedMessage)}`}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-[var(--line)] bg-[var(--surface)] px-4 py-2.5 text-sm font-semibold text-[var(--ink)] transition-colors hover:border-[var(--ink)]/40"
                >
                  <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                  Par e-mail
                </a>

                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex min-h-[44px] items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border border-[var(--line)] px-3 py-2.5 text-sm font-medium text-[var(--muted)] transition-colors hover:border-[var(--ink)]/30 hover:text-[var(--ink)] sm:border-transparent"
                >
                  {copied ? (
                    <>
                      <Check
                        className="h-4 w-4 shrink-0 text-[#1b6137] dark:text-[#98dfb3]"
                        aria-hidden="true"
                      />
                      Copié
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 shrink-0" aria-hidden="true" />
                      Copier
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
