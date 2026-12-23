import { type ReactElement, type ReactNode } from "react";
import type { IDensityProps } from "../density/types.js";
export interface ILinkDialogProps extends IDensityProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    /** Names the dialog and what is shared, such as "Invitation link". */
    title: string;
    description?: ReactNode;
    url: string;
    /** What the reader must know before closing, such as when the link expires or that it is shown only once. */
    note?: ReactNode;
}
/**
 * Shows a link to hand to someone else, with copy and, where the device has one, its share sheet. The link stays
 * readable and selectable, so it can still be taken by hand when the browser refuses the clipboard.
 */
export declare function LinkDialog({ open, onOpenChange, title, description, url, note, density, }: ILinkDialogProps): ReactElement;
