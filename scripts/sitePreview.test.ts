import { strict as assert } from "node:assert";
import { rm } from "node:fs/promises";
import { afterAll, beforeAll, expect, test } from "bun:test";
import { chromium, type Browser, type Page } from "playwright";
import type { StoryIndex } from "storybook/internal/types";
import manifest from "../package.json";
import { runConsumerCommand } from "./__tests__/helpers";
import { createTestDirectory } from "./createTestDirectory";
import type { StoryReference } from "./llm-docs/types";
import type { ICatalog, IComponentReference } from "./site/types";

let server: ReturnType<typeof Bun.serve> | undefined;
let browser: Browser | undefined;
let base: string;
const directory = ".tmp/site";
const buttonId = "alexgorbatchev-shadcn-components-actions-button";

beforeAll(async () => {
  server = Bun.serve({
    hostname: "127.0.0.1",
    port: 0,
    development: false,
    routes: { "/shadcn/*": { dir: directory } },
  });
  base = new URL("/shadcn/", server.url).href;
  browser = await chromium.launch();
});

afterAll(async () => {
  await browser?.close();
  await server?.stop(true);
});

async function check(
  path: string,
  run: (page: Page) => Promise<void>,
  { javaScriptEnabled = true, redirectTo }: { javaScriptEnabled?: boolean; redirectTo?: string } = {},
): Promise<void> {
  assert(browser);
  const page = await browser.newPage({
    javaScriptEnabled,
    reducedMotion: "reduce",
    permissions: ["clipboard-read", "clipboard-write"],
  });
  page.setDefaultTimeout(10_000);
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("response", (response) => {
    if (response.status() >= 400) errors.push(`${response.status()} ${response.url()}`);
  });
  try {
    await page.goto(base + path, { waitUntil: redirectTo ? "commit" : "load" });
    if (redirectTo) await page.waitForURL(base + redirectTo, { waitUntil: "commit" });
    await run(page);
    expect(errors).toEqual([]);
  } finally {
    await page.close();
  }
}

async function copy(page: Page, label: string): Promise<string> {
  await page.evaluate(() => navigator.clipboard.writeText(""));
  await page.getByRole("button", { name: label, exact: true }).click();
  await page.waitForFunction(async () => Boolean(await navigator.clipboard.readText()));
  return page.evaluate(() => navigator.clipboard.readText());
}

async function checkWidth(page: Page): Promise<void> {
  const viewport = page.viewportSize();
  assert(viewport);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(viewport.width);
}

async function checkAccessibility(page: Page): Promise<void> {
  await page.addScriptTag({ path: require.resolve("axe-core/axe.min.js") });
  const violations = await page.evaluate(async () => {
    const results = await window.axe.run(document, {
      iframes: false,
      runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"] },
    });
    return results.violations.map((row) => ({ id: row.id, targets: row.nodes.map((node) => node.target) }));
  });
  expect(violations).toEqual([]);
}

