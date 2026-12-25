import { createTestDirectory } from "../createTestDirectory";
import { afterEach, expect, test } from "bun:test";
import { mkdir, rm } from "node:fs/promises";
import { buildLlmDocs } from "../buildLlmDocs";
import type { StoryReference } from "../llm-docs/types";

const roots: string[] = [];

afterEach(async () => {
  await Promise.all(roots.splice(0).map((root) => rm(root, { recursive: true, force: true })));
});

async function createProject(): Promise<string> {
  const root = await createTestDirectory("llm-docs-tests");
  roots.push(root);
  await mkdir(root, { recursive: true });
  await Promise.all([
    Bun.write(
      `${root}/package.json`,
      JSON.stringify({
        name: "@test/ui",
        description: "Test controls.",
        exports: { ".": { import: "./dist/index.js" }, "./chart": { import: "./dist/components/chart/index.js" } },
      }),
    ),
    Bun.write(
      `${root}/tsconfig.json`,
      JSON.stringify({ compilerOptions: { moduleResolution: "bundler", module: "esnext", jsx: "react-jsx" } }),
    ),
    Bun.write(`${root}/README.md`, "# Setup\n\nUse the real theme.\n"),
    Bun.write(`${root}/src/index.ts`, 'export { Button as Action } from "./components/Button";'),
    Bun.write(`${root}/src/components/Button.tsx`, "export function Button() { return null; }"),
    Bun.write(`${root}/src/components/chart/index.ts`, 'export { Chart } from "./Chart";'),
    Bun.write(`${root}/src/components/chart/Chart.tsx`, "export function Chart() { return null; }"),
    Bun.write(
      `${root}/src/components/stories/actions/Button.stories.tsx`,
      `
import { Button as LocalButton } from "../../Button";
import { useState } from "react";
const meta = {
  title: "@test/ui/components/actions/Button",
  component: LocalButton,
  parameters: { docs: { description: { component: "It's a " + "control with {braces}." } } },
  args: { children: "Save", disabled: false },
  argTypes: { variant: { options: ["default", "outline"] } },
} satisfies Meta<typeof LocalButton>;
export default meta;
export const Default: Story = {};
export const Disabled: Story = { ...Default, args: { disabled: true } };
export const Nested: Story = {
  render: function Render(args) { const text = "} apostrophe's"; return <LocalButton {...args}>{text}</LocalButton>; },
  play: () => { throw new Error("never execute stories"); },
};
export const Inherited: Story = { ...Nested, args: { disabled: true }, globals: { theme: "dark" } };
`,
    ),
    Bun.write(
      `${root}/src/components/stories/charts/Button.stories.tsx`,
      `
import { Chart } from "../../chart/Chart";
export default { title: "@test/ui/components/charts/Button", component: Chart };
export const Default = { render: () => <Chart /> };
`,
    ),
  ]);
  return root;
}

test("generates linked docs with public aliases, optional entrypoints, metadata, and faithful CSF examples", async () => {
  const root = await createProject();
  await buildLlmDocs(root);
  expect(await Bun.file(`${root}/llms.txt`).text()).toBe(
    "# @test/ui\n\n> Test controls.\n\nGenerated from the public package exports and Storybook sources.\n\n## Guide\n\n- [Setup and usage](./llms/setup.md)\n\n## actions\n\n- [Button](./llms/components/actions/Button.md): It's a control with {braces}.\n\n## charts\n\n- [Button](./llms/components/charts/Button.md)\n",
  );
  expect(await Bun.file(`${root}/.cache/llm-docs-public/llms.txt`).text()).toBe(
    await Bun.file(`${root}/llms.txt`).text(),
  );
  expect(await Bun.file(`${root}/llms/llms.txt`).exists()).toBe(false);
  expect(await Bun.file(`${root}/llms/setup.md`).text()).toBe("# Setup\n\nUse the real theme.\n");
  const doc = await Bun.file(`${root}/llms/components/actions/Button.md`).text();
  expect(doc).toMatchSnapshot();
  const chart = await Bun.file(`${root}/llms/components/charts/Button.md`).text();
  expect(chart).toMatchSnapshot();
});

test("the agent index distinguishes the installed version from the published JSON catalog", async () => {
  const root = await createProject();
  const manifest = await Bun.file(`${root}/package.json`).json();
  await Bun.write(
    `${root}/package.json`,
    JSON.stringify({ ...manifest, version: "1.2.3", homepage: "https://example.org/ui/" }),
  );
  await buildLlmDocs(root);
  const index = await Bun.file(`${root}/llms.txt`).text();
  expect(index).toContain("[Published JSON catalog](https://example.org/ui/catalog.json)");
  expect(index).toContain("version 1.2.3");
  expect(index).toContain("[Button](./llms/components/actions/Button.md)");
});

