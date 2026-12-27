import type { ReactElement, ReactNode } from "react";
import { FileIcon } from "lucide-react";
import { afterEach, beforeEach, expect, test } from "@alexgorbatchev/bun-browser-test/runtime";
import { page } from "@alexgorbatchev/bun-browser-test/browser";
import { render } from "@alexgorbatchev/bun-browser-test/react";
import type { Density } from "../../density/types";
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogHeader,
  AlertDialogTitle,
} from "../AlertDialog";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "../Breadcrumb";
import { DatePicker } from "../calendar";
import {
  Command,
  CommandDialog,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandShortcut,
} from "../command";
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuShortcut,
  ContextMenuTrigger,
} from "../ContextMenu";
import { DensityProvider } from "../DensityProvider";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "../Dialog";
import { Drawer, DrawerContent, DrawerDescription, DrawerHeader, DrawerTitle } from "../Drawer";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "../DropdownMenu";
import { Menubar, MenubarContent, MenubarItem, MenubarMenu, MenubarShortcut, MenubarTrigger } from "../Menubar";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "../NavigationMenu";
import {
  Questionnaire,
  QuestionnaireChoice,
  QuestionnaireChoices,
  QuestionnaireDescription,
  QuestionnaireInput,
  QuestionnaireItem,
  QuestionnaireTitle,
} from "../questionnaire";
import { Resizable, ResizableHandle, ResizablePanel } from "../resizable";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "../Sheet";
import { ThemeProvider } from "../ThemeProvider";
import { Tooltip, TooltipContent, TooltipTrigger } from "../Tooltip";
import "../../../.storybook/preview.css";

function Stage({ density = "comfortable", children }: { density?: Density; children: ReactNode }): ReactElement {
  return (
    <ThemeProvider forcedTheme="dark">
      <DensityProvider density={density}>{children}</DensityProvider>
    </ThemeProvider>
  );
}

function getBox(element: Element): DOMRect {
  return element.getBoundingClientRect();
}

/** Where the element's first line of text stands: an empty inline block rests on the line's baseline. */
function getBaseline(textHolder: Element): number {
  const probe = document.createElement("span");
  probe.style.display = "inline-block";
  textHolder.prepend(probe);
  const { bottom } = getBox(probe);
  probe.remove();
  return bottom;
}

function findText(root: Element, text: string): Element {
  return [...root.querySelectorAll("*")].findLast((element) => element.textContent === text)!;
}

beforeEach(async () => {
  await page.viewport(1200, 900);
});
afterEach(async () => {
  await page.viewport(1200, 900);
});

const LONG_LABEL = "Duplicate the current document";
const shortcutRows: [name: string, menu: ReactElement][] = [
  [
    "Menubar",
    <Menubar key="menubar" aria-label="Editor">
      <MenubarMenu defaultOpen>
        <MenubarTrigger>File</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>
            {LONG_LABEL}
            <MenubarShortcut>Ctrl+D</MenubarShortcut>
          </MenubarItem>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>,
  ],
  [
    "DropdownMenu",
    <DropdownMenu key="dropdown" defaultOpen>
      <DropdownMenuTrigger>File</DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuItem>
          <FileIcon />
          {LONG_LABEL}
          <DropdownMenuShortcut>Ctrl+D</DropdownMenuShortcut>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>,
  ],
  [
    "ContextMenu",
    <ContextMenu key="context" defaultOpen>
      <ContextMenuTrigger>File</ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuItem>
          {LONG_LABEL}
          <ContextMenuShortcut>Ctrl+D</ContextMenuShortcut>
        </ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>,
  ],
  [
    "Command",
    <div key="command" className="w-max">
      <Command label="Commands">
        <CommandList>
          <CommandGroup>
            <CommandItem>
              <FileIcon />
              {LONG_LABEL}
              <CommandShortcut>Ctrl+D</CommandShortcut>
            </CommandItem>
          </CommandGroup>
        </CommandList>
      </Command>
    </div>,
  ],
];
const shortcutCases = shortcutRows.flatMap(([name, menu]) =>
  (["compact", "comfortable", "touch"] as const).map((density) => ({ name, menu, density })),
);

