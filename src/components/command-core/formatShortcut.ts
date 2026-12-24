import { formatForAria, formatForDisplay, type FormatDisplayOptions } from "@tanstack/hotkeys";
import { parseShortcut } from "./parseShortcut.js";
import type { IShortcutLabel, ShortcutPlatform } from "./types.js";

const KEY_WORDS: Readonly<Record<string, string>> = {
  Space: "Space",
  PageUp: "Page Up",
  PageDown: "Page Down",
};

/** The font sign for this key is too small to read in a keycap, so a Mac's gets the word too. */
const MAC_KEY_WORDS: Readonly<Record<string, string>> = { ...KEY_WORDS, Delete: "Del" };

/** Other keyboards print words on these keys, where a Mac's prints symbols. */
const PC_KEY_WORDS: Readonly<Record<string, string>> = {
  ...KEY_WORDS,
  Backspace: "Backspace",
  Delete: "Del",
  Enter: "Enter",
  Tab: "Tab",
};

const SPOKEN_WORDS: Readonly<Record<string, string>> = {
  ...KEY_WORDS,
  ArrowUp: "Up Arrow",
  ArrowDown: "Down Arrow",
  ArrowLeft: "Left Arrow",
  ArrowRight: "Right Arrow",
};

/** Names a shortcut for people, as keycaps and as text, and for assistive technology. */
export function formatShortcut(shortcut: string, platform: ShortcutPlatform): IShortcutLabel {
  const steps = parseShortcut(shortcut, platform);
  const keycaps: FormatDisplayOptions & { parts: true } = {
    platform,
    parts: true,
    keyLabels: platform === "mac" ? MAC_KEY_WORDS : PC_KEY_WORDS,
  };
  const words: FormatDisplayOptions & { parts: true } = {
    platform,
    parts: true,
    useSymbols: false,
    keyLabels: SPOKEN_WORDS,
  };
  const [only] = steps;
  return {
    steps: steps.map((step) => formatForDisplay(step, keycaps)),
    text: steps.map((step) => formatForDisplay(step, words).join("+")).join(" then "),
    aria: steps.length === 1 && only ? formatForAria(only, { platform }) : undefined,
  };
}
