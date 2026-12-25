import { useEffect, useState, type ReactElement } from "react";
import { ArrowUpRightIcon, ChevronRightIcon, FileTextIcon } from "lucide-react";
import { CopyButton } from "../../../src/components/CopyButton";
import { OptionSelect } from "../../../src/components/OptionSelect";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "../../../src/components/Tabs";
import { useTheme } from "../../../src/hooks/useTheme";
import { categoryLabel } from "../categoryLabel";
import type { IReference, ISiteProps } from "../types";
import { CodeBlock } from "./CodeBlock";

interface IReferenceProps extends Pick<ISiteProps, "site" | "root"> {
  page: IReference;
}

export function Reference({ site, root, page }: IReferenceProps): ReactElement {
  const { entry, examples } = page;
  const [selected, setSelected] = useState<string>();
  const id = selected ?? examples[0].id;
  const example = examples.find((item) => item.id === id) ?? examples[0];
  const { resolvedTheme, preset } = useTheme();
  useEffect(() => {
    const slug = new URLSearchParams(location.search).get("example");
    setSelected(examples.find((item) => item.slug === slug)?.id ?? examples[0].id);
  }, [examples]);
  function selectExample(next: string): void {
    const url = new URL(location.href);
    const selection = examples.find((item) => item.id === next);
    if (!selection || selection === examples[0]) url.searchParams.delete("example");
    else url.searchParams.set("example", selection.slug);
    url.hash = "";
    history.replaceState(null, "", url);
    setSelected(next);
  }
  const markdown = root + entry.markdown;
  const [text, setText] = useState("");
  useEffect(() => {
    const controller = new AbortController();
    void fetch(markdown, { signal: controller.signal })
      .then((response) => (response.ok ? response.text() : ""))
      .then(setText)
      .catch(() => setText(""));
    return () => controller.abort();
  }, [markdown]);
  const category = categoryLabel(entry.category);
  // Storybook's embed mode skips the story's play function. The user controls the example.
  const preview = `${root}storybook/iframe.html?id=${id}&viewMode=story&embed=true&globals=theme:${resolvedTheme};preset:${preset}`;
  return (
    <div className="page docs-layout">
      <nav className="rail" aria-label="Component group">
        <a href={root + "components/"}>All components</a>
        <h2>{category}</h2>
        {site.components
          .filter((item) => item.category === entry.category)
          .map(({ path, name }) => (
            <a key={path} aria-current={path === entry.path ? "page" : undefined} href={root + path}>
              {name}
            </a>
          ))}
      </nav>
      <article className="prose reference">
        <div className="crumbs">
          <a href={root + "components/"}>Components</a>
          <ChevronRightIcon aria-hidden />
          <a href={root + "components/#" + entry.category}>{category}</a>
        </div>
        <h1>{entry.name}</h1>
        {page.description && <p className="intro">{page.description.replaceAll("`", "")}</p>}
        <div className="resource-links">
          {text && <CopyButton label="Copy Markdown" value={text} />}
          <a href={markdown}>
            <FileTextIcon aria-hidden />
            Markdown
          </a>
          <a href={root + entry.json}>JSON</a>
          {page.props.length > 0 && <a href="#props">Props</a>}
          <a href={root + entry.storybook}>
            Storybook Docs <ArrowUpRightIcon aria-hidden />
          </a>
          <a href={page.source}>
            Source <ArrowUpRightIcon aria-hidden />
          </a>
        </div>
        <Tabs defaultValue="preview" className="examples">
          <div className="example-controls">
            <TabsList aria-label="Example view">
              <TabsTrigger value="preview">Preview</TabsTrigger>
              <TabsTrigger value="code">Code</TabsTrigger>
            </TabsList>
            {examples.length > 1 && (
              <div>
                <OptionSelect
                  aria-label="Example"
                  width="full"
                  value={id}
                  onValueChange={selectExample}
                  options={examples.map(({ id, name }) => ({ value: id, label: name }))}
                />
              </div>
            )}
          </div>
          <TabsContent value="preview" className="demo-frame">
            {selected && <iframe title={`${entry.name} — ${example.name}`} src={preview} />}
          </TabsContent>
          <TabsContent value="code">
            {example.kind === "story" && (
              <p>
                Storybook excerpt. The <a href={page.source}>full source</a> includes local helpers and imports.
              </p>
            )}
            {example.code ? (
              <CodeBlock label={example.name} code={example.code} />
            ) : (
              <p>This example renders the component with its defaults.</p>
            )}
          </TabsContent>
        </Tabs>
        <a className="open-story" href={`${root}storybook/?path=/story/${id}`}>
          Open {example.name} in Storybook <ArrowUpRightIcon aria-hidden />
        </a>
        <h2>Usage</h2>
        {entry.import ? (
          <>
            <p>
              Start with the <a href={root + "docs/"}>core setup</a> and include the following in your app.
            </p>
            {entry.category.startsWith("assistant-ui/native/") && (
              <p>
                Native examples run inside an <code>AssistantRuntimeProvider</code>. Connect it to your app’s assistant
                runtime before mounting the component.
              </p>
            )}
            {entry.install && <CodeBlock label="Additional peers" code={entry.install} />}
            <CodeBlock label="Import" code={entry.import} />
            {entry.exports.length > 1 && (
              <p>
                This entry point also exports <code>{entry.exports.slice(1).join(", ")}</code>.
              </p>
            )}
            {entry.stylesheet && <CodeBlock label="Stylesheet" code={entry.stylesheet} />}
          </>
        ) : (
          <p>
            This example uses local helpers. See the <a href={markdown}>reference</a> for its dependencies and{" "}
            <a href={page.source}>source</a> for the implementation.
          </p>
        )}
        {page.props.length > 0 && (
          <>
            <h2 id="props">Component props</h2>
            <p>
              These props come from the package’s TypeScript definitions. A question mark means the prop is optional.
              See <a href={root + entry.storybook}>Storybook Docs</a> for more controls and the package declarations for
              inherited props and overloads.
            </p>
            <dl className="prop-list">
              {page.props.map(({ name, type, optional, description }) => (
                <div key={name}>
                  <dt>
                    {name}
                    {optional && "?"}
                  </dt>
                  <dd>
                    <code>{type}</code>
                    {description && <p>{description.replaceAll("`", "")}</p>}
                  </dd>
                </div>
              ))}
            </dl>
          </>
        )}
      </article>
    </div>
  );
}
