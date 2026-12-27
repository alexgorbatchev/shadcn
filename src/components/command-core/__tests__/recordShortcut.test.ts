import { afterEach, describe, expect, test, vi } from "@alexgorbatchev/bun-browser-test/runtime";
import { recordShortcut } from "../recordShortcut.js";
import type { ShortcutPlatform } from "../types.js";
import { press } from "./helpers.js";

let stop = (): void => undefined;
afterEach(() => {
  stop();
  vi.restoreAllMocks();
});

function record(platform: ShortcutPlatform = "linux") {
  const events: string[] = [];
  stop = recordShortcut({
    platform,
    onChange: (shortcut) => events.push(shortcut),
    onReject: () => events.push("rejected"),
    onCancel: () => events.push("cancelled"),
    onLeave: () => events.push("left"),
  });
  return events;
}

describe("recording", () => {
  test("writes shortcuts as people would and keeps the page from seeing the keys", () => {
    const events = record();
    const seen = vi.fn();
    document.body.addEventListener("keydown", seen, { once: true });
    press("Control", { code: "ControlLeft", ctrlKey: true });
    press("k", { code: "KeyK", ctrlKey: true });
    press("Enter", { code: "Enter", shiftKey: true });
    press("Backspace", { code: "Backspace" });
    press("Delete", { code: "Delete" });
    expect(events).toEqual(["Mod+K", "Shift+Enter", "Backspace", "Delete"]);
    expect(seen).not.toHaveBeenCalled();
    document.body.removeEventListener("keydown", seen);
  });

  test("uses the letter's position on a keyboard without Latin letters", () => {
    const events = record("mac");
    press("л", { code: "KeyK", metaKey: true });
    expect(events).toEqual(["Mod+K"]);
  });

  test("makes a sequence of a character and the key pressed soon after it", () => {
    const now = vi.spyOn(performance, "now");
    const events = record();
    now.mockReturnValue(1000);
    press("g", { code: "KeyG" });
    now.mockReturnValue(1500);
    press("h", { code: "KeyH" });
    now.mockReturnValue(1600);
    press("j", { code: "KeyJ" });
    now.mockReturnValue(9000);
    press("k", { code: "KeyK" });
    expect(events).toEqual(["G", "G H", "J", "K"]);
  });

  test("Escape cancels, Tab leaves and a key without a name is rejected", () => {
    const cancelled = record();
    press("Escape", { code: "Escape" });
    expect(cancelled).toEqual(["cancelled"]);
    stop();
    const left = record();
    expect(press("Tab", { code: "Tab" }).defaultPrevented).toBe(false);
    expect(left).toEqual(["left"]);
    stop();
    const rejected = record();
    press("Dead", { code: "Quote", modifierAltGraph: true });
    expect(rejected).toEqual(["rejected"]);
    window.dispatchEvent(new Event("blur"));
    expect(rejected).toEqual(["rejected", "left"]);
  });
});
