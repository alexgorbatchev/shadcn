import { afterEach, assert, beforeEach, describe, expect, test, vi } from "@alexgorbatchev/bun-browser-test/runtime";
import { createPaletteModel } from "../createPaletteModel.js";
import type { ICommand, ICommandPaletteModel, IPaletteItem } from "../types.js";
import { factory_command, factory_commands } from "./fixtures.js";
import type { IFixtureContext } from "./helpers.js";

beforeEach(() => void vi.useFakeTimers());
afterEach(() => void vi.useRealTimers());

function read(model: ICommandPaletteModel): readonly (readonly [string | undefined, readonly string[]])[] {
  return model.getState().groups.map((group) => [group.heading, group.items.map((item) => item.entry.label)]);
}

function find(model: ICommandPaletteModel, label: string): IPaletteItem {
  const item = model
    .getState()
    .groups.flatMap((group) => group.items)
    .find((candidate) => candidate.entry.label === label);
  assert(item);
  return item;
}

const rate: ICommand<IFixtureContext> = {
  id: "rate",
  label: "Set rating",
  group: "Track",
  options: () => [
    factory_command("rate.1", "1", { label: "1 star" }),
    factory_command("rate.5", "5", { label: "5 stars" }),
  ],
};

describe("commands", () => {
  test("are listed by group, without the ones hidden from the palette", () => {
    const commands = factory_commands();
    commands.add([
      factory_command("save", "Mod+S", { label: "Save", group: "File" }),
      factory_command("next", "J", { label: "Next track", group: "Track" }),
      factory_command("open", "Mod+O", { label: "Open", group: "File" }),
      factory_command("palette", "Mod+K", { hiddenFrom: ["palette"] }),
    ]);
    expect(read(createPaletteModel(commands))).toEqual([
      ["File", ["Save", "Open"]],
      ["Track", ["Next track"]],
    ]);
  });

  test("are ranked by shortcut, label, keyword and description", () => {
    const commands = factory_commands();
    commands.add([
      factory_command("described", "F1", { label: "Tidy", description: "Removes what you do not play" }),
      factory_command("keyword", "F2", { label: "Listen", keywords: ["music", "playback"] }),
      factory_command("part", "F3", { label: "Display" }),
      factory_command("word", "F4", { label: "Résumé player" }),
      factory_command("start", "F5", { label: "Play" }),
      factory_command("other", "F6", { label: "Stop" }),
    ]);
    const model = createPaletteModel(commands);
    model.setQuery(" play ");
    expect(read(model)).toEqual([[undefined, ["Play", "Résumé player", "Display", "Listen", "Tidy"]]]);
    expect(find(model, "Listen").matchedKeyword).toBe("playback");
    expect(find(model, "Tidy").matchedKeyword).toBeUndefined();
    model.setQuery("resume pl");
    expect(read(model)).toEqual([[undefined, ["Résumé player"]]]);
    model.setQuery("f6");
    expect(read(model)).toEqual([[undefined, ["Stop"]]]);
    model.setQuery("nothing");
    expect(read(model)).toEqual([]);
  });

  test.each(["linux", "mac"] as const)(
    "are found by their shortcut with its modifiers in any order on %s",
    (platform) => {
      const commands = factory_commands({ platform });
      commands.add([
        factory_command("undo", "Mod+Z", { label: "Undo" }),
        factory_command("redo", "Mod+Shift+Z", { label: "Redo" }),
        factory_command("larger", "Mod++", { label: "Larger" }),
      ]);
      const model = createPaletteModel(commands);
      const mod = platform === "mac" ? "Cmd" : "Ctrl";
      for (const query of [`${mod}+Shift+Z`, `shift+${mod}+z`]) {
        model.setQuery(query);
        expect(read(model)).toEqual([[undefined, ["Redo"]]]);
      }
      model.setQuery(`${mod}++`);
      expect(read(model)).toEqual([[undefined, ["Larger"]]]);
    },
  );

  test("put a keyword that starts with what was typed before one that only contains it", () => {
    const commands = factory_commands();
    commands.add([
      factory_command("inside", "F1", { label: "Ceiling", keywords: ["add", "drywall"] }),
      factory_command("start", "F2", { label: "Parallel", keywords: ["add", "align walls"] }),
    ]);
    const model = createPaletteModel(commands);
    model.setQuery("wal");
    expect(read(model)).toEqual([[undefined, ["Parallel", "Ceiling"]]]);
    expect(find(model, "Parallel").matchedKeyword).toBe("align walls");
    model.setQuery("add wal");
    expect(read(model)).toEqual([[undefined, ["Parallel", "Ceiling"]]]);
  });

  test("show as many as fit in a group and count the rest", () => {
    const commands = factory_commands();
    commands.add(["A", "B", "C"].map((label) => factory_command(label, "F1", { label })));
    const [group] = createPaletteModel(commands, { groupLimit: 2 }).getState().groups;
    expect(group?.items).toHaveLength(2);
    expect(group?.hiddenCount).toBe(1);
  });

  test("the ones used last head the list until something is typed", () => {
    const commands = factory_commands();
    commands.add([
      factory_command("save", "Mod+S", { label: "Save" }),
      factory_command("open", "Mod+O", { label: "Open" }),
      rate,
      factory_command("off", "Mod+P", { label: "Print", when: () => true }),
    ]);
    for (const id of ["off", "save", "rate.5", "save"]) commands.run(id);
    const model = createPaletteModel(commands, { recentLimit: 2 });
    expect(read(model)[0]).toEqual(["Recent", ["Save", "5 stars"]]);
    expect(find(model, "5 stars").parentLabel).toBe("Set rating");
    model.setQuery("s");
    expect(read(model).map(([heading]) => heading)).not.toContain("Recent");
    expect(read(createPaletteModel(commands, { recentLimit: 0 })).map(([heading]) => heading)).not.toContain("Recent");
  });
});

