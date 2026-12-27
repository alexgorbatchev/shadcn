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
  Button2
} from "./chunk-n55bgxnb.js";
import {
  InputGroup2,
  InputGroupAddon2,
  InputGroupButton2,
  InputGroupInput2
} from "./chunk-gvm4k787.js";
import {
  useAnalyticsCallback
} from "./chunk-7rgee5rs.js";

// src/components/Combobox.tsx
import { createContext, use, useState } from "react";
import { useDirection } from "@base-ui/react/direction-provider";
import { Combobox as ComboboxPrimitive } from "@base-ui/react/combobox";
import { ChevronDownIcon, XIcon, CheckIcon } from "lucide-react";
import { jsx, jsxs } from "react/jsx-runtime";
var ComboboxHighlightContext = createContext(null);
function Combobox2({
  analytics,
  ...props
}) {
  const onValueChange = useAnalyticsCallback("Combobox", analytics, { name: "ui.change-request" }, props.onValueChange);
  const onOpenChange = useAnalyticsCallback("Combobox", analytics, (open, _details) => ({ name: "ui.open-request", open }), props.onOpenChange);
  const [isKeyboard, setIsKeyboard] = useState(false);
  return /* @__PURE__ */ jsx(ComboboxHighlightContext, {
    value: { isKeyboard, setIsKeyboard },
    children: /* @__PURE__ */ jsx(ComboboxPrimitive.Root, {
      ...props,
      onValueChange,
      onOpenChange: (open, details) => {
        if (!open)
          setIsKeyboard(false);
        else if (details.reason === "list-navigation")
          setIsKeyboard(true);
        onOpenChange(open, details);
      },
      onInputValueChange: (value, details) => {
        if (details.reason === "input-change")
          setIsKeyboard(true);
        props.onInputValueChange?.(value, details);
      },
      onItemHighlighted: (item, details) => {
        if (details.reason === "keyboard")
          setIsKeyboard(true);
        props.onItemHighlighted?.(item, details);
      }
    })
  });
}
function ComboboxValue2({ ...props }) {
  return /* @__PURE__ */ jsx(ComboboxPrimitive.Value, {
    ...props
  });
}
function ComboboxTrigger2({ density, className, children, ...props }) {
  return /* @__PURE__ */ jsxs(ComboboxPrimitive.Trigger, {
    "data-density": density,
    "data-slot": "combobox-trigger",
    className: (state) => cn2("[&_svg:not([class*='size-'])]:size-4", typeof className === "function" ? className(state) : className),
    ...props,
    children: [
      children,
      /* @__PURE__ */ jsx(ChevronDownIcon, {
        className: "pointer-events-none size-4 text-muted-foreground"
      })
    ]
  });
}
function ComboboxClear({ density, className, ...props }) {
  return /* @__PURE__ */ jsx(ComboboxPrimitive.Clear, {
    "data-density": density,
    "data-slot": "combobox-clear",
    render: /* @__PURE__ */ jsx(InputGroupButton2, {
      variant: "ghost",
      size: "icon-xs"
    }),
    className: (state) => cn2(typeof className === "function" ? className(state) : className),
    ...props,
    children: /* @__PURE__ */ jsx(XIcon, {
      className: "pointer-events-none size-4"
    })
  });
}
function ComboboxInput2({
  density,
  className,
  children,
  disabled = false,
  showTrigger = true,
  showClear = false,
  frameClassName,
  triggerLabel = "Open popup",
  clearLabel = "Clear selection",
  ...props
}) {
  return /* @__PURE__ */ jsxs(ComboboxPrimitive.InputGroup, {
    render: /* @__PURE__ */ jsx(InputGroup2, {
      density,
      className: cn2("w-auto", frameClassName)
    }),
    children: [
      /* @__PURE__ */ jsx(ComboboxPrimitive.Input, {
        disabled,
        className,
        render: /* @__PURE__ */ jsx(InputGroupInput2, {}),
        ...props
      }),
      /* @__PURE__ */ jsxs(InputGroupAddon2, {
        align: "inline-end",
        className: "has-[>button]:pe-[calc(--theme(--spacing-control-icon-x)+8px-var(--inner)/2)]",
        children: [
          showTrigger && /* @__PURE__ */ jsx(InputGroupButton2, {
            size: "icon-xs",
            variant: "ghost",
            render: /* @__PURE__ */ jsx(ComboboxTrigger2, {}),
            "aria-label": triggerLabel,
            "data-density": density,
            "data-slot": "input-group-button",
            className: "group-has-data-[slot=combobox-clear]/input-group:hidden data-pressed:bg-transparent",
            disabled
          }),
          showClear && /* @__PURE__ */ jsx(ComboboxClear, {
            disabled,
            "aria-label": clearLabel
          })
        ]
      }),
      children
    ]
  });
}
function ComboboxContent2({
  density,
  className,
  side = "bottom",
  sideOffset = 6,
  align = "start",
  alignOffset = 0,
  anchor,
  ...props
}) {
  const resolvedDensity = useDensity(density);
  const direction = useDirection();
  const container = usePortalContainer2();
  const portal = usePortalNode();
  return /* @__PURE__ */ jsx(DensityContext.Provider, {
    value: resolvedDensity,
    children: /* @__PURE__ */ jsx(ComboboxPrimitive.Portal, {
      container,
      ref: portal.ref,
      children: /* @__PURE__ */ jsx(PortalProvider2, {
        container: portal.node,
        children: /* @__PURE__ */ jsx(ComboboxPrimitive.Positioner, {
          positionMethod: container ? "absolute" : "fixed",
          side,
          sideOffset,
          align,
          alignOffset,
          anchor,
          className: "isolate ",
          children: /* @__PURE__ */ jsx(ComboboxPrimitive.Popup, {
            dir: direction,
            "data-density": resolvedDensity,
            "data-slot": "combobox-content",
            "data-chips": !!anchor,
            className: (state) => cn2("group/combobox-content relative max-h-(--available-height) w-(--anchor-width) max-w-(--available-width) origin-(--transform-origin) overflow-hidden rounded-md bg-popover text-popover-foreground border border-frame-edge shadow-frame duration-120 *:data-[slot=input-group]:m-1 *:data-[slot=input-group]:mb-0 *:data-[slot=input-group]:h-control-frame *:data-[slot=input-group]:border-input/30 *:data-[slot=input-group]:bg-input/30 *:data-[slot=input-group]:shadow-none data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0 motion-reduce:data-open:animate-none motion-reduce:data-closed:animate-none", typeof className === "function" ? className(state) : className),
            ...props
          })
        })
      })
    })
  });
}
function ComboboxList2({ density, className, ...props }) {
  const highlight = use(ComboboxHighlightContext);
  return /* @__PURE__ */ jsx(ComboboxPrimitive.List, {
    "data-density": density,
    "data-slot": "combobox-list",
    "data-highlight-source": highlight?.isKeyboard ? "keyboard" : undefined,
    onPointerMoveCapture: () => highlight?.setIsKeyboard(false),
    className: (state) => cn2("no-scrollbar scroll-fade-b max-h-[min(calc(--spacing(72)---spacing(9)),calc(var(--available-height)---spacing(9)))] scroll-py-1 overflow-y-auto overscroll-contain p-1 data-empty:p-0", typeof className === "function" ? className(state) : className),
    ...props
  });
}
function ComboboxItem2({ density, className, children, ...props }) {
  return /* @__PURE__ */ jsxs(ComboboxPrimitive.Item, {
    "data-density": density,
    "data-slot": "combobox-item",
    className: (state) => cn2("relative flex min-h-(--ag-item-min-h) w-full cursor-default items-center gap-2 rounded-md py-1 pe-[calc(max(4px,var(--ag-control-x)-4px)+1.5rem)] ps-[calc(var(--ag-control-x)-4px)] text-base outline-hidden select-none data-highlighted:bg-accent data-highlighted:text-accent-foreground in-data-[highlight-source=keyboard]:data-highlighted:outline-solid in-data-[highlight-source=keyboard]:data-highlighted:outline-(length:--focus-line) in-data-[highlight-source=keyboard]:data-highlighted:-outline-offset-2 in-data-[highlight-source=keyboard]:data-highlighted:outline-muted-foreground not-data-[variant=destructive]:data-highlighted:**:text-accent-foreground data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 control-text-trim", typeof className === "function" ? className(state) : className),
    ...props,
    children: [
      wrapControlText(children),
      /* @__PURE__ */ jsx(ComboboxPrimitive.ItemIndicator, {
        "data-slot": "select-item-indicator",
        render: /* @__PURE__ */ jsx("span", {
          className: "pointer-events-none absolute end-[max(4px,calc(var(--ag-control-x)-4px))] flex size-4 items-center justify-center"
        }),
        children: /* @__PURE__ */ jsx(CheckIcon, {
          className: "pointer-events-none size-[min(1rem,16px)]"
        })
      })
    ]
  });
}
function ComboboxGroup2({ density, className, ...props }) {
  return /* @__PURE__ */ jsx(ComboboxPrimitive.Group, {
    "data-density": density,
    "data-slot": "combobox-group",
    className: (state) => cn2(typeof className === "function" ? className(state) : className),
    ...props
  });
}
function ComboboxLabel2({ density, className, ...props }) {
  return /* @__PURE__ */ jsx(ComboboxPrimitive.GroupLabel, {
    "data-density": density,
    "data-slot": "combobox-label",
    className: (state) => cn2("pe-2 ps-[calc(var(--ag-control-x)-4px)] py-1.5 text-xs font-medium text-muted-foreground", typeof className === "function" ? className(state) : className),
    ...props
  });
}
function ComboboxCollection2({ ...props }) {
  return /* @__PURE__ */ jsx(ComboboxPrimitive.Collection, {
    ...props
  });
}
function ComboboxEmpty2({ density, className, ...props }) {
  return /* @__PURE__ */ jsx(ComboboxPrimitive.Empty, {
    "data-density": density,
    "data-slot": "combobox-empty",
    className: (state) => cn2("flex w-full justify-center py-2 empty:p-0 text-center text-sm text-muted-foreground", typeof className === "function" ? className(state) : className),
    ...props
  });
}
function ComboboxSeparator2({ density, className, ...props }) {
  return /* @__PURE__ */ jsx(ComboboxPrimitive.Separator, {
    "data-density": density,
    "data-slot": "combobox-separator",
    className: (state) => cn2("-mx-1 my-1 h-px bg-border", typeof className === "function" ? className(state) : className),
    ...props
  });
}
function ComboboxChips2({ density, className, ...props }) {
  return /* @__PURE__ */ jsx(ComboboxPrimitive.Chips, {
    "data-density": density,
    "data-slot": "combobox-chips",
    className: (state) => cn2("flex min-h-control flex-wrap items-center gap-1 rounded-sm border border-input bg-field bg-clip-padding pe-control-icon-x ps-control-x py-px text-sm transition-colors focus-within:not-has-aria-invalid:border-focus focus-within:not-has-aria-invalid:ring-(length:--focus-extra) focus-within:ring-focus has-aria-invalid:border-destructive has-aria-invalid:has-[:focus-visible]:field-error-focus has-data-[slot=combobox-chip]:ps-1 has-[[data-slot=combobox-chip-input]:disabled]:cursor-not-allowed has-[[data-slot=combobox-chip-input]:disabled]:border-dashed has-[[data-slot=combobox-chip-input]:disabled]:border-muted-foreground has-[[data-slot=combobox-chip-input]:disabled]:bg-transparent has-[[data-slot=combobox-chip-input][readonly]:not(:disabled)]:bg-muted has-[[data-slot=combobox-chip-input][readonly]:not(:disabled,:focus-visible,[aria-invalid=true])]:border-border", typeof className === "function" ? className(state) : className),
    ...props
  });
}
function ComboboxChip2({
  density,
  className,
  children,
  showRemove = true,
  removeLabel = "Remove item",
  ...props
}) {
  return /* @__PURE__ */ jsxs(ComboboxPrimitive.Chip, {
    "data-density": density,
    "data-slot": "combobox-chip",
    className: (state) => cn2("flex h-tag w-fit items-center justify-center gap-1 rounded-sm bg-muted px-1.5 text-xs font-medium whitespace-nowrap text-foreground data-disabled:pointer-events-none data-disabled:cursor-not-allowed data-disabled:text-muted-foreground has-data-[slot=combobox-chip-remove]:pe-0 control-text-trim", typeof className === "function" ? className(state) : className),
    ...props,
    children: [
      wrapControlText(children),
      showRemove && /* @__PURE__ */ jsx(ComboboxPrimitive.ChipRemove, {
        render: /* @__PURE__ */ jsx(Button2, {
          variant: "outline",
          size: "icon-xs"
        }),
        className: "size-tag text-muted-foreground",
        "data-slot": "combobox-chip-remove",
        "aria-label": removeLabel,
        children: /* @__PURE__ */ jsx(XIcon, {
          className: "pointer-events-none"
        })
      })
    ]
  });
}
function ComboboxChipsInput2({ density, className, ...props }) {
  return /* @__PURE__ */ jsx(ComboboxPrimitive.Input, {
    "data-density": density,
    "data-slot": "combobox-chip-input",
    size: props.placeholder?.length || 8,
    className: (state) => cn2("h-tag field-sizing-content max-w-full min-w-[min(100%,4rem)] flex-auto bg-transparent py-0 text-base leading-none text-ellipsis outline-none placeholder:text-faint-foreground disabled:cursor-not-allowed disabled:text-muted-foreground", typeof className === "function" ? className(state) : className),
    ...props
  });
}

// src/hooks/useComboboxAnchor.ts
import { useRef } from "react";
function useComboboxAnchor2() {
  return useRef(null);
}

export { Combobox2, ComboboxValue2, ComboboxTrigger2, ComboboxInput2, ComboboxContent2, ComboboxList2, ComboboxItem2, ComboboxGroup2, ComboboxLabel2, ComboboxCollection2, ComboboxEmpty2, ComboboxSeparator2, ComboboxChips2, ComboboxChip2, ComboboxChipsInput2, useComboboxAnchor2 };
