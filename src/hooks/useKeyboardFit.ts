import { useEffect, type RefObject } from "react";

/** Browser toolbars and zoom rounding change the visible height by less than this; every on-screen keyboard by more. */
const MIN_KEYBOARD_HEIGHT = 60;

/**
 * Keeps an element that fills the browser window above the on-screen keyboard. iOS Safari, and Android browsers without
 * `interactive-widget=resizes-content` in the page's viewport tag, lay the keyboard over the page: `dvh` keeps its size
 * and the browser pans to the focused field, which pushes the top of the element off screen. While the keyboard is open,
 * this limits the element to the visible height and moves it to the visible top. The element must be `position: relative`.
 */
export function useKeyboardFit(ref: RefObject<HTMLElement | null>, enabled: boolean): void {
  useEffect(() => {
    const element = ref.current;
    // A DOM emulation in tests may leave the visual viewport undefined rather than null.
    const viewport = window.visualViewport;
    if (!enabled || !element || !viewport) return undefined;
    let shift = 0;
    const reset = (): void => {
      shift = 0;
      element.style.removeProperty("max-height");
      element.style.removeProperty("top");
    };
    const fit = (): void => {
      // Pinch zoom shrinks the visual viewport too; multiplied by the scale, only the keyboard's part remains.
      const visibleHeight = viewport.height * viewport.scale;
      const pageHeight = Math.max(window.innerHeight, document.documentElement.clientHeight);
      if (pageHeight - visibleHeight < MIN_KEYBOARD_HEIGHT) {
        reset();
        return;
      }
      // A zoomed reader pans around the page, so the element only follows the pan that the keyboard causes.
      if (viewport.scale <= 1) {
        const restingTop = element.getBoundingClientRect().top - shift;
        shift = Math.max(0, viewport.offsetTop - restingTop);
      }
      element.style.maxHeight = `${visibleHeight}px`;
      element.style.top = `${shift}px`;
    };
    fit();
    viewport.addEventListener("resize", fit);
    viewport.addEventListener("scroll", fit);
    return () => {
      viewport.removeEventListener("resize", fit);
      viewport.removeEventListener("scroll", fit);
      reset();
    };
  }, [ref, enabled]);
}
