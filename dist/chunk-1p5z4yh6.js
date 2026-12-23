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
  field,
  mono
} from "./chunk-4yssm9ne.js";

// src/components/assistant-ui/elements/MessageAttachments.tsx
import { FileTextIcon, ImageIcon, PaperclipIcon } from "lucide-react";
import { jsx, jsxs } from "react/jsx-runtime";
var KIND_ICONS = {
  image: ImageIcon,
  document: FileTextIcon,
  file: PaperclipIcon
};
function MessageAttachments2({ attachments, onOpen, ...props }) {
  const hasThumbnail = attachments.some((item) => item.kind === "image" && item.image);
  return /* @__PURE__ */ jsx("div", {
    "data-testid": "MessageAttachments",
    "data-slot": "message-attachments",
    className: "flex w-full max-w-sm flex-col gap-1.5",
    ...props,
    children: attachments.map((item) => {
      const KindIcon = KIND_ICONS[item.kind];
      const thumbnail = item.kind === "image" ? item.image : undefined;
      const content = /* @__PURE__ */ jsxs("span", {
        className: "flex w-full min-w-0 items-start gap-2.5",
        children: [
          /* @__PURE__ */ jsx("span", {
            "data-slot": "message-attachment-visual",
            className: cn2("flex shrink-0 justify-center", hasThumbnail ? "w-10" : "w-4"),
            children: thumbnail ? /* @__PURE__ */ jsx("img", {
              src: thumbnail,
              alt: "",
              className: "size-10 rounded-sm object-cover"
            }) : /* @__PURE__ */ jsx(RowIcon, {
              text: "base",
              children: /* @__PURE__ */ jsx(KindIcon, {
                "aria-hidden": "true",
                className: "size-4 text-muted-foreground"
              })
            })
          }),
          /* @__PURE__ */ jsxs("span", {
            className: "flex min-w-0 flex-1 flex-col gap-0.5",
            children: [
              /* @__PURE__ */ jsx("span", {
                className: "truncate text-base text-foreground",
                children: item.name
              }),
              /* @__PURE__ */ jsxs("span", {
                className: cn2(mono, "truncate font-normal text-muted-foreground"),
                children: [
                  item.size,
                  item.pages !== undefined && ` · ${item.pages} pages`
                ]
              })
            ]
          }),
          thumbnail ? /* @__PURE__ */ jsx(RowIcon, {
            text: "base",
            children: /* @__PURE__ */ jsx(KindIcon, {
              "aria-hidden": "true",
              className: "size-4 text-muted-foreground"
            })
          }) : null
        ]
      });
      return onOpen ? /* @__PURE__ */ jsx(Button2, {
        variant: "outline",
        size: "content",
        align: "start",
        fullWidth: true,
        type: "button",
        onClick: () => onOpen(item.id),
        children: content
      }, item.id) : /* @__PURE__ */ jsx("div", {
        className: cn2(field, "fade-in animate-in fill-mode-both rounded-sm px-control-x py-2 duration-300"),
        children: content
      }, item.id);
    })
  });
}

export { MessageAttachments2 };
