import { useCallback, useEffect, useMemo, useRef, useState, type PropsWithChildren, type ReactElement } from "react";
import { flushSync } from "react-dom";
import { DragDropContext, DragDropSourceContext } from "../drag-drop/DragDropContext.js";
import type { IActiveDrag, IDragDropContext, IDragOver } from "../drag-drop/types.js";
import { DragDropPreview } from "./DragDropPreview.js";

interface IDragDropProviderProps extends PropsWithChildren {
  maxPreviewItems?: number;
  /**
   * Whether the provider's own status says how many items are being dragged, or a drop target's announcement while an
   * item is over it. Turn it off where the app speaks through
   * its own live regions only, and announce the drag's outcome there instead.
   */
  announce?: boolean;
}

export function DragDropProvider({
  children,
  maxPreviewItems = 5,
  announce = true,
}: IDragDropProviderProps): ReactElement {
  const [active, setActive] = useState<IActiveDrag | null>(null);
  const [over, setOver] = useState<IDragOver | null>(null);
  const preview = useRef<HTMLDivElement>(null);
  const end = useCallback((): void => {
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
  // Stable callbacks and memoized values, so a drag over targets renders only what reads the hovered target.
  const start = useCallback<IDragDropContext["start"]>((event, item, effect) => {
    event.dataTransfer.effectAllowed = effect;
    event.dataTransfer.setData(item.type, JSON.stringify(item.data) ?? "null");
    event.dataTransfer.setData("text/plain", item.labels.join("\n"));
    // The native browser snapshots its drag image synchronously during dragstart.
    flushSync(() => {
      setActive(item);
      setOver(null);
    });
    if (preview.current) event.dataTransfer.setDragImage(preview.current, 12, 12);
  }, []);
  const enter = useCallback<IDragDropContext["enter"]>(
    (next) =>
      setOver((current) =>
        current?.id === next.id &&
        current.type === next.type &&
        current.isAlt === next.isAlt &&
        current.effect === next.effect &&
        current.announcement === next.announcement
          ? current
          : next,
      ),
    [],
  );
  const leave = useCallback<IDragDropContext["leave"]>(
    (id) => setOver((current) => (current?.id === id ? null : current)),
    [],
  );
  const context = useMemo(() => ({ active, over, start, end, enter, leave }), [active, over, start, end, enter, leave]);
  const sourceContext = useMemo(() => ({ active, start, end }), [active, start, end]);
  return (
    <DragDropContext value={context}>
      <DragDropSourceContext value={sourceContext}>{children}</DragDropSourceContext>
      <div ref={preview} aria-hidden="true" className="pointer-events-none fixed -left-[10000px] top-0 w-max">
        <DragDropPreview labels={active?.labels ?? []} maxItems={maxPreviewItems} />
      </div>
      {announce && (
        <span role="status" aria-label="Drag status" aria-atomic="true" className="sr-only">
          {over?.announcement ??
            (active && `${active.labels.length} ${active.labels.length === 1 ? "item" : "items"} being dragged`)}
        </span>
      )}
    </DragDropContext>
  );
}
