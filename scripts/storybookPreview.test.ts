import { afterAll, beforeAll, expect, test } from "bun:test";
import { strict as assert } from "node:assert";
import { basename } from "node:path";
import { chromium, type Browser, type Frame, type Page } from "playwright";
import type { Renderer } from "storybook/internal/types";
import type { PreviewWeb } from "storybook/preview-api";
import { contrast, minimumBoundaryContrast } from "../.storybook/controlBoundary.js";

const normalizePath = (value: string) => value.replaceAll("\\", "/");

let server: ReturnType<typeof Bun.serve> | undefined;
let browser: Browser | undefined;
let origin: string;

beforeAll(async () => {
  server = Bun.serve({
    hostname: "127.0.0.1",
    port: 0,
    development: false,
    routes: { "/*": { dir: "storybook-static" } },
  });
  origin = server.url.origin;
  browser = await chromium.launch({ headless: true });
});

afterAll(async () => {
  await browser?.close();
  await server?.stop(true);
});

async function checkStory(id: string, check: (page: Page) => Promise<void>): Promise<void> {
  assert(browser);
  const page = await browser.newPage({ reducedMotion: "reduce" });
  page.setDefaultTimeout(10_000);
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  // A rejected play function is logged to the console even when the render finishes.
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  try {
    await page.goto(`${origin}/iframe.html?id=${id}&viewMode=story`);
    await check(page);
    expect(errors).toEqual([]);
  } finally {
    await page.close();
  }
}

async function waitForStory(page: Page | Frame): Promise<void> {
  await page.waitForFunction(() => {
    const render = (window.__STORYBOOK_PREVIEW__ as PreviewWeb<Renderer> | undefined)?.currentRender;
    return render && "phase" in render && render.phase === "finished";
  });
}

/** Inspect the rendered colours, including antialiasing when a stroke straddles two pixels. */
async function pixelsIn(page: Page, clip: { x: number; y: number; width: number; height: number }) {
  const sample = await page.screenshot({ animations: "disabled", clip });
  return page.evaluate(
    async (png) => {
      const bitmap = await createImageBitmap(new Blob([new Uint8Array(png)], { type: "image/png" }));
      const ctx = document.createElement("canvas").getContext("2d")!;
      ctx.drawImage(bitmap, 0, 0);
      const pixels = ctx.getImageData(0, 0, bitmap.width, bitmap.height).data;
      bitmap.close();
      return Array.from(
        { length: pixels.length / 4 },
        (_, i) => [pixels[i * 4]!, pixels[i * 4 + 1]!, pixels[i * 4 + 2]!] as const,
      );
    },
    [...sample],
  );
}

test("the line and dot in the light chart legend are visible at phone width", async () => {
  await checkStory(
    "alexgorbatchev-shadcn-components-data-display-analyticschart--default&globals=theme:light",
    async (page) => {
      await page.setViewportSize({ width: 320, height: 515 });
      await waitForStory(page);
      const mark = await page.locator('[data-slot="chart-legend"] [data-slot="chart-series-mark"] svg').boundingBox();
      if (!mark) throw new Error("Missing line series mark");
      const pixels = await pixelsIn(page, {
        x: Math.round(mark.x),
        y: Math.round(mark.y),
        width: Math.round(mark.width),
        height: Math.round(mark.height),
      });
      const background = pixels[0]!;
      const visible = pixels.filter((pixel) => contrast(pixel, background) >= minimumBoundaryContrast);
      expect(visible.length).toBeGreaterThanOrEqual(Math.floor(mark.width));
    },
  );
});

test("the selected month stays visible over the revenue bar", async () => {
  await checkStory("alexgorbatchev-shadcn-components-data-display-analyticschart--default", async (page) => {
    await page.setViewportSize({ width: 320, height: 515 });
    await waitForStory(page);
    const chart = page.getByRole("application");
    // The story ends on April with the tooltip dismissed. Move back and forth to expose its guide.
    await chart.focus();
    await page.keyboard.press("ArrowLeft");
    await page.getByRole("status").filter({ hasText: "Mar" }).waitFor();
    await page.keyboard.press("ArrowRight");
    await page.getByRole("status").filter({ hasText: "Apr" }).waitFor();
    const bar = await chart.locator(".recharts-bar-rectangle path").last().boundingBox();
    if (!bar) throw new Error("Missing April bar");
    // Two dash periods inside the bar, below the marker and above the tooltip.
    const pixels = await pixelsIn(page, {
      x: Math.round(bar.x + bar.width / 2) - 6,
      y: Math.ceil(bar.y) + 12,
      width: 13,
      height: 16,
    });
    const barFill = pixels[0]!;
    const visibleRows = Array.from({ length: 16 }, (_, row) =>
      pixels.slice(row * 13 + 4, row * 13 + 9).some((pixel) => contrast(pixel, barFill) >= minimumBoundaryContrast),
    );
    expect(visibleRows.filter(Boolean).length).toBeGreaterThanOrEqual(6);
  });
}, 30_000);

test("the last reading leaves a gap between the tooltip and the guide", async () => {
  await checkStory(
    "alexgorbatchev-shadcn-components-data-display-analyticschart--dated-series-on-phone",
    async (page) => {
      await page.setViewportSize({ width: 390, height: 515 });
      await waitForStory(page);
      const chart = page.getByRole("application");
      const dot = await chart.locator(".recharts-line-dot").last().boundingBox();
      if (!dot) throw new Error("Missing last measurement");
      await page.mouse.move(dot.x + dot.width / 2, dot.y + dot.height / 2);
      const tooltip = page.getByRole("status").filter({ hasText: "2026-10-27" });
      await tooltip.waitFor();
      const popup = await tooltip.boundingBox();
      const guide = await chart.locator(".recharts-reference-line-line").last().boundingBox();
      if (!popup || !guide) throw new Error("Missing guide or value");
      expect(guide.x - (popup.x + popup.width)).toBeGreaterThanOrEqual(4);
    },
  );
}, 30_000);

for (const [story, trigger, role] of [
  ["formdialog--submit", "Edit project", "dialog"],
  ["alertdialog--default", "Delete project", "alertdialog"],
] as const) {
  test(`The ${role} preserves a solid control boundary at fractional positions`, async () => {
    await checkStory(`alexgorbatchev-shadcn-components-overlays-${story}`, async (page) => {
      await page.setViewportSize({ width: 820, height: 382 });
      await waitForStory(page);
      await page.getByRole("button", { name: trigger }).click();
      const dialog = page.getByRole(role);
      const cancel = dialog.getByRole("button", { name: "Cancel" });
      await cancel.waitFor();
      await cancel.blur();
      await page.evaluate(() => document.fonts.ready);
      for (const [width, height] of [
        [820, 382],
        [819, 383],
        [320, 568],
      ] as const) {
        await page.setViewportSize({ width, height });
        const frame = await dialog.boundingBox();
        if (!frame) throw new Error("Missing dialog");
        expect(Math.min(frame.x, width - frame.x - frame.width)).toBeGreaterThanOrEqual(16);
        const bounds = await cancel.boundingBox();
        if (!bounds) throw new Error("Cancel was not visible");
        // A fractional translation can divide one border pixel across two rows, even with a high-contrast CSS colour.
        const column = await pixelsIn(page, {
          x: Math.round(bounds.x + bounds.width / 2),
          y: Math.round(bounds.y) - 3,
          width: 1,
          height: 7,
        });
        const surface = column[0]!;
        expect(Math.max(...column.map((pixel) => contrast(pixel, surface)))).toBeGreaterThanOrEqual(
          minimumBoundaryContrast,
        );
      }
    });
  }, 30_000);
}

for (const story of [
  "actions-toolbartogglechip--stable-across-states",
  "overlays-tooltip--default",
  "layout-collapsible--open",
]) {
  test(`interactions complete on first load of ${story}`, async () => {
    await checkStory(`alexgorbatchev-shadcn-components-${story}`, waitForStory);
  }, 30_000);
}

test("standalone preview serves the LLM index and all linked pages", async () => {
  const response = await fetch(`${origin}/llms.txt`);
  expect(response.status).toBe(200);
  const index = await response.text();
  expect(index).toBe(await Bun.file("llms.txt").text());
  const links = [...index.matchAll(/\]\(\.\/([^)]*)\)/g)];
  expect(links.length).toBeGreaterThan(1);
  for (const link of links) {
    const page = await fetch(new URL(link[1], `${origin}/`));
    expect(page.status).toBe(200);
    expect(await page.text()).toBe(await Bun.file(link[1]).text());
  }
}, 30_000);

