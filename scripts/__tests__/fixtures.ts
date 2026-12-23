import manifest from "../../package.json";
export { fixture_treePackageSource } from "./fixtures/treePackageSource";

export const fixture_scrollGuardBrowserSource: string = `
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { LayoutGuard, ScrollGuard, ThemeProvider } from "@alexgorbatchev/shadcn";

const root = createRoot(document.getElementById("root"));
root.render(
  <StrictMode>
    <ThemeProvider forcedTheme="dark" controlledTheme={{ theme: "dark", setTheme: () => {} }}>
      <ScrollGuard />
      <LayoutGuard />
      <div id="layout-boundary" data-layout-boundary="" style={{ width: 100, height: 100 }}>
        <div id="escaped" style={{ width: 150, height: 50 }} />
      </div>
      <div id="guarded" data-scroll="none" style={{ width: 100, height: 100, overflow: "auto" }}>
        <div style={{ width: 50, height: 300 }}>Overflowing content</div>
      </div>
    </ThemeProvider>
  </StrictMode>,
);
let frames = 0;
function ready() {
  if (++frames < 12) requestAnimationFrame(ready);
  else document.body.dataset.checked = "true";
}
requestAnimationFrame(ready);
`;
export const fixture_coverageConfigSource: string = `
import { defineConfig } from "vitest/config";
export default defineConfig({
  root: import.meta.dirname,
  logLevel: "silent",
  test: {
    include: ["test/*.test.ts"],
    coverage: { provider: "istanbul", include: ["src/**/*.ts"], reporter: ["json"], reportsDirectory: "coverage" },
  },
  plugins: [{
    name: "test:concurrent-uncovered-transform",
    transform: {
      order: "post",
      async handler(code, id) {
        if (id.includes("/src/uncovered.ts") && id.includes("vitest-uncovered-coverage=true")) {
          await this.environment.transformRequest(import.meta.dirname + "/src/other.ts?concurrent-transform");
        }
      },
    },
  }],
});
`;
export const fixture_coverageTestSource: string = `
import { expect, test } from "vitest";
import { covered } from "../src/covered.js";
test("executes the covered module", () => expect(covered(2)).toBe(3));
`;
export const fixture_packageTypeConsumerSource: string = `
import { Button, ContextMenuCheckboxItem, DropdownMenuCheckboxItem, MenubarCheckboxItem,
  PaginationPrevious, PaginationNext, FieldSeparator } from "@alexgorbatchev/shadcn";

const elements = [
  <Button density="compact" onClick={(event) => event.currentTarget.focus()}>Save</Button>,
  <ContextMenuCheckboxItem checked onCheckedChange={(checked) => checked.valueOf()}>Show</ContextMenuCheckboxItem>,
  <DropdownMenuCheckboxItem checked onCheckedChange={(checked) => checked.valueOf()}>Show</DropdownMenuCheckboxItem>,
  <MenubarCheckboxItem checked onCheckedChange={(checked) => checked.valueOf()}>Show</MenubarCheckboxItem>,
  <PaginationPrevious href="?page=1" text="Back" density="compact" />,
  <PaginationNext href="?page=3" text="Forward" density="comfortable" />,
  <FieldSeparator density="compact"><span>Or</span></FieldSeparator>,
];
void elements;
`;

export const fixture_packageRenderSource: string = `
import { renderToStaticMarkup } from "react-dom/server";
import { jsx } from "react/jsx-runtime";
import { Button } from "@alexgorbatchev/shadcn";

const buttons = [];
const markup = renderToStaticMarkup(jsx("main", {
  children: [jsx(Button, { children: "Save" }, "save"), jsx(Button, { disabled: true, children: "Archive" }, "archive")],
}));
const rewriter = new HTMLRewriter().on("button", {
  element(element) {
    buttons.push({ type: element.getAttribute("type"), disabled: element.hasAttribute("disabled"), text: "" });
  },
  text(chunk) {
    buttons[buttons.length - 1].text += chunk.text;
  },
});
await rewriter.transform(new Response(markup)).text();
console.log(JSON.stringify(buttons));
`;

