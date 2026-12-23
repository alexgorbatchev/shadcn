import {
  cn2
} from "./chunk-en44w1pn.js";

// src/components/assistant-ui/elements/EmptyStateGreeting.tsx
import { jsx } from "react/jsx-runtime";
function EmptyStateGreeting2({ className, ...props }) {
  return /* @__PURE__ */ jsx("h2", {
    "data-testid": "EmptyStateGreeting",
    "data-slot": "empty-state-greeting",
    className: cn2("fade-in slide-in-from-bottom-1 animate-in fill-mode-both text-center text-xl font-medium tracking-tight duration-500 motion-reduce:animate-none", className),
    ...props
  });
}

export { EmptyStateGreeting2 };
