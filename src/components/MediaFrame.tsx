import type { ComponentProps, ReactElement } from "react";
import { cn } from "../utils/cn.js";

type MediaFrameProps = ComponentProps<"div"> & {
  /** Width divided by height, such as `16 / 9`. Without it the parent, or the media inside, sizes the frame. */
  ratio?: number;
};

/**
 * The black surface behind a video or picture. It clips the media to its rounded corners, and media of another shape
 * leaves black bars. It is positioned, so a badge or control can lie over the media.
 */
function MediaFrame({ ratio, className, style, ...props }: MediaFrameProps): ReactElement {
  return (
    <div
      data-slot="media-frame"
      className={cn("relative overflow-hidden rounded-md bg-black", className)}
      style={{ aspectRatio: ratio, ...style }}
      {...props}
    />
  );
}

export { MediaFrame };
export type { MediaFrameProps };
