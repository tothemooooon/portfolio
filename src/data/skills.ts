export interface SkillCategory {
  category: string;
  items: string[];
}

const skills: SkillCategory[] = [
  {
    category: "Programming",
    items: ["Python", "SQL", "Git", "Linux Shell"],
  },
  {
    category: "ML / NLP",
    items: ["PyTorch", "scikit-learn", "Transformers", "Sentiment Classification", "Prompt Engineering"],
  },
  {
    category: "Quantitative Research",
    items: ["Alpha Factors", "Cross-Sectional Signals", "Backtesting", "Turnover Control", "Neutralization"],
  },
  {
    category: "Data Analysis",
    items: ["pandas", "NumPy", "matplotlib", "Jupyter Notebook"],
  },
  {
    category: "AI Tools & Workflow",
    items: ["Claude Code", "Codex", "OpenClaw", "Agent Skills", "MCP"],
  },
];

export default skills;
