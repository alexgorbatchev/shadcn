import {
  DragDropSourceContext,
  useDragSource2
} from "./chunk-s691tkj6.js";
import {
  cn2
} from "./chunk-0crpymmr.js";
import {
  buttonVariants2
} from "./chunk-9b8pb1x0.js";

// src/drag-drop/ReorderContext.ts
import { createContext } from "react";
var ReorderContext = createContext(null);

// src/drag-drop/reorder.ts
function findReorderItem(lists, itemId) {
  for (const list of lists) {
    const position = list.items.findIndex((item) => item.id === itemId);
    const entry = list.items[position];
    if (entry)
      return { entry, listId: list.id, position };
  }
  return;
}
function getReorderSiblings(list, itemId) {
  return list.items.filter((item) => item.id !== itemId);
}
function isSamePlace(a, b) {
  return a.listId === b.listId && a.position === b.position;
}
function getNextPlace(lists, itemId, place, step) {
  const index = lists.findIndex((list) => list.id === place.listId);
  const list = lists[index];
  if (!list)
    return;
  const position = place.position + step;
  if (position >= 0 && position <= getReorderSiblings(list, itemId).length)
    return { listId: list.id, position };
  const neighbor = lists[index + step];
  if (!neighbor)
    return;
  return { listId: neighbor.id, position: step === 1 ? 0 : getReorderSiblings(neighbor, itemId).length };
}
function describePlace(lists, itemId, place) {
  const list = lists.find((candidate) => candidate.id === place.listId);
  if (!list)
    return "";
  return `position ${place.position + 1} of ${getReorderSiblings(list, itemId).length + 1} in ${list.label}`;
}

// src/components/ReorderHandle.tsx
import { GripVerticalIcon } from "lucide-react";
import { useCallback, useContext } from "react";

// src/hooks/useTouchDrag.ts
import { useEffect, useRef } from "react";
var DRAG_THRESHOLD = 6;
var SCROLL_EDGE = 48;
var SCROLL_SPEED = 12;
function findScroller(element) {
  for (let parent = element.parentElement;parent; parent = parent.parentElement) {
    if (parent.scrollHeight > parent.clientHeight && /auto|scroll/.test(getComputedStyle(parent).overflowY))
      return parent;
  }
  return document.scrollingElement;
}
function getScrollStep(scroller, y) {
  const isPage = scroller === document.scrollingElement;
  const bounds = scroller.getBoundingClientRect();
  const top = isPage ? 0 : Math.max(0, bounds.top);
  const bottom = isPage ? window.innerHeight : Math.min(window.innerHeight, bounds.bottom);
  const intoTop = Math.min(1, (top + SCROLL_EDGE - y) / SCROLL_EDGE);
  const intoBottom = Math.min(1, (y - (bottom - SCROLL_EDGE)) / SCROLL_EDGE);
  if (intoTop > 0)
    return -SCROLL_SPEED * intoTop;
  return intoBottom > 0 ? SCROLL_SPEED * intoBottom : 0;
}
function useTouchDrag({ onMove }) {
  const press = useRef(null);
  const drag = useRef(null);
  const send = (target, type, current, relatedTarget) => target.dispatchEvent(new DragEvent(type, {
    bubbles: true,
    cancelable: true,
    composed: true,
    clientX: current.x,
    clientY: current.y,
    dataTransfer: current.transfer,
    relatedTarget
  }));
  const track = (current) => {
    const next = document.elementFromPoint(current.x, current.y);
    if (current.over && current.over !== next)
      send(current.over, "dragleave", current, next);
    current.over = next;
    current.isAccepted = next !== null && !send(next, "dragover", current);
  };
  const finish = (isDropped) => {
    const current = drag.current;
    press.current = null;
    drag.current = null;
    if (!current)
      return;
    cancelAnimationFrame(current.frame);
    if (current.over) {
      if (isDropped && current.isAccepted)
        send(current.over, "drop", current);
      else
        send(current.over, "dragleave", current, null);
    }
    send(current.source, "dragend", current);
  };
  const scroll = () => {
    const current = drag.current;
    if (!current)
      return;
    if (current.scroller) {
      const before = current.scroller.scrollTop;
      current.scroller.scrollTop = before + getScrollStep(current.scroller, current.y);
      if (current.scroller.scrollTop !== before)
        track(current);
    }
    current.frame = requestAnimationFrame(scroll);
  };
  const latestFinish = useRef(finish);
  latestFinish.current = finish;
  useEffect(() => () => latestFinish.current(false), []);
  return {
    isPressed: () => press.current !== null,
    props: {
      onPointerDown: (event) => {
        if (event.pointerType !== "touch" || !event.isPrimary)
          return;
        press.current = {
          source: event.currentTarget,
          pointerId: event.pointerId,
          x: event.clientX,
          y: event.clientY
        };
        event.currentTarget.setPointerCapture(event.pointerId);
      },
      onPointerMove: (event) => {
        const start = press.current;
        if (!start || start.pointerId !== event.pointerId)
          return;
        if (!drag.current) {
          if (Math.hypot(event.clientX - start.x, event.clientY - start.y) < DRAG_THRESHOLD)
            return;
          const started = {
            ...start,
            transfer: new DataTransfer,
            over: null,
            isAccepted: false,
            scroller: findScroller(start.source),
            frame: 0
          };
          if (!send(start.source, "dragstart", started)) {
            press.current = null;
            return;
          }
          started.frame = requestAnimationFrame(scroll);
          drag.current = started;
        }
        drag.current.x = event.clientX;
        drag.current.y = event.clientY;
        onMove(event.clientX, event.clientY);
        track(drag.current);
      },
      onPointerUp: () => finish(true),
      onPointerCancel: () => finish(false),
      onContextMenu: (event) => {
        if (press.current)
          event.preventDefault();
      }
    }
  };
}

