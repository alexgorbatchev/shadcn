// src/components/assistant-ui/elements/Frac.tsx
import { jsx, jsxs } from "react/jsx-runtime";
function Frac2({ over, under, inline = false }) {
  return /* @__PURE__ */ jsx("math", {
    "data-testid": "Frac",
    "data-slot": "frac",
    displaystyle: inline ? "false" : "true",
    children: /* @__PURE__ */ jsxs("mfrac", {
      children: [
        /* @__PURE__ */ jsx("mtext", {
          children: over
        }),
        /* @__PURE__ */ jsx("mtext", {
          children: under
        })
      ]
    })
  });
}

export { Frac2 };
