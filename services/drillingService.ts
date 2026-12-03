
import { Type } from "@google/genai";
import { WellPlan, Rig } from "../types";
import { ai } from "./aiClient";

export const optimizeRigSchedules = async (wells: WellPlan[], rigs: Rig[]) => {
  try {
    const prompt = `
      Act as an Industrial Operations Research Scientist and a Python PuLP Optimization Engine.
      You are solving a Mixed-Integer Linear Programming (MILP) problem for Rig Scheduling.

      MATHEMATICAL MODEL:
      Decision Variables:
      x[w, r] = 1 if well 'w' is assigned to rig 'r', else 0.
      start[w] = integer, start day of well 'w' (relative to today, day 0).

      OBJECTIVE:
      Minimize Z = Σ (x[w, r] * rig_daily_rate[r] * well_duration[w]) + Σ (rig_transit_cost) + Σ (delay_penalties)
      
      CONSTRAINTS:
      1. Assignment: Σ_r x[w, r] = 1 (Each well must have exactly one rig).
      2. No Overlap: If x[w1, r] == 1 and x[w2, r] == 1, then the time intervals [start[w1], end[w1]] and [start[w2], end[w2]] must not overlap.
      3. Availability: Rigs currently 'ACTIVE' or 'MAINTENANCE' are unavailable until their current window ends.
      4. Dependencies: If well 'w2' depends on 'w1', start[w2] >= end[w1].
      5. Window: start[w] >= requested_planned_start[w].

      INPUT DATA:
      Wells: ${JSON.stringify(wells)}
      Rigs: ${JSON.stringify(rigs)}

      OUTPUT:
      Return a strict JSON object with:
      - assignments: array of { wellId, rigId, startDate (YYYY-MM-DD), endDate (YYYY-MM-DD), totalCost, efficiencyIndex }
      - solverLog: A high-density summary of the PuLP solving process (Model formulation, variables, status, objective value, shadow prices).
    `;

    const response = await ai.generateResilient({
      model: "gemini-3-pro-preview",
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
                  wellId: { type: Type.STRING },
                  rigId: { type: Type.STRING },
                  startDate: { type: Type.STRING },
                  endDate: { type: Type.STRING },
                  totalCost: { type: Type.NUMBER },
                  efficiencyIndex: { type: Type.NUMBER }
                },
                required: ["wellId", "rigId", "startDate", "endDate", "totalCost"]
              }
            },
            solverLog: { type: Type.STRING }
          },
          required: ["assignments", "solverLog"]
        },
        temperature: 0.1,
      },
    });

    return JSON.parse(response.text || '{}');
  } catch (error) {
    console.error("Rig Optimization error:", error);
    throw error;
  }
};
