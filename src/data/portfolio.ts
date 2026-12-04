export interface ProjectItem {
  id: string;
  number: string;
  shortTitle: string;
  title: string;
  badge: string;
  tags: string[];
  coordinates: string;
  depth: number;
  summary: string;
  problem: string;
  solution: string;
  techStack: string[];
  highlights: string[];
  image: string;
  imageAlt: string;
  imageCaption: string;
  liveDemoUrl?: string;
  githubUrl?: string;
  demoType: 'iframe' | 'federated' | 'churn' | 'docchat';
}

export interface ExperienceItem {
  id: string;
  organization: string;
  role: string;
  type: string;
  duration: string;
  location: string;
  status: string;
  bullets: string[];
  tags: string[];
}

export interface LeadershipItem {
  id: string;
  organization: string;
  role: string;
  duration: string;
  location: string;
  category: string;
  description: string;
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  duration: string;
  stat: string;
  description: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  placement: string;
  date: string;
  category: string;
  description: string;
  accent: 'mint' | 'yellow' | 'cyan';
}

export interface SkillCategory {
  id: string;
  label: string;
  depthTag: string;
  items: string[];
}

export interface JourneyStop {
  section: number;
  id: string;
  navLabel: string;
  location: string;
  depth: number;
  temp: number;
  splinePercent: number;
  supportsThreat?: boolean;
}

