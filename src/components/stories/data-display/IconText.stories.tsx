import type { Meta, StoryObj } from "storybook-react-rsbuild";
import { CalendarIcon, CheckIcon, ChevronRightIcon, InfoIcon, SparklesIcon, TagIcon } from "lucide-react";
import { expect, within } from "storybook/test";
import { IconText } from "../../IconText";

const meta: Meta<typeof IconText> = {
  title: "@alexgorbatchev/shadcn/components/data-display/IconText",
  component: IconText,
  tags: ["autodocs", "test"],
  parameters: {
    docs: {
      description: {
        component:
          'IconText centers leading and trailing icons on the first line\'s capitals, even when the text wraps. With `line="text"`, ordinary line spacing is preserved and plain lowercase English labels without ascenders or dotted letters use x-height. Use `align="center"` to center icons on the whole text block.',
      },
    },
  },
  args: {
    children: "Scheduled deployment",
  },
  argTypes: {
    align: { control: "select", options: ["first-line", "center"] },
    gap: { control: "select", options: ["xs", "sm", "default", "md"] },
    truncate: { control: "boolean" },
    inline: { control: "boolean" },
  },
};

export default meta;
type Story = StoryObj<typeof IconText>;

export const SingleLine: Story = {
  args: {
    startEnhancer: <CheckIcon aria-hidden="true" />,
    children: "Deployment verified",
  },
  play: async ({ canvasElement }) => {
    const content = within(canvasElement).getByText("Deployment verified");
    const root = content.closest<HTMLElement>("[data-slot=icon-text]")!;
    const icon = root.querySelector<HTMLElement>("[data-slot=icon-text-icon]")!;
    const iconRect = icon.getBoundingClientRect();
    const contentRect = content.getBoundingClientRect();
    const iconCenter = (iconRect.top + iconRect.bottom) / 2;
    const contentCenter = (contentRect.top + contentRect.bottom) / 2;
    await expect(Math.abs(iconCenter - contentCenter)).toBeLessThanOrEqual(1);
    await expect(getComputedStyle(content).textBoxTrim).toBe("trim-both");
    await expect(getComputedStyle(content).textBoxEdge).toBe("cap alphabetic");
  },
};

export const MultiLineWrapped: Story = {
  args: {
    startEnhancer: <InfoIcon aria-hidden="true" />,
    children:
      "Multi-line wrapped paragraphs keep the leading icon optically centered on the first line's cap-height rather than dropping to the middle of the paragraph.",
  },
  decorators: [
    (Story) => (
      <div className="w-64">
        <Story />
      </div>
    ),
  ],
  play: async ({ canvasElement }) => {
    const content = within(canvasElement).getByText(/Multi-line wrapped paragraphs/);
    const root = content.closest<HTMLElement>("[data-slot=icon-text]")!;
    const icon = root.querySelector<HTMLElement>("[data-slot=icon-text-icon]")!;
    const iconRect = icon.getBoundingClientRect();
    const contentRect = content.getBoundingClientRect();
    const lineHeight = Number.parseFloat(getComputedStyle(content).lineHeight);
    // Paragraph actually wraps to multiple lines.
    await expect(contentRect.height).toBeGreaterThan(lineHeight * 2);
    // Icon stays anchored on line 1 (top half of line 1), well above the paragraph midpoint.
    const iconCenter = (iconRect.top + iconRect.bottom) / 2;
    const contentMidpoint = (contentRect.top + contentRect.bottom) / 2;
    await expect(iconCenter).toBeLessThan(contentMidpoint - lineHeight * 0.5);
    await expect(Math.abs(iconRect.top - contentRect.top)).toBeLessThanOrEqual(1);
  },
};

export const LeadingAndTrailingIcons: Story = {
  render: () => (
    <div className="flex w-72 flex-col gap-3">
      <IconText
        startEnhancer={<TagIcon aria-hidden="true" />}
        endEnhancer={<ChevronRightIcon aria-hidden="true" />}
        inline={false}
      >
        Release notes
      </IconText>
      <IconText
        startEnhancer={<InfoIcon aria-hidden="true" />}
        endEnhancer={<ChevronRightIcon aria-hidden="true" />}
        inline={false}
      >
        A longer item label that wraps across two lines while keeping both leading and trailing icons aligned to line 1
      </IconText>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll<HTMLElement>("[data-slot=icon-text]");
    await expect(items).toHaveLength(2);
    for (const item of items) {
      const icons = item.querySelectorAll<HTMLElement>("[data-slot=icon-text-icon]");
      await expect(icons).toHaveLength(2);
      const startRect = icons[0]!.getBoundingClientRect();
      const endRect = icons[1]!.getBoundingClientRect();
      await expect(Math.abs(startRect.top - endRect.top)).toBeLessThanOrEqual(1);
    }
  },
};

/** A zero-width inline block measures the first line's ink from the baseline. */
function firstLineInkCenter(content: HTMLElement, unit: "cap" | "ex"): number {
  const reference = content.ownerDocument.createElement("span");
  reference.style.cssText = `display:inline-block;width:0;height:1${unit};vertical-align:baseline`;
  content.prepend(reference);
  const { top, height } = reference.getBoundingClientRect();
  reference.remove();
  return top + height / 2;
}

