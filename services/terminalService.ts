
import { GoogleGenAI, Type } from "@google/genai";
import { StorageTank, TransportSchedule } from "../types";

// Initialize AI using the mandatory process.env.API_KEY
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const optimizeTerminalScheduling = async (tanks: StorageTank[], schedules: TransportSchedule[]) => {
  try {
    const prompt = `
      Act as a Terminal Operations Optimization Engine.
      Optimize berth and tank allocation for the following transport schedules.
      Tanks: ${JSON.stringify(tanks)}
      Schedules: ${JSON.stringify(schedules)}
      
      Objective: Minimize turnaround time and maximize tank utilization.
      Return a JSON object with optimized windows and assignments.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            assignments: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  scheduleId: { type: Type.STRING },
                  tankId: { type: Type.STRING },
                  startTime: { type: Type.STRING },
                  endTime: { type: Type.STRING },
                  confidence: { type: Type.NUMBER }
                }
              }
            },
            operationalRisk: { type: Type.STRING }
          }
        },
        temperature: 0.1,
      }
    });
    return JSON.parse(response.text || '{}');
  } catch (error) {
    console.error("Terminal Optimization error:", error);
    throw error;
  }
};

export const reconcileInventory = async (expected: number, actual: number, tankHistory: any) => {
  try {
    const prompt = `
      Perform forensic inventory reconciliation for an oil storage tank.
      Expected Level: ${expected} BBL
      Actual Level: ${actual} BBL
      Variance: ${expected - actual} BBL
      Tank History: ${JSON.stringify(tankHistory)}
      
      Determine if the discrepancy is due to evaporation, metering error, or theft/unauthorized withdrawal.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-3-pro-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            discrepancyType: { type: Type.STRING },
            theftProbability: { type: Type.NUMBER },
            reasoning: { type: Type.STRING },
            correctiveAction: { type: Type.STRING }
          }
        }
      }
    });
    return JSON.parse(response.text || '{}');
  } catch (error) {
    console.error("Inventory Reconciliation error:", error);
    throw error;
  }
};