test("the short conversation follows its latest reply on a density change unless the reader scrolled back", async () => {
  await checkStory(
    "alexgorbatchev-shadcn-components-assistant-ui-native-conversations-thread--short-conversation-viewport&globals=density:comfortable",
    async (page) => {
      await waitForStory(page);
      const viewport = page.locator('[data-slot="aui_thread-viewport"]');
      const updateDensity = async (density: string) => {
        await page.evaluate(async (density) => {
          const preview = window.__STORYBOOK_PREVIEW__ as PreviewWeb<Renderer>;
          await preview.onUpdateGlobals({ globals: { density } });
          await document.fonts.ready;
          await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
        }, density);
      };
      await page.setViewportSize({ width: 390, height: 844 });
      await updateDensity("touch");
      const more = await page.getByRole("button", { name: "More" }).boundingBox();
      const composer = await page.getByRole("textbox", { name: "Message input" }).boundingBox();
      assert(more && composer);
      expect(more.y + more.height).toBeLessThan(composer.y);
      await viewport.evaluate((element) => element.scrollTo({ top: 0, behavior: "instant" }));
      await updateDensity("comfortable");
      expect(await viewport.evaluate((element) => element.scrollTop)).toBe(0);
    },
  );
}, 30_000);

test("the touch animation controls fit at phone width", async () => {
  await checkStory(
    "alexgorbatchev-shadcn-components-assistant-ui-elements-data-visualization-numberroll--upward-trend&globals=density:touch",
    async (page) => {
      await waitForStory(page);
      await page.setViewportSize({ width: 390, height: 844 });
      const button = page.getByRole("button", { name: "Finish animation" });
      const inset = await button.evaluate(async (element) => {
        await document.fonts.ready;
        const content = document.createRange();
        content.selectNodeContents(element);
        return element.getBoundingClientRect().right - content.getBoundingClientRect().right;
      });
      expect(inset).toBeGreaterThanOrEqual(4);
    },
  );
}, 30_000);

