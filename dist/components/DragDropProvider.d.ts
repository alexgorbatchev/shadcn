import { type PropsWithChildren, type ReactElement } from "react";
interface IDragDropProviderProps extends PropsWithChildren {
    maxPreviewItems?: number;
    /**
     * Whether the provider's own status says how many items are being dragged, or a drop target's announcement while an
     * item is over it. Turn it off where the app speaks through
     * its own live regions only, and announce the drag's outcome there instead.
     */
    announce?: boolean;
}
export declare function DragDropProvider({ children, maxPreviewItems, announce, }: IDragDropProviderProps): ReactElement;
export {};