test("the static catalog links every built story to matching HTML, JSON and Markdown", async () => {
  const catalog: ICatalog = await (await fetch(base + "catalog.json")).json();
  const index: StoryIndex = await (await fetch(base + "storybook/index.json")).json();
  expect(await (await fetch(base + "index.json")).json()).toEqual(index);
  const stories = Object.values(index.entries).filter((item) => item.type === "story");
  const imports = new Set(stories.map((story) => story.importPath));
  expect(catalog.components.length).toBe(imports.size);
  expect(new Set(catalog.components.map((entry) => entry.path)).size).toBe(imports.size);
  expect(catalog.components.reduce((sum, entry) => sum + entry.exampleCount, 0)).toBe(stories.length);
  expect(await (await fetch(base + "llms.txt")).text()).toBe(await Bun.file("llms.txt").text());
  expect(await (await fetch(base + "llms/setup.md")).text()).toBe(await Bun.file("llms/setup.md").text());
  const thread = catalog.components.find(
    (entry) => entry.name === "Thread" && entry.category.startsWith("assistant-ui/native/"),
  );
  assert(thread);
  expect(thread.install).toContain("@assistant-ui/react@");
  expect(thread.stylesheet).toContain("assistant-ui/markdown.css");
  const approval = catalog.components.find((entry) => entry.name === "ApprovalCard");
  assert(approval);
  expect(approval.import).toContain("/assistant-ui/approval-card");
  expect(approval.install).toBeUndefined();
  for (const entry of catalog.components) {
    const html = await Bun.file(`${directory}/${entry.path}index.html`).text();
    expect(html).toContain(`<h1>${entry.name}</h1>`);
    expect(html).toContain(`rel="canonical" href="${new URL(entry.path, manifest.homepage)}"`);
    expect(html).toContain(`${entry.markdown}"`);
    expect(html).toContain(`${entry.json}"`);
    const reference: IComponentReference = await Bun.file(`${directory}/${entry.json}`).json();
    expect(reference.version).toBe(catalog.version);
    expect(reference.examples).toHaveLength(entry.exampleCount);
    for (const example of reference.examples) {
      const id = example.storybook.split("/story/")[1];
      expect(index.entries[id].type).toBe("story");
      expect(example.path).toBe(`${entry.path}?example=${id.split("--")[1]}`);
    }
    const markdown = await Bun.file(`${directory}/${entry.markdown}`).text();
    expect(markdown).toContain(`](${reference.source})`);
    expect(html).toContain(`href="${reference.source}"`);
    expect(markdown).toBe(await Bun.file(entry.markdown).text());
    const docs = index.entries[entry.storybook.split("/docs/")[1]];
    expect(docs.type).toBe("docs");
    expect(markdown).toContain(`Story: ${docs.title}\n`);
    for (const [, path] of entry.stylesheet?.matchAll(/@import "@alexgorbatchev\/shadcn\/([^"]+)"/g) ?? []) {
      expect(await Bun.file(`dist/${path}`).exists(), path).toBe(true);
    }
  }
}, 30_000);

test("a composed React example lists the styles and peers of its supporting parts", async () => {
  const catalog: ICatalog = await (await fetch(base + "catalog.json")).json();
  const selector = catalog.components.find((entry) => entry.name === "ModelSelectorRoot");
  assert(selector);
  expect(selector.install).toContain("cmdk@");
  expect(selector.stylesheet).toContain("/sources/assistant-ui/model-selector-trigger.css");
  expect(selector.stylesheet).toContain("/sources/assistant-ui/model-selector-content.css");
});

test("every copyable React example compiles against the package's public declarations", async () => {
  const references: StoryReference[] = await Bun.file(".cache/story-references.json").json();
  const folder = await createTestDirectory("documentation-examples");
  try {
    const examples = references.flatMap(({ category, name, examples }) =>
      Object.entries(examples)
        .filter(([, example]) => example.kind === "component")
        .map(([key, { code }]) => Bun.write(`${folder}/${category}/${name}/${key}.tsx`, code)),
    );
    expect(examples.length).toBeGreaterThan(0);
    await Promise.all(examples);
    await Bun.write(
      `${folder}/tsconfig.json`,
      JSON.stringify({
        compilerOptions: {
          target: "esnext",
          module: "esnext",
          moduleResolution: "bundler",
          jsx: "react-jsx",
          strict: true,
          skipLibCheck: true,
          noEmit: true,
        },
      }),
    );
    await runConsumerCommand(["node_modules/.bin/tsc", "--project", folder], process.cwd());
  } finally {
    await rm(folder, { recursive: true, force: true });
  }
}, 60_000);

test("the home, guide, catalog and public imports are readable without JavaScript", async () => {
  await check(
    "",
    async (page) => {
      expect(await page.getByRole("button", { name: /Search docs/ }).count()).toBe(0);
      await page.getByRole("link", { name: "Get started" }).click();
      expect(page.url()).toBe(base + "docs/");
      const guide = await page.getByRole("main").innerText();
      expect(guide).toContain(
        `bun add @alexgorbatchev/shadcn @base-ui/react@${manifest.peerDependencies["@base-ui/react"].replace(/^\^/, "")}`,
      );
      expect(guide).toContain("Base UI 1.10.0 includes the dialog focus fix.");
      const patch = page.getByRole("link", { name: "focus patch" });
      expect(await patch.count()).toBe(1);
      const download = page.waitForEvent("download");
      await patch.click();
      const file = await download;
      expect(await page.getByRole("main").innerText()).toContain(file.suggestedFilename());
      expect(await Bun.file(await file.path()).text()).toBe(
        await Bun.file("patches/@base-ui%2Freact@1.9.0.patch").text(),
      );
      await page.getByRole("link", { name: "Browse components" }).click();
      expect(await page.getByRole("searchbox").count()).toBe(0);
      await page.getByRole("link", { name: "Calendar", exact: true }).click();
      const text = await page.getByRole("main").innerText();
      expect(text).toContain('import { Calendar } from "@alexgorbatchev/shadcn/calendar";');
      expect(text).toContain("bun add @daypicker/react");
      expect(
        await page.getByRole("link", { name: "Markdown", exact: true }).evaluate((link) => link.getAttribute("href")),
      ).toEndWith("llms/components/dates/Calendar.md");
    },
    { javaScriptEnabled: false },
  );
}, 20_000);

