import {
  useAnalytics2
} from "./chunk-r4m2rwnx.js";
import {
  cn2
} from "./chunk-sz57pn6b.js";
import {
  wrapControlText
} from "./chunk-311evavt.js";
import {
  Badge2
} from "./chunk-w325a1hj.js";
import {
  Tooltip2,
  TooltipTrigger2,
  TooltipContent2,
  Button2
} from "./chunk-n55bgxnb.js";
import {
  OptionSelect2
} from "./chunk-hn328epw.js";
import {
  useAnalyticsCallback
} from "./chunk-7rgee5rs.js";

// src/components/Tabs.tsx
import { Tabs as TabsPrimitive } from "@base-ui/react/tabs";
import { cva } from "class-variance-authority";
import { jsx } from "react/jsx-runtime";
function Tabs2({ analytics, density, className, orientation = "horizontal", ...props }) {
  const trackedOnValueChange = useAnalyticsCallback("Tabs", analytics, { name: "ui.change-request" }, props.onValueChange);
  return /* @__PURE__ */ jsx(TabsPrimitive.Root, {
    "data-density": density,
    "data-slot": "tabs",
    orientation,
    className: (state) => cn2("group/tabs flex gap-2 data-[orientation=horizontal]:flex-col", typeof className === "function" ? className(state) : className),
    ...props,
    onValueChange: trackedOnValueChange
  });
}
var tabsListVariants2 = cva("group/tabs-list inline-flex w-fit [--ag-target-inline:0px] items-center justify-center rounded-sm p-px text-muted-foreground group-data-[orientation=horizontal]/tabs:h-control-frame group-data-[orientation=vertical]/tabs:h-fit group-data-[orientation=vertical]/tabs:flex-col", {
  variants: {
    variant: {
      default: "bg-muted",
      line: "gap-1 rounded-none border-input bg-transparent p-0 group-data-[orientation=horizontal]/tabs:border-b group-data-[orientation=vertical]/tabs:border-e",
      outlined: "gap-1 bg-transparent"
    }
  },
  defaultVariants: {
    variant: "default"
  }
});
function TabsList2({ density, className, variant = "default", ...props }) {
  return /* @__PURE__ */ jsx(TabsPrimitive.List, {
    "data-density": density,
    "data-slot": "tabs-list",
    "data-variant": variant,
    className: (state) => cn2(tabsListVariants2({ variant }), typeof className === "function" ? className(state) : className),
    ...props
  });
}
function TabsTrigger2({ density, className, children, ...props }) {
  return /* @__PURE__ */ jsx(TabsPrimitive.Tab, {
    "data-density": density,
    "data-slot": "tabs-trigger",
    className: (state) => cn2("relative touch-target inline-flex h-full min-w-(--ag-target-min-width) flex-[1_1_var(--ag-target-basis)] items-center justify-center gap-control-gap rounded-sm border border-transparent px-2 py-0.5 text-sm font-medium whitespace-nowrap text-muted-foreground transition-colors outline-none group-data-[orientation=vertical]/tabs:h-auto group-data-[orientation=vertical]/tabs:min-h-[max(var(--ag-control-h),var(--ag-target-min))] group-data-[orientation=vertical]/tabs:w-full group-data-[orientation=vertical]/tabs:justify-start hover:text-foreground focus-visible:z-10 focus-visible:border-focus focus-visible:ring-(length:--focus-extra) focus-visible:ring-focus disabled:pointer-events-none has-data-[icon=inline-end]:pe-1 has-data-[icon=inline-start]:ps-1 aria-disabled:pointer-events-none aria-disabled:font-normal aria-disabled:not-focus-visible:border-dashed aria-disabled:not-focus-visible:border-muted-foreground group-data-[variant=line]/tabs-list:aria-disabled:italic group-data-[variant=default]/tabs-list:data-active:shadow-sm group-data-[variant=line]/tabs-list:data-active:shadow-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 control-text-trim", "data-active:not-focus-visible:border-input data-active:bg-background data-active:text-foreground group-data-[variant=default]/tabs-list:data-active:not-focus-visible:border-transparent", "group-data-[variant=line]/tabs-list:rounded-none group-data-[variant=line]/tabs-list:border-0 group-data-[variant=line]/tabs-list:focus-visible:ring-(length:--focus-line) group-data-[variant=line]/tabs-list:data-active:bg-transparent", "group-data-[variant=outlined]/tabs-list:not-data-active:not-focus-visible:border-input group-data-[variant=outlined]/tabs-list:data-active:not-focus-visible:border-foreground group-data-[variant=outlined]/tabs-list:data-active:bg-muted", "group-data-[variant=default]/tabs-list:data-active:after:opacity-100 group-data-[variant=default]/tabs-list:group-data-[orientation=horizontal]/tabs:after:inset-x-2 group-data-[variant=default]/tabs-list:group-data-[orientation=horizontal]/tabs:after:bottom-0 group-data-[variant=default]/tabs-list:group-data-[orientation=vertical]/tabs:after:inset-y-1 group-data-[variant=default]/tabs-list:group-data-[orientation=vertical]/tabs:after:end-0", "after:absolute after:bg-foreground after:opacity-0 after:transition-opacity group-data-[orientation=horizontal]/tabs:after:inset-x-0 group-data-[orientation=horizontal]/tabs:after:-bottom-px group-data-[orientation=horizontal]/tabs:after:h-0.5 group-data-[orientation=vertical]/tabs:after:inset-y-0 group-data-[orientation=vertical]/tabs:after:-end-px group-data-[orientation=vertical]/tabs:after:w-0.5 group-data-[variant=line]/tabs-list:data-active:after:opacity-100", "forced-colors:not-group-data-[variant=line]/tabs-list:data-active:bg-[Highlight] forced-colors:not-group-data-[variant=line]/tabs-list:data-active:text-[HighlightText] forced-colors:not-group-data-[variant=line]/tabs-list:data-active:forced-color-adjust-none forced-colors:after:bg-[Highlight]", typeof className === "function" ? className(state) : className),
    ...props,
    children: wrapControlText(children)
  });
}
function TabsContent2({ density, className, ...props }) {
  return /* @__PURE__ */ jsx(TabsPrimitive.Panel, {
    "data-density": density,
    "data-slot": "tabs-content",
    "data-scroll": "none",
    className: (state) => cn2("flex-1 rounded-xs text-sm focus-visible:outline-offset-2", typeof className === "function" ? className(state) : className),
    ...props
  });
}

