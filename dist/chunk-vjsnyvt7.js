import {
  cn2
} from "./chunk-en44w1pn.js";
import {
  mono
} from "./chunk-fgmcbtyt.js";

// src/components/assistant-ui/elements/NumberTicker.tsx
import { jsx, jsxs } from "react/jsx-runtime";
function RollingDigit({ digit }) {
  return /* @__PURE__ */ jsx("span", {
    "data-testid": "RollingDigit",
    className: "inline-flex h-[1.15em] overflow-hidden",
    children: /* @__PURE__ */ jsx("span", {
      className: "flex flex-col transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none",
      style: { transform: `translateY(-${digit * 1.15}em)` },
      children: Array.from({ length: 10 }, (_, i) => /* @__PURE__ */ jsx("span", {
        className: "h-[1.15em] leading-[1.15]",
        children: i
      }, i))
    })
  });
}
function NumberTicker2({ value, label, className, ...props }) {
  const formatted = value.toLocaleString("en-US");
  return /* @__PURE__ */ jsxs("div", {
    "data-testid": "NumberTicker",
    "data-slot": "number-ticker",
    className: cn2(cn2("flex flex-col items-center gap-2.5"), className),
    ...props,
    children: [
      /* @__PURE__ */ jsx("span", {
        className: "flex text-3xl font-medium tracking-tight tabular-nums",
        "aria-hidden": "true",
        children: formatted.split("").map((char, i) => /\d/.test(char) ? /* @__PURE__ */ jsx(RollingDigit, {
          digit: Number(char)
        }, i) : /* @__PURE__ */ jsx("span", {
          className: "h-[1.15em] leading-[1.15]",
          children: char
        }, i))
      }),
      /* @__PURE__ */ jsx("output", {
        "aria-label": label,
        className: "sr-only",
        children: formatted
      }),
      /* @__PURE__ */ jsx("span", {
        "aria-hidden": "true",
        className: cn2(mono, "text-muted-foreground"),
        children: label
      })
    ]
  });
}

export { NumberTicker2 };
