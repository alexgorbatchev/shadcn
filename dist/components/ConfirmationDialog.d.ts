import { type ReactElement, type ReactNode } from "react";
interface IConfirmationDialogProps {
    open: boolean;
    title: string;
    description: string;
    confirmLabel: string;
    onOpenChange: (open: boolean) => void;
    onConfirm: () => void | Promise<void>;
    renderError?: (error: unknown) => ReactNode;
}
export declare function ConfirmationDialog({ open, title, description, confirmLabel, onOpenChange, onConfirm, renderError, }: IConfirmationDialogProps): ReactElement;
export {};
