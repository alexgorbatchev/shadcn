import { afterEach, expect, test } from "@alexgorbatchev/bun-browser-test/runtime";
import { page, userEvent } from "@alexgorbatchev/bun-browser-test/browser";
import { cleanup, render } from "@alexgorbatchev/bun-browser-test/react";
import { createRef, type ReactElement } from "react";
import { AlertDialog, AlertDialogContent, AlertDialogTitle } from "../AlertDialog";
import { createCommands } from "../command-core/createCommands";
import { CommandPalette } from "../command-palette/CommandPalette";
import { DensityProvider } from "../DensityProvider";
import { Dialog, DialogContent, DialogTitle } from "../Dialog";
import { Drawer, DrawerContent, DrawerTitle } from "../Drawer";
import { FormDialog } from "../FormDialog";
import { Input } from "../Input";
import { Sheet, SheetContent, SheetTitle } from "../Sheet";
import { CommandProvider } from "../shortcuts/CommandProvider";
import { installKeyboardViewport, removeKeyboardViewport } from "./helpers";
import "../../../.storybook/preview.css";

afterEach(async () => {
  await cleanup();
  removeKeyboardViewport();
});

// Chrome on a Pixel 7a: the page's height, and what its keyboard leaves of it.
const PAGE = 789;
const VISIBLE = 413;

function popup(): HTMLElement {
  const element = document.querySelector<HTMLElement>("[role=dialog], [role=alertdialog]");
  if (element === null) throw new Error("No popup is open");
  return element;
}

/** The popup's place once its opening and snapping motions are over. */
async function restingBox(): Promise<{ top: number; bottom: number }> {
  await expect.poll(() => popup().getAnimations().length).toBe(0);
  const { top, bottom } = popup().getBoundingClientRect();
  return { top, bottom };
}

const field = <Input aria-label="Reason" />;
const popups: [name: string, element: ReactElement][] = [
  [
    "dialog",
    <Dialog key="dialog" open>
      <DialogContent>
        <DialogTitle>Use phone</DialogTitle>
        {field}
      </DialogContent>
    </Dialog>,
  ],
  [
    "fullscreen dialog",
    <Dialog key="fullscreen" open>
      <DialogContent size="fullscreen">
        <DialogTitle>Use phone</DialogTitle>
        {field}
      </DialogContent>
    </Dialog>,
  ],
  [
    "alert dialog",
    <AlertDialog key="alert" open>
      <AlertDialogContent>
        <AlertDialogTitle>Use phone</AlertDialogTitle>
        {field}
      </AlertDialogContent>
    </AlertDialog>,
  ],
  ...(["top", "right", "bottom", "left"] as const).map((side): [string, ReactElement] => [
    `${side} sheet`,
    <Sheet key={side} open>
      <SheetContent side={side}>
        <SheetTitle>Use phone</SheetTitle>
        {field}
      </SheetContent>
    </Sheet>,
  ]),
  ...(["up", "right", "down", "left"] as const).map((direction): [string, ReactElement] => [
    `${direction} drawer`,
    <Drawer key={direction} open swipeDirection={direction}>
      <DrawerContent>
        <DrawerTitle>Use phone</DrawerTitle>
        {field}
      </DrawerContent>
    </Drawer>,
  ]),
  [
    "drawer with snap points",
    <Drawer key="snap" open snapPoints={[0.5, 1]}>
      <DrawerContent>
        <DrawerTitle>Use phone</DrawerTitle>
        {field}
      </DrawerContent>
    </Drawer>,
  ],
];

test.each(popups)("a %s stays above the on-screen keyboard and returns to its place", async (_name, element) => {
  await page.viewport(412, PAGE);
  const keyboard = installKeyboardViewport();
  await render(element);
  const before = await restingBox();

  // The browser shrinks the visible area, then pans down to the focused field.
  keyboard.change({ height: VISIBLE }, "resize");
  let box = await restingBox();
  expect(box.top).toBeGreaterThanOrEqual(0);
  expect(box.bottom).toBeLessThanOrEqual(VISIBLE);
  keyboard.change({ offsetTop: 300 }, "scroll");
  box = await restingBox();
  expect(box.top).toBeGreaterThanOrEqual(300);
  expect(box.bottom).toBeLessThanOrEqual(300 + VISIBLE);

  keyboard.change({ height: PAGE, offsetTop: 0 }, "resize");
  expect(await restingBox()).toEqual(before);
});

