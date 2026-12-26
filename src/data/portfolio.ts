import profileCutout from '../assets/images/abhy-profile.png';
import ffDashboard from '../assets/projects/focusflow/focusflow-dashboard.jpg';
import ffEngine from '../assets/projects/focusflow/focusflow-focus-engine.jpg';
import ffAnalytics from '../assets/projects/focusflow/focusflow-dashboard-analytics.jpg';
import ffPlanner from '../assets/projects/focusflow/focusflow-study-planner.jpg';
import ffTasksGrid from '../assets/projects/focusflow/focusflow-tasks-grid.jpg';
import ffCalendar from '../assets/projects/focusflow/focusflow-tasks-calendar.jpg';
import ffTaskModal from '../assets/projects/focusflow/focusflow-add-task-modal.jpg';
import ffFullFocus from '../assets/projects/focusflow/focusflow-full-focus.jpg';
import ffSettingsBackup from '../assets/projects/focusflow/focusflow-settings-backup.jpg';
import ffSettingsDark from '../assets/projects/focusflow/focusflow-settings-dark.jpg';
import ffOnboarding from '../assets/projects/focusflow/focusflow-onboarding.jpg';
import pcDashboard from '../assets/projects/pc-health/pc-health-dashboard.jpg';
import pcHistory from '../assets/projects/pc-health/pc-health-history.jpg';
import pcAnalysis from '../assets/projects/pc-health/pc-health-analysis.jpg';
import pcSysinfo from '../assets/projects/pc-health/pc-health-sysinfo.jpg';
import pcSettings from '../assets/projects/pc-health/pc-health-settings.jpg';
import gt3Hero from '../assets/projects/porsche-911-gt3/porsche-hero.jpg';
import gt3Airflow from '../assets/projects/porsche-911-gt3/porsche-airflow.jpg';
import gt3Lock from '../assets/projects/porsche-911-gt3/porsche-telemetry-lock.jpg';
import gt3Modes from '../assets/projects/porsche-911-gt3/porsche-driving-modes.jpg';
import gt3Caps from '../assets/projects/porsche-911-gt3/porsche-capabilities.jpg';
import gt3Software from '../assets/projects/porsche-911-gt3/porsche-track-software.jpg';
import labLibrary from '../assets/projects/labsphere/labsphere-library.jpg';
import labPhysicsCircuit from '../assets/projects/labsphere/labsphere-physics-circuit.jpg';
import labPhysicsGraph from '../assets/projects/labsphere/labsphere-physics-graph.jpg';
import labChemTitration from '../assets/projects/labsphere/labsphere-chemistry-titration.jpg';
import labChemGraph from '../assets/projects/labsphere/labsphere-chemistry-graph.jpg';
import labBiology10x from '../assets/projects/labsphere/labsphere-biology-10x.jpg';
import labLabMate from '../assets/projects/labsphere/labsphere-labmate.jpg';
import labNotebook from '../assets/projects/labsphere/labsphere-notebook-eval.jpg';

// Verified Certificates (14 unique, deduplicated from uploaded PDFs)
import certNptelJava from '../assets/certificates/nptel-java-elite.jpg';
import certStackWars from '../assets/certificates/stack-wars-web-competition.jpg';
import certGeminiBharat from '../assets/certificates/sattva-google-gemini-bharat.jpg';
import certIbmInternship from '../assets/certificates/ibm-aicte-genai-cloud-internship.jpg';
import certIbmIntroGenai from '../assets/certificates/ibm-intro-generative-ai.jpg';
import certIbmGettingStarted from '../assets/certificates/ibm-getting-started-genai.jpg';
import certIbmExploringAi from '../assets/certificates/ibm-exploring-ai.jpg';
import certIbmEthical from '../assets/certificates/ibm-ethical-genai.jpg';
import certIbmLlms from '../assets/certificates/ibm-intro-llms.jpg';
import certIbmFoundations from '../assets/certificates/ibm-foundations-genai.jpg';
import certIbmIntelligence from '../assets/certificates/ibm-intelligence-behind-ai.jpg';
import certIbmBob from '../assets/certificates/ibm-troubleshoot-code-bob.jpg';
import certIbmRoutine from '../assets/certificates/ibm-prompting-daily-routine.jpg';
import certIbmLinkedin from '../assets/certificates/ibm-prompting-linkedin.jpg';

