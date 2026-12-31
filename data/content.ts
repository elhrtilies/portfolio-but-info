// Single source for all site text. Empty arrays / null fields render as a visible "À compléter" block.

export const profile = {
  name: "Iliès El Harouat",
  title: "Étudiant en deuxième année de BUT Informatique",
  heroText:
    "J'écris le code d'une application et je monte le serveur et le réseau qui la font tourner.",
  manifesto:
    "J'organise le code pour qu'il se relise et se modifie sans casse : MVC, responsabilités séparées, design patterns quand ils simplifient vraiment. Côté navigateur, je ne charge que le nécessaire. Mon objectif : des applications rapides, sobres et faciles à maintenir.",
  email: "elharouatilies@gmail.com",
  linkedin: "https://www.linkedin.com/in/ili%C3%A8s-el-harouat-1a11a83a0/",
  github: "https://github.com/ilies346",
  cv: "/cv-ilies-el-harouat.pdf",
  availability: "Disponible pour un stage de 8 à 12 semaines dès avril 2027",
  facts: [
    { icon: "pin", text: "Montpellier, Sète et alentours" },
    { icon: "language", text: "Anglais C1" },
    { icon: "car", text: "Permis B, véhiculé" },
  ] as const,
  heroImage: { src: "/projets/sillage-collection.webp", alt: "Page La collection de Maison Sillage, la boutique de parfums en PHP", w: 1920, h: 1044 },
};

export const about = {
  bio: [
    "Je suis à l'aise des deux côtés d'une application : j'écris son code (Java, PHP en MVC, C) et je monte le serveur et le réseau qui la font tourner (Linux, Docker, Cisco).",
    "Persévérant et rigoureux, je ne lâche pas un problème avant de l'avoir compris. Mes jobs d'été en logistique et en restauration m'ont habitué au travail en équipe et au contact avec le public.",
  ],
  interests: [
    "Coach bénévole de boxe au Reilles Boxing Club",
    "Présentation du BUT Informatique à des élèves du lycée Champollion : programme, parcours et débouchés, avec un message sur la mixité dans le domaine.",
    "Participation à un concours d'éloquence",
    "Boxe, football, course à pied, pêche et voyages",
  ],
  education: [
    {
      period: "2025 - 2028",
      title: "BUT Informatique, parcours IAMSI",
      place: "IUT de Montpellier-Sète, Université de Montpellier",
      detail: "Développement (Java, PHP/MVC, C), qualité de développement, réseaux, Linux et Bash, bases de données.",
    },
    {
      period: "2025",
      title: "Baccalauréat général, mention Bien",
      place: "Lycée Joliot-Curie, Sète",
      detail: "Spécialités mathématiques et physique-chimie.",
    },
  ],
  languages: "Français langue maternelle, anglais C1 (technique et courant).",
  vision:
    "Je veux concevoir des applications web performantes et éco-conçues, en optimisant chaque couche, du serveur jusqu'au rendu dans le navigateur.",
  nextStep: "Je cherche un stage de 8 à 12 semaines dès avril 2027, à Montpellier, à Sète ou alentour.",
  afterBut: "Après le BUT, je souhaite évoluer dans le développement logiciel, en particulier dans la conception d’applications web full-stack. À plus long terme, j’aimerais créer ma propre entreprise." as string | null,
};

// One color per kind of work, reused on cards, filters and project pages.
export const domains = {
  web: { label: "Web", color: "#38bdf8" },
  logiciel: { label: "Logiciel", color: "#fbbf24" },
  systemes: { label: "Systèmes et réseaux", color: "#fb923c" },
  donnees: { label: "Données", color: "#2dd4bf" },
  gestion: { label: "Gestion de projet", color: "#f472b6" },
} as const;
export type Domain = keyof typeof domains;

// Grouped the way a recruiter reads a stack. Only what the CV lists, plus HTML, PHP, Java, JavaFX, FXML.
export const skills = [
  { group: "Back-end", items: ["PHP (architecture MVC)", "Java", "C", "C#", "SQL", "MariaDB", "Bash"] },
  { group: "Front-end", items: ["HTML", "CSS", "JavaScript", "JavaFX", "FXML"] },
  { group: "Architecture et DevOps", items: ["POO et design patterns", "UML", "Modèle entité-association", "Docker et Docker Compose", "Nginx", "Linux", "Git et GitLab", "IntelliJ"] },
  { group: "Réseaux", items: ["Cisco", "IPv4 / IPv6 et sous-réseaux", "Routage et VLAN", "DHCP et DNS", "Sockets TCP / UDP", "GNS3"] },
];

