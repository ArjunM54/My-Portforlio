export interface TimelineEntry {
  id: string;
  period: string;
  type: 'Education' | 'Internship' | 'Milestone' | 'Certification';
  title: string;
  organization: string;
  location?: string;
  highlight?: string;
  details: string[];
  isPlaceholder?: boolean;
}

export const TIMELINE_ENTRIES: TimelineEntry[] = [
  {
    id: 'edu-be',
    period: '2024 — 2028 (Expected)',
    type: 'Education',
    title: 'B.E. Computer Science Engineering',
    organization: 'Hindusthan College of Engineering and Technology',
    location: 'Coimbatore, Tamil Nadu',
    highlight: 'CGPA: 8.58',
    details: [
      'Focusing on Artificial Intelligence, Machine Learning, Data Structures, and Database Systems.',
      'Applying coursework directly into practical RAG systems, ML pipelines, and full-stack web applications.',
    ],
  },
  {
    id: 'intern-ai',
    period: 'Sep 2026 — Oct 2026',
    type: 'Internship',
    title: 'AI Intern',
    organization: 'CORIZO',
    details: [
      'Developed AI-focused projects, applying core artificial intelligence concepts to structured problem solving.',
    ],
  },
  {
    id: 'intern-web',
    period: 'Sep 2026 — Oct 2026',
    type: 'Internship',
    title: 'Web Development Intern',
    organization: 'CORIZO',
    details: [
      'Built functional, responsive, user-facing web solutions through hands-on project deliverables.',
    ],
  },
  {
    id: 'intern-ds',
    period: 'Jul 2026 — Aug 2026',
    type: 'Internship',
    title: 'Data Science Intern',
    organization: 'CORIZO',
    details: [
      'Analysed structured datasets and built machine learning models on project-based engineering problems.',
    ],
  },
  {
    id: 'milestone-github',
    period: '2026',
    type: 'Milestone',
    title: 'Applied AI & Hackathon Engineering',
    organization: 'GitHub & Smart India Hackathon 2026',
    details: [
      'Shipped Gima AI (RAG + OCR + Voice) to Streamlit Cloud and engineered BhoomiAI (SIH26014 GIS prototype).',
      'Built an n8n + Gemini API + Telegram Bot workflow integrating Google Sheets for automated leave operations.',
    ],
  },
  {
    id: 'edu-school',
    period: 'Completed',
    type: 'Education',
    title: 'Higher Secondary (HSC) & SSLC',
    organization: 'Sri Ambaals Matric Higher Secondary School',
    location: 'Perambalur, Tamil Nadu',
    highlight: 'HSC: 87% · SSLC: 81.4%',
    details: [
      'Strong academic foundation in mathematics and computer science fundamentals.',
    ],
  },
  {
    id: 'cert-placeholder',
    period: 'Editable Placeholder',
    type: 'Certification',
    title: 'Certifications & Verified Credentials',
    organization: 'To be added as credentials are finalized',
    isPlaceholder: true,
    details: [
      'Placeholder slot reserved in src/data/experience.ts for verified AI/ML or cloud certification links and issue dates.',
    ],
  },
];
