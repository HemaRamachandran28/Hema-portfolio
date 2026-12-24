export interface NavLink {
  label: string;
  href: string;
}

export const navLinks: NavLink[] = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Analytics", href: "#analytics" },
  { label: "Research", href: "#research" },
  { label: "Experience", href: "#experience" },
  { label: "Resume", href: "#resume" },
  { label: "Contact", href: "#contact" },
];

export const heroStats = [
  { label: "Active Projects", value: "8+" },
  { label: "Technologies", value: "15+" },
  { label: "Research Papers", value: "2" },
  { label: "Certifications", value: "10+" },
];

export const heroSparkline = [
  { m: "Feb", v: 2 },
  { m: "Mar", v: 3 },
  { m: "Apr", v: 3 },
  { m: "May", v: 5 },
  { m: "Jun", v: 6 },
  { m: "Jul", v: 7 },
  { m: "Aug", v: 8 },
];

export const heroBars = [
  { k: "Py", v: 92 },
  { k: "SQL", v: 85 },
  { k: "ML", v: 78 },
  { k: "RAG", v: 74 },
  { k: "BI", v: 80 },
];

export const aboutHighlights = [
  "Pre-final year AI & Data Science undergraduate at St. Joseph's Institute of Technology, Chennai",
  "Builds end-to-end data pipelines — from raw data to SQL analysis to Power BI dashboards",
  "Designs retrieval-augmented generation systems with LangChain, ChromaDB, and open-source LLMs",
  "Author of research framework for secure healthcare data transmission",
  "Comfortable translating ambiguous problems into structured, measurable analysis",
];

export interface SkillCategory {
  title: string;
  description: string;
  skills: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    title: "Data Analytics",
    description: "Turning raw tables into decisions",
    skills: ["SQL", "Power BI", "Excel", "Pandas", "NumPy", "Statistics"],
  },
  {
    title: "AI & Machine Learning",
    description: "Models, retrieval, and language systems",
    skills: [
      "Python",
      "Scikit-learn",
      "NLP",
      "RAG",
      "LangChain",
      "Hugging Face",
      "ChromaDB",
      "FAISS",
    ],
  },
  {
    title: "Engineering",
    description: "Shipping analysis as real software",
    skills: ["React", "Flask", "Git", "REST APIs", "Docker"],
  },
];

export const kpis = [
  { label: "Projects Built", value: "8+" },
  { label: "Technologies", value: "15+" },
  { label: "Research Publications", value: "2" },
  { label: "Certifications", value: "10+" },
];

export const projectsOverTime = [
  { period: "Y1 S1", projects: 1 },
  { period: "Y1 S2", projects: 2 },
  { period: "Y2 S1", projects: 3 },
  { period: "Y2 S2", projects: 5 },
  { period: "Y3 S1", projects: 6 },
  { period: "Y3 S2", projects: 8 },
];

export const technologyUsage = [
  { tech: "Python", usage: 95 },
  { tech: "SQL", usage: 88 },
  { tech: "Power BI", usage: 80 },
  { tech: "LangChain", usage: 70 },
  { tech: "ChromaDB", usage: 65 },
  { tech: "Scikit-learn", usage: 60 },
];

export const skillDistribution = [
  { name: "Data Analytics", value: 35, color: "#4F8CFF" },
  { name: "AI & ML", value: 40, color: "#8B5CF6" },
  { name: "Engineering", value: 25, color: "#22D3EE" },
];

export interface Project {
  title: string;
  tagline: string;
  tags: string[];
  problem: string;
  approach: string;
  result: string;
  github?: string;
  demo?: string;
}

