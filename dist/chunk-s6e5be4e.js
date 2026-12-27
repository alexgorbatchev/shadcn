import {
  cn2
} from "./chunk-sz57pn6b.js";

// src/components/Bubble.tsx
import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { cva } from "class-variance-authority";
import { jsx } from "react/jsx-runtime";
function BubbleGroup2({ density, className, ...props }) {
  return /* @__PURE__ */ jsx("div", {
    "data-density": density,
    "data-slot": "bubble-group",
    className: cn2("flex min-w-0 flex-col gap-control-gap", className),
    ...props
  });
}
var bubbleVariants = cva("group/bubble relative flex min-w-0 flex-col gap-1 group-data-[align=end]/message:self-end data-[align=end]:self-end data-[variant=ghost]:max-w-full", {
  variants: {
    maxWidth: {
      default: "max-w-[80%]",
      full: "max-w-full"
    },
    tail: {
      false: "",
      true: "after:pointer-events-none after:absolute after:bottom-0 after:size-2 data-[align=start]:after:-start-2 data-[align=start]:after:[clip-path:polygon(100%_0,100%_100%,0_100%)] rtl:data-[align=start]:after:[clip-path:polygon(0_0,100%_100%,0_100%)] data-[align=end]:after:-end-2 data-[align=end]:after:[clip-path:polygon(0_0,100%_100%,0_100%)] rtl:data-[align=end]:after:[clip-path:polygon(100%_0,100%_100%,0_100%)] data-[align=start]:*:data-[slot=bubble-content]:rounded-es-none data-[align=end]:*:data-[slot=bubble-content]:rounded-ee-none"
    },
    fullWidth: {
      false: "w-fit",
      true: "w-full max-w-full *:data-[slot=bubble-content]:w-full"
    },
    variant: {
      default: "*:data-[slot=bubble-content]:bg-primary *:data-[slot=bubble-content]:text-primary-foreground [&>[data-slot=bubble-content]:is(button,a):hover]:bg-primary/80",
      secondary: "*:data-[slot=bubble-content]:bg-secondary *:data-[slot=bubble-content]:text-secondary-foreground [&>[data-slot=bubble-content]:is(button,a):hover]:bg-[color-mix(in_oklch,var(--secondary),var(--foreground)_5%)]",
      muted: "*:data-[slot=bubble-content]:bg-muted [&>[data-slot=bubble-content]:is(button,a):hover]:bg-[color-mix(in_oklch,var(--muted),var(--foreground)_5%)]",
      tinted: "*:data-[slot=bubble-content]:bg-primary/10 *:data-[slot=bubble-content]:text-foreground [&>[data-slot=bubble-content]:is(button,a):hover]:bg-primary/20",
      outline: "*:data-[slot=bubble-content]:border-border *:data-[slot=bubble-content]:bg-background [&>[data-slot=bubble-content]:is(button,a):hover]:bg-muted [&>[data-slot=bubble-content]:is(button,a):hover]:text-foreground",
      ghost: "*:data-[slot=bubble-content]:rounded-none *:data-[slot=bubble-content]:bg-transparent *:data-[slot=bubble-content]:p-0 [&>[data-slot=bubble-content]:is(button,a):hover]:bg-muted [&>[data-slot=bubble-content]:is(button,a):hover]:text-foreground",
      destructive: "*:data-[slot=bubble-content]:bg-destructive/10 *:data-[slot=bubble-content]:text-destructive [&>[data-slot=bubble-content]:is(button,a):hover]:bg-destructive/20"
    }
  },
  compoundVariants: [
    { tail: true, variant: "default", className: "after:bg-primary" },
    { tail: true, variant: "secondary", className: "after:bg-secondary" },
    { tail: true, variant: "muted", className: "after:bg-muted" },
    { tail: true, variant: "tinted", className: "after:bg-primary/10" },
    { tail: true, variant: "destructive", className: "after:bg-destructive/10" }
  ],
  defaultVariants: { variant: "default", maxWidth: "default", fullWidth: false, tail: false }
});
function Bubble2({
  density,
  variant = "default",
  maxWidth = "default",
  fullWidth = false,
  tail = false,
  align = "start",
  className,
  ...props
}) {
  return /* @__PURE__ */ jsx("div", {
    "data-density": density,
    "data-slot": "bubble",
    "data-variant": variant,
    "data-align": align,
    className: cn2(bubbleVariants({ variant, maxWidth, fullWidth, tail: tail && variant !== "outline" && variant !== "ghost" }), className),
    ...props
  });
}
function BubbleContent2({ density, className, render, ...props }) {
  return useRender({
    defaultTagName: "div",
    props: mergeProps({
      className: cn2("w-fit max-w-full min-w-0 overflow-hidden rounded-sm border border-transparent px-control-x py-control-gap text-sm leading-relaxed wrap-break-word group-data-[align=end]/bubble:self-end [&:is(button)]:text-start [&:is(button,a)]:transition-colors motion-reduce:transition-none [&:is(button,a)]:outline-none [&:is(button,a)]:focus-visible:border-focus [&:is(button,a)]:focus-visible:ring-(length:--focus-extra) [&:is(button,a)]:focus-visible:ring-focus", className)
    }, props),
    render,
    state: { slot: "bubble-content", density }
  });
}
var bubbleReactionsVariants = cva("relative z-10 flex w-fit shrink-0 items-center justify-center gap-1 rounded-sm border border-border bg-muted px-1.5 py-0.5 text-sm ring-2 ring-card has-[button]:p-0", {
  variants: {
    side: {
      top: "order-first -mb-[calc(--spacing(1)+var(--ag-control-gap))]",
      bottom: "order-last -mt-[calc(--spacing(1)+var(--ag-control-gap))]"
    },
    align: { start: "ms-3 self-start", end: "me-3 self-end" }
  },
  defaultVariants: { side: "bottom", align: "end" }
});
function BubbleReactions2({
  density,
  side = "bottom",
  align = "end",
  className,
  ...props
}) {
  return /* @__PURE__ */ jsx("div", {
    "data-density": density,
    "data-slot": "bubble-reactions",
    "data-align": align,
    "data-side": side,
    className: cn2(bubbleReactionsVariants({ side, align }), className),
    ...props
  });
}

export { BubbleGroup2, Bubble2, BubbleContent2, BubbleReactions2 };
