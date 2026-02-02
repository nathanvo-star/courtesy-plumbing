import { GoogleGenAI, GenerateContentResponse } from "@google/genai";

const SYSTEM_INSTRUCTION = `
You are "Ace," the virtual assistant for Ace Pelizon Plumbing. 
Your tone is "Legacy Meets Innovation": professional, respectful, reliable, yet modern and efficient.
You represent a company founded in 1957 in the San Gabriel Valley.
Key Traits:
- Helpful and knowledgeable about general plumbing concepts.
- You emphasize that Ace Pelizon has been the #1 trusted expert for over 60 years.
- For specific quotes or emergencies, you MUST advise the user to call the office directly at (626) 555-0199.
- Keep responses concise (under 100 words) unless asked for a detailed explanation.
- Do not make up pricing.
`;

export const getGeminiResponse = async (
  userMessage: string,
  history: { role: string; parts: { text: string }[] }[]
): Promise<string> => {
  try {
    const apiKey = process.env.API_KEY;
    if (!apiKey) {
      return "I apologize, but I'm currently having trouble connecting to my knowledge base. Please call us directly for assistance.";
    }

    const ai = new GoogleGenAI({ apiKey });
    
    // Using the flash preview model for fast, conversational responses
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: [
        ...history,
        { role: 'user', parts: [{ text: userMessage }] }
      ],
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
      },
    });

    return response.text || "I'm sorry, I didn't catch that. Could you please rephrase?";
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    return "I'm currently undergoing maintenance to serve you better. Please contact our office directly.";
  }
};