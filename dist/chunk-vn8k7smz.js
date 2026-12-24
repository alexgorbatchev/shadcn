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
  Input2
} from "./chunk-wzva0q3g.js";
import {
  MenuPopup,
  MenuItem2,
  MenuLinkItem2,
  MenuCheckboxItem2,
  MenuSeparator2
} from "./chunk-7r9fgr6p.js";
import {
  DropdownMenu2,
  DropdownMenuTrigger2
} from "./chunk-k9921w4y.js";
import {
  useAnalyticsCallback
} from "./chunk-5mydsjp3.js";

// src/hooks/useToolbarPart.ts
import { use, useId, useLayoutEffect } from "react";

// src/toolbar/getToolbarPart.ts
function getToolbarPart(toolbar, id) {
  return toolbar?.querySelector(`[data-overflow-id="${CSS.escape(id)}"]`) ?? null;
}

// src/toolbar/ToolbarOverflowContext.ts
import { createContext } from "react";
var ToolbarOverflowContext = createContext(null);

// src/hooks/useToolbarPart.ts
function useToolbarPart(part, isPinned = false) {
  const id = useId();
  const overflow = use(ToolbarOverflowContext);
  if (!overflow || isPinned)
    return { partProps: {}, isMoved: false };
  return {
    partProps: { "data-overflow-part": part, "data-overflow-id": id },
    isMoved: overflow.hiddenIds.has(id)
  };
}
function useToolbarMovedItem({ partProps, isMoved }, item) {
  const overflow = use(ToolbarOverflowContext);
  const id = partProps["data-overflow-id"];
  useLayoutEffect(() => {
    if (!overflow || !isMoved || id === undefined)
      return;
    const hasText = Boolean(getToolbarPart(overflow.menuSlotRef.current?.parentElement, id)?.textContent?.trim());
    overflow.store.publish(id, hasText ? { ...item, label: undefined } : item);
  });
}

// src/hooks/useToolbarOverflow.ts
import { useLayoutEffect as useLayoutEffect2, useRef, useState } from "react";
import { flushSync } from "react-dom";

// src/toolbar/measureToolbarOverflow.ts
var TOLERANCE = 0.5;
function getLeaves(container, menuSlot) {
  return [...container.children].flatMap((child) => {
    if (child === menuSlot)
      return [];
    return child.querySelector("[data-overflow-part]") ? getLeaves(child, menuSlot) : [child];
  });
}
function isPart(element, part) {
  return element.getAttribute("data-overflow-part") === part;
}
function doFit(toolbar, elements) {
  const style = getComputedStyle(toolbar);
  const box = toolbar.getBoundingClientRect();
  const left = box.left + parseFloat(style.borderLeftWidth) + parseFloat(style.paddingLeft) - TOLERANCE;
  const right = box.right - parseFloat(style.borderRightWidth) - parseFloat(style.paddingRight) + TOLERANCE;
  return elements.every((element) => {
    const rect = element.getBoundingClientRect();
    if (rect.width === 0 || rect.left >= left && rect.right <= right)
      return true;
    const { position } = getComputedStyle(element);
    return position === "absolute" || position === "fixed";
  });
}
function hideLooseParts(groups, leaves, menuSlot) {
  for (const group of groups)
    group.hidden = getLeaves(group, menuSlot).every((leaf) => leaf.hasAttribute("hidden"));
  let hasContent = false;
  let pending = null;
  for (const leaf of leaves) {
    if (isPart(leaf, "separator")) {
      leaf.hidden = true;
      if (hasContent)
        pending ??= leaf;
    } else if (!leaf.hasAttribute("hidden")) {
      if (pending)
        pending.hidden = false;
      pending = null;
      hasContent = true;
    }
  }
  if (pending)
    pending.hidden = false;
}
function getMoved(leaves) {
  const moved = [];
  let section = 0;
  let group = null;
  for (const leaf of leaves) {
    const leafGroup = leaf.closest('[data-overflow-part="group"]');
    if (isPart(leaf, "separator") || leafGroup !== group)
      section += 1;
    group = leafGroup;
    if (isPart(leaf, "item") && leaf.hidden)
      moved.push({ id: leaf.dataset["overflowId"] ?? "", section });
  }
  return moved;
}
function measureToolbarOverflow(toolbar, menuSlot) {
  if (toolbar.getClientRects().length === 0)
    return null;
  const parts = [...toolbar.querySelectorAll("[data-overflow-id]")];
  const previous = [...parts, menuSlot].map((element) => ({ element, hidden: element.hidden }));
  for (const part of parts)
    part.hidden = false;
  menuSlot.hidden = true;
  const leaves = getLeaves(toolbar, menuSlot);
  const groups = parts.filter((part) => isPart(part, "group") && !leaves.includes(part));
  const remaining = parts.filter((part) => isPart(part, "item"));
  const measured = [...leaves, menuSlot];
  let firstMoved;
  if (remaining.length > 0 && !doFit(toolbar, measured)) {
    menuSlot.hidden = false;
    do {
      firstMoved = remaining.pop();
      if (firstMoved)
        firstMoved.hidden = true;
      hideLooseParts(groups, leaves, menuSlot);
    } while (remaining.length > 0 && !doFit(toolbar, measured));
    if (remaining.length === 0 && !doFit(toolbar, measured)) {
      for (const part of parts)
        if (isPart(part, "separator"))
          part.hidden = true;
    }
  }
  const overflow = {
    moved: getMoved(leaves),
    hiddenIds: new Set(parts.filter((part) => part.hidden).map((part) => part.dataset["overflowId"] ?? "")),
    variant: firstMoved?.dataset["variant"] === "ghost" ? "ghost" : "outline"
  };
  for (const { element, hidden } of previous)
    element.hidden = hidden;
  return overflow;
}

