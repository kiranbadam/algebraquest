import { NextRequest, NextResponse } from "next/server";
import { chatWithCoach } from "@/lib/claude";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { problem, messages } = body as {
      problem: string;
      messages: { role: "user" | "assistant"; content: string }[];
    };

    if (!messages || !Array.isArray(messages) || messages.length === 0) {
      return NextResponse.json(
        { error: "messages array is required" },
        { status: 400 }
      );
    }

    const response = await chatWithCoach(messages, problem ?? "");
    return NextResponse.json({ response });
  } catch (error) {
    console.error("[homework/text route] Error:", error);
    return NextResponse.json(
      { response: "Sorry, Agent — HQ is experiencing technical difficulties. Try again in a moment!" },
      { status: 200 }
    );
  }
}
