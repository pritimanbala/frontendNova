"use server";

import { GoogleGenAI } from "@google/genai";

if(!process.env.GEMINI_API_KEY){
  console.log("GEMINI_API_KEY is not configured")
}

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY
});

export async function generateSummary(
  title: string | null,
  description: string | null,
  content: string | null,
) {
  try {
    console.log("the gemini key is working")
    const prompt = `
      Write a concise, exactly 3-sentence summary of the following news article.
      
      Title: ${title || "N/A"}
      Description: ${description || "N/A"}
      Content: ${content || "N/A"}
    `;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
    });

    return { success: true, summary: response.text };
  } catch (err) {
    console.error("Gemini API Error:", err);
    return { success: false, error: "Failed to generate AI summary." };
  }
}
