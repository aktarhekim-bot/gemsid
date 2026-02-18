
import { GoogleGenAI, Type } from "@google/genai";
import { GemstoneInfo } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

const gemstoneSchema = {
  type: Type.OBJECT,
  properties: {
    name: { type: Type.STRING, description: "Taşın Türkçe adı" },
    scientificName: { type: Type.STRING, description: "Bilimsel adı" },
    chemicalFormula: { type: Type.STRING, description: "Kimyasal formülü" },
    hardness: { type: Type.STRING, description: "Mohs sertlik derecesi" },
    colorRange: { type: Type.STRING, description: "Renk yelpazesi" },
    origins: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Bulunduğu ana bölgeler" },
    properties: { type: Type.STRING, description: "Metafiziksel ve iyileştirici özellikleri" },
    history: { type: Type.STRING, description: "Kısa tarihçesi veya kültürel önemi" },
    isGemstone: { type: Type.BOOLEAN, description: "Resimdeki bir değerli taş mı?" },
    rarity: { type: Type.STRING, enum: ['Yaygın', 'Nadiren', 'Nadir', 'Efsanevi'], description: "Nadirlik seviyesi" }
  },
  required: ["name", "isGemstone"],
};

export const identifyGemstone = async (base64Image: string): Promise<GemstoneInfo | null> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: 'image/jpeg',
              data: base64Image.split(',')[1],
            },
          },
          {
            text: "Bu resimdeki değerli taşı tanımla. Eğer bir taş değilse isGemstone false döndür. Tüm yanıtları Türkçe olarak hazırla.",
          },
        ],
      },
      config: {
        responseMimeType: "application/json",
        responseSchema: gemstoneSchema,
      },
    });

    const result = JSON.parse(response.text || '{}');
    if (!result.isGemstone) return null;
    return result as GemstoneInfo;
  } catch (error) {
    console.error("Gemstone identification failed:", error);
    throw error;
  }
};
