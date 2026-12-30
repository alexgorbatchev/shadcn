import { expect, test } from "@alexgorbatchev/bun-browser-test/runtime";
import { page } from "@alexgorbatchev/bun-browser-test/browser";
import { render } from "@alexgorbatchev/bun-browser-test/react";
import { Button } from "../Button";
import { ButtonGroup } from "../ButtonGroup";
import { DensityProvider } from "../DensityProvider";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "../DropdownMenu";
import { Input } from "../Input";
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from "../InputGroup";
import { Menubar, MenubarMenu, MenubarTrigger } from "../Menubar";
import { NavigationMenu, NavigationMenuItem, NavigationMenuList, NavigationMenuTrigger } from "../NavigationMenu";
import { OptionSelect } from "../OptionSelect";
import { SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarProvider } from "../Sidebar";
import { Table, TableBody, TableCell, TableRow } from "../Table";
import { Tabs, TabsList, TabsTrigger } from "../Tabs";
import { Toggle } from "../Toggle";
import "../../../.storybook/preview.css";

test("touch density enlarges controls and follows the provider through a portal", async () => {
  await page.viewport(390, 844);
  const screen = await render(
    <DensityProvider density="touch">
      <Button>Save</Button>
      <Input aria-label="Search" />
      <DensityProvider density="compact">
        <Button>Compact action</Button>
      </DensityProvider>
      <DropdownMenu>
        <DropdownMenuTrigger render={<Button />}>Actions</DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuItem>Edit item</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </DensityProvider>,
  );
  const save = screen.getByRole("button", { name: "Save" }).element();
  expect(save.getBoundingClientRect().height).toBe(38);
  expect(getComputedStyle(save).paddingLeft).toBe("14px");
  expect(Number.parseFloat(getComputedStyle(save, "::before").height)).toBeGreaterThanOrEqual(44);
  expect(getComputedStyle(screen.getByRole("textbox", { name: "Search" }).element()).fontSize).toBe("16px");
  expect(screen.getByRole("button", { name: "Compact action" }).element().getBoundingClientRect().height).toBe(20);

  await screen.getByRole("button", { name: "Actions" }).click();
  const item = page.getByRole("menuitem", { name: "Edit item" });
  await expect.element(item).toBeVisible();
  expect(item.element().getBoundingClientRect().height).toBeGreaterThanOrEqual(44);
});

test("touch density keeps painted controls proportional while expanding hit areas to 44px", async () => {
  await page.viewport(390, 844);
  const screen = await render(
    <div style={{ padding: 24 }}>
      <DensityProvider density="touch">
        <Button size="sm">Small</Button>
        <Button size="xs">Extra small</Button>
        <Button size="icon-xs" aria-label="Extra small icon" />
        <Toggle size="sm">Small toggle</Toggle>
        <Tabs defaultValue="one">
          <TabsList>
            <TabsTrigger value="one">One</TabsTrigger>
            <TabsTrigger value="two">Two</TabsTrigger>
            <TabsTrigger value="three">I</TabsTrigger>
          </TabsList>
        </Tabs>
        <InputGroup>
          <InputGroupInput aria-label="Query" />
          <InputGroupAddon align="inline-end">
            <InputGroupButton size="icon-xs" aria-label="Search" />
            <InputGroupButton aria-label="Go">
              <span aria-hidden="true">›</span>
            </InputGroupButton>
          </InputGroupAddon>
        </InputGroup>
        <p>
          Read the{" "}
          <Button variant="link" size="inline">
            a
          </Button>
        </p>
        <DensityProvider density="compact">
          <Button size="sm">Nested compact</Button>
        </DensityProvider>
      </DensityProvider>
    </div>,
  );
  const elementOf = (name: string, role: "button" | "tab" = "button"): Element =>
    screen.getByRole(role, { name, exact: true }).element();
  const heightOf = (name: string, role: "button" | "tab" = "button"): number =>
    elementOf(name, role).getBoundingClientRect().height;
  const hitHeightOf = (name: string, role: "button" | "tab" = "button"): number =>
    Number.parseFloat(getComputedStyle(elementOf(name, role), "::before").height);
  const hitWidthOf = (name: string): number => Number.parseFloat(getComputedStyle(elementOf(name), "::before").width);

  expect(heightOf("Small")).toBe(36);
  expect(heightOf("Extra small")).toBe(34);
  expect(heightOf("Small toggle")).toBe(36);
  expect(heightOf("Nested compact")).toBe(18);
  expect(screen.getByRole("textbox", { name: "Query" }).element().getBoundingClientRect().height).toBe(38);

  expect(hitHeightOf("Small")).toBeGreaterThanOrEqual(44);
  expect(hitHeightOf("Extra small")).toBeGreaterThanOrEqual(44);
  expect(hitWidthOf("Extra small icon")).toBeGreaterThanOrEqual(44);
  expect(hitHeightOf("Extra small icon")).toBeGreaterThanOrEqual(44);
  expect(hitHeightOf("Small toggle")).toBeGreaterThanOrEqual(44);
  expect(hitHeightOf("One", "tab")).toBeGreaterThanOrEqual(44);
  expect(elementOf("I", "tab").getBoundingClientRect().width).toBeGreaterThanOrEqual(44);
  expect(hitHeightOf("Search")).toBeGreaterThanOrEqual(44);
  expect(hitHeightOf("Go")).toBeGreaterThanOrEqual(44);
  expect(hitWidthOf("Go")).toBeGreaterThanOrEqual(44);

  // An icon button stays square; the room around it that still counts as a press is invisible.
  const icon = elementOf("Extra small icon").getBoundingClientRect();
  expect(icon.width).toBe(icon.height);

  const smallRect = elementOf("Small").getBoundingClientRect();
  expect(document.elementFromPoint(smallRect.left + smallRect.width / 2, smallRect.top - 4)).toBe(elementOf("Small"));

  expect(elementOf("a").getBoundingClientRect().width).toBeLessThan(44);
  expect(getComputedStyle(elementOf("a"), "::before").content).toBe("none");
});

