import {
  cn2
} from "./chunk-hfz4zr92.js";
import {
  InputGroup2,
  InputGroupAddon2,
  InputGroupButton2,
  InputGroupInput2
} from "./chunk-gv6eb8g9.js";
import {
  paper
} from "./chunk-4yssm9ne.js";

// src/components/assistant-ui/elements/EmptyStateComposer.tsx
import { useState } from "react";
import { ArrowUpIcon } from "lucide-react";
import { jsx, jsxs } from "react/jsx-runtime";
function EmptyStateComposer2({
  placeholder,
  value,
  defaultValue = "",
  onValueChange,
  onSend,
  className,
  ...props
}) {
  const [draft, setDraft] = useState(defaultValue);
  const currentValue = value ?? draft;
  const isReadOnly = value !== undefined && onValueChange === undefined;
  const canSend = onSend !== undefined && currentValue.trim().length > 0;
  return /* @__PURE__ */ jsx("form", {
    "data-testid": "EmptyStateComposer",
    "data-slot": "empty-state-composer",
    className: cn2(cn2(paper, "flex w-full items-center gap-1 rounded-md p-2"), className),
    onSubmit: (event) => {
      event.preventDefault();
      if (!canSend || onSend === undefined)
        return;
      onSend(currentValue);
      if (value === undefined) {
        setDraft("");
        onValueChange?.("");
      }
    },
    ...props,
    children: /* @__PURE__ */ jsxs(InputGroup2, {
      children: [
        /* @__PURE__ */ jsx(InputGroupInput2, {
          "aria-label": "Message",
          placeholder,
          value: currentValue,
          readOnly: isReadOnly,
          onChange: (event) => {
            const next = event.target.value;
            if (value === undefined)
              setDraft(next);
            onValueChange?.(next);
          }
        }),
        /* @__PURE__ */ jsx(InputGroupAddon2, {
          align: "inline-end",
          children: /* @__PURE__ */ jsx(InputGroupButton2, {
            type: "submit",
            variant: "default",
            "aria-label": "Send",
            disabled: !canSend,
            size: "icon-sm",
            children: /* @__PURE__ */ jsx(ArrowUpIcon, {
              "aria-hidden": "true"
            })
          })
        })
      ]
    })
  });
}

export { EmptyStateComposer2 };
