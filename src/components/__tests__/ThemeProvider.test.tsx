import type { ReactElement } from "react";
import { expect, onTestFinished, test } from "@alexgorbatchev/bun-browser-test/runtime";
import { render } from "@alexgorbatchev/bun-browser-test/react";
import { page } from "@alexgorbatchev/bun-browser-test/browser";
import { ThemeProvider, type IThemeProviderProps } from "../ThemeProvider";
import { Button } from "../Button";
import { DensityProvider } from "../DensityProvider";
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "../Dialog";
import { THEME_PRESETS } from "../../theme/constants";
import { contrast, minimumBoundaryContrast, paint } from "../../../.storybook/controlBoundary";
import { useTheme } from "../../hooks/useTheme";
import type { Density } from "../../density/types";
import "../../../.storybook/preview.css";

type ThemeExampleProps = Omit<IThemeProviderProps, "children"> & { density?: Density };

function PresetStatus(): ReactElement {
  const { preset, resolvedTheme } = useTheme();
  return (
    <output>
      {preset} / {resolvedTheme}
    </output>
  );
}

function ThemeExample({ density = "comfortable", ...props }: ThemeExampleProps): ReactElement {
  return (
    <ThemeProvider {...props}>
      <DensityProvider density={density}>
        <PresetStatus />
        <Button>Sample action</Button>
        <code className="font-mono">Sample code</code>
        <Dialog>
          <DialogTrigger render={<Button />}>Open theme dialog</DialogTrigger>
          <DialogContent>
            <DialogTitle>Theme preview</DialogTitle>
            <Button>Portal action</Button>
          </DialogContent>
        </Dialog>
      </DensityProvider>
    </ThemeProvider>
  );
}

/** The background a button settles on, without waiting for its colour transition. */
function settledBackground(button: Element): string {
  for (const animation of button.getAnimations()) animation.finish();
  return getComputedStyle(button).backgroundColor;
}

test.each(["light", "dark"] as const)(
  "switches design in %s mode, including an open portal, and restores the default",
  async (theme) => {
    const screen = await render(<ThemeExample forcedTheme={theme} />);
    const button = screen.getByRole("button", { name: "Sample action", includeHidden: true });
    // The pointer can be over the sample after another test. Compare both buttons at rest.
    await screen.getByText("Sample code").hover();
    const originalBackground = settledBackground(button.element());
    const originalRadius = getComputedStyle(button.element()).borderRadius;
    const originalFont = getComputedStyle(button.element()).fontFamily;
    const originalCodeFont = getComputedStyle(screen.getByText("Sample code").element()).fontFamily;
    const originalHeight = button.element().getBoundingClientRect().height;
    await screen.getByRole("button", { name: "Open theme dialog" }).click();
    const portalButton = page.getByRole("button", { name: "Portal action" });
    await expect.element(portalButton).toBeVisible();
    await page.getByRole("heading", { name: "Theme preview" }).hover();

    await screen.rerender(<ThemeExample forcedTheme={theme} preset="shadcn" />);
    await expect.element(screen.getByRole("status", { includeHidden: true })).toHaveTextContent(`shadcn / ${theme}`);
    await expect.poll(() => settledBackground(button.element())).not.toBe(originalBackground);
    expect(Number.parseFloat(getComputedStyle(button.element()).borderRadius)).toBeGreaterThan(
      Number.parseFloat(originalRadius),
    );
    expect(getComputedStyle(button.element()).fontFamily).not.toBe(originalFont);
    expect(getComputedStyle(screen.getByText("Sample code").element()).fontFamily).toBe(originalCodeFont);
    expect(button.element().getBoundingClientRect().height).toBe(originalHeight);
    await expect
      .poll(() => settledBackground(portalButton.element()) === settledBackground(button.element()))
      .toBe(true);
    expect(getComputedStyle(portalButton.element()).fontFamily).toBe(getComputedStyle(button.element()).fontFamily);
    expect(getComputedStyle(portalButton.element()).borderRadius).toBe(getComputedStyle(button.element()).borderRadius);

    await screen.rerender(<ThemeExample forcedTheme={theme} />);
    await expect.element(screen.getByRole("status", { includeHidden: true })).toHaveTextContent(`default / ${theme}`);
    await expect.poll(() => settledBackground(button.element())).toBe(originalBackground);
    expect(getComputedStyle(button.element()).borderRadius).toBe(originalRadius);
    expect(getComputedStyle(button.element()).fontFamily).toBe(originalFont);
    await expect.poll(() => settledBackground(portalButton.element())).toBe(originalBackground);
  },
);