export interface ProjectScreenshot {
  src: string;
  label: string;
  caption: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: string;
  year: string;
  status: 'Completed' | 'In Progress' | 'Details Pending';
  featured?: boolean;
  description: string;
  features?: string[];
  technologies: string[];
  liveUrl?: string;
  repoUrl?: string;
  repoNote?: string;
  screenshots?: ProjectScreenshot[];
  previewNote?: string;
}

export interface BehindWorkItem {
  id: string;
  index: string;
  src: string;
  caption: string;
  sublabel: string;
  projectId: string;
  screenshotIndex: number;
}

export interface SkillCategory {
  id: string;
  index: string;
  title: string;
  isLearning?: boolean;
  skills: string[];
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  highlight?: string;
  credentialId?: string;
  image: string;
  featured?: boolean;
}

export interface TimelineEntry {
  id: string;
  kind: 'education' | 'achievement' | 'certificate';
  period: string;
  title: string;
  organization: string;
  detail: string;
  statusNote?: string;
  certificateId?: string;
}

export interface ProcessStage {
  index: string;
  title: string;
  summary: string;
}

export const PROFILE = {
  name: 'Abhy Antu',
  wordmark: 'ABHY ANTU',
  initials: 'AA',
  title: 'Student Developer',
  location: 'Kerala, India',
  tagline: 'Beyond the lines of code.',
  availability: 'Open to opportunities',
  email: 'abhyantu13@gmail.com',
  github: 'https://github.com/abhyantu13-stack',
  linkedin: 'https://www.linkedin.com/in/abhy-antu-ba563134b/',
  profileImage: profileCutout,
  profileAlt: 'Cutout portrait of Abhy Antu wearing a black hoodie',
  meta: {
    currently: 'IMCA · 3rd Year at DiST',
    currentlySub: 'Expected graduation 2028',
    previously: 'Coordinator, Programming Comp.',
    previouslySub: 'DiST · Active hackathon participant',
    basedIn: 'Kerala, India',
    basedInSub: 'Available for collaborations & internships',
  },
};

