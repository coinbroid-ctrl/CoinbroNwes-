declare const process: {
  argv: string[];
  cwd(): string;
  env: Record<string, string | undefined>;
};

declare module 'node:assert/strict' {
  const assert: {
    equal(actual: unknown, expected: unknown, message?: string): void;
    ok(value: unknown, message?: string): void;
    match(value: string, regexp: RegExp, message?: string): void;
    throws(fn: () => unknown, expected?: RegExp, message?: string): void;
  };
  export default assert;
}

declare module 'node:fs' {
  export function existsSync(path: string): boolean;
  export function readFileSync(path: string, encoding: string): string;
}

declare module 'node:path' {
  export function resolve(...paths: string[]): string;
}

declare module 'node:test' {
  interface TestContext {
    skip(message?: string): void;
  }

  function test(name: string, fn: (t: TestContext) => void | Promise<void>): void;
  export default test;
}
