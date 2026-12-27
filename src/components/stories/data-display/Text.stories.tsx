import type { Meta, StoryObj } from "storybook-react-rsbuild";
import { CalendarIcon, ChevronRightIcon, InfoIcon } from "lucide-react";
import { expect, within } from "storybook/test";
import { Text } from "../../Text";

const meta: Meta<typeof Text> = {
  title: "@alexgorbatchev/shadcn/components/data-display/Text",
  component: Text,
  tags: ["autodocs", "test"],
  parameters: {
    docs: {
      description: {
        component:
          "Text renders body copy as a paragraph with semantic `size` (xs, sm, base, lg, and xl, 2xl and 3xl for a figure read at a glance), `tone` (default, muted, faint, primary, success, warning, destructive), `weight`, and `align`. `truncate` keeps one line with an ellipsis, and `lines` (2 to 6) keeps at most that many lines with one; otherwise long words wrap. Either marks the text with `data-clamp`, which a Kanban card checks before offering its whole text in a tooltip. `tabular` aligns digits. `preserveBreaks` keeps the line breaks of text a person typed. Use `render={<span />}` for inline text, or another element such as `<li />` or `<time />`.",
      },
    },
  },
  args: { children: "Members can continue any shared plan." },
  argTypes: {
    size: { control: "select", options: ["xs", "sm", "base", "lg", "xl", "2xl", "3xl"] },
    tone: { control: "select", options: ["default", "muted", "faint", "primary", "success", "warning", "destructive"] },
    weight: { control: "select", options: ["normal", "medium", "semibold"] },
    align: { control: "select", options: ["start", "center", "end"] },
    lines: { control: "select", options: [undefined, 2, 3, 4, 5, 6] },
  },
};
export default meta;
type Story = StoryObj<typeof Text>;

export const Paragraph: Story = {
  play: async ({ canvasElement }) => {
    const text = within(canvasElement).getByText("Members can continue any shared plan.");
    await expect(text).not.toHaveAttribute("data-clamp");
    await expect(text.localName).toBe("p");
  },
};

export const MutedSmall: Story = {
  args: { tone: "muted", size: "sm" },
  render: (args) => (
    <>
      <Text>Reference</Text>
      <Text {...args} />
    </>
  ),
  play: async ({ canvasElement }) => {
    const view = canvasElement.ownerDocument.defaultView!;
    const reference = view.getComputedStyle(within(canvasElement).getByText("Reference"));
    const muted = view.getComputedStyle(within(canvasElement).getByText(/Members can continue/));
    await expect(Number.parseFloat(muted.fontSize)).toBeLessThanOrEqual(Number.parseFloat(reference.fontSize));
    await expect(muted.color).not.toBe(reference.color);
  },
};

export const InlineSpan: Story = {
  args: { weight: "semibold", children: "Saved" },
  render: (args) => <Text {...args} render={<span />} />,
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByText("Saved").localName).toBe("span");
  },
};

export const Truncated: Story = {
  args: { truncate: true, children: "A remarkably long venue description that cannot fit in the narrow column" },
  decorators: [
    (Story) => (
      <div className="w-40">
        <Story />
      </div>
    ),
  ],
  play: async ({ canvasElement }) => {
    const text = within(canvasElement).getByText(/A remarkably long venue/);
    await expect(text.scrollWidth).toBeGreaterThan(text.clientWidth);
    await expect(text.getBoundingClientRect().height).toBeLessThan(30);
  },
};

export const Clamped: Story = {
  args: {
    lines: 2,
    children:
      "Rewrite the onboarding emails so the first three messages explain the decision queue, the board and how to hand work back",
  },
  decorators: [
    (Story) => (
      <div className="w-40">
        <Story />
      </div>
    ),
  ],
  play: async ({ canvasElement }) => {
    const text = within(canvasElement).getByText(/Rewrite the onboarding/);
    // Two lines show and the rest is cut, while the whole text stays in the document.
    const lineHeight = Number.parseFloat(getComputedStyle(text).lineHeight);
    await expect(text.clientHeight).toBeLessThanOrEqual(lineHeight * 2 + 1);
    await expect(text.scrollHeight).toBeGreaterThan(text.clientHeight);
    await expect(text).toHaveTextContent(/hand work back$/);
    await expect(text).toHaveAttribute("data-clamp", "");
  },
};

