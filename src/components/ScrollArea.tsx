import type { IDensityProps } from "../density/types.js";
import { useState, type ReactElement, type ReactNode } from "react";

import { ScrollArea as ScrollAreaPrimitive } from "@base-ui/react/scroll-area";
import { ScrollViewportContext } from "../scroll-area/ScrollViewportContext.js";
import { cn } from "../utils/cn.js";

type ScrollAreaProps = ScrollAreaPrimitive.Root.Props &
  IDensityProps & {
    scrollbars?: ReactNode;
    /** Take the remaining space of a parent flex layout, such as a Stack, and scroll within it. */
    grow?: boolean;
  };

function ScrollArea({
  density,
  className,
  children,
  scrollbars = <ScrollBar />,
  grow = false,
  ...props
}: ScrollAreaProps): ReactElement {
  const [viewport, setViewport] = useState<HTMLDivElement | null>(null);
  return (
    <ScrollAreaPrimitive.Root
      data-density={density}
      data-slot="scroll-area"
      className={(state) =>
        cn(
          "group/scroll-area relative flex min-h-0 flex-col",
          grow && "min-w-0 flex-1",
          typeof className === "function" ? className(state) : className,
        )
      }
      {...props}
    >
      {/* The viewport is positioned so absolutely positioned content, such as a visually hidden label, is laid out and
          clipped inside it; otherwise it would take the root as its containing block and stretch the page past it. */}
      {/* A horizontal scrollbar overlays the bottom edge, so while one shows the viewport keeps that strip clear and the
          last line of content never sits under the track. */}
      <ScrollAreaPrimitive.Viewport
        ref={setViewport}
        data-slot="scroll-area-viewport"
        className="relative size-full min-h-0 flex-1 rounded-[inherit] transition-[color,box-shadow] outline-none focus-visible:ring-2 focus-visible:ring-ring group-data-has-overflow-x/scroll-area:group-has-[>[data-slot=scroll-area-scrollbar][data-orientation=horizontal]]/scroll-area:pb-2.5"
      >
        <ScrollViewportContext value={viewport}>{children}</ScrollViewportContext>
      </ScrollAreaPrimitive.Viewport>
      {scrollbars}
      <ScrollAreaPrimitive.Corner />
    </ScrollAreaPrimitive.Root>
  );
}

/** Wrap content that changes size to update the scrollbars before the user scrolls. */
function ScrollAreaContent(props: ScrollAreaPrimitive.Content.Props): ReactElement {
  return <ScrollAreaPrimitive.Content data-slot="scroll-area-content" {...props} />;
}

type ScrollBarProps = ScrollAreaPrimitive.Scrollbar.Props & IDensityProps;

function ScrollBar({ density, className, orientation = "vertical", ...props }: ScrollBarProps): ReactElement {
  return (
    <ScrollAreaPrimitive.Scrollbar
      data-density={density}
      data-slot="scroll-area-scrollbar"
      data-orientation={orientation}
      orientation={orientation}
      className={(state) =>
        cn(
          "flex touch-none overflow-clip p-px transition-colors select-none data-[orientation=horizontal]:h-2.5 data-[orientation=horizontal]:flex-col data-[orientation=horizontal]:border-t data-[orientation=horizontal]:border-t-transparent data-[orientation=vertical]:w-2.5 data-[orientation=vertical]:border-s data-[orientation=vertical]:border-s-transparent",
          typeof className === "function" ? className(state) : className,
        )
      }
      {...props}
    >
      <ScrollAreaPrimitive.Thumb data-slot="scroll-area-thumb" className="relative flex-1 rounded-full bg-input" />
    </ScrollAreaPrimitive.Scrollbar>
  );
}

export { ScrollArea, ScrollAreaContent, ScrollBar };
