import {
  cn2
} from "./chunk-hfz4zr92.js";
import {
  Button2
} from "./chunk-j96rq7kq.js";
import {
  RowIcon
} from "./chunk-e1zc67xj.js";
import {
  paper,
  mono
} from "./chunk-4yssm9ne.js";

// src/components/assistant-ui/elements/CheckpointHistory.tsx
import { RotateCcwIcon } from "lucide-react";
import { jsx, jsxs } from "react/jsx-runtime";
function CheckpointHistory2({
  checkpoints,
  currentId,
  onRestore,
  ...props
}) {
  const currentIndex = checkpoints.findIndex((checkpoint) => checkpoint.id === currentId);
  return /* @__PURE__ */ jsxs("div", {
    "data-testid": "CheckpointHistory",
    "data-slot": "checkpoint-history",
    className: cn2(paper, "flex w-full max-w-sm flex-col gap-1 rounded-md p-3"),
    ...props,
    children: [
      /* @__PURE__ */ jsx("span", {
        className: "px-1.5 pb-1 text-base font-medium",
        children: "Checkpoints"
      }),
      checkpoints.map((checkpoint, i) => {
        const ahead = currentIndex >= 0 && i > currentIndex;
        const current = checkpoint.id === currentId;
        return /* @__PURE__ */ jsxs("div", {
          className: cn2("group flex items-start gap-2.5 rounded-md px-1.5 py-1.5 transition-colors", current ? "bg-foreground/[0.05]" : "hover:bg-foreground/[0.03]"),
          children: [
            /* @__PURE__ */ jsx(RowIcon, {
              text: "base",
              "aria-hidden": true,
              children: /* @__PURE__ */ jsx("span", {
                className: cn2("size-2 rounded-full", current ? "bg-primary" : ahead ? "border border-muted-foreground" : "bg-muted-foreground")
              })
            }),
            /* @__PURE__ */ jsxs("span", {
              className: "flex min-w-0 flex-1 flex-col",
              children: [
                /* @__PURE__ */ jsx("span", {
                  className: cn2("truncate text-base", ahead && "text-foreground/85"),
                  children: checkpoint.label
                }),
                /* @__PURE__ */ jsxs("span", {
                  className: cn2(mono, "text-muted-foreground"),
                  children: [
                    checkpoint.at,
                    " · ",
                    checkpoint.files,
                    " files"
                  ]
                })
              ]
            }),
            current ? /* @__PURE__ */ jsx("span", {
              className: "shrink-0 text-base",
              children: /* @__PURE__ */ jsx("span", {
                className: cn2(mono, "text-muted-foreground"),
                children: "current"
              })
            }) : onRestore ? /* @__PURE__ */ jsxs(Button2, {
              type: "button",
              variant: "ghost",
              className: "self-center",
              "aria-label": `Restore to ${checkpoint.label}`,
              onClick: () => onRestore(checkpoint.id),
              children: [
                /* @__PURE__ */ jsx(RotateCcwIcon, {
                  "aria-hidden": "true",
                  "data-icon": "inline-start"
                }),
                "Restore"
              ]
            }) : null
          ]
        }, checkpoint.id);
      })
    ]
  });
}

export { CheckpointHistory2 };
