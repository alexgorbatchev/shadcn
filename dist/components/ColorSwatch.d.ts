import type { ComponentProps, ReactElement } from "react";
type ColorSwatchProps = Omit<ComponentProps<"span">, "color"> & {
    /** Any CSS color, such as one a person chose or a category owns. */
    color: string;
    /** `square` (the default) reads as a sample of a color; `circle` marks the person or thing that owns it. */
    shape?: "square" | "circle";
};
/**
 * A small sample of a color that comes from data. Its edge keeps 3:1 against the page, so a color close to the surface
 * still shows where it ends. It is decorative and hidden from assistive technology: name the color, or what it stands
 * for, in the text beside it.
 */
declare function ColorSwatch({ color, shape, className, style, ...props }: ColorSwatchProps): ReactElement;
export { ColorSwatch };
export type { ColorSwatchProps };
