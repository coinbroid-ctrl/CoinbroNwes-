import { runCoinbroNewsAgent } from './agent.js';

const prompt = process.argv.slice(2).join(' ') ||
  'Briefly describe what the CoinbroNwes AI news agent is ready to do.';

const output = await runCoinbroNewsAgent(prompt);
console.log(output);
