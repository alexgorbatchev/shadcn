import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { useContext, useEffect, useRef, type ReactElement } from "react";
import { findReorderItem, getReorderSiblings, isSamePlace } from "../drag-drop/reorder.js";
import { ReorderContext } from "../drag-drop/ReorderContext.js";
import type { IReorderContext } from "../drag-drop/types.js";
import { cn } from "../utils/cn.js";

type ReorderItemState = { slot: "reorder-item"; moving: boolean };
export type ReorderItemProps = useRender.ComponentProps<"div", ReorderItemState> & {
  /** The item's id in the `lists` of the `Reorder` around it. */
  itemId: string;
};

/** The side of the item that shows the line where the item being moved would land. */
function getLine(context: IReorderContext, itemId: string): "before" | "after" | undefined {
  const { active, lists } = context;
  const list = lists.find((candidate) => candidate.id === active?.listId);
  if (!active || !list) return undefined;
  const from = findReorderItem(lists, active.itemId);
  if (!from || isSamePlace(from, active)) return undefined;
  const siblings = getReorderSiblings(list, active.itemId);
  if (siblings[active.position]?.id === itemId) return "before";
  return active.position === siblings.length && siblings.at(-1)?.id === itemId ? "after" : undefined;
}

// The line sits in the gap beside the item, over whatever is there, so nothing moves while an item is dragged.
const lineClassName =
  "relative data-[reorder-line=after]:after:absolute data-[reorder-line=after]:after:inset-x-0 data-[reorder-line=after]:after:-bottom-1.5 data-[reorder-line=after]:after:z-1 data-[reorder-line=after]:after:h-0.5 data-[reorder-line=after]:after:bg-primary data-[reorder-line=before]:before:absolute data-[reorder-line=before]:before:inset-x-0 data-[reorder-line=before]:before:-top-1.5 data-[reorder-line=before]:before:z-1 data-[reorder-line=before]:before:h-0.5 data-[reorder-line=before]:before:bg-primary forced-colors:data-[reorder-line=after]:after:bg-[Highlight] forced-colors:data-[reorder-line=before]:before:bg-[Highlight]";

/** One item of a `ReorderList`. Outside a `Reorder`, or with an id none of its lists has, it is a plain element. */
export function ReorderItem({ itemId, className, ref, render, ...props }: ReorderItemProps): ReactElement {
  const context = useContext(ReorderContext);
  const isListed = context !== null && findReorderItem(context.lists, itemId) !== undefined;
  const line = isListed ? getLine(context, itemId) : undefined;
  const data: Record<`data-${string}`, string | undefined> = isListed
    ? { "data-reorder-item": itemId, "data-reorder-line": line }
    : {};
  const element = useRef<HTMLDivElement>(null);
  // Keys can choose a place out of view; a pointer is already looking at its own.
  const keyLine = context?.active?.source === "key" ? line : undefined;
  useEffect(() => {
    if (keyLine) element.current?.scrollIntoView({ block: "nearest" });
  }, [keyLine]);
  return useRender({
    defaultTagName: "div",
    render,
    ref: ref ? [ref, element] : element,
    props: mergeProps<"div">(props, {
      ...data,
      className: cn(isListed && lineClassName, "data-moving:opacity-50", className),
    }),
    state: { slot: "reorder-item", moving: isListed && context.active?.itemId === itemId },
  });
}
