

import { GoogleGenAI } from "@google/genai";

// Assume API_KEY is set in the environment
const API_KEY = process.env.API_KEY;

let ai: GoogleGenAI | null = null;
if (API_KEY) {
  // Initialize GoogleGenAI only if API_KEY is available
  ai = new GoogleGenAI({ apiKey: API_KEY });
} else {
  console.warn("La clave de API de Gemini no se encontró. Las funciones de IA estarán deshabilitadas.");
}

export const generateSongDescription = async (title: string, artist: string): Promise<string> => {
  if (!ai) {
    return "La generación de descripciones por IA no está disponible. Por favor, configura tu clave de API.";
  }

  const prompt = `Genera una descripción corta, impactante y creativa al estilo de un festival para una canción. La descripción debe tener 1-2 frases y capturar una vibra emocionante. No uses comillas. Título de la Canción: "${title}", Artista: "${artist}".`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    
    const text = response.text;
    return text.trim() || "No se pudo generar una descripción de IA para esta canción.";
  } catch (error) {
    console.error("Error generando la descripción de la canción con Gemini:", error);
    return "No se pudo generar una descripción de IA para esta canción.";
  }
};