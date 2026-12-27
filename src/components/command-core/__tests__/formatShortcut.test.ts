import { expect, test } from "@alexgorbatchev/bun-browser-test/runtime";
import { formatShortcut } from "../formatShortcut.js";
import { isCharacterShortcut } from "../isCharacterShortcut.js";
import { isReservedShortcut } from "../isReservedShortcut.js";

test.each([
  ["Mod+Alt+Shift+M", "mac", { steps: [["⌥", "⇧", "⌘", "M"]], text: "Option+Shift+Cmd+M", aria: "Alt+Shift+Meta+M" }],
  ["Mod+K", "linux", { steps: [["Ctrl", "K"]], text: "Ctrl+K", aria: "Control+K" }],
  ["G H", "mac", { steps: [["G"], ["H"]], text: "G then H", aria: undefined }],
  ["[BracketLeft]", "linux", { steps: [["["]], text: "Left Bracket", aria: "[" }],
  ["Delete", "mac", { steps: [["Del"]], text: "Delete", aria: "Delete" }],
  ["Delete", "windows", { steps: [["Del"]], text: "Delete", aria: "Delete" }],
  ["Shift+PageUp", "windows", { steps: [["Shift", "Page Up"]], text: "Shift+Page Up", aria: "Shift+PageUp" }],
  ["", "linux", { steps: [], text: "", aria: undefined }],
] as const)("names %s on %s", (shortcut, platform, label) => {
  expect(formatShortcut(shortcut, platform)).toEqual(label);
});

test("tells plain characters from other keys", () => {
  const isCharacter = (shortcut: string) => isCharacterShortcut(shortcut, "linux");
  expect(["J", "?", "Shift+J", "G H", "[KeyJ]", "[Digit1]"].filter(isCharacter)).toHaveLength(6);
  expect(["Mod+J", "Alt+J", "F2", "Delete", "Space", "[ArrowUp]"].filter(isCharacter)).toEqual([]);
});

test("knows the shortcuts no page receives", () => {
  expect(["Mod+W", "Mod+[KeyT]", "Mod+Shift+N"].every((shortcut) => isReservedShortcut(shortcut, "linux"))).toBe(true);
  expect(["Mod+S", "W", "Alt+W", "Mod+Alt+W"].some((shortcut) => isReservedShortcut(shortcut, "linux"))).toBe(false);
  expect(isReservedShortcut("Control+W", "mac")).toBe(false);
  expect(isReservedShortcut("Mod+Q", "mac")).toBe(true);
});
