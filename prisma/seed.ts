import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const badges = [
  { id: "first-mission", name: "First Mission Complete", description: "Finish any mission", icon: "🎖️", criteriaJson: { type: "mission_complete", count: 1 } },
  { id: "streak-7", name: "7-Day Streak", description: "Practice 7 days in a row", icon: "🔥", criteriaJson: { type: "streak", days: 7 } },
  { id: "speed-demon", name: "Speed Demon", description: "Solve 10 problems in under 30 seconds each", icon: "⚡", criteriaJson: { type: "speed", count: 10, maxSeconds: 30 } },
  { id: "perfect-score", name: "Perfect Score", description: "Complete a topic level with 100% accuracy", icon: "💯", criteriaJson: { type: "perfect", count: 1 } },
  { id: "night-owl", name: "Night Owl", description: "Practice after 8 PM", icon: "🦉", criteriaJson: { type: "time_of_day", after: 20 } },
  { id: "help-squad", name: "Help Squad", description: "Use AI coach 10 times", icon: "🤖", criteriaJson: { type: "coach_uses", count: 10 } },
  { id: "photo-analyst", name: "Photo Analyst", description: "Use homework photo helper 5 times", icon: "📸", criteriaJson: { type: "photo_uses", count: 5 } },
  { id: "test-ready", name: "Test Ready", description: "Complete 3 test prep quizzes", icon: "📋", criteriaJson: { type: "quiz_complete", count: 3 } },
  { id: "algebraquest-complete", name: "AlgebraQuest Complete", description: "Complete all 9 missions", icon: "🏆", criteriaJson: { type: "all_missions" } },
];

async function main() {
  console.log("Seeding badges...");
  for (const badge of badges) {
    await prisma.badge.upsert({
      where: { id: badge.id },
      update: badge,
      create: badge,
    });
  }
  console.log(`Seeded ${badges.length} badges.`);
}

main()
  .then(() => prisma.$disconnect())
  .catch((e) => {
    console.error(e);
    prisma.$disconnect();
    process.exit(1);
  });
