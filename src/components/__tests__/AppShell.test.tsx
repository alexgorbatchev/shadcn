import { afterEach, expect, test } from "@alexgorbatchev/bun-browser-test/runtime";
import { render } from "@alexgorbatchev/bun-browser-test/react";
import { page, userEvent } from "@alexgorbatchev/bun-browser-test/browser";
import { useEffect, useState, type ReactElement, type ReactNode } from "react";
import { AppShell, AppShellDock, AppShellHeader, AppShellStickyColumn } from "../AppShell";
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

test("a control the keyboard focuses behind the dock scrolls clear of it", async () => {
  await page.viewport(390, 844);
  await renderShell(
    <Stack grow>
      {Array.from({ length: 80 }, (_, index) => (
        <button key={index} type="button">
          Row {index + 1}
        </button>
      ))}
      <AppShellDock aria-label="Player">
        <button type="button">Play</button>
      </AppShellDock>
    </Stack>,
  );
  const viewport = scrollViewport();
  const dock = page.getByRole("region", { name: "Player" });
  await expect.element(dock).toBeVisible();
  // The first row wholly behind the dock at rest, which the viewport alone counts as in view.
  const covered = Array.from(viewport.querySelectorAll("button")).findIndex((row) => {
    const box = row.getBoundingClientRect();
    return box.top > dock.element().getBoundingClientRect().top;
  });
  const row = page.getByRole("button", { name: `Row ${covered + 1}`, exact: true });
  page
    .getByRole("button", { name: `Row ${covered}`, exact: true })
    .element()
    .focus({ preventScroll: true });
  await userEvent.keyboard("{Tab}");
  await expect.element(row).toHaveFocus();
  expect(row.element().getBoundingClientRect().bottom).toBeLessThanOrEqual(
    dock.element().getBoundingClientRect().top + 1,
  );
  // The dock's own controls never move the page.
  const { scrollTop } = viewport;
  page.getByRole("button", { name: "Play" }).element().focus({ preventScroll: true });
  expect(viewport.scrollTop).toBe(scrollTop);
});

function StickyPage({ hasDock }: { hasDock: boolean }): ReactElement {
  return (
    <Stack grow>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", alignItems: "start" }}>
        <AppShellStickyColumn data-testid="AppShell--column">
          {Array.from({ length: 80 }, (_, index) => (
            <p key={index}>Item {index + 1}</p>
          ))}
        </AppShellStickyColumn>
        <div style={{ height: 4000 }}>Detail</div>
      </div>
      {hasDock && <AppShellDock aria-label="Player">Playing</AppShellDock>}
    </Stack>
  );
}

test("a sticky column fits the content area, and a dock that comes and goes", async () => {
  await page.viewport(1280, 844);
  const shell = (hasDock: boolean): ReactElement => (
    <ThemeProvider forcedTheme="light">
      <AppShell brand="Acme" navigation={[]}>
        <StickyPage hasDock={hasDock} />
      </AppShell>
    </ThemeProvider>
  );
  const screen = await render(shell(false));
  const column = page.getByTestId("AppShell--column");
  const height = (): number => column.element().getBoundingClientRect().height;
  await expect.poll(height).toBe(scrollViewport().clientHeight);
  await screen.rerender(shell(true));
  const dock = page.getByRole("region", { name: "Player" }).element();
  await expect.poll(height).toBe(scrollViewport().clientHeight - dock.getBoundingClientRect().height);
  await page.viewport(1280, 600);
  await expect.poll(height).toBe(scrollViewport().clientHeight - dock.getBoundingClientRect().height);
  await screen.rerender(shell(false));
  await expect.poll(height).toBe(scrollViewport().clientHeight);
  expect(scrollViewport().style.scrollPaddingBottom).toBe("");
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

test("the phone navigation sheet closes once a destination is chosen, but not for a new tab", async () => {
  await page.viewport(390, 700);
  await render(
    <ThemeProvider forcedTheme="light">
      <DensityProvider density="comfortable">
        <AppShell brand="Acme" navigation={navigation}>
          Content
        </AppShell>
      </DensityProvider>
    </ThemeProvider>,
  );
  await userEvent.click(page.getByRole("button", { name: "Toggle Sidebar" }));
  const sheet = page.getByRole("dialog", { name: "Sidebar" });
  const settings = sheet.getByRole("link", { name: "Settings" });
  await expect.element(settings).toBeVisible();
  // The browser would open a tab, which this test does not need.
  const keepPage = (event: Event): void => event.preventDefault();
  document.addEventListener("click", keepPage);
  settings
    .element()
    .dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true, ctrlKey: true, metaKey: true }));
  document.removeEventListener("click", keepPage);
  await new Promise(requestAnimationFrame);
  await expect.element(sheet).toBeVisible();
  await userEvent.click(settings);
  await expect.element(sheet).not.toBeInTheDocument();
  expect(window.location.hash).toBe("#settings");
  window.history.replaceState(null, "", window.location.pathname);
});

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

