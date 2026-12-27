# Portfolio — Cyndi Silva Abanto

Portfolio profesional (AI Engineer / Data Scientist) construido en React +
Vite, en español e inglés. Sitio publicado: https://cv-lovat-tau.vercel.app/

El asistente responde con preguntas frecuentes guiadas. `rag-backend/` es solo
una plantilla: define cómo conectar un RAG, pero todavía no contiene uno.

## Desarrollo local

```bash
cd frontend
npm install
npm run dev
```

## Estructura del repositorio

```
portfolio-cyndi/
├── frontend/          
│   ├── public/
│   │   └── cv/        <- Coloca aquí tu CV en PDF
│   ├── src/
│   │   ├── assets/projects/   
│   │   ├── components/
│   │   │   ├── layout/       
│   │   │   ├── sections/      
│   │   │   │                     
│   │   │   └── ui/             
│   │   ├── pages/              
│   │   ├── i18n/                 
│   │   ├── context/               
│   │   ├── hooks/                 
│   │   ├── data/               
│   │   ├── services/ragApi.js  
│   │   └── styles/             
│   ├── package.json
│   ├── vite.config.js
│   └── vercel.json
└── rag-backend/        
    ├── README.md        
    └── .env.example
```

Separar `frontend/` y `rag-backend/` en carpetas independientes permite:
- Desplegar el frontend en Vercel sin arrastrar el backend ni Docker.
- Desplegar el backend donde prefieras (Railway, Render, Fly.io, VPS, etc.).
- Desarrollar y versionar el RAG de forma completamente independiente.

## Asistente del portfolio (FAQ guiado)

El chat flotante funciona sin backend: responde con un flujo de preguntas
frecuentes secuenciales definido en `frontend/src/data/chatFaq.js` (ES/EN).
Cada respuesta sugiere las siguientes preguntas; las preguntas escritas se
resuelven por palabras clave. Si configuras `VITE_RAG_API_URL`, las preguntas
que no coincidan con el FAQ se envían al backend RAG.

## Regenerar el CV en PDF

```bash
pip install reportlab
python cv-generator/build_cv.py   # edita el contenido en cv-generator/cv_content.py
```
