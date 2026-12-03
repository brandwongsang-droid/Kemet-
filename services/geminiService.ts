
import { Type } from "@google/genai";
import { ai } from "./aiClient";

export const getLifecycleInsight = async (context: string) => {
  try {
    const response = await ai.get().models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Analyze hydrocarbon telemetry: ${context}`,
      config: {
        systemInstruction: "You are the KEMET Foundry AI Core. Provide high-density technical insights. Use engineering terminology.",
        temperature: 0.7,
      },
    });
    return response.text;
  } catch (error) {
    console.error("AI Insight error:", error);
    return "ANALYSIS_FAILED: Logic interrupt.";
  }
};

export const detectAnomalies = async (telemetryData: any[]) => {
  try {
    const response = await ai.get().models.generateContent({
      model: "gemini-3-pro-preview",
      contents: `Examine stream for molecular anomalies: ${JSON.stringify(telemetryData)}`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            anomalies: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  assetId: { type: Type.STRING },
                  probability: { type: Type.NUMBER },
                  type: { type: Type.STRING },
                  description: { type: Type.STRING }
                },
                required: ["assetId", "probability", "type"]
              }
            }
          },
          required: ["anomalies"]
        }
      }
    });
    return JSON.parse(response.text || '{}');
  } catch (e) {
    return { anomalies: [] };
  }
};

export const crossModuleSecurityAudit = async (checkIn: any, worker: any, asset: any) => {
  try {
    const response = await ai.get().models.generateContent({
      model: "gemini-3-pro-preview",
      contents: `
        PERFORM_SECURITY_HANDSHAKE:
        CheckIn: ${JSON.stringify(checkIn)}
        Worker_Profile (HR): ${JSON.stringify(worker)}
        Asset_State (Telemetry): ${JSON.stringify(asset)}
        
        Evaluate the "Logic Integrity" of this check-in. 
      `,
      config: {
        systemInstruction: "You are the KEMET SENTINEL AI.",
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            threatProbability: { type: Type.NUMBER },
            flaggedModules: { type: Type.ARRAY, items: { type: Type.STRING } },
            logicRationale: { type: Type.STRING },
            recommendedEnforcement: { type: Type.STRING },
            trustScore: { type: Type.NUMBER }
          }
        }
      }
    });
    return JSON.parse(response.text || '{}');
  } catch (e) {
    return null;
  }
};