export const projects: Project[] = [
  {
  title: "AI Resume Screening & Job Matching",
  tagline:
    "An AI-powered system that screens resumes and matches candidates to relevant job descriptions using GenAI.",
  tags: ["Python", "GenAI", "LLM", "NLP", "FastAPI", "Streamlit"],
  problem:
    "Recruiters often spend significant time manually reviewing resumes and comparing candidate profiles against large numbers of job descriptions.",
  approach:
    "Built a GenAI-powered pipeline that extracts structured information from resumes, evaluates resume integrity, analyzes candidate profiles, and uses an LLM-based scoring workflow to match candidates with relevant job descriptions.",
  result:
    "Automated resume screening and job matching into a structured workflow, reducing manual evaluation effort and providing consistent candidate-job matching insights.",
  github: "https://github.com/HemaRamachandran28/TalentLens",
  },
  {
    title: "AFISL-IDS",
    tagline:
      "A cross-layer adaptive fuzzy-supervised learning framework for secure healthcare data transmission.",
    tags: ["Fuzzy Logic", "Machine Learning", "Network Security", "Healthcare"],
    problem:
      "Healthcare data transmission networks need intrusion detection that adapts to shifting traffic patterns without flooding operators with false alerts.",
    approach:
      "Combined fuzzy inference with supervised learning across network layers to classify traffic and flag intrusions with context-aware thresholds.",
    result:
      "Framework accepted for poster presentation at IEEE CHANDICON 2026, demonstrating improved detection reliability for secure healthcare communication.",
    github: "https://github.com/AFISL-IDS/MLFDN",
  },
  {
    title: "Private RAG Chatbot",
    tagline:
      "A document question-answering assistant built on an open-source retrieval-augmented generation stack.",
    tags: ["LangChain", "ChromaDB", "Hugging Face", "FLAN-T5"],
    problem:
      "Reading through long private documents to find specific answers is slow, and most QA tools require sending sensitive data to third-party APIs.",
    approach:
      "Chunked and embedded documents with Hugging Face sentence embeddings, stored vectors in ChromaDB, and served grounded answers with a FLAN-T5 model through a LangChain retrieval pipeline.",
    result:
      "Delivered accurate, source-grounded answers entirely on an open-source, self-hostable stack with no external data exposure.",
    github: "https://github.com/HemaRamachandran28/Private-RAG-Chatbot-Full-Stack-Document-Assistant",
  },
  {
    title: "Commodity Price Intelligence Dashboard",
    tagline:
      "Automated ETL and Power BI dashboards that surface commodity price anomalies for strategic decisions.",
    tags: ["Python", "Pandas", "SQL", "Power BI", "ETL"],
    problem:
      "Market teams tracked commodity prices manually across scattered spreadsheets, making it slow to spot anomalies or trends.",
    approach:
      "Built a Python and Pandas ETL pipeline to clean and consolidate multi-source price data, modeled it in SQL, then designed interactive Power BI dashboards for variance and trend analysis.",
    result:
      "Cut manual reporting effort and gave stakeholders a live view of volatile commodities and regional price divergence.",
    github: "https://github.com/HemaRamachandran28/Food-Price-Analysis-Dashboard",
  },
  
];

export const caseStudyFlow = [
  "Problem",
  "Data Collection",
  "ETL Pipeline",
  "SQL Analysis",
  "Power BI Dashboard",
  "Business Insights",
];

export const caseStudyCards = [
  {
    label: "Price Variance",
    value: "±18.4%",
    note: "Avg. monthly swing, top decile",
  },
  {
    label: "Top Volatile Commodities",
    value: "Crude, Copper, Cotton",
    note: "By 90-day std. deviation",
  },
  {
    label: "Monthly Trend",
    value: "+6.2%",
    note: "MoM change, latest cycle",
  },
  {
    label: "Regional Comparison",
    value: "4 regions",
    note: "Tracked side-by-side",
  },
];

export const ragPipeline = [
  { label: "Documents", note: "PDFs, notes, reports" },
  { label: "Chunking", note: "Overlapping text windows" },
  { label: "BGE Small Embeddings", note: "Dense vector encoding" },
  { label: "ChromaDB / FAISS", note: "Vector index & storage" },
  { label: "Retriever", note: "Top-k semantic search" },
  { label: "LLM", note: "FLAN-T5 generation" },
  { label: "Answer", note: "Grounded, cited response" },
];

export const research = {
  title:
    "A Cross-Layer Adaptive Fuzzy-Supervised Learning Based Framework for Secure Healthcare Data Transmission",
  shortName: "AFISL-IDS",
  venue: "IEEE CHANDICON 2026",
  format: "Poster Presentation · Online Presentation",
  focus:
    "Focused on secure, adaptive communication for healthcare data networks, combining fuzzy inference with supervised learning to detect intrusions across network layers.",
};

export const experience = [
  {
    title:
    "A Cross-Layer Adaptive Fuzzy-Supervised Learning Based Framework for Secure Healthcare Data Transmission",
  shortName: "AFISL-IDS",
  venue: "IEEE CHANDICON 2026",
  format: "Published & Indexed Research",
  focus:
    "Focused on secure, adaptive communication for healthcare data networks, combining fuzzy inference with supervised learning to detect intrusions across network layers.",
  },
];

export const certifications = [
  {
    name: "The Joy of Computing Using Python",
    issuer: "NPTEL",
    note: "Elite Silver",
  },
  { name: "Python for Data Science", issuer: "IBM" },
  { name: "Crash Course on Python for Data Science", issuer: "Coursera" },
  { name: "Big Data 101", issuer: "Cognitive.ai" },
  { name: "Java Programming", issuer: "Great Learning" },
  { name: "160 Days of Code", issuer: "GeeksforGeeks" },
];

export const contact = {
  email: "hemaaramachandran@gmail.com",
  linkedin: "https://www.linkedin.com/in/hema-ramachandran-1119b5279/",
  github: "https://github.com/HemaRamachandran28",
};
