import "dotenv/config";
import * as readline from "readline";
import OpenAI from "openai";
import { initializeMatcher, findBestMatch } from "./matcher.js";
import { initializeLLM, generateResponse, addToHistory } from "./llm.js";

const WELCOME_MESSAGE = `
╔═══════════════════════════════════════════════════════════╗
║       Thoughtful AI Customer Support Agent                ║
╠═══════════════════════════════════════════════════════════╣
║  I can help you with questions about Thoughtful AI's      ║
║  automation agents: EVA, CAM, PHIL, and more.             ║
║                                                           ║
║  Type 'exit' or 'quit' to end the conversation.           ║
╚═══════════════════════════════════════════════════════════╝
`;

async function handleUserInput(input: string): Promise<string> {
  const trimmedInput = input.trim();

  if (!trimmedInput) {
    return "Please enter a question or type 'exit' to quit.";
  }

  // Try to find a match in the knowledge base
  const matchResult = await findBestMatch(trimmedInput);

  if (matchResult.found && matchResult.answer) {
    // Add to conversation history for context
    addToHistory("user", trimmedInput);
    addToHistory("assistant", matchResult.answer);
    return matchResult.answer;
  }

  // Fall back to LLM for questions not in knowledge base
  return await generateResponse(trimmedInput);
}

async function main(): Promise<void> {
  // Validate API key
  if (!process.env.OPENAI_API_KEY) {
    console.error("Error: OPENAI_API_KEY environment variable is not set.");
    console.error("Please create a .env file with your OpenAI API key.");
    process.exit(1);
  }

  // Initialize OpenAI client
  const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
  });

  try {
    // Initialize components
    await initializeMatcher(openai);
    initializeLLM(openai);
  } catch (error) {
    console.error("Failed to initialize:", error);
    process.exit(1);
  }

  // Display welcome message
  console.log(WELCOME_MESSAGE);

  // Create readline interface
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  const prompt = (): void => {
    rl.question("You: ", async (input) => {
      const lowerInput = input.toLowerCase().trim();

      if (lowerInput === "exit" || lowerInput === "quit") {
        console.log("\nThank you for using Thoughtful AI Support. Goodbye!\n");
        rl.close();
        process.exit(0);
      }

      try {
        const response = await handleUserInput(input);
        console.log(`\nAgent: ${response}\n`);
      } catch (error) {
        if (error instanceof Error) {
          console.error(`\nError: ${error.message}\n`);
        } else {
          console.error("\nAn unexpected error occurred. Please try again.\n");
        }
      }

      prompt();
    });
  };

  prompt();
}

main();
