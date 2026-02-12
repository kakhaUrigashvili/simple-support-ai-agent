import math
from openai import OpenAI
from models import QAPair, MatchResult
from knowledge_base import knowledge_base

SIMILARITY_THRESHOLD = 0.75
EMBEDDING_MODEL = "text-embedding-3-small"

_openai: OpenAI | None = None
_embedded_knowledge_base: list[QAPair] = []


def cosine_similarity(a: list[float], b: list[float]) -> float:
    dot_product = sum(x * y for x, y in zip(a, b))
    norm_a = math.sqrt(sum(x * x for x in a))
    norm_b = math.sqrt(sum(x * x for x in b))
    return dot_product / (norm_a * norm_b)


def get_embedding(text: str) -> list[float]:
    if _openai is None:
        raise RuntimeError("Matcher not initialized. Call initialize_matcher first.")
    response = _openai.embeddings.create(model=EMBEDDING_MODEL, input=text)
    return response.data[0].embedding


def initialize_matcher(client: OpenAI) -> None:
    global _openai, _embedded_knowledge_base
    _openai = client
    print("Initializing knowledge base embeddings...")

    _embedded_knowledge_base = []
    for qa in knowledge_base:
        embedded_qa = QAPair(
            question=qa.question,
            answer=qa.answer,
            embedding=get_embedding(qa.question),
        )
        _embedded_knowledge_base.append(embedded_qa)

    print(f"Loaded {len(_embedded_knowledge_base)} Q&A pairs.\n")


def find_best_match(query: str) -> MatchResult:
    query_embedding = get_embedding(query)

    best_match: QAPair | None = None
    best_similarity = -1.0

    for qa in _embedded_knowledge_base:
        if qa.embedding is None:
            continue

        similarity = cosine_similarity(query_embedding, qa.embedding)
        if similarity > best_similarity:
            best_similarity = similarity
            best_match = qa

    if best_match and best_similarity >= SIMILARITY_THRESHOLD:
        return MatchResult(
            found=True,
            answer=best_match.answer,
            confidence=best_similarity,
            matched_question=best_match.question,
        )

    return MatchResult(found=False)
