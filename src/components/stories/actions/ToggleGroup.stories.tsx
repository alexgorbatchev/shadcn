import type { Meta, StoryObj } from "storybook-react-rsbuild";
import { expect, fn, userEvent, waitFor, within } from "storybook/test";
import { ToggleGroup, ToggleGroupItem } from "../../ToggleGroup";
import { DirectionProvider } from "../../DirectionProvider";
import { Field, FieldLabel, FieldDescription } from "../../Field";
import { useState } from "react";
import { AnalyticsProvider } from "../../analytics/index.js";
import { Button } from "../../Button.js";
import { CheckIcon } from "lucide-react";
import { contrast, minimumBoundaryContrast, paint, surfaceBehind } from "../../../../.storybook/controlBoundary";

const trackRequiredChange = fn();
const submitRequiredForm = fn();

const meta: Meta<typeof ToggleGroup> = {
  title: "@alexgorbatchev/shadcn/components/actions/ToggleGroup",
  component: ToggleGroup,
  tags: ["autodocs", "test"],
  args: { "aria-label": "Text formatting", defaultValue: ["bold"], onValueChange: fn() },
  argTypes: {
    variant: { control: "select", options: ["default", "outline"] },
    orientation: { control: "select", options: ["horizontal", "vertical"] },
    spacing: { control: "number" },
    layout: { control: "select", options: ["content", "fill"] },
    itemPadding: { control: "select", options: ["default", "tight"] },
  },
  render: (args) => (
    <ToggleGroup {...args}>
      <ToggleGroupItem value="bold">Bold</ToggleGroupItem>
      <ToggleGroupItem value="italic">Italic</ToggleGroupItem>
      <ToggleGroupItem value="underline" disabled>
        Underline
      </ToggleGroupItem>
    </ToggleGroup>
  ),
};
export default meta;
type Story = StoryObj<typeof ToggleGroup>;
export const Single: Story = {
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("button", { name: "Bold" })).toHaveAttribute("aria-pressed", "true");
    await userEvent.click(canvas.getByRole("button", { name: "Italic" }));
    await expect(canvas.getByRole("button", { name: "Bold" })).toHaveAttribute("aria-pressed", "false");
    await expect(canvas.getByRole("button", { name: "Italic" })).toHaveAttribute("aria-pressed", "true");
    await expect(args.onValueChange).toHaveBeenCalledWith(["italic"], expect.anything());
    await userEvent.click(canvas.getByRole("button", { name: "Italic" }));
    await expect(canvas.getByRole("button", { name: "Italic" })).toHaveAttribute("aria-pressed", "false");
    await expect(args.onValueChange).toHaveBeenLastCalledWith([], expect.anything());
    await userEvent.keyboard("{ArrowRight}");
    await expect(canvas.getByRole("button", { name: "Bold" })).toHaveFocus();
    await expect(canvas.getByRole("button", { name: "Underline" })).toBeDisabled();
  },
};
export const RequiredSingle: Story = {
  args: { required: true, defaultValue: ["bold"], variant: "outline", analytics: { id: "required-format" } },
  beforeEach: () => {
    trackRequiredChange.mockClear();
  },
  decorators: [
    (Story) => (
      <AnalyticsProvider transport={{ track: trackRequiredChange }}>
        <Story />
      </AnalyticsProvider>
    ),
  ],
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const bold = canvas.getByRole("button", { name: "Bold" });
    const italic = canvas.getByRole("button", { name: "Italic" });
    await userEvent.click(bold);
    await expect(bold).toHaveAttribute("aria-pressed", "true");
    await expect(args.onValueChange).not.toHaveBeenCalled();
    await expect(trackRequiredChange).not.toHaveBeenCalled();
    await userEvent.keyboard(" ");
    await userEvent.keyboard("{Enter}");
    await expect(bold).toHaveAttribute("aria-pressed", "true");
    await expect(args.onValueChange).not.toHaveBeenCalled();
    await expect(trackRequiredChange).not.toHaveBeenCalled();
    await userEvent.keyboard("{ArrowRight}");
    await expect(italic).toHaveFocus();
    await userEvent.keyboard(" ");
    await expect(italic).toHaveAttribute("aria-pressed", "true");
    await expect(bold).toHaveAttribute("aria-pressed", "false");
    await expect(args.onValueChange).toHaveBeenLastCalledWith(["italic"], expect.anything());
    await expect(args.onValueChange).toHaveBeenCalledTimes(1);
    await userEvent.click(italic);
    await expect(italic).toHaveAttribute("aria-pressed", "true");
    await expect(args.onValueChange).toHaveBeenCalledTimes(1);
    await expect(trackRequiredChange).toHaveBeenLastCalledWith(
      expect.objectContaining({ component: "ToggleGroup", name: "ui.change-request", id: "required-format" }),
    );
    await expect(trackRequiredChange).toHaveBeenCalledTimes(1);
  },
};
export const RequiredControlled: Story = {
  args: { variant: "outline" },
  beforeEach: () => {
    submitRequiredForm.mockClear();
  },
  render: function Render(args) {
    const [value, setValue] = useState<[string]>(["bold"]);
    return (
      <form
        className="flex flex-col items-start gap-3"
        onSubmit={(event) => {
          event.preventDefault();
          submitRequiredForm(value);
        }}
      >
        <ToggleGroup
          {...args}
          required
          multiple={false}
          value={value}
          defaultValue={undefined}
          onValueChange={(values, details) => {
            const next = values[0];
            if (next !== undefined) setValue([next]);
            args.onValueChange?.(values, details);
          }}
        >
          <ToggleGroupItem value="bold">Bold</ToggleGroupItem>
          <ToggleGroupItem value="italic">Italic</ToggleGroupItem>
        </ToggleGroup>
        <Button type="submit">
          <CheckIcon aria-hidden="true" data-icon="inline-start" />
          Apply formatting
        </Button>
      </form>
    );
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", { name: "Italic" }));
    await userEvent.keyboard("{Enter}");
    await expect(canvas.getByRole("button", { name: "Italic" })).toHaveAttribute("aria-pressed", "true");
    const bold = canvas.getByRole("button", { name: "Bold" });
    const surface = surfaceBehind(bold);
    const border = paint(getComputedStyle(bold).borderTopColor, surface);
    await expect(contrast(border, surface)).toBeGreaterThanOrEqual(minimumBoundaryContrast);
    await expect(args.onValueChange).toHaveBeenLastCalledWith(["italic"], expect.anything());
    await expect(args.onValueChange).toHaveBeenCalledTimes(1);
    await expect(submitRequiredForm).not.toHaveBeenCalled();
    await userEvent.click(canvas.getByRole("button", { name: "Apply formatting" }));
    await expect(submitRequiredForm).toHaveBeenLastCalledWith(["italic"]);
    await expect(submitRequiredForm).toHaveBeenCalledTimes(1);
  },
};
export const Multiple: Story = {
  args: { multiple: true },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", { name: "Italic" }));
    await expect(canvas.getByRole("button", { name: "Bold" })).toHaveAttribute("aria-pressed", "true");
    await expect(canvas.getByRole("button", { name: "Italic" })).toHaveAttribute("aria-pressed", "true");
    await expect(args.onValueChange).toHaveBeenCalledWith(["bold", "italic"], expect.anything());
    await userEvent.click(canvas.getByRole("button", { name: "Italic" }));
    await expect(canvas.getByRole("button", { name: "Bold" })).toHaveAttribute("aria-pressed", "true");
    await expect(canvas.getByRole("button", { name: "Italic" })).toHaveAttribute("aria-pressed", "false");
    await expect(args.onValueChange).toHaveBeenLastCalledWith(["bold"], expect.anything());
  },
};
/** The pressed segment has one border colour on all four sides, and lies over its neighbours where they share a line. */
async function expectWholeOutline(segment: HTMLElement): Promise<void> {
  // A focused segment lies on top anyway.
  segment.blur();
  const { top, left, right, bottom, width, height } = segment.getBoundingClientRect();
  await waitFor(() => {
    const style = getComputedStyle(segment);
    const colors = [style.borderTopColor, style.borderRightColor, style.borderBottomColor, style.borderLeftColor];
    expect(new Set(colors).size).toBe(1);
    expect(colors[0]).not.toBe(getComputedStyle(segment.nextElementSibling as Element).borderTopColor);
    for (const side of [style.borderTopWidth, style.borderRightWidth, style.borderBottomWidth, style.borderLeftWidth])
      expect(Number.parseFloat(side)).toBeGreaterThan(0);
  });
  const edges = [
    [left + width / 2, top + 0.5],
    [right - 0.5, top + height / 2],
    [left + width / 2, bottom - 0.5],
    [left + 0.5, top + height / 2],
  ] as const;
  for (const [x, y] of edges)
    await expect(segment.contains(segment.ownerDocument.elementFromPoint(x, y)), `edge at ${x}, ${y}`).toBe(true);
}

