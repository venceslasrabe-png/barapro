export const CONTACT = {
  whatsappNumber: '242050599560',
  whatsappDisplay: '+242 05 059 95 60',
  email: 'venceslasrabe@gmail.com',
  appUrl: 'https://monbarapro.netlify.app/',
  founderName: 'Smith Rabe',
  agencyName: 'DSMA Agency Smith',
  city: 'Pointe-Noire',
};

export const ASSETS = {
  logo: '/assets/aistudio/logo-barapro_ef81b20c.png',
  founderPhoto: '/assets/aistudio/smith-rabe_add052fb.jpg',
  videoSrc: '/assets/aistudio/matrice-acces_7232a7fa.mp4',
  videoPoster: '/assets/aistudio/matrice-affiche_66fdf788.jpg',
};

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const DEFAULT_DEMO_MESSAGE =
  'Bonjour Smith, je viens du site BaraPro. Je voudrais voir une démonstration.';

export interface ClientReference {
  id: string;
  name: string;
  domain: string;
  url: string;
  logo: string;
  logoClassName: string;
  note: string;
}

export const CLIENT_REFERENCES: ClientReference[] = [
  {
    id: 'upl-loango',
    name: 'Université Privée de Loango',
    domain: 'upl-loango.com',
    url: 'https://upl-loango.com/',
    logo: '/assets/clients/logo-upl.png',
    logoClassName: 'h-16 w-auto object-contain',
    note: 'Enseignement supérieur · Pointe-Noire',
  },
  {
    id: 'bipservices',
    name: "BIP' Services",
    domain: 'bipservices.net',
    url: 'https://bipservices.net/',
    logo: '/assets/clients/logo-bip-jaune.png',
    logoClassName: 'h-11 w-auto max-w-full object-contain',
    note: 'Sécurité, transport et logistique',
  },
  {
    id: 'mabiba-expertise',
    name: 'Mabiba-Expertise',
    domain: 'mabiba-expertise.com',
    url: 'https://mabiba-expertise.com/',
    logo: '/assets/clients/logo-mabiba.jpg',
    logoClassName: 'h-16 w-auto object-contain',
    note: 'Conseil, formation et marketing',
  },
];

export type PreviewModuleKey = 'paie' | 'stock' | 'comptabilite' | 'guerite';

export interface PreviewModuleData {
  key: PreviewModuleKey;
  label: string;
  caption: string;
  headers: string[];
  numericCols?: number[];
  rows: string[][];
}

export const PREVIEW_MODULES: PreviewModuleData[] = [
  {
    key: 'paie',
    label: 'Paie',
    caption: 'Calcul mensuel en FCFA et suivi des bulletins.',
    headers: ['Salarié', 'Service', 'Salaire brut', 'Bulletin'],
    numericCols: [2],
    rows: [
      ['Salarié A', 'Commercial', '350 000 FCFA', 'Prêt'],
      ['Salarié B', 'Logistique', '220 000 FCFA', 'Prêt'],
      ['Salarié C', 'Administration', '280 000 FCFA', 'À vérifier'],
    ],
  },
  {
    key: 'stock',
    label: 'Stock',
    caption: 'Quantités disponibles et alertes de réapprovisionnement.',
    headers: ['Article', 'En stock', 'Seuil', 'État'],
    numericCols: [1, 2],
    rows: [
      ['Pneus', '24', '10', 'Disponible'],
      ['Rames de papier', '6', '8', 'À commander'],
      ['Cartouches', '15', '5', 'Disponible'],
    ],
  },
  {
    key: 'comptabilite',
    label: 'Comptabilité',
    caption: 'Écritures conformes au plan comptable SYSCOHADA.',
    headers: ['Compte', 'Intitulé', 'Débit', 'Crédit'],
    numericCols: [2, 3],
    rows: [
      ['571100', 'Caisse', '50 000', '—'],
      ['701100', 'Ventes de marchandises', '—', '50 000'],
      ['Total', 'Écriture équilibrée', '50 000', '50 000'],
    ],
  },
  {
    key: 'guerite',
    label: 'Guérite',
    caption: 'Registre des entrées et sorties en temps réel.',
    headers: ['Heure', 'Visiteur', 'Motif', 'Statut'],
    numericCols: [0],
    rows: [
      ['08:05', 'Visiteur 1', 'Livraison', 'Sorti'],
      ['09:30', 'Visiteur 2', 'Rendez-vous', 'Sur place'],
      ['11:10', 'Visiteur 3', 'Maintenance', 'Sur place'],
    ],
  },
];

export type AccessLevelId =
  | 'complet'
  | 'lecture'
  | 'lecture_sans_salaires'
  | 'preparation'
  | 'controle_paie'
  | 'ecriture'
  | 'saisie_stock'
  | 'correction'
  | 'saisie_es'
  | 'aucun';