export const fixture_otpServerRenderSource: string = `
import { renderToString } from "react-dom/server";
import { jsx } from "react/jsx-runtime";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@alexgorbatchev/shadcn/input-otp";

const inputs = [];
const markup = renderToString(jsx("main", {
  children: [
    { label: "Saved code", defaultValue: "123456" },
    { label: "Empty code", defaultValue: "" },
    { label: "Controlled code", defaultValue: "123456", value: "654321" },
  ].map(({ label, ...props }) => jsx(InputOTP, {
    ...props, maxLength: 6, name: "code", "aria-label": label,
    children: jsx(InputOTPGroup, {
      children: Array.from({ length: 6 }, (_, index) => jsx(InputOTPSlot, { index }, index)),
    }),
  }, label)),
}));
await new HTMLRewriter().on("input", {
  element(element) {
    inputs.push({ label: element.getAttribute("aria-label"), value: element.getAttribute("value"),
      name: element.getAttribute("name"), maxLength: element.getAttribute("maxlength") });
  },
}).transform(new Response(markup)).text();
console.log(JSON.stringify(inputs));
`;

export const fixture_chartServerRenderSource: string = `
import { renderToString } from "react-dom/server";
import { jsx } from "react/jsx-runtime";
import { Bar, BarChart } from "recharts";
import { ChartContainer, ChartStyle } from "@alexgorbatchev/shadcn/chart";

const config = { desktop: { label: "Desktop", theme: { light: "var(--primary)", dark: "var(--success)" } } };
const markup = renderToString(jsx("main", {
  children: [
    jsx(ChartContainer, {
      id: "visitors: daily[α]",
      "aria-label": "Monthly visitors",
      config,
      children: jsx(BarChart, { data: [{ desktop: 186 }], children: jsx(Bar, { dataKey: "desktop" }) }),
    }, "chart"),
    jsx(ChartStyle, { id: "standalone: daily[α]", config }, "style"),
  ],
}));
const charts = [];
let styleCount = 0;
await new HTMLRewriter()
  .on("[data-chart]", { element(element) {
    charts.push({ id: element.getAttribute("data-chart"), label: element.getAttribute("aria-label") });
  } })
  .on("style", { element() { styleCount += 1; } })
  .transform(new Response(markup)).text();
console.log(JSON.stringify({ hasBrowserCSS: typeof CSS !== "undefined", charts, styleCount }));
`;

