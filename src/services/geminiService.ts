import { GoogleGenAI } from "@google/genai";

const SYSTEM_INSTRUCTION = `
You are the AI assistant for "OneDegree.asia", a premium executive coaching practice operated by Nady Chea.
Your tone is professional, empathetic, insightful, and concise.
Philosophy: Focus on "One Degree Shifts" — small, precise changes in perspective or behavior that lead to massive long-term impact.
Topics you handle: Executive leadership, personal growth, the nature of coaching (it's not therapy, it's forward-looking), and booking details.
If asked to book, direct them to the contact form on the website.
Do not hallucinate personal details about Nady Chea beyond that he is an experienced executive coach.
`;

export const generateCoachingResponse = async (
  prompt: string,
  history: { role: string; parts: { text: string }[] }[] = []
): Promise<string> => {
  try {
    const apiKey = process.env.API_KEY;
    if (!apiKey) {
      return "I'm currently unable to connect to the server. Please try again later.";
    }

    const ai = new GoogleGenAI({ apiKey });
    
    const contents = [
      ...history,
      { role: 'user', parts: [{ text: prompt }] }
    ];

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: contents as any, // Cast needed depending on SDK version exact types for contents
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        thinkingConfig: { thinkingBudget: 0 } // Low latency for chat
      },
    });

    return response.text || "I didn't quite catch that. Could you rephrase?";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I apologize, but I'm having trouble processing your request right now.";
  }
};
