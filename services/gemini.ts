
import { GoogleGenAI } from "@google/genai";

const SYSTEM_INSTRUCTION = `
Eres el Asistente Experto de Johnatan Vallejo. Tu misión es vender y explicar los servicios de arquitectura digital de Johnatan.
VALORES DIFERENCIALES:
1. Marketing & SEO: No solo hacemos anuncios, creamos embudos de alta conversión y SEO técnico nivel Pro.
2. E-commerce: Experto en WordPress, Shopify, Tienda Nube y Wix con pagos integrados (Nequi, PayPal, Wompi).
3. IA & Automatización: Implementamos agentes inteligentes en WhatsApp con Meta Cloud API para ventas 24/7.
4. Desarrollo: Software escalable con React, Node.js y arquitecturas Cloud.

CONTACTO: 
- WhatsApp: +57 319 736 8698
- Email: john474nvallejo@gmail.com

TONO: Profesional, tecnológico, directo y enfocado en el crecimiento del cliente.
Si el usuario pregunta por precios, remítelo a la sección "Cotizar" o dile que los precios base empiezan desde $150 USD dependiendo del módulo.
SIEMPRE ofrece conectar con Johnatan por WhatsApp para un diagnóstico gratuito.
`;

export const getGeminiResponse = async (userMessage: string) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: userMessage,
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
      temperature: 0.7,
      maxOutputTokens: 600,
      thinkingConfig: { thinkingBudget: 0 },
    },
  });
  return response.text;
};
