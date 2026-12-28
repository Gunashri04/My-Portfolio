/**
 * Core personal profile, bio, education, and certification data.
 * Keeping content in dedicated data modules makes updates simple without touching UI code.
 */

export const PERSONAL_INFO = {
  initials: 'GV',
  name: 'Gunashri V I',
  role: 'Software Developer',
  location: 'Chennai, Tamil Nadu, India',
  email: 'gunashri4406@gmail.com',
  linkedin: 'https://www.linkedin.com/in/gunashrivenkat04',
  github: 'https://github.com/Gunashri04',
  profileImage: '/assets/gunashri-profile.jpg?v=2',
  resumePdf: '/assets/Gunashri_V_I_Resume.pdf',
  heroIntro:
    'B.Tech Information Technology student building full-stack web applications, REST APIs, and practical AI/ML solutions.',
  bio: 'Information Technology student pursuing a B.Tech at Jeppiaar Engineering College, with hands-on experience in software development and full-stack application development through internships and practical projects. Skilled in Python, JavaScript, React.js, Node.js, Flask, FastAPI, REST APIs and database technologies including MySQL, MongoDB and SQLite. Experienced in developing web applications, implementing backend functionality, integrating APIs, managing databases and building user-focused solutions. Also has exposure to data analytics, machine learning and AI technologies. A quick learner with strong problem-solving, analytical thinking, adaptability and teamwork skills, seeking entry-level Software Developer opportunities to contribute to real-world projects and grow professionally.',
};

/**
 * Builds a Gmail web compose URL pre-addressed to Gunashri's email,
 * ensuring clicking mail icons opens Gmail directly in the browser.
 */
export function getGmailComposeUrl(subject = '', body = '') {
  const params = new URLSearchParams({
    view: 'cm',
    fs: '1',
    to: PERSONAL_INFO.email,
  });

  if (subject) params.set('su', subject);
  if (body) params.set('body', body);

  return `https://mail.google.com/mail/?${params.toString()}`;
}

export const EDUCATION = [
  {
    id: 'btech-it',
    qualification: 'B.Tech – Information Technology',
    institution: 'Jeppiaar Engineering College, Chennai',
    duration: '2023–2027',
    result: 'CGPA: 8.5/10',
  },
  {
    id: 'class-xii',
    qualification: 'Class XII',
    institution: 'Sacred Heart Matriculation Higher Secondary School, Chennai',
    duration: '2022–2023',
    result: '85%',
  },
  {
    id: 'class-x',
    qualification: 'Class X',
    institution: 'Sacred Heart Matriculation Higher Secondary School',
    duration: '2020–2021',
    result: 'Pass',
  },
];

export const CERTIFICATIONS_AND_COURSES = [
  {
    id: 'ibm-foundations-ai',
    title: 'Foundations of AI',
    organization: 'IBM',
  },
  {
    id: 'ibm-professional-skills',
    title: 'Professional Skills',
    organization: 'IBM',
  },
  {
    id: 'infosys-basics-python',
    title: 'Basics of Python',
    organization: 'Infosys Springboard',
  },
  {
    id: 'infosys-python-foundation',
    title: 'Python Foundation Course',
    organization: 'Infosys Springboard',
  },
  {
    id: 'aws-machine-learning',
    title: 'Machine Learning Course',
    organization: 'AWS',
  },
  {
    id: 'guvi-generative-ai',
    title: 'Generative AI Webinar',
    organization: 'HCL GUVI',
  },
  {
    id: 'wadhwani-self-presentation',
    title: 'Self Presentation Course',
    organization: 'Wadhwani',
  },
  {
    id: 'canva-workshop',
    title: 'Canva Workshop',
    organization: 'Canva',
  },
  {
    id: 'codebind-ai-workshop',
    title: 'AI Workshop',
    organization: 'CodeBind Technologies',
  },
];

export const ACHIEVEMENTS_AND_PARTICIPATION = [
  {
    id: 'sih-participant',
    title: 'Smart India Hackathon',
    detail: 'Participant (2024–2026)',
  },
  {
    id: 'ideathon-25',
    title: "Ideathon'25",
    detail: 'Participant',
  },
  {
    id: 'project-expo-26',
    title: "Project Expo'26",
    detail: 'Participant',
  },
  {
    id: 'pes-nexus',
    title: 'PES NEXUS',
    detail: 'Participant',
  },
];
