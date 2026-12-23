// src/components/assistant-ui/elements/SourceGlyph.tsx
import { jsx } from "react/jsx-runtime";
function SourceGlyph2({ domain }) {
  return /* @__PURE__ */ jsx("span", {
    "data-testid": "SourceGlyph",
    "aria-hidden": true,
    className: "bg-foreground/[0.06] text-muted-foreground flex size-4 shrink-0 items-center justify-center rounded-sm text-[9px] font-medium",
    children: domain.charAt(0).toUpperCase()
  });
}

export { SourceGlyph2 };
