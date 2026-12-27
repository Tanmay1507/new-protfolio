export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  tagline: string;
  stack: string[];
  highlights: string[];
  github: string;
  accentLabel: string;
  previewHeadline: string;
  previewSub: string;
  previewVariant: 'dark-grid' | 'light-editorial' | 'crimson-split';
}

export interface ExperienceItem {
  index: string;
  role: string;
  company: string;
  location: string;
  period: string;
  summary: string;
  icon: 'server' | 'users' | 'terminal';
}

export const PROFILE = {
  name: 'TANMAY WAGH',
  firstName: 'Tanmay',
  topLeftTitle: 'FULL-STACK ENGINEER',
  topLeftSub: 'B.TECH CSE ’27 · AI TOOLING',
  topRightStatus: 'OPEN TO ROLES & COLLAB',
  role: 'FULL-STACK SOFTWARE ENGINEER',
  bio: 'Final-year B.Tech CSE engineer specializing in the MERN stack, TypeScript, and Python. Experienced in shipping enterprise ERP modules serving 500–700 users, AI-integrated developer tools, and real-time WebSocket systems.',
  location: 'CH. SAMBHAJI NAGAR, INDIA',
  rightTagline: 'Turning complex systems into fast, scalable software.',
  stats: [
    { value: '500+', label: 'ACTIVE ERP\nUSERS' },
    { value: '65%', label: 'LLM TOKEN\nREDUCTION' },
    { value: '40%', label: 'FASTER USER\nWORKFLOWS' },
  ],
  quote: 'Good engineering is not just code that runs, it’s systems that scale cleanly.',
  quoteCta: "LET'S BUILD SOMETHING GREAT TOGETHER.",
  contact: {
    email: 'twagh2101@gmail.com',
    github: 'https://github.com/Tanmay1507',
    githubLabel: 'github.com/Tanmay1507',
    linkedin: 'https://linkedin.com/in/tanmay-wagh-5033b8391',
    linkedinLabel: 'linkedin.com/in/tanmay-wagh-5033b8391',
    phone: '+91 9307563598',
    location: 'Ch. Sambhaji Nagar, Maharashtra, India',
  },
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'pithra',
    index: '01',
    title: 'PITHRA',
    subtitle: 'AI AGENT HARNESS · MERN & TS',
    tagline: 'Full-stack AI agent harness with mid-thread model switching across Gemini and OpenRouter.',
    stack: ['React.js', 'TypeScript', 'Tailwind CSS', 'Vite', 'Node.js', 'MongoDB'],
    highlights: [
      'Achieved a 65% reduction in LLM token usage via smart context pruning and harness orchestration.',
      'Supported mid-thread model switching across providers including Google Gemini and OpenRouter.',
      'Implemented REST APIs with end-to-end Postman testing and Vite /api reverse proxies to eliminate CORS overhead.',
    ],
    github: 'https://github.com/Tanmay1507',
    accentLabel: '65% TOKEN SAVED',
    previewHeadline: 'PITHRA',
    previewSub: 'AI AGENT HARNESS',
    previewVariant: 'dark-grid',
  },
  {
    id: 'vscode-fork',
    index: '02',
    title: 'MYCODE IDE',
    subtitle: 'CUSTOM VS CODE FORK · CI/CD',
    tagline: 'Custom VS Code fork (code-oss-dev@1.96.2) bundled with a bespoke AI coding assistant.',
    stack: ['TypeScript', 'code-oss-dev', 'VS Code API', 'CI/CD', 'Git'],
    highlights: [
      'Forked and customized code-oss-dev@1.96.2 bundled natively with mycode-ai-assistant.',
      'Built an automated cloud CI/CD pipeline to compile and package cross-platform releases for Linux and Windows.',
    ],
    github: 'https://github.com/Tanmay1507',
    accentLabel: 'LINUX + WIN CI/CD',
    previewHeadline: 'Engineered\nCustom\nCode IDE',
    previewSub: 'CODE-OSS-DEV 1.96.2',
    previewVariant: 'light-editorial',
  },
  {
    id: 'jarvis',
    index: '03',
    title: 'JARVIS',
    subtitle: 'AI VOICE ASSISTANT · PYTHON',
    tagline: 'Desktop voice assistant automating OS workflows with Indian regional speech transcription.',
    stack: ['Python', 'Google Cloud Speech API', 'REST APIs', 'Tkinter'],
    highlights: [
      'Built a desktop voice assistant using Python and RESTful APIs to automate routine OS tasks via voice.',
      'Integrated Google Cloud Speech API into a custom Tkinter GUI to transcribe Indian regional languages.',
    ],
    github: 'https://github.com/Tanmay1507',
    accentLabel: 'REGIONAL SPEECH',
    previewHeadline: 'SPEAK\nCOMMAND\nEXECUTE',
    previewSub: 'GOOGLE CLOUD SPEECH',
    previewVariant: 'crimson-split',
  },
  {
    id: 'ai-quiz',
    index: '04',
    title: 'AI QUIZ CONTEST',
    subtitle: 'REAL-TIME WEBSOCKETS · AI',
    tagline: 'AI-powered quiz contest platform featuring dynamic question generation and live leaderboards.',
    stack: ['React.js', 'Node.js', 'WebSockets', 'REST APIs', 'MongoDB'],
    highlights: [
      'Engineered real-time contest participation with WebSocket-driven live leaderboards and automated scoring.',
      'Integrated dynamic AI question generation and sprint-tested RESTful backend services.',
    ],
    github: 'https://github.com/Tanmay1507/AI-powered-quiz-contest-platform',
    accentLabel: 'LIVE LEADERBOARD',
    previewHeadline: 'CONTEST\nARENA',
    previewSub: 'WEBSOCKET ENGINE',
    previewVariant: 'dark-grid',
  },
  {
    id: 'e2ee-chat',
    index: '05',
    title: 'E2EE CHAT APP',
    subtitle: 'END-TO-END ENCRYPTED · REAL-TIME',
    tagline: 'Privacy-first real-time messaging application with end-to-end encryption.',
    stack: ['JavaScript', 'Node.js', 'WebSockets', 'Cryptography'],
    highlights: [
      'Implemented end-to-end encrypted message exchange so payloads stay private in transit and storage.',
      'Built low-latency real-time room and direct messaging workflows.',
    ],
    github: 'https://github.com/Tanmay1507/e2ee-chat-app',
    accentLabel: 'ZERO-KNOWLEDGE',
    previewHeadline: 'Encrypted\nReal-Time\nMessaging',
    previewSub: 'E2EE PROTOCOL',
    previewVariant: 'light-editorial',
  },
  {
    id: 'college-erp',
    index: '06',
    title: 'COLLEGE & STAFF MGMT',
    subtitle: 'ENTERPRISE ERP · FULL-STACK',
    tagline: 'Full-stack college employee and administrative management platform.',
    stack: ['MERN Stack', 'React.js', 'Node.js', 'MongoDB', 'REST APIs'],
    highlights: [
      'Streamlined daily staff and administrative operations with modular role-based workflows.',
      'Designed responsive interfaces and optimized backend queries for fast institutional access.',
    ],
    github: 'https://github.com/Tanmay1507/collage_employ_managment-',
    accentLabel: 'CAMPUS ERP',
    previewHeadline: 'CAMPUS\nSTAFF\nPORTAL',
    previewSub: 'MANAGEMENT SYSTEM',
    previewVariant: 'crimson-split',
  },
  {
    id: 'stock-market',
    index: '07',
    title: 'STOCK MARKET',
    subtitle: 'MARKET ANALYTICS · WEB APP',
    tagline: 'Interactive stock market tracker and analytics dashboard for monitoring equities.',
    stack: ['JavaScript', 'React.js', 'REST APIs', 'Charts'],
    highlights: [
      'Built clean market watchlists and real-time quote views for tracking stock movements.',
      'Designed responsive data cards and trend visualizations for quick analysis.',
    ],
    github: 'https://github.com/Tanmay1507/StockMarket',
    accentLabel: 'MARKET DATA',
    previewHeadline: 'MARKET\nPULSE',
    previewSub: 'EQUITY TRACKER',
    previewVariant: 'dark-grid',
  },
  {
    id: 'chrome-home',
    index: '08',
    title: 'CHROME HOME SCREEN',
    subtitle: 'BROWSER EXTENSION · PRODUCTIVITY',
    tagline: 'Custom Chrome New-Tab extension for a fast, distraction-free developer home screen.',
    stack: ['JavaScript', 'HTML5', 'CSS3', 'Chrome Extensions API'],
    highlights: [
      'Replaced the default browser new-tab page with a clean, customizable productivity workspace.',
      'Added quick-access shortcuts and lightweight local state persistence.',
    ],
    github: 'https://github.com/Tanmay1507/Chrome-Extension-for-home-Screen',
    accentLabel: 'CHROME EXT',
    previewHeadline: 'Custom\nBrowser\nStartpage',
    previewSub: 'MANIFEST EXTENSION',
    previewVariant: 'light-editorial',
  },
];