export interface AccessLevelMeta {
  id: AccessLevelId;
  label: string;
  shortLabel: string;
  description: string;
  bgClass: string;
  textClass: string;
}

export const ACCESS_LEVELS: Record<AccessLevelId, AccessLevelMeta> = {
  complet: {
    id: 'complet',
    label: 'Complet',
    shortLabel: 'Complet',
    description: 'Voir, créer, modifier, valider',
    bgClass: 'bg-[#ccf0d8] dark:bg-[#193b27]',
    textClass: 'text-[#144729] dark:text-[#b2ebc6]',
  },
  lecture: {
    id: 'lecture',
    label: 'Lecture',
    shortLabel: 'Lecture',
    description: 'Consultation uniquement',
    bgClass: 'bg-[#e3f0fb] dark:bg-[#193147]',
    textClass: 'text-[#1b4061] dark:text-[#b7d8f7]',
  },
  lecture_sans_salaires: {
    id: 'lecture_sans_salaires',
    label: 'Lecture sans salaires',
    shortLabel: 'Lect.*',
    description: 'Fiches sans rémunération',
    bgClass: 'bg-[#b5d6f5] dark:bg-[#1d3f5e]',
    textClass: 'text-[#133554] dark:text-[#cbe3fa]',
  },
  preparation: {
    id: 'preparation',
    label: 'Préparation',
    shortLabel: 'Prépa.',
    description: 'Saisie opérationnelle / brouillons',
    bgClass: 'bg-[#fff2c6] dark:bg-[#403414]',
    textClass: 'text-[#5c4308] dark:text-[#f8e094]',
  },
  controle_paie: {
    id: 'controle_paie',
    label: 'Contrôle paie',
    shortLabel: 'Contrôle',
    description: 'Contrôle et comptabilisation',
    bgClass: 'bg-[#dfd5f7] dark:bg-[#31244d]',
    textClass: 'text-[#3a2566] dark:text-[#d9ccf7]',
  },
  ecriture: {
    id: 'ecriture',
    label: 'Écriture',
    shortLabel: 'Écriture',
    description: 'Écriture en caisse, sans suppression',
    bgClass: 'bg-[#a8d89a] dark:bg-[#22401b]',
    textClass: 'text-[#1a4212] dark:text-[#c4eeba]',
  },
  saisie_stock: {
    id: 'saisie_stock',
    label: 'Saisie stock',
    shortLabel: 'Saisie',
    description: 'Sans prix d’achat ni marges',
    bgClass: 'bg-[#fce29a] dark:bg-[#473712]',
    textClass: 'text-[#5c4005] dark:text-[#fce090]',
  },
  correction: {
    id: 'correction',
    label: 'Correction',
    shortLabel: 'Correct.',
    description: 'Consultation et corrections',
    bgClass: 'bg-[#fde2d3] dark:bg-[#4a2617]',
    textClass: 'text-[#662c12] dark:text-[#f7cbb2]',
  },
  saisie_es: {
    id: 'saisie_es',
    label: 'Saisie E/S',
    shortLabel: 'E/S',
    description: 'Entrées / sorties uniquement',
    bgClass: 'bg-[#f8c49e] dark:bg-[#4d2c15]',
    textClass: 'text-[#5e2908] dark:text-[#f7c8a6]',
  },
  aucun: {
    id: 'aucun',
    label: 'Aucun',
    shortLabel: '—',
    description: 'Rubrique masquée et bloquée',
    bgClass: 'bg-[#eceae6] dark:bg-[#282522]',
    textClass: 'text-[#6b655e] dark:text-[#8f877e]',
  },
};

export const RUBRIQUES = [
  'Tableau de bord',
  'Salariés',
  'Congés',
  'Présences',
  'Formations & Éval.',
  'Recrutement',
  'Paie & Bulletins',
  'Clients & Fournisseurs',
  'Ventes, Achats & TVA',
  'Stock & Inventaire',
  'Caisse & Trésorerie',
  'Compta SYSCOHADA',
  'Guérite',
  'Utilisateurs & Rôles',
  'Journal d’audit',
  'Paramètres',
] as const;

export type RubriqueName = (typeof RUBRIQUES)[number];

export interface RoleDefinition {
  id: string;
  name: string;
  shortName: string;
  summary: string;
  videoTimestamp: number;
  permissions: Record<RubriqueName, AccessLevelId>;
}

function buildPermissions(
  overrides: Partial<Record<RubriqueName, AccessLevelId>>,
  fallback: AccessLevelId = 'aucun',
): Record<RubriqueName, AccessLevelId> {
  const result = {} as Record<RubriqueName, AccessLevelId>;
  for (const r of RUBRIQUES) {
    result[r] = overrides[r] ?? fallback;
  }
  return result;
}

