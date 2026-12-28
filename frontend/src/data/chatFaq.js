// ---------------------------------------------------------------------------
// Flujo de preguntas frecuentes (FAQ) del asistente del portfolio.
//
// Cada nodo es una pregunta con su respuesta y las preguntas que se sugieren
// después ("next"), lo que crea una conversación guiada y secuencial.
//   q        -> texto del botón / pregunta del usuario
//   a        -> respuesta (admite saltos de línea con \n)
//   next     -> ids de las preguntas sugeridas a continuación
//   keywords -> palabras clave para responder preguntas escritas a mano
//   action   -> (opcional) botón con enlace { label, href, external }
//
// Para añadir una pregunta: crea el nodo en "es" y "en" con el mismo id y
// enlázalo desde el "next" de otro nodo o desde "start".
// ---------------------------------------------------------------------------

const EMAIL = "nabanto18@gmail.com";
const LINKEDIN = "https://www.linkedin.com/in/cyndi-nayeli-silva-abanto/";
const GITHUB = "https://github.com/NayeliSilva2322";

export const chatFaq = {
  es: {
    start: ["quien", "actual", "experiencia", "proyectos", "investigacion", "skills", "contacto"],
    nodes: {
      quien: {
        q: "¿Quién es Cyndi?",
        a: "Cyndi Silva Abanto es AI Analytics Engineer y Data Scientist, Bachiller en Ingeniería Industrial y de Sistemas por la Universidad de Piura (UDEP). Se especializa en IA generativa, sistemas agénticos (LLM agents, RAG) y Computer Vision, y combina la ingeniería con la investigación aplicada.",
        next: ["actual", "educacion", "skills"],
        keywords: ["quien", "cyndi", "presentate", "perfil", "resumen", "sobre ella"],
      },
      actual: {
        q: "¿Dónde trabaja actualmente?",
        a: "Desde septiembre de 2026 trabaja como AI Analytics Engineer en WTS (World Textile Sourcing, Inc.), en modalidad híbrida en Lima, Perú.",
        next: ["wts", "experiencia", "disponibilidad"],
        keywords: ["trabaja", "actual", "actualmente", "wts", "world textile", "empresa", "empleo", "hoy"],
      },
      wts: {
        q: "¿Qué hace en WTS?",
        a: "En WTS desarrolla IA multimodal y automatización inteligente para operaciones logísticas:\n• Automatiza la planificación, el seguimiento de envíos, las alertas y las comunicaciones operativas con IA generativa.\n• Diseña agentes multimodales con PydanticAI, conectados a sistemas basados en grafos, que detectan inconsistencias y recomiendan acciones (+25% en indicadores de eficiencia operativa).\n• Construye pipelines con Azure Data Factory y SQL Server que reducen hasta 40% los tiempos de ejecución de tareas.",
        next: ["skills_ia", "proyectos", "contacto"],
        keywords: ["textil", "supply chain", "cadena de suministro", "azure data factory", "multimodal"],
      },
      experiencia: {
        q: "¿Qué experiencia tiene?",
        a: "Su trayectoria en orden cronológico inverso:\n• AI Analytics Engineer — WTS (2026 – actualidad)\n• Research Scientist Junior — Estación Científica Ramón Múgica (ene. – may. 2026)\n• Practicante Profesional — Dirección de Proyectos, UDEP (2025)\n• Asistente de Docencia — UDEP (2023 – 2024)\n¿Sobre cuál quieres saber más?",
        next: ["exp_estacion", "exp_udep", "exp_docencia"],
        keywords: ["experiencia", "trayectoria", "trabajos", "laboral", "carrera"],
      },
      exp_estacion: {
        q: "¿Qué hizo como Research Scientist?",
        a: "En la Estación Científica Ramón Múgica (Piura):\n• Procesó hasta 15 TB de datos meteorológicos con Python, Dask, PostgreSQL y SQL Server, con validaciones de calidad en Pydantic.\n• Automatizó la integración con APIs de NOAA y servicios Azure, ahorrando ~30% del trabajo manual (≈12 h/semana).\n• Desarrolló modelos de ML para predicción y detección de anomalías en series temporales, con reportes en Power BI.",
        next: ["exp_udep", "proj_piuranet", "skills_data"],
        keywords: ["research scientist", "estacion", "ramon", "mugica", "meteorologic", "15 tb", "noaa"],
      },
      exp_udep: {
        q: "¿Qué logró en la Dirección de Proyectos de UDEP?",
        a: "Como practicante profesional en UDEP (2025):\n• Redujo la validación de informes de ~2 horas a ~2 minutos (98% menos) con agentes LangGraph y un RAG sobre pgvector + DeepSeek.\n• Automatizó el seguimiento de observaciones en +10 proyectos con industrias en proceso de transformación digital, con un flujo de estados en LangGraph.\n• Creó dashboards en Power BI y MS Project (PMI, Agile/Scrum) y redujo ~30% del tiempo de procesos administrativos con Power Automate y Power Apps.",
        next: ["exp_docencia", "skills_ia", "proyectos"],
        keywords: ["practicante", "practicas", "direccion de proyectos", "langgraph", "deepseek", "power bi"],
      },
      exp_docencia: {
        q: "¿Tiene experiencia enseñando?",
        a: "Sí. Entre 2023 y 2024 fue Asistente de Docencia en UDEP en Sistemas de Bases de Datos y Álgebra Lineal: apoyó a más de 120 estudiantes en SQL y modelamiento relacional, y dictó talleres prácticos adaptando conceptos técnicos a distintos niveles.",
        next: ["comunidad", "educacion", "contacto"],
        keywords: ["docencia", "enseña", "profesora", "asistente", "estudiantes", "talleres", "teaching"],
      },
      proyectos: {
        q: "¿Qué proyectos ha desarrollado?",
        a: "Sus proyectos destacados:\n• PiuraNet — nowcasting de precipitaciones con Deep Learning.\n• BioSpace — RAG para artículos de biología espacial (NASA Space Apps).\n• LLM & RAG para documentos legales del Sistema Judicial de Piura.\n¿Cuál te interesa?",
        next: ["proj_piuranet", "proj_biospace", "proj_legal"],
        keywords: ["proyecto", "proyectos", "portafolio", "portfolio", "desarrollado", "construido"],
        action: { label: "Ver página de proyectos", href: "/proyectos" },
      },
      proj_piuranet: {
        q: "Cuéntame sobre PiuraNet",
        a: "PiuraNet (2025 – 2026) predice precipitaciones a corto plazo (nowcasting) a partir de datos de radar meteorológico. Compara U-Net, Swin Transformer, ConvLSTM, cGAN y modelos de difusión, con funciones de pérdida diseñadas para eventos extremos, pipelines en Airflow y trazabilidad con MLflow. Se presentó en LatinX in AI @ CVPR 2026 y WiCV @ ECCV 2026.",
        next: ["investigacion", "proj_biospace", "skills_cv"],
        keywords: ["piuranet", "precipitacion", "lluvia", "nowcasting", "radar", "tesis", "forecasting"],
      },
      proj_biospace: {
        q: "¿Qué es BioSpace?",
        a: "BioSpace fue su solución para el NASA Space Apps Challenge (oct. 2025): clasifica y analiza artículos de biología espacial con SciBERT y BioMedBERT, e incluye búsqueda semántica y un RAG sobre pgvector, servido con FastAPI, PostgreSQL, Docker y Azure.",
        next: ["proj_legal", "skills_ia", "contacto"],
        keywords: ["biospace", "nasa", "space apps", "scibert", "biomedbert", "biologia"],
      },
      proj_legal: {
        q: "¿Y el proyecto de documentos legales?",
        a: "Es una aplicación con LLMs para consultar documentos jurídicos del Sistema Judicial de Piura (2023). Incluye un pipeline RAG (embeddings, búsqueda semántica, recuperación de contexto) y fine-tuning con LoRA de un LLM open-source adaptado al dominio legal, integrado mediante APIs REST.",
        next: ["proj_piuranet", "skills_ia", "investigacion"],
        keywords: ["legal", "juridico", "judicial", "lora", "fine-tuning", "documentos legales"],
      },
      investigacion: {
        q: "¿Qué investigación ha presentado?",
        a: "• Póster «PiuraNet» en LatinX in AI Workshop @ CVPR 2026 (EE. UU.).\n• Travel Grant para el 2nd Workshop on Video LLMs @ CVPR 2026.\n• Resultados en WiCV @ ECCV 2026.\n• Póster en Summit of AI in LatAm – Sala'26 (Ecuador).",
        next: ["financiamiento", "proj_piuranet", "contacto"],
        keywords: ["investigacion", "paper", "poster", "cvpr", "eccv", "publicacion", "conferencia", "research"],
      },
      financiamiento: {
        q: "¿Ha recibido becas o financiamiento?",
        a: "Sí:\n• Financiamiento de PROCIENCIA – CONCYTEC (Concurso de Tesis de Pregrado, 2025) para su investigación.\n• Becaria de PhawAI – Connecting Peruvian Researchers in AI (2024).\n• Becaria del TaReCDa Regional Workshop en ciencia de datos (Ecuador, 2023).\n• Travel Grant para CVPR 2026.",
        next: ["investigacion", "educacion", "comunidad"],
        keywords: ["beca", "financiamiento", "concytec", "prociencia", "phawai", "grant", "fondos"],
      },
      skills: {
        q: "¿Qué tecnologías domina?",
        a: "Trabaja principalmente con Python y tiene tres áreas fuertes. ¿Cuál te interesa?\n• IA generativa y agentes\n• Machine Learning y Computer Vision\n• Datos, cloud y MLOps",
        next: ["skills_ia", "skills_cv", "skills_data"],
        keywords: ["skills", "habilidades", "tecnologias", "stack", "herramientas", "domina", "sabe"],
      },
      skills_ia: {
        q: "IA generativa y agentes",
        a: "LLMs, Agentic AI, RAG, GraphRAG, Tool Calling, Prompt Engineering, embeddings y búsqueda semántica, fine-tuning con LoRA, NLP, OpenAI API, Gemini y orquestación con LangGraph. Despliega con FastAPI, Flask y Docker.",
        next: ["skills_cv", "exp_udep", "proyectos"],
        keywords: ["llm", "agente", "agentes", "rag", "graphrag", "grafo", "langgraph", "genai", "generativa", "prompt"],
      },
      skills_cv: {
        q: "Machine Learning y Computer Vision",
        a: "PyTorch, TensorFlow, Scikit-learn, Hugging Face Transformers y OpenCV. Tiene experiencia con arquitecturas espaciotemporales (U-Net, ConvLSTM, Swin Transformer, cGAN, difusión) y completó el programa University Expert in Advanced Techniques in Computer Vision (TECH, 2026).",
        next: ["skills_data", "proj_piuranet", "educacion"],
        keywords: ["computer vision", "vision", "deep learning", "pytorch", "tensorflow", "opencv", "machine learning", "ml"],
      },
      skills_data: {
        q: "Datos, cloud y MLOps",
        a: "SQL, PostgreSQL + pgvector, SQL Server, MySQL, Pandas, NumPy y Dask. En cloud usa Microsoft Azure (incluido Azure Data Factory), OCI y AWS. Para MLOps: MLflow, experiment tracking, evaluación de modelos y Airflow.",
        next: ["skills_ia", "exp_estacion", "contacto"],
        keywords: ["sql", "datos", "data", "cloud", "azure", "aws", "oci", "mlops", "mlflow", "postgres"],
      },
      educacion: {
        q: "¿Cuál es su formación?",
        a: "• Bachiller en Ingeniería Industrial y de Sistemas — Universidad de Piura (2020 – 2025).\n• University Expert in Advanced Techniques in Computer Vision — TECH Global University (2026).\n• En curso: Production AI Agents for Generative Media — DataTalks.Club (agentes de IA para medios multimodales).\nCertificaciones: OCI AI Foundations Associate (Oracle), Introduction to Deep Learning (NVIDIA DLI) y Data Science (Oracle Next Education & Alura Latam).",
        next: ["financiamiento", "skills", "cv"],
        keywords: ["educacion", "formacion", "estudios", "universidad", "udep", "bachiller", "certificacion", "titulo"],
      },
      comunidad: {
        q: "¿Hace voluntariado?",
        a: "Sí:\n• Digital Communications Lead en My Agents LATAM (desde dic. 2026): comunidad latinoamericana de agentes de IA; organizó .NET Conf 2026 Lima.\n• Aspire Leader, Cohorte 2 — Aspire Institute (2025): solución con Deep Learning para un reto socioeconómico; una de 5,463 finalistas entre 26,441.\n• Voluntaria en el Proyecto Social Lalaquiz (2023): recaudación de fondos para un invernadero escolar rural en Piura.\nTambién es miembro de IEEE.",
        next: ["contacto", "investigacion", "quien"],
        keywords: ["comunidad", "voluntariado", "voluntaria", "my agents", "aspire", "lalaquiz", "ieee", "net conf", "dotnet"],
      },
      disponibilidad: {
        q: "¿Está abierta a colaboraciones?",
        a: "Trabaja a tiempo completo en WTS, y está abierta a conversar sobre colaboraciones de investigación, charlas, comunidades y oportunidades en IA. Lo mejor es escribirle por email o LinkedIn.",
        next: ["contacto", "cv"],
        keywords: ["disponible", "disponibilidad", "colaborar", "colaboracion", "contratar", "freelance", "oportunidad", "charla"],
      },
      contacto: {
        q: "¿Cómo puedo contactarla?",
        a: `📧 ${EMAIL}\n📱 +51 916 702 985\n💼 LinkedIn: cyndi-nayeli-silva-abanto\n💻 GitHub: NayeliSilva2322`,
        next: ["cv", "disponibilidad", "quien"],
        keywords: ["contacto", "contactar", "email", "correo", "telefono", "celular", "linkedin", "github", "escribir"],
        action: { label: "Enviar email", href: `mailto:${EMAIL}`, external: true },
      },
      cv: {
        q: "¿Dónde descargo su CV?",
        a: "Puedes descargar su CV completo en PDF (español) con el botón de abajo. También está en la sección «Contacto & CV».",
        next: ["contacto", "experiencia"],
        keywords: ["cv", "curriculum", "hoja de vida", "pdf", "descargar", "resume"],
        action: { label: "Descargar CV (PDF)", href: "/cv/CV_Cyndi_Silva_Abanto.pdf", external: true },
      },
    },
  },

  en: {
    start: ["quien", "actual", "experiencia", "proyectos", "investigacion", "skills", "contacto"],
    nodes: {
      quien: {
        q: "Who is Cyndi?",
        a: "Cyndi Silva Abanto is an AI Analytics Engineer and Data Scientist with a B.Sc. in Industrial and Systems Engineering from Universidad de Piura (UDEP). She specializes in generative AI, agentic systems (LLM agents, RAG), and Computer Vision, combining engineering with applied research.",
        next: ["actual", "educacion", "skills"],
        keywords: ["who is", "cyndi", "introduce", "profile", "summary", "about her"],
      },
      actual: {
        q: "Where does she work now?",
        a: "Since September 2026 she has been an AI Analytics Engineer at WTS (World Textile Sourcing, Inc.), working hybrid in Lima, Peru.",
        next: ["wts", "experiencia", "disponibilidad"],
        keywords: ["work", "current", "currently", "wts", "world textile", "company", "job", "now"],
      },
      wts: {
        q: "What does she do at WTS?",
        a: "At WTS she builds multimodal AI and intelligent automation for logistics operations:\n• Automates planning, shipment tracking, alerts, and operational communications with generative AI.\n• Designs multimodal agents with PydanticAI, connected to graph-based systems, that detect inconsistencies and recommend actions (+25% in operational efficiency KPIs).\n• Builds Azure Data Factory and SQL Server pipelines that cut task execution times by up to 40%.",
        next: ["skills_ia", "proyectos", "contacto"],
        keywords: ["textile", "supply chain", "azure data factory", "multimodal"],
      },
      experiencia: {
        q: "What experience does she have?",
        a: "Her path, most recent first:\n• AI Analytics Engineer — WTS (2026 – present)\n• Junior Research Scientist — Ramón Múgica Scientific Station (Jan. – May 2026)\n• Professional Intern — Project Management Office, UDEP (2025)\n• Teaching Assistant — UDEP (2023 – 2024)\nWhich one would you like to know more about?",
        next: ["exp_estacion", "exp_udep", "exp_docencia"],
        keywords: ["experience", "background", "jobs", "career", "worked"],
      },
      exp_estacion: {
        q: "What did she do as a Research Scientist?",
        a: "At the Ramón Múgica Scientific Station (Piura):\n• Processed up to 15 TB of weather data with Python, Dask, PostgreSQL, and SQL Server, with Pydantic quality checks.\n• Automated integration with NOAA APIs and Azure services, saving ~30% of manual work (≈12 h/week).\n• Built ML models for time-series forecasting and anomaly detection, reported in Power BI.",
        next: ["exp_udep", "proj_piuranet", "skills_data"],
        keywords: ["research scientist", "station", "ramon", "mugica", "weather", "15 tb", "noaa"],
      },
      exp_udep: {
        q: "What did she achieve at UDEP's PMO?",
        a: "As a professional intern at UDEP (2025):\n• Cut report validation from ~2 hours to ~2 minutes (98% less) with LangGraph agents and a RAG on pgvector + DeepSeek.\n• Automated issue tracking across 10+ projects with industrial companies undergoing digital transformation, using a LangGraph state flow.\n• Built Power BI and MS Project dashboards (PMI, Agile/Scrum) and reduced admin process time by ~30% with Power Automate and Power Apps.",
        next: ["exp_docencia", "skills_ia", "proyectos"],
        keywords: ["intern", "internship", "project management", "langgraph", "deepseek", "power bi"],
      },
      exp_docencia: {
        q: "Does she have teaching experience?",
        a: "Yes. From 2023 to 2024 she was a Teaching Assistant at UDEP for Database Systems and Linear Algebra: she supported 120+ students in SQL and relational modeling and ran hands-on workshops adapted to different levels.",
        next: ["comunidad", "educacion", "contacto"],
        keywords: ["teaching", "teach", "assistant", "students", "workshops"],
      },
      proyectos: {
        q: "What projects has she built?",
        a: "Highlighted projects:\n• PiuraNet — Deep Learning precipitation nowcasting.\n• BioSpace — RAG over space-biology papers (NASA Space Apps).\n• LLM & RAG for legal documents of the Piura Judicial System.\nWhich one interests you?",
        next: ["proj_piuranet", "proj_biospace", "proj_legal"],
        keywords: ["project", "projects", "portfolio", "built"],
        action: { label: "Open projects page", href: "/proyectos" },
      },
      proj_piuranet: {
        q: "Tell me about PiuraNet",
        a: "PiuraNet (2025 – 2026) forecasts short-term precipitation (nowcasting) from weather-radar data. It compares U-Net, Swin Transformer, ConvLSTM, cGAN, and diffusion models, with loss functions designed for extreme events, Airflow pipelines, and MLflow tracking. It was presented at LatinX in AI @ CVPR 2026 and WiCV @ ECCV 2026.",
        next: ["investigacion", "proj_biospace", "skills_cv"],
        keywords: ["piuranet", "precipitation", "rain", "nowcasting", "radar", "thesis", "forecasting"],
      },
      proj_biospace: {
        q: "What is BioSpace?",
        a: "BioSpace was her NASA Space Apps Challenge solution (Oct. 2025): it classifies and analyzes space-biology papers with SciBERT and BioMedBERT, with semantic search and a RAG on pgvector, served with FastAPI, PostgreSQL, Docker, and Azure.",
        next: ["proj_legal", "skills_ia", "contacto"],
        keywords: ["biospace", "nasa", "space apps", "scibert", "biomedbert", "biology"],
      },
      proj_legal: {
        q: "And the legal documents project?",
        a: "An LLM application for querying legal documents of the Piura Judicial System (2023). It includes a RAG pipeline (embeddings, semantic search, context retrieval) and LoRA fine-tuning of an open-source LLM adapted to the legal domain, integrated through REST APIs.",
        next: ["proj_piuranet", "skills_ia", "investigacion"],
        keywords: ["legal", "law", "judicial", "lora", "fine-tuning"],
      },
      investigacion: {
        q: "What research has she presented?",
        a: "• “PiuraNet” poster at LatinX in AI Workshop @ CVPR 2026 (USA).\n• Travel Grant for the 2nd Workshop on Video LLMs @ CVPR 2026.\n• Results at WiCV @ ECCV 2026.\n• Poster at Summit of AI in LatAm – Sala'26 (Ecuador).",
        next: ["financiamiento", "proj_piuranet", "contacto"],
        keywords: ["research", "paper", "poster", "cvpr", "eccv", "publication", "conference"],
      },
      financiamiento: {
        q: "Has she received grants or funding?",
        a: "Yes:\n• PROCIENCIA (CONCYTEC) funding (Undergraduate Thesis Competition, 2025) for her research.\n• PhawAI – Connecting Peruvian Researchers in AI fellow (2024).\n• TaReCDa Regional Workshop fellow in data science (Ecuador, 2023).\n• Travel Grant for CVPR 2026.",
        next: ["investigacion", "educacion", "comunidad"],
        keywords: ["grant", "funding", "scholarship", "fellowship", "concytec", "prociencia", "phawai"],
      },
      skills: {
        q: "What technologies does she use?",
        a: "She works mainly in Python and has three strong areas. Which one interests you?\n• Generative AI & agents\n• Machine Learning & Computer Vision\n• Data, cloud & MLOps",
        next: ["skills_ia", "skills_cv", "skills_data"],
        keywords: ["skills", "technologies", "stack", "tools", "know", "tech"],
      },
      skills_ia: {
        q: "Generative AI & agents",
        a: "LLMs, Agentic AI, RAG, GraphRAG, Tool Calling, Prompt Engineering, embeddings and semantic search, LoRA fine-tuning, NLP, OpenAI API, Gemini, and orchestration with LangGraph. She deploys with FastAPI, Flask, and Docker.",
        next: ["skills_cv", "exp_udep", "proyectos"],
        keywords: ["llm", "agent", "agents", "rag", "graphrag", "graph", "langgraph", "genai", "generative", "prompt"],
      },
      skills_cv: {
        q: "Machine Learning & Computer Vision",
        a: "PyTorch, TensorFlow, Scikit-learn, Hugging Face Transformers, and OpenCV. Experienced with spatiotemporal architectures (U-Net, ConvLSTM, Swin Transformer, cGAN, diffusion) and completed the University Expert in Advanced Techniques in Computer Vision program (TECH, 2026).",
        next: ["skills_data", "proj_piuranet", "educacion"],
        keywords: ["computer vision", "vision", "deep learning", "pytorch", "tensorflow", "opencv", "machine learning", "ml", "framework"],
      },
      skills_data: {
        q: "Data, cloud & MLOps",
        a: "SQL, PostgreSQL + pgvector, SQL Server, MySQL, Pandas, NumPy, and Dask. Cloud: Microsoft Azure (including Azure Data Factory), OCI, and AWS. MLOps: MLflow, experiment tracking, model evaluation, and Airflow.",
        next: ["skills_ia", "exp_estacion", "contacto"],
        keywords: ["sql", "data", "cloud", "azure", "aws", "oci", "mlops", "mlflow", "postgres"],
      },
      educacion: {
        q: "What is her education?",
        a: "• B.Sc. in Industrial and Systems Engineering — Universidad de Piura (2020 – 2025).\n• University Expert in Advanced Techniques in Computer Vision — TECH Global University (2026).\n• In progress: Production AI Agents for Generative Media — DataTalks.Club (AI agents for multimodal media).\nCertifications: OCI AI Foundations Associate (Oracle), Introduction to Deep Learning (NVIDIA DLI), and Data Science (Oracle Next Education & Alura Latam).",
        next: ["financiamiento", "skills", "cv"],
        keywords: ["education", "degree", "university", "udep", "studies", "certification"],
      },
      comunidad: {
        q: "Does she volunteer?",
        a: "Yes:\n• Digital Communications Lead at My Agents LATAM (since Dec. 2026): a Latin American AI-agents community; organized .NET Conf 2026 Lima.\n• Aspire Leader, Cohort 2 — Aspire Institute (2025): Deep Learning solution for a socioeconomic challenge; one of 5,463 finalists out of 26,441.\n• Volunteer at the Lalaquiz Social Project (2023): fundraising for a rural school greenhouse in Piura.\nShe is also an IEEE member.",
        next: ["contacto", "investigacion", "quien"],
        keywords: ["community", "volunteer", "volunteering", "my agents", "aspire", "lalaquiz", "ieee", "net conf", "dotnet"],
      },
      disponibilidad: {
        q: "Is she open to collaborations?",
        a: "She works full-time at WTS and is open to talking about research collaborations, talks, communities, and AI opportunities. Email or LinkedIn is the best way to reach her.",
        next: ["contacto", "cv"],
        keywords: ["available", "availability", "collaborate", "collaboration", "hire", "freelance", "opportunity", "talk"],
      },
      contacto: {
        q: "How can I contact her?",
        a: `📧 ${EMAIL}\n📱 +51 916 702 985\n💼 LinkedIn: cyndi-nayeli-silva-abanto\n💻 GitHub: NayeliSilva2322`,
        next: ["cv", "disponibilidad", "quien"],
        keywords: ["contact", "email", "mail", "phone", "linkedin", "github", "reach"],
        action: { label: "Send email", href: `mailto:${EMAIL}`, external: true },
      },
      cv: {
        q: "Where can I download her CV?",
        a: "You can download her full CV in PDF (English) with the button below. It's also in the “Contact & CV” section.",
        next: ["contacto", "experiencia"],
        keywords: ["cv", "resume", "pdf", "download", "curriculum"],
        action: { label: "Download CV (PDF)", href: "/cv/CV_Cyndi_Silva_Abanto_EN.pdf", external: true },
      },
    },
  },
};

export const CONTACT_LINKS = { EMAIL, LINKEDIN, GITHUB };

// Normaliza texto: minúsculas y sin tildes, para comparar con las keywords.
export function normalize(text) {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[¿?¡!.,;:()"]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

// Devuelve el id del nodo que mejor responde a una pregunta escrita, o null.
export function matchQuestion(faq, text) {
  const query = ` ${normalize(text)} `;
  const tokens = query.trim().split(" ");
  let best = null;
  let bestScore = 0;
  for (const [id, node] of Object.entries(faq.nodes)) {
    let score = 0;
    for (const kw of node.keywords || []) {
      const k = normalize(kw);
      let hit;
      if (k.includes(" ")) {
        hit = query.includes(` ${k}`); // frase: debe empezar en límite de palabra
      } else if (k.length <= 3) {
        hit = tokens.includes(k); // palabra corta: coincidencia exacta
      } else {
        hit = tokens.some((w) => w.startsWith(k)); // permite plurales/conjugaciones
      }
      if (hit) score += k.includes(" ") ? 2 : 1;
    }
    if (normalize(node.q) === normalize(text)) score += 5;
    if (score > bestScore) {
      bestScore = score;
      best = id;
    }
  }
  return best;
}
