import { GoogleGenAI } from '@google/genai';

export const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

export const DEFAULT_GEMINI_MODEL = process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite';
export const FALLBACK_GEMINI_MODEL = process.env.GEMINI_FALLBACK_MODEL || 'gemini-3.5-flash';

export const AI_MODEL_CONFIG = {
  model: DEFAULT_GEMINI_MODEL,
  fallbackModel: FALLBACK_GEMINI_MODEL,
  config: {
    responseMimeType: 'application/json',
    temperature: 0.2,
  },
};
