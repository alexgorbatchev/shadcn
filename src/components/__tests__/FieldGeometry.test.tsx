import { SearchIcon, XIcon } from "lucide-react";
import { page, userEvent } from "@alexgorbatchev/bun-browser-test/browser";
import { expect, test } from "@alexgorbatchev/bun-browser-test/runtime";
import { render } from "@alexgorbatchev/bun-browser-test/react";
import type { Density } from "../../density/types";
import { ColorPicker } from "../color-picker/ColorPicker";
import { DensityProvider } from "../DensityProvider";
import { FilterBar } from "../FilterBar";
import { OptionSelect } from "../OptionSelect";
import { ImagePicker } from "../ImagePicker";
import { Input } from "../Input";
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from "../InputGroup";
import {
  Questionnaire,
  QuestionnaireActions,
  QuestionnaireItem,
  QuestionnaireNext,
  QuestionnairePrevious,
  QuestionnaireSkip,
  QuestionnaireTitle,
} from "../questionnaire/Questionnaire";
import { Textarea } from "../Textarea";
import { ThemeProvider } from "../ThemeProvider";
import "../../../.storybook/preview.css";

const DENSITIES: readonly Density[] = ["compact", "comfortable", "desktop", "touch"];

const noop = (): void => {};

test("questionnaire navigation remains reachable when three actions cannot fit on one line", async () => {
  const screen = await render(
    <ThemeProvider preset="shadcn" forcedTheme="light">
      <DensityProvider density="touch">
        <div style={{ width: 272 }}>
          <Questionnaire defaultItem="second">
            <QuestionnaireItem name="first">
              <QuestionnaireTitle>First question</QuestionnaireTitle>
            </QuestionnaireItem>
            <QuestionnaireItem name="second">
              <QuestionnaireTitle>Second question</QuestionnaireTitle>
            </QuestionnaireItem>
            <QuestionnaireItem name="third">
              <QuestionnaireTitle>Third question</QuestionnaireTitle>
            </QuestionnaireItem>
            <QuestionnaireActions>
              <QuestionnairePrevious />
              <QuestionnaireSkip />
              <QuestionnaireNext />
            </QuestionnaireActions>
          </Questionnaire>
        </div>
      </DensityProvider>
    </ThemeProvider>,
  );
  const actions = ["Previous", "Skip", "Next"].map((name) => screen.getByRole("button", { name }).element());
  const frame = query(screen.container, "[data-slot=questionnaire-actions]").getBoundingClientRect();
  for (const [index, action] of actions.entries()) {
    const rect = action.getBoundingClientRect();
    expect(rect.left).toBeGreaterThanOrEqual(frame.left);
    expect(rect.right).toBeLessThanOrEqual(frame.right);
    for (const other of actions.slice(index + 1)) {
      const next = other.getBoundingClientRect();
      const space = Math.max(next.left - rect.right, next.top - rect.bottom);
      expect(space, `${action.textContent} and ${other.textContent}`).toBeGreaterThanOrEqual(4);
    }
  }
  await userEvent.click(screen.getByRole("button", { name: "Previous" }));
  await expect.element(screen.getByRole("group", { name: "First question" })).toHaveFocus();
  await userEvent.click(screen.getByRole("button", { name: "Skip" }));
  await expect.element(screen.getByRole("group", { name: "Second question" })).toHaveFocus();
});

function query(scope: ParentNode, selector: string): HTMLElement {
  const element = scope.querySelector<HTMLElement>(selector);
  if (!element) throw new Error(`no ${selector}`);
  return element;
}

test.each(DENSITIES)("a button inside a field keeps one inset on every side in %s density", async (density) => {
  const screen = await render(
    <ThemeProvider forcedTheme="light">
      <DensityProvider density={density}>
        <InputGroup style={{ width: 280 }}>
          <InputGroupAddon>
            <SearchIcon aria-hidden="true" />
          </InputGroupAddon>
          <InputGroupInput aria-label="Search" />
          <InputGroupAddon align="inline-end">
            <InputGroupButton size="icon-xs" aria-label="Clear">
              <XIcon aria-hidden="true" />
            </InputGroupButton>
          </InputGroupAddon>
        </InputGroup>
      </DensityProvider>
    </ThemeProvider>,
  );
  const button = screen.getByRole("button", { name: "Clear" }).element().getBoundingClientRect();
  const frame = query(screen.container, '[data-slot="input-group"]').getBoundingClientRect();
  const insets = [button.top - frame.top, frame.bottom - button.bottom, frame.right - button.right];
  for (const inset of insets) {
    expect(inset).toBeGreaterThanOrEqual(1);
    expect(Math.abs(inset - (insets[0] ?? 0)), insets.join(" ")).toBeLessThanOrEqual(1);
  }
});

test.each(DENSITIES)("a textarea that starts at one line is as tall as an input in %s density", async (density) => {
  const screen = await render(
    <ThemeProvider forcedTheme="light">
      <DensityProvider density={density}>
        <Input aria-label="Input" />
        <Textarea aria-label="Line" startHeight="line" />
        <Textarea aria-label="Block" />
      </DensityProvider>
    </ThemeProvider>,
  );
  const line = screen.getByLabelText("Line").element();
  const input = screen.getByLabelText("Input").element();
  expect(Math.abs(line.getBoundingClientRect().height - input.getBoundingClientRect().height)).toBeLessThanOrEqual(1);
  // Text that wraps to a second line is set like the text of any other textarea.
  expect(getComputedStyle(line).lineHeight).toBe(getComputedStyle(screen.getByLabelText("Block").element()).lineHeight);
});

