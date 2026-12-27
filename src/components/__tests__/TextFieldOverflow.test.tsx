import type { ReactElement } from "react";
import { afterEach, expect, test } from "@alexgorbatchev/bun-browser-test/runtime";
import { render } from "@alexgorbatchev/bun-browser-test/react";
import { page } from "@alexgorbatchev/bun-browser-test/browser";
import { Combobox, ComboboxChips, ComboboxChipsInput } from "../Combobox";
import { Input } from "../Input";
import { InputGroup, InputGroupInput } from "../InputGroup";
import { NumberField, NumberFieldGroup, NumberFieldInput } from "../NumberField";
import { ThemeProvider } from "../ThemeProvider";
import { Toolbar, ToolbarInput } from "../Toolbar";
import "../../../.storybook/preview.css";

const LONG_TEXT = "Oliver Koletzki and the very long list of guest artists";

afterEach(() => {
  document.querySelector("style[data-test-clip]")?.remove();
});

/** Draws the field as it is and with its overflow cut off, and reports whether the two pictures match. */
async function matchesClippedText(field: Element): Promise<boolean> {
  const shown = await page.screenshot({ element: field, save: false });
  const clip = document.createElement("style");
  clip.dataset["testClip"] = "";
  clip.textContent = "input { text-overflow: clip !important; }";
  document.head.append(clip);
  const clipped = await page.screenshot({ element: field, save: false });
  clip.remove();
  return shown === clipped;
}

function renderNarrow(field: ReactElement): ReturnType<typeof render> {
  return render(
    <ThemeProvider forcedTheme="light">
      <style>{"* { transition: none !important; }"}</style>
      <button type="button">Elsewhere</button>
      <div style={{ width: 140, caretColor: "transparent" }}>{field}</div>
    </ThemeProvider>,
  );
}

const FIELDS: readonly [string, ReactElement][] = [
  ["an input's value", <Input aria-label="Field" defaultValue={LONG_TEXT} />],
  ["an input's placeholder", <Input aria-label="Field" placeholder={LONG_TEXT} />],
  [
    "a grouped input's value",
    <InputGroup>
      <InputGroupInput aria-label="Field" defaultValue={LONG_TEXT} />
    </InputGroup>,
  ],
  [
    "a tag field's placeholder",
    <Combobox items={[]} multiple>
      <ComboboxChips>
        <ComboboxChipsInput aria-label="Field" placeholder={LONG_TEXT} />
      </ComboboxChips>
    </Combobox>,
  ],
  [
    "a number field's value",
    <NumberField defaultValue={123_456_789_012_345}>
      <NumberFieldGroup>
        <NumberFieldInput aria-label="Field" />
      </NumberFieldGroup>
    </NumberField>,
  ],
  [
    "a toolbar input's value",
    <Toolbar>
      <ToolbarInput aria-label="Field" defaultValue={LONG_TEXT} style={{ width: 120 }} />
    </Toolbar>,
  ],
];

test.each(FIELDS)("ends %s with an ellipsis when it does not fit", async (_name, field) => {
  const screen = await renderNarrow(field);

  expect(await matchesClippedText(screen.getByLabelText("Field").element())).toBe(false);
});

test("shows the whole text while the field is being edited, and leaves text that fits alone", async () => {
  const screen = await renderNarrow(
    <>
      <Input aria-label="Long" defaultValue={LONG_TEXT} />
      <Input aria-label="Short" defaultValue="Oliver" />
    </>,
  );

  expect(await matchesClippedText(screen.getByLabelText("Short").element())).toBe(true);

  await screen.getByLabelText("Long").click();
  expect(await matchesClippedText(screen.getByLabelText("Long").element())).toBe(true);

  await screen.getByRole("button", { name: "Elsewhere" }).click();
  expect(await matchesClippedText(screen.getByLabelText("Long").element())).toBe(false);
});
