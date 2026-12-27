import { type KeyboardEvent } from "react";
type HighlightSource = "keyboard" | "pointer";
interface IHighlightSourceProps {
    "data-highlight-source": HighlightSource | undefined;
    onKeyDownCapture: (event: KeyboardEvent) => void;
    onPointerMoveCapture: () => void;
}
/**
 * Marks a list with the input that last moved its highlight, so its rows draw a ring for the keyboard and only a fill
 * for the pointer. `:focus-visible` cannot tell: it never matches a row highlighted while focus stays in a text field,
 * and it keeps matching rows the pointer moves through after a keyboard opened the menu.
 */
export declare function useHighlightSource(): IHighlightSourceProps;
export {};