// src/components/DragDropProvider.tsx
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { flushSync } from "react-dom";

// src/drag-drop/DragDropContext.ts
import { createContext } from "react";
var DragDropContext = createContext(null);
var DragDropSourceContext = createContext(null);

// src/components/DragDropPreview.tsx
import { jsx as jsx2, jsxs } from "react/jsx-runtime";
var overflowCount = new Intl.NumberFormat;
function DragDropPreview2({ labels, maxItems = 5 }) {
  const limit = Math.max(1, Math.floor(maxItems));
  return /* @__PURE__ */ jsxs("div", {
    "data-slot": "drag-drop-preview",
    className: "flex w-max max-w-64 flex-col items-start gap-1",
    children: [
      labels.slice(0, limit).map((label, index) => /* @__PURE__ */ jsx2(Badge2, {
        variant: "secondary",
        density: "compact",
        children: /* @__PURE__ */ jsx2("span", {
          className: "max-w-60 truncate",
          children: label
        })
      }, `${index}:${label}`)),
      labels.length > limit && /* @__PURE__ */ jsxs(Badge2, {
        variant: "secondary",
        density: "compact",
        children: [
          "+",
          overflowCount.format(labels.length - limit),
          " more…"
        ]
      })
    ]
  });
}

// src/components/DragDropProvider.tsx
import { jsx as jsx3, jsxs as jsxs2 } from "react/jsx-runtime";
function DragDropProvider2({
  children,
  maxPreviewItems = 5,
  announce = true
}) {
  const [active, setActive] = useState(null);
  const [over, setOver] = useState(null);
  const preview = useRef(null);
  const end = useCallback(() => {
    setActive(null);
    setOver(null);
  }, []);
  useEffect(() => {
    window.addEventListener("dragend", end);
    window.addEventListener("drop", end);
    return () => {
      window.removeEventListener("dragend", end);
      window.removeEventListener("drop", end);
    };
  }, [end]);
  const start = useCallback((event, item, effect) => {
    event.dataTransfer.effectAllowed = effect;
    event.dataTransfer.setData(item.type, JSON.stringify(item.data) ?? "null");
    event.dataTransfer.setData("text/plain", item.labels.join(`
`));
    flushSync(() => {
      setActive(item);
      setOver(null);
    });
    if (preview.current)
      event.dataTransfer.setDragImage(preview.current, 12, 12);
  }, []);
  const enter = useCallback((next) => setOver((current) => current?.id === next.id && current.type === next.type && current.isAlt === next.isAlt && current.effect === next.effect && current.announcement === next.announcement ? current : next), []);
  const leave = useCallback((id) => setOver((current) => current?.id === id ? null : current), []);
  const context = useMemo(() => ({ active, over, start, end, enter, leave }), [active, over, start, end, enter, leave]);
  const sourceContext = useMemo(() => ({ active, start, end }), [active, start, end]);
  return /* @__PURE__ */ jsxs2(DragDropContext, {
    value: context,
    children: [
      /* @__PURE__ */ jsx3(DragDropSourceContext, {
        value: sourceContext,
        children
      }),
      /* @__PURE__ */ jsx3("div", {
        ref: preview,
        "aria-hidden": "true",
        className: "pointer-events-none fixed -left-[10000px] top-0 w-max",
        children: /* @__PURE__ */ jsx3(DragDropPreview2, {
          labels: active?.labels ?? [],
          maxItems: maxPreviewItems
        })
      }),
      announce && /* @__PURE__ */ jsx3("span", {
        role: "status",
        "aria-label": "Drag status",
        "aria-atomic": "true",
        className: "sr-only",
        children: over?.announcement ?? (active && `${active.labels.length} ${active.labels.length === 1 ? "item" : "items"} being dragged`)
      })
    ]
  });
}

// src/components/DragSource.tsx
import { useRender } from "@base-ui/react/use-render";
import { mergeProps } from "@base-ui/react/merge-props";

