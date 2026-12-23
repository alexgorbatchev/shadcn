import {
  cn2
} from "./chunk-en44w1pn.js";
import {
  Button2
} from "./chunk-3bh94gze.js";
import {
  paper,
  field,
  mono
} from "./chunk-fgmcbtyt.js";

// src/components/assistant-ui/elements/MessageAttachments.tsx
import { FileTextIcon, ImageIcon, PaperclipIcon } from "lucide-react";
import { jsx, jsxs, Fragment } from "react/jsx-runtime";
function MessageAttachments2({ attachments, onOpen, ...props }) {
  return /* @__PURE__ */ jsx("div", {
    "data-testid": "MessageAttachments",
    "data-slot": "message-attachments",
    className: "flex w-full max-w-sm flex-col gap-1.5",
    ...props,
    children: attachments.map((item) => {
      const content = item.kind === "image" ? /* @__PURE__ */ jsxs(Fragment, {
        children: [
          item.image ? /* @__PURE__ */ jsx("img", {
            src: item.image,
            alt: "",
            className: "size-10 shrink-0 rounded-md object-cover"
          }) : /* @__PURE__ */ jsx(ImageIcon, {
            "aria-hidden": "true",
            className: cn2("size-4", "text-muted-foreground", "rounded-sm bg-secondary p-1")
          }),
          /* @__PURE__ */ jsxs("span", {
            className: "flex min-w-0 flex-1 flex-col gap-0.5 pe-2",
            children: [
              /* @__PURE__ */ jsx("span", {
                className: "text-foreground/90 truncate text-base",
                children: item.name
              }),
              /* @__PURE__ */ jsx("span", {
                className: cn2(mono, "text-muted-foreground"),
                children: item.size
              })
            ]
          }),
          /* @__PURE__ */ jsx(ImageIcon, {
            "aria-hidden": "true",
            className: cn2("size-4")
          })
        ]
      }) : /* @__PURE__ */ jsxs(Fragment, {
        children: [
          item.kind === "document" ? /* @__PURE__ */ jsx(FileTextIcon, {
            "aria-hidden": "true",
            className: cn2("size-4", "text-muted-foreground", "rounded-sm bg-secondary p-1")
          }) : /* @__PURE__ */ jsx(PaperclipIcon, {
            "aria-hidden": "true",
            className: cn2("size-4", "text-muted-foreground", "rounded-sm bg-secondary p-1")
          }),
          /* @__PURE__ */ jsxs("span", {
            className: "flex min-w-0 flex-1 flex-col gap-0.5",
            children: [
              /* @__PURE__ */ jsx("span", {
                className: "text-foreground/90 truncate text-base",
                children: item.name
              }),
              /* @__PURE__ */ jsxs("span", {
                className: cn2(mono, "text-muted-foreground"),
                children: [
                  item.size,
                  item.pages !== undefined && ` · ${item.pages} pages`
                ]
              })
            ]
          })
        ]
      });
      const className = cn2(item.kind === "image" ? paper : field, item.kind === "image" ? "fade-in animate-in fill-mode-both group flex w-full items-center gap-3 overflow-hidden rounded-md p-2 text-start duration-300" : cn2("fade-in animate-in fill-mode-both flex w-full items-center gap-2.5 rounded-md px-3 py-2.5 text-start transition-colors duration-300", onOpen && "hover:bg-foreground/[0.07]"));
      return onOpen ? /* @__PURE__ */ jsx(Button2, {
        variant: "outline",
        type: "button",
        onClick: () => onOpen(item.id),
        children: content
      }, item.id) : /* @__PURE__ */ jsx("div", {
        className,
        children: content
      }, item.id);
    })
  });
}

export { MessageAttachments2 };
