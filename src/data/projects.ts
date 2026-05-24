export interface Project {
  id: string;
  title: string;
  description: string;
  details: string[];
  tags: string[];
  github?: string;
  liveUrl?: string;
  featured: boolean;
  icon: "code" | "design" | "tool" | "data" | "infra";
}

const projects: Project[] = [
  {
    id: "financial-sentiment",
    title: "Explainable Financial Sentiment",
    description:
      "LLM workflow for analyzing financial news, announcements, and earnings text — extracting structured sentiment labels, evidence sentences, and event-level rationales.",
    details: [
      "Designed prompt templates separating sentiment classification, key evidence extraction, and financial reasoning to make model outputs easier to audit.",
      "Analyzed failures where general sentiment differs from market-relevant sentiment, including positive growth below expectations, policy uncertainty, and negation-heavy statements.",
      "Used Codex, Claude Code, OpenClaw, Agent Skills, and MCP workflows to summarize papers, iterate prompts, draft evaluation scripts, and organize error cases.",
    ],
    tags: ["LLM", "Prompt Engineering", "Sentiment Analysis", "Structured Outputs"],
    featured: true,
    icon: "data",
  },
  {
    id: "worldquant-alpha",
    title: "Quantitative Alpha Research",
    description:
      "Alpha signal research using price-volume, momentum, reversal, volatility, and liquidity data — with structured hypothesis-to-backtest loops.",
    details: [
      "Constructed candidate alpha expressions with rank, ts_rank, decay_linear, correlation, neutralize, and cross-sectional transformations.",
      "Evaluated signals with Sharpe ratio, Fitness, turnover, drawdown, stability, and correlation with existing alphas.",
      "Built a structured loop for hypothesis generation, expression design, backtest interpretation, failure diagnosis, and factor refinement.",
    ],
    tags: ["Python", "Alpha Factors", "Backtesting", "Cross-Sectional Signals"],
    featured: false,
    icon: "code",
  },
  {
    id: "ai-workflow",
    title: "AI-Augmented Research Workflow",
    description:
      "Personal AI-assisted pipeline for coding, paper reading, experiment management, and technical note synthesis.",
    details: [
      "Used LLM tools to break research questions into testable hypotheses, generate data-processing code, review experiment logic, and produce structured notes.",
      "Checked AI outputs through source comparison, code execution, manual error analysis, and metric-based evaluation.",
      "Created a personal workflow combining Claude Code, Codex, OpenClaw, Agent Skills, and MCP-based toolchains for end-to-end research automation.",
    ],
    tags: ["Claude Code", "Codex", "MCP", "OpenClaw", "Agent Skills"],
    featured: false,
    icon: "tool",
  },
  {
    id: "doc-intelligence",
    title: "Document Intelligence Pipeline",
    description:
      "End-to-end pipeline extracting structured information from scanned financial reports, invoices, and semi-structured business documents.",
    details: [
      "Designed denoising, grayscale conversion, thresholding, skew correction, layout normalization, and page segmentation steps to improve OCR stability.",
      "Combined OCR, rule-based post-processing, and LLM-assisted correction to extract company names, dates, invoice numbers, amounts, tax fields, tables, and financial metrics.",
      "Converted outputs into JSON/CSV and analyzed failures across OCR, layout detection, table parsing, and semantic normalization errors.",
    ],
    tags: ["OCR", "Computer Vision", "Layout Analysis", "Information Extraction"],
    featured: false,
    icon: "data",
  },
];

export default projects;
