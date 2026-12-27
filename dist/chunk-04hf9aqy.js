import {
  cn2
} from "./chunk-sz57pn6b.js";
import {
  Button2
} from "./chunk-4qx0c2jr.js";
import {
  IconSlot2
} from "./chunk-fsemjvmp.js";
import {
  card
} from "./chunk-fw9zexth.js";

// src/components/assistant-ui/elements/DocumentReference.tsx
import { FileTextIcon } from "lucide-react";
import { jsx, jsxs } from "react/jsx-runtime";
function DocumentReference2({
  title,
  pages,
  anchors,
  activePage,
  onJump,
  ...props
}) {
  return /* @__PURE__ */ jsxs("div", {
    "data-testid": "DocumentReference",
    "data-slot": "document-reference",
    className: cn2(card, "max-w-sm gap-3"),
    ...props,
    children: [
      /* @__PURE__ */ jsxs("div", {
        className: "flex items-start gap-2.5",
        children: [
          /* @__PURE__ */ jsx(IconSlot2, {
            text: "base",
            children: /* @__PURE__ */ jsx(FileTextIcon, {
              "aria-hidden": "true",
              className: "size-4 text-muted-foreground"
            })
          }),
          /* @__PURE__ */ jsxs("div", {
            className: "flex min-w-0 flex-1 flex-col",
            children: [
              /* @__PURE__ */ jsx("span", {
                className: "truncate text-base font-medium",
                children: title
              }),
              /* @__PURE__ */ jsxs("span", {
                className: "text-sm text-muted-foreground",
                children: [
                  pages,
                  " pages · ",
                  anchors.length,
                  " cited"
                ]
              }),
              /* @__PURE__ */ jsxs("span", {
                className: "mt-1 text-sm font-medium text-foreground",
                children: [
                  "Current page ",
                  activePage
                ]
              })
            ]
          })
        ]
      }),
      /* @__PURE__ */ jsx("div", {
        className: "flex flex-col gap-1.5",
        children: anchors.map((anchor, i) => {
          const content = /* @__PURE__ */ jsxs("span", {
            className: "flex w-full min-w-0 flex-col gap-1",
            children: [
              /* @__PURE__ */ jsxs("span", {
                className: "text-base text-foreground tabular-nums",
                children: [
                  "p. ",
                  anchor.page
                ]
              }),
              /* @__PURE__ */ jsx("q", {
                className: "border-s-2 border-border ps-2 text-sm leading-relaxed font-normal break-words text-muted-foreground",
                children: anchor.quote
              })
            ]
          });
          return onJump ? /* @__PURE__ */ jsx(Button2, {
            type: "button",
            onClick: () => onJump(anchor.page),
            variant: "ghost",
            align: "start",
            size: "content",
            fullWidth: true,
            children: content
          }, `${anchor.page}-${i}`) : /* @__PURE__ */ jsx("div", {
            className: "px-control-x py-2",
            children: content
          }, `${anchor.page}-${i}`);
        })
      })
    ]
  });
}

export { DocumentReference2 };
