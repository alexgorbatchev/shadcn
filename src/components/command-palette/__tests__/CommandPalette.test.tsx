import { expect, test, vi } from "@alexgorbatchev/bun-browser-test/runtime";
import { page, userEvent } from "@alexgorbatchev/bun-browser-test/browser";
import { render } from "@alexgorbatchev/bun-browser-test/react";
import { createCommands } from "../../command-core/createCommands";
import type { ICommands } from "../../command-core/types";
import { CommandProvider } from "../../shortcuts/CommandProvider";
import { CommandPalette } from "../CommandPalette";
import "../../../../.storybook/preview.css";

const OPEN_KEYS = "{Control>}k{/Control}";

async function renderPalette(commands: ICommands): Promise<void> {
  await render(
    <CommandProvider commands={commands}>
      <textarea aria-label="Notes" />
      <CommandPalette />
    </CommandProvider>,
  );
  await page.getByRole("textbox", { name: "Notes" }).click();
  await userEvent.keyboard(OPEN_KEYS);
  await expect.element(page.getByRole("combobox")).toHaveFocus();
}

test("narrow results show the full instruction and mark the active command", async () => {
  await page.viewport(320, 568);
  const commands = createCommands({ context: () => undefined, platform: "linux" });
  const description = "Hold the key to keep walking and release it to stop.";
  commands.add([
    { id: "walk", label: "Walk", description, run: () => undefined },
    { id: "stop", label: "Stop", run: () => undefined },
  ]);
  await renderPalette(commands);
  const instruction = page.getByText(description).element();
  expect.soft(instruction.scrollWidth).toBeLessThanOrEqual(instruction.clientWidth);
  const walk = page.getByRole("option", { name: /Walk/ });
  await expect.element(walk).toHaveAttribute("aria-selected", "true");
  await expect.element(walk).toHaveStyle({ outlineStyle: "none" });
  await userEvent.keyboard("{Home}");
  await expect.element(walk).toHaveStyle({ outlineWidth: "1px", outlineStyle: "solid" });
  await userEvent.keyboard("{ArrowDown}");
  await expect.element(walk).toHaveAttribute("aria-selected", "false");
  await expect.element(walk).toHaveStyle({ outlineStyle: "none" });
  await expect.element(page.getByRole("option", { name: "Stop" })).toHaveStyle({ outlineWidth: "1px" });
});

test("a command chosen in the palette runs once the focus is back where it was", async () => {
  const run = vi.fn<(focused: string | null | undefined) => void>();
  const commands = createCommands({ context: () => undefined, platform: "linux" });
  commands.add([{ id: "bold", label: "Bold", run: () => run(document.activeElement?.getAttribute("aria-label")) }]);
  await renderPalette(commands);
  await userEvent.keyboard("bold{Enter}");
  await expect.poll(() => run.mock.calls).toEqual([["Notes"]]);
  expect(page.getByRole("dialog").elements()).toEqual([]);
});

test("a command acts on what was selected when the palette opened", async () => {
  const run = vi.fn<(selected: string) => void>();
  let selected = "Wheel";
  const commands = createCommands({ context: () => selected, platform: "linux" });
  commands.add([{ id: "copy", label: "Copy", run: (context) => run(context) }]);
  await renderPalette(commands);
  selected = "Door";
  await userEvent.keyboard("copy{Enter}");
  await expect.poll(() => run.mock.calls).toEqual([["Wheel"]]);
});

test("Escape and the shortcut that opened the palette both close it and return the focus", async () => {
  const commands = createCommands({ context: () => undefined, platform: "linux" });
  await renderPalette(commands);
  await userEvent.keyboard("{Escape}");
  await expect.element(page.getByRole("textbox", { name: "Notes" })).toHaveFocus();
  await userEvent.keyboard(OPEN_KEYS);
  await expect.element(page.getByRole("combobox")).toHaveFocus();
  await userEvent.keyboard(OPEN_KEYS);
  await expect.element(page.getByRole("textbox", { name: "Notes" })).toHaveFocus();
});

test("the only match is highlighted and explains itself even when it cannot run", async () => {
  const run = vi.fn<() => void>();
  const commands = createCommands({ context: () => undefined, platform: "linux" });
  commands.add([
    { id: "open", label: "Open", run },
    { id: "paste", label: "Paste", when: () => "Copy something first", run },
  ]);
  await renderPalette(commands);
  await userEvent.keyboard("paste");
  const option = page.getByRole("option", { name: "Paste Copy something first" });
  await expect.element(option).toHaveAttribute("aria-selected", "true");
  await expect.element(page.getByRole("combobox")).toHaveAttribute("aria-activedescendant", option.element().id);
  await userEvent.keyboard("{Enter}");
  await expect
    .poll(() => document.querySelector('[data-slot="command-announcement"]')?.textContent)
    .toBe("Copy something first");
  expect(run).not.toHaveBeenCalled();
});

test("the field points assistive technology at the first option of a command's second step", async () => {
  const run = vi.fn<(rating: string) => void>();
  const commands = createCommands({ context: () => undefined, platform: "linux" });
  commands.add([
    { id: "open", label: "Open", run: () => undefined },
    {
      id: "rate",
      label: "Rate",
      options: () => ["One", "Two"].map((label) => ({ id: `rate.${label}`, label, run: () => run(label) })),
    },
  ]);
  await renderPalette(commands);
  await userEvent.keyboard("{ArrowDown}{Enter}");
  const option = page.getByRole("option", { name: "One" });
  await expect.element(option).toHaveAttribute("aria-selected", "true");
  await expect.element(page.getByRole("combobox")).toHaveAttribute("aria-activedescendant", option.element().id);
  await userEvent.keyboard("{Enter}");
  await expect.poll(() => run.mock.calls).toEqual([["One"]]);
});

test("the field stays where it is while the list under it shrinks", async () => {
  const commands = createCommands({ context: () => undefined, platform: "linux" });
  commands.add(["Open", "Save", "Share", "Print"].map((label) => ({ id: label, label, run: () => undefined })));
  await renderPalette(commands);
  const field = page.getByRole("combobox");
  const top = field.element().getBoundingClientRect().top;
  await userEvent.keyboard("print");
  await expect.poll(() => page.getByRole("option").elements()).toHaveLength(1);
  expect(field.element().getBoundingClientRect().top).toBe(top);
});