export const JoinedOutline: Story = {
  args: { spacing: 0, variant: "outline", size: "sm" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const first = canvas.getByRole("button", { name: "Bold" });
    const middle = canvas.getByRole("button", { name: "Italic" });
    const last = canvas.getByRole("button", { name: "Underline" });
    // Neighbours share one border line.
    await expect(first.getBoundingClientRect().right - middle.getBoundingClientRect().left).toBeCloseTo(1, 1);
    await expect(Number.parseFloat(getComputedStyle(first).borderStartStartRadius)).toBeGreaterThan(0);
    await expect(Number.parseFloat(getComputedStyle(first).borderStartEndRadius)).toBe(0);
    await expect(Number.parseFloat(getComputedStyle(last).borderStartEndRadius)).toBeGreaterThan(0);
    await userEvent.click(middle);
    await expect(middle).toHaveAttribute("aria-pressed", "true");
    await userEvent.unhover(middle);
    await expectWholeOutline(middle);
  },
};
export const Fill: Story = {
  args: { layout: "fill", spacing: 0, variant: "outline", size: "sm" },
  decorators: [
    (Story) => (
      <div style={{ width: 360, maxWidth: "100%" }}>
        <Story />
      </div>
    ),
  ],
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const first = canvas.getByRole("button", { name: "Bold" });
    const next = canvas.getByRole("button", { name: "Italic" });
    const last = canvas.getByRole("button", { name: "Underline" });
    const group = first.closest<HTMLElement>('[data-slot="toggle-group"]')!;
    await expect(group.getBoundingClientRect().width).toBeCloseTo(
      group.parentElement!.getBoundingClientRect().width,
      1,
    );
    await expect(
      Math.abs(first.getBoundingClientRect().width - last.getBoundingClientRect().width),
    ).toBeLessThanOrEqual(1);
    await expect(first.getBoundingClientRect().right - next.getBoundingClientRect().left).toBeCloseTo(1, 1);
    await expect(last.getBoundingClientRect().right).toBeCloseTo(group.getBoundingClientRect().right, 1);
    await userEvent.click(next);
    await expect(next).toHaveAttribute("aria-pressed", "true");
    await userEvent.keyboard("{ArrowLeft}");
    await expect(first).toHaveFocus();
  },
};
/** A parent that fits the group makes it wide enough for the longest label in each of the equal columns. */
export const FillFittedParent: Story = {
  args: { layout: "fill", variant: "outline", defaultValue: ["all"] },
  render: (args) => (
    <div className="w-fit">
      <ToggleGroup {...args}>
        <ToggleGroupItem value="all">All</ToggleGroupItem>
        <ToggleGroupItem value="disabled">Disabled accounts</ToggleGroupItem>
      </ToggleGroup>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const long = canvas.getByRole("button", { name: "Disabled accounts" });
    const label = long.firstElementChild!.getBoundingClientRect();
    const padding = Number.parseFloat(getComputedStyle(long).paddingInlineStart);
    await expect(label.left - long.getBoundingClientRect().left).toBeGreaterThanOrEqual(padding - 0.5);
    const short = canvas.getByRole("button", { name: "All" });
    await expect(short.getBoundingClientRect().width).toBeCloseTo(long.getBoundingClientRect().width, 0);
  },
};
/** In a parent too narrow for equal columns, a long label keeps its padding and the shorter items give way. */
export const FillLongLabel: Story = {
  args: { layout: "fill", variant: "outline", defaultValue: ["all"] },
  render: (args) => (
    <div className="w-72">
      <ToggleGroup {...args}>
        <ToggleGroupItem value="all">All</ToggleGroupItem>
        <ToggleGroupItem value="active">Active</ToggleGroupItem>
        <ToggleGroupItem value="disabled">Disabled accounts</ToggleGroupItem>
      </ToggleGroup>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const long = canvas.getByRole("button", { name: "Disabled accounts" });
    const label = long.firstElementChild!.getBoundingClientRect();
    const padding = Number.parseFloat(getComputedStyle(long).paddingInlineStart);
    await expect(label.left - long.getBoundingClientRect().left).toBeGreaterThanOrEqual(padding - 0.5);
    const group = long.closest<HTMLElement>('[data-slot="toggle-group"]')!;
    await expect(long.getBoundingClientRect().right).toBeCloseTo(group.getBoundingClientRect().right, 0);
  },
};
/** Tight item padding keeps short labels inside a parent that the usual padding overflows. */
export const FillTightPadding: Story = {
  args: { layout: "fill", itemPadding: "tight", spacing: 0, variant: "outline", size: "sm", defaultValue: ["4"] },
  render: (args) => (
    <div style={{ width: 125 }}>
      <ToggleGroup {...args}>
        {["1", "4", "8", "16", "32"].map((step) => (
          <ToggleGroupItem key={step} value={step}>
            {step}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const items = within(canvasElement).getAllByRole("button");
    const group = items[0]!.closest<HTMLElement>('[data-slot="toggle-group"]')!.getBoundingClientRect();
    await expect(items.at(-1)!.getBoundingClientRect().right).toBeLessThanOrEqual(group.right + 0.5);
    for (const item of items) {
      const label = item.firstElementChild!.getBoundingClientRect();
      await expect(label.left).toBeGreaterThanOrEqual(item.getBoundingClientRect().left);
      await expect(label.right).toBeLessThanOrEqual(item.getBoundingClientRect().right);
    }
  },
};
export const FillVertical: Story = {
  ...Fill,
  args: { ...Fill.args, orientation: "vertical" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const first = canvas.getByRole("button", { name: "Bold" });
    const next = canvas.getByRole("button", { name: "Italic" });
    const last = canvas.getByRole("button", { name: "Underline" });
    const group = first.closest<HTMLElement>('[data-slot="toggle-group"]')!;
    await expect(group.getBoundingClientRect().width).toBeCloseTo(
      group.parentElement!.getBoundingClientRect().width,
      1,
    );
    await expect(first.getBoundingClientRect().width).toBeCloseTo(group.getBoundingClientRect().width, 1);
    await expect(first.getBoundingClientRect().height).toBeCloseTo(last.getBoundingClientRect().height, 1);
    await expect(first.getBoundingClientRect().bottom - next.getBoundingClientRect().top).toBeCloseTo(1, 1);
    await userEvent.click(first);
    await userEvent.keyboard("{ArrowDown}");
    await expect(next).toHaveFocus();
  },
};
export const Vertical: Story = {
  args: { orientation: "vertical", size: "lg" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("button", { name: "Bold" }).getBoundingClientRect().bottom).toBeLessThan(
      canvas.getByRole("button", { name: "Italic" }).getBoundingClientRect().top,
    );
    await expect(canvas.getByRole("button", { name: "Bold" }).getBoundingClientRect().width).toBe(
      canvas.getByRole("button", { name: "Underline" }).getBoundingClientRect().width,
    );
    await userEvent.click(canvas.getByRole("button", { name: "Bold" }));
    await userEvent.keyboard("{ArrowDown}");
    await expect(canvas.getByRole("button", { name: "Italic" })).toHaveFocus();
    await userEvent.keyboard(" ");
    await expect(canvas.getByRole("button", { name: "Italic" })).toHaveAttribute("aria-pressed", "true");
  },
};
export const StateCallback: Story = {
  args: { className: fn(() => ""), style: fn(() => ({ gap: "8px" })) },
  play: async ({ canvasElement, args }) => {
    await userEvent.click(within(canvasElement).getByRole("button", { name: "Italic" }));
    await expect(args.className).toHaveBeenCalledWith(expect.objectContaining({ orientation: "horizontal" }));
    await expect(args.style).toHaveBeenCalledWith(expect.objectContaining({ orientation: "horizontal" }));
  },
};

export const JoinedVertical: Story = {
  args: { orientation: "vertical", spacing: 0, variant: "outline" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const first = canvas.getByRole("button", { name: "Bold" });
    const next = canvas.getByRole("button", { name: "Italic" });
    const last = canvas.getByRole("button", { name: "Underline" });
    await expect(first.getBoundingClientRect().bottom - next.getBoundingClientRect().top).toBeCloseTo(1, 1);
    await expect(Number.parseFloat(getComputedStyle(first).borderTopLeftRadius)).toBeGreaterThan(0);
    await expect(Number.parseFloat(getComputedStyle(first).borderBottomLeftRadius)).toBe(0);
    await expect(Number.parseFloat(getComputedStyle(last).borderBottomLeftRadius)).toBeGreaterThan(0);
    await userEvent.click(first);
    await userEvent.keyboard("{ArrowDown}");
    await expect(next).toHaveFocus();
  },
};

export const Spacing: Story = {
  args: { spacing: 4, variant: "outline" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const first = canvas.getByRole("button", { name: "Bold" });
    const next = canvas.getByRole("button", { name: "Italic" });
    await expect(next.getBoundingClientRect().left - first.getBoundingClientRect().right).toBe(16);
    await expect(Number.parseFloat(getComputedStyle(next).borderInlineStartWidth)).toBeGreaterThan(0);
    await userEvent.click(next);
    await expect(next).toHaveAttribute("aria-pressed", "true");
  },
};
export const Disabled: Story = {
  args: { disabled: true },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("button", { name: "Bold" })).toBeDisabled();
    await expect(canvas.getByRole("button", { name: "Italic" })).toBeDisabled();
    await userEvent.tab();
    await expect(canvas.getByRole("button", { name: "Bold" })).not.toHaveFocus();
    await expect(args.onValueChange).not.toHaveBeenCalled();
  },
};
export const Custom: Story = {
  render: function Render() {
    const [weight, setWeight] = useState("normal");
    return (
      <Field>
        <FieldLabel id="font-weight-label">Font weight</FieldLabel>
        <ToggleGroup
          aria-labelledby="font-weight-label"
          value={[weight]}
          onValueChange={(value) => setWeight(value[0] ?? "normal")}
          variant="outline"
          spacing={2}
          size="lg"
        >
          <ToggleGroupItem value="light" aria-label="Light" className="flex size-16 flex-col">
            <span>Aa</span>
            <span>Light</span>
          </ToggleGroupItem>
          <ToggleGroupItem value="normal" aria-label="Normal" className="flex size-16 flex-col">
            <span>Aa</span>
            <span>Normal</span>
          </ToggleGroupItem>
          <ToggleGroupItem value="bold" aria-label="Bold" className="flex size-16 flex-col">
            <span>Aa</span>
            <span>Bold</span>
          </ToggleGroupItem>
        </ToggleGroup>
        <FieldDescription>Selected weight: {weight}</FieldDescription>
      </Field>
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const group = within(canvas.getByRole("group", { name: "Font weight" }));
    await expect(group.getByRole("button", { name: "Normal" })).toHaveAttribute("aria-pressed", "true");
    await userEvent.click(group.getByRole("button", { name: "Bold" }));
    await expect(group.getByRole("button", { name: "Bold" })).toHaveAttribute("aria-pressed", "true");
    await expect(canvas.getByText("Selected weight: bold")).toBeVisible();
    await expect(group.getByRole("button", { name: "Bold" }).getBoundingClientRect().height).toBe(64);
  },
};
export const RightToLeft: Story = {
  args: { spacing: 0, variant: "outline" },
  render: (args) => (
    <DirectionProvider direction="rtl">
      <ToggleGroup {...args} dir="rtl">
        <ToggleGroupItem value="bold">Bold</ToggleGroupItem>
        <ToggleGroupItem value="italic">Italic</ToggleGroupItem>
        <ToggleGroupItem value="underline">Underline</ToggleGroupItem>
      </ToggleGroup>
    </DirectionProvider>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const first = canvas.getByRole("button", { name: "Bold" });
    const next = canvas.getByRole("button", { name: "Italic" });
    const last = canvas.getByRole("button", { name: "Underline" });
    await expect(next.getBoundingClientRect().right - first.getBoundingClientRect().left).toBeCloseTo(1, 1);
    await expect(Number.parseFloat(getComputedStyle(first).borderStartStartRadius)).toBeGreaterThan(0);
    await expect(Number.parseFloat(getComputedStyle(first).borderStartEndRadius)).toBe(0);
    await expect(Number.parseFloat(getComputedStyle(last).borderStartEndRadius)).toBeGreaterThan(0);
    await userEvent.click(first);
    await userEvent.keyboard("{ArrowLeft}");
    await expect(next).toHaveFocus();
    await userEvent.keyboard(" ");
    await expect(next).toHaveAttribute("aria-pressed", "true");
    await expectWholeOutline(next);
  },
};

export const WrapsWhenNarrow: Story = {
  args: { multiple: true, variant: "outline", spacing: 2, defaultValue: ["email"] },
  render: (args) => (
    <div data-testid="narrow-toggle-container" className="w-44">
      <ToggleGroup {...args}>
        <ToggleGroupItem value="email">Email</ToggleGroupItem>
        <ToggleGroupItem value="chat">Chat</ToggleGroupItem>
        <ToggleGroupItem value="phone">Phone</ToggleGroupItem>
        <ToggleGroupItem value="forum">Forum</ToggleGroupItem>
      </ToggleGroup>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const container = canvas.getByTestId("narrow-toggle-container");
    const containerBox = container.getBoundingClientRect();
    const buttons = ["Email", "Chat", "Phone", "Forum"].map((name) => canvas.getByRole("button", { name }));
    for (const button of buttons) {
      await expect(button.getBoundingClientRect().right).toBeLessThanOrEqual(containerBox.right + 1);
    }
    // Narrow containers wrap the trailing option onto a second row instead of clipping it.
    await expect(buttons[3]!.getBoundingClientRect().top).toBeGreaterThan(buttons[0]!.getBoundingClientRect().top);
  },
};