test("a focused verification code stays inside the page when the viewport narrows", async () => {
  await checkStory("alexgorbatchev-shadcn-components-forms-inputotp--default", async (page) => {
    const code = page.getByRole("textbox", { name: "Verification code" });
    // The play function types past five digits and then deletes the last one.
    await waitForStory(page);
    expect(await code.inputValue()).toBe("12345");
    await code.focus();
    await page.setViewportSize({ width: 320, height: 844 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
    await page.keyboard.press("6");
    expect(await code.inputValue()).toBe("123456");
    const lastDigit = page.locator('[data-slot="input-otp-slot"]').last();
    expect(await lastDigit.textContent()).toBe("6");
    const slot = await lastDigit.boundingBox();
    if (!slot) throw new Error("Missing final verification code digit");
    expect(slot.x + slot.width).toBeLessThan(320);
  });
}, 30_000);

test("narrow examples keep their controls and fixed comparisons inside the page", async () => {
  for (const [story, label] of [
    ["data-display-carousel--custom-navigation", "Allow earlier project"],
    ["data-display-jsonrender--grid-reflow", "Rolling update"],
    ["forms-combobox--comfortable-multiple", "Bun"],
  ] as const) {
    await checkStory(`alexgorbatchev-shadcn-components-${story}`, async (page) => {
      await page.getByText(label, { exact: true }).first().waitFor();
      await page.setViewportSize({ width: 320, height: 844 });
      await waitForStory(page);
      await page.evaluate(() => document.fonts.ready);
      expect({ story, width: await page.evaluate(() => document.documentElement.scrollWidth) }).toEqual({
        story,
        width: 320,
      });
    });
  }
}, 45_000);

test("an open selection popup never widens the page during a phone resize", async () => {
  await checkStory("alexgorbatchev-shadcn-components-forms-combobox--comfortable-multiple", async (page) => {
    await waitForStory(page);
    const field = page.getByRole("combobox", { name: "Technologies" });
    await field.click();
    const popup = page.getByRole("listbox");
    await popup.waitFor();
    const chips = page.locator('[data-slot="combobox-chips"]');
    for (const width of [320, 1280, 390]) {
      await page.setViewportSize({ width, height: 844 });
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
      await page.waitForFunction(() => {
        const anchor = document.querySelector('[data-slot="combobox-chips"]')?.getBoundingClientRect();
        const menu = document.querySelector('[data-slot="combobox-content"]')?.getBoundingClientRect();
        return anchor && menu && Math.abs(menu.left - anchor.left) <= 1 && Math.abs(menu.right - anchor.right) <= 1;
      });
      expect(await popup.isVisible()).toBe(true);
      expect(await chips.isVisible()).toBe(true);
      const promptFits = await field.evaluate((input: HTMLInputElement) => {
        const context = document.createElement("canvas").getContext("2d")!;
        context.font = getComputedStyle(input, "::placeholder").font;
        return context.measureText(input.placeholder).width <= input.clientWidth;
      });
      expect(promptFits).toBe(true);
      if (width === 390) {
        const last = chips.locator('[data-slot="combobox-chip"]').last();
        expect((await last.boundingBox())?.y).toBe((await field.boundingBox())?.y);
      }
    }
    await page.evaluate(() => {
      document.documentElement.style.fontSize = "200%";
    });
    const checkmark = popup.locator("[aria-selected=true] svg").first();
    await checkmark.waitFor();
    expect(
      await checkmark.evaluate(
        (mark) => mark.getBoundingClientRect().width / Number.parseFloat(getComputedStyle(mark).fontSize),
      ),
    ).toBeLessThanOrEqual(1.25);
    await page.keyboard.press("Escape");
    await popup.waitFor({ state: "hidden" });
  });
}, 30_000);

test("the final filter and the first group label clear the pinned edges on short touch screens", async () => {
  await checkStory(
    "alexgorbatchev-shadcn-components-data-display-datagridfilters--default&globals=density:touch",
    async (page) => {
      await waitForStory(page);
      await page.setViewportSize({ width: 320, height: 568 });
      await page.getByRole("dialog", { name: "Filters" }).waitFor();
      const tags = page.getByRole("combobox", { name: "Tags" });
      await tags.focus();
      const clearance = await tags.evaluate((input) => {
        const viewport = input.closest("[data-slot=scroll-area-viewport]")!;
        const edges = viewport.getBoundingClientRect();
        return Math.min(
          edges.bottom - input.getBoundingClientRect().bottom,
          viewport.querySelector("[role=group]")!.getBoundingClientRect().top - edges.top,
        );
      });
      expect(clearance).toBeGreaterThanOrEqual(2);
    },
  );
}, 30_000);

test("a fixed crop skips the read-only selection when tabbing and exports the original pixels", async () => {
  await checkStory("alexgorbatchev-shadcn-components-forms-imagecrop--export", async (page) => {
    await page.setViewportSize({ width: 320, height: 844 });
    const dimensions = page.getByRole("status", { name: "Export dimensions" });
    await dimensions.filter({ hasText: "100 × 80" }).waitFor();
    const button = page.getByRole("button", { name: "Export crop" });
    await button.focus();
    await page.keyboard.press("Shift+Tab");
    expect(await page.evaluate(() => document.activeElement === document.body)).toBe(true);
    await page.keyboard.press("Tab");
    expect(await button.evaluate((element) => element === document.activeElement)).toBe(true);
    await page.keyboard.press("Enter");
    await dimensions.filter({ hasText: "100 × 80" }).waitFor();
  });
}, 30_000);

test("standalone navigation preview completes its interactions", async () => {
  await checkStory("alexgorbatchev-shadcn-components-navigation-navigationmenu--with-icons", async (page) => {
    await page.getByRole("status", { name: "Navigation destination" }).filter({ hasText: "Settings" }).waitFor();
    expect(new URL(page.url()).hash).toBe("#navigation-settings");
  });
}, 30_000);

test("sidebar groups open their relocated component stories", async () => {
  assert(browser);
  const page = await browser.newPage({ reducedMotion: "reduce" });
  page.setDefaultTimeout(10_000);
  try {
    await page.goto(`${origin}/?path=/story/alexgorbatchev-shadcn-components-layout-scrollarea--native-scrollbars`);
    const sidebar = page.getByRole("navigation", { name: "Stories" });
    await sidebar.getByRole("row", { name: "Native Scrollbars", selected: true }).press("Home");
    const actions = sidebar.getByRole("row", { name: "actions", exact: true });
    const selection = sidebar.getByRole("button", { name: "Expand SelectionAction", exact: true });
    expect(await selection.isVisible()).toBe(false);
    await actions.getByRole("button", { name: "Expand actions", exact: true }).click();
    expect(await actions.getAttribute("aria-expanded")).toBe("true");
    await selection.click();
    await sidebar.getByRole("row", { name: "Follows Selection In Tall Block", exact: true }).click();
    await page.waitForURL(`${origin}/?path=/story/actions-selectionaction--follows-selection-in-tall-block`);
    await page.frameLocator("#storybook-preview-iframe").getByText("Choose this text to reveal the action.").waitFor();
    await sidebar.getByRole("button", { name: "Expand Button", exact: true }).click();
    await sidebar.getByRole("row", { name: "Outline", exact: true }).click();
    await page
      .frameLocator("#storybook-preview-iframe")
      .getByRole("button", { name: "Save changes", exact: true })
      .waitFor();
  } finally {
    await page.close();
  }
}, 30_000);

async function mobileManagerPage(): Promise<Page> {
  assert(browser);
  const page = await browser.newPage({
    isMobile: true,
    hasTouch: true,
    colorScheme: "dark",
    reducedMotion: "reduce",
    viewport: { width: 412, height: 762 },
  });
  page.setDefaultTimeout(10_000);
  return page;
}

test("the mobile manager opens the catalog despite a cached pre-upgrade add-on", async () => {
  await using page = await mobileManagerPage();
  // A cached response at the old URL can leave the current manager without its required services.
  await page.route("**/sb-addons/**/common-manager-bundle.js", (route) =>
    route.fulfill({ status: 204, contentType: "application/javascript" }),
  );
  await page.goto(origin);
  const preview = page.locator("#storybook-preview-iframe");
  await preview.or(page.getByTestId("manager-error-boundary")).waitFor();
  expect(await preview.isVisible()).toBe(true);
  await preview.contentFrame().getByRole("heading", { name: "Kitchen Sink", exact: true }).waitFor();
  expect(await page.evaluate(() => document.documentElement.scrollHeight - innerHeight)).toBe(0);
}, 30_000);

test("the mobile manager keeps short errors in view and scrolls expanded details inside the panel", async () => {
  await using page = await mobileManagerPage();
  // Omit the service registration once so the real error screen can recover on reload.
  await page.route(
    "**/sb-addons/**/common-manager*.js",
    (route) => route.fulfill({ status: 204, contentType: "application/javascript" }),
    { times: 1 },
  );
  await page.goto(origin);
  const panel = page.getByTestId("manager-error-boundary").locator(":scope > div");
  const reload = panel.getByRole("link", { name: "Reload Storybook", exact: true });
  const expand = panel.getByText("Expand error", { exact: true });
  await expand.waitFor();
  await page.evaluate(() => document.fonts.ready);
  const height = await panel.evaluate((element) => element.clientHeight);
  await page.setViewportSize({ width: 412, height: 369 });
  expect(await panel.evaluate((element) => [element.clientHeight, element.scrollHeight])).toEqual([height, height]);
  expect(await expand.evaluate((element) => element.getBoundingClientRect().bottom <= innerHeight)).toBe(true);

  await page.addScriptTag({ path: require.resolve("axe-core/axe.min.js") });
  const contrast = await page.evaluate(
    async () =>
      (await window.axe.run(document.body, { runOnly: { type: "rule", values: ["color-contrast"] } })).violations,
  );
  expect(contrast).toEqual([]);

  await expand.tap();
  const collapse = panel.getByText("Collapse error", { exact: true });
  await collapse.waitFor();
  await panel.evaluate((element) => element.scrollTo(0, element.scrollHeight));
  expect(await panel.evaluate((element) => element.scrollTop)).toBeGreaterThan(0);
  expect(await page.evaluate(() => document.documentElement.scrollHeight - innerHeight)).toBe(0);
  await collapse.tap();
  await reload.tap();
  await page.locator("#storybook-preview-iframe").waitFor();
}, 30_000);

test("opening a phone story sizes the preview and shows the mobile navigation", async () => {
  assert(browser);
  // Storybook caps the iframe height to the space left by the toolbar and addon panel.
  const page = await browser.newPage({ reducedMotion: "reduce", viewport: { width: 1440, height: 1350 } });
  page.setDefaultTimeout(10_000);
  try {
    await page.goto(
      `${origin}/?path=/story/alexgorbatchev-shadcn-components-layout-appshell--without-top-bar-on-phone`,
    );
    const app = page.frameLocator("#storybook-preview-iframe").getByRole("main", { name: "Application" });
    await app.waitFor();
    expect(await app.evaluate(() => [window.innerWidth, window.innerHeight])).toEqual([390, 844]);
    await app.getByRole("button", { name: "Toggle Sidebar" }).waitFor();
  } finally {
    await page.close();
  }
}, 30_000);

test("native scrollbars preserve keyboard scrolling in both directions", async () => {
  await checkStory("alexgorbatchev-shadcn-components-layout-scrollarea--native-scrollbars", async (page) => {
    const viewport = page.getByRole("region", { name: "Native release history" });
    await page.waitForFunction(() => {
      const region = document.querySelector<HTMLElement>('[aria-label="Native release history"]');
      return region && region.scrollTop > region.clientHeight;
    });
    await viewport.evaluate((element) => element.scrollTo({ top: 0, left: 0 }));
    await viewport.press("PageDown");
    await page.waitForFunction(
      () => (document.querySelector('[aria-label="Native release history"]')?.scrollTop ?? 0) > 0,
    );
    await viewport.press("ArrowRight");
    await page.waitForFunction(
      () => (document.querySelector('[aria-label="Native release history"]')?.scrollLeft ?? 0) > 0,
    );
    expect(await viewport.evaluate((element) => element === document.activeElement)).toBe(true);
  });
}, 30_000);

test("published component metadata keeps the source location without disclosing the checkout path", async () => {
  const assets = new Bun.Glob("storybook-static/**/*.{html,js,json}");
  const root = normalizePath(process.cwd()) + "/";
  const checkout = basename(root);
  for await (const path of assets.scan(".")) {
    const code = await Bun.file(path).text();
    expect(code.includes(root), path).toBe(false);
    expect(code.includes(`${checkout}/src/components/`), path).toBe(false);
  }
  const id = "alexgorbatchev-shadcn-components-actions-button";
  const metadata = await Bun.file(`storybook-static/services/core/docgen/${id}.json`).json();
  expect(metadata.components[id].reactComponentMeta.filePath).toBe("src/components/Button.tsx");
});

test("standalone Docs renders generated props and interactive button examples", async () => {
  assert(browser);
  const page = await browser.newPage({ reducedMotion: "reduce" });
  page.setDefaultTimeout(10_000);
  try {
    await page.goto(`${origin}/?path=/docs/alexgorbatchev-shadcn-components-actions-button--docs`);
    const docs = page.frameLocator("#storybook-preview-iframe");
    await docs
      .getByRole("cell", { name: "fullWidth", exact: true })
      .filter({ hasText: /^fullWidth$/ })
      .waitFor();
    const canvas = docs.locator(".docs-story").first();
    const button = canvas.getByRole("button", { name: "Save changes" });
    await button.waitFor();
    const frame = await canvas.boundingBox();
    const action = await button.boundingBox();
    if (!frame || !action) throw new Error("Missing Button example");
    expect(Math.abs(frame.x + frame.width / 2 - action.x - action.width / 2)).toBeLessThan(2);
    const plain = docs.locator('[data-story-block][id$="--plain"]');
    await plain.scrollIntoViewIfNeeded();
    await plain.getByRole("button", { name: "Bookmarks" }).click();
    expect(await docs.getByText(/text buttons without a visible affordance/).count()).toBe(0);
  } finally {
    await page.close();
  }
}, 30_000);

test("standalone Docs keeps control boundary demonstrations interactive without autoplay", async () => {
  assert(browser);
  const page = await browser.newPage({ reducedMotion: "reduce" });
  page.setDefaultTimeout(10_000);
  try {
    await page.goto(
      `${origin}/iframe.html?id=alexgorbatchev-shadcn-components-forms-controlboundaries--docs&viewMode=docs`,
    );
    const borderless = page.getByRole("button", { name: "Show label-like buttons" });
    await borderless.click();
    await page.getByRole("button", { name: "Looks like a label" }).waitFor();
    await page.getByRole("button", { name: "Show different heights" }).waitFor();
    await borderless.click();
    await page.getByRole("button", { name: "Looks like a label" }).waitFor({ state: "hidden" });
  } finally {
    await page.close();
  }
}, 30_000);

test("Docs opens at the heading with the first example in reach and embedded demos at rest", async () => {
  assert(browser);
  const page = await browser.newPage({ reducedMotion: "reduce", viewport: { width: 390, height: 844 } });
  page.setDefaultTimeout(10_000);
  try {
    const id = "alexgorbatchev-shadcn-components-data-display-imagecomparison";
    await page.goto(`${origin}/iframe.html?viewMode=docs&id=${id}--docs`);
    const preview = page.frameLocator(`#iframe--${id}--fullscreen-dialog`);
    const trigger = preview.getByRole("button", { name: "Compare screenshots" });
    await trigger.waitFor();
    const frame = page.frame({ name: `iframe--${id}--fullscreen-dialog` });
    assert(frame);
    await waitForStory(frame);
    expect(await page.evaluate(() => window.scrollY)).toBe(0);
    const first = page.locator(".sbdocs-preview").first();
    expect(await first.evaluate((element) => element.getBoundingClientRect().top)).toBeLessThan(420);
    await page.locator(`#iframe--${id}--fullscreen-dialog`).scrollIntoViewIfNeeded();
    await trigger.click();
    await preview.getByRole("dialog", { name: "Checkout evidence" }).waitFor();
    await page.keyboard.press("Escape");
    await preview.getByRole("dialog").waitFor({ state: "detached" });
  } finally {
    await page.close();
  }
}, 30_000);

test("open dialog and popover examples stay inside their own Docs frames", async () => {
  assert(browser);
  const page = await browser.newPage({ reducedMotion: "reduce" });
  page.setDefaultTimeout(10_000);
  try {
    for (const [kind, example] of [
      ["dialog", "long-title-beside-close"],
      ["popover", "filled-to-the-corners"],
      ["formdialog", "error-action-light"],
      ["sheet", "open"],
      ["drawer", "open"],
    ]) {
      const id = `alexgorbatchev-shadcn-components-overlays-${kind}`;
      await page.goto(`${origin}/iframe.html?viewMode=docs&id=${id}--docs`);
      await page.locator(".docblock-argstable").first().waitFor();
      expect(await page.getByRole("dialog").count()).toBe(0);
      const preview = page.frameLocator(`#iframe--${id}--${example}`);
      await preview.getByRole("dialog").waitFor();
      expect(await page.evaluate(() => window.scrollY)).toBe(0);
    }
  } finally {
    await page.close();
  }
}, 30_000);

for (const example of ["navigation-sidebar", "navigation-command", "assistant-ui-elements-composer-commandpalette"]) {
  test(`opening ${example} Docs leaves the heading in view`, async () => {
    assert(browser);
    const page = await browser.newPage({ reducedMotion: "reduce" });
    page.setDefaultTimeout(10_000);
    try {
      const id = `alexgorbatchev-shadcn-components-${example}`;
      await page.goto(`${origin}/iframe.html?viewMode=docs&id=${id}--docs`);
      await page.locator(".sbdocs-preview").last().locator(".docs-story > div > div").first().waitFor();
      await page.evaluate(() => document.fonts.ready);
      await page.evaluate(
        () => new Promise<void>((resolve) => requestAnimationFrame(() => requestAnimationFrame(() => resolve()))),
      );
      expect(await page.evaluate(() => window.scrollY)).toBe(0);
    } finally {
      await page.close();
    }
  }, 20_000);
}

test("Docs waits for an edit request before focusing a playlist title", async () => {
  assert(browser);
  const page = await browser.newPage({ reducedMotion: "reduce", viewport: { width: 320, height: 700 } });
  page.setDefaultTimeout(8000);
  try {
    await page.goto(`${origin}/iframe.html?viewMode=docs&id=alexgorbatchev-shadcn-components-forms-inlineedit--docs`);
    await page.getByText("Next row", { exact: true }).waitFor();
    const example = page.locator(".docs-story").first();
    await example.locator("button, input").first().waitFor();
    expect(await page.evaluate(() => document.activeElement === document.body)).toBe(true);
    expect(await page.evaluate(() => window.scrollY)).toBe(0);
    const edit = example.getByRole("button", { name: /Edit New playlist/ });
    await edit.click();
    const input = example.getByRole("textbox", { name: "Playlist title" });
    await input.waitFor();
    expect(await input.evaluate((element) => element.matches(":focus"))).toBe(true);
    await page.keyboard.type("Favorites");
    await page.keyboard.press("Escape");
    await edit.waitFor();
    await edit.click();
    await input.fill("Road trip");
    await input.press("Enter");
    await example.getByRole("button", { name: /Edit Road trip/ }).waitFor();
  } finally {
    await page.close();
  }
}, 25_000);

test("Docs keeps open model menus inside their examples", async () => {
  assert(browser);
  const page = await browser.newPage({ reducedMotion: "reduce" });
  page.setDefaultTimeout(8000);
  try {
    const id = "alexgorbatchev-shadcn-components-assistant-ui-elements-conversations-regeneratemenu";
    await page.goto(`${origin}/iframe.html?viewMode=docs&id=${id}--docs`);
    await page
      .locator(".sbdocs-preview")
      .last()
      .getByRole("button", { name: "Regenerate with a different model" })
      .waitFor();
    expect(await page.getByRole("menu").count()).toBe(0);
    const preview = page.locator(".sbdocs-preview").first().frameLocator(`#iframe--${id}--default`);
    const option = preview.getByRole("menuitem", { name: /Deep model/ });
    await option.waitFor();
    expect(await option.evaluate((item) => item.getBoundingClientRect().bottom <= innerHeight)).toBe(true);
    const trigger = preview.getByRole("button", { name: "Regenerate with a different model" });
    const menu = preview.getByRole("menu");
    const button = await trigger.boundingBox();
    const popup = await menu.boundingBox();
    assert(button && popup);
    expect(popup.y - (button.y + button.height)).toBeGreaterThanOrEqual(3);
    expect(await page.evaluate(() => window.scrollY)).toBe(0);
  } finally {
    await page.close();
  }
}, 25_000);

test("Docs leaves the keyboard with the reader when chat examples mount", async () => {
  assert(browser);
  const page = await browser.newPage({ reducedMotion: "reduce" });
  page.setDefaultTimeout(8000);
  try {
    for (const example of [
      "agents-tasks-taskgroup",
      "models-modelselector",
      "composer-followupsuggestionsrow",
      "tools-approvals-toolfallbackroot",
    ]) {
      const id = `alexgorbatchev-shadcn-components-assistant-ui-native-${example}`;
      await page.goto(`${origin}/iframe.html?viewMode=docs&id=${id}--docs`);
      const input = page.locator(".sbdocs-preview").first().getByRole("textbox", { name: "Message input" });
      await input.waitFor();
      await page.evaluate(() => document.fonts.ready);
      expect(await page.evaluate(() => document.activeElement === document.body)).toBe(true);
      await input.click();
      expect(await input.evaluate((element) => element.matches(":focus"))).toBe(true);
    }
  } finally {
    await page.close();
  }
}, 30_000);

test("inline Docs checks leave neighbouring examples interactive", async () => {
  if (!browser) throw new Error("Preview browser was not started");
  const page = await browser.newPage();
  page.setDefaultTimeout(10_000);
  try {
    for (const [component, example] of [
      ["actions-button", "plain"],
      ["forms-controlboundaries", "borderless-text-buttons-are-reported"],
    ]) {
      const prefix = `alexgorbatchev-shadcn-components-${component}`;
      await page.goto(`${origin}/iframe.html?viewMode=docs&id=${prefix}--docs`);
      const button = page.locator(`#story--${prefix}--${example}`).getByRole("button").first();
      await button.waitFor();
      await button.click();
      await page.locator(`#story--${prefix}--default`).getByRole("button").first().waitFor();
      expect(
        await page
          .locator(".docs-story")
          .filter({ hasText: /^(?:Assertion|Type|Reference)?Error:/ })
          .count(),
      ).toBe(0);
    }
  } finally {
    await page.close();
  }
}, 30_000);

test("Docs keeps long imports and heading links in view on phones", async () => {
  if (!browser) throw new Error("Preview browser was not started");
  const page = await browser.newPage({ viewport: { width: 320, height: 844 }, reducedMotion: "reduce" });
  page.setDefaultTimeout(10_000);
  try {
    for (const id of ["components-media-audioplayer", "compositions-typeset"]) {
      await page.goto(`${origin}/iframe.html?viewMode=docs&id=alexgorbatchev-shadcn-${id}--docs`);
      const link = page.getByRole("link", { name: "Copy heading URL to address bar" }).first();
      await link.waitFor();
      await page.evaluate(() => document.fonts.ready);
      await link.focus();
      const box = await link.boundingBox();
      if (!box) throw new Error("Missing Docs heading link");
      expect(box.x).toBeGreaterThanOrEqual(2);
      expect(box.x + box.width).toBeLessThanOrEqual(318);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
    }
    const tooltip = page.getByRole("tooltip", { name: "Copy heading URL to address bar" });
    await tooltip.waitFor();
    const clearance = await tooltip.evaluate(
      (element) =>
        document.querySelector("#storybook-docs p")!.getBoundingClientRect().top -
        element.getBoundingClientRect().bottom,
    );
    expect(clearance).toBeGreaterThanOrEqual(4);
    const code = page.getByRole("region", { name: "Code example" }).first();
    await code.waitFor({ timeout: 3_000 });
    expect(await code.getAttribute("aria-describedby")).toBeTruthy();
    expect(await code.evaluate((element) => element.scrollWidth > element.clientWidth)).toBe(true);
    await code.focus();
    await page.keyboard.press("ArrowRight");
    await page.waitForFunction((element) => element && element.scrollLeft > 0, await code.elementHandle());
    const copy = page.getByRole("button", { name: "Copy", exact: true }).first();
    expect(await copy.locator("svg").isVisible()).toBe(true);
    await page.keyboard.press("Tab");
    expect(await copy.evaluate((element) => document.activeElement === element)).toBe(true);
  } finally {
    await page.close();
  }
}, 30_000);

test("Docs wraps phone headings between words without adding spaces to the name", async () => {
  if (!browser) throw new Error("Preview browser was not started");
  const page = await browser.newPage({ viewport: { width: 320, height: 844 }, reducedMotion: "reduce" });
  try {
    const id = "alexgorbatchev-shadcn-components-assistant-ui-native-context-contextdisplayruntimeroot--docs";
    await page.goto(`${origin}/iframe.html?viewMode=docs&id=${id}`);
    const title = page.locator("#storybook-docs h1");
    await title.waitFor();
    await page.evaluate(() => document.fonts.ready);
    expect(await title.textContent()).toBe("ContextDisplayRuntimeRoot");
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
    const lines = await title.evaluate((element) => {
      const range = document.createRange();
      range.selectNodeContents(element);
      return [...range.getClientRects()].filter((rect) => rect.width > 0).map((rect) => rect.right);
    });
    expect(lines.every((right) => right <= 304)).toBe(true);
  } finally {
    await page.close();
  }
}, 20_000);

test("Docs describes the component callbacks without unrelated browser events", async () => {
  if (!browser) throw new Error("Preview browser was not started");
  const page = await browser.newPage({ viewport: { width: 320, height: 844 }, reducedMotion: "reduce" });
  try {
    for (const [component, property, signature] of [
      ["actions-copybutton", "onCopy", "(isCopied: boolean) => void"],
      ["assistant-ui-elements-reasoning-reasoningroot", "onAnimationStart", "() => void"],
    ] as const) {
      await page.goto(`${origin}/iframe.html?viewMode=docs&id=alexgorbatchev-shadcn-components-${component}--docs`);
      const row = page.getByRole("row").filter({ has: page.getByRole("cell", { name: property, exact: true }) });
      const docs = await row.getByRole("cell").nth(1).innerText({ timeout: 10_000 });
      expect(docs).toContain(signature);
      expect(docs).not.toContain("BaseUIEvent");
    }
  } finally {
    await page.close();
  }
}, 30_000);

test("the phone palette shows the last command and separates selection from search focus", async () => {
  await checkStory("alexgorbatchev-shadcn-components-commands-commandpalette--default", async (page) => {
    await page.setViewportSize({ width: 320, height: 568 });
    await waitForStory(page);
    await page.keyboard.press("Control+k");
    const search = page.getByRole("combobox", { name: "Search commands" });
    const walk = page.getByRole("option", { name: /Walk/ });
    await walk.waitFor();
    await page.evaluate(() => document.fonts.ready);
    const room = await walk.evaluate(
      (item) => item.closest('[role="listbox"]')!.getBoundingClientRect().bottom - item.getBoundingClientRect().bottom,
    );
    expect(room).toBeGreaterThanOrEqual(4);
    await page.keyboard.press("ArrowUp");
    await page.getByRole("option", { name: /Walk/, selected: true }).waitFor();
    expect(await search.evaluate((field) => field === document.activeElement)).toBe(true);
    const active = await walk.evaluate((item) => getComputedStyle(item).outlineColor);
    const focus = await search.evaluate(
      (field) => getComputedStyle(field.closest('[data-slot="input-group"]')!).borderColor,
    );
    expect(active).not.toBe(focus);
  });
});

test("Docs keeps the selected theme when an embedded dialog loads with the opposite theme", async () => {
  assert(browser);
  const page = await browser.newPage({ viewport: { width: 390, height: 810 }, reducedMotion: "reduce" });
  try {
    const id = "alexgorbatchev-shadcn-components-overlays-formdialog";
    for (const theme of ["dark", "light"]) {
      await page.goto(`${origin}/iframe.html?viewMode=docs&id=${id}--docs&globals=theme:${theme}`);
      const opposite = theme === "light" ? "dark" : "light";
      await page
        .frameLocator(`iframe[src*="${id}--error-action-${opposite}"]`)
        .getByRole("dialog", { name: "Edit project" })
        .waitFor();
      const previews = page.frames().filter((frame) => frame.url().includes(`${id}--error-action-`));
      await Promise.all(previews.map(waitForStory));
      const example = previews.find((frame) => frame.url().includes(`${id}--error-action-${opposite}`));
      assert(example);
      // Finish this one last so the outcome cannot depend on the network.
      await example.goto(example.url());
      await waitForStory(example);
      await example.getByRole("dialog", { name: "Edit project" }).waitFor();
      const dark = await page.locator(".sbdocs-wrapper").evaluate(async (element) => {
        await new Promise<void>((resolve) => requestAnimationFrame(() => requestAnimationFrame(() => resolve())));
        const rgb = getComputedStyle(element).backgroundColor.match(/\d+/g);
        if (!rgb) throw new Error("Missing Docs background");
        return Number(rgb[0]) < 128;
      });
      expect(dark).toBe(theme === "dark");
    }
  } finally {
    await page.close();
  }
}, 15_000);

test("Docs keeps the light example legible alongside a dark page header", async () => {
  assert(browser);
  const page = await browser.newPage({
    viewport: { width: 390, height: 844 },
    colorScheme: "dark",
    reducedMotion: "reduce",
  });
  try {
    await page.goto(
      `${origin}/iframe.html?viewMode=docs&id=alexgorbatchev-shadcn-components-layout-pageheader--docs&globals=theme:system`,
    );
    const title = (id: string) => page.locator(`[id$="--${id}-inner"] h1`);
    const light = title("narrow-with-long-address");
    const dark = title("default");
    await Promise.all([light.waitFor(), dark.waitFor()]);
    for (const [heading, darkBackground] of [
      [dark, true],
      [light, false],
    ] as const) {
      const [ink, surface] = await heading.evaluate((element) => {
        const paint = document.createElement("canvas").getContext("2d")!;
        function rgb(color: string) {
          paint.fillStyle = color;
          paint.fillRect(0, 0, 1, 1);
          const [r, g, b] = paint.getImageData(0, 0, 1, 1).data;
          return [r!, g!, b!] as const;
        }
        for (let parent = element.parentElement; parent; parent = parent.parentElement) {
          const background = getComputedStyle(parent).backgroundColor;
          if (background !== "rgba(0, 0, 0, 0)")
            return [rgb(getComputedStyle(element).color), rgb(background)] as const;
        }
        throw new Error("Missing example background");
      });
      expect(contrast(ink, surface)).toBeGreaterThanOrEqual(4.5);
      expect(surface[0] < ink[0]).toBe(darkBackground);
    }
  } finally {
    await page.close();
  }
}, 30_000);

test("Docs keeps phone properties compact without showing React internals", async () => {
  assert(browser);
  const page = await browser.newPage({ viewport: { width: 320, height: 844 }, reducedMotion: "reduce" });
  try {
    for (const component of ["composerattachments", "composerattachmentchip"]) {
      await page.goto(
        `${origin}/iframe.html?viewMode=docs&id=alexgorbatchev-shadcn-components-assistant-ui-elements-composer-${component}--docs`,
      );
      const view = page.getByRole("region", { name: "Component properties" });
      const row = view.locator("tbody tr").first();
      await row.waitFor();
      await page.evaluate(() => document.fonts.ready);
      expect(await row.innerText()).not.toContain("$$typeof");
      expect((await row.boundingBox())!.height).toBeLessThan(144);
      const bottomGap = await view.evaluate(
        (el) => el.getBoundingClientRect().bottom - el.querySelector("table")!.getBoundingClientRect().bottom,
      );
      expect(bottomGap).toBeLessThanOrEqual(16);
      await view.evaluate((element) => {
        element.scrollLeft = element.scrollWidth;
      });
      const defaults = view.getByRole("columnheader", { name: "Default" });
      expect((await defaults.boundingBox())!.x).toBeGreaterThanOrEqual((await view.boundingBox())!.x);
      if (component === "composerattachmentchip") {
        const tree = row.locator(".rejt-tree");
        expect(await tree.evaluate((element) => element.scrollHeight - element.clientHeight)).toBeLessThanOrEqual(1);
        await row.getByRole("button", { name: "Edit attachment as JSON" }).click();
        const editor = row.getByRole("textbox");
        await editor.fill((await editor.inputValue()).replace("Layout.tsx", "Example.tsx"));
        const longestLineFits = await editor.evaluate((element: HTMLTextAreaElement) => {
          const style = getComputedStyle(element);
          const width = element.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
          const context = document.createElement("canvas").getContext("2d")!;
          context.font = style.font;
          return element.value.split("\n").every((line) => context.measureText(line).width <= width);
        });
        expect(longestLineFits).toBe(true);
        await editor.press("Tab");
        await page.locator(".docs-story").first().getByText("Example.tsx").waitFor({ timeout: 5000 });
      }
    }
  } finally {
    await page.close();
  }
}, 30_000);

test("Docs sizes closed usage and labels row selection on a phone", async () => {
  assert(browser);
  const page = await browser.newPage({ viewport: { width: 320, height: 844 }, reducedMotion: "reduce" });
  try {
    const docs = `${origin}/iframe.html?viewMode=docs&id=alexgorbatchev-shadcn-components-`;
    await page.goto(docs + "assistant-ui-native-context-contextdisplayruntimeroot--docs");
    const example = page.locator(".docs-story").first();
    const usage = example.getByRole("button", { name: "Context usage" });
    await usage.waitFor();
    expect((await example.boundingBox())!.height).toBeLessThan(140);
    await usage.hover();
    const dialog = example.getByRole("dialog", { name: "Context usage" });
    await dialog.waitFor();
    const popup = (await dialog.boundingBox())!;
    const canvas = (await example.boundingBox())!;
    expect(popup.y).toBeGreaterThanOrEqual(canvas.y);
    expect(popup.y + popup.height).toBeLessThanOrEqual(canvas.y + canvas.height);
    const readable = await dialog.evaluate((element) => {
      const { left, right, top, bottom } = element.getBoundingClientRect();
      const x = (left + right) / 2;
      return [top + 4, bottom - 4].every((y) => element.contains(document.elementFromPoint(x, y)));
    });
    expect(readable).toBe(true);
    await page.goto(docs + "data-display-datagridselectheader--docs");
    await example.getByRole("checkbox").first().waitFor();
    const names = await example.innerText();
    for (const label of ["Select all", "Parent", "Child", "Sibling", "Disabled"]) expect(names).toContain(label);
    const last = example.getByRole("button").last();
    const row = await last.evaluate((button) => ({
      action: button.getBoundingClientRect().right,
      group: button.parentElement!.getBoundingClientRect().right,
    }));
    expect(row.action).toBeLessThanOrEqual(row.group);
  } finally {
    await page.close();
  }
}, 30_000);

test("Docs fits long names and types in the visible part of a phone properties table", async () => {
  if (!browser) throw new Error("Preview browser was not started");
  const page = await browser.newPage({ viewport: { width: 320, height: 844 }, reducedMotion: "reduce" });
  try {
    for (const [component, token] of [
      ["forms-inputotp", "pushPasswordManagerStrategy"],
      ["assistant-ui-elements-conversations-messageattachments", "IMessageAttachmentItem"],
    ] as const) {
      await page.goto(`${origin}/iframe.html?viewMode=docs&id=alexgorbatchev-shadcn-components-${component}--docs`);
      const view = page.getByRole("region", { name: "Component properties" });
      const row = view.getByRole("row").filter({ hasText: token });
      await row.waitFor();
      await page.evaluate(() => document.fonts.ready);
      const metrics = await row.evaluate((element, text) => {
        const viewport = element.closest('[role="region"]')!.getBoundingClientRect();
        const [name, description] = element.querySelectorAll("td");
        const range = document.createRange();
        range.selectNodeContents(name!);
        const label = range.getBoundingClientRect();
        range.selectNodeContents(description!);
        const value = range.getBoundingClientRect();
        const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
        for (let node = walker.nextNode(); node; node = walker.nextNode()) {
          const index = node.textContent!.indexOf(text);
          if (index < 0) continue;
          range.setStart(node, index);
          range.setEnd(node, index + text.length);
          return {
            fragments: range.getClientRects().length,
            right: range.getBoundingClientRect().right - viewport.right,
            separate: label.bottom <= value.top || label.right < value.left,
          };
        }
        throw new Error("Missing " + text);
      }, token);
      expect(metrics.fragments).toBe(1);
      expect(metrics.right).toBeLessThanOrEqual(0);
      expect(metrics.separate).toBe(true);
    }
  } finally {
    await page.close();
  }
}, 30_000);

test("Docs keeps both switch choices readable in each state", async () => {
  assert(browser);
  const page = await browser.newPage({ reducedMotion: "reduce" });
  page.setDefaultTimeout(8000);
  try {
    for (const theme of ["dark", "light"]) {
      await page.goto(
        `${origin}/iframe.html?viewMode=docs&id=alexgorbatchev-shadcn-components-navigation-command--docs&globals=theme:${theme}`,
      );
      const control = page.getByRole("switch", { name: "loop" });
      await control.waitFor({ state: "attached" });
      for (const toggle of [false, true]) {
        if (toggle) await control.locator("..").click();
        const pairs = await control.evaluate((element) => {
          const paint = document.createElement("canvas").getContext("2d")!;
          function pixel(color: string) {
            paint.fillStyle = color;
            paint.fillRect(0, 0, 1, 1);
            const [r, g, b] = paint.getImageData(0, 0, 1, 1).data;
            return [r!, g!, b!] as const;
          }
          const label = element.parentElement!;
          return [...label.querySelectorAll("span")].map((option) => {
            pixel(getComputedStyle(label).backgroundColor);
            const surface = pixel(getComputedStyle(option).backgroundColor);
            return [pixel(getComputedStyle(option).color), surface] as const;
          });
        });
        expect(pairs).toHaveLength(2);
        for (const [ink, surface] of pairs) expect(contrast(ink, surface)).toBeGreaterThanOrEqual(4.5);
      }
    }
  } finally {
    await page.close();
  }
}, 25_000);

test("phone comparison controls share their right inset without clipping a label", async () => {
  assert(browser);
  const page = await browser.newPage({ viewport: { width: 320, height: 844 }, reducedMotion: "reduce" });
  page.setDefaultTimeout(8000);
  try {
    for (const density of ["comfortable", "compact", "touch"]) {
      await page.goto(
        `${origin}/iframe.html?viewMode=docs&id=alexgorbatchev-shadcn-components-data-display-imagecomparison--docs&globals=density:${density}`,
      );
      const controls = page.locator(".docs-story").first().getByRole("group", { name: "Comparison controls" });
      await controls.getByRole("button", { name: "Hold to show before" }).waitFor();
      for (const width of [320, 348]) {
        await page.setViewportSize({ width, height: 844 });
        const edges = await controls.evaluate(async (group) => {
          await document.fonts.ready;
          await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
          return [...group.querySelectorAll("button:last-child")].map((button) => {
            const text = document.createRange();
            text.selectNodeContents(button);
            const rect = button.getBoundingClientRect();
            return {
              end: group.getBoundingClientRect().right - rect.right,
              overflow: button.scrollWidth - button.clientWidth,
              clipped: text.getBoundingClientRect().height > rect.height + 1,
            };
          });
        });
        expect(edges.length).toBeGreaterThanOrEqual(4);
        for (const edge of edges) {
          expect(Math.abs(edge.end - 8)).toBeLessThanOrEqual(0.5);
          expect(edge.overflow).toBeLessThanOrEqual(1);
          expect(edge.clipped).toBe(false);
        }
      }
    }
  } finally {
    await page.close();
  }
}, 30_000);

test("Docs gives the phone preview toolbar readable controls and the page its own color scheme", async () => {
  assert(browser);
  const page = await browser.newPage({
    viewport: { width: 320, height: 810 },
    colorScheme: "light",
    reducedMotion: "reduce",
  });
  try {
    for (const theme of ["dark", "light"]) {
      await page.goto(
        `${origin}/iframe.html?viewMode=docs&id=alexgorbatchev-shadcn-components-overlays-formdialog--docs&globals=theme:${theme}`,
      );
      const reload = page.getByRole("button", { name: "Reload story" }).first();
      await reload.waitFor();
      await page.evaluate(() => document.fonts.ready);
      expect(await page.evaluate(() => getComputedStyle(document.documentElement).colorScheme)).toBe(theme);
      const box = await reload.boundingBox();
      assert(box);
      const [surface, , border] = await pixelsIn(page, {
        x: Math.round(box.x) - 2,
        y: Math.round(box.y + box.height / 2),
        width: 3,
        height: 1,
      });
      expect(contrast(surface!, border!)).toBeGreaterThanOrEqual(minimumBoundaryContrast);
      const required = page.locator('.docblock-argstable td:first-child [title="Required"]').first();
      await required.scrollIntoViewIfNeeded();
      const marker = await required.boundingBox();
      assert(marker);
      const sample = await pixelsIn(page, {
        x: Math.floor(marker.x),
        y: Math.floor(marker.y),
        width: Math.ceil(marker.width),
        height: Math.ceil(marker.height),
      });
      expect(Math.max(...sample.map((pixel) => contrast(sample[0]!, pixel)))).toBeGreaterThanOrEqual(4.5);

      // The type spans the first two columns on phones. No column shadow should run through it.
      const cell = await page.locator(".docblock-argstable tbody td").first().boundingBox();
      assert(cell);
      const stripe = await pixelsIn(page, {
        x: Math.round(cell.x + cell.width) - 8,
        y: Math.floor(cell.y + cell.height) - 3,
        width: 16,
        height: 1,
      });
      expect(new Set(stripe.map((pixel) => pixel.join())).size).toBe(1);
    }
  } finally {
    await page.close();
  }
}, 20_000);

test("Docs keeps the two phone value columns together without a sliver of the description", async () => {
  assert(browser);
  const page = await browser.newPage({ viewport: { width: 320, height: 810 }, reducedMotion: "reduce" });
  try {
    await page.goto(`${origin}/iframe.html?viewMode=docs&id=alexgorbatchev-shadcn-components-layout-splitview--docs`);
    const region = page.getByRole("region", { name: "Component properties" });
    const row = region
      .getByRole("row")
      .filter({ has: page.getByRole("cell", { name: "storage", exact: true }) })
      .first();
    await row.waitFor();
    await page.evaluate(() => document.fonts.ready);
    for (const width of [320, 390, 575]) {
      await page.setViewportSize({ width, height: 810 });
      const edges = await row.evaluate((el) => {
        const [name, description, defaultCell, control] = el.querySelectorAll("td");
        control!.scrollIntoView({ block: "center", inline: "end", behavior: "instant" });
        const view = el.closest('[aria-label="Component properties"]')!.getBoundingClientRect();
        return [
          ...(innerWidth < 480
            ? [
                view.left - name!.firstElementChild!.getBoundingClientRect().left,
                name!.firstElementChild!.getBoundingClientRect().bottom -
                  defaultCell!.firstElementChild!.getBoundingClientRect().top,
              ]
            : []),
          description!.firstElementChild!.getBoundingClientRect().right - view.left,
          view.left - defaultCell!.getBoundingClientRect().left,
          control!.getBoundingClientRect().right - view.right,
        ];
      });
      expect(Math.max(...edges)).toBeLessThanOrEqual(1);
    }
  } finally {
    await page.close();
  }
}, 20_000);

test("Docs distinguishes an unset radio group from an explicit choice", async () => {
  assert(browser);
  const page = await browser.newPage({ viewport: { width: 320, height: 810 }, reducedMotion: "reduce" });
  try {
    await page.goto(
      `${origin}/iframe.html?viewMode=docs&id=alexgorbatchev-shadcn-components-assistant-ui-elements-states-settings-optionlist--docs`,
    );
    const pick = page.getByRole("radio", { name: "embedded", exact: true }).first();
    await pick.waitFor();
    const row = page
      .getByRole("row")
      .filter({ has: page.getByRole("radio", { name: "embedded", exact: true }) })
      .first();
    expect(await row.ariaSnapshot()).toContain("No override");
    await pick.check();
    await page.locator('input[value="embedded"]:checked').first().waitFor();
    expect(await row.ariaSnapshot()).not.toContain("No override");
  } finally {
    await page.close();
  }
}, 20_000);

test("Docs describes theme and storage defaults without printing their implementations", async () => {
  assert(browser);
  const page = await browser.newPage({ reducedMotion: "reduce" });
  page.setDefaultTimeout(8000);
  try {
    for (const [component, property, summary] of [
      ["assistant-ui-elements-code-diffs-shikihighlighter", "theme", "Theme tokens"],
      ["layout-splitview", "storage", "Local storage"],
    ] as const) {
      await page.goto(`${origin}/iframe.html?viewMode=docs&id=alexgorbatchev-shadcn-components-${component}--docs`);
      const row = page
        .locator(".docblock-argstable tbody tr")
        .filter({
          has: page.locator("td:first-child", { hasText: new RegExp(`^${property}$`, "i") }),
        })
        .first();
      await row.waitFor();
      await page.evaluate(() => document.fonts.ready);
      for (const width of [320, 1152]) {
        await page.setViewportSize({ width, height: 844 });
        const cell = row.getByRole("cell").nth(2);
        expect(await cell.evaluate((el) => el.scrollWidth - el.clientWidth)).toBeLessThanOrEqual(1);
        expect((await cell.innerText()).trim()).toBe(summary);
        expect(await row.evaluate((element) => element.getBoundingClientRect().height)).toBeLessThan(200);
      }
    }
  } finally {
    await page.close();
  }
}, 25_000);

test("Docs keeps icon defaults and their expanded code clear of neighboring controls", async () => {
  assert(browser);
  const page = await browser.newPage({ viewport: { width: 320, height: 810 }, reducedMotion: "reduce" });
  page.setDefaultTimeout(8000);
  try {
    await page.goto(
      `${origin}/iframe.html?viewMode=docs&id=alexgorbatchev-shadcn-components-overlays-formdialog--docs`,
    );
    const table = page.locator(".docblock-argstable").first();
    const trigger = table.getByRole("button", { name: /CheckIcon/ }).first();
    const popup = page.getByRole("dialog", { name: "Arg value details" });
    await trigger.waitFor();
    await page.evaluate(() => document.fonts.ready);
    for (const width of [320, 390]) {
      await page.setViewportSize({ width, height: 810 });
      const overflow = await table
        .locator("td:nth-child(4)")
        .evaluateAll((cells) => Math.max(...cells.map((cell) => cell.scrollWidth - cell.clientWidth)));
      expect(overflow).toBeLessThanOrEqual(1);
      await trigger.focus();
      const gap = await trigger.evaluate(
        (button) => button.closest("td")!.getBoundingClientRect().right - button.getBoundingClientRect().right,
      );
      expect(gap).toBeGreaterThanOrEqual(3);
      await trigger.press("Enter");
      await popup.locator("pre").filter({ hasText: "CheckIcon" }).waitFor();
      const close = popup.getByRole("button", { name: "Close" });
      const bounds = await close.boundingBox();
      assert(bounds);
      const clearance = await popup.locator("pre > div").evaluate((code, button) => {
        const range = document.createRange();
        range.selectNodeContents(code);
        const right = Math.max(
          ...[...range.getClientRects()]
            .filter((rect) => rect.width > 0 && rect.top < button.y + button.height && rect.bottom > button.y)
            .map((rect) => rect.right),
        );
        return button.x - right;
      }, bounds);
      expect(Number.isFinite(clearance)).toBe(true);
      expect(clearance).toBeGreaterThanOrEqual(4);
      await page.keyboard.press("Escape");
      await popup.waitFor({ state: "hidden" });
      await trigger.and(page.locator(":focus")).waitFor();
    }
  } finally {
    await page.close();
  }
}, 25_000);

test("Docs keeps wide controls inside the table on small and large screens", async () => {
  if (!browser) throw new Error("Preview browser was not started");
  const page = await browser.newPage({ reducedMotion: "reduce" });
  page.setDefaultTimeout(10_000);
  try {
    for (const [component, width] of [
      ["forms-input", 320],
      ["forms-input", 390],
      ["actions-button", 320],
      ["actions-button", 390],
      ["data-display-imagecomparison", 1152],
      ["layout-pageheader", 1152],
    ] as const) {
      await page.setViewportSize({ width, height: 844 });
      await page.goto(`${origin}/iframe.html?viewMode=docs&id=alexgorbatchev-shadcn-components-${component}--docs`);
      const table = page.locator(".docblock-argstable");
      await table.getByRole("cell").first().waitFor();
      await page.evaluate(() => document.fonts.ready);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
      expect(await table.innerText()).not.toMatch(/data:image|\$\$typeof/);
      if (component === "data-display-imagecomparison") {
        for (const label of ["Before", "After"]) {
          const property = table.getByRole("row").filter({ hasText: `${label.toLowerCase()}Label` });
          expect(await property.getByRole("textbox").inputValue()).toBe(label);
        }
      }
      const hint = page.getByText("Scroll sideways to see all columns");
      if (width <= 390) {
        await hint.waitFor();
        const button = component === "actions-button";
        const top = await table.boundingBox();
        const caption = await hint.boundingBox();
        if (!top || !caption) throw new Error("Missing table caption");
        expect(top.y - caption.y - caption.height).toBeLessThanOrEqual(16);
        const names = table.locator("tbody td:first-child").filter({
          hasText: button ? /^focusableWhenDisabled$/ : /^(placeholder|onChange|analytics|onValueChange|defaultValue)$/,
        });
        expect(await names.count()).toBe(button ? 1 : 5);
        const inset = await table.evaluate((element) => {
          const textStart = (selector: string) => {
            const cell = element.querySelector(selector)!;
            const range = document.createRange();
            range.selectNodeContents(document.createTreeWalker(cell, NodeFilter.SHOW_TEXT).nextNode()!);
            return range.getBoundingClientRect().left;
          };
          return Math.abs(textStart("thead th") - textStart("tbody td"));
        });
        expect(inset).toBeLessThanOrEqual(1);
        for (const cell of await names.all()) {
          const lines = await cell.evaluate((element) => {
            const range = document.createRange();
            const text = document.createTreeWalker(element, NodeFilter.SHOW_TEXT).nextNode()!;
            range.selectNodeContents(text);
            return range.getClientRects().length;
          });
          expect(lines).toBe(1);
        }
        {
          const signature = table
            .getByRole("row")
            .filter({ hasText: button ? /^render/ : /^onValueChange/ })
            .locator("td:nth-child(2)");
          const fragments = await signature.evaluate(
            (cell, token) => {
              const text = document.createTreeWalker(cell, NodeFilter.SHOW_TEXT);
              while (text.nextNode()) {
                const node = text.currentNode;
                const start = node.textContent!.indexOf(token);
                if (start < 0) continue;
                const range = document.createRange();
                range.setStart(node, start);
                range.setEnd(node, start + token.length);
                return range.getClientRects().length;
              }
              throw new Error("Missing type " + token);
            },
            button ? "HTMLProps" : "isPropagationAllowed:",
          );
          expect(fragments).toBe(1);
        }
        const viewport = page.getByRole("region", { name: "Component properties" });
        const visible = await viewport.boundingBox();
        const description = await table.getByRole("columnheader", { name: "Description" }).boundingBox();
        if (!visible || !description) throw new Error("Missing properties table");
        expect(description.x + description.width).toBeLessThanOrEqual(visible.x + visible.width);
        await viewport.focus();
        await page.keyboard.press("ArrowRight");
        await page.waitForFunction(() => document.querySelector('[aria-label="Component properties"]')!.scrollLeft > 0);
      } else {
        expect(await hint.isVisible()).toBe(false);
      }
      const reset = page.getByRole("button", { name: "Reset controls", exact: true });
      await reset.scrollIntoViewIfNeeded();
      expect(await page.evaluate(() => window.scrollX)).toBe(0);
      const heading = await table.getByRole("columnheader", { name: "Control", exact: true }).boundingBox();
      const icon = await reset.boundingBox();
      if (!heading || !icon) throw new Error("Missing Docs controls header");
      expect(icon.x).toBeGreaterThan(heading.x);
      expect(icon.x + icon.width).toBeLessThanOrEqual(heading.x + heading.width);
      await reset.click();
    }
  } finally {
    await page.close();
  }
}, 45_000);

test("standalone native thread renders and accepts its composer draft", async () => {
  await checkStory(
    "alexgorbatchev-shadcn-components-assistant-ui-native-conversations-thread--bottom-composer",
    async (page) => {
      const input = page.getByRole("textbox", { name: "Message input" });
      await input.waitFor();
      await page.waitForFunction(() => document.querySelector("textarea")?.value === "Keep the composer docked");
      expect(await input.inputValue()).toBe("Keep the composer docked");
      await page.getByRole("button", { name: "Send Message" }).click();
      await page.getByText("Ready to help.", { exact: true }).waitFor();
    },
  );
}, 30_000);

test("standalone audio preview plays and pauses after browser input", async () => {
  await checkStory("alexgorbatchev-shadcn-components-media-audioplayer--playback", async (page) => {
    await page.getByRole("button", { name: "Play Narration" }).click();
    await page.getByRole("button", { name: "Pause Narration" }).click();
    await page.getByRole("button", { name: "Play Narration" }).waitFor();
  });
}, 30_000);

test("standalone voice orb preview renders its accessible GPU surface", async () => {
  await checkStory(
    "alexgorbatchev-shadcn-components-assistant-ui-elements-media-voice-voiceorb--default",
    async (page) => {
      await page.getByRole("img", { name: "Voice activity: idle" }).waitFor();
    },
  );
}, 30_000);

test("dock examples keep the chosen width during the example and start fresh on reload", async () => {
  for (const story of ["dock", "dock-opens-at-default-width"]) {
    await checkStory(`alexgorbatchev-shadcn-components-layout-splitview--${story}`, async (page) => {
      await waitForStory(page);
      await page.reload();
      await waitForStory(page);
    });
  }
}, 20_000);

test("Previous keeps its focus edge when pressing Enter returns to page one", async () => {
  await checkStory("alexgorbatchev-shadcn-components-navigation-pagination--default", async (page) => {
    await page.setViewportSize({ width: 320, height: 540 });
    await waitForStory(page);
    await page.getByRole("link", { name: "2", exact: true }).click();
    await page.keyboard.press("Shift+Tab");
    await page.keyboard.press("Shift+Tab");
    const previous = page.getByRole("link", { name: "Go to previous page" });
    await page.keyboard.press("Enter");
    expect(await previous.getAttribute("aria-disabled")).toBe("true");
    expect(await previous.evaluate((link) => link.matches(":focus-visible"))).toBe(true);
    const rect = await previous.boundingBox();
    assert(rect);
    const x = Math.round(rect.x + rect.width / 2);
    const y = Math.round(rect.y);
    // The edge is the control's border, or one pixel outside a border that keeps its own colour.
    const [backdrop, outer, border] = await pixelsIn(page, { x, y: y - 2, width: 1, height: 3 });
    const edge = Math.max(contrast(outer!, backdrop!), contrast(border!, backdrop!));
    expect(edge).toBeGreaterThanOrEqual(minimumBoundaryContrast);
  });
});

test("the comparison names the temporary image and fits the phone preview to its image", async () => {
  assert(browser);
  const page = await browser.newPage({ reducedMotion: "reduce", viewport: { width: 575, height: 800 } });
  try {
    await page.goto(
      `${origin}/iframe.html?viewMode=docs&id=alexgorbatchev-shadcn-components-data-display-imagecomparison--docs`,
    );
    const demo = page.locator(".docs-story").first();
    const hold = demo.getByRole("button", { name: "Hold to show before" });
    await hold.waitFor();
    expect(await hold.innerText()).toBe("Hold to show before");
    await page.setViewportSize({ width: 320, height: 740 });
    const image = demo.locator('[data-slot="image-comparison-after"]').first();
    await image.waitFor();
    await page.waitForFunction(
      (node) => node && node.getBoundingClientRect().width <= 240,
      await image.elementHandle(),
    );
    const stage = await demo.locator('[data-slot="image-comparison-stage"]').boundingBox();
    const frame = await image.boundingBox();
    assert(stage && frame);
    expect(frame.width).toBeGreaterThan(210);
    expect(frame.y - stage.y).toBeLessThan(48);
  } finally {
    await page.close();
  }
}, 20_000);
