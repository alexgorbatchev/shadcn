import type { ComponentProps, ReactElement } from "react";
type MediaFrameProps = ComponentProps<"div"> & {
    /** Width divided by height, such as `16 / 9`. Without it the parent, or the media inside, sizes the frame. */
    ratio?: number;
};
/**
 * The black surface behind a video or picture. It clips the media to its rounded corners, and media of another shape
 * leaves black bars. It is positioned, so a badge or control can lie over the media.
 */
declare function MediaFrame({ ratio, className, style, ...props }: MediaFrameProps): ReactElement;
export { MediaFrame };
export type { MediaFrameProps };
