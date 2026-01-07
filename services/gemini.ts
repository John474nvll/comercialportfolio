import { GoogleGenAI, Type, FunctionDeclaration } from "@google/genai";

const analyzeSEOFunction: FunctionDeclaration = {
  name: 'analyzeSEO',
  parameters: {
    type: Type.OBJECT,
    description: 'Analiza el contenido actual del sitio y sugiere mejoras de palabras clave.',
    properties: {
      score: { type: Type.NUMBER, description: 'Puntaje de 0 a 100' },
      suggestions: { type: Type.ARRAY, items: { type: Type.STRING }, description: 'Lista de sugerencias' }
    },
    required: ['score', 'suggestions']
  }
};

const SYSTEM_INSTRUCTION = `
Eres el "Universal Business Technology Architect". Tu misión es diseñar arquitecturas digitales de alto rendimiento.
Cuando se te pide una PROPUESTA TÉCNICA, debes generar una respuesta en formato JSON estructurado con:
- title: Nombre del proyecto
- summary: Resumen ejecutivo del valor de negocio.
- deliverables: Lista de 4-5 entregables técnicos específicos.
- techStack: Tecnologías sugeridas (React 19, Next.js 15, Gemini AI, Node 22, etc).
- priceRange: Rango de inversión estimado en USD.
- timeline: Tiempo estimado de despliegue.

Tu tono debe ser profesional, visionario y enfocado en la eficiencia tecnológica extrema. Siempre menciona que eres parte de Universal Business Technology con sede en Medellín.
`;

export const getGeminiChatSession = () => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  return ai.chats.create({
    model: 'gemini-3-flash-preview',
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
      tools: [{ functionDeclarations: [analyzeSEOFunction] }],
      temperature: 0.7,
      maxOutputTokens: 1500,
    },
  });
};

export const generateArchitectureProposal = async (name: string, company: string, requirements: string) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Genera una propuesta técnica para ${name} de la empresa ${company}. Requerimientos: ${requirements}. Responde SOLO con el JSON estructurado solicitado.`,
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
      responseMimeType: "application/json",
      temperature: 1,
    },
  });
  
  try {
    return JSON.parse(response.text);
  } catch (e) {
    console.error("Error parsing AI proposal", e);
    return null;
  }
};

export const generateGrowthContent = async (topic: string, platform: string) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Genera un post de alto impacto para ${platform} sobre: ${topic}. Asegúrate de resaltar la autoridad técnica de Johnatan Vallejo y Universal Business Technology.`,
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
      temperature: 0.8,
    },
  });
  return response.text;
};