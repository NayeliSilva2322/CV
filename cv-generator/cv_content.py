# Contenido del CV en español e inglés. Edita aquí y vuelve a ejecutar build_cv.py.

LINKEDIN = "https://www.linkedin.com/in/cyndi-nayeli-silva-abanto/"
GITHUB = "https://github.com/NayeliSilva2322"
PORTFOLIO = "https://cv-lovat-tau.vercel.app/"
EMAIL = "nabanto18@gmail.com"


def L(url, text):
    """Enlace visible en el PDF (y en el Word): texto azul subrayado."""
    return f'<a href="{url}" color="#A3174F"><u>{text}</u></a>'


U = {
    "latinx": "https://www.latinxinai.org/cvpr-2026",
    "wicv": "https://openreview.net/forum?id=c9xPmHZIdr",
    "travel": "https://www.crcv.ucf.edu/cvpr2026-vidllms-workshop/#travel",
    "prociencia": "https://prociencia.gob.pe/2025/02/tesis-de-pregrado-y-postgrado-en-ciencia-tecnologia-e-innovacion-tecnologica-2025-01/",
    "sala": "https://lasala.ai/posters/",
    "phawai": "https://sites.google.com/view/phaw-ai/ediciones-anteriores/phawai-2024/seleccion/estudiantes-seleccionados-2024",
    "tarecda": "https://www.tarecda.org/participantes",
    "tech": "https://www.techtitute.com/en-pe/artificial-intelligence/postgraduate-diploma/advanced-web-based-computer-vision-techniques",
    "oracle": "https://catalog-education.oracle.com/ords/certview/sharebadge?id=CB19F06B70C8BA907CE5DA9F05392E6BDA540059E4E64694C544DC191EF2DC48",
    "alura_sql": "https://app.aluracursos.com/degree/certificate/856d7573-a044-48e6-89b5-bbd32f8df3d8",
    "alura_one": "https://app.aluracursos.com/program/certificate/fe67ae9b-c58a-409d-9206-d371c1020568",
    "nvidia": "https://learn.nvidia.com/certificates?id=61PYUv6ASA6fsJYqmcnHCw",
    "edureka": "https://www.coursera.org/account/accomplishments/verify/7RJZ8U4OTKD0",
    "vanderbilt": "https://www.coursera.org/account/accomplishments/records/B82L92CDPMJ6",
    "ibm": "https://www.coursera.org/account/accomplishments/records/4B0LIAZTHTMZ",
    "datatalks": "https://datatalks.club/courses/production-ai-agents-generative-media",
    "agent": "https://github.com/NayeliSilva2322/customer-support-ai-agent",
    "biospace": "https://github.com/AgnesBCh/CloudWorks",
    "fraud": "https://github.com/NayeliSilva2322/phishing_smishing_CNSA",
    "legal": "https://github.com/NayeliSilva2322/mi_asesor_legal_rag",
}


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
            "AI Analytics Engineer & Data Scientist con ~2 años de experiencia en <b>IA generativa, sistemas agénticos "
            "(LLM Agents, MCP y GraphRAG) y Computer Vision</b>. Actualmente desarrollo soluciones de IA multimodal y automatización "
            "inteligente aplicadas a operaciones y gestión contable. End-to-end: datos a gran escala, KPIs, modelos de ML "
            "y Deep Learning, APIs con FastAPI y agentes con LangGraph y PydanticAI, Docker y MLflow. Investigación financiada por "
            "PROCIENCIA (CONCYTEC), presentada en <b>" + L(U["latinx"], "LatinX in AI @ CVPR 2026") + "</b> y <b>" + L(U["wicv"], "WiCV @ ECCV 2026") + "</b>."
        ),
        "experience": [
            {
                "title": "WTS — World Textile Sourcing, Inc. &nbsp;·&nbsp; Lima, Perú (híbrido)",
                "date": "Sept. 2026 – Actualidad",
                "sub": "AI Analytics Engineer — Soluciones de IA y Automatización Logística",
                "bullets": [
                    "Desarrollo IA generativa para operaciones logísticas: planificación, control y seguimiento de envíos, alertas y comunicaciones operativas.",
                    "Diseño agentes multimodales con PydanticAI, integrados con sistemas basados en grafos y documentación contextual, que detectan inconsistencias y recomiendan acciones correctivas (<b>+25%</b> en eficiencia operativa).",
                    "Desarrollo pipelines con Azure Data Factory y SQL Server que conectan fuentes empresariales y reducen hasta <b>40%</b> los tiempos de ejecución de tareas.",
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
                ],
            },
            {
                "title": "Universidad de Piura (UDEP) &nbsp;·&nbsp; Piura, Perú",
                "date": "Ene. 2025 – Dic. 2025",
                "sub": "Practicante Profesional — Dirección de Proyectos, Facultad de Ingeniería",
                "bullets": [
                    "Reduje la validación de referencias en informes de <b>~2 horas a ~2 minutos (−98%)</b> con agentes de IA en LangGraph y un RAG sobre pgvector y DeepSeek.",
                    "Automaticé el seguimiento de observaciones en <b>+10 proyectos</b> con industrias en proceso de transformación digital, con un flujo de estados en LangGraph, eliminando el rastreo manual en hojas de cálculo.",
                    "Desarrollé dashboards en Power BI y MS Project (PMI, Agile/Scrum) para indicadores, riesgos y milestones.",
                    "Reduje <b>~30%</b> el tiempo de procesos administrativos con Excel VBA, Power Query, Power Apps y Power Automate.",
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
                    "Tesis financiada por " + L(U["prociencia"], "PROCIENCIA (CONCYTEC)") + "; resultados presentados en " + L(U["latinx"], "LatinX in AI @ CVPR 2026") + " y " + L(U["wicv"], "WiCV @ ECCV 2026") + ".",
                ],
            },
            {
                "title": "Agente de soporte técnico multimodal (" + L(U["agent"], "GitHub") + ")",
                "date": "",
                "bullets": [
                    "Pipeline de triaje, diagnóstico, plan y respuesta con Gemini sobre texto e imagen; RAG de conocimiento, memoria a largo plazo, FastAPI, Streamlit, SQLite, Langfuse y Docker Compose.",
                ],
            },
            {
                "title": "BioSpace — NASA Space Apps Challenge (" + L(U["biospace"], "GitHub") + ")",
                "date": "Oct. 2025",
                "bullets": [
                    "Clasificación de artículos de biología espacial con SciBERT y BioMedBERT, y un sistema RAG con búsqueda semántica sobre pgvector (evaluado con Cosine Similarity y BERTScore).",
                    "Backend con FastAPI, PostgreSQL y Docker en Azure; el equipo obtuvo ranking nacional y mención honrosa.",
                ],
            },
            {
                "title": "Detección de fraude por ingeniería social con Deep Learning (" + L(U["fraud"], "GitHub") + ")",
                "date": "Feb. 2025",
                "bullets": [
                    "Sistema end-to-end de detección de anomalías con datos multivariados; ADASYN para el desbalance y <b>AUC ≈ 85%</b>.",
                ],
            },
            {
                "title": "LLM & RAG para documentos legales — Sistema Judicial de Piura (" + L(U["legal"], "GitHub") + ")",
                "date": "Ago. 2023 – Dic. 2023",
                "bullets": [
                    "Aplicación con LLMs (Llama 3.2) para consulta de documentos jurídicos: pipeline RAG con embeddings y búsqueda semántica, y fine-tuning con LoRA al dominio legal.",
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
                "title": L(U["tech"], "TECH Global University"),
                "date": "Ene. 2026 – Jun. 2026",
                "sub": "University Expert in Advanced Techniques in Computer Vision",
            },
        ],
        "recognition": [
            "<b>" + L(U["latinx"], "LatinX in AI Workshop @ CVPR 2026") + "</b> (EE. UU.) y <b>" + L(U["wicv"], "WiCV @ ECCV 2026") + "</b> (Suecia): póster «PiuraNet: Spatiotemporal Deep Learning for Radar-Based Precipitation Nowcasting in Piura».",
            "<b>" + L(U["travel"], "Travel Grant") + "</b> — 2nd Workshop on Video Large Language Models, CVPR 2026 (Jun. 2026).",
            "<b>Proyecto financiado</b> — " + L(U["prociencia"], "Concurso de Tesis de Pregrado, PROCIENCIA – CONCYTEC") + " (2025).",
            "<b>" + L(U["sala"], "Summit of AI in LatAm – Sala'26") + "</b> (Ecuador, 2026): sesión de póster académico.",
            "<b>" + L(U["phawai"], "PhawAI") + "</b> — Connecting Peruvian Researchers in AI (2024) y <b>" + L(U["tarecda"], "TaReCDa Regional Workshop") + "</b> (Ecuador, 2023): becaria con travel grant.",
        ],
        "certifications": [
            "<b>En curso:</b> " + L(U["datatalks"], "Production AI Agents for Generative Media") + " (IA multimodal) — DataTalks.Club (desde dic. 2026)",
            L(U["edureka"], "AI Agent Orchestration and Scaling") + " — Edureka; " + L(U["vanderbilt"], "AI Agents with Model Context Protocol & TypeScript") + " — Vanderbilt University; " + L(U["ibm"], "Fundamentals of Building AI Agents") + " — IBM (Coursera, Sept. – Oct. 2026)",
            L(U["oracle"], "Oracle Cloud Infrastructure AI Foundations Associate") + " (Jun. 2026)",
            L(U["alura_sql"], "SQL con MySQL Server") + " y " + L(U["alura_one"], "ONE Tech Foundation G9 — Data Science") + ", Alura Latam / Oracle (2026)",
            L(U["nvidia"], "Introduction to Deep Learning") + " — NVIDIA Deep Learning Institute (Feb. 2025)",
        ],
        "community": [
            "<b>My Agents LATAM</b> — Digital Communications Lead (Dic. 2026 – Actualidad): comunicaciones digitales de una comunidad latinoamericana de agentes de IA; organización de .NET Conf 2026 Lima.",
            "<b>Aspire Institute</b> — Aspire Leader, Cohorte 2 (Mar. – May. 2025): solución con Deep Learning para un reto socioeconómico y formación en liderazgo; una de 5,463 finalistas entre 26,441 participantes.",
            "<b>Proyecto Social Lalaquiz</b> — Voluntaria (2023): recaudación de fondos para un invernadero escolar en una comunidad rural de Piura.",
            "Miembro de <b>IEEE</b>.",
        ],
        "skills": [
            ("IA generativa y agentes", "LLMs, Agentic AI, LangGraph, PydanticAI, MCP, RAG, GraphRAG, Tool Calling, Prompt Engineering, Embeddings, Semantic Search, Fine-tuning (LoRA), NLP, OpenAI API, Gemini"),
            ("ML y Computer Vision", "PyTorch, TensorFlow, Scikit-learn, Hugging Face Transformers, OpenCV, series temporales, detección de anomalías"),
            ("Ingeniería y MLOps", "Python, SQL, JavaScript, C++, FastAPI, Flask, REST APIs, Docker, Git, MLflow"),
            ("Datos y cloud", "PostgreSQL, pgvector, SQL Server, MySQL, Pandas, Dask, Airflow, Azure Data Factory, OCI, AWS, HPC (Slurm), CUDA"),
            ("Gestión", "Agile/Scrum, PMI, ingeniería de requerimientos, UML, Power BI, Power Platform"),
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
            "AI Analytics Engineer & Data Scientist with about 2 years of experience in <b>generative AI, agentic systems "
            "(LLM Agents, MCP, and GraphRAG), and Computer Vision</b>. I currently build multimodal AI and intelligent automation "
            "solutions for operations and accounting management. End-to-end delivery: large-scale data, KPIs, ML and Deep Learning "
            "models, FastAPI services, and agents with LangGraph and PydanticAI, Docker, and MLflow. Research funded by PROCIENCIA "
            "(CONCYTEC), presented at <b>" + L(U["latinx"], "LatinX in AI @ CVPR 2026") + "</b> and <b>" + L(U["wicv"], "WiCV @ ECCV 2026") + "</b>."
        ),
        "experience": [
            {
                "title": "WTS — World Textile Sourcing, Inc. &nbsp;·&nbsp; Lima, Peru (hybrid)",
                "date": "Sept. 2026 – Present",
                "sub": "AI Analytics Engineer — AI Solutions & Logistics Automation",
                "bullets": [
                    "Build generative AI for logistics operations: planning, shipment control and tracking, alerts, and operational communications.",
                    "Design multimodal agents with PydanticAI, integrated with graph-based systems and contextual documentation, that detect inconsistencies and recommend corrective actions: <b>+25%</b> in operational efficiency KPIs.",
                    "Build Azure Data Factory and SQL Server pipelines that connect enterprise sources and cut task execution times by up to <b>40%</b>.",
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
                ],
            },
            {
                "title": "Universidad de Piura (UDEP) &nbsp;·&nbsp; Piura, Peru",
                "date": "Jan. 2025 – Dec. 2025",
                "sub": "Professional Intern — Project Management Office, Faculty of Engineering",
                "bullets": [
                    "Cut report reference validation from <b>~2 hours to ~2 minutes (−98%)</b> with LangGraph AI agents and a RAG on pgvector and DeepSeek.",
                    "Automated issue tracking across <b>10+ projects</b> with industrial companies undergoing digital transformation, using a LangGraph state flow, eliminating manual spreadsheet tracking.",
                    "Built Power BI and MS Project dashboards (PMI, Agile/Scrum) for indicators, risks, and milestones.",
                    "Reduced administrative process time by <b>~30%</b> with Excel VBA, Power Query, Power Apps, and Power Automate.",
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
                    L(U["prociencia"], "PROCIENCIA (CONCYTEC)") + "-funded thesis; results presented at " + L(U["latinx"], "LatinX in AI @ CVPR 2026") + " and " + L(U["wicv"], "WiCV @ ECCV 2026") + ".",
                ],
            },
            {
                "title": "Multimodal technical-support agent (" + L(U["agent"], "GitHub") + ")",
                "date": "",
                "bullets": [
                    "Triage, diagnosis, plan, and Gemini answer pipeline over text and images; knowledge RAG, long-term memory, FastAPI, Streamlit, SQLite, Langfuse, and Docker Compose.",
                ],
            },
            {
                "title": "BioSpace — NASA Space Apps Challenge (" + L(U["biospace"], "GitHub") + ")",
                "date": "Oct. 2025",
                "bullets": [
                    "Space-biology paper classification with SciBERT and BioMedBERT, plus a RAG system with semantic search on pgvector (evaluated with Cosine Similarity and BERTScore).",
                    "FastAPI, PostgreSQL, and Docker backend on Azure; the team earned a national ranking and an honorable mention.",
                ],
            },
            {
                "title": "Social engineering fraud detection with Deep Learning (" + L(U["fraud"], "GitHub") + ")",
                "date": "Feb. 2025",
                "bullets": [
                    "End-to-end anomaly detection system on multivariate data; ADASYN for class imbalance, reaching <b>AUC ≈ 85%</b>.",
                ],
            },
            {
                "title": "LLM & RAG for legal documents — Piura Judicial System (" + L(U["legal"], "GitHub") + ")",
                "date": "Aug. 2023 – Dec. 2023",
                "bullets": [
                    "LLM application (Llama 3.2) for querying legal documents: RAG pipeline with embeddings and semantic search, plus LoRA fine-tuning for the legal domain.",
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
                "title": L(U["tech"], "TECH Global University"),
                "date": "Jan. 2026 – Jun. 2026",
                "sub": "University Expert in Advanced Techniques in Computer Vision",
            },
        ],
        "recognition": [
            "<b>" + L(U["latinx"], "LatinX in AI Workshop @ CVPR 2026") + "</b> (USA) and <b>" + L(U["wicv"], "WiCV @ ECCV 2026") + "</b> (Sweden): poster “PiuraNet: Spatiotemporal Deep Learning for Radar-Based Precipitation Nowcasting in Piura.”",
            "<b>" + L(U["travel"], "Travel Grant") + "</b> — 2nd Workshop on Video Large Language Models, CVPR 2026 (Jun. 2026).",
            "<b>Funded research project</b> — " + L(U["prociencia"], "PROCIENCIA (CONCYTEC) Undergraduate Thesis Competition") + " (2025).",
            "<b>" + L(U["sala"], "Summit of AI in LatAm – Sala'26") + "</b> (Ecuador, 2026): academic poster session.",
            "<b>" + L(U["phawai"], "PhawAI") + "</b> — Connecting Peruvian Researchers in AI (2024) and <b>" + L(U["tarecda"], "TaReCDa Regional Workshop") + "</b> (Ecuador, 2023): fellow with travel grant.",
        ],
        "certifications": [
            "<b>In progress:</b> " + L(U["datatalks"], "Production AI Agents for Generative Media") + " (multimodal AI) — DataTalks.Club (since Dec. 2026)",
            L(U["edureka"], "AI Agent Orchestration and Scaling") + " — Edureka; " + L(U["vanderbilt"], "AI Agents with Model Context Protocol & TypeScript") + " — Vanderbilt University; " + L(U["ibm"], "Fundamentals of Building AI Agents") + " — IBM (Coursera, Sept. – Oct. 2026)",
            L(U["oracle"], "Oracle Cloud Infrastructure AI Foundations Associate") + " (Jun. 2026)",
            L(U["alura_sql"], "SQL with MySQL Server") + " and " + L(U["alura_one"], "ONE Tech Foundation G9 — Data Science") + ", Alura Latam / Oracle (2026)",
            L(U["nvidia"], "Introduction to Deep Learning") + " — NVIDIA Deep Learning Institute (Feb. 2025)",
        ],
        "community": [
            "<b>My Agents LATAM</b> — Digital Communications Lead (Dec. 2026 – Present): digital communications for a Latin American AI-agents community; organized .NET Conf 2026 Lima.",
            "<b>Aspire Institute</b> — Aspire Leader, Cohort 2 (Mar. – May 2025): Deep Learning solution for a socioeconomic challenge and leadership training; one of 5,463 finalists out of 26,441 participants.",
            "<b>Lalaquiz Social Project</b> — Volunteer (2023): fundraising for a school greenhouse in a rural community in Piura.",
            "<b>IEEE</b> member.",
        ],
        "skills": [
            ("Generative AI & agents", "LLMs, Agentic AI, LangGraph, PydanticAI, MCP, RAG, GraphRAG, Tool Calling, Prompt Engineering, Embeddings, Semantic Search, Fine-tuning (LoRA), NLP, OpenAI API, Gemini"),
            ("ML & Computer Vision", "PyTorch, TensorFlow, Scikit-learn, Hugging Face Transformers, OpenCV, time series, anomaly detection"),
            ("Engineering & MLOps", "Python, SQL, JavaScript, C++, FastAPI, Flask, REST APIs, Docker, Git, MLflow, experiment tracking"),
            ("Data & cloud", "PostgreSQL, pgvector, SQL Server, MySQL, Pandas, NumPy, Dask, Airflow, Microsoft Azure (Azure Data Factory), OCI, AWS, HPC (Slurm), CUDA/GPU"),
            ("Delivery", "Agile/Scrum, PMI, requirements engineering, UML, Power BI, Power Platform"),
            ("Languages", "Spanish (native), English (intermediate, B1)"),
        ],
    },
}
