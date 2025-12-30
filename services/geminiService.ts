
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const analyzePsychology = async (characterName: string, query: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `You are an expert psychological profiler for the novel "Rail of Death". 
      The character is ${characterName}. Based on the novel's dark survival context, answer the following: ${query}.
      Keep the tone suspenseful and analytical.`,
      config: {
        thinkingConfig: { thinkingBudget: 0 }
      }
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "심리 분석 시스템에 일시적인 장애가 발생했습니다. (오류: 404/500)";
  }
};
