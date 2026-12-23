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
  Progress2
} from "./chunk-0yvjztrv.js";
import {
  field
} from "./chunk-4yssm9ne.js";

// src/components/assistant-ui/elements/ComposerAttachmentChip.tsx
import {
  CheckIcon,
  FileArchiveIcon,
  FileImageIcon,
  FileTextIcon,
  Loader2Icon,
  XIcon
} from "lucide-react";
import { jsx, jsxs, Fragment } from "react/jsx-runtime";
function ComposerAttachmentChip2({ attachment, onRemove, ...props }) {
  const AttachmentGlyph = ATTACHMENT_ICONS[attachment.kind ?? "text"];
  return /* @__PURE__ */ jsxs("div", {
    "data-testid": "ComposerAttachmentChip",
    "data-slot": "composer-attachment",
    "data-state": attachment.state,
    role: attachment.state === "error" ? "alert" : undefined,
    className: cn2(field, "relative flex items-center gap-2 overflow-hidden rounded-sm px-control-x py-1.5"),
    ...props,
    children: [
      /* @__PURE__ */ jsxs("span", {
        className: "flex min-w-0 flex-1 items-start gap-2",
        children: [
          /* @__PURE__ */ jsx(RowIcon, {
            text: "sm",
            children: /* @__PURE__ */ jsx(AttachmentGlyph, {
              "aria-hidden": "true",
              className: "size-4 text-muted-foreground"
            })
          }),
          /* @__PURE__ */ jsxs("span", {
            className: "flex flex-col",
            children: [
              /* @__PURE__ */ jsx("span", {
                className: "max-w-36 truncate text-sm font-medium text-foreground",
                children: attachment.name
              }),
              /* @__PURE__ */ jsx("span", {
                className: cn2("text-xs", attachment.state === "error" ? "text-destructive" : "text-muted-foreground"),
                children: attachment.meta
              })
            ]
          })
        ]
      }),
      /* @__PURE__ */ jsx(Fragment, {
        children: attachment.state === "uploading" ? /* @__PURE__ */ jsx(RowIcon, {
          text: "sm",
          className: "self-start",
          children: /* @__PURE__ */ jsx(Loader2Icon, {
            "aria-hidden": "true",
            className: "size-4 animate-spin motion-reduce:animate-none"
          })
        }) : attachment.state === "done" && onRemove ? /* @__PURE__ */ jsx(Button2, {
          type: "button",
          "aria-label": `Remove ${attachment.name}`,
          onClick: () => onRemove(attachment.name),
          variant: "ghost",
          size: "icon-sm",
          children: /* @__PURE__ */ jsx(XIcon, {
            "aria-hidden": "true"
          })
        }) : attachment.state === "done" ? /* @__PURE__ */ jsx(RowIcon, {
          text: "sm",
          className: "self-start",
          children: /* @__PURE__ */ jsx(CheckIcon, {
            "aria-hidden": "true",
            className: "size-4 text-success"
          })
        }) : null
      }),
      attachment.state === "uploading" && /* @__PURE__ */ jsx(Progress2, {
        "aria-label": `Uploading ${attachment.name}`,
        value: attachment.progress ?? 0,
        className: "absolute inset-x-0 bottom-0"
      })
    ]
  });
}
var ATTACHMENT_ICONS = {
  image: FileImageIcon,
  text: FileTextIcon,
  archive: FileArchiveIcon
};

export { ComposerAttachmentChip2 };