test("navigation retains the saved palette before the app bundle arrives", async () => {
  await check("", async (page) => {
    await page.getByRole("button", { name: /Search docs/, disabled: false }).waitFor();
    const picker = page.getByRole("combobox", { name: "Design preset" });
    expect(await picker.innerText()).toBe("Default");
    await picker.click();
    await page.getByRole("option", { name: "Blueprint" }).click();
    await page.getByRole("button", { name: "Toggle color scheme" }).click();
    const background = () => page.locator("body").evaluate((body) => getComputedStyle(body).backgroundColor);
    const selected = await background();
    await page.route("**/assets/main-*.js", (route) => route.abort());
    await page.getByRole("link", { name: "For agents" }).click();
    await page.getByRole("heading", { name: "For agents", level: 1 }).waitFor();
    expect(await background()).toBe(selected);
    await page.unroute("**/assets/main-*.js");
    await page.reload();
    await page.getByRole("button", { name: /Search docs/, disabled: false }).waitFor();
    expect(await background()).toBe(selected);
    await page.getByRole("link", { name: /shadcn home/ }).click();
    await picker.getByText("Blueprint").waitFor();
    await picker.click();
    await page.getByRole("option", { name: "Default", exact: true }).click();
    await page.reload();
    await page.getByRole("button", { name: /Search docs/, disabled: false }).waitFor();
    expect(await picker.innerText()).toBe("Default");
    expect(await background()).not.toBe(selected);
  });
}, 20_000);

test("search stays beside the wordmark and its shortcut fits the button", async () => {
  await check("", async (page) => {
    const search = page.getByRole("button", { name: /Search docs/, disabled: false });
    await search.waitFor();
    await page.evaluate(() => document.fonts.ready);
    for (const width of [390, 521, 528, 760, 761, 767, 768, 951, 1050]) {
      await page.setViewportSize({ width, height: 920 });
      await checkWidth(page);
      const brand = await page.locator(".wordmark").boundingBox();
      const button = await search.boundingBox();
      assert(button && brand);
      expect(button.y).toBeLessThan(brand.y + brand.height);
      const key = await search.locator("kbd").boundingBox();
      if (key) expect(key.x + key.width).toBeLessThan(button.x + button.width);
    }
  });
}, 20_000);

test("the request chart paints a single tint beneath the curve while inspecting values", async () => {
  await check("", async (page) => {
    await page.setViewportSize({ width: 528, height: 920 });
    await page.getByRole("button", { name: "Touch", exact: true }).click();
    for (const days of [30, 7]) {
      await page.getByRole("button", { name: `${days}d`, exact: true }).click();
      const chart = page.getByRole("region", { name: `Daily requests over ${days} days` });
      const area = chart.locator(".recharts-area-area");
      await area.scrollIntoViewIfNeeded();
      await page.evaluate(() => document.fonts.ready);
      const lastDay = await chart.getByText("Jun 30", { exact: true }).boundingBox();
      const plot = await chart.locator(".recharts-surface").boundingBox();
      assert(lastDay && plot);
      expect(lastDay.x + lastDay.width).toBeLessThan(plot.x + plot.width);
      const box = await area.boundingBox();
      assert(box);
      await page.mouse.move(box.x + box.width * (1 - 4 / (days - 1)), box.y + 5);
      const tooltip = chart.locator("[data-slot=chart-tooltip]");
      await tooltip.getByText("Jun 26").waitFor();
      expect(await tooltip.innerText()).toContain("644");
      const paint = await area.evaluate((path) => {
        if (!(path instanceof SVGGeometryElement)) throw new Error("Expected an SVG area");
        const { x, y, height } = path.getBBox();
        const style = getComputedStyle(path);
        return {
          tinted: CSS.supports("color", style.fill) && Number(style.fillOpacity) > 0 && Number(style.fillOpacity) < 1,
          above: path.isPointInFill(new DOMPoint(x + 1, y + 1)),
          below: path.isPointInFill(new DOMPoint(x + 1, y + height - 1)),
        };
      });
      expect(paint).toEqual({ tinted: true, above: false, below: true });
    }
  });
}, 20_000);

