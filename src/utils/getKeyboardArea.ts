/** Browser toolbars and zoom rounding change the visible height by less than this; every on-screen keyboard by more. */
const MIN_KEYBOARD_HEIGHT = 60;

export interface IKeyboardArea {
  /** The height that fixed elements are laid out in, which the keyboard does not change. */
  pageHeight: number;
  /** The height above the keyboard, without pinch zoom. */
  visibleHeight: number;
}

/** The space above the on-screen keyboard, or nothing while it is closed or the browser resizes the page for it. */
export function getKeyboardArea(viewport: VisualViewport): IKeyboardArea | undefined {
  // Pinch zoom shrinks the visual viewport too; multiplied by the scale, only the keyboard's part remains.
  const visibleHeight = viewport.height * viewport.scale;
  const pageHeight = Math.max(window.innerHeight, document.documentElement.clientHeight);
  return pageHeight - visibleHeight < MIN_KEYBOARD_HEIGHT ? undefined : { pageHeight, visibleHeight };
}
