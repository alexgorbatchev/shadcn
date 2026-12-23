import {
  cn2
} from "./chunk-en44w1pn.js";
import {
  Button2
} from "./chunk-3bh94gze.js";
import {
  Alert2,
  AlertTitle2,
  AlertDescription2
} from "./chunk-g068cvs9.js";
import {
  mono
} from "./chunk-fgmcbtyt.js";

// src/components/assistant-ui/elements/GuardrailNotice.tsx
import { ShieldIcon } from "lucide-react";
import { jsx, jsxs } from "react/jsx-runtime";
function GuardrailNotice2({
  title,
  explanation,
  policy,
  alternatives,
  onPick,
  ...props
}) {
  return /* @__PURE__ */ jsxs(Alert2, {
    "data-testid": "GuardrailNotice",
    ...props,
    children: [
      /* @__PURE__ */ jsxs("div", {
        className: "flex items-center gap-2.5",
        children: [
          /* @__PURE__ */ jsx(ShieldIcon, {
            "aria-hidden": "true",
            className: cn2("size-4", "text-warning", "rounded-sm bg-secondary p-1")
          }),
          /* @__PURE__ */ jsx(AlertTitle2, {
            children: title
          }),
          /* @__PURE__ */ jsx("span", {
            className: cn2(mono, "text-muted-foreground shrink-0"),
            children: policy
          })
        ]
      }),
      /* @__PURE__ */ jsx(AlertDescription2, {
        children: explanation
      }),
      alternatives.length > 0 && /* @__PURE__ */ jsxs("div", {
        className: "flex flex-col gap-1.5",
        children: [
          /* @__PURE__ */ jsx("span", {
            className: cn2(mono, "text-muted-foreground"),
            children: "try instead"
          }),
          alternatives.map((alternative) => onPick ? /* @__PURE__ */ jsx(Button2, {
            type: "button",
            onClick: () => onPick(alternative),
            variant: "ghost",
            align: "start",
            size: "content",
            fullWidth: true,
            children: alternative
          }, alternative) : /* @__PURE__ */ jsx("span", {
            className: "text-muted-foreground -mx-1.5 rounded-lg px-1.5 py-1 text-start text-base",
            children: alternative
          }, alternative))
        ]
      })
    ]
  });
}

export { GuardrailNotice2 };
