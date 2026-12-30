// src/drag-drop/DragDropContext.ts
import { createContext } from "react";
var DragDropContext = createContext(null);
var DragDropSourceContext = createContext(null);

// src/hooks/useDragSource.ts
import { useContext, useId } from "react";
function useDragSource2({
  type,
  data,
  labels,
  effectAllowed = "copyMove",
  disabled = false
}) {
  const context = useContext(DragDropSourceContext);
  if (!context)
    throw new Error("Drag and drop requires DragDropProvider.");
  const { active, start, end } = context;
  const sourceId = useId();
  return {
    isDragging: active?.sourceId === sourceId,
    props: {
      draggable: !disabled,
      onDragStart: (event) => {
        if (event.defaultPrevented)
          return;
        event.stopPropagation();
        const dragged = disabled ? [] : typeof labels === "function" ? labels() : labels;
        if (dragged.length === 0) {
          event.preventDefault();
          return;
        }
        start(event, { sourceId, type, data, labels: dragged }, effectAllowed);
      },
      onDragEnd: end
    }
  };
}

export { DragDropContext, DragDropSourceContext, useDragSource2 };
