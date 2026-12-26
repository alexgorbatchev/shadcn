import {
  cn2
} from "./chunk-sz57pn6b.js";
import {
  InputGroup2
} from "./chunk-dkk2g9m6.js";

// src/components/assistant-ui/elements/ComposerBar.tsx
import { jsx } from "react/jsx-runtime";
function ComposerBar2({ dragActive = false, ...props }) {
  return /* @__PURE__ */ jsx(InputGroup2, {
    "data-testid": "ComposerBar",
    "data-drag-active": dragActive || undefined,
    className: cn2("h-auto flex-col gap-control-gap"),
    ...props
  });
}

export { ComposerBar2 };
