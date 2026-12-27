import type { ComponentProps, ReactElement } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../utils/cn.js";

const framedImageVariants = cva(
  // A 1px edge in the media-edge token keeps at least 3:1 against the page in both themes, so a white screenshot in
  // the light theme and a black one in the dark theme still show where they end. object-contain keeps the image's
  // ratio whatever box it gets, so it is never stretched or squashed.
  "rounded-xs border border-media-edge object-contain",
  {
    variants: {
      size: {
        /**
         * Natural size, scaled down to the column width and to at most 70% of the viewport height, never cropped. It
         * starts its row in a flex column instead of stretching to the column's width, which would squash a tall image
         * capped by the height limit.
         */
        intrinsic: "h-auto max-h-[70vh] w-auto max-w-full self-start",
        /** Fills its container's width, as in a grid of thumbnails. */
        fill: "block h-auto w-full",
        /**
         * As large as fits the width and height of its container, which needs a height of its own. The edge stays on the
         * image, not on the space beside it. An image smaller than the container keeps its own size.
         */
        contain: "block h-auto max-h-full w-auto max-w-full",
      },
    },
    defaultVariants: { size: "intrinsic" },
  },
);

export type FramedImageSize = NonNullable<VariantProps<typeof framedImageVariants>["size"]>;

export interface IFramedImageProps extends ComponentProps<"img"> {
  /** `intrinsic` (the default) keeps the image's own size within the column and 70% of the viewport height. */
  size?: FramedImageSize;
}

/**
 * An agent-supplied or user-supplied image framed as evidence: a visible edge in both themes and a height cap so a
 * tall capture never pushes the rest of the page a screen down.
 */
export function FramedImage({ size, className, alt = "", ...props }: IFramedImageProps): ReactElement {
  return (
    <img
      data-slot="framed-image"
      data-size={size ?? "intrinsic"}
      alt={alt}
      className={cn(framedImageVariants({ size }), className)}
      {...props}
    />
  );
}
