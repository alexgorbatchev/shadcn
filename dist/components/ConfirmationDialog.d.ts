import { type ReactElement, type ReactNode } from "react";
interface IConfirmationDialogProps {
    open: boolean;
    title: string;
    description: string;
    confirmLabel: string;
    /** The icon before `confirmLabel`, such as a trash can for a deletion; a check mark by default. */
    confirmIcon?: ReactElement;
    onOpenChange: (open: boolean) => void;
    onConfirm: () => void | Promise<void>;
    renderError?: (error: unknown) => ReactNode;
}
export declare function ConfirmationDialog({ open, title, description, confirmLabel, confirmIcon, onOpenChange, onConfirm, renderError, }: IConfirmationDialogProps): ReactElement;
export {};
