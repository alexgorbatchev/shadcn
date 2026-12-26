import {
  cn2
} from "./chunk-sz57pn6b.js";
import {
  Button2
} from "./chunk-yscdz662.js";
import {
  IconSlot2
} from "./chunk-fsemjvmp.js";
import {
  field
} from "./chunk-fw9zexth.js";

// src/components/assistant-ui/elements/MessageAttachments.tsx
import { ArrowUpRightIcon, FileTextIcon, ImageIcon, PaperclipIcon } from "lucide-react";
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
      const EndIcon = onOpen ? ArrowUpRightIcon : thumbnail ? KindIcon : undefined;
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
            }) : /* @__PURE__ */ jsx(IconSlot2, {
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
                className: "text-sm truncate font-normal text-muted-foreground",
                children: [
                  item.size,
                  item.pages !== undefined && ` · ${item.pages} pages`
                ]
              })
            ]
          }),
          EndIcon ? /* @__PURE__ */ jsx(IconSlot2, {
            text: "base",
            children: /* @__PURE__ */ jsx(EndIcon, {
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
