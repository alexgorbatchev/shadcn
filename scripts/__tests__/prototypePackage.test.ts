import { createTestDirectory } from "../createTestDirectory";
import type { Subprocess } from "bun";
import { afterAll, beforeAll, expect, test } from "bun:test";
import { cp, mkdir, rename, rm, utimes } from "node:fs/promises";
import { chromium, errors as playwrightErrors, type Browser, type Locator, type Page } from "playwright";
import manifest from "../../package.json";
import { copyPackedArchive, runConsumerCommand } from "./helpers";

const root = await createTestDirectory("prototype-consumer");
const workspace = `${root}/workspace`;
let browser: Browser;
let page: Page;
let server: Subprocess<"ignore", "pipe", "pipe">;
let origin: string;
let outputDrain: Promise<string[]>;
const errors: string[] = [];

beforeAll(async () => {
  await mkdir(root, { recursive: true });
  const archivePath = await copyPackedArchive(root);
  await Bun.write(
    `${root}/launcher/package.json`,
    JSON.stringify({ private: true, dependencies: { [manifest.name]: archivePath } }),
  );
  await runConsumerCommand([process.execPath, "install", "--ignore-scripts", "--prefer-offline"], `${root}/launcher`);
  const cli = `${root}/launcher/node_modules/.bin/shadcn-prototype`;
  await runConsumerCommand([process.execPath, cli, "workspace", "create", workspace], root);
  await runConsumerCommand(["git", "init", "--quiet"], workspace);
  await runConsumerCommand(["git", "check-ignore", "node_modules/test", "dist/index.html", ".env.local"], workspace);
  const generated = await Bun.file(`${workspace}/package.json`).json();
  expect(generated.dependencies[manifest.name]).toBe(manifest.version);
  generated.dependencies[manifest.name] = archivePath;
  await Bun.write(`${workspace}/package.json`, JSON.stringify(generated));
  await runConsumerCommand([process.execPath, "install", "--ignore-scripts", "--prefer-offline"], workspace);
  await runConsumerCommand([process.execPath, "check", "--no-script"], workspace);
  await runConsumerCommand([process.execPath, "node_modules/.bin/shadcn-prototype", "workspace", "build"], workspace);
  server = Bun.spawn(
    [process.execPath, "node_modules/.bin/shadcn-prototype", "workspace", "start", ".", "--port", "0"],
    {
      cwd: workspace,
      env: { ...process.env, NO_COLOR: undefined, FORCE_COLOR: "1" },
      stdout: "pipe",
      stderr: "pipe",
    },
  );
  const reader = server.stdout.getReader();
  let output = "";
  const ready = async () => {
    for (;;) {
      const part = await reader.read();
      if (part.done) throw new Error(`Preview exited before ready: ${output}`);
      output += new TextDecoder().decode(part.value);
      const match = Bun.stripANSI(output).match(/http:\/\/127\.0\.0\.1:\d+(?=\/)/);
      if (match) {
        origin = match[0];
        break;
      }
    }
  };
  let startupTimer: ReturnType<typeof setTimeout> | undefined;
  try {
    await Promise.race([
      ready(),
      new Promise<never>((_, reject) => {
        startupTimer = setTimeout(() => reject(new Error(`Preview startup timeout: ${output}`)), 30_000);
      }),
    ]);
  } finally {
    clearTimeout(startupTimer);
    reader.releaseLock();
  }
  outputDrain = Promise.all([
    Array.fromAsync(server.stdout).then((chunks) => Buffer.concat(chunks).toString()),
    new Response(server.stderr).text(),
  ]);
  browser = await chromium.launch();
  page = await browser.newPage();
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
}, 120_000);

afterAll(async () => {
  await browser?.close();
  server?.kill("SIGTERM");
  await server?.exited;
  await outputDrain;
  await rm(root, { recursive: true, force: true });
}, 120_000);

async function choose(target: Page, label: string, option: string) {
  await target.getByLabel(label, { exact: true }).click();
  await target.getByRole("option", { name: option, exact: true }).click();
}

