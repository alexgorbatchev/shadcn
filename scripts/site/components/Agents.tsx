import type { ReactElement } from "react";
import { ArrowUpRightIcon } from "lucide-react";
import { CopyButton } from "../../../src/components/CopyButton";
import type { ISiteProps } from "../types";
import { CodeBlock } from "./CodeBlock";

const RESOURCES = [
  { path: "llms.txt", description: "Start here. Follow relative links to each component’s Markdown reference." },
  { path: "llms/setup.md", description: "Check installation, feature peers, provider setup and theme imports." },
  {
    path: "catalog.json",
    description: "Find public exports, install commands, stylesheets and example links by name and category.",
  },
  {
    path: "llms/components/actions/Button.md",
    description: "Read an example with imports, controls, default arguments and story excerpts.",
  },
  {
    path: "components/actions/button/reference.json",
    description: "Inspect one component’s props, code samples and links to individual examples.",
  },
];

export function Agents({ root, site }: Pick<ISiteProps, "root" | "site">): ReactElement {
  return (
    <article className="page prose agent-guide">
      <h1>For agents</h1>
      <p className="intro">
        Use the reference that matches the app’s installed package. Every page below is a static file you can read
        without JavaScript.
      </p>
      <h2>Inside a project</h2>
      <p>Run this from the app root. Resolve the links relative to the installed package directory.</p>
      <CodeBlock label="Read the installed index" code={`cat node_modules/${site.name}/llms.txt`} />
      <h2>
        Published reference <span>v{site.version}</span>
      </h2>
      <p>
        Look up a component in the catalog, then follow its <code>json</code> or <code>markdown</code> link. Resolve
        paths against the catalog URL. Names can repeat across categories, so use the path as the unique key.
      </p>
      <ul className="resources">
        {RESOURCES.map(({ path, description }) => (
          <li key={path}>
            <div>
              <a href={root + path}>
                {path} <ArrowUpRightIcon aria-hidden />
              </a>
              <p>{description}</p>
            </div>
            <CopyButton
              size="icon-lg"
              hitArea="large"
              label={`Copy URL for ${path}`}
              value={() => new URL(root + path, document.baseURI).href}
            />
          </li>
        ))}
      </ul>
      <h2>Using the examples</h2>
      <p>
        Use examples marked <code>component</code> as React modules. Examples marked <code>story</code> are Storybook
        excerpts and may need local helpers or providers. Follow the source link for those dependencies. Entries without
        a public import describe examples or internal parts.
      </p>
      <p>
        Open a <a href={root + "components/"}>component page</a> to copy its full Markdown, or find it through the
        page’s <code>text/markdown</code> alternate link.
      </p>
    </article>
  );
}
