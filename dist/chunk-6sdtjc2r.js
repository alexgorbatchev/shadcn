import {
  cn2
} from "./chunk-0crpymmr.js";

// src/components/Empty.tsx
import { cva } from "class-variance-authority";
import { jsx } from "react/jsx-runtime";
function Empty2({ density, className, ...props }) {
  return /* @__PURE__ */ jsx("div", {
    "data-density": density,
    "data-slot": "empty",
    className: cn2("flex w-full min-w-0 flex-1 flex-col items-center justify-center gap-panel rounded-md border-dashed p-panel text-center text-balance", className),
    ...props
  });
}
function EmptyHeader2({ density, className, ...props }) {
  return /* @__PURE__ */ jsx("div", {
    "data-density": density,
    "data-slot": "empty-header",
    className: cn2("flex max-w-sm flex-col items-center gap-2", className),
    ...props
  });
}
var emptyMediaVariants = cva("mb-2 flex shrink-0 items-center justify-center [&_svg]:pointer-events-none [&_svg]:shrink-0", {
  variants: {
    variant: {
      default: "bg-transparent",
      icon: "flex size-8 shrink-0 items-center justify-center rounded-sm bg-muted text-foreground [&_svg:not([class*='size-'])]:size-4"
    }
  },
  defaultVariants: {
    variant: "default"
  }
});
function EmptyMedia2({ density, className, variant = "default", ...props }) {
  return /* @__PURE__ */ jsx("div", {
    "data-density": density,
    "data-slot": "empty-icon",
    "data-variant": variant,
    className: cn2(emptyMediaVariants({ variant, className })),
    ...props
  });
}
function EmptyTitle2({ density, className, ...props }) {
  return /* @__PURE__ */ jsx("div", {
    "data-density": density,
    "data-slot": "empty-title",
    className: cn2("text-sm font-medium tracking-tight", className),
    ...props
  });
}
function EmptyDescription2({ density, className, ...props }) {
  return /* @__PURE__ */ jsx("div", {
    "data-density": density,
    "data-slot": "empty-description",
    className: cn2("text-sm/relaxed text-muted-foreground [&>a]:underline [&>a]:underline-offset-4 [&>a:hover]:text-primary", className),
    ...props
  });
}
function EmptyContent2({ density, className, ...props }) {
  return /* @__PURE__ */ jsx("div", {
    "data-density": density,
    "data-slot": "empty-content",
    className: cn2("flex w-full max-w-sm min-w-0 flex-col items-center gap-2.5 text-sm text-balance", className),
    ...props
  });
}

export { Empty2, EmptyHeader2, EmptyMedia2, EmptyTitle2, EmptyDescription2, EmptyContent2 };
