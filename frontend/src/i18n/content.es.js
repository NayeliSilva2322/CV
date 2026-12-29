import { projectsEs } from "../data/projectsData.js";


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
    traits: ["Orientada a resultados", "Proactiva", "Atención al detalle", "Disciplinada", "Comunicativa"],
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
      { name: "Production AI Agents for Generative Media — DataTalks.Club (en curso)", date: "Dic. 2026 – Actualidad", url: "https://datatalks.club/courses/production-ai-agents-generative-media" },
      { name: "AI Agent Orchestration and Scaling — Edureka (Coursera)", date: "Oct. 2026", url: "https://www.coursera.org/account/accomplishments/verify/7RJZ8U4OTKD0" },
      { name: "AI Agents with Model Context Protocol & TypeScript — Vanderbilt University (Coursera)", date: "Oct. 2026", url: "https://www.coursera.org/account/accomplishments/records/B82L92CDPMJ6" },
      { name: "Fundamentals of Building AI Agents — IBM (Coursera)", date: "Sept. 2026", url: "https://www.coursera.org/account/accomplishments/records/4B0LIAZTHTMZ" },
      { name: "Formación SQL con MySQL Server de Oracle — ONE, Alura Latam", date: "Ago. 2026", url: "https://app.aluracursos.com/degree/certificate/856d7573-a044-48e6-89b5-bbd32f8df3d8" },
      { name: "Oracle Cloud Infrastructure AI Foundations Associate — Oracle", date: "Jun. 2026", url: "https://catalog-education.oracle.com/ords/certview/sharebadge?id=CB19F06B70C8BA907CE5DA9F05392E6BDA540059E4E64694C544DC191EF2DC48" },
      { name: "Programa ONE Tech Foundation G9 — Data Science, Alura Latam", date: "Mar. 2026", url: "https://app.aluracursos.com/program/certificate/fe67ae9b-c58a-409d-9206-d371c1020568" },
      { name: "Capacidades del Sistema Satelital Peruano en la Gestión de Riesgo de Desastres y Cambio Climático — CONIDA", date: "Ene. 2026", url: "" },
      { name: "Introduction to Deep Learning — NVIDIA Deep Learning Institute", date: "Feb. 2025", url: "https://learn.nvidia.com/certificates?id=61PYUv6ASA6fsJYqmcnHCw" },
    ],
  },

  hero: {
    lead: "Construyo sistemas de IA de punta a punta — desde la ingesta y modelamiento de datos hasta agentes con LLMs, RAG, GraphRAG y Computer Vision en producción. Hoy, desarrollo IA multimodal y automatización inteligente para operaciones en WTS.",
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
    nodes: ["Perfil", "Formación", "Certificaciones"],
    intro: "Analizo procesos y aplico soluciones digitales con IA multimodal y automatización.",
    facts: [
      { label: "Ahora", value: "AI Analytics Engineer en World Textile Sourcing (WTS), Lima" },
      { label: "Experiencia", value: "Alrededor de 2 años en IA generativa, sistemas agénticos y Computer Vision, de los datos a la API" },
      { label: "Investigación", value: "Computer Vision y Deep Learning, con financiamiento de PROCIENCIA. Presentada en talleres de CVPR y ECCV 2026" },
    ],
    educationLabel: "Formación",
    credentialLabel: "Ver credencial",
    certificationsLabel: "Certificaciones",
  },

  skillsUi: { whereAll: "Dónde lo aplico", whereTool: "Dónde usé", useOne: "evidencia", useMany: "evidencias", project: "Proyecto", job: "Experiencia", volunteer: "Voluntariado", study: "Estudios" },

  experienceUi: { showMore: "Ver más logros", showLess: "Ver menos" },

  experience: [
    {
      company: "WTS — World Textile Sourcing, Inc.",
      place: "Lima, Perú (híbrido)",
      role: "AI Analytics Engineer — Soluciones de IA y Automatización Logística",
      period: "Sept. 2026 – Actualidad",
      bullets: [
        "Desarrollo soluciones de IA generativa para operaciones logísticas, automatizando la planificación, el control y seguimiento de envíos, la generación de alertas y las comunicaciones operativas.",
        "Diseño e implemento agentes de IA multimodales con PydanticAI, integrados con sistemas basados en grafos y documentación contextual para detectar inconsistencias, recomendar acciones correctivas y apoyar la toma de decisiones, contribuyendo a una mejora del 25% en los indicadores de eficiencia operativa.",
        "Desarrollo pipelines de integración y automatización de datos con Azure Data Factory y SQL Server para conectar fuentes empresariales y optimizar flujos operativos, reduciendo hasta un 40% los tiempos de ejecución de tareas.",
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
        "Automaticé el seguimiento del estado de levantamiento de observaciones en +10 proyectos con industrias en proceso de transformación digital, diseñando un flujo de estados con LangGraph (pendiente → en revisión → levantado → cerrado) que eliminó el rastreo manual en hojas de cálculo.",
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
      note: "Agentes multimodales con PydanticAI en WTS; LangGraph + RAG en UDEP",
      core: ["LLMs", "Agentic AI", "RAG", "GraphRAG", "LangGraph", "PydanticAI"],
      items: ["MCP", "Tool Calling", "Prompt Engineering", "Embeddings y búsqueda semántica", "Fine-tuning / LoRA", "NLP", "OpenAI API", "Gemini"],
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

  projects: projectsEs,
  projectsPage: {
    eyebrow: "Proyectos",
    title: "Proyectos",
    intro:
      "Selección de proyectos de IA, datos e investigación. Esta página vive aparte del resto del portfolio para poder ir sumando y actualizando proyectos con el tiempo.",
    repoLabel: "Ver todos mis repositorios en GitHub",
    backLabel: "Volver al inicio",
  },
  projectsUi: {
    prevLabel: "Proyecto anterior",
    nextLabel: "Siguiente proyecto",
    seeAllLabel: "Ver todos los proyectos con detalle",
    detailsLabel: "Ver detalles",
    backToDeck: "Volver a proyectos",
    problemLabel: "El reto",
    approachLabel: "Cómo lo resolví",
    resultsLabel: "Resultados",
    stackLabel: "Tecnologías",
    githubCta: "Ver código en GitHub",
    researchCta: "Ver en Investigación",
    exploreLabel: "Explora aquí",
    githubLabel: "Ver en GitHub",
    githubDisabledLabel: "Proyecto privado",
    closeMediaLabel: "Cerrar ampliación",
  },

  graph: {
    // Nombres cortos de las ramas, en el mismo orden que cada lista
    short: {
      proyectos: ["PiuraNet", "Soporte multimodal", "RAG legal", "Phishing y smishing", "BioSpace", "Acústica marina", "Conteo de personas", "Churn de clientes"],
      experiencia: ["AI Analytics · WTS", "Investigación · Ramón Múgica", "Proyectos · UDEP", "Docencia · UDEP"],
      skills: ["IA y agentes", "ML y visión", "Datos y cloud", "Software y APIs", "MLOps", "Gestión"],
      investigacion: ["LatinX in AI · CVPR", "WiCV · ECCV", "Travel Grant · CVPR", "Sala'26", "PROCIENCIA", "PhawAI", "TaReCDa", "IEEE"],
      voluntariado: ["My Agents LATAM", "Aspire Institute", "Proyecto Lalaquiz"],
    },
    title: "Explora mi perfil",
    hint: "Toca un nodo para abrirlo · arrastra para girar",
    ariaLabel: "Grafo del perfil",
    backLabel: "Volver al inicio",
    allLabel: "Ver el grafo completo",
    searchLabel: "Buscar en mi perfil",
    searchPlaceholder: "Busca: RAG, Python, CVPR…",
    clearLabel: "Limpiar búsqueda",
    resultOne: "resultado",
    resultMany: "resultados",
    noResults: "Sin resultados. Prueba con “agentes” o “visión”.",
    closeLabel: "Cerrar panel",
    prevLabel: "Anterior",
    nextLabel: "Siguiente",
    levelTopic: "Tema",
    levelDetail: "Detalle",
    levelLink: "Relacionado",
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
  researchUi: { allLabel: "Todo", projectCta: "Ver proyecto", linkCta: "Ver publicación" },

  research: [
    {
      title:
        "PiuraNet: Spatiotemporal Deep Learning for Radar-Based Precipitation Nowcasting in Piura",
      venue: "LatinX in AI Workshop @ CVPR 2026",
      url: "https://www.latinxinai.org/cvpr-2026",
      place: "USA",
      date: "2026",
      type: "Póster",
    },
    {
      title:
        "PiuraNet: Spatiotemporal Deep Learning for Radar-Based Precipitation Nowcasting in Piura",
      venue: "WiCV @ ECCV 2026",
      place: "Malmö, Suecia",
      date: "2026",
      type: "Póster",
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
      title: "Sesión de póster académico — programa intensivo de deep learning",
      venue: "Summit of AI in LatAm – Sala'26",
      url: "https://lasala.ai/posters/",
      place: "Ecuador",
      date: "2026",
      type: "Póster",
    },
    {
      title: "Selección para financiamiento en programa nacional competitivo",
      venue: "Concurso de Tesis de Pregrado — PROCIENCIA (CONCYTEC)",
      url: "https://prociencia.gob.pe/2025/02/tesis-de-pregrado-y-postgrado-en-ciencia-tecnologia-e-innovacion-tecnologica-2025-01/",
      place: "Perú",
      date: "2025",
      type: "Financiamiento",
    },
    {
      title: "Becaria en formación e investigación en inteligencia artificial",
      venue: "PhawAI – Connecting Peruvian Researchers in AI",
      url: "https://sites.google.com/view/phaw-ai/ediciones-anteriores/phawai-2024/seleccion/estudiantes-seleccionados-2024",
      place: "Perú",
      date: "2024",
      type: "Beca",
    },
    {
      title: "Capacitación especializada en ciencia de datos aplicada",
      venue: "TaReCDa Regional Workshop",
      url: "https://www.tarecda.org/participantes",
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
    contactLead:
      "¿Tienes un proyecto de IA, datos o automatización, una colaboración de investigación o una charla en mente? Escríbeme, con gusto conversamos.",
    linkLabels: { email: "Email", phone: "Teléfono", linkedin: "LinkedIn", github: "GitHub" },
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

  palette: { toNeon: "Cambiar a negro neón", toRosa: "Cambiar a rosa y morado" },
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