describe("options", () => {
  test("open as a second step and lead back", () => {
    const commands = factory_commands();
    commands.add([rate]);
    const model = createPaletteModel(commands);
    model.setQuery("rating");
    expect(model.choose(find(model, "Set rating"))).toBeUndefined();
    expect(model.getState()).toMatchObject({ query: "", parent: { id: "rate" } });
    expect(read(model)).toEqual([[undefined, ["1 star", "5 stars"]]]);
    model.setQuery("5");
    expect(model.choose(find(model, "5 stars"))?.()).toEqual({ hasRun: true, value: undefined });
    model.back();
    model.back();
    expect(model.getState().parent).toBeUndefined();
    expect(read(model)).toContainEqual(["Track", ["Set rating"]]);
  });

  test("can be where the palette starts", () => {
    const commands = factory_commands();
    commands.add([rate]);
    const model = createPaletteModel(commands, { commandId: "rate" });
    expect(read(model)).toEqual([[undefined, ["1 star", "5 stars"]]]);
  });

  test("are found from the first step together with their command", () => {
    const commands = factory_commands();
    commands.add([rate]);
    const model = createPaletteModel(commands);
    model.setQuery("rating 5");
    expect(read(model)).toEqual([["Track", ["5 stars"]]]);
    expect(find(model, "5 stars").parentLabel).toBe("Set rating");
  });

  test("of a command that cannot run are not offered", () => {
    const commands = factory_commands();
    commands.add([{ ...rate, when: () => "Nothing is playing" }]);
    const model = createPaletteModel(commands);
    model.setQuery("rating 5");
    expect(read(model)).toEqual([]);
    model.setQuery("rating");
    expect(model.choose(find(model, "Set rating"))?.()).toEqual({ hasRun: false, reason: "Nothing is playing" });
  });
});

