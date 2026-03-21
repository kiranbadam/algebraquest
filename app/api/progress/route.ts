import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// GET /api/progress?userId=<id>
// Returns all Progress records for the given user.
// TODO: Replace userId query param with session-based auth once NextAuth is wired
//       into API routes (e.g. const session = await getServerSession(authOptions);
//       const userId = session?.user?.id; if (!userId) return 401).
export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const userId = searchParams.get("userId");

  if (!userId) {
    return NextResponse.json(
      { error: "userId query parameter is required" },
      { status: 400 }
    );
  }

  const records = await prisma.progress.findMany({
    where: { userId },
  });

  return NextResponse.json(records);
}

// POST /api/progress
// Upserts a Progress record for the authenticated user on a specific topic.
// Body: { userId, unitId, topicId, currentLevel, problemsAttempted,
//         problemsCorrect, bestStreak, avgTimeSeconds, status }
// TODO: Replace userId from body with session-based auth (see GET comment above).
export async function POST(req: NextRequest) {
  const body = await req.json();

  const {
    userId,
    unitId,
    topicId,
    currentLevel,
    problemsAttempted,
    problemsCorrect,
    bestStreak,
    avgTimeSeconds,
    status,
  } = body;

  if (!userId || !topicId || unitId === undefined) {
    return NextResponse.json(
      { error: "userId, unitId, and topicId are required" },
      { status: 400 }
    );
  }

  const progress = await prisma.progress.upsert({
    where: {
      // @@unique([userId, topicId])
      userId_topicId: { userId, topicId },
    },
    update: {
      unitId,
      currentLevel,
      problemsAttempted,
      problemsCorrect,
      bestStreak,
      avgTimeSeconds,
      status,
    },
    create: {
      userId,
      unitId,
      topicId,
      currentLevel: currentLevel ?? 1,
      problemsAttempted: problemsAttempted ?? 0,
      problemsCorrect: problemsCorrect ?? 0,
      bestStreak: bestStreak ?? 0,
      avgTimeSeconds: avgTimeSeconds ?? 0,
      status: status ?? "locked",
    },
  });

  return NextResponse.json(progress);
}
