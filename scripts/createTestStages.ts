import { runTestCommand } from "./runTestCommand";

export type TestStage = (name: string, command: string[], env?: NodeJS.ProcessEnv) => Promise<void>;

export function createTestStages(controller: AbortController, output: Pick<Console, "log" | "error"> = console) {
  const runStage: TestStage = async (name, command, env) => {
    const started = performance.now();
    const duration = () => ((performance.now() - started) / 1000).toFixed(2);
    output.log(`[${name}] starting...`);
    try {
      await runTestCommand(command, { stdio: "pipe", cancelSignal: controller.signal, env });
      output.log(`[${name}] passed in ${duration()}s`);
    } catch (error) {
      if (controller.signal.aborted) throw controller.signal.reason;
      output.error(`[${name}] failed in ${duration()}s`);
      if (error && typeof error === "object") {
        if ("stdout" in error && typeof error.stdout === "string" && error.stdout.trim()) output.error(error.stdout);
        if ("stderr" in error && typeof error.stderr === "string" && error.stderr.trim()) output.error(error.stderr);
      }
      throw error;
    }
  };
  const parallel = async (stages: Promise<void>[]): Promise<void> => {
    try {
      await Promise.all(stages);
    } catch (error) {
      // Let every subprocess terminate and dispose its scratch directory before the runner exits.
      controller.abort(error);
      await Promise.allSettled(stages);
      throw controller.signal.reason;
    }
  };
  return { runStage, parallel };
}
