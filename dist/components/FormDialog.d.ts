import type { ComponentProps, FormEventHandler, ReactElement, ReactNode } from "react";
import type { IDensityProps } from "../density/types.js";
import { Button } from "./Button.js";
import { DialogContent } from "./Dialog.js";
interface IFormDialogProps extends IDensityProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    title: string;
    description?: ReactNode;
    size?: ComponentProps<typeof DialogContent>["size"];
    isBusy?: boolean;
    onSubmit?: FormEventHandler<HTMLFormElement>;
    submitLabel?: string;
    submitVariant?: ComponentProps<typeof Button>["variant"];
    submitDisabled?: boolean;
    primaryAction?: ReactNode;
    cancelLabel?: string;
    /** The message of an error alert below the body. The alert is a live region, so its message is announced. */
    error?: ReactNode;
    /**
     * A button that acts on the error, below its message and in the same alert. Use `Button`, or a native button with
     * `type="button"`, so it never submits the form. Renders nothing without `error`.
     */
    errorAction?: ReactNode;
    children: ReactNode;
}
/** Controlled dialog layout; the caller owns submission, validation, and pending state. */
export declare function FormDialog({ open, onOpenChange, title, description, size, density, isBusy, onSubmit, submitLabel, submitVariant, submitDisabled, primaryAction, cancelLabel, error, errorAction, children, }: IFormDialogProps): ReactElement;
export {};
