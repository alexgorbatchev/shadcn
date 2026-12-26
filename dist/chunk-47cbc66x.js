import {
  InputGroup2,
  InputGroupAddon2,
  InputGroupButton2,
  InputGroupInput2
} from "./chunk-dkk2g9m6.js";
import {
  Toolbar2,
  ToolbarButton2
} from "./chunk-ahdn44rt.js";

// src/components/assistant-ui/elements/MobileComposer.tsx
import { useRef } from "react";
import { ArrowUpIcon, MicIcon, PlusIcon, SparklesIcon, SquareIcon } from "lucide-react";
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
  const toolbar = useRef(null);
  const canSend = !running && value !== "" && onSend !== undefined;
  return /* @__PURE__ */ jsxs("div", {
    "data-testid": "MobileComposer",
    className: "flex w-full max-w-sm flex-col gap-control-gap border-t border-border bg-background p-panel",
    ...props,
    children: [
      !keyboardOpen && actions.length > 0 && /* @__PURE__ */ jsx(Toolbar2, {
        ref: toolbar,
        variant: "plain",
        "aria-label": "Message actions",
        overflowSideOffset: ({ side }) => {
          const row = toolbar.current;
          if (side !== "bottom" || !row?.parentElement)
            return 4;
          return row.parentElement.getBoundingClientRect().bottom - row.getBoundingClientRect().bottom + 4;
        },
        children: actions.map((action) => /* @__PURE__ */ jsxs(ToolbarButton2, {
          focusableWhenDisabled: false,
          disabled: !onAction,
          onClick: () => onAction?.(action),
          children: [
            /* @__PURE__ */ jsx(SparklesIcon, {
              "aria-hidden": "true",
              "data-icon": "inline-start"
            }),
            action
          ]
        }, action))
      }),
      /* @__PURE__ */ jsxs(InputGroup2, {
        children: [
          /* @__PURE__ */ jsx(InputGroupAddon2, {
            align: "inline-start",
            children: /* @__PURE__ */ jsx(InputGroupButton2, {
              variant: "outline",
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
              if (canSend)
                onSend();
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
              (onSend || onStop) && /* @__PURE__ */ jsx(InputGroupButton2, {
                variant: "default",
                size: "icon-sm",
                "aria-label": running ? "Stop" : "Send",
                onClick: running ? onStop : onSend,
                disabled: running ? !onStop : !canSend,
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
      keyboardOpen && canSend && /* @__PURE__ */ jsx("span", {
        className: "text-center text-sm text-muted-foreground",
        children: "return to send"
      })
    ]
  });
}

export { MobileComposer2 };
