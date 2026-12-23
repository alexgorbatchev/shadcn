import {
  usePortalContainer2
} from "./chunk-x90xmrba.js";

// src/components/assistant-ui/hooks/useResolvedPortalContainer.ts
import { useLayoutEffect, useState } from "react";
function useResolvedPortalContainer() {
  const provided = usePortalContainer2();
  const [resolved, setResolved] = useState({ container: undefined, isReady: false });
  useLayoutEffect(() => {
    const container = provided && "current" in provided ? provided.current : provided;
    const isReady = container !== null;
    setResolved((previous) => previous.container === container && previous.isReady === isReady ? previous : { container, isReady });
  });
  return resolved;
}

export { useResolvedPortalContainer };
