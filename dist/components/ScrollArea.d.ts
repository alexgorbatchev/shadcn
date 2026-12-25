import type { IDensityProps } from "../density/types.js";
import { type ReactElement, type ReactNode } from "react";
import { ScrollArea as ScrollAreaPrimitive } from "@base-ui/react/scroll-area";
type ScrollAreaProps = ScrollAreaPrimitive.Root.Props & IDensityProps & {
    scrollbars?: ReactNode;
    /** Take the remaining space of a parent flex layout, such as a Stack, and scroll within it. */
    grow?: boolean;
};
declare function ScrollArea({ density, className, children, scrollbars, grow, ...props }: ScrollAreaProps): ReactElement;
/** Wrap content that changes size to update the scrollbars before the user scrolls. */
declare function ScrollAreaContent(props: ScrollAreaPrimitive.Content.Props): ReactElement;
type ScrollBarProps = ScrollAreaPrimitive.Scrollbar.Props & IDensityProps;
declare function ScrollBar({ density, className, orientation, ...props }: ScrollBarProps): ReactElement;
export { ScrollArea, ScrollAreaContent, ScrollBar };