export const RECOGNITION_MARKS = [
  'DiST · IMCA',
  'NPTEL ELITE 83%',
  'AICTE × IBM',
  'STACK WARS',
  'FOCUSFLOW LIVE',
  '.NET FRAMEWORK',
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'focusflow',
    index: '01',
    title: 'FocusFlow',
    subtitle: 'Study Planner & Productivity System',
    category: 'Web Application',
    year: 'Live',
    status: 'Completed',
    featured: true,
    description:
      'A study-planning platform designed to help students organize learning, eliminate distractions, and build consistent daily productivity.',
    features: [
      'Subject roadmap generator with exam dates & chapters',
      'Task Grid & Monthly Calendar with search, priority & sort',
      'Pomodoro Focus Engine (25m / 5m / 15m) & auto-start phase',
      'Distraction-free Full Focus Mode with live tab countdown',
      'Dashboard KPIs & Weekly Focus Hours bar chart',
      'XP, Novice Rank levels, daily streaks & 4 mastery badges',
      'Light & Dark themes, display name & desktop alerts',
      'Offline JSON backup/restore & workspace reset controls',
    ],
    technologies: ['HTML', 'CSS', 'JavaScript'],
    liveUrl: 'https://abhyantu13-stack.github.io/focusflow-study-system/',
    repoNote: 'Repository link pending',
    screenshots: [
      {
        src: ffDashboard,
        label: 'Dashboard',
        caption: 'Live FocusFlow dashboard with Focus Now command card, quick actions, and sidebar timer.',
      },
      {
        src: ffEngine,
        label: 'Focus Engine',
        caption: 'Pomodoro timer ring (25m / 5m / 15m) paired with XP, streak counter, Level 1 rank, and 4 mastery badges.',
      },
      {
        src: ffAnalytics,
        label: 'Analytics',
        caption: 'KPI summary cards, Due Today panel, Weekly Focus Hours chart, and quick focus widget.',
      },
      {
        src: ffPlanner,
        label: 'Study Planner',
        caption: 'Create Subject Roadmap generator with course title, target exam date, and chapter count.',
      },
      {
        src: ffTasksGrid,
        label: 'Tasks Grid',
        caption: 'Task workspace with search bar plus Status, Priority, Subject, and Sort By filter controls.',
      },
      {
        src: ffCalendar,
        label: 'Calendar',
        caption: 'Interactive monthly calendar grid with previous/next month navigation and Grid toggle.',
      },
      {
        src: ffTaskModal,
        label: 'Task Modal',
        caption: 'Initialize Task Block modal supporting subject, due date/time, priority, duration, and notes.',
      },
      {
        src: ffFullFocus,
        label: 'Full Focus',
        caption: 'Distraction-free full-focus overlay with active countdown ring and pause/reset/exit controls.',
      },
      {
        src: ffSettingsBackup,
        label: 'Backup & Alerts',
        caption: 'Timer intervals, auto-start phase toggle, browser notifications, JSON export/restore, and reset.',
      },
      {
        src: ffSettingsDark,
        label: 'Dark Mode',
        caption: 'Built-in Dark Mode theme switch with identity profile and gamification engine toggles.',
      },
      {
        src: ffOnboarding,
        label: 'Onboarding',
        caption: 'Clean first-launch welcome modal to personalize your local FocusFlow workspace.',
      },
    ],
  },
  {
    id: 'labsphere',
    index: '02',
    title: 'LabSphere',
    subtitle: 'Interactive 3D Virtual Science Laboratory',
    category: '3D Web App',
    year: 'Live',
    status: 'Completed',
    featured: true,
    description:
      'A client-side WebGL virtual science laboratory for Physics, Chemistry, and Biology where students assemble 3D apparatus, run live experiments, plot real-time data, and export evaluated lab reports.',
    features: [
      "Physics: Ohm's Law 3D circuit wiring, live V/R sliders & V–I plot",
      'Chemistry: Acid–Base titration with phenolphthalein color shift & pH curve',
      'Biology: Chick epithelial cells with staining, slide snap & 4×/10×/40× eyepiece',
      'Guided, Explore & Challenge experiment modes',
      'Live Observation Log with editable notes & CSV export',
      'Chart.js dynamic graph analysis & client-side LabMate guide',
      '5-tab Lab Notebook with auto-calculations & 100-pt evaluation',
      'One-click jsPDF report export directly in the browser',
    ],
    technologies: ['Three.js', 'WebGL', 'JavaScript', 'Chart.js', 'jsPDF', 'Tailwind CSS'],
    liveUrl: 'https://abhyantu13-stack.github.io/labsphere/',
    repoNote: 'Repository link pending',
    screenshots: [
      {
        src: labPhysicsGraph,
        label: 'Physics V–I',
        caption: "Ohm's Law 3D circuit with live voltage/resistance sliders, Knife Switch, and real-time V–I plot.",
      },
      {
        src: labLibrary,
        label: 'Lab Library',
        caption: 'Experiment Library featuring Physics, Chemistry, and Biology 3D lab modules with category filters.',
      },
      {
        src: labPhysicsCircuit,
        label: 'Circuit Wiring',
        caption: 'Guided 3D terminal wiring mode showing series/parallel checks and live current telemetry.',
      },
      {
        src: labChemTitration,
        label: 'Chemistry Lab',
        caption: 'Acid–Base titration (HCl vs NaOH) hitting the phenolphthalein rose-pink endpoint at pH 10.79.',
      },
      {
        src: labChemGraph,
        label: 'pH Curve',
        caption: 'Dynamic pH vs added NaOH titration curve plotted live alongside colorimetric excess OH- state.',
      },
      {
        src: labBiology10x,
        label: 'Biology 10×',
        caption: 'Stained chick epithelial cell slide mounted on the 3D microscope with sharp 10× eyepiece view.',
      },
      {
        src: labLabMate,
        label: 'LabMate',
        caption: 'Context-aware client-side LabMate assistant paired with Aim, Theory, and Expected Outcome brief.',
      },
      {
        src: labNotebook,
        label: 'Lab Notebook',
        caption: 'Evaluated Lab Notebook showing 100/100 score breakdown and one-click Generate PDF Report action.',
      },
    ],
  },
  {
    id: 'porsche-911-gt3-showcase',
    index: '03',
    title: 'Porsche 911 GT3 Showcase',
    subtitle: 'Interactive 3D Technical Web Experience',
    category: '3D Web Showcase',
    year: 'Live',
    status: 'Completed',
    featured: true,
    description:
      'An interactive 3D automotive showcase built as a study project to explore Three.js WebGL models, GSAP scroll choreography, and motorsport-inspired interface design.',
    features: [
      'Interactive 360° draggable Three.js WebGL 3D model (car.glb)',
      '7-color paint switcher & Weissach / Clubsport Aero Pack toggle',
      'Wind-tunnel airflow streams & LiDAR laser scan mode',
      '6 camera presets, LED lights toggle & rev keyboard shortcuts',
      '4 interactive 3D hotspot pins inspecting aero & powertrain',
      'Scroll-linked telemetry HUD counters & launch-check preloader',
      'Driving modes switcher & core capabilities architecture view',
      'Track Precision SVG lap telemetry chart & mobile layout',
    ],
    technologies: ['Three.js', 'WebGL', 'GSAP', 'Tailwind CSS', 'Vite'],
    liveUrl: 'https://abhyantu13-stack.github.io/porsche-911-gt3-showcase/',
    repoNote: 'Repository link pending',
    screenshots: [
      {
        src: gt3Airflow,
        label: 'Aero Airflow',
        caption: 'Guards Red paint with Clubsport Pyro Red Aero Pack, Aero camera preset, and live wind-tunnel airflow streams.',
      },
      {
        src: gt3Hero,
        label: '3D Hero',
        caption: 'Weissach Spec interactive 360° 3D showcase with 4 clickable hotspot pins, specs card, and bottom control dock.',
      },
      {
        src: gt3Lock,
        label: 'Telemetry Lock',
        caption: 'Top-rear 3D camera lock highlighting the swan-neck wing alongside scroll-animated performance counters.',
      },
      {
        src: gt3Modes,
        label: 'Driving Modes',
        caption: '4-tab telemetry profile switcher (Track, Nürburgring, Road Comfort, Telemetry AI) with side profile card.',
      },
      {
        src: gt3Caps,
        label: 'Capabilities',
        caption: 'Interactive 3-tab engineering breakdown paired with a clean system architecture diagram.',
      },
      {
        src: gt3Software,
        label: 'Track Software',
        caption: 'Dark-themed Track Precision telemetry section featuring an SVG Nürburgring lap analysis chart.',
      },
    ],
  },
  {
    id: 'pc-health-analyzer',
    index: '04',
    title: 'PC Health & Performance Analyzer',
    subtitle: 'Windows Desktop Utility',
    category: 'Desktop Software',
    year: 'In Progress',
    status: 'In Progress',
    description:
      'A desktop application being developed to help users review PC health and monitor system performance with local SQLite telemetry history and diagnostic checks.',
    features: [
      'Real-time CPU, RAM, GPU & Disk I/O dashboard',
      'Local SQLite performance history & snapshots',
      'Threshold-based PC health analysis & advisories',
      'System information & storage overview (specs blurred)',
      'Configurable refresh intervals & alert thresholds',
    ],
    technologies: ['C#', '.NET Framework 4.8', 'PowerShell', 'SQLite'],
    repoNote: 'Repository link pending',
    screenshots: [
      {
        src: pcDashboard,
        label: 'Dashboard',
        caption: 'Real-time utilization overview, alerts, and trend graph (RAM/storage sizes masked).',
      },
      {
        src: pcHistory,
        label: 'History',
        caption: 'Historical performance chart and recorded telemetry snapshots stored locally in SQLite.',
      },
      {
        src: pcAnalysis,
        label: 'Diagnostics',
        caption: 'Threshold-based health scan findings with warning/critical advisories (memory sizes masked).',
      },
      {
        src: pcSysinfo,
        label: 'System Info',
        caption: 'Hardware, OS, and logical storage drives view (specs and storage masked for privacy).',
      },
      {
        src: pcSettings,
        label: 'Settings',
        caption: 'Monitoring intervals, alert thresholds, and local SQLite preferences (user path masked).',
      },
    ],
  },
];

