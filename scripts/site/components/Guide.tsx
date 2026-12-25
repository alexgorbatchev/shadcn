import type { ReactElement } from "react";
import { ArrowRightIcon, FileTextIcon } from "lucide-react";
import { ButtonLink } from "../../../src/components/ButtonLink";
import type { Page } from "../types";
import { CodeBlock } from "./CodeBlock";

interface IGuideProps {
  root: string;
  page: Extract<Page, { kind: "docs" }>;
}

const CSS = `@import "tailwindcss" source(".");
@import "@alexgorbatchev/shadcn/theme.css";
@import "@alexgorbatchev/shadcn/fonts.css";
@import "@alexgorbatchev/shadcn/sources/core.css";`;

const APP = `import { useState } from "react";
import { PlusIcon } from "lucide-react";
import { Button, DensityProvider, ThemeProvider } from "@alexgorbatchev/shadcn";
import "./styles.css";

export function App() {
  const [count, setCount] = useState(0);
  return (
    <ThemeProvider defaultTheme="system">
      <DensityProvider density="comfortable" touchOnMobile>
        <Button onClick={() => setCount(count + 1)}>
          <PlusIcon aria-hidden /> Add one ({count})
        </Button>
      </DensityProvider>
    </ThemeProvider>
  );
}`;

export function Guide({ page, root }: IGuideProps): ReactElement {
  return (
    <div className="page docs-layout">
      <nav aria-label="On this page" className="rail">
        <h2>Getting started</h2>
        <a href="#install">Installation</a>
        <a href="#styles">Styles</a>
        <a href="#usage">First component</a>
        <a href="#features">Optional features</a>
        <h2>Reference</h2>
        <a href={root + "components/"}>All components</a>
        <a href={root + "agents/"}>For agents</a>
      </nav>
      <article className="prose">
        <h1>Getting started</h1>
        <p className="intro">
          Add the library to a Bun app with React and React DOM 19.3. This example uses Tailwind CSS v4 and JetBrains
          Mono.
        </p>
        <h2 id="install">Install the package and core peers</h2>
        <p>Your app owns the dependencies. Run these commands from its root.</p>
        <CodeBlock
          label="Install command"
          code={`${page.install}\nbun add -d tailwindcss bun-plugin-tailwind\n${page.fonts}`}
        />
        <p>
          Base UI 1.10.0 includes the dialog focus fix. Remove any old focus patch when upgrading. If you still use Base
          UI 1.9.0, save the{" "}
          <a href="base-ui-react-1.9.0.patch" download>
            focus patch
          </a>{" "}
          next to your <code>package.json</code>. It keeps dialogs from moving focus away from a newly selected input.
          Merge this entry into the file and run <code>bun install</code>.
        </p>
        <CodeBlock
          label="package.json"
          code={`{
  "patchedDependencies": {
    "@base-ui/react@1.9.0": "base-ui-react-1.9.0.patch"
  }
}`}
        />
        <h2 id="styles">Load the theme</h2>
        <p>
          Register the Tailwind plugin when serving the app with Bun. Skip this step if your build already processes
          Tailwind v4.
        </p>
        <CodeBlock label="bunfig.toml" code={'[serve.static]\nplugins = ["bun-plugin-tailwind"]'} />
        <p>
          Import the core utilities after the theme. If you supply your own font, omit the font package and its
          stylesheet.
        </p>
        <CodeBlock label="src/styles.css" code={CSS} />
        <h2 id="usage">Render a component</h2>
        <p>
          Use one theme provider per document. Choose compact, comfortable or touch density for each region. The example
          switches to touch controls on narrow screens and coarse pointers.
        </p>
        <CodeBlock label="src/App.tsx" code={APP} />
        <h2 id="features">Add optional features</h2>
        <p>
          Each component page lists its public import and Tailwind source. For example,{" "}
          <a href={root + "components/dates/calendar/"}>Calendar</a> uses its own package entry and DayPicker. Install
          the peers for the features you use.
        </p>
        <div className="actions">
          <ButtonLink size="lg" href={root + "components/"}>
            <ArrowRightIcon aria-hidden />
            Browse components
          </ButtonLink>
          <ButtonLink size="lg" variant="outline" href={root + "llms/setup.md"}>
            <FileTextIcon aria-hidden />
            Full setup guide
          </ButtonLink>
        </div>
      </article>
    </div>
  );
}