export const PROFILE = {
  name: 'Seema Sultana',
  eyebrow: "HELLO, I'M",
  tagline: 'Computer Science Engineering Student • Full Stack Developer • AI/ML & Data Engineer',
  shortTagline: 'Computer Science Engineer • Full Stack Developer • AI/ML Enthusiast',
  status: 'Available for Roles',
  location: 'Bengaluru, India',
  coordinates: '12.9716° N / 77.5946° E',
  institution: 'Visvesvaraya Technological University',
  degree: 'B.E. Computer Science & Engineering',
  gpa: '8.25 GPA',
  primaryInterests: 'Full Stack • AI/ML • Data Engineering',
  profileImage: './images/profile.jpeg',
  profileAlt: 'Seema Sultana - Computer Science Engineer',
  resumeUrl: './seema-sultana-resume.pdf',
  email: 'sultanaseema385@gmail.com',
  phone: '+91-8892872700',
  githubUrl: 'https://github.com/seemasultana7362',
  githubDisplay: 'github.com/seemasultana7362',
  linkedinUrl: 'https://www.linkedin.com/in/seemasultana385',
  linkedinDisplay: 'linkedin.com/in/seemasultana385',
  heroBio:
    'I am a Computer Science Engineering student at Visvesvaraya Technological University passionate about building scalable full-stack applications, privacy-preserving ML systems, and distributed architectures. My interests span federated learning, agentic AI, cloud-native infrastructure, and research-driven innovation. I enjoy architecting end-to-end solutions, transforming complex data into actionable insights, and contributing to open-source communities and technical leadership initiatives.',
  aboutHeadline: 'Building technology that is practical, intelligent, and impactful.',
  aboutParagraph:
    'My technical journey focuses on building robust systems from frontend user interfaces to backend REST APIs and intelligent machine learning models. Through hands-on internships, hackathons, open-source community contributions, and ongoing academic research, I continuously turn theoretical concepts into production-grade solutions.',
  philosophy: [
    'Build solutions with purpose.',
    'Keep learning through practice.',
    'Simplify complex problems.',
    'Contribute to technical communities.',
  ],
  contactHeadline: "Let's build something meaningful together.",
  contactIntro:
    "Whether it's an opportunity, collaboration, research discussion, or simply a conversation about technology, I'd be happy to connect.",
  contactResponseNote:
    'Feel free to reach out directly via email or social platforms. I aim to respond to messages within 24 hours.',
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'mulberry-shades',
    number: '01',
    shortTitle: 'Mulberry Shades',
    title: 'Mulberry Shades Nandi Hills — Full Stack Hotel Booking Website',
    badge: 'mulberry-hotel.demo',
    tags: ['Full Stack', 'MERN Stack', 'Live Deployed'],
    coordinates: '13.3702° N / 77.6835° E',
    depth: 10,
    summary:
      'A deployed full-stack MERN web application for Mulberry Shades Nandi Hills, a resort near Bengaluru, presenting the property and its offerings in a responsive, modern interface.',
    problem:
      'Hotels and resorts need a fast, polished online presence where guests can explore the property and its offerings easily on any device.',
    solution:
      'Built and deployed a MERN stack (MongoDB, Express.js, React, Node.js) application with a responsive front end and a REST API back end, hosted live on Vercel.',
    techStack: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'REST APIs', 'Vercel'],
    highlights: [
      'End-to-end MERN stack application',
      'Deployed live on Vercel',
      'Responsive, mobile-friendly UI',
      'REST API back end with MongoDB',
    ],
    image: './images/mulberry_hotel.png',
    imageAlt: 'Mulberry Shades Nandi Hills — Full Stack Hotel Booking Website',
    imageCaption: 'Live Deployed on Vercel · MERN Stack Resort Platform',
    liveDemoUrl: 'https://mernstack-project-mulberry-hotel.vercel.app/#home',
    demoType: 'iframe',
  },
  {
    id: 'federated-iot',
    number: '02',
    shortTitle: 'Federated IoT IDS',
    title: 'Privacy-Preserving Federated Learning for IoT Intrusion Detection',
    badge: 'federated-iot.demo',
    tags: ['Federated Learning', 'Cybersecurity', 'PyTorch', 'Data Analytics'],
    coordinates: '12.9716° N / 77.5946° E',
    depth: 14,
    summary:
      'A privacy-preserving federated learning pipeline for detecting intrusions in distributed IoT environments.',
    problem:
      'Centralizing IoT security data can expose sensitive information, while distributed devices need effective intrusion detection with manageable communication costs.',
    solution:
      'Built a PyTorch and Flower pipeline on UNSW-NB15 with Differential Privacy, Secure Aggregation, and adaptive communication; evaluated accuracy, privacy, convergence, and communication overhead.',
    techStack: [
      'Python',
      'PyTorch',
      'Flower',
      'Scikit-learn',
      'Opacus',
      'Secure Aggregation',
      'Differential Privacy',
      'Adaptive Communication',
    ],
    highlights: [
      'Trained on the UNSW-NB15 intrusion-detection dataset',
      'Applied Differential Privacy with Opacus',
      'Used secure aggregation for decentralized updates',
      'Measured accuracy, privacy, convergence, and communication overhead',
    ],
    image: './images/federated_iot.png',
    imageAlt: 'Privacy-Preserving Federated Learning for IoT Intrusion Detection',
    imageCaption: 'UNSW-NB15 · PyTorch + Flower + Opacus DP',
    githubUrl: 'https://github.com/seemasultana7362/Federated-IoT',
    demoType: 'federated',
  },
  {
    id: 'churn-prediction',
    number: '03',
    shortTitle: 'Churn Prediction',
    title: 'Customer Churn Prediction using Explainable Machine Learning',
    badge: 'churn-explainable.demo',
    tags: ['Machine Learning', 'Explainable AI', 'SHAP', 'Streamlit'],
    coordinates: '12.9352° N / 77.6245° E',
    depth: 18,
    summary:
      'An explainable machine learning pipeline that predicts customer churn while helping businesses understand why customers leave.',
    problem:
      'Traditional churn prediction models often generate predictions without explaining the reasons behind them, making it difficult for businesses to design meaningful customer retention strategies.',
    solution:
      'Developed an explainable machine learning pipeline using SHAP to identify the most influential churn factors and presented insights through an interactive Streamlit dashboard to support data-driven business decisions.',
    techStack: [
      'Python',
      'Pandas',
      'NumPy',
      'Scikit-learn',
      'XGBoost',
      'SHAP',
      'Matplotlib',
      'Seaborn',
      'Streamlit',
    ],
    highlights: [
      'Data cleaning and preprocessing',
      'Feature engineering',
      'Explainable AI using SHAP',
      'Interactive dashboard for business insights',
      'Ranked feature-importance bars',
    ],
    image: './images/customer_churn.png',
    imageAlt: 'Customer Churn Prediction using Explainable Machine Learning preview',
    imageCaption: 'XGBoost + SHAP Explainable Analytics Dashboard',
    githubUrl: 'https://github.com/seemasultana7362/Customer-Churn-Prediction-project',
    demoType: 'churn',
  },
  {
    id: 'doc-chat-ai',
    number: '04',
    shortTitle: 'DOC-CHAT-AI',
    title: 'DOC-CHAT-AI — Citation-First Document Question Answering',
    badge: 'doc-chat-ai.demo',
    tags: ['RAG', 'Document AI', 'LLM'],
    coordinates: '13.0827° N / 77.5877° E',
    depth: 22,
    summary:
      'An AI-powered document Q&A system that lets users upload complex PDFs and get answers grounded in the source, cited down to the exact page, row and column.',
    problem:
      'Manually searching through financial statements, contracts and other long PDFs is slow and error-prone, and generic AI chatbots can hallucinate details or miscalculate numbers that are not in the document.',
    solution:
      'Built a document-understanding pipeline using Docling and PyMuPDF for parsing and table extraction, with ColPali as an OCR-free visual search fallback. A semantic retriever (Sentence Transformers + FAISS) routes each question to the right table or page, an LLM compiles it into a structured operation, and a deterministic pandas engine computes the answer so there is zero LLM arithmetic.',
    techStack: [
      'Python',
      'FastAPI',
      'Docling',
      'PyMuPDF',
      'ColPali',
      'Sentence Transformers',
      'FAISS',
      'Pandas',
      'Streamlit',
      'OpenAI-compatible LLMs',
    ],
    highlights: [
      'Every answer cited by exact (doc_id, page, row, col)',
      'Deterministic pandas engine: zero LLM arithmetic',
      'Semantic retrieval using Sentence Transformers and FAISS',
      'OCR-free visual document search fallback with ColPali',
      'Web interface for real-time document chat',
    ],
    image: './images/doc-chat-ai.png',
    imageAlt: 'DOC-CHAT-AI — Citation-First Document Question Answering',
    imageCaption: 'Docling + FAISS + ColPali · Zero LLM Arithmetic',
    githubUrl: 'https://github.com/seemasultana7362/doc-chat-ai',
    demoType: 'docchat',
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'languages',
    label: 'Languages',
    depthTag: 'CORE SYNTAX',
    items: ['Python', 'Java', 'SQL', 'TypeScript', 'JavaScript'],
  },
  {
    id: 'frontend',
    label: 'Frontend',
    depthTag: 'INTERFACE LAYER',
    items: ['React.js', 'Next.js', 'Tailwind CSS'],
  },
  {
    id: 'backend',
    label: 'Backend',
    depthTag: 'API & SERVICES',
    items: ['FastAPI', 'Node.js', 'REST APIs'],
  },
  {
    id: 'database',
    label: 'Database',
    depthTag: 'DATA STORAGE',
    items: ['PostgreSQL', 'MySQL', 'MongoDB'],
  },
  {
    id: 'frameworks',
    label: 'Frameworks',
    depthTag: 'AI / ML STACK',
    items: ['NumPy', 'Pandas', 'Scikit-learn', 'TensorFlow', 'PyTorch', 'XGBoost', 'LangChain'],
  },
  {
    id: 'platforms',
    label: 'Platforms',
    depthTag: 'ENVIRONMENTS',
    items: ['Linux', 'Web', 'Windows', 'Arduino', 'AWS', 'IBM Cloud'],
  },
  {
    id: 'tools',
    label: 'Tools',
    depthTag: 'CLOUD & DEVOPS',
    items: [
      'AWS EC2',
      'AWS S3',
      'AWS Lambda',
      'AWS IAM',
      'Amazon Bedrock',
      'Amazon SageMaker',
      'Git',
      'GitHub',
      'Docker',
    ],
  },
  {
    id: 'soft-skills',
    label: 'Soft Skills',
    depthTag: 'HUMAN SIGNALS',
    items: ['Leadership', 'Event Management', 'Writing', 'Public Speaking', 'Time Management'],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'aws-co-lead',
    organization: 'AWS Student Builder Group',
    role: 'Co-Lead',
    type: 'Full-time',
    duration: 'May 2026 – Present',
    location: 'Bengaluru, India (On Campus)',
    status: 'Active Role',
    bullets: [
      'Engineered cloud-native solutions leveraging scalable AWS infrastructure tools (EC2, S3, Lambda, Bedrock, SageMaker).',
      'Delivered technical consultations to guide peers through cloud implementation strategies and best practices.',
      'Led initiatives to promote cloud adoption and AWS technologies within the engineering community.',
    ],
    tags: ['AWS', 'EC2', 'S3', 'Lambda', 'Bedrock', 'SageMaker', 'Cloud Architecture'],
  },
  {
    id: 'embrizon-intern',
    organization: 'Embrizon Technologies',
    role: 'Data Science Internship (AI)',
    type: 'Internship',
    duration: 'February 2026 – April 2026',
    location: 'Remote',
    status: 'Completed',
    bullets: [
      'Consulted on technical delivery of end-to-end predictive analytics pipelines from data collection to model deployment.',
      'Architected full-stack data dashboards using Python and visualization frameworks to guide stakeholders through cloud implementation strategies.',
      'Developed and deployed classification models for customer behavior prediction and business intelligence applications.',
    ],
    tags: ['Python', 'Pandas', 'Scikit-learn', 'XGBoost', 'Data Analytics', 'Predictive Modeling'],
  },
];

