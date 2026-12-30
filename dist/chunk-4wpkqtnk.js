import {
  ButtonSizeContext
} from "./chunk-9b8pb1x0.js";
import {
  cn2
} from "./chunk-0crpymmr.js";
import {
  wrapControlText
} from "./chunk-311evavt.js";
import {
  Separator2
} from "./chunk-3s49awc5.js";

// src/components/ButtonGroup.tsx
import { use } from "react";

// src/components/ButtonGroupOrientationContext.ts
import { createContext } from "react";
var ButtonGroupOrientationContext = createContext("horizontal");

// src/components/ButtonGroup.tsx
import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { cva } from "class-variance-authority";
import { jsx } from "react/jsx-runtime";
var buttonGroupVariants2 = cva([
  "flex w-fit items-stretch [--ag-target-inline:0px] *:focus-visible:relative *:focus-visible:z-10 has-[>[data-slot=button-group]]:gap-2 has-[select[aria-hidden=true]:last-child]:[&>[data-slot=select-trigger]:last-of-type]:rounded-e-sm [&>[data-slot=select-trigger]:not([class*='w-'])]:w-fit [&>input]:flex-1",
  "[&>[data-slot]:focus-visible:not([aria-invalid=true])]:outline-(length:--focus-line) [&>[data-slot]:focus-visible:not([aria-invalid=true])]:outline-solid [&>[data-slot]:focus-visible:not([aria-invalid=true])]:outline-focus [&>[data-slot]:focus-visible:not([aria-invalid=true])]:outline-offset-1",
  "[&>[data-slot]:focus-visible:not([aria-invalid=true]):not([data-variant=destructive])]:border-transparent",
  "[&>[data-slot]:focus-visible:not([aria-invalid=true])]:ring-4 [&>[data-slot]:focus-visible:not([aria-invalid=true])]:ring-background [&>[data-slot]:focus-visible:not([aria-invalid=true])]:ring-offset-0"
], {
  variants: {
    layout: {
      content: "",
      equal: "grid w-full grid-flow-col auto-cols-fr data-[orientation=vertical]:grid-flow-row"
    },
    orientation: {
      horizontal: "*:data-slot:rounded-e-none [&>[data-slot]:not(:has(~[data-slot]))]:rounded-e-sm! [&>[data-slot]~[data-slot]]:rounded-s-none [&>[data-slot]~[data-slot]]:border-s-0",
      vertical: "flex-col *:data-slot:rounded-b-none [&>[data-slot]:not(:has(~[data-slot]))]:rounded-b-sm! [&>[data-slot]~[data-slot]]:rounded-t-none [&>[data-slot]~[data-slot]]:border-t-0"
    }
  },
  defaultVariants: {
    orientation: "horizontal"
  }
});
function ButtonGroup2({
  density,
  className,
  orientation,
  layout = "content",
  size,
  ...props
}) {
  const group = /* @__PURE__ */ jsx(ButtonGroupOrientationContext, {
    value: orientation ?? "horizontal",
    children: /* @__PURE__ */ jsx("div", {
      role: "group",
      "data-density": density,
      "data-slot": "button-group",
      "data-orientation": orientation,
      className: cn2(buttonGroupVariants2({ orientation, layout }), className),
      ...props
    })
  });
  return size ? /* @__PURE__ */ jsx(ButtonSizeContext, {
    value: size,
    children: group
  }) : group;
}
function ButtonGroupText2({ density, className, render, children, ...props }) {
  return useRender({
    defaultTagName: "div",
    props: mergeProps({
      className: cn2("flex min-h-control items-center justify-center gap-2 rounded-sm border bg-muted px-control-x text-sm font-medium [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 control-text-trim", className),
      children: wrapControlText(children)
    }, props),
    render,
    state: {
      density,
      slot: "button-group-text"
    }
  });
}
function ButtonGroupSeparator2({
  density,
  className,
  orientation,
  ...props
}) {
  const groupOrientation = use(ButtonGroupOrientationContext);
  return /* @__PURE__ */ jsx(Separator2, {
    "data-density": density,
    "data-slot": "button-group-separator",
    orientation: orientation ?? (groupOrientation === "vertical" ? "horizontal" : "vertical"),
    className: (state) => cn2("relative self-stretch bg-input data-[orientation=horizontal]:mx-px data-[orientation=horizontal]:w-auto data-[orientation=vertical]:my-px data-[orientation=vertical]:h-auto", typeof className === "function" ? className(state) : className),
    ...props
  });
}

export { buttonGroupVariants2, ButtonGroup2, ButtonGroupText2, ButtonGroupSeparator2 };
