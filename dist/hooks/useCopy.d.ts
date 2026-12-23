/** `failed` lasts until the next attempt; `copied` returns to `idle` after a moment. */
export type CopyStatus = "idle" | "copied" | "failed";
export type UseCopyOptions = {
    /** How long `copied` lasts, in milliseconds. */
    copiedDuration?: number;
};
export interface ICopy {
    status: CopyStatus;
    /** Copies the text and reports whether the browser accepted it. Never rejects. */
    copy: (text: string) => Promise<boolean>;
}
/**
 * Copies text to the clipboard and tracks the outcome. Browsers refuse the clipboard to plain-HTTP pages and when
 * permission is denied, so show `failed` and leave the text where it can be selected by hand.
 */
export declare function useCopy({ copiedDuration }?: UseCopyOptions): ICopy;
