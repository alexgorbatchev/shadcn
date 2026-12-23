import { type ComponentProps, type JSX } from "react";
export declare function FeedbackDialog({ reasons, selected, note, sent, onToggleReason, onNoteChange, onSubmit, ...props }: IFeedbackDialogProps): JSX.Element;
interface IFeedbackDialogProps extends Omit<ComponentProps<"div">, "children" | "className" | "style" | "onSubmit"> {
    reasons: readonly string[];
    selected: readonly string[];
    note: string;
    sent: boolean;
    onToggleReason?: (reason: string) => void;
    onNoteChange?: (note: string) => void;
    onSubmit?: () => void;
}
export {};
