import { NextRequest, NextResponse } from "next/server";
import { chatWithCoach } from "@/lib/claude";

// In-memory rate limiter: tracks call counts per user per day.
// Key: userId (or IP as fallback). Value: { count, date (YYYY-MM-DD) }.
// TODO: Replace the IP-based key with a real user ID once auth is wired in.
//       e.g. const session = await getServerSession(authOptions);
//            const userId = session?.user?.id ?? request.ip ?? "anonymous";
const rateLimitMap = new Map<string, { count: number; date: string }>();
const MAX_CALLS_PER_DAY = 20;

function getRateLimitKey(request: NextRequest): string {
  // TODO: swap this for a real auth user ID when auth is wired
  const forwarded = request.headers.get("x-forwarded-for");
  const ip = forwarded ? forwarded.split(",")[0].trim() : "anonymous";
  return ip;
}

function checkRateLimit(key: string): { allowed: boolean; remaining: number } {
  const today = new Date().toISOString().slice(0, 10); // YYYY-MM-DD
  const entry = rateLimitMap.get(key);

  if (!entry || entry.date !== today) {
    // First call today — initialise
    rateLimitMap.set(key, { count: 1, date: today });
    return { allowed: true, remaining: MAX_CALLS_PER_DAY - 1 };
  }

  if (entry.count >= MAX_CALLS_PER_DAY) {
    return { allowed: false, remaining: 0 };
  }

  entry.count += 1;
  return { allowed: true, remaining: MAX_CALLS_PER_DAY - entry.count };
}

export async function POST(request: NextRequest) {
  try {
    const key = getRateLimitKey(request);
    const { allowed, remaining } = checkRateLimit(key);

    if (!allowed) {
      return NextResponse.json(
        {
          error:
            "Daily coaching limit reached. Your mission resets tomorrow, Agent!",
        },
        {
          status: 429,
          headers: { "X-RateLimit-Remaining": "0" },
        }
      );
    }

    const body = await request.json();
    const { messages, problemContext } = body as {
      messages: { role: "user" | "assistant"; content: string }[];
      problemContext?: string;
    };

    if (!messages || !Array.isArray(messages) || messages.length === 0) {
      return NextResponse.json(
        { error: "messages array is required" },
        { status: 400 }
      );
    }

    const response = await chatWithCoach(messages, problemContext ?? "");

    return NextResponse.json(
      { response },
      { headers: { "X-RateLimit-Remaining": String(remaining) } }
    );
  } catch (error) {
    console.error("[coach route] Error:", error);

    // Graceful fallback so the UI never gets a raw server error
    const fallback =
      "Sorry, Agent — HQ is experiencing technical difficulties. Try again in a moment!";
    return NextResponse.json({ response: fallback }, { status: 200 });
  }
}
