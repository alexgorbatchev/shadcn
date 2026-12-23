import {
  parseShortcut
} from "./chunk-tx64b4c8.js";

// src/components/command-core/constants.ts
var SEQUENCE_TIMEOUT_MS = 1500;
var CHARACTER_CODES = /^(Key[A-Z]|Digit\d|Backquote|Minus|Equal|BracketLeft|BracketRight|Backslash|Semicolon|Quote|Comma|Period|Slash|Intl(Backslash|Ro|Yen))$/;

// src/components/command-core/isCharacterShortcut.ts
function isCharacterStep(step) {
  if (step.ctrl || step.alt || step.meta)
    return false;
  return step.key === undefined ? CHARACTER_CODES.test(step.code) : [...step.key].length === 1;
}
function isCharacterShortcut2(shortcut, platform) {
  const [first] = parseShortcut(shortcut, platform);
  return first !== undefined && isCharacterStep(first);
}

// src/components/command-core/isReservedShortcut.ts
var BROWSER_KEYS = {
  mac: new Set(["N", "Q", "T", "W"]),
  windows: new Set(["N", "T", "W"]),
  linux: new Set(["N", "T", "W"])
};
function isReservedShortcut2(shortcut, platform) {
  return parseShortcut(shortcut, platform).some((step) => {
    const name = step.key ?? step.code.replace(/^Key/, "");
    const isMod = platform === "mac" ? step.meta && !step.ctrl : step.ctrl && !step.meta;
    return isMod && !step.alt && BROWSER_KEYS[platform].has(name);
  });
}

// src/components/command-core/recordShortcut.ts
import { HotkeyRecorder } from "@tanstack/hotkeys";
function recordShortcut2({
  platform,
  onChange,
  onReject,
  onCancel,
  onLeave
}) {
  let first;
  let lastKey = "";
  const accept = (shortcut) => {
    const now = performance.now();
    const previous = first && now - first.at <= SEQUENCE_TIMEOUT_MS ? first : undefined;
    first = !previous && isCharacterShortcut2(shortcut, platform) ? { shortcut, at: now } : undefined;
    onChange(previous ? `${previous.shortcut} ${shortcut}` : shortcut);
    recorder.start();
  };
  const recorder = new HotkeyRecorder({
    platform,
    ignoreInputs: false,
    onRecord: accept,
    onClear: () => accept(lastKey),
    onReject: () => onReject?.(),
    onCancel: () => (lastKey === "Escape" ? onCancel : onLeave)?.()
  });
  const onKeyDown = (event) => {
    lastKey = event.key;
  };
  const onBlur = () => {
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

export { SEQUENCE_TIMEOUT_MS, isCharacterStep, isCharacterShortcut2, isReservedShortcut2, recordShortcut2 };
