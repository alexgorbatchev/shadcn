import { mkdir } from "node:fs/promises";
import { availableParallelism } from "node:os";
import { basename, dirname, resolve } from "node:path";
import { createCoverageMap, type CoverageMapData } from "istanbul-lib-coverage";
import { createInstrumenter } from "istanbul-lib-instrument";
import postcss from "postcss";
import tailwindcss from "@tailwindcss/postcss";
import { chromium, type Locator as PwLocator, type Page } from "playwright";
import type { LocatorStep } from "./browser.ts";
import type { ITestRunResult } from "./runtime.ts";
import { emulateColorScheme } from "../emulateColorScheme.ts";
import { emulateContrast } from "../emulateContrast.ts";
import { emulateForcedColors } from "../emulateForcedColors.ts";
import { nativeScrub } from "../nativeScrub.ts";
import { nativeSwipe } from "../nativeSwipe.ts";
import { nativeWheel } from "../nativeWheel.ts";
import { nativeTouch } from "../nativeTouch.ts";
import { beginResourceRequests, endResourceRequests } from "../nativeResourceRequests.js";
import { treeDropGeometry } from "../treeDropGeometry.ts";
import { treeHoverDrag } from "../treeHoverDrag.ts";

const repoRoot = resolve(import.meta.dirname, "../..");
const runnerDir = import.meta.dirname;

const NATIVE_GLOBS = [
  "src/components/__tests__/*.test.tsx",
  "src/components/carousel/__tests__/Carousel.test.tsx",
  "src/components/data-grid/__tests__/*.test.ts",
  "src/components/image-viewer/__tests__/*.test.{ts,tsx}",
  "src/components/text-diff/__tests__/*.test.ts",
  "src/format/__tests__/*.test.ts",
  "src/hooks/__tests__/*.test.ts",
  "src/utils/__tests__/*.test.ts",
  "src/testing/__tests__/*.test.tsx",
  "src/components/{command-core,shortcuts,command-palette}/__tests__/*.test.{ts,tsx}",
  "src/components/reconnecting-stream/__tests__/*.test.ts",
  "src/components/reconnecting-stream/hooks/__tests__/*.test.ts",
  "src/components/assistant-ui/hooks/__tests__/*.test.ts",
  "src/components/assistant-ui/hooks/__tests__/*.test.tsx",
  "src/components/assistant-ui/utils/__tests__/*.test.ts",
  "src/components/assistant-ui/native/__tests__/*.test.ts",
  ".storybook/__tests__/*.test.tsx",
];

const REDUCED_MOTION_FILE = resolve(repoRoot, "src/components/__tests__/Carousel.test.tsx");
const PROTOTYPE_FILE = resolve(repoRoot, ".storybook/__tests__/PrototypeWorkbench.test.tsx");

const customCommands: Record<string, (ctx: { page: Page }, ...args: unknown[]) => Promise<unknown>> = {
  emulateColorScheme: emulateColorScheme as never,
  emulateContrast: emulateContrast as never,
  emulateForcedColors: emulateForcedColors as never,
  nativeScrub: nativeScrub as never,
  nativeSwipe: nativeSwipe as never,
  nativeWheel: nativeWheel as never,
  nativeTouch: nativeTouch as never,
  beginResourceRequests: beginResourceRequests as never,
  endResourceRequests: endResourceRequests as never,
  treeDropGeometry: treeDropGeometry as never,
  treeHoverDrag: treeHoverDrag as never,
};

function revive(v: unknown): unknown {
  if (v && typeof v === "object" && "__re" in (v as Record<string, unknown>)) {
    const r = v as { __re: string; flags: string };
    return new RegExp(r.__re, r.flags);
  }
  if (v && typeof v === "object" && !Array.isArray(v)) {
    const out: Record<string, unknown> = {};
    for (const [k, val] of Object.entries(v)) out[k] = revive(val);
    return out;
  }
  return v;
}

function buildPwLocator(page: Page, steps: LocatorStep[]): PwLocator {
  let loc: Page | PwLocator = page;
  for (const step of steps) {
    if (step.type === "role") loc = loc.getByRole(step.role as never, revive(step.options) as never);
    else if (step.type === "text") loc = loc.getByText(revive(step.text) as never, step.options as never);
    else if (step.type === "label") loc = loc.getByLabel(revive(step.text) as never, step.options as never);
    else if (step.type === "testid") loc = loc.getByTestId(step.id);
    else if (step.type === "css") loc = loc.locator(step.selector);
    else if (step.type === "nth") loc = (loc as PwLocator).nth(step.index);
    else if (step.type === "first") loc = (loc as PwLocator).first();
    else if (step.type === "last") loc = (loc as PwLocator).last();
    else if (step.type === "filter") loc = (loc as PwLocator).filter(revive(step.options) as never);
  }
  return loc as PwLocator;
}

