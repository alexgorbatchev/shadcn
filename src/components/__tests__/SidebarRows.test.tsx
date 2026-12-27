import { hydrateRoot } from "react-dom/client";
import { renderToString } from "react-dom/server.browser";
import { expect, onTestFinished, test } from "@alexgorbatchev/bun-browser-test/runtime";
import { render } from "@alexgorbatchev/bun-browser-test/react";
import { page } from "@alexgorbatchev/bun-browser-test/browser";
import type { Density } from "../../density/types";
import { DensityProvider } from "../DensityProvider";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSkeleton,
  SidebarProvider,
} from "../Sidebar";
import "../../../.storybook/preview.css";

test("server-rendered skeleton rows hydrate with the same widths", async () => {
  const rows = (
    <SidebarProvider>
      <SidebarMenuSkeleton />
      <SidebarMenuSkeleton />
      <SidebarMenuSkeleton />
    </SidebarProvider>
  );
  const host = document.body.appendChild(document.createElement("div"));
  host.innerHTML = renderToString(rows);
  const errors: unknown[] = [];
  const root = hydrateRoot(host, rows, { onRecoverableError: (error) => errors.push(error) });
  onTestFinished(() => {
    root.unmount();
    host.remove();
  });
  const consoleErrors: unknown[] = [];
  const { error } = console;
  console.error = (...values: unknown[]) => consoleErrors.push(values);
  await new Promise((resolve) => setTimeout(resolve, 100));
  console.error = error;
  expect({ errors, consoleErrors }).toEqual({ errors: [], consoleErrors: [] });
});

test.each(["compact", "comfortable", "desktop", "touch"] satisfies Density[])(
  "a %s sidebar keeps its width beside wide content, and its group label lines up with the rows",
  async (density) => {
    await page.viewport(1024, 600);
    const screen = await render(
      <DensityProvider density={density}>
        <SidebarProvider>
          <Sidebar collapsible="none" aria-label="Projects">
            <SidebarContent>
              <SidebarGroup>
                <SidebarGroupLabel>Workspace</SidebarGroupLabel>
                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton>Overview</SidebarMenuButton>
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarGroup>
            </SidebarContent>
          </Sidebar>
          <SidebarInset>
            <div style={{ width: 2000 }}>Wide</div>
          </SidebarInset>
        </SidebarProvider>
      </DensityProvider>,
    );
    const sidebar = screen.getByRole("complementary", { name: "Projects" }).element();
    expect(sidebar.getBoundingClientRect().width).toBe(256);
    const getTextStart = (text: string): number => {
      const range = document.createRange();
      range.selectNodeContents(screen.getByText(text).element());
      return range.getBoundingClientRect().left;
    };
    expect(getTextStart("Workspace")).toBeCloseTo(getTextStart("Overview"), 0);
  },
);