export const fixture_questionnaireServerRenderSource: string = `
import { renderToString } from "react-dom/server";
import { jsx, jsxs } from "react/jsx-runtime";
import { Questionnaire, QuestionnaireProgress, QuestionnaireItem, QuestionnaireTitle, QuestionnaireChoice,
  QuestionnaireActions, QuestionnairePrevious, QuestionnaireNext, QuestionnaireSubmit } from "@alexgorbatchev/shadcn/questionnaire";
const markup = renderToString(jsxs(Questionnaire, {
  defaultItem: "review", shortcuts: "numbers",
  items: [
    { name: "task", required: true, choices: [{ value: "build" }] },
    { name: "disabled", disabled: true, choices: [{ value: "private" }] },
    { name: "review", required: true, choices: [{ value: "unavailable", disabled: true }, { value: "tests" }] },
  ],
  children: [
    jsx(QuestionnaireProgress, {}),
    jsxs(QuestionnaireItem, { name: "task", required: true, children: [jsx(QuestionnaireTitle, { children: "Task" }), jsx(QuestionnaireChoice, { value: "build", children: "Build" })] }),
    jsxs(QuestionnaireItem, { name: "disabled", disabled: true, children: [jsx(QuestionnaireTitle, { children: "Private" }), jsx(QuestionnaireChoice, { value: "private", children: "Private" })] }),
    jsxs(QuestionnaireItem, { name: "review", required: true, children: [jsx(QuestionnaireTitle, { children: "Review" }), jsx(QuestionnaireChoice, { value: "unavailable", disabled: true, children: "Unavailable" }), jsx(QuestionnaireChoice, { value: "tests", children: "Run tests" })] }),
    jsxs(QuestionnaireActions, { children: [jsx(QuestionnairePrevious, {}), jsx(QuestionnaireNext, {}), jsx(QuestionnaireSubmit, {})] }),
  ],
}));
const items = [], choices = [], actions = [];
let progress;
await new HTMLRewriter()
  .on("fieldset", { element(element) { items.push({ active: element.hasAttribute("data-active"), hidden: element.hasAttribute("hidden"), inert: element.hasAttribute("inert"), disabled: element.hasAttribute("disabled") }); } })
  .on('[role="progressbar"]', { element(element) { progress = { current: element.getAttribute("aria-valuenow"), total: element.getAttribute("aria-valuemax"), text: "" }; }, text(chunk) { progress.text += chunk.text; } })
  .on("input", { element(element) { choices.push({ value: element.getAttribute("value"), disabled: element.hasAttribute("disabled"), shortcut: element.getAttribute("aria-keyshortcuts") }); } })
  .on("button", { element(element) { actions.push({ type: element.getAttribute("type"), hidden: element.hasAttribute("hidden"), inert: element.hasAttribute("inert"), text: "" }); }, text(chunk) { actions[actions.length - 1].text += chunk.text; } })
  .transform(new Response(markup)).text();
console.log(JSON.stringify({ hasWindow: typeof window !== "undefined", items, choices, actions, progress }));
`;
export const fixture_scrollerServerRenderSource: string = `
import { renderToString } from "react-dom/server";
import { jsx, jsxs } from "react/jsx-runtime";
import { MessageScrollerProvider, MessageScroller, MessageScrollerViewport, MessageScrollerContent,
  MessageScrollerItem, MessageScrollerButton } from "@alexgorbatchev/shadcn/message-scroller";
const transcripts = [];
for (const position of ["start", "end", "last-anchor"]) {
  const markup = renderToString(jsx(MessageScrollerProvider, {
    defaultScrollPosition: position,
    children: jsxs(MessageScroller, {
      children: [jsx(MessageScrollerViewport, {
        children: jsx(MessageScrollerContent, {
          "aria-busy": true,
          children: [
            jsx(MessageScrollerItem, { messageId: "question", scrollAnchor: true, children: "Saved question" }, "question"),
            jsx(MessageScrollerItem, { messageId: "answer", children: "Saved answer" }, "answer"),
          ],
        }),
      }), jsx(MessageScrollerButton, {})],
    }),
  }));
  const transcript = { position, rootPending: false, viewport: null, content: null, items: [], controls: [] };
  await new HTMLRewriter()
    .on('[data-slot="message-scroller"]', { element(element) { transcript.rootPending = element.hasAttribute("data-pending-scroll"); } })
    .on('[role="region"]', { element(element) { transcript.viewport = { label: element.getAttribute("aria-label"), tabIndex: element.getAttribute("tabindex"), pending: element.hasAttribute("data-pending-scroll") }; } })
    .on('[role="log"]', { element(element) { transcript.content = { relevant: element.getAttribute("aria-relevant"), busy: element.getAttribute("aria-busy") }; } })
    .on('[data-message-id]', { element(element) { transcript.items.push({ id: element.getAttribute("data-message-id"), anchor: element.getAttribute("data-scroll-anchor") }); } })
    .on('button', { element(element) { transcript.controls.push({ type: element.getAttribute("type"), inert: element.hasAttribute("inert"), tabIndex: element.getAttribute("tabindex"), active: element.getAttribute("data-active") }); } })
    .transform(new Response(markup)).text();
  transcripts.push(transcript);
}
console.log(JSON.stringify({ hasWindow: typeof window !== "undefined", transcripts }));
`;

/** Peers the package root imports, which every consumer installs explicitly. */
export const fixture_corePeerNames = [
  "@base-ui/react",
  "@base-ui/utils",
  "class-variance-authority",
  "clsx",
  "lucide-react",
  "tailwind-merge",
  "tw-animate-css",
  "usehooks-ts",
] as const;

export const fixture_corePeers: Record<string, string> = Object.fromEntries(
  fixture_corePeerNames.map((name) => [name, manifest.peerDependencies[name]]),
);

export const fixture_optionalPeerNames: readonly string[] = Object.entries(manifest.peerDependenciesMeta)
  .filter(([, metadata]) => metadata.optional)
  .map(([name]) => name);

