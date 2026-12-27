import { expect, test } from "@alexgorbatchev/bun-browser-test/runtime";
import { render } from "@alexgorbatchev/bun-browser-test/react";
import { page } from "@alexgorbatchev/bun-browser-test/browser";
import { Sidebar, SidebarContent, SidebarInset, SidebarProvider, SidebarTrigger } from "../Sidebar";
import { ThemeProvider } from "../ThemeProvider";
import "../../../.storybook/preview.css";

const transparent = "rgba(0, 0, 0, 0)";

test("an open sidebar's trigger has no fill at rest and fills under the pointer", async () => {
  await page.viewport(1280, 800);
  const screen = await render(
    <ThemeProvider forcedTheme="light">
      <SidebarProvider>
        <Sidebar aria-label="Project navigation">
          <SidebarContent className="p-3">Navigation</SidebarContent>
        </Sidebar>
        <SidebarInset className="gap-2 p-3">
          <SidebarTrigger />
          <p>Page content</p>
        </SidebarInset>
      </SidebarProvider>
    </ThemeProvider>,
  );
  const trigger = screen.getByRole("button", { name: "Toggle Sidebar" });

  await expect.element(trigger).toHaveAttribute("aria-expanded", "true");
  const style = getComputedStyle(trigger.element());
  expect(style.borderStyle).toBe("solid");
  expect(style.borderWidth).toBe("1px");
  expect(style.borderColor).not.toBe(transparent);
  await expect.poll(() => getComputedStyle(trigger.element()).backgroundColor).toBe(transparent);

  await trigger.hover();
  await expect.poll(() => getComputedStyle(trigger.element()).backgroundColor).not.toBe(transparent);

  await screen.getByText("Page content").hover();
  await expect.poll(() => getComputedStyle(trigger.element()).backgroundColor).toBe(transparent);
});
