import { useLayoutEffect, useRef, useState, type RefObject } from "react";
import { flushSync } from "react-dom";
import { getToolbarPart } from "../toolbar/getToolbarPart.js";
import { measureToolbarOverflow } from "../toolbar/measureToolbarOverflow.js";
import type { IToolbarOverflow } from "../toolbar/types.js";

const NO_OVERFLOW: IToolbarOverflow = { moved: [], hiddenIds: new Set(), variant: "outline" };

function isSameOverflow(a: IToolbarOverflow, b: IToolbarOverflow): boolean {
  return (
    a.variant === b.variant &&
    a.hiddenIds.size === b.hiddenIds.size &&
    [...a.hiddenIds].every((id) => b.hiddenIds.has(id)) &&
    a.moved.length === b.moved.length &&
    a.moved.every((item, index) => item.id === b.moved[index]?.id && item.section === b.moved[index].section)
  );
}

/**
 * Keeps track of the controls that do not fit the toolbar's width, again whenever the toolbar or the content of a
 * control changes. Attach `menuSlotRef` to the toolbar's last child, which holds the menu button.
 */
export function useToolbarOverflow(isEnabled: boolean): {
  menuSlotRef: RefObject<HTMLSpanElement | null>;
  overflow: IToolbarOverflow;
} {
  const menuSlotRef = useRef<HTMLSpanElement>(null);
  const [overflow, setOverflow] = useState(NO_OVERFLOW);

  useLayoutEffect(() => {
    const menuSlot = menuSlotRef.current;
    const toolbar = menuSlot?.parentElement;
    if (!isEnabled || !menuSlot || !toolbar) return;
    let current = NO_OVERFLOW;
    const isFocusInside = (): boolean =>
      toolbar.contains(toolbar.ownerDocument.activeElement) ||
      // The open menu is rendered outside the toolbar.
      menuSlot.querySelector('[aria-expanded="true"]') !== null;

    /** Renders before the next paint, so a control never shows cut off. */
    const update = (): void => {
      const hadFocus = isFocusInside();
      const next = measureToolbarOverflow(toolbar, menuSlot);
      if (!next || isSameOverflow(current, next)) return;
      const [firstMoved] = current.moved;
      current = next;
      flushSync(() => setOverflow(next));
      if (!hadFocus || isFocusInside()) return;
      // The focused control went into the menu, or the menu went away while it had focus.
      const target = menuSlot.querySelector("button") ?? (firstMoved && getToolbarPart(toolbar, firstMoved.id));
      target?.focus();
    };
    // The controls themselves are not observed: they are replaced as they move, which a ResizeObserver cannot follow
    // within one frame without a "loop completed" error. The toolbar grows or shrinks with their density, and the other
    // listeners cover their text and font.
    const sizes = new ResizeObserver(update);
    sizes.observe(toolbar);
    // A toolbar as wide as its content does not grow with the space around it, so its parent counts too.
    if (toolbar.parentElement) sizes.observe(toolbar.parentElement);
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
