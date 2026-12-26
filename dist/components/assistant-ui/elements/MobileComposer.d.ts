import { type JSX, type ComponentProps } from "react";
export declare function MobileComposer({ value, keyboardOpen, running, actions, onAction, onAttach, onValueChange, onSend, onStop, onFocus, ...props }: IMobileComposerProps): JSX.Element;
interface IMobileComposerProps extends Omit<ComponentProps<"div">, "children" | "className" | "style" | "onFocus"> {
    value: string;
    keyboardOpen: boolean;
    running: boolean;
    actions: readonly string[];
    onAction?: (action: string) => void;
    onAttach?: () => void;
    onValueChange?: (value: string) => void;
    onSend?: () => void;
    onStop?: () => void;
    onFocus?: () => void;
}
export {};
