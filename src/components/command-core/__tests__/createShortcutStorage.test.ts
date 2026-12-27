import { afterEach, expect, test, vi } from "@alexgorbatchev/bun-browser-test/runtime";
import { createShortcutStorage } from "../createShortcutStorage.js";

const KEY = "command-core-test";

afterEach(() => {
  vi.restoreAllMocks();
  localStorage.removeItem(KEY);
});

test("keeps settings between visits", () => {
  createShortcutStorage(KEY).onSettingsChange({
    keymap: { save: ["Mod+S"] },
    isSingleKeyEnabled: false,
    presetId: "vim",
  });
  expect(createShortcutStorage(KEY).settings).toEqual({
    keymap: { save: ["Mod+S"] },
    isSingleKeyEnabled: false,
    presetId: "vim",
  });
});

test.each([
  [null, {}],
  ["{", {}],
  ["[]", {}],
  ['{"keymap":[],"isSingleKeyEnabled":"no","presetId":4}', { keymap: {} }],
  ['{"keymap":{"save":["F2"],"open":"F3","close":[1]}}', { keymap: { save: ["F2"] } }],
])("leaves out what is damaged in %s", (saved, settings) => {
  vi.spyOn(Storage.prototype, "getItem").mockReturnValue(saved);
  expect(createShortcutStorage(KEY).settings).toEqual(settings);
});

test("works where the browser refuses storage", () => {
  const refuse = () => {
    throw new DOMException("Denied", "SecurityError");
  };
  vi.spyOn(Storage.prototype, "getItem").mockImplementation(refuse);
  vi.spyOn(Storage.prototype, "setItem").mockImplementation(refuse);
  const storage = createShortcutStorage(KEY);
  expect(storage.settings).toEqual({});
  expect(() => storage.onSettingsChange({ keymap: {}, isSingleKeyEnabled: true })).not.toThrow();
});
