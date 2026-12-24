import { dirname, basename, join } from "node:path";
import { createRequire } from "node:module";
import { expect, test } from "@playwright/test";
import { getStoryContext, runStories } from "@alexgorbatchev/storybook-test-runner-bun";
import type axe from "axe-core";
import type { PreviewWeb } from "storybook/preview-api";
import type { Renderer } from "storybook/internal/types";
import { z } from "zod";
import { THEME_PRESETS } from "../src/theme/constants";
import { selectStoryFiles } from "../scripts/planStorybookTests";
import { reportBrowserCoverage } from "./reportBrowserCoverage";
import { createCoverageMap, type CoverageMapData } from "istanbul-lib-coverage";

declare global {
  interface Window {
    axe: typeof axe;
    __coverage__?: CoverageMapData;
    __STORYBOOK_PREVIEW__?: PreviewWeb<Renderer>;
  }
}

const require = createRequire(import.meta.url);
const escapeRegex = (value: string) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const plan = z
  .object({ files: z.array(z.string()), namePattern: z.string().optional(), update: z.boolean() })
  .parse(JSON.parse(process.env.STORYBOOK_TEST_PLAN ?? '{"files":[],"update":false}'));
const suite = process.env.STORYBOOK_SUITE ?? "stories";
const matrix =
  suite === "contrast" || suite === "visual"
    ? ["light", "dark"].flatMap((theme) =>
        ["comfortable", "compact"].map((density) => ({ theme, density, preset: "devhost" })),
      )
    : [{ theme: "dark", density: "comfortable", preset: "devhost" }];
// The shadcn preset also changes the font and corners, so it renders every story itself, at one density.
if (suite === "contrast") {
  matrix.push(...["light", "dark"].map((theme) => ({ theme, density: "comfortable", preset: "shadcn" })));
}
// The remaining presets change colour variables alone, so one comfortable visit to a story measures all of them.
const colorPresets = THEME_PRESETS.map(({ value }) => value).filter(
  (value) => value !== "devhost" && value !== "shadcn",
);

for (const { theme, density, preset } of matrix) {
  test(`${suite}: ${theme} ${density}${preset === "devhost" ? "" : ` ${preset}`}`, async ({
    baseURL,
    page,
    request,
  }) => {
    if (!baseURL) throw new Error("Storybook URL is missing");
    // The first load makes the development server bundle the whole preview, which can outlast a story's own limit on a
    // busy machine and leave its page without the requested theme.
    await page.goto(`${baseURL}/iframe.html`, { timeout: 180_000 });
    await page.waitForFunction(() => Boolean(window.__STORYBOOK_PREVIEW__), undefined, { timeout: 180_000 });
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
    // Chromium clipboard contents are shared across contexts. These two components run serially after the catalog.
    const isClipboard = (entry: (typeof entries)[number]) =>
      /\/(InputGroup|Table)\.stories\.tsx$/.test(entry.importPath);
    const groups = [entries.filter((entry) => !isClipboard(entry)), entries.filter(isClipboard)].filter(
      (group) => group.length,
    );
    const coverage = suite === "coverage";
    const playsCoverage = createCoverageMap({});
    for (const group of groups) {
      const files = new Map(group.map((entry) => [entry.id, entry.importPath]));
      const results = await runStories({
        url: baseURL,
        isolation: "component",
        workers: suite === "visual" || group.some(isClipboard) ? 1 : 4,
        includeTags: [suite === "visual" ? "visual" : "test"],
        excludeTags: ["!test"],
        titlePattern: `^(?:${[...new Set(group.map((entry) => entry.title))].map(escapeRegex).join("|")})$`,
        testNamePattern: plan.namePattern,
        timeout: 90_000,
        async prepare({ page, browserContext }) {
          await browserContext.grantPermissions(["clipboard-read", "clipboard-write"]);
          await page.emulateMedia({ reducedMotion: suite === "stories" || coverage ? "no-preference" : "reduce" });
          await page.goto(new URL("/iframe.html", baseURL).href);
          await page.waitForFunction(() => Boolean(window.__STORYBOOK_PREVIEW__));
          await page.evaluate(
            async (globals) => {
              const preview = window.__STORYBOOK_PREVIEW__;
              if (!preview) throw new Error("Storybook preview is missing");
              await preview.ready();
              await preview.onUpdateGlobals({ globals });
            },
            { theme, density, preset },
          );
        },
        async preVisit(page, story) {
          if (!files.has(story.id)) throw new Error(`Unexpected story selection: ${story.id}`);
          const context = await getStoryContext(page, story);
          const viewport = z
            .object({
              viewport: z
                .object({
                  defaultViewport: z.string().optional(),
                  options: z
                    .record(z.string(), z.object({ styles: z.object({ width: z.string(), height: z.string() }) }))
                    .optional(),
                })
                .optional(),
            })
            .parse(context.parameters).viewport;
          const size = viewport?.defaultViewport ? viewport.options?.[viewport.defaultViewport]?.styles : undefined;
          await page.setViewportSize(
            size
              ? { width: Number.parseInt(size.width), height: Number.parseInt(size.height) }
              : { width: 1280, height: suite === "visual" ? 900 : 720 },
          );
          console.log(`Story: ${story.title}: ${story.name}`);
        },
        async postVisit(page, story) {
          if (coverage) playsCoverage.merge(await page.evaluate(() => window.__coverage__ ?? {}));
          if (!(await page.evaluate(() => Boolean(window.axe)))) {
            await page.addScriptTag({ path: require.resolve("axe-core/axe.min.js") });
          }
          const violations = await page.evaluate(
            async () =>
              (
                await window.axe.run(document.body, {
                  runOnly: { type: "rule", values: ["color-contrast"] },
                })
              ).violations,
          );
          expect(violations, `${story.title}: ${story.name}: color contrast`).toEqual([]);
          if (suite === "contrast" && preset === "devhost" && density === "comfortable") {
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
              await page.setViewportSize({ width, height: 900 });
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
        launchOptions: { ignoreDefaultArgs: suite === "visual" ? ["--hide-scrollbars"] : [] },
      });
      expect(results.length).toBeGreaterThan(0);
      for (const result of results)
        expect.soft(result.error, `${result.story.title}: ${result.story.name}`).toBeUndefined();
    }
    if (coverage) {
      await Bun.write(".tmp/coverage/plays-instrumented.json", JSON.stringify(playsCoverage.toJSON()));
      await reportBrowserCoverage(playsCoverage.toJSON());
    }
  });
}