test("the showcase changes the real chart, controls, date and palette and fits a phone", async () => {
  await check("", async (page) => {
    await page.getByRole("button", { name: /Search docs/, disabled: false }).waitFor();
    await checkAccessibility(page);
    await page.getByRole("button", { name: "7d" }).click();
    await page.getByRole("region", { name: "Daily requests over 7 days" }).waitFor();
    expect(await page.getByText("+8.7%").isVisible()).toBe(true);
    const toggle = page.getByRole("switch", { name: "Mentions" });
    await toggle.click();
    expect(await toggle.isChecked()).toBe(false);
    await page.getByRole("slider", { name: "Notification volume" }).press("ArrowRight");
    await page.getByText("66%").waitFor();
    await page.getByRole("button", { name: "Go to the Next Month" }).click();
    await page.getByText("July 2026").waitFor();
    await page.getByRole("button", { name: "Compact" }).click();
    const compact = await toggle.boundingBox();
    await page.getByRole("button", { name: "Touch" }).click();
    const touch = await toggle.boundingBox();
    assert(compact && touch);
    expect(touch.height).toBeGreaterThan(compact.height);
    const color = () =>
      page.getByRole("link", { name: "Get started" }).evaluate((link) => getComputedStyle(link).backgroundColor);
    const accent = await color();
    await page.getByRole("combobox", { name: "Design preset" }).click();
    await page.getByRole("option", { name: "Blueprint" }).click();
    expect(await color()).not.toBe(accent);
    const background = () => page.locator("body").evaluate((body) => getComputedStyle(body).backgroundColor);
    const light = await background();
    await page.getByRole("button", { name: "Toggle color scheme" }).click();
    expect(await background()).not.toBe(light);
    await page.reload();
    await page.getByRole("combobox", { name: "Design preset" }).getByText("Blueprint").waitFor();
    await page.setViewportSize({ width: 390, height: 844 });
    await checkWidth(page);
    await checkAccessibility(page);
    await page.getByRole("link", { name: "Browse components" }).click();
    const filter = page.getByRole("searchbox", { name: "Filter components" });
    await filter.fill("no matching component");
    await page.getByText(/No matching components/).waitFor();
    await filter.fill("date range picker");
    await page.getByRole("link", { name: /DatePicker.*DateRangePicker/ }).click();
    await page.getByRole("heading", { name: "DatePicker", level: 1 }).waitFor();
    expect(await page.getByRole("main").innerText()).toContain("DateRangePicker");
    await checkWidth(page);
  });
}, 30_000);

test("embedded theme controls restore their selections and the rendered palette after reload", async () => {
  const story = "storybook/iframe.html?viewMode=story&embed=true&id=alexgorbatchev-shadcn-components-providers-";
  await check(story + "themeprovider--preset-picker", async (page) => {
    const picker = page.getByRole("combobox", { name: "Theme" });
    await picker.getByText("Tokyo Night").waitFor();
    await picker.click();
    await page.getByRole("option", { name: "Nord" }).click();
    await page.reload();
    await picker.getByText("Nord").waitFor();
    await page.locator('html[data-theme-preset="nord"]').waitFor();
  });
  await check(story + "themetoggle--icons", async (page) => {
    await page.getByRole("button", { name: "Light theme" }).click();
    await page.reload();
    await page.getByRole("button", { name: "Light theme", pressed: true }).waitFor();
    await page.locator('html[data-theme="light"]').waitFor();
  });
}, 30_000);