export type Project = {
  slug: string;
  domain: Domain;
  title: string;
  summary: string;
  problem?: string; // case-study fields, used for the 4 featured projects
  architecture?: string;
  flow?: { steps: string[]; note?: string }; // validated by Iliès, drawn as a small diagram on featured projects
  meta: string;
  context: string[];
  role: string | null;
  contributions?: { title: string; text: string; tags: string[] }[]; // my own tasks; features then holds the team's work
  features: string[];
  learnings: string[];
  stack: string[];
  tools?: { group: string; items: string[] }[]; // detailed stack, shown as its own section
  images: { src: string; alt: string; caption?: string; w?: number; h?: number }[]; // w/h default to 1920x1080
  links: { label: string; href: string }[];
};

export const projects: Project[] = [
  {
    slug: "maison-sillage",
    domain: "web",
    title: "Maison Sillage",
    summary: "Boutique de parfums en ligne, en PHP et architecture MVC.",
    problem: "Vendre en ligne les six parfums d'une parfumerie de niche, avec comptes clients, panier et gestion des produits par un administrateur.",
    architecture: "PHP en MVC : contrôleurs, modèles et vues séparés. Un repository isole l'accès SQL aux produits, et chaque parfum a son thème visuel.",
    flow: { steps: ["Contrôleur", "Repository", "SQL"], note: "Le repository renvoie des objets du modèle. Les vues sont séparées, avec un thème par parfum." },
    meta: "R3.01, équipe de 3 · 2026",
    context: [
      "Site e-commerce d'une parfumerie de niche fictive, développé à trois pour la ressource R3.01, avec un dépôt GitLab partagé.",
      "Une boutique de parfums en PHP organisée en architecture MVC, avec base de données SQL, panier et espace d'administration.",
    ],
    role: "Le modèle et le repository des produits, le rôle administrateur et la gestion des parfums, la modification et la suppression du compte, les thèmes visuels par produit, et le README du projet.",
    features: [
      "Architecture MVC : modèles, vues et contrôleurs séparés.",
      "Base de données SQL pour les produits et les comptes.",
      "Panier (le « coffret ») et espace d'administration.",
      "Six parfums, chacun avec sa fiche et son propre univers visuel grâce aux thèmes par produit.",
      "Création de compte et connexion des clients.",
    ],
    learnings: [
      "Structurer une application web avec le modèle MVC pour séparer les traitements, les données et l'affichage.",
      "Isoler les accès à la base de données dans un repository afin de ne pas disperser les requêtes SQL dans les contrôleurs.",
      "Traduire des besoins fonctionnels en opérations concrètes : gérer les produits, les comptes et les actions réservées à l'administrateur.",
      "Faire évoluer une base de code à plusieurs avec GitLab, en documentant le fonctionnement du projet dans un README.",
    ],
    stack: ["PHP", "MVC", "SQL", "HTML", "CSS", "GitLab"],
    images: [
      { src: "/projets/sillage-collection.webp", alt: "Page catalogue de Maison Sillage avec les six parfums", caption: "La page catalogue montre les six produits et leurs univers visuels différenciés : c'est le point d'entrée de la boutique.", w: 1920, h: 1044 },
      { src: "/projets/sillage-fiche.webp", alt: "Fiche produit du parfum Brume d'Iris avec ses notes et le bouton Ajouter au coffret", caption: "La fiche produit rassemble les informations du parfum et permet de l'ajouter au panier, appelé « coffret » dans le projet." },
      { src: "/projets/sillage-inscription.webp", alt: "Formulaire de création de compte de Maison Sillage", caption: "Cette capture illustre le parcours de création d'un compte client." },
      { src: "/projets/sillage-connexion.webp", alt: "Page de connexion de Maison Sillage", caption: "La page de connexion complète le parcours utilisateur associé à la gestion des comptes." },
    ],
    links: [],
  },
  {
    slug: "swell",
    domain: "web",
    title: "SWELL",
    summary: "« Chaque vague compte » : journal nautique et observatoire de la qualité des eaux.",
    problem: "Donner aux surfeurs un journal de sessions et un observatoire participatif de la qualité des eaux, utilisable même sans réseau.",
    architecture: "Application React et TypeScript installable (PWA). Service worker et IndexedDB hors ligne, file d'envoi sans doublon vers une API Node.js et SQLite, sous Docker.",
    flow: { steps: ["PWA React", "Service worker · IndexedDB", "File d'envoi sans doublon", "API Node.js", "SQLite"], note: "Sous Docker." },
    meta: "Nuit de l'Info, en équipe · Déc. 2026",
    context: [
      "Réalisé en équipe pendant la Nuit de l'Info 2026 (3 et 4 décembre) : une nuit pour livrer une application web complète.",
      "Sujet national proposé par Surfrider Foundation : un journal nautique pour les surfeurs et un observatoire participatif de la qualité des eaux.",
      "Défis partenaires traités : BGH (retrouver d'où vient un indicateur et détecter un doublon de synchronisation), Decathlon (fiches produit adaptées au niveau de l'utilisateur, avec un moteur de règles sans IA) et Getlink (application utilisable hors ligne, synchronisée au retour du réseau).",
    ],
    role: "J'ai travaillé en équipe à la réalisation de cette application pendant la Nuit de l'Info. Le projet collectif a abouti à une PWA React/TypeScript reliée à une API Node.js et à une base SQLite, avec un fonctionnement hors ligne et une synchronisation au retour du réseau.",
    features: [
      "Conditions marines en direct par spot (houle, vent, température de l'eau, marée) via l'API Open-Meteo, avec un badge quand les données sont anciennes ou indisponibles.",
      "Journal de sessions (création, modification, suppression) et signalement de pollutions.",
      "Observatoire : statistiques calculées, graphiques SVG faits main, filtres et export CSV.",
      "Fonctionne hors ligne : service worker, IndexedDB et file d'envoi idempotente, sans doublon à la resynchronisation.",
      "Comptes facultatifs : mot de passe haché (scrypt), double authentification TOTP, codes de secours, blocage après plusieurs essais ratés, rôle administrateur.",
      "Bilingue FR / EN, thème clair et sombre, navigation au clavier et respect de prefers-reduced-motion.",
    ],
    learnings: [
      "Apprendre à prioriser les fonctionnalités dans un temps très contraint et à livrer une version cohérente plutôt qu'une accumulation de fonctions inachevées.",
      "Comprendre les contraintes d'une application offline-first : stockage local avec IndexedDB, service worker et synchronisation au retour du réseau.",
      "Identifier le risque de doublons lors d'une synchronisation et l'intérêt d'une file d'envoi idempotente.",
      "Relier les choix de sécurité aux usages : hachage des mots de passe, authentification TOTP, codes de secours et limitation des tentatives.",
      "Prendre en compte la confidentialité en limitant les données personnelles collectées et exportées.",
    ],
    stack: ["TypeScript", "React 19", "React Router", "Tailwind CSS 4", "Vite", "PWA", "Node.js", "SQLite", "Docker", "node:test"],
    images: [
      { src: "/projets/swell-spots.webp", alt: "Page Explorer les spots de SWELL avec une fiche surf de la Côte des Basques", caption: "L'écran Explorer présente les spots et leurs informations nautiques ; il matérialise la partie observatoire et consultation des conditions." },
      { src: "/projets/swell-accueil.webp", alt: "Page d'accueil de SWELL avec les conditions en direct d'un spot", caption: "La page d'accueil met les conditions d'un spot en évidence et donne accès aux fonctionnalités principales de l'application." },
    ],
    links: [{ label: "Voir le code sur GitLab", href: "https://gitlabinfo.iutmontp.univ-montp2.fr/berredaa/nuitinfo" }],
  },
  {
    slug: "plateforme-ctf",
    domain: "systemes",
    title: "Plateforme CTF",
    summary: "« Opération Dernier Souffle » : une compétition de cybersécurité scénarisée, où chaque défi résolu aide à relancer une station spatiale en détresse.",
    problem: "Proposer à des joueurs une compétition de cybersécurité accessible et immersive, sur une plateforme en ligne qui héberge aussi les services à attaquer.",
    architecture: "CTFd sous Docker Compose, derrière Nginx en reverse proxy, avec MariaDB et Redis. Chaque défi web a son propre conteneur et son port.",
    flow: { steps: ["Joueur", "Nginx", "CTFd", "MariaDB · Redis"], note: "Connexion possible avec un compte Discord (OAuth2, via un plugin)." },
    meta: "SAÉ 3.01, équipe de 5 · 2026",
    context: [
      "Un CTF (Capture The Flag) est une compétition de cybersécurité : chaque défi cache un « flag », un code secret que les équipes doivent retrouver pour marquer des points.",
      "Pour cette SAÉ, notre équipe de cinq étudiants devait livrer une plateforme complète : le site, les défis et l'histoire qui les relie. L'action se passe en 2087, à bord de la station ARCHE. Son IA, ÉLIA, a été corrompue par une voix nommée NULL, et chaque flag retrouvé aide à remettre un module en marche.",
    ],
    role: "Dans l'équipe, j'ai travaillé sur la création de défis, leur déploiement sous Docker, le scénario, l'esthétique du site et la personnalisation de CTFd.",
    contributions: [
      {
        title: "Création de défis",
        text: "J'ai participé à la conception et à la production de défis de plusieurs catégories. J'ai par exemple créé « Fréquence Fantôme », une capture réseau à analyser, générée par un script Python, et « La mémoire d'ÉLIA », une application web volontairement vulnérable. Chaque défi a son énoncé en français et en anglais, ses indices et sa solution rédigée.",
        tags: ["Réseau", "Web", "Stéganographie", "Python"],
      },
      {
        title: "Déploiement Docker",
        text: "J'ai participé au déploiement des défis et à la configuration de leurs ports : un conteneur et un port par service, pour les isoler les uns des autres. Pour « La mémoire d'ÉLIA », j'ai écrit le Dockerfile, avec un utilisateur sans droits root, et ajouté le service au script de déploiement de l'équipe.",
        tags: ["Conteneurisation", "Dockerfile", "Exposition de ports"],
      },
      {
        title: "Création du lore",
        text: "J'ai participé à l'écriture de l'univers et à son intégration dans le jeu : les énoncés suivent l'histoire, les indices sont donnés par le robot PIXEL, et les personnages réagissent aux résolutions par des messages Discord.",
        tags: ["Scénario", "Textes FR / EN", "Discord"],
      },
      {
        title: "Direction esthétique",
        text: "J'ai participé à l'identité visuelle du site. J'ai travaillé sur le thème « Hublot » : la station vue à travers une vitre, avec un effet de profondeur à la souris, et un décor propre à chaque module. Les décors ont été générés avec Gemini, puis découpés et optimisés en WebP.",
        tags: ["Interface", "Animations CSS", "Responsive"],
      },
      {
        title: "Personnalisation de CTFd",
        text: "J'ai participé à l'adaptation de CTFd à notre scénario : nouvel accueil, filtre des défis par module, progression de l'équipe et décor qui se rallume quand un module est terminé. J'ai aussi corrigé un bug d'affichage qui empêchait de fermer la fenêtre d'un défi.",
        tags: ["HTML", "CSS", "JavaScript", "API REST de CTFd"],
      },
    ],
    features: [
      "Une plateforme CTFd en ligne sur un serveur Linux, déployée avec Docker Compose.",
      "Une quarantaine de défis en français et en anglais, répartis dans cinq modules qui s'ouvrent au fil de l'histoire : web, réseau, cryptographie, OSINT, rétro-ingénierie, programmation, droit.",
      "Des plugins intégrés à CTFd : connexion avec Discord, notifications, statistiques et administration en français.",
      "Un travail collaboratif sur GitLab : une branche par évolution, relue en merge request.",
    ],
    learnings: [
      "Conteneuriser un service et l'exposer sur son propre port, sans perturber ceux qui tournent à côté.",
      "Concevoir un défi, c'est penser à la fois à la faille, au parcours du joueur, aux indices et à la solution.",
      "Situer le rôle de chaque service d'une architecture : reverse proxy Nginx, base MariaDB, cache Redis.",
      "Tester les éléments interactifs quand on modifie un thème, et pas seulement son apparence.",
      "Avancer à cinq sur un même dépôt sans écraser le travail des autres.",
    ],
    stack: ["Docker", "CTFd", "Linux", "Nginx", "Python", "JavaScript", "MariaDB", "Redis"],
    tools: [
      { group: "Déploiement", items: ["Docker", "Docker Compose", "Linux", "Nginx", "Bash"] },
      { group: "Plateforme", items: ["CTFd", "MariaDB", "Redis", "OAuth2 Discord"] },
      { group: "Défis", items: ["Python", "Flask", "SQL", "ctfcli"] },
      { group: "Interface et suivi", items: ["HTML", "CSS", "JavaScript", "GitLab", "Trello"] },
    ],
    images: [
      { src: "/projets/ctf-accueil.webp", alt: "Accueil du CTF Opération Dernier Souffle : la station ARCHE et la Terre vues à travers un hublot, avec un compte à rebours", caption: "L'accueil plonge le joueur à bord de la station : le temps restant devient une réserve d'oxygène." },
      { src: "/projets/ctf-challenges.webp", alt: "Page Défis filtrée sur le module Cœur d'ÉLIA, avec les défis web, leurs points et la progression par module", caption: "La page Défis : filtre par module, progression de l'équipe et décor propre à chaque salle.", w: 1896, h: 1066 },
      { src: "/projets/ctf-defi.webp", alt: "Fenêtre du défi Fréquence Fantôme avec son énoncé, son niveau et ses points", caption: "« Fréquence Fantôme », un défi réseau que j'ai créé. L'énoncé fait avancer l'histoire.", w: 1822, h: 1025 },
      { src: "/projets/ctf-modules.webp", alt: "État des cinq modules de la station, dernière transmission d'ÉLIA et briefing des joueurs", caption: "L'état des cinq modules et la transmission d'ÉLIA : le lore sert aussi à expliquer les règles.", w: 1849, h: 1040 },
      { src: "/projets/ctf-conteneur.webp", alt: "Console web du défi La mémoire d'ÉLIA, servie par son propre conteneur Docker", caption: "« La mémoire d'ÉLIA », un défi web que j'ai créé : l'application tourne dans son propre conteneur, sur un port dédié.", w: 1280, h: 720 },
    ],
    links: [],
  },
  {
    slug: "dominion-seaside",
    domain: "logiciel",
    title: "Dominion Seaside",
    summary: "Jeu de cartes en Java : moteur de jeu et interface graphique.",
    problem: "Rendre jouable en Java un jeu de cartes aux règles nombreuses : Dominion, extension Seaside.",
    architecture: "Moteur objet séparé de l'interface : cartes polymorphes, playTurn et cleanUp orchestrent les phases, l'interface graphique se met à jour en temps réel.",
    flow: { steps: ["Cartes polymorphes", "playTurn", "cleanUp", "Interface JavaFX"] },
    meta: "SAÉ, en binôme · 2026",
    context: [
      "Projet de programmation objet réalisé en binôme au second semestre.",
      "Une version jouable en Java du jeu de cartes Dominion, extension Seaside : il fallait concevoir l'architecture complète d'un jeu de cartes complexe.",
    ],
    role: "Avec mon binôme, j'ai programmé l'effet et la logique de cartes spécifiques, comme Cutpurse, et structuré le cœur du moteur avec les fonctions cleanUp et playTurn, qui orchestrent le déroulement et les phases des parties. J'ai aussi participé à la conception et à la programmation de l'interface graphique.",
    features: [
      "Moteur de jeu : effets des cartes, déroulement des tours et transitions entre les phases.",
      "Interface graphique qui réagit en temps réel : sélection des cartes, interactions, mise à jour du plateau.",
      "Généricité et polymorphisme pour représenter les cartes.",
    ],
    learnings: [
      "Concevoir l'architecture complète d'une application, bien au-delà des bases de l'algorithmique.",
      "Écrire un code modulaire et réutilisable grâce à la généricité et au polymorphisme.",
      "Relier proprement la logique métier à l'interface, en pensant à l'ergonomie.",
    ],
    stack: ["Java", "JavaFX", "POO"],
    images: [
      { src: "/projets/dominion-jeu.webp", alt: "Plateau du jeu Dominion Seaside : réserve de cartes et main du joueur", caption: "La capture montre le résultat jouable : réserve, cartes disponibles et main du joueur sont réunies dans l'interface JavaFX.", w: 1109, h: 773 },
      { src: "/projets/dominion-code.webp", alt: "Extrait de la méthode playTurn du moteur de jeu", caption: "L'extrait de code illustre l'orchestration d'un tour par playTurn, au cœur de la séparation entre moteur de jeu et interface.", w: 645, h: 800 },
    ],
    links: [],
  },
  // Projects after index 3 are listed under "Autres réalisations" on the home page.
  {
    slug: "reseau-local",
    domain: "systemes",
    title: "Réseau d'une salle de 25 postes et dual boot",
    summary: "Organiser le réseau d'une salle de 25 PC avec du matériel Cisco, puis installer un dual boot Linux / Windows.",
    meta: "SAÉ 1.03 et SAÉ réseau · 2025 - 2026",
    context: [
      "SAÉ 1.03 : installer et configurer un système d'exploitation et des outils de développement. D'abord Windows sur une machine virtuelle, puis un vrai dual boot Linux / Windows sur une machine physique.",
      "SAÉ d'installation réseau : organiser la plateforme réseau d'une salle constituée de 25 PC. Il fallait aussi choisir notre base de données, installer MariaDB et configurer chacun des postes.",
    ],
    role: "Pour la SAÉ réseau, j'ai été chargé de concevoir et de mettre en œuvre le réseau local : configurer et interconnecter les switchs, les routeurs et les postes clients.",
    features: [
      "Topologie modélisée et testée sur GNS3 avant tout passage sur le matériel, pour anticiper les erreurs de routage.",
      "Switchs et routeurs Cisco, VLAN, routage et attribution des adresses par DHCP.",
      "Base de données MariaDB choisie et installée, et configuration de chacun des 25 postes.",
      "Dual boot avec un partitionnement strict des disques, pour éviter toute corruption des données.",
    ],
    learnings: [
      "Comprendre la pile TCP/IP, le routage des paquets et le rôle du DHCP.",
      "Tester une infrastructure en simulation avant de toucher au matériel.",
      "Se coordonner en groupe et échanger sur les erreurs rencontrées pendant le déploiement.",
      "Rédiger une procédure de dual boot en anglais.",
    ],
    stack: ["Cisco", "GNS3", "VLAN", "DHCP", "MariaDB", "Linux", "Windows", "VirtualBox"],
    images: [
      { src: "/projets/reseau-gns3.webp", alt: "Topologie du réseau sur GNS3 : switchs, routeur et deux VLAN", caption: "La topologie GNS3 sert à visualiser les équipements et les liaisons avant la configuration sur le matériel physique.", w: 1078, h: 586 },
      { src: "/projets/dualboot-grub.webp", alt: "Menu de démarrage pendant l'installation d'Ubuntu en dual boot", caption: "Le menu GRUB confirme la présence des deux systèmes et permet de choisir l'environnement au démarrage.", w: 953, h: 696 },
      { src: "/projets/dualboot-virtualbox.webp", alt: "VirtualBox avec les machines virtuelles du projet", caption: "VirtualBox a servi à préparer et tester une partie de l'environnement avant les manipulations sur machine physique.", w: 962, h: 552 },
    ],
    links: [],
  },
  {
    slug: "blackjack",
    domain: "logiciel",
    title: "Blackjack",
    summary: "Jeu de Blackjack en Java, avec une IA qui remplace un joueur humain.",
    meta: "SAÉ 1.01 et 1.02, en binôme · 2025",
    context: [
      "Premier projet de développement, réalisé en binôme pendant les SAÉ 1.01 et 1.02.",
      "La seconde phase est passée à la programmation orientée objet, avec une version « extended » du jeu.",
    ],
    role: "La conception de l'intelligence artificielle qui remplace un joueur humain et prend ses décisions en temps réel, et l'optimisation du code de la version « extended ».",
    features: [
      "Code structuré en classes : carte, joueur, dealer, main, sabot, IA et interface utilisateur.",
      "IA qui décide selon une logique précise et cohérente.",
      "Conditions logiques simplifiées grâce à l'algèbre de Boole, et matrices pour gérer les mains et la distribution des cartes.",
    ],
    learnings: [
      "Les bases de Java : structures de données, fonctions, tableaux et matrices.",
      "Passer d'un code procédural à une conception orientée objet.",
      "Choisir la structure de données adaptée au problème et alléger le programme : variables inutiles supprimées, boucles optimisées.",
    ],
    stack: ["Java", "POO"],
    images: [{ src: "/projets/blackjack-schema.svg", alt: "Schéma de synthèse du déroulement d'une décision de l'IA au Blackjack", caption: "Schéma explicatif réalisé pour présenter les grandes étapes décrites dans le projet : lecture des mains, décision de l'IA, action puis mise à jour de la partie. Il ne s'agit pas d'une capture du code source." }],
    links: [],
  },
  {
    slug: "base-plongee",
    domain: "donnees",
    title: "Base de données d'un club de plongée",
    summary: "Concevoir une base relationnelle à partir du cahier des charges d'un client.",
    meta: "SAÉ 1.04, en groupe · 2025 - 2026",
    context: [
      "Un client voulait informatiser la gestion de son entreprise de plongée.",
      "En groupe, nous devions concevoir la base à partir de son cahier des charges, puis l'implémenter et l'interroger.",
    ],
    role: "J'ai rédigé des requêtes SQL ciblées pour extraire les informations clés sur les clients et les employés.",
    features: [
      "Modèle entité-association affiné au fil des retours du client.",
      "Base implémentée selon ses exigences, avec des règles d'intégrité.",
      "Requêtes avec jointures (INNER, LEFT, RIGHT), EXISTS et requêtes imbriquées.",
    ],
    learnings: [
      "Passer d'un besoin client à un schéma relationnel, malgré la difficulté d'abstraction du modèle entité-association.",
      "Le SQL en DDL et DML : créer, modifier et interroger une base de façon sûre.",
      "Avancer par itérations avec un client.",
    ],
    stack: ["SQL", "Modèle entité-association"],
    images: [
      { src: "/projets/bdd-mcd.webp", alt: "Modèle entité-association du club de plongée : membres, plongées, formations, matériel", caption: "Le MCD formalise les entités métier et leurs relations avant la création des tables relationnelles.", w: 1143, h: 756 },
      { src: "/projets/bdd-sql.webp", alt: "Extrait de requêtes SQL pour la base de données du club de plongée", caption: "L'extrait SQL constitue une trace de l'interrogation de la base et complète le schéma conceptuel par sa mise en œuvre relationnelle." },
    ],
    links: [],
  },
  {
    slug: "reussite-etudiante",
    domain: "donnees",
    title: "Analyse de la réussite étudiante",
    summary: "Six promotions de notes analysées pour comprendre la réussite et l'échec en informatique.",
    meta: "SAÉ 2.04 · 2026",
    context: [
      "Le directeur de l'IUT nous a mandatés pour analyser les taux de réussite et comprendre les causes d'échec des étudiants en informatique sur les six dernières promotions.",
      "Les données de départ : des fichiers CSV bruts issus de la plateforme de gestion des notes.",
    ],
    role: "J'ai conçu le modèle entité-association avec héritage, créé la base, importé les données et écrit les vues SQL.",
    features: [
      "Modèle entité-association avec héritage.",
      "Import de l'ensemble des fichiers CSV dans la base.",
      "Vues SQL qui isolent les indicateurs clés.",
      "Statistiques descriptives et conclusions argumentées pour la direction.",
    ],
    learnings: [
      "Modéliser des données réelles, à partir de fichiers bruts.",
      "Interroger une base de façon optimisée grâce aux vues.",
      "Exploiter des données pour aider une direction à décider.",
    ],
    stack: ["SQL", "CSV", "Modèle entité-association", "Statistiques"],
    images: [{ src: "/projets/reussite-flux.svg", alt: "Schéma de synthèse du traitement des données de réussite étudiante", caption: "Schéma de synthèse du processus décrit : fichiers CSV, modélisation, import dans la base, vues SQL puis statistiques. Il explicite la démarche sans se substituer aux captures des requêtes ou du modèle réel." }],
    links: [],
  },
  {
    slug: "escape-game",
    domain: "web",
    title: "L'infiltration de l'IUT",
    summary: "Concept d'escape game et site web de présentation, pour un client.",
    meta: "SAÉ 1.05 et 1.06, en groupe · 2025 - 2026",
    context: [
      "SAÉ 1.05 : imaginer de toutes pièces un concept d'escape game, avec un thème et une clientèle cibles.",
      "Nous avons ensuite repris le projet d'un autre groupe, qui jouait le rôle de client : un escape game d'horreur avec des animatroniques, pour un public assez jeune, dans le bâtiment K de l'IUT. La SAÉ 1.06 consistait à créer son site internet.",
    ],
    role: "J'ai mené l'interview du client pour cerner ses attentes et celles des joueurs.",
    features: [
      "Site web de l'escape game : scénario, déroulement des énigmes, tarifs et localisation.",
      "Fiche résumé en tête de page : thème, âge minimum, nombre de joueurs, durée et prix.",
    ],
    learnings: [
      "Recueillir les besoins d'un client par une interview.",
      "Mener une idée de sa conception jusqu'à sa présentation commerciale.",
      "Choisir les solutions techniques adaptées aux attentes d'un client.",
    ],
    stack: ["HTML", "CSS"],
    images: [{ src: "/projets/escape-game.webp", alt: "Site de l'escape game L'infiltration de l'IUT : fiche résumé et mission Sauvetage nocturne", caption: "La capture montre la page de présentation commerciale : le résumé du jeu et les informations pratiques sont visibles dès l'arrivée sur le site.", w: 1850, h: 818 }],
    links: [],
  },
  {
    slug: "controverse",
    domain: "web",
    title: "Progrès technologique et environnement",
    summary: "Un site qui présente une controverse sociotechnique et ses enjeux.",
    meta: "SAÉ 1.06, en groupe · 2026",
    context: [
      "Avec mon groupe, nous avons débattu de la problématique : « Peut-on concilier progrès informatique et respect de l'environnement ? »",
      "Le résultat de nos recherches a été intégré à un site web dédié.",
    ],
    role: "J'ai pris part au travail collectif de recherche, de débat et de synthèse autour des impacts environnementaux du numérique. Le groupe a produit une bibliographie, une frise chronologique, une présentation des impacts écologiques et une analyse PESTEL intégrées à un site web.",
    features: [
      "Bibliographie complète sur le sujet.",
      "Timeline des événements historiques liés à la controverse.",
      "Pages sur les impacts écologiques, et analyse PESTEL des solutions possibles.",
    ],
    learnings: [
      "Construire une argumentation à partir de sources et distinguer les faits documentés des opinions.",
      "Utiliser une grille PESTEL pour examiner les dimensions politiques, économiques, sociales, technologiques, environnementales et légales d'un sujet.",
      "Organiser une controverse en plusieurs supports complémentaires : bibliographie, chronologie, analyse des impacts et pages web.",
      "Confronter des points de vue différents et synthétiser un débat collectif sans réduire le sujet à une réponse simpliste.",
    ],
    stack: ["HTML", "CSS"],
    images: [{ src: "/projets/controverse.webp", alt: "Page d'accueil du site sur la controverse : peut-on concilier progrès technologique et respect de l'environnement ?", caption: "La page d'accueil introduit la question centrale et donne accès aux différentes parties de l'analyse documentaire.", w: 902, h: 913 }],
    links: [],
  },
  {
    slug: "solidar-iut",
    domain: "gestion",
    title: "Solidar'IUT",
    summary: "Une épicerie solidaire sur le campus : personas, maquette du site et page Instagram.",
    meta: "SAÉ 2.06, en équipe · 2026",
    context: [
      "Imaginer une épicerie solidaire sur le campus de l'IUT, pour aider les étudiants en situation de précarité ou qui ont du mal à se déplacer pour faire leurs courses.",
      "Le projet était pensé comme un module optionnel qui rapporte 0,3 point de moyenne générale aux étudiants impliqués.",
    ],
    role: "Je me suis assuré que nos différents livrables gardaient une identité visuelle cohérente.",
    features: [
      "Deux personas pour définir la cible.",
      "Maquette du site internet.",
      "Maquette de la page Instagram et affiche du projet.",
    ],
    learnings: [
      "Partir des besoins des utilisateurs avant de dessiner une interface, en s'appuyant sur des personas pour rendre les publics cibles concrets.",
      "Maintenir une identité visuelle cohérente entre plusieurs supports : site web, affiche et réseau social.",
      "Répartir les tâches et coordonner une équipe autour de livrables complémentaires.",
      "Présenter un projet solidaire de manière claire, accessible et adaptée aux étudiants auxquels il s'adresse.",
    ],
    stack: ["Maquettage", "Personas"],
    images: [
      { src: "/projets/solidariut-site.webp", alt: "Maquette du site Solidar'IUT : page d'accueil et page de présentation de l'épicerie", caption: "La maquette du site traduit le besoin identifié en parcours d'information pour les étudiants concernés.", w: 451, h: 623 },
      { src: "/projets/solidariut-affiche.webp", alt: "Affiche du projet et maquette de la page Instagram Solidar'IUT", caption: "L'affiche et la maquette Instagram montrent le travail d'identité visuelle et de communication autour du projet.", w: 715, h: 487 },
    ],
    links: [],
  },
  {
    slug: "festival-aura",
    domain: "gestion",
    title: "Festival Aura",
    summary: "Organiser de A à Z un festival fictif de réalité virtuelle sur trois jours.",
    meta: "SAÉ 2.05 · 2026",
    context: [
      "Concevoir de A à Z un événement fictif : le festival « Aura », un événement immersif de trois jours dédié à la réalité virtuelle.",
      "Il fallait prouver que l'événement était viable, financièrement et en termes de planning.",
    ],
    role: "J'ai élaboré le compte de résultat et le bilan prévisionnel, et réalisé le diagramme de Gantt et le réseau PERT.",
    features: [
      "Compte de résultat et bilan prévisionnel : charges et bénéfices attendus.",
      "Diagramme de Gantt et réseau PERT pour structurer les phases, anticiper les délais et coordonner l'équipe.",
    ],
    learnings: [
      "Identifier les dépendances entre tâches avec un réseau PERT avant de fixer un calendrier réaliste.",
      "Utiliser un diagramme de Gantt pour visualiser les durées, les chevauchements et les jalons du projet.",
      "Évaluer la viabilité financière d'un événement en distinguant les charges et les recettes prévisionnelles.",
      "Faire converger les contraintes de planning et de budget dans une proposition de projet cohérente.",
    ],
    stack: ["GanttProject", "PERT"],
    images: [{ src: "/projets/aura-planning.webp", alt: "Réseau PERT et diagramme de Gantt du festival Aura", caption: "Le réseau PERT rend visibles les dépendances entre tâches ; le Gantt positionne ces tâches dans le calendrier du festival.", w: 841, h: 566 }],
    links: [],
  },
];
