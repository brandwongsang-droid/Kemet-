
import { GoogleGenAI } from "@google/genai";

/**
 * KEMET FOUNDRY AI CLIENT (PRODUCTION HARDENED)
 * Features: Lazy initialization, exponential backoff retries, and rate limit handling.
 */
class AIClient {
  private static instance: GoogleGenAI | null = null;
  private static retryLimit = 3;

  public static get(): GoogleGenAI {
    if (!this.instance) {
      const apiKey = typeof process !== 'undefined' ? process.env.API_KEY : '';
      this.instance = new GoogleGenAI({ apiKey: apiKey || '' });
    }
    return this.instance;
  }

  /**
   * Wrapper for resilient content generation
   */
  public static async generateResilient(params: any, retryCount = 0): Promise<any> {
    try {
      const model = this.get().models;
      return await model.generateContent(params);
    } catch (error: any) {
      const isRateLimit = error?.message?.includes('429') || error?.message?.includes('quota');
      if (isRateLimit && retryCount < this.retryLimit) {
        const delay = Math.pow(2, retryCount) * 1000;
        console.warn(`[AI_CLIENT] Rate limit hit. Retrying in ${delay}ms...`);
        await new Promise(resolve => setTimeout(resolve, delay));
        return this.generateResilient(params, retryCount + 1);
      }
      throw error;
    }
  }
}

export const ai = AIClient;
