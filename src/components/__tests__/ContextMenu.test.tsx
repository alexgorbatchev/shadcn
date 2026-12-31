import { expect, test } from "@alexgorbatchev/bun-browser-test/runtime";
import { page, userEvent } from "@alexgorbatchev/bun-browser-test/browser";
import { render } from "@alexgorbatchev/bun-browser-test/react";
import { ContextMenu, ContextMenuContent, ContextMenuItem, ContextMenuTrigger } from "../ContextMenu";
import "../../../.storybook/preview.css";

function Menu(): React.ReactElement {
  return (
    <ContextMenu>
      <ContextMenuTrigger className="m-32 block w-96 border p-8">
        <button type="button">Cue pad</button>
      </ContextMenuTrigger>
      <ContextMenuContent aria-label="Pad actions">
        <ContextMenuItem>Play</ContextMenuItem>
        <ContextMenuItem>Clear</ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  );
}

// The open menu hides the rest of the page from role queries.
const pad = (): Element => document.querySelector("button") as Element;
const menu = (): Element => page.getByRole("menu", { name: "Pad actions" }).element();
const first = (): Element => page.getByRole("menuitem", { name: "Play" }).element();

// The app-raised event for macOS carries no pointer type. Chrome raises its own for Shift+F10 and the Menu key
// elsewhere, as a mouse event with no button.
const KEYBOARD_EVENTS = {
  "a script": (init: MouseEventInit) => new MouseEvent("contextmenu", init),
  Chrome: (init: MouseEventInit) => new PointerEvent("contextmenu", { ...init, button: -1, pointerType: "mouse" }),
};

function raiseFromKeyboard(create = KEYBOARD_EVENTS["a script"]): void {
  const { left, top, width, height } = pad().getBoundingClientRect();
  const init = { bubbles: true, cancelable: true, clientX: left + width / 2, clientY: top + height / 2 };
  pad().dispatchEvent(create(init));
}

test.each(Object.entries(KEYBOARD_EVENTS))(
  "a menu raised from the keyboard by %s opens below its element with the first item highlighted",
  async (_source, create) => {
    await page.viewport(1280, 800);
    await render(<Menu />);
    raiseFromKeyboard(create);
    await expect.poll(() => document.activeElement === first()).toBe(true);
    expect(first()).toHaveAttribute("data-highlighted");
    await expect
      .poll(() => menu().getBoundingClientRect().top)
      .toBeGreaterThanOrEqual(pad().getBoundingClientRect().bottom);
    expect(Math.round(menu().getBoundingClientRect().left)).toBe(Math.round(pad().getBoundingClientRect().left));
    await userEvent.keyboard("{ArrowDown}");
    await expect.element(page.getByRole("menuitem", { name: "Clear" })).toHaveFocus();
  },
);

test("a right-click after a keyboard open still opens at the pointer with no item highlighted", async () => {
  await page.viewport(1280, 800);
  await render(<Menu />);
  raiseFromKeyboard();
  await expect.poll(() => document.activeElement === first()).toBe(true);
  await userEvent.keyboard("{Escape}");
  await expect.element(page.getByRole("menu", { name: "Pad actions" })).not.toBeInTheDocument();
  await userEvent.click(pad(), { button: "right" });
  await expect.element(page.getByRole("menu", { name: "Pad actions" })).toBeVisible();
  await expect.poll(() => menu().getBoundingClientRect().top).toBeLessThan(pad().getBoundingClientRect().bottom);
  expect(first()).not.toHaveAttribute("data-highlighted");
});
