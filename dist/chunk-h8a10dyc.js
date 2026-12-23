import {
  useDensity
} from "./chunk-e6hk39ev.js";
import {
  usePortalContainer2,
  usePortalNode,
  PortalProvider2
} from "./chunk-y27kesza.js";
import {
  useDirection2
} from "./chunk-jpvw9xqy.js";
import {
  cn2
} from "./chunk-hfz4zr92.js";
import {
  wrapControlText
} from "./chunk-311evavt.js";
import {
  useAnalyticsCallback
} from "./chunk-7rgee5rs.js";

// src/components/DropdownMenu.tsx
import { Menu as MenuPrimitive3 } from "@base-ui/react/menu";

// src/components/MenuPopup.tsx
import { useMemo } from "react";
import { Menu as MenuPrimitive } from "@base-ui/react/menu";
import { jsx } from "react/jsx-runtime";
"use client";
function MenuPortal({ container, ref, children, ...props }) {
  const resolvedContainer = usePortalContainer2(container);
  const portal = usePortalNode(ref);
  return /* @__PURE__ */ jsx(MenuPrimitive.Portal, {
    "data-slot": "dropdown-menu-portal",
    container: resolvedContainer,
    ref: portal.ref,
    ...props,
    children: /* @__PURE__ */ jsx(PortalProvider2, {
      container: portal.node,
      children
    })
  });
}
function usePointAnchor(point) {
  const x = point?.clientX;
  const y = point?.clientY;
  const height = point?.height ?? 0;
  return useMemo(() => x === undefined || y === undefined ? undefined : { getBoundingClientRect: () => DOMRect.fromRect({ x, y, width: 0, height }) }, [x, y, height]);
}
function MenuPopup({
  density,
  width = "content",
  align = "start",
  alignOffset = 0,
  side = "bottom",
  sideOffset = 4,
  point,
  className,
  ...props
}) {
  const resolvedDensity = useDensity(density);
  const direction = useDirection2();
  const anchor = usePointAnchor(point);
  const placement = anchor ? { anchor, align: "start", alignOffset: 0, side: "bottom", sideOffset: 0, sticky: true } : { align, alignOffset, side, sideOffset, sticky: true };
  return /* @__PURE__ */ jsx(MenuPortal, {
    children: /* @__PURE__ */ jsx(MenuPrimitive.Positioner, {
      dir: direction,
      className: "isolate outline-none",
      ...placement,
      children: /* @__PURE__ */ jsx(MenuPrimitive.Popup, {
        dir: direction,
        "data-density": resolvedDensity,
        "data-slot": "dropdown-menu-content",
        "data-scroll": "none",
        className: (state) => cn2("max-h-(--available-height) max-w-(--available-width) min-w-32 origin-(--transform-origin) overflow-x-hidden overflow-y-auto rounded-md bg-popover p-1 text-popover-foreground shadow-frame border border-frame-edge shadow-frame duration-120 outline-none data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:overflow-hidden data-closed:fade-out-0", width === "anchor" ? "w-(--anchor-width)" : "w-max", typeof className === "function" ? className(state) : className),
        ...props
      })
    })
  });
}

