import type { ComponentProps, ReactElement } from "react";
import { type VariantProps } from "class-variance-authority";
declare const annotationMarkerVariants: (props?: ({
    variant?: "text" | "line" | "target" | "tint" | null | undefined;
    interactive?: boolean | null | undefined;
} & import("class-variance-authority/types").ClassProp) | undefined) => string;
/** Where a marker sits inside its positioned container, in CSS pixels or any CSS length. */
interface IAnnotationBox {
    left: number | string;
    top: number | string;
    width: number | string;
    height?: number | string;
}
type AnnotationMarkerProps = Omit<ComponentProps<"div">, "color"> & {
    variant?: NonNullable<VariantProps<typeof annotationMarkerVariants>["variant"]>;
    /** The marked box inside the positioned container. */
    box: IAnnotationBox;
    /** The colour of the line and the tint, such as an author's. The primary colour by default. */
    color?: string;
    /**
     * Takes the pointer, such as to open the comment. The marker stays hidden from assistive technology, so offer the
     * same action on a control people reach by keyboard.
     */
    interactive?: boolean;
};
/**
 * Marks a passage or an element from a layer above it, without touching the marked content: a commented range, the
 * element under an open comment, or the target of a jump. Place it with `box` in a positioned layer that covers the
 * content. Use `ImageRegionMarker` for a region of an image, whose outline has to show against any picture.
 */
declare function AnnotationMarker({ variant, box, color, interactive, className, style, ...props }: AnnotationMarkerProps): ReactElement;
export { AnnotationMarker, annotationMarkerVariants };
export type { AnnotationMarkerProps, IAnnotationBox };
