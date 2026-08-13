import test from 'node:test';
import assert from 'node:assert/strict';

import { isTracingDisabled } from '@openai/agents';
import { loadConfig, requireGeminiKey } from '../src/config.js';
import { createCoinbroNewsAgent, runCoinbroNewsAgent } from '../src/agent.js';

function withTemporaryEnv(key: string, value: string | undefined, callback: () => void): void {
  const originalValue = process.env[key];

  if (value === undefined) {
    delete process.env[key];
  } else {
    process.env[key] = value;
  }

  try {
    callback();
  } finally {
    if (originalValue === undefined) {
      delete process.env[key];
    } else {
      process.env[key] = originalValue;
    }
  }
}

test('creates the configured CoinbroNwes AI news agent with Gemini without credentials', () => {
  withTemporaryEnv('GEMINI_API_KEY', undefined, () => {
    const agent = createCoinbroNewsAgent();

    assert.equal(agent.name, 'CoinbroNwes News Agent');
    assert.equal(isTracingDisabled(), true);
  });
});

test('uses deterministic Gemini configuration defaults offline', () => {
  withTemporaryEnv('GEMINI_API_KEY', undefined, () => {
    withTemporaryEnv('GEMINI_MODEL', undefined, () => {
      const config = loadConfig();

      assert.equal(config.geminiApiKey, undefined);
      assert.equal(config.geminiModel, 'gemini-2.0-flash');
      assert.throws(
        () => requireGeminiKey(config),
        /GEMINI_API_KEY is required/,
      );
    });
  });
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
