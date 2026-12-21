export interface MetricItem {
  value: string;
  label: string;
  detail: string;
}

export interface HeroFocusArea {
  id: 'fullstack' | 'ai' | 'qa' | 'security';
  label: string;
  shortStack: string;
  color: string;
  summary: string;
  proof: string;
  targetCategory: ProjectCategory;
}

export interface FeaturedSpotlightItem {
  id: string;
  typeLabel: 'Featured Project' | 'Featured Topic' | 'Featured Publication' | 'Featured Document';
  title: string;
  subtitle: string;
  meta: string;
  actionType: 'project' | 'experience' | 'publication' | 'resume';
  targetId?: string;
  url?: string;
}

export type ExperienceCategory =
  | 'Professional'
  | 'Research'
  | 'Development'
  | 'Cybersecurity'
  | 'Design'
  | 'Leadership';

export interface ExperienceItem {
  id: string;
  company: string;
  shortName: string;
  role: string;
  period: string;
  location?: string;
  category: ExperienceCategory;
  featuredTopic?: string;
  description?: string;
  techStack?: string[];
  highlights?: string[];
}

export type ProjectCategory =
  | 'All'
  | 'Featured'
  | 'AI & Security'
  | 'Full-Stack'
  | 'Mobile'
  | 'Web & Design';

export interface ProjectMediaItem {
  id: string;
  projectId: string;
  type: 'image' | 'video' | 'embed';
  title: string;
  caption?: string;
  src: string;
  isLocalUpload?: boolean;
  isBuiltIn?: boolean;
  createdAt: number;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'All' | 'Featured'>;
  period: string;
  organization: string;
  summary: string;
  highlights: string[];
  stack: string[];
  topics: string[];
  featured?: boolean;
  featuredTag?: string;
  accent: 'teal' | 'cyan' | 'purple';
  visualType:
    | 'netroaegis'
    | 'pmusha'
    | 'billing'
    | 'energy'
    | 'security'
    | 'android'
    | 'timezone'
    | 'ecommerce'
    | 'musicflow';
  repoUrl?: string;
  defaultMedia?: ProjectMediaItem[];
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  scoreLabel: string;
  scoreValue: string;
  note?: string;
}

export type CourseStatus = 'completed' | 'in_progress' | 'not_started';

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  status: CourseStatus;
  category: string;
  isCustom?: boolean;
}

export interface PublicationItem {
  title: string;
  publisher: string;
  date: string;
  featured?: boolean;
  summary: string;
  url?: string;
}

export interface LeadershipItem {
  role: string;
  organization: string;
  period: string;
  kind: 'Volunteering' | 'Organization';
  description: string;
}

export interface InterestGroup {
  id: string;
  category: string;
  accent: 'teal' | 'cyan' | 'purple';
  items: string[];
}

export interface HobbyItem {
  name: string;
  description: string;
  category: string;
  iconKey: 'rocket' | 'language' | 'camera' | 'brush' | 'feather' | 'pencil' | 'music';
}

export type AchievementCategory =
  | 'Academic'
  | 'Career'
  | 'Project'
  | 'Achievement'
  | 'Sports'
  | 'Creative';

export interface AchievementItem {
  title: string;
  year: string;
  description: string;
  category: AchievementCategory;
  notable?: boolean;
}

const publicAsset = (path: string) => `${import.meta.env.BASE_URL}${path}`;

export const RESUME_PDF_URL = publicAsset('assets/aistudio/Resume_November_2026_fa505057.pdf');

export const PROFILE = {
  name: 'Prachi Minal Pawar',
  shortName: 'Prachi Pawar',
  avatarUrl: publicAsset('assets/aistudio/17978398651452_f50047a2.png'),
  kicker: 'Software Engineer · Hyderabad, India',
  headline: 'Building resilient software, automation, and secure systems.',
  summary:
    'Computer Science graduate with hands-on experience in full-stack engineering, QA automation frameworks, REST APIs, cloud tooling, and cybersecurity. Focused on shipping maintainable systems across Java, Python, Angular, ReactJS, Spring Boot, and Generative AI.',
  location: 'Mumbai, Maharashtra',
  phone: '+91 8169389110',
  email: 'prachipawar2705@gmail.com',
  linkedin: 'https://linkedin.com/in/prachi-minal-pawar',
  github: 'https://github.com/PrachiPawar23',
  instagram: 'https://www.instagram.com/the.quietexplorer',
  medium: 'https://medium.com/@prachi_pawar0823',
  duolingo: 'https://www.duolingo.com/profile/PrachiPawar23',
  legacyPortfolio: 'https://prachipawar23.github.io/my-profile',
};

export const KEY_METRICS: MetricItem[] = [
  {
    value: '9.095',
    label: 'B.Tech. CGPA',
    detail: 'UMIT, 2022–2026',
  },
  {
    value: '14+',
    label: 'Releases Validated',
    detail: 'Functional, load & regression at IDfy',
  },
  {
    value: '79+',
    label: 'Production Services',
    detail: '43 ML task types & 36 Verifyre services',
  },
  {
    value: '9',
    label: 'Autonomous AI Agents',
    detail: 'NetroAegis threat reasoning ecosystem',
  },
];

export const HERO_FOCUS_AREAS: HeroFocusArea[] = [
  {
    id: 'fullstack',
    label: 'Full-Stack & APIs',
    shortStack: 'Angular · React · Spring',
    color: '#2dd4bf',
    summary:
      'End-to-end web interfaces, RBAC dashboards, REST API integration, and YAML-preserving Devtools workflows.',
    proof: '90%+ UI/UX & 70% architecture ownership on PMUSHA',
    targetCategory: 'Full-Stack',
  },
  {
    id: 'ai',
    label: 'Agentic & GenAI',
    shortStack: 'Vertex AI · Gemini',
    color: '#a78bfa',
    summary:
      'Multi-agent decision systems with explainable reasoning and multi-file GenAI OpenAPI specification migration.',
    proof: '9 specialized AI agents orchestrated in NetroAegis',
    targetCategory: 'AI & Security',
  },
  {
    id: 'qa',
    label: 'QA Automation',
    shortStack: 'API · K6 · Kibana',
    color: '#22d3ee',
    summary:
      'Configuration-driven regression frameworks, Batch Verify abort workflows, Elasticsearch telemetry, and FPR/FNR reporting.',
    proof: '14+ releases validated across 76+ ML & Verifyre services',
    targetCategory: 'Featured',
  },
  {
    id: 'security',
    label: 'Cybersecurity',
    shortStack: 'Wireshark · Nmap · XAI',
    color: '#a78bfa',
    summary:
      'Ethical reconnaissance, multi-protocol packet inspection, vulnerability testing, and AI-assisted threat scoring.',
    proof: 'Published author on automation in cyber security',
    targetCategory: 'AI & Security',
  },
];

