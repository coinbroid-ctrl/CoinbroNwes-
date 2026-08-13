export interface GoogleGenerativeAIModel {
  readonly provider: 'google';
  readonly specificationVersion: 'v2';
  readonly modelId: string;
  generateText(input: { instructions: string; prompt: string }): Promise<string>;
}

interface GeminiResponse {
  candidates?: Array<{
    content?: { parts?: Array<{ text?: string }> };
  }>;
}

export function google(modelId: string): GoogleGenerativeAIModel {
  return {
    provider: 'google',
    specificationVersion: 'v2',
    modelId,
    async generateText({ instructions, prompt }) {
      const apiKey = process.env.GEMINI_API_KEY;

      if (!apiKey) {
        throw new Error('GEMINI_API_KEY is required to run the Gemini-backed agent.');
      }

      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${modelId}:generateContent?key=${encodeURIComponent(apiKey)}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            systemInstruction: {
              parts: [{ text: instructions }],
            },
            contents: [
              {
                role: 'user',
                parts: [{ text: prompt }],
              },
            ],
          }),
        },
      );

      if (!response.ok) {
        const errorBody = await response.text();
        throw new Error(`Gemini request failed with ${response.status}: ${errorBody}`);
      }

      const data = await response.json() as GeminiResponse;
      return data.candidates?.[0]?.content?.parts?.map((part) => part.text ?? '').join('').trim() ?? '';
    },
  };
}
