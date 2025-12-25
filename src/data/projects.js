export const projects = [
  {
    id: 'skolyx',
    title: 'Skolyx',
    category: 'SaaS • Éducation',
    description: 'Plateforme complète de gestion scolaire avec tableau de bord intuitif pour administrateurs, enseignants et étudiants.',
    year: '2024',
    role: 'Développeuse Full-Stack & Designer UI/UX',
    problem: 'Les écoles utilisent plusieurs systèmes déconnectés (Excel, registres papier), entraînant des erreurs de données et une perte de temps considérable.',
    solution: 'Une plateforme unifiée avec interface moderne qui réduit le temps administratif de 65% et améliore la collaboration.',
    process: [
      'Recherche utilisateur avec enseignants',
      'Wireframing et prototypage Figma',
      'Développement frontend avec React',
      'Backend avec Laravel et MySQL',
      'Tests utilisateurs et itérations'
    ],
    tools: ['Figma', 'React', 'Laravel', 'MySQL', 'Tailwind CSS'],
    tags: ['UX Research', 'UI Design', 'Full-Stack', 'SaaS'],
    githubUrl: 'https://github.com/farah20HII',
    liveUrl: 'https://gestion-ecole-v3tf.vercel.app',
    features: [
      'Tableau de bord personnalisé',
      'Gestion des étudiants et enseignants',
      'Planification automatique des cours',
      'Rapports et analytics',
      'Mobile responsive'
    ]
  },
  {
    id: 'medconnect',
    title: 'MedConnect',
    category: 'Santé • SaaS',
    description: 'Application web de prise de rendez-vous médicaux avec système de notifications et gestion de dossiers patients.',
    year: '2024',
    role: 'Frontend Developer & UI Designer',
    problem: 'Taux d\'absence élevé (30%), processus de réservation complexe, et gestion manuelle inefficace.',
    solution: 'Interface simplifiée réduisant le temps de réservation de 8 à 2.5 minutes, avec rappels automatiques.',
    process: [
      'Analyse concurrentielle',
      'User personas et user journeys',
      'Design system et prototypage',
      'Développement React',
      'Tests A/B et optimisation'
    ],
    tools: ['Figma', 'React', 'Laravel', 'MySQL', 'Bootstrap'],
    tags: ['UI Design', 'Healthcare', 'Booking System'],
    githubUrl: 'https://github.com/farah20HII',
    features: [
      'Recherche de médecins avec filtres',
      'Réservation en 3 étapes',
      'Tableau de bord médecin',
      'Portail patient',
      'Notifications SMS/Email'
    ]
  },
  {
    id: 'eshop',
    title: 'E-Shop',
    category: 'E-commerce • Retail',
    description: 'Site e-commerce moderne avec design responsive, panier dynamique et processus de paiement sécurisé.',
    year: '2023',
    role: 'Frontend Developer & UI Designer',
    problem: 'Site e-commerce existant avec taux d\'abandon élevé au panier et design non responsive.',
    solution: 'Redesign complet avec parcours utilisateur optimisé, augmentant la conversion de 40%.',
    process: [
      'Audit UX du site existant',
      'Redesign de l\'expérience panier',
      'Création d\'un design system',
      'Développement frontend',
      'Tests d\'utilisabilité'
    ],
    tools: ['Figma', 'HTML/CSS', 'JavaScript', 'Bootstrap', 'PHP'],
    tags: ['E-commerce', 'UI Design', 'Responsive'],
    githubUrl: 'https://github.com/farah20HII',
    features: [
      'Design responsive mobile-first',
      'Filtres de recherche avancés',
      'Panier persistant',
      'Processus de paiement simplifié',
      'Dashboard admin'
    ]
  }
];

export const skills = [
  {
    category: 'Design',
    items: [
      { name: 'UI/UX Design', level: 90 },
      { name: 'Wireframing & Prototyping', level: 85 },
      { name: 'Design Systems', level: 80 },
      { name: 'Figma', level: 95 },
      { name: 'User Research', level: 75 }
    ]
  },
  {
    category: 'Développement Frontend',
    items: [
      { name: 'React', level: 85 },
      { name: 'Vue.js', level: 80 },
      { name: 'JavaScript', level: 90 },
      { name: 'HTML/CSS', level: 95 },
      { name: 'Tailwind CSS', level: 90 }
    ]
  },
  {
    category: 'Développement Backend',
    items: [
      { name: 'PHP/Laravel', level: 85 },
      { name: 'Node.js', level: 75 },
      { name: 'MySQL', level: 80 },
      { name: 'REST APIs', level: 85 },
      { name: 'Git/GitHub', level: 90 }
    ]
  }
];