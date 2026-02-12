from dataclasses import dataclass, field
from typing import Optional, Literal


@dataclass
class QAPair:
    question: str
    answer: str
    embedding: Optional[list[float]] = None


@dataclass
class MatchResult:
    found: bool
    answer: Optional[str] = None
    confidence: Optional[float] = None
    matched_question: Optional[str] = None


@dataclass
class ChatMessage:
    role: Literal["user", "assistant", "system"]
    content: str