export const EDUCATION = [
  {
    degree: 'B.Tech in Computer Science & Engineering',
    school: 'Shreeyash College of Engineering · DBATU',
    period: '2024 – 2027',
  },
  {
    degree: 'Diploma in Computer Engineering',
    school: 'Govt. Polytechnic College, Jintur · MSBTE',
    period: '2021 – 2024',
  },
];

export const CERTIFICATIONS = [
  { title: 'Introduction to Generative AI Studio', issuer: 'Google Cloud · Simplilearn', date: 'Feb 2026' },
  { title: 'Full Stack Web Development (5 Months)', issuer: 'SkillEcted · ID: FSDCPT321', date: 'Jan 2026' },
  { title: 'Java Course Program (Core Java, OOP)', issuer: 'QSpiders Campus Connect', date: 'Oct 2025' },
];

export const SKILLS = [
  'TYPESCRIPT',
  'JAVASCRIPT (ES6+)',
  'PYTHON',
  'JAVA',
  'REACT.JS',
  'NODE.JS',
  'EXPRESS.JS',
  'MONGODB',
  'FLASK',
  'TAILWIND CSS',
  'WEBSOCKETS',
  'REST APIS',
  'DOCKER',
  'CI/CD',
  'GOOGLE CLOUD API',
  'SQLITE3',
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    index: '01',
    role: 'WEB DEVELOPER',
    company: 'Mangrule Technologies · On-site',
    location: 'On-site',
    period: 'Apr 2026 – Sep 2026',
    summary:
      'Architected ERP modules for 500–700 active users with real-time chat & inventory automation, cutting page loads and workflow time by 40%.',
    icon: 'server',
  },
  {
    index: '02',
    role: 'TEAM LEAD & FULL-STACK INTERN',
    company: 'Athenura · Remote',
    location: 'Remote',
    period: 'Mar 2026 – May 2026',
    summary:
      'Led an Agile team of 4 devs building an AI quiz contest platform with WebSocket live leaderboards, automated scoring, and PR reviews.',
    icon: 'users',
  },
  {
    index: '03',
    role: 'SOFTWARE ENGINEER INTERN',
    company: 'Sumago Infotech · Remote',
    location: 'Remote',
    period: 'Jun 2023 – Sep 2023',
    summary:
      'Developed and benchmarked Python application features, running systematic debugging, unit tests, and modular code reviews.',
    icon: 'terminal',
  },
];
