export type SkillLevel = 'comfortable' | 'learning';

export interface SkillItem {
  id: string;
  name: string;
  level: SkillLevel;
  area: string;
  note: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  status: string;
  summary: string;
  details: string;
  focusAreas: string[];
  stack: string[];
  image: string;
  imageAlt: string;
  linkLabel?: string;
  linkHref?: string;
  isPlaceholder?: boolean;
}

export interface GoalMilestone {
  id: string;
  step: string;
  timeframe: string;
  title: string;
  description: string;
}

/**
 * Edit this file to update Anushka's contact email, bio, skills, or projects.
 * Replace EMAIL_PLACEHOLDER with a real email address before publishing.
 */
export const PROFILE = {
  name: 'Anushka',
  greeting: "Hi, I'm Anushka",
  roleLine: 'Aspiring Software Engineer | CSE Student | Web Developer',
  heroIntro:
    'I love building digital experiences, exploring technology, and turning ideas into real-world projects.',
  location: 'Vaishali, Bihar, India',
  college: 'Government Polytechnic Vaishali',
  degree: 'Diploma in Computer Science Engineering',
  graduationYear: '2027',
  email: '[YOUR EMAIL]',
  githubUrl: 'https://github.com/MissAnushka12',
  githubHandle: 'MissAnushka12',
  linkedinUrl: 'https://www.linkedin.com/in/anushka-kumari-rit85/',
  linkedinHandle: 'anushka-kumari-rit85',
  footerLine: 'Designed & Built with curiosity by Anushka.',
  aboutParagraphs: [
    'I am a Computer Science Engineering diploma student at Government Polytechnic Vaishali, Bihar, expected to graduate in 2027.',
    'My curiosity sits at the intersection of software engineering, modern web development, and structured problem-solving. I enjoy learning how systems work underneath the surface and turning early concepts into clean, practical interfaces.',
    'Beyond coursework, I am actively building my foundation for open-source contributions and exploring the fundamentals of Artificial Intelligence so I can grow into a thoughtful, well-rounded Software Engineer.',
  ],
  interests: [
    'Software Engineering',
    'Web Development',
    'Problem Solving',
    'Open Source',
    'Artificial Intelligence',
  ],
} as const;

export const SKILLS: readonly SkillItem[] = [
  {
    id: 'html',
    name: 'HTML',
    level: 'comfortable',
    area: 'Web Structure',
    note: 'Semantic markup, accessible document structure, and clean page layouts.',
  },
  {
    id: 'css',
    name: 'CSS',
    level: 'comfortable',
    area: 'Styling & Layout',
    note: 'Responsive layouts with Flexbox, Grid, typography, and modern transitions.',
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    level: 'comfortable',
    area: 'Core Web Logic',
    note: 'Interactive interfaces, DOM manipulation, and asynchronous fundamentals.',
  },
  {
    id: 'cpp',
    name: 'C++',
    level: 'comfortable',
    area: 'Problem Solving',
    note: 'Core programming logic, object-oriented basics, and algorithmic practice.',
  },
  {
    id: 'git',
    name: 'Git & GitHub',
    level: 'comfortable',
    area: 'Version Control',
    note: 'Branches, commits, pull requests, and preparing for open-source workflows.',
  },
  {
    id: 'python',
    name: 'Python',
    level: 'learning',
    area: 'Scripting & AI Foundations',
    note: 'Exploring clean scripting, automation concepts, and future AI tooling.',
  },
  {
    id: 'java',
    name: 'Java',
    level: 'learning',
    area: 'Object-Oriented Systems',
    note: 'Strengthening structured object-oriented design and core language fundamentals.',
  },
  {
    id: 'nodejs',
    name: 'Node.js',
    level: 'learning',
    area: 'Backend Runtime',
    note: 'Learning server-side JavaScript, routing fundamentals, and REST API design.',
  },
  {
    id: 'mongodb',
    name: 'MongoDB',
    level: 'learning',
    area: 'Database',
    note: 'Exploring document data modeling and connecting databases to web applications.',
  },
] as const;