async function pressVitestKeyboard(page: Page, keys: string) {
  const re = /\{([^}]+)\}|([^{]+)/g;
  let match: RegExpExecArray | null;
  while ((match = re.exec(keys)) !== null) {
    if (match[2]) {
      await page.keyboard.type(match[2]);
    } else if (match[1]) {
      const token = match[1];
      const repeatMatch = /^(.+)>(\d+)$/.exec(token);
      if (repeatMatch) {
        const count = Number(repeatMatch[2]);
        for (let i = 0; i < count; i++) await page.keyboard.press(repeatMatch[1]!);
      } else if (token.startsWith("/")) {
        await page.keyboard.up(token.slice(1));
      } else if (token.endsWith(">")) {
        await page.keyboard.down(token.slice(0, -1));
      } else {
        await page.keyboard.press(token);
      }
    }
  }
}

async function discoverFiles(globs: string[]): Promise<string[]> {
  const found = new Set<string>();
  for (const pattern of globs) {
    for await (const match of new Bun.Glob(pattern).scan({ cwd: repoRoot })) {
      found.add(resolve(repoRoot, match));
    }
  }
  return [...found].sort();
}

function parseArgs(argv: string[]): {
  suite: "native" | "prototype" | "coverage";
  coverage: boolean;
  namePattern: string | undefined;
  excludes: string[];
  filters: string[];
} {
  let suite = "native" as "native" | "prototype" | "coverage";
  let coverage = false;
  let namePattern: string | undefined;
  const excludes: string[] = [];
  const filters: string[] = [];
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i]!;
    if (arg === "--suite") suite = argv[++i] as typeof suite;
    else if (arg === "--coverage") coverage = true;
    else if (arg === "--testNamePattern" || arg === "-t") namePattern = argv[++i];
    else if (arg === "--exclude") excludes.push(argv[++i]!);
    else if (!arg.startsWith("-")) filters.push(arg);
  }
  if (suite === "coverage") coverage = true;
  return { suite, coverage, namePattern, excludes, filters };
}

const { suite, coverage, namePattern, excludes, filters } = parseArgs(process.argv.slice(2));
const t0 = performance.now();

let testFiles: string[];
if (suite === "prototype") {
  testFiles = [PROTOTYPE_FILE];
} else {
  const all = await discoverFiles(NATIVE_GLOBS);
  const excludedSet = new Set(excludes.map((e) => resolve(repoRoot, e)));
  testFiles = all.filter((f) => !excludedSet.has(f));
  if (filters.length) {
    testFiles = testFiles.filter((f) => filters.some((flt) => f.includes(flt)));
  }
}
if (testFiles.length === 0) throw new Error("No matching browser test files found");

// Compile CSS once via @tailwindcss/postcss
const cssEntry =
  suite === "prototype"
    ? resolve(repoRoot, "templates/prototype/src/styles.css")
    : resolve(repoRoot, ".storybook/preview.css");
const cssSource = await Bun.file(cssEntry).text();
const compiledCss = (await postcss([tailwindcss()]).process(cssSource, { from: cssEntry })).css;
const tCss = performance.now();

const instrumenter = coverage
  ? createInstrumenter({
      compact: false,
      esModules: true,
      autoWrap: true,
      parserPlugins: ["typescript", "jsx", "decorators-legacy"],
    })
  : null;
const coveragePrefix = suite === "prototype" ? resolve(repoRoot, "templates/prototype/src") : resolve(repoRoot, "src");
const shouldInstrument = (filePath: string) =>
  Boolean(
    instrumenter &&
    filePath.startsWith(`${coveragePrefix}/`) &&
    /\.[tj]sx?$/.test(filePath) &&
    !filePath.includes("/stories/") &&
    !filePath.includes("/__tests__/") &&
    !filePath.endsWith("/types.ts"),
  );

