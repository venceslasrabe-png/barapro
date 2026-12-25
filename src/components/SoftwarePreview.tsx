import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { type PreviewModuleKey } from '../data/barapro';

interface PayrollRow {
  id: string;
  name: string;
  role: string;
  gross: number;
  bonus: number;
  deduction: number;
  status: 'Prêt' | 'À vérifier';
}

interface StockRow {
  id: string;
  item: string;
  qty: number;
  threshold: number;
}

interface JournalEntry {
  id: string;
  label: string;
  date: string;
  lines: { account: string; title: string; debit: number; credit: number }[];
}

interface GateRow {
  id: string;
  time: string;
  visitor: string;
  reason: string;
  status: 'Sur place' | 'Sorti';
}

const INITIAL_PAYROLL: PayrollRow[] = [
  {
    id: 'p1',
    name: 'Salarié A',
    role: 'Commercial',
    gross: 350000,
    bonus: 45000,
    deduction: 31600,
    status: 'Prêt',
  },
  {
    id: 'p2',
    name: 'Salarié B',
    role: 'Logistique',
    gross: 220000,
    bonus: 20000,
    deduction: 19200,
    status: 'Prêt',
  },
  {
    id: 'p3',
    name: 'Salarié C',
    role: 'Administration',
    gross: 280000,
    bonus: 0,
    deduction: 22400,
    status: 'À vérifier',
  },
];

const INITIAL_STOCK: StockRow[] = [
  { id: 's1', item: 'Pneus', qty: 24, threshold: 10 },
  { id: 's2', item: 'Rames de papier', qty: 6, threshold: 8 },
  { id: 's3', item: 'Cartouches', qty: 15, threshold: 5 },
];

const JOURNAL_ENTRIES: JournalEntry[] = [
  {
    id: 'vente',
    label: 'Vente en caisse',
    date: 'Exemple 01',
    lines: [
      { account: '571100', title: 'Caisse', debit: 50000, credit: 0 },
      {
        account: '701100',
        title: 'Ventes de marchandises',
        debit: 0,
        credit: 50000,
      },
    ],
  },
  {
    id: 'achat',
    label: 'Achat fournisseur',
    date: 'Exemple 02',
    lines: [
      {
        account: '601100',
        title: 'Achats de marchandises',
        debit: 120000,
        credit: 0,
      },
      { account: '401100', title: 'Fournisseurs', debit: 0, credit: 120000 },
    ],
  },
];

const INITIAL_GATE: GateRow[] = [
  {
    id: 'g1',
    time: '08:05',
    visitor: 'Visiteur 1',
    reason: 'Livraison',
    status: 'Sorti',
  },
  {
    id: 'g2',
    time: '09:30',
    visitor: 'Visiteur 2',
    reason: 'Rendez-vous',
    status: 'Sur place',
  },
  {
    id: 'g3',
    time: '11:10',
    visitor: 'Visiteur 3',
    reason: 'Maintenance',
    status: 'Sur place',
  },
];

const TABS: { key: PreviewModuleKey; label: string }[] = [
  { key: 'paie', label: 'Paie' },
  { key: 'stock', label: 'Stock' },
  { key: 'comptabilite', label: 'Comptabilité' },
  { key: 'guerite', label: 'Guérite' },
];

function formatFCFA(amount: number): string {
  return `${amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ')} FCFA`;
}

function formatNumber(amount: number): string {
  return amount === 0
    ? '—'
    : amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
}

