import { afterEach, beforeEach, describe, expect, test, vi } from "@alexgorbatchev/bun-browser-test/runtime";
import type { ICommand, ICommandRefusal, ICommandRunEvent, IShortcutSettings } from "../types.js";
import { factory_command, factory_commands } from "./fixtures.js";
import { getElement, mount, press, type IFixtureContext } from "./helpers.js";

let stops: (() => void)[] = [];
let ran: string[] = [];

/** Listens on the window and records what runs. */
function start(options: Parameters<typeof factory_commands>[0] = {}) {
  const commands = factory_commands({
    ...options,
    onRun: (event) => {
      ran.push(event.id);
      options.onRun?.(event);
    },
  });
  stops.push(commands.listen(window));
  return commands;
}

beforeEach(() => {
  ran = [];
});
afterEach(() => {
  for (const stop of stops) stop();
  stops = [];
  document.body.innerHTML = "";
});

describe("shortcuts", () => {
  test("run their command and keep the browser from acting on the key", () => {
    const commands = start();
    commands.add([factory_command("save", "Mod+S")]);
    expect(press("s", { code: "KeyS", ctrlKey: true }).defaultPrevented).toBe(true);
    expect(press("s", { code: "KeyS" }).defaultPrevented).toBe(false);
    expect(ran).toEqual(["save"]);
  });

  test("use Command on a Mac and Control elsewhere", () => {
    const commands = start({ platform: "mac" });
    commands.add([factory_command("save", "Mod+S")]);
    press("s", { code: "KeyS", ctrlKey: true });
    expect(ran).toEqual([]);
    press("s", { code: "KeyS", metaKey: true });
    expect(ran).toEqual(["save"]);
  });

  test("work on a keyboard layout without Latin letters", () => {
    const commands = start();
    commands.add([factory_command("palette", "Mod+K")]);
    press("л", { code: "KeyK", ctrlKey: true });
    expect(ran).toEqual(["palette"]);
  });

  test("follow the character or the key's position as they are written", () => {
    const commands = start();
    commands.add([factory_command("character", "["), factory_command("position", "[BracketRight]")]);
    press("[", { code: "Digit8", modifierAltGraph: true });
    press("+", { code: "BracketRight" });
    expect(ran).toEqual(["character", "position"]);
  });

  test("ignore keys that belong to an input method", () => {
    const commands = start();
    commands.add([factory_command("open", "Enter")]);
    press("Enter", { code: "Enter", isComposing: true });
    press("Enter", { code: "Enter", keyCode: 229 });
    expect(ran).toEqual([]);
  });

  test("leave a key that something else already handled", () => {
    const target = mount('<div id="target" tabindex="0"></div>');
    const commands = start();
    commands.add([factory_command("close", "Escape")]);
    target.addEventListener("keydown", (event) => event.preventDefault());
    press("Escape");
    expect(ran).toEqual([]);
  });

  test("run with Control on a radio button, which cancels every Enter", () => {
    const target = mount('<div id="target" role="radio" aria-checked="false" tabindex="0"></div>');
    const commands = start();
    commands.add([factory_command("submit", "Mod+Enter")]);
    target.addEventListener("keydown", (event) => event.preventDefault());
    press("Enter", { code: "Enter", ctrlKey: true });
    expect(ran).toEqual(["submit"]);
  });

  test("run once while held down, unless the command repeats", () => {
    const commands = start();
    commands.add([factory_command("save", "Mod+S"), factory_command("zoom", "Mod+=", { repeat: true })]);
    press("s", { code: "KeyS", ctrlKey: true });
    expect(press("s", { code: "KeyS", ctrlKey: true, repeat: true }).defaultPrevented).toBe(true);
    press("=", { code: "Equal", ctrlKey: true });
    press("=", { code: "Equal", ctrlKey: true, repeat: true });
    expect(ran).toEqual(["save", "zoom", "zoom"]);
  });

  test("stop once the window is no longer listened to", () => {
    const commands = factory_commands({ onRun: ({ id }) => ran.push(id) });
    commands.add([factory_command("save", "Mod+S")]);
    commands.listen(window)();
    press("s", { code: "KeyS", ctrlKey: true });
    expect(ran).toEqual([]);
  });

  test("an invalid shortcut never matches and is reported", () => {
    const error = vi.spyOn(console, "error").mockImplementation(() => undefined);
    const commands = start();
    commands.add([factory_command("broken", "Ctl+K")]);
    press("k", { code: "KeyK", ctrlKey: true });
    expect(ran).toEqual([]);
    expect(error.mock.calls).toEqual([["[hotkeys] Invalid hotkey 'Ctl+K': unknown-modifier 'Ctl'"]]);
    error.mockRestore();
  });
});

