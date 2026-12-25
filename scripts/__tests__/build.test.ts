import { createTestDirectory } from "../createTestDirectory";
import { afterAll, beforeAll, expect, test } from "bun:test";
import assert from "node:assert/strict";
import { mkdir, rm } from "node:fs/promises";
import tailwind from "bun-plugin-tailwind";
import manifest from "../../package.json";
import {
  copyPackedArchive,
  getPackageExportTargets,
  getInstalledRuntimeDependencies,
  runConsumerCommand,
} from "./helpers";
import {
  fixture_corePeerNames,
  fixture_corePeers,
  fixture_chartServerRenderSource,
  fixture_otpServerRenderSource,
  fixture_packageRenderSource,
  fixture_questionnaireServerRenderSource,
  fixture_scrollerServerRenderSource,
  fixture_packageTypeConsumerSource,
  fixture_featureConsumers,
  fixture_optionalPeerNames,
  fixture_featureTypeExports,
  fixture_featureTypePaths,
} from "./fixtures";

const consumerRoot = await createTestDirectory("optional-consumers");
const dependencyVersions: Record<string, string> = manifest.devDependencies;
let consumerArchive: string;

beforeAll(async () => {
  await mkdir(consumerRoot, { recursive: true });
  await Bun.write(`${consumerRoot}/tsconfig.json`, JSON.stringify({ compilerOptions: { jsx: "react-jsx" } }));
  const archive = await copyPackedArchive(consumerRoot);
  await Bun.write(`${consumerRoot}/package.tgz`, Bun.file(archive));
  const bytes = await Bun.file(`${consumerRoot}/package.tgz`).bytes();
  consumerArchive = `shadcn-${Bun.hash(bytes).toString(16)}.tgz`;
  await Bun.write(`${consumerRoot}/${consumerArchive}`, bytes);
}, 30_000);

afterAll(async () => {
  await rm(consumerRoot, { recursive: true, force: true });
}, 30_000);

test("release tarball includes the current README", async () => {
  const archive = new Bun.Archive(await Bun.file(`${consumerRoot}/package.tgz`).bytes());
  const files = await archive.files();
  const readme = files.get("package/README.md");
  expect(readme).toBeDefined();
  assert(readme);
  expect(await readme.text()).toBe(await Bun.file("README.md").text());
});

test("release tarball excludes project patches, including those kept for older consumers", async () => {
  const archive = new Bun.Archive(await Bun.file(`${consumerRoot}/package.tgz`).bytes());
  const files = await archive.files();
  expect([...files.keys()].filter((path) => path.endsWith(".patch"))).toEqual([]);
});

test("release tarball includes the LLM index and every linked reference", async () => {
  const archive = new Bun.Archive(await Bun.file(`${consumerRoot}/package.tgz`).bytes());
  const files = await archive.files();
  const index = files.get("package/llms.txt");
  assert(index);
  expect(await index.text()).toBe(await Bun.file("llms.txt").text());
  const links = [...(await index.text()).matchAll(/\]\(\.\/([^)]*)\)/g)];
  expect(links.length).toBeGreaterThan(1);
  for (const link of links) {
    const page = files.get(`package/${link[1]}`);
    assert(page, `Missing packed LLM page: ${link[1]}`);
    expect(await page.text()).toBe(await Bun.file(link[1]).text());
  }
});

test("every packed public entry resolves to an included artifact", async () => {
  const archive = new Bun.Archive(await Bun.file(`${consumerRoot}/package.tgz`).bytes());
  const files = await archive.files();
  const packedManifestFile = files.get("package/package.json");
  assert(packedManifestFile);
  const packedManifest: typeof manifest = JSON.parse(await packedManifestFile.text());
  for (const target of getPackageExportTargets(packedManifest.exports)) {
    const artifact = new Bun.Glob(`package/${target.replace(/^\.\//, "").replace("*", "**/*")}`);
    expect(
      [...files.keys()].some((path) => artifact.match(path)),
      `Missing packed public artifact: ${target}`,
    ).toBe(true);
  }
});

