import { GoogleGenAI } from "@google/genai";

// For standard chat (uses process.env.GEMINI_API_KEY)
export const getChatModel = () => {
  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY as string });
  return ai.models.generateContent({
    model: "gemini-3.1-pro-preview",
    contents: [{ parts: [{ text: "Hello" }] }]
  });
};

// For image generation (requires user key selection)
export const getImageModel = async () => {
  if (!(await (window as any).aistudio.hasSelectedApiKey())) {
    await (window as any).aistudio.openSelectKey();
  }
  
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
  return ai;
};

export const chatWithGemini = async (message: string, history: { role: string, parts: { text: string }[] }[]) => {
  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY as string });
  const chat = ai.chats.create({
    model: "gemini-3.1-pro-preview",
    config: {
      systemInstruction: "You are an expert in Godot 4.6 and GDScript. Provide explanations in Bangla. Be concise and helpful.",
    },
  });

  // Reconstruct history if needed, but for simplicity we'll just send the message
  // In a real app we'd pass history to ai.chats.create
  const response = await chat.sendMessage({ message });
  return response.text;
};