export const FEATURED_SPOTLIGHTS: FeaturedSpotlightItem[] = [
  {
    id: 'spot-netroaegis',
    typeLabel: 'Featured Project',
    title: 'NetroAegis',
    subtitle: '9-agent AI network decision system with real-time XAI reasoning dashboard.',
    meta: 'Python · ReactJS · Agentic AI',
    actionType: 'project',
    targetId: 'netroaegis',
  },
  {
    id: 'spot-pmusha',
    typeLabel: 'Featured Project',
    title: 'PMUSHA Management System',
    subtitle: 'Full-stack tracking & funding portal with RBAC, approvals, and version control.',
    meta: "SNDT Women's University · 2024–2025",
    actionType: 'project',
    targetId: 'pmusha',
  },
  {
    id: 'spot-pub',
    typeLabel: 'Featured Publication',
    title: 'The Revolution of Automation in Cyber Security',
    subtitle: 'Exploring how automation reshapes modern threat detection and defense workflows.',
    meta: 'Medium · GDSC UMIT · Sep 2023',
    actionType: 'publication',
    url: 'https://medium.com/dsc-umit/the-revolution-of-the-automation-the-future-of-cyber-security-6a89bdb5afbd?sharedUserId=prachi_pawar0823',
  },
  {
    id: 'spot-resume',
    typeLabel: 'Featured Document',
    title: 'Resume',
    subtitle: 'Complete PDF covering IDfy engineering work, projects, credentials, and education.',
    meta: '2 Pages · PDF',
    actionType: 'resume',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'deloitte-usi',
    company: 'Deloitte USI',
    shortName: 'Deloitte USI',
    role: 'Software Engineer I',
    period: 'Sep 2026 – Present',
    category: 'Professional',
    featuredTopic: 'Java Full-Stack Developement, AWS Cloud, Generative AI',
    description: `Career Acceleration Program (CAP): Enterprise Billing Application
                  — Contributed to the Identity and Vendor Governance module, implementing Role-Based Access Control (RBAC) and access management functionalities.
                  - Worked on account allocation and delegation workflows to support controlled access and vendor account management.
                  - Applied full-stack development and deployment concepts and enterprise application design principles while collaborating with the team.
                  
                  Technical Training
                  — Completed structured technical training in Java, Spring Boot, Angular, Python, Linux, Git, and AWS.
                  - Gained hands-on exposure to backend development, REST APIs, application development, and cloud technologies.
                  - Worked with Docker and foundational CI/CD concepts for application deployment workflows.
                  - Explored Generative AI integration using LangChain, LangGraph and AI-assisted development tools.`,
    techStack: [
      'Java',
      'Spring Boot',
      'Angular',
      'Python',
      'Linux',
      'Git',
      'AWS',
      'GenAI',
      'Jenkins',
    ],
  },
  {
    id: 'idfy',
    company: 'IDfy',
    shortName: 'IDfy',
    role: 'Automation + Manual QA Engineer',
    period: 'Jan 2026 – Jul 2026',
    category: 'Professional',
    featuredTopic: 'EVE Automation, Merlin GenAI & Test Framework Enhancements',
    description:
      'Worked as part of the EVE Automation team at IDfy — an identity verification platform. Delivered 56 tasks across automation development, feature implementation, bug fixes, and sprint planning over 5 sprints (Feb–Jul 2026). Built and extended a Python/Flask-based regression testing framework used for bulk ML service validation. Contributed to Excel/spreadsheet export, Elasticsearch/Kibana integration, Google Chat notifications, Merlin (GenAI schema editor) integration into Devtools, and OpenAPI spec generation migrated to Vertex AI. Also performed manual QA and functional/regression/load testing across 14+ service releases covering 43 ML task types and 36 Verifyre services.',
    techStack: [
      'Python',
      'Flask',
      'Elasticsearch',
      'Kibana',
      'Pandas/Excel Export',
      'Google Cloud Storage (GCS)',
      'Google Kubernetes Engine (GKE)/Workloads',
      'Vertex AI (Gemini)',
      'REST API Testing',
      'Postman',
      'Regression Testing',
      'Functional Testing',
      'Load Testing',
      'Manual QA',
      'JMeter',
      'Agile / Sprint Planning',
      'K8s Automation',
      'YAML',
      'React.js',
      'Debugging',
      'Bug Reporting',
    ],
    highlights: [
      'Enhanced the EVE automation framework with configuration-driven service filtering, container mapping, and new task types to broaden regression coverage.',
      'Implemented core abort functionality for Batch Verify bulk regression workflows, coordinating UI triggers, EVE API calls, and state persistence.',
      'Led Merlin integration into Devtools: schema CRUD with YAML round-trip preservation, automated Kubernetes Merge Request generation, and Vertex AI OpenAPI spec migration with multi-file GenAI token budgeting.',
      'Built automated regression reporting with customized spreadsheet exports, run-to-run baseline comparisons, and Google Chat notifications with live previews.',
      'Extended Elasticsearch and Kibana integrations to collect application metrics and logs, generating field-level accuracy reports alongside FPR and FNR metrics.',
      'Executed functional, performance, and regression testing across 14+ releases covering 43 ML task types and 36 Verifyre services including Face Match, Tampering, and OCR.',
      'Investigated and resolved production issues spanning Aadhaar fallback handling, stale cache states, and Batch Verify API abort performance.',
    ],
  },
  {
    id: 'netroaegis-research',
    company: 'Academic Project - UMIT',
    shortName: 'UMIT Research',
    role: 'NetroAegis Research Author',
    period: '2026',
    category: 'Research',
    featuredTopic: 'Agentic AI Research',
    description:
      "Authored the research paper 'NETROAEGIS: AN AGENTIC AI-DRIVEN FRAMEWORK FOR INTELLIGENT WIRELESS INTRUSION DETECTION AND AUTONOMOUS CYBER DEFENSE' proposing a multi-agent AI framework for intelligent network monitoring, intent inference, risk assessment, autonomous defense selection, and explainable cybersecurity decision-making.",
    techStack: [
      'Cybersecurity',
      'Agentic AI',
      'Network Security',
      'Explainable AI (XAI)',
      'Python',
      'Flask',
      'React',
      'Research',
    ],
  },
  {
    id: 'sndt',
    company: 'SNDT University Website Revamp',
    shortName: 'SNDT',
    role: 'Web Development Assistant – Drupal CMS',
    period: 'Jun 2025',
    category: 'Development',
    description:
      "Assisted the web development team in updating the UMIT website by feeding structured data, editing pages, and managing media content using Drupal's CMS interface across 10+ institutional departments.",
    techStack: ['Drupal CMS', 'Content Editing', 'Media Management'],
  },
  {
    id: 'pmusha-dev',
    company: 'PM-USHA University Project',
    shortName: 'PM-USHA',
    role: 'Project Developer',
    period: 'Jul 2024 – 2025',
    category: 'Development',
    description:
      'Creating a project management dashboard using ReactJS, CSS, and Firebase for real-time tracking and reporting.',
    techStack: ['ReactJS', 'CSS', 'Firebase'],
  },
  {
    id: 'acmegrade-android',
    company: 'Acmegrade | Android App Development',
    shortName: 'Acmegrade UI',
    role: 'UI Designer – Course Project',
    period: '2024',
    category: 'Design',
    description:
      'Designed and structured over 60+ XML layout screens in Android Studio for an HR-Employee Management App as per the given wireframe/UI structure.',
    techStack: ['Android Studio', 'Java', 'XML'],
  },
  {
    id: 'gdsc-ieee',
    company: 'GDSC-IEEE UMIT Project',
    shortName: 'GDSC – IEEE',
    role: 'Front-End Developer',
    period: 'Nov 2023',
    location: 'Remote',
    category: 'Development',
    description:
      'Built a front-end and basic backend for an E-Commerce site using HTML, CSS, JS & PHP to support local businesses as a part of Hackathon.',
    techStack: ['HTML', 'CSS', 'JavaScript', 'PHP'],
  },
  {
    id: 'alhansat',
    company: 'Alhansat Solutions',
    shortName: 'Alhansat',
    role: 'Full Stack Developer Intern & Team Leader',
    period: 'Sep 2023 – Oct 2023',
    location: 'Remote',
    category: 'Development',
    featuredTopic: 'Team Lead · 5+ Devs',
    description:
      'Collaborated on a Time Zone Converter using Svelte, HTML, JS, and CSS. Developed UI and logic as part of a team of 5+ developers across 470+ cities and 35+ global time zones.',
    techStack: ['Svelte', 'HTML', 'CSS', 'JavaScript'],
  },
  {
    id: 'acmegrade-cyber',
    company: 'Acmegrade',
    shortName: 'Acmegrade Security',
    role: 'Cybersecurity Intern – Course',
    period: 'Oct 2023',
    category: 'Cybersecurity',
    description:
      'Performed reconnaissance and web app attacks using tools like SQLMap, NMap, Wireshark & Kali Linux on testing environments.',
    techStack: ['Kali Linux', 'SQLMap', 'Wireshark', 'NMap', 'Ethical Hacking'],
  },
  {
    id: 'umit-defense-research',
    company: 'Academic Research - UMIT',
    shortName: 'UMIT Research',
    role: 'Research Author',
    period: 'Apr – May 2023',
    category: 'Research',
    description:
      "Generated a research paper on 'Implementation of AI & Advanced Robotics in Military Applications', highlighting automation trends and tech advancements in defense.",
    techStack: ['AI Research', 'Advanced Robotics', 'Technical Writing'],
  },
  {
    id: 'writers-pr',
    company: "The Writers' Club UMIT",
    shortName: "Writers' Club",
    role: 'PR Executive',
    period: '2023 – 2024',
    category: 'Leadership',
    description:
      "Led PR operations, increased club and event engagement, managed sponsorships, and was a core editorial committee member for annual magazine 'Aikyam'.",
    techStack: ['Public Relations', 'Team Management', 'Editorial Work'],
  },
  {
    id: 'sports-council',
    company: 'UMIT Sports Council',
    shortName: 'Sports Council',
    role: 'Creative & Sponsorship Member',
    period: '2022 – 2023',
    category: 'Leadership',
    description:
      'Planned and executed event ideas while managing sponsorships for college sports events.',
    techStack: ['Event Planning', 'Sponsorship', 'Team Collaboration'],
  },
  {
    id: 'writers-graphics',
    company: "The Writers' Club UMIT",
    shortName: "Writers' Club",
    role: 'Graphics & Editorial Member',
    period: '2022 – 2023',
    category: 'Design',
    description:
      "Designed promotional materials and contributed visuals and content to the club's annual publication.",
    techStack: ['Canva', 'Figma', 'Photography', 'Content Writing'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'netroaegis',
    title: 'NetroAegis',
    subtitle: 'Agentic AI Network Decision System',
    category: 'AI & Security',
    period: '2025 – 2026',
    organization: 'Capstone Engineering Project',
    summary:
      'An autonomous multi-agent decision platform that monitors network traffic, scores evolving threats, and generates explainable defense recommendations beyond rule-based intrusion detection.',
    highlights: [
      'Integrated specialized autonomous AI agents — Observer, Intent, Temporal, Context, Trust, Risk, Attack Classifier, Defense, and Explanation — for collaborative threat reasoning.',
      'Processed real-time network telemetry to extract behavioral patterns, map MITRE ATT&CK techniques (e.g., T1046, T1595), compute dynamic risk scores, and produce natural-language XAI explanations.',
      'Built a React 19 + FastAPI analyst dashboard (with Tauri desktop packaging & WebSockets) visualizing monitored entities, trust evolution, threat timelines, and defense responses (D0–D4).',
    ],
    stack: [
      'Python',
      'FastAPI',
      'React 19',
      'Tauri',
      'WebSockets',
      'Agentic AI',
      'MITRE ATT&CK',
    ],
    topics: ['Agentic AI', 'Cybersecurity', 'Explainable AI'],
    featured: true,
    featuredTag: 'Featured Project',
    accent: 'teal',
    visualType: 'netroaegis',
    repoUrl: 'https://github.com/PrachiPawar23',
    defaultMedia: [
      {
        id: 'na-1',
        projectId: 'netroaegis',
        type: 'image',
        title: 'Live Defense Overview',
        caption:
          'System metrics dashboard tracking 42 active entities, average risk score, escalations, response time (0.50s), and D3 access restriction.',
        src: publicAsset('assets/aistudio/id0_1_6a1cb0ff.jpeg'),
        isBuiltIn: true,
        createdAt: 1,
      },
      {
        id: 'na-9',
        projectId: 'netroaegis',
        type: 'image',
        title: 'System Vision & Decision Pipeline',
        caption:
          '5-stage pipeline from Observation and Analysis through Assessment, autonomous Decision, and Explainable AI reasoning.',
        src: publicAsset('assets/aistudio/id0_9_76a0c9a7.jpeg'),
        isBuiltIn: true,
        createdAt: 2,
      },
      {
        id: 'na-10',
        projectId: 'netroaegis',
        type: 'image',
        title: 'The Multi-Agent Ecosystem',
        caption:
          'Specialized agent architecture covering Observer, Intent, Temporal, Context, Trust, Risk, Attack Classifier, Defense, and Explanation agents.',
        src: publicAsset('assets/aistudio/id0_10_4098304a.jpeg'),
        isBuiltIn: true,
        createdAt: 3,
      },
      {
        id: 'na-11',
        projectId: 'netroaegis',
        type: 'image',
        title: 'Traditional IDS Comparison & Stack',
        caption:
          'Comparison against rule-based IDS highlighting deep context, natural-language XAI, local-first privacy, and modern FastAPI/React 19/Tauri stack.',
        src: publicAsset('assets/aistudio/id0_11_338cd4bc.jpeg'),
        isBuiltIn: true,
        createdAt: 4,
      },
      {
        id: 'na-12',
        projectId: 'netroaegis',
        type: 'image',
        title: 'Entity Risk & Device Information',
        caption:
          'High-risk entity dossier displaying 0.81 risk score, 0% trust, burst event rate, MAC address, and D3 Restrict Access control.',
        src: publicAsset('assets/aistudio/id0_12_e7f95064.jpeg'),
        isBuiltIn: true,
        createdAt: 5,
      },
      {
        id: 'na-2',
        projectId: 'netroaegis',
        type: 'image',
        title: 'Attack Classification & MITRE ATT&CK',
        caption:
          'Port Scan reconnaissance detection at 100% confidence mapped to MITRE ATT&CK T1046 & T1595 with evidence tags and TCP connection details.',
        src: publicAsset('assets/aistudio/id0_2_af1b2109.jpeg'),
        isBuiltIn: true,
        createdAt: 6,
      },
      {
        id: 'na-3',
        projectId: 'netroaegis',
        type: 'image',
        title: 'Enhanced Packet & Behavioral Analysis',
        caption:
          'Real-time packet inspection flagging suspicious port access (305-byte avg frame) alongside burst frequency and inferred automation intent.',
        src: publicAsset('assets/aistudio/id0_3_d1bf03d4.jpeg'),
        isBuiltIn: true,
        createdAt: 7,
      },
      {
        id: 'na-4',
        projectId: 'netroaegis',
        type: 'image',
        title: 'Decision Timeline & Threat Intelligence',
        caption:
          'Chronological decision events paired with Trust Evolution (-100% drop) and Risk Progression charts from Level 1 to Level 3.',
        src: publicAsset('assets/aistudio/id0_4_c3400a0a.jpeg'),
        isBuiltIn: true,
        createdAt: 8,
      },
      {
        id: 'na-5',
        projectId: 'netroaegis',
        type: 'image',
        title: 'Explainable AI Agent Analysis',
        caption:
          'Human-readable reasoning paragraph summarizing telemetry anomalies, temporal bursts, trust score, MITRE mapping, and recommended action.',
        src: publicAsset('assets/aistudio/id0_5_0c370954.jpeg'),
        isBuiltIn: true,
        createdAt: 9,
      },
      {
        id: 'na-6',
        projectId: 'netroaegis',
        type: 'image',
        title: 'Recent Attack History & Distribution',
        caption:
          'Historical classification timeline paired with D0–D4 defense distribution bars and response action totals.',
        src: publicAsset('assets/aistudio/id0_6_b2344c5e.jpeg'),
        isBuiltIn: true,
        createdAt: 10,
      },
      {
        id: 'na-7',
        projectId: 'netroaegis',
        type: 'image',
        title: 'Attack History Details & Entity Insights',
        caption:
          'Detailed mac spoofing alert entry, key indicators, monitoring duration, and decision frequency metrics.',
        src: publicAsset('assets/aistudio/id0_7_553a47ae.jpeg'),
        isBuiltIn: true,
        createdAt: 11,
      },
      {
        id: 'na-8',
        projectId: 'netroaegis',
        type: 'image',
        title: 'Low-Risk Trusted Entity Monitoring',
        caption:
          'Healthy baseline view confirming normal UDP traffic (0.17 risk score, 100% stable trust evolution, D0 Ignore action).',
        src: publicAsset('assets/aistudio/id0_8_969d1676.jpeg'),
        isBuiltIn: true,
        createdAt: 12,
      },
    ],
  },
  {
    id: 'pmusha',
    title: 'PMUSHA Project Management System',
    subtitle: 'Institutional Tracking & Funding Dashboard',
    category: 'Full-Stack',
    period: 'Jul 2024 – May 2025',
    organization: "SNDT Women's University",
    summary:
      'A full-stack institutional portal engineered for SNDT Women’s University to manage, track, and report active PM-USHA projects and budgets with OTP verification, granular RBAC, audit logs, and PDF/Excel reporting.',
    highlights: [
      'Delivered end-to-end CRUD workflows, granular Role-Based Access Control (View/Edit/Comment/Add/Delete matrix), document center, approval pipelines, and version control.',
      'Built visual budget analytics (Total Cost, Total Spent, Remaining Budget), interactive organogram editor, project calendar, audit logs, and downloadable PDF/Excel report generation.',
      'Implemented Email OTP + reCAPTCHA verification, Dark/Light mode toggle, Firebase hosting/auth, and notifications drawer; contributed 90%+ of UI/UX, 75%+ of logic/DB integration, and 70% of overall architecture.',
    ],
    stack: [
      'Firebase',
      'RBAC Matrix',
      'PDF/Excel Reports',
      'Budget Charts',
      'Audit Logs',
      'Organogram',
      'OTP + reCAPTCHA',
    ],
    topics: ['Full-Stack', 'RBAC', 'Enterprise UI'],
    featured: true,
    featuredTag: 'Featured Project',
    accent: 'purple',
    visualType: 'pmusha',
    repoUrl: 'https://github.com/PrachiPawar23',
    defaultMedia: [
      {
        id: 'pm-video',
        projectId: 'pmusha',
        type: 'video',
        title: 'Full Platform Walkthrough',
        caption:
          'End-to-end demo covering landing page, login with OTP & reCAPTCHA, budget dashboard, project CRUD, documents, calendar, PDF report export, audit logs, organogram, and RBAC Account Center.',
        src: publicAsset('assets/aistudio/id1v_1_ac1b783a.mp4'),
        isBuiltIn: true,
        createdAt: 1,
      },
      {
        id: 'pm-5',
        projectId: 'pmusha',
        type: 'image',
        title: 'Component-wise Budget Dashboard',
        caption:
          'Visual analytics comparing Total Cost, Total Spent, and Remaining Budget across university project components.',
        src: publicAsset('assets/aistudio/id1_5_d048ad5c.jpg'),
        isBuiltIn: true,
        createdAt: 2,
      },
      {
        id: 'pm-4',
        projectId: 'pmusha',
        type: 'image',
        title: 'Admin Home Overview',
        caption:
          'Central hub showing live project counts per component alongside Recently Created and Recently Updated tables.',
        src: publicAsset('assets/aistudio/id1_4_2e3b8329.jpg'),
        isBuiltIn: true,
        createdAt: 3,
      },
      {
        id: 'pm-1',
        projectId: 'pmusha',
        type: 'image',
        title: 'Landing Page — SNDT x PM-USHA',
        caption:
          'Public landing hero introducing the university project tracking platform with light/dark theme switch and login access.',
        src: publicAsset('assets/aistudio/id1_1_d018c2bf.jpg'),
        isBuiltIn: true,
        createdAt: 4,
      },
      {
        id: 'pm-2',
        projectId: 'pmusha',
        type: 'image',
        title: 'Campuses & Development Team Footer',
        caption:
          'Campus directory across Juhu, Pune, Churchgate, Chandrapur, and Shrivardhan plus development team credits.',
        src: publicAsset('assets/aistudio/id1_2_3277485f.jpg'),
        isBuiltIn: true,
        createdAt: 5,
      },
      {
        id: 'pm-3',
        projectId: 'pmusha',
        type: 'image',
        title: 'Email OTP & reCAPTCHA Verification',
        caption:
          'Multi-step verification flow guarding admin and user dashboard access.',
        src: publicAsset('assets/aistudio/id1_3_47b5bb82.jpg'),
        isBuiltIn: true,
        createdAt: 6,
      },
      {
        id: 'pm-6',
        projectId: 'pmusha',
        type: 'image',
        title: 'All Projects Catalog',
        caption:
          'Searchable, filterable project grid with program/component filters, sorting, and list/grid views.',
        src: publicAsset('assets/aistudio/id1_6_7ca6ec59.jpg'),
        isBuiltIn: true,
        createdAt: 7,
      },
      {
        id: 'pm-7',
        projectId: 'pmusha',
        type: 'image',
        title: 'Project Center Explorer',
        caption:
          'Folder-based workspace grouping programs and component sub-directories.',
        src: publicAsset('assets/aistudio/id1_7_2f63862e.jpg'),
        isBuiltIn: true,
        createdAt: 8,
      },
      {
        id: 'pm-8',
        projectId: 'pmusha',
        type: 'image',
        title: 'PDF & Excel Report Generator',
        caption:
          'Configurable report exports for individual projects, components, or overall program summaries.',
        src: publicAsset('assets/aistudio/id1_8_c33f9ee2.jpg'),
        isBuiltIn: true,
        createdAt: 9,
      },
      {
        id: 'pm-9',
        projectId: 'pmusha',
        type: 'image',
        title: 'System Logs & Audit Trail',
        caption:
          'Chronological activity table tracking project updates, verification events, timestamps, and user actions.',
        src: publicAsset('assets/aistudio/id1_9_d64dcb0b.jpg'),
        isBuiltIn: true,
        createdAt: 10,
      },
      {
        id: 'pm-10',
        projectId: 'pmusha',
        type: 'image',
        title: 'Interactive Organogram',
        caption:
          'Dynamic organizational hierarchy canvas with controls to add and delete committee positions.',
        src: publicAsset('assets/aistudio/id1_10_0b107614.jpg'),
        isBuiltIn: true,
        createdAt: 11,
      },
      {
        id: 'pm-11',
        projectId: 'pmusha',
        type: 'image',
        title: 'Account Center & Access Matrix',
        caption:
          'User administration with granular view, edit, comment, add, and restrict permission toggles.',
        src: publicAsset('assets/aistudio/id1_11_00da7415.jpg'),
        isBuiltIn: true,
        createdAt: 12,
      },
      {
        id: 'pm-12',
        projectId: 'pmusha',
        type: 'image',
        title: 'Designations & Notifications Drawer',
        caption:
          'Role/designation-level permissions list paired with slide-over notifications panel.',
        src: publicAsset('assets/aistudio/id1_12_57edf720.jpg'),
        isBuiltIn: true,
        createdAt: 13,
      },
      {
        id: 'pm-13',
        projectId: 'pmusha',
        type: 'image',
        title: 'User Workspace & Profile Drawer',
        caption:
          'Standard user portal view with personalized navigation and quick account drawer.',
        src: publicAsset('assets/aistudio/id1_13_5c2daaf6.jpg'),
        isBuiltIn: true,
        createdAt: 14,
      },
      {
        id: 'pm-14',
        projectId: 'pmusha',
        type: 'image',
        title: 'My Projects Status Tracker',
        caption:
          'Personal project list showing budget, timelines, and status labels (At risk, Not Started, Off track, Pending).',
        src: publicAsset('assets/aistudio/id1_14_634cf078.jpg'),
        isBuiltIn: true,
        createdAt: 15,
      },
    ],
  },
  {
    id: 'deloitte-billing',
    title: 'Enterprise Billing Application',
    subtitle: 'Identity & Vendor Governance with RBAC',
    category: 'Full-Stack',
    period: 'CAP Project',
    organization: 'Deloitte',
    summary:
      'Enterprise billing CAP project completed at Deloitte, where I owned the Identity and Vendor Governance module with role-based access control (RBAC) and end-to-end governance workflows.',
    highlights: [
      'Designed and implemented Identity and Vendor Governance workflows inside the enterprise billing application.',
      'Structured role-based access control (RBAC) rules and approval flows to govern user identities and vendor permissions.',
    ],
    stack: ['RBAC', 'Identity Governance', 'Vendor Governance', 'Workflow Design'],
    topics: ['Full-Stack', 'RBAC'],
    featuredTag: 'Deloitte CAP',
    accent: 'teal',
    visualType: 'billing',
  },
  {
    id: 'smart-electricity',
    title: 'Smart Electricity Usage Monitor',
    subtitle: 'Scholarship Capstone (CAP) Project',
    category: 'Full-Stack',
    period: 'CAP Project',
    organization: 'Deutsche Bank – Smile Foundation Scholarship',
    summary:
      'Capstone (CAP) project developed as part of the 4-year Deutsche Bank – Smile Foundation engineering scholarship to understand and analyze electricity consumption.',
    highlights: [
      'Built as a capstone (CAP) deliverable under the Deutsche Bank – Smile Foundation Scholarship program.',
      'Focused on tracking electricity usage patterns and presenting clear consumption visibility for smarter energy awareness.',
    ],
    stack: ['Energy Monitoring', 'Usage Analytics', 'CAP Project'],
    topics: ['Full-Stack'],
    featuredTag: 'Scholarship CAP',
    accent: 'cyan',
    visualType: 'energy',
  },
  {
    id: 'ethical-hacking',
    title: 'Ethical Hacking & Network Security',
    subtitle: 'Reconnaissance & Vulnerability Assessment',
    category: 'AI & Security',
    period: 'Oct 2023',
    organization: 'Acmegrade Course Project',
    summary:
      'Hands-on security assessment exploring ethical reconnaissance, packet inspection across network protocols, and controlled SQL injection vulnerability analysis.',
    highlights: [
      'Performed ethical reconnaissance on authorized target sites to enumerate IP addresses and open ports.',
      'Captured and inspected multi-protocol network packets with Wireshark and Nmap.',
      'Executed controlled SQL injection testing on a sandbox website to identify and document data exposure risks.',
    ],
    stack: ['Wireshark', 'Nmap', 'Network Security', 'SQL Injection'],
    topics: ['Cybersecurity', 'Network Recon'],
    accent: 'cyan',
    visualType: 'security',
  },
  {
    id: 'android-projects',
    title: 'Android Development Suite',
    subtitle: 'Connect App UI & 9 Native Mini-Projects',
    category: 'Mobile',
    period: 'Jan 2024 – Apr 2024',
    organization: 'Acmegrade Course',
    summary:
      'A comprehensive Android engineering collection spanning a 60+ layout UI prototype and 9 functional native apps integrating cloud storage and REST APIs.',
    highlights: [
      'Created the initial Connect App UI with 60+ structured HR & Employee screens derived from detailed wireframes (onboarding, OTP, attendance, tasks, leaves, secret locker).',
      'Developed 9 mini-projects including a live Tip Calculator, a Firebase-backed Blog App with login & CRUD, and a Pokémon Data App using REST API, Retrofit, and Glide.',
    ],
    stack: ['Android', 'Java', 'Firebase', 'REST API', 'Retrofit', 'Glide'],
    topics: ['Mobile', 'UI Architecture'],
    featuredTag: '60+ UI Layouts',
    accent: 'purple',
    visualType: 'android',
    defaultMedia: [
      {
        id: 'and-connect',
        projectId: 'android-projects',
        type: 'video',
        title: 'Connect App UI — 60+ Layouts',
        caption:
          'Interactive mobile prototype covering onboarding, Secret Locker, HR/Employee role selection, OTP & password setup, attendance calendar, task management, and leave editing.',
        src: publicAsset('assets/aistudio/id8v_1_portrait_11bbc41f.mp4'),
        isBuiltIn: true,
        createdAt: 1,
      },
      {
        id: 'and-blog',
        projectId: 'android-projects',
        type: 'video',
        title: 'Firebase Blog App',
        caption:
          'Native Android blog app featuring email/password login, Remember Me, post listing, detail view, creation form, and live confirmation toast.',
        src: publicAsset('assets/aistudio/id6v_1_portrait_489b2e02.mp4'),
        isBuiltIn: true,
        createdAt: 2,
      },
      {
        id: 'and-pokemon',
        projectId: 'android-projects',
        type: 'video',
        title: 'Pokémon Data App (REST API)',
        caption:
          'Fetches and scrolls through 150 Pokémon entries dynamically via REST API integration.',
        src: publicAsset('assets/aistudio/id5v_1_portrait_2cf6dde0.mp4'),
        isBuiltIn: true,
        createdAt: 3,
      },
      {
        id: 'and-tip',
        projectId: 'android-projects',
        type: 'video',
        title: 'Tip Calculator App',
        caption:
          'Real-time tip and total bill calculation driven by an interactive percentage slider (0%–20%).',
        src: publicAsset('assets/aistudio/id7v_1_portrait_a78a599c.mp4'),
        isBuiltIn: true,
        createdAt: 4,
      },
    ],
  },
  {
    id: 'tzc',
    title: 'Time Zone Converter (TZC)',
    subtitle: 'Global Time Comparison Web Application',
    category: 'Full-Stack',
    period: 'Sep 2023 – Oct 2023',
    organization: 'Alhansat Solutions',
    summary:
      'A collaborative web tool built by a team of 5+ developers to compare synchronized schedules across 470+ cities and 35+ global time zones.',
    highlights: [
      'Led a 5+ developer team from task breakdown through UI polish and integration inside the </Dev>star utility suite.',
      'Implemented 85%+ of UI/UX and dynamic multi-timezone comparison with searchable selectors, world map backdrop, and dark/light theme support.',
    ],
    stack: ['HTML', 'CSS', 'JavaScript', 'Team Lead'],
    topics: ['Full-Stack', 'Team Lead'],
    accent: 'teal',
    visualType: 'timezone',
    defaultMedia: [
      {
        id: 'tzc-demo',
        projectId: 'tzc',
        type: 'video',
        title: 'Time Zone Converter Walkthrough',
        caption:
          'Demo showing light/dark theme toggle, searchable global timezone pickers (Kolkata, Paris, Beirut, Denver, New York), dynamic card management, and synchronized conversion output.',
        src: publicAsset('assets/aistudio/id2v_1_34b8a2d1.mp4'),
        isBuiltIn: true,
        createdAt: 1,
      },
    ],
  },
  {
    id: 'musicflow',
    title: 'MusicFlow',
    subtitle: 'Desktop Audio Library & Player Interface',
    category: 'Web & Design',
    period: 'Personal Project',
    organization: 'Independent Build',
    summary:
      'A clean desktop music player interface organizing local MP3 libraries with tabbed browsing across Tracks, Albums, Playlists, and Favorites.',
    highlights: [
      'Designed a minimal, distraction-free media library with instant switching between Tracks, Album, Playlist, and Favorites views.',
      'Included integrated playback controls (previous, play/pause, next), scrollable track list, and a light/dark appearance toggle.',
    ],
    stack: ['Android', 'Java', 'Desktop UI', 'Media Playback', 'Theme Toggle'],
    topics: ['UI Architecture', 'Web Design'],
    accent: 'purple',
    visualType: 'musicflow',
    defaultMedia: [
      {
        id: 'mf-1',
        projectId: 'musicflow',
        type: 'image',
        title: 'MusicFlow Main Library View',
        caption:
          'Tracks view showcasing the scrollable local MP3 library, navigation tabs (Tracks, Album, Playlist, Favorites), theme toggle, and transport controls.',
        src: publicAsset('assets/aistudio/id3_1_d33c06bb.png'),
        isBuiltIn: true,
        createdAt: 1,
      },
    ],
  },
  {
    id: 'gdsc-ecommerce',
    title: 'Local Business E-Commerce UI',
    subtitle: 'Brand Identity & Storefront Interface',
    category: 'Web & Design',
    period: 'Nov 2023',
    organization: 'GDSC – IEEE Hackathon',
    summary:
      'A custom-designed e-commerce storefront helping local businesses present and market products online, built under hackathon constraints.',
    highlights: [
      'Authored 75%+ of the front-end interface using HTML, CSS, JavaScript, and PHP.',
      'Designed the logo, custom visual background, and responsive layout system.',
    ],
    stack: ['HTML', 'CSS', 'JavaScript', 'PHP', 'UI Design'],
    topics: ['UI Architecture', 'Web Design'],
    accent: 'cyan',
    visualType: 'ecommerce',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Programming Languages',
    items: ['Python', 'Java', 'JavaScript'],
  },
  {
    category: 'Backend & API Development',
    items: ['Spring Boot', 'REST APIs', 'OpenAPI', 'XML', 'YAML'],
  },
  {
    category: 'Web & Frameworks',
    items: ['Angular', 'ReactJS', 'Bootstrap', 'HTML', 'CSS', 'Drupal CMS'],
  },
  {
    category: 'Cloud & DevOps',
    items: ['AWS', 'GCP', 'Docker', 'Kubernetes', 'Jenkins', 'Git', 'Linux', 'Shell Scripting (Basic)'],
  },
  {
    category: 'AI Technologies',
    items: ['Generative AI', 'Agentic AI', 'Vertex AI', 'Gemini', 'OpenAI'],
  },
  {
    category: 'QA & Automation',
    items: [
      'Manual Testing',
      'K6',
      'Regression Testing',
      'Test Framework Development',
      'API Testing',
      'Elasticsearch',
      'Kibana',
      'Postman',
    ],
  },
  {
    category: 'Databases & Messaging',
    items: ['MySQL', 'PostgreSQL', 'Firebase', 'RabbitMQ'],
  },
  {
    category: 'Cybersecurity & Networking',
    items: ['Wireshark', 'Nmap'],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: 'B.Tech. in Computer Science & Technology',
    institution: 'Usha Mittal Institute of Technology, Juhu',
    period: '2022 – 2026',
    scoreLabel: 'CGPA',
    scoreValue: '9.095',
    note: 'Deutsche Bank – Smile Foundation Scholar (4 Years of Engineering)',
  },
  {
    degree: 'HSC (PCMB + IT)',
    institution: "St. Andrew's College of Arts, Science & Commerce, Bandra",
    period: '2020 – 2022',
    scoreLabel: 'Percentage',
    scoreValue: '71.33%',
  },
  {
    degree: 'SSC',
    institution: 'St. Lawrence High School, Santacruz',
    period: '2020',
    scoreLabel: 'Percentage',
    scoreValue: '86.80%',
  },
];

export const INITIAL_CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'cert-qa-api',
    title: 'QA Automation & API Testing',
    issuer: 'Internship | Self-Study',
    status: 'completed',
    category: 'QA & Automation',
  },
  {
    id: 'cert-cypress',
    title: 'Cypress Test Automation',
    issuer: 'YouTube',
    status: 'completed',
    category: 'QA & Automation',
  },
  {
    id: 'cert-python-auto',
    title: 'Python for Automation',
    issuer: 'YouTube',
    status: 'completed',
    category: 'Automation',
  },
  {
    id: 'cert-cyber',
    title: 'Cybersecurity Fundamentals',
    issuer: 'Self-Study | Certificate Program',
    status: 'in_progress',
    category: 'Security',
  },
  {
    id: 'cert-gcp',
    title: 'Google Cloud Skill Boost Labs',
    issuer: 'Google Cloud',
    status: 'completed',
    category: 'Cloud',
  },
  {
    id: 'cert-aws-fund',
    title: 'AWS Basics',
    issuer: 'Udemy | Deloitte Training',
    status: 'completed',
    category: 'Cloud',
  },
  {
    id: 'cert-linux',
    title: 'Linux Fundamentals',
    issuer: 'Deloitte Training',
    status: 'completed',
    category: 'Infrastructure',
  },
  {
    id: 'cert-networks',
    title: 'Computer Networks',
    issuer: 'Self-Study',
    status: 'in_progress',
    category: 'Networking',
  },
  {
    id: 'cert-crypto',
    title: 'Cryptography & Web Security',
    issuer: 'Self-Study | Advanced Course',
    status: 'in_progress',
    category: 'Security',
  },
  {
    id: 'cert-android',
    title: 'Android Development',
    issuer: 'Acmegrade',
    status: 'completed',
    category: 'Mobile',
  },
  {
    id: 'cert-genai',
    title: 'Generative AI',
    issuer: 'Google Cloud | Deloitte Training',
    status: 'completed',
    category: 'AI',
  },
  {
    id: 'cert-web',
    title: 'Website Development',
    issuer: 'Udemy',
    status: 'completed',
    category: 'Web',
  },
  {
    id: 'cert-design',
    title: 'Logo Creation & Digital Product Design',
    issuer: 'Udemy',
    status: 'completed',
    category: 'Design',
  },
  {
    id: 'cert-blockchain',
    title: 'Blockchain',
    issuer: 'AWS',
    status: 'completed',
    category: 'Cloud',
  },
  {
    id: 'cert-data',
    title: 'Data Analytics',
    issuer: 'Udemy',
    status: 'completed',
    category: 'Data',
  },
];

