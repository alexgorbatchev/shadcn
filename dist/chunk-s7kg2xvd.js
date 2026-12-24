import {
  cn2
} from "./chunk-hfz4zr92.js";
import {
  DecorativeSpinner
} from "./chunk-4wzynvdj.js";

// src/components/assistant-ui/elements/TaskStateIcon.tsx
import { Ban, CheckIcon, XIcon } from "lucide-react";
import { jsx } from "react/jsx-runtime";
var BOX = "flex size-4 shrink-0 items-center justify-center";
function TaskStateIcon2({ state }) {
  if (state === "done") {
    return /* @__PURE__ */ jsx("span", {
      "data-testid": "TaskStateIcon",
      className: BOX,
      children: /* @__PURE__ */ jsx(CheckIcon, {
        "aria-hidden": "true",
        className: cn2("size-4")
      })
    });
  }
  if (state === "failed") {
    return /* @__PURE__ */ jsx("span", {
      "data-testid": "TaskStateIcon",
      className: BOX,
      children: /* @__PURE__ */ jsx(XIcon, {
        "aria-hidden": "true",
        className: cn2("size-4", "text-destructive")
      })
    });
  }
  if (state === "cancelled") {
    return /* @__PURE__ */ jsx("span", {
      "data-testid": "TaskStateIcon",
      className: BOX,
      children: /* @__PURE__ */ jsx(Ban, {
        "aria-hidden": "true",
        className: cn2("size-4")
      })
    });
  }
  if (state === "working") {
    return /* @__PURE__ */ jsx("span", {
      "data-testid": "TaskStateIcon",
      className: BOX,
      children: /* @__PURE__ */ jsx(DecorativeSpinner, {})
    });
  }
  return /* @__PURE__ */ jsx("span", {
    "data-testid": "TaskStateIcon",
    "aria-hidden": true,
    className: BOX,
    children: /* @__PURE__ */ jsx("span", {
      className: "size-2 rounded-full border border-muted-foreground"
    })
  });
}

export { TaskStateIcon2 };