// How far a tap above and below a control's middle still reaches it.
function tapHeightOf(control: Element): number {
  const box = control.getBoundingClientRect();
  const middle = box.top + box.height / 2;
  const isHit = (y: number): boolean => {
    const target = document.elementFromPoint(box.left + box.width / 2, y);
    return target !== null && control.contains(target);
  };
  let above = 0;
  let below = 0;
  while (above < 60 && isHit(middle - above - 1)) above += 1;
  while (below < 60 && isHit(middle + below + 1)) below += 1;
  return above + below + 1;
}

test("a button joined to another keeps the whole of its painted area", async () => {
  await page.viewport(390, 844);
  const screen = await render(
    <DensityProvider density="touch">
      <div style={{ padding: 24 }}>
        <ButtonGroup>
          <Button size="icon" aria-label="Undo" />
          <Button size="icon" aria-label="Redo" />
        </ButtonGroup>
      </div>
    </DensityProvider>,
  );
  const undo = screen.getByRole("button", { name: "Undo" }).element();
  const box = undo.getBoundingClientRect();
  expect(document.elementFromPoint(box.right - 2, box.top + box.height / 2)).toBe(undo);
});

test("a button with a large hit area takes a press 44px wide at every density", async () => {
  await page.viewport(1280, 800);
  const screen = await render(
    <DensityProvider density="compact">
      <div style={{ padding: 48 }}>
        <Button size="icon" hitArea="large" aria-label="Next slide" />
      </div>
    </DensityProvider>,
  );
  const next = screen.getByRole("button", { name: "Next slide" }).element();
  const box = next.getBoundingClientRect();
  expect(box.width).toBe(20);
  expect(document.elementFromPoint(box.right + 10, box.top + box.height / 2)).toBe(next);
});

test("touch density gives select, menu and navigation triggers a 44px tap area", async () => {
  await page.viewport(390, 844);
  const screen = await render(
    <DensityProvider density="touch">
      <div style={{ display: "grid", gap: 24, padding: 24, justifyItems: "start" }}>
        <OptionSelect
          aria-label="Records"
          value="all"
          onValueChange={() => {}}
          options={[{ value: "all", label: "All" }]}
        />
        <Menubar>
          <MenubarMenu>
            <MenubarTrigger>File</MenubarTrigger>
          </MenubarMenu>
        </Menubar>
        <NavigationMenu>
          <NavigationMenuList>
            <NavigationMenuItem>
              <NavigationMenuTrigger>Products</NavigationMenuTrigger>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>
        <SidebarProvider>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton>Inbox</SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton size="sm">Archive</SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarProvider>
      </div>
    </DensityProvider>,
  );
  const controls = [
    screen.getByRole("combobox", { name: "Records" }),
    screen.getByRole("menuitem", { name: "File" }),
    screen.getByRole("button", { name: "Products" }),
    screen.getByRole("button", { name: "Inbox" }),
    screen.getByRole("button", { name: "Archive" }),
  ];
  for (const control of controls) {
    expect(tapHeightOf(control.element()), control.element().textContent ?? "").toBeGreaterThanOrEqual(43);
  }
});

test("touch density spends no more width on table cells than the desktop density", async () => {
  await page.viewport(390, 844);
  const tableIn = (density: "touch" | "desktop") => (
    <DensityProvider density={density}>
      <Table>
        <TableBody>
          <TableRow>
            <TableCell>{density}</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </DensityProvider>
  );
  const screen = await render(
    <>
      {tableIn("touch")}
      {tableIn("desktop")}
    </>,
  );
  const paddingOf = (name: string): string =>
    getComputedStyle(screen.getByRole("cell", { name }).element()).paddingInlineStart;
  expect(Number.parseFloat(paddingOf("touch"))).toBeLessThanOrEqual(Number.parseFloat(paddingOf("desktop")));
});

