import { useMemo, useState } from 'react';
import { Grid3X3, Layers, Play, Search, UserCheck } from 'lucide-react';
import {
  ACCESS_LEVELS,
  BUSINESS_RULES,
  ROLES,
  RUBRIQUES,
  formatTime,
  type AccessLevelId,
  type RubriqueName,
} from '../data/barapro';

interface AccessMatrixProps {
  onJumpToTime: (seconds: number) => void;
}

type MatrixViewMode = 'role' | 'rubrique' | 'overview';

const ORDERED_LEVEL_IDS: AccessLevelId[] = [
  'complet',
  'lecture',
  'lecture_sans_salaires',
  'preparation',
  'controle_paie',
  'ecriture',
  'saisie_stock',
  'correction',
  'saisie_es',
  'aucun',
];

export function AccessMatrix({ onJumpToTime }: AccessMatrixProps) {
  const [viewMode, setViewMode] = useState<MatrixViewMode>('role');
  const [selectedRoleId, setSelectedRoleId] = useState<string>('comptable');
  const [selectedRubrique, setSelectedRubrique] =
    useState<RubriqueName>('Caisse & Trésorerie');
  const [onlyAccessible, setOnlyAccessible] = useState<boolean>(false);
  const [query, setQuery] = useState<string>('');

  const normalizedQuery = query.trim().toLowerCase();

  const selectedRoleIndex = useMemo(
    () => Math.max(0, ROLES.findIndex((r) => r.id === selectedRoleId)),
    [selectedRoleId],
  );
  const selectedRole = ROLES[selectedRoleIndex];

  const accessibleCount = useMemo(
    () =>
      RUBRIQUES.filter((rubrique) => selectedRole.permissions[rubrique] !== 'aucun')
        .length,
    [selectedRole],
  );

  const visibleRoleRubriques = useMemo(() => {
    return RUBRIQUES.filter((rubrique) => {
      if (onlyAccessible && selectedRole.permissions[rubrique] === 'aucun') {
        return false;
      }
      if (
        normalizedQuery &&
        !rubrique.toLowerCase().includes(normalizedQuery)
      ) {
        return false;
      }
      return true;
    });
  }, [onlyAccessible, normalizedQuery, selectedRole]);

  const rubriqueRoleCount = useMemo(
    () =>
      ROLES.filter((role) => role.permissions[selectedRubrique] !== 'aucun')
        .length,
    [selectedRubrique],
  );

  const visibleRolesForRubrique = useMemo(() => {
    return ROLES.filter((role) => {
      if (onlyAccessible && role.permissions[selectedRubrique] === 'aucun') {
        return false;
      }
      if (
        normalizedQuery &&
        !role.name.toLowerCase().includes(normalizedQuery)
      ) {
        return false;
      }
      return true;
    });
  }, [onlyAccessible, normalizedQuery, selectedRubrique]);

  return (
    <section
      id="matrice"
      className="border-t border-[var(--line)] bg-[var(--bg)] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        {/* Header & mode switcher */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="min-w-0 max-w-2xl">
            <h2 className="text-[clamp(1.75rem,5vw,2.6rem)] font-bold leading-tight text-[var(--ink)]">
              Explorez la matrice des accès
            </h2>
            <p className="mt-3 text-base text-[var(--muted)] sm:text-lg">
              Vérifiez les droits par poste, par rubrique ou sur le tableau
              complet 16 × 11.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Mode d’affichage de la matrice"
            className="grid w-full grid-cols-3 rounded-lg border border-[var(--line)] bg-[var(--surface-subtle)] p-1 sm:inline-flex sm:w-auto sm:shrink-0 sm:self-start lg:self-auto"
          >
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'role'}
              onClick={() => {
                setViewMode('role');
                setQuery('');
              }}
              className={`inline-flex min-w-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-md px-2 py-2 text-xs font-medium transition-colors sm:px-3.5 sm:text-sm ${
                viewMode === 'role'
                  ? 'bg-[var(--surface)] text-[var(--ink)] shadow-xs'
                  : 'text-[var(--muted)] hover:text-[var(--ink)]'
              }`}
            >
              <UserCheck className="hidden h-4 w-4 sm:inline" aria-hidden="true" />
              Par rôle
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'rubrique'}
              onClick={() => {
                setViewMode('rubrique');
                setQuery('');
              }}
              className={`inline-flex min-w-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-md px-2 py-2 text-xs font-medium transition-colors sm:px-3.5 sm:text-sm ${
                viewMode === 'rubrique'
                  ? 'bg-[var(--surface)] text-[var(--ink)] shadow-xs'
                  : 'text-[var(--muted)] hover:text-[var(--ink)]'
              }`}
            >
              <Layers className="hidden h-4 w-4 sm:inline" aria-hidden="true" />
              Par rubrique
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'overview'}
              onClick={() => setViewMode('overview')}
              className={`inline-flex min-w-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-md px-2 py-2 text-xs font-medium transition-colors sm:px-3.5 sm:text-sm ${
                viewMode === 'overview'
                  ? 'bg-[var(--surface)] text-[var(--ink)] shadow-xs'
                  : 'text-[var(--muted)] hover:text-[var(--ink)]'
              }`}
            >
              <Grid3X3 className="hidden h-4 w-4 sm:inline" aria-hidden="true" />
              <span className="sm:hidden">Tableau</span>
              <span className="hidden sm:inline">Tableau 16 × 11</span>
            </button>
          </div>
        </div>

        {/* Interactive matrix panel */}
        {viewMode === 'role' && (
          <div className="mt-8 grid gap-6 lg:grid-cols-12">
            {/* Role list selector */}
            <div className="flex min-w-0 flex-row gap-1.5 overflow-x-auto pb-2 lg:col-span-4 lg:flex-col lg:overflow-visible lg:pb-0">
              {ROLES.map((role, idx) => {
                const isSelected = role.id === selectedRoleId;
                const count = RUBRIQUES.filter(
                  (r) => role.permissions[r] !== 'aucun',
                ).length;

                return (
                  <button
                    key={role.id}
                    type="button"
                    onClick={() => setSelectedRoleId(role.id)}
                    aria-pressed={isSelected}
                    className={`flex shrink-0 items-center justify-between gap-3 rounded-lg border px-4 py-2.5 text-left text-sm transition-colors lg:w-full ${
                      isSelected
                        ? 'border-[var(--brand)] bg-[var(--brand-soft)] font-semibold text-[var(--ink)]'
                        : 'border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] hover:border-[var(--ink)]/30'
                    }`}
                  >
                    <span className="truncate whitespace-nowrap">
                      <span className="mr-2 font-mono text-xs tabular-nums text-[var(--muted)]">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      {role.name}
                    </span>
                    <span className="shrink-0 font-mono text-xs tabular-nums text-[var(--muted)]">
                      {count}/16
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Selected role permissions breakdown */}
            <div className="min-w-0 overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--surface)] shadow-[0_10px_36px_rgba(17,17,16,0.04)] lg:col-span-8 dark:shadow-none">
              <div className="flex flex-col gap-4 border-b border-[var(--line)] bg-[var(--surface-subtle)] p-4 sm:flex-row sm:items-start sm:justify-between sm:p-5">
                <div>
                  <p className="text-xs font-medium text-[var(--muted)]">
                    Rôle {selectedRoleIndex + 1}/{ROLES.length} ·{' '}
                    <span className="tabular-nums">
                      {accessibleCount} rubrique{accessibleCount > 1 ? 's' : ''}{' '}
                      accessible{accessibleCount > 1 ? 's' : ''} sur 16
                    </span>
                  </p>
                  <h3 className="mt-1 text-2xl font-bold text-[var(--ink)]">
                    {selectedRole.name}
                  </h3>
                  <p className="mt-2 max-w-[60ch] text-sm leading-relaxed text-[var(--muted)]">
                    {selectedRole.summary}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onJumpToTime(selectedRole.videoTimestamp)}
                  className="inline-flex min-h-[40px] w-full shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border border-[var(--line)] bg-[var(--surface)] px-3.5 py-2 text-xs font-semibold text-[var(--ink)] transition-colors hover:border-[var(--brand)] hover:text-[var(--brand)] sm:w-auto"
                >
                  <Play className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  Extrait {formatTime(selectedRole.videoTimestamp)}
                </button>
              </div>

              {/* Filter toolbar */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--line)] px-5 py-3">
                <div className="relative min-w-[200px] flex-1 max-w-xs">
                  <Search
                    className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[var(--muted)]"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Filtrer une rubrique…"
                    aria-label="Filtrer une rubrique"
                    className="w-full rounded-lg border border-[var(--line)] bg-[var(--bg)] py-1.5 pl-8 pr-3 text-xs text-[var(--ink)] placeholder:text-[var(--muted)]/70 focus:border-[var(--brand)] focus:outline-none"
                  />
                </div>
                <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-[var(--muted)]">
                  <input
                    type="checkbox"
                    checked={onlyAccessible}
                    onChange={(e) => setOnlyAccessible(e.target.checked)}
                    className="h-3.5 w-3.5 rounded accent-[var(--brand)]"
                  />
                  Accès actifs uniquement
                </label>
              </div>

              <div className="grid gap-x-6 gap-y-2 p-4 sm:grid-cols-2 sm:p-5">
                {visibleRoleRubriques.length === 0 ? (
                  <p className="col-span-full py-6 text-center text-sm text-[var(--muted)]">
                    Aucune rubrique ne correspond à ce filtre.
                  </p>
                ) : (
                  visibleRoleRubriques.map((rubrique) => {
                    const levelId = selectedRole.permissions[rubrique];
                    const level = ACCESS_LEVELS[levelId];
                    const isBlocked = levelId === 'aucun';

                    return (
                      <button
                        key={rubrique}
                        type="button"
                        onClick={() => {
                          setSelectedRubrique(rubrique);
                          setViewMode('rubrique');
                          setQuery('');
                        }}
                        title={`Voir qui accède à « ${rubrique} »`}
                        className={`flex min-w-0 items-center justify-between gap-2 border-b border-[var(--line)] py-2.5 text-left transition-colors hover:text-[var(--brand)] last:border-b-0 ${
                          isBlocked ? 'opacity-70' : ''
                        }`}
                      >
                        <span className="min-w-0 truncate text-sm font-medium text-[var(--ink)]">
                          {rubrique}
                        </span>
                        <span
                          className={`shrink-0 whitespace-nowrap rounded-md px-2 py-1 text-[11px] font-semibold sm:px-2.5 sm:text-xs ${level.bgClass} ${level.textClass}`}
                        >
                          {level.label}
                        </span>
                      </button>
                    );
                  })
                )}
              </div>
              <p className="border-t border-[var(--line)] px-5 py-2.5 text-xs text-[var(--muted)]">
                Cliquez sur une rubrique pour voir immédiatement quels rôles y
                ont accès.
              </p>
            </div>
          </div>
        )}

        {viewMode === 'rubrique' && (
          <div className="mt-8 grid gap-6 lg:grid-cols-12">
            {/* Rubrique selector */}
            <div className="flex min-w-0 flex-row gap-1.5 overflow-x-auto pb-2 lg:col-span-4 lg:flex-col lg:overflow-visible lg:pb-0">
              {RUBRIQUES.map((rubrique) => {
                const isSelected = rubrique === selectedRubrique;
                const count = ROLES.filter(
                  (role) => role.permissions[rubrique] !== 'aucun',
                ).length;

                return (
                  <button
                    key={rubrique}
                    type="button"
                    onClick={() => setSelectedRubrique(rubrique)}
                    aria-pressed={isSelected}
                    className={`flex shrink-0 items-center justify-between gap-3 rounded-lg border px-4 py-2 text-left text-sm transition-colors lg:w-full ${
                      isSelected
                        ? 'border-[var(--brand)] bg-[var(--brand-soft)] font-semibold text-[var(--ink)]'
                        : 'border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] hover:border-[var(--ink)]/30'
                    }`}
                  >
                    <span className="truncate whitespace-nowrap">{rubrique}</span>
                    <span className="shrink-0 font-mono text-xs tabular-nums text-[var(--muted)]">
                      {count}/11
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Who can access this rubrique */}
            <div className="min-w-0 overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--surface)] shadow-[0_10px_36px_rgba(17,17,16,0.04)] lg:col-span-8 dark:shadow-none">
              <div className="border-b border-[var(--line)] bg-[var(--surface-subtle)] p-4 sm:p-5">
                <p className="text-xs font-medium text-[var(--muted)]">
                  Rubrique sélectionnée ·{' '}
                  <span className="tabular-nums">
                    {rubriqueRoleCount} rôle{rubriqueRoleCount > 1 ? 's' : ''}{' '}
                    autorisé{rubriqueRoleCount > 1 ? 's' : ''} sur 11
                  </span>
                </p>
                <h3 className="mt-1 text-2xl font-bold text-[var(--ink)]">
                  {selectedRubrique}
                </h3>
                <p className="mt-2 text-sm text-[var(--muted)]">
                  Cliquez sur un rôle pour consulter l’ensemble de ses droits.
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--line)] px-5 py-3">
                <div className="relative min-w-[200px] flex-1 max-w-xs">
                  <Search
                    className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[var(--muted)]"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Filtrer un rôle…"
                    aria-label="Filtrer un rôle"
                    className="w-full rounded-lg border border-[var(--line)] bg-[var(--bg)] py-1.5 pl-8 pr-3 text-xs text-[var(--ink)] placeholder:text-[var(--muted)]/70 focus:border-[var(--brand)] focus:outline-none"
                  />
                </div>
                <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-[var(--muted)]">
                  <input
                    type="checkbox"
                    checked={onlyAccessible}
                    onChange={(e) => setOnlyAccessible(e.target.checked)}
                    className="h-3.5 w-3.5 rounded accent-[var(--brand)]"
                  />
                  Autorisés uniquement
                </label>
              </div>

              <div className="grid gap-x-6 gap-y-1 p-4 sm:grid-cols-2 sm:p-5">
                {visibleRolesForRubrique.length === 0 ? (
                  <p className="col-span-full py-6 text-center text-sm text-[var(--muted)]">
                    Aucun rôle ne correspond à ce filtre.
                  </p>
                ) : (
                  visibleRolesForRubrique.map((role) => {
                    const levelId = role.permissions[selectedRubrique];
                    const level = ACCESS_LEVELS[levelId];
                    const isBlocked = levelId === 'aucun';

                    return (
                      <button
                        key={role.id}
                        type="button"
                        onClick={() => {
                          setSelectedRoleId(role.id);
                          setViewMode('role');
                          setQuery('');
                        }}
                        className={`flex min-w-0 items-center justify-between gap-2 border-b border-[var(--line)] py-3 text-left transition-colors hover:text-[var(--brand)] last:border-b-0 ${
                          isBlocked ? 'opacity-65' : ''
                        }`}
                      >
                        <span className="min-w-0 truncate text-sm font-medium text-[var(--ink)]">
                          {role.name}
                        </span>
                        <span
                          className={`shrink-0 whitespace-nowrap rounded-md px-2 py-1 text-[11px] font-semibold sm:px-2.5 sm:text-xs ${level.bgClass} ${level.textClass}`}
                        >
                          {level.label}
                        </span>
                      </button>
                    );
                  })
                )}
              </div>
            </div>
          </div>
        )}

        {viewMode === 'overview' && (
          <div className="mt-8 min-w-0 overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--surface)] shadow-[0_10px_36px_rgba(17,17,16,0.04)] dark:shadow-none">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[920px] border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-[var(--line)] bg-[#eef3f8] text-[#1a3456] dark:bg-[#1d2d45] dark:text-white">
                    <th className="sticky left-0 z-10 whitespace-nowrap bg-[#eef3f8] px-4 py-3 text-left font-semibold dark:bg-[#1d2d45]">
                      Rubrique
                    </th>
                    {ROLES.map((role) => (
                      <th
                        key={role.id}
                        className="whitespace-nowrap px-2 py-3 text-center font-semibold"
                        title={role.name}
                      >
                        {role.shortName}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {RUBRIQUES.map((rubrique) => (
                    <tr
                      key={rubrique}
                      className="border-b border-[var(--line)] last:border-b-0 hover:bg-[var(--surface-subtle)]/60"
                    >
                      <th className="sticky left-0 z-10 whitespace-nowrap bg-[var(--surface)] px-4 py-2.5 font-medium text-[var(--ink)]">
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedRubrique(rubrique);
                            setViewMode('rubrique');
                          }}
                          className="text-left transition-colors hover:text-[var(--brand)]"
                        >
                          {rubrique}
                        </button>
                      </th>
                      {ROLES.map((role) => {
                        const levelId = role.permissions[rubrique];
                        const level = ACCESS_LEVELS[levelId];
                        return (
                          <td
                            key={`${rubrique}-${role.id}`}
                            className="px-1.5 py-1.5 text-center"
                          >
                            <button
                              type="button"
                              title={`${role.name} — ${rubrique} : ${level.label} (${level.description})`}
                              onClick={() => {
                                setSelectedRoleId(role.id);
                                setViewMode('role');
                              }}
                              className={`block w-full whitespace-nowrap rounded px-1.5 py-1 text-[11px] font-semibold transition-opacity hover:opacity-85 ${level.bgClass} ${level.textClass}`}
                            >
                              {level.shortLabel}
                            </button>
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="border-t border-[var(--line)] px-4 py-2.5 text-xs text-[var(--muted)]">
              * Lect. = Lecture sans salaires. Cliquez sur une rubrique ou une
              cellule pour ouvrir le détail correspondant.
            </p>
          </div>
        )}

        {/* Access levels legend */}
        <div className="mt-10 border-t border-[var(--line)] pt-8">
          <h3 className="text-base font-semibold text-[var(--ink)]">
            Signification des niveaux d’accès
          </h3>
          <div className="mt-4 grid gap-x-6 gap-y-3 sm:grid-cols-2 lg:grid-cols-5">
            {ORDERED_LEVEL_IDS.map((id) => {
              const level = ACCESS_LEVELS[id];
              return (
                <div key={id} className="flex flex-col items-start gap-1">
                  <span
                    className={`rounded-md px-2.5 py-1 text-xs font-semibold ${level.bgClass} ${level.textClass}`}
                  >
                    {level.label}
                  </span>
                  <p className="text-xs leading-snug text-[var(--muted)]">
                    {level.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* 5 key business rules */}
        <div className="mt-14 border-t border-[var(--line)] pt-10">
          <h3 className="text-2xl font-bold text-[var(--ink)]">
            Règles métier à retenir
          </h3>
          <div className="mt-6 grid gap-x-10 gap-y-0 sm:grid-cols-2 lg:grid-cols-3">
            {BUSINESS_RULES.map((rule, index) => (
              <div
                key={rule.title}
                className="border-t border-[var(--line)] py-5"
              >
                <p className="font-mono text-xs tabular-nums text-[var(--brand)]">
                  0{index + 1}
                </p>
                <h4 className="mt-1 text-base font-semibold text-[var(--ink)]">
                  {rule.title}
                </h4>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--muted)]">
                  {rule.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
