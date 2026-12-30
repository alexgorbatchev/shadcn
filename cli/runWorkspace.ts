import { resolve } from "node:path";
import { homedir } from "node:os";
import type { Writable } from "node:stream";
import { formatOutput } from "./formatOutput";

export async function runWorkspace(directory: string, action: "start" | "build", port: number): Promise<number> {
  const cwd = resolve(directory);
  const launcher = resolve(cwd, "workspace.ts");
  if (!(await Bun.file(launcher).exists())) {
    if (await Bun.file(resolve(cwd, "rsbuild.config.ts")).exists()) {
      throw new Error(
        `This prototype uses the previous workspace template. Create a new workspace and copy your prototype recipes from ${cwd}.`,
      );
    }
    throw new Error(`No prototype workspace at ${cwd}. Create one with shadcn-prototype workspace create <directory>.`);
  }
  if (!(await Bun.file(resolve(cwd, "node_modules/bun-plugin-tailwind/package.json")).exists())) {
    throw new Error(`Dependencies are missing in ${cwd}. Run bun install in that directory first.`);
  }
  const args = action === "build" ? ["build"] : ["start", "--port", String(port)];
  const child = Bun.spawn([process.execPath, launcher, ...args], {
    cwd,
    env: { ...process.env, NODE_ENV: action === "build" ? "production" : "development" },
    stdin: "inherit",
    stdout: "pipe",
    stderr: "pipe",
  });
  const stop = () => child.kill("SIGTERM");
  process.once("SIGINT", stop);
  process.once("SIGTERM", stop);
  try {
    const forward = async (stream: ReadableStream<Uint8Array>, output: Writable) => {
      const decoder = new TextDecoder();
      let pending = "";
      for await (const bytes of stream) {
        pending += decoder.decode(bytes, { stream: true });
        const end = pending.lastIndexOf("\n");
        if (end >= 0) {
          output.write(formatOutput(pending.slice(0, end + 1), homedir()));
          pending = pending.slice(end + 1);
        }
      }
      output.write(formatOutput(pending + decoder.decode(), homedir()));
    };
    await Promise.all([forward(child.stdout, process.stdout), forward(child.stderr, process.stderr)]);
    return await child.exited;
  } finally {
    child.kill("SIGTERM");
    await child.exited;
    process.removeListener("SIGINT", stop);
    process.removeListener("SIGTERM", stop);
  }
}
