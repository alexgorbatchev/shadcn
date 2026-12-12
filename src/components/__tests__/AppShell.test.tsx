import { expect, test } from "vitest";
import { render } from "vitest-browser-react";
import { page, userEvent } from "vitest/browser";
import { AppShell } from "../AppShell";
import { ThemeProvider } from "../ThemeProvider";
import { DensityProvider } from "../DensityProvider";
import "../../../.storybook/preview.css";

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
