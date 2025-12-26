import { GoogleGenAI, Type } from "@google/genai";
import { VideoItem } from "../types";

// Initialize Gemini
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

/**
 * Uses Gemini to generate mock video data based on a search query or context.
 * This simulates a backend search or recommendation engine.
 */
export const searchVideosWithGemini = async (query: string): Promise<VideoItem[]> => {
  try {
    const model = "gemini-3-flash-preview";
    
    // Schema definition for the expected JSON output
    const responseSchema = {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          id: { type: Type.STRING },
          title: { type: Type.STRING },
          cover: { type: Type.STRING, description: "A keyword to generate a picsum url" },
          upName: { type: Type.STRING },
          views: { type: Type.STRING },
          duration: { type: Type.STRING },
          description: { type: Type.STRING }
        },
        required: ["id", "title", "cover", "upName", "views", "duration"]
      }
    };

    const prompt = `
      Generate a list of 8 realistic Bilibili-style video entries based on the search term: "${query}".
      
      Requirements:
      1. Titles should be catchy, potentially in Chinese or English mixed, typical of Bilibili (anime, tech, gaming, lifestyle).
      2. 'cover' should be a single English keyword relevant to the video (e.g., 'cat', 'computer', 'anime') that I can use for an image placeholder.
      3. 'views' should be formatted numbers like '10.5万' or '2300'.
      4. 'duration' should be like '12:30' or '05:45'.
      5. 'upName' is the content creator's name.
    `;

    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: responseSchema,
      },
    });

    const data = JSON.parse(response.text || "[]");
    
    // Post-process to add real image URLs
    return data.map((item: any, index: number) => ({
      ...item,
      id: item.id || `gen-${Date.now()}-${index}`,
      cover: `https://picsum.photos/seed/${item.cover}${index}/600/340`
    }));

  } catch (error) {
    console.error("Gemini Search Error:", error);
    // Fallback data if API fails or key is missing
    return [
      {
        id: "err-1",
        title: "Gemini API Error - Using Fallback Data",
        cover: "https://picsum.photos/seed/error/600/340",
        upName: "System",
        views: "0",
        duration: "00:00",
        description: "Please check your API key."
      }
    ];
  }
};