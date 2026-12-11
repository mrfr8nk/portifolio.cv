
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
  name: "Darrell Mucheri",
  initials: "DM",
  url: "https://www.darrellmucheri.com",
  location: "Chitungwiza, Zimbabwe",
  locationLink: "https://www.google.com/maps/place/Chitungwiza",
  description:
    "Software Developer, Founder and Technology Entrepreneur building software, AI products and digital solutions.",
  summary:
    "I'm Darrell Mucheri, a software developer and technology entrepreneur from Zimbabwe. I enjoy turning ideas into practical products, building software systems and exploring the possibilities of artificial intelligence. I work across web development, backend engineering, databases, cloud infrastructure and automation. Through projects like Fundo AI, SUBZERO MD and Synapex, I focus on creating technology that solves real-world problems, particularly for African communities.",
  avatarUrl: "/me.png",
  skills: [
    { name: "React", icon: ReactLight },
    { name: "Next.js", icon: NextjsIconDark },
    { name: "TypeScript", icon: Typescript },
    { name: "Node.js", icon: Nodejs },
    { name: "Python", icon: Python },
    { name: "PostgreSQL", icon: Postgresql },
    { name: "Docker", icon: Docker },
    { name: "Java", icon: Java },
    { name: "JavaScript" },
    { name: "MongoDB" },
    { name: "Supabase" },
    { name: "Firebase" },
    { name: "MySQL" },
    { name: "Kotlin" },
    { name: "Git & GitHub" },
    { name: "Linux & VPS" },
    { name: "Nginx" },
    { name: "Cloudflare" },
    { name: "REST APIs" },
    { name: "Baileys" },
  ],
  navbar: [
    { href: "/", icon: HomeIcon, label: "Home" },
    { href: "/blog", icon: NotebookIcon, label: "Blog" },
  ],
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
      X: {
        name: "X",
        url: "https://x.com/",
        icon: Icons.x,
        navbar: false,
      },
      Youtube: {
        name: "Youtube",
        url: "https://youtube.com/",
        icon: Icons.youtube,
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

  work: [
    {
      company: "Synapex Technologies",
      href: "https://synapex.co.zw",
      badges: ["Founder"],
      location: "Zimbabwe",
      title: "Founder & Software Developer",
      logoUrl: "/synapex.png",
      start: "2025",
      end: "Present",
      description:
        "Founded Synapex, a technology venture focused on building websites, mobile applications, AI-powered tools, SaaS platforms, WhatsApp bots, school management systems and digital solutions. Work across product development, backend systems, frontend engineering, deployment and infrastructure.",
    },
    {
      company: "Fundo Labs",
      badges: ["Co-Founder"],
      href: "https://fundo.co.zw",
      location: "Zimbabwe",
      title: "Co-Founder & Software Developer",
      logoUrl: "/fundo.png",
      start: "May 2026",
      end: "Present",
      description:
        "Building Fundo AI, an AI-powered educational assistant designed for Zimbabwean students. The platform focuses on ZIMSEC-aligned tutoring, question answering, project generation, PDF assistance, image generation and voice-note analysis. Worked on product development, AI integrations, platform features and monetisation systems.",
    },
    {
      company: "SUBZERO MD",
      href: "https://subzero.mrfrankofc.com",
      badges: ["Creator"],
      location: "Remote",
      title: "Software Developer",
      logoUrl: "/subzero.png",
      start: "2024",
      end: "Present",
      description:
        "Developed and maintained a multi-device WhatsApp automation bot using Node.js and the Baileys library. Worked on messaging automation, bot commands, integrations, session management and deployment infrastructure.",
    },
    {
      company: "Independent Development",
      href: "https://github.com/mrfr8nk",
      badges: ["Freelance"],
      location: "Zimbabwe",
      title: "Full-Stack Software Developer",
      logoUrl: "/developer.png",
      start: "2023",
      end: "Present",
      description:
        "Build web applications, backend services, APIs, automation tools and database-driven platforms. Work with JavaScript, TypeScript, Node.js, React, Python, PostgreSQL, MongoDB, Supabase, Firebase and cloud deployment platforms.",
    },
    {
      company: "St Mary's High School",
      href: "",
      badges: ["Leadership"],
      location: "Zimbabwe",
      title: "Senior Prefect",
      logoUrl: "/stmarys.png",
      start: "2026",
      end: "Present",
      description:
        "Serve in a student leadership role, contributing to school activities, student coordination and leadership responsibilities.",
    },
  ],
  education: [
    {
      school: "St Mary's High School",
      href: "",
      degree: "Advanced Level (A-Level) — Mathematics, Physics and Chemistry",
      logoUrl: "/stmarys.png",
      start: "2025",
      end: "Present",
    },
  ],
  projects: [
    {
      title: "Fundo AI",
      href: "https://fundo.co.zw",
      dates: "May 2026 - Present",
      active: true,
      description:
        "An AI-powered educational assistant built to support Zimbabwean students with ZIMSEC-aligned learning. Features include AI tutoring, project generation, PDF assistance, image generation and voice-note analysis. The project also includes a ZIMSEC Knowledge Engine concept for organising examination questions by subject and topic.",
      technologies: [
        "JavaScript",
        "Node.js",
        "AI Integration",
        "MongoDB",
        "WhatsApp API",
        "PDF Processing",
        "Cloud Infrastructure",
      ],
      links: [
        {
          type: "Website",
          href: "https://fundo.co.zw",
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
        "A multi-device WhatsApp automation bot built with Node.js and Baileys. Designed to provide automated messaging, useful commands, integrations and an extensible bot experience.",
      technologies: [
        "Node.js",
        "JavaScript",
        "Baileys",
        "MongoDB",
        "REST APIs",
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
      title: "Synapex Technologies",
      href: "https://synapex.co.zw",
      dates: "2025 - Present",
      active: true,
      description:
        "A technology venture focused on delivering modern digital products and software solutions. Areas of focus include website development, mobile applications, AI tools, SaaS platforms, WhatsApp automation, UI/UX design and school management systems.",
      technologies: [
        "React",
        "Next.js",
        "TypeScript",
        "Node.js",
        "Python",
        "PostgreSQL",
        "MongoDB",
        "Supabase",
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
      active: true,
      description:
        "A transfer service developed as part of the Wiremit Graduate Trainee Engineering take-home practical. Implemented transfer API functionality, PostgreSQL data storage, fee calculations using a 3% rate with a minimum fee of USD 2.00, amount validation, automated tests and Docker Compose development infrastructure.",
      technologies: [
        "Node.js",
        "JavaScript",
        "PostgreSQL",
        "Docker",
        "Docker Compose",
        "REST APIs",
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
        "An Android social platform concept focused on a premium, minimalist user experience. The planned application uses a liquid-glass-inspired visual direction and includes social features, authentication, navigation and cloud-backed data.",
      technologies: [
        "Kotlin",
        "Jetpack Compose",
        "Material 3",
        "MVVM",
        "Room",
        "Retrofit",
        "Firebase",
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
      title: "School Management System",
      href: "https://stmarys.synapex.co.zw",
      dates: "2026",
      active: true,
      description:
        "A school management system demonstration built to explore digital administration and school operations. Developed under the Synapex brand.",
      technologies: [
        "React",
        "TypeScript",
        "Node.js",
        "Database Systems",
        "Web Development",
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
      title: "domxploit",
      href: "https://github.com/mrfr8nk",
      dates: "2026",
      active: true,
      description:
        "A Python package project focused on domain-related tooling and developer utilities.",
      technologies: [
        "Python",
        "Package Development",
        "CLI",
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
        "A hosting platform concept exploring VPS infrastructure, deployment workflows and managed application hosting.",
      technologies: [
        "Node.js",
        "Linux",
        "Docker",
        "Nginx",
        "Cloud Infrastructure",
        "VPS",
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
  ],
  hackathons: [
    {
      title: "Campfire Marondera Game Jam",
      dates: "February 28th - March 1st, 2026",
      location: "St Mary's High School, Zengeza 1, Zimbabwe",
      description:
        "Participated in the Campfire Marondera Game Jam hosted at St Mary's High School. The event brought together developers and creatives to collaborate, build games and explore software development through a hands-on hackathon experience.",
      image: "",
      links: [],
    },
  ],
} as const;
