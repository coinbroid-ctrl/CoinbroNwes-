import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';

export interface AppConfig {
  geminiApiKey?: string;
  geminiModel: string;
}

function loadDotEnvFile(): void {
  const envPath = resolve(process.cwd(), '.env');

  if (!existsSync(envPath)) {
    return;
  }

  const envFile = readFileSync(envPath, 'utf8');

  for (const line of envFile.split(/\r?\n/)) {
    const trimmedLine = line.trim();

    if (!trimmedLine || trimmedLine.startsWith('#')) {
      continue;
    }

    const separatorIndex = trimmedLine.indexOf('=');

    if (separatorIndex === -1) {
      continue;
    }

    const key = trimmedLine.slice(0, separatorIndex).trim();
    const rawValue = trimmedLine.slice(separatorIndex + 1).trim();
    const value = rawValue.replace(/^['\"]|['\"]$/g, '');

    process.env[key] ??= value;
  }
}

export function loadConfig(): AppConfig {
  loadDotEnvFile();

  return {
    geminiApiKey: process.env.GEMINI_API_KEY,
    geminiModel: process.env.GEMINI_MODEL ?? 'gemini-2.0-flash',
  };
}

export function requireGeminiKey(config: AppConfig = loadConfig()): string {
  if (!config.geminiApiKey) {
    throw new Error(
      'GEMINI_API_KEY is required. Copy .env.example to .env and set your Gemini API key.',
    );
  }

  return config.geminiApiKey;
}