test("packed source lists generate the utilities of the chosen entries alone", async () => {
  const archive = new Bun.Archive(await Bun.file(`${consumerRoot}/package.tgz`).bytes());
  const cwd = `${consumerRoot}/tailwind-sources`;
  await Promise.all(
    [...(await archive.files())].map(([path, file]) =>
      Bun.write(`${cwd}/node_modules/@alexgorbatchev/shadcn/${path.replace(/^package\//, "")}`, file),
    ),
  );
  const generate = async (...entries: string[]): Promise<string> => {
    const path = `${cwd}/${entries.join("-").replaceAll("/", "-")}.css`;
    const imports = entries.map((entry) => `@import "@alexgorbatchev/shadcn/sources/${entry}.css";`);
    await Bun.write(path, ['@import "tailwindcss" source(none);', ...imports].join("\n"));
    const build = await Bun.build({ entrypoints: [path], plugins: [tailwind], target: "browser" });
    expect(build.success, build.logs.map((log) => log.message).join("\n")).toBe(true);
    const [output] = build.outputs;
    assert(output);
    return output.text();
  };
  const [core, calendar, nested] = await Promise.all([
    generate("core"),
    generate("core", "calendar"),
    generate("assistant-ui/approval-card"),
  ]);
  // A spinner turns in the core Button; only the calendar sizes its day cells.
  expect(core).toContain(".animate-spin");
  expect(core).not.toContain("--cell-size");
  expect(calendar).toContain(".animate-spin");
  expect(calendar).toContain("--cell-size");
  expect(nested).toContain(".flex");
}, 60_000);

test("packed assistant stylesheet resolves its companion without optional peers", async () => {
  const archive = new Bun.Archive(await Bun.file(`${consumerRoot}/package.tgz`).bytes());
  const files = await archive.files();
  const cwd = `${consumerRoot}/assistant-styles`;
  await Promise.all(
    [...files]
      .filter(([path]) => path.startsWith("package/dist/") && path.endsWith(".css"))
      .map(([path, file]) => Bun.write(`${cwd}/${path}`, file)),
  );
  const build = await Bun.build({
    entrypoints: [`${cwd}/package/dist/assistant-ui.css`],
    outdir: `${cwd}/out`,
    target: "browser",
    plugins: [
      {
        name: "enforce-stylesheet-isolation",
        setup(builder) {
          builder.onLoad({ filter: /./ }, (args) => {
            assert(args.path.startsWith(`${cwd}/`), `Resolved outside packed stylesheet: ${args.path}`);
            return undefined;
          });
        },
      },
    ],
  });
  expect(build.logs).toEqual([]);
  expect(build.success).toBe(true);
  expect(build.outputs.some((output) => output.path.endsWith(".css") && output.size > 0)).toBe(true);
});

test("the command core imports its keyboard library alone, so it works without React", async () => {
  const build = await Bun.build({
    entrypoints: ["dist/components/command-core/index.js"],
    packages: "external",
    target: "browser",
  });
  expect(build.success, build.logs.map((log) => log.message).join("\n")).toBe(true);
  const [output] = build.outputs;
  assert(output);
  const imports = new Bun.Transpiler({ loader: "js" }).scanImports(await output.text());
  expect([...new Set(imports.map((entry) => entry.path))]).toEqual(["@tanstack/hotkeys"]);
});