// src/hooks/useToolbarOverflow.ts
var NO_OVERFLOW = { moved: [], hiddenIds: new Set, variant: "outline" };
function isSameOverflow(a, b) {
  return a.variant === b.variant && a.hiddenIds.size === b.hiddenIds.size && [...a.hiddenIds].every((id) => b.hiddenIds.has(id)) && a.moved.length === b.moved.length && a.moved.every((item, index) => item.id === b.moved[index]?.id && item.section === b.moved[index].section);
}
function useToolbarOverflow(isEnabled) {
  const menuSlotRef = useRef(null);
  const [overflow, setOverflow] = useState(NO_OVERFLOW);
  useLayoutEffect2(() => {
    const menuSlot = menuSlotRef.current;
    const toolbar = menuSlot?.parentElement;
    if (!isEnabled || !menuSlot || !toolbar)
      return;
    let current = NO_OVERFLOW;
    const isFocusInside = () => toolbar.contains(toolbar.ownerDocument.activeElement) || menuSlot.querySelector('[aria-expanded="true"]') !== null;
    const update = () => {
      const hadFocus = isFocusInside();
      const next = measureToolbarOverflow(toolbar, menuSlot);
      if (!next || isSameOverflow(current, next))
        return;
      const [firstMoved] = current.moved;
      current = next;
      flushSync(() => setOverflow(next));
      if (!hadFocus || isFocusInside())
        return;
      const target = menuSlot.querySelector("button") ?? (firstMoved && getToolbarPart(toolbar, firstMoved.id));
      target?.focus();
    };
    const sizes = new ResizeObserver(update);
    sizes.observe(toolbar);
    if (toolbar.parentElement)
      sizes.observe(toolbar.parentElement);
    const { fonts } = toolbar.ownerDocument;
    fonts.addEventListener("loadingdone", update);
    const content = new MutationObserver(update);
    content.observe(toolbar, { childList: true, characterData: true, subtree: true });
    const initial = measureToolbarOverflow(toolbar, menuSlot);
    if (initial && !isSameOverflow(current, initial)) {
      current = initial;
      setOverflow(initial);
    }
    return () => {
      sizes.disconnect();
      fonts.removeEventListener("loadingdone", update);
      content.disconnect();
      setOverflow(NO_OVERFLOW);
    };
  }, [isEnabled]);
  return { menuSlotRef, overflow };
}