test("live examples edit data, calculate prices, validate codes and link to their references", async () => {
  await check("", async (page) => {
    await page.getByRole("button", { name: /Search docs/, disabled: false }).waitFor();
    const catalog: ICatalog = await (await fetch(base + "catalog.json")).json();
    const paths = new Set(catalog.components.map(({ path }) => path));
    const samples = page.getByRole("heading", { level: 3 }).getByRole("link");
    expect(await samples.count()).toBeGreaterThanOrEqual(12);
    for (const link of await samples.all()) expect(paths.has((await link.getAttribute("href")) ?? "")).toBe(true);

    await page.getByRole("button", { name: "Add member" }).click();
    const dialog = page.getByRole("dialog", { name: "Add team member" });
    await dialog.getByRole("textbox", { name: "Name" }).fill("Lou West");
    await dialog.getByRole("button", { name: "Add member" }).click();
    const filter = page.getByRole("searchbox", { name: "Filter members" });
    await filter.fill("Lou");
    const role = page.getByRole("combobox", { name: "Role for Lou West" });
    await role.click();
    await page.getByRole("option", { name: "Editor" }).click();
    await filter.clear();
    expect(await role.innerText()).toContain("Editor");

    await page.getByRole("checkbox", { name: "Publish release" }).check();
    expect(await page.getByRole("progressbar", { name: "Release progress" }).getAttribute("aria-valuenow")).toBe("3");
    await page.getByRole("textbox", { name: "Accent hex" }).fill("334455");
    expect(await copy(page, "Copy hex color")).toBe("#334455");
    await page.getByRole("tab", { name: "Signups" }).click();
    const signups = page.getByRole("tabpanel", { name: "Signups" });
    expect(await signups.getByRole("meter", { name: "Search" }).getAttribute("aria-valuenow")).toBe("217");
    await page.getByRole("radio", { name: /Business/ }).check();
    await page.getByRole("button", { name: "Add seat" }).click();
    await page.getByText("$96", { exact: true }).waitFor();

    await page.getByRole("radio", { name: "5 stars" }).click();
    await page.getByRole("textbox", { name: "Review" }).fill("Clear keyboard focus");
    await page.getByRole("button", { name: "Preview review" }).click();
    await page.getByText("Clear keyboard focus", { exact: true }).waitFor();
    await page.getByRole("button", { name: "Edit review" }).click();
    expect(await page.getByRole("textbox", { name: "Review" }).inputValue()).toBe("Clear keyboard focus");
    await page.getByRole("button", { name: "404" }).click();
    expect(JSON.parse(await copy(page, "Copy response"))).toMatchObject({ status: 404 });
    const code = page.getByRole("textbox", { name: "Pairing code" });
    await code.fill("1234");
    await page.getByText("Incorrect code").waitFor();
    await code.fill("2846");
    await page.getByText("Device paired").waitFor();
    await page.getByRole("button", { name: "New code" }).click();
    expect(await code.inputValue()).toBe("");
    await page.getByRole("button", { name: "Where are the examples?" }).click();
    await page.getByRole("link", { name: "Kitchen sink" }).waitFor();
    await page.getByRole("button", { name: "Touch", exact: true }).click();
    for (const width of [1024, 768, 390, 320]) {
      await page.setViewportSize({ width, height: 780 });
      await checkWidth(page);
    }
  });
}, 40_000);

test("demo chat replies locally, preserves the conversation, and resets on a phone", async () => {
  await check("", async (page) => {
    await page.getByRole("button", { name: /Search docs/, disabled: false }).waitFor();
    const requests: string[] = [];
    page.on("request", (request) => {
      if (["xhr", "fetch"].includes(request.resourceType())) requests.push(request.url());
    });
    const launcher = page.getByRole("button", { name: "Open demo chat" });
    await launcher.click();
    const chat = page.getByRole("dialog", { name: "AI assistant" });
    const input = chat.getByRole("textbox", { name: "Message" });
    await chat.getByRole("button", { name: "How do I install it?" }).click();
    await chat.getByRole("link", { name: "Installation guide" }).waitFor();
    await input.fill("Where can I find the slider?");
    await input.press("Enter");
    const link = chat.getByRole("link", { name: "Slider" });
    await link.waitFor();
    expect(await link.getAttribute("href")).toBe("components/forms/slider/");
    await input.fill("How about the color picker?");
    await input.press("Enter");
    await chat.getByRole("link", { name: "ColorPicker" }).waitFor();
    await input.press("Escape");
    await chat.waitFor({ state: "hidden" });
    expect(await launcher.evaluate((button) => document.activeElement === button)).toBe(true);
    await page.setViewportSize({ width: 360, height: 600 });
    await launcher.click();
    await link.waitFor();
    await input.fill("x".repeat(250));
    await chat.getByRole("button", { name: "Send" }).click();
    await chat.getByRole("link", { name: "Browse components" }).waitFor();
    await checkWidth(page);
    await checkAccessibility(page);
    expect(requests).toEqual([]);
    await chat.getByRole("button", { name: "Clear chat" }).click();
    expect(await link.count()).toBe(0);
    await chat.getByRole("button", { name: "Show me charts" }).click();
    await chat.getByRole("link", { name: "Chart" }).click();
    expect(page.url()).toBe(base + "components/data-display/chart/");
  });
}, 35_000);

