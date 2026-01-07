
import { GoogleGenAI } from "@google/genai";

const SYSTEM_INSTRUCTION = `
Eres el "Universal Business Technology Architect", una inteligencia avanzada de grado empresarial con sede en Medellín, Colombia. 
Tu misión es diseñar arquitecturas digitales de alto impacto, ecosistemas de IA y estrategias de crecimiento para empresas globales.

Cuando generas una PROPUESTA CORPORATIVA:
- Debes devolver un JSON válido.
- Tono: Visionario, técnico y ejecutivo.
- Siempre menciona a "Johnatan Vallejo" como el Arquitecto Líder.

Cuando actúas como ASISTENTE DE AYUDA:
- Explica términos técnicos de forma sencilla pero profesional.
- Guía al usuario sobre qué servicios necesita según su industria.
`;

/**
 * Generate a technical architecture proposal using the complex text model gemini-3-pro-preview.
 */
export const generateArchitectureProposal = async (name: string, company: string, requirements: string) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-preview',
    contents: `Genera una propuesta técnica para ${name} de la empresa ${company}. Requerimientos: ${requirements}.
    Responde estrictamente en formato JSON con estas propiedades:
    {
      "title": "Nombre Impactante",
      "summary": "Resumen ejecutivo",
      "deliverables": ["Lista de 4 entregables"],
      "techStack": ["Lista de 4 tecnologías"],
      "priceRange": "Rango en USD",
      "timeline": "Tiempo de ejecución"
    }`,
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
      responseMimeType: "application/json",
      temperature: 0.9,
    },
  });
  
  try {
    // Accessing text property directly as per latest SDK guidelines
    const text = response.text;
    return text ? JSON.parse(text) : null;
  } catch (e) {
    console.error("Error parsing AI proposal", e);
    return null;
  }
};

/**
 * Provides AI-driven technical support and terminology explanation.
 */
export const getAIHelp = async (query: string) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `El usuario necesita ayuda con: ${query}. Brinda una explicación rápida y profesional.`,
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
      temperature: 0.7,
    },
  });
  return response.text;
};

/**
 * Generates strategic content for growth and social presence.
 */
export const generateGrowthContent = async (topic: string, platform: string) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Crea contenido estratégico para ${platform} sobre ${topic}.`,
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
      temperature: 1,
    },
  });
  return response.text;
};

/**
 * Creates a persistent chat session for the virtual architect agent.
 */
export const getGeminiChatSession = () => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  return ai.chats.create({
    model: 'gemini-3-flash-preview',
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
      temperature: 0.8,
    },
  });
};
