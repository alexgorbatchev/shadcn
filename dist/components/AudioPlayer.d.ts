import type { JSX } from "react";
import { type ComponentProps } from "react";
export interface IAudioPlayerProps extends Omit<Omit<ComponentProps<"div">, "children">, "className" | "style"> {
    src: string;
    title?: string | undefined;
    artwork?: string | undefined;
    /** The length to show until the file's own is known. */
    durationMs?: number | undefined;
    /** The URL of a WebVTT captions track, for assistive technology and the media session. */
    captions?: string | undefined;
}
/**
 * An audio file with play, pause, and a seek bar. Starting it pauses any other AudioPlayer or AudioClipButton on the
 * page. For a short clip in a row or a list, use AudioClipButton.
 */
export declare function AudioPlayer({ src, title, artwork, durationMs, captions, ...props }: IAudioPlayerProps): JSX.Element;