test("packed recipes run, edit data, reset, and use an actual mobile viewport", async () => {
  await page.goto(origin);
  const canvas = page.frameLocator('iframe[title="Prototype preview"]');
  await canvas.getByRole("heading", { name: "Delivery overview" }).waitFor();
  await canvas.getByLabel("Team", { exact: true }).click();
  await canvas.getByRole("option", { name: "Engineering", exact: true }).click();
  expect(await canvas.getByRole("row").count()).toBe(2);
  await choose(page, "Prototype", "Projects");
  await canvas.getByRole("button", { name: "Edit Onboarding redesign", exact: true }).click();
  await canvas.getByLabel("Project name", { exact: true }).fill("New onboarding");
  await canvas.getByRole("button", { name: "Save project", exact: true }).click();
  await canvas.getByRole("status").filter({ hasText: "Saved New onboarding" }).waitFor();
  expect(await canvas.getByRole("cell", { name: "New onboarding", exact: true }).count()).toBe(1);
  await page.getByRole("button", { name: "Reset data", exact: true }).click();
  await canvas.getByRole("cell", { name: "Onboarding redesign", exact: true }).waitFor();
  await canvas.getByRole("button", { name: "Edit Onboarding redesign", exact: true }).click();
  await canvas.getByLabel("Project name", { exact: true }).fill("Discard this draft");
  await canvas.getByLabel("Project name", { exact: true }).press("Escape");
  await canvas.getByRole("dialog").waitFor({ state: "hidden" });
  expect(await canvas.getByRole("cell", { name: "Onboarding redesign", exact: true }).count()).toBe(1);
  await canvas.getByLabel("Search projects", { exact: true }).fill("no match");
  await canvas.getByText("No matching projects", { exact: true }).waitFor();
  await choose(page, "Prototype", "Settings");
  await canvas.getByLabel("Contact email", { exact: true }).fill("invalid");
  await canvas.getByRole("button", { name: "Save settings", exact: true }).click();
  expect(await canvas.getByRole("status").textContent()).toBe("");
  expect(
    await canvas
      .getByLabel("Contact email", { exact: true })
      .evaluate((input: HTMLInputElement) => input.validity.typeMismatch),
  ).toBe(true);
  await canvas.getByLabel("Contact email", { exact: true }).fill("team@example.com");
  await canvas.getByLabel("Workspace name", { exact: true }).fill("Orbit");
  await canvas.getByRole("switch", { name: "Email updates", exact: true }).click();
  await canvas.getByRole("button", { name: "Save settings", exact: true }).click();
  await canvas
    .getByRole("status")
    .filter({ hasText: "Saved Orbit. Email updates disabled for team@example.com." })
    .waitFor();
  await choose(page, "Viewport", "Mobile · 390px");
  expect(await canvas.locator("html").evaluate(() => window.innerWidth)).toBe(390);
  await choose(page, "Theme", "Light");
  await canvas.locator('html[data-theme="light"]').waitFor();
  await choose(page, "Density", "Compact");
  await canvas.locator('[data-density="compact"]').first().waitFor();
  expect(errors).toEqual([]);
}, 60_000);

test.each(["dashboard", "projects", "settings"])(
  "%s exposes populated, empty, loading, and error scenarios",
  async (prototype) => {
    await page.goto(`${origin}/?canvas=1&prototype=${prototype}&scenario=empty`);
    await page.getByText("No data yet", { exact: true }).waitFor();
    await page.goto(`${origin}/?canvas=1&prototype=${prototype}&scenario=loading`);
    await page.getByRole("status").filter({ hasText: "Loading sample data…" }).waitFor();
    await page.goto(`${origin}/?canvas=1&prototype=${prototype}&scenario=error`);
    await page.getByText("Unable to load data", { exact: true }).waitFor();
    expect(errors).toEqual([]);
  },
  30_000,
);

// macOS drops file events when much of the disk changes at once, as it does while this suite installs its
// consumers. Save the file again until the preview shows the edit, as a person would.
async function waitForLiveUpdate(updated: Locator, path: string): Promise<void> {
  for (let saves = 0; ; saves += 1) {
    try {
      await updated.waitFor({ timeout: 5_000 });
      return;
    } catch (error) {
      if (!(error instanceof playwrightErrors.TimeoutError) || saves === 3) throw error;
      const now = new Date();
      await utimes(path, now, now);
    }
  }
}

test("direct links reject unknown screens and live edits update the preview", async () => {
  await page.goto(`${origin}/?canvas=1&prototype=missing`);
  expect(await page.getByRole("alert").textContent()).toBe("Unknown prototype: missing");
  await page.goto(`${origin}/?canvas=1&prototype=dashboard`);
  await page.getByRole("heading", { name: "Delivery overview", exact: true }).waitFor();
  const path = `${workspace}/src/prototypes/dashboard/components/Dashboard.tsx`;
  await Bun.write(path, (await Bun.file(path).text()).replace("Delivery overview", "Live delivery overview"));
  await waitForLiveUpdate(page.getByRole("heading", { name: "Live delivery overview", exact: true }), path);
  expect(errors).toEqual([]);
}, 30_000);

test("copying a recipe discovers a new screen without host changes", async () => {
  const copy = `${root}/copied`;
  await cp(`${workspace}/src/prototypes/projects`, copy, { recursive: true });
  const definition = `${copy}/prototype.ts`;
  await Bun.write(
    definition,
    (await Bun.file(definition).text()).replace('title: "Projects"', 'title: "Copied projects"'),
  );

  await page.goto(`${origin}/?prototype=copied`);
  const canvas = page.frameLocator('iframe[title="Prototype preview"]');
  await canvas.getByText("Unknown prototype: copied", { exact: true }).waitFor();
  // Expose the complete recipe in one change and observe discovery before opening the menu.
  await rename(copy, `${workspace}/src/prototypes/copied`);
  const selection = page.getByLabel("Prototype", { exact: true }).getByText("Copied projects", { exact: true });
  const projects = canvas.getByRole("heading", { name: "Projects", exact: true });
  await waitForLiveUpdate(selection, `${workspace}/src/prototypes/copied/prototype.ts`);
  await projects.waitFor();
  await choose(page, "Prototype", "Settings");
  await canvas.getByRole("heading", { name: "Workspace settings", exact: true }).waitFor();
  await choose(page, "Prototype", "Copied projects");
  await selection.waitFor();
  await projects.waitFor();
  expect(errors).toEqual([]);
}, 60_000);