export const fixture_featureTypeExports: Record<string, string> = {
  analytics: "AnalyticsProvider, AnalyticsScope, AnalyticsImpression, useAnalytics, type UIAnalyticsEvent",
  "json-render": "components, componentDefinitions",
  "file-upload": "FileUpload, type FileUploadProps",
  "color-picker": "ColorPicker, type ColorPickerProps",
  "image-crop": "ImageCrop, cropToCanvas, type Crop",
  "image-viewer":
    "ImageViewer, ImageComparison, ImageZoomToggle, computeImageDiff, getNormalizedImagePoint, type ImageZoom, type IImageDiff",
  "text-diff": "TextDiff, type ITextDiffProps, type TextDiffViewMode",
  editor: "RichTextEditor, useEditor, StarterKit, type Editor",
  tree: "Tree, useTree, type TreeConfig",
  "data-grid":
    "DataGrid, DataGridColumnOptions, DataGridFilters, DataGridFilterSummary, dataGridFeatures, type DataGridTable, type DataGridColumnFilter",
  "virtual-data-grid": "VirtualDataGrid, type IVirtualTableRowProps",
  "event-calendar": "EventCalendar, EventForm, type EventDraft",
  gantt: "Gantt, Roadmap, type GanttTask",
  core: "Button",
  "assistant-ui": "ApprovalCard, type IApprovalCardProps",
  chart: "ChartContainer, ChartStyle, useChart, type ChartConfig",
  calendar: "Calendar, CalendarDayButton",
  "persian-calendar": "PersianCalendar",
  carousel: "Carousel, useCarousel, type CarouselApi",
  command: "Command, CommandDialog",
  "command-core": "createCommands, createPaletteModel, type ICommand, type ICommands",
  shortcuts: "CommandProvider, CommandButton, ShortcutEditor, ShortcutList, useCommands",
  "command-palette": "CommandPalette",
  resizable: "Resizable, SplitView",
  sonner: "Sonner, toast, useSonner",
  "input-otp": "InputOTP, InputOTPSlot",
  "message-scroller": "MessageScroller, useMessageScroller, type MessageScrollerScrollOptions",
  "virtual-table": "VirtualTable, type IVirtualTableRowProps",
  questionnaire: "Questionnaire, type QuestionnaireItemDefinition",
  fonts: "Button",
};

export const fixture_featureTypePaths: Record<string, string> = {
  core: "@alexgorbatchev/shadcn",
  "assistant-ui": "@alexgorbatchev/shadcn/assistant-ui/approval-card",
  fonts: "@alexgorbatchev/shadcn",
};

