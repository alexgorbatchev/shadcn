import {
  ThemeContext
} from "./chunk-dpedhp0c.js";

// src/hooks/useTheme.ts
import { useContext } from "react";
function useTheme2() {
  const context = useContext(ThemeContext);
  if (!context)
    throw new Error("useTheme must be used within ThemeProvider.");
  return context;
}

export { useTheme2 };