function RoutedContent({ asyncDelayMs = 0 }: { asyncDelayMs?: number }) {
  const [path, setPath] = useState(() => window.location.pathname);
  const [loaded, setLoaded] = useState(true);

  useEffect(() => {
    const onPop = () => {
      setPath(window.location.pathname);
      if (asyncDelayMs > 0) {
        setLoaded(false);
        setTimeout(() => setLoaded(true), asyncDelayMs);
      }
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, [asyncDelayMs]);

  const navigate = (next: string) => {
    window.history.pushState(null, "", next);
    setPath(next);
    setLoaded(true);
  };

  return (
    <div>
      <div style={{ position: "sticky", top: 0, zIndex: 1, background: "var(--background)" }}>
        <button type="button" onClick={() => navigate("/detail")}>
          Open detail
        </button>
        <button
          type="button"
          onClick={() => {
            window.history.replaceState(null, "", `${path}?filter=1`);
          }}
        >
          Replace filter
        </button>
      </div>
      {loaded ? (
        Array.from({ length: 120 }, (_, index) => (
          <p key={`${path}-${index}`} style={{ height: 32, margin: 0 }}>
            {path} row {index + 1}
          </p>
        ))
      ) : (
        <p>Loading…</p>
      )}
    </div>
  );
}

test("resets scroll on forward navigation and restores scroll on browser back and forward", async () => {
  await page.viewport(1280, 720);
  const initialUrl = `${window.location.pathname}${window.location.search}`;
  window.history.replaceState(null, "", "/list");

  try {
    await renderShell(<RoutedContent asyncDelayMs={80} />);
    await expect.element(page.getByText("/list row 120")).toBeInTheDocument();
    const viewport = scrollViewport();

    // Scroll down on /list
    viewport.scrollTop = 900;
    viewport.dispatchEvent(new Event("scroll"));
    await expect.poll(() => viewport.scrollTop).toBeGreaterThanOrEqual(898);

    // Replace state preserves scroll position
    await userEvent.click(page.getByRole("button", { name: "Replace filter" }));
    expect(viewport.scrollTop).toBeGreaterThanOrEqual(898);

    // Update scroll after replace so the new key has a saved position
    viewport.scrollTop = 760;
    viewport.dispatchEvent(new Event("scroll"));
    await expect.poll(() => viewport.scrollTop).toBeGreaterThanOrEqual(758);

    // Forward push resets scroll to top
    await userEvent.click(page.getByRole("button", { name: "Open detail" }));
    await expect.element(page.getByText("/detail row 120", { exact: true })).toBeInTheDocument();
    expect(viewport.scrollTop).toBe(0);

    // Scroll down on /detail
    viewport.scrollTop = 420;
    viewport.dispatchEvent(new Event("scroll"));
    await expect.poll(() => viewport.scrollTop).toBeGreaterThanOrEqual(418);

    // Browser Back restores /list?filter=1 scroll position even after async content load
    window.history.back();
    await expect.poll(() => Math.abs(viewport.scrollTop - 760)).toBeLessThanOrEqual(4);

    // Browser Forward restores /detail scroll position
    window.history.forward();
    await expect.poll(() => Math.abs(viewport.scrollTop - 420)).toBeLessThanOrEqual(4);
  } finally {
    window.history.replaceState(null, "", initialUrl);
  }
});

test("restoreScroll={false} leaves scroll position untouched across navigations", async () => {
  await page.viewport(1280, 720);
  const initialUrl = `${window.location.pathname}${window.location.search}`;
  window.history.replaceState(null, "", "/no-restore");

  try {
    await render(
      <ThemeProvider forcedTheme="light">
        <DensityProvider density="comfortable">
          <AppShell
            brand="Acme"
            navigation={[{ id: "home", label: "Home", href: "#home", active: true }]}
            restoreScroll={false}
          >
            <RoutedContent />
          </AppShell>
        </DensityProvider>
      </ThemeProvider>,
    );
    await expect.element(page.getByText("/no-restore row 120")).toBeInTheDocument();
    const viewport = scrollViewport();

    viewport.scrollTop = 500;
    viewport.dispatchEvent(new Event("scroll"));
    await userEvent.click(page.getByRole("button", { name: "Open detail" }));
    expect(viewport.scrollTop).toBeGreaterThanOrEqual(498);
  } finally {
    window.history.replaceState(null, "", initialUrl);
  }
});

// Desktop Chromium has no on-screen keyboard. This stands in for the visual viewport that Android and iOS shrink and pan
// while the keyboard lies over the page, which keeps its own size.
class KeyboardViewport extends EventTarget {
  height = window.innerHeight;
  offsetTop = 0;
  scale = 1;

  change(next: Partial<Pick<KeyboardViewport, "height" | "offsetTop" | "scale">>, type: "resize" | "scroll"): void {
    Object.assign(this, next);
    this.dispatchEvent(new Event(type));
  }
}

function installKeyboardViewport(): KeyboardViewport {
  const viewport = new KeyboardViewport();
  Object.defineProperty(window, "visualViewport", { configurable: true, value: viewport });
  return viewport;
}

afterEach(() => {
  // Uncovers the browser's own getter.
  Reflect.deleteProperty(window, "visualViewport");
});

function renderChatShell(height?: string | number, before?: ReactNode) {
  return render(
    <ThemeProvider forcedTheme="light">
      {before}
      <AppShell brand="Acme" header="Workspace" content="fill" height={height} navigation={[]}>
        <Stack grow>
          <p>Latest message</p>
        </Stack>
        <textarea aria-label="Message" />
      </AppShell>
    </ThemeProvider>,
  );
}

function shellBox(): DOMRect {
  const shell = page.getByRole("main", { name: "Application" }).element().closest("[data-slot=sidebar-wrapper]");
  if (shell === null) throw new Error("The shell has no wrapper");
  return shell.getBoundingClientRect();
}

test.each([undefined, "100dvh", "100vh"])(
  "a shell as tall as the window (%s) fits the space above the on-screen keyboard",
  async (height) => {
    await page.viewport(412, 761);
    const keyboard = installKeyboardViewport();
    const screen = await renderChatShell(height);
    const message = screen.getByRole("textbox", { name: "Message" });
    await expect.element(message).toBeVisible();
    expect(shellBox().height).toBe(761);

    // The browser shrinks the visible area, then pans down to the focused field.
    keyboard.change({ height: 449 }, "resize");
    keyboard.change({ offsetTop: 312 }, "scroll");
    expect(shellBox().top).toBe(312);
    expect(shellBox().bottom).toBe(761);
    expect(screen.getByText("Workspace").element().getBoundingClientRect().top).toBeGreaterThanOrEqual(312);
    expect(message.element().getBoundingClientRect().bottom).toBeLessThanOrEqual(761);

    keyboard.change({ offsetTop: 0 }, "scroll");
    expect(shellBox().top).toBe(0);
    expect(shellBox().bottom).toBe(449);
    expect(message.element().getBoundingClientRect().bottom).toBeLessThanOrEqual(449);

    keyboard.change({ height: 761 }, "resize");
    expect(shellBox().top).toBe(0);
    expect(shellBox().height).toBe(761);
  },
);

test("a shell renders where there is no visual viewport, such as a DOM emulation", async () => {
  await page.viewport(412, 761);
  Object.defineProperty(window, "visualViewport", { configurable: true, value: undefined });
  const screen = await renderChatShell();
  await expect.element(screen.getByRole("textbox", { name: "Message" })).toBeVisible();
  expect(shellBox().height).toBe(761);
});

test("a shell below a banner stays there until the keyboard pans past it", async () => {
  await page.viewport(412, 761);
  const keyboard = installKeyboardViewport();
  await renderChatShell(undefined, <div style={{ height: 40 }}>Banner</div>);
  keyboard.change({ height: 449 }, "resize");
  expect(shellBox().top).toBe(40);
  keyboard.change({ offsetTop: 312 }, "scroll");
  expect(shellBox().top).toBe(312);
});

test("pinch zoom, browser toolbars and a shell of its own height leave the shell alone", async () => {
  await page.viewport(412, 761);
  const keyboard = installKeyboardViewport();
  const screen = await renderChatShell();
  keyboard.change({ height: 761 / 2, scale: 2, offsetTop: 200 }, "resize");
  expect(shellBox().top).toBe(0);
  expect(shellBox().height).toBe(761);
  keyboard.change({ height: 721, scale: 1, offsetTop: 0 }, "resize");
  expect(shellBox().height).toBe(761);
  // Zoomed in with the keyboard open, the shell fits above it, and the reader's own panning does not drag it along.
  keyboard.change({ height: 449 / 2, scale: 2, offsetTop: 100 }, "resize");
  expect(shellBox().top).toBe(0);
  expect(shellBox().height).toBe(449);
  await screen.unmount();

  await renderChatShell(480);
  keyboard.change({ height: 449, scale: 1, offsetTop: 312 }, "resize");
  expect(shellBox().top).toBe(0);
  expect(shellBox().height).toBe(480);
});

function topBar(): HTMLElement {
  const bar = page.getByRole("main", { name: "Application" }).element().querySelector("header");
  if (!bar) throw new Error("The shell has no top bar");
  return bar;
}

function ShellWithPageHeader({ open, tabs }: { open: boolean; tabs?: readonly string[] }): ReactElement {
  return (
    <ThemeProvider forcedTheme="light">
      <DensityProvider density="touch">
        <AppShell
          brand="Acme"
          navigation={[{ id: "home", label: "Home", href: "#home", active: true }]}
          header={tabs ? undefined : <button type="button">Account</button>}
          tabs={tabs}
        >
          {open && (
            <AppShellHeader>
              <span>Lakeside evening</span>
              <button type="button">Plan</button>
            </AppShellHeader>
          )}
          <p>Page</p>
        </AppShell>
      </DensityProvider>
    </ThemeProvider>
  );
}

test("a page's header takes the top bar in place of the shell's own, and gives it back", async () => {
  await page.viewport(412, 761);
  const screen = await render(<ShellWithPageHeader open />);
  const bar = topBar();
  const plan = page.getByRole("button", { name: "Plan" });
  await expect.element(plan).toBeVisible();
  expect(bar.contains(plan.element())).toBe(true);
  expect(bar.contains(page.getByText("Lakeside evening").element())).toBe(true);
  await expect.element(page.getByRole("button", { name: "Account" })).not.toBeInTheDocument();
  // One row: the last action ends at the bar's own padding, and 44px tap areas fit in the bar's height.
  expect(bar.getBoundingClientRect().right - plan.element().getBoundingClientRect().right).toBe(12);
  expect(bar.getBoundingClientRect().height).toBeGreaterThanOrEqual(44);
  expect(bar.getBoundingClientRect().height).toBeLessThanOrEqual(52);

  await screen.rerender(<ShellWithPageHeader open={false} />);
  await expect.element(page.getByRole("button", { name: "Account" })).toBeVisible();
  await expect.element(page.getByRole("button", { name: "Plan" })).not.toBeInTheDocument();
});

test("a page's header shows the top bar on a phone whose tabs would leave it out", async () => {
  await page.viewport(412, 761);
  const screen = await render(<ShellWithPageHeader open={false} tabs={["home"]} />);
  await expect.element(page.getByText("Page", { exact: true })).toBeVisible();
  expect(getComputedStyle(topBar()).display).toBe("none");
  await screen.rerender(<ShellWithPageHeader open tabs={["home"]} />);
  await expect.element(page.getByRole("button", { name: "Plan" })).toBeVisible();
});

test("a page's header renders nothing outside a shell", async () => {
  await render(
    <AppShellHeader>
      <span>Lakeside evening</span>
    </AppShellHeader>,
  );
  await expect.element(page.getByText("Lakeside evening")).not.toBeInTheDocument();
});