export const PUBLICATIONS: PublicationItem[] = [
  {
    title: 'The Revolution of the Automation: The Future of Cyber Security',
    publisher: 'GDSC UMIT',
    date: 'Sep 2023',
    featured: true,
    summary:
      'Explores automation trends, intelligent defense pipelines, and the evolving role of engineering in modern cybersecurity.',
    url: 'https://medium.com/dsc-umit/the-revolution-of-the-automation-the-future-of-cyber-security-6a89bdb5afbd?sharedUserId=prachi_pawar0823',
  },
  {
    title: 'Learning the Learning Process: A Psychological Aspect',
    publisher: "The Writers' Club UMIT",
    date: 'Nov 2023',
    summary:
      'An editorial piece examining cognitive approaches to retaining technical knowledge and building effective learning habits.',
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    title: 'Deutsche Bank – Smile Foundation Scholarship Bearer',
    year: '2022–2026',
    description:
      'Awarded the 4-year engineering scholarship supporting B.Tech. Computer Science & Technology at UMIT.',
    category: 'Academic',
    notable: true,
  },
  {
    title: 'B.Tech CGPA – 9.095 / 10',
    year: '2022–2026',
    description:
      'Graduated with a CGPA of 9.095 in B.Tech Computer Science & Technology from UMIT.',
    category: 'Academic',
    notable: true,
  },
  {
    title: 'NetroAegis – Agentic AI Network Defense System',
    year: '2025–2026',
    description:
      'Designed and developed NetroAegis, a multi-agent AI system for real-time network monitoring, autonomous threat response, and Explainable AI-driven decision-making.',
    category: 'Project',
    notable: true,
  },
  {
    title: 'QA Automation Internship — IDfy',
    year: 'Feb – Jul 2026',
    description:
      'Completed a 6-month QA Automation Engineering internship at IDfy. Delivered 56 tasks across 5 sprints: Python/Flask regression framework development, Elasticsearch/Kibana integration, Excel export, Merlin (GenAI) integration, Google Chat notifications, OpenAPI spec migration to Vertex AI, and manual QA across 14+ service releases covering 43+ ML task types.',
    category: 'Career',
    notable: true,
  },
  {
    title: 'NASA Space Camp Qualifier',
    year: '2021 & 2022',
    description:
      "Qualified for Stage 1 twice – once for 'Stars & Stellar Evolution' and once for 'Black Holes'.",
    category: 'Achievement',
    notable: true,
  },
  {
    title: 'Best Student of the Year',
    year: '2021–2022',
    description:
      'Recognized for academic excellence and leadership during the academic year.',
    category: 'Academic',
    notable: true,
  },
  {
    title: 'Award of Excellence',
    year: '2020–2022',
    description: 'Honored for consistent academic and co-curricular achievements.',
    category: 'Academic',
  },
  {
    title: 'Certificate of Merit – F.Y. B.Tech.',
    year: '2022',
    description:
      'Performed excellently in Induction Program in the first year of B.Tech.',
    category: 'Academic',
  },
  {
    title: "'A' Certificate – NCC Naval Wing",
    year: '2019',
    description:
      "Successfully completed the NCC Naval Wing training with 'A' certification.",
    category: 'Achievement',
    notable: true,
  },
  {
    title: 'Tug-of-War Champion',
    year: '2024 & 2025',
    description:
      '1st position in intra-college Tug-of-War competitions for two consecutive years.',
    category: 'Sports',
  },
  {
    title: 'Box Cricket Winner',
    year: '2024',
    description: '1st position in the college Box Cricket tournament.',
    category: 'Sports',
  },
  {
    title: 'Poem Competition',
    year: '2023',
    description: 'Secured 2nd position for a poem expressed for brave Indian Soldiers.',
    category: 'Creative',
  },
  {
    title: 'Exhibition: Electricity Generation through Soil',
    year: '2021–2022',
    description:
      'Won 3rd position for an innovative project in the college science exhibition.',
    category: 'Project',
  },
  {
    title: 'Silver Medal in Moral Education',
    year: '2017–2018',
    description:
      'Awarded by Sanskruti Samvardhan Pratishthan for excellence in Moral Education.',
    category: 'Achievement',
  },
  {
    title: 'Inter-School Street Play Winner',
    year: '2019',
    description: '1st position in the inter-school street play competition.',
    category: 'Creative',
  },
  {
    title: 'Flower Arrangement Champion',
    year: '2020',
    description: '1st position in inter-school flower arrangement competition.',
    category: 'Creative',
  },
  {
    title: 'NCC Tug-of-War – 2nd Position',
    year: '2018',
    description:
      'Represented NCC and secured 2nd place in Tug-of-War at inter-school level.',
    category: 'Sports',
  },
  {
    title: 'Elementary & Intermediate Drawing Certificates',
    year: '2016 & 2017',
    description:
      'Certified by Govt. of Maharashtra for completing both levels in Drawing.',
    category: 'Creative',
  },
];

