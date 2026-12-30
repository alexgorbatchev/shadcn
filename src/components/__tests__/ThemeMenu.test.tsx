import { expect, onTestFinished, test, vi } from "@alexgorbatchev/bun-browser-test/runtime";
import { page, userEvent } from "@alexgorbatchev/bun-browser-test/browser";
import { render } from "@alexgorbatchev/bun-browser-test/react";
import { AnalyticsProvider } from "../analytics/index.js";
import { ThemeMenu } from "../ThemeMenu";
import { ThemeProvider } from "../ThemeProvider";
import "../../../.storybook/preview.css";

const storageKey = "theme-menu-test";
const presetKey = `${storageKey}-preset`;

function clearStorage(): void {
  localStorage.removeItem(storageKey);
  localStorage.removeItem(presetKey);
}

function App({ presets = true }: { presets?: boolean }): React.ReactElement {
  return (
    <ThemeProvider storageKey={storageKey} defaultTheme="light">
      <ThemeMenu presets={presets} />
    </ThemeProvider>
  );
}

test("the menu saves a chosen mode and design, and a new provider restores both", async () => {
  clearStorage();
  onTestFinished(clearStorage);
  await page.viewport(1280, 800);
  const first = await render(<App />);
  await userEvent.click(first.getByRole("button", { name: "Color theme" }));
  await userEvent.click(page.getByRole("menuitemradio", { name: "Dark" }));
  await userEvent.click(page.getByRole("menuitemradio", { name: "Tokyo Night" }));
  expect(JSON.parse(localStorage.getItem(storageKey) ?? "null")).toBe("dark");
  expect(JSON.parse(localStorage.getItem(presetKey) ?? "null")).toBe("tokyo-night");
  expect(document.documentElement.dataset.theme).toBe("dark");
  expect(document.documentElement.dataset.themePreset).toBe("tokyo-night");
  await first.unmount();

  const second = await render(<App />);
  expect(document.documentElement.dataset.theme).toBe("dark");
  expect(document.documentElement.dataset.themePreset).toBe("tokyo-night");
  await userEvent.click(second.getByRole("button", { name: "Color theme" }));
  await expect.element(page.getByRole("menuitemradio", { name: "Dark" })).toBeChecked();
  await expect.element(page.getByRole("menuitemradio", { name: "Tokyo Night" })).toBeChecked();
});

test("a menu without presets offers the three modes only, and the keyboard reaches them", async () => {
  clearStorage();
  onTestFinished(clearStorage);
  await page.viewport(1280, 800);
  const screen = await render(<App presets={false} />);
  screen.getByRole("button", { name: "Color theme" }).element().focus();
  await userEvent.keyboard("{Enter}");
  await expect.element(page.getByRole("menu")).toBeVisible();
  expect(page.getByRole("menuitemradio").elements()).toHaveLength(3);
  await userEvent.keyboard("{ArrowDown}{ArrowDown}{Enter}");
  expect(JSON.parse(localStorage.getItem(storageKey) ?? "null")).toBe("system");
  expect(localStorage.getItem(presetKey)).toBeNull();
});

test("the menu with every preset lies wholly inside a phone viewport without scrolling", async () => {
  clearStorage();
  onTestFinished(clearStorage);
  await page.viewport(390, 844);
  const screen = await render(<App />);
  await userEvent.click(screen.getByRole("button", { name: "Color theme" }));
  const menu = page.getByRole("menu");
  await expect.element(menu).toBeVisible();
  const element = menu.element();
  const rect = element.getBoundingClientRect();
  expect(rect.top).toBeGreaterThanOrEqual(0);
  expect(rect.bottom).toBeLessThanOrEqual(844);
  expect(rect.right).toBeLessThanOrEqual(390);
  expect(element.scrollHeight).toBeLessThanOrEqual(element.clientHeight);
});

test("a named menu reports opening, the mode choice and the design choice under their own names", async () => {
  clearStorage();
  onTestFinished(clearStorage);
  await page.viewport(1280, 800);
  const track = vi.fn();
  const screen = await render(
    <AnalyticsProvider transport={{ track }}>
      <ThemeProvider storageKey={storageKey} defaultTheme="light">
        <ThemeMenu presets analytics={{ id: "theme" }} />
      </ThemeProvider>
    </AnalyticsProvider>,
  );
  await userEvent.click(screen.getByRole("button", { name: "Color theme" }));
  await userEvent.click(page.getByRole("menuitemradio", { name: "Dark" }));
  await userEvent.click(page.getByRole("menuitemradio", { name: "Nord" }));
  await expect
    .poll(() => track.mock.calls.map(([event]) => `${event.name} ${event.id}`))
    .toEqual(["ui.open-request theme.open", "ui.change-request theme.mode", "ui.change-request theme.preset"]);
});