describe("sequences", () => {
  test("run when the next key follows in time", () => {
    const commands = start();
    commands.add([factory_command("home", "G H"), factory_command("history", "H")]);
    press("g", { code: "KeyG", at: 1000 });
    press("h", { code: "KeyH", at: 2500 });
    expect(ran).toEqual(["home"]);
    press("g", { code: "KeyG", at: 3000 });
    press("h", { code: "KeyH", at: 4501 });
    expect(ran).toEqual(["home", "history"]);
  });

  test("give way to a key that does not continue them", () => {
    const commands = start();
    commands.add([factory_command("home", "G H"), factory_command("next", "J")]);
    press("g", { code: "KeyG" });
    press("j", { code: "KeyJ" });
    press("h", { code: "KeyH" });
    expect(ran).toEqual(["next"]);
  });

  test("ignore the modifier keys pressed between their keys", () => {
    const commands = start();
    commands.add([factory_command("top", "G Shift+T")]);
    press("g", { code: "KeyG" });
    press("Shift", { code: "ShiftLeft", shiftKey: true });
    press("T", { code: "KeyT", shiftKey: true });
    expect(ran).toEqual(["top"]);
  });
});

describe("availability", () => {
  const remove: ICommand<IFixtureContext> = {
    id: "delete",
    label: ({ selection }) => `Delete ${selection.length} parts`,
    shortcuts: ["Delete"],
    when: ({ selection }) => selection.length > 0 || "Select something first",
    run: ({ selection }) => selection,
  };

  test("a command that cannot run says why, wherever it was started", () => {
    const refusals: ICommandRefusal[] = [];
    const commands = start({ onRefused: (refusal) => refusals.push(refusal) });
    commands.add([remove]);
    expect(press("Delete").defaultPrevented).toBe(true);
    expect(commands.run("delete", "button")).toEqual({ hasRun: false, reason: "Select something first" });
    expect(refusals).toEqual([
      { id: "delete", label: "Delete 0 parts", trigger: "shortcut", reason: "Select something first" },
      { id: "delete", label: "Delete 0 parts", trigger: "button", reason: "Select something first" },
    ]);
    expect(commands.getEntry("delete")?.disabledReason).toBe("Select something first");
  });

  test("a command reads the app's state when it runs", () => {
    let selection: readonly string[] = [];
    const commands = start({ context: () => ({ selection }) });
    commands.add([remove]);
    selection = ["wheel"];
    expect(commands.run("delete")).toEqual({ hasRun: true, value: ["wheel"] });
  });

  test("a captured command acts on what was selected at the time", () => {
    let selection: readonly string[] = ["wheel"];
    const commands = start({ context: () => ({ selection }) });
    commands.add([remove]);
    const captured = commands.capture();
    selection = ["door", "roof"];
    expect(captured.entries.map((entry) => entry.label)).toEqual(["Delete 1 parts"]);
    expect(captured.run("delete")).toEqual({ hasRun: true, value: ["wheel"] });
  });

  test("a command that is not offered leaves its shortcut to the next one", () => {
    const commands = start();
    commands.add([factory_command("page", "J")]);
    commands.add([factory_command("dialog", "J", { when: () => false })]);
    press("j", { code: "KeyJ" });
    expect(ran).toEqual(["page"]);
    expect(commands.getEntries().map((entry) => entry.id)).toEqual(["page"]);
    expect(commands.run("dialog")).toEqual({ hasRun: false, reason: "This command is not available here" });
  });

  test("an unknown command is refused", () => {
    expect(factory_commands().run("missing")).toEqual({
      hasRun: false,
      reason: "There is no command named missing",
    });
  });

  test("tells what ran and what started it", () => {
    const events: ICommandRunEvent[] = [];
    const commands = start({ onRun: (event) => events.push(event) });
    commands.add([factory_command("save", "Mod+S", { label: "Save" })]);
    press("s", { code: "KeyS", ctrlKey: true });
    commands.run("save");
    expect(events).toEqual([
      { id: "save", label: "Save", trigger: "shortcut" },
      { id: "save", label: "Save", trigger: "script" },
    ]);
  });
});