test.each(shortcutCases)(
  "a $name shortcut shares its label's baseline, clear of the label, at $density density",
  async ({ menu, density }) => {
    await render(<Stage density={density}>{menu}</Stage>);
    const labelText = page.getByText(LONG_LABEL);
    await expect.element(labelText).toBeVisible();
    const label = labelText.element();
    const shortcut = findText(label.closest("[role=menuitem],[role=option]")!, "Ctrl+D");
    expect(getBaseline(shortcut)).toBeCloseTo(getBaseline(label), 0);
    expect(getBox(shortcut).left - getBox(label).right).toBeGreaterThanOrEqual(12);
  },
);

test.each(["compact", "comfortable", "touch"] as const)(
  "a two-line command keeps its text inside its row at %s density",
  async (density) => {
    await render(
      <Stage density={density}>
        <div className="w-40">
          <Command label="Commands">
            <CommandList>
              <CommandGroup>
                <CommandItem>{LONG_LABEL}</CommandItem>
                <CommandItem>Copy</CommandItem>
              </CommandGroup>
            </CommandList>
          </Command>
        </div>
      </Stage>,
    );
    const row = page.getByRole("option", { name: LONG_LABEL }).element();
    const range = document.createRange();
    range.selectNodeContents(findText(row, LONG_LABEL));
    const lines = range.getClientRects();
    expect(lines.length).toBeGreaterThan(1);
    expect(getBox(row).top).toBeLessThanOrEqual(lines[0]!.top);
    expect(getBox(row).bottom).toBeGreaterThanOrEqual(lines[lines.length - 1]!.bottom);
  },
);

const DESCRIPTION = "Everyone with access can see the changes.";
const overlays: [name: string, overlay: ReactElement][] = [
  [
    "Dialog",
    <Dialog key="dialog" open>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Share</DialogTitle>
          <DialogDescription>{DESCRIPTION}</DialogDescription>
        </DialogHeader>
      </DialogContent>
    </Dialog>,
  ],
  [
    "AlertDialog",
    <AlertDialog key="alert" open>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Share</AlertDialogTitle>
          <AlertDialogDescription>{DESCRIPTION}</AlertDialogDescription>
        </AlertDialogHeader>
      </AlertDialogContent>
    </AlertDialog>,
  ],
  [
    "small AlertDialog",
    <AlertDialog key="small-alert" open>
      <AlertDialogContent size="sm">
        <AlertDialogHeader>
          <AlertDialogTitle>Share</AlertDialogTitle>
          <AlertDialogDescription>{DESCRIPTION}</AlertDialogDescription>
        </AlertDialogHeader>
      </AlertDialogContent>
    </AlertDialog>,
  ],
  [
    "Drawer",
    <Drawer key="drawer" open>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Share</DrawerTitle>
          <DrawerDescription>{DESCRIPTION}</DrawerDescription>
        </DrawerHeader>
      </DrawerContent>
    </Drawer>,
  ],
  [
    "Sheet",
    <Sheet key="sheet" open>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Share</SheetTitle>
          <SheetDescription>{DESCRIPTION}</SheetDescription>
        </SheetHeader>
      </SheetContent>
    </Sheet>,
  ],
];
const overlayCases = overlays.flatMap(([name, overlay]) => [390, 1200].map((width) => ({ name, overlay, width })));

function getTextLeft(element: Element): number {
  const range = document.createRange();
  range.selectNodeContents(element);
  return range.getBoundingClientRect().left;
}

test.each(overlayCases)(
  "a $name starts its title and description at the same edge, $width px wide",
  async ({ overlay, width }) => {
    await page.viewport(width, 800);
    await render(<Stage>{overlay}</Stage>);
    const title = page.getByRole("heading", { name: "Share" });
    await expect.element(title).toBeVisible();
    const description = page.getByText(DESCRIPTION).element();
    expect(getTextLeft(title.element())).toBeCloseTo(getTextLeft(description), 0);
    const popup = getBox(title.element().closest("[role=dialog],[role=alertdialog]")!);
    expect(getTextLeft(title.element()) - popup.left).toBeLessThan(32);
  },
);