export const LEADERSHIP: LeadershipItem[] = [
  {
    id: 'aws-vp',
    organization: 'AWS Student Builder Group',
    role: 'Vice President / Operations Lead',
    duration: 'July 2026 – Present',
    location: 'Bengaluru',
    category: 'Community Leadership',
    description:
      'Organized workshops and technical events through AWS while helping engage students and developers in technical learning initiatives.',
  },
  {
    id: 'ieee-csbc',
    organization: 'IEEE Computer Society Bangalore Chapter (IEEE CSBC)',
    role: 'Volunteer / Website Contributor',
    duration: 'January 2026 – Present',
    location: 'Bengaluru',
    category: 'Community Leadership',
    description:
      'Managing the official IEEE CSBC website and coordinating IEEE CS PRO 2026 and Girl Geek.',
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'vtu',
    institution: 'Visvesvaraya Technological University',
    degree: 'Bachelor of Engineering — Computer Science & Engineering (VTU)',
    duration: 'September 2023 – Present',
    stat: '8.25 GPA',
    description:
      "Currently pursuing a Bachelor's degree with a focus on software engineering, artificial intelligence, machine learning, and modern web technologies while actively participating in technical communities and projects.",
  },
  {
    id: 'presidency-pu',
    institution: 'Presidency PU College',
    degree: 'Class 12 (State Board)',
    duration: '2021',
    stat: '92.5%',
    description:
      'Completed higher secondary education with strong academic performance, building a foundation for engineering studies.',
  },
  {
    id: 'svn-high-school',
    institution: 'SVN English High School',
    degree: 'Class 10 (State Board)',
    duration: '2019',
    stat: '91.04%',
    description:
      'Completed secondary education with distinction and developed a strong interest in mathematics, logical reasoning, and technology.',
  },
];

