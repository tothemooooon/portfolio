export interface SiteConfig {
  name: string;
  initials: string;
  kicker: string;
  tagline: string;
  description: string;
  bio: string;
  education: {
    school: string;
    degree: string;
    graduation: string;
    coursework: string[];
  };
  focusAreas: string[];
  featuredProjectId: string;
}

const site: SiteConfig = {
  name: "Haotian Rong",
  initials: "HR",
  kicker: "Financial Engineering",
  tagline: "Quantitative research, LLM workflows, and AI-assisted problem solving.",
  description:
    "Portfolio of Haotian Rong — a Financial Engineering undergraduate focused on quantitative research, LLM workflows, and AI-assisted technical problem solving.",
  bio: "I'm a Financial Engineering student who bridges quantitative research with modern AI tooling. My work spans alpha factor construction, LLM-powered financial sentiment analysis, document intelligence pipelines, and building AI-augmented research workflows.",
  education: {
    school: "Southwestern University of Finance and Economics (SWUFE)",
    degree: "B.S. in Financial Engineering",
    graduation: "Expected 2028",
    coursework: [
      "Probability and Statistics",
      "Machine Learning",
      "Linear Algebra",
      "Optimization",
      "Data Structures",
      "Time Series Analysis",
    ],
  },
  focusAreas: [
    "Quantitative Alpha Research",
    "LLM Workflows",
    "Financial NLP",
    "Document Intelligence",
    "AI-Assisted Research",
  ],
  featuredProjectId: "financial-sentiment",
};

export default site;
