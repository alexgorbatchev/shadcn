"use client";

import { useEffect, useRef, type ComponentProps, type ReactElement } from "react";
import { useMergedRefs } from "@base-ui/utils/useMergedRefs";
import { cn } from "../utils/cn.js";

type GridOverlayProps = ComponentProps<"div"> & {
  /** Number of equal columns drawn across the viewport. */
  columns?: number;
};

/**
 * Numbered columns drawn over the whole viewport, to align an interface to. It has 16px margins and 8px gutters, takes
 * no pointer input, and is hidden from assistive technology. Render it only while the grid is wanted.
 */
function GridOverlay({ columns = 32, className, style, ref, ...props }: GridOverlayProps): ReactElement {
  const node = useRef<HTMLDivElement>(null);
  const mergedRef = useMergedRefs(ref, node);
  // The browser's top layer covers every stacking context and ignores transformed ancestors, wherever this is rendered.
  useEffect(() => node.current!.showPopover(), []);

  return (
    <div
      ref={mergedRef}
      popover="manual"
      aria-hidden="true"
      data-slot="grid-overlay"
      className={cn(
        "pointer-events-none fixed inset-0 m-0 size-full max-h-none max-w-none gap-x-2 overflow-hidden border-0 bg-transparent px-4 py-0 text-destructive open:grid",
        className,
      )}
      style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`, ...style }}
      {...props}
    >
      {Array.from({ length: columns }, (_, index) => (
        <div
          key={index}
          data-slot="grid-overlay-column"
          className="@container flex items-end border-x border-current/55 bg-current/10"
        >
          <span className="w-full pb-0.5 text-center text-[0.625rem] tabular-nums @max-[1rem]:hidden">{index + 1}</span>
        </div>
      ))}
    </div>
  );
}

export { GridOverlay };
export type { GridOverlayProps };
