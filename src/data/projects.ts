export type ProjectStatus = 'Completed' | 'In Development';

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  status: ProjectStatus;
  year: string;
  category: string;
  summary: string;
  architectureHighlights: string[];
  technologies: string[];
  githubUrl: string;
  liveUrl?: string;
  liveLabel?: string;
  previewKind: 'enterprise-rag' | 'gima-ai' | 'semiconductor-ml';
  metricsLabel: string;
}

export const FEATURED_PROJECTS: ProjectItem[] = [
  {
    id: 'enterprise-ai-assistant',
    number: '01',
    title: 'Enterprise AI Assistant',
    subtitle: 'Full-Stack Knowledge & Document Workspace',
    status: 'In Development',
    year: '2026 — Present',
    category: 'Full-Stack AI Architecture',
    summary:
      'An enterprise document intelligence platform pairing a React 19 + Vite workspace with a FastAPI and PostgreSQL backend. Multi-format file ingestion, UUID storage, and API routing are implemented while LLM RAG generation is actively being built.',
    architectureHighlights: [
      'FastAPI backend with SQLAlchemy & PostgreSQL (psycopg) modeling uploaded document metadata and status.',
      'Validated multi-format ingestion pipeline (/api/documents/upload) supporting .pdf, .docx, .xlsx, and .txt files.',
      'React Router 7 interface featuring Dashboard, Documents, Chat, Settings, and live BackendStatus checks.',
      'Chat API contract (/api/chat/message) scaffolded with Pydantic validation; AI response generation in progress.',
    ],
    technologies: ['React 19', 'Vite', 'FastAPI', 'SQLAlchemy', 'PostgreSQL', 'Pydantic'],
    githubUrl: 'https://github.com/ArjunM54/Enterprise_AI_Assistant',
    previewKind: 'enterprise-rag',
    metricsLabel: 'Active Build · Backend + UI Ready',
  },
  {
    id: 'gima-ai',
    number: '02',
    title: 'Gima AI',
    subtitle: 'Intelligent RAG Document, OCR & Voice Assistant',
    status: 'Completed',
    year: '2026',
    category: 'Generative AI & RAG',
    summary:
      'A deployed Retrieval-Augmented Generation assistant that lets users chat with PDFs, scanned documents, images, and voice prompts—combining semantic FAISS vector search with streaming Gemini responses and chunk citations.',
    architectureHighlights: [
      'Extracts text from standard and scanned PDFs via PyMuPDF, pypdf, and EasyOCR for image-based documents.',
      'Generates Sentence Transformers embeddings and indexes chunks in FAISS for low-latency semantic retrieval.',
      'Streams context-aware Gemini API answers with explicit source chunk references and conversation memory.',
      'Supports voice recording (streamlit-mic-recorder) and text-to-speech playback (pyttsx3).',
    ],
    technologies: ['Python', 'Streamlit', 'Gemini API', 'FAISS', 'Sentence Transformers', 'EasyOCR'],
    githubUrl: 'https://github.com/ArjunM54/Ai_Assistant',
    liveUrl: 'https://gimaai.streamlit.app/',
    liveLabel: 'Live App',
    previewKind: 'gima-ai',
    metricsLabel: 'Deployed · Streamlit Cloud',
  },
  {
    id: 'semiconductor-ml',
    number: '03',
    title: 'Semiconductor Yield Prediction',
    subtitle: 'High-Dimensional Sensor ML Pipeline',
    status: 'Completed',
    year: '2026',
    category: 'Machine Learning',
    summary:
      'An end-to-end machine learning pipeline analyzing real-world semiconductor sensor telemetry to predict manufacturing pass/fail yield outcomes under severe class imbalance.',
    architectureHighlights: [
      'Reduced 590 raw sensor features down to 60 high-signal predictors through structured feature engineering.',
      'Applied missing-value thresholding, variance filtering, correlation pruning, and Random Forest importance.',
      'Handled class imbalance with Imbalanced-learn sampling strategies prior to model training.',
      'Trained and benchmarked Random Forest, Support Vector Machine (SVM), and Naive Bayes classifiers.',
    ],
    technologies: ['Python', 'Scikit-learn', 'Pandas', 'NumPy', 'Imbalanced-learn'],
    githubUrl: 'https://github.com/ArjunM54/Semiconductor-ML',
    liveUrl: 'https://colab.research.google.com/drive/1PA2JfQiD1lKNUfREd5ZKiAVBtQrdRn0h?usp=sharing#scrollTo=0cb8f4fc',
    liveLabel: 'Colab Notebook',
    previewKind: 'semiconductor-ml',
    metricsLabel: '590 → 60 Features Selected',
  },
];

export interface AdditionalRepo {
  title: string;
  tag: string;
  summary: string;
  githubUrl: string;
  liveUrl?: string;
}

export const ADDITIONAL_REPOS: AdditionalRepo[] = [
  {
    title: 'BhoomiAI — Smart Land Governance',
    tag: 'Next.js · FastAPI · OpenCV',
    summary: 'Smart India Hackathon 2026 GIS prototype with Leaflet parcel mapping and drone change detection.',
    githubUrl: 'https://github.com/ArjunM54/Boomi_Ai',
    liveUrl: 'https://arjunm54.github.io/Boomi_Ai/',
  },
  {
    title: 'CLI AI Chatbot (Local LLM)',
    tag: 'Python · Ollama · Gemma 3',
    summary: 'Streaming command-line assistant powered by local Gemma 3 inference with JSON session persistence.',
    githubUrl: 'https://github.com/ArjunM54/CLI-Chat-Bot',
  },
  {
    title: 'Tokens Cost Estimation',
    tag: 'Python · LLM Tooling',
    summary: 'Utility exploring prompt token counting and inference cost estimation across LLM workflows.',
    githubUrl: 'https://github.com/ArjunM54/Tokens_Cost_Estimation',
  },
];
