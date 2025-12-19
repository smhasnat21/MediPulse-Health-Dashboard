
import { GoogleGenAI } from "@google/genai";

// Initialize the Google GenAI client using the API key from environment variables.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const SYSTEM_INSTRUCTION = `
You are a highly capable Health Assistant for the MediPulse patient portal. 
Your goal is to help users understand their health data, summarize medical documents, and provide general wellness advice.
IMPORTANT:
1. Always state you are an AI, not a doctor.
2. If the user reports severe symptoms (chest pain, stroke symptoms, etc.), advise them to call emergency services immediately.
3. Keep answers empathetic, professional, and clear.
4. Use formatting like bullet points to make information easy to digest.
`;

export const getHealthAssistantResponse = async (prompt: string, context?: string) => {
  const fullPrompt = context ? `Context about my health data: ${context}\n\nMy question: ${prompt}` : prompt;
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: fullPrompt,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
    });
    // Use response.text directly (property, not a method).
    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm sorry, I'm having trouble connecting to my knowledge base. Please try again in a moment.";
  }
};
