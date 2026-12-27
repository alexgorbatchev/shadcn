import {
  cn2
} from "./chunk-sz57pn6b.js";
import {
  wrapControlText
} from "./chunk-311evavt.js";
import {
  useAnalyticsCallback
} from "./chunk-7rgee5rs.js";

// src/components/ToggleGroup.tsx
import { useContext } from "react";
import { Toggle as TogglePrimitive2 } from "@base-ui/react/toggle";
import { ToggleGroup as ToggleGroupPrimitive } from "@base-ui/react/toggle-group";

// src/toggle-group/ToggleGroupContext.ts
import { createContext } from "react";
var ToggleGroupContext = createContext({ spacing: 2 });

// src/components/Toggle.tsx
import { Toggle as TogglePrimitive } from "@base-ui/react/toggle";
import { cva } from "class-variance-authority";
import { jsx } from "react/jsx-runtime";
var toggleVariants2 = cva("group/toggle relative touch-target inline-flex shrink-0 items-center justify-center gap-control-gap rounded-sm border border-transparent text-sm font-medium whitespace-nowrap transition-colors outline-none hover:bg-muted hover:text-foreground focus-visible:ring-(length:--focus-line) focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-background data-disabled:pointer-events-none data-disabled:border-dashed data-disabled:border-muted-foreground data-disabled:text-muted-foreground data-disabled:aria-pressed:bg-muted aria-invalid:border-destructive aria-invalid:ring-destructive aria-pressed:not-aria-invalid:border-primary aria-pressed:bg-primary/15 aria-pressed:text-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 control-text-trim", {
  variants: {
    variant: {
      default: "bg-transparent",
      outline: "border-input bg-transparent hover:bg-muted"
    },
    size: {
      default: "h-control min-w-control px-control-x has-data-[icon=inline-end]:pe-control-icon-x has-data-[icon=inline-start]:ps-control-icon-x",
      sm: "h-control-sm min-w-control-sm px-control-x has-data-[icon=inline-end]:pe-control-sm-icon-x has-data-[icon=inline-start]:ps-control-sm-icon-x [&_svg:not([class*='size-'])]:size-3.5",
      icon: "size-control",
      "icon-sm": "size-control-sm [&_svg:not([class*='size-'])]:size-3.5",
      lg: "h-control-lg min-w-control-lg px-control-x has-data-[icon=inline-end]:pe-control-icon-x has-data-[icon=inline-start]:ps-control-icon-x"
    }
  },
  defaultVariants: { variant: "default", size: "default" }
});
function Toggle2({
  analytics,
  density,
  className,
  variant = "default",
  size = "default",
  children,
  ...props
}) {
  const trackedOnPressedChange = useAnalyticsCallback("Toggle", analytics, { name: "ui.change-request" }, props.onPressedChange);
  return /* @__PURE__ */ jsx(TogglePrimitive, {
    "data-density": density,
    "data-slot": "toggle",
    className: (state) => cn2(toggleVariants2({ variant, size }), typeof className === "function" ? className(state) : className),
    ...props,
    onPressedChange: trackedOnPressedChange,
    children: wrapControlText(children)
  });
}

// src/components/ToggleGroup.tsx
import { jsx as jsx2 } from "react/jsx-runtime";
function ToggleGroup2({
  analytics,
  density,
  className,
  variant,
  size,
  spacing = 2,
  layout = "content",
  itemPadding = "default",
  orientation = "horizontal",
  children,
  style,
  required = false,
  ...props
}) {
  const trackedOnValueChange = useAnalyticsCallback("ToggleGroup", analytics, { name: "ui.change-request" }, props.onValueChange);
  return /* @__PURE__ */ jsx2(ToggleGroupPrimitive, {
    "data-density": density,
    "data-slot": "toggle-group",
    "data-variant": variant,
    "data-size": size,
    "data-spacing": spacing,
    "data-layout": layout,
    orientation,
    style: (state) => ({
      gap: `calc(var(--spacing) * ${spacing})`,
      ...typeof style === "function" ? style(state) : style
    }),
    className: (state) => cn2("[--ag-target-inline:0px] group/toggle-group w-fit flex-row items-center rounded-sm data-[orientation=vertical]:flex-col data-[orientation=vertical]:items-stretch", layout === "fill" && orientation === "horizontal" ? "grid w-full auto-cols-[minmax(max-content,1fr)] grid-flow-col" : "flex", layout === "fill" ? "w-full" : spacing > 0 && orientation === "horizontal" && "max-w-full flex-wrap", typeof className === "function" ? className(state) : className),
    ...props,
    onValueChange: (value, details) => {
      if (required && value.length === 0) {
        details.cancel();
        return;
      }
      trackedOnValueChange(value, details);
    },
    children: /* @__PURE__ */ jsx2(ToggleGroupContext.Provider, {
      value: { variant, size, spacing, layout, itemPadding },
      children
    })
  });
}
function ToggleGroupItem2({
  density,
  className,
  variant = "default",
  size = "default",
  children,
  ...props
}) {
  const context = useContext(ToggleGroupContext);
  return /* @__PURE__ */ jsx2(TogglePrimitive2, {
    "data-density": density,
    "data-slot": "toggle-group-item",
    "data-variant": context.variant ?? variant,
    "data-size": context.size ?? size,
    "data-spacing": context.spacing,
    className: (state) => cn2("shrink-0 group-data-[spacing=0]/toggle-group:rounded-none focus:relative focus:z-10 group-data-[orientation=horizontal]/toggle-group:data-[spacing=0]:first:rounded-s-sm group-data-[orientation=vertical]/toggle-group:data-[spacing=0]:first:rounded-t-sm group-data-[orientation=horizontal]/toggle-group:data-[spacing=0]:last:rounded-e-sm group-data-[orientation=vertical]/toggle-group:data-[spacing=0]:last:rounded-b-sm aria-pressed:z-1 group-data-[orientation=horizontal]/toggle-group:data-[spacing=0]:data-[variant=outline]:not-first:-ms-px group-data-[orientation=vertical]/toggle-group:data-[spacing=0]:data-[variant=outline]:not-first:-mt-px", toggleVariants2({ variant: context.variant ?? variant, size: context.size ?? size }), context.layout === "fill" && "min-w-0", context.itemPadding === "tight" && "px-1 has-data-[icon=inline-end]:pe-1 has-data-[icon=inline-start]:ps-1", typeof className === "function" ? className(state) : className),
    ...props,
    children: wrapControlText(children)
  });
}

export { toggleVariants2, Toggle2, ToggleGroup2, ToggleGroupItem2 };
