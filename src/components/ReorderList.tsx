import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { useContext, useEffect, useRef, type DragEvent, type ReactElement } from "react";
import { getReorderSiblings } from "../drag-drop/reorder.js";
import { ReorderContext } from "../drag-drop/ReorderContext.js";
import type { IReorderPlace } from "../drag-drop/types.js";
import { useDropTarget } from "../hooks/useDropTarget.js";
import { cn } from "../utils/cn.js";

type ReorderListState = { slot: "reorder-list"; over: boolean };
export type ReorderListProps = useRender.ComponentProps<"div", ReorderListState> & {
  /** The list's id in the `lists` of the `Reorder` around it. */
  listId: string;
};

/**
 * The area where a dragged item lands in one list: before the first item whose middle is below the pointer. Put the
 * list's heading and its empty state inside it, so an empty list can be dropped on.
 */
export function ReorderList({ listId, className, ref, render, ...props }: ReorderListProps): ReactElement {
  const context = useContext(ReorderContext);
  if (!context) throw new Error("ReorderList requires Reorder.");
  const { type, lists, disabled, active } = context;
  const list = lists.find((candidate) => candidate.id === listId);

  const getPlace = (itemId: string, event: DragEvent<HTMLElement>): IReorderPlace => {
    const siblings = new Set(list ? getReorderSiblings(list, itemId).map((item) => item.id) : []);
    const above = [...event.currentTarget.querySelectorAll<HTMLElement>("[data-reorder-item]")].filter((element) => {
      const bounds = element.getBoundingClientRect();
      return siblings.has(element.dataset.reorderItem ?? "") && bounds.top + bounds.height / 2 < event.clientY;
    });
    return { listId, position: above.length };
  };

  const target = useDropTarget({
    analytics: false,
    accept: [type],
    canDrop: () => list !== undefined && !disabled,
    getDropEffect: (item, event) => {
      if (typeof item?.data === "string") context.hover(item.data, getPlace(item.data, event));
      return "move";
    },
    onDrop: (item, event) => {
      if (typeof item.data === "string") context.drop(item.data, getPlace(item.data, event));
    },
  });

  // Items show where a move would land between them; a list without any other item shows it on itself.
  const isEmptyTarget =
    list !== undefined &&
    active?.listId === listId &&
    getReorderSiblings(list, active.itemId).length === 0 &&
    !list.items.some((item) => item.id === active.itemId);

  const element = useRef<HTMLDivElement>(null);
  const isKeyTarget = isEmptyTarget && active.source === "key";
  useEffect(() => {
    if (isKeyTarget) element.current?.scrollIntoView({ block: "nearest" });
  }, [isKeyTarget]);

  return useRender({
    defaultTagName: "div",
    render,
    ref: ref ? [ref, element] : element,
    props: mergeProps<"div">(props, target.props, {
      onDragLeave: (event: DragEvent<HTMLElement>) => {
        if (!(event.relatedTarget instanceof Node) || !event.currentTarget.contains(event.relatedTarget))
          context.clear();
      },
      className: cn("rounded-sm data-over:outline-2 data-over:outline-offset-4 data-over:outline-primary", className),
    }),
    state: { slot: "reorder-list", over: isEmptyTarget },
  });
}
