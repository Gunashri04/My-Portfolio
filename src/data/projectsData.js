/**
 * All 9 documented projects displayed exclusively on the Projects page.
 * Each project links directly to its GitHub repository (no screenshots or live demos).
 */

export const PROJECT_FILTERS = [
  'All',
  'Full-Stack Web',
  'AI & ML',
  'Spatial & Mobile',
];

export const PROJECTS = [
  {
    id: 'farmii',
    title: 'FARMII – Farmer Support Platform',
    categories: ['Full-Stack Web', 'AI & ML'],
    description:
      'Full-stack agricultural support platform connecting farmers with agricultural services and digital tools via dedicated farmer and agricultural hub interfaces.',
    techStack: [
      'React.js',
      'Vite',
      'JavaScript',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Mongoose',
      'JWT',
      'Scikit-learn',
    ],
    highlights:
      'Farmer/hub portals, authentication, role-based access, frontend/backend integration, AI/ML feature integration.',
    githubUrl: 'https://github.com/Gunashri04/FARMII',
  },
  {
    id: 'project-management-system',
    title: 'Project Management System',
    categories: ['Full-Stack Web'],
    description:
      'Web application for organizing team activities, assigning tasks, monitoring project progress, and managing issues.',
    techStack: [
      'React.js',
      'Vite',
      'JavaScript',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Mongoose',
      'JWT',
      'Socket.IO',
      'Recharts',
    ],
    highlights:
      'Login, task creation/assignment, progress tracking, dashboards, team management, issue tracking, bug reporting.',
    githubUrl: 'https://github.com/Gunashri04/Project-Management-System',
  },
  {
    id: 'civicpulse-ai',
    title: 'CivicPulse-AI – Citizen Grievance Management Platform',
    categories: ['Full-Stack Web', 'AI & ML'],
    description:
      'Full-stack civic platform enabling citizens to submit public grievances, track complaints, and connect with government departments.',
    techStack: [
      'Next.js',
      'React.js',
      'TypeScript',
      'PostgreSQL',
      'JWT',
      'JOSE',
      'bcryptjs',
      'Leaflet',
    ],
    highlights:
      'Citizen/officer/admin modules, automated classification, priority assessment, duplicate detection, GIS location mapping, dashboards.',
    githubUrl: 'https://github.com/Gunashri04/CivicPulse-AI',
  },
  {
    id: 'kanyakumari-tourism-portal',
    title: 'Kanyakumari Tourism Portal',
    categories: ['Full-Stack Web'],
    description:
      'Bilingual (English and Tamil) tourism and livelihood platform promoting Kanyakumari District by connecting tourists with destinations, accommodations, local guides, eco-tourism experiences, and traditional handicrafts.',
    techStack: [
      'React.js 19',
      'JavaScript',
      'Vite',
      'Tailwind CSS',
      'Lucide React',
      'Node.js',
    ],
    highlights:
      'Bilingual interface, destination explorer, accommodation listings, local guide services, handicrafts marketplace, itinerary planner, booking, vendor/admin dashboards.',
    githubUrl: 'https://github.com/Gunashri04/Kanyakumari-Tourism-Portal',
  },
  {
    id: 'anomalix',
    title: 'Anomalix – Credit Card Fraud Detection Platform',
    categories: ['AI & ML', 'Full-Stack Web'],
    description:
      'ML-based platform analysing credit card transactions to classify potentially fraudulent vs. legitimate transactions.',
    techStack: [
      'Python',
      'FastAPI',
      'Scikit-learn',
      'CatBoost',
      'XGBoost',
      'LightGBM',
      'Pandas',
      'NumPy',
      'SQLite',
      'JavaScript',
    ],
    highlights:
      'Fraud prediction, multiple ML models, preprocessing, model evaluation, prediction dashboard, authentication, statistics.',
    githubUrl: 'https://github.com/Gunashri04/Anomalix-Credit-Card-Fraud-Detection',
  },
  {
    id: 'spatial-os',
    title: 'Spatial OS – Spatial Computing and Extended Reality Platform',
    categories: ['Spatial & Mobile'],
    description:
      'Android-based spatial computing platform bringing interactive 3D experiences into real-world environments using AR, 3D rendering, and computer vision.',
    techStack: [
      'Kotlin',
      'Android',
      'Google ARCore',
      'Google Filament',
      'SceneView',
      'MediaPipe',
      'Kotlin Coroutines',
      'Gradle Kotlin DSL',
    ],
    highlights:
      'AR environment tracking, 3D model rendering, hand tracking, gesture interactions, modular scene management.',
    githubUrl: 'https://github.com/Gunashri04/Spatial-OS',
  },
  {
    id: 'legal-ai',
    title: 'Legal AI Simplifier',
    categories: ['AI & ML', 'Full-Stack Web'],
    description:
      'AI-powered legal assistance platform simplifying complex legal information and documents through natural language interaction.',
    techStack: [
      'React.js',
      'Python',
      'FastAPI',
      'OpenAI',
      'LangChain',
      'PostgreSQL',
      'Qdrant',
    ],
    highlights:
      'Eight legal comprehension tools, document understanding, retrieval-based responses.',
    githubUrl: 'https://github.com/Gunashri04/Legal-AI',
  },
  {
    id: 'career-ai',
    title: 'Career AI – Career Development Ecosystem',
    categories: ['AI & ML', 'Full-Stack Web'],
    description:
      'Career guidance platform providing recommendations based on skills, interests, and academic backgrounds.',
    techStack: [
      'Python',
      'Flask',
      'Scikit-learn',
      'Random Forest',
      'HTML',
      'CSS',
      'JavaScript',
      'SQLite',
    ],
    highlights:
      'Career recommendations, skill/interest matching, assessments, career guidance resources.',
    githubUrl: 'https://github.com/Gunashri04/Career-AI',
  },
  {
    id: 'faq-chatbot',
    title: 'Retrieval-Based FAQ Chatbot',
    categories: ['AI & ML'],
    description:
      'Python-based chatbot answering school-related FAQs by matching queries against a predefined knowledge base.',
    techStack: [
      'Python',
      'NumPy',
      'Scikit-learn',
      'TF-IDF',
      'cosine similarity',
      'NLP',
    ],
    highlights:
      '26 predefined FAQs, text vectorization, similarity-based matching, fallback responses.',
    githubUrl: 'https://github.com/Gunashri04/Retrieval-Based-FAQ-Chatbot',
  },
];
