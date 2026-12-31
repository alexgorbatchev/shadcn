import {
  cn2
} from "./chunk-0crpymmr.js";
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
  Button2
} from "./chunk-9b8pb1x0.js";
import {
  useHighlightSource
} from "./chunk-c79b4tq0.js";
import {
  MenuPopup
} from "./chunk-ejjzevht.js";
import {
  DropdownMenu2,
  DropdownMenuTrigger2
} from "./chunk-v52w9cpw.js";
import {
  useAnalyticsCallback
} from "./chunk-7rgee5rs.js";

// src/components/ActionsMenu.tsx
import { createContext as createContext2, use as use2 } from "react";
import { EllipsisIcon } from "lucide-react";

// src/components/ContextMenu.tsx
import { createContext, use, useRef, useState } from "react";
import { useDirection } from "@base-ui/react/direction-provider";
import { ContextMenu as ContextMenuPrimitive } from "@base-ui/react/context-menu";
import { jsx } from "react/jsx-runtime";
var KeyboardTargetContext = createContext(null);
function ContextMenu2({ analytics, ...props }) {
  const trackedOnOpenChange = useAnalyticsCallback("ContextMenu", analytics, (open, _details) => ({ name: "ui.open-request", open }), props.onOpenChange);
  const [target, setTarget] = useState(null);
  return /* @__PURE__ */ jsx(KeyboardTargetContext, {
    value: { target, setTarget },
    children: /* @__PURE__ */ jsx(ContextMenuPrimitive.Root, {
      "data-slot": "context-menu",
      ...props,
      onOpenChange: trackedOnOpenChange
    })
  });
}
function ContextMenuPortal2({ container, ref, children, ...props }) {
  const resolvedContainer = usePortalContainer2(container);
  const portal = usePortalNode(ref);
  return /* @__PURE__ */ jsx(ContextMenuPrimitive.Portal, {
    "data-slot": "context-menu-portal",
    container: resolvedContainer,
    ref: portal.ref,
    ...props,
    children: /* @__PURE__ */ jsx(PortalProvider2, {
      container: portal.node,
      children
    })
  });
}
function ContextMenuTrigger2({
  density,
  className,
  onContextMenu,
  onTouchStart,
  ...props
}) {
  const keyboard = use(KeyboardTargetContext);
  return /* @__PURE__ */ jsx(ContextMenuPrimitive.Trigger, {
    "data-density": density,
    "data-slot": "context-menu-trigger",
    className: (state) => cn2("select-none", typeof className === "function" ? className(state) : className),
    ...props,
    onContextMenu: (event) => {
      const { button, pointerType } = event.nativeEvent;
      const isFromKeyboard = pointerType ? pointerType === "mouse" && button === -1 : button !== 2;
      keyboard?.setTarget(isFromKeyboard && event.target instanceof Element ? event.target : null);
      onContextMenu?.(event);
    },
    onTouchStart: (event) => {
      keyboard?.setTarget(null);
      onTouchStart?.(event);
    }
  });
}
function ContextMenuContent2({
  density,
  className,
  align = "start",
  alignOffset,
  side,
  sideOffset,
  ...props
}) {
  const target = use(KeyboardTargetContext)?.target;
  const positioner = useRef(null);
  const resolvedDensity = useDensity(density);
  const direction = useDirection();
  const highlightSource = useHighlightSource();
  return /* @__PURE__ */ jsx(DensityContext.Provider, {
    value: resolvedDensity,
    children: /* @__PURE__ */ jsx(ContextMenuPortal2, {
      children: /* @__PURE__ */ jsx(ContextMenuPrimitive.Positioner, {
        dir: direction,
        className: "isolate  outline-none",
        ref: positioner,
        ...target && { anchor: target },
        align,
        alignOffset: alignOffset ?? (target ? 0 : 4),
        side: side ?? (target ? "bottom" : "right"),
        sideOffset: sideOffset ?? (target ? 4 : 0),
        children: /* @__PURE__ */ jsx(ContextMenuPrimitive.Popup, {
          dir: direction,
          "data-density": resolvedDensity,
          "data-slot": "context-menu-content",
          ...highlightSource,
          "data-scroll": "none",
          className: (state) => cn2("   max-h-(--available-height) min-w-36 origin-(--transform-origin) overflow-x-hidden overflow-y-auto rounded-md bg-popover p-1 text-popover-foreground  border border-frame-edge shadow-frame duration-100 outline-none       data-open:animate-in data-open:fade-in-0  data-closed:animate-out data-closed:fade-out-0 motion-reduce:data-open:animate-none motion-reduce:data-closed:animate-none ", typeof className === "function" ? className(state) : className),
          ...target && {
            initialFocus: () => positioner.current?.querySelector('[role^="menuitem"]') ?? true
          },
          ...props
        })
      })
    })
  });
}

// src/components/ActionsMenu.tsx
import { jsx as jsx2, jsxs, Fragment } from "react/jsx-runtime";
var ActionsMenuContext = createContext2(null);
function useActionsMenu() {
  const context = use2(ActionsMenuContext);
  if (!context)
    throw new Error("ActionsMenu parts require ActionsMenu.");
  return context;
}
function ActionsMenu2({ children, contextTarget, ...props }) {
  const content = children ?? /* @__PURE__ */ jsx2(ActionsMenuTrigger2, {});
  return /* @__PURE__ */ jsx2(ActionsMenuContext, {
    value: props,
    children: /* @__PURE__ */ jsxs(ContextMenu2, {
      disabled: props.disabled,
      children: [
        contextTarget ? /* @__PURE__ */ jsx2(ActionsMenuContextTarget2, {
          render: contextTarget,
          children: content
        }) : content,
        contextTarget && /* @__PURE__ */ jsx2(ActionsMenuContextContent2, {})
      ]
    })
  });
}
function ActionsMenuTrigger2({ children, render, ...props }) {
  const menu = useActionsMenu();
  return /* @__PURE__ */ jsxs(DropdownMenu2, {
    disabled: menu.disabled,
    children: [
      /* @__PURE__ */ jsx2(DropdownMenuTrigger2, {
        "aria-label": menu.label,
        disabled: menu.disabled,
        ...props,
        render: render ?? menu.trigger ?? /* @__PURE__ */ jsx2(Button2, {
          variant: menu.variant ?? "outline",
          size: menu.size ?? "icon-xs",
          hitArea: "large"
        }),
        children: children ?? (menu.size === "sm" ? /* @__PURE__ */ jsxs(Fragment, {
          children: [
            /* @__PURE__ */ jsx2(EllipsisIcon, {
              "data-icon": "inline-start"
            }),
            menu.label
          ]
        }) : /* @__PURE__ */ jsx2(EllipsisIcon, {
          className: "size-4"
        }))
      }),
      /* @__PURE__ */ jsx2(MenuPopup, {
        align: "end",
        children: menu.items
      })
    ]
  });
}
function ActionsMenuContextTarget2(props) {
  return /* @__PURE__ */ jsx2(ContextMenuTrigger2, {
    ...props
  });
}
function ActionsMenuContextContent2() {
  const menu = useActionsMenu();
  return /* @__PURE__ */ jsx2(ContextMenuContent2, {
    children: menu.items
  });
}

export { ContextMenu2, ContextMenuPortal2, ContextMenuTrigger2, ContextMenuContent2, ActionsMenu2, ActionsMenuTrigger2, ActionsMenuContextTarget2, ActionsMenuContextContent2 };