// src/components/ReorderHandle.tsx
import { jsx } from "react/jsx-runtime";
function ReorderHandle2({ itemId, ...props }) {
  const context = useContext(ReorderContext);
  const entry = context && findReorderItem(context.lists, itemId)?.entry;
  return entry ? /* @__PURE__ */ jsx(Grip, {
    context,
    entry,
    ...props
  }) : null;
}
function Grip({ context, entry, className, ...props }) {
  const { type, disabled, active, setHandle } = context;
  const drag = useContext(DragDropSourceContext);
  const source = useDragSource2({ type, data: entry.id, labels: [entry.label], effectAllowed: "move", disabled });
  const touch = useTouchDrag({ onMove: (x, y) => drag?.movePreview(x, y) });
  const { id } = entry;
  const ref = useCallback((element) => setHandle(id, element), [setHandle, id]);
  return /* @__PURE__ */ jsx("span", {
    ...props,
    ...source.props,
    ...touch.props,
    ref,
    role: "button",
    tabIndex: 0,
    "aria-label": `Reorder ${entry.label}`,
    "aria-describedby": context.instructionsId,
    "aria-disabled": disabled || undefined,
    "aria-pressed": active?.source === "key" && active.itemId === id,
    "data-slot": "reorder-handle",
    "data-base-ui-swipe-ignore": "",
    className: cn2(buttonVariants2({ variant: "ghost", size: "icon-sm" }), "cursor-grab touch-none select-none [-webkit-touch-callout:none] active:cursor-grabbing aria-disabled:cursor-default aria-disabled:opacity-50 aria-pressed:bg-primary/15", className),
    onDragStart: (event) => {
      if (touch.isPressed() && event.nativeEvent.isTrusted) {
        event.preventDefault();
        return;
      }
      source.props.onDragStart?.(event);
    },
    onDragEnd: (event) => {
      context.clear();
      source.props.onDragEnd?.(event);
    },
    onKeyDown: (event) => context.onHandleKeyDown(event, id),
    onFocus: () => context.onHandleFocus(id),
    onBlur: (event) => context.onHandleBlur(event.currentTarget, id),
    children: /* @__PURE__ */ jsx(GripVerticalIcon, {
      "aria-hidden": "true"
    })
  });
}

// src/components/ReorderItem.tsx
import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { useContext as useContext2, useEffect as useEffect2, useRef as useRef2 } from "react";
function getLine(context, itemId) {
  const { active, lists } = context;
  const list = lists.find((candidate) => candidate.id === active?.listId);
  if (!active || !list)
    return;
  const from = findReorderItem(lists, active.itemId);
  if (!from || isSamePlace(from, active))
    return;
  const siblings = getReorderSiblings(list, active.itemId);
  if (siblings[active.position]?.id === itemId)
    return "before";
  return active.position === siblings.length && siblings.at(-1)?.id === itemId ? "after" : undefined;
}
var lineClassName = "relative data-[reorder-line=after]:after:absolute data-[reorder-line=after]:after:inset-x-0 data-[reorder-line=after]:after:-bottom-1.5 data-[reorder-line=after]:after:z-1 data-[reorder-line=after]:after:h-0.5 data-[reorder-line=after]:after:bg-primary data-[reorder-line=before]:before:absolute data-[reorder-line=before]:before:inset-x-0 data-[reorder-line=before]:before:-top-1.5 data-[reorder-line=before]:before:z-1 data-[reorder-line=before]:before:h-0.5 data-[reorder-line=before]:before:bg-primary forced-colors:data-[reorder-line=after]:after:bg-[Highlight] forced-colors:data-[reorder-line=before]:before:bg-[Highlight]";
function ReorderItem2({ itemId, className, ref, render, ...props }) {
  const context = useContext2(ReorderContext);
  const isListed = context !== null && findReorderItem(context.lists, itemId) !== undefined;
  const line = isListed ? getLine(context, itemId) : undefined;
  const data = isListed ? { "data-reorder-item": itemId, "data-reorder-line": line } : {};
  const element = useRef2(null);
  const keyLine = context?.active?.source === "key" ? line : undefined;
  useEffect2(() => {
    if (keyLine)
      element.current?.scrollIntoView({ block: "nearest" });
  }, [keyLine]);
  return useRender({
    defaultTagName: "div",
    render,
    ref: ref ? [ref, element] : element,
    props: mergeProps(props, {
      ...data,
      className: cn2(isListed && lineClassName, "data-moving:opacity-50", className)
    }),
    state: { slot: "reorder-item", moving: isListed && context.active?.itemId === itemId }
  });
}

export { ReorderContext, findReorderItem, getReorderSiblings, isSamePlace, getNextPlace, describePlace, ReorderHandle2, ReorderItem2 };
