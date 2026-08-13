export interface AiSdkLanguageModel {
  readonly provider: string;
  readonly specificationVersion: 'v2' | 'v3' | 'v4';
  readonly modelId: string;
  generateText(input: { instructions: string; prompt: string }): Promise<string>;
}

export function aisdk(model: AiSdkLanguageModel): AiSdkLanguageModel {
  return model;
}
