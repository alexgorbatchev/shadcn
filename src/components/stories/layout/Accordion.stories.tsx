import { EyeIcon } from "lucide-react";
import type { Meta, StoryObj } from "storybook-react-rsbuild";
import { useState } from "react";
import { expect, fn, waitFor, within } from "storybook/test";
import { Button } from "../../Button";
import { DirectionProvider } from "../../DirectionProvider";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../Card";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "../../Accordion";
import { assertLayoutContained } from "../../../../.storybook/assertLayoutContained";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "../../Collapsible";
import { DensityProvider } from "../../DensityProvider";
import { getFirstLine, getOffsetFromFirstLine } from "../geometry";

const meta: Meta<typeof Accordion> = {
  title: "@alexgorbatchev/shadcn/components/layout/Accordion",
  component: Accordion,
  tags: ["autodocs", "test"],
  args: { onValueChange: fn() },
  render: (args) => (
    <Accordion {...args}>
      <AccordionItem value="install">
        <AccordionTrigger>How do I install the package?</AccordionTrigger>
        <AccordionContent>
          Install the package with Bun, import the theme, and scan the package output with Tailwind.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="density">
        <AccordionTrigger>Which densities are available?</AccordionTrigger>
        <AccordionContent>Compact and comfortable.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="disabled" disabled>
        <AccordionTrigger>Unavailable section</AccordionTrigger>
        <AccordionContent>This section is disabled.</AccordionContent>
      </AccordionItem>
    </Accordion>
  ),
};
export default meta;
type Story = StoryObj<typeof Accordion>;

