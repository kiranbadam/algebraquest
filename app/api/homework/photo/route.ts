import { NextRequest, NextResponse } from "next/server";
import { parsePhotoHomework } from "@/lib/claude";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { imageBase64 } = body as { imageBase64: string };

    if (!imageBase64 || typeof imageBase64 !== "string") {
      return NextResponse.json(
        { error: "imageBase64 is required" },
        { status: 400 }
      );
    }

    const problem = await parsePhotoHomework(imageBase64);
    return NextResponse.json({ problem });
  } catch (error) {
    console.error("[homework/photo route] Error:", error);
    return NextResponse.json(
      { error: "Couldn't read the problem, try typing it instead" },
      { status: 500 }
    );
  }
}
