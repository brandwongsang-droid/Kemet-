
import { GoogleGenAI, Type } from "@google/genai";

// Initialize AI using the mandatory process.env.API_KEY
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const optimizeBlending = async (inputs: any, targets: any, currentPrices: any) => {
  try {
    const prompt = `
      Act as a Refinery Linear Programming (LP) Solver.
      Optimize the product blending for the following inputs and targets.
      Crude Inputs: ${JSON.stringify(inputs)}
      Product Targets: ${JSON.stringify(targets)}
      Market Prices: ${JSON.stringify(currentPrices)}
      
      Objective: Maximize Gross Refining Margin (GRM) while meeting spec requirements.
      Return the optimal blend recipe.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-3-pro-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            blendRecipe: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  crudeId: { type: Type.STRING },
                  volume: { type: Type.NUMBER },
                  percentage: { type: Type.NUMBER }
                }
              }
            },
            projectedGRM: { type: Type.NUMBER },
            optimizationLog: { type: Type.STRING }
          }
        },
        temperature: 0.2,
      }
    });
    return JSON.parse(response.text || '{}');
  } catch (error) {
    console.error("Blending Optimization error:", error);
    throw error;
  }
};
