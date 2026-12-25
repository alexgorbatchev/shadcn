import { mkdir, mkdtempDisposable } from "node:fs/promises";
import { availableParallelism } from "node:os";
import { resolve } from "node:path";
import manifest from "../package.json";
import { runTestCommand } from "./runTestCommand";

const args = process.argv.slice(2);
const targets = args.length ? args : ["scripts/__tests__", "./.storybook/__tests__/createStorybookViteConfig.test.ts"];
const fileWorkers = Math.max(2, Math.min(6, Math.floor(availableParallelism() / 5)));
const testConcurrency = Math.max(2, Math.min(4, Math.floor(availableParallelism() / 8)));
const controller = new AbortController();
const cancel = () => controller.abort();
process.on("SIGINT", cancel);
process.on("SIGTERM", cancel);

const root = process.env.SHADCN_TEST_ROOT ?? resolve(".tmp");
await mkdir(root, { recursive: true });
await using packDirectory = await mkdtempDisposable(`${root}/packed-archive-`);

try {
  await runTestCommand(["npm", "pack", "--ignore-scripts", "--pack-destination", packDirectory.path], {
    cancelSignal: controller.signal,
  });
  const archivePath = `${packDirectory.path}/alexgorbatchev-shadcn-${manifest.version}.tgz`;
  await runTestCommand(
    ["bun", "test", `--parallel=${fileWorkers}`, `--max-concurrency=${testConcurrency}`, ...targets],
    {
      stdio: "inherit",
      cancelSignal: controller.signal,
      env: { SHADCN_PACKED_ARCHIVE: archivePath },
    },
  );
} finally {
  process.removeListener("SIGINT", cancel);
  process.removeListener("SIGTERM", cancel);
}