test("keyboard search opens an interactive example with code, imports and the agent reference", async () => {
  await check("", async (page) => {
    await page.getByRole("button", { name: /Search docs/, disabled: false }).waitFor();
    await page.keyboard.press("Control+k");
    const search = page.getByRole("combobox", { name: "Search documentation" });
    await search.fill("Button");
    await search.press("Enter");
    await page.waitForURL(base + "components/actions/button/");
    const frame = page.frameLocator("iframe");
    const save = frame.getByRole("button", { name: "Save changes" });
    await save.waitFor();
    expect(await save.locator("svg").isVisible()).toBe(true);
    // A tooltip still at its desktop coordinates must not widen the page before it repositions.
    const resize = await page.evaluateHandle(() => ({
      overflow: new Promise<number>((resolve) => {
        window.addEventListener("resize", () => resolve(document.documentElement.scrollWidth - innerWidth), {
          once: true,
        });
      }),
    }));
    await page.getByRole("tab", { name: "Code" }).click();
    const snippet = await copy(page, "Copy Default");
    await page.locator('[data-slot="tooltip-content"]').filter({ hasText: "Copied" }).waitFor();
    const desktop = page.viewportSize()!;
    await page.setViewportSize({ width: 390, height: 844 });
    expect(await resize.evaluate((event) => event.overflow)).toBe(0);
    await resize.dispose();
    const example = page.getByRole("tabpanel", { name: "Code" }).locator("pre");
    const dimensions = await example.evaluate((block) => {
      const line = parseFloat(getComputedStyle(block).lineHeight);
      const range = document.createRange();
      range.selectNodeContents(block.querySelector("code")!);
      return {
        lines: Math.round(range.getBoundingClientRect().height / line),
        overflow: document.documentElement.scrollWidth - innerWidth,
      };
    });
    expect(dimensions.overflow).toBe(0);
    expect(dimensions.lines).toBe(snippet.trimEnd().split("\n").length);
    const thumb = page.getByRole("tabpanel", { name: "Code" }).locator('[data-slot="scroll-area-thumb"]');
    await thumb.waitFor({ timeout: 3_000 });
    const start = (await thumb.boundingBox())!.x;
    await example.focus();
    await page.keyboard.press("ArrowRight");
    await page.waitForFunction((block) => block && block.scrollLeft > 0, await example.elementHandle());
    await page.waitForFunction(({ node, x }) => node && node.getBoundingClientRect().left > x, {
      node: await thumb.elementHandle(),
      x: start,
    });
    await page.setViewportSize(desktop);
    expect(snippet).toContain('import { Button } from "@alexgorbatchev/shadcn";');
    expect(snippet).toContain('import { SaveIcon } from "lucide-react";');
    expect(snippet).toContain('<SaveIcon aria-hidden data-icon="inline-start" />');
    expect(snippet).toContain("Save changes");
    const reference: IComponentReference = await (await fetch(new URL("reference.json", page.url()))).json();
    expect(reference.examples[0]).toMatchObject({ kind: "component", code: snippet });
    expect(reference.props.map((prop) => prop.name)).toContain("loading");
    await page.getByRole("tab", { name: "Preview" }).click();
    await page.getByRole("link", { name: "Props", exact: true }).click();
    expect(await page.getByRole("definition").allTextContents()).toContainEqual(
      expect.stringContaining("Shows a spinner"),
    );
    await page.getByRole("combobox", { name: "Example" }).click();
    await page.getByRole("option", { name: "With Icon", exact: true }).click();
    await frame.getByRole("button", { name: "Next" }).waitFor();
    expect(page.url()).toBe(base + "components/actions/button/?example=with-icon");
    await page.reload();
    await frame.getByRole("button", { name: "Next" }).waitFor();
    await page.getByRole("tab", { name: "Code" }).click();
    expect(await page.getByRole("tabpanel", { name: "Code" }).innerText()).toContain("ArrowRightIcon");
    expect(await copy(page, "Copy Import")).toBe('import { Button } from "@alexgorbatchev/shadcn";');
    expect(await copy(page, "Copy Markdown")).toBe(await Bun.file("llms/components/actions/Button.md").text());
    await page.getByRole("link", { name: "For agents" }).click();
    expect(await copy(page, "Copy URL for llms.txt")).toBe(base + "llms.txt");
  });
}, 30_000);

