import { expect, mock, test } from "bun:test";
import { mkdir, readdir, rm, utimes } from "node:fs/promises";
import { basename, dirname } from "node:path";
import { createTestDirectory } from "../createTestDirectory";
import { runContrast } from "../runContrast";
import { runStorybookTests } from "../runStorybookTests";

const START = Date.parse("2026-12-20T12:00:00Z");
const WEEK = 7 * 24 * 60 * 60 * 1000;

async function setup() {
  const directory = await createTestDirectory("contrast");
  const marker = `${directory}/state/last-contrast`;
  const stages: string[] = [];
  const urls: string[] = [];
  const messages: string[] = [];
  let now = START;
  const schedule = { marker, now: () => now, log: (message: string) => messages.push(message) };
  const run = async (suite: string, args: string[] = [], elapsed = 0, platform = "linux") => {
    stages.length = 0;
    urls.length = 0;
    await runStorybookTests(
      suite,
      args,
      async (name, _command, env) => {
        stages.push(name);
        urls.push(env?.STORYBOOK_TEST_URL ?? "");
        now += elapsed;
      },
      schedule,
      platform,
    );
    return stages;
  };
  return {
    marker,
    messages,
    schedule,
    urls,
    run,
    setTime(time: number) {
      now = time;
    },
    [Symbol.asyncDispose]: () => rm(directory, { recursive: true, force: true }),
  };
}

test("ordinary runs share one build and scan again seven days after completion", async () => {
  await using suite = await setup();
  const stageDuration = 1000;
  expect(await suite.run("ordinary", [], stageDuration)).toEqual([
    "build-test-preview",
    "test-stories",
    "test-contrast",
  ]);
  expect(new URL(suite.urls[1]).origin).toBe(suite.urls[2]);
  const completion = START + 3 * stageDuration;
  expect(await Bun.file(suite.marker).text()).toBe(`${new Date(completion).toISOString()}\n`);
  suite.setTime(completion + WEEK - 1);
  expect(await suite.run("ordinary")).toEqual(["build-test-preview", "test-stories"]);
  expect(suite.messages).toEqual([`[test-contrast] skipped, next due ${new Date(completion + WEEK).toISOString()}`]);
  suite.setTime(completion + WEEK);
  expect(await suite.run("ordinary")).toEqual(["build-test-preview", "test-stories", "test-contrast"]);
});

test.each(["", "invalid", new Date(START + WEEK).toISOString()])(
  "an unusable contrast timestamp (%s) cannot suppress the weekly run",
  async (timestamp) => {
    await using suite = await setup();
    await Bun.write(suite.marker, timestamp);
    expect(await suite.run("ordinary")).toEqual(["build-test-preview", "test-stories", "test-contrast"]);
  },
);

test("explicit full checks always run, while file and name filters leave the weekly clock alone", async () => {
  await using suite = await setup();
  expect(await suite.run("contrast", ["Button.stories.tsx"])).toEqual(["build-test-preview", "test-contrast"]);
  expect(await suite.run("contrast", ["-t", "Default"])).toEqual(["build-test-preview", "test-contrast"]);
  expect(await Bun.file(suite.marker).exists()).toBe(false);
  expect(await suite.run("contrast")).toEqual(["build-test-preview", "test-contrast"]);
  expect(await suite.run("ordinary")).toEqual(["build-test-preview", "test-stories"]);
  suite.setTime(START + 1000);
  expect(await suite.run("contrast")).toEqual(["build-test-preview", "test-contrast"]);
  expect(await Bun.file(suite.marker).text()).toBe(`${new Date(START + 1000).toISOString()}\n`);
});

test.each(["stories", "coverage", "reduced-motion", "visual"])("%s does not trigger the weekly sweep", async (name) => {
  await using suite = await setup();
  expect(await suite.run(name)).toEqual(["build-test-preview", `test-${name}`]);
  expect(await Bun.file(suite.marker).exists()).toBe(false);
});

test("failure leaves the last good time intact and allows an immediate retry", async () => {
  await using suite = await setup();
  const previous = new Date(START - WEEK).toISOString();
  await Bun.write(suite.marker, previous);
  const failed = new Error("contrast failed");
  const runStage = mock(async () => {})
    .mockResolvedValueOnce(undefined)
    .mockResolvedValueOnce(undefined)
    .mockRejectedValueOnce(failed);
  await expect(runStorybookTests("ordinary", [], runStage, suite.schedule)).rejects.toBe(failed);
  expect(await Bun.file(suite.marker).text()).toBe(previous);
  expect(await suite.run("ordinary")).toEqual(["build-test-preview", "test-stories", "test-contrast"]);
});

test.each(["manual", "weekly"] as const)("a %s sweep in progress prevents a duplicate weekly run", async (mode) => {
  await using suite = await setup();
  const second = mock(async () => {});
  await runContrast(mode, () => runContrast("weekly", second, suite.schedule), suite.schedule);
  expect(second).not.toHaveBeenCalled();
  expect(suite.messages).toEqual(["[test-contrast] skipped, another sweep is in progress"]);
  expect(await Bun.file(suite.marker).text()).toBe(`${new Date(START).toISOString()}\n`);
});

test("only one worktree recovers an abandoned weekly run", async () => {
  await using suite = await setup();
  const lock = `${suite.marker}.running`;
  await mkdir(lock, { recursive: true });
  const old = new Date(Date.now() - WEEK);
  await utimes(lock, old, old);
  const sweep = mock(async () => {});
  await Promise.all(Array.from({ length: 8 }, () => runContrast("weekly", sweep, suite.schedule)));
  expect(sweep).toHaveBeenCalledTimes(1);
  expect(await readdir(dirname(lock))).toEqual([basename(suite.marker)]);
});
