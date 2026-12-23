"use client";

import { useCopy, type UseCopyOptions } from "../../../hooks/useCopy.js";

export type UseCopyToClipboardOptions = UseCopyOptions;

interface IClipboardCopy {
  isCopied: boolean;
  copyToClipboard: (value: string) => void;
}

export function useCopyToClipboard(options?: UseCopyToClipboardOptions): IClipboardCopy {
  const { status, copy } = useCopy(options);
  return {
    isCopied: status === "copied",
    copyToClipboard: (value) => {
      if (value) void copy(value);
    },
  };
}