test("touch density spends no more room between things than the desktop density", async () => {
  await render(
    <>
      <DensityProvider density="touch" data-testid="touch" />
      <DensityProvider density="desktop" data-testid="desktop" />
    </>,
  );
  const sizeOf = (density: "touch" | "desktop", token: string): number =>
    Number.parseFloat(getComputedStyle(page.getByTestId(density).element()).getPropertyValue(token));
  const spaces = ["--ag-panel-padding", "--ag-panel-padding-sm", "--ag-field-gap", "--ag-section-gap", "--ag-turn-gap"];
  for (const token of spaces) {
    expect(sizeOf("touch", token), token).toBeGreaterThan(0);
    expect(sizeOf("touch", token), token).toBeLessThanOrEqual(sizeOf("desktop", token));
  }
  // Two standard controls this far apart keep 44px tap areas that do not meet.
  expect(sizeOf("touch", "--ag-control-h") + sizeOf("touch", "--ag-control-gap")).toBeGreaterThanOrEqual(
    sizeOf("touch", "--ag-target-min"),
  );
});

test("touch tabs of unequal labels keep every label whole", async () => {
  await page.viewport(390, 844);
  const screen = await render(
    <DensityProvider density="touch">
      <Tabs defaultValue="versions">
        <TabsList>
          <TabsTrigger value="versions">Versions</TabsTrigger>
          <TabsTrigger value="edit">Edit</TabsTrigger>
          <TabsTrigger value="run">Run</TabsTrigger>
          <TabsTrigger value="usage">Usage and quota</TabsTrigger>
        </TabsList>
      </Tabs>
    </DensityProvider>,
  );
  for (const name of ["Versions", "Edit", "Run", "Usage and quota"]) {
    const tab = screen.getByRole("tab", { name }).element();
    expect(tab.scrollWidth).toBeLessThanOrEqual(tab.clientWidth);
    expect(tab.getBoundingClientRect().width).toBeGreaterThanOrEqual(44);
  }
});

test("densities other than touch keep their smaller sizes below the standard control", async () => {
  await page.viewport(1280, 800);
  const screen = await render(
    <DensityProvider density="comfortable">
      <Button size="sm">Small</Button>
      <Tabs defaultValue="one">
        <TabsList>
          <TabsTrigger value="one">One</TabsTrigger>
          <TabsTrigger value="usage">Usage and quota</TabsTrigger>
        </TabsList>
      </Tabs>
    </DensityProvider>,
  );
  const usage = screen.getByRole("tab", { name: "Usage and quota" }).element();
  expect(usage.scrollWidth).toBeLessThanOrEqual(usage.clientWidth);
  expect(screen.getByRole("button", { name: "Small", exact: true }).element().getBoundingClientRect().height).toBe(26);
  expect(screen.getByRole("tab", { name: "One" }).element().getBoundingClientRect().height).toBe(26);
});

test("mobile opt-in updates density on resize without remounting inputs", async () => {
  await page.viewport(1280, 800);
  const screen = await render(
    <DensityProvider touchOnMobile>
      <Input aria-label="Search" defaultValue="Original" />
    </DensityProvider>,
  );
  const input = screen.getByRole("textbox", { name: "Search" });
  expect(input.element().getBoundingClientRect().height).toBe(28);
  await input.fill("Edited");
  await page.viewport(390, 844);
  await expect.poll(() => input.element().getBoundingClientRect().height).toBe(38);
  await expect.element(input).toHaveValue("Edited");
  await page.viewport(1280, 800);
  await expect.poll(() => input.element().getBoundingClientRect().height).toBe(28);
});

test("desktop density pairs larger type with shorter controls and retains responsive touch sizing", async () => {
  await page.viewport(1280, 800);
  const screen = await render(
    <DensityProvider density="desktop" touchOnMobile>
      <p>Page content</p>
      <Button>Save</Button>
      <Input aria-label="Search" />
      <DropdownMenu>
        <DropdownMenuTrigger render={<Button />}>Actions</DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuItem>Edit item</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </DensityProvider>,
  );
  const save = screen.getByRole("button", { name: "Save" });
  const input = screen.getByRole("textbox", { name: "Search" });
  const content = screen.getByText("Page content");
  expect(save.element().getBoundingClientRect().height).toBe(34);
  expect(input.element().getBoundingClientRect().height).toBe(34);
  expect(getComputedStyle(save.element()).fontSize).toBe("15px");
  expect(getComputedStyle(input.element()).fontSize).toBe("17px");
  expect(getComputedStyle(content.element()).fontSize).toBe("17px");

  await screen.getByRole("button", { name: "Actions" }).click();
  const item = page.getByRole("menuitem", { name: "Edit item" });
  await expect.element(item).toBeVisible();
  expect(getComputedStyle(item.element()).fontSize).toBe("15px");
  await item.click();

  await page.viewport(390, 844);
  await expect.poll(() => Number.parseFloat(getComputedStyle(save.element(), "::before").height)).toBe(44);
  expect(save.element().getBoundingClientRect().height).toBe(38);
  expect(input.element().getBoundingClientRect().height).toBe(38);
  expect(getComputedStyle(content.element()).fontSize).toBe("16px");
});
