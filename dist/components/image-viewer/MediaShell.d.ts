import type { ComponentProps, ReactElement, ReactNode } from "react";
import type { IDensityProps } from "../../density/types.js";
import { Dialog } from "../Dialog.js";
export interface IMediaShellProps extends IDensityProps {
    open: boolean;
    /** Receives Base UI's change details, so Escape can close an inner layer first by calling `details.cancel()`. */
    onOpenChange: ComponentProps<typeof Dialog>["onOpenChange"];
    /** The shown item's name, such as an image's alt text or an option's label. Truncates to one line. */
    title: ReactNode;
    /** A one-line hint or status under the title, such as the keys the stage takes. */
    description?: ReactNode;
    /** The stage: an `ImageViewer`, `ImageGallery` or `ImageComparison`, optionally inside a side panel layout. */
    children: ReactNode;
}
/**
 * The full-screen shell every image, comparison, gallery and diagram opens in: a header with the shown item's name, a
 * hint line and an always visible Close, then a stage that fills the rest of the screen. Escape and Close close it.
 */
export declare function MediaShell({ open, onOpenChange, title, description, children, density, }: IMediaShellProps): ReactElement;
