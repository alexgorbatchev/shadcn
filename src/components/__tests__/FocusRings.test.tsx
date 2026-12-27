import type { ReactElement } from "react";
import { expect, onTestFinished, test } from "@alexgorbatchev/bun-browser-test/runtime";
import { page, userEvent } from "@alexgorbatchev/bun-browser-test/browser";
import { render } from "@alexgorbatchev/bun-browser-test/react";
import { ChoiceTable } from "../ChoiceTable";
import { Combobox, ComboboxContent, ComboboxInput, ComboboxItem, ComboboxList } from "../Combobox";
import { Command, CommandInput, CommandItem, CommandList } from "../command/Command";
import { ContextMenu, ContextMenuContent, ContextMenuItem, ContextMenuTrigger } from "../ContextMenu";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "../DropdownMenu";
import { ImageCrop } from "../image-crop/ImageCrop";
import { Input } from "../Input";
import { ScrollArea } from "../ScrollArea";
import { ThemeProvider } from "../ThemeProvider";
import "react-image-crop/dist/ReactCrop.css";
import "../../../.storybook/preview.css";

const NAMES = ["Alpha", "Bravo", "Charlie"];

function Dark({ children }: { children: ReactElement }): ReactElement {
  return (
    <ThemeProvider forcedTheme="dark">
      <div className="p-8">{children}</div>
    </ThemeProvider>
  );
}

const outlineOf = (element: Element): string => {
  const { outlineStyle, outlineWidth } = getComputedStyle(element);
  return outlineStyle === "none" ? "none" : outlineWidth;
};

const dropdown = (
  <DropdownMenu>
    <DropdownMenuTrigger>Open</DropdownMenuTrigger>
    <DropdownMenuContent>
      {NAMES.map((name) => (
        <DropdownMenuItem key={name}>{name}</DropdownMenuItem>
      ))}
    </DropdownMenuContent>
  </DropdownMenu>
);

const contextMenu = (
  <ContextMenu>
    <ContextMenuTrigger>Open</ContextMenuTrigger>
    <ContextMenuContent>
      {NAMES.map((name) => (
        <ContextMenuItem key={name}>{name}</ContextMenuItem>
      ))}
    </ContextMenuContent>
  </ContextMenu>
);

const combobox = (
  <Combobox items={NAMES} autoHighlight>
    <ComboboxInput aria-label="Name" />
    <ComboboxContent>
      <ComboboxList>
        {(name: string) => (
          <ComboboxItem key={name} value={name}>
            {name}
          </ComboboxItem>
        )}
      </ComboboxList>
    </ComboboxContent>
  </Combobox>
);

const command = (
  <Command>
    <CommandInput aria-label="Name" />
    <CommandList>
      {NAMES.map((name) => (
        <CommandItem key={name}>{name}</CommandItem>
      ))}
    </CommandList>
  </Command>
);

test.each([
  ["dropdown menu", dropdown, "menuitem", () => page.getByText("Open").click()],
  ["context menu", contextMenu, "menuitem", () => page.getByText("Open").click({ button: "right" })],
  ["combobox", combobox, "option", () => page.getByRole("combobox").click()],
  ["command list", command, "option", () => page.getByRole("combobox").click()],
] as const)(
  "a %s fills the row under the pointer and outlines only the one a key reaches",
  async (_, list, role, open) => {
    await render(<Dark>{list}</Dark>);
    await open();
    const row = (name: string) => page.getByRole(role, { name });
    await expect.element(row("Bravo")).toBeVisible();
    const resting = getComputedStyle(row("Charlie").element()).backgroundColor;
    await row("Bravo").hover();
    await expect.poll(() => getComputedStyle(row("Bravo").element()).backgroundColor).not.toBe(resting);
    for (const name of NAMES) expect(outlineOf(row(name).element()), name).toBe("none");

    await userEvent.keyboard("{ArrowDown}");
    await expect.poll(() => outlineOf(row("Charlie").element())).toBe("1px");
    expect(outlineOf(row("Bravo").element())).toBe("none");

    await row("Alpha").hover();
    await expect.poll(() => getComputedStyle(row("Alpha").element()).backgroundColor).not.toBe(resting);
    for (const name of NAMES) expect(outlineOf(row(name).element()), name).toBe("none");
  },
);

