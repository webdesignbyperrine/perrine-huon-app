/**
 * Projets de portfolio servis en statique (depuis le code, pas Supabase).
 *
 * Pourquoi en statique ?
 * - Indexables immédiatement, sans dépendance au CMS
 * - Versionnés en git (revue, rollback faciles)
 * - JSON-LD CreativeWork générable depuis ces données
 *
 * Convention : si un projet portant le même slug existe en base Supabase,
 * la version Supabase prend la priorité (cf. listing/portfolio merge).
 */

export type StaticPortfolioProject = {
  id: string;
  slug: string;
  title: string;
  client: string;
  /** Catégorie / type de projet (utilisé comme `location` dans la table Supabase). */
  location: string;
  year: number;
  short_description: string;
  long_description: string;
  /** Image de couverture (laptop mockup compatible). */
  featured_image: string;
  /** Galerie d'images optionnelle. */
  gallery?: string[];
  /** Témoignage client (optionnel, sert le E-E-A-T). */
  testimonial?: {
    author: string;
    role: string;
    quote: string;
  };
  /** Stack technique (utilisée pour SEO + GEO). */
  stack: string[];
  /** Résultats chiffrés mis en avant. */
  results: string[];
  /** Mots-clés pour JSON-LD. */
  keywords?: string[];
  /** SEO title custom (sinon généré depuis title). */
  seo_title?: string;
  /** SEO description custom (sinon généré depuis short_description). */
  seo_description?: string;
  /** Ville SEO (utilisée pour le SEO local). */
  seo_city?: string;
  published_at: string;
  created_at: string;
};