// src/components/MenuParts.tsx
import { useId } from "react";
import { Menu as MenuPrimitive2 } from "@base-ui/react/menu";
import { ChevronRightIcon, CheckIcon } from "lucide-react";
import { jsx as jsx2, jsxs } from "react/jsx-runtime";
"use client";
var menuItemClassName = "group/menu-item relative flex min-h-(--ag-item-min-h) cursor-default items-center data-has-description:flex-wrap data-has-reason:flex-wrap data-has-reason:data-disabled:pointer-events-auto data-has-reason:data-disabled:opacity-100 data-has-reason:data-disabled:text-muted-foreground gap-control-gap rounded-md px-1.5 py-1 text-sm outline-hidden select-none focus:bg-accent focus:text-accent-foreground not-data-[variant=destructive]:focus:**:text-accent-foreground data-inset:ps-7 data-[variant=destructive]:text-destructive data-[variant=destructive]:focus:bg-destructive/10 data-[variant=destructive]:focus:text-destructive data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 data-[variant=destructive]:*:[svg]:text-destructive control-text-trim";
function MenuGroup2({ ...props }) {
  return /* @__PURE__ */ jsx2(MenuPrimitive2.Group, {
    "data-slot": "menu-group",
    ...props
  });
}
function MenuLabel2({ density, className, inset, ...props }) {
  return /* @__PURE__ */ jsx2(MenuPrimitive2.GroupLabel, {
    "data-density": density,
    "data-slot": "menu-label",
    "data-inset": inset,
    className: (state) => cn2("px-1.5 py-1 text-xs font-medium text-muted-foreground data-inset:ps-7", typeof className === "function" ? className(state) : className),
    ...props
  });
}
function MenuItem2({
  analytics,
  density,
  className,
  inset,
  variant = "default",
  description,
  disabledReason,
  onDisabledSelect,
  children,
  ...props
}) {
  const trackedOnClick = useAnalyticsCallback("MenuItem", analytics, { name: "ui.activate" }, props.onClick);
  const descriptionId = useId();
  const reasonId = useId();
  const disabledSelect = disabledReason ? {
    onClickCapture: (event) => {
      props.onClickCapture?.(event);
      onDisabledSelect?.();
    },
    onKeyDownCapture: (event) => {
      props.onKeyDownCapture?.(event);
      if (event.target !== event.currentTarget || event.repeat || event.key !== "Enter" && event.key !== " ")
        return;
      onDisabledSelect?.();
    }
  } : {};
  return /* @__PURE__ */ jsxs(MenuPrimitive2.Item, {
    "data-density": density,
    "data-slot": "menu-item",
    "data-inset": inset,
    "data-variant": variant,
    "data-has-description": description ? "" : undefined,
    "data-has-reason": disabledReason ? "" : undefined,
    className: (state) => cn2(menuItemClassName, typeof className === "function" ? className(state) : className),
    ...props,
    disabled: Boolean(disabledReason) || props.disabled,
    "aria-describedby": [props["aria-describedby"], description ? descriptionId : undefined, disabledReason ? reasonId : undefined].filter(Boolean).join(" ") || undefined,
    onClick: trackedOnClick,
    ...disabledSelect,
    children: [
      wrapControlText(children),
      description && /* @__PURE__ */ jsx2("span", {
        id: descriptionId,
        "aria-hidden": true,
        "data-slot": "menu-item-description",
        className: "basis-full text-xs text-muted-foreground group-has-[>svg]/menu-item:ps-6",
        children: description
      }),
      disabledReason && /* @__PURE__ */ jsx2("span", {
        id: reasonId,
        "data-slot": "menu-item-reason",
        className: "basis-full text-xs text-muted-foreground group-has-[>svg]/menu-item:ps-6",
        children: disabledReason
      })
    ]
  });
}
function MenuLinkItem2({
  analytics,
  density,
  className,
  inset,
  variant = "default",
  children,
  ...props
}) {
  const trackedOnClick = useAnalyticsCallback("MenuLinkItem", analytics, { name: "ui.activate" }, props.onClick);
  return /* @__PURE__ */ jsx2(MenuPrimitive2.LinkItem, {
    "data-density": density,
    "data-slot": "menu-item",
    "data-inset": inset,
    "data-variant": variant,
    className: (state) => cn2(menuItemClassName, typeof className === "function" ? className(state) : className),
    ...props,
    onClick: trackedOnClick,
    children: wrapControlText(children)
  });
}
function MenuSub2({ analytics, ...props }) {
  const trackedOnOpenChange = useAnalyticsCallback("MenuSub", analytics, (open, _details) => ({ name: "ui.open-request", open }), props.onOpenChange);
  return /* @__PURE__ */ jsx2(MenuPrimitive2.SubmenuRoot, {
    "data-slot": "menu-sub",
    ...props,
    onOpenChange: trackedOnOpenChange
  });
}
function MenuSubTrigger2({ density, className, inset, children, ...props }) {
  return /* @__PURE__ */ jsxs(MenuPrimitive2.SubmenuTrigger, {
    "data-density": density,
    "data-slot": "menu-sub-trigger",
    "data-inset": inset,
    className: (state) => cn2("flex min-h-(--ag-item-min-h) cursor-default items-center gap-control-gap rounded-md px-1.5 py-1 text-sm outline-hidden select-none focus:bg-accent focus:text-accent-foreground not-data-[variant=destructive]:focus:**:text-accent-foreground data-inset:ps-7 data-popup-open:bg-accent data-popup-open:text-accent-foreground data-open:bg-accent data-open:text-accent-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 control-text-trim", typeof className === "function" ? className(state) : className),
    ...props,
    children: [
      wrapControlText(children),
      /* @__PURE__ */ jsx2(ChevronRightIcon, {
        className: "ms-auto rtl:rotate-180"
      })
    ]
  });
}
function MenuSubContent2({
  density,
  align = "start",
  alignOffset = -3,
  side = "inline-end",
  sideOffset = 0,
  className,
  ...props
}) {
  const resolvedDensity = useDensity(density);
  return /* @__PURE__ */ jsx2(MenuPopup, {
    "data-density": resolvedDensity,
    "data-slot": "menu-sub-content",
    className: (state) => cn2("w-auto min-w-[96px] rounded-md bg-popover p-1 text-popover-foreground shadow-frame border border-frame-edge shadow-frame duration-120 data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0", typeof className === "function" ? className(state) : className),
    align,
    alignOffset,
    side,
    sideOffset,
    ...props
  });
}
function MenuFilterProvider2(props) {
  return /* @__PURE__ */ jsx2(MenuPrimitive2.FilterProvider, {
    ...props
  });
}
function MenuInput2({ density, className, ...props }) {
  return /* @__PURE__ */ jsx2(MenuPrimitive2.Input, {
    "data-density": density,
    "data-slot": "menu-input",
    className: (state) => cn2("mb-1 h-control-sm w-full min-w-0 rounded-sm border border-input bg-secondary px-1.5 text-sm outline-none placeholder:text-faint-foreground focus-visible:border-ring focus-visible:ring-1 focus-visible:ring-ring", typeof className === "function" ? className(state) : className),
    ...props
  });
}
function MenuList2(props) {
  return /* @__PURE__ */ jsx2(MenuPrimitive2.List, {
    "data-slot": "menu-list",
    ...props
  });
}
function MenuEmpty2({ density, className, ...props }) {
  return /* @__PURE__ */ jsx2(MenuPrimitive2.Empty, {
    "data-density": density,
    "data-slot": "menu-empty",
    className: (state) => cn2("px-1.5 py-1 text-sm text-muted-foreground empty:hidden", typeof className === "function" ? className(state) : className),
    ...props
  });
}
function MenuCheckboxItem2({
  analytics,
  density,
  className,
  children,
  checked,
  inset,
  ...props
}) {
  const trackedOnCheckedChange = useAnalyticsCallback("MenuCheckboxItem", analytics, { name: "ui.change-request" }, props.onCheckedChange);
  return /* @__PURE__ */ jsxs(MenuPrimitive2.CheckboxItem, {
    "data-density": density,
    "data-slot": "menu-checkbox-item",
    "data-inset": inset,
    className: (state) => cn2("relative flex min-h-(--ag-item-min-h) cursor-default items-center gap-control-gap rounded-md py-1 pe-8 ps-1.5 text-sm outline-hidden select-none focus:bg-accent focus:text-accent-foreground focus:**:text-accent-foreground data-inset:ps-7 data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 control-text-trim", typeof className === "function" ? className(state) : className),
    checked,
    ...props,
    onCheckedChange: trackedOnCheckedChange,
    children: [
      /* @__PURE__ */ jsx2("span", {
        className: "pointer-events-none absolute end-2 flex items-center justify-center",
        "data-slot": "menu-checkbox-item-indicator",
        children: /* @__PURE__ */ jsx2(MenuPrimitive2.CheckboxItemIndicator, {
          children: /* @__PURE__ */ jsx2(CheckIcon, {})
        })
      }),
      wrapControlText(children)
    ]
  });
}
function MenuRadioGroup2({ analytics, ...props }) {
  const trackedOnValueChange = useAnalyticsCallback("MenuRadioGroup", analytics, { name: "ui.change-request" }, props.onValueChange);
  return /* @__PURE__ */ jsx2(MenuPrimitive2.RadioGroup, {
    "data-slot": "menu-radio-group",
    ...props,
    onValueChange: trackedOnValueChange
  });
}
function MenuRadioItem2({ density, className, children, inset, ...props }) {
  return /* @__PURE__ */ jsxs(MenuPrimitive2.RadioItem, {
    "data-density": density,
    "data-slot": "menu-radio-item",
    "data-inset": inset,
    className: (state) => cn2("relative flex min-h-(--ag-item-min-h) cursor-default items-center gap-control-gap rounded-md py-1 pe-8 ps-1.5 text-sm outline-hidden select-none focus:bg-accent focus:text-accent-foreground focus:**:text-accent-foreground data-inset:ps-7 data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 control-text-trim", typeof className === "function" ? className(state) : className),
    ...props,
    children: [
      /* @__PURE__ */ jsx2("span", {
        className: "pointer-events-none absolute end-2 flex items-center justify-center",
        "data-slot": "menu-radio-item-indicator",
        children: /* @__PURE__ */ jsx2(MenuPrimitive2.RadioItemIndicator, {
          children: /* @__PURE__ */ jsx2(CheckIcon, {})
        })
      }),
      wrapControlText(children)
    ]
  });
}
function MenuSeparator2({ density, className, ...props }) {
  return /* @__PURE__ */ jsx2(MenuPrimitive2.Separator, {
    "data-density": density,
    "data-slot": "menu-separator",
    className: (state) => cn2("-mx-1 my-1 h-px bg-border", typeof className === "function" ? className(state) : className),
    ...props
  });
}
function MenuShortcut2({ density, className, ...props }) {
  return /* @__PURE__ */ jsx2("span", {
    "data-density": density,
    "data-slot": "menu-shortcut",
    className: cn2("ms-auto text-xs tracking-widest text-muted-foreground group-focus/menu-item:text-accent-foreground", className),
    ...props
  });
}

// src/components/DropdownMenu.tsx
import { jsx as jsx3 } from "react/jsx-runtime";
"use client";
function DropdownMenu2({
  analytics,
  ...props
}) {
  const trackedOnOpenChange = useAnalyticsCallback("DropdownMenu", analytics, (open, _details) => ({ name: "ui.open-request", open }), props.onOpenChange);
  return /* @__PURE__ */ jsx3(MenuPrimitive3.Root, {
    "data-slot": "dropdown-menu",
    ...props,
    onOpenChange: trackedOnOpenChange
  });
}
function DropdownMenuTrigger2({ ...props }) {
  return /* @__PURE__ */ jsx3(MenuPrimitive3.Trigger, {
    "data-slot": "dropdown-menu-trigger",
    ...props
  });
}

export { MenuPortal, MenuPopup, MenuGroup2, MenuLabel2, MenuItem2, MenuLinkItem2, MenuSub2, MenuSubTrigger2, MenuSubContent2, MenuFilterProvider2, MenuInput2, MenuList2, MenuEmpty2, MenuCheckboxItem2, MenuRadioGroup2, MenuRadioItem2, MenuSeparator2, MenuShortcut2, DropdownMenu2, DropdownMenuTrigger2 };
