
import { Type } from "@google/genai";
import { ai } from "./aiClient";
import { Asset, TelemetryEvent } from "../types";

export const getFailurePrediction = async (asset: Asset, telemetry: TelemetryEvent[]) => {
  try {
    const prompt = `
      Act as the KEMET Foundry Predictive Reliability Engine.
      Analyze the following asset and its recent telemetry to forecast potential mechanical or systemic failure.
      
      ASSET: ${JSON.stringify(asset)}
      TELEMETRY_LOGS: ${JSON.stringify(telemetry)}
      
      Objective:
      1. Calculate the failure probability (0.0 to 1.0).
      2. Estimate Remaining Useful Life (RUL) in days.
      3. Identify the most likely failure mode (e.g., Bearing Fatigue, Seal Leak, Thermal Runaway).
      4. Provide a high-fidelity proactive maintenance recommendation.
      
      Return results in strict JSON format.
    `;

    const response = await ai.get().models.generateContent({
      model: "gemini-3-pro-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            failureProbability: { type: Type.NUMBER },
            remainingUsefulLifeDays: { type: Type.NUMBER },
            predictedFailureMode: { type: Type.STRING },
            recommendedAction: { type: Type.STRING },
            confidenceScore: { type: Type.NUMBER },
            criticalSensors: { type: Type.ARRAY, items: { type: Type.STRING } }
          },
          required: ["failureProbability", "remainingUsefulLifeDays", "predictedFailureMode", "recommendedAction"]
        },
        temperature: 0.2,
      },
    });

    return JSON.parse(response.text || '{}');
  } catch (error) {
    console.error("Predictive maintenance error:", error);
    return null;
  }
};