test.each(overlays)("the page behind a %s is dimmed, never blurred", async (_name, overlay) => {
  await render(<Stage>{overlay}</Stage>);
  await expect.element(page.getByRole("heading", { name: "Share" })).toBeVisible();
  const filters = [...document.body.querySelectorAll("*")].map((element) => getComputedStyle(element).backdropFilter);
  expect(new Set(filters)).toEqual(new Set(["none"]));
});

test.each(["compact", "comfortable", "touch"] as const)(
  "a date picker's popup is as wide as its calendar at %s density",
  async (density) => {
    await render(
      <Stage density={density}>
        <DatePicker label="Due date" defaultValue={new Date(2026, 6, 10)} />
      </Stage>,
    );
    await page.getByRole("button", { name: "Due date" }).click();
    const popup = page.getByRole("dialog", { name: "Due date" });
    await expect.element(popup).toBeVisible();
    const month = getBox(popup.getByRole("grid").element());
    const { left, right } = getBox(popup.element());
    expect(month.left - left).toBeCloseTo(right - month.right, 0);
    expect(month.left - left).toBeLessThanOrEqual(20);
  },
);

test("a navigation link is as high as the triggers beside it, and links in a popup are menu rows", async () => {
  await render(
    <Stage density="touch">
      <NavigationMenu aria-label="Main" defaultValue="learn">
        <NavigationMenuList>
          <NavigationMenuItem value="learn">
            <NavigationMenuTrigger>Learn</NavigationMenuTrigger>
            <NavigationMenuContent>
              <NavigationMenuLink href="#guides">Guides</NavigationMenuLink>
            </NavigationMenuContent>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuLink href="#about">About</NavigationMenuLink>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
    </Stage>,
  );
  const guides = page.getByRole("link", { name: "Guides" });
  await expect.element(guides).toBeVisible();
  const trigger = page.getByRole("button", { name: "Learn" }).element();
  expect(getBox(page.getByRole("link", { name: "About" }).element()).height).toBe(getBox(trigger).height);
  expect(getBox(guides.element()).height).toBeGreaterThanOrEqual(44);
});

test("a popup covers a resize bar behind it", async () => {
  await render(
    <Stage>
      <div className="h-60 w-96">
        <Resizable>
          <ResizablePanel defaultSize="50%">
            <div className="flex justify-end pt-20">
              <Tooltip open>
                <TooltipTrigger>Attach</TooltipTrigger>
                <TooltipContent>Add an attachment to the message</TooltipContent>
              </Tooltip>
            </div>
          </ResizablePanel>
          <ResizableHandle withHandle aria-label="Resize panels" />
          <ResizablePanel defaultSize="50%">Preview</ResizablePanel>
        </Resizable>
      </div>
    </Stage>,
  );
  const tooltip = page.getByText("Add an attachment to the message", { exact: true });
  await expect.element(tooltip).toBeVisible();
  const popup = tooltip.element().closest("[data-slot=tooltip-content]")!;
  const bar = getBox(page.getByRole("separator", { name: "Resize panels" }).element());
  const { top, bottom } = getBox(popup);
  await expect
    .poll(() => popup.contains(document.elementFromPoint(bar.left + bar.width / 2, (top + bottom) / 2)))
    .toBe(true);
});

const LONG_PROJECT = "Customer research synthesis for the regional teams";