test("typing in a combobox outlines the option Enter would choose", async () => {
  await render(<Dark>{combobox}</Dark>);
  await page.getByRole("combobox").click();
  await userEvent.keyboard("br");
  await expect.poll(() => outlineOf(page.getByRole("option", { name: "Bravo" }).element())).toBe("1px");
});

test("scrolling and arrow-key areas show a quiet edge like controls", async () => {
  await render(
    <Dark>
      <div>
        <button type="button">Control</button>
        <ScrollArea className="h-16 w-48">
          <div className="h-96">Scrolls</div>
        </ScrollArea>
        <div data-testid="native" className="h-16 w-48 overflow-auto">
          <div className="h-96">Scrolls</div>
        </div>
        <ChoiceTable
          label="Choices"
          columns={[{ id: "name", header: "Name" }]}
          rows={NAMES.map((name) => ({ id: name, label: name, cells: [name] }))}
          value="Alpha"
          onValueChange={() => undefined}
        />
      </div>
    </Dark>,
  );
  const seen: string[] = [];
  for (let step = 0; step < 4; step++) {
    await userEvent.keyboard("{Tab}");
    const focused = document.activeElement;
    if (!focused) throw new Error("nothing focused");
    seen.push(
      `${focused.getAttribute("data-slot") ?? focused.getAttribute("data-testid") ?? focused.tagName} ${outlineOf(focused)}`,
    );
  }
  expect(seen).toEqual(["BUTTON 1px", "scroll-area-viewport 1px", "native 1px", "choice-table 1px"]);
});

test("a crop box shows a quiet edge", async () => {
  await render(
    <Dark>
      <ImageCrop crop={{ unit: "px", x: 20, y: 20, width: 80, height: 80 }} onChange={() => undefined}>
        <div className="h-48 w-64 bg-muted" />
      </ImageCrop>
    </Dark>,
  );
  const box = page.getByRole("group");
  await userEvent.keyboard("{Tab}");
  await expect.element(box).toHaveFocus();
  expect(outlineOf(box.element())).toBe("1px");
});

test("an app opts in to the preset's bold ring for controls, never for areas", async () => {
  const content = (
    <div className="p-8">
      <button type="button">Control</button>
      <Input aria-label="Field" />
      <ScrollArea className="h-16 w-48">
        <div className="h-96">Scrolls</div>
      </ScrollArea>
    </div>
  );
  const probe = document.createElement("span");
  document.body.append(probe);
  onTestFinished(() => probe.remove());
  const token = (name: string): string => {
    probe.style.color = `var(${name})`;
    return getComputedStyle(probe).color;
  };
  const screen = await render(<ThemeProvider forcedTheme="dark">{content}</ThemeProvider>);
  const control = page.getByRole("button", { name: "Control" }).element();
  const field = page.getByRole("textbox", { name: "Field" }).element();
  await userEvent.keyboard("{Tab}");
  expect([outlineOf(control), getComputedStyle(control).outlineColor]).toEqual(["1px", token("--foreground")]);
  await userEvent.keyboard("{Tab}");
  await expect.poll(() => getComputedStyle(field).borderTopColor).toBe(token("--foreground"));

  await screen.rerender(
    <ThemeProvider forcedTheme="dark" focusRing="bold">
      {content}
    </ThemeProvider>,
  );
  await expect.poll(() => getComputedStyle(field).borderTopColor).toBe(token("--ring"));
  expect(getComputedStyle(field).boxShadow).toContain(`${token("--ring")} 0px 0px 0px 1px`);
  await userEvent.keyboard("{Tab}");
  expect(outlineOf(document.activeElement!)).toBe("1px");
  await userEvent.keyboard("{Shift>}{Tab}{Tab}{/Shift}");
  expect([outlineOf(control), getComputedStyle(control).outlineColor]).toEqual(["2px", token("--ring")]);
});
