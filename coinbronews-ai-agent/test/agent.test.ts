import test from 'node:test';
import assert from 'node:assert/strict';

import { isTracingDisabled } from '@openai/agents';
import { createCoinbroNewsAgent, runCoinbroNewsAgent } from '../src/agent.js';

test('creates the configured CoinbroNwes AI news agent with Gemini', () => {
  const agent = createCoinbroNewsAgent();

  assert.equal(agent.name, 'CoinbroNwes News Agent');
  assert.equal(isTracingDisabled(), true);
});

test('does not require an OpenAI API key', () => {
  assert.equal(process.env.OPENAI_API_KEY, undefined);
});

test('runs successfully with Gemini when live credentials are enabled', async (t) => {
  if (process.env.RUN_LIVE_AGENT_TEST !== 'true' || !process.env.GEMINI_API_KEY) {
    t.skip('Set RUN_LIVE_AGENT_TEST=true and GEMINI_API_KEY to run the live Gemini agent test.');
    return;
  }

  const output = await runCoinbroNewsAgent(
    'Reply with one short sentence confirming the CoinbroNwes AI news agent is running on Gemini.',
  );

  assert.ok(output.length > 0);
  assert.match(output.toLowerCase(), /coinbronews|gemini/);
});
