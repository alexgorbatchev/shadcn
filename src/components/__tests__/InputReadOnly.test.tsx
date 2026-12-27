import { render } from "@alexgorbatchev/bun-browser-test/react";
import { expect, test } from "@alexgorbatchev/bun-browser-test/runtime";
import "../../../.storybook/preview.css";
import { THEME_PRESETS } from "../../theme/constants.js";
import { Input } from "../Input.js";
import { ThemeProvider } from "../ThemeProvider.js";

const APPEARANCES = THEME_PRESETS.flatMap(({ value }) =>
  (["light", "dark"] as const).map((theme) => [value, theme] as const),
);

test.each(APPEARANCES)("mutes a read-only field but not a file picker in %s %s", async (preset, theme) => {
  const screen = await render(
    <ThemeProvider forcedTheme={theme} preset={preset}>
      <Input aria-label="Editable" />
      <Input aria-label="Read only" readOnly defaultValue="Fixed" />
      <Input aria-label="Disabled" disabled defaultValue="Fixed" />
      <Input aria-label="File" type="file" />
    </ThemeProvider>,
  );
  const styleOf = (label: string): CSSStyleDeclaration => getComputedStyle(screen.getByLabelText(label).element());
  const editable = styleOf("Editable");
  const readOnly = styleOf("Read only");
  const disabled = styleOf("Disabled");

  expect(styleOf("File").backgroundColor).toBe(editable.backgroundColor);
  expect(readOnly.backgroundColor).not.toBe(editable.backgroundColor);
  expect(readOnly.borderTopColor).not.toBe(editable.borderTopColor);
  expect(readOnly.borderTopStyle).not.toBe(disabled.borderTopStyle);
  // The value of a read-only field is content, so it reads as brightly as an editable one.
  expect(readOnly.color).toBe(editable.color);
  expect(disabled.color).not.toBe(editable.color);
});
