import { useCallback, useEffect, useRef, useState } from "react";

/** `failed` lasts until the next attempt; `copied` returns to `idle` after a moment. */
export type CopyStatus = "idle" | "copied" | "failed";

export type UseCopyOptions = {
  /** How long `copied` lasts, in milliseconds. */
  copiedDuration?: number;
};

export interface ICopy {
  status: CopyStatus;
  /** Copies the text and reports whether the browser accepted it. Never rejects. */
  copy: (text: string) => Promise<boolean>;
}

/**
 * Copies text to the clipboard and tracks the outcome. Browsers refuse the clipboard to plain-HTTP pages and when
 * permission is denied, so show `failed` and leave the text where it can be selected by hand.
 */
export function useCopy({ copiedDuration = 3000 }: UseCopyOptions = {}): ICopy {
  const [status, setStatus] = useState<CopyStatus>("idle");
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const attempt = useRef(0);

  useEffect(
    () => () => {
      attempt.current += 1;
      clearTimeout(timer.current);
    },
    [],
  );

  const copy = useCallback(
    async (text: string): Promise<boolean> => {
      attempt.current += 1;
      const current = attempt.current;
      let isCopied = true;
      try {
        // `navigator.clipboard` is missing outside secure contexts; that throws here like a refused write.
        await navigator.clipboard.writeText(text);
      } catch {
        isCopied = false;
      }
      // An unmounted component, or a later attempt, owns the status now.
      if (current !== attempt.current) return isCopied;
      clearTimeout(timer.current);
      setStatus(isCopied ? "copied" : "failed");
      if (isCopied) timer.current = setTimeout(() => setStatus("idle"), copiedDuration);
      return isCopied;
    },
    [copiedDuration],
  );

  return { status, copy };
}