export const PROJECTS: readonly ProjectItem[] = [
  {
    id: 'shopnest',
    index: '01',
    title: 'ShopNest',
    subtitle: 'Local Shopkeeper & Customer Platform',
    status: 'Ongoing Project',
    summary:
      'An ongoing web platform concept focused on connecting neighborhood shopkeepers and local customers through a clearer digital experience.',
    details:
      'ShopNest is currently in active planning and development as a learning project. The goal is to explore how small local businesses and nearby shoppers can interact more smoothly on the web without unnecessary complexity. Features and architecture are evolving steadily as my full-stack skills grow.',
    focusAreas: [
      'Exploring clear flows for both shopkeepers and customers',
      'Practicing responsive frontend structure and navigation',
      'Preparing backend and database foundations with Node.js and MongoDB',
    ],
    stack: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'MongoDB'],
    image: '/src/assets/images/project_shopnest_1798207840609.jpg',
    imageAlt: 'Dark architectural glass pavilions linked by subtle blue and violet light pathways',
  },
  {
    id: 'portfolio',
    index: '02',
    title: 'Personal Portfolio',
    subtitle: 'Interactive 3D Developer Website',
    status: 'Live Here',
    summary:
      'This portfolio website itself—built to present my academic background, technical direction, ongoing projects, and engineering goals.',
    details:
      'Designed as a focused, recruiter-friendly space that combines clean typography, accessible navigation, subtle motion, and an interactive Three.js 3D centerpiece. The codebase is organized around reusable components and a centralized data file so new projects and updates stay simple to add.',
    focusAreas: [
      'Lightweight Three.js procedural sculpture with pointer parallax',
      'Accessible layout, keyboard navigation, and responsive design',
      'Modular React + TypeScript architecture with clean data separation',
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Three.js', 'Framer Motion'],
    image: '/src/assets/images/project_portfolio_1798207842324.jpg',
    imageAlt: 'Minimalist translucent obsidian prisms framed by brushed titanium orbital rings',
    linkLabel: 'View GitHub Profile',
    linkHref: 'https://github.com/MissAnushka12',
  },
  {
    id: 'future-slot',
    index: '03',
    title: 'Future Projects',
    subtitle: 'Reserved for Upcoming Builds',
    status: 'Coming Soon',
    summary:
      'A dedicated space for upcoming web applications, open-source contributions, and AI experiments as I continue learning.',
    details:
      'Rather than filling this gallery with invented projects, this slot stays intentionally open for real work still ahead. As new builds reach a shareable stage, they will be added here directly from the portfolio data configuration.',
    focusAreas: [
      'Open-source pull requests and collaborative codebases',
      'Full-stack web applications using JavaScript, Node.js, and MongoDB',
      'Early explorations in Python and Artificial Intelligence',
    ],
    stack: ['Open Source', 'Full-Stack Web', 'Python & AI'],
    image: '/src/assets/images/project_future_1798207838734.jpg',
    imageAlt: 'Minimalist geometric obsidian planes emerging from a deep navy horizon with violet rim light',
    isPlaceholder: true,
  },
] as const;

export const EDUCATION = {
  degree: 'Diploma in Computer Science Engineering',
  institution: 'Government Polytechnic Vaishali',
  location: 'Vaishali, Bihar',
  expectedGraduation: '2027',
  description:
    'Building core foundations in computer science fundamentals, programming languages, web technologies, and practical problem-solving through coursework and self-driven study.',
  courseworkFocus: [
    'Programming & Logic Building',
    'Web Technologies',
    'Data Structures & Problem Solving',
    'Database Fundamentals',
  ],
} as const;

export const GOALS: readonly GoalMilestone[] = [
  {
    id: 'foundations',
    step: '01',
    timeframe: 'Now',
    title: 'Strengthen Engineering Foundations',
    description:
      'Deepening fluency across C++, JavaScript, Python, Java, Node.js, and MongoDB while building real projects step by step.',
  },
  {
    id: 'opensource',
    step: '02',
    timeframe: '2026',
    title: 'Contribute to Open Source',
    description:
      'Using Git and GitHub workflows daily to read real-world repositories, fix beginner-friendly issues, and collaborate with developer communities.',
  },
  {
    id: 'gsoc',
    step: '03',
    timeframe: '2027 Target',
    title: 'Participate in GSoC 2027',
    description:
      'Preparing consistently toward Google Summer of Code 2027 alongside completing my Computer Science Engineering diploma.',
  },
  {
    id: 'engineer',
    step: '04',
    timeframe: 'Ahead',
    title: 'Grow as a Software Engineer',
    description:
      'Combining strong fundamentals, web development craft, and curiosity about Artificial Intelligence to build meaningful software.',
  },
] as const;