test.concurrent.each(fixture_featureConsumers)(
  "packed %s consumer builds and renders with only its required peers",
  async (name, peers, source, expected) => {
    const cwd = `${consumerRoot}/${name}`;
    try {
      await mkdir(cwd, { recursive: true });
      await Bun.write(
        `${cwd}/package.json`,
        JSON.stringify({
          private: true,
          type: "module",
          dependencies: {
            "@alexgorbatchev/shadcn": `../${consumerArchive}`,
            ...manifest.peerDependencies,
            ...Object.fromEntries(fixture_optionalPeerNames.map((peer) => [peer, undefined])),
            ...fixture_corePeers,
            ...Object.fromEntries(peers.map((peer) => [peer, dependencyVersions[peer]])),
          },
          devDependencies: {
            "@types/react": manifest.devDependencies["@types/react"],
            "@types/react-dom": manifest.devDependencies["@types/react-dom"],
          },
        }),
      );
      await runConsumerCommand([process.execPath, "install", "--ignore-scripts", "--prefer-offline"], cwd);
      const installedRuntimeDependencies = await getInstalledRuntimeDependencies(cwd, [
        ...fixture_corePeerNames,
        ...peers,
      ]);
      for (const peer of fixture_optionalPeerNames.filter((peer) => !installedRuntimeDependencies.has(peer))) {
        expect(await Bun.file(`${cwd}/node_modules/${peer}/package.json`).exists(), peer).toBe(false);
      }
      await Bun.write(`${cwd}/consumer.tsx`, source);
      const build = await Bun.build({
        entrypoints: [`${cwd}/consumer.tsx`],
        tsconfig: `${consumerRoot}/tsconfig.json`,
        target: "bun",
        outdir: `${cwd}/out`,
        plugins: [
          {
            name: "enforce-consumer-isolation",
            setup(builder) {
              builder.onLoad({ filter: /./ }, (args) => {
                assert(args.path.startsWith(`${cwd}/`), `Resolved outside packed consumer: ${args.path}`);
                return undefined;
              });
            },
          },
        ],
      });
      expect(build.logs).toEqual([]);
      expect(build.success).toBe(true);
      if (name === "event-calendar") {
        await Bun.write(`${cwd}/calendar.css`, '@import "@alexgorbatchev/shadcn/event-calendar.css";');
        const styles = await Bun.build({
          entrypoints: [`${cwd}/calendar.css`],
          outdir: `${cwd}/styles`,
          target: "browser",
        });
        expect(styles.success, styles.logs.map((log) => log.message).join("\n")).toBe(true);
        expect(styles.outputs.some((output) => output.path.endsWith(".css") && output.size > 0)).toBe(true);
      }
      if (name === "fonts") {
        const fontBuild = await Bun.build({
          entrypoints: [`${cwd}/node_modules/@alexgorbatchev/shadcn/dist/fonts.css`],
          target: "browser",
          outdir: `${cwd}/font-out`,
        });
        expect(fontBuild.logs).toEqual([]);
        expect(fontBuild.success).toBe(true);
        const stylesheet = fontBuild.outputs.find((output) => output.path.endsWith(".css"));
        expect(stylesheet).toBeDefined();
        assert(stylesheet);
        const assets = [...(await stylesheet.text()).matchAll(/data:font\/woff2;base64,([^"\s)]+)/g)];
        expect(assets.length).toBeGreaterThan(0);
        for (const asset of assets) {
          expect(Buffer.from(asset[1] ?? "", "base64").byteLength).toBeGreaterThan(0);
        }
      }
      const stdout = await runConsumerCommand([process.execPath, `${cwd}/out/consumer.js`], cwd);
      expect(Bun.stripANSI(stdout).trim()).toBe(expected);

      await Bun.write(
        `${cwd}/types.tsx`,
        fixture_packageTypeConsumerSource +
          `\nexport { ${fixture_featureTypeExports[name]} } from "${fixture_featureTypePaths[name] ?? `@alexgorbatchev/shadcn/${name}`}";\n`,
      );
      await Bun.write(
        `${cwd}/tsconfig.json`,
        JSON.stringify({
          compilerOptions: {
            strict: true,
            noEmit: true,
            skipLibCheck: false,
            target: "ESNext",
            module: "NodeNext",
            moduleResolution: "NodeNext",
            jsx: "react-jsx",
            types: ["react"],
            traceResolution: true,
          },
          include: ["types.tsx"],
        }),
      );
      const trace = await runConsumerCommand(
        [`${process.cwd()}/node_modules/.bin/tsc`, "-p", `${cwd}/tsconfig.json`],
        cwd,
      );
      expect(
        trace
          .split("\n")
          .filter(
            (line) => line.includes("successfully resolved to") && line.includes(`${process.cwd()}/node_modules/`),
          ),
      ).toEqual([]);
    } finally {
      await rm(cwd, { recursive: true, force: true });
    }
  },
  120_000,
);

test.concurrent.each([
  ["Bundler", "ESNext"],
  ["NodeNext", "NodeNext"],
])(
  "built declarations compile in a strict %s consumer",
  async (resolution, module) => {
    const consumerPath = `${consumerRoot}/package-types/${resolution}`;
    await mkdir(consumerPath, { recursive: true });
    await Bun.write(`${consumerPath}/consumer.tsx`, fixture_packageTypeConsumerSource);
    await Bun.write(
      `${consumerPath}/tsconfig.json`,
      JSON.stringify({
        compilerOptions: {
          strict: true,
          noEmit: true,
          skipLibCheck: false,
          target: "ESNext",
          module,
          moduleResolution: resolution,
          jsx: "react-jsx",
          types: ["react"],
        },
        include: ["consumer.tsx"],
      }),
    );
    const child = Bun.spawn(["node_modules/.bin/tsc", "--project", `${consumerPath}/tsconfig.json`], {
      stdout: "pipe",
      stderr: "pipe",
    });
    const [stdout, stderr, exitCode] = await Promise.all([
      new Response(child.stdout).text(),
      new Response(child.stderr).text(),
      child.exited,
    ]);
    expect({ stdout, stderr, exitCode }).toEqual({ stdout: "", stderr: "", exitCode: 0 });
  },
  30_000,
);

test.concurrent.each(["development", "production"])(
  "built OTP inputs initialize saved values without React warnings in %s",
  async (mode) => {
    const child = Bun.spawn([process.execPath, "--eval", fixture_otpServerRenderSource], {
      cwd: process.cwd(),
      env: { ...process.env, NODE_ENV: mode },
      stdout: "pipe",
      stderr: "pipe",
    });
    const [stdout, stderr, exitCode] = await Promise.all([
      new Response(child.stdout).text(),
      new Response(child.stderr).text(),
      child.exited,
    ]);
    expect(stderr).toBe("");
    expect(exitCode).toBe(0);
    expect(JSON.parse(stdout)).toEqual([
      { label: "Saved code", value: "123456", name: "code", maxLength: "6" },
      { label: "Empty code", value: "", name: "code", maxLength: "6" },
      { label: "Controlled code", value: "654321", name: "code", maxLength: "6" },
    ]);
  },
  20_000,
);

test.concurrent.each(["development", "production"])(
  "built scrollers server-render pending opening positions in %s",
  async (mode) => {
    const child = Bun.spawn([process.execPath, "--eval", fixture_scrollerServerRenderSource], {
      cwd: process.cwd(),
      env: { ...process.env, NODE_ENV: mode },
      stdout: "pipe",
      stderr: "pipe",
    });
    const [stdout, stderr, exitCode] = await Promise.all([
      new Response(child.stdout).text(),
      new Response(child.stderr).text(),
      child.exited,
    ]);
    expect(stderr).toBe("");
    expect(exitCode).toBe(0);
    expect(JSON.parse(stdout)).toEqual({
      hasWindow: false,
      transcripts: [
        { position: "start", rootPending: false, viewport: { label: "Messages", tabIndex: "0", pending: false } },
        { position: "end", rootPending: true, viewport: { label: "Messages", tabIndex: "0", pending: true } },
        { position: "last-anchor", rootPending: true, viewport: { label: "Messages", tabIndex: "0", pending: true } },
      ].map((transcript) => ({
        ...transcript,
        content: { relevant: "additions", busy: "true" },
        items: [
          { id: "question", anchor: "true" },
          { id: "answer", anchor: "false" },
        ],
        controls: [{ type: "button", inert: true, tabIndex: "-1", active: "false" }],
      })),
    });
  },
  20_000,
);

test.concurrent.each(["development", "production"])(
  "built package renders native buttons with React in %s",
  async (mode) => {
    const child = Bun.spawn([process.execPath, "--eval", fixture_packageRenderSource], {
      cwd: consumerRoot,
      env: { ...process.env, NODE_ENV: mode },
      stdout: "pipe",
      stderr: "pipe",
    });
    const [stdout, stderr, exitCode] = await Promise.all([
      new Response(child.stdout).text(),
      new Response(child.stderr).text(),
      child.exited,
    ]);
    expect(stderr).toBe("");
    expect(exitCode).toBe(0);
    expect(JSON.parse(stdout)).toEqual([
      { type: "button", disabled: false, text: "Save" },
      { type: "button", disabled: true, text: "Archive" },
    ]);
  },
  20_000,
);

test.concurrent.each(["development", "production"])(
  "built charts render on the server without browser globals in %s",
  async (mode) => {
    const child = Bun.spawn([process.execPath, "--eval", fixture_chartServerRenderSource], {
      cwd: process.cwd(),
      env: { ...process.env, NODE_ENV: mode },
      stdout: "pipe",
      stderr: "pipe",
    });
    const [stdout, stderr, exitCode] = await Promise.all([
      new Response(child.stdout).text(),
      new Response(child.stderr).text(),
      child.exited,
    ]);
    expect(stderr).toBe("");
    expect(exitCode).toBe(0);
    expect(JSON.parse(stdout)).toEqual({
      hasBrowserCSS: false,
      charts: [{ id: "chart-visitors: daily[α]", label: "Monthly visitors" }],
      styleCount: 2,
    });
  },
  20_000,
);

test.concurrent.each(["development", "production"])(
  "built questionnaires server-render saved navigation and shortcuts in %s",
  async (mode) => {
    const child = Bun.spawn([process.execPath, "--eval", fixture_questionnaireServerRenderSource], {
      cwd: process.cwd(),
      env: { ...process.env, NODE_ENV: mode },
      stdout: "pipe",
      stderr: "pipe",
    });
    const [stdout, stderr, exitCode] = await Promise.all([
      new Response(child.stdout).text(),
      new Response(child.stderr).text(),
      child.exited,
    ]);
    expect(stderr).toBe("");
    expect(exitCode).toBe(0);
    expect(JSON.parse(stdout)).toEqual({
      hasWindow: false,
      items: [
        { active: false, hidden: true, inert: true, disabled: false },
        { active: false, hidden: true, inert: true, disabled: true },
        { active: true, hidden: false, inert: false, disabled: false },
      ],
      choices: [
        { value: "build", disabled: false, shortcut: "1" },
        { value: "private", disabled: true, shortcut: "1" },
        { value: "unavailable", disabled: true, shortcut: null },
        { value: "tests", disabled: false, shortcut: "1" },
      ],
      actions: [
        { type: "button", hidden: false, inert: false, text: "Previous" },
        { type: "button", hidden: true, inert: true, text: "Next" },
        { type: "submit", hidden: false, inert: false, text: "Submit" },
      ],
      progress: { current: "2", total: "2", text: "Question 2 of 2" },
    });
  },
  20_000,
);