test("the command palette and its results fit above the keyboard", async () => {
  await page.viewport(412, PAGE);
  const keyboard = installKeyboardViewport();
  const commands = createCommands({ context: () => undefined, platform: "linux" });
  commands.add(
    Array.from({ length: 30 }, (_, index) => ({ id: `go-${index}`, label: `Go ${index}`, run: () => undefined })),
  );
  await render(
    <CommandProvider commands={commands}>
      <CommandPalette />
    </CommandProvider>,
  );
  await userEvent.keyboard("{Control>}k{/Control}");
  await expect.element(page.getByRole("combobox")).toHaveFocus();
  keyboard.change({ height: VISIBLE, offsetTop: 100 }, "resize");
  const box = await restingBox();
  expect(box.top).toBeGreaterThanOrEqual(100);
  expect(box.bottom).toBeLessThanOrEqual(100 + VISIBLE);
  expect(page.getByRole("listbox").element().getBoundingClientRect().bottom).toBeLessThanOrEqual(box.bottom);
});

function renderLongForm() {
  return render(
    <DensityProvider density="touch">
      <FormDialog open onOpenChange={() => {}} title="Use phone" submitLabel="Use" error="The phone is busy.">
        {Array.from({ length: 12 }, (_, index) => (
          <Input key={index} aria-label={`Detail ${index + 1}`} />
        ))}
      </FormDialog>
    </DensityProvider>,
  );
}

test("the field being typed in, the title and the buttons of a long form stay in view", async () => {
  await page.viewport(412, PAGE);
  const keyboard = installKeyboardViewport();
  await renderLongForm();
  await restingBox();
  const input = page.getByRole("textbox", { name: "Detail 9" });
  await input.click();
  keyboard.change({ height: VISIBLE }, "resize");

  const body = popup().querySelector("[data-slot=scroll-area-viewport]")!.getBoundingClientRect();
  const typing = input.element().getBoundingClientRect();
  expect(typing.top).toBeGreaterThan(body.top);
  expect(typing.bottom).toBeLessThan(body.bottom);
  expect(page.getByRole("heading", { name: "Use phone" }).element().getBoundingClientRect().top).toBeGreaterThan(0);
  expect(page.getByRole("button", { name: "Use" }).element().getBoundingClientRect().bottom).toBeLessThan(VISIBLE);
});

test("a dialog that opens while the keyboard is up starts above it", async () => {
  await page.viewport(412, PAGE);
  installKeyboardViewport().change({ height: VISIBLE, offsetTop: 200 }, "resize");
  await renderLongForm();
  const box = await restingBox();
  expect(box.top).toBeGreaterThanOrEqual(200);
  expect(box.bottom).toBeLessThanOrEqual(200 + VISIBLE);
});

test("pinch zoom, browser toolbars and a sliver of space leave a dialog where it is", async () => {
  await page.viewport(412, PAGE);
  const keyboard = installKeyboardViewport();
  await render(popups[0]![1]);
  const before = await restingBox();
  keyboard.change({ height: PAGE / 2, scale: 2, offsetTop: 200 }, "resize");
  expect(await restingBox()).toEqual(before);
  keyboard.change({ height: PAGE - 50, scale: 1, offsetTop: 0 }, "resize");
  expect(await restingBox()).toEqual(before);
  // A phone held sideways leaves too little for a form, so the browser's own panning has to show the field.
  keyboard.change({ height: 130, offsetTop: 300 }, "resize");
  expect(await restingBox()).toEqual(before);
  // Zoomed in with the keyboard open, the reader's own panning does not drag the dialog along.
  keyboard.change({ height: VISIBLE / 2, scale: 2, offsetTop: 0 }, "resize");
  const zoomed = await restingBox();
  expect(zoomed.bottom).toBeLessThanOrEqual(VISIBLE);
  keyboard.change({ offsetTop: 150 }, "scroll");
  expect(await restingBox()).toEqual(zoomed);
});

test("a dialog renders where the visual viewport is undefined, and passes its element to the caller's ref", async () => {
  Object.defineProperty(window, "visualViewport", { configurable: true, value: undefined });
  const ref = createRef<HTMLDivElement>();
  await render(
    <Dialog open>
      <DialogContent ref={ref}>
        <DialogTitle>Use phone</DialogTitle>
      </DialogContent>
    </Dialog>,
  );
  await expect.element(page.getByRole("dialog", { name: "Use phone" })).toBeVisible();
  expect(ref.current).toBe(popup());
});
