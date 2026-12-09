// Proyectos del portfolio (ES/EN). Los datos vienen del CV y de los README de
// los repositorios públicos de GitHub. `skills` conecta cada proyecto con la
// esfera de Skills (mismos nombres) para el filtro cruzado del grafo.
// Visuales disponibles: radar, space, legal, agent, shield, people, wave, chart.

const GH = "https://github.com/NayeliSilva2322";

export const projectsEs = [
  {
    id: "piuranet-precipitation",
    title: "PiuraNet — Predicción de precipitaciones con Deep Learning",
    period: "Jun. 2025 – May. 2026",
    visual: "radar",
    summary: "Nowcasting de lluvias con U-Net, ConvLSTM, Swin Transformer y modelos de difusión sobre radar meteorológico. Tesis financiada por CONCYTEC, presentada en CVPR y ECCV 2026.",
    description: "Diseño, desarrollo y evaluación de modelos de Deep Learning para precipitation nowcasting (U-Net, Swin Transformer, ConvLSTM, cGAN y modelos de difusión) sobre datos multidimensionales de radar meteorológico, con pipelines de preprocesamiento en Airflow y seguimiento de experimentos con MLflow.",
    tags: ["Deep Learning", "PyTorch", "Airflow", "MLflow", "Computer Vision"],
    skills: ["PyTorch", "Computer Vision", "Airflow", "MLflow", "Series temporales", "Experiment tracking"],
    details: {
      problem: "Predecir lluvias de corto plazo (nowcasting) en Piura a partir de radar meteorológico, con especial atención a los eventos extremos.",
      approach: [
        "Formulación como predicción espaciotemporal sobre datos de radar y pluviómetros.",
        "Comparación de U-Net, Swin Transformer, ConvLSTM, cGAN y modelos de difusión con transfer learning y fine-tuning.",
        "Funciones de pérdida diseñadas para el desbalance de clases y la representación de eventos extremos.",
        "Pipelines de preprocesamiento en Airflow y trazabilidad de experimentos y modelos con MLflow.",
      ],
      results: [
        "Póster en LatinX in AI Workshop @ CVPR 2026.",
        "Resultados presentados en WiCV @ ECCV 2026.",
        "Tesis seleccionada para financiamiento por CONCYTEC (2025).",
      ],
    },
    research: [0],
    github: "",
    link: "",
  },
  {
    id: "customer-support-agent",
    title: "Agente de soporte técnico multimodal",
    period: "",
    visual: "agent",
    summary: "Agente que analiza consultas de soporte con texto e imagen: triaje, diagnóstico, plan y respuesta con Gemini, sobre FastAPI y Streamlit.",
    description: "Aplicación para analizar consultas de soporte técnico con texto y una imagen opcional. Una interfaz Streamlit se comunica con una API FastAPI; el backend reúne contexto, ejecuta un flujo de triaje y diagnóstico, propone un plan y genera la respuesta con Google Gemini.",
    tags: ["Agentes de IA", "Multimodal", "Gemini", "FastAPI", "Docker"],
    skills: ["Agentic AI", "LLMs", "RAG", "Gemini", "FastAPI", "Docker", "Python"],
    details: {
      problem: "Resolver consultas de soporte técnico que combinan una descripción y una captura de pantalla, con trazabilidad de cada paso.",
      approach: [
        "Pipeline multimodal: contexto, base de conocimiento (RAG), memoria a largo plazo, triaje, diagnóstico, plan y respuesta.",
        "Frontend en Streamlit y API en FastAPI; conversaciones persistidas en SQLite.",
        "Observabilidad opcional con Langfuse agrupada por sesión.",
        "Despliegue con Docker Compose y volúmenes persistentes.",
      ],
      results: [
        "Registro de opiniones, soluciones fallidas y solicitudes de atención humana.",
        "Entrada de texto más imagen PNG/JPEG en una sola consulta.",
      ],
    },
    github: `${GH}/customer-support-ai-agent`,
    link: "",
  },
  {
    id: "legal-rag",
    title: "LLM & RAG para documentos legales — Sistema Judicial de Piura",
    period: "Ago. 2023 – Dic. 2023",
    visual: "legal",
    summary: "Servicio RAG para consultar expedientes legales: embeddings, búsqueda vectorial con pgvector y respuestas trazables con un LLM desacoplado.",
    description: "Aplicación basada en LLMs para consulta inteligente de documentos jurídicos, con pipeline de RAG (embeddings, búsqueda semántica y recuperación de contexto) y fine-tuning con LoRA sobre un LLM open-source adaptado al dominio legal.",
    tags: ["RAG", "pgvector", "FastAPI", "LoRA", "Docker"],
    skills: ["RAG", "LLMs", "Fine-tuning / LoRA", "Embeddings y búsqueda semántica", "pgvector", "PostgreSQL", "FastAPI", "Docker"],
    details: {
      problem: "Encontrar información en expedientes legales extensos y responder con fuentes verificables.",
      approach: [
        "Ingesta de documentos, chunking y embeddings con Sentence Transformers.",
        "Búsqueda vectorial con PostgreSQL + pgvector (índice HNSW).",
        "LLM desacoplado mediante un endpoint compatible con TGI; fine-tuning con LoRA al dominio legal.",
        "API REST con FastAPI, SQLAlchemy y Pydantic, en contenedores Docker.",
      ],
      results: [
        "Cada consulta guarda la respuesta y sus fuentes, clave para la trazabilidad legal.",
        "Línea base de 58% en la métrica de evaluación definida.",
      ],
    },
    github: `${GH}/mi_asesor_legal_rag`,
    link: "",
  },
  {
    id: "phishing-smishing",
    title: "Detección de phishing y smishing con NLP",
    period: "Feb. 2025",
    visual: "shield",
    summary: "Framework reproducible que compara XGBoost, Naive Bayes, LSTM-CNN y modelos BERT para detectar fraude por ingeniería social, con MLflow.",
    description: "Modelos para detectar phishing en URLs, correos y SMS (smishing), desde clasificadores clásicos hasta transformers, evaluados en un pipeline unificado con seguimiento y registro de modelos en MLflow.",
    tags: ["NLP", "BERT", "XGBoost", "MLflow"],
    skills: ["NLP", "Hugging Face Transformers", "Scikit-learn", "MLflow", "Experiment tracking", "Evaluación de modelos"],
    details: {
      problem: "Distinguir mensajes y enlaces fraudulentos de los legítimos en un problema con fuerte desbalance de clases.",
      approach: [
        "XGBoost y Naive Bayes con TF-IDF, LSTM-CNN y BERT (zero-shot, fine-tuned y preentrenado en phishing).",
        "Balanceo de clases con ADASYN.",
        "Cada experimento registra parámetros, métricas, curvas ROC y Precision-Recall en MLflow, con Model Registry.",
      ],
      results: [
        "AUC ≈ 85% optimizando precisión y recall para reducir falsos positivos.",
        "Modelos registrados listos para recibir texto sin preprocesamiento manual.",
      ],
    },
    github: `${GH}/phishing_smishing_CNSA`,
    link: "",
  },
  {
    id: "biospace-nasa",
    title: "BioSpace — NASA Space Apps Challenge",
    period: "Oct. 2025",
    visual: "space",
    summary: "Clasificación de artículos de biología espacial con SciBERT y BioMedBERT, más un RAG sobre pgvector. Ranking nacional y mención honrosa.",
    description: "Solución de IA para clasificación y análisis de artículos científicos de biología espacial con SciBERT y BioMedBERT. Incluye embeddings, búsqueda semántica y un sistema RAG sobre pgvector, integrado con FastAPI, PostgreSQL, Docker y Azure.",
    tags: ["RAG", "SciBERT", "pgvector", "FastAPI", "Azure"],
    skills: ["RAG", "Hugging Face Transformers", "Embeddings y búsqueda semántica", "pgvector", "FastAPI", "Microsoft Azure", "Docker"],
    details: {
      problem: "Ayudar a explorar la literatura de biología espacial de la NASA, clasificando artículos y respondiendo preguntas sobre ellos.",
      approach: [
        "Clasificación con modelos Transformer preentrenados (SciBERT y BioMedBERT).",
        "RAG con búsqueda semántica sobre pgvector para respuestas con contexto.",
        "Evaluación con Cosine Similarity y BERTScore; backend en FastAPI sobre Azure.",
      ],
      results: ["El equipo obtuvo ranking nacional y mención honrosa."],
    },
    github: "",
    link: "",
  },
  {
    id: "galapagos-acoustics",
    title: "Monitoreo acústico marino — Galápagos",
    period: "2026",
    visual: "wave",
    summary: "Pipeline para analizar el paisaje sonoro submarino de San Cristóbal: índices ecoacústicos y embeddings con Perch 2.0 y UMAP.",
    description: "Pipeline para procesar grabaciones de hidrófonos sin etiquetar en la bahía de San Cristóbal (Galápagos) y detectar eventos biológicos (cetáceos, invertebrados, peces) en presencia de ruido de embarcaciones.",
    tags: ["Audio", "Deep Learning", "Transfer Learning", "UMAP"],
    skills: ["Deep Learning", "Python", "Pandas / NumPy / Dask", "Detección de anomalías"],
    details: {
      problem: "Detectar vida marina en horas de audio submarino sin etiquetas y con ruido de motores.",
      approach: [
        "Tier 1: índices ecoacústicos (ACI, NDSI, entropía espectral y temporal) con procesamiento digital de señales.",
        "Tier 2: embeddings con el modelo convolucional Perch 2.0 (transfer learning).",
        "Reducción de dimensionalidad con UMAP y dashboards temporales.",
        "Datos de tres hidrófonos (48, 96 y 144 kHz) descargados en paralelo desde Cloudflare R2.",
      ],
      results: ["Presentado en la sesión de pósters del Summit of AI in LatAm – Sala'26 (Ecuador)."],
    },
    research: [2],
    github: `${GH}/audio_sala26`,
    link: "",
  },
  {
    id: "people-counter",
    title: "Detección y conteo de personas con YOLO",
    period: "",
    visual: "people",
    summary: "Plugin de Computer Vision que ejecuta modelos YOLO para detectar personas y contar multitudes por detección de cabezas.",
    description: "Plugin independiente de detección de objetos y personas para un pipeline de Computer Vision. Funciona en modo standalone (video o cámara) o recibiendo frames por IPC desde otros módulos.",
    tags: ["Computer Vision", "YOLO", "OpenCV"],
    skills: ["Computer Vision", "OpenCV", "PyTorch", "Python"],
    details: {
      problem: "Contar personas en escenas densas, donde el cuerpo suele estar parcialmente oculto.",
      approach: [
        "Modelos YOLO26s, YOLO11x y YOLOv8s para detección general de personas.",
        "Modelo iRail Crowd Counting (YOLOv8n) especializado en detectar cabezas.",
        "Ejecución standalone o integrada al pipeline por IPC / MediaBus.",
      ],
      results: ["Detección de cabezas para conteo en multitudes y de cuerpo completo para seguimiento."],
    },
    github: `${GH}/count_people`,
    link: "",
  },
  {
    id: "churn-prediction",
    title: "Predicción de churn de clientes — Telecom X",
    period: "",
    visual: "chart",
    summary: "Pipeline de Machine Learning para estimar la probabilidad de cancelación de clientes y explicar qué variables la impulsan.",
    description: "Modelos para predecir la cancelación (churn) de clientes de una empresa de telecomunicaciones e identificar las variables que más influyen, como base para estrategias de retención.",
    tags: ["Machine Learning", "XGBoost", "Scikit-learn"],
    skills: ["Scikit-learn", "Pandas / NumPy / Dask", "Evaluación de modelos", "Python"],
    details: {
      problem: "Anticipar qué clientes van a cancelar para actuar antes.",
      approach: [
        "One-Hot encoding, normalización y balanceo con SMOTE y ADASYN.",
        "Comparación de Dummy, Decision Tree, KNN, Random Forest y XGBoost.",
        "Curvas de aprendizaje para detectar overfitting e importancia de variables por modelo.",
      ],
      results: [
        "KNN: accuracy y F1 de 0.76 sin overfitting.",
        "Variables clave: OnlineSecurity, tenure, MonthlyCharges y tipo de contrato.",
      ],
    },
    github: `${GH}/Customer_Evaluation_Analysis`,
    link: "",
  },
];

