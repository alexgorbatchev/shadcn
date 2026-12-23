import {
  cn2
} from "./chunk-wz4271k5.js";
import {
  Button2
} from "./chunk-4je1rgy2.js";
import {
  paper,
  field,
  mono
} from "./chunk-fgmcbtyt.js";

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
  const currentIndex = anchors.findIndex((anchor) => anchor.page === activePage);
  return /* @__PURE__ */ jsxs("div", {
    "data-testid": "DocumentReference",
    "data-slot": "document-reference",
    className: cn2(paper, "flex w-full max-w-sm flex-col gap-3 rounded-md p-3.5"),
    ...props,
    children: [
      /* @__PURE__ */ jsxs("div", {
        className: "flex items-center gap-2.5",
        children: [
          /* @__PURE__ */ jsx(FileTextIcon, {
            "aria-hidden": "true",
            className: cn2("size-4", "text-muted-foreground", "rounded-sm bg-secondary p-1")
          }),
          /* @__PURE__ */ jsxs("div", {
            className: "flex min-w-0 flex-1 flex-col",
            children: [
              /* @__PURE__ */ jsx("span", {
                className: "truncate text-base font-medium",
                children: title
              }),
              /* @__PURE__ */ jsxs("span", {
                className: cn2(mono, "text-muted-foreground"),
                children: [
                  pages,
                  " pages · ",
                  anchors.length,
                  " cited"
                ]
              })
            ]
          })
        ]
      }),
      /* @__PURE__ */ jsx("div", {
        className: "flex flex-col gap-1.5",
        children: anchors.map((anchor, i) => {
          const className = cn2("flex flex-col gap-1 rounded-md px-2.5 py-2 text-start transition-colors", anchor.page === activePage ? field : onJump ? "hover:bg-foreground/[0.035]" : undefined);
          const content = /* @__PURE__ */ jsxs("span", {
            className: "flex flex-col gap-1",
            children: [
              /* @__PURE__ */ jsxs("span", {
                className: cn2(mono, "text-muted-foreground"),
                children: [
                  "p. ",
                  anchor.page
                ]
              }),
              /* @__PURE__ */ jsx("q", {
                className: "text-muted-foreground border-border border-s-2 ps-2 text-sm leading-relaxed break-words",
                children: anchor.quote
              })
            ]
          });
          return onJump ? /* @__PURE__ */ jsx(Button2, {
            type: "button",
            "aria-current": i === currentIndex || undefined,
            onClick: () => onJump(anchor.page),
            variant: "ghost",
            align: "start",
            children: content
          }, `${anchor.page}-${i}`) : /* @__PURE__ */ jsx("div", {
            "aria-current": i === currentIndex || undefined,
            className,
            children: content
          }, `${anchor.page}-${i}`);
        })
      })
    ]
  });
}

export { DocumentReference2 };
