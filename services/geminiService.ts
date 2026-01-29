
import { GoogleGenAI } from "@google/genai";

export const getArtInsight = async (artworkName: string, artistName: string) => {
  // Fix: Initializing GoogleGenAI using process.env.API_KEY directly as required by the latest SDK guidelines
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Resuma brevemente por que a obra "${artworkName}" de ${artistName} é um bom investimento histórico e artístico para um colecionador. Responda em português de forma sofisticada e direta (máximo 3 frases).`,
    });
    // Fix: Using the .text property directly instead of potentially deprecated access patterns
    return response.text || "Insight não disponível no momento.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Não foi possível carregar os detalhes do curador no momento.";
  }
};