export const ROLES: RoleDefinition[] = [
  {
    id: 'admin',
    name: 'Administrateur',
    shortName: 'Admin',
    summary:
      'Accès complet sur toutes les rubriques, sauf le journal d’audit qui reste en lecture seule.',
    videoTimestamp: 22,
    permissions: buildPermissions({ 'Journal d’audit': 'lecture' }, 'complet'),
  },
  {
    id: 'comptable',
    name: 'Chef Comptable / Comptable',
    shortName: 'Compta.',
    summary:
      'Accès complet aux clients & fournisseurs, ventes/achats, stock et compta SYSCOHADA. Contrôle la paie. La caisse lui est masquée.',
    videoTimestamp: 28,
    permissions: buildPermissions({
      'Tableau de bord': 'lecture',
      Salariés: 'lecture',
      Présences: 'lecture',
      'Paie & Bulletins': 'controle_paie',
      'Clients & Fournisseurs': 'complet',
      'Ventes, Achats & TVA': 'complet',
      'Stock & Inventaire': 'complet',
      'Compta SYSCOHADA': 'complet',
    }),
  },
  {
    id: 'caissier',
    name: 'Caissier',
    shortName: 'Caissier',
    summary:
      'Écrit en caisse sans pouvoir supprimer. Consulte le tableau de bord, les tiers et les ventes/achats.',
    videoTimestamp: 39,
    permissions: buildPermissions({
      'Tableau de bord': 'lecture',
      'Clients & Fournisseurs': 'lecture',
      'Ventes, Achats & TVA': 'lecture',
      'Caisse & Trésorerie': 'ecriture',
    }),
  },
  {
    id: 'aide-comptable',
    name: 'Aide-Comptable',
    shortName: 'Aide-C.',
    summary:
      'Prépare les brouillons des ventes, achats et écritures comptables. Consulte le tableau de bord et les tiers.',
    videoTimestamp: 49,
    permissions: buildPermissions({
      'Tableau de bord': 'lecture',
      'Clients & Fournisseurs': 'lecture',
      'Ventes, Achats & TVA': 'preparation',
      'Compta SYSCOHADA': 'preparation',
    }),
  },
  {
    id: 'auditeur',
    name: 'Auditeur / Expert-Comptable',
    shortName: 'Auditeur',
    summary:
      'Consulte en lecture seule les salariés, présences, paie, données financières, stock et journal d’audit.',
    videoTimestamp: 57,
    permissions: buildPermissions({
      'Tableau de bord': 'lecture',
      Salariés: 'lecture',
      Présences: 'lecture',
      'Paie & Bulletins': 'lecture',
      'Clients & Fournisseurs': 'lecture',
      'Ventes, Achats & TVA': 'lecture',
      'Stock & Inventaire': 'lecture',
      'Caisse & Trésorerie': 'lecture',
      'Compta SYSCOHADA': 'lecture',
      'Journal d’audit': 'lecture',
    }),
  },
  {
    id: 'lecteur',
    name: 'Lecteur',
    shortName: 'Lecteur',
    summary:
      'Consulte toutes les rubriques opérationnelles et le journal d’audit, sans rien modifier.',
    videoTimestamp: 66,
    permissions: buildPermissions(
      { 'Utilisateurs & Rôles': 'aucun', Paramètres: 'aucun' },
      'lecture',
    ),
  },
  {
    id: 'rh',
    name: 'Ressources Humaines',
    shortName: 'RH',
    summary:
      'Gère les salariés, congés, présences, formations et recrutement. Prépare la paie et corrige les données de la guérite.',
    videoTimestamp: 72,
    permissions: buildPermissions({
      'Tableau de bord': 'lecture',
      Salariés: 'complet',
      Congés: 'complet',
      Présences: 'complet',
      'Formations & Éval.': 'complet',
      Recrutement: 'complet',
      'Paie & Bulletins': 'preparation',
      Guérite: 'correction',
    }),
  },
  {
    id: 'dg',
    name: 'Directeur Général',
    shortName: 'DG',
    summary:
      'Consulte toutes les rubriques opérationnelles en lecture seule, sans accès aux paramètres système.',
    videoTimestamp: 82,
    permissions: buildPermissions(
      {
        'Utilisateurs & Rôles': 'aucun',
        'Journal d’audit': 'aucun',
        Paramètres: 'aucun',
      },
      'lecture',
    ),
  },
  {
    id: 'dt',
    name: 'Directeur Technique',
    shortName: 'DT',
    summary:
      'Consulte les équipes, le stock et la guérite. Les salaires et la rémunération lui restent cachés.',
    videoTimestamp: 87,
    permissions: buildPermissions({
      'Tableau de bord': 'lecture',
      Salariés: 'lecture_sans_salaires',
      Congés: 'lecture',
      Présences: 'lecture',
      'Formations & Éval.': 'lecture',
      'Stock & Inventaire': 'lecture',
      Guérite: 'lecture',
    }),
  },
  {
    id: 'magasinier',
    name: 'Magasinier',
    shortName: 'Magas.',
    summary:
      'Saisit les mouvements de stock sans voir ni les prix d’achat, ni le coût moyen, ni les marges.',
    videoTimestamp: 94,
    permissions: buildPermissions({
      'Tableau de bord': 'lecture',
      'Stock & Inventaire': 'saisie_stock',
    }),
  },
  {
    id: 'guerite',
    name: 'Agent Guérite',
    shortName: 'Guérite',
    summary:
      'N’accède qu’à une seule rubrique : la saisie des entrées et des sorties.',
    videoTimestamp: 101,
    permissions: buildPermissions({
      Guérite: 'saisie_es',
    }),
  },
];