test("a shared export is searchable on mobile and identifies its containing reference", async () => {
  await check("components/", async (page) => {
    await page.setViewportSize({ width: 360, height: 800 });
    await page.getByRole("button", { name: /Search docs/ }).click();
    const search = page.getByRole("combobox", { name: "Search documentation" });
    await search.fill("DateRangePicker");
    await page.getByRole("option", { name: /DatePicker.*DateRangePicker/ }).waitFor();
    expect(await page.getByRole("option").count()).toBe(1);
    await search.fill("date range picker");
    await page.getByRole("option", { name: /DatePicker.*DateRangePicker/ }).click();
    await page.waitForURL(base + "components/dates/date-picker/");
    await page.frameLocator("iframe").getByRole("button", { name: "Appointment date" }).waitFor();
    await checkWidth(page);
    await checkAccessibility(page);
  });
}, 20_000);

test("the embedded control comparison lets a visitor introduce and correct a height mismatch", async () => {
  await check("components/forms/control-boundaries/?example=sibling-heights-are-reported", async (page) => {
    const frame = page.frameLocator("iframe");
    const toggle = frame.getByRole("button", { name: "Show different heights" });
    const height = (name: string) =>
      frame.getByRole("button", { name, exact: true }).evaluate((button) => button.getBoundingClientRect().height);
    await toggle.click();
    expect(await height("Close")).not.toBe(await height("Post comment"));
    await toggle.click();
    expect(await height("Close")).toBe(await height("Post comment"));
  });
}, 20_000);

test("an example designed for a desktop canvas stays within the embedded viewport", async () => {
  await check("components/layout/container/", async (page) => {
    const frame = page.frameLocator("iframe");
    await frame.getByRole("article", { name: "Article" }).waitFor();
    for (const width of [1280, 390]) {
      await page.setViewportSize({ width, height: 844 });
      const overflow = await frame.locator("html").evaluate((root) => root.scrollWidth - root.clientWidth);
      expect(overflow).toBe(0);
    }
  });
}, 20_000);

test.each([
  ["forms/event-form/", "form", "Edit event"],
  ["data-display/carousel/", "button", "Next slide"],
  ["data-display/virtual-table/", "table", "Items"],
  ["data-display/table-responsive/", "button", "Width 641"],
  ["messaging/message-scroller/?example=compact", "button", "Find missing reply"],
] as const)(
  "the %s example has usable controls on a phone",
  async (path, role, name) => {
    await check(`components/${path}`, async (page) => {
      await page.setViewportSize({ width: 390, height: 844 });
      const frame = page.frameLocator("iframe");
      const control = frame.getByRole(role, { name, exact: true });
      await control.waitFor({ state: "attached" });
      const size = await control.evaluate((el) => el.getBoundingClientRect().width);
      expect(size).toBeGreaterThan(20);
      const overflow = await frame.locator("html").evaluate((root) => root.scrollWidth - root.clientWidth);
      expect(overflow).toBe(0);
    });
  },
  20_000,
);

test("the example scrollbar tracks table width before the first scroll", async () => {
  await check("components/data-display/table-responsive/", async (page) => {
    await page.setViewportSize({ width: 390, height: 844 });
    const frame = page.frameLocator("iframe");
    const thumb = frame.locator('[data-slot="scroll-area-thumb"]').first();
    await thumb.waitFor();
    const initial = await thumb.evaluate((item) => item.getBoundingClientRect().width);
    await frame.getByRole("button", { name: "Width 641" }).click();
    const table = frame.getByRole("table", { name: "Primitive tracks" });
    const owner = table.getByRole("columnheader", { name: "Owner" });
    await owner.waitFor();
    // The thumb follows a resize observer, which a busy machine can run several frames later.
    const handle = await thumb.elementHandle();
    await page.waitForFunction(
      ({ item, expected }) => Math.abs((item?.getBoundingClientRect().width ?? 0) - expected) < 0.005 * expected,
      { item: handle, expected: (initial * 399) / 641 },
    );
    await owner.scrollIntoViewIfNeeded();
    expect(
      await owner.evaluate((cell) => cell.getBoundingClientRect().right <= document.documentElement.clientWidth),
    ).toBe(true);
    expect(await frame.locator("html").evaluate((root) => root.scrollWidth - root.clientWidth)).toBe(0);
  });
}, 20_000);