test("keeps the shadcn preset when controlled mode and density change", async () => {
  const setTheme = (): void => {};
  const screen = await render(<ThemeExample controlledTheme={{ theme: "light", setTheme }} />);
  await expect.element(screen.getByRole("status")).toHaveTextContent("default / light");
  await screen.rerender(<ThemeExample preset="shadcn" controlledTheme={{ theme: "light", setTheme }} />);
  const button = screen.getByRole("button", { name: "Sample action", includeHidden: true });
  const lightBackground = getComputedStyle(button.element()).backgroundColor;
  const comfortableHeight = button.element().getBoundingClientRect().height;
  await screen.rerender(
    <ThemeExample preset="shadcn" density="compact" controlledTheme={{ theme: "dark", setTheme }} />,
  );
  await expect.element(screen.getByRole("status", { includeHidden: true })).toHaveTextContent("shadcn / dark");
  await expect.poll(() => getComputedStyle(button.element()).backgroundColor).not.toBe(lightBackground);
  expect(button.element().getBoundingClientRect().height).toBeLessThan(comfortableHeight);
  await screen.rerender(<ThemeExample preset="shadcn" controlledTheme={{ theme: "system", setTheme }} />);
  expect(document.documentElement.dataset.theme === "dark").toBe(
    window.matchMedia("(prefers-color-scheme: dark)").matches,
  );
  expect(document.documentElement.dataset.themePreset).toBe("shadcn");
});

function PreferenceControls(): ReactElement {
  const { setPreset, setTheme } = useTheme();
  return (
    <>
      <PresetStatus />
      <Button onClick={() => setPreset("nord")}>Use Nord</Button>
      <Button onClick={() => setTheme("dark")}>Use dark mode</Button>
    </>
  );
}

test("restores preset and color mode independently after remounting", async () => {
  const storageKey = "theme-provider-preferences";
  const presetKey = `${storageKey}-preset`;
  onTestFinished(() => {
    localStorage.removeItem(storageKey);
    localStorage.removeItem(presetKey);
  });
  localStorage.setItem(presetKey, JSON.stringify("unknown-preset"));
  const provider = (
    <ThemeProvider storageKey={storageKey} defaultPreset="blueprint" defaultTheme="light">
      <PreferenceControls />
    </ThemeProvider>
  );
  const screen = await render(provider);
  await expect.element(screen.getByRole("status")).toHaveTextContent("blueprint / light");
  await screen.getByRole("button", { name: "Use Nord" }).click();
  await expect.element(screen.getByRole("status")).toHaveTextContent("nord / light");
  await screen.getByRole("button", { name: "Use dark mode" }).click();
  await expect.element(screen.getByRole("status")).toHaveTextContent("nord / dark");
  await screen.unmount();

  const restored = await render(provider);
  await expect.element(restored.getByRole("status")).toHaveTextContent("nord / dark");
  await restored.rerender(
    <ThemeProvider storageKey={storageKey} preset="shadcn" forcedTheme="light">
      <PreferenceControls />
    </ThemeProvider>,
  );
  await expect.element(restored.getByRole("status")).toHaveTextContent("shadcn / light");
  await restored.rerender(provider);
  await expect.element(restored.getByRole("status")).toHaveTextContent("nord / dark");
});