describe("sources", () => {
  const page = (label: string): ICommand<IFixtureContext> => ({ id: `page.${label}`, label, run: () => label });

  test("add results after typing pauses, and run what they return", async () => {
    const commands = factory_commands();
    const search = vi.fn(async (query: string) => [page(`${query} one`), page(`${query} two`)]);
    commands.addSource({ id: "pages", group: "Pages", minimumLength: 2, search });
    const model = createPaletteModel(commands, { searchDelay: 100 });
    model.setQuery("r");
    expect(model.getState().isLoading).toBe(false);
    model.setQuery("ro");
    model.setQuery("ro ");
    expect(model.getState().isLoading).toBe(true);
    await vi.advanceTimersByTimeAsync(100);
    expect(search.mock.calls.map(([query]) => query)).toEqual(["ro"]);
    expect(model.getState().isLoading).toBe(false);
    expect(read(model)).toEqual([["Pages", ["ro one", "ro two"]]]);
    expect(model.choose(find(model, "ro two"))?.()).toEqual({ hasRun: true, value: "ro two" });
    expect(read(createPaletteModel(commands))).toEqual([["Recent", ["ro two"]]]);
    model.setQuery("");
    expect(read(model)).toEqual([]);
  });

  test("an answer to an earlier query is dropped", async () => {
    const commands = factory_commands();
    const answers = new Map<string, PromiseWithResolvers<ICommand<IFixtureContext>[]>>();
    const signals: AbortSignal[] = [];
    commands.addSource({
      id: "pages",
      group: "Pages",
      search: (query, { signal }) => {
        const answer = Promise.withResolvers<ICommand<IFixtureContext>[]>();
        answers.set(query, answer);
        signals.push(signal);
        return answer.promise;
      },
    });
    const model = createPaletteModel(commands, { searchDelay: 0 });
    model.setQuery("a");
    await vi.advanceTimersByTimeAsync(0);
    model.setQuery("ab");
    await vi.advanceTimersByTimeAsync(0);
    expect(signals.map((signal) => signal.aborted)).toEqual([true, false]);
    answers.get("ab")?.resolve([page("new")]);
    await vi.advanceTimersByTimeAsync(0);
    answers.get("a")?.resolve([page("old")]);
    await vi.advanceTimersByTimeAsync(0);
    expect(read(model)).toEqual([["Pages", ["new"]]]);
    model.setQuery("abc");
    await vi.advanceTimersByTimeAsync(0);
    model.dispose();
    expect(signals.at(-1)?.aborted).toBe(true);
  });

  test("a failure is reported and leaves the other results", async () => {
    const commands = factory_commands();
    commands.addSource({ id: "files", group: "Files", search: () => Promise.reject(new Error("offline")) });
    commands.addSource({ id: "pages", group: "Pages", search: () => [page("home")] });
    const model = createPaletteModel(commands, { searchDelay: 0 });
    model.setQuery("h");
    await vi.advanceTimersByTimeAsync(0);
    expect(model.getState().failedGroups).toEqual(["Files"]);
    expect(read(model)).toEqual([["Pages", ["home"]]]);
    model.setQuery("ho");
    expect(model.getState().failedGroups).toEqual([]);
  });

  test("a result may have options of its own", async () => {
    const commands = factory_commands();
    const removeSource = commands.addSource({
      id: "pages",
      group: "Pages",
      search: () => [{ id: "home", label: "Home", options: () => [page("Copy link")] }],
    });
    const model = createPaletteModel(commands, { searchDelay: 0 });
    model.setQuery("h");
    await vi.advanceTimersByTimeAsync(0);
    model.choose(find(model, "Home"));
    expect(model.choose(find(model, "Copy link"))?.()).toEqual({ hasRun: true, value: "Copy link" });
    removeSource();
    expect(commands.capture().sources).toEqual([]);
  });

  test("tells listeners until they stop", () => {
    const model = createPaletteModel(factory_commands());
    const listener = vi.fn();
    const stop = model.subscribe(listener);
    model.setQuery("a");
    model.setQuery("a");
    stop();
    model.setQuery("b");
    expect(listener).toHaveBeenCalledTimes(1);
  });
});