// src/hooks/useDragSource.ts
import { useContext, useId } from "react";
function useDragSource2({
  type,
  data,
  labels,
  effectAllowed = "copyMove",
  disabled = false
}) {
  const context = useContext(DragDropSourceContext);
  if (!context)
    throw new Error("Drag and drop requires DragDropProvider.");
  const { active, start, end } = context;
  const sourceId = useId();
  return {
    isDragging: active?.sourceId === sourceId,
    props: {
      draggable: !disabled,
      onDragStart: (event) => {
        if (event.defaultPrevented)
          return;
        event.stopPropagation();
        const dragged = disabled ? [] : typeof labels === "function" ? labels() : labels;
        if (dragged.length === 0) {
          event.preventDefault();
          return;
        }
        start(event, { sourceId, type, data, labels: dragged }, effectAllowed);
      },
      onDragEnd: end
    }
  };
}

// src/components/DragSource.tsx
function DragSource2({
  type,
  data,
  labels,
  effectAllowed,
  disabled,
  render,
  ...props
}) {
  const source = useDragSource2({ type, data, labels, effectAllowed, disabled });
  return useRender({
    defaultTagName: "div",
    render,
    props: mergeProps(props, source.props),
    state: { slot: "drag-source", dragging: source.isDragging }
  });
}

// src/components/DropTarget.tsx
import { useRender as useRender2 } from "@base-ui/react/use-render";
import { mergeProps as mergeProps2 } from "@base-ui/react/merge-props";

// src/hooks/useDropTarget.ts
import { useId as useId2, useState as useState2 } from "react";

// src/hooks/useDragDrop.ts
import { useContext as useContext2 } from "react";
function useDragDrop2() {
  const context = useContext2(DragDropContext);
  if (!context)
    throw new Error("Drag and drop requires DragDropProvider.");
  return context;
}

// src/hooks/useDropTarget.ts
function useDropTarget2({
  analytics,
  accept,
  canDrop,
  getDropEffect,
  getAnnouncement,
  onDrop
}) {
  const track = useAnalytics2("DropTarget", analytics);
  const { active, over, enter, leave, end } = useDragDrop2();
  const id = useId2();
  const [feedback, setFeedback] = useState2(null);
  return {
    feedback,
    type: over?.id === id ? over.type : null,
    isOver: over?.id === id,
    isAlt: over?.id === id && over.isAlt,
    effect: over?.id === id ? over.effect : "none",
    props: {
      onDragOver: (event) => {
        const type = accept.find((type) => event.dataTransfer.types.includes(type));
        if (!type)
          return;
        event.stopPropagation();
        const item = active?.type === type ? active : null;
        const effect = item && canDrop && !canDrop(item) ? "none" : getDropEffect?.(item, event) ?? "move";
        event.dataTransfer.dropEffect = effect;
        if (effect === "none") {
          leave(id);
          return;
        }
        event.preventDefault();
        setFeedback((current) => current?.type === type && current.isAlt === event.altKey && current.effect === effect ? current : { type, isAlt: event.altKey, effect });
        enter({
          id,
          type,
          isAlt: event.altKey,
          effect,
          announcement: item ? getAnnouncement?.(item, event) : undefined
        });
      },
      onDragLeave: (event) => {
        if (!(event.relatedTarget instanceof Node) || !event.currentTarget.contains(event.relatedTarget))
          leave(id);
      },
      onDrop: (event) => {
        const type = accept.find((type) => event.dataTransfer.types.includes(type));
        if (!type)
          return;
        event.stopPropagation();
        event.preventDefault();
        const raw = event.dataTransfer.getData(type);
        let data;
        try {
          data = JSON.parse(raw);
        } catch {
          data = raw;
        }
        const item = { type, data, labels: active?.labels ?? [] };
        leave(id);
        end();
        if (!canDrop || canDrop(item)) {
          onDrop(item, event);
          track({ name: "ui.drop" }, event.nativeEvent);
        }
      }
    }
  };
}

// src/components/DropTarget.tsx
function DropTarget2({
  analytics,
  accept,
  canDrop,
  getDropEffect,
  getAnnouncement,
  onDrop,
  render,
  ...props
}) {
  const target = useDropTarget2({ analytics, accept, canDrop, getDropEffect, getAnnouncement, onDrop });
  return useRender2({
    defaultTagName: "div",
    render,
    props: mergeProps2(props, target.props),
    state: { slot: "drop-target", over: target.isOver, effect: target.effect }
  });
}

