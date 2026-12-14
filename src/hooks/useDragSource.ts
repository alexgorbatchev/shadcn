import { useContext, useId } from "react";
import { DragDropSourceContext } from "../drag-drop/DragDropContext.js";
import type { IDragSource, IDragSourceOptions } from "../drag-drop/types.js";

export function useDragSource({
  type,
  data,
  labels,
  effectAllowed = "copyMove",
  disabled = false,
}: IDragSourceOptions): IDragSource {
  const context = useContext(DragDropSourceContext);
  if (!context) throw new Error("Drag and drop requires DragDropProvider.");
  const { active, start, end } = context;
  const sourceId = useId();
  return {
    isDragging: active?.sourceId === sourceId,
    props: {
      draggable: !disabled,
      onDragStart: (event) => {
        if (event.defaultPrevented) return;
        event.stopPropagation();
        const dragged = disabled ? [] : typeof labels === "function" ? labels() : labels;
        if (dragged.length === 0) {
          event.preventDefault();
          return;
        }
        start(event, { sourceId, type, data, labels: dragged }, effectAllowed);
      },
      onDragEnd: end,
    },
  };
}
