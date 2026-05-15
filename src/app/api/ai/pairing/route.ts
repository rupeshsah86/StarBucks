import { NextResponse } from "next/server";
import { geminiClient, isAIAvailable } from "@/lib/gemini";

export async function POST(request: Request) {
  try {
    const { productName, flavorNotes, temperature } = await request.json();

    if (!isAIAvailable() || !geminiClient) {
      // Mock fallback
      return NextResponse.json({
        pairing: temperature === "hot" 
          ? "Pairs perfectly with a warm Butter Croissant to complement the sweet notes."
          : "Try it with a classic Chocolate Chip Cookie for an afternoon treat."
      });
    }

    const prompt = `The customer is viewing: ${productName} (Notes: ${flavorNotes.join(", ")}, Temp: ${temperature}).
Suggest 1 food item from a typical coffee shop menu that pairs well with this drink. 
Write a 1-sentence pairing reason using sensory language (texture, flavour contrast, temperature).
Sound like a friendly barista, not a sommelier. Do not use quotes.`;

    const response = await geminiClient.models.generateContent({
      model: "gemini-2.5-pro",
      contents: prompt,
      config: {
        temperature: 0.6,
      }
    });

    return NextResponse.json({ pairing: response.text?.trim() });
  } catch (error) {
    console.error("Pairing API Error:", error);
    return NextResponse.json({ pairing: "Pairs perfectly with a classic Butter Croissant." });
  }
}
