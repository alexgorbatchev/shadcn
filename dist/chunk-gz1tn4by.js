import {
  cn2
} from "./chunk-en44w1pn.js";
import {
  Button2
} from "./chunk-x6tgqrw6.js";
import {
  Progress2
} from "./chunk-bcwbh20z.js";
import {
  field
} from "./chunk-fgmcbtyt.js";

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
    className: cn2(field, "relative flex items-center gap-2.5 overflow-hidden rounded-sm py-1.5 ps-1.5 pe-2.5"),
    ...props,
    children: [
      /* @__PURE__ */ jsx(AttachmentGlyph, {
        "aria-hidden": "true",
        className: cn2("size-4", "rounded-sm bg-secondary p-1")
      }),
      /* @__PURE__ */ jsxs("span", {
        className: "flex flex-col",
        children: [
          /* @__PURE__ */ jsx("span", {
            className: "max-w-36 truncate text-sm font-medium",
            children: attachment.name
          }),
          /* @__PURE__ */ jsx("span", {
            className: cn2("text-xs", attachment.state === "error" ? "text-destructive" : "text-muted-foreground"),
            children: attachment.meta
          })
        ]
      }),
      /* @__PURE__ */ jsx(Fragment, {
        children: attachment.state === "uploading" ? /* @__PURE__ */ jsx(Loader2Icon, {
          "aria-hidden": "true",
          className: cn2("size-4", "animate-spin motion-reduce:animate-none")
        }) : attachment.state === "done" && onRemove ? /* @__PURE__ */ jsx(Button2, {
          type: "button",
          "aria-label": `Remove ${attachment.name}`,
          onClick: () => onRemove(attachment.name),
          variant: "ghost",
          size: "icon",
          children: /* @__PURE__ */ jsx(XIcon, {
            "aria-hidden": "true",
            "data-icon": "inline-start"
          })
        }) : attachment.state === "done" ? /* @__PURE__ */ jsx(CheckIcon, {
          "aria-hidden": "true",
          className: cn2("size-4", "text-success")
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
