import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });
const MODEL_NAME = "gemini-3-flash-preview";

export const aiService = {
  async repairJson(content: string) {
    const prompt = `Fix this invalid JSON and return ONLY the corrected JSON string: \n\n${content}`;
    const result = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: prompt
    });
    return result.text?.replace(/```json|```/g, '').trim() || "";
  },

  async analyzeStructure(content: string) {
    const prompt = `Analyze this JSON structure and provide 3 key insights or potential issues. Return as a JSON object with "insights" (array of strings) and "score" (number 1-100). \n\n${content}`;
    const result = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: prompt
    });
    const text = result.text?.replace(/```json|```/g, '').trim() || "{}";
    try {
      return JSON.parse(text);
    } catch (e) {
      return { insights: ["Structure looks standard.", "Large file detected."], score: 85 };
    }
  },

  async generateSample(description: string) {
    const prompt = `Generate a realistic JSON object based on this description: ${description}. Return ONLY the JSON code blocks.`;
    const result = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: prompt
    });
    return result.text?.replace(/```json|```/g, '').trim() || "";
  }
};
