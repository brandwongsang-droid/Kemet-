
import { Type } from "@google/genai";
import { ai } from "./aiClient";
import { BlockchainTransaction } from "../types";

export const auditLedgerForTheft = async (transactions: BlockchainTransaction[]) => {
  try {
    const prompt = `
      Act as a Forensic Blockchain Auditor and Physics-Based Flow Analyst.
      You are auditing a hydrocarbon supply chain ledger for siphoning, unauthorized diversion, and theft.

      FIRST PRINCIPLES AUDIT:
      1. MASS BALANCE: Total Volume In must equal Total Volume Out + Known Loss (Evaporation/Scaling).
      2. CAUSAL CONTINUITY: An asset cannot be in two locations simultaneously.
      3. ENTROPY ANOMALY: Unauthorized MINT or BURN events without corresponding physical telemetry.

      LEDGER_DATA: ${JSON.stringify(transactions)}
      
      ANALYSIS TASK:
      - Flag hashes where Volume(From) - Volume(To) > Tolerance(0.05%).
      - Identify "Ghost Transfers" to unknown wallets.
      - Detect "Double-Spends" of the same molecule batch.
      
      Return a JSON object:
      {
        "flaggedHashes": ["0x..."],
        "forensicConclusion": "Human-readable summary of the theft pattern",
        "totalVolumeLeaked": number,
        "confidenceLevel": 0.95,
        "recommendedEnforcement": "Protocol to lock valves or revoke principal access"
      }
    `;

    const response = await ai.generateResilient({
      model: "gemini-3-pro-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            flaggedHashes: { type: Type.ARRAY, items: { type: Type.STRING } },
            forensicConclusion: { type: Type.STRING },
            totalVolumeLeaked: { type: Type.NUMBER },
            confidenceLevel: { type: Type.NUMBER },
            recommendedEnforcement: { type: Type.STRING }
          },
          required: ["flaggedHashes", "forensicConclusion", "totalVolumeLeaked"]
        },
        temperature: 0.1,
      },
    });

    return JSON.parse(response.text || '{}');
  } catch (error) {
    console.error("Blockchain Audit error:", error);
    return null;
  }
};
