
import { GoogleGenAI, Type } from "@google/genai";
import { TransportAsset, TransportMode } from "../types";

// Initialize AI using the mandatory process.env.API_KEY
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const optimizeTransportRoute = async (locations: { lat: number; lon: number }[], mode: TransportMode) => {
  try {
    const prompt = `
      Act as an industrial logistics optimization engine.
      Optimize a transport route for the following points using Dijkstra-like cost minimization.
      Mode: ${mode}
      Locations: ${JSON.stringify(locations)}
      
      Return a JSON object with the optimized sequence and calculated distances.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            optimizedRoute: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  lat: { type: Type.NUMBER },
                  lon: { type: Type.NUMBER },
                  stopName: { type: Type.STRING }
                }
              }
            },
            totalDistanceKm: { type: Type.NUMBER },
            estimatedTimeHrs: { type: Type.NUMBER }
          }
        },
        temperature: 0.1,
      }
    });
    return JSON.parse(response.text || '{}');
  } catch (error) {
    console.error("Logistics Optimization error:", error);
    throw error;
  }
};

export const attributeVariance = async (expected: number, actual: number, context: string) => {
  try {
    const variance = expected - actual;
    const prompt = `
      Analyze hydrocarbon custody variance.
      Expected Volume: ${expected} BBL
      Actual Volume: ${actual} BBL
      Variance: ${variance} BBL
      Context: ${context}
      
      Attribute this variance to potential causes (Evaporation, Metering Error, Theft, Leakage).
      Return probabilities and volumes for each.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-3-pro-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            isTheftLikely: { type: Type.BOOLEAN },
            attributions: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  cause: { type: Type.STRING },
                  volume: { type: Type.NUMBER },
                  confidence: { type: Type.NUMBER }
                }
              }
            },
            recommendation: { type: Type.STRING }
          }
        }
      }
    });
    return JSON.parse(response.text || '{}');
  } catch (error) {
    console.error("Variance Attribution error:", error);
    throw error;
  }
};
