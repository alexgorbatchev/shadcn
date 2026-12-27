import { gzipSync } from "node:zlib";
import type { RsbuildPlugin } from "@rsbuild/core";
import { STORYBOOK_BUNDLE_BUDGET } from "../constants.ts";

export function createStorybookRsbuildBundleBudgetPlugin(): RsbuildPlugin {
  return {
    name: "storybook:bundle-budget",
    setup(api) {
      api.processAssets({ stage: "report" }, ({ assets, compilation }) => {
        if (api.context.action !== "build") return;
        const entryFiles = new Set<string>();
        for (const entrypoint of compilation.entrypoints.values()) {
          for (const file of entrypoint.getFiles()) entryFiles.add(file);
        }
        let largestRawBytes = 0;
        let largestEntryGzipBytes = 0;
        let largestChunkGzipBytes = 0;
        for (const [fileName, asset] of Object.entries(assets)) {
          if (!fileName.endsWith(".js") && !fileName.endsWith(".mjs")) continue;
          const source = asset.source();
          const buffer = Buffer.isBuffer(source) ? source : Buffer.from(source);
          const rawBytes = buffer.byteLength;
          const gzipBytes = gzipSync(buffer).byteLength;
          const isEntry = entryFiles.has(fileName);
          const maxGzipBytes = isEntry
            ? STORYBOOK_BUNDLE_BUDGET.maxEntryGzipBytes
            : STORYBOOK_BUNDLE_BUDGET.maxChunkGzipBytes;
          if (rawBytes > STORYBOOK_BUNDLE_BUDGET.maxRawBytes || gzipBytes > maxGzipBytes) {
            throw new Error(
              `${fileName} exceeds the Storybook JavaScript budget: ${rawBytes}/${STORYBOOK_BUNDLE_BUDGET.maxRawBytes} raw bytes, ${gzipBytes}/${maxGzipBytes} gzip bytes.`,
            );
          }
          largestRawBytes = Math.max(largestRawBytes, rawBytes);
          if (isEntry) largestEntryGzipBytes = Math.max(largestEntryGzipBytes, gzipBytes);
          else largestChunkGzipBytes = Math.max(largestChunkGzipBytes, gzipBytes);
        }
        console.info(
          `Storybook JavaScript budgets passed: largest raw chunk ${largestRawBytes} bytes; largest entry gzip ${largestEntryGzipBytes} bytes; largest shared/lazy gzip ${largestChunkGzipBytes} bytes.`,
        );
      });
    },
  };
}