// src/components/Kanban.tsx
import {
  useContext as useContext3,
  useEffect as useEffect2,
  useId as useId3,
  useLayoutEffect,
  useRef as useRef2,
  useState as useState3
} from "react";
import { mergeProps as mergeProps3 } from "@base-ui/react/merge-props";
import { ArrowDownIcon, ArrowUpIcon } from "lucide-react";
import { jsx as jsx4, jsxs as jsxs3, Fragment } from "react/jsx-runtime";
var boardClassName = "@container relative overflow-x-auto scroll-p-1";
var fillClassName = "h-full min-h-0 overflow-y-auto scroll-py-3 scroll-fade-y [--scroll-fade-size:0.75rem] [--scroll-fade-reveal:1rem]";
var LONG_PRESS_MS = 500;
var LONG_PRESS_SLOP = 10;
var stickyPanelHeaderClassName = "@3xl:sticky @3xl:top-0 @3xl:z-10 @3xl:-mx-3 @3xl:-mt-3 @3xl:-mb-3 @3xl:rounded-t-sm @3xl:bg-background @3xl:bg-linear-to-b @3xl:from-muted/30 @3xl:to-muted/30 @3xl:px-3 @3xl:pt-3 @3xl:pb-3";
var stickyReadOnlyHeaderClassName = "sticky top-0 z-10 -mb-3 bg-background pb-3 @3xl:-mx-3 @3xl:-mt-3 @3xl:rounded-t-sm @3xl:bg-linear-to-b @3xl:from-muted/30 @3xl:to-muted/30 @3xl:px-3 @3xl:pt-3";
var gridClassName = "grid gap-4 @3xl:auto-cols-[minmax(14rem,1fr)] @3xl:grid-flow-col";
var columnClassName = "flex min-w-0 flex-col gap-3 @3xl:min-h-48 rounded-sm border border-border bg-muted/30 p-3 data-over:border-primary";
var readOnlyGridClassName = "grid gap-6 p-px @3xl:auto-cols-[minmax(14rem,1fr)] @3xl:grid-flow-col @3xl:gap-4 @3xl:p-0";
var readOnlyColumnClassName = "flex min-w-0 flex-col gap-3 @3xl:rounded-sm @3xl:border @3xl:border-border @3xl:bg-muted/30 @3xl:p-3";
var readOnlyEndClassName = "@3xl:self-start";
var fillGridClassName = "@3xl:min-h-full";
var cardClassName = "grid gap-3 rounded-sm border border-input bg-card p-3 text-sm";
var flashClassName = "data-flash:kanban-flash";
function useCardDescriptions(describeItem) {
  const prefix = useId3();
  return (item, key) => {
    const description = describeItem?.(item);
    if (description === undefined || description === null || description === false || description === "")
      return {};
    const id = `${prefix}-${key}`;
    return {
      describedBy: id,
      element: /* @__PURE__ */ jsx4("span", {
        id,
        className: "sr-only",
        children: description
      })
    };
  };
}
var readOnlyCardClassName = `${cardClassName} outline-none focus-visible:border-focus focus-visible:ring-(length:--focus-extra) focus-visible:ring-focus`;
function ColumnHeader({
  label,
  count,
  className,
  refusal
}) {
  const heading = /* @__PURE__ */ jsxs3(Fragment, {
    children: [
      /* @__PURE__ */ jsx4("h2", {
        className: "text-sm font-semibold",
        children: label
      }),
      /* @__PURE__ */ jsx4(Badge2, {
        variant: "secondary",
        "aria-label": `${label} count`,
        children: count
      })
    ]
  });
  if (refusal === undefined)
    return /* @__PURE__ */ jsx4("header", {
      className: cn2("flex items-center justify-between gap-2", className),
      children: heading
    });
  return /* @__PURE__ */ jsxs3("header", {
    className: cn2("grid gap-1", className),
    children: [
      /* @__PURE__ */ jsx4("div", {
        className: "flex items-center justify-between gap-2",
        children: heading
      }),
      /* @__PURE__ */ jsx4("p", {
        "data-kanban-refusal": "",
        className: "text-xs text-muted-foreground",
        children: refusal
      })
    ]
  });
}
function EmptyColumn({ children }) {
  return /* @__PURE__ */ jsx4("p", {
    className: "py-6 text-center text-sm text-muted-foreground",
    children
  });
}
function getNextCard(cards, current, key) {
  const column = cards.findIndex((list) => list.includes(current));
  const index = cards[column].indexOf(current);
  if (key === "ArrowDown")
    return cards[column][index + 1];
  if (key === "ArrowUp")
    return cards[column][index - 1];
  if (key === "Home")
    return cards[column][0];
  if (key === "End")
    return cards[column].at(-1);
  const step = key === "ArrowRight" ? 1 : key === "ArrowLeft" ? -1 : 0;
  if (!step)
    return;
  for (let next = column + step;next >= 0 && next < cards.length; next += step) {
    const list = cards[next];
    if (list.length)
      return list[Math.min(index, list.length - 1)];
  }
  return;
}
function isCardTextCut(card) {
  if (!card)
    return false;
  return [...card.querySelectorAll('[data-slot="text"][data-clamp]')].some((text) => text.scrollHeight > text.clientHeight + 1 || text.scrollWidth > text.clientWidth + 1);
}
function useCardTooltips() {
  const boardRef = useRef2(null);
  const [openId, setOpenId] = useState3();
  const press = useRef2(null);
  const isPressOpened = useRef2(false);
  const cancelPress = () => {
    if (press.current)
      clearTimeout(press.current.timer);
    press.current = null;
  };
  useEffect2(() => cancelPress, []);
  const isCut = (id) => isCardTextCut(boardRef.current?.querySelector(`[data-kanban-card="${CSS.escape(id)}"]`));
  return {
    boardRef,
    openId,
    onOpenChange: (id, open) => {
      if (open) {
        if (isCut(id))
          setOpenId(id);
        return;
      }
      setOpenId((current) => current === id ? undefined : current);
    },
    getPressProps: (id) => ({
      onPointerDown: (event) => {
        cancelPress();
        isPressOpened.current = false;
        if (event.pointerType !== "touch")
          return;
        const timer = setTimeout(() => {
          press.current = null;
          if (!isCut(id))
            return;
          isPressOpened.current = true;
          setOpenId(id);
        }, LONG_PRESS_MS);
        press.current = { x: event.clientX, y: event.clientY, timer };
      },
      onPointerMove: (event) => {
        const start = press.current;
        if (start && Math.hypot(event.clientX - start.x, event.clientY - start.y) > LONG_PRESS_SLOP)
          cancelPress();
      },
      onPointerUp: cancelPress,
      onPointerCancel: cancelPress,
      onClickCapture: (event) => {
        if (!isPressOpened.current)
          return;
        isPressOpened.current = false;
        event.preventDefault();
        event.stopPropagation();
      },
      onContextMenu: (event) => {
        if (press.current || isPressOpened.current)
          event.preventDefault();
      }
    })
  };
}
var MOVE_SHORTCUTS = [
  "Control+Shift+ArrowLeft",
  "Control+Shift+ArrowRight",
  "Meta+Shift+ArrowLeft",
  "Meta+Shift+ArrowRight",
  "Alt+ArrowUp",
  "Alt+ArrowDown"
].join(" ");
var dropBeforeClassName = "relative data-drop-before:before:absolute data-drop-before:before:inset-x-0 data-drop-before:before:-top-[5px] data-drop-before:before:h-0.5 data-drop-before:before:bg-primary";
var dropEndClassName = "h-0.5 bg-primary";
function isSamePlace(cards, item, target) {
  if (item.columnId !== target.columnId)
    return false;
  if (target.beforeId === item.id)
    return true;
  const index = cards.indexOf(item);
  return target.beforeId === undefined ? index === cards.length - 1 : cards[index + 1]?.id === target.beforeId;
}
function useBoardDrop({ getRefusal, accept, onRefused, onAccepted, onDrop }) {
  const drag = useContext3(DragDropContext);
  const target = useDropTarget2({
    accept: [accept],
    canDrop: (dragged) => {
      const { item, reason } = getRefusal(dragged.data);
      return item !== undefined && reason === undefined;
    },
    onDrop: (dragged) => {
      if (typeof dragged.data === "string")
        onDrop(dragged.data);
    }
  });
  return {
    isOver: target.isOver,
    props: mergeProps3(target.props, {
      onDragOver: (event) => {
        if (!drag?.active || drag.active.type !== accept || !event.dataTransfer.types.includes(accept))
          return;
        const { item, reason } = getRefusal(drag.active.data);
        if (!item)
          return;
        if (reason === undefined)
          onAccepted();
        else
          onRefused(item.id, reason);
      }
    })
  };
}
function CardShell({ cardProps, content, tooltip, isTooltipOpen, onTooltipOpenChange }) {
  if (tooltip === undefined)
    return /* @__PURE__ */ jsx4("div", {
      ...cardProps,
      children: content
    });
  return /* @__PURE__ */ jsxs3(Tooltip2, {
    open: isTooltipOpen,
    onOpenChange: onTooltipOpenChange,
    children: [
      /* @__PURE__ */ jsx4(TooltipTrigger2, {
        render: /* @__PURE__ */ jsx4("div", {
          ...cardProps
        }),
        children: content
      }),
      /* @__PURE__ */ jsx4(TooltipContent2, {
        children: tooltip
      })
    ]
  });
}
function MovableCard({
  item,
  disabled,
  drop,
  ...frame
}) {
  const source = useDragSource2({ type: drop.accept, data: item.id, labels: [item.title], disabled });
  const target = useBoardDrop(drop);
  return /* @__PURE__ */ jsxs3("li", {
    className: dropBeforeClassName,
    "data-drop-before": target.isOver ? "" : undefined,
    children: [
      /* @__PURE__ */ jsx4(CardShell, {
        ...frame,
        cardProps: {
          ...mergeProps3(frame.cardProps, source.props, target.props),
          "data-dragging": source.isDragging ? "" : undefined
        }
      }),
      frame.description
    ]
  });
}
function MovableColumn({ label, className, children, drop }) {
  const target = useBoardDrop(drop);
  return /* @__PURE__ */ jsxs3("section", {
    ...target.props,
    "aria-label": label,
    "data-scroll": "none",
    "data-over": target.isOver ? "" : undefined,
    className,
    children: [
      children,
      target.isOver && /* @__PURE__ */ jsx4("div", {
        "aria-hidden": "true",
        "data-kanban-drop-end": "",
        className: dropEndClassName
      })
    ]
  });
}
function Board({
  label,
  columns,
  items,
  onItemsChange,
  renderItem,
  canMove,
  getMoveRefusal,
  onMoveRefused,
  disabled,
  emptyLabel,
  density,
  describeItem,
  fill = false,
  itemTooltip,
  flashItemIds
}) {
  const isMovable = onItemsChange !== undefined;
  const cards = columns.map((column) => items.filter((item) => item.columnId === column.id));
  const getDescription = useCardDescriptions(describeItem);
  const tooltips = useCardTooltips();
  const drag = useContext3(DragDropContext);
  const boardId = useId3();
  const type = `application/x-kanban-${boardId.replaceAll(":", "").toLowerCase()}`;
  const [currentId, setCurrentId] = useState3();
  const [refusal, setRefusal] = useState3();
  const focusedId = useRef2(undefined);
  const movedId = useRef2(undefined);
  const tabStopId = items.some((item) => item.id === currentId) ? currentId : cards.flat()[0]?.id;
  const findCard = (id) => tooltips.boardRef.current?.querySelector(`[data-kanban-card="${CSS.escape(id)}"]`);
  useLayoutEffect(() => {
    const moved = movedId.current;
    movedId.current = undefined;
    const id = moved ?? focusedId.current;
    if (!id)
      return;
    const card = findCard(id);
    if (!card || card === document.activeElement)
      return;
    if (document.activeElement && document.activeElement !== document.body)
      return;
    card.focus({ preventScroll: true });
    card.scrollIntoView({ block: "nearest", inline: "nearest" });
  });
  const dragging = drag?.active;
  const latest = useRef2({ refusal, items, onMoveRefused });
  latest.current = { refusal, items, onMoveRefused };
  useEffect2(() => {
    if (dragging)
      return;
    const { refusal: ended, items: current, onMoveRefused: report } = latest.current;
    if (ended?.source !== "drag")
      return;
    setRefusal(undefined);
    const item = current.find((candidate) => candidate.id === ended.itemId);
    if (item)
      report?.(item, ended.reason);
  }, [dragging]);
  const getRefusal = (item, target) => {
    const reason = getMoveRefusal?.(item, target);
    if (reason !== undefined)
      return reason;
    if (canMove && !canMove(item, target.columnId)) {
      const column = columns.find((candidate) => candidate.id === target.columnId);
      return `${item.title} can't move to ${column?.label ?? target.columnId}`;
    }
    return;
  };
  const apply = (item, target) => {
    if (!onItemsChange || disabled)
      return;
    const remaining = items.filter((candidate) => candidate.id !== item.id);
    const index = target.beforeId ? remaining.findIndex((candidate) => candidate.id === target.beforeId) : remaining.length;
    remaining.splice(index < 0 ? remaining.length : index, 0, { ...item, columnId: target.columnId });
    onItemsChange(remaining, { item, ...target });
  };
  const moveByKey = (item, target) => {
    const reason = getRefusal(item, target);
    if (reason !== undefined) {
      setRefusal({ itemId: item.id, columnId: target.columnId, reason, source: "key" });
      onMoveRefused?.(item, reason);
      return;
    }
    setRefusal(undefined);
    if (disabled)
      return;
    movedId.current = item.id;
    apply(item, target);
  };
  const getDrop = (target) => ({
    accept: type,
    getRefusal: (data) => {
      const item = items.find((candidate) => candidate.id === data);
      if (!item || disabled)
        return {};
      if (isSamePlace(cards[columns.findIndex((column) => column.id === item.columnId)] ?? [], item, target))
        return { item };
      return { item, reason: getRefusal(item, target) };
    },
    onRefused: (itemId, reason) => setRefusal((current) => current?.source === "drag" && current.itemId === itemId && current.columnId === target.columnId ? current : { itemId, columnId: target.columnId, reason, source: "drag" }),
    onAccepted: () => setRefusal((current) => current?.source === "drag" ? undefined : current),
    onDrop: (itemId) => {
      setRefusal(undefined);
      const item = items.find((candidate) => candidate.id === itemId);
      if (!item)
        return;
      const columnCards = cards[columns.findIndex((column) => column.id === item.columnId)] ?? [];
      if (!isSamePlace(columnCards, item, target))
        apply(item, target);
    }
  });
  const onKeyDown = (event, item, columnIndex) => {
    if (event.target !== event.currentTarget)
      return;
    const list = cards[columnIndex];
    if (isMovable) {
      const isMod = event.metaKey || event.ctrlKey;
      if (isMod && event.shiftKey && !event.altKey && (event.key === "ArrowLeft" || event.key === "ArrowRight")) {
        event.preventDefault();
        const column = columns[columnIndex + (event.key === "ArrowRight" ? 1 : -1)];
        if (column)
          moveByKey(item, { columnId: column.id });
        return;
      }
      if (event.altKey && !isMod && !event.shiftKey && (event.key === "ArrowUp" || event.key === "ArrowDown")) {
        event.preventDefault();
        const index = list.indexOf(item);
        const columnId = columns[columnIndex].id;
        if (event.key === "ArrowUp" && index > 0)
          moveByKey(item, { columnId, beforeId: list[index - 1].id });
        if (event.key === "ArrowDown" && index < list.length - 1)
          moveByKey(item, { columnId, beforeId: list[index + 2]?.id });
        return;
      }
    }
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey)
      return;
    if (refusal?.source === "key")
      setRefusal(undefined);
    if (event.key === "Enter") {
      event.preventDefault();
      event.currentTarget.querySelector("a[href], button:not(:disabled)")?.click();
      return;
    }
    const next = getNextCard(cards, item, event.key);
    if (!next)
      return;
    event.preventDefault();
    findCard(next.id)?.focus();
  };
  const shownRefusal = refusal && (refusal.source === "key" || dragging) ? refusal : undefined;
  return /* @__PURE__ */ jsx4("div", {
    ref: tooltips.boardRef,
    role: "region",
    "aria-label": label,
    "data-density": density,
    "data-kanban-board": "",
    "data-fill": fill ? "" : undefined,
    className: cn2(boardClassName, fill && fillClassName),
    onDragLeave: (event) => {
      if (!(event.relatedTarget instanceof Node) || !event.currentTarget.contains(event.relatedTarget))
        setRefusal((current) => current?.source === "drag" ? undefined : current);
    },
    onBlur: (event) => {
      if (!(event.relatedTarget instanceof Node) || !event.currentTarget.contains(event.relatedTarget))
        setRefusal((current) => current?.source === "key" ? undefined : current);
    },
    children: /* @__PURE__ */ jsx4("div", {
      className: cn2(readOnlyGridClassName, fill && fillGridClassName),
      children: columns.map((column, columnIndex) => {
        const list = cards[columnIndex];
        const header = /* @__PURE__ */ jsx4(ColumnHeader, {
          label: column.label,
          count: list.length,
          className: fill ? stickyReadOnlyHeaderClassName : undefined,
          refusal: shownRefusal?.columnId === column.id ? shownRefusal.reason : undefined
        });
        const body = /* @__PURE__ */ jsxs3(Fragment, {
          children: [
            header,
            /* @__PURE__ */ jsx4("ol", {
              className: "grid gap-2",
              children: list.map((item, index) => {
                const description = getDescription(item, `${columnIndex}-${index}`);
                const content = renderItem ? renderItem(item) : /* @__PURE__ */ jsx4("h3", {
                  className: "font-medium",
                  children: item.title
                });
                const cardProps = {
                  role: "group",
                  "aria-label": item.title,
                  "aria-describedby": description.describedBy,
                  "aria-keyshortcuts": isMovable && !disabled ? MOVE_SHORTCUTS : undefined,
                  tabIndex: item.id === tabStopId ? 0 : -1,
                  "data-kanban-card": item.id,
                  "data-flash": flashItemIds?.includes(item.id) ? "" : undefined,
                  "data-scroll": "none",
                  className: cn2(readOnlyCardClassName, flashClassName, isMovable && "data-dragging:opacity-50", itemTooltip && "[-webkit-touch-callout:none] pointer-coarse:select-none"),
                  onFocus: () => {
                    focusedId.current = item.id;
                    setCurrentId(item.id);
                  },
                  onBlur: (event) => {
                    const card = event.currentTarget;
                    queueMicrotask(() => {
                      if (card.isConnected && focusedId.current === item.id)
                        focusedId.current = undefined;
                    });
                  },
                  onKeyDown: (event) => onKeyDown(event, item, columnIndex),
                  ...itemTooltip ? tooltips.getPressProps(item.id) : {}
                };
                const frame = {
                  cardProps,
                  content,
                  tooltip: itemTooltip?.(item),
                  isTooltipOpen: tooltips.openId === item.id && !dragging,
                  onTooltipOpenChange: (open) => tooltips.onOpenChange(item.id, open),
                  description: description.element
                };
                if (isMovable)
                  return /* @__PURE__ */ jsx4(MovableCard, {
                    item,
                    disabled,
                    drop: getDrop({ columnId: column.id, beforeId: item.id }),
                    ...frame
                  }, item.id);
                return /* @__PURE__ */ jsxs3("li", {
                  children: [
                    /* @__PURE__ */ jsx4(CardShell, {
                      ...frame
                    }),
                    description.element
                  ]
                }, item.id);
              })
            }),
            !list.length && /* @__PURE__ */ jsx4(EmptyColumn, {
              children: emptyLabel
            })
          ]
        });
        if (isMovable)
          return /* @__PURE__ */ jsx4(MovableColumn, {
            label: column.label,
            className: readOnlyColumnClassName,
            drop: getDrop({ columnId: column.id }),
            children: body
          }, column.id);
        return /* @__PURE__ */ jsx4("section", {
          "aria-label": column.label,
          "data-scroll": "none",
          className: cn2(readOnlyColumnClassName, !fill && readOnlyEndClassName),
          children: body
        }, column.id);
      })
    })
  });
}
function Kanban2(props) {
  const {
    label,
    columns,
    items,
    onItemsChange,
    renderItem,
    canMove,
    disabled,
    emptyLabel = "No items",
    density,
    describeItem,
    fill = false,
    moveControls = true
  } = props;
  const boardId = useId3();
  const getDescription = useCardDescriptions(describeItem);
  if (!onItemsChange)
    return /* @__PURE__ */ jsx4(Board, {
      ...props,
      emptyLabel
    });
  if (!moveControls)
    return /* @__PURE__ */ jsx4(DragDropProvider2, {
      announce: false,
      children: /* @__PURE__ */ jsx4(Board, {
        ...props,
        emptyLabel
      })
    });
  const type = `application/x-kanban-${boardId.replaceAll(":", "").toLowerCase()}`;
  const canDropInto = (data, columnId) => typeof data === "string" && !disabled && items.some((item) => item.id === data && (!canMove || canMove(item, columnId)));
  const move = (id, columnId, beforeId) => {
    const item = items.find((candidate) => candidate.id === id);
    if (!item || disabled || !columns.some((column) => column.id === columnId) || canMove && !canMove(item, columnId) || id === beforeId)
      return;
    const remaining = items.filter((candidate) => candidate.id !== id);
    const index = beforeId ? remaining.findIndex((candidate) => candidate.id === beforeId) : remaining.length;
    remaining.splice(index < 0 ? remaining.length : index, 0, { ...item, columnId });
    onItemsChange(remaining, { item, columnId, beforeId });
  };
  return /* @__PURE__ */ jsx4(DragDropProvider2, {
    children: /* @__PURE__ */ jsx4("div", {
      role: "region",
      "aria-label": label,
      "data-density": density,
      "data-fill": fill ? "" : undefined,
      className: cn2(boardClassName, fill && fillClassName),
      children: /* @__PURE__ */ jsx4("div", {
        className: cn2(gridClassName, fill && fillGridClassName),
        children: columns.map((column, columnIndex) => {
          const cards = items.filter((item) => item.columnId === column.id);
          return /* @__PURE__ */ jsxs3(DropTarget2, {
            accept: [type],
            canDrop: (item) => canDropInto(item.data, column.id),
            onDrop: (item) => {
              if (typeof item.data === "string")
                move(item.data, column.id);
            },
            render: /* @__PURE__ */ jsx4("section", {
              "aria-label": column.label,
              "data-scroll": "none"
            }),
            className: columnClassName,
            children: [
              /* @__PURE__ */ jsx4(ColumnHeader, {
                label: column.label,
                count: cards.length,
                className: fill ? stickyPanelHeaderClassName : undefined
              }),
              /* @__PURE__ */ jsx4("ol", {
                className: "grid gap-2",
                children: cards.map((item, index) => {
                  const description = getDescription(item, `${columnIndex}-${index}`);
                  return /* @__PURE__ */ jsxs3("li", {
                    children: [
                      /* @__PURE__ */ jsx4(DropTarget2, {
                        accept: [type],
                        canDrop: (drag) => canDropInto(drag.data, column.id),
                        onDrop: (drag) => {
                          if (typeof drag.data === "string")
                            move(drag.data, column.id, item.id);
                        },
                        children: /* @__PURE__ */ jsxs3(DragSource2, {
                          type,
                          data: item.id,
                          labels: [item.title],
                          disabled,
                          className: cn2(cardClassName, flashClassName, "data-dragging:opacity-50"),
                          role: "group",
                          "aria-label": item.title,
                          "aria-describedby": description.describedBy,
                          "data-kanban-card": item.id,
                          "data-flash": props.flashItemIds?.includes(item.id) ? "" : undefined,
                          "data-scroll": "none",
                          children: [
                            /* @__PURE__ */ jsx4("div", {
                              children: renderItem ? renderItem(item) : /* @__PURE__ */ jsx4("h3", {
                                className: "font-medium",
                                children: item.title
                              })
                            }),
                            /* @__PURE__ */ jsxs3("div", {
                              className: cn2("flex flex-wrap items-center gap-1", fill && "@max-3xl:[&_button]:scroll-mt-10"),
                              children: [
                                /* @__PURE__ */ jsx4(OptionSelect2, {
                                  "aria-label": `Move ${item.title} to`,
                                  size: "sm",
                                  value: column.id,
                                  disabled,
                                  onValueChange: (next) => move(item.id, next),
                                  options: columns.map((target) => ({
                                    value: target.id,
                                    label: target.label,
                                    disabled: Boolean(canMove && !canMove(item, target.id))
                                  }))
                                }),
                                /* @__PURE__ */ jsxs3("span", {
                                  className: "inline-flex gap-1",
                                  children: [
                                    /* @__PURE__ */ jsx4(Button2, {
                                      type: "button",
                                      variant: "outline",
                                      size: "icon-sm",
                                      hitArea: "large",
                                      "aria-label": `Move ${item.title} up`,
                                      disabled: disabled || index === 0,
                                      onClick: () => move(item.id, column.id, cards[index - 1]?.id),
                                      children: /* @__PURE__ */ jsx4(ArrowUpIcon, {})
                                    }),
                                    /* @__PURE__ */ jsx4(Button2, {
                                      type: "button",
                                      variant: "outline",
                                      size: "icon-sm",
                                      hitArea: "large",
                                      "aria-label": `Move ${item.title} down`,
                                      disabled: disabled || index === cards.length - 1,
                                      onClick: () => move(cards[index + 1].id, column.id, item.id),
                                      children: /* @__PURE__ */ jsx4(ArrowDownIcon, {})
                                    })
                                  ]
                                })
                              ]
                            })
                          ]
                        })
                      }),
                      description.element
                    ]
                  }, item.id);
                })
              }),
              !cards.length && /* @__PURE__ */ jsx4(EmptyColumn, {
                children: emptyLabel
              })
            ]
          }, column.id);
        })
      })
    })
  });
}

export { Tabs2, tabsListVariants2, TabsList2, TabsTrigger2, TabsContent2, DragDropPreview2, DragDropProvider2, useDragSource2, DragSource2, useDragDrop2, useDropTarget2, DropTarget2, Kanban2 };
