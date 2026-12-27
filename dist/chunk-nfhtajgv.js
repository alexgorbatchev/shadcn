import {
  cn2
} from "./chunk-sz57pn6b.js";
import {
  IconSlot2
} from "./chunk-fsemjvmp.js";
import {
  IconText2
} from "./chunk-gtnw2a5n.js";
import {
  Button2
} from "./chunk-4qx0c2jr.js";
import {
  UserBubble
} from "./chunk-6c45aexb.js";
import {
  paper
} from "./chunk-fw9zexth.js";

// src/components/assistant-ui/elements/CanvasSplit.tsx
import { CheckIcon, CopyIcon, FileTextIcon, XIcon } from "lucide-react";
import { jsx, jsxs } from "react/jsx-runtime";
function CanvasSplit2({ layout = "card", children, ...props }) {
  return /* @__PURE__ */ jsx("div", {
    "data-testid": "CanvasSplit",
    "data-slot": "canvas-split",
    "data-layout": layout,
    "data-scroll": "none",
    className: cn2("group/canvas-split @container w-full overflow-hidden", layout === "card" ? cn2(paper, "max-w-3xl rounded-md") : "flex h-full min-h-0 flex-col bg-background"),
    ...props,
    children: /* @__PURE__ */ jsx("div", {
      className: cn2("flex flex-col", layout === "card" ? "@xl:h-80 @xl:flex-row" : "min-h-0 flex-1 @3xl:flex-row"),
      children
    })
  });
}
function CanvasSplitThread2({ ...props }) {
  return /* @__PURE__ */ jsx("div", {
    "data-testid": "CanvasSplitThread",
    "data-slot": "canvas-split-thread",
    className: cn2("flex flex-col gap-3 border-2 border-transparent border-b-border p-panel outline-none focus-visible:border-focus", "group-data-[layout=card]/canvas-split:@xl:w-[240px] group-data-[layout=card]/canvas-split:@xl:shrink-0 group-data-[layout=card]/canvas-split:@xl:overflow-y-auto group-data-[layout=card]/canvas-split:@xl:not-focus-visible:border-e-border group-data-[layout=card]/canvas-split:@xl:not-focus-visible:border-b-transparent", "group-data-[layout=fill]/canvas-split:min-h-0 group-data-[layout=fill]/canvas-split:flex-1 group-data-[layout=fill]/canvas-split:overflow-y-auto group-data-[layout=fill]/canvas-split:@3xl:w-[clamp(320px,36%,440px)] group-data-[layout=fill]/canvas-split:@3xl:flex-none group-data-[layout=fill]/canvas-split:@3xl:not-focus-visible:border-e-border group-data-[layout=fill]/canvas-split:@3xl:not-focus-visible:border-b-transparent"),
    ...props
  });
}
function CanvasSplitMessage2({ speaker, ...props }) {
  if (speaker === "user")
    return /* @__PURE__ */ jsx(UserBubble, {
      "data-testid": "CanvasSplitMessage",
      "data-slot": "canvas-split-message",
      "data-speaker": speaker,
      className: "fade-in animate-in fill-mode-both duration-300 motion-reduce:animate-none",
      ...props
    });
  return /* @__PURE__ */ jsx("div", {
    "data-testid": "CanvasSplitMessage",
    "data-slot": "canvas-split-message",
    "data-speaker": speaker,
    className: "fade-in animate-in fill-mode-both text-sm leading-relaxed duration-300 motion-reduce:animate-none",
    ...props
  });
}
function CanvasSplitDocument2({ ...props }) {
  return /* @__PURE__ */ jsx("div", {
    "data-testid": "CanvasSplitDocument",
    "data-slot": "canvas-split-document",
    className: cn2("flex min-h-0 min-w-0 flex-1 flex-col"),
    ...props
  });
}
function CanvasSplitHeader2({
  title,
  version,
  saved,
  onCopy,
  onClose,
  ...props
}) {
  return /* @__PURE__ */ jsxs("div", {
    "data-testid": "CanvasSplitHeader",
    "data-slot": "canvas-split-header",
    className: cn2("border-border flex shrink-0 items-center gap-2 border-b px-panel py-control-y"),
    ...props,
    children: [
      /* @__PURE__ */ jsxs("div", {
        className: "flex min-w-0 flex-1 items-start gap-2",
        children: [
          /* @__PURE__ */ jsx(IconSlot2, {
            text: "base",
            children: /* @__PURE__ */ jsx(FileTextIcon, {
              "aria-hidden": "true",
              className: "size-4"
            })
          }),
          /* @__PURE__ */ jsxs("div", {
            className: "flex min-w-0 flex-1 flex-wrap items-baseline gap-x-2",
            children: [
              /* @__PURE__ */ jsx("span", {
                className: "min-w-0 grow truncate text-base font-medium",
                children: title
              }),
              /* @__PURE__ */ jsxs("span", {
                className: "flex shrink-0 gap-2 text-sm text-muted-foreground tabular-nums",
                children: [
                  /* @__PURE__ */ jsxs("span", {
                    children: [
                      "v",
                      version
                    ]
                  }),
                  /* @__PURE__ */ jsx("span", {
                    className: cn2("transition-colors duration-300", saved && "text-success"),
                    children: saved ? /* @__PURE__ */ jsx(IconText2, {
                      line: "text",
                      gap: "xs",
                      startEnhancer: /* @__PURE__ */ jsx(CheckIcon, {
                        "aria-hidden": "true",
                        className: "size-3.5 text-success"
                      }),
                      children: "saved"
                    }) : "editing"
                  })
                ]
              })
            ]
          })
        ]
      }),
      /* @__PURE__ */ jsx(Button2, {
        type: "button",
        "aria-label": `Copy ${title}`,
        onClick: onCopy,
        disabled: !onCopy,
        variant: "outline",
        hitArea: "large",
        size: "icon",
        children: /* @__PURE__ */ jsx(CopyIcon, {
          "aria-hidden": "true"
        })
      }),
      /* @__PURE__ */ jsx(Button2, {
        type: "button",
        "aria-label": "Close the canvas",
        onClick: onClose,
        disabled: !onClose,
        variant: "outline",
        hitArea: "large",
        size: "icon",
        children: /* @__PURE__ */ jsx(XIcon, {
          "aria-hidden": "true"
        })
      })
    ]
  });
}
function CanvasSplitBody2({ writing, children, ...props }) {
  return /* @__PURE__ */ jsxs("div", {
    "data-testid": "CanvasSplitBody",
    "data-slot": "canvas-split-body",
    className: cn2("flex flex-1 flex-col gap-1.5 overflow-y-auto border-2 border-transparent p-panel outline-none focus-visible:border-focus", "group-data-[layout=card]/canvas-split:min-h-[144px] group-data-[layout=fill]/canvas-split:min-h-0"),
    ...props,
    children: [
      children,
      writing && /* @__PURE__ */ jsx("span", {
        "aria-hidden": true,
        className: "bg-foreground/70 h-[1.05em] w-[2px] animate-pulse rounded-full motion-reduce:animate-none"
      })
    ]
  });
}
function CanvasSplitLine2({ heading, ...props }) {
  return /* @__PURE__ */ jsx("p", {
    "data-testid": "CanvasSplitLine",
    "data-slot": "canvas-split-line",
    className: cn2("fade-in slide-in-from-bottom-1 animate-in fill-mode-both text-base leading-relaxed duration-300", heading ? "text-foreground/95 font-medium" : "text-muted-foreground"),
    ...props
  });
}

export { CanvasSplit2, CanvasSplitThread2, CanvasSplitMessage2, CanvasSplitDocument2, CanvasSplitHeader2, CanvasSplitBody2, CanvasSplitLine2 };
