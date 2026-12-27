import {
  cn2
} from "./chunk-sz57pn6b.js";
import {
  Button2
} from "./chunk-n55bgxnb.js";
import {
  IconSlot2
} from "./chunk-fsemjvmp.js";
import {
  paper
} from "./chunk-fw9zexth.js";

// src/components/assistant-ui/elements/DraftRestore.tsx
import { PencilLineIcon, RotateCcwIcon, XIcon } from "lucide-react";
import { jsx, jsxs } from "react/jsx-runtime";
function DraftRestore2({ draft, savedAt, onRestore, onDiscard, ...props }) {
  return /* @__PURE__ */ jsxs("div", {
    "data-testid": "DraftRestore",
    "data-slot": "draft-restore",
    className: cn2(paper, "fade-in slide-in-from-bottom-1 animate-in flex w-full max-w-sm flex-wrap items-center justify-end gap-x-2.5 gap-y-2 rounded-md p-panel-sm duration-300"),
    ...props,
    children: [
      /* @__PURE__ */ jsxs("div", {
        className: "flex min-w-0 flex-[1_1_12rem] items-start gap-2.5",
        children: [
          /* @__PURE__ */ jsx(IconSlot2, {
            text: "base",
            children: /* @__PURE__ */ jsx(PencilLineIcon, {
              "aria-hidden": "true",
              className: "size-4"
            })
          }),
          /* @__PURE__ */ jsxs("div", {
            className: "flex min-w-0 flex-1 flex-col",
            children: [
              /* @__PURE__ */ jsx("span", {
                className: "truncate text-base text-foreground",
                children: draft
              }),
              /* @__PURE__ */ jsxs("span", {
                className: "truncate text-sm text-muted-foreground",
                children: [
                  "unsent draft · ",
                  savedAt
                ]
              })
            ]
          })
        ]
      }),
      /* @__PURE__ */ jsxs("div", {
        className: "flex items-center gap-2.5",
        children: [
          /* @__PURE__ */ jsxs(Button2, {
            type: "button",
            onClick: onRestore,
            disabled: !onRestore,
            variant: "outline",
            children: [
              /* @__PURE__ */ jsx(RotateCcwIcon, {
                "aria-hidden": "true",
                "data-icon": "inline-start"
              }),
              "Restore"
            ]
          }),
          /* @__PURE__ */ jsx(Button2, {
            type: "button",
            "aria-label": "Discard the draft",
            onClick: onDiscard,
            disabled: !onDiscard,
            variant: "ghost",
            size: "icon",
            children: /* @__PURE__ */ jsx(XIcon, {
              "aria-hidden": "true"
            })
          })
        ]
      })
    ]
  });
}

export { DraftRestore2 };