const testFileSet = new Set(testFiles);
const urlAssets = new Map<string, string>();
let urlAssetSeq = 0;
const build = await Bun.build({
  entrypoints: testFiles,
  root: repoRoot,
  publicPath: "/",
  target: "browser",
  splitting: true,
  sourcemap: "inline",
  define: { "process.env.NODE_ENV": JSON.stringify("development") },
  naming: { entry: "[dir]/[name].js" },
  plugins: [
    {
      name: "bun-browser-test",
      setup(b) {
        b.onResolve({ filter: /^@browser-test\/runtime$/ }, () => ({ path: resolve(runnerDir, "runtime.ts") }));
        b.onResolve({ filter: /^@browser-test\/browser$/ }, () => ({ path: resolve(runnerDir, "browser.ts") }));
        b.onResolve({ filter: /^@browser-test\/react$/ }, () => ({ path: resolve(runnerDir, "react.ts") }));
        b.onResolve({ filter: /^@alexgorbatchev\/shadcn$/ }, () => ({ path: resolve(repoRoot, "src/index.ts") }));
        b.onResolve({ filter: /^@alexgorbatchev\/shadcn\/theme\.css$/ }, () => ({
          path: resolve(repoRoot, "src/theme.css"),
        }));
        b.onResolve({ filter: /\?url$/ }, (args) => ({
          path: resolve(dirname(args.importer), args.path.slice(0, -4)),
          namespace: "url-asset",
        }));
        b.onLoad({ filter: /.*/, namespace: "url-asset" }, (args) => {
          const urlPath = `/__asset/${++urlAssetSeq}/${basename(args.path)}`;
          urlAssets.set(urlPath, args.path);
          return { contents: `export default ${JSON.stringify(urlPath)};`, loader: "js" };
        });
        b.onLoad({ filter: /\.css$/ }, async (args) => {
          if (args.path === cssEntry || args.path.endsWith("/.storybook/preview.css")) {
            return { contents: "", loader: "js" };
          }
          const rawCss = await Bun.file(args.path).text();
          const processed = (await postcss([tailwindcss()]).process(rawCss, { from: args.path })).css;
          return {
            contents: `if (typeof document !== "undefined") { const s = document.createElement("style"); s.textContent = ${JSON.stringify(processed)}; document.head.appendChild(s); }`,
            loader: "js",
          };
        });
        b.onLoad({ filter: /\.[tj]sx?$/ }, async (args) => {
          if (testFileSet.has(args.path)) {
            const src = await Bun.file(args.path).text();
            const footer = `\nimport ${JSON.stringify(resolve(runnerDir, "runtime.ts"))};\nimport { cleanup as __bunCleanup } from ${JSON.stringify(resolve(runnerDir, "react.ts"))};\n(window as any).__runTestFile = (pattern?: string) => (globalThis as any).__bunRunAllTests(__bunCleanup, pattern);\n`;
            return { contents: src + footer, loader: args.path.endsWith(".tsx") ? "tsx" : "ts" };
          }
          if (shouldInstrument(args.path)) {
            let raw = await Bun.file(args.path).text();
            if (args.path.endsWith("/templates/prototype/src/components/Workbench.tsx")) {
              raw = raw.replace(
                /const prototypeContext = import\.meta\.webpackContext\([\s\S]*?\}\);/,
                `const __globs = import.meta.glob("../prototypes/*/prototype.ts", { eager: true });\nconst prototypeContext = Object.assign((k: string) => __globs[k], { keys: () => Object.keys(__globs) });`,
              );
            }
            const instrumented = instrumenter!.instrumentSync(raw, args.path);
            return { contents: instrumented, loader: args.path.endsWith(".tsx") ? "tsx" : "ts" };
          }
          if (args.path.endsWith("/templates/prototype/src/components/Workbench.tsx")) {
            const raw = (await Bun.file(args.path).text()).replace(
              /const prototypeContext = import\.meta\.webpackContext\([\s\S]*?\}\);/,
              `const __globs = import.meta.glob("../prototypes/*/prototype.ts", { eager: true });\nconst prototypeContext = Object.assign((k: string) => __globs[k], { keys: () => Object.keys(__globs) });`,
            );
            return { contents: raw, loader: "tsx" };
          }
          return undefined;
        });
      },
    },
  ],
});
if (!build.success) {
  console.error(build.logs.map((l) => l.message).join("\n"));
  process.exit(1);
}