export const RESEARCH = {
  eyebrow: 'RESEARCH & PUBLICATIONS',
  subtitle: 'Exploring privacy-preserving AI and distributed machine learning systems.',
  statusBadge: 'Work in Progress',
  venueBadge: 'Expected IEEE publication (late 2026)',
  title:
    'Analysis of Privacy-Preserving Federated Learning Frameworks for IoT-Based Distributed Data Analytics',
  description:
    'The research explores privacy-preserving federated learning frameworks for IoT-based distributed data analytics, focusing on secure collaborative machine learning while maintaining data privacy.',
  stack: [
    'Python',
    'PyTorch',
    'Flower',
    'Scikit-learn',
    'Pandas',
    'NumPy',
    'Opacus',
    'Secure Aggregation',
    'Adaptive Communication',
  ],
};

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'electrolython',
    title: 'ELECTROLYTHON National Level Hackathon',
    placement: '1st Place',
    date: 'September 2025',
    category: 'National & Regional Hackathons',
    description:
      'Secured top position for developing an innovative technology solution under competitive constraints.',
    accent: 'mint',
  },
  {
    id: 'genai-hackathon',
    title: 'Gen-AI Hackathon',
    placement: 'Top 6 Finalist',
    date: 'May 2026',
    category: 'National & Regional Hackathons',
    description:
      'Recognized among top teams for building generative AI applications with practical utility.',
    accent: 'yellow',
  },
  {
    id: 'google-build-ai',
    title: 'Google Build with AI (Bangalore)',
    placement: 'Shortlisted',
    date: 'June 2026',
    category: 'National & Regional Hackathons',
    description:
      "Selected among top student innovators to participate in Google's flagship AI building event.",
    accent: 'cyan',
  },
];

