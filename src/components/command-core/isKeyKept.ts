import type { ParsedHotkeyChord } from "@tanstack/hotkeys";
import { isCharacterStep } from "./isCharacterShortcut.js";
import type { ShortcutPlatform } from "./types.js";

const DIALOG =
  "[role='dialog']:not([aria-modal='false']), [role='alertdialog']:not([aria-modal='false']), dialog[open]";
const OVERLAY = `${DIALOG}, [role='menu']`;
const TEXT_FIELD =
  "textarea, input:not([type='button'], [type='checkbox'], [type='color'], [type='file'], [type='image'], [type='radio'], [type='range'], [type='reset'], [type='submit']), [contenteditable]:not([contenteditable='false']), [role='textbox'], [role='searchbox']";
const ACTIVATED =
  "button, a[href], summary, input, [role='button'], [role='link'], [role='checkbox'], [role='radio'], [role='switch'], [role='tab']";
const NAVIGATED =
  "input[type='radio'], input[type='range'], [role='radio'], [role='slider'], [role='tab'], [role='toolbar'], [role='menubar'], [role='separator'][tabindex]";
/** Widgets that move with the arrow keys, act on Enter and Space, and jump to an item as people type its name. */
const LIST = "select, [role='listbox'], [role='combobox'], [role='grid'], [role='treegrid'], [role='tree']";

const NAVIGATION_KEYS = new Set([
  "ArrowUp",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "Home",
  "End",
  "PageUp",
  "PageDown",
]);
const ACTIVATION_KEYS = new Set(["Enter", "Space"]);
const EDITING_KEYS = new Set([...NAVIGATION_KEYS, "Backspace", "Delete"]);
/** Select all, copy, paste, cut, undo and redo. */
const CLIPBOARD_KEYS = new Set(["A", "C", "V", "X", "Y", "Z"]);
/** What Control with a letter does in a text field on a Mac, such as moving to the start of the line. */
const MAC_CONTROL_KEYS = new Set(["A", "B", "D", "E", "F", "H", "K", "N", "O", "P", "T", "V", "Y"]);

export interface IKeyPlace {
  /** The focused element and everything around it, innermost first. */
  path: readonly Element[];
  document: Document;
}

interface IKeyUse extends IKeyPlace {
  step: ParsedHotkeyChord;
  /** The element the command's shortcuts are limited to. */
  area: Element | null;
  inText: boolean;
  platform: ShortcutPlatform;
}

/** The key's name, or the letter its position has on a US keyboard. */
function getKeyName(step: ParsedHotkeyChord): string {
  return step.key ?? step.code.replace(/^(Key|Digit)/, "");
}

/** Whether a shortcut does something else in a text field: types, moves the caret, edits or uses the clipboard. */
export function isTextKey(step: ParsedHotkeyChord, platform: ShortcutPlatform): boolean {
  const name = getKeyName(step);
  if (/^F\d+$/.test(name)) return false;
  if (EDITING_KEYS.has(name)) return true;
  if (step.meta && step.ctrl) return false;
  if (platform === "mac" ? step.meta : step.ctrl) return !step.alt && CLIPBOARD_KEYS.has(name);
  if (platform === "mac" && step.ctrl) return !step.alt && MAC_CONTROL_KEYS.has(name);
  // Option types characters on a Mac; elsewhere Alt with a character types nothing.
  return !step.meta && (platform === "mac" || !step.alt);
}

/** Whether a dialog leaves the page behind it usable, as a panel opened with `show()` does. */
function isNonModal(element: Element): boolean {
  if (element.localName !== "dialog") return false;
  try {
    return !element.matches(":modal");
  } catch {
    // A DOM without `:modal`, such as a test's, cannot tell; the dialog keeps its keys.
    return false;
  }
}

function isOpen(element: Element): boolean {
  return !element.hasAttribute("data-closed") && !element.closest("[hidden], [inert], [aria-hidden='true']");
}

/**
 * The dialog or menu that has the keyboard. Clicking a dialog's backdrop leaves nothing focused, and the open dialog
 * still has the keyboard then. A dialog that leaves focus on the page behind it does not.
 */
export function findOverlay({ path, document }: IKeyPlace): Element | undefined {
  const around = path.find((element) => element.matches(OVERLAY) && !isNonModal(element));
  if (around) return around;
  const isFocusLost = path.every((element) => element === document.body || element === document.documentElement);
  return isFocusLost
    ? [...document.querySelectorAll(DIALOG)].filter((dialog) => isOpen(dialog) && !isNonModal(dialog)).at(-1)
    : undefined;
}

/** Whether the key belongs to what has focus, so the shortcut must not take it. */
export function isKeyKept({ path, document, step, area, inText, platform }: IKeyUse): boolean {
  // Commands limited to a widget, or to something inside it, were written for it.
  const isOwn = (element: Element): boolean => area !== null && element.contains(area);
  const overlay = findOverlay({ path, document });
  if (overlay && !isOwn(overlay)) return true;
  if (path.some((element) => element.matches(TEXT_FIELD))) return !inText && isTextKey(step, platform);
  if (step.ctrl || step.alt || step.meta) return false;
  const name = getKeyName(step);
  const isActivation = ACTIVATION_KEYS.has(name);
  const isNavigation = NAVIGATION_KEYS.has(name);
  return path.some(
    (element) =>
      !isOwn(element) &&
      ((isActivation && element.matches(ACTIVATED)) ||
        (isNavigation && element.matches(NAVIGATED)) ||
        ((isActivation || isNavigation || isCharacterStep(step)) && element.matches(LIST))),
  );
}