export const BEHIND_THE_WORK: BehindWorkItem[] = [
  {
    id: 'bw-01',
    index: '01',
    src: ffDashboard,
    caption: 'Daily focus command center',
    sublabel: 'FocusFlow · Dashboard layout',
    projectId: 'focusflow',
    screenshotIndex: 0,
  },
  {
    id: 'bw-02',
    index: '02',
    src: labPhysicsGraph,
    caption: '3D circuit wiring & live V–I plot',
    sublabel: 'LabSphere · Virtual Physics Lab',
    projectId: 'labsphere',
    screenshotIndex: 0,
  },
  {
    id: 'bw-03',
    index: '03',
    src: gt3Airflow,
    caption: '3D WebGL model & wind-tunnel aero',
    sublabel: 'Porsche 911 GT3 · Three.js study',
    projectId: 'porsche-911-gt3-showcase',
    screenshotIndex: 0,
  },
  {
    id: 'bw-04',
    index: '04',
    src: pcDashboard,
    caption: 'Live resource telemetry & alerts',
    sublabel: 'PC Health · Dashboard',
    projectId: 'pc-health-analyzer',
    screenshotIndex: 0,
  },
];

export const CERTIFICATES: CertificateItem[] = [
  {
    id: 'nptel-java',
    title: 'Programming In Java',
    issuer: 'NPTEL · IIT Kharagpur',
    date: 'Jul–Oct 2025',
    highlight: 'Elite · 83%',
    credentialId: 'NPTEL25CS110S355900687',
    image: certNptelJava,
    featured: true,
  },
  {
    id: 'ibm-internship',
    title: 'AICTE | IBM SkillsBuild Gen AI & Cloud Computing Internship | BharatCares',
    issuer: 'IBM SkillsBuild · AICTE',
    date: '28 Jun 2026',
    highlight: 'Internship',
    credentialId: 'PLAN-0E0A390A619F',
    image: certIbmInternship,
    featured: true,
  },
  {
    id: 'stack-wars',
    title: 'STACK WARS — Online Web Development Competition',
    issuer: 'AWH Engineering College · IEDC AWH',
    date: 'Competition',
    highlight: 'Achievement',
    image: certStackWars,
    featured: true,
  },
  {
    id: 'sattva-gemini-bharat',
    title: 'Gemini for Bharat Challenge',
    issuer: 'Sattva Human · Google for Education',
    date: 'Challenge',
    highlight: 'Participation',
    image: certGeminiBharat,
    featured: true,
  },
  {
    id: 'ibm-intro-genai',
    title: 'Introduction to Generative AI',
    issuer: 'IBM SkillsBuild',
    date: '28 Jun 2026',
    highlight: '4 hrs',
    credentialId: 'ALM-COURSE_4058859',
    image: certIbmIntroGenai,
  },
  {
    id: 'ibm-getting-started',
    title: 'Getting Started with Generative AI',
    issuer: 'IBM SkillsBuild',
    date: '14 Jun 2026',
    highlight: 'Digital Credential',
    credentialId: 'PLAN-BAEFCCAAD520',
    image: certIbmGettingStarted,
  },
  {
    id: 'ibm-exploring-ai',
    title: 'Exploring Artificial Intelligence',
    issuer: 'IBM SkillsBuild',
    date: '28 Jun 2026',
    highlight: '1 hr 30 mins',
    credentialId: 'ALM-COURSE_3825247',
    image: certIbmExploringAi,
  },
  {
    id: 'ibm-llms',
    title: 'Introduction to Large Language Models',
    issuer: 'IBM SkillsBuild',
    date: '14 Jun 2026',
    highlight: '1 hr 30 mins',
    credentialId: 'ALM-COURSE_4058915',
    image: certIbmLlms,
  },
  {
    id: 'ibm-ethical',
    title: 'Ethical Considerations for Generative AI',
    issuer: 'IBM SkillsBuild',
    date: '14 Jun 2026',
    highlight: '1 hr 30 mins',
    credentialId: 'ALM-COURSE_4058916',
    image: certIbmEthical,
  },
  {
    id: 'ibm-intelligence',
    title: 'The Intelligence Behind AI',
    issuer: 'IBM SkillsBuild',
    date: '22 Jun 2026',
    highlight: '1 hr 10 mins',
    credentialId: 'ALM-COURSE_3955163',
    image: certIbmIntelligence,
  },
  {
    id: 'ibm-foundations',
    title: 'Foundations in Generative AI',
    issuer: 'IBM SkillsBuild',
    date: '14 Jun 2026',
    highlight: '1 hr',
    credentialId: 'ALM-COURSE_3955079',
    image: certIbmFoundations,
  },
  {
    id: 'ibm-bob',
    title: 'Lab: Troubleshoot Your Code Using IBM Bob',
    issuer: 'IBM SkillsBuild',
    date: '27 Jun 2026',
    highlight: '30 mins',
    credentialId: 'ALM-COURSE_4071307',
    image: certIbmBob,
  },
  {
    id: 'ibm-routine',
    title: 'Using Prompting Techniques to Organize a Daily Work and Personal Routine',
    issuer: 'IBM SkillsBuild',
    date: '19 Jun 2026',
    highlight: '10 mins',
    credentialId: 'ALM-COURSE_4063811',
    image: certIbmRoutine,
  },
  {
    id: 'ibm-linkedin',
    title: 'Using Prompt Writing Techniques to Craft a LinkedIn Profile',
    issuer: 'IBM SkillsBuild',
    date: '14 Jun 2026',
    highlight: '10 mins',
    credentialId: 'ALM-COURSE_4063513',
    image: certIbmLinkedin,
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'programming',
    index: '01',
    title: 'Programming Languages',
    skills: ['C', 'C++', 'C#', 'Python', 'Java', 'Ruby'],
  },
  {
    id: 'web',
    index: '02',
    title: 'Web Development',
    skills: ['HTML', 'CSS', 'JavaScript', 'JSP'],
  },
  {
    id: 'databases_backend',
    index: '03',
    title: 'Databases & Backend',
    skills: ['MySQL', 'Microsoft SQL Server', '.NET Framework'],
  },
  {
    id: 'tools',
    index: '04',
    title: 'Tools',
    skills: ['Git', 'GitHub', 'VS Code', 'Visual Studio', 'NetBeans'],
  },
  {
    id: 'learning',
    index: '05',
    title: 'Currently Learning',
    isLearning: true,
    skills: ['React', 'ASP.NET', 'PHP'],
  },
];

