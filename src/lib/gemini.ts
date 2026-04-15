import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export interface GenerateOptions {
  model: string;
  systemInstruction?: string;
  temperature?: number;
  signal?: AbortSignal;
  responseMimeType?: string;
}

export async function generateContent(prompt: string | any[], options: GenerateOptions) {
  try {
    const response = await ai.models.generateContent({
      model: options.model,
      contents: Array.isArray(prompt) ? { parts: prompt } : prompt,
      config: {
        systemInstruction: options.systemInstruction,
        temperature: options.temperature,
        responseMimeType: options.responseMimeType,
      },
      // Move signal here if supported, or just remove if not
    });

    return response.text;
  } catch (error: any) {
    if (error.name === 'AbortError') {
      throw error;
    }
    console.error("Gemini API Error:", error);
    throw error;
  }
}

export async function searchWeb(query: string, options: GenerateOptions) {
  try {
    const response = await ai.models.generateContent({
      model: options.model,
      contents: query,
      config: {
        systemInstruction: options.systemInstruction,
        temperature: options.temperature,
        tools: [{ googleSearch: {} }],
      },
    });

    return response.text;
  } catch (error: any) {
    if (error.name === 'AbortError') {
      throw error;
    }
    console.error("Gemini Search Error:", error);
    throw error;
  }
}
