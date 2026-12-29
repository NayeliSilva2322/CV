import { projectsEn } from "../data/projectsData.js";

// ---------------------------------------------------------------------------
// Full site content in ENGLISH. Mirrors content.es.js field by field so the
// UI can switch languages by swapping this whole "box". All facts are the
// same as the CV — this is a translation, not new content.
// ---------------------------------------------------------------------------

export const en = {
  meta: {
    htmlTitle: "Cyndi Silva Abanto — AI Engineer & Data Scientist",
  },

  nav: [
    { id: "inicio", label: "Overview" },
    { id: "proyectos", label: "Projects" },
    { id: "experiencia", label: "Experience" },
    { id: "skills", label: "Skills" },
    { id: "investigacion", label: "Research" },
    { id: "voluntariado", label: "Volunteering" },
    { id: "sobre-mi", label: "About me" },
    { id: "contacto", label: "Contact & CV" },
  ],
  sidebarStatus: "AI Analytics Engineer @ WTS",

  profile: {
    name: "Cyndi Silva Abanto",
    role: "AI Analytics Engineer @ WTS · Data Scientist & Agentic Systems",
    degree: "B.Sc. in Industrial and Systems Engineering",
    location: "Lima, Peru",
    phone: "+51 916 702 985",
    email: "nabanto18@gmail.com",
    linkedin: "https://www.linkedin.com/in/cyndi-nayeli-silva-abanto/", // TODO: paste your LinkedIn URL
    github: "https://github.com/NayeliSilva2322", // TODO: paste your GitHub URL
    traits: ["Results-oriented", "Proactive", "Attention to detail", "Disciplined", "Communicative"],
    education: [
      {
        school: "Universidad de Piura (UDEP)",
        place: "Piura, Peru",
        title: "B.Sc. in Industrial and Systems Engineering",
        period: "2020 – 2025",
      },
      {
        school: "TECH Global University",
        place: "",
        title: "University Expert in Advanced Techniques in Computer Vision",
        period: "Jan. 2026 – Jun. 2026",
      },
    ],
    certifications: [
      { name: "Production AI Agents for Generative Media — DataTalks.Club (in progress)", date: "Dec. 2026 – Present", url: "https://datatalks.club/courses/production-ai-agents-generative-media" },
      { name: "AI Agent Orchestration and Scaling — Edureka (Coursera)", date: "Oct. 2026", url: "https://www.coursera.org/account/accomplishments/verify/7RJZ8U4OTKD0" },
      { name: "AI Agents with Model Context Protocol & TypeScript — Vanderbilt University (Coursera)", date: "Oct. 2026", url: "https://www.coursera.org/account/accomplishments/records/B82L92CDPMJ6" },
      { name: "Fundamentals of Building AI Agents — IBM (Coursera)", date: "Sept. 2026", url: "https://www.coursera.org/account/accomplishments/records/4B0LIAZTHTMZ" },
      { name: "SQL with Oracle MySQL Server — ONE, Alura Latam", date: "Aug. 2026", url: "https://app.aluracursos.com/degree/certificate/856d7573-a044-48e6-89b5-bbd32f8df3d8" },
      { name: "Oracle Cloud Infrastructure AI Foundations Associate — Oracle", date: "Jun. 2026", url: "https://catalog-education.oracle.com/ords/certview/sharebadge?id=CB19F06B70C8BA907CE5DA9F05392E6BDA540059E4E64694C544DC191EF2DC48" },
      { name: "ONE Tech Foundation G9 Program — Data Science, Alura Latam", date: "Mar. 2026", url: "https://app.aluracursos.com/program/certificate/fe67ae9b-c58a-409d-9206-d371c1020568" },
      { name: "Peruvian Satellite System Capabilities for Disaster Risk Management and Climate Change — CONIDA", date: "Jan. 2026", url: "" },
      { name: "Introduction to Deep Learning — NVIDIA Deep Learning Institute", date: "Feb. 2025", url: "https://learn.nvidia.com/certificates?id=61PYUv6ASA6fsJYqmcnHCw" },
    ],
  },

  hero: {
    lead: "I build AI systems end to end — from data ingestion and modeling to LLM agents, RAG, GraphRAG, and Computer Vision in production. Today, building multimodal AI and intelligent automation for operations at WTS.",
    highlights: [
      { value: "CVPR 2026", label: "PiuraNet poster at LatinX in AI" },
      { value: "−98%", label: "validation time with agents + RAG" },
      { value: "15 TB", label: "of weather data processed" },
    ],
    status: "Now: AI Analytics Engineer at WTS · Lima",
    ctaMore: "Learn more",
    ctaCv: "Download CV",
    tags: ["Research", "AI agents · RAG · GraphRAG", "Computer Vision"],
    ticker: ["AI agents", "RAG", "GraphRAG", "LangGraph", "Computer Vision", "Deep Learning", "Azure Data Factory", "MLOps", "Nowcasting", "AI for the textile industry"],
    ctaProjects: "View projects",
    ctaContact: "Get in touch",
  },

  sectionTitles: {
    about: "About me",
    experience: "Experience",
    skills: "Skills & technologies",
    projects: "Projects",
    research: "Research & participation",
    contact: "Contact & CV",
    aiChat: "AI Chat",
  },

  about: {
    nodes: ["Profile", "Education", "Certifications"],
    intro: "I analyze processes and apply digital solutions with multimodal AI and automation.",
    facts: [
      { label: "Now", value: "AI Analytics Engineer at World Textile Sourcing (WTS), Lima" },
      { label: "Experience", value: "About 2 years in generative AI, agentic systems, and Computer Vision, from data to API" },
      { label: "Research", value: "Computer Vision and Deep Learning, funded by PROCIENCIA. Presented at CVPR and ECCV 2026 workshops" },
    ],
    educationLabel: "Education",
    credentialLabel: "View credential",
    certificationsLabel: "Certifications",
  },

  skillsUi: { whereAll: "Where I apply it", whereTool: "Where I used", useOne: "example", useMany: "examples", project: "Project", job: "Experience", volunteer: "Volunteering", study: "Education" },

  experienceUi: { showMore: "Show more achievements", showLess: "Show less" },

  experience: [
    {
      company: "WTS — World Textile Sourcing, Inc.",
      place: "Lima, Peru (hybrid)",
      role: "AI Analytics Engineer — AI Solutions & Logistics Automation",
      period: "Sept. 2026 – Present",
      bullets: [
        "Develop generative AI solutions for logistics operations, automating planning, shipment control and tracking, alert generation, and operational communications.",
        "Design and implement multimodal AI agents with PydanticAI, integrated with graph-based systems and contextual documentation to detect inconsistencies, recommend corrective actions, and support decision-making, contributing to a 25% improvement in operational efficiency KPIs.",
        "Build data integration and automation pipelines with Azure Data Factory and SQL Server to connect enterprise sources and streamline operational workflows, cutting task execution times by up to 40%.",
      ],
    },
    {
      company: "Estación Científica Ramón Múgica",
      place: "Piura, Peru",
      role: "Junior Research Scientist",
      period: "Jan. 2026 – May 2026",
      bullets: [
        "Processed up to 15 TB of weather data to feed analysis and modeling pipelines using Python, Dask, PostgreSQL, and SQL Server, adding data-quality validation with Pydantic to improve data reliability.",
        "Automated the integration and updating of external sources by connecting NOAA APIs and Azure services, cutting the team's manual workload by roughly 30% (≈12 h/week).",
        "Developed Machine Learning solutions for prediction and anomaly detection, integrating pretrained Hugging Face models and time-series techniques.",
        "Implemented and evaluated predictive models, feeding results into analytical processes and Power BI reports to track outcomes.",
      ],
    },
    {
      company: "Universidad de Piura (UDEP)",
      place: "Piura, Peru",
      role: "Professional Intern — Project Management Office",
      period: "Jan. 2025 – Dec. 2025",
      bullets: [
        "Cut reference- and link-validation time in project reports from ~2 hours to ~2 minutes (98% less) by building AI agents with LangGraph and a pgvector + DeepSeek RAG system to automatically verify the documentary integrity of minutes, milestones, and scope.",
        "Automated status tracking for observation follow-ups across 10+ projects with industrial companies undergoing digital transformation, designing a state flow with LangGraph (pending → under review → resolved → closed) that eliminated manual tracking in spreadsheets.",
        "Centralized tracking of indicators, risks, and milestones for academic and administrative projects, building Power BI and MS Project dashboards under PMI and Agile/Scrum methodologies, improving visibility for decision-making.",
        "Reduced manual administrative process time by approximately 30%, automating workflows with Excel VBA, Power Query, Power Apps, and Power Automate, and documenting requirements through use cases, UML, and flowcharts.",
      ],
    },
    {
      company: "Universidad de Piura (UDEP)",
      place: "Piura, Peru",
      role: "Teaching Assistant — Database Systems and Linear Algebra",
      period: "Mar. 2023 – Dec. 2024",
      bullets: [
        "Provided technical support to 120+ students on database design, SQL, relational modeling, and data analysis using MySQL.",
        "Led workshops and hands-on sessions on programming, databases, and linear algebra fundamentals, adapting technical concepts to different knowledge levels.",
        "Evaluated student solutions and gave structured feedback, strengthening students' ability to solve technical problems independently.",
      ],
    },
  ],

  skillGroups: [
    {
      category: "Generative AI & agents",
      note: "Multimodal agents with PydanticAI at WTS; LangGraph + RAG at UDEP",
      core: ["LLMs", "Agentic AI", "RAG", "GraphRAG", "LangGraph", "PydanticAI"],
      items: ["MCP", "Tool Calling", "Prompt Engineering", "Embeddings & semantic search", "Fine-tuning / LoRA", "NLP", "OpenAI API", "Gemini"],
    },
    {
      category: "Machine Learning & Computer Vision",
      note: "PiuraNet: U-Net, ConvLSTM, Swin Transformer, and diffusion",
      core: ["PyTorch", "Hugging Face Transformers", "Computer Vision"],
      items: ["TensorFlow", "Scikit-learn", "OpenCV", "Time series", "Anomaly detection"],
    },
    {
      category: "Data & cloud",
      note: "Up to 15 TB with Dask; Azure Data Factory pipelines",
      core: ["SQL", "PostgreSQL", "Microsoft Azure", "Azure Data Factory"],
      items: ["pgvector", "SQL Server", "MySQL", "Pandas / NumPy / Dask", "OCI", "AWS"],
    },
    {
      category: "Software engineering & APIs",
      note: "Backends for BioSpace and the legal system",
      core: ["Python", "FastAPI", "Docker"],
      items: ["JavaScript", "Flask", "REST APIs", "Microservices", "Git / GitHub"],
    },
    {
      category: "MLOps",
      note: "Experiment traceability and reproducibility in PiuraNet",
      core: ["MLflow", "Airflow"],
      items: ["Experiment tracking", "Model evaluation", "Reproducibility"],
    },
    {
      category: "Management & methodologies",
      note: "Project Management Office at UDEP",
      core: ["Agile / Scrum", "PMI"],
      items: ["Requirements engineering", "Process modeling (UML)", "Power BI", "Power Platform", "Technical documentation"],
    },
  ],

  projects: projectsEn,
  projectsPage: {
    eyebrow: "Projects",
    title: "Projects",
    intro:
      "A selection of AI, data, and research projects. This page lives apart from the rest of the portfolio so it's easy to keep adding and updating projects over time.",
    repoLabel: "See all my repositories on GitHub",
    backLabel: "Back to home",
  },
  projectsUi: {
    prevLabel: "Previous project",
    nextLabel: "Next project",
    seeAllLabel: "See all projects in detail",
    detailsLabel: "View details",
    backToDeck: "Back to projects",
    problemLabel: "The challenge",
    approachLabel: "How I solved it",
    resultsLabel: "Results",
    stackLabel: "Technologies",
    githubCta: "View code on GitHub",
    researchCta: "See in Research",
    exploreLabel: "Explore here",
    githubLabel: "View on GitHub",
    githubDisabledLabel: "Private project",
    closeMediaLabel: "Close enlarged view",
  },

  graph: {
    // Nombres cortos de las ramas, en el mismo orden que cada lista
    short: {
      proyectos: ["PiuraNet", "Multimodal support", "Legal RAG", "Phishing & smishing", "BioSpace", "Marine acoustics", "People counting", "Customer churn"],
      experiencia: ["AI Analytics · WTS", "Research · Ramón Múgica", "Projects · UDEP", "Teaching · UDEP"],
      skills: ["AI & agents", "ML & vision", "Data & cloud", "Software & APIs", "MLOps", "Management"],
      investigacion: ["LatinX in AI · CVPR", "WiCV · ECCV", "Travel Grant · CVPR", "Sala'26", "PROCIENCIA", "PhawAI", "TaReCDa", "IEEE"],
      voluntariado: ["My Agents LATAM", "Aspire Institute", "Lalaquiz Project"],
    },
    title: "Explore my profile",
    hint: "Tap a node to open it · drag to rotate",
    ariaLabel: "Profile graph",
    backLabel: "Back to overview",
    allLabel: "See the whole graph",
    searchLabel: "Search my profile",
    searchPlaceholder: "Try RAG, Python, CVPR…",
    clearLabel: "Clear search",
    resultOne: "result",
    resultMany: "results",
    noResults: "No results. Try “agents” or “vision”.",
    closeLabel: "Close panel",
    prevLabel: "Previous",
    nextLabel: "Next",
    levelTopic: "Topic",
    levelDetail: "Detail",
    levelLink: "Related",
  },

  volunteering: [
    {
      org: "My Agents LATAM",
      role: "Digital Communications Lead",
      period: "Dec. 2026 – Present",
      area: "Science and technology",
      text: "I lead digital communications for My Agents LATAM, a Latin American community focused on AI agents: social media, digital content, and organizing .NET Conf 2026 Lima, including post-event communications for attendees.",
    },
    {
      org: "Aspire Institute",
      role: "Aspire Leader — Cohort 2",
      period: "Mar. 2025 – May 2025",
      area: "Education",
      text: "Selected for the Aspire Leaders Program, a nonprofit initiative that grew out of Harvard University. Built a Deep Learning solution for a socioeconomic challenge and completed leadership training built on Harvard Business School resources. One of 5,463 finalists out of 26,441 participants.",
    },
    {
      org: "Lalaquiz Social Project",
      role: "Volunteer",
      period: "2023",
      area: "Education",
      text: "Supported fundraising initiatives to build a school greenhouse in a rural community in Lalaquiz, Piura.",
    },
  ],

  volunteeringUi: { title: "Volunteering" },
  researchUi: { allLabel: "All", projectCta: "View project", linkCta: "View source" },

  research: [
    {
      title:
        "PiuraNet: Spatiotemporal Deep Learning for Radar-Based Precipitation Nowcasting in Piura",
      venue: "LatinX in AI Workshop @ CVPR 2026",
      url: "https://www.latinxinai.org/cvpr-2026",
      place: "USA",
      date: "2026",
      type: "Poster",
    },
    {
      title:
        "PiuraNet: Spatiotemporal Deep Learning for Radar-Based Precipitation Nowcasting in Piura",
      venue: "WiCV @ ECCV 2026",
      place: "Malmö, Sweden",
      date: "2026",
      type: "Poster",
      url: "https://openreview.net/forum?id=c9xPmHZIdr",
    },
    {
      title: "2nd Workshop on Video Large Language Models in CVPR 2026",
      venue: "Travel Grant",
      url: "https://www.crcv.ucf.edu/cvpr2026-vidllms-workshop/#travel",
      place: "USA",
      date: "Jun. 2026",
      type: "Travel Grant",
    },
    {
      title: "Academic poster session — intensive deep learning program",
      venue: "Summit of AI in LatAm – Sala'26",
      url: "https://lasala.ai/posters/",
      place: "Ecuador",
      date: "2026",
      type: "Poster",
    },
    {
      title: "Selected for funding in a national competitive program",
      venue: "Undergraduate Thesis Competition — PROCIENCIA (CONCYTEC)",
      url: "https://prociencia.gob.pe/2025/02/tesis-de-pregrado-y-postgrado-en-ciencia-tecnologia-e-innovacion-tecnologica-2025-01/",
      place: "Peru",
      date: "2025",
      type: "Funding",
    },
    {
      title: "Fellow in AI training and research",
      venue: "PhawAI – Connecting Peruvian Researchers in AI",
      url: "https://sites.google.com/view/phaw-ai/ediciones-anteriores/phawai-2024/seleccion/estudiantes-seleccionados-2024",
      place: "Peru",
      date: "2024",
      type: "Fellowship",
    },
    {
      title: "Specialized training in applied data science",
      venue: "TaReCDa Regional Workshop",
      url: "https://www.tarecda.org/participantes",
      place: "Ecuador",
      date: "2023",
      type: "Fellowship",
    },
    {
      title: "IEEE Member",
      venue: "IEEE",
      place: "",
      date: "Current",
      type: "Membership",
    },
  ],

  contactCv: {
    contactLead: "Have an AI, data, or automation project, a research collaboration, or a talk in mind? Reach out — I'd love to talk.",
    linkLabels: { email: "Email", phone: "Phone", linkedin: "LinkedIn", github: "GitHub" },
    cvLabel: "Curriculum Vitae",
    cvLead:
      "Download the full PDF version, with the complete detail of experience, education, certifications, and projects.",
    // English CV — must exist at /public/cv/ with this exact filename.
    cvPath: "/cv/CV_Cyndi_Silva_Abanto_EN.pdf",
    downloadLabel: "Download CV (PDF)",
    viewInBrowserLabel: "View in browser",
  },

  aiChat: {
    anchorIntro:
      "This portfolio includes an assistant with guided FAQs about my experience, projects, and research. Open it from the floating button in the bottom-right corner.",
    openButton: "Open assistant",
    closeLabel: "Close chat",
    restartLabel: "Restart",
    panelHeader: "Assistant · Cyndi Silva Abanto",
    welcomeMessage:
      "Hi! 👋 I'm the assistant for Cyndi's portfolio. Pick a topic to get started or type your question.",
    fallbackMessage:
      "I don't have an exact answer for that, but I can tell you about these topics. For anything specific, email Cyndi at nabanto18@gmail.com.",
    thanksMessage:
      "You're welcome! If you'd like to keep the conversation going with Cyndi, here's how to reach her.",
    menuLabel: "Main menu",
    suggestionsLabel: "Suggested questions",
    placeholder: "Type your question…",
    sendLabel: "Send",
    errorMessage:
      "Couldn't reach the advanced assistant. Try the suggested questions.",
  },

  palette: { toNeon: "Switch to neon black", toRosa: "Switch to pink and purple" },
  languageToggle: {
    ariaLabel: "Switch language",
  },
  a11y: {
    openMenu: "Open menu",
    closeMenu: "Close menu",
    mainNav: "Main navigation",
    home: "Home",
  },
};
