import { Agent, run, setTracingDisabled } from '@openai/agents';
import { google } from '@ai-sdk/google';
import { aisdk } from '@openai/agents-extensions/ai-sdk';

import { loadConfig, requireGeminiKey } from './config.js';

const COINBRONEWS_AGENT_INSTRUCTIONS = `
You are the CoinbroNwes AI news agent foundation.
Focus on concise, factual cryptocurrency and blockchain news assistance.
Do not invent facts, prices, sources, or breaking news. If fresh information is needed,
say that live news retrieval will be added in a future integration.
`.trim();

export function createCoinbroNewsAgent(): Agent {
  const config = loadConfig();
  const model = aisdk(google(config.geminiModel));

  setTracingDisabled(true);

  return new Agent({
    name: 'CoinbroNwes News Agent',
    instructions: COINBRONEWS_AGENT_INSTRUCTIONS,
    model,
  });
}

export async function runCoinbroNewsAgent(prompt: string): Promise<string> {
  const config = loadConfig();
  requireGeminiKey(config);

  const result = await run(createCoinbroNewsAgent(), prompt);
  return String(result.finalOutput ?? '');
}