export function SoftwarePreview() {
  const [activeKey, setActiveKey] = useState<PreviewModuleKey>('paie');
  const [selectedPayrollId, setSelectedPayrollId] = useState<string>('p1');
  const [stockRows, setStockRows] = useState<StockRow[]>(INITIAL_STOCK);
  const [entryId, setEntryId] = useState<string>('vente');
  const [gateRows, setGateRows] = useState<GateRow[]>(INITIAL_GATE);
  const [gateFilter, setGateFilter] = useState<'tous' | 'Sur place' | 'Sorti'>(
    'tous',
  );

  const selectedPayroll =
    INITIAL_PAYROLL.find((p) => p.id === selectedPayrollId) ?? INITIAL_PAYROLL[0];
  const selectedNet =
    selectedPayroll.gross + selectedPayroll.bonus - selectedPayroll.deduction;

  const activeEntry =
    JOURNAL_ENTRIES.find((e) => e.id === entryId) ?? JOURNAL_ENTRIES[0];
  const totalDebit = activeEntry.lines.reduce((acc, l) => acc + l.debit, 0);
  const totalCredit = activeEntry.lines.reduce((acc, l) => acc + l.credit, 0);

  const visibleGateRows =
    gateFilter === 'tous'
      ? gateRows
      : gateRows.filter((row) => row.status === gateFilter);

  const updateStock = (id: string, delta: number) => {
    setStockRows((prev) =>
      prev.map((row) =>
        row.id === id ? { ...row, qty: Math.max(0, row.qty + delta) } : row,
      ),
    );
  };

  const toggleGateStatus = (id: string) => {
    setGateRows((prev) =>
      prev.map((row) =>
        row.id === id
          ? {
              ...row,
              status: row.status === 'Sur place' ? 'Sorti' : 'Sur place',
            }
          : row,
      ),
    );
  };

  return (
    <div className="flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--surface)] shadow-[0_12px_40px_rgba(17,17,16,0.06)] dark:shadow-none">
      {/* Window header bar */}
      <div className="border-b border-[var(--line)] bg-[var(--surface-subtle)] px-4 pt-4 pb-0 sm:px-5">
        <div className="mb-3 flex items-center justify-between gap-2">
          <p className="text-sm font-semibold text-[var(--ink)]">
            Aperçu interactif
          </p>
          <span className="shrink-0 text-xs text-[var(--muted)]">
            4 modules
          </span>
        </div>

        <div
          role="tablist"
          aria-label="Aperçu des rubriques BaraPro"
          className="-mb-px grid grid-cols-4 gap-0.5 sm:flex sm:gap-1"
        >
          {TABS.map((tab) => {
            const isSelected = tab.key === activeKey;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                id={`tab-${tab.key}`}
                aria-selected={isSelected}
                aria-controls={`panel-${tab.key}`}
                onClick={() => setActiveKey(tab.key)}
                className={`min-w-0 whitespace-nowrap border-b-2 px-1 py-2.5 text-center text-xs font-medium transition-colors sm:shrink-0 sm:px-3.5 sm:text-sm ${
                  isSelected
                    ? 'border-[var(--brand)] text-[var(--ink)]'
                    : 'border-transparent text-[var(--muted)] hover:text-[var(--ink)]'
                }`}
              >
                {tab.key === 'comptabilite' ? (
                  <>
                    <span className="sm:hidden">Compta</span>
                    <span className="hidden sm:inline">{tab.label}</span>
                  </>
                ) : (
                  tab.label
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Dynamic interactive panel */}
      <div
        role="tabpanel"
        id={`panel-${activeKey}`}
        aria-labelledby={`tab-${activeKey}`}
        className="flex min-w-0 flex-1 flex-col justify-between p-4 sm:p-5"
      >
        {activeKey === 'paie' && (
          <div>
            <p className="mb-3 text-sm text-[var(--muted)]">
              Cliquez sur un salarié pour voir le détail estimé du bulletin en
              FCFA.
            </p>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-[var(--line)] text-xs font-semibold text-[var(--muted)]">
                    <th className="pb-2.5 pr-3">Salarié</th>
                    <th className="pb-2.5 pr-3">Service</th>
                    <th className="pb-2.5 pr-3 text-right">Brut</th>
                    <th className="pb-2.5 text-right">Statut</th>
                  </tr>
                </thead>
                <tbody>
                  {INITIAL_PAYROLL.map((row) => {
                    const selected = row.id === selectedPayrollId;
                    return (
                      <tr
                        key={row.id}
                        onClick={() => setSelectedPayrollId(row.id)}
                        className={`cursor-pointer border-b border-[var(--line)] transition-colors last:border-b-0 ${
                          selected
                            ? 'bg-[var(--brand-soft)]'
                            : 'hover:bg-[var(--surface-subtle)]/70'
                        }`}
                      >
                        <td className="whitespace-nowrap py-3 pl-2 pr-3 font-medium text-[var(--ink)]">
                          {row.name}
                        </td>
                        <td className="whitespace-nowrap py-3 pr-3 text-[var(--muted)]">
                          {row.role}
                        </td>
                        <td className="whitespace-nowrap py-3 pr-3 text-right font-mono text-[13px] tabular-nums text-[var(--ink)]">
                          {formatFCFA(row.gross)}
                        </td>
                        <td
                          className={`whitespace-nowrap py-3 pr-2 text-right text-xs font-semibold ${
                            row.status === 'À vérifier'
                              ? 'text-[#b84306] dark:text-[#f8a06b]'
                              : 'text-[#1b6137] dark:text-[#98dfb3]'
                          }`}
                        >
                          {row.status}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <div className="mt-4 rounded-xl border border-[var(--line)] bg-[var(--surface-subtle)] p-4">
              <div className="flex items-baseline justify-between gap-2">
                <p className="text-xs font-semibold text-[var(--ink)]">
                  Détail {selectedPayroll.name} · {selectedPayroll.role}
                </p>
                <p className="font-mono text-sm font-semibold tabular-nums text-[var(--ink)]">
                  Net : {formatFCFA(selectedNet)}
                </p>
              </div>
              <div className="mt-2.5 flex flex-wrap gap-x-5 gap-y-1 text-xs text-[var(--muted)]">
                <span>
                  Brut :{' '}
                  <strong className="font-mono tabular-nums text-[var(--ink)]">
                    {formatFCFA(selectedPayroll.gross)}
                  </strong>
                </span>
                <span>
                  Prime :{' '}
                  <strong className="font-mono tabular-nums text-[var(--ink)]">
                    +{formatFCFA(selectedPayroll.bonus)}
                  </strong>
                </span>
                <span>
                  Retenues :{' '}
                  <strong className="font-mono tabular-nums text-[var(--ink)]">
                    -{formatFCFA(selectedPayroll.deduction)}
                  </strong>
                </span>
              </div>
            </div>
          </div>
        )}

        {activeKey === 'stock' && (
          <div>
            <p className="mb-3 text-sm text-[var(--muted)]">
              Ajustez les quantités avec + / − pour voir l’alerte de seuil
              réagir.
            </p>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-[var(--line)] text-xs font-semibold text-[var(--muted)]">
                    <th className="pb-2.5 pr-3">Article</th>
                    <th className="pb-2.5 pr-3 text-right">Stock</th>
                    <th className="pb-2.5 pr-3 text-right">Seuil</th>
                    <th className="pb-2.5 text-right">État</th>
                  </tr>
                </thead>
                <tbody>
                  {stockRows.map((row) => {
                    const low = row.qty < row.threshold;
                    return (
                      <tr
                        key={row.id}
                        className="border-b border-[var(--line)] last:border-b-0"
                      >
                        <td className="whitespace-nowrap py-3 pr-3 font-medium text-[var(--ink)]">
                          {row.item}
                        </td>
                        <td className="whitespace-nowrap py-3 pr-3 text-right">
                          <div className="inline-flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => updateStock(row.id, -1)}
                              aria-label={`Retirer 1 ${row.item}`}
                              className="inline-flex h-6 w-6 items-center justify-center rounded border border-[var(--line)] bg-[var(--surface-subtle)] text-[var(--ink)] transition-colors hover:border-[var(--brand)]"
                            >
                              <Minus className="h-3 w-3" aria-hidden="true" />
                            </button>
                            <span className="min-w-[2ch] text-center font-mono text-[13px] font-medium tabular-nums text-[var(--ink)]">
                              {row.qty}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateStock(row.id, 1)}
                              aria-label={`Ajouter 1 ${row.item}`}
                              className="inline-flex h-6 w-6 items-center justify-center rounded border border-[var(--line)] bg-[var(--surface-subtle)] text-[var(--ink)] transition-colors hover:border-[var(--brand)]"
                            >
                              <Plus className="h-3 w-3" aria-hidden="true" />
                            </button>
                          </div>
                        </td>
                        <td className="whitespace-nowrap py-3 pr-3 text-right font-mono text-[13px] tabular-nums text-[var(--muted)]">
                          {row.threshold}
                        </td>
                        <td
                          className={`whitespace-nowrap py-3 text-right text-xs font-semibold ${
                            low
                              ? 'text-[#b84306] dark:text-[#f8a06b]'
                              : 'text-[#1b6137] dark:text-[#98dfb3]'
                          }`}
                        >
                          {low ? 'À commander' : 'Disponible'}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeKey === 'comptabilite' && (
          <div>
            <div className="mb-3 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
              <p className="text-sm text-[var(--muted)]">
                Écritures équilibrées au plan SYSCOHADA.
              </p>
              <div className="grid w-full grid-cols-2 rounded-lg border border-[var(--line)] bg-[var(--surface-subtle)] p-0.5 sm:inline-flex sm:w-auto">
                {JOURNAL_ENTRIES.map((entry) => (
                  <button
                    key={entry.id}
                    type="button"
                    onClick={() => setEntryId(entry.id)}
                    className={`min-w-0 truncate rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors ${
                      entry.id === entryId
                        ? 'bg-[var(--surface)] text-[var(--ink)] shadow-xs'
                        : 'text-[var(--muted)] hover:text-[var(--ink)]'
                    }`}
                  >
                    {entry.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-[var(--line)] text-xs font-semibold text-[var(--muted)]">
                    <th className="pb-2.5 pr-3">Compte</th>
                    <th className="pb-2.5 pr-3">Intitulé</th>
                    <th className="pb-2.5 pr-3 text-right">Débit</th>
                    <th className="pb-2.5 text-right">Crédit</th>
                  </tr>
                </thead>
                <tbody>
                  {activeEntry.lines.map((line) => (
                    <tr
                      key={line.account}
                      className="border-b border-[var(--line)]"
                    >
                      <td className="whitespace-nowrap py-3 pr-3 font-mono text-[13px] tabular-nums text-[var(--ink)]">
                        {line.account}
                      </td>
                      <td className="whitespace-nowrap py-3 pr-3 text-[var(--ink)]">
                        {line.title}
                      </td>
                      <td className="whitespace-nowrap py-3 pr-3 text-right font-mono text-[13px] tabular-nums text-[var(--ink)]">
                        {formatNumber(line.debit)}
                      </td>
                      <td className="whitespace-nowrap py-3 text-right font-mono text-[13px] tabular-nums text-[var(--ink)]">
                        {formatNumber(line.credit)}
                      </td>
                    </tr>
                  ))}
                  <tr className="bg-[var(--surface-subtle)] font-semibold text-[var(--ink)]">
                    <td className="py-3 pl-2 pr-3 text-xs">Total</td>
                    <td className="py-3 pr-3 text-xs text-[#1b6137] dark:text-[#98dfb3]">
                      Écriture équilibrée
                    </td>
                    <td className="whitespace-nowrap py-3 pr-3 text-right font-mono text-[13px] tabular-nums">
                      {formatNumber(totalDebit)}
                    </td>
                    <td className="whitespace-nowrap py-3 pr-2 text-right font-mono text-[13px] tabular-nums">
                      {formatNumber(totalCredit)}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeKey === 'guerite' && (
          <div>
            <div className="mb-3 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
              <p className="text-sm text-[var(--muted)]">
                Cliquez sur un statut pour enregistrer une sortie ou un retour.
              </p>
              <div className="grid w-full grid-cols-3 rounded-lg border border-[var(--line)] bg-[var(--surface-subtle)] p-0.5 sm:inline-flex sm:w-auto">
                {(['tous', 'Sur place', 'Sorti'] as const).map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setGateFilter(option)}
                    className={`whitespace-nowrap rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors ${
                      gateFilter === option
                        ? 'bg-[var(--surface)] text-[var(--ink)] shadow-xs'
                        : 'text-[var(--muted)] hover:text-[var(--ink)]'
                    }`}
                  >
                    {option === 'tous' ? 'Tous' : option}
                  </button>
                ))}
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-[var(--line)] text-xs font-semibold text-[var(--muted)]">
                    <th className="pb-2.5 pr-3">Heure</th>
                    <th className="pb-2.5 pr-3">Visiteur</th>
                    <th className="pb-2.5 pr-3">Motif</th>
                    <th className="pb-2.5 text-right">Statut</th>
                  </tr>
                </thead>
                <tbody>
                  {visibleGateRows.map((row) => (
                    <tr
                      key={row.id}
                      className="border-b border-[var(--line)] last:border-b-0"
                    >
                      <td className="whitespace-nowrap py-3 pr-3 font-mono text-[13px] tabular-nums text-[var(--muted)]">
                        {row.time}
                      </td>
                      <td className="whitespace-nowrap py-3 pr-3 font-medium text-[var(--ink)]">
                        {row.visitor}
                      </td>
                      <td className="whitespace-nowrap py-3 pr-3 text-[var(--muted)]">
                        {row.reason}
                      </td>
                      <td className="whitespace-nowrap py-3 text-right">
                        <button
                          type="button"
                          onClick={() => toggleGateStatus(row.id)}
                          className={`rounded-md px-2.5 py-1 text-xs font-semibold transition-opacity hover:opacity-80 ${
                            row.status === 'Sur place'
                              ? 'bg-[#ccf0d8] text-[#144729] dark:bg-[#193b27] dark:text-[#b2ebc6]'
                              : 'bg-[#eceae6] text-[#55504a] dark:bg-[#282522] dark:text-[#b5aea6]'
                          }`}
                        >
                          {row.status}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        <p className="mt-5 border-t border-[var(--line)] pt-3 text-xs text-[var(--muted)]">
          Aperçu interactif illustratif avec des données d’exemple.
        </p>
      </div>
    </div>
  );
}
