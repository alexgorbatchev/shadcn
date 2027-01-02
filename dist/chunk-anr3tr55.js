// src/utils/getKeyboardArea.ts
var MIN_KEYBOARD_HEIGHT = 60;
function getKeyboardArea(viewport) {
  const visibleHeight = viewport.height * viewport.scale;
  const pageHeight = Math.max(window.innerHeight, document.documentElement.clientHeight);
  return pageHeight - visibleHeight < MIN_KEYBOARD_HEIGHT ? undefined : { pageHeight, visibleHeight };
}

// src/utils/keepAboveKeyboard.ts
var MIN_POPUP_AREA = 280;
var VARIABLES = ["--visible-top", "--visible-bottom", "--visible-height"];
function keepAboveKeyboard(popup) {
  const viewport = window.visualViewport;
  if (!popup || !viewport)
    return;
  let top = 0;
  let previousHeight = Infinity;
  const fit = () => {
    const area = getKeyboardArea(viewport);
    if (!area || area.visibleHeight < MIN_POPUP_AREA) {
      top = 0;
      previousHeight = Infinity;
      for (const name of VARIABLES)
        popup.style.removeProperty(name);
      return;
    }
    const { pageHeight, visibleHeight } = area;
    if (viewport.scale <= 1)
      top = Math.max(0, viewport.offsetTop);
    popup.style.setProperty("--visible-top", `${top}px`);
    popup.style.setProperty("--visible-bottom", `${Math.max(0, pageHeight - top - visibleHeight)}px`);
    popup.style.setProperty("--visible-height", `${visibleHeight}px`);
    const focused = document.activeElement;
    if (visibleHeight < previousHeight && focused instanceof HTMLElement && focused !== popup && popup.contains(focused)) {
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

export { getKeyboardArea, keepAboveKeyboard };