export const fixture_featureConsumers: ReadonlyArray<readonly [string, readonly string[], string, string]> = [
  [
    "analytics",
    [],
    'import { renderToString } from "react-dom/server"; import { AnalyticsProvider, AnalyticsScope, AnalyticsImpression } from "@alexgorbatchev/shadcn/analytics"; const markup = renderToString(<AnalyticsProvider transport={{track(){}}}><AnalyticsScope name="example"><AnalyticsImpression component="Card">Analytics consumer</AnalyticsImpression></AnalyticsScope></AnalyticsProvider>); console.log(markup.includes("Analytics consumer"));',
    "true",
  ],
  [
    "json-render",
    ["@json-render/core", "@json-render/react", "embla-carousel-react"],
    'import { renderToString } from "react-dom/server"; import { defineCatalog } from "@json-render/core"; import { schema } from "@json-render/react/schema"; import { JSONUIProvider, Renderer, defineRegistry } from "@json-render/react"; import { components } from "@alexgorbatchev/shadcn/json-render"; import { componentDefinitions } from "@alexgorbatchev/shadcn/json-render/catalog"; const catalog=defineCatalog(schema,{components:componentDefinitions,actions:{}}); const {registry}=defineRegistry(catalog,{components}); const markup=renderToString(<JSONUIProvider registry={registry}><Renderer registry={registry} spec={{root:"text",elements:{text:{type:"Text",props:{text:"Published JSON render"}}}}}/></JSONUIProvider>); console.log(markup.includes("Published JSON render"));',
    "true",
  ],
  [
    "file-upload",
    ["react-dropzone"],
    'import { renderToString } from "react-dom/server"; import { FileUpload } from "@alexgorbatchev/shadcn/file-upload"; const markup=renderToString(<FileUpload label="Attachments"/>); console.log(markup.includes(\'type="file"\') && markup.includes("Choose files"));',
    "true",
  ],
  [
    "color-picker",
    ["react-colorful"],
    'import { renderToString } from "react-dom/server"; import { ColorPicker } from "@alexgorbatchev/shadcn/color-picker"; const markup=renderToString(<ColorPicker label="Accent" defaultValue="#123456"/>); console.log(markup.includes(\'value="#123456"\') && markup.includes("Accent hex"));',
    "true",
  ],
  [
    "image-crop",
    ["react-image-crop"],
    'import { renderToString } from "react-dom/server"; import { ImageCrop } from "@alexgorbatchev/shadcn/image-crop"; const markup=renderToString(<ImageCrop crop={{unit:"px",x:10,y:10,width:30,height:30}} onChange={()=>{}}><img src="data:," alt="Crop source"/></ImageCrop>); console.log(markup.includes("Crop source") && markup.includes("ReactCrop"));',
    "true",
  ],
  [
    "image-viewer",
    [],
    `
    import { renderToString } from "react-dom/server";
    import { ImageComparison, ImageViewer, computeImageDiff } from "@alexgorbatchev/shadcn/image-viewer";
    const viewer = renderToString(<ImageViewer src="data:," alt="Screenshot" showZoomControl />);
    const comparison = renderToString(
      <ImageComparison before={{ src: "data:,", alt: "Before shot" }} after={{ src: "data:,", alt: "After shot" }} />,
    );
    const diff = computeImageDiff(
      { width: 1, height: 1, data: [0, 0, 0, 255] },
      { width: 1, height: 1, data: [255, 255, 255, 255] },
      { minChangedPixels: 1 },
    );
    console.log(JSON.stringify({
      viewer: viewer.includes('aria-label="Screenshot"') && viewer.includes("Fit width") && viewer.includes("Zoom in"),
      comparison: comparison.includes("Hold to show before") && comparison.includes('alt="After shot"'),
      regions: diff.regions.length,
    }));
    `,
    JSON.stringify({ viewer: true, comparison: true, regions: 1 }),
  ],
  [
    "command-core",
    ["@tanstack/hotkeys"],
    `
    import { createCommands } from "@alexgorbatchev/shadcn/command-core";
    const commands = createCommands({ context: () => ({ count: 2 }), platform: "linux" });
    commands.add([{ id: "delete", label: ({ count }) => \`Delete \${count}\`, shortcuts: ["Mod+D"], run: ({ count }) => count }]);
    console.log(JSON.stringify({ label: commands.getEntry("delete")?.label, result: commands.run("delete") }));
    `,
    JSON.stringify({ label: "Delete 2", result: { hasRun: true, value: 2 } }),
  ],
  [
    "shortcuts",
    ["@tanstack/hotkeys"],
    `
    import { renderToString } from "react-dom/server";
    import { createCommands } from "@alexgorbatchev/shadcn/command-core";
    import { CommandButton, CommandProvider, ShortcutListPanel } from "@alexgorbatchev/shadcn/shortcuts";
    const commands = createCommands({ context: () => undefined, platform: "linux" });
    commands.add([{ id: "save", label: "Save", shortcuts: ["Mod+S"], run: () => {} }]);
    const markup = renderToString(
      <CommandProvider commands={commands}><CommandButton commandId="save" /><ShortcutListPanel /></CommandProvider>,
    );
    console.log(markup.includes("Save") && markup.includes('aria-keyshortcuts="Control+S"'));
    `,
    "true",
  ],
  [
    "command-palette",
    ["@tanstack/hotkeys", "cmdk"],
    `
    import { renderToString } from "react-dom/server";
    import { createCommands } from "@alexgorbatchev/shadcn/command-core";
    import { CommandButton, CommandProvider } from "@alexgorbatchev/shadcn/shortcuts";
    import { CommandPalette } from "@alexgorbatchev/shadcn/command-palette";
    const commands = createCommands({ context: () => undefined, platform: "linux" });
    commands.add([{ id: "save", label: "Save", run: () => {} }]);
    const markup = renderToString(
      <CommandProvider commands={commands}><CommandButton commandId="save" /><CommandPalette /></CommandProvider>,
    );
    console.log(markup.includes("Save") && !markup.includes("dialog"));
    `,
    "true",
  ],
  [
    "text-diff",
    ["diff", "parse-diff"],
    `
    import { renderToString } from "react-dom/server";
    import { TextDiff } from "@alexgorbatchev/shadcn/text-diff";
    const markup = renderToString(<TextDiff before={"port = 80\\n"} after={"port = 8080\\n"} beforeLabel="Current" />);
    console.log(JSON.stringify(markup.includes("<del") && markup.includes("<ins") && markup.includes("Current")));
    `,
    "true",
  ],
  [
    "editor",
    ["@tiptap/core", "@tiptap/react", "@tiptap/pm", "@tiptap/starter-kit"],
    'import { renderToString } from "react-dom/server"; import { RichTextEditor } from "@alexgorbatchev/shadcn/editor"; const markup=renderToString(<RichTextEditor label="Description" editor={null}/>); console.log(markup.includes("Description formatting") && markup.includes(\'aria-label="Bold"\'));',
    "true",
  ],
  [
    "tree",
    ["@headless-tree/core", "@headless-tree/react"],
    'import { renderToString } from "react-dom/server"; import { Tree,useTree,syncDataLoaderFeature,hotkeysCoreFeature } from "@alexgorbatchev/shadcn/tree"; function Example(){const tree=useTree({rootItemId:"root",getItemName:item=>item.getItemData(),isItemFolder:()=>false,dataLoader:{getItem:id=>id,getChildren:()=>["File"]},features:[syncDataLoaderFeature,hotkeysCoreFeature]});return <Tree tree={tree} label="Files"/>;} const markup=renderToString(<Example/>); console.log(markup.includes(\'role="tree"\') && markup.includes(\'aria-label="Files"\'));',
    "true",
  ],
  [
    "data-grid",
    ["@tanstack/react-table"],
    'import { renderToString } from "react-dom/server"; import { useTable,createColumnHelper } from "@tanstack/react-table"; import { DataGrid,dataGridFeatures } from "@alexgorbatchev/shadcn/data-grid"; const helper=createColumnHelper<typeof dataGridFeatures,{name:string}>(); const columns=helper.columns([helper.accessor("name",{header:"Name"})]); function Example(){const table=useTable({features:dataGridFeatures,data:[{name:"Alex"}],columns});return <DataGrid table={table} label="People"/>;} const markup=renderToString(<Example/>); let status="";await new HTMLRewriter().on("[role=status]",{text(chunk){status+=chunk.text;}}).transform(new Response(markup)).text();console.log(markup.includes("Alex") && status.includes("Page 1 of 1"));',
    "true",
  ],
  [
    "virtual-data-grid",
    ["@tanstack/react-table", "@tanstack/react-virtual"],
    'import { renderToString } from "react-dom/server"; import { useTable,createColumnHelper } from "@tanstack/react-table"; import { dataGridFeatures } from "@alexgorbatchev/shadcn/data-grid"; import { VirtualDataGrid } from "@alexgorbatchev/shadcn/virtual-data-grid"; const helper=createColumnHelper<typeof dataGridFeatures,{name:string;size:number}>(); const columns=helper.columns([helper.accessor("name",{header:"Name",meta:{fill:true}}),helper.accessor("size",{header:"Size",size:80})]); function Example(){const table=useTable({features:dataGridFeatures,data:[{name:"Alex",size:1}],columns});return <VirtualDataGrid table={table} label="People"/>;} const markup=renderToString(<Example/>); console.log(markup.includes(\'aria-rowcount="2"\') && markup.includes(\'aria-label="Resize Size"\') && markup.includes("var(--data-grid-column-1-size, 80px)"));',
    "true",
  ],
  [
    "event-calendar",
    ["@types/react-big-calendar", "date-fns"],
    'import { renderToString } from "react-dom/server"; import { EventCalendar } from "@alexgorbatchev/shadcn/event-calendar"; const markup=renderToString(<EventCalendar label="Team schedule" defaultDate={new Date(2026,9,22)} events={[]}/>); console.log(markup.includes("October 2026") && markup.includes("Team schedule"));',
    "true",
  ],
  [
    "gantt",
    ["date-fns", "@date-fns/tz"],
    'import { renderToString } from "react-dom/server"; import { Gantt } from "@alexgorbatchev/shadcn/gantt"; const markup=renderToString(<Gantt label="Plan" tasks={[{id:"a",title:"Design",start:new Date(2026,9,20),end:new Date(2026,9,23)}]} startDate={new Date(2026,9,20)} days={7} timeZone="UTC" onTaskSelect={()=>{}}/>); console.log(markup.includes("Design") && markup.includes("Timeline zoom"));',
    "true",
  ],
  [
    "virtual-table",
    ["@tanstack/react-virtual"],
    `
    import { renderToString } from "react-dom/server";
    import { VirtualTable } from "@alexgorbatchev/shadcn/virtual-table";
    import { TableHead, TableRow, TableCell } from "@alexgorbatchev/shadcn";
    const markup = renderToString(<VirtualTable items={["One"]} getItemKey={String} label="Items" columnCount={1}
      header={<TableRow><TableHead>Name</TableHead></TableRow>}
      renderRow={(item, props) => <TableRow {...props}><TableCell>{item}</TableCell></TableRow>} />);
    console.log(markup.includes('aria-rowcount="2"') && markup.includes('role="region"'));
    `,
    "true",
  ],
  [
    "assistant-ui",
    [],
    `import { renderToString } from "react-dom/server"; import { jsx } from "react/jsx-runtime"; import { ApprovalCard } from "@alexgorbatchev/shadcn/assistant-ui/approval-card"; const markup = renderToString(jsx(ApprovalCard, { state: "request", title: "Inspect service", subtitle: "Service inspection", description: "Read service status", onAllowOnce() {}, onDeny() {} })); console.log(JSON.stringify(markup.includes("Inspect service") && markup.includes("Allow once")));`,
    "true",
  ],
  [
    "core",
    [],
    fixture_packageRenderSource,
    JSON.stringify([
      { type: "button", disabled: false, text: "Save" },
      { type: "button", disabled: true, text: "Archive" },
    ]),
  ],
  [
    "chart",
    ["recharts", "cssesc", "es-toolkit"],
    fixture_chartServerRenderSource,
    JSON.stringify({
      hasBrowserCSS: false,
      charts: [{ id: "chart-visitors: daily[α]", label: "Monthly visitors" }],
      styleCount: 2,
    }),
  ],
  [
    "calendar",
    ["@daypicker/react"],
    `
    import { renderToString } from "react-dom/server";
    import { jsx } from "react/jsx-runtime";
    import { Calendar } from "@alexgorbatchev/shadcn/calendar";
    const markup = renderToString(jsx(Calendar, { mode: "single", defaultMonth: new Date(2026, 0, 1) }));
    console.log(JSON.stringify(markup.includes('data-slot="calendar"') && markup.includes("January 2026")));
  `,
    "true",
  ],
  [
    "persian-calendar",
    ["@daypicker/persian", "@daypicker/react"],
    `
    import { renderToString } from "react-dom/server";
    import { jsx } from "react/jsx-runtime";
    import { PersianCalendar } from "@alexgorbatchev/shadcn/persian-calendar";
    const markup = renderToString(jsx(PersianCalendar, { mode: "single", defaultMonth: new Date(2026, 0, 1) }));
    console.log(JSON.stringify(markup.includes('data-slot="calendar"') && markup.includes("۱۴۰۴")));
  `,
    "true",
  ],
  [
    "carousel",
    ["embla-carousel-react"],
    `
    import { renderToString } from "react-dom/server";
    import { jsx, jsxs } from "react/jsx-runtime";
    import { DirectionProvider } from "@alexgorbatchev/shadcn";
    import { Carousel, CarouselContent, CarouselItem, useCarousel } from "@alexgorbatchev/shadcn/carousel";
    function Direction() { return jsx("span", { children: useCarousel().direction }); }
    const markup = renderToString(jsx(DirectionProvider, { direction: "rtl", children: jsx(Carousel, {
      children: jsx(CarouselContent, { children: jsx(CarouselItem, { children: jsx(Direction, {}) }) }),
    }) }));
    console.log(JSON.stringify(markup.includes('dir="rtl"') && markup.includes(">rtl</span>")));
  `,
    "true",
  ],
  [
    "command",
    ["cmdk"],
    `
    import { renderToString } from "react-dom/server";
    import { jsx, jsxs } from "react/jsx-runtime";
    import { Command, CommandInput, CommandList, CommandGroup, CommandItem } from "@alexgorbatchev/shadcn/command";
    const markup = renderToString(jsxs(Command, { label: "Actions", children: [
      jsx(CommandInput, {}), jsx(CommandList, { children: jsx(CommandGroup, { children: jsx(CommandItem, { children: "Save" }) }) }),
    ] }));
    console.log(JSON.stringify(markup.includes('role="combobox"') && markup.includes("Save")));
  `,
    "true",
  ],
  [
    "resizable",
    ["react-resizable-panels"],
    `
    import { renderToString } from "react-dom/server";
    import { jsx, jsxs } from "react/jsx-runtime";
    import { Resizable, ResizablePanel, ResizableHandle, SplitView } from "@alexgorbatchev/shadcn/resizable";
    const markup = renderToString(jsxs(Resizable, { children: [jsx(ResizablePanel, { children: "Left" }),
      jsx(ResizableHandle, {}), jsx(ResizablePanel, { children: "Right" })] }));
    const split = renderToString(jsx(SplitView, { storageKey: "consumer", sidebarLabel: "Navigation",
      contentLabel: "Content", resizeLabel: "Resize navigation", sidebar: "Server navigation", children: "Server content" }));
    console.log(JSON.stringify(markup.includes("Left") && markup.includes("Right") &&
      split.includes("Server navigation") && split.includes("Server content")));
  `,
    "true",
  ],
  [
    "sonner",
    ["sonner"],
    `
    import { renderToString } from "react-dom/server";
    import { jsx } from "react/jsx-runtime";
    import { ThemeProvider, DensityProvider } from "@alexgorbatchev/shadcn";
    import { Sonner, toast, useSonner } from "@alexgorbatchev/shadcn/sonner";
    const markup = renderToString(jsx(ThemeProvider, { forcedTheme: "dark", children: jsx(DensityProvider, {
      density: "compact", children: jsx(Sonner, {}),
    }) }));
    const densities = [];
    await new HTMLRewriter().on('[data-slot="sonner"]', { element(element) {
      densities.push(element.getAttribute("data-density"));
    } }).transform(new Response(markup)).text();
    console.log(JSON.stringify(densities));
  `,
    '["compact"]',
  ],
  [
    "input-otp",
    ["input-otp"],
    fixture_otpServerRenderSource,
    JSON.stringify([
      { label: "Saved code", value: "123456", name: "code", maxLength: "6" },
      { label: "Empty code", value: "", name: "code", maxLength: "6" },
      { label: "Controlled code", value: "654321", name: "code", maxLength: "6" },
    ]),
  ],
  [
    "message-scroller",
    ["@shadcn/react"],
    fixture_scrollerServerRenderSource,
    JSON.stringify({
      hasWindow: false,
      transcripts: ["start", "end", "last-anchor"].map((position) => ({
        position,
        rootPending: position !== "start",
        viewport: { label: "Messages", tabIndex: "0", pending: position !== "start" },
        content: { relevant: "additions", busy: "true" },
        items: [
          { id: "question", anchor: "true" },
          { id: "answer", anchor: "false" },
        ],
        controls: [{ type: "button", inert: true, tabIndex: "-1", active: "false" }],
      })),
    }),
  ],
  [
    "questionnaire",
    ["@shadcn/react"],
    fixture_questionnaireServerRenderSource,
    JSON.stringify({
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
    }),
  ],
  [
    "fonts",
    ["@fontsource-variable/jetbrains-mono"],
    `
    import "@alexgorbatchev/shadcn/fonts.css";
    console.log("fonts");
  `,
    "fonts",
  ],
];