export const ClampedShortText: Story = {
  args: { lines: 3, children: "Tidy the deploy logs" },
  play: async ({ canvasElement }) => {
    const text = within(canvasElement).getByText("Tidy the deploy logs");
    // Text that fits shows whole, though it can still cut itself short when it grows.
    await expect(text.scrollHeight).toBeLessThanOrEqual(text.clientHeight);
    await expect(text).toHaveAttribute("data-clamp", "");
  },
};

export const WrappingLongWords: Story = {
  args: { children: "https://example.com/a/very/long/path/that/has/no/spaces/at/all" },
  decorators: [
    (Story) => (
      <div className="w-40">
        <Story />
      </div>
    ),
  ],
  play: async ({ canvasElement }) => {
    const text = within(canvasElement).getByText(/example\.com/);
    await expect(text.scrollWidth).toBeLessThanOrEqual(text.clientWidth);
  },
};

export const WithLeadingIcon: Story = {
  args: {
    size: "sm",
    tone: "muted",
    startEnhancer: <InfoIcon aria-hidden="true" />,
    children: "Wrapped paragraph text with a leading icon that stays aligned to the first line's cap-height.",
  },
  decorators: [
    (Story) => (
      <div className="w-60">
        <Story />
      </div>
    ),
  ],
  play: async ({ canvasElement }) => {
    const content = within(canvasElement).getByText(/Wrapped paragraph text/);
    const root = content.closest<HTMLElement>("[data-slot=text]")!;
    const icon = root.querySelector<HTMLElement>("[data-slot=icon-text-icon]")!;
    await expect(getComputedStyle(content).textBoxTrim).toBe("trim-both");
    await expect(Math.abs(icon.getBoundingClientRect().top - content.getBoundingClientRect().top)).toBeLessThanOrEqual(
      1,
    );
  },
};

export const WithLeadingAndTrailingIcons: Story = {
  args: {
    size: "xs",
    tabular: true,
    iconAlign: "center",
    startEnhancer: <CalendarIcon aria-hidden="true" />,
    endEnhancer: <ChevronRightIcon aria-hidden="true" />,
    children: "18 events",
  },
  play: async ({ canvasElement }) => {
    const content = within(canvasElement).getByText("18 events");
    const root = content.closest<HTMLElement>("[data-slot=text]")!;
    const icons = root.querySelectorAll<HTMLElement>("[data-slot=icon-text-icon]");
    await expect(icons).toHaveLength(2);
    const contentRect = content.getBoundingClientRect();
    const contentCenter = (contentRect.top + contentRect.bottom) / 2;
    for (const icon of icons) {
      const rect = icon.getBoundingClientRect();
      await expect(Math.abs((rect.top + rect.bottom) / 2 - contentCenter)).toBeLessThanOrEqual(1);
    }
  },
};

export const Figure: Story = {
  render: () => (
    <p className="flex items-baseline gap-2">
      <Text render={<span />} size="3xl" weight="semibold" tabular>
        4m
      </Text>
      <Text render={<span />} size="sm" tone="muted">
        10:42
      </Text>
    </p>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const figure = getComputedStyle(canvas.getByText("4m"));
    await expect(Number.parseFloat(figure.fontSize)).toBeGreaterThanOrEqual(28);
    await expect(figure.fontVariantNumeric).toBe("tabular-nums");
  },
};

export const TypedLineBreaks: Story = {
  args: { preserveBreaks: true, children: "Bring a coat.\nDoors open at 7." },
  play: async ({ canvasElement }) => {
    const text = within(canvasElement).getByText(/Bring a coat/);
    const lineHeight = Number.parseFloat(getComputedStyle(text).lineHeight);
    await expect(text.getBoundingClientRect().height).toBeGreaterThan(lineHeight * 1.5);
  },
};
