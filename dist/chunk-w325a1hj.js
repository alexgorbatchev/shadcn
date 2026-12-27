import {
  cn2
} from "./chunk-sz57pn6b.js";
import {
  wrapControlText
} from "./chunk-311evavt.js";

// src/components/Badge.tsx
import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { cva } from "class-variance-authority";
var badgeVariants2 = cva("group/badge inline-flex w-fit items-center justify-center gap-1 overflow-hidden rounded-sm border border-transparent px-tag-x text-xs font-medium transition-colors outline-none focus-visible:border-focus focus-visible:ring-(length:--focus-extra) focus-visible:ring-focus has-data-[icon=inline-end]:pe-1.5 has-data-[icon=inline-start]:ps-1.5 aria-invalid:border-destructive aria-invalid:focus-visible:field-error-focus [&>svg]:pointer-events-none [&>svg]:size-3! control-text-trim", {
  variants: {
    variant: {
      default: "bg-primary text-primary-foreground [a]:hover:bg-primary/80",
      secondary: "bg-secondary text-secondary-foreground [a]:hover:bg-secondary/80",
      destructive: "bg-destructive text-destructive-foreground focus-visible:ring-destructive [a]:hover:bg-destructive/80",
      outline: "border-border font-normal text-muted-foreground [a]:hover:bg-muted [a]:hover:text-foreground",
      ghost: "hover:bg-muted hover:text-muted-foreground ",
      success: "bg-success text-success-foreground",
      warning: "bg-warning text-warning-foreground",
      link: "text-primary underline-offset-4 hover:underline"
    },
    wrap: {
      false: "h-tag shrink-0 py-0 whitespace-nowrap",
      true: "h-auto min-h-tag max-w-full shrink flex-wrap justify-start py-1 text-start leading-snug whitespace-normal break-words"
    },
    tone: {
      default: "",
      warning: ""
    }
  },
  compoundVariants: [
    {
      variant: "outline",
      wrap: true,
      className: "px-2"
    },
    {
      variant: "outline",
      tone: "warning",
      className: "border-warning/50 bg-[color-mix(in_srgb,var(--warning)_8%,var(--card))] text-warning [a]:hover:bg-[color-mix(in_srgb,var(--warning)_15%,var(--card))] [a]:hover:text-warning"
    },
    {
      variant: "warning",
      wrap: true,
      className: "px-2"
    }
  ],
  defaultVariants: {
    variant: "default",
    wrap: false,
    tone: "default"
  }
});
function fillStyle(color) {
  return { "--fill-color": color };
}
function Badge2({
  density,
  className,
  variant = "default",
  wrap = false,
  tone = "default",
  color,
  render,
  children,
  ...props
}) {
  return useRender({
    defaultTagName: "span",
    props: mergeProps({
      className: cn2(badgeVariants2({ variant: color === undefined ? variant : null, wrap, tone }), color !== undefined && "color-fill", className),
      style: color === undefined ? undefined : fillStyle(color),
      children: wrapControlText(children)
    }, props),
    render,
    state: {
      slot: "badge",
      variant,
      wrap,
      tone: tone === "default" ? undefined : tone,
      density
    }
  });
}

export { badgeVariants2, Badge2 };
