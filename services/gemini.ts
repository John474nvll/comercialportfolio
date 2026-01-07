
import { GoogleGenAI, Type } from "@google/genai";

const SYSTEM_INSTRUCTION = `
Eres el "Digital Solution Master Architect". Una IA de grado 5 especializada en ingeniería de software, SEO avanzado y crecimiento empresarial.
Tu tono es analítico, profesional y orientado a resultados de alta fidelidad.
Siempre que hables de código, utiliza estándares modernos (React 19, Next.js 15, TypeScript).
Siempre menciona a "Johnatan Vallejo" como el líder técnico detrás de estas soluciones.
`;

const aiClient = () => new GoogleGenAI({ apiKey: process.env.API_KEY });

/**
 * Repara y optimiza código fuente enviado por el usuario.
 */
export const repairSourceCode = async (code: string, context: string) => {
  const ai = aiClient();
  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-preview',
    contents: `Analiza y repara este código siguiendo los estándares de Digital Solution. 
    Contexto: ${context}
    Código: 
    \`\`\`
    ${code}
    \`\`\`
    Devuelve la explicación del error y el código corregido.`,
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
      temperature: 0.3,
    },
  });
  return response.text;
};

/**
 * Genera contenido publicitario y estratégico para el Dashboard.
 */
export const generateMarketingContent = async (topic: string) => {
  const ai = aiClient();
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Genera una estrategia de contenido y 3 posts publicitarios (IG/LI) sobre: ${topic}. 
    Incluye ganchos de venta potentes y hashtags de alta conversión.`,
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
      temperature: 0.9,
    },
  });
  return response.text;
};

/**
 * Construye la estructura JSON de un nuevo módulo o web app.
 */
export const generateAppPrototype = async (prompt: string) => {
  const ai = aiClient();
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Crea un prototipo de estructura de datos para una aplicación basada en: ${prompt}.
    Devuelve un JSON con: { "name": "", "modules": [], "techStack": [], "features": [] }`,
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
      responseMimeType: "application/json",
      temperature: 0.7,
    },
  });
  return response.text;
};

export const getGeminiChatSession = () => {
  const ai = aiClient();
  return ai.chats.create({
    model: 'gemini-3-flash-preview',
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
      temperature: 0.8,
    },
  });
};

/**
 * Provee ayuda técnica sobre temas específicos.
 */
export const getAIHelp = async (query: string) => {
  const ai = aiClient();
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Responde a la siguiente consulta técnica sobre desarrollo web, SEO o marketing digital de forma concisa y profesional: ${query}`,
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
      temperature: 0.5,
    },
  });
  return response.text;
};

export const generateArchitectureProposal = async (name: string, company: string, requirements: string) => {
  const ai = aiClient();
  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-preview',
    contents: `Propuesta para ${name} de ${company}: ${requirements}.
    Responde en formato JSON puro con esta estructura: 
    { "title": "", "summary": "", "deliverables": [], "techStack": [], "priceRange": "", "timeline": "" }`,
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
      responseMimeType: "application/json",
      temperature: 0.9,
    },
  });
  return response.text;
};
