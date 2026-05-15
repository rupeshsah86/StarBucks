import { NextResponse } from "next/server";
import { geminiClient, isAIAvailable } from "@/lib/gemini";
import { products } from "@/lib/data";

const SYSTEM_INSTRUCTION = `You are a Starbucks barista assistant helping customers find the perfect drink.
Given a natural-language description of what the customer wants, and the following menu catalog, return a JSON array of up to 4 matching products.
Each result must include: { "id": "prod_xxx", "matchReason": "1 sentence friendly tone", "confidence": 0.9 }
Prioritise seasonal items. Respond in pure JSON format only, without markdown blocks.`;

export async function POST(request: Request) {
  try {
    const { query } = await request.json();

    if (!isAIAvailable() || !geminiClient) {
      // Mock fallback
      return NextResponse.json({
        results: [
          {
            id: "prod_004", // Pumpkin Spice
            matchReason: "Since you want something warm and seasonal, this is our classic go-to!",
            confidence: 0.95
          },
          {
            id: "prod_001", // Caramel Macchiato
            matchReason: "A sweet, warm classic that never disappoints.",
            confidence: 0.85
          }
        ]
      });
    }

    const prompt = `Customer request: "${query}"\n\nMenu Catalog: ${JSON.stringify(products.map(p => ({id: p.id, name: p.name, desc: p.description, flavor: p.flavor_notes})))}`;

    const response = await geminiClient.models.generateContent({
      model: "gemini-2.5-pro",
      contents: prompt,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.2,
        responseMimeType: "application/json",
      }
    });

    const results = JSON.parse(response.text || "[]");
    return NextResponse.json({ results });
  } catch (error) {
    console.error("Search API Error:", error);
    return NextResponse.json({ results: [] }, { status: 500 });
  }
}
