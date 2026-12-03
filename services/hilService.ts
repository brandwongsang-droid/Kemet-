
import { Type } from "@google/genai";
import { ai } from "./aiClient";

export const getHILAnalysis = async (waveform: any[], latency: any, currentGains: any) => {
  try {
    const response = await ai.get().models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `
        Analyze this Hardware-in-the-Loop (HIL) telemetry. 
        Waveform (Physical vs Sim): ${JSON.stringify(waveform)}
        Latency Metrics: ${JSON.stringify(latency)}
        Current PID Gains: ${JSON.stringify(currentGains)}
        
        Objective:
        1. Identify phase margin drift and stability thresholds.
        2. Suggest optimized PID tuning parameters (Kp, Ki, Kd) using Ziegler-Nichols or Cohen-Coon methods.
        3. Validate the entropy-anchor of the PLC node.
      `,
      config: {
        systemInstruction: "You are the KEMET HIL Control Systems Architect. Provide precise mathematical and engineering feedback for loop stability and signal integrity.",
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            pidProposal: {
              type: Type.OBJECT,
              properties: {
                Kp: { type: Type.NUMBER },
                Ki: { type: Type.NUMBER },
                Kd: { type: Type.NUMBER }
              }
            },
            stabilityMargin: { type: Type.STRING },
            nyquistAnalysis: { type: Type.STRING },
            integrityStatus: { type: Type.STRING },
            confidence: { type: Type.NUMBER }
          }
        }
      }
    });
    return JSON.parse(response.text || '{}');
  } catch (error) {
    console.error("HIL Analysis error:", error);
    return null;
  }
};
