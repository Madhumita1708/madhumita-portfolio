export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  category: string;
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  description: string;
  tags: string[];
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  category: 'Oracle' | 'AWS' | 'AI & Data' | 'Coding' | 'Security & Core';
  badgeColor: string;
}

export interface SkillCategory {
  title: string;
  bgColor: string;
  textColor: string;
  borderColor: string;
  skills: string[];
}

export const PERSONAL_INFO = {
  name: "Madhumita UL",
  roles: [
    "AI-First Product Experiences",
    "User-Centric Web & Mobile Interfaces",
    "Real-World Intelligent Systems",
    "Cloud & IoT Solutions"
  ],
  roleShort: "IT Graduate | User-Centric Web & Mobile Designer | AI-First Product Developer",
  location: "Chennai, Tamil Nadu, India",
  email: "madhumita170804@gmail.com",
  phone: "+91 9840830393",
  education: {
    degree: "B.Tech Information Technology Graduate",
    institution: "Panimalar Engineering College",
    period: "Graduated: 2026",
    gpa: "CGPA: 8.07",
    award: "Best Coordinator Award, IEEE Student Branch"
  },
  bio: "Highly driven B.Tech IT Graduate with a passion for solving real-world problems by designing user-centric digital experiences that create meaningful impact. I thrive on understanding user needs, identifying pain points, and transforming complex ideas into simple, intuitive, and engaging web and mobile applications. Specializing in AI-first product design, I love exploring how artificial intelligence can make products smarter, faster, and more helpful. I believe great design is more than aesthetics—it is about understanding people, solving meaningful problems, and delivering collaborative, practical experiences that users genuinely enjoy.",
  passions: [
    {
      title: "User-Centric Philosophy",
      desc: "Deeply passionate about diving into user psychology and workflow analysis. I bridge the gap between heavy technical architectures and the end-user by crafting highly intuitive, accessible, and delightful touchpoints.",
      accent: "bg-[#C9B8FF]/15 text-[#4C3B8A] dark:text-[#E2DCFF]"
    },
    {
      title: "AI-First Experience Design",
      desc: "Exploring the boundary of how intelligence redefines human-computer interaction. Focused on making complex systems smarter, creating natural conversational layouts, and reducing cognitive load through smart assistive workflows.",
      accent: "bg-[#B8F2E6]/20 text-[#1C5E51] dark:text-[#CFFFF6]"
    },
    {
      title: "Cross-Functional Synergy",
      desc: "An active communicator who thrives in agile squads. I collaborate seamlessly across product management, UX design, and engineering teams to transform concepts into production-grade solutions that solve real customer struggles.",
      accent: "bg-[#FFD9B3]/20 text-[#7A4515] dark:text-[#FFEAD6]"
    }
  ]
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Programming & UX Design",
    bgColor: "bg-[#C9B8FF]/15 dark:bg-[#C9B8FF]/10",
    textColor: "text-[#4C3B8A] dark:text-[#E2DCFF]",
    borderColor: "border-[#C9B8FF]/40 dark:border-[#C9B8FF]/20",
    skills: ["Java", "Python", "JavaScript", "SQL", "C++", "C#", "HTML5/CSS3", "User-Centric UI/UX", "Mobile-First Design"]
  },
  {
    title: "Frameworks, Cloud & AI Workflows",
    bgColor: "bg-[#B8F2E6]/20 dark:bg-[#B8F2E6]/10",
    textColor: "text-[#1C5E51] dark:text-[#CFFFF6]",
    borderColor: "border-[#B8F2E6]/40 dark:border-[#B8F2E6]/20",
    skills: ["Flask", "Next.js", "AWS Cloud", "Oracle Cloud (OCI)", "ServiceNow", "VS Code", "AI-First Architectures"]
  },
  {
    title: "Databases & Product Engineering",
    bgColor: "bg-[#FFD9B3]/20 dark:bg-[#FFD9B3]/10",
    textColor: "text-[#7A4515] dark:text-[#FFEAD6]",
    borderColor: "border-[#FFD9B3]/40 dark:border-[#FFD9B3]/20",
    skills: ["MySQL", "MongoDB", "RDBMS", "Microservices", "API Gateways", "Cybersecurity", "OOP", "Agile Collaboration"]
  }
];