export const Closed: Story = {
  play: async ({ canvasElement, userEvent, args }) => {
    const canvas = within(canvasElement);
    const install = canvas.getByRole("button", { name: "How do I install the package?" });
    const density = canvas.getByRole("button", { name: "Which densities are available?" });
    await expect(install).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(install);
    await expect(await canvas.findByRole("region", { name: "How do I install the package?" })).toBeVisible();
    await expect(args.onValueChange).toHaveBeenLastCalledWith(
      ["install"],
      expect.objectContaining({ reason: "trigger-press" }),
    );
    await userEvent.tab();
    await expect(density).toHaveFocus();
    await userEvent.keyboard("{Enter}");
    await expect(install).toHaveAttribute("aria-expanded", "false");
    await expect(density).toHaveAttribute("aria-expanded", "true");
    await userEvent.keyboard(" ");
    await expect(density).toHaveAttribute("aria-expanded", "false");
  },
};
export const Expanded: Story = {
  args: { defaultValue: ["install"] },
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    const install = canvas.getByRole("button", { name: "How do I install the package?" });
    await expect(canvas.getByRole("region", { name: "How do I install the package?" })).toBeVisible();
    await userEvent.click(install);
    await waitFor(
      () => expect(canvas.queryByRole("region", { name: "How do I install the package?" })).not.toBeInTheDocument(),
      { timeout: 3000 },
    );
  },
};
export const Multiple: Story = {
  args: { multiple: true, defaultValue: ["install", "density"] },
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("region", { name: "How do I install the package?" })).toBeVisible();
    await expect(canvas.getByRole("region", { name: "Which densities are available?" })).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: "How do I install the package?" }));
    await expect(canvas.getByRole("button", { name: "Which densities are available?" })).toHaveAttribute(
      "aria-expanded",
      "true",
    );
  },
};
export const Disabled: Story = {
  args: { disabled: true },
  play: async ({ canvasElement, userEvent, args }) => {
    const trigger = within(canvasElement).getByRole("button", { name: "How do I install the package?" });
    await expect(trigger).toBeDisabled();
    await userEvent.tab();
    await expect(trigger).not.toHaveFocus();
    await userEvent.click(trigger);
    await userEvent.keyboard("{Enter} ");
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await expect(args.onValueChange).not.toHaveBeenCalled();
  },
};
export const DisabledItem: Story = {
  play: async ({ canvasElement, userEvent, args }) => {
    const trigger = within(canvasElement).getByRole("button", { name: "Unavailable section" });
    await expect(trigger).toBeDisabled();
    // A row that cannot open looks different from the rows that can.
    const enabled = within(canvasElement).getByRole("button", { name: "Which densities are available?" });
    await expect(Number(getComputedStyle(trigger).opacity)).toBeLessThan(Number(getComputedStyle(enabled).opacity));
    await userEvent.tab();
    await userEvent.tab();
    await userEvent.tab();
    await expect(trigger).not.toHaveFocus();
    await userEvent.click(trigger);
    await userEvent.keyboard("{Enter} ");
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await expect(args.onValueChange).not.toHaveBeenCalled();
  },
};
export const NativeRootCallback: Story = {
  args: { className: (state) => (state.value.length > 0 ? "gap-6" : "gap-2") },
  play: async ({ canvasElement, userEvent }) => {
    const trigger = within(canvasElement).getByRole("button", { name: "How do I install the package?" });
    const root = trigger.closest('[data-slot="accordion"]') as HTMLElement;
    await expect(getComputedStyle(root).rowGap).toBe("8px");
    await userEvent.click(trigger);
    await waitFor(() => expect(getComputedStyle(root).rowGap).toBe("24px"));
  },
};
export const NativePartCallbacks: Story = {
  render: (args) => (
    <Accordion {...args}>
      <AccordionItem value="details" className={(state) => (state.open ? "p-6" : "p-2")}>
        <AccordionTrigger className={(state) => (state.open ? "h-12" : "h-8")}>Details</AccordionTrigger>
        <AccordionContent className={(state) => (state.open ? "min-h-16" : "min-h-0")}>More details.</AccordionContent>
      </AccordionItem>
    </Accordion>
  ),
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    const trigger = canvas.getByRole("button", { name: "Details" });
    const item = trigger.closest('[data-slot="accordion-item"]') as HTMLElement;
    await expect(trigger.getBoundingClientRect().height).toBe(32);
    await expect(getComputedStyle(item).paddingTop).toBe("8px");
    await userEvent.click(trigger);
    await waitFor(() => {
      expect(trigger.getBoundingClientRect().height).toBe(48);
      expect(getComputedStyle(item).paddingTop).toBe("24px");
    });
    await waitFor(() =>
      expect(canvas.getByRole("region", { name: "Details" }).getBoundingClientRect().height).toBeGreaterThanOrEqual(64),
    );
  },
};
export const PanelClassOwnership: Story = {
  render: (args) => (
    <Accordion {...args} defaultValue={["details"]}>
      <AccordionItem value="details">
        <AccordionTrigger>Details</AccordionTrigger>
        <AccordionContent className="min-h-16">More details.</AccordionContent>
      </AccordionItem>
    </Accordion>
  ),
  play: async ({ canvasElement }) => {
    const panel = within(canvasElement).getByRole("region", { name: "Details" });
    await expect(getComputedStyle(panel).minHeight).toBe("64px");
  },
};
export const KeepMounted: Story = {
  args: { keepMounted: true },
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    const content = canvas.getByText("Compact and comfortable.");
    await expect(content).not.toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: "Which densities are available?" }));
    await expect(content).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: "Which densities are available?" }));
    await waitFor(() => expect(content).not.toBeVisible());
    await expect(content).toBeInTheDocument();
  },
};
export const HiddenUntilFound: Story = {
  args: { hiddenUntilFound: true },
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    const trigger = canvas.getByRole("button", { name: "Which densities are available?" });
    const content = canvas.getByText("Compact and comfortable.");
    const panel = content.closest('[data-slot="accordion-content"]');
    await expect(panel).toHaveAttribute("hidden", "until-found");
    await expect(content).toBeInTheDocument();
    await userEvent.click(trigger);
    await expect(content).toBeVisible();
    await expect(panel).not.toHaveAttribute("hidden");
    await userEvent.click(trigger);
    await waitFor(() => expect(panel).toHaveAttribute("hidden", "until-found"));
  },
};
export const CancelledChange: Story = {
  args: { onValueChange: (_value, details) => details.cancel() },
  play: async ({ canvasElement, userEvent }) => {
    const trigger = within(canvasElement).getByRole("button", { name: "How do I install the package?" });
    await userEvent.click(trigger);
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
  },
};
export const Controlled: Story = {
  render: function Render(args) {
    const [value, setValue] = useState<string[]>([]);
    return (
      <div className="flex flex-col gap-4">
        <Accordion {...args} value={value} onValueChange={setValue}>
          <AccordionItem value="details">
            <AccordionTrigger>Details</AccordionTrigger>
            <AccordionContent>More details.</AccordionContent>
          </AccordionItem>
        </Accordion>
        <output aria-label="Expanded sections">Expanded: {value.join(", ") || "none"}</output>
      </div>
    );
  },
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", { name: "Details" }));
    await expect(canvas.getByRole("status", { name: "Expanded sections" })).toHaveTextContent("Expanded: details");
    await userEvent.click(canvas.getByRole("button", { name: "Details" }));
    await expect(canvas.getByRole("status", { name: "Expanded sections" })).toHaveTextContent("Expanded: none");
  },
};
export const DynamicContent: Story = {
  render: function Render(args) {
    const [hasMore, setHasMore] = useState(false);
    return (
      <Accordion {...args} defaultValue={["details"]}>
        <AccordionItem value="details">
          <AccordionTrigger>Details</AccordionTrigger>
          <AccordionContent>
            <Button onClick={() => setHasMore(true)}>
              <EyeIcon data-icon="inline-start" />
              Show more details
            </Button>
            {hasMore && (
              <p className="mt-3">
                Additional details.
                <br />
                Second line.
                <br />
                Third line.
                <br />
                Fourth line.
                <br />
                Fifth line.
              </p>
            )}
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    );
  },
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    const panel = canvas.getByRole("region", { name: "Details" });
    const initialHeight = panel.getBoundingClientRect().height;
    const button = canvas.getByRole("button", { name: "Show more details" });
    await userEvent.tab();
    await userEvent.tab();
    await expect(button).toHaveFocus();
    await userEvent.keyboard("{Enter}");
    await waitFor(() => expect(panel.getBoundingClientRect().height).toBeGreaterThan(initialHeight));
    const paragraph = within(panel).getByText(/Additional details/);
    await expect(paragraph.getBoundingClientRect().top - button.getBoundingClientRect().bottom).toBeGreaterThanOrEqual(
      8,
    );
    await waitFor(() =>
      expect(paragraph.getBoundingClientRect().bottom).toBeLessThanOrEqual(panel.getBoundingClientRect().bottom),
    );
  },
};

