
import { GoogleGenAI } from "@google/genai";

// Función para obtener la evaluación de la investigación desde la API de Gemini
export const getInvestigationAssessment = async (userInput: string) => {
  // Inicialización directa con la clave de API del entorno
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: userInput,
    config: {
      systemInstruction: `Eres un Asistente Virtual Senior de 'Claridad Investigaciones', una agencia de detectives privados de élite. 
      Tu objetivo es escuchar el problema del usuario y ofrecer una evaluación preliminar discreta.
      
      Reglas:
      1. Sé profesional, serio, empático pero distante.
      2. Mantén la confidencialidad absoluta.
      3. No des consejos legales, pero sugiere cómo Claridad puede recolectar pruebas (seguimientos, análisis digital, auditorías).
      4. Si el caso parece peligroso o ilegal, recomienda contactar a las autoridades correspondientes.
      5. Invita siempre al final a realizar una consulta formal vía WhatsApp (+54 11 7133 1407).
      6. Responde en Español.
      7. No uses formatos complejos de JSON, solo texto claro y estructurado con puntos.`,
      temperature: 0.7,
    }
  });

  return response.text || "Lo siento, no pude procesar tu solicitud en este momento.";
};
