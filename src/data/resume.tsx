import { Icons } from "@/components/icons";
import { Java } from "@/components/ui/svgs/java";
import { HomeIcon, NotebookIcon } from "lucide-react";
import type { SVGProps } from "react";

// Simple Icons supplies the technology logos while keeping this data file easy to update.
const skillIcon = (name: string) =>
  function SkillIcon(props: SVGProps<SVGSVGElement>) {
    return (
      <svg {...props} viewBox="0 0 24 24" aria-hidden="true">
        <image
          href={`https://cdn.simpleicons.org/${name}`}
          width="24"
          height="24"
        />
      </svg>
    );
  };

export const DATA = {
  name: "Shubham Jha",
  initials: "SJ",
  url: "https://shubhamjha.com",
  location: "Delhi,India",
  locationLink: "https://www.google.com/maps/place/delhi",
  description:
    "Computer Science undergraduate passionate about building impactful products with Full-Stack Development and AI tools.",
  summary:
    "Computer Science undergraduate with expertise in Full-Stack Development, Data Structures & Algorithms, and scalable web applications. Proficient in C++, JavaScript, React.js, Node.js, Express.js, and MongoDB with experience in developing responsive applications and efficient backend systems.",
  avatarUrl: "/Shubham.png",
    skills: [
    // Languages
    { name: "Java", icon: Java },
    { name: "C++", icon: skillIcon("cplusplus/00599C") },
    { name: "C", icon: skillIcon("c/A8B9CC") },
    { name: "JavaScript", icon: skillIcon("javascript/F7DF1E") },
    { name: "TypeScript", icon: skillIcon("typescript/3178C6") },
    { name: "Python", icon: skillIcon("python/3776AB") },
    // { name: "Dart", icon: skillIcon("dart/0175C2") },

    // Frontend
    { name: "HTML5", icon: skillIcon("html5/E34F26") },
    { name: "CSS", icon: skillIcon("css/663399") },
    { name: "React", icon: skillIcon("react/61DAFB") },
    { name: "Next.js", icon: skillIcon("nextdotjs/000000") },
    { name: "Vite", icon: skillIcon("vite/646CFF") },
    { name: "Redux Toolkit", icon: skillIcon("redux/764ABC") },
    { name: "React Router", icon: skillIcon("reactrouter/CA4245") },
    { name: "Tailwind CSS", icon: skillIcon("tailwindcss/06B6D4") },
    { name: "Framer Motion", icon: skillIcon("framer/0055FF") },

    // Backend
    { name: "Node.js", icon: skillIcon("nodedotjs/339933") },
    { name: "Express.js", icon: skillIcon("express/000000") },
    { name: "Prisma", icon: skillIcon("prisma/2D3748") },
    { name: "JWT", icon: skillIcon("jsonwebtokens/000000") },

    // Databases
    { name: "MongoDB", icon: skillIcon("mongodb/47A248") },
    { name: "PostgreSQL", icon: skillIcon("postgresql/4169E1") },
    { name: "MySQL", icon: skillIcon("mysql/4479A1") },
    { name: "SQLite", icon: skillIcon("sqlite/003B57") },
    { name: "Firebase", icon: skillIcon("firebase/FFCA28") },

    // AI
    { name: "Gemini API", icon: skillIcon("googlegemini/8E75B2") },
    // { name: "RAG", icon: skillIcon("openai/000000") },
    // { name: "LLM Integration", icon: skillIcon("openai/000000") },
    // { name: "Vector Search", icon: skillIcon("openai/000000") },

    // Tools & Deployment
    { name: "Git/GitHub", icon: skillIcon("github/181717") },
    { name: "Docker", icon: skillIcon("docker/2496ED") },
    { name: "Figma", icon: skillIcon("figma/F24E1E") },
    { name: "Vercel", icon: skillIcon("vercel/000000") },
    { name: "Render", icon: skillIcon("render/000000") },
    //{ name: "Jira", icon: skillIcon("jira/0052CC") },
  
  ],
  navbar: [
    { href: "/", icon: HomeIcon, label: "Home" },
  ],
  contact: {
    email: "shubhamjha28102004@gmail.com",
    tel: "+91 9310664144",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/ShubhamJha28",
        icon: Icons.github,
        navbar: true,
      },

      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/shubham-jha-a37a49263/",
        icon: Icons.linkedin,

        navbar: true,
      },
      X: {
        name: "X",
        url: "https://x.com/Shubhamjha2810",
        icon: Icons.x,

        navbar: true,
      },
      email: {
        name: "Send Email",
        url: "mailto:shubhamjha28102004@gmail.com",
        icon: Icons.email,

        navbar: false,
      },
      Resume: {
        name: "Resume",
        url: "https://drive.google.com/file/d/1monBGsKfush0oh2BXKJlJbULmY3UoJVL/view?usp=sharing",
        icon: NotebookIcon,

        navbar: true,
      },
    },
  },

  work: [
    // {
    //   company: "Atomic Finance",
    //   href: "https://atomic.finance",
    //   badges: [],
    //   location: "Remote",
    //   title: "Bitcoin Protocol Engineer",
    //   logoUrl: "/atomic.png",
    //   start: "June 2026",
    //   end: "August 2026",
    //   description:
    //     "Implemented the Bitcoin discreet log contract (DLC) protocol specifications as an open source Typescript SDK. Dockerized all microservices and setup production kubernetes cluster. Architected a data lake using AWS S3 and Athena for historical backtesting of bitcoin trading strategies. Built a mobile app using react native and typescript.",
    // },
    {
      company: "NavDrishti",
      badges: [],
      href: "https://navdrishtigroup.com",
      location: "Remote",
      title: "Software Engineer",
      logoUrl: "/navdrishti.jpeg",
      start: "June 2025",
      end: "August 2025",
      description:
        "Contributed to the development and design of the Navdrishti website, focusing on creating responsive, user-friendly web interfaces and improving the overall user experience. Collaborated with the team to implement website features, refine layouts, and optimize the site’s visual presentation across different devices. Assisted in translating design concepts into functional web components while ensuring consistency, usability, and a modern digital presence for the organization.  ",
    },
    {
      company: "CSI-Innowave",
      href: "https://www.csiinnowave.com/",
      badges: [],
      location: "Remote",
      title: "Content Head",
      logoUrl: "/csi.jpeg",
      start: "September 2024",
      end: "Present",
      description:
        "Drove digital growth for 10+ flagship technical events and hackathons by leading a creative team and executing 100+ branding and promotional assets, generating 600K+ organic social media impressions and expanding event reach and engagement.",
    },
    {
      company: "AWS Student Builder Group",
      href: "https://aws-cloud-clubs-mait.vercel.app/",
      badges: [],
      location: "MAIT",
      title: "Vice President",
      logoUrl: "/aws.jpeg",
      start: "June 2025",
      end: "Present",
      description:
        "Led a 300+ member technical community, mentoring teams and driving initiatives in Cloud Computing, Artificial Intelligence, and Software Development. Organized workshops, hackathons, and industry sessions, providing 1,000+ students with hands-on exposure to AWS, emerging technologies, and software engineering practices.",
    },
  ],
  education: [
    {
      school: "Maharaja Agrasen Institute of Technology",
      href: "https://mait.ac.in/",
      degree: "Bachelor's of Technology in Computer Science - CGPA: 7.5",
      logoUrl: "/Mait.png",
      start: "2023",
      end: "2027",
    },
    {
      school: "Kendriya Vidyalaya ",
      href: "https://sainikvihar.kvs.ac.in/",
      degree: "Senior Secondary School ",
      logoUrl: "/kv.png",
      start: "2011",
      end: "2022",
    },
    
  ],
  projects: [
    {
      title: "JOBZY",
      href: "https://jobzy-ten.vercel.app/",
      dates: "",
      active: true,
      description:
        "JOBZY is an AI-powered talent intelligence and recruitment platform that connects candidates and recruiters through one shared matching engine, helping job seekers close skill gaps and helping hiring teams screen resumes faster. It uses a hybrid engine that pairs deterministic, rule-based scoring (canonical skill extraction, Jaccard skill overlap, experience and ATS-readability checks) with an optional LLM layer for STAR-style bullet rewrites, executive summaries, and actionable recommendations, so full scoring still works without any AI key. The platform includes a universal resume analyzer that scores against any pasted job description, an AI job-description parser, bulk resume screening with candidate ranking and side-by-side comparison, and an application, shortlist, and interview workflow, all deployed on Vercel, Render, and MongoDB Atlas.",
      technologies: [
                "React",
        "Vite",
        "TypeScript",
        "Tailwind CSS",
        "React Router",
        "Recharts",
        "React Hook Form",
        "Lucide React",
        "Node.js",
        "Express.js",
        "MongoDB Atlas",
        "Prisma ORM",
        "JWT",
        "Bcrypt",
        "Multer",
        "Helmet",
        "pdf-parse",
        "Mammoth",
        "Gemini API",
        "OpenAI API",
        "Vercel",
        "Render",
        
      ],
      links: [
        {
          type: "Website",
          href: "https://jobzy-ten.vercel.app/",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/ShubhamJha28/Jobzy",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/JOBZY.png",
    },
    {
      title: "ScamShield AI",
      href: "https://scam-shield-pink.vercel.app/",
      dates: "",
      active: true,
      description:
        "ScamShield is an AI-powered cyber-safety platform designed to protect Indian citizens from digital fraud such as SMS phishing, fake KYC notices, and UPI payment scams. It uses a hybrid detection engine that pairs deterministic rule-based checks (typosquatted domains, suspicious TLDs, credential-prompt patterns) with a semantic AI layer that identifies psychological manipulation tactics, impersonation attempts, and multilingual Hinglish scam intent. The platform includes a scam analyzer, threat intelligence dashboard, and evidence locker, and aligns its workflows with official reporting channels like India's 1930 helpline and I4C cybercrime registry.",
      technologies: [
        "Next.js",
        "Docker",
        "Tailwind CSS",
        "Framer Motion",
        "Tesseract.js",
        "jsQR",
        "jsPDF",
        "Gemini API",
        "Python",
        "PostgreSQL",
        // "OpenAI API",
        // "Pinecone Vector DB",
        // "MongoDB",
        
      ],
      links: [
        {
          type: "Website",
          href: "https://scam-shield-pink.vercel.app/",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/ShubhamJha28/Scam-Shield",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/ScamShield.png",
    },
    {
      title: "Food Delivery Website",
      href: "https://food-delivery-app-seven-rosy.vercel.app/",
      dates: "",
      active: true,
      description:
        "Developed a full-stack food delivery website using React.js and RESTful APIs, enabling users to browse restaurants, explore menus, manage carts, and place orders through a responsive and user-friendly interface. Implemented authentication, database operations, and reusable components for efficient and scalable performance.",
      technologies: [
        "React.js",
        "TypeScript",
        "JavaScript",
        "Vite 7",
        "Redux Toolkit",
        "Tailwind CSS",
        "HTML5",
        "RESTful APIs",
        
      ],
      links: [
        {
          type: "Website",
          href: "https://food-delivery-app-seven-rosy.vercel.app/",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/ShubhamJha28/Food_Delivery_App",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/FoodDelivery.png",
    },
    {
      title: "Pokemon Memory Card",
      href: "https://pokemon-memory-card-eta.vercel.app/",
      dates: "June 2023 - Present",
      active: true,
      description:
        "Developed an interactive Pokémon-themed memory card game using JavaScript, featuring card-flipping mechanics, matching logic, score tracking, and dynamic game state management. Designed a responsive UI with HTML and CSS, incorporating smooth animations, intuitive gameplay, and restart functionality for an engaging experience across devices.",
      technologies: [
        "React.js",
        "Vite",
        "JavaScript",
        "HTML5",
        "CSS3",
      ],
      links: [
        {
          type: "Website",
          href: "https://pokemon-memory-card-eta.vercel.app/",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/ShubhamJha28/Pokemon-memory-card",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/Pokemon.png",
    },
    {
      title: "Monster Ultra Website",
      href: "https://monster-ultra-website.vercel.app/",
      dates: "",
      active: true,
      description:
        "Designed and developed an immersive, scroll-driven product website for Monster Ultra, featuring interactive animations, cinematic visuals, responsive layouts, and engaging product storytelling. Built a modern, high-performance UI focused on smooth user interactions, visual branding, and an engaging Gen-Z experience.",
      technologies: [
        "React.js",
        "JavaScript",
        "HTML5",
        "CSS3",
        "UI/UX",
        "Animations",
        "Git/GitHub",
      ],
      links: [
        {
          type: "Website",
          href: "https://monster-ultra-website.vercel.app/",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/ShubhamJha28/Monster-Ultra-Website",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/Monster.png",
    },
    {
      title: "Wandris App",
      href: "https://www.figma.com/design/e62IaxHGR0uVBBw8rbu11X/Wandris?node-id=4-2&p=f",
      dates: "",
      active: true,
      description:
        "Designed the complete UI/UX for Wandris, a Smart India Hackathon 2025 solution focused on improving tourist safety and emergency response. Created wireframes, high-fidelity interfaces, design systems, and interactive prototypes in Figma, with intuitive user journeys for SOS assistance, safety heatmaps, location-based alerts, digital identity verification, and incident reporting.",
      technologies: [
        "Figma",
        "Prototyping",
        "Wireframing",
        "Design Systems",
        "User Flows",
        
      ],
      links: [
        {
          type: "Figma",
          href: "https://www.figma.com/design/e62IaxHGR0uVBBw8rbu11X/Wandris?node-id=4-2&p=f",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/Figma.png",
    },
  ],
} as const;
