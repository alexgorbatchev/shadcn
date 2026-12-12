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
