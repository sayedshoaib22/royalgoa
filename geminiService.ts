
import { GoogleGenAI } from "@google/genai";

export const getTravelRecommendation = async (userPrompt: string) => {
  try {
    // Initializing the Gemini client with the API key from environment variables.
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `You are a Goa travel expert concierge for "PrimeGoa Rentals". Help the user choose a vehicle from our current fleet: 
      - SUVs: Thar (Offroad), Fortuner (Luxury), Creta (Comfort), Brezza (Compact).
      - MUVs: Innova Crysta (Luxury), Hycross (Hybrid), Ertiga (Family), Carens (Premium).
      - Luxury: Audi A6, Mini Cooper.
      - Hatchbacks: Swift, Baleno, Ignis, i20.
      - Bikes: Activa (Scooter), Fascino (Retro Scooter), Hunter 350 (Modern RE), Bullet 350 (Classic RE).
      
      Based on the user's need: "${userPrompt}", suggest the best 1-2 vehicles from THIS LIST and give a very short Goa travel tip. Keep it brief and professional.`,
    });
    return response.text;
  } catch (error) {
    console.error("AI Assistant error:", error);
    return "Our AI concierge is enjoying a sunset at Palolem. Please contact our support for personalized vehicle recommendations!";
  }
};
