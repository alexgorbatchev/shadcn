import type { Meta, StoryObj } from "storybook-react-rsbuild";
import { expect, within } from "storybook/test";
import { Alert, AlertDescription } from "../../Alert";
import { Button } from "../../Button";
import { Input } from "../../Input";
import { PageBar } from "../../PageBar";
import { Text } from "../../Text";

const LINES = Array.from({ length: 30 }, (_, line) => `Line ${line + 1} of the page`);

const meta: Meta<typeof PageBar> = {
  title: "@alexgorbatchev/shadcn/components/layout/PageBar",
  component: PageBar,
  tags: ["autodocs", "test"],
  parameters: {
    docs: {
      description: {
        component:
          "PageBar is a bar across a page or a pane with a rule on one edge: a header, a strip that carries a notice, or a pinned footer. `layout` is `row` for one line of controls, `stack` for rows under each other and `block` for one child that owns its layout. `sticky` keeps it at the top or bottom of its scrolling container, over its own `surface`. Render a page's header as `render={<header />}`. Use `PageHeader` for a page's title, `PanelHeader` for a panel's and `ActionBar` for the status and actions that end a form.",
      },
    },
  },
  argTypes: {
    layout: { control: "select", options: ["row", "stack", "block"] },
    padding: { control: "select", options: ["default", "sm", "none"] },
    divider: { control: "select", options: ["bottom", "top", "none"] },
    surface: { control: "select", options: ["background", "card"] },
    sticky: { control: "select", options: [undefined, "top", "bottom"] },
  },
};
export default meta;
type Story = StoryObj<typeof PageBar>;

export const Header: Story = {
  render: (args) => (
    <PageBar {...args} data-testid="bar" render={<header />}>
      <Button variant="outline" size="sm">
        Back
      </Button>
      <Text size="sm" tone="muted" truncate>
        Observatory
      </Text>
    </PageBar>
  ),
  play: async ({ canvasElement }) => {
    const bar = within(canvasElement).getByTestId("bar");
    await expect(bar.tagName).toBe("HEADER");
    await expect(getComputedStyle(bar).borderBottomWidth).toBe("1px");
    await expect(getComputedStyle(bar).borderTopWidth).toBe("0px");
    await expect(bar.getBoundingClientRect().height).toBeGreaterThanOrEqual(56);
  },
};

export const Stacked: Story = {
  render: () => (
    <div className="w-72">
      <PageBar layout="stack" padding="sm" data-testid="bar">
        <Text size="sm" weight="medium">
          Reports
        </Text>
        <Input aria-label="Search reports" placeholder="Search reports" />
      </PageBar>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const title = canvas.getByText("Reports").getBoundingClientRect();
    await expect(canvas.getByRole("textbox").getBoundingClientRect().top).toBeGreaterThanOrEqual(title.bottom);
  },
};

export const Notice: Story = {
  render: () => (
    <PageBar layout="block">
      <Alert variant="destructive">
        <AlertDescription>The server does not answer. Your changes stay on this device.</AlertDescription>
      </Alert>
    </PageBar>
  ),
};

/** The bars stay at the edges of the scrolling area and hide the lines that pass under them. */
export const Sticky: Story = {
  render: () => (
    <div
      role="region"
      aria-label="Scrolling page"
      tabIndex={0}
      data-scroll="native"
      data-testid="scroller"
      className="h-72 overflow-y-auto border border-border"
    >
      <PageBar sticky="top" data-testid="top" render={<header />}>
        <Text size="sm">Pinned header</Text>
      </PageBar>
      <div className="flex flex-col gap-2 px-4 py-3 md:px-6">
        {LINES.map((line) => (
          <Text key={line} size="sm">
            {line}
          </Text>
        ))}
      </div>
      <PageBar sticky="bottom" divider="top" surface="card" data-testid="bottom">
        <Button size="sm">Send</Button>
      </PageBar>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const scroller = canvas.getByTestId("scroller");
    scroller.scrollTop = 200;
    const edge = scroller.getBoundingClientRect();
    const top = canvas.getByTestId("top");
    const bottom = canvas.getByTestId("bottom");
    await expect(Math.abs(top.getBoundingClientRect().top - edge.top)).toBeLessThanOrEqual(1);
    await expect(Math.abs(bottom.getBoundingClientRect().bottom - edge.bottom)).toBeLessThanOrEqual(1);
    await expect(getComputedStyle(top).backgroundColor).not.toBe("rgba(0, 0, 0, 0)");
    await expect(getComputedStyle(bottom).borderTopWidth).toBe("1px");
    await expect(getComputedStyle(bottom).borderBottomWidth).toBe("0px");
  },
};

/** Without a rule or padding it is a plain surface, such as the backing of a pinned `ActionBar`. */
export const Surface: Story = {
  render: () => (
    <PageBar layout="block" padding="none" divider="none" surface="card" data-testid="bar">
      <Text size="sm">Backing</Text>
    </PageBar>
  ),
  play: async ({ canvasElement }) => {
    const style = getComputedStyle(within(canvasElement).getByTestId("bar"));
    await expect(style.borderBottomWidth).toBe("0px");
    await expect(style.paddingLeft).toBe("0px");
  },
};