export const PROJECTS: Project[] = [
  {
    id: "vision-guide",
    title: "Vision Guide",
    subtitle: "Assistive Wearable AI Companion",
    description: "An AI-first product experience built as a mobile-friendly web interface to enhance independence for visually impaired users. Employs real-time video analysis and voice-assistant workflows powered by the Gemini API, mapping instant computer vision updates into accessible auditory alerts that solve real-world mobility challenges.",
    tags: ["Python", "Next.js", "Gemini API", "Supabase", "User-Centric Design", "Hardware Integration"],
    category: "AI/ML & Hardware"
  },
  {
    id: "agrotech",
    title: "AgroTech",
    subtitle: "AI-Powered Precision Agriculture",
    description: "A mobile-first precision agriculture platform designed with intuitive, user-centric interfaces to make complex multi-sensor data immediately digestible for farmers. Built-in CNN disease diagnostics and localized weather APIs sync to automate smart irrigation, translating complex machine learning into simple real-world solutions.",
    tags: ["Java", "CNN Models", "Weather API", "IoT Sensors", "Mobile Experience"],
    category: "IoT & Deep Learning"
  },
  {
    id: "recipegenie",
    title: "RecipeGenie",
    subtitle: "AI Culinary Assistant",
    description: "An AI-powered culinary companion designed around interactive, step-by-step user workflows. Integrates computer vision food recognition and voice-guided cooking assist into a highly responsive web interface, collaborating with local price databases to make intelligent meal-prep accessible to everyone.",
    tags: ["Python", "Computer Vision", "HTML5", "CSS3", "Voice Synthesis", "User-Centric UX"],
    category: "AI/ML & Web"
  },
  {
    id: "embedded-systems",
    title: "Embedded Systems Integration",
    subtitle: "Multi-Sensor IoT Telemetry Build",
    description: "A hardware-software build leveraging an Arduino microcontroller. Maps live telemetry from DHT11 sensors, ultrasonic distance sensors, and GPS modules into a unified layout, establishing clean data pipelines to solve remote environmental monitoring and coordinates mapping in real-time.",
    tags: ["Arduino", "C++", "Sensors", "GPS Module", "LCD Interface"],
    category: "Hardware & IoT"
  },
  {
    id: "immersive-aero",
    title: "Immersive Analytics for Real-Time Aero Systems",
    subtitle: "IoT & AR Aircraft Monitoring Platform",
    description: "An Augmented Reality (AR) aircraft monitoring system displaying real-time flight telemetry and core health indicators in a 3D overlay space. Moves telemetry from abstract dashboards to direct, user-centric 3D model overlays. Solves real-world avionics diagnostic bottlenecks by mapping live multi-sensor data directly onto corresponding physical aircraft coordinate points.",
    tags: ["Arduino Uno", "ESP8266 WiFi", "IoT Sensors", "AR Visualizations", "Three.js", "WebXR"],
    category: "IoT & AR Visualization"
  }
];

export const EXPERIENCES: Experience[] = [
  {
    id: "exp-1",
    role: "ServiceNow Virtual Intern",
    company: "ServiceNow Academy",
    period: "Oct 2025",
    description: "Explored advanced Agentic AI integrations to construct AI-first workspace workflows. Collaborated with simulated product teams to translate technical requirements into automated test suites using the ServiceNow Automated Test Framework (ATF), optimizing user-centric platform journeys.",
    tags: ["Agentic AI", "ServiceNow", "ATF Testing", "Cross-Functional Collaboration"]
  },
  {
    id: "exp-2",
    role: "Data Science Intern",
    company: "DLK Career Development",
    period: "June 2024",
    description: "Partnered closely with engineering and analyst departments to process high-dimensional datasets. Transformed complex ML model predictions into user-centric web/mobile dashboards, bridging the gap between product requirements and hard engineering data to solve practical business bottlenecks.",
    tags: ["Data Science", "Python", "UX Visualization", "Agile Teams"]
  },
  {
    id: "exp-3",
    role: "Green Skills Academy Participant",
    company: "1M1B Foundation & Salesforce",
    period: "May 2025",
    description: "Collaborated in an intensive, cross-functional lab of product leads and engineering squads. Prototyped technology-driven climate solutions on Salesforce Cloud, designing high-fidelity mobile layouts that solve real-world sustainability and community tracking challenges.",
    tags: ["Sustainability", "Salesforce", "User-Centric Layouts", "SaaS Prototyping"]
  }
];

