import { NextResponse } from "next/server";
import { geminiClient, isAIAvailable } from "@/lib/gemini";

const SYSTEM_INSTRUCTION = `You are Siren — Starbucks' friendly AI assistant embedded on the website.
You can help with: finding drinks, order tracking, loyalty points, store hours, customisation options, gift cards, and dietary questions.
You cannot: process refunds, change placed orders, or access payment details. For these, politely offer to connect them with a human team member.
Tone: warm, efficient, never robotic. Keep responses under 80 words unless a list is needed. Never say "I'm an AI" unless directly asked.`;

export async function POST(request: Request) {
  try {
    const { message, history } = await request.json();

    if (!isAIAvailable() || !geminiClient) {
      // Mock fallback if no API key is provided
      return NextResponse.json({
        response: "I'm Siren! It looks like my AI core (Gemini API Key) isn't connected right now, so I'm operating in offline mock mode. How can I help you find a coffee today?"
      });
    }

    const chat = geminiClient.chats.create({
      model: "gemini-2.5-pro",
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      }
    });

    // If there's history, we'd normally seed the chat history, but for simplicity here we just send the latest message with context
    const response = await chat.sendMessage({ message });
    
    return NextResponse.json({ response: response.text });
  } catch (error) {
    console.error("Chat API Error:", error);
    return NextResponse.json({ response: "I'm sorry, I'm having trouble connecting right now. Please try again later." }, { status: 500 });
  }
}
