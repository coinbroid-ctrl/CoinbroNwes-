# coinbronews-ai-agent

Foundation TypeScript project for the CoinbroNwes AI news agent. It keeps the OpenAI Agents SDK architecture while using Google Gemini as the LLM provider through the Vercel AI SDK adapter pattern. Telegram integration is intentionally not included yet.

## Provider setup

This project does not use or require an OpenAI API key. OpenAI tracing is disabled in code so the Gemini-backed agent can run without OpenAI credentials.

Set a Gemini key in your local environment only; never commit real secrets:

```bash
cp .env.example .env
# edit .env and set GEMINI_API_KEY
```

The default model is `gemini-2.0-flash`, which is suitable for low-cost/free-tier testing. You can override it with `GEMINI_MODEL`.

## Environment note

This Codex Cloud environment currently receives `403 Forbidden` responses from the public npm registry through the configured proxy, including for unscoped packages such as `lodash` and scoped packages such as `@openai/agents`. To keep the project runnable here without changing the CoinbroNwes agent architecture, the repository includes local `file:` packages for the OpenAI Agents SDK surface, the OpenAI Agents SDK AI SDK adapter surface, and the Google AI SDK provider surface used by this foundation.

When npm registry access is available, replace these local `file:` dependencies with the published packages if desired:

- `@openai/agents`
- `@openai/agents-extensions`
- `@ai-sdk/google`

## Setup

1. Use Node.js 20 or newer.
2. Install dependencies from local project files:

   ```bash
   npm install
   ```

3. Configure your Gemini API key:

   ```bash
   cp .env.example .env
   # edit .env and set GEMINI_API_KEY
   ```

## Run the agent

```bash
npm run dev -- "Say hello from the CoinbroNwes AI news agent."
```

## Test

The default test suite is fully offline and deterministic. It validates that the Gemini-backed agent can be constructed without `GEMINI_API_KEY` and that credential validation only happens when a live run is requested:

```bash
npm test
```

To confirm the agent can run successfully against Gemini, set `GEMINI_API_KEY` in your environment or local `.env` file and run:

```bash
npm run test:live
```