test("release documentation links to the same tagged source in setup, Markdown and site references", async () => {
  const root = await createProject();
  const manifest = await Bun.file(`${root}/package.json`).json();
  await Bun.write(
    `${root}/package.json`,
    JSON.stringify({ ...manifest, repository: { url: "git+https://github.com/test/ui.git" } }),
  );
  await Bun.write(`${root}/README.md`, "[Guide](./docs/guide.md)");
  await buildLlmDocs(root, "v1.2.3");
  const base = "https://github.com/test/ui/blob/v1.2.3/";
  const source = base + "src/components/stories/actions/Button.stories.tsx";
  expect(await Bun.file(`${root}/llms/setup.md`).text()).toContain(`[Guide](${base}docs/guide.md)`);
  expect(await Bun.file(`${root}/llms/components/actions/Button.md`).text()).toContain(`](${source})`);
  const references: StoryReference[] = await Bun.file(`${root}/.cache/story-references.json`).json();
  expect(references[0].sourceUrl).toBe(source);
});

test("links named story exports to their examples and uses the package's public component name", async () => {
  const root = await createProject();
  const path = `${root}/src/components/stories/actions/Button.stories.tsx`;
  await Bun.write(
    path,
    `${await Bun.file(path).text()}
    const Internal: Story = { ...Nested, args: { disabled: true } };
    export { Internal as Example };
  `,
  );
  await buildLlmDocs(root);
  const markdown = await Bun.file(`${root}/llms/components/actions/Button.md`).text();
  expect(markdown).toContain("### Example");
  expect(markdown).not.toContain("### Internal");
  expect(markdown).toContain("## React example");
  expect(markdown).toContain("<Action disabled={false}>Save</Action>");
  const references: StoryReference[] = await Bun.file(`${root}/.cache/story-references.json`).json();
  expect(references[0].component).toEqual({ name: "Action", path: "@test/ui" });
  expect(references[0].examples.Example.kind).toBe("story");
  expect(references[0].examples.Example.code).toContain("disabled: true");
  expect(references[0].examples.Example.code).toContain("<LocalButton");
  expect(references[0].examples.Example.code).not.toContain("never execute stories");
  expect(references[0].examples.Disabled.kind).toBe("component");
  expect(references[0].examples.Disabled.code).toContain('import { Action } from "@test/ui";');
  expect(references[0].examples.Disabled.code).toContain("<Action disabled>Save</Action>");
  expect(references[1].component).toEqual({ name: "Chart", path: "@test/ui/chart" });
});

test("portable examples import literal icons and leave local or dynamic JSX to Storybook", async () => {
  const root = await createProject();
  await Bun.write(
    `${root}/src/components/stories/actions/Button.stories.tsx`,
    `
    import { Button } from "../../Button";
    import { SaveIcon } from "lucide-react";
    export default { title: "@test/ui/components/actions/Button", component: Button };
    export const Default = { args: { children: (<><SaveIcon aria-hidden data-icon="inline-start" />Save</>) } };
    export const Editable = {
      args: { children: "Save changes", disabled: true },
      render: (args) => <Button {...args}><SaveIcon aria-hidden data-icon="inline-start" />{args.children}</Button>
    };
    export const Other = { args: { children: "Send" }, render: (args) => <Button {...args}>{other.children}</Button> };
    export const Unused = { args: { children: "Save" }, render: (args) => <Button {...args} /> };
    export const Nested = { args: { children: "Save" }, render: (args) => <Button {...args}><span>{args.children}</span></Button> };
    export const Forwarded = { args: { children: "Save" }, render: (args) => <Button {...args}>{args.children}<Button {...args} /></Button> };
    export const Local = { args: { children: <CustomIcon /> } };
    export const Dynamic = { args: { children: <SaveIcon color={color} /> } };
  `,
  );
  await buildLlmDocs(root);
  const [button]: StoryReference[] = await Bun.file(`${root}/.cache/story-references.json`).json();
  expect(button.examples.Default.kind).toBe("component");
  expect(button.examples.Default.code).toContain('import { SaveIcon } from "lucide-react";');
  expect(button.examples.Default.code).toContain('<SaveIcon aria-hidden data-icon="inline-start" />');
  expect(button.examples.Editable.kind).toBe("component");
  expect(button.examples.Editable.code).toContain("<Button disabled>");
  expect(button.examples.Editable.code).toContain('<SaveIcon aria-hidden data-icon="inline-start" />');
  expect(button.examples.Editable.code).toContain("Save changes");
  expect(button.examples.Editable.code).not.toContain("args");
  expect(button.examples.Other.kind).toBe("story");
  expect(button.examples.Unused.kind).toBe("story");
  expect(button.examples.Nested.kind).toBe("story");
  expect(button.examples.Forwarded.kind).toBe("story");
  expect(button.examples.Local.kind).toBe("story");
  expect(button.examples.Dynamic.kind).toBe("story");
});

