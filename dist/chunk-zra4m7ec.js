import {
  cn2
} from "./chunk-wz4271k5.js";

// src/components/assistant-ui/elements/TaskStateIcon.tsx
import { Ban, CheckIcon, Loader2Icon, XIcon } from "lucide-react";
import { jsx } from "react/jsx-runtime";
function TaskStateIcon2({ state }) {
  if (state === "done") {
    return /* @__PURE__ */ jsx("span", {
      "data-testid": "TaskStateIcon",
      children: /* @__PURE__ */ jsx(CheckIcon, {
        "aria-hidden": "true",
        className: cn2("size-4")
      })
    });
  }
  if (state === "failed") {
    return /* @__PURE__ */ jsx("span", {
      "data-testid": "TaskStateIcon",
      children: /* @__PURE__ */ jsx(XIcon, {
        "aria-hidden": "true",
        className: cn2("size-4", "text-destructive")
      })
    });
  }
  if (state === "cancelled") {
    return /* @__PURE__ */ jsx("span", {
      "data-testid": "TaskStateIcon",
      children: /* @__PURE__ */ jsx(Ban, {
        "aria-hidden": "true",
        className: cn2("size-4")
      })
    });
  }
  if (state === "working") {
    return /* @__PURE__ */ jsx("span", {
      "data-testid": "TaskStateIcon",
      children: /* @__PURE__ */ jsx(Loader2Icon, {
        "aria-hidden": "true",
        className: cn2("size-4", "animate-spin motion-reduce:animate-none")
      })
    });
  }
  return /* @__PURE__ */ jsx("span", {
    "data-testid": "TaskStateIcon",
    "aria-hidden": true,
    className: cn2("border-foreground/35 m-1 size-1.5 shrink-0 rounded-full border")
  });
}

export { TaskStateIcon2 };
