# Thoughtful AI Customer Support Agent - Implementation Plan

## Overview
Build a conversational AI agent that answers questions about Thoughtful AI using predefined responses, with LLM fallback for other queries.

## Tech Stack
- **Language**: TypeScript + Node.js
- **UI Framework**: CLI with `readline` (simple, fast to implement) or Express + HTML for web
- **LLM**: OpenAI API (GPT-4o-mini) for fallback responses
- **Matching**: OpenAI Embeddings API for semantic similarity matching

## Architecture

```
┌─────────────┐     ┌──────────────────┐     ┌─────────────────┐
│  User Input │────▶│  Query Matcher   │────▶│  Response       │
└─────────────┘     │  (Embeddings)    │     │  Generator      │
                    └──────────────────┘     └─────────────────┘
                            │                        │
                            ▼                        ▼
                    ┌──────────────────┐     ┌─────────────────┐
                    │  Predefined Q&A  │     │  LLM Fallback   │
                    │  Dataset         │     │  (OpenAI)       │
                    └──────────────────┘     └─────────────────┘
```

## Implementation Steps

### Step 1: Project Setup (2 min)
- [ ] Initialize project with `npm init`
- [ ] Install dependencies
- [ ] Configure TypeScript with `tsconfig.json`
- [ ] Create project structure

### Step 2: Knowledge Base (3 min)
- [ ] Create `src/knowledgeBase.ts` with predefined Q&A
- [ ] Define TypeScript interfaces for Q&A structure
- [ ] Pre-compute embeddings for all predefined questions

### Step 3: Query Matching Logic (10 min)
- [ ] Implement embedding generation using OpenAI API
- [ ] Implement cosine similarity function
- [ ] Set similarity threshold (e.g., 0.75) to determine match confidence
- [ ] Return best matching answer if above threshold
- [ ] Fall back to LLM if no good match found

### Step 4: LLM Fallback Integration (5 min)
- [ ] Set up OpenAI client
- [ ] Create system prompt with Thoughtful AI context
- [ ] Implement fallback response generation

### Step 5: CLI Interface (5 min)
- [ ] Create interactive CLI using `readline`
- [ ] Add welcome message and instructions
- [ ] Handle user input/output loop
- [ ] Add exit command

### Step 6: Error Handling (3 min)
- [ ] Handle empty/invalid input
- [ ] Handle API errors gracefully
- [ ] Provide friendly error messages

### Step 7: Testing & Polish (2 min)
- [ ] Test with predefined questions
- [ ] Test with unrelated questions (LLM fallback)
- [ ] Test edge cases (empty input, gibberish)

## File Structure
```
ai-agent/
├── src/
│   ├── index.ts          # Entry point, CLI interface
│   ├── knowledgeBase.ts  # Predefined Q&A dataset
│   ├── matcher.ts        # Embedding-based matching logic
│   ├── llm.ts            # OpenAI LLM client
│   └── types.ts          # TypeScript interfaces
├── package.json
├── tsconfig.json
├── .env.example          # Environment variables template
└── README.md             # Setup and usage instructions
```

## Dependencies
```json
{
  "dependencies": {
    "openai": "^4.0.0",
    "dotenv": "^16.0.0"
  },
  "devDependencies": {
    "typescript": "^5.0.0",
    "@types/node": "^20.0.0",
    "tsx": "^4.0.0"
  }
}
```

## Key Design Decisions

1. **OpenAI Embeddings for Matching**: Using `text-embedding-3-small` provides accurate semantic matching without needing heavy local ML libraries. Questions like "What is EVA?" will correctly match "What does the eligibility verification agent (EVA) do?"

2. **Similarity Threshold**: Set at 0.75 for embeddings (higher than sentence-transformers because OpenAI embeddings are more normalized):
   - Too low: Returns irrelevant answers
   - Too high: Falls back to LLM too often

3. **CLI Interface**: Chosen because:
   - Zero external UI dependencies
   - Fastest to implement
   - Works everywhere Node.js runs
   - Easy to convert to web later if needed

4. **LLM Fallback**: Ensures the agent can handle any question, not just predefined ones

5. **Pre-computed Embeddings**: Generate embeddings for predefined questions at startup to reduce API calls during conversation

## Usage
```bash
# Install dependencies
npm install

# Set up environment
cp .env.example .env
# Add OPENAI_API_KEY to .env

# Run the agent
npm start
```

## Success Criteria
- [x] Accepts user input conversationally
- [x] Retrieves relevant answers from predefined dataset
- [x] Falls back to LLM for non-matching questions
- [x] Displays answers in user-friendly format
- [x] Handles errors gracefully
