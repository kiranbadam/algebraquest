import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { calculateXP } from "@/lib/xp";

// POST /api/attempts
// Logs a problem attempt, awards XP if correct, and updates the user's streak.
// Body: { userId, unitId, topicId, level, problemJson, studentAnswer,
//         correctAnswer, isCorrect, hintsUsed, stepsViewed, coachUsed,
//         timeSpentSeconds }
// TODO: Replace userId from body with session-based auth once NextAuth is wired
//       into API routes (e.g. const session = await getServerSession(authOptions);
//       const userId = session?.user?.id; if (!userId) return 401).
export async function POST(req: NextRequest) {
  const body = await req.json();

  const {
    userId,
    unitId,
    topicId,
    level,
    problemJson,
    studentAnswer,
    correctAnswer,
    isCorrect,
    hintsUsed,
    stepsViewed,
    coachUsed,
    timeSpentSeconds,
  } = body;

  if (!userId || !topicId || unitId === undefined || level === undefined) {
    return NextResponse.json(
      { error: "userId, unitId, topicId, and level are required" },
      { status: 400 }
    );
  }

  // 1. Create the ProblemAttempt record.
  const attempt = await prisma.problemAttempt.create({
    data: {
      userId,
      unitId,
      topicId,
      level,
      problemJson,
      studentAnswer: studentAnswer ?? null,
      correctAnswer,
      isCorrect,
      hintsUsed: hintsUsed ?? 0,
      stepsViewed: stepsViewed ?? false,
      coachUsed: coachUsed ?? false,
      timeSpentSeconds: timeSpentSeconds ?? 0,
    },
  });

  // 2. Calculate XP earned for this attempt.
  const xpEarned = calculateXP({
    correct: isCorrect,
    timeSeconds: timeSpentSeconds ?? 0,
    hintsUsed: hintsUsed ?? 0,
  });

  // 3. Fetch the current user to read XP and streak fields.
  const user = await prisma.user.findUniqueOrThrow({
    where: { id: userId },
    select: {
      xp: true,
      streakCount: true,
      streakLastDate: true,
    },
  });

  // 4. Compute the new XP total.
  const newTotalXP = user.xp + xpEarned;

  // 5. Compute streak update.
  //    - Normalise both dates to UTC midnight for day-level comparison.
  //    - Count how many problems the user solved correctly today (including
  //      this attempt) so we can gate the streak increment at 5.
  const todayUTC = new Date();
  todayUTC.setUTCHours(0, 0, 0, 0);

  const lastDate = user.streakLastDate ? new Date(user.streakLastDate) : null;
  if (lastDate) lastDate.setUTCHours(0, 0, 0, 0);

  const isNewDay = !lastDate || lastDate.getTime() !== todayUTC.getTime();

  // Count correct attempts made today (including the one just created).
  const correctTodayCount = await prisma.problemAttempt.count({
    where: {
      userId,
      isCorrect: true,
      createdAt: { gte: todayUTC },
    },
  });

  let newStreakCount = user.streakCount;
  let newStreakLastDate = user.streakLastDate;

  if (isNewDay && correctTodayCount >= 5) {
    // Check whether yesterday's date matches lastDate (no missed day).
    const yesterdayUTC = new Date(todayUTC);
    yesterdayUTC.setUTCDate(yesterdayUTC.getUTCDate() - 1);

    const continuedStreak =
      lastDate && lastDate.getTime() === yesterdayUTC.getTime();

    newStreakCount = continuedStreak ? user.streakCount + 1 : 1;
    newStreakLastDate = todayUTC;
  }

  // 6. Persist XP and streak back to the user row.
  const updatedUser = await prisma.user.update({
    where: { id: userId },
    data: {
      xp: newTotalXP,
      streakCount: newStreakCount,
      streakLastDate: newStreakLastDate,
      lastActiveAt: new Date(),
    },
    select: { xp: true, streakCount: true, streakLastDate: true },
  });

  return NextResponse.json({
    attempt,
    xpEarned,
    newTotalXP: updatedUser.xp,
    streakCount: updatedUser.streakCount,
  });
}
