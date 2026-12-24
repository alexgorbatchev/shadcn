import {
  cn2
} from "./chunk-hfz4zr92.js";

// src/components/Spinner.tsx
import { Loader2Icon } from "lucide-react";
import { jsx } from "react/jsx-runtime";
function Spinner2({ density, className, ...props }) {
  return /* @__PURE__ */ jsx(Loader2Icon, {
    "data-density": density,
    "data-slot": "spinner",
    role: "status",
    "aria-label": "Loading",
    className: cn2("size-4 animate-spin", className),
    ...props
  });
}

export { Spinner2 };
