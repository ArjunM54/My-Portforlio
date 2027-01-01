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
    period: '2024 – 2028 (Expected)',
    type: 'Education',
    title: 'B.E. Computer Science Engineering',
    organization: 'Hindusthan College of Engineering and Technology',
    location: 'Coimbatore',
    highlight: 'CGPA: 8.58',
    details: [
      'Building a foundation in Artificial Intelligence, Machine Learning, Data Structures, and Database Systems.',
      'Translating coursework into applied RAG assistants, ML pipelines, and full-stack web applications.',
    ],
  },
  {
    id: 'intern-ai',
    period: 'Sep 2026 – Oct 2026',
    type: 'Internship',
    title: 'AI Intern',
    organization: 'CORIZO',
    details: [
      'Developed AI-focused projects, applying AI concepts to practical problem solving.',
    ],
  },
  {
    id: 'intern-web',
    period: 'Sep 2026 – Oct 2026',
    type: 'Internship',
    title: 'Web Development Intern',
    organization: 'CORIZO',
    details: [
      'Built functional, responsive, user-facing web solutions through project work.',
    ],
  },
  {
    id: 'intern-ds',
    period: 'Jul 2026 – Aug 2026',
    type: 'Internship',
    title: 'Data Science Intern',
    organization: 'CORIZO',
    details: [
      'Analysed datasets and built machine learning models on project-based problems.',
    ],
  },
  {
    id: 'milestone-github',
    period: '2026',
    type: 'Milestone',
    title: 'Applied AI, RAG & Full-Stack Engineering',
    organization: 'GitHub & Smart India Hackathon',
    details: [
      'Deployed Gima AI (RAG + FAISS + EasyOCR + Gemini) on Streamlit Cloud and built SIH GUI – Land Governance with 5-officer JWT RBAC.',
      'Automated employee leave workflows integrating n8n, Gemini API, Telegram Bot API, and Google Sheets.',
    ],
  },
  {
    id: 'edu-school',
    period: 'Completed',
    type: 'Education',
    title: 'HSC (87%) & SSLC (81.4%)',
    organization: 'Sri Ambaals Matric Higher Secondary School',
    location: 'Perambalur',
    highlight: 'HSC: 87% · SSLC: 81.4%',
    details: [
      'Completed Higher Secondary and Secondary schooling with strong scores in mathematics and science.',
    ],
  },
  {
    id: 'cert-placeholder',
    period: 'Editable Placeholder',
    type: 'Certification',
    title: 'Certifications & Verified Credentials',
    organization: 'To be updated as credentials are added',
    isPlaceholder: true,
    details: [
      'Editable slot in src/data/experience.ts reserved for verified course certificates, issue dates, and credential URLs.',
    ],
  },
];
