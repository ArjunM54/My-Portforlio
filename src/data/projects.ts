export type ProjectStatus = 'Completed' | 'In Development';

export interface ArchitectureStep {
  label: string;
  detail: string;
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  status: ProjectStatus;
  year: string;
  category: string;
  problem: string;
  solution: string;
  architectureHighlights: string[];
  architectureFlow: ArchitectureStep[];
  technologies: string[];
  githubUrl: string;
  githubLabel?: string;
  liveUrl?: string;
  liveLabel?: string;
  screenshotPath?: string;
  screenshotAlt?: string;
  previewKind:
    | 'enterprise-rag'
    | 'gima-ai'
    | 'semiconductor-ml'
    | 'leave-automation'
    | 'sih-land-gov'
    | 'cli-chatbot';
}

export const FEATURED_PROJECTS: ProjectItem[] = [
  {
    id: 'gima-ai',
    number: '01',
    title: 'Gima AI',
    subtitle: 'Intelligent RAG Document, OCR & Voice Assistant',
    status: 'Completed',
    year: '2026',
    category: 'Generative AI & RAG',
    problem:
      'Static PDFs, scanned documents, and images are difficult to query conversationally without losing source context or requiring manual text copying.',
    solution:
      'Built a deployed Streamlit RAG assistant that extracts text from PDFs and scanned images via PyMuPDF and EasyOCR, indexes semantic chunks in FAISS using Sentence Transformers, and streams grounded Gemini API answers with chunk citations and voice support.',
    architectureHighlights: [
      'Document ingestion supporting standard PDFs (pypdf, PyMuPDF) and scanned images/PDFs via EasyOCR.',
      'Semantic chunking and embedding generation with Sentence Transformers stored in a FAISS vector index.',
      'Context-aware Gemini API (google-genai) streaming answers paired with retrieved chunk source references.',
      'Integrated voice input (streamlit-mic-recorder) and text-to-speech playback (pyttsx3).',
    ],
    architectureFlow: [
      { label: 'PDF / Image / Mic', detail: 'PyMuPDF, EasyOCR & voice capture' },
      { label: 'Embeddings', detail: 'Text chunking + Sentence Transformers' },
      { label: 'FAISS Search', detail: 'Top-k vector similarity retrieval' },
      { label: 'Gemini + TTS', detail: 'Streamed grounded answer + citations' },
    ],
    technologies: ['Python', 'Streamlit', 'Gemini API', 'FAISS', 'Sentence Transformers', 'EasyOCR'],
    githubUrl: 'https://github.com/ArjunM54/Ai_Assistant',
    liveUrl: 'https://gimaai.streamlit.app/',
    liveLabel: 'Live Demo',
    screenshotPath: 'images/projects/gima-ai.png',
    screenshotAlt:
      'Live Gima AI Streamlit interface showing PDF upload sidebar, voice recorder, and chat prompt',
    previewKind: 'gima-ai',
  },
  {
    id: 'enterprise-ai-assistant',
    number: '02',
    title: 'Enterprise AI Assistant',
    subtitle: 'Full-Stack Knowledge & Document Workspace',
    status: 'In Development',
    year: '2026 – Present',
    category: 'Full-Stack AI Architecture',
    problem:
      'Organizations manage internal knowledge across scattered PDF, Word, Excel, and text files without a unified API-backed ingestion store and workspace.',
    solution:
      'Developing a modular React 19 + Vite workspace backed by FastAPI, SQLAlchemy, and PostgreSQL. Validated multi-format document ingestion, UUID file storage, and core routing are implemented while the LLM RAG generation pipeline is actively being integrated.',
    architectureHighlights: [
      'FastAPI backend with SQLAlchemy & PostgreSQL (psycopg) tracking document metadata, size, and status.',
      'Validated upload/list/delete endpoints (/api/documents) supporting .pdf, .docx, .xlsx, and .txt files.',
      'React Router 7 workspace with Dashboard, Documents, Chat, Settings, and live BackendStatus checks.',
      'Chat endpoint (/api/chat/message) scaffolded with Pydantic validation; AI generation currently in progress.',
    ],
    architectureFlow: [
      { label: 'React 19 UI', detail: 'Dashboard, Documents, Chat & Settings' },
      { label: 'FastAPI Router', detail: 'CORS + Pydantic request validation' },
      { label: 'Document Service', detail: 'Format checks + UUID file storage' },
      { label: 'PostgreSQL + RAG', detail: 'SQLAlchemy store · LLM chat next' },
    ],
    technologies: ['React 19', 'Vite', 'FastAPI', 'SQLAlchemy', 'PostgreSQL', 'Pydantic'],
    githubUrl: 'https://github.com/ArjunM54/Enterprise_AI_Assistant',
    previewKind: 'enterprise-rag',
  },
  {
    id: 'semiconductor-ml',
    number: '03',
    title: 'Semiconductor Yield Prediction',
    subtitle: 'High-Dimensional Sensor ML Pipeline',
    status: 'Completed',
    year: '2026',
    category: 'Machine Learning',
    problem:
      'Semiconductor manufacturing telemetry contains hundreds of noisy, correlated sensor features and severe class imbalance, degrading direct classifier accuracy.',
    solution:
      'Engineered an end-to-end preprocessing and feature selection pipeline on signal-data.csv that reduces 590 raw sensor signals to 60 high-value predictors, balances classes with Imbalanced-learn, and benchmarks Random Forest, SVM, and Naive Bayes.',
    architectureHighlights: [
      'Reduced 590 raw sensor features down to 60 key predictors via missing-value, variance, and correlation pruning.',
      'Applied Random Forest feature importance ranking to retain the strongest manufacturing yield signals.',
      'Addressed target class imbalance using Imbalanced-learn resampling techniques.',
      'Evaluated and compared train vs. test accuracy across Random Forest, SVM, and Naive Bayes models.',
    ],
    architectureFlow: [
      { label: '590 Sensor Signals', detail: 'Raw signal-data.csv ingestion' },
      { label: 'Data Cleaning', detail: 'Missing-value & variance filtering' },
      { label: '60 Features', detail: 'Correlation + RF importance selection' },
      { label: 'Model Benchmark', detail: 'RF, SVM & Naive Bayes evaluation' },
    ],
    technologies: ['Python', 'Scikit-learn', 'Pandas', 'NumPy', 'Imbalanced-learn'],
    githubUrl: 'https://github.com/ArjunM54/Semiconductor-ML',
    liveUrl:
      'https://colab.research.google.com/drive/1PA2JfQiD1lKNUfREd5ZKiAVBtQrdRn0h?usp=sharing#scrollTo=0cb8f4fc',
    liveLabel: 'Colab Notebook',
    screenshotPath: 'images/projects/semiconductor-ml.png',
    screenshotAlt:
      'Train vs Test Accuracy comparison chart for Random Forest, SVM, and Naive Bayes from Semiconductor-ML notebook',
    previewKind: 'semiconductor-ml',
  },
];

