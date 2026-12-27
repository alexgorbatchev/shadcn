import { expect, test, vi } from "@alexgorbatchev/bun-browser-test/runtime";
import { page, userEvent } from "@alexgorbatchev/bun-browser-test/browser";
import { render } from "@alexgorbatchev/bun-browser-test/react";
import { Command, CommandGroup, CommandInput, CommandItem, CommandList } from "../command/Command";
import "../../../.storybook/preview.css";

test("an initial selection scrolls the command list without moving the containing page", async () => {
  const onChange = vi.fn();
  await render(
    <div data-testid="outer" style={{ height: 240, overflow: "auto" }}>
      <p style={{ height: 360 }}>Introductory text</p>
      <Command defaultValue="9" onValueChange={onChange} label="Project commands">
        <CommandInput />
        <CommandList style={{ maxHeight: 100 }}>
          <CommandGroup heading="Projects">
            {Array.from({ length: 12 }, (_, index) => (
              <CommandItem key={index} value={String(index)}>
                Project {index}
              </CommandItem>
            ))}
          </CommandGroup>
        </CommandList>
      </Command>
    </div>,
  );
  const outer = page.getByTestId("outer").element();
  const list = page.getByRole("listbox").element();
  const selected = page.getByRole("option", { name: "Project 9" });
  await expect.element(selected).toHaveAttribute("aria-selected", "true");
  expect.soft(outer.scrollTop).toBe(0);
  expect.soft(onChange).not.toHaveBeenCalled();
  expect.soft(list.scrollTop).toBeGreaterThan(0);
  expect
    .soft(selected.element().getBoundingClientRect().bottom)
    .toBeLessThanOrEqual(list.getBoundingClientRect().bottom);
  await page.getByRole("combobox").click();
  await userEvent.keyboard("{Home}");
  await expect.element(page.getByRole("option", { name: "Project 0" })).toHaveAttribute("aria-selected", "true");
  const heading = page.getByText("Projects", { exact: true }).element();
  expect(heading.getBoundingClientRect().top).toBeGreaterThanOrEqual(list.getBoundingClientRect().top);
  expect(onChange).toHaveBeenCalledWith("0");
});
