// Single source for all site text. Empty arrays / null fields render as a visible "À compléter" block.

export const profile = {
  name: "Iliès El Harouat",
  title: "Étudiant en deuxième année de BUT Informatique",
  heroText:
    "J'écris le code d'une application et je monte le serveur et le réseau qui la font tourner.",
  manifesto:
    "J'organise mon code pour qu'il soit facile à relire et à modifier : architecture MVC, responsabilités séparées, design patterns quand ils simplifient le programme. Côté navigateur, je ne charge que le nécessaire.",
  email: "elharouatilies@gmail.com",
  linkedin: "https://www.linkedin.com/in/ili%C3%A8s-el-harouat-1a11a83a0/",
  github: "https://github.com/elhrtilies",
  cv: "/cv-ilies-el-harouat.pdf",
  availability: "Disponible pour un stage de 8 à 12 semaines dès avril 2027",
  facts: [
    { icon: "pin", text: "Montpellier, Sète et alentours" },
    { icon: "language", text: "Anglais C1" },
    { icon: "car", text: "Permis B, véhiculé" },
  ] as const,
};

export const about = {
  bio: [
    "Je suis en deuxième année de BUT Informatique à Montpellier. Je développe en Java, en PHP et en C, et je travaille aussi sur ce qui fait tourner une application : serveurs Linux, conteneurs Docker et réseaux Cisco.",
    "Je suis persévérant : je ne lâche pas un problème avant de l'avoir compris. C'est aussi ce que demande la boxe, que je pratique et que j'encadre bénévolement au Reilles Boxing Club. Je suis également à l'aise avec les autres. Coacher, présenter le BUT à des lycéens et participer à un concours d'éloquence m'ont habitué à parler devant un groupe, et mes jobs d'été en restauration et en logistique à travailler vite et en équipe.",
    "Après le BUT, je veux continuer dans le développement web, du serveur jusqu'à l'interface, et créer un jour ma propre entreprise.",
  ],
  interests: [
    "Coach bénévole de boxe au Reilles Boxing Club.",
    "Présentation du BUT Informatique à des élèves du lycée Champollion : programme, parcours et débouchés, avec un message sur la mixité dans le domaine.",
    "Participation à un concours d'éloquence.",
    "Boxe, football, course à pied, pêche et voyages.",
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
    "Je veux concevoir des applications web performantes et éco-conçues, du serveur jusqu'au rendu dans le navigateur.",
  nextStep: "Je cherche un stage de 8 à 12 semaines dès avril 2027, à Montpellier, à Sète ou alentour.",
  afterBut: "Après le BUT, je souhaite évoluer dans le développement logiciel, en particulier dans la conception d’applications web full-stack. À plus long terme, j’aimerais créer ma propre entreprise." as string | null,
};

// One color per kind of work: color = text on paper, band = solid background, on = text on that background.
export const domains = {
  web: { label: "Web", color: "#0f4c81", band: "#0f4c81", on: "#f8f4ea" },
  logiciel: { label: "Logiciel", color: "#855300", band: "#e3a93c", on: "#14263a" },
  systemes: { label: "Systèmes et réseaux", color: "#a53d24", band: "#b0442a", on: "#f8f4ea" },
  donnees: { label: "Données", color: "#1c665c", band: "#b9dcd2", on: "#14263a" },
  gestion: { label: "Gestion de projet", color: "#5a6020", band: "#5a6020", on: "#f8f4ea" },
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
  mine?: string; // one sentence on my own part, shown on the home page for the featured projects
  role: string[]; // what I did myself, one task per line
  features: string[];
  learnings: (string | { title: string; text: string })[]; // title + text on the 4 featured projects
  stack: string[];
  tools?: { group: string; items: string[] }[]; // detailed stack, shown as its own section
  images: { src: string; alt: string; caption?: string; w?: number; h?: number }[]; // w/h default to 1920x1080
  cover?: string; // built by scripts/compose-decors.py
  links: { label: string; href: string }[];
};

export const projects: Project[] = [
  {
    slug: "maison-sillage",
    mine: "La gestion des parfums par l'administrateur, le compte client et les thèmes visuels.",
    cover: "/decors/sillage.webp",
    domain: "web",
    title: "Maison Sillage",
    summary: "Boutique de parfums en ligne, en PHP et architecture MVC.",
    problem: "Vendre en ligne les six parfums d'une parfumerie de niche, avec comptes clients, panier et gestion des produits par un administrateur.",
    architecture: "PHP en MVC : contrôleurs, modèles et vues séparés. Un repository isole l'accès SQL aux produits, et chaque parfum a son thème visuel.",
    flow: { steps: ["Contrôleur", "Repository", "SQL"], note: "Le repository renvoie des objets du modèle. Les vues sont séparées, avec un thème par parfum." },
    meta: "R3.01, équipe de 3 · 2026",
    context: [
      "Maison Sillage est une parfumerie de niche fictive. Pour la ressource R3.01, nous avons développé à trois sa boutique en ligne, en PHP, avec une base de données SQL.",
      "La difficulté d'une boutique, c'est que chacun n'y a pas les mêmes droits. Un visiteur consulte les parfums, un client gère son compte et ses commandes, un administrateur modifie le catalogue. Le site devait donc vérifier qui fait quoi à chaque étape.",
      "Nous nous sommes réparti le travail par fonctionnalité sur un dépôt GitLab commun. Je me suis occupé de la modification des parfums, de la gestion du compte, du rôle administrateur et des thèmes visuels. Les autres membres ont pris en charge le panier, les commandes, la connexion et l'inscription.",
    ],
    role: [
      "J'ai créé la classe Produit, qui représente un parfum dans le code.",
      "J'ai ajouté le rôle administrateur, puis la modification et la suppression des parfums.",
      "J'ai fait les pages où le client modifie ou supprime son compte.",
      "J'ai créé en CSS un thème par parfum : les couleurs, la police et la forme du flacon.",
      "J'ai rédigé le README du projet.",
    ],
    features: [
      "Architecture MVC avec modèles, vues et contrôleurs séparés.",
      "Base de données SQL pour les produits et les comptes.",
      "Panier (le « coffret ») et espace d'administration.",
      "Six parfums, chacun avec sa fiche et son thème visuel.",
      "Création de compte avec validation de l'e-mail, connexion, commandes et historique des achats.",
    ],
    learnings: [
      { title: "Réaliser un développement d'application", text: "J'ai créé la classe Produit, puis les actions qui permettent à l'administrateur de modifier ou de supprimer un parfum. Le contrôleur vérifie le formulaire, puis confie le parfum au repository, qui est le seul à s'occuper du SQL." },
      { title: "Sécuriser les accès", text: "Chaque action réservée à l'administrateur vérifie son rôle côté serveur, même quand le bouton n'apparaît pas à l'écran. Pour modifier son compte, un client doit redonner son ancien mot de passe. S'il change d'adresse e-mail, la nouvelle reste en attente jusqu'à sa validation." },
      { title: "Gérer des données", text: "Le site lit et modifie ses données avec des requêtes préparées. Elles séparent la requête des valeurs saisies par l'utilisateur, ce qui protège la base contre les injections SQL." },
      { title: "Collaborer au sein d'une équipe", text: "Mon rôle administrateur s'appuie sur la connexion, qui a été écrite par un autre membre de l'équipe. J'ai donc travaillé à partir de son code avant d'y ajouter le mien. J'ai aussi rédigé le README, qui explique comment installer le projet." },
    ],
    stack: ["PHP", "MVC", "SQL", "HTML", "CSS", "GitLab"],
    images: [
      { src: "/projets/sillage-collection.webp", alt: "Page catalogue de Maison Sillage avec les six parfums", caption: "Le catalogue des six parfums, chacun avec le thème visuel que je lui ai créé.", w: 1920, h: 1044 },
      { src: "/projets/sillage-fiche.webp", alt: "Fiche produit du parfum Brume d'Iris avec ses notes et le bouton Ajouter au coffret", caption: "La fiche d'un parfum, avec ses notes et l'ajout au panier (le « coffret »)." },
      { src: "/projets/sillage-code-parfum.webp", alt: "Code PHP de la méthode mettreAJour du contrôleur des parfums, sur GitLab", caption: "Mon code pour modifier un parfum : il vérifie d'abord que la personne est administrateur, puis que le parfum existe et que le formulaire est complet.", w: 1240, h: 482 },
      { src: "/projets/sillage-code-compte.webp", alt: "Code PHP de la méthode recupererUtilisateurAutorise, sur GitLab", caption: "La méthode que j'ai écrite pour protéger les comptes : seul le propriétaire du compte ou un administrateur peut continuer.", w: 1240, h: 455 },
    ],
    links: [],
  },
  {
    slug: "swell",
    mine: "L'intégration des spots de surf avec mon équipe et une aide au développement des fonctionnalités.",
    cover: "/decors/swell.webp",
    domain: "web",
    title: "SWELL",
    summary: "Un journal de sessions pour les surfeurs et un observatoire participatif de la qualité des eaux.",
    problem: "Donner aux surfeurs un journal de sessions et un observatoire participatif de la qualité des eaux, utilisable même sans réseau.",
    architecture: "Application React et TypeScript installable (PWA). Service worker et IndexedDB hors ligne, file d'envoi sans doublon vers une API Node.js et SQLite, sous Docker.",
    flow: { steps: ["PWA React", "Service worker · IndexedDB", "File d'envoi sans doublon", "API Node.js", "SQLite"], note: "Sous Docker." },
    meta: "Nuit de l'Info, en équipe · Déc. 2026",
    context: [
      "La Nuit de l'Info 2026 (3 et 4 décembre) donnait une nuit aux équipes pour livrer une application web complète.",
      "Le sujet national était proposé par Surfrider Foundation. Les analyses officielles de l'eau se font surtout pendant la saison de baignade, alors que les surfeurs sont à l'eau toute l'année et voient les pollutions. Il fallait leur donner un journal de sessions simple, et rassembler leurs observations dans un observatoire participatif.",
      "Nous avons aussi traité quatre défis partenaires : BGH (retrouver d'où vient un indicateur et détecter un doublon), Decathlon (fiches produit adaptées au niveau du lecteur), Getlink (application utilisable hors ligne) et GreenSkill (un skill pour Claude qui repère et corrige le code trop gourmand).",
    ],
    role: [
      "Avec mon équipe, j'ai intégré les différents spots de surf dans l'application.",
      "J'ai aidé au développement des fonctionnalités pendant la nuit.",
    ],
    features: [
      "Conditions marines en direct par spot (houle, vent, température de l'eau, marée) via l'API Open-Meteo, avec un badge quand les données sont anciennes ou indisponibles.",
      "Journal de sessions (création, modification, suppression) et signalement de pollutions.",
      "Observatoire : statistiques calculées, graphiques SVG faits main, filtres et export CSV.",
      "Fonctionnement hors ligne avec un service worker, IndexedDB et une file d'envoi qui évite les doublons à la resynchronisation.",
      "Comptes facultatifs : mot de passe haché (scrypt), double authentification TOTP, codes de secours, blocage après plusieurs essais ratés, rôle administrateur.",
      "Interface en français et en anglais, thème clair et sombre, navigation au clavier et respect de prefers-reduced-motion.",
    ],
    learnings: [
      { title: "Conduire un projet", text: "En une nuit, il fallait choisir ce qui entrait dans la version finale. Notre équipe a livré le sujet national et quatre défis, et en a laissé un cinquième de côté alors qu'il était commencé." },
      { title: "Réaliser un développement d'application", text: "Avec l'équipe, j'ai intégré les spots de surf. L'application en propose 37, avec une photo, une recherche et un filtre par région. Chaque fiche mélange des informations fixes et des conditions en direct (houle, vent, marée) qui viennent de l'API Open-Meteo." },
      { title: "Comprendre le fonctionnement hors ligne", text: "Sur une plage, le réseau est souvent mauvais. Les sessions sont donc enregistrées sur le téléphone, puis envoyées au serveur quand la connexion revient, sans créer de doublon. C'est une façon de concevoir une application que j'ai découverte avec ce projet." },
      { title: "Limiter les données personnelles", text: "Le compte est facultatif et le pseudonyme n'est jamais publié ni exporté. J'ai retenu qu'il faut se demander quelles données sont vraiment utiles avant de les collecter." },
    ],
    stack: ["TypeScript", "React 19", "React Router", "Tailwind CSS 4", "Vite", "PWA", "Node.js", "SQLite", "Docker", "node:test"],
    images: [
      { src: "/projets/swell-spots.webp", alt: "Page Explorer les spots de SWELL avec une fiche surf de la Côte des Basques", caption: "L'écran Explorer, avec la liste des spots et leurs informations nautiques." },
      { src: "/projets/swell-accueil.webp", alt: "Page d'accueil de SWELL avec les conditions en direct d'un spot", caption: "L'accueil, avec les conditions en direct d'un spot." },
    ],
    links: [{ label: "Voir le code sur GitLab", href: "https://gitlabinfo.iutmontp.univ-montp2.fr/berredaa/nuitinfo" }],
  },
  {
    slug: "plateforme-ctf",
    mine: "Des défis de réseau, de web et de stéganographie, un conteneur Docker et l'apparence du site.",
    cover: "/decors/ctf.webp",
    domain: "systemes",
    title: "Plateforme CTF",
    summary: "« Opération Dernier Souffle », une compétition de cybersécurité dont le scénario se déroule dans une station spatiale en détresse.",
    problem: "Héberger en ligne une compétition de cybersécurité scénarisée, avec les services que les joueurs doivent attaquer.",
    architecture: "CTFd sous Docker Compose, derrière Nginx en reverse proxy, avec MariaDB et Redis. Chaque défi web a son propre conteneur et son port.",
    flow: { steps: ["Joueur", "Nginx", "CTFd", "MariaDB · Redis"], note: "Connexion possible avec un compte Discord (OAuth2, via un plugin)." },
    meta: "SAÉ 3.01, équipe de 5 · 2026",
    context: [
      "Un CTF (Capture The Flag) est une compétition de cybersécurité : chaque défi cache un « flag », un code secret que les équipes doivent retrouver pour marquer des points.",
      "Pour cette SAÉ, notre équipe de cinq étudiants devait livrer une plateforme complète : le site, les défis et l'histoire qui les relie. L'action se passe en 2087, à bord de la station ARCHE. Son IA, ÉLIA, a été corrompue par une voix nommée NULL, et chaque flag retrouvé aide à remettre un module en marche.",
      "Nous sommes partis de CTFd, un logiciel libre conçu pour ce type de compétition, que nous avons adapté. L'équipe s'est partagé les défis, les plugins, l'interface et le serveur. Chaque évolution passait par une branche GitLab, relue avant d'être ajoutée au projet.",
    ],
    role: [
      "J'ai créé des défis de réseau, de web et de stéganographie, avec leurs énoncés et leurs indices.",
      "J'ai mis le défi web « La mémoire d'ÉLIA » dans un conteneur Docker, sur son propre port.",
      "J'ai refait l'apparence du site : l'accueil, le fond animé et un décor différent pour chaque module.",
      "J'ai participé à l'écriture de l'histoire et préparé les messages Discord des personnages.",
      "J'ai ajusté la difficulté et les points des défis.",
    ],
    features: [
      "Une plateforme CTFd en ligne sur un serveur Linux, déployée avec Docker Compose.",
      "Une quarantaine de défis en français et en anglais, répartis dans cinq modules qui s'ouvrent au fil de l'histoire : web, réseau, cryptographie, OSINT, rétro-ingénierie, programmation, droit.",
      "Des plugins intégrés à CTFd : connexion avec Discord, notifications, statistiques et administration en français.",
      "Un travail collaboratif sur GitLab : une branche par évolution, relue en merge request.",
    ],
    learnings: [
      { title: "Administrer des systèmes", text: "« La mémoire d'ÉLIA » tourne dans son propre conteneur Docker, sur un port à part. Le défi est donc isolé : s'il plante, la plateforme et les autres défis continuent de fonctionner. J'ai aussi compris le rôle de chaque service autour de CTFd : Nginx reçoit les visiteurs, MariaDB garde les données et Redis sert de cache." },
      { title: "Concevoir un défi de cybersécurité", text: "Pour créer un défi, je pars de la faille, puis j'imagine le chemin que suivra le joueur. J'écris ensuite l'énoncé, les indices et la solution. Il faut aussi trouver le bon niveau, c'est pourquoi j'ai ajusté la difficulté et les points." },
      { title: "Développer une interface", text: "J'ai refait l'apparence de CTFd : l'accueil, le fond animé et un décor par module. Un changement de thème peut casser un bouton ou un filtre ailleurs sur le site. J'ai donc appris à retester les éléments interactifs après chaque modification." },
      { title: "Collaborer au sein d'une équipe", text: "À cinq sur le même dépôt, chacun travaille sur sa branche et propose une merge request. J'ai aussi participé à l'histoire commune, pour que mes défis et ceux des autres racontent la même chose." },
    ],
    stack: ["Docker", "CTFd", "Linux", "Nginx", "Python", "JavaScript", "MariaDB", "Redis"],
    tools: [
      { group: "Déploiement", items: ["Docker", "Docker Compose", "Linux", "Nginx", "Bash"] },
      { group: "Plateforme", items: ["CTFd", "MariaDB", "Redis", "OAuth2 Discord"] },
      { group: "Défis", items: ["Python", "Flask", "SQL", "ctfcli"] },
      { group: "Interface et suivi", items: ["HTML", "CSS", "JavaScript", "GitLab", "Trello"] },
    ],
    images: [
      { src: "/projets/ctf-accueil.webp", alt: "Accueil du CTF Opération Dernier Souffle : la station ARCHE et la Terre vues à travers un hublot, avec un compte à rebours", caption: "L'accueil : le compte à rebours représente la réserve d'oxygène de la station." },
      { src: "/projets/ctf-challenges.webp", alt: "Page Défis filtrée sur le module Cœur d'ÉLIA, avec les défis web, leurs points et la progression par module", caption: "La page Défis : filtre par module, progression de l'équipe et décor propre à chaque salle.", w: 1896, h: 1066 },
      { src: "/projets/ctf-defi.webp", alt: "Fenêtre du défi Fréquence Fantôme avec son énoncé, son niveau et ses points", caption: "« Fréquence Fantôme », un défi réseau que j'ai créé. L'énoncé fait avancer l'histoire.", w: 1822, h: 1025 },
      { src: "/projets/ctf-modules.webp", alt: "État des cinq modules de la station, dernière transmission d'ÉLIA et briefing des joueurs", caption: "L'état des cinq modules et la transmission d'ÉLIA, qui explique les règles aux joueurs.", w: 1849, h: 1040 },
      { src: "/projets/ctf-conteneur.webp", alt: "Console web du défi La mémoire d'ÉLIA, servie par son propre conteneur Docker", caption: "« La mémoire d'ÉLIA », un défi web que j'ai créé : l'application tourne dans son propre conteneur, sur un port dédié.", w: 1280, h: 720 },
    ],
    links: [],
  },
  {
    slug: "dominion-seaside",
    mine: "Une partie des cartes, le déroulement d'un tour avec mon binôme, l'écran des scores et l'affichage des autres joueurs.",
    cover: "/decors/dominion.webp",
    domain: "logiciel",
    title: "Dominion Seaside",
    summary: "Jeu de cartes en Java : moteur de jeu et interface graphique.",
    problem: "Rendre jouable en Java un jeu de cartes aux règles nombreuses : Dominion, extension Seaside.",
    architecture: "Le moteur objet est séparé de l'interface. Les cartes sont polymorphes, playTurn et cleanUp gèrent les phases, et l'interface se met à jour en temps réel.",
    flow: { steps: ["Cartes polymorphes", "playTurn", "cleanUp", "Interface JavaFX"] },
    meta: "SAÉ, en binôme · 2026",
    context: [
      "Dominion est un jeu de cartes où chaque joueur construit son paquet au fil de la partie. Pour la SAÉ 2.01, nous devions en programmer une version jouable en Java, avec les cartes de l'extension Seaside.",
      "Le projet s'est déroulé en binôme et en deux phases. De mars à avril 2026, nous avons codé la mécanique du jeu. De mai à juin, nous avons réalisé l'interface graphique en JavaFX, à partir d'un moteur fourni par les enseignants.",
      "La difficulté vient des règles : presque chaque carte a son propre effet, et certaines cartes « Durée » agissent encore au tour suivant. La première phase était notée avec des tests automatiques que nous ne pouvions pas voir. Il fallait donc respecter les règles à la lettre.",
    ],
    role: [
      "J'ai codé une partie des cartes de l'extension, comme Outpost, Salvager et Sea Hag.",
      "J'ai écrit playCard, la méthode qui joue une carte à partir de son nom.",
      "Avec mon binôme, j'ai écrit playTurn et cleanUp, qui gèrent le déroulement d'un tour.",
      "Sur l'interface, j'ai fait l'écran des scores, l'affichage des autres joueurs et la barre des actions, des achats et du trésor.",
    ],
    features: [
      "Moteur de jeu : effets des cartes, déroulement des tours et transitions entre les phases.",
      "Interface graphique qui réagit en temps réel : sélection des cartes, interactions, mise à jour du plateau.",
      "Généricité et polymorphisme pour représenter les cartes.",
    ],
    learnings: [
      { title: "Réaliser un développement d'application", text: "Chaque carte est une classe qui définit son propre effet. Grâce au polymorphisme, le moteur peut jouer n'importe quelle carte de la même façon. J'ai codé une quinzaine de cartes sur ce principe." },
      { title: "Faire évoluer un code existant", text: "Certaines cartes changent les règles du jeu. Outpost donne un tour supplémentaire, et Pirate réagit quand un joueur reçoit une carte. Pour elles, j'ai dû modifier aussi les méthodes communes, comme playTurn et gainedTo, sans casser les autres cartes." },
      { title: "Tester son code", text: "Nous avons ajouté nos propres tests unitaires pour vérifier nos cartes, puisque ceux de la notation étaient cachés." },
      { title: "Concevoir une interface", text: "J'ai utilisé les bindings de JavaFX, qui relient l'affichage à l'état du jeu. Quand le nombre d'actions ou d'achats change, l'écran se met à jour tout seul." },
    ],
    stack: ["Java", "JavaFX", "POO"],
    images: [
      { src: "/projets/dominion-jeu.webp", alt: "Plateau du jeu Dominion Seaside : réserve de cartes et main du joueur", caption: "Le plateau de jeu en JavaFX, avec la réserve de cartes et la main du joueur.", w: 1109, h: 773 },
      { src: "/projets/dominion-code.webp", alt: "Extrait de la méthode playTurn du moteur de jeu", caption: "Un extrait de playTurn, la méthode qui déroule un tour.", w: 645, h: 800 },
    ],
    links: [],
  },
  // Projects after index 3 are listed under "Autres réalisations" on the home page.
  {
    slug: "reseau-local",
    domain: "systemes",
    title: "Réseau d'une salle de 25 postes et dual boot",
    summary: "Organiser le réseau d'une salle de 25 PC avec du matériel Cisco, puis installer un dual boot Linux / Windows.",
    meta: "SAÉ 1.03 et SAÉ réseau · 2025 - 2026",
    context: [
      "SAÉ 1.03 : installer et configurer un système d'exploitation et des outils de développement. D'abord Windows sur une machine virtuelle, puis un vrai dual boot Linux / Windows sur une machine physique.",
      "SAÉ d'installation réseau : organiser la plateforme réseau d'une salle constituée de 25 PC. Il fallait aussi choisir notre base de données, installer MariaDB et configurer chacun des postes.",
    ],
    role: [
      "J'ai conçu le réseau local de la salle.",
      "J'ai configuré les switchs et les routeurs Cisco, puis je les ai reliés entre eux.",
      "J'ai configuré les postes clients et leur connexion au réseau.",
    ],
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
      { src: "/projets/reseau-gns3.webp", alt: "Topologie du réseau sur GNS3 : switchs, routeur et deux VLAN", caption: "La topologie du réseau sur GNS3, préparée avant la configuration du matériel.", w: 1078, h: 586 },
      { src: "/projets/dualboot-grub.webp", alt: "Menu de démarrage pendant l'installation d'Ubuntu en dual boot", caption: "Le menu de démarrage GRUB, pendant l'installation du dual boot.", w: 953, h: 696 },
      { src: "/projets/dualboot-virtualbox.webp", alt: "VirtualBox avec les machines virtuelles du projet", caption: "Les machines virtuelles utilisées avant de passer sur la machine physique.", w: 962, h: 552 },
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
    role: [
      "J'ai codé les classes du joueur et de sa main de cartes.",
      "Nous avons écrit l'IA à deux. J'ai fait la partie simulation : il fallait environ un million de tirages pour qu'elle prenne de bonnes décisions.",
      "J'ai optimisé le code de la version « extended ».",
    ],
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
    images: [{ src: "/projets/blackjack-schema.svg", alt: "Schéma de synthèse du déroulement d'une décision de l'IA au Blackjack", caption: "Schéma explicatif des étapes d'une décision de l'IA, réalisé pour ce portfolio." }],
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
    role: [
      "J'ai écrit les requêtes SQL qui permettent de retrouver les informations sur les clients et les employés.",
    ],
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
      { src: "/projets/bdd-mcd.webp", alt: "Modèle entité-association du club de plongée : membres, plongées, formations, matériel", caption: "Le modèle entité-association du club, établi avant la création des tables.", w: 1143, h: 756 },
      { src: "/projets/bdd-sql.webp", alt: "Extrait de requêtes SQL pour la base de données du club de plongée", caption: "Un extrait des requêtes SQL." },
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
    role: [
      "J'ai conçu le modèle entité-association, avec héritage.",
      "J'ai créé la base et importé les fichiers CSV.",
      "J'ai écrit les vues SQL.",
    ],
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
    images: [{ src: "/projets/reussite-flux.svg", alt: "Schéma de synthèse du traitement des données de réussite étudiante", caption: "Schéma explicatif du traitement des données, des fichiers CSV aux statistiques, réalisé pour ce portfolio." }],
    links: [],
  },
  {
    slug: "escape-game",
    domain: "web",
    title: "L'infiltration de l'IUT",
    summary: "Concept d'escape game et site web de présentation, pour un client.",
    meta: "SAÉ 1.05 et 1.06, en groupe · 2025 - 2026",
    context: [
      "La SAÉ 1.05 consistait à imaginer un concept d'escape game, avec un thème et une clientèle cibles.",
      "Pour la SAÉ 1.06, nous avons créé le site internet du projet d'un autre groupe, qui jouait le rôle de client : un escape game d'horreur avec des animatroniques, pour un public assez jeune, dans le bâtiment K de l'IUT.",
    ],
    role: [
      "J'ai mené l'interview du client pour comprendre ce qu'il attendait et ce que les joueurs attendraient.",
    ],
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
    images: [{ src: "/projets/escape-game.webp", alt: "Site de l'escape game L'infiltration de l'IUT : fiche résumé et mission Sauvetage nocturne", caption: "La page d'accueil du site, avec le résumé du jeu et les informations pratiques.", w: 1850, h: 818 }],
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
    role: [
      "J'ai rédigé la page du site sur les impacts écologiques.",
      "J'ai participé aux recherches et au débat du groupe.",
    ],
    features: [
      "Bibliographie complète sur le sujet.",
      "Timeline des événements historiques liés à la controverse.",
      "Pages sur les impacts écologiques, et analyse PESTEL des solutions possibles.",
    ],
    learnings: [
      "Construire une argumentation à partir de sources et distinguer les faits documentés des opinions.",
      "Utiliser une grille PESTEL pour examiner les dimensions politiques, économiques, sociales, technologiques, environnementales et légales d'un sujet.",
      "Organiser une controverse en plusieurs supports complémentaires : bibliographie, chronologie, analyse des impacts et pages web.",
      "Confronter des points de vue différents et en faire la synthèse.",
    ],
    stack: ["HTML", "CSS"],
    images: [{ src: "/projets/controverse.webp", alt: "Page d'accueil du site sur la controverse : peut-on concilier progrès technologique et respect de l'environnement ?", caption: "La page d'accueil du site, avec la question étudiée et l'accès aux différentes parties.", w: 902, h: 913 }],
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
    role: [
      "J'ai veillé à garder la même identité visuelle sur le site, l'affiche et la page Instagram.",
    ],
    features: [
      "Deux personas pour définir la cible.",
      "Maquette du site internet.",
      "Maquette de la page Instagram et affiche du projet.",
    ],
    learnings: [
      "Définir les besoins des utilisateurs avec des personas avant de dessiner une interface.",
      "Maintenir une identité visuelle cohérente entre plusieurs supports : site web, affiche et réseau social.",
      "Répartir les tâches entre plusieurs livrables.",
      "Adapter la présentation d'un projet solidaire aux étudiants.",
    ],
    stack: ["Maquettage", "Personas"],
    images: [
      { src: "/projets/solidariut-site.webp", alt: "Maquette du site Solidar'IUT : page d'accueil et page de présentation de l'épicerie", caption: "La maquette du site, avec l'accueil et la présentation de l'épicerie.", w: 451, h: 623 },
      { src: "/projets/solidariut-affiche.webp", alt: "Affiche du projet et maquette de la page Instagram Solidar'IUT", caption: "L'affiche du projet et la maquette de la page Instagram.", w: 715, h: 487 },
    ],
    links: [],
  },
  {
    slug: "festival-aura",
    domain: "gestion",
    title: "Festival Aura",
    summary: "Organisation d'un festival fictif de réalité virtuelle sur trois jours.",
    meta: "SAÉ 2.05 · 2026",
    context: [
      "Nous devions concevoir le festival « Aura », un événement fictif de trois jours dédié à la réalité virtuelle, et prouver qu'il était viable sur le plan du budget et du planning.",
    ],
    role: [
      "J'ai fait le compte de résultat et le bilan prévisionnel.",
      "J'ai réalisé le diagramme de Gantt et le réseau PERT.",
    ],
    features: [
      "Compte de résultat et bilan prévisionnel : charges et bénéfices attendus.",
      "Diagramme de Gantt et réseau PERT pour structurer les phases, anticiper les délais et coordonner l'équipe.",
    ],
    learnings: [
      "Identifier les dépendances entre tâches avec un réseau PERT avant de fixer un calendrier réaliste.",
      "Utiliser un diagramme de Gantt pour visualiser les durées, les chevauchements et les jalons du projet.",
      "Évaluer la viabilité financière d'un événement en distinguant les charges et les recettes prévisionnelles.",
      "Tenir compte à la fois du planning et du budget.",
    ],
    stack: ["GanttProject", "PERT"],
    images: [{ src: "/projets/aura-planning.webp", alt: "Réseau PERT et diagramme de Gantt du festival Aura", caption: "Le réseau PERT, qui montre les dépendances entre les tâches, et le diagramme de Gantt du festival.", w: 841, h: 566 }],
    links: [],
  },
];
