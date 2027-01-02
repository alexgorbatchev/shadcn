/**
 * A ref callback for a popup with a fixed position. iOS Safari, and Android browsers without
 * `interactive-widget=resizes-content` in the page's viewport tag, lay the on-screen keyboard over the page and leave
 * fixed elements where they were, behind it. While the keyboard is open, this sets the insets and the height of the
 * space above it on the popup as `--visible-top`, `--visible-bottom` and `--visible-height`, for the popup's own
 * classes to use. Without a keyboard the variables are unset, so each use needs a fallback.
 */
export declare function keepAboveKeyboard(popup: HTMLElement | null): (() => void) | undefined;
