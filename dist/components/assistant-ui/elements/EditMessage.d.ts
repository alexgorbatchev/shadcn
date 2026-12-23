import { type JSX, type ComponentProps } from "react";
export declare function EditMessage({ value, discardedReplies, editing, onValueChange, onSave, onCancel, onStartEdit, onFocusCapture, onBlurCapture, ...props }: IEditMessageProps): JSX.Element;
interface IEditMessageProps extends Omit<ComponentProps<"div">, "children" | "className" | "style"> {
    value: string;
    discardedReplies: number;
    editing: boolean;
    onValueChange?: (value: string) => void;
    onSave?: () => void;
    onCancel?: () => void;
    onStartEdit?: () => void;
}
export {};
