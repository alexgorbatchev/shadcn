import {
  useAnalyticsInput
} from "./chunk-7jpsybag.js";
import {
  cn2
} from "./chunk-hfz4zr92.js";
import {
  wrapControlText
} from "./chunk-311evavt.js";
import {
  buttonVariants2
} from "./chunk-9dt4nref.js";
import {
  useAnalyticsCallback
} from "./chunk-5mydsjp3.js";

// src/components/Toolbar.tsx
import { Toolbar as ToolbarPrimitive } from "@base-ui/react/toolbar";
import { jsx } from "react/jsx-runtime";
function Toolbar2({ density, className, variant = "framed", ...props }) {
  return /* @__PURE__ */ jsx(ToolbarPrimitive.Root, {
    "data-density": density,
    "data-slot": "toolbar",
    "data-scroll": "none",
    "data-variant": variant,
    className: (state) => cn2("flex min-w-0 gap-control-gap rounded-sm text-card-foreground data-[orientation=vertical]:flex-col", variant === "framed" && "border border-border bg-card p-1", typeof className === "function" ? className(state) : className),
    ...props
  });
}
var pressedClasses = "aria-pressed:border-primary aria-pressed:bg-primary/15 aria-pressed:text-foreground";
var verticalClasses = "data-[orientation=vertical]:justify-start";
function ToolbarButton2({
  analytics,
  density,
  className,
  variant = "outline",
  children,
  ...props
}) {
  const trackedOnClick = useAnalyticsCallback("ToolbarButton", analytics, { name: "ui.activate" }, props.onClick);
  return /* @__PURE__ */ jsx(ToolbarPrimitive.Button, {
    "data-density": density,
    "data-slot": "toolbar-button",
    "data-variant": variant,
    className: (state) => cn2(buttonVariants2({ variant }), pressedClasses, verticalClasses, "data-disabled:border-dashed data-disabled:border-border data-disabled:bg-transparent data-disabled:text-faint-foreground data-disabled:font-normal", typeof className === "function" ? className(state) : className),
    ...props,
    onClick: trackedOnClick,
    children: wrapControlText(children)
  });
}
function ToolbarLink2({
  analytics,
  density,
  className,
  variant = "outline",
  children,
  ...props
}) {
  const trackedOnClick = useAnalyticsCallback("ToolbarLink", analytics, { name: "ui.activate" }, props.onClick);
  return /* @__PURE__ */ jsx(ToolbarPrimitive.Link, {
    "data-density": density,
    "data-slot": "toolbar-link",
    "data-variant": variant,
    className: (state) => cn2(buttonVariants2({ variant }), verticalClasses, typeof className === "function" ? className(state) : className),
    ...props,
    onClick: trackedOnClick,
    children: wrapControlText(children)
  });
}
function ToolbarInput2({
  analytics,
  density,
  className,
  ...props
}) {
  const analyticsInput = useAnalyticsInput("ToolbarInput", analytics, props);
  return /* @__PURE__ */ jsx(ToolbarPrimitive.Input, {
    "data-density": density,
    "data-slot": "toolbar-input",
    className: (state) => cn2("h-control min-w-0 rounded-sm border border-input bg-secondary px-control-x text-sm text-ellipsis outline-none focus-visible:border-ring focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50", typeof className === "function" ? className(state) : className),
    ...props,
    ...analyticsInput
  });
}
function ToolbarGroup2({ density, className, wrap = false, ...props }) {
  return /* @__PURE__ */ jsx(ToolbarPrimitive.Group, {
    "data-density": density,
    "data-slot": "toolbar-group",
    "data-wrap": wrap ? "" : undefined,
    className: (state) => cn2("flex items-center gap-control-gap data-[orientation=vertical]:flex-col data-[orientation=vertical]:items-stretch", wrap && "flex-wrap justify-start data-[orientation=vertical]:flex-row", typeof className === "function" ? className(state) : className),
    ...props
  });
}
function ToolbarSeparator2({
  density,
  className,
  ...props
}) {
  return /* @__PURE__ */ jsx(ToolbarPrimitive.Separator, {
    "data-density": density,
    "data-slot": "toolbar-separator",
    className: (state) => cn2("shrink-0 self-stretch bg-border data-[orientation=vertical]:mx-1 data-[orientation=vertical]:w-px data-[orientation=horizontal]:my-1 data-[orientation=horizontal]:h-px", typeof className === "function" ? className(state) : className),
    ...props
  });
}

export { Toolbar2, ToolbarButton2, ToolbarLink2, ToolbarInput2, ToolbarGroup2, ToolbarSeparator2 };
