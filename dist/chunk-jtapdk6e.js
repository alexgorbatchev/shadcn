import {
  DecorativeSpinner
} from "./chunk-ae7p6eka.js";

// src/components/assistant-ui/elements/TaskStateIcon.tsx
import { Ban, CheckIcon, CircleAlertIcon, XIcon } from "lucide-react";
import { jsx } from "react/jsx-runtime";
function StateGlyph({ state }) {
  switch (state) {
    case "done":
      return /* @__PURE__ */ jsx(CheckIcon, {
        className: "size-4 text-success"
      });
    case "failed":
      return /* @__PURE__ */ jsx(XIcon, {
        className: "size-4 text-destructive"
      });
    case "partial":
      return /* @__PURE__ */ jsx(CircleAlertIcon, {
        className: "size-4 text-warning"
      });
    case "cancelled":
      return /* @__PURE__ */ jsx(Ban, {
        className: "size-4 text-muted-foreground"
      });
    case "working":
      return /* @__PURE__ */ jsx(DecorativeSpinner, {});
    case "waiting":
      return /* @__PURE__ */ jsx("span", {
        className: "size-2 rounded-full border border-muted-foreground"
      });
  }
}
function TaskStateIcon2({ state }) {
  return /* @__PURE__ */ jsx("span", {
    "data-testid": "TaskStateIcon",
    "data-state": state,
    "aria-hidden": "true",
    className: "flex size-4 shrink-0 items-center justify-center",
    children: /* @__PURE__ */ jsx(StateGlyph, {
      state
    })
  });
}

export { TaskStateIcon2 };