test.each(["#ffffff", "#000000", "#ff0000", "#00ff00"])(
  "the colour thumbs stay inside the picker at %s",
  async (color) => {
    const screen = await render(
      <ThemeProvider forcedTheme="light">
        <ColorPicker label="Accent" defaultValue={color} />
      </ThemeProvider>,
    );
    const picker = query(screen.container, ".react-colorful").getBoundingClientRect();
    const thumbs = [...screen.container.querySelectorAll(".react-colorful__pointer")].map((thumb) =>
      thumb.getBoundingClientRect(),
    );
    expect(thumbs).toHaveLength(2);
    for (const thumb of thumbs) {
      expect(thumb.left).toBeGreaterThanOrEqual(picker.left - 0.5);
      expect(thumb.right).toBeLessThanOrEqual(picker.right + 0.5);
      expect(thumb.top).toBeGreaterThanOrEqual(picker.top - 0.5);
      expect(thumb.bottom).toBeLessThanOrEqual(picker.bottom + 0.5);
    }
    const [saturation, hue] = thumbs;
    expect(saturation?.bottom).toBeLessThanOrEqual(hue?.top ?? 0);
  },
);

test("keyboard focus identifies the transparent alpha thumb and the arrow changes opacity", async () => {
  const screen = await render(
    <ThemeProvider forcedTheme="light">
      <ColorPicker label="Accent" alpha defaultValue="#ffffff00" />
    </ThemeProvider>,
  );
  const alpha = screen.getByRole("slider", { name: "Alpha" });
  const hex = screen.getByRole("textbox", { name: "Accent hex" });
  await userEvent.click(hex);
  await userEvent.tab({ shift: true });

  await expect.element(alpha).toHaveFocus();
  await expect.element(alpha).toHaveAttribute("aria-valuenow", "0");
  const thumb = query(alpha.element(), ".react-colorful__alpha-pointer");
  expect(getComputedStyle(thumb).outlineWidth).toBe("1px");
  expect(getComputedStyle(thumb).outlineOffset).toBe("2px");

  await userEvent.keyboard("{ArrowRight}");
  await expect.element(alpha).toHaveAttribute("aria-valuenow", "5");
  await expect.element(hex).toHaveValue("#ffffff0d");
});

test("an image picker's actions end where its picture ends", async () => {
  const screen = await render(
    <ThemeProvider forcedTheme="light">
      <div style={{ width: 480 }}>
        <ImagePicker label="Cover" onFileChange={noop} onClear={noop} />
      </div>
    </ThemeProvider>,
  );
  const picture = query(screen.container, '[data-slot="avatar"]').getBoundingClientRect();
  const actions = screen
    .getByRole("button")
    .elements()
    .map((button) => button.getBoundingClientRect());
  expect(actions).toHaveLength(2);
  expect(Math.abs(Math.min(...actions.map((action) => action.left)) - picture.left)).toBeLessThanOrEqual(1);
  expect(Math.abs(Math.max(...actions.map((action) => action.right)) - picture.right)).toBeLessThanOrEqual(1);
});

test("a 390px filter bar keeps the search hint on a full row", async () => {
  const screen = await render(
    <ThemeProvider forcedTheme="light">
      <div style={{ width: 342 }}>
        <FilterBar
          label="Projects"
          searchPlaceholder="Project or client name"
          search=""
          onSearchChange={noop}
          filters={[{ id: "status", label: "Status", options: [{ value: "active", label: "Active" }] }]}
          value={{}}
          onValueChange={noop}
        />
      </div>
    </ThemeProvider>,
  );
  const search = screen.getByRole("searchbox", { name: "Search Projects" }).element();
  const status = screen.getByRole("combobox", { name: "Status" }).element();
  const frame = query(screen.container, '[data-slot="search-field"]').getBoundingClientRect();

  expect(frame.width).toBeCloseTo(342);
  expect(status.getBoundingClientRect().top).toBeGreaterThan(frame.bottom);
  expect(search).toHaveAttribute("placeholder", "Project or client name");
});

test("a full-width option select popup leaves space at both viewport edges", async () => {
  const { innerWidth, innerHeight } = window;
  await page.viewport(390, 640);
  try {
    const screen = await render(
      <ThemeProvider forcedTheme="light">
        <OptionSelect width="full" aria-label="Status" options={[{ value: "active", label: "Active" }]} />
      </ThemeProvider>,
    );
    const trigger = screen.getByRole("combobox", { name: "Status" });
    await userEvent.click(trigger);
    await expect.element(page.getByRole("listbox")).toBeVisible();
    const list = page.getByRole("listbox").element();
    const popup = list.closest('[data-slot="select-content"]') ?? list;
    await expect.poll(() => popup.getBoundingClientRect().left).toBeGreaterThanOrEqual(4);
    expect(popup.getBoundingClientRect().right).toBeLessThanOrEqual(386);
  } finally {
    await page.viewport(innerWidth, innerHeight);
  }
});
