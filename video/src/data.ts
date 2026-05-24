export const site = {
  name: "Haotian Rong",
  initials: "HR",
  kicker: "Financial Engineering",
  tagline: "Quantitative research, LLM workflows, and AI-assisted problem solving.",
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
};

export const strengths = [
  {
    title: "From Vague to Testable",
    description:
      "I break open-ended research questions into concrete, testable hypotheses. Every ambiguous problem gets turned into a structured experiment with measurable outcomes.",
  },
  {
    title: "AI-Amplified, Not AI-Replaced",
    description:
      "I use LLMs as thinking partners — for brainstorming, code generation, and analysis — but I stay hands-on with verification, debugging, and judgment calls.",
  },
  {
    title: "Quantitative + Technology",
    description:
      "I combine statistical rigor from financial engineering with modern tooling — APIs, automation pipelines, and agent-based workflows — to solve problems end to end.",
  },
];

export const projects = [
  {
    title: "Explainable Financial Sentiment",
    description:
      "LLM workflow for analyzing financial news, announcements, and earnings text — extracting structured sentiment labels, evidence sentences, and event-level rationales.",
    details: [
      "Designed prompt templates separating sentiment classification, key evidence extraction, and financial reasoning.",
      "Analyzed failures where general sentiment differs from market-relevant sentiment.",
      "Used Codex, Claude Code, OpenClaw, and MCP workflows for end-to-end analysis.",
    ],
    tags: ["LLM", "Prompt Engineering", "Sentiment Analysis", "Structured Outputs"],
  },
  {
    title: "Quantitative Alpha Research",
    description:
      "Alpha signal research using price-volume, momentum, reversal, volatility, and liquidity data — with structured hypothesis-to-backtest loops.",
    details: [
      "Constructed candidate alpha expressions with rank, ts_rank, decay_linear, and cross-sectional transformations.",
      "Evaluated signals with Sharpe ratio, Fitness, turnover, drawdown, and stability metrics.",
      "Built structured loop for hypothesis generation, backtest interpretation, and factor refinement.",
    ],
    tags: ["Python", "Alpha Factors", "Backtesting", "Cross-Sectional Signals"],
  },
  {
    title: "AI-Augmented Research Workflow",
    description:
      "Personal AI-assisted pipeline for coding, paper reading, experiment management, and technical note synthesis.",
    details: [
      "Used LLM tools to break research questions into testable hypotheses and generate structured notes.",
      "Checked AI outputs through source comparison, code execution, and manual error analysis.",
      "Created workflow combining Claude Code, Codex, OpenClaw, and MCP-based toolchains.",
    ],
    tags: ["Claude Code", "Codex", "MCP", "OpenClaw", "Agent Skills"],
  },
  {
    title: "Document Intelligence Pipeline",
    description:
      "End-to-end pipeline extracting structured information from scanned financial reports and business documents.",
    details: [
      "Designed denoising, thresholding, skew correction, and layout normalization steps for OCR stability.",
      "Combined OCR, rule-based post-processing, and LLM-assisted correction for key field extraction.",
      "Converted outputs into JSON/CSV and analyzed failures across OCR and semantic normalization.",
    ],
    tags: ["OCR", "Computer Vision", "Layout Analysis", "Information Extraction"],
  },
];

export const contactLinks = [
  { platform: "GitHub", url: "https://github.com/", label: "GitHub" },
  { platform: "Email", url: "mailto:duckduckqkqk@outlook.com", label: "duckduckqkqk@outlook.com" },
];
