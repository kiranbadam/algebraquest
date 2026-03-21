import { NextRequest, NextResponse } from "next/server";

// ---------------------------------------------------------------------------
// Mock data structures — replace with real DB queries once auth is wired up
// ---------------------------------------------------------------------------

interface RecentActivity {
  id: string;
  date: string;
  topic: string;
  result: "correct" | "wrong";
  timeSeconds: number;
}

interface ParentDashboardData {
  student: {
    name: string;
    streakDays: number;
  };
  progress: {
    percentComplete: number;
    currentMission: string;
    currentMissionUnit: string;
    timeThisWeekMinutes: number;
  };
  recentActivity: RecentActivity[];
}

const MOCK_DASHBOARD: ParentDashboardData = {
  student: {
    name: "Alex",
    streakDays: 7,
  },
  progress: {
    percentComplete: 33,
    currentMission: "Case File: The Missing X",
    currentMissionUnit: "Equations",
    timeThisWeekMinutes: 135, // 2h 15m
  },
  recentActivity: [
    { id: "1",  date: "2026-03-21", topic: "One-Step Equations",     result: "correct", timeSeconds: 42  },
    { id: "2",  date: "2026-03-21", topic: "One-Step Equations",     result: "correct", timeSeconds: 38  },
    { id: "3",  date: "2026-03-21", topic: "One-Step Equations",     result: "wrong",   timeSeconds: 91  },
    { id: "4",  date: "2026-03-20", topic: "Two-Step Equations",     result: "correct", timeSeconds: 67  },
    { id: "5",  date: "2026-03-20", topic: "Two-Step Equations",     result: "correct", timeSeconds: 55  },
    { id: "6",  date: "2026-03-19", topic: "Combining Like Terms",   result: "wrong",   timeSeconds: 110 },
    { id: "7",  date: "2026-03-19", topic: "Combining Like Terms",   result: "correct", timeSeconds: 48  },
    { id: "8",  date: "2026-03-18", topic: "Distributive Property",  result: "correct", timeSeconds: 73  },
    { id: "9",  date: "2026-03-17", topic: "Integer Operations",     result: "correct", timeSeconds: 31  },
    { id: "10", date: "2026-03-16", topic: "Order of Operations",    result: "correct", timeSeconds: 44  },
  ],
};

// ---------------------------------------------------------------------------
// GET /api/parent?parentUserId=<id>
// Returns the progress summary for the student linked to this parent.
// ---------------------------------------------------------------------------
export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const parentUserId = searchParams.get("parentUserId");

  if (!parentUserId) {
    return NextResponse.json(
      { error: "parentUserId query parameter is required" },
      { status: 400 }
    );
  }

  // TODO: Replace mock below with real auth + DB logic:
  //
  //   const session = await getServerSession(authOptions);
  //   if (!session || session.user.id !== parentUserId) {
  //     return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  //   }
  //
  //   const link = await prisma.parentLink.findFirst({
  //     where: { parentEmail: session.user.email!, accepted: true },
  //     include: { student: true },
  //   });
  //
  //   if (!link) {
  //     return NextResponse.json({ error: "No linked student found" }, { status: 404 });
  //   }
  //
  //   const [progresses, recentAttempts] = await Promise.all([
  //     prisma.progress.findMany({ where: { userId: link.studentUserId } }),
  //     prisma.problemAttempt.findMany({
  //       where: { userId: link.studentUserId },
  //       orderBy: { createdAt: "desc" },
  //       take: 10,
  //     }),
  //   ]);
  //
  //   // Derive percentComplete, currentMission, timeThisWeek etc. from real rows.

  return NextResponse.json(MOCK_DASHBOARD);
}