describe("held keys", () => {
  function hold(key: string) {
    const states: string[] = [];
    const commands = start({ platform: "mac" });
    commands.add([
      factory_command("walk", key, {
        hold: true,
        run: () => {
          states.push("start");
          return () => states.push("stop");
        },
      }),
    ]);
    return states;
  }

  test("end when the key comes up", () => {
    const states = hold("W");
    press("w", { code: "KeyW" });
    press("w", { code: "KeyW", repeat: true });
    press("a", { code: "KeyA", type: "keyup" });
    expect(states).toEqual(["start"]);
    press("w", { code: "KeyW", type: "keyup" });
    expect(states).toEqual(["start", "stop"]);
  });

  test("end when the window loses focus", () => {
    const states = hold("W");
    press("w", { code: "KeyW" });
    window.dispatchEvent(new Event("blur"));
    expect(states).toEqual(["start", "stop"]);
  });

  test("end with Command, because a Mac does not report the other key coming up", () => {
    const states = hold("Mod+W");
    press("w", { code: "KeyW", metaKey: true });
    press("Meta", { code: "MetaLeft", type: "keyup" });
    expect(states).toEqual(["start", "stop"]);
  });
});

describe("text fields", () => {
  const fields = [
    '<input id="target">',
    '<textarea id="target"></textarea>',
    '<div id="target" contenteditable="true"></div>',
  ];

  test.each(fields)("keep typing, editing and clipboard keys in %s", (markup) => {
    mount(markup);
    const commands = start();
    commands.add([
      factory_command("next", "J"),
      factory_command("remove", "Backspace"),
      factory_command("undo", "Mod+Z"),
      factory_command("copy", "Mod+[KeyC]"),
      factory_command("palette", "Mod+K"),
      factory_command("rename", "F2"),
      factory_command("bold", "Mod+Shift+B"),
    ]);
    press("j", { code: "KeyJ" });
    press("Backspace", { code: "Backspace" });
    press("z", { code: "KeyZ", ctrlKey: true });
    press("c", { code: "KeyC", ctrlKey: true });
    expect(ran).toEqual([]);
    press("k", { code: "KeyK", ctrlKey: true });
    press("F2", { code: "F2" });
    press("B", { code: "KeyB", ctrlKey: true, shiftKey: true });
    expect(ran).toEqual(["palette", "rename", "bold"]);
  });

  test("keep what Control and Option do in them on a Mac", () => {
    mount('<input id="target">');
    const commands = start({ platform: "mac" });
    commands.add([
      factory_command("start", "Control+A"),
      factory_command("symbol", "Alt+S"),
      factory_command("full", "Control+Meta+F"),
    ]);
    press("a", { code: "KeyA", ctrlKey: true });
    press("ß", { code: "KeyS", altKey: true, keyCode: 83 });
    expect(ran).toEqual([]);
    press("f", { code: "KeyF", ctrlKey: true, metaKey: true });
    expect(ran).toEqual(["full"]);
  });

  test("give a key to a command made for typing", () => {
    mount('<textarea id="target"></textarea>');
    const commands = start();
    commands.add([factory_command("send", "Enter", { inText: true })]);
    press("Enter", { code: "Enter" });
    expect(ran).toEqual(["send"]);
  });

  test("do not include checkboxes and buttons", () => {
    mount('<input type="checkbox" id="target">');
    const commands = start();
    commands.add([factory_command("next", "J"), factory_command("toggle", "Space")]);
    press("j", { code: "KeyJ" });
    press(" ", { code: "Space" });
    expect(ran).toEqual(["next"]);
  });

  test("are recognised inside a shadow root", () => {
    const host = mount('<div id="target"></div>');
    const input = document.createElement("input");
    host.attachShadow({ mode: "open" }).append(input);
    const commands = start();
    commands.add([factory_command("next", "J")]);
    press("j", { code: "KeyJ" }, input);
    expect(ran).toEqual([]);
  });
});

