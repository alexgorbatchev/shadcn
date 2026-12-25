import { type RefObject, useLayoutEffect, useState } from "react";

interface IComposerMenuFit {
  shift: number;
  maxWidth: number;
  maxHeight: number;
  side: "top" | "bottom";
}
type ComposerMenuAlignment = "start" | "end";
type ComposerMenuFit = IComposerMenuFit | null;
const MENU_GAP = 8;
const VIEWPORT_GAP = 8;

export function useFitInComposer(
  menuRef: RefObject<HTMLDivElement | null>,
  contentRef: RefObject<HTMLDivElement | null>,
  align: ComposerMenuAlignment,
): ComposerMenuFit {
  const [fit, setFit] = useState<ComposerMenuFit>(null);

  useLayoutEffect(() => {
    const menu = menuRef.current;
    const content = contentRef.current;
    if (!menu || !content) return undefined;
    const doc = menu.ownerDocument;
    const win = doc.defaultView;
    if (!win) return undefined;
    const root = doc.documentElement;
    const bounds = menu.closest<HTMLElement>('[data-slot="composer"]') ?? root;
    const viewport = win.visualViewport;
    let positioner: Element | undefined;
    const measure = () => {
      const parent = menu.offsetParent;
      if (!parent) return;
      if (positioner !== parent) {
        if (positioner && positioner !== bounds) observer.unobserve(positioner);
        if (parent !== bounds) observer.observe(parent);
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
        if (
          current?.shift === shift &&
          current.maxWidth === maxWidth &&
          current.maxHeight === maxHeight &&
          current.side === side
        )
          return current;
        return { shift, maxWidth, maxHeight, side };
      });
    };
    let frame = 0;
    const schedule = () => {
      if (frame) return;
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
    // Scrolling an ancestor can move the composer without resizing it.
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
