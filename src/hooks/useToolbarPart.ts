import { use, useId, useLayoutEffect } from "react";
import { getToolbarPart } from "../toolbar/getToolbarPart.js";
import { ToolbarOverflowContext } from "../toolbar/ToolbarOverflowContext.js";
import type { IToolbarMovedItem, ToolbarOverflowPart } from "../toolbar/types.js";

interface IToolbarPart {
  /** Attributes that let the toolbar measure the part. */
  partProps: { "data-overflow-part"?: ToolbarOverflowPart; "data-overflow-id"?: string };
  /** Whether the part is out of the toolbar for lack of room. */
  isMoved: boolean;
}

/** Registers a part of a toolbar that may leave it. `isPinned` keeps the part in the toolbar. */
export function useToolbarPart(part: ToolbarOverflowPart, isPinned = false): IToolbarPart {
  const id = useId();
  const overflow = use(ToolbarOverflowContext);
  if (!overflow || isPinned) return { partProps: {}, isMoved: false };
  return {
    partProps: { "data-overflow-part": part, "data-overflow-id": id },
    isMoved: overflow.hiddenIds.has(id),
  };
}

/** Hands a moved control to the overflow menu, again after each render, so the menu shows its current state. */
export function useToolbarMovedItem({ partProps, isMoved }: IToolbarPart, item: IToolbarMovedItem): void {
  const overflow = use(ToolbarOverflowContext);
  const id = partProps["data-overflow-id"];
  useLayoutEffect(() => {
    if (!overflow || !isMoved || id === undefined) return;
    const hasText = Boolean(getToolbarPart(overflow.menuSlotRef.current?.parentElement, id)?.textContent?.trim());
    overflow.store.publish(id, hasText ? { ...item, label: undefined } : item);
  });
}
