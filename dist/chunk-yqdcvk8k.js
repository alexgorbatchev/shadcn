import {
  cn2
} from "./chunk-sz57pn6b.js";

// src/components/Alert.tsx
import { cva } from "class-variance-authority";
import { jsx } from "react/jsx-runtime";
var alertVariants = cva([
  "group/alert relative grid w-full grid-cols-[1fr] gap-x-2 gap-y-0.5 rounded-sm border p-panel text-start text-sm",
  "has-[>svg]:grid-cols-[auto_1fr] has-data-[slot=alert-action]:grid-cols-[1fr_auto] has-[>svg]:has-data-[slot=alert-action]:grid-cols-[auto_1fr_auto]",
  "*:[svg]:relative *:[svg]:top-[0.5lh] *:[svg]:col-start-1 *:[svg]:row-start-1 *:[svg]:-translate-y-1/2 *:[svg]:self-start not-has-[>[data-slot=alert-actions]]:has-data-[slot=alert-title]:has-data-[slot=alert-description]:*:[svg]:row-span-2",
  "has-[>[data-slot=alert-action]]:*:data-[slot=alert-description]:col-end-[-2]",
  "has-[>[data-slot=alert-actions]]:has-[>[data-slot=alert-title]]:has-[>[data-slot=alert-description]]:*:[svg]:row-[1/3]",
  "has-[>[data-slot=alert-actions]]:not-has-[>svg]:*:data-[slot=alert-title]:col-start-1 has-[>[data-slot=alert-actions]]:not-has-[>svg]:*:data-[slot=alert-description]:col-start-1",
  "*:data-[slot=alert-actions]:col-span-full has-[>svg]:*:data-[slot=alert-actions]:col-start-2",
  "*:[svg]:text-current *:[svg:not([class*='size-'])]:size-4"
].join(" "), {
  variants: {
    variant: {
      default: "text-card-foreground [--alert-tone:var(--color-foreground)]",
      success: "text-success [--alert-tone:var(--color-success)] *:data-[slot=alert-description]:text-current",
      warning: "text-warning [--alert-tone:var(--color-warning)] *:data-[slot=alert-description]:text-current",
      info: "text-primary [--alert-tone:var(--color-primary)] *:data-[slot=alert-description]:text-current",
      destructive: "text-destructive [--alert-tone:var(--color-destructive)] *:data-[slot=alert-description]:text-current"
    },
    appearance: {
      tint: "border-(--alert-tone)/40 bg-[color-mix(in_srgb,var(--alert-tone)_8%,var(--card))]",
      outline: "border-(--alert-tone) bg-transparent"
    }
  },
  compoundVariants: [
    {
      variant: "default",
      appearance: "tint",
      className: "border-border bg-[color-mix(in_srgb,var(--alert-tone)_4%,var(--card))]"
    },
    { variant: "default", appearance: "outline", className: "border-border" }
  ],
  defaultVariants: {
    variant: "default",
    appearance: "tint"
  }
});
function Alert2({ density, className, variant, appearance, ...props }) {
  return /* @__PURE__ */ jsx("div", {
    "data-density": density,
    "data-slot": "alert",
    "data-appearance": appearance ?? "tint",
    role: "alert",
    className: cn2(alertVariants({ variant, appearance }), className),
    ...props
  });
}
function AlertTitle2({ density, className, ...props }) {
  return /* @__PURE__ */ jsx("div", {
    "data-density": density,
    "data-slot": "alert-title",
    className: cn2("font-medium group-has-[>svg]/alert:col-start-2 [&_a]:underline [&_a]:underline-offset-3 [&_a]:hover:text-foreground", className),
    ...props
  });
}
function AlertDescription2({ density, className, ...props }) {
  return /* @__PURE__ */ jsx("div", {
    "data-density": density,
    "data-slot": "alert-description",
    className: cn2("col-span-full text-sm text-pretty text-muted-foreground group-has-[>svg]/alert:col-start-2 [&_a]:underline [&_a]:underline-offset-3 [&_a]:hover:text-foreground [&_p:not(:last-child)]:mb-4", className),
    ...props
  });
}
function AlertAction2({ density, className, ...props }) {
  return /* @__PURE__ */ jsx("div", {
    "data-density": density,
    "data-slot": "alert-action",
    className: cn2("col-end-[-1] row-start-1 flex h-[1lh] items-center justify-self-end", className),
    ...props
  });
}
function AlertActions2({ density, className, ...props }) {
  return /* @__PURE__ */ jsx("div", {
    "data-density": density,
    "data-slot": "alert-actions",
    className: cn2("mt-control-gap flex min-w-0 flex-wrap items-center gap-control-gap empty:hidden", className),
    ...props
  });
}

export { Alert2, AlertTitle2, AlertDescription2, AlertAction2, AlertActions2 };
