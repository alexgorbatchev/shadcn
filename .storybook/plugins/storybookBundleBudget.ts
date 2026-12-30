import { gzipSync } from "node:zlib";
import { STORYBOOK_BUNDLE_BUDGET } from "../constants.ts";

export function storybookBundleBudget(): Bun.BunPlugin {
  return {
    name: "storybook:bundle-budget",
    setup(builder) {
      builder.onEnd(async ({ outputs, success }) => {
        if (!success) return;
        let largestRawBytes = 0;
        let largestEntryGzipBytes = 0;
        let largestChunkGzipBytes = 0;
        for (const asset of outputs) {
          const fileName = asset.path;
          if (!fileName.endsWith(".js") && !fileName.endsWith(".mjs")) continue;
          const rawBytes = asset.size;
          const gzipBytes = gzipSync(Buffer.from(await asset.arrayBuffer())).byteLength;
          const isEntry = asset.kind === "entry-point";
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
