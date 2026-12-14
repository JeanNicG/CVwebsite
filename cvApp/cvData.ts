import type { ImageSourcePropType } from 'react-native';

export type EntryData = {
  title: string;
  subtitle?: string;
  description?: string;
  bullets?: string[];
  date: string;
  logo?: ImageSourcePropType;
  picture?: ImageSourcePropType;
  video?: number;
  certificate?: ImageSourcePropType; // opened in a new tab via a "Voir le certificat" link
};

export type SectionData = {
  title: string;
  intro?: string;
  entries?: EntryData[];
  text?: [label: string, value: string][];
  plain?: string;
};

// All the CV content lives here. Edit this file to change the text.
// Images are loaded with require() so Metro bundles them.

const img = {
  uds: require('./assets/images/udsLogo.png'),
  montmorency: require('./assets/images/CollegeMontmorencyLogo.png'),
  udemy: require('./assets/images/udemyLogo.png'),
  udemyCertificate: require('./assets/images/udemyCertificate.jpg'),
  cgi: require('./assets/images/cgi.png'),
  djob: require('./assets/images/djob_logo.png'),
  novaBus: require('./assets/images/NovaBuslogo.png'),
  woltersKluwer: require('./assets/images/woltersKluwerLogo.png'),
  aquawave: require('./assets/images/aquawave.png'),
  meteo: require('./assets/images/meteoLog.png'),
};

const video = {
  videoGame: require('./assets/images/videoGame.mp4'),
  robot: require('./assets/images/robot.mp4'),
};

export const name = 'Jean-Nicolas Gosselin';
export const tagline = 'Génie informatique · Université de Sherbrooke';
export const email = 'gosj2008@usherbrooke.ca';
export const linkedin = 'https://www.linkedin.com/in/jean-nicolas-gosselin-a52405301';

