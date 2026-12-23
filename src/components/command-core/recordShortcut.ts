import { HotkeyRecorder } from "@tanstack/hotkeys";
import { SEQUENCE_TIMEOUT_MS } from "./constants.js";
import { isCharacterShortcut } from "./isCharacterShortcut.js";
import type { IShortcutRecorderOptions } from "./types.js";

/**
 * Records shortcuts as they are pressed, before anything on the page sees the keys, until the returned function is
 * called. Tab, Shift+Tab and Escape are left for moving on and cancelling.
 */
export function recordShortcut({
  platform,
  onChange,
  onReject,
  onCancel,
  onLeave,
}: IShortcutRecorderOptions): () => void {
  let first: { shortcut: string; at: number } | undefined;
  let lastKey = "";

  const accept = (shortcut: string): void => {
    const now = performance.now();
    // Only a sequence that starts with a character is worth offering: other keys run their own command first.
    const previous = first && now - first.at <= SEQUENCE_TIMEOUT_MS ? first : undefined;
    first = !previous && isCharacterShortcut(shortcut, platform) ? { shortcut, at: now } : undefined;
    onChange(previous ? `${previous.shortcut} ${shortcut}` : shortcut);
    recorder.start();
  };

  const recorder = new HotkeyRecorder({
    platform,
    ignoreInputs: false,
    onRecord: accept,
    // The recorder clears on Backspace and Delete, which are shortcuts like any other here.
    onClear: () => accept(lastKey),
    onReject: () => onReject?.(),
    onCancel: () => (lastKey === "Escape" ? onCancel : onLeave)?.(),
  });

  // Listens first, so the key is known when the recorder reports what it did with it.
  const onKeyDown = (event: KeyboardEvent): void => {
    lastKey = event.key;
  };
  const onBlur = (): void => {
    lastKey = "";
  };
  window.addEventListener("keydown", onKeyDown, true);
  window.addEventListener("blur", onBlur, true);
  recorder.start();
  return () => {
    window.removeEventListener("keydown", onKeyDown, true);
    window.removeEventListener("blur", onBlur, true);
    recorder.destroy();
  };
}
