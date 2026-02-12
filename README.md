# Thoughtful AI Customer Support Agent

A conversational AI agent that answers questions about Thoughtful AI using predefined responses with LLM fallback for other queries.

## Features

- Semantic matching using OpenAI embeddings for accurate question matching
- LLM fallback (GPT-4o-mini) for questions not in the knowledge base
- Interactive CLI interface
- Conversation history for context-aware responses

## Implementations

This project includes two implementations:
- **TypeScript** (`ts/`) - Node.js implementation
- **Python** (`python/`) - Python implementation

## TypeScript Setup

1. **Navigate to the TypeScript folder:**
   ```bash
   cd ts
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure environment:**
   ```bash
   cp .env.example .env
   ```
   Edit `.env` and add your OpenAI API key:
   ```
   OPENAI_API_KEY=your_api_key_here
   ```

4. **Run the agent:**
   ```bash
   npm start
   ```

## Python Setup

1. **Navigate to the Python folder:**
   ```bash
   cd python
   ```

2. **Create a virtual environment (recommended):**
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```

3. **Install dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

4. **Configure environment:**
   ```bash
   cp .env.example .env
   ```
   Edit `.env` and add your OpenAI API key:
   ```
   OPENAI_API_KEY=your_api_key_here
   ```

5. **Run the agent:**
   ```bash
   python main.py
   ```

## Usage

Once running, type your questions and press Enter. The agent will:
- Match your question against the predefined knowledge base
- Return the predefined answer if a match is found (>85% similarity)
- Fall back to GPT-4o-mini for other questions

Type `exit` or `quit` to end the conversation.

## Example Questions

- "What does EVA do?"
- "Tell me about Thoughtful AI's agents"
- "How does the payment posting agent work?"
- "What are the benefits of using Thoughtful AI?"

## Project Structure

```
ts/                       # TypeScript implementation
├── src/
│   ├── index.ts          # Entry point, CLI interface
│   ├── knowledgeBase.ts  # Predefined Q&A dataset
│   ├── matcher.ts        # Embedding-based matching logic
│   ├── llm.ts            # OpenAI LLM client
│   └── types.ts          # TypeScript interfaces
├── package.json
└── tsconfig.json

python/                   # Python implementation
├── main.py               # Entry point, CLI interface
├── knowledge_base.py     # Predefined Q&A dataset
├── matcher.py            # Embedding-based matching logic
├── llm.py                # OpenAI LLM client
├── models.py             # Data classes
└── requirements.txt
```
