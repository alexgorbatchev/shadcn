import { dirname, basename, join } from "node:path";
import { createRequire } from "node:module";
import { availableParallelism } from "node:os";
import { expect, test, type Page } from "@playwright/test";
import { runStories } from "@alexgorbatchev/storybook-test-runner-bun";
import type axe from "axe-core";
import type { PreviewWeb } from "storybook/preview-api";
import type { ViewportGlobals, ViewportMap } from "storybook/viewport";
import type { Renderer } from "storybook/internal/types";
import { z } from "zod";
import { DEFAULT_THEME_PRESET, THEME_PRESETS } from "../src/theme/constants";
import { selectStoryFiles } from "../scripts/planStorybookTests";
import { reportBrowserCoverage } from "./reportBrowserCoverage";
import { createCoverageMap, type CoverageMapData } from "@vitest/istanbul-lib-coverage";

declare global {
  interface Window {
    axe: typeof axe;
    __coverage__?: CoverageMapData;
  }
}

const require = createRequire(import.meta.url);
const axeScriptPath = require.resolve("axe-core/axe.min.js");
const escapeRegex = (value: string) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const defaultWorkers =
  Number(process.env.STORYBOOK_WORKERS) || Math.max(2, Math.min(8, Math.floor(availableParallelism() / 4)));
const plan = z
  .object({ files: z.array(z.string()), namePattern: z.string().optional(), update: z.boolean() })
  .parse(JSON.parse(process.env.STORYBOOK_TEST_PLAN ?? '{"files":[],"update":false}'));
const suite = process.env.STORYBOOK_SUITE ?? "stories";
const matrix =
  suite === "contrast" || suite === "visual"
    ? ["light", "dark"].flatMap((theme) =>
        ["comfortable", "compact"].map((density) => ({ theme, density, preset: DEFAULT_THEME_PRESET })),
      )
    : [{ theme: "dark", density: "comfortable", preset: DEFAULT_THEME_PRESET }];
// The shadcn preset also changes the font and corners, so it renders every story itself, at one density.
if (suite === "contrast") {
  matrix.push(...["light", "dark"].map((theme) => ({ theme, density: "comfortable", preset: "shadcn" })));
}
// The remaining presets change colour variables alone, so one comfortable visit to a story measures all of them.
const colorPresets = THEME_PRESETS.map(({ value }) => value).filter(
  (value) => value !== DEFAULT_THEME_PRESET && value !== "shadcn",
);

