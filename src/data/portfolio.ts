export interface SkillItem {
  name: string;
  description: string;
  slug?: string; // simple-icons slug
  color: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  accent: string;
  items: SkillItem[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  year: string;
  majorOrGroup: string;
  board?: string;
  result: string;
  note?: string;
  accent: string;
}

export interface ExperienceItem {
  id: string;
  company: string;
  website: string;
  position: string;
  period: string;
  location: string;
  summary: string;
  responsibilities: string[];
  technologies: string[];
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  group: "Group Projects" | "Personal Projects";
  category: string;
  shortDescription: string;
  fullDescription: string;
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
  previewImage?: string;
  status: string;
  accent: string;
  highlights: string[];
}

export const PERSONAL_INFO = {
  name: "MD SADMANUR ISLAM SHISHIR",
  shortName: "Shishir",
  initials: "SIS",
  title: "Full Stack Developer",
  subtitle: "FULL STACK DEVELOPER · SOFTWARE ENGINEER",
  tagline: "Building modern digital experiences through creativity, technology, and innovation.",
  email: "shishir1290@gmail.com",
  phone: "+8801946432534",
  phoneDisplay: "+880 1946-432534",
  location: "Konabari, Gazipur, Bangladesh",
  github: "https://github.com/shishir1290",
  linkedin: "https://linkedin.com/in/shishir1290/",
  existingSite: "https://shishir1290.netlify.app/",
  cvPath: "/documents/CV.pdf",
  profileImage: "/images/profile/shishir-blazer.jpg",
  intro: [
    "I am a passionate Full Stack Developer focused on building modern, responsive, user-friendly, and scalable web applications. I enjoy solving real-world problems through technology and developing software experiences that combine performance, usability, and clean design.",
    "I work with modern frontend and backend technologies and continuously explore new tools, frameworks, and engineering approaches to improve my development skills.",
  ],
  bioExtended: {
    languages: ["Bangla (Native)", "English (Professional)", "Hindi (Conversational)"],
    interests: ["Travelling", "Watching Anime", "Playing Volleyball", "Real-Time Media Systems"],
    focusAreas: [
      "Full-stack web architecture with Next.js, React, Node.js & NestJS",
      "Real-time communication & streaming (WebRTC, Socket.IO, RTMP, HLS)",
      "Relational & NoSQL databases (PostgreSQL, MySQL, MongoDB)",
    ],
  },
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "frontend",
    title: "Frontend Development",
    subtitle: "Interactive UI, SSR & Responsive Systems",
    accent: "#06B6D4",
    items: [
      { name: "HTML5", description: "Semantic markup and accessible document structure.", slug: "html5", color: "#E34F26" },
      { name: "CSS3", description: "Modern layouts, glassmorphism, animations, and responsive design.", slug: "css", color: "#1572B6" },
      { name: "JavaScript", description: "ES6+ asynchronous patterns and interactive browser logic.", slug: "javascript", color: "#F7DF1E" },
      { name: "TypeScript", description: "Type-safe application architecture across client and server.", slug: "typescript", color: "#3178C6" },
      { name: "Next.js", description: "App Router, SSR/SSG, SEO optimization, and full-stack routes.", slug: "nextdotjs", color: "#F8FAFC" },
      { name: "Tailwind CSS", description: "Utility-first design systems with rapid responsive styling.", slug: "tailwindcss", color: "#06B6D4" },
    ],
  },
  {
    id: "backend",
    title: "Backend Development",
    subtitle: "APIs, Server Architecture & Real-Time",
    accent: "#6366F1",
    items: [
      { name: "Node.js", description: "Event-driven server runtime for scalable APIs and services.", slug: "nodedotjs", color: "#5FA04E" },
      { name: "NestJS", description: "Modular TypeScript backend framework with clean architecture.", slug: "nestjs", color: "#E0234E" },
      { name: "WebRTC", description: "Low-latency peer-to-peer media and data communication.", slug: "webrtc", color: "#333333" },
      { name: "Socket.IO", description: "Bi-directional real-time event communication.", slug: "socketdotio", color: "#F8FAFC" },
    ],
  },
  {
    id: "programming",
    title: "Programming Languages",
    subtitle: "Systems, Concurrency & Backend Services",
    accent: "#A855F7",
    items: [
      { name: "Go", description: "Concurrent network services, WebSockets, and RTMP/Socket servers.", slug: "go", color: "#00ADD8" },
    ],
  },
  {
    id: "database",
    title: "Database",
    subtitle: "Relational, NoSQL & ORM Modeling",
    accent: "#10B981",
    items: [
      { name: "MySQL", description: "Structured relational schemas, joins, and query optimization.", slug: "mysql", color: "#4479A1" },
      { name: "MongoDB", description: "Flexible document-oriented NoSQL storage for modern apps.", slug: "mongodb", color: "#47A248" },
      { name: "PostgreSQL", description: "Enterprise-grade relational database with Prisma & Sequelize.", slug: "postgresql", color: "#4169E1" },
    ],
  },
];

