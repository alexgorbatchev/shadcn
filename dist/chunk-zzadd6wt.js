import {
  useDensity
} from "./chunk-e6hk39ev.js";
import {
  cn2
} from "./chunk-sz57pn6b.js";
import {
  useAnalyticsCallback
} from "./chunk-7rgee5rs.js";

// src/components/NumberField.tsx
import { NumberField as NumberFieldPrimitive } from "@base-ui/react/number-field";
import { MinusIcon, PlusIcon, MoveHorizontalIcon } from "lucide-react";
import { jsx } from "react/jsx-runtime";
function NumberField2({
  analytics,
  density,
  className,
  ...props
}) {
  const trackedOnValueCommitted = useAnalyticsCallback("NumberField", analytics, { name: "ui.commit" }, props.onValueCommitted);
  return /* @__PURE__ */ jsx(NumberFieldPrimitive.Root, {
    "data-density": density,
    "data-slot": "number-field",
    className: (state) => cn2("flex min-w-0 flex-col gap-field-gap", typeof className === "function" ? className(state) : className),
    ...props,
    onValueCommitted: trackedOnValueCommitted
  });
}
function NumberFieldGroup2({
  density,
  className,
  ...props
}) {
  return /* @__PURE__ */ jsx(NumberFieldPrimitive.Group, {
    "data-density": density,
    "data-slot": "number-field-group",
    className: (state) => cn2("group/number-field flex h-control min-w-0 items-stretch rounded-sm border border-input bg-field text-foreground transition-colors data-readonly:not-data-disabled:not-focus-within:border-border data-readonly:not-data-disabled:bg-muted focus-within:border-focus focus-within:ring-(length:--focus-extra) focus-within:ring-focus data-disabled:border-dashed data-disabled:border-muted-foreground data-disabled:bg-transparent data-disabled:text-muted-foreground motion-reduce:transition-none", typeof className === "function" ? className(state) : className),
    ...props
  });
}
function NumberFieldInput2({
  density,
  className,
  ...props
}) {
  return /* @__PURE__ */ jsx(NumberFieldPrimitive.Input, {
    "data-density": density,
    "data-slot": "number-field-input",
    className: (state) => cn2("min-w-0 flex-1 bg-transparent px-control-x text-start group-has-data-[slot=number-field-decrement]/number-field:text-center text-base text-ellipsis tabular-nums outline-none placeholder:text-faint-foreground disabled:cursor-not-allowed", typeof className === "function" ? className(state) : className),
    ...props
  });
}
function NumberFieldDecrement2({
  density,
  className,
  children = /* @__PURE__ */ jsx(MinusIcon, {}),
  ...props
}) {
  return /* @__PURE__ */ jsx(NumberFieldPrimitive.Decrement, {
    "data-density": density,
    "data-slot": "number-field-decrement",
    className: (state) => cn2("flex w-control shrink-0 items-center justify-center rounded-s-sm border-e border-input bg-muted outline-none enabled:cursor-pointer enabled:hover:bg-accent focus-visible:z-10 focus-visible:ring-(length:--focus-line) focus-visible:ring-focus disabled:pointer-events-none disabled:bg-transparent disabled:text-muted-foreground group-data-disabled/number-field:border-transparent [&_svg]:size-3.5", typeof className === "function" ? className(state) : className),
    ...props,
    children
  });
}
function NumberFieldIncrement2({
  density,
  className,
  children = /* @__PURE__ */ jsx(PlusIcon, {}),
  ...props
}) {
  return /* @__PURE__ */ jsx(NumberFieldPrimitive.Increment, {
    "data-density": density,
    "data-slot": "number-field-increment",
    className: (state) => cn2("flex w-control shrink-0 items-center justify-center rounded-e-sm border-s border-input bg-muted outline-none enabled:cursor-pointer enabled:hover:bg-accent focus-visible:z-10 focus-visible:ring-(length:--focus-line) focus-visible:ring-focus disabled:pointer-events-none disabled:bg-transparent disabled:text-muted-foreground group-data-disabled/number-field:border-transparent [&_svg]:size-3.5", typeof className === "function" ? className(state) : className),
    ...props,
    children
  });
}
function NumberFieldScrubArea2({
  density,
  className,
  ...props
}) {
  return /* @__PURE__ */ jsx(NumberFieldPrimitive.ScrubArea, {
    "data-density": density,
    "data-slot": "number-field-scrub-area",
    className: (state) => cn2("flex w-fit cursor-ew-resize items-center gap-control-gap text-sm font-medium", typeof className === "function" ? className(state) : className),
    ...props
  });
}
function NumberFieldScrubAreaCursor2({
  density,
  className,
  children = /* @__PURE__ */ jsx(MoveHorizontalIcon, {}),
  ...props
}) {
  const resolvedDensity = useDensity(density);
  return /* @__PURE__ */ jsx(NumberFieldPrimitive.ScrubAreaCursor, {
    "data-density": resolvedDensity,
    "data-slot": "number-field-scrub-area-cursor",
    className: (state) => cn2("z-50 font-sans text-sm text-foreground [&_svg]:size-5", typeof className === "function" ? className(state) : className),
    ...props,
    children
  });
}

export { NumberField2, NumberFieldGroup2, NumberFieldInput2, NumberFieldDecrement2, NumberFieldIncrement2, NumberFieldScrubArea2, NumberFieldScrubAreaCursor2 };
