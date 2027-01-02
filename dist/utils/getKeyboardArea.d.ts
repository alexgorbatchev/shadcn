export interface IKeyboardArea {
    /** The height that fixed elements are laid out in, which the keyboard does not change. */
    pageHeight: number;
    /** The height above the keyboard, without pinch zoom. */
    visibleHeight: number;
}
/** The space above the on-screen keyboard, or nothing while it is closed or the browser resizes the page for it. */
export declare function getKeyboardArea(viewport: VisualViewport): IKeyboardArea | undefined;
