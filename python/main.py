import os
import sys
from dotenv import load_dotenv
from openai import OpenAI
from matcher import initialize_matcher, find_best_match
from llm import initialize_llm, generate_response, add_to_history

WELCOME_MESSAGE = """
╔═══════════════════════════════════════════════════════════╗
║       Thoughtful AI Customer Support Agent                ║
╠═══════════════════════════════════════════════════════════╣
║  I can help you with questions about Thoughtful AI's      ║
║  automation agents: EVA, CAM, PHIL, and more.             ║
║                                                           ║
║  Type 'exit' or 'quit' to end the conversation.           ║
╚═══════════════════════════════════════════════════════════╝
"""


def handle_user_input(user_input: str) -> str:
    trimmed_input = user_input.strip()

    if not trimmed_input:
        return "Please enter a question or type 'exit' to quit."

    # Try to find a match in the knowledge base
    match_result = find_best_match(trimmed_input)

    if match_result.found and match_result.answer:
        # Add to conversation history for context
        add_to_history("user", trimmed_input)
        add_to_history("assistant", match_result.answer)
        return match_result.answer

    # Fall back to LLM for questions not in knowledge base
    return generate_response(trimmed_input)


def main() -> None:
    load_dotenv()

    # Validate API key
    api_key = os.getenv("OPENAI_API_KEY")
    if not api_key:
        print("Error: OPENAI_API_KEY environment variable is not set.")
        print("Please create a .env file with your OpenAI API key.")
        sys.exit(1)

    # Initialize OpenAI client
    openai = OpenAI(api_key=api_key)

    try:
        # Initialize components
        initialize_matcher(openai)
        initialize_llm(openai)
    except Exception as error:
        print(f"Failed to initialize: {error}")
        sys.exit(1)

    # Display welcome message
    print(WELCOME_MESSAGE)

    # Main loop
    while True:
        try:
            user_input = input("You: ")
            lower_input = user_input.lower().strip()

            if lower_input in ("exit", "quit"):
                print("\nThank you for using Thoughtful AI Support. Goodbye!\n")
                break

            response = handle_user_input(user_input)
            print(f"\nAgent: {response}\n")

        except KeyboardInterrupt:
            print("\n\nThank you for using Thoughtful AI Support. Goodbye!\n")
            break
        except Exception as error:
            print(f"\nError: {error}\n")


if __name__ == "__main__":
    main()