export const projectsEn = [
  {
    ...projectsEs[0],
    title: "PiuraNet — Deep Learning precipitation forecasting",
    summary: "Rainfall nowcasting with U-Net, ConvLSTM, Swin Transformer, and diffusion models on weather radar. CONCYTEC-funded thesis presented at CVPR and ECCV 2026.",
    description: "Design, development, and evaluation of Deep Learning models for precipitation nowcasting (U-Net, Swin Transformer, ConvLSTM, cGAN, and diffusion models) on multidimensional weather-radar data, with Airflow preprocessing pipelines and MLflow experiment tracking.",
    skills: ["PyTorch", "Computer Vision", "Airflow", "MLflow", "Time series", "Experiment tracking"],
    details: {
      problem: "Forecast short-term rainfall (nowcasting) in Piura from weather radar, with special attention to extreme events.",
      approach: [
        "Framed as spatiotemporal prediction over radar and rain-gauge data.",
        "Compared U-Net, Swin Transformer, ConvLSTM, cGAN, and diffusion models with transfer learning and fine-tuning.",
        "Loss functions designed for class imbalance and extreme events.",
        "Airflow preprocessing pipelines and MLflow tracking of experiments and models.",
      ],
      results: [
        "Poster at LatinX in AI Workshop @ CVPR 2026.",
        "Results presented at WiCV @ ECCV 2026.",
        "Thesis selected for CONCYTEC funding (2025).",
      ],
    },
  },
  {
    ...projectsEs[1],
    title: "Multimodal technical-support agent",
    summary: "Agent that handles support requests with text and an image: triage, diagnosis, plan, and Gemini-generated answer, on FastAPI and Streamlit.",
    description: "App that analyzes technical-support requests with text and an optional image. A Streamlit UI talks to a FastAPI API; the backend gathers context, runs a triage and diagnosis flow, proposes a plan, and generates the answer with Google Gemini.",
    tags: ["AI agents", "Multimodal", "Gemini", "FastAPI", "Docker"],
    details: {
      problem: "Resolve support requests that combine a description and a screenshot, with traceability of every step.",
      approach: [
        "Multimodal pipeline: context, knowledge base (RAG), long-term memory, triage, diagnosis, plan, and answer.",
        "Streamlit frontend and FastAPI API; conversations stored in SQLite.",
        "Optional Langfuse observability grouped by session.",
        "Docker Compose deployment with persistent volumes.",
      ],
      results: [
        "Logs feedback, failed solutions, and requests for human help.",
        "Text plus a PNG/JPEG image in a single request.",
      ],
    },
  },
  {
    ...projectsEs[2],
    title: "LLM & RAG for legal documents — Piura Judicial System",
    summary: "RAG service to query legal case files: embeddings, pgvector search, and traceable answers from a decoupled LLM.",
    description: "LLM-based application for intelligent legal-document search, with a RAG pipeline (embeddings, semantic search, and context retrieval) and LoRA fine-tuning of an open-source LLM adapted to the legal domain.",
    skills: ["RAG", "LLMs", "Fine-tuning / LoRA", "Embeddings & semantic search", "pgvector", "PostgreSQL", "FastAPI", "Docker"],
    details: {
      problem: "Find information in long legal case files and answer with verifiable sources.",
      approach: [
        "Document ingestion, chunking, and Sentence Transformers embeddings.",
        "Vector search with PostgreSQL + pgvector (HNSW index).",
        "Decoupled LLM through a TGI-compatible endpoint; LoRA fine-tuning for the legal domain.",
        "REST API with FastAPI, SQLAlchemy, and Pydantic, in Docker containers.",
      ],
      results: [
        "Every query stores its answer and sources, key for legal traceability.",
        "58% baseline on the defined evaluation metric.",
      ],
    },
  },
  {
    ...projectsEs[3],
    title: "Phishing and smishing detection with NLP",
    summary: "Reproducible framework comparing XGBoost, Naive Bayes, LSTM-CNN, and BERT models to detect social-engineering fraud, with MLflow.",
    description: "Models that detect phishing in URLs, emails, and SMS (smishing), from classical classifiers to transformers, evaluated in a unified pipeline with MLflow tracking and model registry.",
    skills: ["NLP", "Hugging Face Transformers", "Scikit-learn", "MLflow", "Experiment tracking", "Model evaluation"],
    details: {
      problem: "Tell fraudulent messages and links from legitimate ones in a strongly imbalanced problem.",
      approach: [
        "XGBoost and Naive Bayes with TF-IDF, LSTM-CNN, and BERT (zero-shot, fine-tuned, and phishing-pretrained).",
        "Class balancing with ADASYN.",
        "Each experiment logs parameters, metrics, ROC and Precision-Recall curves in MLflow, with Model Registry.",
      ],
      results: [
        "AUC ≈ 85% while optimizing precision and recall to reduce false positives.",
        "Registered models accept raw text with no manual preprocessing.",
      ],
    },
  },
  {
    ...projectsEs[4],
    summary: "Space-biology paper classification with SciBERT and BioMedBERT, plus a RAG on pgvector. National ranking and honorable mention.",
    description: "AI solution for classifying and analyzing space-biology papers with SciBERT and BioMedBERT. Includes embeddings, semantic search, and a RAG system on pgvector, integrated with FastAPI, PostgreSQL, Docker, and Azure.",
    skills: ["RAG", "Hugging Face Transformers", "Embeddings & semantic search", "pgvector", "FastAPI", "Microsoft Azure", "Docker"],
    details: {
      problem: "Help explore NASA's space-biology literature by classifying papers and answering questions about them.",
      approach: [
        "Classification with pretrained Transformer models (SciBERT and BioMedBERT).",
        "RAG with semantic search on pgvector for contextual answers.",
        "Evaluated with Cosine Similarity and BERTScore; FastAPI backend on Azure.",
      ],
      results: ["The team earned a national ranking and an honorable mention."],
    },
  },
  {
    ...projectsEs[5],
    title: "Marine acoustic monitoring — Galápagos",
    summary: "Pipeline to analyze the underwater soundscape of San Cristóbal: ecoacoustic indices plus Perch 2.0 embeddings and UMAP.",
    description: "Pipeline that processes unlabeled hydrophone recordings in San Cristóbal Bay (Galápagos) to detect biological events (cetaceans, invertebrates, fish) amid boat noise.",
    tags: ["Audio", "Deep Learning", "Transfer Learning", "UMAP"],
    skills: ["Deep Learning", "Python", "Pandas / NumPy / Dask", "Anomaly detection"],
    details: {
      problem: "Detect marine life in hours of unlabeled underwater audio with engine noise.",
      approach: [
        "Tier 1: ecoacoustic indices (ACI, NDSI, spectral and temporal entropy) with digital signal processing.",
        "Tier 2: embeddings from the Perch 2.0 convolutional model (transfer learning).",
        "UMAP dimensionality reduction and temporal dashboards.",
        "Data from three hydrophones (48, 96, and 144 kHz) downloaded in parallel from Cloudflare R2.",
      ],
      results: ["Presented at the poster session of the Summit of AI in LatAm – Sala'26 (Ecuador)."],
    },
  },
  {
    ...projectsEs[6],
    title: "People detection and counting with YOLO",
    summary: "Computer Vision plugin that runs YOLO models to detect people and count crowds through head detection.",
    description: "Standalone object and people detection plugin for a Computer Vision pipeline. Runs standalone (video or camera) or receives frames over IPC from other modules.",
    details: {
      problem: "Count people in dense scenes where bodies are often partly hidden.",
      approach: [
        "YOLO26s, YOLO11x, and YOLOv8s models for general people detection.",
        "iRail Crowd Counting (YOLOv8n) model specialized in head detection.",
        "Standalone or integrated into the pipeline via IPC / MediaBus.",
      ],
      results: ["Head detection for crowd counting and full-body detection for tracking."],
    },
  },
  {
    ...projectsEs[7],
    title: "Customer churn prediction — Telecom X",
    summary: "Machine Learning pipeline that estimates churn probability and explains which variables drive it.",
    description: "Models that predict customer churn for a telecom company and identify the most influential variables, as a basis for retention strategies.",
    skills: ["Scikit-learn", "Pandas / NumPy / Dask", "Model evaluation", "Python"],
    details: {
      problem: "Anticipate which customers will cancel in order to act early.",
      approach: [
        "One-Hot encoding, normalization, and balancing with SMOTE and ADASYN.",
        "Compared Dummy, Decision Tree, KNN, Random Forest, and XGBoost.",
        "Learning curves to detect overfitting and per-model feature importance.",
      ],
      results: [
        "KNN: 0.76 accuracy and F1 with no overfitting.",
        "Key variables: OnlineSecurity, tenure, MonthlyCharges, and contract type.",
      ],
    },
  },
];
