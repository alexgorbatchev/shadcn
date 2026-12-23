// src/components/assistant-ui/hooks/useIsomorphicLayoutEffect.ts
import { useEffect, useLayoutEffect } from "react";
var useCommitEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;
function useIsomorphicLayoutEffect(effect, dependencies) {
  useCommitEffect(effect, dependencies);
}

export { useIsomorphicLayoutEffect };
