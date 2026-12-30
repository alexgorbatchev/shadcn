import {
  cn2
} from "./chunk-0crpymmr.js";
import {
  wrapControlText
} from "./chunk-311evavt.js";
import {
  DensityContext,
  useDensity
} from "./chunk-rjjwytbx.js";
import {
  usePortalContainer2,
  usePortalNode,
  PortalProvider2
} from "./chunk-y27kesza.js";
import {
  useDirection2
} from "./chunk-jpvw9xqy.js";
import {
  useAnalyticsCallback
} from "./chunk-7rgee5rs.js";

// src/components/Button.tsx
import { use, useId } from "react";
import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { cva } from "class-variance-authority";
import { Loader2Icon } from "lucide-react";

// src/components/Tooltip.tsx
import { Tooltip as TooltipPrimitive } from "@base-ui/react/tooltip";
import { jsx, jsxs } from "react/jsx-runtime";
var HORIZONTAL_COLLISION_PADDING = 16;
function TooltipProvider2({ delay = 0, ...props }) {
  return /* @__PURE__ */ jsx(TooltipPrimitive.Provider, {
    "data-slot": "tooltip-provider",
    delay,
    ...props
  });
}
function Tooltip2({
  analytics,
  ...props
}) {
  const trackedOnOpenChange = useAnalyticsCallback("Tooltip", analytics, (open, _details) => ({ name: "ui.open-request", open }), props.onOpenChange);
  return /* @__PURE__ */ jsx(TooltipPrimitive.Root, {
    "data-slot": "tooltip",
    ...props,
    onOpenChange: trackedOnOpenChange
  });
}
function TooltipTrigger2({ ...props }) {
  return /* @__PURE__ */ jsx(TooltipPrimitive.Trigger, {
    "data-slot": "tooltip-trigger",
    ...props
  });
}
function TooltipContent2({
  density,
  className,
  hideArrow = false,
  side = "top",
  sideOffset = 8,
  align = "center",
  alignOffset = 0,
  anchor,
  children,
  ...props
}) {
  const resolvedDensity = useDensity(density);
  const direction = useDirection2();
  const container = usePortalContainer2();
  const portal = usePortalNode();
  return /* @__PURE__ */ jsx(DensityContext.Provider, {
    value: resolvedDensity,
    children: /* @__PURE__ */ jsx(TooltipPrimitive.Portal, {
      container,
      ref: portal.ref,
      children: /* @__PURE__ */ jsx(PortalProvider2, {
        container: portal.node,
        children: /* @__PURE__ */ jsx(TooltipPrimitive.Positioner, {
          positionMethod: container ? "absolute" : "fixed",
          dir: direction,
          anchor,
          align,
          alignOffset,
          side,
          sideOffset,
          collisionPadding: {
            top: 5,
            bottom: 5,
            left: HORIZONTAL_COLLISION_PADDING,
            right: HORIZONTAL_COLLISION_PADDING
          },
          style: { "--tooltip-viewport-gutters": `${2 * HORIZONTAL_COLLISION_PADDING}px` },
          className: "isolate ",
          children: /* @__PURE__ */ jsxs(TooltipPrimitive.Popup, {
            "data-density": resolvedDensity,
            "data-slot": "tooltip-content",
            className: (state) => cn2("inline-flex w-fit max-w-[min(var(--container-xs),calc(100dvw-var(--tooltip-viewport-gutters)),var(--available-width,100dvw))] origin-(--transform-origin) items-center gap-control-gap rounded-md border border-frame-edge shadow-frame bg-popover px-control-x py-control-gap font-sans text-xs wrap-anywhere text-popover-foreground has-data-[slot=kbd]:pe-1.5 **:data-[slot=kbd]:relative **:data-[slot=kbd]:isolate **: **:data-[slot=kbd]:rounded-sm data-[state=delayed-open]:animate-in data-[state=delayed-open]:fade-in-0 data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0", typeof className === "function" ? className(state) : className),
            ...props,
            children: [
              children,
              !hideArrow && /* @__PURE__ */ jsx(TooltipPrimitive.Arrow, {
                className: cn2("h-[7px] w-3", "data-[side=bottom]:-top-[6px] data-[side=top]:-bottom-[6px] data-[side=top]:rotate-180", "data-[side=left]:-right-[8.5px] data-[side=left]:rotate-90", "data-[side=right]:-left-[8.5px] data-[side=right]:-rotate-90", "data-[side=inline-end]:-start-[8.5px] ltr:data-[side=inline-end]:-rotate-90 rtl:data-[side=inline-end]:rotate-90", "data-[side=inline-start]:-end-[8.5px] ltr:data-[side=inline-start]:rotate-90 rtl:data-[side=inline-start]:-rotate-90"),
                children: /* @__PURE__ */ jsxs("svg", {
                  viewBox: "0 0 12 7",
                  className: "block h-full w-full",
                  children: [
                    /* @__PURE__ */ jsx("path", {
                      d: "M0 7 6 1 12 7Z",
                      className: "fill-popover"
                    }),
                    /* @__PURE__ */ jsx("path", {
                      d: "M0 6.5h.5L6 1l5.5 5.5h.5",
                      className: "fill-none stroke-frame-edge"
                    })
                  ]
                })
              })
            ]
          })
        })
      })
    })
  });
}