export const ADDITIONAL_PROJECTS: ProjectItem[] = [
  {
    id: 'leave-management-automation',
    number: '04',
    title: 'Employee Leave Management Automation',
    subtitle: 'AI Agent Workflow with n8n, Gemini & Telegram',
    status: 'Completed',
    year: '2026',
    category: 'AI Automation',
    problem:
      'Manual employee leave inquiries, balance lookups, and leave record updates across spreadsheets require repetitive HR coordination.',
    solution:
      'Built an n8n AI Agent workflow triggered by Telegram messages that uses Google Gemini, conversational window memory, a custom Code tool, and Google Sheets tools to read employee/leave records, update leave entries, and reply via Telegram.',
    architectureHighlights: [
      'Telegram Trigger listens for incoming employee messages and dispatches replies via Telegram Send Message.',
      'LangChain AI Agent powered by Google Gemini Chat Model and Simple Memory window buffer.',
      'Integrated three Google Sheets tool nodes (Employee look up, leave lookup, leave update) plus a Code Tool.',
    ],
    architectureFlow: [
      { label: 'Telegram Trigger', detail: 'Receives employee message updates' },
      { label: 'AI Agent + Gemini', detail: 'Intent reasoning & Simple Memory' },
      { label: 'Sheets + Code Tool', detail: 'Employee/leave lookup & append' },
      { label: 'Telegram Reply', detail: 'Automated leave status response' },
    ],
    technologies: ['n8n', 'Gemini API', 'Telegram Bot API', 'Google Sheets', 'JavaScript'],
    githubUrl: 'https://github.com/ArjunM54/Employee-Leave-Automation',
    screenshotPath: 'images/projects/employee-leave-automation.png',
    screenshotAlt:
      'n8n Employee Leave Automation workflow showing Telegram Trigger, AI Agent, Google Gemini, Simple Memory, Code Tool, and Google Sheets nodes',
    previewKind: 'leave-automation',
  },
  {
    id: 'sih-land-governance',
    number: '05',
    title: 'SIH GUI – Land Governance',
    subtitle: 'Role-Based Digital Land Governance Platform',
    status: 'Completed',
    year: '2026',
    category: 'Full-Stack Web & RBAC',
    problem:
      'Land records, mutation requests, zoning checks, and property tax services span disconnected departments without unified role-based access or audit trails.',
    solution:
      'Built the LandGov multi-portal web platform with dedicated Citizen, 5-Department Officer, and Admin dashboards backed by an Express 5 REST API enforcing JWT authentication, bcryptjs password hashing, parcel-level access checks, and immutable audit logging.',
    architectureHighlights: [
      'Three role-specific frontends (citizen-dashboard.html, officer-dashboard.html, admin-dashboard.html).',
      'Express 5 backend with JWT authMiddleware, permission/officer-type guards, and bcryptjs hashing.',
      'Supports 5 specialized officer departments (Cadastral, RoR, Registration, Land Use, Property Tax) plus Multer & pdf-parse.',
      'Includes Phase 10 security suite (backend/tests/testPhase10.js) validating parcel access & data field redaction.',
    ],
    architectureFlow: [
      { label: 'Role Portals', detail: 'Citizen, 5 Officers & Admin UIs' },
      { label: 'JWT Auth Guard', detail: 'authMiddleware + bcryptjs verify' },
      { label: 'Parcel & Field ACL', detail: 'parcelAccess + accessControl checks' },
      { label: 'Express + Audit Log', detail: 'Department APIs + auditService' },
    ],
    technologies: ['JavaScript', 'Node.js', 'Express 5', 'JWT', 'bcryptjs', 'Multer'],
    githubUrl: 'https://github.com/ArjunM54/SIH-GUI-land-governence',
    previewKind: 'sih-land-gov',
  },
  {
    id: 'cli-chatbot',
    number: '06',
    title: 'CLI AI Chatbot',
    subtitle: 'Streaming Terminal Assistant with Ollama',
    status: 'Completed',
    year: '2026',
    category: 'Local LLM Tooling',
    problem:
      'Running conversational AI locally without external API latency or cloud dependencies requires lightweight streaming and session management.',
    solution:
      'Implemented a modular Python CLI chatbot powered by Ollama and Gemma 3 featuring real-time token streaming, conversation memory, and /save, /reset, and /exit JSON persistence commands.',
    architectureHighlights: [
      'Streams responses chunk-by-chunk from local gemma3:latest via the Ollama Python client.',
      'Maintains rolling message context with clean error recovery and JSON history export (/save).',
    ],
    architectureFlow: [
      { label: 'CLI Prompt', detail: 'User input + /save /reset commands' },
      { label: 'History Buffer', detail: 'System & rolling chat context' },
      { label: 'Ollama + Gemma 3', detail: 'Local streaming inference' },
      { label: 'JSON Export', detail: 'Persisted chat_history.json' },
    ],
    technologies: ['Python', 'Ollama', 'Gemma 3', 'JSON'],
    githubUrl: 'https://github.com/ArjunM54/CLI-Chat-Bot',
    screenshotPath: 'images/projects/cli-chatbot.png',
    screenshotAlt: 'CLI AI Chatbot terminal session streaming responses from local Gemma 3 via Ollama',
    previewKind: 'cli-chatbot',
  },
];