export const ADDITIONAL_KNOWLEDGE = [
  {
    title: "Software Quality Testing",
    description: "Test planning, bug reporting, and verification workflows (e.g., E-Commerce QA reports).",
  },
  {
    title: "Computer Graphics",
    description: "2D/3D rendering pipelines, transformations, and animated environments in C++.",
  },
  {
    title: "Computer-Aided Design",
    description: "Technical drafting and precision spatial modeling using AutoCAD.",
  },
  {
    title: "Malware Analysis",
    description: "Security monitoring, traffic inspection, and threat analysis concepts.",
  },
];

export const EDUCATION_TIMELINE: EducationItem[] = [
  {
    id: "aiub",
    degree: "Bachelor of Science in Computer Science and Engineering",
    institution: "American International University-Bangladesh (AIUB)",
    period: "2020–2024",
    year: "2024",
    majorOrGroup: "Major: Software Engineering",
    result: "CGPA: 3.61 (CV) / 3.60 (About Page)",
    note: "Completed B.Sc. in CSE specializing in Software Engineering, algorithms, web technologies, and computer graphics.",
    accent: "#6366F1",
  },
  {
    id: "hsc",
    degree: "Higher Secondary Certificate (HSC)",
    institution: "Milestone College, Uttara",
    period: "2017–2019",
    year: "2019",
    majorOrGroup: "Group: Science",
    board: "Board: Dhaka",
    result: "GPA: 5.00",
    accent: "#06B6D4",
  },
  {
    id: "ssc",
    degree: "Secondary School Certificate (SSC)",
    institution: "Sristy Academic School, Tangail",
    period: "2015–2017",
    year: "2017",
    majorOrGroup: "Group: Science",
    board: "Board: Dhaka",
    result: "GPA: 5.00",
    accent: "#A855F7",
  },
];