describe("widgets", () => {
  test("keep the keys they use", () => {
    mount('<div role="grid"><div role="gridcell" id="target" tabindex="0"></div></div>');
    const commands = start();
    commands.add([
      factory_command("next", "J"),
      factory_command("down", "ArrowDown"),
      factory_command("open", "Enter"),
      factory_command("palette", "Mod+K"),
      factory_command("close", "Escape"),
    ]);
    for (const [key, code] of [
      ["j", "KeyJ"],
      ["ArrowDown", "ArrowDown"],
      ["Enter", "Enter"],
    ] as const)
      press(key, { code });
    expect(ran).toEqual([]);
    press("k", { code: "KeyK", ctrlKey: true });
    press("Escape", { code: "Escape" });
    expect(ran).toEqual(["palette", "close"]);
  });

  test("give them to commands made for the widget", () => {
    mount('<div role="grid" id="grid"><div role="gridcell" id="target" tabindex="0"></div></div>');
    const commands = start();
    commands.add([factory_command("next", "J")], { within: getElement("grid") });
    press("j", { code: "KeyJ" });
    expect(ran).toEqual(["next"]);
  });

  test("a slider keeps its arrows and a button its Enter, and neither keeps letters", () => {
    const commands = start();
    commands.add([factory_command("next", "J"), factory_command("up", "ArrowUp"), factory_command("open", "Enter")]);
    mount('<div role="slider" id="target" tabindex="0"></div>');
    press("ArrowUp", { code: "ArrowUp" });
    press("j", { code: "KeyJ" });
    mount('<button id="target">Play</button>');
    press("Enter", { code: "Enter" });
    press("j", { code: "KeyJ" });
    expect(ran).toEqual(["next", "next"]);
  });

  test("an app can leave more keys to its own content", () => {
    mount('<div data-embedded><div id="target" tabindex="0"></div></div>');
    const commands = start({
      isKeyTaken: (event, entry) =>
        entry.id !== "palette" && event.target instanceof Element && event.target.closest("[data-embedded]") !== null,
    });
    commands.add([factory_command("next", "J"), factory_command("palette", "Mod+K")]);
    press("j", { code: "KeyJ" });
    press("k", { code: "KeyK", ctrlKey: true });
    expect(ran).toEqual(["palette"]);
  });
});

describe("dialogs", () => {
  test("keep the page's shortcuts from running, and run their own", () => {
    mount('<div role="dialog" id="dialog"><button id="target">OK</button></div>');
    const commands = start();
    commands.add([factory_command("next", "J"), factory_command("save", "Mod+S")]);
    commands.add([factory_command("confirm", "Mod+Enter")], { within: () => getElement("dialog") });
    press("j", { code: "KeyJ" });
    press("s", { code: "KeyS", ctrlKey: true });
    expect(ran).toEqual([]);
    press("Enter", { code: "Enter", ctrlKey: true });
    expect(ran).toEqual(["confirm"]);
  });

  test("still have the keyboard after a click on the backdrop leaves nothing focused", () => {
    mount('<div role="dialog"><button>OK</button></div>');
    const commands = start();
    commands.add([factory_command("delete", "Delete")]);
    press("Delete", { code: "Delete" }, document.body);
    expect(ran).toEqual([]);
  });

  test.each([
    '<div role="dialog" data-closed></div>',
    '<div hidden><div role="dialog"></div></div>',
    '<div role="dialog" aria-modal="false"></div>',
  ])("do not count when closed, hidden or part of the page: %s", (markup) => {
    mount(markup);
    const commands = start();
    commands.add([factory_command("delete", "Delete")]);
    press("Delete", { code: "Delete" }, document.body);
    expect(ran).toEqual(["delete"]);
  });

  test("opened beside the page share its shortcuts, and opened over it do not", () => {
    mount('<dialog id="dialog"><button>OK</button><input /></dialog>');
    const dialog = getElement("dialog");
    if (!(dialog instanceof HTMLDialogElement)) throw new TypeError("The fixture has no dialog");
    const [button, field] = [...dialog.children];
    if (!button || !field) throw new TypeError("The fixture's dialog is empty");
    const commands = start();
    commands.add([factory_command("next", "J"), factory_command("save", "Mod+S")]);
    const pressBoth = (target: Element): readonly string[] => {
      ran = [];
      press("j", { code: "KeyJ" }, target);
      press("s", { code: "KeyS", ctrlKey: true }, target);
      return ran;
    };
    dialog.show();
    expect(pressBoth(button)).toEqual(["next", "save"]);
    expect(pressBoth(document.body)).toEqual(["next", "save"]);
    expect(pressBoth(field)).toEqual(["save"]);
    dialog.close();
    dialog.showModal();
    expect(pressBoth(button)).toEqual([]);
    expect(pressBoth(document.body)).toEqual([]);
  });

  test("leave the page its shortcuts while focus is on it", () => {
    mount('<div role="dialog"></div><div id="target" tabindex="0"></div>');
    const commands = start();
    commands.add([factory_command("next", "J")]);
    press("j", { code: "KeyJ" });
    expect(ran).toEqual(["next"]);
  });
});