export const JOURNEY_STOPS: JourneyStop[] = [
  { section: 1, id: 'surface', navLabel: '01 · Surface Horizon', location: 'Bengaluru Reef', depth: 5, temp: 21, splinePercent: 0.034 },
  { section: 2, id: 'vision', navLabel: '02 · Engineering Mission', location: 'Sunlit Shallows', depth: 5, temp: 21, splinePercent: 0.068 },
  { section: 3, id: 'about', navLabel: '03 · About The Explorer', location: 'Explorer Shelf', depth: 8, temp: 21, splinePercent: 0.112 },
  { section: 4, id: 'project-mulberry', navLabel: '04 · Mulberry Shades (Live)', location: 'Project Reef 01', depth: 10, temp: 21, splinePercent: 0.168 },
  { section: 5, id: 'project-federated', navLabel: '05 · Federated IoT IDS', location: 'Cybersecurity Ridge', depth: 14, temp: 21, splinePercent: 0.235, supportsThreat: true },
  { section: 6, id: 'project-churn', navLabel: '06 · Churn Prediction ML', location: 'Explainable Current', depth: 18, temp: 21, splinePercent: 0.312 },
  { section: 7, id: 'project-docchat', navLabel: '07 · DOC-CHAT-AI RAG', location: 'Retrieval Canyon', depth: 22, temp: 20, splinePercent: 0.390 },
  { section: 8, id: 'live-demos', navLabel: '08 · Live Demo Console', location: 'Interactive Station', depth: 24, temp: 20, splinePercent: 0.468 },
  { section: 9, id: 'skills', navLabel: '09 · Underwater Skills Lab', location: 'Telemetry Lab', depth: 26, temp: 20, splinePercent: 0.545 },
  { section: 10, id: 'experience', navLabel: '10 · Industry Experience', location: 'Cloud Current', depth: 29, temp: 20, splinePercent: 0.620 },
  { section: 11, id: 'leadership', navLabel: '11 · Community Leadership', location: 'Builder Channel', depth: 32, temp: 19, splinePercent: 0.695 },
  { section: 12, id: 'education', navLabel: '12 · Education Observatory', location: 'Academic Trench', depth: 35, temp: 19, splinePercent: 0.770 },
  { section: 13, id: 'research', navLabel: '13 · IEEE Research', location: 'Deep Research Basin', depth: 37, temp: 19, splinePercent: 0.842 },
  { section: 14, id: 'achievements', navLabel: '14 · Achievements & Quiz', location: 'Living Reef', depth: 39, temp: 19, splinePercent: 0.905 },
  { section: 15, id: 'contact', navLabel: '15 · Connect & Transmit', location: 'Deep Horizon', depth: 40, temp: 19, splinePercent: 0.958 },
];

export const DOC_CHAT_SAMPLES = [
  {
    question: 'What was the Q4 Operating Margin and YoY delta?',
    answer: '24.8% (+3.1 percentage points YoY)',
    operation: "df.loc[(df['quarter'] == 'Q4') & (df['metric'] == 'Operating Margin'), ['FY25', 'FY24']].assign(delta=lambda x: x['FY25'] - x['FY24'])",
    citation: '(doc_id="annual_report_2025.pdf", page=14, row=6, col=4)',
    retriever: 'Sentence Transformers + FAISS (top-1 table match · score 0.94)',
    fallback: 'Docling native table extraction (OCR fallback not required)',
  },
  {
    question: 'Compute total R&D expenditure across Q1–Q4 FY25.',
    answer: '$48.62M (exact deterministic sum: 11.40 + 11.95 + 12.37 + 12.90)',
    operation: "df.loc[df['line_item'] == 'R&D Expense', ['Q1', 'Q2', 'Q3', 'Q4']].sum(axis=1)",
    citation: '(doc_id="annual_report_2025.pdf", page=19, row=11, col="B:E")',
    retriever: 'Sentence Transformers + FAISS (score 0.97)',
    fallback: 'PyMuPDF structured span verification',
  },
  {
    question: 'Locate the SLA uptime commitment in the scanned vendor addendum.',
    answer: '99.95% monthly availability with 15-minute P1 response window',
    operation: "colpali_visual_search(query='SLA uptime commitment') -> span_extract(page=42)",
    citation: '(doc_id="enterprise_contract_scan.pdf", page=42, row=3, col=2)',
    retriever: 'ColPali OCR-free visual patch retriever (score 0.91)',
    fallback: 'Triggered ColPali visual fallback for low-DPI scan',
  },
];
