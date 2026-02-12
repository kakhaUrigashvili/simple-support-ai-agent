import OpenAI from "openai";
import { QAPair, MatchResult } from "./types.js";
import { knowledgeBase } from "./knowledgeBase.js";

const SIMILARITY_THRESHOLD = 0.75;
const EMBEDDING_MODEL = "text-embedding-3-small";

let openai: OpenAI;
let embeddedKnowledgeBase: QAPair[] = [];

function cosineSimilarity(a: number[], b: number[]): number {
  let dotProduct = 0;
  let normA = 0;
  let normB = 0;

  for (let i = 0; i < a.length; i++) {
    dotProduct += a[i] * b[i];
    normA += a[i] * a[i];
    normB += b[i] * b[i];
  }

  return dotProduct / (Math.sqrt(normA) * Math.sqrt(normB));
}

async function getEmbedding(text: string): Promise<number[]> {
  const response = await openai.embeddings.create({
    model: EMBEDDING_MODEL,
    input: text,
  });
  return response.data[0].embedding;
}

export async function initializeMatcher(client: OpenAI): Promise<void> {
  openai = client;
  console.log("Initializing knowledge base embeddings...");

  embeddedKnowledgeBase = await Promise.all(
    knowledgeBase.map(async (qa) => ({
      ...qa,
      embedding: await getEmbedding(qa.question),
    }))
  );

  console.log(`Loaded ${embeddedKnowledgeBase.length} Q&A pairs.\n`);
}

export async function findBestMatch(query: string): Promise<MatchResult> {
  const queryEmbedding = await getEmbedding(query);

  let bestMatch: QAPair | null = null;
  let bestSimilarity = -1;

  for (const qa of embeddedKnowledgeBase) {
    if (!qa.embedding) continue;

    const similarity = cosineSimilarity(queryEmbedding, qa.embedding);
    if (similarity > bestSimilarity) {
      bestSimilarity = similarity;
      bestMatch = qa;
    }
  }

  if (bestMatch && bestSimilarity >= SIMILARITY_THRESHOLD) {
    return {
      found: true,
      answer: bestMatch.answer,
      confidence: bestSimilarity,
      matchedQuestion: bestMatch.question,
    };
  }

  return { found: false };
}
