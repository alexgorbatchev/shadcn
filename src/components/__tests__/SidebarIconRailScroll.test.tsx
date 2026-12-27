import { expect, test } from "@alexgorbatchev/bun-browser-test/runtime";
import { render } from "@alexgorbatchev/bun-browser-test/react";
import { commands, page } from "@alexgorbatchev/bun-browser-test/browser";
import { FileIcon, LogOutIcon, SettingsIcon } from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
} from "../Sidebar";
import { ThemeProvider } from "../ThemeProvider";
import { collectLayoutViolations } from "../../utils/collectLayoutViolations";
import "../../../.storybook/preview.css";

const groups = ["Overview", "Documents", "Administration"];
const itemsPerGroup = 8;

test("a collapsed icon rail taller than the window scrolls to its last item with the wheel", async () => {
  await page.viewport(1200, 720);
  const screen = await render(
    <ThemeProvider forcedTheme="light">
      <SidebarProvider defaultOpen={false}>
        <Sidebar aria-label="App navigation" collapsible="icon">
          <SidebarContent>
            {groups.map((group) => (
              <SidebarGroup key={group}>
                <SidebarGroupLabel>{group}</SidebarGroupLabel>
                <SidebarGroupContent>
                  <SidebarMenu>
                    {Array.from({ length: itemsPerGroup }, (_, index) => (
                      <SidebarMenuItem key={index}>
                        <SidebarMenuButton tooltip={`${group} ${index + 1}`}>
                          <FileIcon aria-hidden />
                          <span>{`${group} ${index + 1}`}</span>
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                    ))}
                  </SidebarMenu>
                </SidebarGroupContent>
              </SidebarGroup>
            ))}
          </SidebarContent>
          <SidebarFooter>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton tooltip="Settings">
                  <SettingsIcon aria-hidden />
                  <span>Settings</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton tooltip="Sign out">
                  <LogOutIcon aria-hidden />
                  <span>Sign out</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarFooter>
        </Sidebar>
        <SidebarInset className="p-3">
          <p>Page content</p>
        </SidebarInset>
      </SidebarProvider>
    </ThemeProvider>,
  );
  const content = screen.container.ownerDocument.querySelector<HTMLElement>('[data-slot="sidebar-content"]')!;
  const lastName = `${groups.at(-1)} ${itemsPerGroup}`;
  const last = screen.getByRole("button", { name: lastName }).element();

  await expect.poll(() => content.scrollHeight).toBeGreaterThan(content.clientHeight);
  expect(last.getBoundingClientRect().bottom).toBeGreaterThan(content.getBoundingClientRect().bottom);

  await commands.nativeWheel('[data-slot="sidebar-content"]', 2000);
  await expect.poll(() => content.scrollTop).toBeGreaterThan(0);
  await expect
    .poll(() => last.getBoundingClientRect().bottom)
    .toBeLessThanOrEqual(content.getBoundingClientRect().bottom + 1);
  expect(last.getBoundingClientRect().top).toBeGreaterThanOrEqual(content.getBoundingClientRect().top - 1);
  expect(collectLayoutViolations(screen.container.ownerDocument).map(({ message }) => message)).toEqual([]);

  await screen.getByRole("button", { name: lastName }).hover();
  await expect.poll(() => document.querySelector('[data-slot="tooltip-content"]')?.textContent).toBe(lastName);
});
