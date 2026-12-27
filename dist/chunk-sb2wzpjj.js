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
  cn2
} from "./chunk-sz57pn6b.js";
import {
  wrapControlText
} from "./chunk-311evavt.js";
import {
  useAnalyticsCallback
} from "./chunk-7rgee5rs.js";

// src/components/Select.tsx
import { Select as SelectPrimitive } from "@base-ui/react/select";
import { useDirection } from "@base-ui/react/direction-provider";
import { ChevronDownIcon, CheckIcon, ChevronUpIcon } from "lucide-react";
import { jsx, jsxs } from "react/jsx-runtime";
function Select2({
  analytics,
  ...props
}) {
  const onValueChange = useAnalyticsCallback("Select", analytics, { name: "ui.change-request" }, props.onValueChange);
  const onOpenChange = useAnalyticsCallback("Select", analytics, (open, _details) => ({ name: "ui.open-request", open }), props.onOpenChange);
  return /* @__PURE__ */ jsx(SelectPrimitive.Root, {
    ...props,
    onValueChange,
    onOpenChange
  });
}
function SelectGroup2({ density, className, ...props }) {
  return /* @__PURE__ */ jsx(SelectPrimitive.Group, {
    "data-density": density,
    "data-slot": "select-group",
    className: (state) => cn2("scroll-my-1 p-1", typeof className === "function" ? className(state) : className),
    ...props
  });
}
function SelectValue2({ density, className, children, ...props }) {
  return /* @__PURE__ */ jsx(SelectPrimitive.Value, {
    "data-density": density,
    "data-slot": "select-value",
    className: (state) => cn2("flex min-w-0 flex-1 text-start control-text-trim *:data-[slot=control-label]:min-w-0 *:data-[slot=control-label]:overflow-x-clip *:data-[slot=control-label]:text-ellipsis", typeof className === "function" ? className(state) : className),
    render: ({ children: label, ...valueProps }) => /* @__PURE__ */ jsx("span", {
      ...valueProps,
      children: wrapControlText(label)
    }),
    ...props,
    children: typeof children === "function" ? children : wrapControlText(children)
  });
}
function SelectTrigger2({ density, className, size = "default", children, ...props }) {
  return /* @__PURE__ */ jsxs(SelectPrimitive.Trigger, {
    "data-density": density,
    "data-slot": "select-trigger",
    "data-size": size,
    className: (state) => cn2("relative touch-target flex w-fit max-w-full items-center justify-between gap-control-gap rounded-sm border border-input bg-field py-2 pe-control-icon-x ps-control-x text-base whitespace-nowrap transition-colors outline-none select-none focus-visible:not-aria-invalid:border-focus focus-visible:not-aria-invalid:ring-(length:--focus-extra) focus-visible:ring-focus disabled:cursor-not-allowed disabled:border-dashed disabled:border-muted-foreground disabled:bg-transparent disabled:text-muted-foreground data-readonly:not-data-disabled:bg-muted data-readonly:not-data-disabled:not-focus-visible:not-aria-invalid:border-border aria-invalid:border-destructive aria-invalid:focus-visible:field-error-focus data-placeholder:text-faint-foreground data-[size=default]:h-control data-[size=sm]:h-control-sm data-[size=sm]:rounded-sm data-[size=sm]:text-sm *:data-[slot=select-value]:overflow-x-clip *:data-[slot=select-value]:overflow-y-visible *:data-[slot=select-value]:flex *:data-[slot=select-value]:items-center *:data-[slot=select-value]:gap-control-gap [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-[min(1rem,16px)]", typeof className === "function" ? className(state) : className),
    ...props,
    children: [
      children,
      /* @__PURE__ */ jsx(SelectPrimitive.Icon, {
        render: /* @__PURE__ */ jsx(ChevronDownIcon, {
          className: "pointer-events-none size-[min(1rem,16px)] text-muted-foreground"
        })
      })
    ]
  });
}
function SelectContent2({
  density,
  className,
  children,
  side = "bottom",
  sideOffset = 4,
  align = "start",
  alignOffset = 0,
  alignItemWithTrigger = true,
  size = "default",
  ...props
}) {
  const resolvedDensity = useDensity(density);
  const direction = useDirection();
  const container = usePortalContainer2();
  const portal = usePortalNode();
  return /* @__PURE__ */ jsx(DensityContext.Provider, {
    value: resolvedDensity,
    children: /* @__PURE__ */ jsx(SelectPrimitive.Portal, {
      container,
      ref: portal.ref,
      children: /* @__PURE__ */ jsx(PortalProvider2, {
        container: portal.node,
        children: /* @__PURE__ */ jsx(SelectPrimitive.Positioner, {
          side,
          sideOffset,
          align,
          alignOffset,
          alignItemWithTrigger,
          className: "isolate ",
          children: /* @__PURE__ */ jsxs(SelectPrimitive.Popup, {
            dir: direction,
            "data-density": resolvedDensity,
            "data-slot": "select-content",
            "data-size": size,
            "data-align-trigger": alignItemWithTrigger,
            className: (state) => cn2("group/select-content relative isolate max-h-(--available-height) w-max min-w-[min(var(--available-width),max(--spacing(36),var(--anchor-width)))] max-w-(--available-width) origin-(--transform-origin) overflow-x-hidden overflow-y-auto rounded-md bg-popover text-popover-foreground border border-frame-edge shadow-frame duration-120 data-[align-trigger=true]:animate-none data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0 motion-reduce:animate-none", typeof className === "function" ? className(state) : className),
            ...props,
            children: [
              /* @__PURE__ */ jsx(SelectScrollUpButton2, {}),
              /* @__PURE__ */ jsx(SelectPrimitive.List, {
                className: "scroll-py-6 has-[>[data-slot=select-item]]:not-has-[>[data-slot=select-group]]:p-1",
                children
              }),
              /* @__PURE__ */ jsx(SelectScrollDownButton2, {})
            ]
          })
        })
      })
    })
  });
}
function SelectLabel2({ density, className, ...props }) {
  return /* @__PURE__ */ jsx(SelectPrimitive.GroupLabel, {
    "data-density": density,
    "data-slot": "select-label",
    className: (state) => cn2("pe-1.5 ps-[calc(var(--ag-control-x)-4px)] py-1 text-xs font-medium text-muted-foreground", typeof className === "function" ? className(state) : className),
    ...props
  });
}
function SelectItem2({ density, className, children, ...props }) {
  return /* @__PURE__ */ jsxs(SelectPrimitive.Item, {
    "data-density": density,
    "data-slot": "select-item",
    className: (state) => cn2("relative flex min-h-(--ag-item-min-h) w-full cursor-default items-center gap-control-gap rounded-md py-1 pe-[calc(max(4px,var(--ag-control-x)-4px)+1.5rem)] ps-[calc(var(--ag-control-x)-4px)] text-base group-data-[size=sm]/select-content:text-sm outline-hidden select-none focus:bg-accent focus:text-accent-foreground not-data-[variant=destructive]:focus:**:text-accent-foreground data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 *:[span]:last:flex *:[span]:last:items-center *:[span]:last:gap-2", typeof className === "function" ? className(state) : className),
    ...props,
    children: [
      /* @__PURE__ */ jsx(SelectPrimitive.ItemText, {
        className: "flex min-w-0 flex-1 items-center gap-2 wrap-break-word control-text-trim",
        children: wrapControlText(children)
      }),
      /* @__PURE__ */ jsx(SelectPrimitive.ItemIndicator, {
        "data-slot": "select-item-indicator",
        render: /* @__PURE__ */ jsx("span", {
          className: "pointer-events-none absolute end-[max(4px,calc(var(--ag-control-x)-4px))] flex size-4 items-center justify-center"
        }),
        children: /* @__PURE__ */ jsx(CheckIcon, {
          className: "pointer-events-none"
        })
      })
    ]
  });
}
function SelectSeparator2({ density, className, ...props }) {
  return /* @__PURE__ */ jsx(SelectPrimitive.Separator, {
    "data-density": density,
    "data-slot": "select-separator",
    className: (state) => cn2("pointer-events-none -mx-1 my-1 h-px bg-border", typeof className === "function" ? className(state) : className),
    ...props
  });
}
function SelectScrollUpButton2({ density, className, ...props }) {
  return /* @__PURE__ */ jsx(SelectPrimitive.ScrollUpArrow, {
    "data-density": density,
    "data-slot": "select-scroll-up-button",
    className: (state) => cn2("top-0 z-10 flex w-full cursor-default items-center justify-center bg-popover py-1 [&_svg:not([class*='size-'])]:size-4", typeof className === "function" ? className(state) : className),
    ...props,
    children: /* @__PURE__ */ jsx(ChevronUpIcon, {})
  });
}
function SelectScrollDownButton2({ density, className, ...props }) {
  return /* @__PURE__ */ jsx(SelectPrimitive.ScrollDownArrow, {
    "data-density": density,
    "data-slot": "select-scroll-down-button",
    className: (state) => cn2("bottom-0 z-10 flex w-full cursor-default items-center justify-center bg-popover py-1 [&_svg:not([class*='size-'])]:size-4", typeof className === "function" ? className(state) : className),
    ...props,
    children: /* @__PURE__ */ jsx(ChevronDownIcon, {})
  });
}