// src/components/ButtonSizeContext.ts
import { createContext } from "react";
var ButtonSizeContext = createContext(undefined);

// src/components/Button.tsx
import { jsx as jsx2, jsxs as jsxs2, Fragment } from "react/jsx-runtime";
var buttonVariants2 = cva("group/button inline-flex shrink-0 items-center [&>[data-slot=kbd-group]]:ms-auto [&>[data-slot=kbd-group]]:shrink-0 [&>[data-slot=kbd]]:ms-auto [&>[data-slot=kbd]]:shrink-0 rounded-sm border border-transparent text-sm font-medium whitespace-nowrap transition-colors outline-none select-none focus-visible:border-focus focus-visible:ring-(length:--focus-extra) focus-visible:ring-focus disabled:pointer-events-none data-disabled:border-dashed data-disabled:border-muted-foreground data-disabled:bg-transparent data-disabled:text-muted-foreground not-aria-busy:data-disabled:font-normal data-disabled:focus-visible:ring-(length:--focus-line) aria-invalid:border-destructive aria-invalid:focus-visible:field-error-focus [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-[min(1rem,16px)]", {
  variants: {
    truncate: { true: "max-w-full min-w-0" },
    fullWidth: { true: "w-full" },
    align: { start: "justify-start text-start", center: "justify-center", end: "justify-end text-end" },
    variant: {
      plain: "",
      pad: "rounded-none border-border bg-secondary text-secondary-foreground hover:bg-muted data-disabled:border-solid data-disabled:bg-secondary data-disabled:text-muted-foreground",
      default: "bg-primary text-primary-foreground hover:bg-primary/90 focus-visible:border-transparent focus-visible:ring-(length:--focus-line) focus-visible:ring-offset-2 focus-visible:ring-offset-background",
      outline: "border-input bg-background text-foreground hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground aria-[current=page]:border-primary aria-[current=page]:bg-primary/15 aria-[current=page]:focus-visible:ring-(length:--focus-line)",
      secondary: "border-input bg-muted text-foreground hover:bg-[color-mix(in_oklch,var(--muted),var(--foreground)_10%)]",
      ghost: "hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground ",
      destructive: "border-destructive bg-transparent text-destructive hover:bg-destructive hover:text-destructive-foreground focus-visible:border-destructive focus-visible:ring-(length:--focus-line) focus-visible:ring-offset-1 focus-visible:ring-offset-background",
      success: "bg-success text-success-foreground hover:bg-success/90 focus-visible:border-transparent focus-visible:ring-(length:--focus-line) focus-visible:ring-offset-2 focus-visible:ring-offset-background",
      warning: "bg-warning text-warning-foreground hover:bg-warning/90 focus-visible:border-transparent focus-visible:ring-(length:--focus-line) focus-visible:ring-offset-2 focus-visible:ring-offset-background",
      link: "text-primary underline-offset-4 hover:underline in-data-[theme-preset=shadcn]:underline in-data-[theme-preset=signal]:underline"
    },
    hitArea: { control: "", large: "relative touch-target-large" },
    size: {
      content: "relative touch-target h-auto items-start gap-control-gap px-control-x py-[calc((max(var(--ag-control-h),16px)-1cap)/2-1px)] whitespace-normal control-text-trim icon-first-line [--icon-line:1cap]",
      inline: "h-auto gap-1 border-0 p-0 leading-[inherit] focus-visible:ring-0 focus-visible:outline-(length:--focus-line) focus-visible:outline-offset-2 focus-visible:outline-focus focus-visible:outline-solid",
      default: "relative touch-target h-control gap-control-gap px-control-x has-data-[icon=inline-end]:pe-control-icon-x has-data-[icon=inline-start]:ps-control-icon-x control-text-trim",
      xs: "relative touch-target h-control-xs gap-1 rounded-sm px-2 text-xs in-data-[slot=button-group]:rounded-sm has-data-[icon=inline-end]:pe-1.5 has-data-[icon=inline-start]:ps-1.5 [&_svg:not([class*='size-'])]:size-[min(0.75rem,12px)] control-text-trim",
      sm: "relative touch-target h-control-sm gap-1 rounded-sm px-control-x text-sm in-data-[slot=button-group]:rounded-sm has-data-[icon=inline-end]:pe-control-sm-icon-x has-data-[icon=inline-start]:ps-control-sm-icon-x [&_svg:not([class*='size-'])]:size-[min(0.875rem,14px)] control-text-trim",
      lg: "relative touch-target h-control-lg gap-control-gap px-control-x has-data-[icon=inline-end]:pe-control-icon-x has-data-[icon=inline-start]:ps-control-icon-x control-text-trim",
      icon: "relative touch-target size-control",
      "icon-xs": "relative touch-target size-control-xs rounded-sm in-data-[slot=button-group]:rounded-sm [&_svg:not([class*='size-'])]:size-[min(0.75rem,12px)]",
      "icon-sm": "relative touch-target size-control-sm rounded-sm in-data-[slot=button-group]:rounded-sm [&_svg:not([class*='size-'])]:size-[min(0.875rem,14px)]",
      "icon-lg": "relative touch-target size-control-lg"
    }
  },
  compoundVariants: [
    {
      variant: "ghost",
      size: ["icon", "icon-xs", "icon-sm", "icon-lg"],
      className: "data-disabled:border-transparent data-disabled:text-foreground not-aria-busy:data-disabled:opacity-50"
    },
    { variant: "ghost", size: ["content", "default", "xs", "sm", "lg"], className: "border-input" },
    {
      variant: "ghost",
      size: "inline",
      className: "text-primary underline-offset-4 hover:bg-transparent hover:underline in-data-[theme-preset=shadcn]:underline in-data-[theme-preset=signal]:underline"
    }
  ],
  defaultVariants: {
    align: "center",
    variant: "default",
    size: "default"
  }
});
function Button2({
  analytics,
  density,
  className,
  variant = "default",
  size: requestedSize,
  align = "center",
  truncate = false,
  fullWidth = false,
  children,
  disabledReason,
  loading = false,
  hitArea = "control",
  ...props
}) {
  const trackedOnClick = useAnalyticsCallback("Button", analytics, { name: "ui.activate" }, props.onClick);
  const groupSize = use(ButtonSizeContext);
  const size = requestedSize ?? groupSize ?? "default";
  const reasonId = useId();
  const isBlocked = Boolean(disabledReason) || loading;
  const label = truncate ? wrapControlText(children, { truncate: true }) : size === "inline" ? children : wrapControlText(children);
  const button = /* @__PURE__ */ jsxs2(ButtonPrimitive, {
    "data-density": density,
    "data-slot": "button",
    "data-variant": variant,
    "data-size": size,
    className: (state) => cn2(buttonVariants2({ variant, size, align, truncate, fullWidth, hitArea }), loading && "[&>svg:not([data-slot=spinner],[data-icon=inline-end])]:hidden", typeof className === "function" ? className(state) : className),
    ...props,
    disabled: isBlocked || props.disabled,
    focusableWhenDisabled: isBlocked || props.focusableWhenDisabled,
    "aria-busy": loading || props["aria-busy"],
    "aria-describedby": [props["aria-describedby"], disabledReason ? reasonId : undefined].filter(Boolean).join(" ") || undefined,
    onClick: trackedOnClick,
    children: [
      loading && /* @__PURE__ */ jsx2(Loader2Icon, {
        "aria-hidden": "true",
        "data-slot": "spinner",
        className: "animate-spin"
      }),
      label
    ]
  });
  return /* @__PURE__ */ jsxs2(Fragment, {
    children: [
      disabledReason && /* @__PURE__ */ jsx2("span", {
        id: reasonId,
        className: "sr-only",
        children: disabledReason
      }),
      /* @__PURE__ */ jsxs2(Tooltip2, {
        disabled: !disabledReason,
        children: [
          /* @__PURE__ */ jsx2(TooltipTrigger2, {
            render: button,
            closeOnClick: false
          }),
          disabledReason && /* @__PURE__ */ jsx2(TooltipContent2, {
            children: disabledReason
          })
        ]
      })
    ]
  });
}

export { TooltipProvider2, Tooltip2, TooltipTrigger2, TooltipContent2, ButtonSizeContext, buttonVariants2, Button2 };
