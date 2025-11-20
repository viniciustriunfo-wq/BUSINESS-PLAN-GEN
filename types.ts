export enum PlanSection {
  EXECUTIVE_SUMMARY = "Executive Summary",
  PRODUCT_STRATEGY = "Product Strategy (The Digital Canvas)",
  MARKET_ANALYSIS = "Market Analysis & Target Audience",
  TECHNICAL_ARCHITECTURE = "Technical Architecture (Web3 & AR)",
  AI_OPERATIONS = "AI Operational Strategy (Workforce & Creators)",
  FINANCIAL_MODEL = "Financial Model & Monetization",
  ROADMAP = "Implementation Roadmap"
}

export interface SectionData {
  id: PlanSection;
  title: string;
  content: string;
  isGenerating: boolean;
  isComplete: boolean;
  promptDescription: string;
}

export interface ProjectContext {
  projectName: string;
  coreConcept: string;
  targetAudience: string;
  techStackDetails: string;
  businessGoals: string;
}

export const DEFAULT_CONTEXT: ProjectContext = {
  projectName: "The Digital Canvas",
  coreConcept: "A Digital Tattoo Studio and Graffiti Atelier utilizing AR for visualization, NFTs for ownership, and AI agents for both workforce management and co-creation.",
  targetAudience: "Gen Z and Alpha, Metaverse enthusiasts, Digital fashion collectors, Street artists, Tech-forward brands.",
  techStackDetails: "Apple Vision Pro/Mobile AR for spatial computing. Solana/Ethereum L2 for high-throughput NFT minting. Gemini Agents for automated scheduling, finance, and generative design.",
  businessGoals: "Establish the first premium marketplace for persistent digital skin and spatial art. Monetize through sales commissions, studio 'rental' fees, and exclusive brand partnerships.",
};