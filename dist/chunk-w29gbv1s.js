import {
  cn2
} from "./chunk-hfz4zr92.js";
import {
  Button2
} from "./chunk-j96rq7kq.js";
import {
  Alert2,
  AlertTitle2,
  AlertDescription2
} from "./chunk-q7ar6bwz.js";
import {
  RowIcon
} from "./chunk-e1zc67xj.js";
import {
  mono
} from "./chunk-4yssm9ne.js";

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
        className: "flex items-start gap-2",
        children: [
          /* @__PURE__ */ jsx(RowIcon, {
            children: /* @__PURE__ */ jsx(ShieldIcon, {
              "aria-hidden": "true",
              className: "size-4 text-warning"
            })
          }),
          /* @__PURE__ */ jsx(AlertTitle2, {
            children: title
          }),
          /* @__PURE__ */ jsx("span", {
            className: cn2(mono, "ms-auto shrink-0 text-muted-foreground"),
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
