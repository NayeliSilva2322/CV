
export const es = {
  meta: {
    htmlTitle: "Cyndi Silva Abanto — AI Engineer & Data Scientist",
  },

  nav: [
    { id: "inicio", label: "Presentación" },
    { id: "proyectos", label: "Proyectos" },
    { id: "experiencia", label: "Experiencia" },
    { id: "skills", label: "Skills" },
    { id: "investigacion", label: "Investigación" },
    { id: "voluntariado", label: "Voluntariado" },
    { id: "sobre-mi", label: "Sobre mí" },
    { id: "contacto", label: "Contacto & CV" },
  ],
  sidebarStatus: "AI Analytics Engineer @ WTS",

  profile: {
    name: "Cyndi Silva Abanto",
    role: "AI Analytics Engineer @ WTS · Data Scientist & Agentic Systems",
    degree: "Bachiller en Ingeniería Industrial y de Sistemas",
    location: "Lima, Perú",
    phone: "+51 916 702 985",
    email: "nabanto18@gmail.com",
    linkedin: "https://www.linkedin.com/in/cyndi-nayeli-silva-abanto/", // TODO: pega tu URL de LinkedIn
    github: "https://github.com/NayeliSilva2322", // TODO: pega tu URL de GitHub
    summary: [
      "AI Analytics Engineer y Data Scientist especializada en IA generativa, sistemas agénticos (LLM agents, RAG) y Computer Vision. Actualmente en WTS (World Textile Sourcing) aplico agentes de IA multimodales y pipelines en Azure Data Factory a la cadena de suministro textil, con foco en eficiencia y sostenibilidad.",
      "Construyo soluciones end-to-end: ingesta y procesamiento de datos a gran escala (hasta 15 TB), modelos de Deep Learning, APIs con FastAPI, orquestación de agentes con LangGraph, contenedores con Docker y seguimiento de experimentos con MLflow.",
      "Me enfoco en resultados medibles: llevé la validación documental de ~2 horas a ~2 minutos con agentes LangGraph + RAG y reduje ~30% del trabajo manual automatizando pipelines de datos.",
      "Investigación aplicada financiada por CONCYTEC, con trabajos presentados en LatinX in AI @ CVPR 2026 y WiCV @ ECCV 2026. Complemento lo técnico con Agile/Scrum, gestión de requerimientos y comunicación de IA para equipos multidisciplinarios.",
    ],
    traits: ["Proactiva", "Disciplinada", "Orientada a objetivos", "Comunicativa"],
    education: [
      {
        school: "Universidad de Piura (UDEP)",
        place: "Piura, Perú",
        title: "Bachiller en Ingeniería Industrial y de Sistemas",
        period: "2020 – 2025",
      },
      {
        school: "TECH Global University",
        place: "",
        title: "University Expert in Advanced Techniques in Computer Vision",
        period: "Ene. 2026 – Jun. 2026",
      },
    ],
    certifications: [
      { name: "Oracle Cloud Infrastructure AI Foundations Associate", date: "Jun. 2026" },
      {
        name: "Introduction to Deep Learning — NVIDIA Deep Learning Institute",
        date: "Feb. 2025",
      },
      {
        name: "Data Science — ONE Tech Foundation, Oracle Next Education & Alura Latam",
        date: "Ene. 2025 – Mar. 2026",
      },
    ],
  },

  hero: {
    lead: "Construyo sistemas de IA de punta a punta — desde la ingesta y modelamiento de datos hasta agentes con LLMs, RAG, GraphRAG y Computer Vision en producción. Hoy, aplicando IA generativa a la cadena de suministro textil en WTS.",
    highlights: [
      { value: "CVPR 2026", label: "Póster PiuraNet en LatinX in AI" },
      { value: "−98%", label: "tiempo de validación con agentes + RAG" },
      { value: "15 TB", label: "de datos meteorológicos procesados" },
    ],
    status: "Ahora: AI Analytics Engineer en WTS · Lima",
    ctaMore: "Más información",
    ctaCv: "Descargar CV",
    tags: ["Research", "Agentes de IA · RAG · GraphRAG", "Computer Vision"],
    ticker: ["Agentes de IA", "RAG", "GraphRAG", "LangGraph", "Computer Vision", "Deep Learning", "Azure Data Factory", "MLOps", "Nowcasting", "IA para la industria textil"],
    ctaProjects: "Ver proyectos",
    ctaContact: "Contactar",
  },

  sectionTitles: {
    about: "Sobre mí",
    experience: "Experiencia",
    skills: "Skills y tecnologías",
    projects: "Proyectos",
    research: "Investigación y participación",
    contact: "Contacto & CV",
    aiChat: "AI Chat",
  },

  about: {
    educationLabel: "Educación",
    certificationsLabel: "Certificaciones",
  },

  skillsUi: { coreLabel: "Uso principal", moreLabel: "También", dragHint: "Arrastra la esfera para girarla" },

  experienceUi: { showMore: "Ver más logros", showLess: "Ver menos" },

  experience: [
    {
      company: "WTS — World Textile Sourcing, Inc.",
      place: "Lima, Perú (híbrido)",
      role: "AI Analytics Engineer",
      period: "Sept. 2026 – Actualidad",
      bullets: [
        "Desarrollo soluciones de IA generativa aplicadas a la cadena de suministro textil.",
        "Diseño e implemento agentes de IA multimodales para automatizar procesos operativos.",
        "Construyo pipelines de datos en Azure Data Factory para integrar fuentes de información del negocio.",
      ],
    },
    {
      company: "Estación Científica Ramón Múgica",
      place: "Piura, Perú",
      role: "Research Scientist Junior",
      period: "Ene. 2026 – May. 2026",
      bullets: [
        "Procesé hasta 15 TB de datos meteorológicos para alimentar pipelines de análisis y modelamiento, utilizando Python, Dask, PostgreSQL y SQL Server, incorporando validaciones de calidad con Pydantic para mejorar la confiabilidad de los datos.",
        "Automaticé la integración y actualización de fuentes externas, conectando APIs de NOAA y servicios Azure, reduciendo aproximadamente 30% del trabajo manual del equipo (≈12 h/semana).",
        "Desarrollé soluciones de Machine Learning para predicción y detección de anomalías, integrando modelos preentrenados de Hugging Face y técnicas para series temporales.",
        "Implementé y evalué modelos predictivos, integrando los resultados con procesos analíticos y reportes en Power BI para facilitar el seguimiento de los resultados.",
      ],
    },
    {
      company: "Universidad de Piura (UDEP)",
      place: "Piura, Perú",
      role: "Practicante Profesional — Dirección de Proyectos",
      period: "Ene. 2025 – Dic. 2025",
      bullets: [
        "Reduje el tiempo de validación de referencias y enlaces en informes de proyecto de ~2 horas a ~2 minutos (98% menos), implementando agentes de IA con LangGraph y un sistema de RAG basado en pgvector y DeepSeek para verificar automáticamente la integridad documental de actas, hitos y alcance.",
        "Automaticé el seguimiento del estado de levantamiento de observaciones en +10 proyectos, diseñando un flujo de estados con LangGraph (pendiente → en revisión → levantado → cerrado) que eliminó el rastreo manual en hojas de cálculo.",
        "Centralicé el seguimiento de indicadores, riesgos y milestones de proyectos académicos y administrativos, desarrollando dashboards en Power BI y MS Project bajo metodologías PMI y Agile/Scrum, mejorando la visibilidad para la toma de decisiones.",
        "Reducí en aproximadamente 30% el tiempo de procesos administrativos manuales, automatizando flujos con Excel VBA, Power Query, Power Apps y Power Automate, y documentando los requerimientos mediante casos de uso, UML y flujogramas.",
      ],
    },
    {
      company: "Universidad de Piura (UDEP)",
      place: "Piura, Perú",
      role: "Asistente de Docencia — Sistemas de Bases de Datos y Álgebra Lineal",
      period: "Mar. 2023 – Dic. 2024",
      bullets: [
        "Brindé soporte técnico a +120 estudiantes en diseño de bases de datos, SQL, modelamiento relacional y análisis de información utilizando MySQL.",
        "Dicté talleres y sesiones prácticas sobre programación, bases de datos y fundamentos de álgebra lineal, adaptando conceptos técnicos a distintos niveles de conocimiento.",
        "Evalué soluciones y proporcioné retroalimentación estructurada, fortaleciendo la capacidad de los estudiantes para resolver problemas técnicos de forma autónoma.",
      ],
    },
  ],

  skillGroups: [
    {
      category: "IA generativa y agentes",
      note: "Agentes multimodales en WTS; LangGraph + RAG en UDEP",
      core: ["LLMs", "Agentic AI", "RAG", "GraphRAG", "LangGraph"],
      items: ["Tool Calling", "Prompt Engineering", "Embeddings y búsqueda semántica", "Fine-tuning / LoRA", "NLP", "OpenAI API", "Gemini"],
    },
    {
      category: "Machine Learning y Computer Vision",
      note: "PiuraNet: U-Net, ConvLSTM, Swin Transformer y difusión",
      core: ["PyTorch", "Hugging Face Transformers", "Computer Vision"],
      items: ["TensorFlow", "Scikit-learn", "OpenCV", "Series temporales", "Detección de anomalías"],
    },
    {
      category: "Datos y cloud",
      note: "Hasta 15 TB con Dask; pipelines en Azure Data Factory",
      core: ["SQL", "PostgreSQL", "Microsoft Azure", "Azure Data Factory"],
      items: ["pgvector", "SQL Server", "MySQL", "Pandas / NumPy / Dask", "OCI", "AWS"],
    },
    {
      category: "Ingeniería de software y APIs",
      note: "Backends de BioSpace y del sistema legal",
      core: ["Python", "FastAPI", "Docker"],
      items: ["JavaScript", "Flask", "REST APIs", "Microservices", "Git / GitHub"],
    },
    {
      category: "MLOps",
      note: "Trazabilidad y reproducibilidad de experimentos en PiuraNet",
      core: ["MLflow", "Airflow"],
      items: ["Experiment tracking", "Evaluación de modelos", "Reproducibilidad"],
    },
    {
      category: "Gestión y metodologías",
      note: "Dirección de Proyectos en UDEP",
      core: ["Agile / Scrum", "PMI"],
      items: ["Ingeniería de requerimientos", "Modelado de procesos (UML)", "Power BI", "Power Platform", "Documentación técnica"],
    },
  ],

  projects: [
    {
      id: "piuranet-precipitation",
      title: "Predicción de Precipitaciones con Redes Neuronales Profundas",
      place: "Piura, Perú",
      period: "Jun. 2025 – May. 2026",
      description:
        "Diseño, desarrollo y evaluación de modelos de Deep Learning para precipitation nowcasting (U-Net, Swin Transformer, ConvLSTM, cGAN y modelos de difusión) sobre datos multidimensionales de radar meteorológico, con pipelines de preprocesamiento en Airflow y seguimiento de experimentos con MLflow. Resultados presentados en LatinX in AI Workshop @ CVPR 2026 y WiCV @ ECCV 2026.",
      tags: ["Deep Learning", "PyTorch", "Airflow", "MLflow", "Computer Vision"],
      summary: "Nowcasting de lluvias con U-Net, ConvLSTM, Swin Transformer y modelos de difusión sobre radar meteorológico. Tesis financiada por CONCYTEC, presentada en CVPR y ECCV 2026.",
      visual: "radar",
      github: "",
      link: "",
      image: "",
      video: "",
    },
    {
      id: "biospace-nasa-space-apps",
      title: "BioSpace — NASA Space Apps Challenge",
      place: "",
      period: "Oct. 2025",
      description:
        "Solución de IA para clasificación y análisis de artículos científicos de biología espacial con SciBERT y BioMedBERT. Incluye embeddings, búsqueda semántica y un sistema RAG sobre pgvector, integrado con FastAPI, PostgreSQL, Docker y Azure.",
      tags: ["RAG", "pgvector", "FastAPI", "Docker", "Azure"],
      summary: "Clasificación de artículos de biología espacial con SciBERT y BioMedBERT, más un RAG sobre pgvector. Ranking nacional y mención honrosa.",
      visual: "space",
      github: "",
      link: "",
      image: "",
      video: "",
    },
    {
      id: "llm-rag-legal",
      title: "LLM & RAG para Documentos Legales — Sistema Judicial de Piura",
      place: "",
      period: "Ago. 2023 – Dic. 2023",
      description:
        "Aplicación basada en LLMs para consulta inteligente de documentos jurídicos, con pipeline de RAG (embeddings, búsqueda semántica y recuperación de contexto) y fine-tuning con LoRA sobre un LLM open-source adaptado al dominio legal. Integración mediante APIs REST y backend conectado a base de datos.",
      tags: ["RAG", "LoRA", "Fine-tuning", "REST APIs"],
      summary: "Consulta de documentos jurídicos con un pipeline RAG y fine-tuning LoRA de un LLM open-source adaptado al dominio legal.",
      visual: "legal",
      github: "",
      link: "",
      image: "",
      video: "",
    },
  ],
  projectsPage: {
    eyebrow: "Proyectos",
    title: "Proyectos",
    intro:
      "Selección de proyectos de IA, datos e investigación. Esta página vive aparte del resto del portfolio para poder ir sumando y actualizando proyectos con el tiempo.",
    repoLabel: "Ver todos mis repositorios en GitHub",
    backLabel: "Volver al inicio",
  },
  projectsUi: {
    deckHint: "Arrastra la tarjeta, usa las flechas o toca un proyecto. El mazo avanza solo.",
    prevLabel: "Proyecto anterior",
    nextLabel: "Siguiente proyecto",
    seeAllLabel: "Ver todos los proyectos con detalle",
    exploreLabel: "Explora aquí",
    githubLabel: "Ver en GitHub",
    githubDisabledLabel: "Proyecto privado",
    closeMediaLabel: "Cerrar ampliación",
  },

  graph: {
    title: "Explora mi perfil",
    lead: "Cada nodo es una parte de mi trabajo. Elige un tema o una de sus ramas y el panel te muestra el detalle.",
    hint: "Toca un nodo para abrirlo · arrastra los nodos para jugar con el grafo",
    ariaLabel: "Grafo del perfil",
    backLabel: "Volver al inicio",
  },

  volunteering: [
    {
      org: "My Agents LATAM",
      role: "Digital Communications Lead",
      period: "Dic. 2026 – Actualidad",
      area: "Ciencia y tecnología",
      text: "Lidero las comunicaciones digitales de My Agents LATAM, una comunidad latinoamericana enfocada en agentes de IA: redes sociales, contenido digital y la organización de .NET Conf 2026 Lima, incluida la comunicación post-evento con los asistentes.",
    },
    {
      org: "Aspire Institute",
      role: "Aspire Leader — Cohorte 2",
      period: "Mar. 2025 – May. 2025",
      area: "Educación",
      text: "Seleccionada en el Aspire Leaders Program, iniciativa sin fines de lucro nacida en la Universidad de Harvard. Desarrollé una solución con Deep Learning para un reto socioeconómico y completé formación en liderazgo basada en recursos de Harvard Business School. Una de 5,463 finalistas entre 26,441 participantes.",
    },
    {
      org: "Proyecto Social Lalaquiz",
      role: "Voluntaria",
      period: "2023",
      area: "Educación",
      text: "Apoyé las iniciativas de recaudación de fondos para construir un invernadero escolar en una comunidad rural de Lalaquiz, Piura.",
    },
  ],

  volunteeringUi: { title: "Voluntariado" },
  researchUi: { flipHint: "Toca una tarjeta para girarla y ver dónde y cuándo." },

  research: [
    {
      title:
        "PiuraNet: Spatiotemporal Deep Learning for Radar-Based Precipitation Nowcasting in Piura",
      venue: "LatinX in AI Workshop @ CVPR 2026",
      place: "USA",
      date: "2026",
      type: "Póster",
    },
    {
      title: "2nd Workshop on Video Large Language Models in CVPR 2026",
      venue: "Travel Grant",
      place: "USA",
      date: "Jun. 2026",
      type: "Travel Grant",
    },
    {
      title: "Sesión de póster académico — programa intensivo de deep learning",
      venue: "Summit of AI in LatAm – Sala'26",
      place: "Ecuador",
      date: "2026",
      type: "Póster",
    },
    {
      title: "Selección para financiamiento en programa nacional competitivo",
      venue: "Concurso de Tesis de Pregrado — CONCYTEC",
      place: "Perú",
      date: "2025",
      type: "Financiamiento",
    },
    {
      title: "Becaria en formación e investigación en inteligencia artificial",
      venue: "PhawAI – Connecting Peruvian Researchers in AI",
      place: "Perú",
      date: "2025",
      type: "Beca",
    },
    {
      title: "Capacitación especializada en ciencia de datos aplicada",
      venue: "TaReCDa Regional Workshop",
      place: "Ecuador",
      date: "2023",
      type: "Beca",
    },
    {
      title: "Miembro de IEEE",
      venue: "IEEE",
      place: "",
      date: "Actual",
      type: "Membresía",
    },
  ],

  contactCv: {
    windowPath: "cyndi@portfolio: ~/contacto-y-cv",
    contactLabel: "Contacto",
    contactLead:
      "¿Tienes un proyecto de IA, datos o automatización, una colaboración de investigación o una charla en mente? Escríbeme, con gusto conversamos.",
    linkLabels: { email: "Email", phone: "Teléfono", linkedin: "LinkedIn", github: "GitHub" },
    viewProfileLabel: "Ver perfil",
    cvLabel: "Curriculum Vitae",
    cvLead:
      "Descarga la versión completa en PDF, con el detalle de experiencia, educación, certificaciones y proyectos.",
    // El archivo debe existir en /public/cv/ con este nombre exacto.
    cvPath: "/cv/CV_Cyndi_Silva_Abanto.pdf",
    downloadLabel: "Descargar CV (PDF)",
    viewInBrowserLabel: "Ver en el navegador",
  },

  aiChat: {
    anchorIntro:
      "Este portfolio incluye un asistente con preguntas frecuentes guiadas sobre mi experiencia, proyectos e investigación. Ábrelo desde el botón flotante en la esquina inferior derecha.",
    openButton: "Abrir asistente",
    closeLabel: "Cerrar chat",
    restartLabel: "Reiniciar",
    panelHeader: "Asistente · Cyndi Silva Abanto",
    welcomeMessage:
      "¡Hola! 👋 Soy el asistente del portfolio de Cyndi. Elige un tema para empezar o escribe tu pregunta.",
    fallbackMessage:
      "No tengo una respuesta exacta para eso, pero puedo contarte sobre estos temas. Si es algo específico, escríbele directamente a nabanto18@gmail.com.",
    thanksMessage:
      "¡Con gusto! Si quieres seguir conversando con Cyndi, aquí tienes cómo contactarla.",
    menuLabel: "Menú principal",
    suggestionsLabel: "Preguntas sugeridas",
    placeholder: "Escribe tu pregunta…",
    sendLabel: "Enviar",
    errorMessage:
      "No pude conectar con el asistente avanzado. Prueba con las preguntas sugeridas.",
  },

  languageToggle: {
    ariaLabel: "Cambiar idioma",
  },
  a11y: {
    openMenu: "Abrir menú",
    closeMenu: "Cerrar menú",
    mainNav: "Navegación principal",
    home: "Inicio",
  },
};
