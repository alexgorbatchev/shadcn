import {
  cn2
} from "./chunk-en44w1pn.js";
import {
  Button2
} from "./chunk-x6tgqrw6.js";
import {
  paper,
  mono
} from "./chunk-fgmcbtyt.js";

// src/components/assistant-ui/elements/DraftRestore.tsx
import { PencilLineIcon, XIcon } from "lucide-react";
import { jsx, jsxs } from "react/jsx-runtime";
function DraftRestore2({ draft, savedAt, onRestore, onDiscard, ...props }) {
  return /* @__PURE__ */ jsxs("div", {
    "data-testid": "DraftRestore",
    "data-slot": "draft-restore",
    className: cn2(paper, "fade-in slide-in-from-bottom-1 animate-in flex w-full max-w-sm items-center gap-2.5 rounded-md py-2 pr-2 pl-3.5 duration-300"),
    ...props,
    children: [
      /* @__PURE__ */ jsx(PencilLineIcon, {
        "aria-hidden": "true",
        className: cn2("size-4")
      }),
      /* @__PURE__ */ jsxs("div", {
        className: "flex min-w-0 flex-1 flex-col",
        children: [
          /* @__PURE__ */ jsx("span", {
            className: "text-foreground/70 truncate text-base",
            children: draft
          }),
          /* @__PURE__ */ jsxs("span", {
            className: cn2(mono, "text-muted-foreground"),
            children: [
              "unsent draft · ",
              savedAt
            ]
          })
        ]
      }),
      /* @__PURE__ */ jsx(Button2, {
        type: "button",
        onClick: onRestore,
        disabled: !onRestore,
        variant: "outline",
        children: "Restore"
      }),
      /* @__PURE__ */ jsx(Button2, {
        type: "button",
        "aria-label": "Discard the draft",
        onClick: onDiscard,
        disabled: !onDiscard,
        variant: "ghost",
        size: "icon",
        children: /* @__PURE__ */ jsx(XIcon, {
          "aria-hidden": "true",
          "data-icon": "inline-start"
        })
      })
    ]
  });
}

export { DraftRestore2 };