export const INTEREST_GROUPS: InterestGroup[] = [
  {
    id: 'cybersecurity',
    category: 'Cybersecurity',
    accent: 'teal',
    items: [
      'Cybersecurity',
      'Network Security',
      'Cloud Security',
      'Security Consulting',
      'Threat Intelligence',
      'Threat Detection',
      'Threat Prevention',
      'Incident Response',
      'SOC Operations',
      'Vulnerability Assessment',
      'Security Automation',
      'Identity & Access Management',
      'API Security',
      'Malware Analysis',
      'Digital Forensics',
      'AI for Cybersecurity',
    ],
  },
  {
    id: 'ai-software',
    category: 'AI & Software',
    accent: 'purple',
    items: [
      'Artificial Intelligence',
      'Machine Learning',
      'Agentic AI',
      'Explainable AI',
      'Neural Networks',
      'Deep Learning',
      'Software Engineering',
      'System Design',
    ],
  },
  {
    id: 'web-dev',
    category: 'Web & Dev',
    accent: 'cyan',
    items: ['Web Development', 'Mobile App Development', 'Android Development'],
  },
  {
    id: 'cloud-infra',
    category: 'Cloud & Infra',
    accent: 'teal',
    items: ['Cloud Computing', 'Docker', 'Kubernetes', 'Linux'],
  },
  {
    id: 'other-tech',
    category: 'Other Tech',
    accent: 'cyan',
    items: ['Internet of Things (IoT)', 'Robotics', 'Space Exploration'],
  },
  {
    id: 'personal',
    category: 'Personal',
    accent: 'purple',
    items: [
      'Geography',
      'Language Learning',
      'Psychology',
      'Writing',
      'Photography',
      'Music',
      'Art & Drawing',
      'Sports',
      'Games',
      'Military Applications',
    ],
  },
];