export const RightToLeft: Story = {
  render: (args) => (
    <DirectionProvider direction="rtl">
      <Accordion {...args} dir="rtl" lang="ar" className="w-80">
        <AccordionItem value="details">
          <AccordionTrigger>
            <span>كيف أثبّت الحزمة وأضبط سمة الألوان والكثافة فيها؟</span>
          </AccordionTrigger>
          <AccordionContent>استورد ملف السمة وافحص مخرجات الحزمة.</AccordionContent>
        </AccordionItem>
        <AccordionItem value="density">
          <AccordionTrigger>ما الكثافات المتاحة؟</AccordionTrigger>
          <AccordionContent>المضغوطة والمريحة.</AccordionContent>
        </AccordionItem>
      </Accordion>
    </DirectionProvider>
  ),
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    const trigger = canvas.getByRole("button", { name: "كيف أثبّت الحزمة وأضبط سمة الألوان والكثافة فيها؟" });
    const text = trigger.querySelector("span") as HTMLElement;
    const range = document.createRange();
    range.selectNodeContents(text);
    const lines = Array.from(range.getClientRects());
    await expect(lines.length).toBeGreaterThan(1);
    for (const top of new Set(lines.map((line) => line.top))) {
      const right = Math.max(...lines.filter((line) => line.top === top).map((line) => line.right));
      await expect(Math.abs(right - text.getBoundingClientRect().right)).toBeLessThan(1);
    }
    const icon = trigger.querySelector('[data-slot="accordion-trigger-icon"]') as SVGElement;
    await expect(icon.getBoundingClientRect().right).toBeLessThanOrEqual(text.getBoundingClientRect().left);
    await userEvent.click(trigger);
    await expect(await canvas.findByRole("region", { name: trigger.textContent ?? "" })).toBeVisible();
    await userEvent.tab();
    const density = canvas.getByRole("button", { name: "ما الكثافات المتاحة؟" });
    const densityIcon = density.querySelector('[data-slot="accordion-trigger-icon"]') as SVGElement;
    const { paddingLeft, borderLeftWidth } = getComputedStyle(density);
    await expect(densityIcon.getBoundingClientRect().left - density.getBoundingClientRect().left).toBeCloseTo(
      Number.parseFloat(paddingLeft) + Number.parseFloat(borderLeftWidth),
      0,
    );
    await expect(density).toHaveFocus();
    await userEvent.keyboard("{Enter}");
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await expect(canvas.getByRole("region", { name: "ما الكثافات المتاحة؟" })).toBeVisible();
  },
};