export const EXPERIENCE_LIST: ExperienceItem[] = [
  {
    id: "pakiza",
    company: "Pakiza Software Limited",
    website: "https://pakizasoftware.com/",
    position: "Junior Executive / Full Stack Developer",
    period: "September 2024 – Present",
    location: "Dhanmondi, Dhaka, Bangladesh",
    summary:
      "Contributing to full-stack business and enterprise web applications across frontend interfaces, backend APIs, database workflows, and real-time communication features.",
    responsibilities: [
      "Contributing to web application development across frontend and backend layers.",
      "Working with React and Next.js to build modern, responsive user interfaces.",
      "Developing backend functionality and RESTful APIs with Node.js and NestJS.",
      "Working with MongoDB, PostgreSQL, and MySQL for structured data management.",
      "Building responsive and scalable web solutions tailored to client requirements.",
      "Contributing to client-focused software development and real-time features.",
    ],
    technologies: [
      "React",
      "Next.js",
      "TypeScript",
      "Node.js",
      "NestJS",
      "MongoDB",
      "PostgreSQL",
      "MySQL",
      "Tailwind CSS",
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "vehicle-management-system",
    number: "01",
    title: "Vehicle Management System",
    group: "Group Projects",
    category: "Full-Stack / Business Platform",
    shortDescription:
      "A vehicle management platform developed for managing vehicle-related operations, records, workflows, and business data through a modern web interface.",
    fullDescription:
      "Developed as part of the Pakiza Software Limited team, this production vehicle management platform streamlines vehicle-related operations, records, workflows, and structured business data using Next.js and Golang.",
    technologies: ["Next.js", "Golang", "REST API", "PostgreSQL", "TypeScript"],
    liveUrl: "https://vms.criptonpro.com",
    previewImage: "https://image.thum.io/get/width/1400/crop/850/https://vms.criptonpro.com",
    status: "Production",
    accent: "#00f5d4",
    highlights: [
      "Modern responsive web interface",
      "Full-stack development with Next.js and Go",
      "Structured business data management",
      "Production-oriented application architecture",
    ],
  },
  {
    id: "complete-erp-system",
    number: "08",
    title: "Complete ERP System by Pakiza Software Limited",
    group: "Group Projects",
    category: "Backend / Enterprise Software",
    shortDescription:
      "An enterprise software project for Pakiza Knit, built as part of the software solutions delivered by Pakiza Software Limited.",
    fullDescription:
      "An enterprise ERP solution for Pakiza Knit developed as part of the Pakiza Software Limited engineering team, focusing on scalable backend services and REST APIs built with Go.",
    technologies: ["Go", "Backend Development", "REST API", "Enterprise Software"],
    liveUrl: "https://pakizaknit.pakizasoftware.com/",
    previewImage: "https://image.thum.io/get/width/1400/crop/850/https://pakizaknit.pakizasoftware.com",
    status: "Production",
    accent: "#ff6b8b",
    highlights: [
      "Backend development using Go",
      "Enterprise-focused software solution",
      "Developed as part of the Pakiza Software Limited team",
    ],
  },
  {
    id: "gsocket-io",
    number: "02",
    title: "gsocket.io",
    group: "Personal Projects",
    category: "Open Source / Go Framework",
    shortDescription:
      "A Go implementation of Socket.IO and Engine.IO designed to enable real-time, event-driven communication between Go servers and compatible clients.",
    fullDescription:
      "An open-source Go implementation of Socket.IO v4 and Engine.IO v4 designed to enable real-time, event-driven communication between Go servers and compatible clients.",
    technologies: ["Go", "WebSocket", "Socket.IO v4", "Engine.IO v4", "Real-Time Systems"],
    githubUrl: "https://github.com/shishir1290/gsocketio",
    liveUrl: "https://gsocketio.vercel.app",
    previewImage: "https://image.thum.io/get/width/1400/crop/850/https://gsocketio.vercel.app",
    status: "Open Source",
    accent: "#b892ff",
    highlights: [
      "Socket.IO v4 and Engine.IO v4 compatibility focus",
      "Real-time event-based communication",
      "Go-native server implementation",
      "Open-source developer-focused project",
    ],
  },
  {
    id: "ss-qr-code",
    number: "03",
    title: "SS QR Code",
    group: "Personal Projects",
    category: "Web Utility / Frontend",
    shortDescription:
      "A lightweight QR code generation web application that provides a simple and accessible way to create QR codes from user-provided content.",
    fullDescription:
      "A lightweight QR code generation web application built with Next.js, React, TypeScript, and Tailwind CSS that provides a fast, clean, and accessible workflow for generating QR codes.",
    technologies: ["Next.js", "React", "TypeScript", "QR Code API", "Tailwind CSS"],
    liveUrl: "https://ss-qr-code.vercel.app",
    previewImage: "https://image.thum.io/get/width/1400/crop/850/https://ss-qr-code.vercel.app",
    status: "Live",
    accent: "#4cc9f0",
    highlights: [
      "Simple QR code generation workflow",
      "Clean and responsive user interface",
      "Fast client-focused experience",
      "Deployed on Vercel",
    ],
  },
  {
    id: "sliceflow-vibes",
    number: "04",
    title: "SliceFlow Vibes",
    group: "Personal Projects",
    category: "Full-Stack / Video Processing",
    shortDescription:
      "A video splitting and publishing workflow that helps creators divide long videos into consistently sized clips, prepare them for social platforms, and manage sequential uploads.",
    fullDescription:
      "A creator-focused full-stack video processing platform built with Next.js, React, Node.js, and FFmpeg to split long videos into sequential clips with configurable durations and batch export.",
    technologies: ["Next.js", "React", "Node.js", "FFmpeg", "Video Processing"],
    liveUrl: "https://sliceflowvibes.vercel.app",
    previewImage: "https://image.thum.io/get/width/1400/crop/850/https://sliceflowvibes.vercel.app",
    status: "Live",
    accent: "#ff9f43",
    highlights: [
      "Split long videos into sequential clips",
      "Configurable clip duration and remainder handling",
      "Batch export for generated video segments",
      "Creator-focused workflow for social publishing",
    ],
  },
  {
    id: "peerdrops",
    number: "05",
    title: "PeerDrops",
    group: "Personal Projects",
    category: "Web App / Peer-to-Peer Sharing",
    shortDescription:
      "A browser-based file-sharing experience designed to make sending files between devices simple, fast, and convenient without relying on a traditional cloud-drive workflow.",
    fullDescription:
      "A browser-based peer-to-peer file-sharing web application powered by WebRTC, Next.js, React, TypeScript, and Tailwind CSS for direct device-to-device transfers.",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "WebRTC"],
    liveUrl: "https://shishir-developer.cloud",
    previewImage: "https://image.thum.io/get/width/1400/crop/850/https://shishir-developer.cloud",
    status: "Live",
    accent: "#58d6c5",
    highlights: [
      "Simple file-sharing experience across devices",
      "Peer-to-peer transfer technology",
      "Responsive interface for desktop and mobile",
      "Designed for quick, direct file sharing",
    ],
  },
  {
    id: "driveplay",
    number: "09",
    title: "DrivePlay",
    group: "Personal Projects",
    category: "Web App / Media Player",
    shortDescription:
      "A web-based media platform for browsing and playing video content through a dedicated playback experience.",
    fullDescription:
      "A dedicated browser-based media playback platform designed for browsing and playing video content with a clean, responsive web interface.",
    technologies: ["Web Application", "Media Playback", "Responsive UI"],
    liveUrl: "https://driveplay.netlify.app/",
    previewImage: "https://image.thum.io/get/width/1400/crop/850/https://driveplay.netlify.app",
    status: "Live",
    accent: "#7c9cff",
    highlights: [
      "Dedicated video playback experience",
      "Browser-based media access",
      "Responsive web interface",
    ],
  },
  {
    id: "live-streaming-platform",
    number: "06",
    title: "Live Streaming Platform",
    group: "Personal Projects",
    category: "Full-Stack / Real-Time",
    shortDescription:
      "A scalable live streaming application with RTMP ingestion, HLS playback, real-time viewer interaction, and dynamic quality switching.",
    fullDescription:
      "A scalable live streaming application featuring RTMP ingestion, FFmpeg transcoding to HLS playback, WebRTC low-latency mode, Nginx media server integration, and Socket.IO real-time viewer chat.",
    technologies: ["Next.js", "Node.js", "RTMP", "HLS", "WebRTC", "Socket.io", "FFmpeg"],
    status: "Completed",
    accent: "#ff6b8b",
    highlights: [
      "RTMP to HLS transcoding",
      "Real-time chat",
      "WebRTC low-latency mode",
      "Nginx media server",
    ],
  },
  {
    id: "enterprise-ecommerce-platform",
    number: "07",
    title: "Enterprise E-Commerce Platform",
    group: "Personal Projects",
    category: "Full-Stack / E-Commerce",
    shortDescription:
      "A comprehensive e-commerce solution with multi-vendor support, advanced filtering, inventory management, and a custom admin dashboard.",
    fullDescription:
      "A comprehensive multi-vendor e-commerce platform built with Next.js, Node.js, PostgreSQL, Prisma, Tailwind CSS, and TypeScript featuring advanced product search, real-time inventory, and admin analytics.",
    technologies: ["Next.js", "Node.js", "PostgreSQL", "Prisma", "Tailwind CSS", "TypeScript"],
    status: "Production",
    accent: "#f8961e",
    highlights: [
      "Multi-vendor architecture",
      "Advanced product search",
      "Real-time inventory",
      "Admin analytics",
    ],
  },
];

