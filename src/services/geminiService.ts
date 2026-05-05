import { GoogleGenAI, Type } from "@google/genai";
import { Listing } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function predictHousePrice(details: Partial<Listing>) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `You are a real estate expert. Predict the price of the following house and provide a detailed report.
      Details:
      Title: ${details.title}
      Carpet Area: ${details.carpetArea} sqft
      Bedrooms: ${details.bedrooms}
      Built Year: ${details.builtYear}
      Amenities: ${details.amenities?.join(", ")}
      Surroundings: ${details.surroundings?.join(", ")}
      Transport: ${details.transport?.join(", ")}
      City/Locality: ${details.city}

      Provide the response in JSON format.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          required: ["predictedPrice", "confidence", "factors", "report"],
          properties: {
            predictedPrice: { type: Type.NUMBER, description: "Predicted value of the house" },
            confidence: { type: Type.NUMBER, description: "Confidence score 0-1" },
            factors: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Factors affecting price" },
            report: { type: Type.STRING, description: "Detailed AI analysis of the property" }
          }
        }
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");
    return JSON.parse(text);
  } catch (error) {
    console.error("AI Prediction Error:", error);
    return null;
  }
}

export async function getNeighborhoodInsights(location: string) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Provide neighborhood insights and typical price trends for ${location}. Mention facilities like transport, temples, markets, and gardens. Return as a markdown string.`,
    });
    return response.text;
  } catch (error) {
    console.error("AI Insights Error:", error);
    return "Neighborhood insights currently unavailable.";
  }
}
