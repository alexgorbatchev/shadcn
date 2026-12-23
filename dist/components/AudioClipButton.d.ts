import type { ComponentProps, ReactElement } from "react";
import { Button } from "./Button.js";
/** Gets a clip's URL or its bytes, such as through an authenticated API client. */
type AudioClipLoader = () => Promise<string | Blob>;
type AudioClipErrorMessage = string | ((error: unknown) => string);
interface IAudioClipButtonProps extends Pick<ComponentProps<typeof Button>, "variant" | "size" | "density" | "disabled" | "analytics" | "id"> {
    /**
     * The clip's URL, or a function that gets it. Nothing is requested before the first press. What the function returns
     * is kept while the button is mounted, and a failed one runs again on the next press.
     */
    src: string | AudioClipLoader;
    /** What plays, completing the button's accessible name: "clip of Voice 2" is read as "Play clip of Voice 2". */
    label: string;
    /** Shows "Play" and this beside the icon, such as "sample". The icon stands alone without it. */
    text?: string | undefined;
    /** Plays only the stretch that starts here and lasts `durationMs`, for a clip inside a longer file. */
    startMs?: number | undefined;
    /** The clip's length. */
    durationMs?: number | undefined;
    /** Shows `durationMs` after the button. */
    showDuration?: boolean;
    /** The URL of a WebVTT captions track, for assistive technology and the media session. */
    captions?: string | undefined;
    /** Replaces the message shown when the clip cannot be loaded or played. */
    errorMessage?: AudioClipErrorMessage | undefined;
}
/**
 * Plays a short audio clip and stops it again, for rows and lists. Starting one stops any other AudioClipButton or
 * AudioPlayer on the page. For a long recording that needs seeking, use AudioPlayer.
 */
declare function AudioClipButton({ src, label, text, startMs, durationMs, showDuration, captions, errorMessage, variant, size, ...props }: IAudioClipButtonProps): ReactElement;
export { AudioClipButton };
export type { AudioClipErrorMessage, AudioClipLoader, IAudioClipButtonProps };
