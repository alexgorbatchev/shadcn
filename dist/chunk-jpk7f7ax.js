import {
  cn2
} from "./chunk-0crpymmr.js";
import {
  Button2
} from "./chunk-9b8pb1x0.js";
import {
  DecorativeSpinner
} from "./chunk-ra5jybhd.js";
import {
  IconSlot2
} from "./chunk-hf8tp1xr.js";
import {
  Progress2
} from "./chunk-8cq25d5m.js";
import {
  field
} from "./chunk-fw9zexth.js";

// src/components/assistant-ui/elements/ComposerAttachmentChip.tsx
import { CheckIcon, FileArchiveIcon, FileImageIcon, FileTextIcon, XIcon } from "lucide-react";
import { jsx, jsxs, Fragment } from "react/jsx-runtime";
function ComposerAttachmentChip2({ attachment, onRemove, ...props }) {
  const AttachmentGlyph = ATTACHMENT_ICONS[attachment.kind ?? "text"];
  return /* @__PURE__ */ jsxs("div", {
    "data-testid": "ComposerAttachmentChip",
    "data-slot": "composer-attachment",
    "data-state": attachment.state,
    role: attachment.state === "error" ? "alert" : undefined,
    className: cn2(field, "relative flex items-start gap-2 overflow-hidden rounded-sm px-control-x py-1.5"),
    ...props,
    children: [
      /* @__PURE__ */ jsxs("span", {
        className: "flex min-w-0 flex-1 items-start gap-2",
        children: [
          /* @__PURE__ */ jsx(IconSlot2, {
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
        children: attachment.state === "uploading" ? /* @__PURE__ */ jsx(IconSlot2, {
          text: "sm",
          children: /* @__PURE__ */ jsx(DecorativeSpinner, {})
        }) : attachment.state === "done" && onRemove ? /* @__PURE__ */ jsx(Button2, {
          type: "button",
          "aria-label": `Remove ${attachment.name}`,
          onClick: () => onRemove(attachment.name),
          variant: "ghost",
          size: "icon-sm",
          className: "self-center",
          children: /* @__PURE__ */ jsx(XIcon, {
            "aria-hidden": "true"
          })
        }) : attachment.state === "done" ? /* @__PURE__ */ jsx(IconSlot2, {
          text: "sm",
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
