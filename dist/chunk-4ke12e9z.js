// src/hooks/useCopy.ts
import { useCallback, useEffect, useRef, useState } from "react";
function useCopy2({ copiedDuration = 3000 } = {}) {
  const [status, setStatus] = useState("idle");
  const timer = useRef(undefined);
  const attempt = useRef(0);
  useEffect(() => () => {
    attempt.current += 1;
    clearTimeout(timer.current);
  }, []);
  const copy = useCallback(async (text) => {
    attempt.current += 1;
    const current = attempt.current;
    let isCopied = true;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      isCopied = false;
    }
    if (current !== attempt.current)
      return isCopied;
    clearTimeout(timer.current);
    setStatus(isCopied ? "copied" : "failed");
    if (isCopied)
      timer.current = setTimeout(() => setStatus("idle"), copiedDuration);
    return isCopied;
  }, [copiedDuration]);
  return { status, copy };
}

export { useCopy2 };