export const Borders: Story = {
  args: { defaultValue: ["install"] },
  render: (args) => (
    <Accordion {...args} className="w-80 border">
      <AccordionItem value="install" className="px-4">
        <AccordionTrigger>How do I install the package?</AccordionTrigger>
        <AccordionContent>Import the theme and scan the package output.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="density" className="px-4">
        <AccordionTrigger>Which densities are available?</AccordionTrigger>
        <AccordionContent>Compact and comfortable.</AccordionContent>
      </AccordionItem>
    </Accordion>
  ),
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    const install = canvas.getByRole("button", { name: "How do I install the package?" });
    const density = canvas.getByRole("button", { name: "Which densities are available?" });
    const root = install.closest('[data-slot="accordion"]') as HTMLElement;
    const first = install.closest('[data-slot="accordion-item"]') as HTMLElement;
    const last = density.closest('[data-slot="accordion-item"]') as HTMLElement;
    await expect(parseFloat(getComputedStyle(root).borderTopWidth)).toBeGreaterThan(0);
    await expect(parseFloat(getComputedStyle(first).borderBottomWidth)).toBeGreaterThan(0);
    await expect(parseFloat(getComputedStyle(last).borderBottomWidth)).toBe(0);
    await expect(install.getBoundingClientRect().left).toBeGreaterThan(root.getBoundingClientRect().left);
    await userEvent.click(density);
    await expect(install).toHaveAttribute("aria-expanded", "false");
    await expect(canvas.getByRole("region", { name: "Which densities are available?" })).toBeVisible();
    await waitFor(() => expect(first.getBoundingClientRect().bottom).toBeCloseTo(last.getBoundingClientRect().top, 1));
  },
};

export const InCard: Story = {
  args: { defaultValue: ["install"] },
  render: (args, context) => (
    <Card className="w-80">
      <CardHeader>
        <CardTitle>Package setup</CardTitle>
        <CardDescription>Common installation questions.</CardDescription>
      </CardHeader>
      <CardContent>{meta.render?.(args, context)}</CardContent>
    </Card>
  ),
  play: async (context) => {
    await expect(within(context.canvasElement).getByText("Common installation questions.")).toBeVisible();
    await Expanded.play?.(context);
    const canvas = within(context.canvasElement);
    await context.userEvent.click(canvas.getByRole("button", { name: "Which densities are available?" }));
    await expect(canvas.getByRole("region", { name: "Which densities are available?" })).toHaveTextContent(
      "Compact and comfortable.",
    );
  },
};

const DENSITIES = ["compact", "comfortable", "touch"] as const;
/**
 * A header is as tall as a control, or a touch target at touch density, and stays the twin of a `section` Collapsible.
 * The chevron keeps a gap from the longest line of the title.
 */
