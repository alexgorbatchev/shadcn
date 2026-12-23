import { render } from "vitest-browser-react";
import { expect, test } from "vitest";
import "../../../.storybook/preview.css";
import { Input } from "../Input.js";
import { ThemeProvider } from "../ThemeProvider.js";

test.each(["light", "dark"] as const)("mutes a read-only field but not a file picker in %s", async (theme) => {
  const screen = await render(
    <ThemeProvider defaultTheme={theme}>
      <Input aria-label="Editable" />
      <Input aria-label="Read only" readOnly defaultValue="Fixed" />
      <Input aria-label="File" type="file" />
    </ThemeProvider>,
  );
  const colors = (label: string): string[] => {
    const style = getComputedStyle(screen.getByLabelText(label).element());
    return [style.backgroundColor, style.color];
  };

  expect(colors("File")).toEqual(colors("Editable"));
  const [mutedBackground, mutedText] = colors("Read only");
  const [background, text] = colors("Editable");
  expect(mutedBackground).not.toBe(background);
  expect(mutedText).not.toBe(text);
});