// src/components/OptionSelect.tsx
import { jsx as jsx2, jsxs as jsxs2 } from "react/jsx-runtime";
function OptionSelect2({
  options,
  value,
  defaultValue,
  onValueChange,
  placeholder,
  name,
  id,
  disabled,
  required,
  size = "default",
  width = "fit",
  density,
  analytics,
  "aria-label": ariaLabel,
  "aria-describedby": ariaDescribedBy,
  "aria-invalid": ariaInvalid
}) {
  return /* @__PURE__ */ jsxs2(Select2, {
    items: options,
    analytics,
    name,
    disabled,
    required,
    ...value === undefined ? {} : { value },
    ...defaultValue === undefined ? {} : { defaultValue },
    onValueChange: (next) => {
      if (next !== null)
        onValueChange?.(next);
    },
    children: [
      /* @__PURE__ */ jsx2(SelectTrigger2, {
        id,
        "aria-label": ariaLabel,
        "aria-describedby": ariaDescribedBy,
        "aria-invalid": ariaInvalid,
        density,
        size,
        className: cn2(width === "full" && "w-full"),
        children: /* @__PURE__ */ jsx2(SelectValue2, {
          placeholder
        })
      }),
      /* @__PURE__ */ jsx2(SelectContent2, {
        density,
        size,
        children: /* @__PURE__ */ jsx2(SelectGroup2, {
          children: options.map((option) => /* @__PURE__ */ jsx2(SelectItem2, {
            value: option.value,
            disabled: option.disabled,
            children: option.label
          }, option.value))
        })
      })
    ]
  });
}

export { Select2, SelectGroup2, SelectValue2, SelectTrigger2, SelectContent2, SelectLabel2, SelectItem2, SelectSeparator2, SelectScrollUpButton2, SelectScrollDownButton2, OptionSelect2 };