for (const { theme, density, preset } of matrix) {
  test(`${suite}: ${theme} ${density}${preset === DEFAULT_THEME_PRESET ? "" : ` ${preset}`}`, async ({
    baseURL,
    page,
    request,
  }) => {
    if (!baseURL) throw new Error("Storybook URL is missing");
    // The first load against storybook dev makes Vite bundle the preview, which can outlast a story's limit on a busy
    // machine; prebuilt static test bundles are already ready to serve.
    if (!process.env.STORYBOOK_TEST_URL) {
      await page.goto(`${baseURL}/iframe.html`, { timeout: 180_000 });
      await page.waitForFunction(() => Boolean(window.__STORYBOOK_PREVIEW__), undefined, { timeout: 180_000 });
    }
    await page.close();
    const index = z
      .object({
        entries: z.record(
          z.string(),
          z.object({
            id: z.string(),
            type: z.string(),
            importPath: z.string(),
            title: z.string(),
            name: z.string(),
            tags: z.array(z.string()),
          }),
        ),
      })
      .parse(await (await request.get(`${baseURL}/index.json`)).json());
    const ids = new Set(selectStoryFiles(Object.values(index.entries), plan.files));
    const name = plan.namePattern ? new RegExp(plan.namePattern, "i") : undefined;
    const entries = Object.values(index.entries).filter(
      (entry) =>
        ids.has(entry.id) &&
        entry.tags.includes(suite === "visual" ? "visual" : "test") &&
        !entry.tags.includes("!test") &&
        (!name || name.test(`${entry.title} ${entry.name}`)),
    );
    expect(entries.length, "matching Storybook tests").toBeGreaterThan(0);
    // Chromium clipboard contents are shared across contexts. Keep clipboard components in one serial suite so they
    // never overlap with each other while non-clipboard components run concurrently on the remaining workers.
    const clipboardIds = new Set(
      entries.filter((entry) => /\/(InputGroup|Table)\.stories\.tsx$/.test(entry.importPath)).map((entry) => entry.id),
    );
    const files = new Map(entries.map((entry) => [entry.id, entry.importPath]));
    const coverage = suite === "coverage";
    const playsCoverage = createCoverageMap({});
    const defaultViewport = { width: 1280, height: suite === "visual" ? 900 : 720 };
    const pageViewport = new WeakMap<Page, { width: number; height: number }>();
    const pageTitle = new WeakMap<Page, string>();

    const results = await runStories({
      url: baseURL,
      isolation: "worker",
      suiteKey: (story) => (clipboardIds.has(story.id) ? "__clipboard__" : story.title),
      workers: suite === "visual" ? 1 : defaultWorkers,
      includeTags: [suite === "visual" ? "visual" : "test"],
      excludeTags: ["!test"],
      titlePattern: `^(?:${[...new Set(entries.map((entry) => entry.title))].map(escapeRegex).join("|")})$`,
      testNamePattern: plan.namePattern,
      timeout: 90_000,
      async prepare({ page, browserContext }) {
        await browserContext.grantPermissions(["clipboard-read", "clipboard-write"]);
        await page.emulateMedia({ reducedMotion: suite === "stories" || coverage ? "no-preference" : "reduce" });
        await page.setViewportSize(defaultViewport);
        pageViewport.set(page, defaultViewport);
        await page.goto(new URL("/iframe.html", baseURL).href);
        await page.waitForFunction(() => Boolean(window.__STORYBOOK_PREVIEW__));
        await page.evaluate(
          async (globals) => {
            const preview = window.__STORYBOOK_PREVIEW__ as PreviewWeb<Renderer> | undefined;
            if (!preview) throw new Error("Storybook preview is missing");
            await preview.ready();
            await preview.onUpdateGlobals({ globals });
          },
          // Automated runs invoke axe-core directly in postVisit so contrast failures fail the test; disable
          // addon-a11y's redundant afterEach pass that discards its report outside Vitest standalone mode.
          { theme, density, preset, a11y: { manual: true } },
        );
        await page.addScriptTag({ path: axeScriptPath });
      },
      async preVisit(page, story) {
        if (!files.has(story.id)) throw new Error(`Unexpected story selection: ${story.id}`);
        const resetComponentState = pageTitle.get(page) !== undefined && pageTitle.get(page) !== story.title;
        pageTitle.set(page, story.title);
        const target = await page.evaluate(
          async ({ storyId, reset }) => {
            if (reset) {
              localStorage.clear();
              sessionStorage.clear();
              window.getSelection()?.removeAllRanges();
              window.scrollTo(0, 0);
              if (window.location.hash) {
                window.history.replaceState(null, "", `${window.location.pathname}${window.location.search}`);
              }
              document.documentElement.removeAttribute("dir");
              if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
            }
            const preview = window.__STORYBOOK_PREVIEW__ as PreviewWeb<Renderer>;
            const loaded = await preview.loadStory({ storyId });
            const viewport: ViewportGlobals["viewport"] = loaded.storyGlobals.viewport;
            const name = typeof viewport === "string" ? viewport : viewport?.value;
            if (!name) return null;
            const options: ViewportMap | undefined = loaded.parameters.viewport?.options;
            const styles = options?.[name]?.styles;
            if (!styles) throw new Error(`Missing viewport "${name}" for ${storyId}`);
            const width = Number.parseInt(styles.width, 10);
            const height = Number.parseInt(styles.height, 10);
            return typeof viewport === "object" && viewport.isRotated
              ? { width: height, height: width }
              : { width, height };
          },
          { storyId: story.id, reset: resetComponentState },
        );
        const desired = target ?? defaultViewport;
        const current = pageViewport.get(page);
        if (!current || current.width !== desired.width || current.height !== desired.height) {
          await page.setViewportSize(desired);
          pageViewport.set(page, desired);
        }
        console.log(`Story: ${story.title}: ${story.name}`);
      },
      async postVisit(page, story) {
        const violations = await page.evaluate(
          async () =>
            (
              await window.axe.run(document.body, {
                runOnly: { type: "rule", values: ["color-contrast"] },
              })
            ).violations,
        );
        expect(violations, `${story.title}: ${story.name}: color contrast`).toEqual([]);
        if (suite === "contrast" && preset === DEFAULT_THEME_PRESET && density === "comfortable") {
          const failures = await page.evaluate(async (presets) => {
            const root = document.documentElement;
            const original = root.dataset.themePreset;
            const found: string[] = [];
            for (const value of presets) {
              root.dataset.themePreset = value;
              // Components that measure the theme, such as terminal text, react to the attribute and render again.
              await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
              for (const animation of document.getAnimations())
                if (animation instanceof CSSTransition) animation.finish();
              const result = await window.axe.run(document.body, {
                runOnly: { type: "rule", values: ["color-contrast"] },
              });
              for (const { nodes } of result.violations)
                for (const node of nodes) found.push(`${value}: ${node.html}: ${node.any[0]?.message ?? ""}`);
            }
            root.dataset.themePreset = original;
            return found;
          }, colorPresets);
          expect(failures, `${story.title}: ${story.name}: color contrast in the colour presets`).toEqual([]);
        }
        if (suite === "visual") {
          await page.evaluate(() => document.fonts.ready);
          const source = files.get(story.id);
          if (!source) throw new Error(`Missing story source for ${story.id}`);
          for (const width of [1280, 390]) {
            const desired = { width, height: 900 };
            const current = pageViewport.get(page);
            if (!current || current.width !== desired.width || current.height !== desired.height) {
              await page.setViewportSize(desired);
              pageViewport.set(page, desired);
            }
            const filename =
              `visual-${theme}-${density}-chromium-${story.name}-${width}-chromium-${process.platform}.png`.replace(
                /\s/g,
                "-",
              );
            const baseline = join(dirname(source), "__screenshots__", basename(source), filename);
            if (!plan.update)
              expect(await Bun.file(baseline).exists(), `existing visual baseline: ${baseline}`).toBe(true);
            await expect(page).toHaveScreenshot(baseline.split("/"), {
              animations: "disabled",
              caret: "hide",
              maxDiffPixels: 0,
              threshold: 0.1,
            });
          }
        }
        console.log(`Passed: ${story.title}: ${story.name}`);
      },
      async onPageClose(page) {
        if (coverage) playsCoverage.merge(await page.evaluate(() => window.__coverage__ ?? {}));
      },
      launchOptions: { ignoreDefaultArgs: suite === "visual" ? ["--hide-scrollbars"] : [] },
    });
    expect(results.length).toBeGreaterThan(0);
    for (const result of results)
      expect.soft(result.error, `${result.story.title}: ${result.story.name}`).toBeUndefined();
    if (coverage) {
      await Bun.write(".tmp/coverage/plays-instrumented.json", JSON.stringify(playsCoverage.toJSON()));
      if (process.env.STORYBOOK_SKIP_REPORT !== "1") {
        await reportBrowserCoverage(playsCoverage.toJSON());
      }
    }
  });
}
