import type { ComponentProps, ReactElement } from "react";
import { type VariantProps } from "class-variance-authority";
declare const imageRegionMarkerVariants: (props?: ({
    variant?: "difference" | "draft" | "comment" | null | undefined;
} & import("class-variance-authority/types").ClassProp) | undefined) => string;
export type ImageRegionMarkerVariant = NonNullable<VariantProps<typeof imageRegionMarkerVariants>["variant"]>;
/** A length in CSS pixels, or any CSS length such as a percentage of the positioned image box. */
export type ImageRegionLength = number | string;
/** Where a region sits inside its positioned image box. */
export interface IImageRegionBox {
    left: ImageRegionLength;
    top: ImageRegionLength;
    width: ImageRegionLength;
    height: ImageRegionLength;
}
/** Where a badge sits relative to its marker's box. */
export interface IImageRegionBadgePosition {
    left: ImageRegionLength;
    top: ImageRegionLength;
}
export interface IImageRegionMarkerProps extends ComponentProps<"div"> {
    /** Which kind of region the marker outlines. Defaults to `comment`. */
    variant?: ImageRegionMarkerVariant;
    /** Emphasizes the currently focused or stepped-to marker above its siblings. */
    active?: boolean;
    /** The region's box inside the positioned image box. Lets consumers place the marker without passing `style`. */
    region?: IImageRegionBox;
}
/**
 * Outlines a region drawn over an image. Position it with `region` (`left`, `top`, `width`, `height`, in pixels or
 * any CSS length, such as percentages of the positioned image box). Children render inside the marker's box, such as
 * an `ImageRegionMarkerBadge` pinned to one of its corners.
 */
export declare function ImageRegionMarker({ variant, active, region, className, style, ...props }: IImageRegionMarkerProps): ReactElement;
export interface IImageRegionMarkerBadgeProps extends ComponentProps<"div"> {
    /** Where the badge sits relative to its marker's box. */
    position?: IImageRegionBadgePosition;
    /**
     * Whether the badge takes pointer input. Defaults to `true`; pass `false` while another gesture, such as drawing a
     * new region, owns the pointer so the badge does not intercept it.
     */
    interactive?: boolean;
}
/**
 * Holds an interactive control, such as a comment-count button, beside an `ImageRegionMarker`. Inside a marker it
 * carries that marker's outline colour and halo, so its edge stays visible on light and dark screenshots. Position it with `position`
 * relative to the marker's box; it receives pointer events although the marker does not, unless `interactive` is
 * `false`.
 */
export declare function ImageRegionMarkerBadge({ position, interactive, className, style, ...props }: IImageRegionMarkerBadgeProps): ReactElement;
export {};