const assets = new Map<string, { body: Blob; type: string }>();
for (const out of build.outputs) {
  const name = out.path.replace(/^\.\//, "");
  assets.set(`/${name}`, { body: out, type: out.type });
}
const entryUrls = testFiles.map((file) => {
  const rel = file.slice(repoRoot.length + 1).replace(/\.tsx?$/, ".js");
  return `/${rel}`;
});
const tBuild = performance.now();

const server = Bun.serve({
  hostname: "127.0.0.1",
  port: 0,
  fetch(req) {
    const { pathname } = new URL(req.url);
    if (pathname === "/preview.css") return new Response(compiledCss, { headers: { "content-type": "text/css" } });
    const staticAssetPath = urlAssets.get(pathname);
    if (staticAssetPath) return new Response(Bun.file(staticAssetPath));
    if (pathname.startsWith("/run/")) {
      const idx = Number(pathname.slice(5));
      const html = `<!doctype html><html><head><link rel="stylesheet" href="/preview.css"></head><body><script type="module" src="${entryUrls[idx]}"></script></body></html>`;
      return new Response(html, { headers: { "content-type": "text/html" } });
    }
    const asset = assets.get(pathname);
    if (asset) return new Response(asset.body, { headers: { "content-type": asset.type } });
    if (pathname.startsWith("/src/")) {
      const candidate = resolve(repoRoot, pathname.slice(1));
      if (candidate.startsWith(`${repoRoot}/src/`)) return new Response(Bun.file(candidate));
    }
    return new Response("Not found", { status: 404 });
  },
});

const browser = await chromium.launch({ headless: true });
const concurrency = Math.max(4, Math.min(12, Math.floor(availableParallelism() / 2)));
const combinedCoverage = createCoverageMap({});
let totalPass = 0;
let totalFail = 0;
let locSeq = 0;

interface IWorkItem {
  file: string;
  idx: number;
  reducedMotion: boolean;
}
const queue: IWorkItem[] = testFiles.map((file, idx) => ({
  file,
  idx,
  reducedMotion: file === REDUCED_MOTION_FILE,
}));

async function runItem(item: IWorkItem) {
  const context = await browser.newContext({
    viewport: { width: 1280, height: 720 },
    reducedMotion: item.reducedMotion ? "reduce" : "no-preference",
  });
  const page = await context.newPage();
  let cdpSession: Awaited<ReturnType<typeof context.newCDPSession>> | undefined;
  await page.exposeFunction("__bunRpc", async (method: string, ...args: unknown[]) => {
    if (method === "viewport") {
      await page.setViewportSize({ width: args[0] as number, height: args[1] as number });
      return;
    }
    if (method === "tagLocator") {
      const loc = buildPwLocator(page, args[0] as LocatorStep[]);
      if ((await loc.count()) === 0) return null;
      const token = `loc-${++locSeq}`;
      await loc.first().evaluate((el, t) => el.setAttribute("data-bun-loc", t), token);
      return token;
    }
    if (method === "locatorClick") {
      await buildPwLocator(page, args[0] as LocatorStep[]).click(args[1] as never);
      return;
    }
    if (method === "locatorDblClick") {
      await buildPwLocator(page, args[0] as LocatorStep[]).dblclick(args[1] as never);
      return;
    }
    if (method === "locatorHover") {
      await buildPwLocator(page, args[0] as LocatorStep[]).hover(args[1] as never);
      return;
    }
    if (method === "locatorFill") {
      await buildPwLocator(page, args[0] as LocatorStep[]).fill(args[1] as string, args[2] as never);
      return;
    }
    if (method === "locatorType") {
      await buildPwLocator(page, args[0] as LocatorStep[]).pressSequentially(args[1] as string);
      return;
    }
    if (method === "locatorUpload") {
      const items = args[1] as ({ path: string } | { name: string; mimeType: string; base64: string })[];
      const payload = items.map((entry) =>
        "path" in entry
          ? entry.path
          : { name: entry.name, mimeType: entry.mimeType, buffer: Buffer.from(entry.base64, "base64") },
      );
      await buildPwLocator(page, args[0] as LocatorStep[]).setInputFiles(payload as never);
      return;
    }
    if (method === "keyboard") {
      await pressVitestKeyboard(page, args[0] as string);
      return;
    }
    if (method === "tab") {
      const opts = args[0] as { shift?: boolean } | undefined;
      await page.keyboard.press(opts?.shift ? "Shift+Tab" : "Tab");
      return;
    }
    if (method === "dragAndDrop") {
      await buildPwLocator(page, args[0] as LocatorStep[]).dragTo(
        buildPwLocator(page, args[1] as LocatorStep[]),
        args[2] as never,
      );
      return;
    }
    if (method === "screenshot") {
      const opts = (args[0] as Record<string, unknown> | undefined) ?? {};
      const { base64, save: _save, ...pwOpts } = opts;
      const b64 = (await page.screenshot(pwOpts as never)).toString("base64");
      return base64 ? { base64: b64, path: "" } : b64;
    }
    if (method === "locatorScreenshot") {
      const opts = (args[1] as Record<string, unknown> | undefined) ?? {};
      const { base64, save: _save, ...pwOpts } = opts;
      const b64 = (await buildPwLocator(page, args[0] as LocatorStep[]).screenshot(pwOpts as never)).toString("base64");
      return base64 ? { base64: b64, path: "" } : b64;
    }
    if (method === "command") {
      const cmd = customCommands[args[0] as string];
      if (!cmd) throw new Error(`Unknown command: ${String(args[0])}`);
      return await cmd({ page, iframe: page.mainFrame(), context } as never, ...(args[1] as unknown[]));
    }
    if (method === "cdp") {
      cdpSession ??= await context.newCDPSession(page);
      return await cdpSession.send(args[0] as never, args[1] as never);
    }
    throw new Error(`Unknown RPC method: ${method}`);
  });

  const rel = item.file.replace(`${repoRoot}/`, "");
  try {
    await page.goto(`${server.url.origin}/run/${item.idx}`);
    await page.waitForFunction(
      () => typeof (window as unknown as { __runTestFile?: unknown }).__runTestFile === "function",
    );
    const results = (await page.evaluate(
      (pat) => (window as unknown as { __runTestFile: (p?: string) => Promise<ITestRunResult[]> }).__runTestFile(pat),
      namePattern,
    )) as ITestRunResult[];
    for (const r of results) {
      if (r.ok) {
        totalPass++;
      } else {
        totalFail++;
        console.error(`✗ ${rel} > ${r.name}\n  ${r.error?.split("\n").slice(0, 3).join("\n  ")}`);
      }
    }
    if (coverage) {
      const fileCov = await page.evaluate(() => (window as unknown as { __coverage__?: CoverageMapData }).__coverage__);
      if (fileCov) combinedCoverage.merge(fileCov);
    }
  } catch (err) {
    totalFail++;
    console.error(`✗ ${rel} (runner error)\n  ${err instanceof Error ? err.message : String(err)}`);
  } finally {
    await context.close();
  }
}

try {
  let cursor = 0;
  await Promise.all(
    Array.from({ length: Math.min(concurrency, queue.length) }, async () => {
      while (cursor < queue.length) {
        const next = queue[cursor++]!;
        await runItem(next);
      }
    }),
  );
} finally {
  await browser.close();
  server.stop(true);
}

if (coverage && instrumenter) {
  // Include unexecuted runtime files with zero hit counts so coverage gates cover all source files.
  const existing = new Set(combinedCoverage.files());
  for await (const rel of new Bun.Glob("**/*.{ts,tsx}").scan({ cwd: coveragePrefix })) {
    const abs = resolve(coveragePrefix, rel);
    if (existing.has(abs) || !shouldInstrument(abs)) continue;
    const raw = await Bun.file(abs).text();
    instrumenter.instrumentSync(raw, abs);
    const empty = instrumenter.lastFileCoverage();
    if (empty) combinedCoverage.merge({ [abs]: empty });
  }
  const outDir =
    suite === "prototype" ? `${process.env.SHADCN_TEST_ROOT ?? ".tmp"}/prototype-coverage` : ".tmp/coverage/native";
  await mkdir(resolve(repoRoot, outDir), { recursive: true });
  await Bun.write(resolve(repoRoot, outDir, "coverage-final.json"), JSON.stringify(combinedCoverage.toJSON()));
  if (suite === "prototype") {
    const summary = combinedCoverage.getCoverageSummary().data;
    const failures: string[] = [];
    for (const metric of ["statements", "branches", "functions", "lines"] as const) {
      const pct = summary[metric].pct;
      if (typeof pct !== "number" || pct < 90) failures.push(`Prototype ${metric} coverage: ${pct}% < 90%`);
    }
    if (failures.length) {
      console.error(failures.join("\n"));
      process.exit(1);
    }
  }
}

const tDone = performance.now();
console.log(
  `Browser tests (${suite}): ${totalPass} passed, ${totalFail} failed across ${testFiles.length} files ` +
    `(css=${((tCss - t0) / 1000).toFixed(2)}s, build=${((tBuild - tCss) / 1000).toFixed(2)}s, run=${((tDone - tBuild) / 1000).toFixed(2)}s, total=${((tDone - t0) / 1000).toFixed(2)}s)`,
);
if (totalFail > 0) process.exit(1);
