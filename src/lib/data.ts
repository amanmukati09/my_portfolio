export const PERSON = {
  name: 'Aman Gupta',
  role: 'AI/ML Engineer',
  tagline: 'Kaggle Expert · AWS ML Certified · Builder of Things That Don\'t Exist Yet',
  bio: `CS grad from IIIT Pune (2024). Currently at TCS while aggressively pursuing AI/ML 
engineering roles. I compete on Kaggle every weekend because the only way to learn 
is to do it under pressure. AWS ML Specialty certified. Java/Spring Boot grounded. 
Obsessed with building AI that actually helps people — not just demos.`,
  vision: 'Healthcare AI Startup by 2035',
  location: 'India',
  email: 'amanmukati2002@gmail.com', // update this
  github: 'https://github.com/amanmukati09',   // update
  linkedin: 'https://linkedin.com/in/amanmukati', // update
  kaggle: 'https://kaggle.com/amanmukati',   // update
}

export const STATS = [
  { label: 'KAGGLE STATUS', value: 'Expert ★', color: '#ff9900' },
  { label: 'CERTIFICATION', value: 'AWS ML Associate', color: '#00ffcc' },
  { label: 'TARGET ROLE', value: 'AI/ML Engineer', color: '#00ffcc' },
  { label: 'CTC TARGET', value: 'Discussion Based', color: '#a0fff0' },
  { label: '2035 MISSION', value: 'Healthcare AI', color: '#ff69b4' },
  { label: 'NOTICE PERIOD', value: '3 Months', color: '#ff9900' },
]

export const PROJECTS = [
  {
    id: 'bt-workflow',
    icon: '⚡',
    tag: 'WORKFLOW ENGINE',
    title: 'BT Workflow Engine',
    desc: 'Scalable backend workflow orchestration engine built with Java/Spring Boot. Handles complex business logic pipelines with fault tolerance and async processing.',
    stack: ['Java', 'Spring Boot', 'Microservices', 'REST APIs', 'PostgreSQL'],
    status: 'RUNNING',
    statusColor: '#00ffcc',
    link: null,
  },
  {
    id: 'deeprl',
    icon: '🧠',
    tag: 'DEEP REINFORCEMENT LEARNING',
    title: 'DeepRL Engine',
    desc: 'Building a full DeepRL research pipeline. Custom Gymnasium environments, PPO/DQN implementations, and experiment tracking.',
    stack: ['Python', 'PyTorch', 'Gymnasium', 'RL', 'Weights & Biases'],
    status: 'In Progress',
    statusColor: '#ff9900',
    link: null,
  },
  {
    id: 'ai-backend',
    icon: '🤖',
    tag: 'AI + BACKEND FUSION',
    title: 'AI × Backend Project',
    desc: 'Combining ML model serving with production-grade backend architecture. FastAPI + Spring Boot bridge connecting data science prototypes to real systems.',
    stack: ['FastAPI', 'Spring Boot', 'ML Inference', 'Docker', 'Redis'],
    status: 'ACTIVE',
    statusColor: '#00ffcc',
    link: null,
  },
  {
    id: 'healthcare-ai',
    icon: '🏥',
    tag: 'VISION 2035',
    title: 'Healthcare AI Startup',
    desc: 'The long game. Building toward a healthcare AI company that uses intelligent systems to make diagnosis, triage, and care more equitable globally.',
    stack: ['Vision', 'Research', 'AI/ML', 'Healthcare', 'Impact'],
    status: 'SCHEDULED',
    statusColor: '#ff69b4',
    link: null,
  },
]

export const SKILLS = [
  { category: 'ML / AI', items: ['Machine Learning', 'Deep Learning', 'Reinforcement Learning', 'NLP', 'Computer Vision', 'PyTorch', 'Scikit-learn', 'Pandas'] },
  { category: 'BACKEND', items: ['Java', 'Spring Boot', 'FastAPI', 'Python', 'REST APIs', 'Microservices', 'PostgreSQL', 'Redis'] },
  { category: 'CLOUD / INFRA', items: ['AWS (ML Associate)', 'Docker', 'CI/CD', 'Linux', 'Git'] },
  { category: 'COMPETITIONS', items: ['Kaggle Expert', 'Feature Engineering', 'Ensemble Methods', 'EDA', 'Model Tuning'] },
]

export const EXPERIENCE = [
  {
    company: 'Tata Consultancy Services',
    role: 'Associate System Engineer',
    period: '2024 — Present',
    desc: 'Large-scale enterprise operations at one of India\'s largest IT firms. Exposure to enterprise process architecture, cross-functional coordination, and large-team dynamics.',
    highlight: 'Parallel: Building personal AI/ML projects and competing on Kaggle.',
  },
  {
    company: 'IIIT Pune',
    role: 'B.Tech — Computer Science',
    period: '2020 — 2024',
    desc: 'Core CS fundamentals, algorithms, data structures, and engineering principles.',
    highlight: 'AWS ML Specialty certified during final year.',
  },
]

export const BOOT_LINES = [
  { text: 'AMAN.SYS v2025.1 — NEURAL CORE INITIALIZING', color: 'white' },
  { text: 'Loading cognitive modules .................. [OK]', color: 'neural' },
  { text: 'Mounting ML subsystems ..................... [OK]', color: 'neural' },
  { text: 'Kaggle Expert kernel detected .............. [VERIFIED]', color: 'neural' },
  { text: 'AWS ML Certification module ................ [ACTIVE]', color: 'neural' },
  { text: 'Java / Spring Boot runtime ................. [STANDBY]', color: 'dim' },
  { text: 'Healthcare AI vision (ETA: 2035) ........... [SCHEDULED]', color: 'pink' },
  { text: 'DeepRL engine .............................. [REBUILDING]', color: 'warn' },
  { text: 'BT Workflow engine ......................... [RUNNING]', color: 'neural' },
  { text: 'Neural interface connecting ................ [DONE]', color: 'neural' },
  { text: '', color: 'dim' },
  { text: '█ ALL SYSTEMS ONLINE. PRESS ANY KEY OR WAIT.', color: 'white' },
]
