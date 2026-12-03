
import { GoogleGenAI, Type } from "@google/genai";

// Initialize AI using the mandatory process.env.API_KEY
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const verifyBatchLineage = async (transformationId: string, inputData: any) => {
  try {
    const prompt = `
      Perform forensic molecule lineage audit.
      Transformation ID: ${transformationId}
      Input Batch Data: ${JSON.stringify(inputData)}
      
      Analyze for product divergence, theft during transformation, or catalytic inefficiency.
      Return a JSON audit report.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-3-pro-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            integrityScore: { type: Type.NUMBER },
            anomaliesDetected: { type: Type.BOOLEAN },
            lineagePathHash: { type: Type.STRING },
            forensicNotes: { type: Type.STRING }
          }
        },
        temperature: 0.1,
      }
    });
    return JSON.parse(response.text || '{}');
  } catch (error) {
    console.error("Lineage Verification error:", error);
    throw error;
  }
};
