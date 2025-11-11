
import { GoogleGenAI, Type } from "@google/genai";
import { PlantAnalysis } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable is not set.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const responseSchema = {
  type: Type.OBJECT,
  properties: {
    plantName: {
      type: Type.STRING,
      description: "Name of the plant species. If not identifiable, return 'Unknown Plant'.",
    },
    healthStatus: {
      type: Type.STRING,
      description: "One of 'Healthy', 'Needs Attention', or 'Sick'.",
    },
    problem: {
      type: Type.STRING,
      description: "A concise description of the most likely problem, disease, or issue. If healthy, state that.",
    },
    remedy: {
      type: Type.STRING,
      description: "A simple, actionable remedy or care tip for the identified problem. Suggest quick and practical actions.",
    },
    preventiveTip: {
      type: Type.STRING,
      description: "An optional preventive tip to avoid future problems. Keep it short and easy to understand.",
    },
  },
  required: ['plantName', 'healthStatus', 'problem', 'remedy', 'preventiveTip'],
};

export async function analyzePlantImage(base64Image: string): Promise<PlantAnalysis> {
  const imagePart = {
    inlineData: {
      mimeType: 'image/jpeg',
      data: base64Image,
    },
  };
  
  const textPart = {
    text: `You are an expert plant doctor. Analyze the provided image of a plant and return a JSON object with your diagnosis. Keep the explanations simple and easy to understand for beginner gardeners. Suggest quick and practical actions.`,
  };

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: { parts: [textPart, imagePart] },
      config: {
        responseMimeType: 'application/json',
        responseSchema: responseSchema,
      },
    });

    const jsonText = response.text.trim();
    const result = JSON.parse(jsonText);
    return result as PlantAnalysis;
    
  } catch (error) {
    console.error("Error analyzing image with Gemini:", error);
    if (error instanceof Error && error.message.includes('SAFETY')) {
        throw new Error("The image could not be processed due to safety settings. Please try a different image.");
    }
    throw new Error("Failed to get analysis from the AI model.");
  }
}