/** `line="text"` keeps the height of ordinary lines, for an icon inside running copy or a list. */
export const FullLineHeight: Story = {
  args: {
    line: "text",
    startEnhancer: <InfoIcon aria-hidden="true" />,
    children: "A note between two paragraphs keeps their line spacing, and its icon stays on the first line.",
  },
  decorators: [
    (Story) => (
      <div className="w-64 text-sm">
        <Story />
      </div>
    ),
  ],
  play: async ({ canvasElement }) => {
    const content = canvasElement.querySelector<HTMLElement>("[data-slot=icon-text-content]")!;
    const icon = canvasElement.querySelector<HTMLElement>("[data-slot=icon-text-icon]")!;
    await canvasElement.ownerDocument.fonts.ready;
    await expect(getComputedStyle(content).textBoxTrim).toBe("none");
    await expect(icon.getBoundingClientRect().height).toBeCloseTo(
      Number.parseFloat(getComputedStyle(content).lineHeight),
      0,
    );
    const { top, height } = icon.querySelector("svg")!.getBoundingClientRect();
    await expect(Math.abs(top + height / 2 - firstLineInkCenter(content, "cap"))).toBeLessThan(0.5);
  },
};

const ALIGNMENT_EXAMPLES = [
  { label: "Codex", unit: "cap" },
  { label: "codex", unit: "cap" },
  { label: "mini", unit: "cap" },
  { label: "run 2", unit: "cap" },
  { label: "run", unit: "ex" },
  { label: "gym", unit: "ex" },
  { label: "café", unit: "cap" },
] as const;

export const AutomaticAlignment: Story = {
  render: () => (
    <div className="flex w-44 flex-col gap-2">
      {ALIGNMENT_EXAMPLES.map(({ label }) => (
        <IconText
          key={label}
          line="text"
          startEnhancer={<InfoIcon size={20} aria-hidden="true" />}
          endEnhancer={<ChevronRightIcon aria-hidden="true" />}
        >
          {label}
        </IconText>
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await canvasElement.ownerDocument.fonts.ready;

    for (const { label, unit } of ALIGNMENT_EXAMPLES) {
      const content = canvas.getByText(label);
      const row = content.closest<HTMLElement>("[data-slot=icon-text]")!;
      const inkCenter = firstLineInkCenter(content, unit);
      const icons = [...row.querySelectorAll("svg")].map((icon) => icon.getBoundingClientRect());
      const textSize = Number.parseFloat(getComputedStyle(content).fontSize);
      await expect(icons.map(({ width }) => width)).toEqual([20, textSize]);
      for (const { top, height } of icons) {
        await expect(Math.abs(top + height / 2 - inkCenter)).toBeLessThan(0.5);
      }
      await expect(row.getBoundingClientRect().height).toBeCloseTo(
        Number.parseFloat(getComputedStyle(content).lineHeight),
        1,
      );
    }
  },
};

export const CenteredAlign: Story = {
  render: () => (
    <div className="flex items-center gap-4">
      <IconText
        align="center"
        gap="xs"
        startEnhancer={<CalendarIcon aria-hidden="true" />}
        className="text-xs tabular-nums"
      >
        12
      </IconText>
      <IconText align="center" gap="sm" startEnhancer={<SparklesIcon aria-hidden="true" />} className="text-sm">
        4 active runs
      </IconText>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const count = within(canvasElement).getByText("12");
    const root = count.closest<HTMLElement>("[data-slot=icon-text]")!;
    await expect(root).toHaveAttribute("data-align", "center");
    const icon = root.querySelector<HTMLElement>("[data-slot=icon-text-icon]")!;
    const iconCenter = (icon.getBoundingClientRect().top + icon.getBoundingClientRect().bottom) / 2;
    const countCenter = (count.getBoundingClientRect().top + count.getBoundingClientRect().bottom) / 2;
    await expect(Math.abs(iconCenter - countCenter)).toBeLessThanOrEqual(1);
  },
};

export const SizesAndDensities: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      {(["compact", "comfortable"] as const).map((density) => (
        <div key={density} data-density={density} className="flex flex-col gap-2">
          {(["text-xs", "text-sm", "text-base", "text-lg"] as const).map((sizeClass) => (
            <IconText
              key={`${density}-${sizeClass}`}
              density={density}
              startEnhancer={<CheckIcon aria-hidden="true" />}
              className={sizeClass}
            >
              {density} · {sizeClass}
            </IconText>
          ))}
        </div>
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll<HTMLElement>("[data-slot=icon-text]");
    await expect(items).toHaveLength(8);
    for (const item of items) {
      const icon = item.querySelector<HTMLElement>("[data-slot=icon-text-icon]")!;
      const content = item.querySelector<HTMLElement>("[data-slot=icon-text-content]")!;
      const iconCenter = (icon.getBoundingClientRect().top + icon.getBoundingClientRect().bottom) / 2;
      const contentCenter = (content.getBoundingClientRect().top + content.getBoundingClientRect().bottom) / 2;
      await expect(Math.abs(iconCenter - contentCenter)).toBeLessThanOrEqual(1);
    }
  },
};

export const Truncated: Story = {
  args: {
    truncate: true,
    inline: false,
    startEnhancer: <TagIcon aria-hidden="true" />,
    children: "A remarkably long single-line label that truncates with an ellipsis in a narrow column",
  },
  decorators: [
    (Story) => (
      <div className="w-48">
        <Story />
      </div>
    ),
  ],
  play: async ({ canvasElement }) => {
    const content = within(canvasElement).getByText(/A remarkably long single-line label/);
    await expect(content.scrollWidth).toBeGreaterThan(content.clientWidth);
    await expect(content.getBoundingClientRect().height).toBeLessThan(24);
  },
};
