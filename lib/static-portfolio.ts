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
  /** Vidéo de démonstration optionnelle (fichier servi depuis /public). */
  video?: {
    src: string;
    poster: string;
    /** Titre accessible de la vidéo. */
    title: string;
    /** Durée ISO 8601 (ex. PT1M30S), pour le JSON-LD VideoObject. */
    duration: string;
  };
  /** Vidéo de démonstration optionnelle (fichier servi depuis /public). */
  video?: {
    src: string;
    poster: string;
    /** Titre accessible de la vidéo. */
    title: string;
    /** Durée ISO 8601 (ex. PT1M30S), pour le JSON-LD VideoObject. */
    duration: string;
  };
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
  {
    id: 'static-quete-paris',
    slug: 'quete-paris',
    title: 'La Quête · Paris vous attend',
    client: 'Outil de qualification commerciale',
    location: 'Jeu web interactif',
    year: 2026,
    short_description:
      'Un jeu canvas 2D mobile-first qui remplace le formulaire de devis : le prospect traverse Paris niveau par niveau, compose son site web en collectant des capacités, et repart avec un devis personnalisé en moins de 3 minutes.',
    long_description: `🎯 Vue d'ensemble
« La Quête · Paris vous attend » est un outil de qualification commerciale déguisé en jeu de plateforme. L'idée : remplacer le formulaire de devis classique — aride et anxiogène — par une promenade interactive dans Paris. En 1 à 3 minutes, le prospect compose son futur site web en sautant sur des objets dorés et repart avec un devis lisible et personnalisé.

🎮 Un jeu complet en canvas 2D
Le jeu est entièrement dessiné en canvas 2D, sans moteur externe, avec un rendu façon cel-shading inspiré du Professeur Layton. Six niveaux représentent chacun une dimension du site : les langues (Les Berges de la Seine), la visibilité (La Tour Eiffel), les fonctionnalités (Le Marché couvert), le style (La Place du Tertre), et le mode sombre (Les Grands Boulevards).

Le parcours est un fil continu : entrer dans la boutique d'un niveau lance directement le suivant, sans écran de transition. Le prospect n'attend jamais.

🏗️ Architecture modulaire en JS classique
Le code est découpé en modules JS (un fichier par niveau) qui partagent la portée globale — contrainte délibérée pour maîtriser l'ordre de chargement et l'accès au canvas. Chaque niveau expose un objet \`{title, init(), destroy()}\` et se branche dans un registre central. Les décors lourds sont mis en cache hors écran (\`makeLayer\`) et composés à chaque frame, ce qui permet les 60 fps sur mobile malgré la richesse graphique.

💡 Mécanique de configuration
Chaque objet collecté (saut + contact) ajoute une ligne au devis et met à jour la vitrine en temps réel : un ouvrier arrive, s'installe, martèle, et l'attribut apparaît dans un éclat doré. Reposer un objet déclenche l'effet inverse. Le prospect voit son devis se construire au fil du jeu, sans jamais cliquer sur un formulaire.

Les paliers de visibilité (Acte III) sont cumulatifs et quantifiables : les bases techniques, puis la présence locale, puis 5 pages de contenu, puis 12 pages — des livrables vérifiables plutôt que des promesses de position.

⚡ Mode express
Un configurateur rapide (« Droit au but ») permet de composer le même devis en un seul écran défilant, sans jouer. Les prix sont lus directement dans les grilles source : une modification dans un acte se propage partout sans toucher au configurateur.

📱 Mobile-first
Le jeu tourne à 60 fps sur iPhone, les contrôles sont discrets (joystick + bouton saut posés sur les pavés), les bulles d'aperçu ne cachent jamais le personnage ni la vitrine, et les écrans étroits bénéficient d'un layout dédié. Sur bureau, la manette disparaît au profit du clavier (←→ marcher, ↑ sauter).

✨ Résultat
Un outil de conversion qui transforme l'entretien commercial en expérience mémorable. Le prospect comprend ce qu'il achète en jouant, et arrive à l'écran de devis déjà convaincu de la valeur de chaque ligne.`,
    featured_image: '/images/portfolio/quete-paris/quete-paris-acte4-avis.webp',
    gallery: [
      '/images/portfolio/quete-paris/quete-paris-acte2-langues.webp',
      '/images/portfolio/quete-paris/quete-paris-acte3-google-maps.webp',
      '/images/portfolio/quete-paris/quete-paris-acte3-ia.webp',
      '/images/portfolio/quete-paris/quete-paris-acte4-avis.webp',
      '/images/portfolio/quete-paris/quete-paris-acte5-branding.webp',
      '/images/portfolio/quete-paris/quete-paris-acte6-sombre.webp',
      '/images/portfolio/quete-paris/quete-paris-acte6-nuit.webp',
      '/images/portfolio/quete-paris/quete-paris-final.webp',
    ],
    stack: ['Canvas 2D', 'JavaScript (modules classiques)', 'CSS', 'Vercel (site statique)'],
    results: [
      'Qualification prospect complète en 1 à 3 minutes',
      '6 niveaux, 60 fps mobile, zéro framework',
      'Devis personnalisé avec détail ligne à ligne',
      'Mode express pour les prospects pressés',
    ],
    keywords: [
      'outil de qualification commerciale',
      'jeu web interactif canvas 2D',
      'configurateur de devis ludique',
      'expérience de conversion sur mesure',
      'JavaScript canvas mobile',
    ],
    seo_title: 'La Quête · Paris vous attend — Configurateur de devis interactif | Portfolio Perrine Huon',
    seo_description:
      'Étude de cas : un jeu canvas 2D mobile-first qui remplace le formulaire de devis. Le prospect traverse Paris en 1 à 3 minutes et compose son site web niveau par niveau.',
    seo_city: 'Paris',
    published_at: '2026-11-30T10:00:00Z',
    created_at: '2026-11-30T10:00:00Z',
  },
  {
    id: 'static-nestor',
    slug: 'nestor',
    title: 'Nestor',
    client: 'Perrine Huon (outil personnel)',
    location: 'Agent IA sur mesure',
    year: 2026,
    short_description:
      "Nestor, mon secrétaire IA dans Telegram : un agent qui pilote mes autres agents, garde chaque activité étanche, et ne dépend d'aucun modèle d'IA en particulier.",
    long_description: `🎯 Vue d'ensemble
Nestor est mon secrétaire particulier. Je lui écris dans Telegram, comme à un collègue, et il s'occupe du reste. Je mène trois activités en parallèle : Altoriane (mon agence d'agents IA et d'automatisations), ma micro-entreprise de création web et CoworkMeet (une communauté de coworking). Nestor ne fait pas tout lui-même : c'est un agent qui pilote mes autres agents. Il reconnaît de quelle activité parle ma demande et passe la main au bon agent.

🧭 Un agent qui pilote des agents
Sous Nestor, trois agents spécialisés :
- l'agent Altoriane : prospection, CRM, posts pour les réseaux sociaux, devis de l'agence ;
- l'agent Freelancing : devis et factures, déclarations Urssaf, mails et agenda de la micro-entreprise ;
- l'agent CoworkMeet : sessions de coworking, modifications du site, réponses aux mails.
Une seule conversation, trois activités, zéro mélange.

💬 Ce qu'on voit dans la vidéo
« Ajoute ce contact aux prospects d'Altoriane » : Nestor vérifie qu'il n'est pas déjà dans le CRM, me montre la fiche avant d'écrire, puis la crée dans alto-connect, le CRM que j'ai développé pour l'agence.
« J'ai croisé quelqu'un mardi au coworking, retrouve son LinkedIn » : il retrouve la session, le nom de la personne et son profil public.
« Trouve le dernier mail de ma cliente, résume-le, ajoute un rendez-vous et prépare la réponse » : il lit la bonne boîte mail, résume, pose le rendez-vous dans mon agenda Google et rédige la réponse.

🛡️ Il prépare, je décide
Quand je lui demande « Envoie-lui le mail », Nestor refuse : il prépare, il n'envoie jamais. Les envois, les suppressions et tout ce qui engage mon nom restent ma décision. C'est un garde-fou écrit dans ses règles, pas une option.

🧱 Des univers étanches
Chaque activité a sa propre mémoire (un « brain » par univers), ses propres comptes et ses propres connecteurs. Un fait n'est rangé qu'à un seul endroit, et un agent n'a accès qu'aux boîtes mail, aux agendas et aux bases de son activité. Les connecteurs sont des serveurs MCP hébergés séparément pour chaque activité, protégés par une clé propre à chacune, avec des droits de lecture et d'écriture décidés au cas par cas.

🔌 Indépendant du modèle d'IA
Nestor possède son propre harnais : ses consignes, ses mémoires, ses skills et ses connecteurs lui appartiennent et sont versionnés dans un dépôt privé. Le modèle d'IA qui le fait tourner n'est qu'une pièce interchangeable. Aujourd'hui c'est Claude ; demain, si un meilleur modèle arrive ou si un fournisseur disparaît, Nestor change de moteur sans perdre ce qu'il sait ni ce qu'il sait faire. Claude peut mourir demain, Nestor sera toujours là.

✨ Résultat
Un assistant qui connaît mes trois activités sans jamais les mélanger, que je pilote depuis mon téléphone, et dont je reste propriétaire de bout en bout. C'est aussi la démonstration de ce qu'Altoriane construit pour ses clients : des agents IA utiles au quotidien, sûrs, et qui ne vous enferment pas chez un fournisseur.

Dans la vidéo, les adresses et les informations personnelles des tiers sont floutées.`,
    featured_image: '/images/portfolio/nestor/nestor-bureau.webp',
    gallery: [
      '/images/portfolio/nestor/nestor-agents.webp',
      '/images/portfolio/nestor/nestor-crm-altoriane.webp',
      '/images/portfolio/nestor/nestor-agenda.webp',
      '/images/portfolio/nestor/nestor-garde-fou.webp',
      '/images/portfolio/nestor/nestor-forces.webp',
      '/images/portfolio/nestor/nestor-bureau.webp',
    ],
    video: {
      src: '/videos/portfolio/nestor/nestor-demo.mp4',
      poster: '/images/portfolio/nestor/nestor-agents.webp',
      title: 'Démonstration de Nestor, le secrétaire IA de Perrine Huon, dans Telegram',
      duration: 'PT1M30S',
    },
    stack: ['Claude (modèle interchangeable)', 'Agents et skills', 'Serveurs MCP', 'Supabase Edge Functions', 'Telegram', 'API Gmail et Google Agenda'],
    results: [
      '1 conversation Telegram pour piloter 3 activités',
      '3 agents spécialisés, coordonnés par Nestor',
      'Univers étanches : mémoire, comptes et connecteurs séparés',
      'Indépendant du modèle : le moteur d\'IA se remplace sans rien perdre',
    ],
    keywords: [
      'agent IA sur mesure',
      'assistant IA personnel',
      'orchestration multi-agents',
      'agent IA agnostique du modèle',
      'serveurs MCP',
      'secrétaire IA Telegram',
    ],
    seo_title: 'Nestor, un agent IA qui pilote mes agents | Portfolio Perrine Huon',
    seo_description:
      "Étude de cas en vidéo : Nestor, un secrétaire IA dans Telegram qui pilote trois agents spécialisés, garde chaque activité étanche et reste indépendant du modèle d'IA.",
    seo_city: 'France',
    published_at: '2026-11-30T09:00:00Z',
    created_at: '2026-11-30T09:00:00Z',
  },
  {
    id: 'static-nestor',
    slug: 'nestor',
    title: 'Nestor',
    client: 'Perrine Huon (outil personnel)',
    location: 'Agent IA sur mesure',
    year: 2026,
    short_description:
      "Nestor, mon secrétaire IA dans Telegram : un agent qui pilote mes autres agents, garde chaque activité étanche, et ne dépend d'aucun modèle d'IA en particulier.",
    long_description: `🎯 Vue d'ensemble
Nestor est mon secrétaire particulier. Je lui écris dans Telegram, comme à un collègue, et il s'occupe du reste. Je mène trois activités en parallèle : Altoriane (mon agence d'agents IA et d'automatisations), ma micro-entreprise de création web et CoworkMeet (une communauté de coworking). Nestor ne fait pas tout lui-même : c'est un agent qui pilote mes autres agents. Il reconnaît de quelle activité parle ma demande et passe la main au bon agent.

🧭 Un agent qui pilote des agents
Sous Nestor, trois agents spécialisés :
- l'agent Altoriane : prospection, CRM, posts pour les réseaux sociaux, devis de l'agence ;
- l'agent Freelancing : devis et factures, déclarations Urssaf, mails et agenda de la micro-entreprise ;
- l'agent CoworkMeet : sessions de coworking, modifications du site, réponses aux mails.
Une seule conversation, trois activités, zéro mélange.

💬 Ce qu'on voit dans la vidéo
« Ajoute ce contact aux prospects d'Altoriane » : Nestor vérifie qu'il n'est pas déjà dans le CRM, me montre la fiche avant d'écrire, puis la crée dans alto-connect, le CRM que j'ai développé pour l'agence.
« J'ai croisé quelqu'un mardi au coworking, retrouve son LinkedIn » : il retrouve la session, le nom de la personne et son profil public.
« Trouve le dernier mail de ma cliente, résume-le, ajoute un rendez-vous et prépare la réponse » : il lit la bonne boîte mail, résume, pose le rendez-vous dans mon agenda Google et rédige la réponse.

🛡️ Il prépare, je décide
Quand je lui demande « Envoie-lui le mail », Nestor refuse : il prépare, il n'envoie jamais. Les envois, les suppressions et tout ce qui engage mon nom restent ma décision. C'est un garde-fou écrit dans ses règles, pas une option.

🧱 Des univers étanches
Chaque activité a sa propre mémoire (un « brain » par univers), ses propres comptes et ses propres connecteurs. Un fait n'est rangé qu'à un seul endroit, et un agent n'a accès qu'aux boîtes mail, aux agendas et aux bases de son activité. Les connecteurs sont des serveurs MCP hébergés séparément pour chaque activité, protégés par une clé propre à chacune, avec des droits de lecture et d'écriture décidés au cas par cas.

🔌 Indépendant du modèle d'IA
Nestor possède son propre harnais : ses consignes, ses mémoires, ses skills et ses connecteurs lui appartiennent et sont versionnés dans un dépôt privé. Le modèle d'IA qui le fait tourner n'est qu'une pièce interchangeable. Aujourd'hui c'est Claude ; demain, si un meilleur modèle arrive ou si un fournisseur disparaît, Nestor change de moteur sans perdre ce qu'il sait ni ce qu'il sait faire. Claude peut mourir demain, Nestor sera toujours là.

✨ Résultat
Un assistant qui connaît mes trois activités sans jamais les mélanger, que je pilote depuis mon téléphone, et dont je reste propriétaire de bout en bout. C'est aussi la démonstration de ce qu'Altoriane construit pour ses clients : des agents IA utiles au quotidien, sûrs, et qui ne vous enferment pas chez un fournisseur.

Dans la vidéo, les adresses et les informations personnelles des tiers sont floutées.`,
    featured_image: '/images/portfolio/nestor/nestor-bureau.webp',
    gallery: [
      '/images/portfolio/nestor/nestor-agents.webp',
      '/images/portfolio/nestor/nestor-crm-demande.webp',
      '/images/portfolio/nestor/nestor-crm-fiche.webp',
      '/images/portfolio/nestor/nestor-coworkmeet.webp',
      '/images/portfolio/nestor/nestor-mail.webp',
      '/images/portfolio/nestor/nestor-brouillon.webp',
      '/images/portfolio/nestor/nestor-garde-fou.webp',
      '/images/portfolio/nestor/nestor-forces.webp',
      '/images/portfolio/nestor/nestor-bureau.webp',
    ],
    video: {
      src: '/videos/portfolio/nestor/nestor-demo.mp4',
      poster: '/images/portfolio/nestor/nestor-agents.webp',
      title: 'Démonstration de Nestor, le secrétaire IA de Perrine Huon, dans Telegram',
      duration: 'PT1M30S',
    },
    stack: ['Claude (modèle interchangeable)', 'Agents et skills', 'Serveurs MCP', 'Supabase Edge Functions', 'Telegram', 'API Gmail et Google Agenda'],
    results: [
      '1 conversation Telegram pour piloter 3 activités',
      '3 agents spécialisés, coordonnés par Nestor',
      'Univers étanches : mémoire, comptes et connecteurs séparés',
      'Indépendant du modèle : le moteur d\'IA se remplace sans rien perdre',
    ],
    keywords: [
      'agent IA sur mesure',
      'assistant IA personnel',
      'orchestration multi-agents',
      'agent IA agnostique du modèle',
      'serveurs MCP',
      'secrétaire IA Telegram',
    ],
    seo_title: 'Nestor, un agent IA qui pilote mes agents | Portfolio Perrine Huon',
    seo_description:
      "Étude de cas en vidéo : Nestor, un secrétaire IA dans Telegram qui pilote trois agents spécialisés, garde chaque activité étanche et reste indépendant du modèle d'IA.",
    seo_city: 'France',
    published_at: '2026-11-30T09:00:00Z',
    created_at: '2026-11-30T09:00:00Z',
  },];

export function getStaticPortfolioProject(slug: string): StaticPortfolioProject | undefined {
  return STATIC_PORTFOLIO_PROJECTS.find((p) => p.slug === slug);
}

export function getAllStaticPortfolioSlugs(): string[] {
  return STATIC_PORTFOLIO_PROJECTS.map((p) => p.slug);
}