export const HOBBIES: HobbyItem[] = [
  {
    name: 'Exploring New Things',
    description: 'Curiosity drives me to discover the unknown',
    category: 'Adventure',
    iconKey: 'rocket',
  },
  {
    name: 'Learning Languages',
    description: 'Breaking barriers through words',
    category: 'Education',
    iconKey: 'language',
  },
  {
    name: 'Photography',
    description: 'Capturing moments that tell stories',
    category: 'Art',
    iconKey: 'camera',
  },
  {
    name: 'UI Design',
    description: 'Creating beautiful digital experiences',
    category: 'Design',
    iconKey: 'brush',
  },
  {
    name: 'Creative Writing',
    description: 'Painting worlds with words',
    category: 'Art',
    iconKey: 'feather',
  },
  {
    name: 'Drawing',
    description: 'Bringing imagination to life',
    category: 'Art',
    iconKey: 'pencil',
  },
  {
    name: 'Music',
    description: 'Rhythms that move my soul',
    category: 'Art',
    iconKey: 'music',
  },
];

export const LEADERSHIP: LeadershipItem[] = [
  {
    role: 'PR Exec & Graphics Member',
    organization: "The Writers' Club UMIT",
    period: '2022 – 2024',
    kind: 'Organization',
    description:
      'Led PR, managed sponsorships and events, and served on the Editorial Committee for Aikyam 2.0 & 3.0.',
  },
  {
    role: 'Creative & Sponsorship Member',
    organization: "Sport's Council UMIT",
    period: '2022 – 2023',
    kind: 'Organization',
    description: 'Directed creative concepts, event crafting, and venue setup.',
  },
  {
    role: 'NCC Cadet Junior Wing',
    organization: 'National Cadet Corps',
    period: '2017 – 2020',
    kind: 'Volunteering',
    description: 'Participated in drills, social service initiatives, and cadet leadership.',
  },
];

export const LANGUAGES: string[] = [
  'English (B2)',
  'Hindi (Proficient)',
  'Marathi (Native)',
  'Spanish (A2)',
  'Korean (Elementary)',
];