test("allows changing the design when browser storage is unavailable", async () => {
  const descriptor = Object.getOwnPropertyDescriptor(window, "localStorage");
  Object.defineProperty(window, "localStorage", {
    configurable: true,
    get() {
      throw new DOMException("Storage is disabled", "SecurityError");
    },
  });
  onTestFinished(() => {
    Reflect.deleteProperty(window, "localStorage");
    if (descriptor) Object.defineProperty(window, "localStorage", descriptor);
  });

  const screen = await render(
    <ThemeProvider defaultPreset="blueprint" controlledTheme={{ theme: "light", setTheme: () => {} }}>
      <PreferenceControls />
    </ThemeProvider>,
  );
  await expect.element(screen.getByRole("status")).toHaveTextContent("blueprint / light");
  await screen.getByRole("button", { name: "Use Nord" }).click();
  await expect.element(screen.getByRole("status")).toHaveTextContent("nord / light");
});

const colorPresets = THEME_PRESETS.map(({ value }) => value);

function Swatches(): ReactElement {
  return (
    <div data-testid="page" className="bg-background">
      {["bg-chart-1", "bg-chart-2", "bg-chart-3", "bg-chart-4", "bg-chart-5", "bg-track", "bg-input", "bg-ring"].map(
        (color) => (
          <i key={color} data-swatch={color} className={color} />
        ),
      )}
    </div>
  );
}

test.each(["light", "dark"] as const)("every preset paints a palette of its own in %s mode", async (theme) => {
  const screen = await render(<ThemeExample forcedTheme={theme} />);
  const button = screen.getByRole("button", { name: "Sample action" }).element();
  const { fontFamily, borderRadius } = getComputedStyle(button);
  const palettes = new Set<string>();
  for (const { value } of THEME_PRESETS) {
    await screen.rerender(<ThemeExample forcedTheme={theme} preset={value} />);
    await expect.element(screen.getByRole("status")).toHaveTextContent(`${value} / ${theme}`);
    const root = getComputedStyle(document.documentElement);
    palettes.add(`${root.getPropertyValue("--background")} ${root.getPropertyValue("--primary")}`);
    if (value === "shadcn") continue;
    expect(getComputedStyle(button).fontFamily, value).toBe(fontFamily);
    expect(getComputedStyle(button).borderRadius, value).toBe(borderRadius);
  }
  expect(palettes.size).toBe(THEME_PRESETS.length);
});

test.each(colorPresets.flatMap((preset) => (["light", "dark"] as const).map((theme) => [preset, theme] as const)))(
  "chart marks, tracks, field borders and the focus ring stand out at 3:1 in %s, %s",
  async (preset, theme) => {
    const screen = await render(
      <ThemeProvider forcedTheme={theme} preset={preset}>
        <Swatches />
      </ThemeProvider>,
    );
    const container = screen.getByTestId("page").element();
    const surface = paint(getComputedStyle(container).backgroundColor, [255, 255, 255]);
    const failures = [...container.querySelectorAll<HTMLElement>("[data-swatch]")]
      .map((swatch) => {
        const ratio = contrast(paint(getComputedStyle(swatch).backgroundColor, surface), surface);
        return [swatch.dataset["swatch"], ratio] as const;
      })
      .filter(([, ratio]) => ratio < minimumBoundaryContrast);
    expect(failures).toEqual([]);
  },
);

test.each(["shadcn", "signal"] as const)(
  "a link button is underlined at rest in %s, whose primary colour can match the text",
  async (preset) => {
    const screen = await render(
      <ThemeProvider forcedTheme="light" preset={preset}>
        <Button variant="link">Read more</Button>
        <Button variant="ghost" size="inline">
          Show all
        </Button>
      </ThemeProvider>,
    );
    for (const name of ["Read more", "Show all"])
      expect(getComputedStyle(screen.getByRole("button", { name }).element()).textDecorationLine, name).toBe(
        "underline",
      );
  },
);