export const STATIC_PORTFOLIO_PROJECTS: StaticPortfolioProject[] = [
  {
    id: 'static-coworkmeet',
    slug: 'coworkmeet',
    title: 'CoworkMeet',
    client: 'CoworkMeet (projet personnel)',
    location: 'Plateforme communautaire',
    year: 2025,
    short_description:
      "Plateforme nationale qui réunit les professionnels et indépendants autour de sessions de coworking en café, pour rompre l'isolement et créer un vrai réseau pro.",
    long_description: `CoworkMeet est née d'un besoin concret : permettre aux professionnels et indépendants français de se retrouver dans un café, une fois par semaine, pour travailler ensemble sans payer un coworking traditionnel.

Mes responsabilités :
- Architecture full-stack Next.js 16 + Supabase (auth, DB, storage, RLS)
- Design produit (Figma) et déclinaison Tailwind CSS sur mesure
- Système de réservation de session avec liste d'attente, score de fiabilité utilisateur (présence/absence), gestion des référents par lieu
- Newsletter hebdomadaire automatisée (Resend + edge functions Supabase)
- Modération de contenu (chat in-session, signalement, ban appeal)
- RGPD strict : archivage des comptes supprimés avec logs d'accès admin
- 100 % responsive, Lighthouse 95+ sur mobile

Stack : Next.js 16, React, TypeScript, Supabase (Postgres + Auth + Storage + Realtime), Tailwind CSS, Vercel, Resend.

Résultats : 176 utilisateurs actifs, 57 sessions de coworking organisées, 263 inscriptions session sur les 6 premiers mois (chiffres réels relevés en avril 2026).`,
    featured_image:
      'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1600&h=900&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1600&h=900&fit=crop',
      'https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1600&h=900&fit=crop',
      'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=1600&h=900&fit=crop',
    ],
    testimonial: {
      author: 'Communauté CoworkMeet',
      role: '176 professionnels actifs (avril 2026)',
      quote:
        "Une plateforme qui change vraiment la vie des professionnels en région. Simple, fluide, et qui fait gagner du temps.",
    },
    stack: ['Next.js 16', 'Supabase', 'TypeScript', 'Tailwind CSS', 'Vercel', 'Resend'],
    results: [
      '176 utilisateurs actifs en 6 mois',
      '57 sessions de coworking organisées',
      'Lighthouse 96/97/95/100 (Perf/Acc/BP/SEO)',
    ],
    keywords: [
      'plateforme coworking prestataire',
      'application Next.js Supabase',
      'développement application web sur mesure',
      'application communautaire prestataire',
    ],
    seo_title: 'CoworkMeet — Plateforme de sessions de coworking pour professionnels | Portfolio Perrine Huon',
    seo_description:
      "Étude de cas : développement de CoworkMeet, une plateforme Next.js + Supabase qui réunit 176+ professionnels autour de sessions de coworking en café, sur tout le territoire français.",
    seo_city: 'France',
    published_at: '2025-12-01T08:00:00Z',
    created_at: '2025-12-01T08:00:00Z',
  },
  {
    id: 'static-alto-connect',
    slug: 'alto-connect',
    title: 'alto-connect',
    client: 'Altoriane (outil interne)',
    location: 'Application web sur mesure',
    year: 2026,
    short_description:
      "Conception et développement d'alto-connect, le CRM d'Altoriane : prospection, relations clients, agenda et gestion réunis dans un classeur à intercalaires, avec Altovéo pour guide.",
    long_description: `🎯 Vue d'ensemble
alto-connect est l'outil de travail quotidien d'Altoriane. J'ai conçu et développé une application qui remplace une pile d'outils éparpillés : la prospection, les relations clients, les propositions, l'agenda, la communication et le suivi des automatisations vivent au même endroit. Le point de départ est simple : chaque matin, savoir quoi faire, dans quel ordre, et le cocher.

📒 Un classeur plutôt qu'un tableau de bord
J'ai fait le choix inverse des CRM habituels : pas de grilles de cartes ni de graphiques partout, mais un classeur à huit intercalaires colorés (Aujourd'hui, Tâches, Agenda, Prospection, Communication, Relations, Gestion, Régie). La typographie fait la structure : titres énormes et serrés, traits d'encre, formes découpées comme du papier. Chaque intercalaire a sa couleur, et la page prend la teinte de l'onglet ouvert.

✅ La quête du jour
L'accueil ne montre que les cinq prochaines tâches, la première en grand. Un clic sur « C'est fait » pose un tampon, et une carte du jour se remplit au fil des tâches terminées. Derrière, une file unique et réordonnable : Altovéo range chaque nouvelle tâche dans son domaine dès la saisie (prospection, relations, gestion, perso…), et un clic suffit pour la déplacer.

👤 Altovéo, la mascotte qui parle
La mascotte d'Altoriane devient la voix de l'application. Elle commente chaque écran en une phrase, au ton sec et un peu moqueur, change de pose selon l'intercalaire et signe les notifications. Une façon de rendre l'outil vivant sans ajouter de bruit.

📅 Un agenda branché sur Google Agenda
L'agenda lit et écrit directement dans Google Agenda. On glisse une tâche sur un créneau pour la bloquer, les chevauchements sont refusés, et un bouton propose trois créneaux libres à coller dans un mail. La connexion à Google se fait sans aucune clé stockée, par fédération d'identité entre l'hébergement et Google Cloud.

🤝 Prospection et relations
Fiches entreprises au gabarit commun, tri des demandes entrantes carte par carte, campagnes avec leur séquence de relances, affaires en colonnes que l'on fait glisser jusqu'à « Gagnée », propositions présentées en document prêt à envoyer. Les clients sont triés par oubli : ceux qui n'ont pas eu de nouvelles depuis longtemps remontent en haut.

📱 Pensé pour le pouce
Sur téléphone, les intercalaires deviennent une barre en bas de l'écran, les boutons font au moins 44 pixels et les titres s'adaptent pour qu'aucun mot ne soit coupé.

🔒 Sécurité et fiabilité
Une seule propriétaire, et la base de données le garantit : sécurité ligne par ligne sur toutes les tables, chaque action serveur vérifie l'appelant, en-têtes de sécurité, audit complet avant la mise en ligne. Plus de 270 tests automatisés accompagnent le code.

✨ Résultat
Un outil métier qui a une vraie personnalité de marque, cohérent avec l'univers d'Altoriane, et qui transforme une journée de travail en une liste claire à cocher.

Les captures utilisent des entreprises et des personnes fictives.`,
    featured_image: '/images/portfolio/alto-connect/alto-connect-quete-du-jour.webp',
    gallery: [
      '/images/portfolio/alto-connect/alto-connect-quete-du-jour.webp',
      '/images/portfolio/alto-connect/alto-connect-agenda.webp',
      '/images/portfolio/alto-connect/alto-connect-affaires-kanban.webp',
      '/images/portfolio/alto-connect/alto-connect-fiche-prospect.webp',
      '/images/portfolio/alto-connect/alto-connect-campagne.webp',
      '/images/portfolio/alto-connect/alto-connect-propositions.webp',
      '/images/portfolio/alto-connect/alto-connect-prospects.webp',
      '/images/portfolio/alto-connect/alto-connect-taches.webp',
    ],
    stack: ['Next.js 16', 'React 19', 'TypeScript', 'Supabase', 'Tailwind CSS', 'API Google Calendar', 'Vercel'],
    results: [
      '8 espaces de travail réunis dans un seul outil',
      'Agenda Google synchronisé sans clé stockée',
      'Plus de 270 tests automatisés',
      'Version mobile utilisable au pouce',
    ],
    keywords: [
      'CRM sur mesure',
      'application web métier',
      'développement Next.js Supabase',
      'outil de prospection sur mesure',
      'design produit application',
    ],
    seo_title: 'alto-connect, le CRM sur mesure d\'Altoriane | Portfolio Perrine Huon',
    seo_description:
      "Étude de cas : conception et développement d'alto-connect, un CRM sur mesure en Next.js et Supabase, avec une interface en classeur, un agenda Google intégré et une mascotte qui guide la journée.",
    seo_city: 'France',
    published_at: '2026-11-30T08:00:00Z',
    created_at: '2026-11-30T08:00:00Z',
  },
];

export function getStaticPortfolioProject(slug: string): StaticPortfolioProject | undefined {
  return STATIC_PORTFOLIO_PROJECTS.find((p) => p.slug === slug);
}

export function getAllStaticPortfolioSlugs(): string[] {
  return STATIC_PORTFOLIO_PROJECTS.map((p) => p.slug);
}