export const CERTIFICATIONS: Certification[] = [
  {
    id: "cert-1",
    title: "OCI 2025 Certified Data Science Professional",
    issuer: "Oracle",
    category: "Oracle",
    badgeColor: "bg-[#FFD9B3] text-[#7A4515] border-[#FFD9B3]"
  },
  {
    id: "cert-2",
    title: "OCI 2025 Certified Generative AI Professional",
    issuer: "Oracle",
    category: "Oracle",
    badgeColor: "bg-[#FFD9B3] text-[#7A4515] border-[#FFD9B3]"
  },
  {
    id: "cert-3",
    title: "AWS Certified Developer – Associate (Domains 1–4)",
    issuer: "Amazon Web Services",
    category: "AWS",
    badgeColor: "bg-[#BFE1FF] text-[#1B426B] border-[#BFE1FF]"
  },
  {
    id: "cert-4",
    title: "Cloud Practitioner Essentials",
    issuer: "Amazon Web Services",
    category: "AWS",
    badgeColor: "bg-[#BFE1FF] text-[#1B426B] border-[#BFE1FF]"
  },
  {
    id: "cert-5",
    title: "EY & Microsoft AI Skills Passport",
    issuer: "EY / Microsoft",
    category: "AI & Data",
    badgeColor: "bg-[#C9B8FF] text-[#4C3B8A] border-[#C9B8FF]"
  },
  {
    id: "cert-6",
    title: "Infosys Machine Learning Foundation",
    issuer: "Infosys Springboard",
    category: "AI & Data",
    badgeColor: "bg-[#C9B8FF] text-[#4C3B8A] border-[#C9B8FF]"
  },
  {
    id: "cert-7",
    title: "TCS iON AI for Real World Applications",
    issuer: "TCS iON",
    category: "AI & Data",
    badgeColor: "bg-[#C9B8FF] text-[#4C3B8A] border-[#C9B8FF]"
  },
  {
    id: "cert-8",
    title: "Infosys Intro to Data Science & NLP",
    issuer: "Infosys Springboard",
    category: "AI & Data",
    badgeColor: "bg-[#C9B8FF] text-[#4C3B8A] border-[#C9B8FF]"
  },
  {
    id: "cert-9",
    title: "HackerRank SQL (Basic, Intermediate, Advanced)",
    issuer: "HackerRank",
    category: "Coding",
    badgeColor: "bg-[#B8F2E6] text-[#1C5E51] border-[#B8F2E6]"
  },
  {
    id: "cert-10",
    title: "HackerRank Python (Basic)",
    issuer: "HackerRank",
    category: "Coding",
    badgeColor: "bg-[#B8F2E6] text-[#1C5E51] border-[#B8F2E6]"
  },
  {
    id: "cert-11",
    title: "HackerRank Java (Basic)",
    issuer: "HackerRank",
    category: "Coding",
    badgeColor: "bg-[#B8F2E6] text-[#1C5E51] border-[#B8F2E6]"
  },
  {
    id: "cert-12",
    title: "HackerRank CSS (Basic)",
    issuer: "HackerRank",
    category: "Coding",
    badgeColor: "bg-[#B8F2E6] text-[#1C5E51] border-[#B8F2E6]"
  },
  {
    id: "cert-13",
    title: "FutureSkills Prime Cybersecurity Fundamentals",
    issuer: "NASSCOM / MeitY",
    category: "Security & Core",
    badgeColor: "bg-[#FFC2D6] text-[#7A1E37] border-[#FFC2D6]"
  },
  {
    id: "cert-14",
    title: "NPTEL Database Management Systems (DBMS)",
    issuer: "NPTEL",
    category: "Security & Core",
    badgeColor: "bg-[#FFC2D6] text-[#7A1E37] border-[#FFC2D6]"
  },
  {
    id: "cert-15",
    title: "ServiceNow Micro-Certification",
    issuer: "ServiceNow",
    category: "Security & Core",
    badgeColor: "bg-[#FFC2D6] text-[#7A1E37] border-[#FFC2D6]"
  }
];