export const BUSINESS_RULES = [
  {
    title: 'Séparation des tâches',
    detail: 'Un comptable ne peut pas valider ses propres saisies de stock.',
  },
  {
    title: 'Validation du stock',
    detail:
      'Les écritures de caisse liées au stock sont créées uniquement à la validation.',
  },
  {
    title: 'Caisse et compta dissociées',
    detail:
      'Le caissier n’accède pas à la compta ; la compta ne voit pas la rubrique caisse.',
  },
  {
    title: 'Règlements',
    detail:
      'Le comptable peut enregistrer des règlements dans Clients & Fournisseurs.',
  },
  {
    title: 'Gestion des entreprises',
    detail: 'Réservée au créateur de la plateforme.',
  },
];

export const VIDEO_CHAPTERS = [
  { label: 'Niveaux d’accès', time: 5 },
  { label: 'Admin & Compta', time: 22 },
  { label: 'Caisse & Audit', time: 39 },
  { label: 'RH & Direction', time: 72 },
  { label: 'Vue d’ensemble', time: 106 },
  { label: 'Règles métier', time: 114 },
];

export interface CaseOption {
  id: string;
  title: string;
  description: string;
  whatsappMessage: string;
  ctaLabel: string;
}

export const CASES: CaseOption[] = [
  {
    id: 'pme',
    title: 'Vous dirigez une PME',
    description:
      'Suivez le personnel, la caisse et le stock sans rassembler des fichiers à la main.',
    whatsappMessage:
      'Bonjour Smith, je viens du site BaraPro. Je dirige une PME et je veux voir BaraPro.',
    ctaLabel: 'Écrire sur WhatsApp',
  },
  {
    id: 'comptabilite',
    title: 'Vous tenez la comptabilité',
    description:
      'Travaillez en SYSCOHADA, avec des accès séparés entre la caisse et la comptabilité.',
    whatsappMessage:
      'Bonjour Smith, je viens du site BaraPro. Je tiens la comptabilité et je veux voir BaraPro.',
    ctaLabel: 'Écrire sur WhatsApp',
  },
  {
    id: 'equipes-guerite',
    title: 'Vous avez des équipes et une entrée à surveiller',
    description:
      'Présences, paie et guérite réunies, utile aux sociétés de services et de gardiennage.',
    whatsappMessage:
      'Bonjour Smith, je viens du site BaraPro. Je gère des équipes et une guérite.',
    ctaLabel: 'Écrire sur WhatsApp',
  },
];

export const ONBOARDING_STEPS = [
  {
    number: '01',
    title: 'Vous m’écrivez',
    description:
      'Deux lignes : votre activité et ce qui vous prend le plus de temps.',
  },
  {
    number: '02',
    title: 'Je vous montre',
    description:
      'Une démonstration ciblée sur les rubriques qui vous concernent.',
  },
  {
    number: '03',
    title: 'Vous décidez',
    description:
      'Vous recevez un devis écrit, avec les rubriques et le nombre d’utilisateurs.',
  },
];

export const FAQ_ITEMS = [
  {
    question: 'Faut-il installer un logiciel ?',
    answer:
      'Non. BaraPro est une plateforme cloud : vous y accédez en ligne depuis un ordinateur, une tablette ou un téléphone.',
  },
  {
    question: 'Puis-je gérer plusieurs entreprises ?',
    answer:
      'Oui, la plateforme est conçue pour la gestion multi-entreprises avec des données et des accès séparés.',
  },
  {
    question: 'Combien ça coûte ?',
    answer:
      'Le devis dépend des rubriques retenues et du nombre d’utilisateurs. Vous recevez un devis écrit après la démonstration.',
  },
  {
    question: 'Un employé peut-il voir les salaires ou la caisse sans droit ?',
    answer:
      'Non. Chaque rôle a son périmètre exact : le magasinier ne voit ni les prix d’achat ni les marges, l’agent de guérite n’accède qu’aux entrées/sorties, et le caissier n’a pas accès à la comptabilité.',
  },
];

export function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}
