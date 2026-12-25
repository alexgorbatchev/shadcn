import {
  InputGroupInput2
} from "./chunk-vv488x3p.js";

// src/components/assistant-ui/elements/ComposerInput.tsx
import { jsx } from "react/jsx-runtime";
function ComposerInput2({ onSubmit, onKeyDown, ...props }) {
  return /* @__PURE__ */ jsx(InputGroupInput2, {
    "data-testid": "ComposerInput",
    onKeyDown: (event) => {
      onKeyDown?.(event);
      if (event.defaultPrevented)
        return;
      if (event.key !== "Enter" || event.nativeEvent.isComposing || event.nativeEvent.keyCode === 229)
        return;
      onSubmit?.();
    },
    ...props
  });
}

export { ComposerInput2 };
