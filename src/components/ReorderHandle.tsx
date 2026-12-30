import { GripVerticalIcon } from "lucide-react";
import { useCallback, useContext, type ComponentProps, type ReactElement } from "react";
import { findReorderItem } from "../drag-drop/reorder.js";
import { ReorderContext } from "../drag-drop/ReorderContext.js";
import type { IReorderContext, IReorderEntry } from "../drag-drop/types.js";
import { useDragSource } from "../hooks/useDragSource.js";
import { useTouchDrag } from "../hooks/useTouchDrag.js";
import { DragDropSourceContext } from "../drag-drop/DragDropContext.js";
import { cn } from "../utils/cn.js";
import { buttonVariants } from "./Button.js";

export type ReorderHandleProps = Omit<ComponentProps<"span">, "children" | "role" | "tabIndex"> & {
  /** The item's id in the `lists` of the `Reorder` around it. */
  itemId: string;
};

/** The grip that moves one item. It renders nothing outside a `Reorder`, or for an item none of its lists has. */
export function ReorderHandle({ itemId, ...props }: ReorderHandleProps): ReactElement | null {
  const context = useContext(ReorderContext);
  const entry = context && findReorderItem(context.lists, itemId)?.entry;
  return entry ? <Grip context={context} entry={entry} {...props} /> : null;
}

interface IGripProps extends ComponentProps<"span"> {
  context: IReorderContext;
  entry: IReorderEntry;
}

function Grip({ context, entry, className, ...props }: IGripProps): ReactElement {
  const { type, disabled, active, setHandle } = context;
  const drag = useContext(DragDropSourceContext);
  const source = useDragSource({ type, data: entry.id, labels: [entry.label], effectAllowed: "move", disabled });
  const touch = useTouchDrag({ onMove: (x, y) => drag?.movePreview(x, y) });
  const { id } = entry;
  const ref = useCallback((element: HTMLSpanElement | null) => setHandle(id, element), [setHandle, id]);
  return (
    // A span, because Firefox does not start a drag from a button element.
    <span
      {...props}
      {...source.props}
      {...touch.props}
      ref={ref}
      role="button"
      tabIndex={0}
      aria-label={`Reorder ${entry.label}`}
      aria-describedby={context.instructionsId}
      aria-disabled={disabled || undefined}
      aria-pressed={active?.source === "key" && active.itemId === id}
      data-slot="reorder-handle"
      // A finger on the grip drags the item, not the drawer around it.
      data-base-ui-swipe-ignore=""
      className={cn(
        buttonVariants({ variant: "ghost", size: "icon-sm" }),
        "cursor-grab touch-none select-none [-webkit-touch-callout:none] active:cursor-grabbing aria-disabled:cursor-default aria-disabled:opacity-50 aria-pressed:bg-primary/15",
        className,
      )}
      onDragStart={(event) => {
        // A long-press that starts the browser's own drag would take the touch away from this one.
        if (touch.isPressed() && event.nativeEvent.isTrusted) {
          event.preventDefault();
          return;
        }
        source.props.onDragStart?.(event);
      }}
      onDragEnd={(event) => {
        context.clear();
        source.props.onDragEnd?.(event);
      }}
      onKeyDown={(event) => context.onHandleKeyDown(event, id)}
      onFocus={() => context.onHandleFocus(id)}
      onBlur={(event) => context.onHandleBlur(event.currentTarget, id)}
    >
      <GripVerticalIcon aria-hidden="true" />
    </span>
  );
}