export const HeaderDensities: Story = {
  render: () => (
    <div className="flex w-72 flex-col gap-4">
      {DENSITIES.map((density) => (
        <DensityProvider key={density} density={density}>
          <div data-density={density} data-testid={density} className="flex flex-col gap-2">
            <Accordion>
              <AccordionItem value="short">
                <AccordionTrigger>Shipping</AccordionTrigger>
                <AccordionContent>Three to five days.</AccordionContent>
              </AccordionItem>
              <AccordionItem value="long">
                <AccordionTrigger>Which countries can the workshop send a repaired bicycle to?</AccordionTrigger>
                <AccordionContent>Every country with a depot.</AccordionContent>
              </AccordionItem>
            </Accordion>
            <Collapsible>
              <CollapsibleTrigger variant="section">Shipping details</CollapsibleTrigger>
              <CollapsibleContent variant="section">Three to five days.</CollapsibleContent>
            </Collapsible>
          </div>
        </DensityProvider>
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const heights: Record<(typeof DENSITIES)[number], number> = { compact: 20, comfortable: 28, touch: 44 };
    for (const density of DENSITIES) {
      const group = within(within(canvasElement).getByTestId(density));
      const short = group.getByRole("button", { name: "Shipping" });
      const long = group.getByRole("button", { name: /^Which countries/ });
      const section = group.getByRole("button", { name: "Shipping details" });
      for (const header of [short, section])
        await expect(header.getBoundingClientRect().height, density).toBeCloseTo(heights[density], 0);
      await expect(long.getBoundingClientRect().height, density).toBeGreaterThan(heights[density]);
      const chevrons = [short, long, section].map((header) => header.querySelector("svg") as SVGElement);
      for (const [index, header] of [short, long, section].entries()) {
        await expect(getOffsetFromFirstLine(chevrons[index], header), density).toBeLessThanOrEqual(1);
        await expect(chevrons[index].getBoundingClientRect().right, density).toBeCloseTo(
          chevrons[0].getBoundingClientRect().right,
          0,
        );
        await expect(getFirstLine(header).left, density).toBeCloseTo(getFirstLine(short).left, 0);
      }
      const range = document.createRange();
      range.selectNodeContents(long);
      const lines = [...range.getClientRects()].filter(({ width }) => width > 16);
      const end = Math.max(...lines.map(({ right }) => right));
      await expect(chevrons[1].getBoundingClientRect().left - end, density).toBeGreaterThanOrEqual(4);
      await expect(getComputedStyle(section).backgroundColor).toBe(getComputedStyle(short).backgroundColor);
    }
  },
};

/** A chevron placed inline sits directly after the label, not at the row's trailing edge. */
export const InlineChevron: Story = {
  render: () => (
    <Accordion className="w-[40rem] max-w-full">
      <AccordionItem value="badges">
        <AccordionTrigger chevronPlacement="inline">Badge printing for the workshop</AccordionTrigger>
        <AccordionContent>Their team name, printed on the front.</AccordionContent>
      </AccordionItem>
    </Accordion>
  ),
  play: async ({ canvasElement }) => {
    const trigger = within(canvasElement).getByRole("button", { name: "Badge printing for the workshop" });
    const icon = trigger.querySelector<SVGElement>("[data-slot=accordion-trigger-icon]");
    const range = document.createRange();
    range.selectNodeContents(trigger.firstChild ?? trigger);
    const label = range.getBoundingClientRect();
    await expect(icon).not.toBeNull();
    await expect(trigger.getBoundingClientRect().right + 2).toBeLessThanOrEqual(
      canvasElement.ownerDocument.documentElement.clientWidth,
    );
    await expect((icon?.getBoundingClientRect().left ?? 0) - label.right).toBeLessThan(16);
  },
};

export const NarrowWrappingAndNestedProse: Story = {
  render: () => (
    <div className="w-60" data-testid="narrow-accordion">
      <Accordion multiple defaultValue={["direct", "nested"]}>
        <AccordionItem value="direct">
          <AccordionTrigger>
            deployment-rollout-strategy-for-production-edge-workers-2026 with extra trailing words
          </AccordionTrigger>
          <AccordionContent>
            <p data-testid="direct-first">First direct paragraph.</p>
            <p data-testid="direct-second">Second direct paragraph.</p>
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="nested">
          <AccordionTrigger>Nested typeset content</AccordionTrigger>
          <AccordionContent>
            <div className="typeset" data-testid="nested-prose">
              <p data-testid="nested-first">First nested paragraph.</p>
              <p data-testid="nested-second">Second nested paragraph.</p>
            </div>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const container = canvas.getByTestId("narrow-accordion");
    const trigger = canvas.getByRole("button", {
      name: "deployment-rollout-strategy-for-production-edge-workers-2026 with extra trailing words",
    });
    // Long unbroken trigger text wraps inside the narrow container instead of overflowing horizontally.
    await expect(trigger.getBoundingClientRect().right).toBeLessThanOrEqual(
      container.getBoundingClientRect().right + 1,
    );
    await expect(container.scrollWidth).toBeLessThanOrEqual(container.clientWidth + 1);
    // Direct paragraph children keep their bottom margin, while nested .typeset paragraphs keep their own rhythm.
    const directMargin = Number.parseFloat(getComputedStyle(canvas.getByTestId("direct-first")).marginBottom);
    const nestedMargin = Number.parseFloat(getComputedStyle(canvas.getByTestId("nested-first")).marginBottom);
    await expect(directMargin).toBeGreaterThan(0);
    await expect(nestedMargin).toBe(0);
    await assertLayoutContained(canvasElement);
  },
};

/** A trigger with a layout of its own keeps the full height of its lines; `line="text"` keeps the chevron on the first. */
export const TitleAndDate: Story = {
  render: () => (
    <Accordion className="w-80">
      <AccordionItem value="submitted">
        <AccordionTrigger line="text">
          <span className="grid min-w-0 flex-1 grid-cols-[minmax(0,1fr)_auto] gap-x-4">
            <span>Submitted for transcription to the service in the office</span>
            <time className="font-normal text-muted-foreground">09:41</time>
          </span>
        </AccordionTrigger>
        <AccordionContent>The recording reached the service.</AccordionContent>
      </AccordionItem>
    </Accordion>
  ),
};
