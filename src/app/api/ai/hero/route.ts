import { NextResponse } from "next/server";
import { geminiClient, isAIAvailable } from "@/lib/gemini";

export async function POST(request: Request) {
  try {
    const { userName, loyaltyTier, timeOfDay, season } = await request.json();

    if (!isAIAvailable() || !geminiClient) {
      // Mock fallback
      return NextResponse.json({
        headline: `Good ${timeOfDay}, ${userName}.`,
        subline: `As a ${loyaltyTier} member, your next reward is waiting. Try our seasonal favorites!`
      });
    }

    const prompt = `User context: { name: "${userName}", loyaltyTier: "${loyaltyTier}", timeOfDay: "${timeOfDay}", season: "${season}" }
Generate a homepage hero for this user.
Respond in pure JSON only: { "headline": "max 7 words, warm", "subline": "max 15 words, highlight season or loyalty" }`;

    const response = await geminiClient.models.generateContent({
      model: "gemini-2.5-pro",
      contents: prompt,
      config: {
        temperature: 0.7,
        responseMimeType: "application/json",
      }
    });

    const results = JSON.parse(response.text || "{}");
    return NextResponse.json(results);
  } catch (error) {
    console.error("Hero API Error:", error);
    return NextResponse.json({ 
      headline: `Welcome back, ${userName || "friend"}.`,
      subline: "Ready for your favorite drink?"
    });
  }
}
