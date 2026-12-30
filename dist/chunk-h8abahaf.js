import {
  cn2
} from "./chunk-0crpymmr.js";

// src/components/Alert.tsx
import { cva } from "class-variance-authority";
import { jsx } from "react/jsx-runtime";
var alertVariants = cva([
  "group/alert relative grid w-full grid-cols-[1fr] gap-x-2 gap-y-0.5 rounded-md border p-panel text-start text-sm",
  "has-[>svg]:grid-cols-[auto_1fr] has-[>[data-slot=alert-action]]:grid-cols-[1fr_auto] has-[>svg]:has-[>[data-slot=alert-action]]:grid-cols-[auto_1fr_auto]",
  "has-[>svg]:*:data-[slot=alert-title]:col-start-2 has-[>svg]:*:data-[slot=alert-description]:col-start-2",
  "icon-first-line *:[svg]:col-start-1 *:[svg]:row-start-1 has-[>[data-slot=alert-title]]:has-[>[data-slot=alert-description]]:*:[svg]:row-[1/3]",
  "has-[>[data-slot=alert-action]]:*:data-[slot=alert-description]:col-end-[-2]",
  "*:data-[slot=alert-actions]:col-span-full has-[>svg]:*:data-[slot=alert-actions]:col-start-2",
  "*:[svg]:text-current *:[svg:not([class*='size-'])]:size-4"
].join(" "), {
  variants: {
    variant: {
      default: "text-card-foreground [--alert-tone:var(--color-foreground)] [--alert-on-tone:var(--color-background)]",
      success: "text-success [--alert-tone:var(--color-success)] [--alert-on-tone:var(--color-success-foreground)] *:data-[slot=alert-description]:text-current",
      warning: "text-warning [--alert-tone:var(--color-warning)] [--alert-on-tone:var(--color-warning-foreground)] *:data-[slot=alert-description]:text-current",
      info: "text-primary [--alert-tone:var(--color-primary)] [--alert-on-tone:var(--color-primary-foreground)] *:data-[slot=alert-description]:text-current",
      destructive: "text-destructive [--alert-tone:var(--color-destructive)] [--alert-on-tone:var(--color-destructive-foreground)] *:data-[slot=alert-description]:text-current"
    },
    appearance: {
      tint: "border-(--alert-tone)/40 bg-[color-mix(in_srgb,var(--alert-tone)_8%,var(--card))]",
      outline: "border-(--alert-tone) bg-transparent",
      solid: "border-(--alert-tone) bg-(--alert-tone) text-(color:--alert-on-tone) *:data-[slot=alert-description]:text-current [&>[data-slot]_a:hover]:text-current"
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
    className: cn2("font-medium [&_a]:underline [&_a]:underline-offset-3 [&_a]:hover:text-foreground", className),
    ...props
  });
}
function AlertDescription2({ density, className, ...props }) {
  return /* @__PURE__ */ jsx("div", {
    "data-density": density,
    "data-slot": "alert-description",
    className: cn2("col-span-full text-sm text-pretty text-muted-foreground [&_a]:underline [&_a]:underline-offset-3 [&_a]:hover:text-foreground [&_p:not(:last-child)]:mb-4", className),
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
