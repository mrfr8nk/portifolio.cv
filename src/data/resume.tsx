
import { Icons } from "@/components/icons";
import { HomeIcon, NotebookIcon } from "lucide-react";

import { ReactLight } from "@/components/ui/svgs/reactLight";
import { NextjsIconDark } from "@/components/ui/svgs/nextjsIconDark";
import { Typescript } from "@/components/ui/svgs/typescript";
import { Nodejs } from "@/components/ui/svgs/nodejs";
import { Python } from "@/components/ui/svgs/python";
import { Golang } from "@/components/ui/svgs/golang";
import { Postgresql } from "@/components/ui/svgs/postgresql";
import { Docker } from "@/components/ui/svgs/docker";
import { Kubernetes } from "@/components/ui/svgs/kubernetes";
import { Java } from "@/components/ui/svgs/java";
import { Csharp } from "@/components/ui/svgs/csharp";

export const DATA = {
  // ==========================================
  // PERSONAL INFORMATION
  // ==========================================

  name: "Darrell Mucheri",
  initials: "DM",

  url: "https://www.darrellmucheri.com",

  location: "Chitungwiza, Zimbabwe",

  locationLink:
    "https://www.google.com/maps/place/Chitungwiza",

  description:
    "Software Developer, Founder & Technology Entrepreneur. Building software, AI products, developer tools and digital infrastructure.",

  summary:
    "I'm Darrell Mucheri, a software developer and technology entrepreneur from Zimbabwe. I enjoy turning ideas into real products, solving complex problems and building technology that makes a difference. I'm the founder of Synapex, a technology venture focused on software engineering, AI solutions, SaaS platforms, mobile applications and digital infrastructure. I'm also involved in building Fundo AI, an educational AI assistant designed around Zimbabwe's ZIMSEC curriculum, and SUBZERO MD, a multi-device WhatsApp automation platform. My interests span full-stack development, backend engineering, artificial intelligence, cloud infrastructure, DevOps, networking and entrepreneurship. I enjoy experimenting with emerging technologies and taking projects from an initial idea through architecture, development and deployment. Outside software engineering, I'm involved in technology communities, hackathons and student leadership. I currently study Mathematics, Physics and Chemistry at A-Level at St Mary's High School, where I serve as a Senior Prefect. I believe the best way to learn technology is to build, experiment, collaborate and ship.",

  avatarUrl: "/me.png",

  // ==========================================
  // TECHNICAL SKILLS
  // ==========================================

  skills: [
    // Programming languages
    { name: "JavaScript", icon: Nodejs },
    { name: "TypeScript", icon: Typescript },
    { name: "Python", icon: Python },
    { name: "Java", icon: Java },
    { name: "Go", icon: Golang },
    { name: "C#", icon: Csharp },

    // Frontend development
    { name: "React", icon: ReactLight },
    { name: "Next.js", icon: NextjsIconDark },
    { name: "Vite" },
    { name: "HTML5" },
    { name: "CSS3" },
    { name: "Tailwind CSS" },
    { name: "Jetpack Compose" },

    // Backend development
    { name: "Node.js", icon: Nodejs },
    { name: "Express.js" },
    { name: "REST APIs" },
    { name: "Baileys" },
    { name: "API Integration" },
    { name: "Authentication Systems" },

    // Databases
    { name: "PostgreSQL", icon: Postgresql },
    { name: "MongoDB" },
    { name: "MySQL" },
    { name: "Firebase" },
    { name: "Supabase" },
    { name: "Redis" },

    // DevOps and infrastructure
    { name: "Docker", icon: Docker },
    { name: "Kubernetes", icon: Kubernetes },
    { name: "Linux" },
    { name: "Nginx" },
    { name: "Git" },
    { name: "GitHub" },
    { name: "GitHub Actions" },
    { name: "PM2" },
    { name: "CI/CD" },
    { name: "VPS Management" },

    // Cloud and networking
    { name: "AWS" },
    { name: "Cloudflare" },
    { name: "Cloudflare R2" },
    { name: "Cloudflare DNS" },
    { name: "CDN Infrastructure" },
    { name: "DNS" },
    { name: "Networking" },
    { name: "Vercel" },
    { name: "Render" },

    // Mobile development
    { name: "Kotlin" },
    { name: "Android Development" },
    { name: "Jetpack Compose" },
    { name: "Firebase Authentication" },

    // Artificial intelligence
    { name: "AI Integration" },
    { name: "LLM APIs" },
    { name: "Google Gemini" },
    { name: "OpenAI APIs" },
    { name: "Claude APIs" },
    { name: "AI Automation" },
    { name: "Retrieval Systems" },
  ],

  // ==========================================
  // NAVIGATION
  // ==========================================

  navbar: [
    {
      href: "/",
      icon: HomeIcon,
      label: "Home",
    },
    {
      href: "/blog",
      icon: NotebookIcon,
      label: "Blog",
    },
  ],

  // ==========================================
  // CONTACT INFORMATION
  // ==========================================

  contact: {
    email: "darrelmucheri@gmail.com",

    tel: "+263719646303",

    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/mrfr8nk",
        icon: Icons.github,
        navbar: true,
      },

      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/darrell-mucheri",
        icon: Icons.linkedin,
        navbar: true,
      },

      Website: {
        name: "Personal Website",
        url: "https://www.darrellmucheri.com",
        icon: Icons.globe,
        navbar: true,
      },

      Synapex: {
        name: "Synapex",
        url: "https://synapex.co.zw",
        icon: Icons.globe,
        navbar: false,
      },

      X: {
        name: "X",
        url: "https://x.com/mrfr8nk",
        icon: Icons.x,
        navbar: false,
      },

      email: {
        name: "Send Email",
        url: "mailto:darrelmucheri@gmail.com",
        icon: Icons.email,
        navbar: false,
      },
    },
  },

  // ==========================================
  // WORK & LEADERSHIP EXPERIENCE
  // ==========================================

  work: [
    {
      company: "Synapex",
      href: "https://synapex.co.zw",
      badges: ["Founder"],
      location: "Zimbabwe",
      title: "Founder & Software Developer",
      logoUrl: "/synapex.png",
      start: "2025",
      end: "Present",
      description:
        "Founded Synapex, a technology venture focused on designing, developing and delivering modern digital solutions. Working across software engineering, web development, mobile applications, AI products, SaaS platforms, UI/UX design, automation and digital infrastructure. Responsible for product development, technical architecture, implementation, deployment and exploring opportunities to turn software ideas into sustainable businesses.",
    },

    {
      company: "Fundo Labs",
      href: "https://fundo.ai",
      badges: ["Co-Founder"],
      location: "Zimbabwe",
      title: "Co-Founder & Software Developer",
      logoUrl: "/fundo.png",
      start: "2026",
      end: "Present",
      description:
        "Co-building Fundo AI, an educational technology platform designed to make AI-powered learning accessible to Zimbabwean students. Focused on building a ZIMSEC-aligned educational assistant with AI tutoring, PDF and document analysis, voice-note understanding, image generation and educational project generation. Working on backend architecture, AI integrations, databases, product functionality and subscription-based monetization.",
    },

    {
      company: "SUBZERO MD",
      href: "https://subzero.mrfrankofc.com",
      badges: ["Creator"],
      location: "Remote",
      title: "Creator & Backend Developer",
      logoUrl: "/subzero.png",
      start: "2024",
      end: "Present",
      description:
        "Created and developed SUBZERO MD, a multi-device WhatsApp automation platform built with Node.js and the Baileys library. Worked on command systems, session management, automation, message handling, modular architecture, integrations and production deployment. Maintains and develops the platform while exploring new capabilities and improvements.",
    },

    {
      company: "Independent Software Engineering",
      href: "https://github.com/mrfr8nk",
      badges: ["Independent"],
      location: "Zimbabwe / Remote",
      title: "Software Developer",
      logoUrl: "/me.png",
      start: "2023",
      end: "Present",
      description:
        "Developing independent software projects and experimenting with modern technologies. Experience includes full-stack applications, backend services, APIs, database design, cloud deployments, Docker, Linux administration, VPS infrastructure, Nginx configuration, automation and AI integrations. Focused on building practical systems and improving engineering skills through hands-on development.",
    },

    {
      company: "St Mary's High School",
      href: "",
      badges: ["Leadership"],
      location: "Chitungwiza, Zimbabwe",
      title: "Senior Prefect",
      logoUrl: "/stmarys.png",
      start: "2026",
      end: "Present",
      description:
        "Serving in student leadership at St Mary's High School. Supporting school administration, student coordination, discipline, communication and leadership initiatives while balancing academic responsibilities and technology projects.",
    },
  ],

  // ==========================================
  // EDUCATION
  // ==========================================

  education: [
    {
      school: "St Mary's High School",
      href: "",
      degree:
        "Advanced Level - Mathematics, Physics & Chemistry",
      logoUrl: "/stmarys.png",
      start: "2025",
      end: "Present",
    },
  ],

  // ==========================================
  // PROJECTS
  // ==========================================

  projects: [
    {
      title: "Fundo AI",
      href: "https://fundo.ai",
      dates: "2026 - Present",
      active: true,

      description:
        "An AI-powered educational assistant built to support Zimbabwean students. Designed around the ZIMSEC curriculum, Fundo AI brings together intelligent tutoring, document analysis, voice-note understanding, AI image generation and educational project creation. The platform aims to make quality learning assistance more accessible through conversational AI and WhatsApp.",

      technologies: [
        "JavaScript",
        "Node.js",
        "AI APIs",
        "Google Gemini",
        "MongoDB",
        "WhatsApp",
        "Cloud Infrastructure",
        "PDF Processing",
      ],

      links: [
        {
          type: "Website",
          href: "https://fundo.ai",
          icon: <Icons.globe className="size-3" />,
        },
      ],

      image: "",
      video: "",
    },

    {
      title: "SUBZERO MD",
      href: "https://subzero.mrfrankofc.com",
      dates: "2024 - Present",
      active: true,

      description:
        "A multi-device WhatsApp automation platform designed to provide automated interactions, messaging utilities, command execution and extensible integrations. Built using Node.js and Baileys with a modular architecture. Includes session management, bot commands, automation features and a web-based pairing experience.",

      technologies: [
        "Node.js",
        "JavaScript",
        "Baileys",
        "MongoDB",
        "REST APIs",
        "HTML",
        "CSS",
        "Linux",
        "PM2",
      ],

      links: [
        {
          type: "Website",
          href: "https://subzero.mrfrankofc.com",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "GitHub",
          href: "https://github.com/mrfr8nk",
          icon: <Icons.github className="size-3" />,
        },
      ],

      image: "",
      video: "",
    },

    {
      title: "Synapex",
      href: "https://synapex.co.zw",
      dates: "2025 - Present",
      active: true,

      description:
        "A technology venture focused on building digital products and delivering modern technology solutions. Areas of focus include custom software development, web applications, mobile applications, AI tools, SaaS platforms, UI/UX engineering, WhatsApp automation, cloud infrastructure and school management systems.",

      technologies: [
        "React",
        "TypeScript",
        "JavaScript",
        "Node.js",
        "Python",
        "Supabase",
        "MongoDB",
        "Cloudflare",
        "Vite",
      ],

      links: [
        {
          type: "Website",
          href: "https://synapex.co.zw",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "GitHub",
          href: "https://github.com/mrfr8nk",
          icon: <Icons.github className="size-3" />,
        },
      ],

      image: "",
      video: "",
    },

    {
      title: "Wiremit Transfer Service",
      href: "https://github.com/mrfr8nk/wireremitt",
      dates: "December 2026",
      active: false,

      description:
        "A financial transfer service developed as part of the Wiremit Graduate Trainee Engineering take-home practical. Implemented transfer functionality, fee calculation, input validation, PostgreSQL persistence, API endpoints and automated tests. Applied financial calculation rules using integer cents to avoid floating-point precision problems. Containerized the application and database using Docker Compose.",

      technologies: [
        "Node.js",
        "JavaScript",
        "PostgreSQL",
        "Docker",
        "Docker Compose",
        "REST APIs",
        "SQL",
        "Automated Testing",
      ],

      links: [
        {
          type: "GitHub",
          href: "https://github.com/mrfr8nk/wireremitt",
          icon: <Icons.github className="size-3" />,
        },
      ],

      image: "",
      video: "",
    },

    {
      title: "Madii",
      href: "https://github.com/mrfr8nk",
      dates: "2026 - Present",
      active: true,

      description:
        "A native Android social networking application concept focused on a premium, minimalist and Apple-inspired user experience. Exploring modern Android development with Jetpack Compose, Material 3, MVVM architecture, authentication, database integration, navigation and real-time social features. The visual direction explores a Dusk-inspired liquid glass interface.",

      technologies: [
        "Kotlin",
        "Jetpack Compose",
        "Material 3",
        "Firebase",
        "Android",
        "MVVM",
        "Room",
        "Coroutines",
      ],

      links: [
        {
          type: "GitHub",
          href: "https://github.com/mrfr8nk",
          icon: <Icons.github className="size-3" />,
        },
      ],

      image: "",
      video: "",
    },

    {
      title: "Subzero Nodes",
      href: "https://github.com/mrfr8nk",
      dates: "2026 - Present",
      active: true,

      description:
        "A hosting and infrastructure platform concept focused on making application deployment and server management more accessible. Exploring VPS-powered hosting, application management, domain configuration, reverse proxies, deployment automation, resource monitoring and developer infrastructure.",

      technologies: [
        "Node.js",
        "Docker",
        "Linux",
        "Nginx",
        "VPS",
        "Cloudflare",
        "JavaScript",
        "REST APIs",
      ],

      links: [
        {
          type: "GitHub",
          href: "https://github.com/mrfr8nk",
          icon: <Icons.github className="size-3" />,
        },
      ],

      image: "",
      video: "",
    },

    {
      title: "Synapex School Management System",
      href: "https://stmarys.synapex.co.zw",
      dates: "2026",
      active: true,

      description:
        "A school management system project developed under the Synapex brand. Focused on modernizing school administration through digital workflows, student management, administrative tools and centralized school information. Developed as a practical school technology solution and demonstration platform.",

      technologies: [
        "React",
        "TypeScript",
        "Node.js",
        "Supabase",
        "PostgreSQL",
        "Tailwind CSS",
        "REST APIs",
      ],

      links: [
        {
          type: "Website",
          href: "https://stmarys.synapex.co.zw",
          icon: <Icons.globe className="size-3" />,
        },
      ],

      image: "",
      video: "",
    },

    {
      title: "ZIMSEC Knowledge Engine",
      href: "https://fundo.ai",
      dates: "2026 - Present",
      active: true,

      description:
        "An educational knowledge infrastructure initiative for Fundo AI. Focused on organizing ZIMSEC educational materials, extracting questions from examination papers, tagging content by subject and topic, and building structured information that can support retrieval-based educational assistance and curriculum-aligned responses.",

      technologies: [
        "Python",
        "JavaScript",
        "AI APIs",
        "Document Processing",
        "RAG",
        "Vector Search",
        "Data Processing",
      ],

      links: [
        {
          type: "Website",
          href: "https://fundo.ai",
          icon: <Icons.globe className="size-3" />,
        },
      ],

      image: "",
      video: "",
    },

    {
      title: "domxploit",
      href: "https://github.com/mrfr8nk",
      dates: "2026",
      active: true,

      description:
        "A Python package project focused on domain-related utilities and technical experimentation. Part of my independent open-source development work exploring Python packaging, reusable tools and developer-focused utilities.",

      technologies: [
        "Python",
        "Package Development",
        "CLI",
        "Git",
        "GitHub",
      ],

      links: [
        {
          type: "GitHub",
          href: "https://github.com/mrfr8nk",
          icon: <Icons.github className="size-3" />,
        },
      ],

      image: "",
      video: "",
    },

    {
      title: "VPS Deployment Platform",
      href: "https://github.com/mrfr8nk",
      dates: "2026 - Present",
      active: true,

      description:
        "An ongoing developer infrastructure concept inspired by platforms such as Render. The goal is to simplify application deployment by accepting a Git repository, detecting the application stack, identifying Docker requirements, configuring environment variables, building and deploying applications to a VPS, and providing live deployment logs.",

      technologies: [
        "Node.js",
        "Docker",
        "Linux",
        "GitHub",
        "Nginx",
        "REST APIs",
        "WebSockets",
        "VPS Infrastructure",
      ],

      links: [
        {
          type: "GitHub",
          href: "https://github.com/mrfr8nk",
          icon: <Icons.github className="size-3" />,
        },
      ],

      image: "",
      video: "",
    },

    {
      title: "Cloudflare R2 Infrastructure",
      href: "https://synapex.co.zw",
      dates: "2026 - Present",
      active: true,

      description:
        "Exploring object storage and content delivery infrastructure using Cloudflare R2. Working on storage architecture, asset delivery, custom domains, CDN integration and infrastructure for serving digital resources and application assets.",

      technologies: [
        "Cloudflare R2",
        "Cloudflare CDN",
        "DNS",
        "Object Storage",
        "CDN",
        "Infrastructure",
      ],

      links: [
        {
          type: "Website",
          href: "https://synapex.co.zw",
          icon: <Icons.globe className="size-3" />,
        },
      ],

      image: "",
      video: "",
    },
  ],

  // ==========================================
  // HACKATHONS & COMMUNITY
  // ==========================================

  hackathons: [
    {
      title: "Campfire Marondera Game Jam",
      dates: "February 28 - March 1, 2026",
      location: "St Mary's High School, Zengeza 1, Zimbabwe",

      description:
        "A game development event bringing together developers and technology enthusiasts to explore game development, creative problem-solving and collaborative software development. Hosted at St Mary's High School.",

      image: "",
      links: [],
    },

    {
      title: "Synapex Hackathons",
      dates: "2026 - Present",
      location: "Zimbabwe",

      description:
        "A developer community initiative associated with Synapex, focused on creating opportunities for developers to collaborate, build projects, explore emerging technologies and participate in hackathon-style activities. Includes community engagement and collaboration with Hack Club.",

      image: "",

      links: [
        {
          title: "Synapex",
          icon: <Icons.globe className="h-4 w-4" />,
          href: "https://synapex.co.zw",
        },
      ],
    },
  ],
} as const;