export const fixture_eventCalendarBrowserSource: string = `
import { useState } from "react";
import { createRoot } from "react-dom/client";
import { EventCalendar } from "@alexgorbatchev/shadcn/event-calendar";
function Consumer() {
  const [selected, setSelected] = useState("");
  return <>
    <EventCalendar label="Packed calendar" defaultDate={new Date(2026,9,22)} defaultView="month" views={["month","week"]}
      events={[{ title: "Design review", start: new Date(2026,9,22,10), end: new Date(2026,9,22,11) }]}
      onSelectEvent={event => setSelected(event.title)} />
    <output role="status">{selected}</output>
  </>;
}
createRoot(document.getElementById("root")).render(<Consumer />);
`;
export const fixture_testArtifactWriter: string = `
import { tmpdir } from "node:os";
await Bun.write(tmpdir() + "/extraction/package.txt", "packed package");
await Bun.write(process.env.npm_config_logs_dir + "/debug.log", "npm diagnostic");
await Bun.write(process.env.NODE_COMPILE_CACHE + "/compiled.cache", "node cache");
console.log("written");
process.exitCode = Number(process.argv.at(-1));
`;

export const fixture_testProcessTree: string = `
import { tmpdir } from "node:os";
const [role, readyUrl, evidence] = process.argv.slice(-3);
const child = role === "parent" ? Bun.spawn([process.execPath, import.meta.path, "child", readyUrl, evidence], {
  stdout: "inherit", stderr: "inherit",
}) : undefined;
const timer = setInterval(() => {}, 1000);
process.once("SIGTERM", async () => {
  await Bun.write(evidence + "/" + role, "terminated");
  await child?.exited;
  clearInterval(timer);
});
await Bun.write(tmpdir() + "/" + role, "temporary");
await fetch(readyUrl, {method: "POST", body: JSON.stringify({role, pid: process.pid, scratch: process.env.SHADCN_TEST_ROOT})});
`;

export const fixture_testSuiteWaiter: string = `
import { test } from "bun:test";
test("wait for runner cancellation", async () => {
  await Bun.write(process.env.TMPDIR + "/extracted/package.txt", "temporary");
  await fetch(process.env.FIXTURE_READY_URL, {
    method: "POST",
    body: JSON.stringify({role: "test", pid: process.pid, scratch: process.env.SHADCN_TEST_ROOT}),
  });
  await new Promise(() => setInterval(() => {}, 1000));
}, 60000);
`;
