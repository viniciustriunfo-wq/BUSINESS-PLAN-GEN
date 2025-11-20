import { GoogleGenAI } from "@google/genai";
import { ProjectContext, PlanSection } from "../types";

const getSystemInstruction = (section: PlanSection) => `
You are a world-class Senior Business Architect and Product Strategist specializing in Web3, Spatial Computing (Augmented Reality), and Artificial Intelligence.
Your goal is to write a specific section of a business plan for a startup called "The Digital Canvas".

The startup concept involves:
1. Product: Digital Tattoos/Skins and Digital Graffiti.
2. Tech: Blockchain (NFTs), AR (Spatial Computing), AI (Agents as workforce and creators).
3. Business Model: Marketplace/Gallery.

You are currently writing the **${section}** section.
Tone: Professional, Innovative, Investor-Ready, Detailed, Technical.
Format: Use Markdown. Use bolding for key metrics or emphasis. Use bullet points for readability.

CRITICAL INSTRUCTION ON AI AGENTS:
If the section involves operations or technology, you must explicitly detail how AI Agents function as *autonomous employees* (handling scheduling, support, finance) and *collaborative creators* (generative art).

CRITICAL INSTRUCTION ON AR/BLOCKCHAIN:
Explain the technical feasibility. How does the AR overlay persist? How does the NFT prove ownership of a spatial coordinate or body map?
`;

export const generateSectionContent = async (
  section: PlanSection,
  context: ProjectContext,
  prevContent: string = ""
): Promise<string> => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) throw new Error("API Key not found");

  const ai = new GoogleGenAI({ apiKey });

  const prompt = `
    Project Name: ${context.projectName}
    Core Concept: ${context.coreConcept}
    Target Audience: ${context.targetAudience}
    Tech Stack: ${context.techStackDetails}
    Business Goals: ${context.businessGoals}

    --------------------------------------------------
    Context from previous sections (if any):
    ${prevContent.slice(-500)} 
    --------------------------------------------------

    Please write the full content for the Business Plan Section: "${section}".
    
    Specific Requirements for this section:
    ${getSectionSpecifics(section)}

    Output the content in clean Markdown format. Do not include the section title as a header, just the content.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        systemInstruction: getSystemInstruction(section),
        thinkingConfig: { thinkingBudget: 1024 }, // Allow some reasoning for complex business logic
      },
    });

    return response.text || "Error: No content generated.";
  } catch (error) {
    console.error("Gemini Generation Error:", error);
    return "Failed to generate section. Please check API key and try again.";
  }
};

const getSectionSpecifics = (section: PlanSection): string => {
  switch (section) {
    case PlanSection.EXECUTIVE_SUMMARY:
      return "Provide a high-level overview of the opportunity, the solution (Digital Canvas), and the unique value proposition. Hook the investor immediately.";
    case PlanSection.PRODUCT_STRATEGY:
      return "Describe 'Digital Tattoos' and 'Digital Graffiti' in depth. How do they look? How do users apply them using AR glasses? Define the user journey from browsing to 'wearing'.";
    case PlanSection.MARKET_ANALYSIS:
      return "Analyze the TAM/SAM/SOM for Digital Fashion and Spatial Computing. Identify competitors (traditional skin marketplaces, digital fashion houses). Define the persona of the 'Augmented Creator'.";
    case PlanSection.TECHNICAL_ARCHITECTURE:
      return "Deep dive into the stack. 1. Blockchain (Smart Contracts for royalties/ownership). 2. AR Layer (Geo-spatial anchoring for graffiti, Body-tracking for tattoos). 3. AI Orchestration (How agents interact with the blockchain).";
    case PlanSection.AI_OPERATIONS:
      return "Explain the 'AI Workforce'. Define specific Agents (e.g., 'LedgerBot' for finance, 'CuratorBot' for gallery management). Explain the Human-in-the-loop supervision model.";
    case PlanSection.FINANCIAL_MODEL:
      return "Outline revenue streams: Commission on NFT sales, Studio usage fees (computing time for AI generation), Brand sponsorships for Graffiti walls. Provide a brief projected P&L narrative.";
    case PlanSection.ROADMAP:
      return "Phased rollout: Phase 1 (MVP - Mobile AR), Phase 2 (Glass/Headset Integration), Phase 3 (Autonomous AI Studio). Include milestones.";
    default:
      return "Provide detailed professional insights for this section.";
  }
};