import { SearchIcon, XIcon } from "lucide-react";
import { expect, test } from "vitest";
import { render } from "vitest-browser-react";
import type { Density } from "../../density/types";
import { ColorPicker } from "../color-picker/ColorPicker";
import { DensityProvider } from "../DensityProvider";
import { ImagePicker } from "../ImagePicker";
import { Input } from "../Input";
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from "../InputGroup";
import { Textarea } from "../Textarea";
import { ThemeProvider } from "../ThemeProvider";
import "../../../.storybook/preview.css";

const DENSITIES: readonly Density[] = ["compact", "comfortable", "desktop", "touch"];

const noop = (): void => {};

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

test.each(["#ffffff", "#000000", "#ff0000"])("the colour thumbs stay inside the picker at %s", async (color) => {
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
