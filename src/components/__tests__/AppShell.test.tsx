import { expect, test } from "vitest";
import { render } from "vitest-browser-react";
import { page, userEvent } from "vitest/browser";
import type { ReactNode } from "react";
import { AppShell, AppShellDock } from "../AppShell";
import { ThemeProvider } from "../ThemeProvider";
import { DensityProvider } from "../DensityProvider";
import { Stack } from "../Stack";
import "../../../.storybook/preview.css";

function renderShell(children: ReactNode) {
  return render(
    <ThemeProvider forcedTheme="light">
      <DensityProvider density="comfortable">
        <AppShell brand="Acme" navigation={[{ id: "home", label: "Home", href: "#home", active: true }]}>
          {children}
        </AppShell>
      </DensityProvider>
    </ThemeProvider>,
  );
}

function scrollViewport(): HTMLElement {
  const viewport = page
    .getByRole("main", { name: "Application" })
    .element()
    .querySelector("[data-slot=scroll-area-viewport]");
  if (!(viewport instanceof HTMLElement)) throw new Error("The shell has no scroll viewport");
  return viewport;
}

function dockGap(): number {
  const dock = page.getByRole("region", { name: "Player" }).element().getBoundingClientRect();
  return scrollViewport().getBoundingClientRect().bottom - dock.bottom;
}

// A page nests the dock in its own layout, as a routed page does.
function pageWithDock(rows: number): ReactNode {
  return (
    <Stack grow gap="section">
      <Stack grow gap="section">
        {Array.from({ length: rows }, (_, index) => (
          <p key={index}>Row {index + 1}</p>
        ))}
        <AppShellDock aria-label="Player">Playing</AppShellDock>
      </Stack>
    </Stack>
  );
}

test("a dock rests on the bottom edge of the content area when the page is shorter than it", async () => {
  await page.viewport(1440, 900);
  await renderShell(pageWithDock(2));
  await expect.element(page.getByRole("region", { name: "Player" })).toBeVisible();
  expect(Math.abs(dockGap())).toBeLessThan(1);
});

test("a dock stays on the bottom edge while a long page scrolls under it, through to the end", async () => {
  await page.viewport(390, 844);
  await renderShell(pageWithDock(80));
  await expect.element(page.getByRole("region", { name: "Player" })).toBeVisible();
  const viewport = scrollViewport();
  expect(viewport.scrollHeight).toBeGreaterThan(viewport.clientHeight);
  expect(Math.abs(dockGap())).toBeLessThan(1);
  viewport.scrollTop = viewport.scrollHeight / 2;
  await expect.poll(() => Math.abs(dockGap())).toBeLessThan(1);
  viewport.scrollTop = viewport.scrollHeight;
  await expect.poll(() => viewport.scrollTop).toBeGreaterThan(viewport.scrollHeight / 2);
  expect(Math.abs(dockGap())).toBeLessThan(1);
});

test("absolutely positioned content at the end of a long page stays inside the scroll area", async () => {
  await page.viewport(390, 844);
  await renderShell(
    <>
      {Array.from({ length: 200 }, (_, index) => (
        <p key={index}>Row {index + 1}</p>
      ))}
      {/* Inside a block, as a visually hidden label is: its static position is the end of the page. */}
      <p>
        Last row<span style={{ position: "absolute", width: 1, height: 1, overflow: "hidden" }}>Bookmark</span>
      </p>
    </>,
  );
  await expect.element(page.getByText("Row 200")).toBeInTheDocument();
  expect(scrollViewport().scrollHeight).toBeGreaterThan(window.innerHeight * 4);
  // The scroll area's root holds the viewport; content that escapes the viewport overflows the root and stretches every
  // unclipped ancestor up to the document.
  const root = scrollViewport().closest<HTMLElement>("[data-slot=scroll-area]");
  expect(root?.scrollHeight).toBeLessThanOrEqual(root?.clientHeight ?? 0);
  expect(document.documentElement.scrollHeight).toBeLessThanOrEqual(window.innerHeight);
});

const navigation = [
  { id: "home", label: "Home", href: "#home", active: true },
  { id: "settings", label: "Settings", href: "#settings", description: "Languages", badge: 1 },
];

test("five phone tabs keep an eight-letter label whole on a 320px screen in touch density", async () => {
  await page.viewport(320, 640);
  const destinations = ["Today", "Calendar", "Search", "People", "Status", "Settings"].map((label, index) => ({
    id: label.toLowerCase(),
    label,
    href: `#${label.toLowerCase()}`,
    active: index === 0,
  }));
  await render(
    <ThemeProvider forcedTheme="light">
      <DensityProvider touchOnMobile>
        <AppShell
          brand="Acme"
          navigation={destinations}
          topBar={false}
          tabs={["today", "calendar", "search", "people"]}
        >
          Content
        </AppShell>
      </DensityProvider>
    </ThemeProvider>,
  );
  const label = page.getByRole("link", { name: "Calendar" }).element().querySelector("span");
  expect(label).not.toBeNull();
  expect(label?.scrollWidth).toBeLessThanOrEqual(label?.clientWidth ?? 0);
});

test("the More sheet closes when the viewport widens past the phone breakpoint", async () => {
  await page.viewport(390, 844);
  await render(
    <ThemeProvider forcedTheme="light">
      <DensityProvider density="comfortable">
        <AppShell brand="Acme" navigation={navigation} topBar={false} tabs={["home"]}>
          Content
        </AppShell>
      </DensityProvider>
    </ThemeProvider>,
  );
  const more = page.getByRole("button", { name: "More 1" });
  await userEvent.click(more);
  await expect.element(page.getByRole("dialog", { name: "More" })).toBeVisible();

  await page.viewport(1280, 844);
  await expect.element(page.getByRole("dialog", { name: "More" })).not.toBeInTheDocument();
  await expect.element(page.getByRole("complementary").getByRole("link", { name: "Settings" })).toBeVisible();

  // Narrowing again shows the tab bar with the sheet still closed.
  await page.viewport(390, 844);
  await expect.element(page.getByRole("button", { name: "More 1" })).toBeVisible();
  await expect.element(page.getByRole("dialog", { name: "More" })).not.toBeInTheDocument();
});
