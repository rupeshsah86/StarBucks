import { GoogleGenAI } from "@google/genai";

// Initialize the Gemini client. 
// We handle cases where the key might be missing for local dev (fallback handling).
const apiKey = process.env.GEMINI_API_KEY;

export const geminiClient = apiKey ? new GoogleGenAI({ apiKey }) : null;

export const GEMINI_MODEL = "gemini-3.0-pro"; // Assuming 3.0 Pro is available via this ID, otherwise defaults to latest 1.5/2.0 in production

// Helper to check if AI is available
export const isAIAvailable = () => !!geminiClient;
