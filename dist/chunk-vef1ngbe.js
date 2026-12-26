import {
  contextDisplayContext
} from "./chunk-d053cav2.js";

// src/components/assistant-ui/hooks/useContextDisplay.ts
import { useContext } from "react";
function useContextDisplay() {
  const context = useContext(contextDisplayContext);
  if (!context)
    throw new Error("ContextDisplay components require ContextDisplayRoot");
  return context;
}

export { useContextDisplay };
