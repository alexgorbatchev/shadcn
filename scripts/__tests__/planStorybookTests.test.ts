import { expect, test } from "bun:test";
import { planStorybookTests, selectStoryFiles } from "../planStorybookTests";

const entries = [
  { id: "button--default", importPath: "./src/Button.stories.tsx", type: "story" },
  { id: "input--default", importPath: "./src/Input.stories.tsx", type: "story" },
  { id: "button--docs", importPath: "./src/Button.stories.tsx", type: "docs" },
];

test("file filters select alternatives, retain stories, and preserve literal punctuation", () => {
  expect(selectStoryFiles(entries, ["Button.stories.tsx", "Input.stories.tsx"])).toEqual([
    "button--default",
    "input--default",
  ]);
  expect(selectStoryFiles(entries, [])).toEqual(["button--default", "input--default"]);
  expect(() => selectStoryFiles(entries, ["ButtonXstories"])).toThrow("No Storybook stories match");
});

test("name expressions and visual updates remain available and invalid options fail", () => {
  expect(planStorybookTests(["Button.stories.tsx", "-t", "Default|Disabled", "--update"])).toEqual({
    files: ["Button.stories.tsx"],
    namePattern: "Default|Disabled",
    update: true,
  });
  expect(() => planStorybookTests(["-t", "["])).toThrow();
  expect(() => planStorybookTests(["--unknown"])).toThrow();
});
