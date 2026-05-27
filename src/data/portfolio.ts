export const PERSONAL = {
  name: 'Aman Gupta',
  title: 'AI/ML Engineer',
  tagline: 'Kaggle Expert. AWS ML Certified. Building Healthcare AI by 2035.',
  college: 'IIIT Pune — CS 2024',
  current: 'TCS (transitioning to AI/ML roles)',
  location: 'India',
  email: 'amanmukati2002@gmail.com',
  github: 'https://github.com/amanmukati09',
  linkedin: 'https://linkedin.com/in/yourlinkedin',
  kaggle: 'https://kaggle.com/amanmukati',
  notice: '3-month notice period',
  target: 'AI/ML Engineering roles',
}

export const PROJECTS = [
  {
    id: 'bt-workflow',
    icon: '⚡',
    tag: 'BACKEND SYSTEMS',
    title: 'BT Workflow Engine',
    desc: 'Scalable backend workflow orchestration engine. Handles complex business logic pipelines with fault tolerance, async task queues, and distributed state management.',
    stack: ['Java', 'Spring Boot', 'REST APIs', 'Microservices'],
    status: 'RUNNING',
    statusColor: '#00ffcc',
    link: '#',
  },
  {
    id: 'deeprl',
    icon: '🧠',
    tag: 'DEEP REINFORCEMENT LEARNING',
    title: 'DeepRL Rebuild',
    desc: 'Rebuilding a full RL research pipeline from scratch after catastrophic data loss. Custom Gymnasium environments, PPO/DQN implementations, live reward visualization.',
    stack: ['Python', 'PyTorch', 'Gymnasium', 'W&B'],
    status: 'REBUILDING',
    statusColor: '#ff9900',
    link: '#',
  },
  {
    id: 'ai-backend',
    icon: '🔗',
    tag: 'AI + BACKEND FUSION',
    title: 'AI × Spring Fusion',
    desc: 'Bridging the gap between data science prototypes and production systems. ML model serving embedded inside Spring Boot microservices with live inference APIs.',
    stack: ['FastAPI', 'Spring Boot', 'Docker', 'ML Inference'],
    status: 'IN PROGRESS',
    statusColor: '#00ffcc',
    link: '#',
  },
  {
    id: 'healthcare',
    icon: '🏥',
    tag: 'VISION 2035',
    title: 'Healthcare AI Startup',
    desc: 'The long game. Intelligent diagnostic systems, triage automation, and equitable care delivery using ML. Not a dream — a scheduled execution.',
    stack: ['Vision', 'Research', 'ML', 'Impact'],
    status: 'SCHEDULED',
    statusColor: '#ff6ec7',
    link: '#',
  },
]

export const SKILLS = [
  { category: 'ML / AI', items: ['Machine Learning', 'Deep Learning', 'PyTorch', 'Scikit-learn', 'NLP', 'Computer Vision', 'Reinforcement Learning', 'Data Pipelines'] },
  { category: 'BACKEND', items: ['Java', 'Spring Boot', 'REST API Design', 'Microservices', 'SQL', 'Docker', 'FastAPI', 'Python'] },
  { category: 'CERTIFIED', items: ['AWS ML Associate', 'Kaggle Expert', 'IIIT Pune CS 2024'] },
]

export const STATS = [
  { label: 'KAGGLE STATUS', value: 'Expert ★', color: '#ff9900' },
  { label: 'CERTIFICATION', value: 'AWS ML Associate', color: '#00ffcc' },
  { label: 'CURRENT ROLE', value: 'TCS (non-tech)', color: '#ffffff66' },
  { label: 'TARGET ROLE', value: 'AI/ML Engineer', color: '#00ffcc' },
  { label: 'NOTICE PERIOD', value: '3 months', color: '#ff9900' },
  { label: 'MISSION 2035', value: 'Healthcare AI Startup', color: '#ff6ec7' },
]

export const CHAT_RESPONSES: Record<string, string> = {
  'who are you': "I'm Aman — CS grad from IIIT Pune, 2024 batch. Currently at TCS but my real work happens on Kaggle every weekend and in my personal projects. Building toward AI/ML engineering roles and eventually a healthcare AI startup by 2035.",
  'projects': "Three active ones: BT Workflow Engine (Java/Spring Boot backend orchestration), DeepRL Rebuild (lost my prior RL work, rebuilding from scratch with PyTorch), and an AI×Backend fusion project that serves ML models inside Spring Boot microservices.",
  'skills': "Core: Python, PyTorch, ML/DL, NLP, Computer Vision, RL. Backend: Java, Spring Boot, REST APIs, Docker, SQL. Certified in AWS ML Specialty. Kaggle Expert ranked globally.",
  'kaggle': "Kaggle Expert status — that's top few percent globally. I compete every weekend. It's how I keep my ML skills sharp and prove I can actually build models, not just talk about them.",
  'aws': "AWS Machine Learning Specialty certified. Covers the full ML lifecycle on AWS — data prep, model training, deployment, and MLOps. Not just a badge, I actually use these concepts.",
  'job': "Looking for AI/ML Engineering roles in the 8-12 LPA range. 3-month notice period at TCS. My plan A is the switch. If you're a recruiter, let's talk — my email is in the footer.",
  'tcs': "Non-technical role at TCS right now — the gap between where I am and where I'm going is exactly the fire that keeps me building at night and on weekends. It's temporary.",
  'vision': "Healthcare AI startup by 2035. I genuinely believe ML can make diagnosis and triage more equitable — especially in India. Every project I do is a stepping stone toward that.",
  'contact': "Hit me on LinkedIn or email. Both are in the footer below. I respond within 24 hours.",
  'github': "Check GitHub link in the footer. Active commits on the active projects.",
  'hello': "Hey! I'm Aman's AI. Ask me about his projects, skills, or career goals — or just chat.",
  'hi': "Hey! I'm Aman's AI. Ask me about his projects, skills, or career goals — or just chat.",
  'default': "Good question. I'd say the best way to dig deeper is to check the projects section or reach out directly via LinkedIn. I respond fast.",
}