export const TIMELINE: TimelineEntry[] = [
  {
    id: 'imca',
    kind: 'education',
    period: 'Present · Est. 2028',
    title: 'Integrated Master of Computer Applications (IMCA)',
    organization: 'DiST · Kerala, India',
    detail:
      'Currently in the 3rd Year, building foundations across software engineering, web development, databases, and object-oriented programming.',
  },
  {
    id: 'ibm-internship-entry',
    kind: 'certificate',
    period: '28 Jun 2026',
    title: 'AICTE | IBM SkillsBuild Gen AI & Cloud Computing Internship',
    organization: 'IBM SkillsBuild · BharatCares',
    detail:
      'Completed the internship program along with 10 supporting IBM SkillsBuild AI, LLM, prompting, and debugging certificates.',
    certificateId: 'ibm-internship',
  },
  {
    id: 'nptel-java-entry',
    kind: 'certificate',
    period: 'Jul–Oct 2025',
    title: 'NPTEL Elite — Programming In Java (83%)',
    organization: 'IIT Kharagpur · Swayam',
    detail:
      '12-week course completed with a consolidated score of 83% (24.63/25 assignments, 58.5/75 proctored exam).',
    certificateId: 'nptel-java',
  },
  {
    id: 'gemini-bharat-entry',
    kind: 'certificate',
    period: 'Challenge',
    title: 'Gemini for Bharat Challenge — Certificate of Participation',
    organization: 'Sattva Human · Google for Education',
    detail:
      'Attended the Gemini for Bharat Challenge conducted by Sattva Human in collaboration with Google for Education.',
    certificateId: 'sattva-gemini-bharat',
  },
  {
    id: 'stack-wars-entry',
    kind: 'achievement',
    period: 'Competition',
    title: 'STACK WARS — Online Web Development Competition',
    organization: 'AWH Engineering College · IEDC AWH',
    detail: 'Certificate of Achievement for participating in the STACK WARS web development competition.',
    certificateId: 'stack-wars',
  },
  {
    id: 'coordinator',
    kind: 'achievement',
    period: 'College Leadership',
    title: 'Former Coordinator — Programming Competition',
    organization: 'DiST',
    detail:
      'Coordinated the college programming competition, working alongside peers to organize participants and keep the event running smoothly.',
  },
  {
    id: 'hackathons',
    kind: 'achievement',
    period: 'Team Builds',
    title: 'Active Hackathon Participant',
    organization: 'College & Online',
    detail:
      'Regularly participates in hackathons, practicing rapid problem-solving, collaboration, and turning ideas into working prototypes under tight timelines.',
  },
];

export const PROCESS_STAGES: ProcessStage[] = [
  { index: '01', title: 'Discover', summary: 'Understand the problem and requirements.' },
  { index: '02', title: 'Plan', summary: 'Decide features, technologies, and structure.' },
  { index: '03', title: 'Design', summary: 'Create the interface and user experience.' },
  { index: '04', title: 'Develop', summary: 'Implement, experiment, and test thoroughly.' },
  { index: '05', title: 'Deliver', summary: 'Finalize, document, and launch the project.' },
];

export const NAV_ITEMS = [
  { id: 'home', label: 'Index' },
  { id: 'about', label: 'About' },
  { id: 'behind', label: 'Behind' },
  { id: 'work', label: 'Work' },
  { id: 'skills', label: 'Skills' },
  { id: 'journey', label: 'Journey' },
  { id: 'contact', label: 'Contact' },
] as const;
