import {
  useCopy2
} from "./chunk-4ke12e9z.js";

// src/components/assistant-ui/hooks/useCopyToClipboard.ts
"use client";
function useCopyToClipboard(options) {
  const { status, copy } = useCopy2(options);
  return {
    isCopied: status === "copied",
    copyToClipboard: (value) => {
      if (value)
        copy(value);
    }
  };
}

export { useCopyToClipboard };
