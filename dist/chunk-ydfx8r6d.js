import {
  ModelSelectorContext
} from "./chunk-kp3jgjng.js";

// src/components/assistant-ui/hooks/useModelSelectorContext.ts
import { useContext } from "react";
function useModelSelectorContext() {
  const ctx = useContext(ModelSelectorContext);
  if (!ctx) {
    throw new Error("ModelSelector sub-components must be used within ModelSelector.Root");
  }
  return ctx;
}

export { useModelSelectorContext };
