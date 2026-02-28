export const data = {
    seo: {
        siteUrl: "http://localhost:3000", 
        siteName: "Md. Kamrul Hasan",
        title:
        "Laravel & Full-Stack Developer | SaaS, ERP & AI Engineer – Md. Kamrul Hasan",
        description:
        "Md. Kamrul Hasan is a Laravel & Full-Stack Software Engineer specializing in SaaS platforms, ERP systems, AI chatbots/agents, REST APIs, secure backend architecture, and scalable web applications. Open to remote opportunities.",
        ogImage: "/og-image.png",
        avatar: "/me.jpg",
        twitterHandle: "@yourhandle", // optional
        locale: "en_US",
    },

  // SEO/GEO-ready short value props (use in Hero + About)
  highlights: [
    "Laravel Developer • Full Stack Software Engineer • REST APIs • SaaS & Enterprise Web Apps",
    "AI Chatbot & AI Agent Integration • Real-time Systems • ERP/CRM/POS Platforms",
    "4+ years delivering ERP, CRM, POS, E-commerce, LMS & Real-time systems with measurable business impact",
    "CI/CD • Linux/VPS Deployment • Payment Gateway Integrations • Secure & Scalable Architecture",
  ],

  // GEO: make it explicit & machine-readable
  geo: {
    base: "Gazipur, Dhaka, Bangladesh",
    country: "Bangladesh",
    remote: true,
    timezone: "Asia/Dhaka",
    markets: ["Bangladesh", "Remote (Global)"],
    languages: ["Bangla", "English"],
    availability: ["Freelance", "Remote", "Full-time"],
  },

  // SEO keywords (you can also reuse in metadata keywords)
  keywords: [
    "Laravel Developer",
    "PHP Developer",
    "Full Stack Developer",
    "AI Chatbot Developer",
    "AI Agent Developer",
    "OpenAI API Integration",
    "LLM Integration Developer",
    "Software Engineer Bangladesh",
    "REST API Developer",
    "SaaS Developer",
    "ERP Developer",
    "CRM Developer",
    "POS Developer",
    "E-commerce Developer",
    "Payment Gateway Integration",
    "MySQL Query Optimization",
    "Performance Optimization",
    "CI/CD",
    "Linux VPS Deployment",
    "Vue.js Developer",
    "React Developer",
    "Next.js Developer",
  ],

  // GEO + SEO: services + specialties are helpful for AI & Google
  services: [
    "Custom Laravel Web Application Development",
    "REST API Development & Integration",
    "SaaS Product Development (Multi-tenant)",
    "ERP/CRM/POS Systems Development",
    "AI Chatbot Development & LLM Integration",
    "AI Agent System Development",
    "Payment Gateway Integration (SSLCOMMERZ/Stripe/PayPal — as applicable)",
    "Performance Optimization (MySQL, caching, query tuning)",
    "Deployment & CI/CD Setup (Linux/VPS, Git workflows)",
  ],

  // trust signals: best for GEO answers
  proof: {
    yearsExperience: 4,
    shippedProjects: 45,
    communityUsers: 5000,
    leadership: true,
    clients: 18,
  },

  experience: [
    {
      org: "OPTICODEX",
      role: "Team Lead (Full Stack)",
      time: "Feb 2026 — Present",
      geo: "Dhaka, Bangladesh (Remote)",
      summary:
        "Leading delivery across multiple products with a focus on scalability, security, reliability, and maintainable architecture.",
      points: [
        "Leading end-to-end development and delivery across multiple products, improving engineering quality through reviews, standards, and clear technical documentation.",
        "Community App: supporting 5,000+ users with real-time chat, notifications, and audio/video calling; improved engagement and platform responsiveness through performance optimizations.",
        "Employee Live Tracking System: delivered real-time monitoring features to improve attendance accuracy and operational visibility for workforce operations.",
        "Garments ERP: contributed to Inventory, Production, HR, and Supply Chain modules, reducing manual effort and improving reporting workflows.",
      ],
      stack: ["Laravel", "PHP", "REST APIs", "MySQL", "JavaScript", "CI/CD", "Linux/VPS"],
    },
    {
      org: "OPTICODEX",
      role: "Full Stack Developer (Remote)",
      time: "Jan 2025 — Jan 2026",
      geo: "Dhaka, Bangladesh (Remote)",
      summary:
        "Built and maintained business-critical modules with emphasis on secure API design, performance, and iterative agile delivery.",
      points: [
        "Built and maintained core modules with secure API design patterns, validation, and role-based access workflows.",
        "Employee Live Tracking: implemented core tracking features and reporting dashboards to improve operational visibility.",
        "Garments ERP: delivered multiple modules and integrations to streamline cross-department workflows.",
        "Collaborated with product and operations stakeholders; shipped features iteratively under agile delivery cycles.",
      ],
      stack: ["Laravel", "PHP", "REST APIs", "MySQL", "JavaScript", "Git"],
    },
    {
      org: "Web Solution Firm",
      role: "Full Stack Developer",
      time: "Mar 2021 — Dec 2025",
      geo: "Dhaka, Bangladesh",
      summary:
        "Delivered high-quality web and SaaS solutions for local and international clients with a strong track record of on-time delivery.",
      points: [
        "Delivered 45+ web and SaaS projects for local and international clients, ensuring quality, maintainability, and on-time delivery.",
        "Built platforms including SaaS e-commerce, CRM, POS, Medical ERP, Fundraising systems, and LMS solutions.",
        "Designed and integrated REST APIs and third-party services, including payment gateways and automation workflows.",
        "Improved reliability and UX through performance tuning, refactoring, and clean architecture practices.",
      ],
      stack: ["Laravel", "PHP", "MySQL", "Vue.js", "React.js", "REST APIs", "Payment Gateways"],
    },
  ],

education: [
    {
        institute: "IUBAT - International University of Business Agriculture and Technology",
        degree: "BSc in Computer Science & Engineering",
        time: "2015 — 2018",
        field: "CSE",
        grade: "CGPA 3.37 / 4.00",
        meta: "CGPA 3.37 / 4.00",
        status: "Completed",
        summary: "Focused on software engineering, web development, and database systems.",
        points: [
            "Final year project: AI-powered support chatbot",
            "Active in programming contests and team projects",
        ],
        stack: ["JavaScript", "PHP", "MySQL"],
    },
  ],

  // Projects: SEO keywords + outcome language (GEO engines love this)
projects: [
  {
    type: "ai",
    title: "AI Chatbot Integration System (LLM-Powered Support)",
    time: "2025",
    role: "Full-stack Developer",
    status: "Production",
    summary:
      "Built and integrated an AI customer support chatbot using LLM APIs with intent detection, smart response orchestration, and human handoff — designed for faster resolution and consistent answers across channels.",
    highlights: [
      "Automated FAQ + support replies",
      "Improved response consistency",
      "Handoff to agents with full context",
    ],
    stack: ["AI Chatbot", "LLM", "OpenAI API", "REST APIs", "Automation"],
    live: "https://example.com",
    github: "https://github.com/example",
  },
  {
    type: "ai",
    title: "AI Agent Automation Workflow (API-Driven)",
    time: "2025",
    role: "Backend / AI Integration",
    status: "Delivered",
    summary:
      "Developed AI agent workflows to automate repetitive business operations with API-first architecture, structured prompts, tool-calling patterns, and audit-friendly logs for traceability.",
    highlights: [
      "Reduced manual operational tasks",
      "Workflow automation with traceable logs",
      "Reusable agent pipeline for multiple use-cases",
    ],
    stack: ["AI Agent", "Automation", "Workflow", "APIs", "Prompt Engineering"],
    live: "https://example.com",
  },

  {
    type: "backend",
    title: "Community App (5,000+ Users)",
    time: "2024",
    role: "Full-stack Developer",
    status: "Live",
    summary:
      "Real-time community platform with chat, notifications, and audio/video calling designed for scalability and high engagement.",
    highlights: ["5,000+ users", "Real-time engagement", "Optimized responsiveness"],
    stack: ["Laravel", "REST APIs", "Real-time", "WebRTC", "MySQL"],
    live: "https://example.com",
  },
  {
    type: "backend",
    title: "Employee Live Tracking Platform",
    time: "2024",
    role: "Backend Engineer",
    status: "Live",
    summary:
      "Real-time workforce monitoring, attendance accuracy improvements, and operational visibility dashboards.",
    highlights: ["Improved attendance visibility", "Operational reporting", "Tracking workflows"],
    stack: ["Laravel", "REST APIs", "MySQL", "Real-time"],
  },
  {
    type: "backend",
    title: "Garments ERP (Inventory • Production • HR • Supply Chain)",
    time: "2023–2024",
    role: "Backend Engineer",
    status: "Delivered",
    summary:
      "ERP modules and reporting to streamline garment operations and reduce manual data processing.",
    highlights: ["Streamlined operations", "Reduced manual reporting", "Improved workflow visibility"],
    stack: ["Laravel", "ERP", "MySQL", "Performance"],
  },
  {
    type: "backend",
    title: "SaaS Platforms (CRM • POS • E-commerce • LMS)",
    time: "2023–2025",
    role: "Full-stack Developer",
    status: "Multiple Deployments",
    summary:
      "Multi-tenant SaaS solutions with secure integrations, automation, and payment gateway connectivity.",
    highlights: ["Multi-tenant architecture", "Secure integrations", "Automation workflows"],
    stack: ["SaaS", "APIs", "Payments", "CI/CD"],
  },
],

achievements: [
  {
    category: "Awards",
    type: "award",
    title: "Employee of the Quarter",
    time: "Q2 2024",
    issuer: "Tech Solutions Ltd.",
    badge: "Top Performer",
    summary:
      "Recognized for leading the successful delivery of a high-scale AI chatbot platform used by 10k+ monthly users.",
    points: [
      "Reduced API response time by 35%",
      "Delivered production-ready AI chatbot with LLM integration",
      "Mentored 2 junior developers during the project",
    ],
    stack: ["Laravel", "Vue.js", "OpenAI API"],
  },

  {
    category: "Awards",
    type: "medal",
    title: "Hackathon Finalist",
    time: "2023",
    issuer: "National Dev Hack 2023",
    location: "Dhaka, Bangladesh",
    badge: "Top 5",
    summary:
      "Built an AI-powered ticket automation system within 36 hours.",
    points: [
      "Designed backend architecture in Laravel",
      "Integrated LLM API for smart ticket classification",
      "Implemented real-time dashboard using Vue.js",
    ],
    stack: ["Laravel", "MySQL", "Vue.js", "LLM API"],
  },

  {
    category: "Certifications",
    type: "cert",
    title: "Docker & DevOps Fundamentals",
    time: "2023",
    issuer: "Udemy",
    badge: "Certified",
    summary:
      "Hands-on certification covering containerization, deployment workflows, and CI/CD basics.",
    points: [
      "Built multi-container apps using Docker Compose",
      "Configured CI/CD pipeline with GitHub Actions",
      "Deployed production app on VPS",
    ],
    stack: ["Docker", "Linux", "CI/CD"],
  },

  {
    category: "Certifications",
    type: "cert",
    title: "Advanced JavaScript & React",
    time: "2022",
    issuer: "Frontend Masters",
    summary:
      "In-depth training on modern React architecture, performance optimization, and state management.",
    points: [
      "Optimized React app performance by memoization",
      "Implemented reusable component architecture",
      "Improved UX through advanced hooks usage",
    ],
    stack: ["JavaScript", "React.js", "Next.js"],
  },

  {
    category: "Highlights",
    type: "award",
    title: "AI Agent System Deployment",
    time: "2025",
    issuer: "Client Project",
    badge: "Featured Project",
    summary:
      "Successfully deployed an AI multi-agent system handling automated client onboarding workflows.",
    points: [
      "Designed prompt engineering flow",
      "Integrated OpenAI API securely",
      "Implemented authentication & role-based access control",
    ],
    stack: ["Laravel", "OpenAI", "Authentication", "Security"],
    link: "https://example.com",
  },
],

  // Skills: recruiter-friendly + AI-readable categories
  skills: {
    Backend: ["PHP", "Laravel", "REST API Design", "MySQL", "Query Optimization", "Authentication & Authorization", "Payment Gateway Integration", "Security Best Practices", "Scalable Architecture Design"],
    Frontend: ["JavaScript", "Vue.js", "React.js", "Next.js", "Tailwind CSS", "Bootstrap"],
    AI: ["AI Chatbot Development", "AI Agent Systems", "LLM API Integration", "Prompt Engineering", "Automation Workflows", "Conversational UI Design"],
    "DevOps & Tools": ["Git", "Git Flow", "Bitbucket", "Linux", "VPS Deployment", "CI/CD", "Jira", "Payment Gateway Integration", "Docker (basic)", "Cloud Hosting (basic)", "Monitoring & Logging (basic)"],
    "Architecture & Quality": ["OOP", "SOLID", "Design Patterns", "Clean Code", "Refactoring", "Unit Testing", "TDD"],
    Leadership: ["Agile Methodologies (Scrum/Kanban)", "Team Leadership", "Code Reviews", "Project Planning", "Documentation"],
  } as Record<string, string[]>,
};