test("static renders use public names and literal args without copying fixtures or executing story code", async () => {
  const root = await createProject();
  await Bun.write(
    `${root}/src/components/stories/actions/Button.stories.tsx`,
    `
    import { Button as LocalButton } from "../../Button";
    import { SaveIcon as Save } from "lucide-react";
    export default {
      title: "@test/ui/components/actions/Button",
      component: LocalButton,
      args: { disabled: false },
      render: (args) => (
        <div><LocalButton {...args}><Save aria-hidden />Save</LocalButton></div>
      ),
    };
    export const Default = { args: { disabled: true } };
    export const Nested = { render: () => <LocalButton icon={<Save />}>Send</LocalButton> };
    export const Siblings = { render: () => <><LocalButton /><LocalButton /></> };
    export const Decorated = { decorators: [wrap] };
    export const Dynamic = { render: () => <LocalButton>{getLabel()}</LocalButton> };
    export const Local = { render: () => <LocalButton><Fixture /></LocalButton> };
    export const Spread = { render: () => <LocalButton {...fixture} /> };
  `,
  );
  await buildLlmDocs(root);
  const [button]: StoryReference[] = await Bun.file(`${root}/.cache/story-references.json`).json();
  const example = button.examples.Default;
  expect(example.kind).toBe("component");
  expect(example.code).toContain('import { Action as LocalButton } from "@test/ui";');
  expect(example.code).toContain('import { SaveIcon as Save } from "lucide-react";');
  expect(example.code).toContain("<LocalButton disabled>");
  expect(example.code).not.toContain("args");
  expect(button.examples.Nested.kind).toBe("component");
  expect(button.examples.Nested.code).toContain("<LocalButton icon={<Save />}>Send</LocalButton>");
  expect(button.examples.Siblings.code).toContain("<>");
  expect(button.examples.Siblings.code).toContain("</>");
  for (const key of ["Decorated", "Dynamic", "Local", "Spread"]) expect(button.examples[key].kind).toBe("story");
  const doc = await Bun.file(`${root}/llms/components/actions/Button.md`).text();
  expect(doc).toContain(example.code);
});

test("a local example wrapper keeps the import for its unambiguous public component", async () => {
  const root = await createProject();
  await Bun.write(
    `${root}/src/components/stories/charts/Chart.stories.tsx`,
    `
    function Fixture() { return null; }
    export default { title: "@test/ui/components/charts/Chart", component: Fixture };
    export const Default = {};
  `,
  );
  await buildLlmDocs(root);
  const markdown = await Bun.file(`${root}/llms/components/charts/Chart.md`).text();
  expect(markdown).toContain('import { Chart } from "@test/ui/chart";');
  expect(markdown).not.toContain("## React example");
});

test("regeneration removes stale pages and produces identical output", async () => {
  const root = await createProject();
  await buildLlmDocs(root);
  const first = await Bun.file(`${root}/llms.txt`).text();
  await Bun.write(`${root}/llms/components/stale.md`, "obsolete");
  await buildLlmDocs(root);
  expect(await Bun.file(`${root}/llms.txt`).text()).toBe(first);
  expect(await Bun.file(`${root}/llms/components/stale.md`).exists()).toBe(false);
});

test("documents local props and related public controls without indexing other demo dependencies", async () => {
  const root = await createProject();
  await Bun.write(
    `${root}/src/components/Button.tsx`,
    `
    interface Props {
      /** The visible label. */
      label: string;
      tone?: "quiet" | "strong";
    }
    export function Button(props: Props) { return null; }
    export function IconButton() { return null; }
  `,
  );
  await Bun.write(`${root}/src/index.ts`, 'export { Button, IconButton } from "./components/Button";');
  await Bun.write(
    `${root}/src/components/stories/actions/Button.stories.tsx`,
    `
    import { Button, IconButton } from "../../Button";
    import { Chart } from "../../chart/Chart";
    export default { title: "@test/ui/components/actions/Button", component: Button };
    export const Default = { args: { label: "Save" } };
    export const Icon = { render: () => <IconButton /> };
  `,
  );
  await buildLlmDocs(root);
  const [button]: StoryReference[] = await Bun.file(`${root}/.cache/story-references.json`).json();
  expect(button.parts).toEqual(["IconButton"]);
  expect(button.props[0]).toEqual({
    name: "label",
    type: "string",
    description: "The visible label.",
    optional: false,
  });
  const doc = await Bun.file(`${root}/llms/components/actions/Button.md`).text();
  expect(doc).toContain("// The visible label.\n  label: string;");
  expect(doc).toContain('tone?: "quiet" | "strong";');
});

test("invalid story metadata fails before replacing previously generated docs", async () => {
  const root = await createProject();
  await buildLlmDocs(root);
  const first = await Bun.file(`${root}/llms.txt`).text();
  await Bun.write(`${root}/src/components/stories/actions/Button.stories.tsx`, "export default { title: getTitle() };");
  await expect(buildLlmDocs(root)).rejects.toThrow(
    "Cannot resolve story title: src/components/stories/actions/Button.stories.tsx",
  );
  expect(await Bun.file(`${root}/llms.txt`).text()).toBe(first);
});
