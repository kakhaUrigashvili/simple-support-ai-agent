export interface QAPair {
  question: string;
  answer: string;
  embedding?: number[];
}

export interface MatchResult {
  found: boolean;
  answer?: string;
  confidence?: number;
  matchedQuestion?: string;
}

export interface ChatMessage {
  role: "user" | "assistant" | "system";
  content: string;
}
