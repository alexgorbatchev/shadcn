import {
  useCallback,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import type { ReactElement } from "react";
import type { IAnalyticsProps } from "../analytics/types.js";
import { ReorderContext } from "../drag-drop/ReorderContext.js";
import { describePlace, findReorderItem, getNextPlace, isSamePlace } from "../drag-drop/reorder.js";
import type {
  IReorderActive,
  IReorderContext,
  IReorderListEntry,
  IReorderMove,
  IReorderPlace,
} from "../drag-drop/types.js";
import { useAnalytics } from "../hooks/useAnalytics.js";
import { DragDropProvider } from "./DragDropProvider.js";

export type ReorderProps = IAnalyticsProps & {
  /** The lists in the order they appear, each with its items in order. An item in no list has no handle. */
  lists: readonly IReorderListEntry[];
  /**
   * Called once per finished move. Show the new order at once, by passing the reordered `lists`, and go back to the old
   * ones if saving fails. A drop where the item already was is no move.
   */
  onMove: (move: IReorderMove) => void;
  /** Keeps the handles in place but refuses new moves, such as while the last one is being saved. */
  disabled?: boolean;
  children: ReactNode;
};

/**
 * Lets people put the items of one or more vertical lists in order, and move them between lists, by dragging a handle
 * with a mouse or a finger, or by keys on it: Space picks the item up, the up and down arrows choose its place, running
 * on into the next list, Space drops it and Escape puts it back. Every step is announced.
 */
export function Reorder({ analytics, lists, onMove, disabled = false, children }: ReorderProps): ReactElement {
  const track = useAnalytics("Reorder", analytics);
  const id = useId();
  const [active, setActive] = useState<IReorderActive | null>(null);
  const [announcement, setAnnouncement] = useState("");
  const handles = useRef(new Map<string, HTMLElement>());
  // The item whose handle has focus, kept while a move takes the handle out of the page, so it gets focus back.
  const focusedId = useRef<string | undefined>(undefined);

  useLayoutEffect(() => {
    if (focusedId.current === undefined) return;
    const handle = handles.current.get(focusedId.current);
    // Only when nothing else has focus: a handle never takes it from another control.
    if (!handle || (document.activeElement && document.activeElement !== document.body)) return;
    handle.focus({ preventScroll: true });
    handle.scrollIntoView({ block: "nearest" });
  });

  const drop = (itemId: string, place: IReorderPlace): void => {
    setActive(null);
    const found = findReorderItem(lists, itemId);
    if (!found || disabled) return;
    if (isSamePlace(found, place)) {
      setAnnouncement(`${found.entry.label} stayed where it was.`);
      return;
    }
    setAnnouncement(`Moved ${found.entry.label} to ${describePlace(lists, itemId, place)}.`);
    onMove({ itemId, fromListId: found.listId, listId: place.listId, position: place.position });
    track({ name: "ui.drop" });
  };

  const onHandleKeyDown = (event: KeyboardEvent<HTMLElement>, itemId: string): void => {
    const found = findReorderItem(lists, itemId);
    if (!found || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    const { label } = found.entry;
    const lifted = active?.source === "key" && active.itemId === itemId ? active : null;
    const isToggle = event.key === " " || event.key === "Enter";
    const step = event.key === "ArrowDown" ? 1 : event.key === "ArrowUp" ? -1 : 0;
    if (!isToggle && !(lifted && (step || event.key === "Escape"))) return;
    // Escape puts the item back without also closing the dialog or drawer around it.
    event.preventDefault();
    event.stopPropagation();
    if (!lifted) {
      if (disabled || event.repeat) return;
      setActive({ itemId, source: "key", listId: found.listId, position: found.position });
      setAnnouncement(
        `Picked up ${label}, ${describePlace(lists, itemId, found)}. Use the up and down arrow keys to move it, Space to drop it, Escape to cancel.`,
      );
      return;
    }
    if (event.key === "Escape") {
      setActive(null);
      setAnnouncement(`Cancelled. ${label} stayed where it was.`);
      return;
    }
    if (step) {
      const next = getNextPlace(lists, itemId, lifted, step);
      if (!next) return;
      setActive({ itemId, source: "key", ...next });
      setAnnouncement(`${label}, ${describePlace(lists, itemId, next)}.`);
      return;
    }
    if (!event.repeat) drop(itemId, lifted);
  };

  const setHandle = useCallback<IReorderContext["setHandle"]>((itemId, element) => {
    if (element) handles.current.set(itemId, element);
    else handles.current.delete(itemId);
  }, []);

  const context: IReorderContext = {
    type: useMemo(() => `application/x-reorder-${id.replaceAll(/[^a-z0-9]/gi, "").toLowerCase()}`, [id]),
    lists,
    disabled,
    active,
    instructionsId: `${id}-instructions`,
    hover: (itemId, place) =>
      setActive((current) =>
        current?.source === "drag" && current.itemId === itemId && isSamePlace(current, place)
          ? current
          : { itemId, source: "drag", ...place },
      ),
    clear: () => setActive(null),
    drop,
    onHandleKeyDown,
    onHandleFocus: (itemId) => {
      focusedId.current = itemId;
    },
    onHandleBlur: (element, itemId) => {
      setActive((current) => (current?.source === "key" ? null : current));
      // A handle removed from the page while focused keeps its claim until it returns in its new place.
      queueMicrotask(() => {
        if (element.isConnected && focusedId.current === itemId) focusedId.current = undefined;
      });
    },
    setHandle,
  };

  return (
    <ReorderContext value={context}>
      {/* The moves are announced here, with their places, so the provider's own drag status stays silent. */}
      <DragDropProvider announce={false}>{children}</DragDropProvider>
      <span id={context.instructionsId} hidden>
        Press Space to pick it up, then the up and down arrow keys to move it.
      </span>
      <span role="status" aria-label="Reorder status" aria-live="assertive" aria-atomic="true" className="sr-only">
        {announcement}
      </span>
    </ReorderContext>
  );
}
