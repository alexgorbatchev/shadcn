import { getKeyboardArea } from "./getKeyboardArea.js";

/**
 * Less height than this, as on a phone held sideways, cannot hold a popup's title, a field and its buttons. The popup
 * then keeps its size, and the browser pans to the focused field.
 */
const MIN_POPUP_AREA = 280;

const VARIABLES = ["--visible-top", "--visible-bottom", "--visible-height"] as const;

/**
 * A ref callback for a popup with a fixed position. iOS Safari, and Android browsers without
 * `interactive-widget=resizes-content` in the page's viewport tag, lay the on-screen keyboard over the page and leave
 * fixed elements where they were, behind it. While the keyboard is open, this sets the insets and the height of the
 * space above it on the popup as `--visible-top`, `--visible-bottom` and `--visible-height`, for the popup's own
 * classes to use. Without a keyboard the variables are unset, so each use needs a fallback.
 */
export function keepAboveKeyboard(popup: HTMLElement | null): (() => void) | undefined {
  // A DOM emulation in tests may leave the visual viewport undefined rather than null.
  const viewport = window.visualViewport;
  if (!popup || !viewport) return undefined;
  let top = 0;
  let previousHeight = Infinity;
  const fit = (): void => {
    const area = getKeyboardArea(viewport);
    if (!area || area.visibleHeight < MIN_POPUP_AREA) {
      top = 0;
      previousHeight = Infinity;
      for (const name of VARIABLES) popup.style.removeProperty(name);
      return;
    }
    const { pageHeight, visibleHeight } = area;
    // A zoomed reader pans around the page, so the popup only follows the pan that the keyboard causes.
    if (viewport.scale <= 1) top = Math.max(0, viewport.offsetTop);
    popup.style.setProperty("--visible-top", `${top}px`);
    popup.style.setProperty("--visible-bottom", `${Math.max(0, pageHeight - top - visibleHeight)}px`);
    popup.style.setProperty("--visible-height", `${visibleHeight}px`);
    // A popup that got shorter may have scrolled the field being typed in out of its own view.
    const focused = document.activeElement;
    if (
      visibleHeight < previousHeight &&
      focused instanceof HTMLElement &&
      focused !== popup &&
      popup.contains(focused)
    ) {
      // The margin keeps the field's focus edge clear of the footer.
      const { scrollMargin } = focused.style;
      focused.style.scrollMargin = "1rem";
      focused.scrollIntoView({ block: "nearest", behavior: "instant" });
      focused.style.scrollMargin = scrollMargin;
    }
    previousHeight = visibleHeight;
  };
  fit();
  viewport.addEventListener("resize", fit);
  viewport.addEventListener("scroll", fit);
  return () => {
    viewport.removeEventListener("resize", fit);
    viewport.removeEventListener("scroll", fit);
  };
}
