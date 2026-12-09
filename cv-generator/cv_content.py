# Contenido del CV en español e inglés. Edita aquí y vuelve a ejecutar build_cv.py.

LINKEDIN = "https://www.linkedin.com/in/cyndi-nayeli-silva-abanto/"
GITHUB = "https://github.com/NayeliSilva2322"
PORTFOLIO = "https://cv-lovat-tau.vercel.app/"
EMAIL = "nabanto18@gmail.com"


def _contact(location):
    return (
        f"{location} &nbsp;|&nbsp; +51 916 702 985 &nbsp;|&nbsp; "
        f'<a href="mailto:{EMAIL}">{EMAIL}</a><br/>'
        f'<a href="{LINKEDIN}">LinkedIn</a> &nbsp;|&nbsp; '
        f'<a href="{GITHUB}">GitHub</a> &nbsp;|&nbsp; '
        f'<a href="{PORTFOLIO}">Portfolio</a>'
    )


CONTENT = {
    "es": {
        "filename": "CV_Cyndi_Silva_Abanto.pdf",
        "meta_title": "CV — Cyndi Silva Abanto",
        "meta_keywords": "AI Engineer, Data Scientist, LLM, RAG, Agentes de IA, Computer Vision, Deep Learning, MLOps",
        "name": "CYNDI SILVA ABANTO",
        "headline": "AI Analytics Engineer &nbsp;·&nbsp; Data Scientist &nbsp;·&nbsp; Generative AI, LLM Agents & Computer Vision",
        "contact": _contact("Lima, Perú"),
        "labels": {
            "summary": "Perfil profesional",
            "experience": "Experiencia laboral",
            "projects": "Proyectos de IA e investigación",
            "education": "Educación",
            "recognition": "Reconocimientos e investigación",
            "certifications": "Certificaciones",
            "community": "Voluntariado y comunidad",
            "skills": "Habilidades",
        },
        "summary": (
            "AI Analytics Engineer y Data Scientist especializada en <b>IA generativa, sistemas agénticos (LLM agents, RAG) "
            "y Computer Vision</b>. Actualmente en WTS aplico agentes de IA multimodales y pipelines en Azure Data Factory a la "
            "cadena de suministro textil. Construyo soluciones end-to-end: procesamiento de datos a gran escala (hasta 15 TB), "
            "modelos de Deep Learning, APIs con FastAPI, orquestación con LangGraph, Docker y MLflow. Resultados medibles: "
            "validación documental de <b>~2 h a ~2 min</b> con agentes + RAG y <b>~30% menos trabajo manual</b> automatizando pipelines. "
            "Investigación financiada por CONCYTEC y presentada en <b>LatinX in AI @ CVPR 2026</b> y <b>WiCV @ ECCV 2026</b>."
        ),
        "experience": [
            {
                "title": "WTS — World Textile Sourcing, Inc. &nbsp;·&nbsp; Lima, Perú (híbrido)",
                "date": "Sept. 2026 – Actualidad",
                "sub": "AI Analytics Engineer",
                "bullets": [
                    "Desarrollo soluciones de IA generativa aplicadas a la cadena de suministro textil.",
                    "Diseño e implemento agentes de IA multimodales para automatizar procesos operativos.",
                    "Construyo pipelines de datos en Azure Data Factory para integrar fuentes de información del negocio.",
                ],
            },
            {
                "title": "Estación Científica Ramón Múgica &nbsp;·&nbsp; Piura, Perú",
                "date": "Ene. 2026 – May. 2026",
                "sub": "Research Scientist Junior",
                "bullets": [
                    "Procesé hasta <b>15 TB</b> de datos meteorológicos con Python, Dask, PostgreSQL y SQL Server, con validaciones de calidad en Pydantic.",
                    "Automaticé la integración de fuentes externas (APIs de NOAA y servicios Azure), reduciendo <b>~30% del trabajo manual</b> del equipo (≈12 h/semana).",
                    "Desarrollé modelos de Machine Learning para predicción y detección de anomalías en series temporales, con modelos preentrenados de Hugging Face e Isolation Forest.",
                    "Integré los resultados de los modelos en reportes de Power BI para el seguimiento de indicadores.",
                ],
            },
            {
                "title": "Universidad de Piura (UDEP) &nbsp;·&nbsp; Piura, Perú",
                "date": "Ene. 2025 – Dic. 2025",
                "sub": "Practicante Profesional — Dirección de Proyectos, Facultad de Ingeniería",
                "bullets": [
                    "Reduje la validación de referencias en informes de <b>~2 horas a ~2 minutos (−98%)</b> con agentes de IA en LangGraph y un RAG sobre pgvector y DeepSeek.",
                    "Automaticé el seguimiento de observaciones en <b>+10 proyectos</b> con un flujo de estados en LangGraph, eliminando el rastreo manual en hojas de cálculo.",
                    "Desarrollé dashboards en Power BI y MS Project (PMI, Agile/Scrum) para indicadores, riesgos y milestones.",
                    "Reduje <b>~30%</b> el tiempo de procesos administrativos con Excel VBA, Power Query, Power Apps y Power Automate, documentando requerimientos con casos de uso y UML.",
                ],
            },
            {
                "title": "Universidad de Piura (UDEP) &nbsp;·&nbsp; Piura, Perú",
                "date": "Mar. 2023 – Dic. 2024",
                "sub": "Asistente de Docencia — Sistemas de Bases de Datos y Álgebra Lineal",
                "bullets": [
                    "Brindé soporte a <b>+120 estudiantes</b> en diseño de bases de datos, SQL y modelamiento relacional con MySQL.",
                    "Dicté talleres de programación, bases de datos y álgebra lineal, y evalué soluciones con retroalimentación estructurada.",
                ],
            },
        ],
        "projects": [
            {
                "title": "PiuraNet — Predicción de precipitaciones con Deep Learning sobre radar",
                "date": "Jun. 2025 – May. 2026",
                "bullets": [
                    "Desarrollé y evalué modelos de precipitation nowcasting (U-Net, Swin Transformer, ConvLSTM, cGAN y modelos de difusión) sobre datos multidimensionales de radar, con transfer learning y fine-tuning.",
                    "Diseñé funciones de pérdida para el desbalance de clases y eventos extremos; pipelines en Airflow y trazabilidad de experimentos con MLflow.",
                    "Tesis financiada por CONCYTEC; resultados presentados en LatinX in AI @ CVPR 2026 y WiCV @ ECCV 2026.",
                ],
            },
            {
                "title": "Agente de soporte técnico multimodal (GitHub: customer-support-ai-agent)",
                "date": "",
                "bullets": [
                    "Pipeline de triaje, diagnóstico, plan y respuesta con Gemini sobre texto e imagen; RAG de conocimiento, memoria a largo plazo, FastAPI, Streamlit, SQLite, Langfuse y Docker Compose.",
                ],
            },
            {
                "title": "BioSpace — NASA Space Apps Challenge",
                "date": "Oct. 2025",
                "bullets": [
                    "Clasificación de artículos de biología espacial con SciBERT y BioMedBERT, y un sistema RAG con búsqueda semántica sobre pgvector (evaluado con Cosine Similarity y BERTScore).",
                    "Backend con FastAPI, PostgreSQL y Docker en Azure; el equipo obtuvo ranking nacional y mención honrosa.",
                ],
            },
            {
                "title": "Detección de fraude por ingeniería social con Deep Learning",
                "date": "Feb. 2025",
                "bullets": [
                    "Sistema end-to-end de detección de anomalías con datos multivariados; ADASYN para el desbalance de clases y <b>AUC ≈ 85%</b>.",
                ],
            },
            {
                "title": "LLM & RAG para documentos legales — Sistema Judicial de Piura",
                "date": "Ago. 2023 – Dic. 2023",
                "bullets": [
                    "Aplicación con LLMs (Llama 3.2) para consulta de documentos jurídicos: pipeline RAG con embeddings y búsqueda semántica, y fine-tuning con LoRA al dominio legal.",
                    "Integración vía APIs REST con la base de datos; línea base de <b>58%</b> en la métrica de evaluación definida.",
                ],
            },
        ],
        "education": [
            {
                "title": "Universidad de Piura (UDEP) &nbsp;·&nbsp; Piura, Perú",
                "date": "2020 – 2025",
                "sub": "Bachiller en Ingeniería Industrial y de Sistemas",
            },
            {
                "title": "TECH Global University",
                "date": "Ene. 2026 – Jun. 2026",
                "sub": "University Expert in Advanced Techniques in Computer Vision",
            },
        ],
        "recognition": [
            "<b>LatinX in AI Workshop @ CVPR 2026</b> (EE. UU.): póster «PiuraNet: Spatiotemporal Deep Learning for Radar-Based Precipitation Nowcasting in Piura».",
            "<b>Travel Grant</b> — 2nd Workshop on Video Large Language Models, CVPR 2026 (Jun. 2026).",
            "<b>Proyecto financiado</b> — Concurso de Tesis de Pregrado, CONCYTEC (2025).",
            "<b>Summit of AI in LatAm – Sala'26</b> (Ecuador, 2026): sesión de póster académico.",
            "<b>PhawAI</b> — Connecting Peruvian Researchers in AI (2025) y <b>TaReCDa Regional Workshop</b> (Ecuador, 2023): becaria con travel grant.",
        ],
        "certifications": [
            "AI Agent Orchestration and Scaling — Edureka; AI Agents with Model Context Protocol & TypeScript — Vanderbilt University; Fundamentals of Building AI Agents — IBM (Coursera, Sept. – Oct. 2026)",
            "Oracle Cloud Infrastructure Certified Foundations Associate (Jun. 2026)",
            "Formación SQL con MySQL Server de Oracle y Programa ONE Tech Foundation G9 — Data Science, Alura Latam (2026)",
            "Introduction to Deep Learning — NVIDIA Deep Learning Institute (Feb. 2025)",
        ],
        "community": [
            "<b>My Agents LATAM</b> — Digital Communications Lead (Dic. 2026 – Actualidad): comunicaciones digitales de una comunidad latinoamericana de agentes de IA; organización de .NET Conf 2026 Lima.",
            "<b>Aspire Institute</b> — Aspire Leader, Cohorte 2 (Mar. – May. 2025): solución con Deep Learning para un reto socioeconómico y formación en liderazgo; una de 5,463 finalistas entre 26,441 participantes.",
            "<b>Proyecto Social Lalaquiz</b> — Voluntaria (2023): recaudación de fondos para un invernadero escolar en una comunidad rural de Piura.",
            "Miembro de <b>IEEE</b>.",
        ],
        "skills": [
            ("IA generativa y agentes", "LLMs, Agentic AI, LangGraph, RAG, GraphRAG, Tool Calling, Prompt Engineering, Embeddings, Semantic Search, Fine-tuning (LoRA), NLP, OpenAI API, Gemini"),
            ("ML y Computer Vision", "PyTorch, TensorFlow, Scikit-learn, Hugging Face Transformers, OpenCV, series temporales, detección de anomalías"),
            ("Ingeniería y APIs", "Python, SQL, JavaScript, C++, FastAPI, Flask, REST APIs, Microservices, Docker, Git/GitHub"),
            ("Datos y cloud", "PostgreSQL, pgvector, SQL Server, MySQL, Pandas, NumPy, Dask, Airflow, Microsoft Azure (Azure Data Factory), OCI, AWS, HPC (Slurm), CUDA/GPU"),
            ("MLOps", "MLflow, experiment tracking, evaluación y reproducibilidad de modelos"),
            ("Gestión", "Agile/Scrum, PMI, ingeniería de requerimientos, modelado de procesos (UML), Power BI, Power Platform"),
            ("Idiomas", "Español (nativo), Inglés (intermedio, B1)"),
        ],
    },
    "en": {
        "filename": "CV_Cyndi_Silva_Abanto_EN.pdf",
        "meta_title": "CV — Cyndi Silva Abanto",
        "meta_keywords": "AI Engineer, Data Scientist, LLM, RAG, AI Agents, Computer Vision, Deep Learning, MLOps",
        "name": "CYNDI SILVA ABANTO",
        "headline": "AI Analytics Engineer &nbsp;·&nbsp; Data Scientist &nbsp;·&nbsp; Generative AI, LLM Agents & Computer Vision",
        "contact": _contact("Lima, Peru"),
        "labels": {
            "summary": "Professional summary",
            "experience": "Work experience",
            "projects": "AI & research projects",
            "education": "Education",
            "recognition": "Research & recognition",
            "certifications": "Certifications",
            "community": "Volunteering & community",
            "skills": "Skills",
        },
        "summary": (
            "AI Analytics Engineer and Data Scientist specialized in <b>generative AI, agentic systems (LLM agents, RAG), and "
            "Computer Vision</b>. At WTS I apply multimodal AI agents and Azure Data Factory pipelines to the textile supply chain. "
            "I build end-to-end solutions: large-scale data processing (up to 15 TB), Deep Learning models, FastAPI services, "
            "LangGraph orchestration, Docker, and MLflow. Measurable results: document validation cut from <b>~2 h to ~2 min</b> "
            "with agents + RAG and <b>~30% less manual work</b> through pipeline automation. CONCYTEC-funded research presented at "
            "<b>LatinX in AI @ CVPR 2026</b> and <b>WiCV @ ECCV 2026</b>."
        ),
        "experience": [
            {
                "title": "WTS — World Textile Sourcing, Inc. &nbsp;·&nbsp; Lima, Peru (hybrid)",
                "date": "Sept. 2026 – Present",
                "sub": "AI Analytics Engineer",
                "bullets": [
                    "Develop generative AI solutions applied to the textile supply chain.",
                    "Design and implement multimodal AI agents to automate operational processes.",
                    "Build data pipelines in Azure Data Factory to integrate business data sources.",
                ],
            },
            {
                "title": "Ramón Múgica Scientific Station &nbsp;·&nbsp; Piura, Peru",
                "date": "Jan. 2026 – May 2026",
                "sub": "Junior Research Scientist",
                "bullets": [
                    "Processed up to <b>15 TB</b> of weather data with Python, Dask, PostgreSQL, and SQL Server, with Pydantic data-quality checks.",
                    "Automated integration of external sources (NOAA APIs and Azure services), cutting the team's manual work by <b>~30%</b> (≈12 h/week).",
                    "Built Machine Learning models for time-series forecasting and anomaly detection using pretrained Hugging Face models and Isolation Forest.",
                    "Delivered model results through Power BI reports to track key indicators.",
                ],
            },
            {
                "title": "Universidad de Piura (UDEP) &nbsp;·&nbsp; Piura, Peru",
                "date": "Jan. 2025 – Dec. 2025",
                "sub": "Professional Intern — Project Management Office, Faculty of Engineering",
                "bullets": [
                    "Cut report reference validation from <b>~2 hours to ~2 minutes (−98%)</b> with LangGraph AI agents and a RAG on pgvector and DeepSeek.",
                    "Automated issue tracking across <b>10+ projects</b> with a LangGraph state flow, eliminating manual spreadsheet tracking.",
                    "Built Power BI and MS Project dashboards (PMI, Agile/Scrum) for indicators, risks, and milestones.",
                    "Reduced administrative process time by <b>~30%</b> with Excel VBA, Power Query, Power Apps, and Power Automate, documenting requirements with use cases and UML.",
                ],
            },
            {
                "title": "Universidad de Piura (UDEP) &nbsp;·&nbsp; Piura, Peru",
                "date": "Mar. 2023 – Dec. 2024",
                "sub": "Teaching Assistant — Database Systems and Linear Algebra",
                "bullets": [
                    "Supported <b>120+ students</b> in database design, SQL, and relational modeling with MySQL.",
                    "Ran workshops on programming, databases, and linear algebra, and evaluated work with structured feedback.",
                ],
            },
        ],
        "projects": [
            {
                "title": "PiuraNet — Radar-based precipitation nowcasting with Deep Learning",
                "date": "Jun. 2025 – May 2026",
                "bullets": [
                    "Developed and evaluated nowcasting models (U-Net, Swin Transformer, ConvLSTM, cGAN, and diffusion models) on multidimensional radar data, using transfer learning and fine-tuning.",
                    "Designed loss functions for class imbalance and extreme events; Airflow pipelines and MLflow experiment tracking.",
                    "CONCYTEC-funded thesis; results presented at LatinX in AI @ CVPR 2026 and WiCV @ ECCV 2026.",
                ],
            },
            {
                "title": "Multimodal technical-support agent (GitHub: customer-support-ai-agent)",
                "date": "",
                "bullets": [
                    "Triage, diagnosis, plan, and Gemini answer pipeline over text and images; knowledge RAG, long-term memory, FastAPI, Streamlit, SQLite, Langfuse, and Docker Compose.",
                ],
            },
            {
                "title": "BioSpace — NASA Space Apps Challenge",
                "date": "Oct. 2025",
                "bullets": [
                    "Space-biology paper classification with SciBERT and BioMedBERT, plus a RAG system with semantic search on pgvector (evaluated with Cosine Similarity and BERTScore).",
                    "FastAPI, PostgreSQL, and Docker backend on Azure; the team earned a national ranking and an honorable mention.",
                ],
            },
            {
                "title": "Social engineering fraud detection with Deep Learning",
                "date": "Feb. 2025",
                "bullets": [
                    "End-to-end anomaly detection system on multivariate data; ADASYN for class imbalance, reaching <b>AUC ≈ 85%</b>.",
                ],
            },
            {
                "title": "LLM & RAG for legal documents — Piura Judicial System",
                "date": "Aug. 2023 – Dec. 2023",
                "bullets": [
                    "LLM application (Llama 3.2) for querying legal documents: RAG pipeline with embeddings and semantic search, plus LoRA fine-tuning for the legal domain.",
                    "Integrated with the database through REST APIs; <b>58%</b> baseline on the defined evaluation metric.",
                ],
            },
        ],
        "education": [
            {
                "title": "Universidad de Piura (UDEP) &nbsp;·&nbsp; Piura, Peru",
                "date": "2020 – 2025",
                "sub": "B.Sc. in Industrial and Systems Engineering",
            },
            {
                "title": "TECH Global University",
                "date": "Jan. 2026 – Jun. 2026",
                "sub": "University Expert in Advanced Techniques in Computer Vision",
            },
        ],
        "recognition": [
            "<b>LatinX in AI Workshop @ CVPR 2026</b> (USA): poster “PiuraNet: Spatiotemporal Deep Learning for Radar-Based Precipitation Nowcasting in Piura.”",
            "<b>Travel Grant</b> — 2nd Workshop on Video Large Language Models, CVPR 2026 (Jun. 2026).",
            "<b>Funded research project</b> — CONCYTEC Undergraduate Thesis Competition (2025).",
            "<b>Summit of AI in LatAm – Sala'26</b> (Ecuador, 2026): academic poster session.",
            "<b>PhawAI</b> — Connecting Peruvian Researchers in AI (2025) and <b>TaReCDa Regional Workshop</b> (Ecuador, 2023): fellow with travel grant.",
        ],
        "certifications": [
            "AI Agent Orchestration and Scaling — Edureka; AI Agents with Model Context Protocol & TypeScript — Vanderbilt University; Fundamentals of Building AI Agents — IBM (Coursera, Sept. – Oct. 2026)",
            "Oracle Cloud Infrastructure Certified Foundations Associate (Jun. 2026)",
            "SQL with Oracle MySQL Server and ONE Tech Foundation G9 Program — Data Science, Alura Latam (2026)",
            "Introduction to Deep Learning — NVIDIA Deep Learning Institute (Feb. 2025)",
        ],
        "community": [
            "<b>My Agents LATAM</b> — Digital Communications Lead (Dec. 2026 – Present): digital communications for a Latin American AI-agents community; organized .NET Conf 2026 Lima.",
            "<b>Aspire Institute</b> — Aspire Leader, Cohort 2 (Mar. – May 2025): Deep Learning solution for a socioeconomic challenge and leadership training; one of 5,463 finalists out of 26,441 participants.",
            "<b>Lalaquiz Social Project</b> — Volunteer (2023): fundraising for a school greenhouse in a rural community in Piura.",
            "<b>IEEE</b> member.",
        ],
        "skills": [
            ("Generative AI & agents", "LLMs, Agentic AI, LangGraph, RAG, GraphRAG, Tool Calling, Prompt Engineering, Embeddings, Semantic Search, Fine-tuning (LoRA), NLP, OpenAI API, Gemini"),
            ("ML & Computer Vision", "PyTorch, TensorFlow, Scikit-learn, Hugging Face Transformers, OpenCV, time series, anomaly detection"),
            ("Engineering & APIs", "Python, SQL, JavaScript, C++, FastAPI, Flask, REST APIs, Microservices, Docker, Git/GitHub"),
            ("Data & cloud", "PostgreSQL, pgvector, SQL Server, MySQL, Pandas, NumPy, Dask, Airflow, Microsoft Azure (Azure Data Factory), OCI, AWS, HPC (Slurm), CUDA/GPU"),
            ("MLOps", "MLflow, experiment tracking, model evaluation and reproducibility"),
            ("Delivery", "Agile/Scrum, PMI, requirements engineering, process modeling (UML), Power BI, Power Platform"),
            ("Languages", "Spanish (native), English (intermediate, B1)"),
        ],
    },
}