export const sections: SectionData[] = [
  {
    title: 'Éducation et Formation',
    entries: [
      {
        title: 'Baccalauréat en génie informatique (programme coopératif)',
        subtitle: 'Université de Sherbrooke',
        date: '2023-2027',
        logo: img.uds,
      },
      {
        title: "Diplôme d'études collégiales en sciences de la nature",
        subtitle: 'Collège Montmorency',
        date: '2021-2023',
        logo: img.montmorency,
      },
      {
        title: 'Ultimate AWS Certified Developer Associate 2025 DVA-C02 | 32 hours',
        subtitle: 'Udemy',
        date: '2025',
        logo: img.udemy,
        certificate: img.udemyCertificate,
      },
    ],
  },
  {
    title: 'Compétences',
    text: [
      ['Langages de programmation', 'C++, C, Rust, Python, Java, SQL, JavaScript, TypeScript, Dart'],
      ['Frameworks', 'Angular, React Native (Expo), Flutter, Spring Boot, Qt, Axum'],
      ['Embarqué', 'STM32 (HAL), ESP32 (HAL), FreeRTOS'],
      ['Bureautique', 'Word, Excel, PowerPoint, Teams, Jira, LaTeX'],
      ['Langues', 'Français, Anglais'],
      ['Autres', 'AutoCAD, SolidWorks, Altium, Git, Docker, AWS, ADO, Power Apps, Méthodologie Agile '],
    ],
  },
  {
    title: 'Expérience Professionnelle',
    entries: [
      {
        title: 'Développeur Full Stack',
        subtitle: 'CGI',
        description:
          "Développeur Full-Stack (Angular/Node.js) notamment pour la conception d'applications web et l'innovation des processus de contrôle qualité et de l'optimisation des performances.",
        bullets: [
          'Conception et développement de fonctionnalités web de bout en bout en utilisant la stack MEAN.',
          'Création, exécution et maintenance de suites de tests automatisés avec Playwright pour assurer la stabilité et la performance des livrables.',
          "Architecture et intégration complète d'un nouveau système de QA agentique couplé à Playwright, optimisant la couverture de tests et l'automatisation des validations.",
        ],
        date: '01/2026-04/2026',
        logo: img.cgi,
      },
      {
        title: 'Développeur Full Stack',
        subtitle: 'Djob',
        description:
          "Développeur Full-Stack (React/Flutter/Node.js) au sein d'une startup en croissance, responsable de l'évolution technique et du déploiement de nouvelles fonctionnalités pour une plateforme de recrutement.",
        bullets: [
          "Architecture complète de la structure applicative de l'interface frontend jusqu'à la modélisation de la base de données.",
          "Migration intégrale de l'infrastructure et des services vers de nouveaux serveurs.",
          "Déploiement d'application mobile sur Android et iOS.",
        ],
        date: '01/2026-04/2026',
        logo: img.djob,
      },
      {
        title: 'Stagiaire des Systèmes Embarqués de Contrôle',
        subtitle: 'Nova Bus',
        description: "Développement embarqué pour système de télémétrie du réseau CAN d'autobus.",
        bullets: [
          'Validations des algorithmes et fonctions sur véhicule ou banc de tests.',
          "Développement d'applications et outils d'appoint pour automatiser les activités de développement et de validation.",
          "Développement d'outils d'extraction et traitement de données avec AWS et PowerBI.",
        ],
        date: '05/2025-08/2025',
        logo: img.novaBus,
      },
      {
        title: 'Développeur DevOps',
        subtitle: 'Wolters Kluwer',
        description:
          'Automatisation et optimisation de la livraison continue de logiciels tout en maintenant la stabilité du système déjà présent.',
        bullets: [
          "Maintien et gestion des serveurs d'applications dans un environnement de production.",
          "Création et optimisation de pipelines d'intégration continue/déploiement continu avec Jenkins et Azure DevOps en YAML.",
          "Développement de scripts d'automatisation pour améliorer l'efficacité des processus.",
        ],
        date: '09/2024-12/2024',
        logo: img.woltersKluwer,
      },
    ],
  },
  {
    title: 'Projets Académiques',
    entries: [
      {
        title: 'Projet de communication acoustique sous-marine',
        description:
          "Développement d'un prototype de communication acoustique sous-marine en partenariat avec Aquawave pour leur système destiné à limiter le contact des équipements de pêche commerciale avec le fond marin.",
        bullets: [
          'Réalisation complète du protocole de communication et de ses bancs de tests.',
          "Développement embarqué de la détection et correction d'erreurs.",
          'Gestion de projet et planification budgétaire pour un projet de conception majeur en ingénierie.',
        ],
        date: 'Été 2026 - Hiver 2027',
        logo: img.aquawave,
      },
      {
        title: "Projet conception d'une unité de traitement d'image",
        description:
          "Conception d'une unité de traitement d'image pour une console de jeu vidéo en VHDL sur FPGA.",
        bullets: [
          "Planification, suivi et coordination d'équipe avec méthodologie structurée.",
          'Produit grand marché simulé, définition des besoins et spécifications.',
          'Conception de système ordiné sur FPGA avec intégration hardware, firmware et interface utilisateur.',
        ],
        date: 'Hiver 2025',
      },
      {
        title: 'Projet site web météo',
        description:
          "Réalisation d'un site capable de comparer et visualiser des données météorologiques de stations amateurs et d'Environnement Canada",
        bullets: [
          'Développement en Java, HTML, JavaScript et CSS',
          "Réalisation d'une base de données en PostgreSQL",
          'Conteneurisation avec Docker',
        ],
        date: 'Été 2024',
        picture: img.meteo,
      },
      {
        title: 'Projet de jeu vidéo',
        description: "Conception d'un jeu vidéo et d'une manette",
        bullets: [
          'Conception de PCB avec Altium',
          'Développement en C++',
          "Développement d'une interface utilisateur avec Qt Creator",
        ],
        date: 'Hiver 2024',
        video: video.videoGame,
      },
      {
        title: 'Projet de robot arroseur de plantes',
        description:
          "Conception d'un robot capable de se déplacer d'une plante à une autre pour les arroser selon l'humidité détectée.",
        bullets: [
          "Programmation d'un microcontrôleur en C++",
          'Assemblage de composantes électroniques',
          'Gestion de projet',
        ],
        date: 'Automne 2023',
        video: video.robot,
      },
    ],
  },
  {
    title: 'Distinctions',
    intro: 'Projets Expo-Science Hydro-Québec :',
    entries: [
      {
        title: 'Le pouvoir des algorithmes, Prix Manufacturier innovant du CRIQ',
        bullets: [
          "Utilisation de Python et d'implémentations en C# pour l'échange de visage sur une vidéo.",
          "Familiarisation avec l'utilisation de modèles d'intelligence artificielle en reconnaissance d'émotions et d'images pour un projet de vulgarisation.",
        ],
        date: '2019',
      },
      {
        title: 'Le moteur ionique',
        bullets: [
          "Conception d'un moteur ionique simplifié pour évaluer les paramètres influençant sa performance",
        ],
        date: '2018',
      },
      {
        title: 'Bactéries extraterrestres, Premier prix Hydro-Québec',
        bullets: [
          "Ensemencement de cultures de bactéries aérobiques et anaérobiques sur des boîtes de Pétri et évaluation de leur croissance dans plusieurs conditions pour un projet d'expérimentation",
        ],
        date: '2017',
      },
    ],
  },
  {
    title: 'Loisirs et Intérêts',
    plain:
      'Natation - Gym - Ski - Escalade - Vélo - Course - Volleyball - Badminton - Cuisine',
  },
];
