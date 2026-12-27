import type { ComponentProps, ReactElement } from "react";
import { type VariantProps } from "class-variance-authority";
declare const framedImageVariants: (props?: ({
    size?: "contain" | "fill" | "intrinsic" | null | undefined;
} & import("class-variance-authority/types").ClassProp) | undefined) => string;
export type FramedImageSize = NonNullable<VariantProps<typeof framedImageVariants>["size"]>;
export interface IFramedImageProps extends ComponentProps<"img"> {
    /** `intrinsic` (the default) keeps the image's own size within the column and 70% of the viewport height. */
    size?: FramedImageSize;
}
/**
 * An agent-supplied or user-supplied image framed as evidence: a visible edge in both themes and a height cap so a
 * tall capture never pushes the rest of the page a screen down.
 */
export declare function FramedImage({ size, className, alt, ...props }: IFramedImageProps): ReactElement;
export {};