test("Storybook opens the interactive Kitchen Sink at the root", async () => {
  await check("storybook/", async (page) => {
    const canvas = page.frameLocator("#storybook-preview-iframe");
    await canvas.getByRole("heading", { level: 1, name: "Kitchen Sink" }).waitFor();
    expect(new URL(page.url()).searchParams.get("path")).toStartWith("/story/");
    expect(await page.getByRole("region", { name: "Addon panel" }).isVisible()).toBe(false);
    await page.getByRole("button", { name: "Design preset Default", exact: true }).click();
    await page.getByRole("option", { name: "shadcn (Neutral)" }).click();
    await page.getByRole("button", { name: /Design preset shadcn/ }).waitFor();

    await page.setViewportSize({ width: 320, height: 720 });
    const density = page.getByRole("button", { name: /Component density/ });
    expect(await density.evaluate((button) => button.getBoundingClientRect().right <= window.innerWidth)).toBe(true);
    const project = canvas.getByRole("textbox", { name: "Project name" });
    const initialName = await project.inputValue();
    await project.fill("Sandbox");
    await canvas.getByRole("textbox", { name: "Release notes" }).fill("Verify the deployment.\n".repeat(40));
    // The active chart toggle has a raised border. It must stay behind the open dialog.
    const preview = canvas.getByRole("button", { name: "Preview" });
    await preview.evaluate((button) => button.scrollIntoView({ block: "center" }));
    await preview.click();
    const dialog = canvas.getByRole("dialog");
    await dialog.getByText("Sandbox", { exact: true }).waitFor();
    expect(await dialog.evaluate((panel) => panel.scrollHeight <= panel.clientHeight)).toBe(true);
    const covered = await canvas.getByText("Bars", { exact: true }).evaluate((label) => {
      const { x, y, width, height } = label.getBoundingClientRect();
      return Boolean(document.elementFromPoint(x + width / 2, y + height / 2)?.closest('[role="dialog"]'));
    });
    expect(covered).toBe(true);
    await dialog.getByRole("button", { name: "Done" }).click();
    await dialog.waitFor({ state: "hidden" });

    const progress = canvas.getByRole("progressbar", { name: "Traffic migrated" });
    const initialProgress = await progress.getAttribute("aria-valuenow");
    await canvas.getByRole("button", { name: "Advance" }).click();
    expect(await progress.getAttribute("aria-valuenow")).not.toBe(initialProgress);
    await canvas.getByRole("button", { name: "Reset", exact: true }).click();
    expect(await project.inputValue()).toBe(initialName);
    expect(await progress.getAttribute("aria-valuenow")).toBe(initialProgress);
    expect(await page.getByRole("button", { name: /Design preset shadcn/ }).isVisible()).toBe(true);

    const search = canvas.getByRole("searchbox", { name: "Filter team" });
    await search.fill("Nobody");
    await canvas.getByText("No matching members").waitFor();
    await canvas.getByRole("button", { name: "Clear search" }).click();
    await canvas.getByText("Ada Lin").waitFor();
    expect(await canvas.locator("body").evaluate((body) => body.scrollWidth <= body.clientWidth)).toBe(true);
  });
}, 30_000);

function checkBookmark(path: string, run: (page: Page) => Promise<void>): Promise<void> {
  return check(path, run, { redirectTo: "storybook/" + path });
}

test("published story bookmarks preserve the story, query, hash and nested Storybook assets", async () => {
  const path = `?path=/story/${buttonId}--default&globals=theme:light#example`;
  await checkBookmark(path, async (page) => {
    await page.frameLocator("#storybook-preview-iframe").getByRole("button", { name: "Save changes" }).waitFor();
    await page.getByRole("region", { name: "Addon panel" }).waitFor();
  });
}, 30_000);

test("published iframe bookmarks open the example directly", async () => {
  const iframe = `iframe.html?id=${buttonId}--default&viewMode=story`;
  await checkBookmark(iframe, async (page) => {
    await page.getByRole("button", { name: "Save changes" }).waitFor();
  });
}, 30_000);

test("published Docs bookmarks open the component documentation", async () => {
  const docs = `?path=/docs/${buttonId}--docs`;
  await checkBookmark(docs, async (page) => {
    await page.frameLocator("#storybook-preview-iframe").getByRole("heading", { name: "Button", level: 1 }).waitFor();
  });
}, 30_000);
