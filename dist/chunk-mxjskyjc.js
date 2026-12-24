import {
  Button2
} from "./chunk-p1sd2xb7.js";
import {
  InputGroup2,
  InputGroupAddon2,
  InputGroupInput2
} from "./chunk-4n6s24ar.js";

// src/components/assistant-ui/elements/MobileComposer.tsx
import { ArrowUpIcon, MicIcon, PlusIcon, SquareIcon } from "lucide-react";
import { jsx, jsxs } from "react/jsx-runtime";
function MobileComposer2({
  value,
  keyboardOpen,
  running,
  actions,
  onAction,
  onAttach,
  onValueChange,
  onSend,
  onStop,
  onFocus,
  ...props
}) {
  return /* @__PURE__ */ jsxs("div", {
    "data-testid": "MobileComposer",
    className: "flex w-full max-w-sm flex-col gap-control-gap border-t border-border bg-background p-panel",
    ...props,
    children: [
      !keyboardOpen && /* @__PURE__ */ jsx("div", {
        className: "flex gap-control-gap overflow-x-auto",
        children: actions.map((action) => /* @__PURE__ */ jsx(Button2, {
          variant: "outline",
          size: "sm",
          disabled: !onAction,
          onClick: () => onAction?.(action),
          children: action
        }, action))
      }),
      /* @__PURE__ */ jsxs(InputGroup2, {
        children: [
          /* @__PURE__ */ jsx(InputGroupAddon2, {
            align: "inline-start",
            children: /* @__PURE__ */ jsx(Button2, {
              variant: "ghost",
              size: "icon-sm",
              "aria-label": "Add an attachment",
              disabled: !onAttach,
              onClick: onAttach,
              children: /* @__PURE__ */ jsx(PlusIcon, {
                "aria-hidden": "true"
              })
            })
          }),
          /* @__PURE__ */ jsx(InputGroupInput2, {
            value,
            readOnly: !onValueChange,
            onChange: (event) => onValueChange?.(event.target.value),
            onFocus,
            onKeyDown: (event) => {
              if (event.defaultPrevented || event.key !== "Enter" || event.shiftKey || event.nativeEvent.isComposing || event.nativeEvent.keyCode === 229)
                return;
              event.preventDefault();
              if (!running && value !== "")
                onSend?.();
            },
            placeholder: "Message",
            "aria-label": "Message"
          }),
          /* @__PURE__ */ jsxs(InputGroupAddon2, {
            align: "inline-end",
            children: [
              value === "" && /* @__PURE__ */ jsx(MicIcon, {
                "aria-hidden": "true"
              }),
              (onSend || onStop) && /* @__PURE__ */ jsx(Button2, {
                size: "icon-sm",
                "aria-label": running ? "Stop" : "Send",
                onClick: running ? onStop : onSend,
                disabled: running ? !onStop : !onSend || value === "",
                children: running ? /* @__PURE__ */ jsx(SquareIcon, {
                  "aria-hidden": "true"
                }) : /* @__PURE__ */ jsx(ArrowUpIcon, {
                  "aria-hidden": "true"
                })
              })
            ]
          })
        ]
      }),
      keyboardOpen && /* @__PURE__ */ jsx("span", {
        className: "text-center text-sm text-muted-foreground",
        children: "return to send"
      })
    ]
  });
}

export { MobileComposer2 };
