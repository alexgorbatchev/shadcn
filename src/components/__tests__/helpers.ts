// Desktop Chromium has no on-screen keyboard. This stands in for the visual viewport that Android and iOS shrink and pan
// while the keyboard lies over the page, which keeps its own size.
export class KeyboardViewport extends EventTarget {
  height = window.innerHeight;
  offsetTop = 0;
  scale = 1;

  change(next: Partial<Pick<KeyboardViewport, "height" | "offsetTop" | "scale">>, type: "resize" | "scroll"): void {
    Object.assign(this, next);
    this.dispatchEvent(new Event(type));
  }
}

export function installKeyboardViewport(): KeyboardViewport {
  const viewport = new KeyboardViewport();
  Object.defineProperty(window, "visualViewport", { configurable: true, value: viewport });
  return viewport;
}

/** Uncovers the browser's own getter. */
export function removeKeyboardViewport(): void {
  Reflect.deleteProperty(window, "visualViewport");
}
