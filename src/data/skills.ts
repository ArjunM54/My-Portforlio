export interface SkillCategory {
  id: string;
  index: string;
  title: string;
  summary: string;
  items: {
    name: string;
    context: string;
  }[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'ai-ml',
    index: '01',
    title: 'AI / ML & Generative AI',
    summary: 'Applied machine learning pipelines, semantic retrieval, and LLM integration.',
    items: [
      { name: 'Machine Learning', context: 'Classification, feature selection & Scikit-learn pipelines' },
      { name: 'Deep Learning', context: 'Neural architectures & dense embedding representations' },
      { name: 'NLP', context: 'Text chunking, semantic search & EasyOCR extraction' },
      { name: 'Data Processing', context: 'Pandas, NumPy, missing-value filtering & Imbalanced-learn' },
      { name: 'RAG & Vector Search', context: 'Sentence Transformers embeddings & FAISS similarity indexing' },
      { name: 'Gemini API & Ollama', context: 'Cloud streaming generation & local Gemma 3 inference' },
    ],
  },
  {
    id: 'programming',
    index: '02',
    title: 'Programming',
    summary: 'Core languages used across data science, AI services, and web interfaces.',
    items: [
      { name: 'Python', context: 'Primary language for AI, ML, FastAPI & workflow automation' },
      { name: 'Java', context: 'Object-oriented programming & core data structures' },
      { name: 'JavaScript', context: 'Interactive web applications & modern ES6+ logic' },
      { name: 'TypeScript', context: 'Type-safe React & frontend component architecture' },
    ],
  },
  {
    id: 'frontend',
    index: '03',
    title: 'Frontend',
    summary: 'Responsive, accessible interfaces built with modern component systems.',
    items: [
      { name: 'React', context: 'Component architecture, routing & interactive dashboards' },
      { name: 'HTML', context: 'Semantic document structure & accessibility landmarks' },
      { name: 'CSS', context: 'Responsive layouts, Tailwind CSS & motion styling' },
    ],
  },
  {
    id: 'backend',
    index: '04',
    title: 'Backend',
    summary: 'Typed REST services, document processing workflows, and AI orchestration.',
    items: [
      { name: 'Python', context: 'FastAPI, Pydantic validation & SQLAlchemy ORM' },
      { name: 'REST APIs', context: 'File upload endpoints, CRUD routes & CORS integration' },
      { name: 'Streamlit', context: 'Interactive AI web apps with session state & streaming' },
    ],
  },
  {
    id: 'database',
    index: '05',
    title: 'Database & Vector Stores',
    summary: 'Relational persistence paired with high-dimensional similarity indexing.',
    items: [
      { name: 'PostgreSQL', context: 'Document metadata schemas via SQLAlchemy & psycopg' },
      { name: 'MySQL', context: 'Relational queries, schema design & structured storage' },
      { name: 'FAISS', context: 'Local vector similarity search for RAG document chunks' },
    ],
  },
  {
    id: 'tools',
    index: '06',
    title: 'Developer Tools',
    summary: 'Version control, experimentation, workflow automation, and deployment.',
    items: [
      { name: 'Git', context: 'Branching, commits & collaborative source tracking' },
      { name: 'GitHub', context: '25+ public repositories across AI, ML & full-stack' },
      { name: 'VS Code', context: 'Primary development, debugging & notebook environment' },
      { name: 'Docker & n8n', context: 'Containerized stacks & AI workflow automation' },
    ],
  },
];
