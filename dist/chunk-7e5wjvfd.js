import {
  cn2
} from "./chunk-sz57pn6b.js";
import {
  floating
} from "./chunk-fw9zexth.js";

// src/components/assistant-ui/elements/ComposerMenu.tsx
import { forwardRef, useCallback, useRef } from "react";

// src/components/assistant-ui/hooks/useFitInComposer.ts
import { useLayoutEffect, useState } from "react";
var MENU_GAP = 8;
var VIEWPORT_GAP = 8;
function useFitInComposer(menuRef, contentRef, align) {
  const [fit, setFit] = useState(null);
  useLayoutEffect(() => {
    const menu = menuRef.current;
    const content = contentRef.current;
    if (!menu || !content)
      return;
    const doc = menu.ownerDocument;
    const win = doc.defaultView;
    if (!win)
      return;
    const root = doc.documentElement;
    const bounds = menu.closest('[data-slot="composer"]') ?? root;
    const viewport = win.visualViewport;
    let positioner;
    const measure = () => {
      const parent = menu.offsetParent;
      if (!parent)
        return;
      if (positioner !== parent) {
        if (positioner && positioner !== bounds)
          observer.unobserve(positioner);
        if (parent !== bounds)
          observer.observe(parent);
        positioner = parent;
      }
      const parentBox = parent.getBoundingClientRect();
      const boundsBox = bounds.getBoundingClientRect();
      const viewportLeft = viewport?.offsetLeft ?? 0;
      const viewportTop = viewport?.offsetTop ?? 0;
      const min = Math.max(boundsBox.left, viewportLeft + VIEWPORT_GAP);
      const max = Math.min(boundsBox.right, viewportLeft + (viewport?.width ?? root.clientWidth) - VIEWPORT_GAP);
      const maxWidth = Math.max(0, max - min);
      const left = parentBox.left + parent.clientLeft + menu.offsetLeft;
      const shift = Math.max(min - left, Math.min(0, max - left - Math.min(menu.offsetWidth, maxWidth)));
      const above = parentBox.top - viewportTop - MENU_GAP - VIEWPORT_GAP;
      const below = viewportTop + (viewport?.height ?? root.clientHeight) - parentBox.bottom - MENU_GAP - VIEWPORT_GAP;
      const height = content.offsetHeight + menu.offsetHeight - menu.clientHeight;
      const side = above < height && below > above ? "bottom" : "top";
      const maxHeight = Math.max(0, side === "bottom" ? below : above);
      setFit((current) => {
        if (current?.shift === shift && current.maxWidth === maxWidth && current.maxHeight === maxHeight && current.side === side)
          return current;
        return { shift, maxWidth, maxHeight, side };
      });
    };
    let frame = 0;
    const schedule = () => {
      if (frame)
        return;
      frame = win.requestAnimationFrame(() => {
        frame = 0;
        measure();
      });
    };
    const observer = new ResizeObserver(measure);
    observer.observe(bounds);
    observer.observe(menu);
    observer.observe(content);
    measure();
    doc.addEventListener("scroll", schedule, true);
    win.addEventListener("resize", schedule);
    viewport?.addEventListener("resize", schedule);
    viewport?.addEventListener("scroll", schedule);
    return () => {
      observer.disconnect();
      doc.removeEventListener("scroll", schedule, true);
      win.removeEventListener("resize", schedule);
      viewport?.removeEventListener("resize", schedule);
      viewport?.removeEventListener("scroll", schedule);
      win.cancelAnimationFrame(frame);
    };
  }, [menuRef, contentRef, align]);
  return fit;
}

// src/components/assistant-ui/elements/ComposerMenu.tsx
import { jsx } from "react/jsx-runtime";
var ComposerMenu2 = forwardRef(function ComposerMenu({ open, align = "start", children, ...props }, ref) {
  const menuRef = useRef(null);
  const contentRef = useRef(null);
  const fit = useFitInComposer(menuRef, contentRef, align);
  const composedRef = useCallback((node) => {
    menuRef.current = node;
    if (typeof ref === "function")
      return ref(node);
    if (ref)
      ref.current = node;
    return;
  }, [ref]);
  return /* @__PURE__ */ jsx("div", {
    "data-testid": "ComposerMenu",
    ref: composedRef,
    "data-slot": "composer-menu",
    "data-scroll": "none",
    "data-open": open || undefined,
    inert: !open,
    style: fit ? { maxHeight: fit.maxHeight, maxWidth: fit.maxWidth, translate: `${fit.shift}px 0` } : undefined,
    className: cn2(floating, "absolute z-10 flex w-full flex-col rounded-md", fit?.side === "bottom" ? "top-full mt-2" : "bottom-full mb-2", align === "start" ? "start-0" : "end-0", "transition-opacity duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none", open ? " opacity-100" : "pointer-events-none opacity-0"),
    ...props,
    children: /* @__PURE__ */ jsx("div", {
      className: "min-h-0 overflow-y-auto",
      children: /* @__PURE__ */ jsx("div", {
        ref: contentRef,
        className: "flex flex-col gap-0.5 p-1.5",
        children
      })
    })
  });
});

export { ComposerMenu2 };