test.each([320, 200, 120])("the current page keeps its width in a %i px breadcrumb", async (width) => {
  await render(
    <Stage>
      <div style={{ width }}>
        <Breadcrumb>
          <BreadcrumbList overflow="truncate">
            <BreadcrumbItem>
              <BreadcrumbLink href="#project">{LONG_PROJECT}</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>Notes 35</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </div>
    </Stage>,
  );
  const current = page.getByRole("link", { name: "Notes 35" }).element();
  expect(current.scrollWidth).toBeLessThanOrEqual(current.clientWidth);
  const project = page.getByRole("link", { name: LONG_PROJECT }).element();
  expect(project.clientWidth).toBeGreaterThan(0);
  expect(project.scrollWidth).toBeGreaterThan(project.clientWidth);
  // The cut step shows its whole text on hover.
  expect(project.getAttribute("title")).toBe(LONG_PROJECT);
});

test.each(["compact", "comfortable", "touch"] as const)(
  "a question sits closer to its own description and answers than to the next question at %s density",
  async (density) => {
    await render(
      <Stage density={density}>
        <Questionnaire onSubmit={() => {}}>
          <QuestionnaireItem name="project">
            <QuestionnaireTitle>What should we build?</QuestionnaireTitle>
            <QuestionnaireDescription>Choose one answer or describe another project.</QuestionnaireDescription>
            <QuestionnaireChoices>
              <QuestionnaireChoice value="library">Component library</QuestionnaireChoice>
              <QuestionnaireChoice value="app">Application</QuestionnaireChoice>
              <QuestionnaireInput aria-label="Another project" />
            </QuestionnaireChoices>
          </QuestionnaireItem>
        </Questionnaire>
      </Stage>,
    );
    const title = getBox(page.getByText("What should we build?").element());
    const description = getBox(page.getByText("Choose one answer or describe another project.").element());
    const choices = [...document.querySelectorAll("[data-slot=questionnaire-choice]")].map(getBox);
    const input = getBox(page.getByRole("textbox", { name: "Another project" }).element());
    const toDescription = description.top - title.bottom;
    const toChoices = choices[0]!.top - description.bottom;
    expect(toDescription).toBeGreaterThan(0);
    expect(toChoices).toBeGreaterThan(toDescription);
    expect(toChoices).toBeLessThanOrEqual(12);
    // The free answer is one more row of the list: as high as a choice and as far from it as choices from each other.
    expect(input.height).toBeCloseTo(choices[1]!.height, 0);
    expect(input.top - choices[1]!.bottom).toBeCloseTo(choices[1]!.top - choices[0]!.bottom, 0);
  },
);

test("a menubar's popup starts at its trigger's edge", async () => {
  await render(
    <Menubar aria-label="Editor" className="ms-8">
      <MenubarMenu defaultOpen>
        <MenubarTrigger>File</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>Open</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>,
  );
  const trigger = page.getByRole("menuitem", { name: "File" });
  const popup = page.getByRole("menu");
  await expect.element(popup).toBeVisible();
  await expect
    .poll(() => Math.abs(popup.element().getBoundingClientRect().left - trigger.element().getBoundingClientRect().left))
    .toBeLessThanOrEqual(0.5);
});

test.each<Density>(["compact", "comfortable", "touch"])(
  "a command dialog's Close button matches the search field beside it in %s density",
  async (density) => {
    await render(
      <CommandDialog defaultOpen density={density} showCloseButton>
        <Command>
          <CommandInput aria-label="Search" />
          <CommandList>
            <CommandItem>Profile</CommandItem>
          </CommandList>
        </Command>
      </CommandDialog>,
    );
    const dialog = page.getByRole("dialog");
    await expect.element(dialog).toBeVisible();
    const frame = dialog.element().getBoundingClientRect();
    const field = dialog.element().querySelector('[data-slot="input-group"]')?.getBoundingClientRect();
    const close = page.getByRole("button", { name: "Close" }).element().getBoundingClientRect();
    if (!field) throw new Error("no search field");
    expect(Math.abs(close.top - field.top)).toBeLessThanOrEqual(1);
    expect(Math.abs(close.height - field.height)).toBeLessThanOrEqual(1);
    expect(Math.abs(frame.right - close.right - (field.left - frame.left))).toBeLessThanOrEqual(1);
    expect(close.left).toBeGreaterThan(field.right);
  },
);