describe("layers", () => {
  test("the area closest to the focus wins, and its shortcuts work only there", () => {
    mount('<div id="outer"><div id="inner"><i id="target" tabindex="0"></i></div></div><i id="away" tabindex="0"></i>');
    const commands = start();
    commands.add([factory_command("inner", "J")], { within: () => getElement("inner") });
    commands.add([factory_command("outer", "J"), factory_command("only", "K")], { within: getElement("outer") });
    commands.add([factory_command("page", "J")]);
    press("j", { code: "KeyJ" });
    press("k", { code: "KeyK" });
    getElement("away").focus();
    press("j", { code: "KeyJ" });
    press("k", { code: "KeyK" });
    expect(ran).toEqual(["inner", "only", "page"]);
  });

  test("shortcuts of an area that is not on the page do nothing", () => {
    const commands = start();
    commands.add([factory_command("next", "J")], { within: () => null });
    press("j", { code: "KeyJ" });
    expect(ran).toEqual([]);
  });

  test("the latest layer wins, and removing it brings back the one before", () => {
    const commands = start();
    commands.add([factory_command("first", "J")]);
    const remove = commands.add([factory_command("second", "J")]);
    press("j", { code: "KeyJ" });
    remove();
    remove();
    press("j", { code: "KeyJ" });
    expect(ran).toEqual(["second", "first"]);
  });

  test("an exclusive layer switches off everything added before it", () => {
    const commands = start();
    commands.add([factory_command("next", "J")]);
    const exit = commands.add([factory_command("forward", "W")], { exclusive: true });
    commands.add([factory_command("help", "?")]);
    press("j", { code: "KeyJ" });
    press("w", { code: "KeyW" });
    press("?", { code: "Slash", shiftKey: true });
    expect(ran).toEqual(["forward", "help"]);
    expect(commands.getEntries().map((entry) => entry.id)).toEqual(["forward", "help"]);
    // Buttons on the page still work.
    expect(commands.getEntry("next")?.label).toBe("next");
    expect(commands.run("next").hasRun).toBe(true);
    exit();
    press("j", { code: "KeyJ" });
    expect(ran).toEqual(["forward", "help", "next", "next"]);
  });
});

describe("settings", () => {
  test("a person's shortcuts replace the command's own and are saved", () => {
    const saved: IShortcutSettings[] = [];
    const commands = start({ onSettingsChange: (settings) => saved.push(settings) });
    commands.add([factory_command("save", "Mod+S")]);
    commands.setSettings({ keymap: { save: ["Mod+Shift+S"] } });
    press("s", { code: "KeyS", ctrlKey: true });
    expect(ran).toEqual([]);
    press("S", { code: "KeyS", ctrlKey: true, shiftKey: true });
    expect(ran).toEqual(["save"]);
    expect(saved).toEqual([{ keymap: { save: ["Mod+Shift+S"] }, isSingleKeyEnabled: true }]);
    expect(commands.getEntry("save")).toMatchObject({ shortcuts: ["Mod+Shift+S"], defaultShortcuts: ["Mod+S"] });
  });

  test("single-key shortcuts can be switched off, sequences included", () => {
    const commands = start({ settings: { isSingleKeyEnabled: false } });
    commands.add([
      factory_command("next", "J"),
      factory_command("home", "G H"),
      factory_command("rename", "F2"),
      factory_command("palette", "Mod+K"),
    ]);
    for (const [key, code] of [
      ["j", "KeyJ"],
      ["g", "KeyG"],
      ["h", "KeyH"],
      ["F2", "F2"],
    ] as const)
      press(key, { code });
    press("k", { code: "KeyK", ctrlKey: true });
    expect(ran).toEqual(["rename", "palette"]);
    expect(commands.getEntry("next")).toMatchObject({ shortcuts: ["J"], activeShortcuts: [] });
    commands.setSettings({ isSingleKeyEnabled: true });
    press("j", { code: "KeyJ" });
    expect(ran).toEqual(["rename", "palette", "next"]);
  });

  test("a preset replaces the defaults, and a person's shortcuts replace the preset", () => {
    const commands = start({
      presets: [{ id: "vim", label: "Vim", keymap: { next: ["J"], previous: ["K"] } }],
      settings: { presetId: "vim", keymap: { previous: ["P"] } },
    });
    commands.add([factory_command("next", "ArrowDown"), factory_command("previous", "ArrowUp")]);
    press("j", { code: "KeyJ" });
    press("k", { code: "KeyK" });
    press("p", { code: "KeyP" });
    expect(ran).toEqual(["next", "previous"]);
    expect(commands.getEntry("previous")?.defaultShortcuts).toEqual(["K"]);
  });

  test("finds the commands that already use a shortcut in the same place", () => {
    mount('<div id="area"></div>');
    const commands = start();
    commands.add([
      factory_command("save", "Mod+S"),
      factory_command("home", "G H"),
      factory_command("back", "[BracketLeft]"),
      factory_command("hidden", "X", { when: () => false }),
    ]);
    commands.add([factory_command("area", "J")], { within: getElement("area") });
    commands.add([factory_command("other", "Q")]);
    const find = (shortcut: string) => commands.findConflicts("other", shortcut).map(({ id }) => id);
    expect(find("Mod+S")).toEqual(["save"]);
    expect(find("G")).toEqual(["home"]);
    expect(find("G H J")).toEqual(["home"]);
    expect(find("G J")).toEqual([]);
    expect(find("[")).toEqual(["back"]);
    expect(find("X")).toEqual(["hidden"]);
    expect(find("J")).toEqual([]);
    expect(commands.findConflicts("save", "Mod+S")).toEqual([]);
  });
});

