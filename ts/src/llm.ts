import OpenAI from "openai";
import { ChatMessage } from "./types.js";

const SYSTEM_PROMPT = `You are a helpful customer support assistant for Thoughtful AI, a company that provides AI-powered automation agents for healthcare processes.

Thoughtful AI's main products include:
- EVA (Eligibility Verification Agent): Automates patient eligibility and benefits verification
- CAM (Claims Processing Agent): Streamlines claims submission and management
- PHIL (Payment Posting Agent): Automates payment posting to patient accounts

Be friendly, professional, and concise in your responses. If you don't know something specific about Thoughtful AI, be honest about it while remaining helpful.`;

let openai: OpenAI;
const conversationHistory: ChatMessage[] = [];

export function initializeLLM(client: OpenAI): void {
  openai = client;
  conversationHistory.push({
    role: "system",
    content: SYSTEM_PROMPT,
  });
}

export async function generateResponse(userMessage: string): Promise<string> {
  conversationHistory.push({
    role: "user",
    content: userMessage,
  });

  const response = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: conversationHistory,
    max_tokens: 500,
    temperature: 0.7,
  });

  const assistantMessage = response.choices[0]?.message?.content || "I'm sorry, I couldn't generate a response.";

  conversationHistory.push({
    role: "assistant",
    content: assistantMessage,
  });

  return assistantMessage;
}

export function addToHistory(role: "user" | "assistant", content: string): void {
  conversationHistory.push({ role, content });
}
