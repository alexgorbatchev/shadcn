import {
  cn2
} from "./chunk-sz57pn6b.js";
import {
  Button2
} from "./chunk-p1sd2xb7.js";
import {
  Field2,
  FieldLabel2
} from "./chunk-zqrp9r1n.js";
import {
  IconText2
} from "./chunk-myx0vqft.js";
import {
  Textarea2
} from "./chunk-bke20pwk.js";
import {
  useReceiptFocus
} from "./chunk-vxvaaptq.js";
import {
  card
} from "./chunk-fw9zexth.js";

// src/components/assistant-ui/elements/EditMessage.tsx
import { useId } from "react";
import { AlertTriangleIcon, ArrowUpIcon, XIcon } from "lucide-react";
import { jsx, jsxs } from "react/jsx-runtime";
function EditMessage2({
  value,
  discardedReplies,
  editing,
  onValueChange,
  onSave,
  onCancel,
  onStartEdit,
  onFocusCapture,
  onBlurCapture,
  ...props
}) {
  const inputId = useId();
  const { receiptRef, focusHandlers } = useReceiptFocus({ onFocusCapture, onBlurCapture });
  if (!editing) {
    return /* @__PURE__ */ jsx("div", {
      "data-testid": "EditMessage",
      className: "flex w-full max-w-sm justify-end",
      ...props,
      ...focusHandlers,
      children: /* @__PURE__ */ jsx(Button2, {
        ref: (element) => {
          receiptRef.current = element;
        },
        size: "content",
        align: "start",
        variant: "secondary",
        disabled: !onStartEdit,
        onClick: onStartEdit,
        children: value
      })
    });
  }
  return /* @__PURE__ */ jsxs("div", {
    "data-testid": "EditMessage",
    "data-slot": "edit-message",
    "data-scroll": "none",
    className: cn2(card, "max-w-sm gap-2"),
    ...props,
    ...focusHandlers,
    children: [
      /* @__PURE__ */ jsxs(Field2, {
        children: [
          /* @__PURE__ */ jsx(FieldLabel2, {
            htmlFor: inputId,
            children: "Edit your message"
          }),
          /* @__PURE__ */ jsx(Textarea2, {
            ref: (element) => {
              receiptRef.current = element;
            },
            id: inputId,
            value,
            readOnly: !onValueChange,
            onChange: (event) => onValueChange?.(event.target.value),
            rows: 2
          })
        ]
      }),
      discardedReplies > 0 && /* @__PURE__ */ jsxs(IconText2, {
        render: /* @__PURE__ */ jsx("p", {}),
        inline: false,
        className: "text-sm text-warning",
        startEnhancer: /* @__PURE__ */ jsx(AlertTriangleIcon, {
          "aria-hidden": "true",
          className: "size-4"
        }),
        children: [
          "sending discards ",
          discardedReplies,
          " ",
          discardedReplies === 1 ? "reply" : "replies"
        ]
      }),
      /* @__PURE__ */ jsxs("div", {
        className: "flex flex-wrap justify-end gap-control-gap",
        children: [
          /* @__PURE__ */ jsxs(Button2, {
            variant: "outline",
            disabled: !onCancel,
            onClick: onCancel,
            children: [
              /* @__PURE__ */ jsx(XIcon, {
                "aria-hidden": "true",
                "data-icon": "inline-start"
              }),
              "Cancel"
            ]
          }),
          /* @__PURE__ */ jsxs(Button2, {
            disabled: !onSave,
            onClick: onSave,
            children: [
              /* @__PURE__ */ jsx(ArrowUpIcon, {
                "aria-hidden": "true",
                "data-icon": "inline-start"
              }),
              "Send"
            ]
          })
        ]
      })
    ]
  });
}

export { EditMessage2 };
