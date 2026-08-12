export interface AgentModel {
  generateText(input: { instructions: string; prompt: string }): Promise<string>;
}

export interface AgentOptions {
  name: string;
  instructions: string;
  model: AgentModel;
}

export interface RunResult {
  finalOutput: string;
}

let tracingDisabled = false;

export class Agent {
  public readonly name: string;
  public readonly instructions: string;
  public readonly model: AgentModel;

  public constructor(options: AgentOptions) {
    this.name = options.name;
    this.instructions = options.instructions;
    this.model = options.model;
  }
}

export function setTracingDisabled(disabled: boolean): void {
  tracingDisabled = disabled;
}

export function isTracingDisabled(): boolean {
  return tracingDisabled;
}

export async function run(agent: Agent, prompt: string): Promise<RunResult> {
  const finalOutput = await agent.model.generateText({
    instructions: agent.instructions,
    prompt,
  });

  return { finalOutput };
}
