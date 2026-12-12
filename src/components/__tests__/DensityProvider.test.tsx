import { expect, test } from "vitest";
import { page } from "vitest/browser";
import { render } from "vitest-browser-react";
import { Button } from "../Button";
import { DensityProvider } from "../DensityProvider";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "../DropdownMenu";
import { Input } from "../Input";
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from "../InputGroup";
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
  expect(screen.getByRole("button", { name: "Save" }).element().getBoundingClientRect().height).toBe(44);
  expect(getComputedStyle(screen.getByRole("textbox", { name: "Search" }).element()).fontSize).toBe("16px");
  expect(screen.getByRole("button", { name: "Compact action" }).element().getBoundingClientRect().height).toBe(20);

  await screen.getByRole("button", { name: "Actions" }).click();
  const item = page.getByRole("menuitem", { name: "Edit item" });
  await expect.element(item).toBeVisible();
  expect(item.element().getBoundingClientRect().height).toBeGreaterThanOrEqual(44);
});

test("touch density keeps small controls and controls inside frames at the 44px touch minimum", async () => {
  await page.viewport(390, 844);
  const screen = await render(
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
    </DensityProvider>,
  );
  const heightOf = (name: string, role: "button" | "tab" = "button"): number =>
    screen.getByRole(role, { name, exact: true }).element().getBoundingClientRect().height;

  expect(heightOf("Small")).toBe(44);
  expect(heightOf("Extra small")).toBe(44);
  expect(screen.getByRole("button", { name: "Extra small icon" }).element().getBoundingClientRect().width).toBe(44);
  expect(heightOf("Small toggle")).toBe(44);
  expect(heightOf("One", "tab")).toBe(44);
  expect(heightOf("Search")).toBe(44);
  expect(screen.getByRole("textbox", { name: "Query" }).element().getBoundingClientRect().height).toBe(44);
  expect(heightOf("Nested compact")).toBe(18);

  const widthOf = (name: string, role: "button" | "tab" = "button"): number =>
    screen.getByRole(role, { name, exact: true }).element().getBoundingClientRect().width;
  expect(widthOf("I", "tab")).toBeGreaterThanOrEqual(44);
  expect(heightOf("Go")).toBe(44);
  expect(widthOf("Go")).toBeGreaterThanOrEqual(44);
  expect(widthOf("a")).toBeLessThan(44);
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
  await expect.poll(() => input.element().getBoundingClientRect().height).toBe(44);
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
  await expect.poll(() => save.element().getBoundingClientRect().height).toBe(44);
  expect(input.element().getBoundingClientRect().height).toBe(44);
  expect(getComputedStyle(content.element()).fontSize).toBe("16px");
});