// src/components/Toolbar.tsx
import { use as use2, useMemo, useState as useState2 } from "react";
import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { Toolbar as ToolbarPrimitive2 } from "@base-ui/react/toolbar";

// src/toolbar/createToolbarMovedItemStore.ts
function createToolbarMovedItemStore() {
  let items = new Map;
  const listeners = new Set;
  return {
    getSnapshot: () => items,
    subscribe: (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    publish: (id, item) => {
      items = new Map(items).set(id, item);
      for (const listener of listeners)
        listener();
    }
  };
}

// src/toolbar/ToolbarDisabledContext.ts
import { createContext as createContext2 } from "react";
var ToolbarDisabledContext = createContext2(false);

// src/components/ToolbarOverflowMenu.tsx
import { Children, Fragment, useRef as useRef2, useSyncExternalStore } from "react";
import { Toolbar as ToolbarPrimitive } from "@base-ui/react/toolbar";
import { EllipsisIcon } from "lucide-react";
import { jsx, jsxs } from "react/jsx-runtime";
function ToolbarOverflowItem({ item, onChoose }) {
  const content = Children.toArray([item.children, item.label]);
  if (item.link) {
    const { render, ...link } = item.link;
    return /* @__PURE__ */ jsx(MenuLinkItem2, {
      closeOnClick: true,
      ...link,
      render: typeof render === "function" ? (props) => render(props, { orientation: "horizontal" }) : render,
      analytics: false,
      children: content
    });
  }
  if (item.isPressed === undefined) {
    return /* @__PURE__ */ jsx(MenuItem2, {
      analytics: false,
      disabled: item.isDisabled,
      onClick: onChoose,
      children: content
    });
  }
  return /* @__PURE__ */ jsx(MenuCheckboxItem2, {
    analytics: false,
    closeOnClick: true,
    checked: item.isPressed,
    disabled: item.isDisabled,
    onCheckedChange: onChoose,
    children: content
  });
}
function ToolbarOverflowMenu({
  density,
  label,
  overflow,
  store,
  menuSlotRef,
  finalFocus
}) {
  const items = useSyncExternalStore(store.subscribe, store.getSnapshot, store.getSnapshot);
  const isItemChosenRef = useRef2(false);
  const choose = (id) => {
    isItemChosenRef.current = true;
    getToolbarPart(menuSlotRef.current?.parentElement, id)?.click();
  };
  return /* @__PURE__ */ jsxs(DropdownMenu2, {
    onOpenChange: (open) => {
      if (open)
        isItemChosenRef.current = false;
    },
    children: [
      /* @__PURE__ */ jsx(DropdownMenuTrigger2, {
        render: /* @__PURE__ */ jsx(ToolbarPrimitive.Button, {
          "data-slot": "toolbar-overflow-trigger",
          className: buttonVariants2({ variant: overflow.variant, size: "icon" }),
          "aria-label": label
        }),
        children: /* @__PURE__ */ jsx(EllipsisIcon, {})
      }),
      /* @__PURE__ */ jsx(MenuPopup, {
        density,
        align: "end",
        className: "[&_.sr-only]:not-sr-only",
        finalFocus: () => isItemChosenRef.current ? finalFocus?.() ?? true : true,
        children: overflow.moved.map(({ id, section }, index) => {
          const item = items.get(id);
          return /* @__PURE__ */ jsxs(Fragment, {
            children: [
              index > 0 && overflow.moved[index - 1]?.section !== section && /* @__PURE__ */ jsx(MenuSeparator2, {}),
              item && /* @__PURE__ */ jsx(ToolbarOverflowItem, {
                item,
                onChoose: () => choose(id)
              })
            ]
          }, id);
        })
      })
    ]
  });
}

// src/components/Toolbar.tsx
import { jsx as jsx2, jsxs as jsxs2 } from "react/jsx-runtime";
function Toolbar2({
  density,
  className,
  variant = "framed",
  overflowLabel = "More actions",
  overflowFinalFocus,
  children,
  ...props
}) {
  const hasOverflow = props.orientation !== "vertical";
  const { menuSlotRef, overflow } = useToolbarOverflow(hasOverflow);
  const [store] = useState2(createToolbarMovedItemStore);
  const { hiddenIds } = overflow;
  const overflowContext = useMemo(() => hasOverflow ? { hiddenIds, store, menuSlotRef } : null, [hasOverflow, hiddenIds, store, menuSlotRef]);
  return /* @__PURE__ */ jsxs2(ToolbarPrimitive2.Root, {
    "data-density": density,
    "data-slot": "toolbar",
    "data-scroll": "none",
    "data-variant": variant,
    className: (state) => cn2("flex max-w-full min-w-0 gap-control-gap rounded-sm text-card-foreground data-[orientation=vertical]:flex-col", variant === "framed" && "border border-border bg-card p-1", typeof className === "function" ? className(state) : className),
    ...props,
    children: [
      /* @__PURE__ */ jsx2(ToolbarDisabledContext, {
        value: props.disabled ?? false,
        children: /* @__PURE__ */ jsx2(ToolbarOverflowContext, {
          value: overflowContext,
          children
        })
      }),
      hasOverflow && /* @__PURE__ */ jsx2("span", {
        ref: menuSlotRef,
        "data-slot": "toolbar-overflow",
        className: "flex shrink-0",
        hidden: !overflow.moved.length,
        children: overflow.moved.length > 0 ? /* @__PURE__ */ jsx2(ToolbarOverflowMenu, {
          density,
          label: overflowLabel,
          overflow,
          store,
          menuSlotRef,
          finalFocus: overflowFinalFocus
        }) : /* @__PURE__ */ jsx2("span", {
          className: buttonVariants2({ variant: "outline", size: "icon" })
        })
      })
    ]
  });
}
var pressedClasses = "aria-pressed:border-primary aria-pressed:bg-primary/15 aria-pressed:text-foreground";
var verticalClasses = "data-[orientation=vertical]:justify-start";
function ToolbarButton2({
  analytics,
  density,
  className,
  variant = "outline",
  size = "default",
  children,
  ...props
}) {
  const trackedOnClick = useAnalyticsCallback("ToolbarButton", analytics, { name: "ui.activate" }, props.onClick);
  const isDisabled = use2(ToolbarDisabledContext) || Boolean(props.disabled);
  const pressed = props["aria-pressed"];
  const isPinned = props.render !== undefined || props.role !== undefined || props["aria-haspopup"] !== undefined || props["aria-expanded"] !== undefined || pressed === "mixed" || Boolean(props.hidden);
  const part = useToolbarPart("item", isPinned);
  useToolbarMovedItem(part, {
    children,
    label: props["aria-label"] ?? props.title,
    isPressed: pressed === undefined ? undefined : pressed === true || pressed === "true",
    isDisabled
  });
  const classes = cn2(buttonVariants2({ variant, size }), pressedClasses, size === "default" && verticalClasses, !(variant === "ghost" && size === "icon") && "data-disabled:border-dashed data-disabled:border-border data-disabled:bg-transparent data-disabled:text-faint-foreground data-disabled:font-normal");
  const attributes = { "data-density": density, "data-slot": "toolbar-button", "data-variant": variant };
  if (part.isMoved) {
    const state = { disabled: isDisabled, focusable: true, orientation: "horizontal" };
    const { render: _render, focusableWhenDisabled: _focusable, style, ...buttonProps } = props;
    return /* @__PURE__ */ jsx2(ButtonPrimitive, {
      ...attributes,
      ...buttonProps,
      ...part.partProps,
      className: cn2(classes, typeof className === "function" ? className(state) : className),
      style: typeof style === "function" ? style(state) : style,
      disabled: isDisabled,
      onClick: trackedOnClick,
      hidden: true,
      children: wrapControlText(children)
    });
  }
  return /* @__PURE__ */ jsx2(ToolbarPrimitive2.Button, {
    ...attributes,
    className: (state) => cn2(classes, typeof className === "function" ? className(state) : className),
    ...props,
    ...part.partProps,
    onClick: trackedOnClick,
    children: wrapControlText(children)
  });
}
function ToolbarLink2({
  analytics,
  density,
  className,
  variant = "outline",
  size = "default",
  children,
  ...props
}) {
  const trackedOnClick = useAnalyticsCallback("ToolbarLink", analytics, { name: "ui.activate" }, props.onClick);
  const part = useToolbarPart("item", Boolean(props.hidden));
  const { style, ref: _ref, id: _id, ...link } = props;
  useToolbarMovedItem(part, {
    children,
    label: props["aria-label"] ?? props.title,
    isDisabled: false,
    link: { ...link, onClick: trackedOnClick }
  });
  const classes = cn2(buttonVariants2({ variant, size }), size === "default" && verticalClasses);
  const attributes = { "data-density": density, "data-slot": "toolbar-link", "data-variant": variant };
  if (part.isMoved) {
    const state = { orientation: "horizontal" };
    return /* @__PURE__ */ jsx2("span", {
      ...attributes,
      ...part.partProps,
      className: cn2(classes, typeof className === "function" ? className(state) : className),
      style: typeof style === "function" ? style(state) : style,
      hidden: true,
      children: wrapControlText(children)
    });
  }
  return /* @__PURE__ */ jsx2(ToolbarPrimitive2.Link, {
    ...attributes,
    className: (state) => cn2(classes, typeof className === "function" ? className(state) : className),
    ...props,
    ...part.partProps,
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
  return /* @__PURE__ */ jsx2(ToolbarPrimitive2.Input, {
    "data-density": density,
    "data-slot": "toolbar-input",
    render: /* @__PURE__ */ jsx2(Input2, {
      analytics: false
    }),
    className: (state) => cn2("w-auto min-w-[min(100%-var(--ag-control-h)-var(--ag-control-gap),16ch+2*var(--ag-control-x)+2px)] text-sm", "data-disabled:cursor-not-allowed data-disabled:border-dashed data-disabled:border-muted-foreground data-disabled:bg-transparent data-disabled:text-muted-foreground dark:data-disabled:bg-transparent", typeof className === "function" ? className(state) : className),
    ...props,
    ...analyticsInput
  });
}
function ToolbarGroup2({ density, className, wrap = false, children, ...props }) {
  const isDisabled = use2(ToolbarDisabledContext) || Boolean(props.disabled);
  const part = useToolbarPart("group", Boolean(props.hidden));
  return /* @__PURE__ */ jsx2(ToolbarPrimitive2.Group, {
    "data-density": density,
    "data-slot": "toolbar-group",
    "data-wrap": wrap ? "" : undefined,
    className: (state) => cn2("flex items-center gap-control-gap data-[orientation=vertical]:flex-col data-[orientation=vertical]:items-stretch", wrap && "flex-wrap justify-start data-[orientation=vertical]:flex-row", typeof className === "function" ? className(state) : className),
    ...props,
    ...part.partProps,
    hidden: part.isMoved || props.hidden,
    children: /* @__PURE__ */ jsx2(ToolbarDisabledContext, {
      value: isDisabled,
      children
    })
  });
}
function ToolbarSeparator2({
  density,
  className,
  ...props
}) {
  const part = useToolbarPart("separator", Boolean(props.hidden));
  return /* @__PURE__ */ jsx2(ToolbarPrimitive2.Separator, {
    "data-density": density,
    "data-slot": "toolbar-separator",
    className: (state) => cn2("shrink-0 self-stretch bg-border data-[orientation=vertical]:mx-1 data-[orientation=vertical]:w-px data-[orientation=horizontal]:my-1 data-[orientation=horizontal]:h-px", typeof className === "function" ? className(state) : className),
    ...props,
    ...part.partProps,
    hidden: part.isMoved || props.hidden
  });
}

export { Toolbar2, ToolbarButton2, ToolbarLink2, ToolbarInput2, ToolbarGroup2, ToolbarSeparator2 };
