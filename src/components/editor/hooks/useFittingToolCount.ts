import { useLayoutEffect, useRef, useState, type RefObject } from "react";
import { getFittingToolCount } from "../getFittingToolCount.js";

interface IFittingTools {
  /** Attach to the toolbar, which must not grow with its content. */
  toolbarRef: RefObject<HTMLDivElement | null>;
  /** How many leading tools fit beside the overflow button. All of them before the first measurement. */
  count: number;
}

/** Measures how many of the toolbar's equally wide buttons fit, again whenever the toolbar or its buttons resize. */
export function useFittingToolCount(groupSizes: readonly number[]): IFittingTools {
  const toolbarRef = useRef<HTMLDivElement>(null);
  const [count, setCount] = useState(() => groupSizes.reduce((sum, size) => sum + size, 0));
  const sizesKey = groupSizes.join(" ");

  useLayoutEffect(() => {
    const toolbar = toolbarRef.current;
    // The first tool never moves to the menu, so it stands for the size of every button at the current density.
    const tool = toolbar?.querySelector("button");
    if (!toolbar || !tool) return;
    const sizes = sizesKey.split(" ").map(Number);
    const measure = (): void => {
      const style = getComputedStyle(toolbar);
      const rem = parseFloat(getComputedStyle(toolbar.ownerDocument.documentElement).fontSize);
      setCount(
        getFittingToolCount(sizes, {
          available: toolbar.clientWidth - parseFloat(style.paddingInlineStart) - parseFloat(style.paddingInlineEnd),
          tool: tool.getBoundingClientRect().width,
          gap: parseFloat(style.columnGap),
          // ToolbarSeparator is a 1px line with a quarter-rem margin on each side.
          separator: 1 + rem / 2,
        }),
      );
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(toolbar);
    observer.observe(tool);
    return () => observer.disconnect();
  }, [sizesKey]);

  return { toolbarRef, count };
}
