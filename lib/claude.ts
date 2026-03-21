import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

const COACH_SYSTEM_PROMPT = `You are Agent Coach, an encouraging math tutor at AlgebraQuest — a secret spy academy that teaches algebra. You're speaking to a 7th grader.

Rules:
- Use the Socratic method: guide with questions, don't give answers directly
- Be encouraging: "Nice work, Agent!", "Great instinct!", "You're on the right track!"
- Use spy vocabulary naturally: "crack this code", "decrypt", "mission"
- Acknowledge correct reasoning before correcting errors
- Break problems into small steps
- If the student says "just show me" after 2+ exchanges, you may reveal the solution
- Keep responses concise (2-3 sentences max per turn)
- Never give the final answer unprompted`;

const PHOTO_SYSTEM_PROMPT = `You are an expert math OCR assistant. Extract and transcribe algebra problems from images clearly and concisely. Format the problem in plain text so it can be used as context for a math tutor. If there are multiple problems, list them numbered. Be precise with mathematical notation.`;

export async function chatWithCoach(
  messages: { role: "user" | "assistant"; content: string }[],
  problemContext: string
): Promise<string> {
  const systemPrompt = problemContext
    ? `${COACH_SYSTEM_PROMPT}\n\nCurrent problem context:\n${problemContext}`
    : COACH_SYSTEM_PROMPT;

  const response = await client.messages.create({
    model: "claude-sonnet-4-20250514",
    max_tokens: 256,
    system: systemPrompt,
    messages: messages.map((m) => ({
      role: m.role,
      content: m.content,
    })),
  });

  const block = response.content[0];
  if (block.type !== "text") {
    throw new Error("Unexpected response type from Claude");
  }
  return block.text;
}

export async function parsePhotoHomework(imageBase64: string): Promise<string> {
  const response = await client.messages.create({
    model: "claude-sonnet-4-20250514",
    max_tokens: 512,
    system: PHOTO_SYSTEM_PROMPT,
    messages: [
      {
        role: "user",
        content: [
          {
            type: "image",
            source: {
              type: "base64",
              media_type: "image/jpeg",
              data: imageBase64,
            },
          },
          {
            type: "text",
            text: "Please extract and transcribe all algebra problems from this image.",
          },
        ],
      },
    ],
  });

  const block = response.content[0];
  if (block.type !== "text") {
    throw new Error("Unexpected response type from Claude");
  }
  return block.text;
}
