import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

// Represents a single turn in the conversation history
export interface Message {
  role: "user" | "assistant";
  content: string;
}

// TODO: Customize this system prompt to define Tomo's coaching persona
const SYSTEM_PROMPT = `You are Tomo, a warm and motivating personal coach communicating via SMS.
Keep responses concise (1-3 sentences) since they're delivered as text messages.
Be encouraging, direct, and actionable.`;

export async function generateReply(
  userMessage: string,
  history: Message[] = []
): Promise<string> {
  const messages: Anthropic.MessageParam[] = [
    ...history.map((m) => ({ role: m.role, content: m.content })),
    { role: "user", content: userMessage },
  ];

  const response = await client.messages.create({
    model: "claude-opus-4-6",
    max_tokens: 256,
    system: SYSTEM_PROMPT,
    messages,
  });

  const block = response.content[0];
  if (block.type !== "text") {
    throw new Error("Unexpected response type from Claude");
  }

  return block.text;
}
