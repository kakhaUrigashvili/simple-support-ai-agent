from openai import OpenAI
from models import ChatMessage

SYSTEM_PROMPT = """You are a helpful customer support assistant for Thoughtful AI, a company that provides AI-powered automation agents for healthcare processes.

Thoughtful AI's main products include:
- EVA (Eligibility Verification Agent): Automates patient eligibility and benefits verification
- CAM (Claims Processing Agent): Streamlines claims submission and management
- PHIL (Payment Posting Agent): Automates payment posting to patient accounts

Be friendly, professional, and concise in your responses. If you don't know something specific about Thoughtful AI, be honest about it while remaining helpful."""

_openai: OpenAI | None = None
_conversation_history: list[ChatMessage] = []


def initialize_llm(client: OpenAI) -> None:
    global _openai, _conversation_history
    _openai = client
    _conversation_history = [ChatMessage(role="system", content=SYSTEM_PROMPT)]


def generate_response(user_message: str) -> str:
    if _openai is None:
        raise RuntimeError("LLM not initialized. Call initialize_llm first.")

    _conversation_history.append(ChatMessage(role="user", content=user_message))

    messages = [{"role": msg.role, "content": msg.content} for msg in _conversation_history]

    response = _openai.chat.completions.create(
        model="gpt-4o-mini",
        messages=messages,
        max_tokens=500,
        temperature=0.7,
    )

    assistant_message = response.choices[0].message.content or "I'm sorry, I couldn't generate a response."

    _conversation_history.append(ChatMessage(role="assistant", content=assistant_message))

    return assistant_message


def add_to_history(role: str, content: str) -> None:
    if role not in ("user", "assistant"):
        raise ValueError("Role must be 'user' or 'assistant'")
    _conversation_history.append(ChatMessage(role=role, content=content))