describe("changes", () => {
  test("are announced only when people can see them", () => {
    let count = 0;
    const commands = factory_commands({ context: () => ({ selection: Array.from({ length: count }, String) }) });
    const listener = vi.fn();
    const stop = commands.subscribe(listener);
    commands.add([factory_command("delete", "Delete", { label: ({ selection }) => `Delete ${selection.length}` })]);
    expect(listener).toHaveBeenCalledTimes(1);
    commands.refresh();
    expect(listener).toHaveBeenCalledTimes(1);
    const before = commands.getEntries();
    count = 2;
    commands.refresh();
    expect(listener).toHaveBeenCalledTimes(2);
    expect(commands.getEntries()).not.toBe(before);
    expect(commands.getEntries()[0]?.label).toBe("Delete 2");
    stop();
    count = 3;
    commands.refresh();
    expect(listener).toHaveBeenCalledTimes(2);
  });

  test("wait to be read until someone asks, so commands can be added before the state they need exists", () => {
    let selection: readonly string[] | undefined;
    const commands = factory_commands({
      context: () => {
        if (!selection) throw new TypeError("The app has not started");
        return { selection };
      },
    });
    commands.add([factory_command("delete", "Delete", { label: (context) => `Delete ${context.selection.length}` })]);
    commands.refresh();
    selection = ["one"];
    expect(commands.getEntry("delete")?.label).toBe("Delete 1");
    expect(commands.getEntries()).toBe(commands.getEntries());
    selection = ["one", "two"];
    commands.refresh();
    expect(commands.getEntries()[0]?.label).toBe("Delete 2");
  });
});

describe("options", () => {
  const rate: ICommand<IFixtureContext> = {
    id: "rate",
    label: "Set rating",
    shortcuts: ["R"],
    options: () => [
      factory_command("rate.1", "1", { label: "1 star" }),
      factory_command("rate.5", "5", { label: "5 stars" }),
    ],
  };

  test("have their own shortcuts and can be run by ID", () => {
    const commands = start();
    commands.add([rate]);
    press("5", { code: "Digit5" });
    commands.run("rate.1");
    expect(ran).toEqual(["rate.5", "rate.1"]);
    expect(commands.getEntry("rate.5")?.label).toBe("5 stars");
  });

  test("are asked for when their command runs without a choice", () => {
    const commands = start();
    commands.add([rate]);
    expect(commands.run("rate")).toEqual({ hasRun: false, reason: "Choose one of the options of Set rating" });
    const asked: string[] = [];
    const stop = commands.addChooser((id) => asked.push(id));
    press("r", { code: "KeyR" });
    expect(asked).toEqual(["rate"]);
    stop();
    expect(commands.run("rate").hasRun).toBe(false);
  });
});
