import type { ReactElement } from "react";
export interface IImageSwipeDividerProps {
    /** Percentage of the image width showing the before image, from the left edge. */
    value: number;
    onValueChange: (value: number) => void;
    beforeLabel: string;
    afterLabel: string;
}
/**
 * Draggable divider between the before (left) and after (right) images. Base UI's slider supplies the native range
 * semantics, keyboard steps and pointer capture; only the handle accepts pointer input so the rest of the image keeps
 * native panning. Put it last in a positioned box that stacks both images, and clip the before image to its first `value`
 * percent. The layout is physical, so it stays left-to-right in right-to-left documents.
 */
export declare function ImageSwipeDivider({ value, onValueChange, beforeLabel, afterLabel, }: IImageSwipeDividerProps): ReactElement;
