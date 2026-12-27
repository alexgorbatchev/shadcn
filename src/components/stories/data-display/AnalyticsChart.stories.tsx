import type { Meta, StoryObj } from "storybook-react-rsbuild";
import { expect, within, waitFor } from "storybook/test";
import { AnalyticsChart } from "../../chart";
import { contrast, paint, surfaceBehind } from "../../../../.storybook/controlBoundary";
const meta: Meta<typeof AnalyticsChart> = {
  title: "@alexgorbatchev/shadcn/components/data-display/AnalyticsChart",
  component: AnalyticsChart,
  tags: ["autodocs", "test"],
  args: {
    label: "Revenue and signups",
    index: "month",
    data: [
      { month: "Jan", revenue: 100, signups: 20 },
      { month: "Feb", revenue: 200, signups: 50 },
      { month: "Mar", revenue: 150, signups: 30 },
      { month: "Apr", revenue: 175, signups: 60 },
    ],
    series: [
      { key: "revenue", label: "Revenue", type: "bar" },
      { key: "signups", label: "Signups", type: "line", axis: "secondary" },
    ],
    showDots: true,
    valueFormatter: (value) => `$${value}`,
  },
};
export default meta;
type Story = StoryObj<typeof AnalyticsChart>;

function centreY(element: Element): number {
  const { top, bottom } = element.getBoundingClientRect();
  return (top + bottom) / 2;
}

async function expectKeyboardOutline(chart: HTMLElement): Promise<void> {
  const { outlineStyle, outlineWidth } = getComputedStyle(chart);
  await expect(outlineStyle).toBe("solid");
  await expect(outlineWidth).toBe("1px");
}

async function expectIndexLabelsInside(chart: HTMLElement): Promise<void> {
  const { left, right } = chart.getBoundingClientRect();
  const ticks = chart.querySelectorAll(".recharts-xAxis-tick-labels text");
  const marks = chart.querySelectorAll(".recharts-xAxis .recharts-cartesian-axis-tick-line");
  await expect(marks.length).toBeGreaterThan(0);
  await expect(ticks).toHaveLength(marks.length);
  for (const [index, tick] of ticks.entries()) {
    const bounds = tick.getBoundingClientRect();
    const mark = marks.item(index).getBoundingClientRect();
    await expect(Math.abs(bounds.left + bounds.width / 2 - mark.x)).toBeLessThan(1);
    await expect(bounds.left - left).toBeGreaterThanOrEqual(8);
    await expect(right - bounds.right).toBeGreaterThanOrEqual(8);
  }
}

/** Every value label is centred on its gridline, the highest one included. */
async function expectLabelsOnGridlines(canvasElement: HTMLElement): Promise<void> {
  const lines = [...canvasElement.querySelectorAll(".recharts-cartesian-grid-horizontal line")].map(centreY);
  const labels = [
    ...(canvasElement
      .querySelector(".recharts-yAxis-tick-labels")
      ?.querySelectorAll(".recharts-cartesian-axis-tick-value") ?? []),
  ].map(centreY);
  await expect(labels.length).toBeGreaterThan(2);
  for (const label of labels) {
    await expect(Math.min(...lines.map((line) => Math.abs(line - label)))).toBeLessThanOrEqual(1.5);
  }
}

export const Default: Story = {
  play: async ({ canvasElement, userEvent }) => {
    const c = within(canvasElement);
    await waitFor(() => expect(c.getByRole("application")).toBeVisible());
    await expect(c.getByText("Revenue")).toBeVisible();
    const revenueMark = c.getByText("Revenue").previousElementSibling;
    const signupsMark = c.getByText("Signups").previousElementSibling;
    await expect(revenueMark?.querySelector("span")).toBeVisible();
    await expect(signupsMark?.querySelector("svg circle")).toBeVisible();
    await expect(signupsMark?.querySelector("svg line")).toBeVisible();
    const seriesPaint = [
      ...Array.from(
        canvasElement.querySelectorAll(".recharts-bar-rectangle path"),
        (mark) => getComputedStyle(mark).fill,
      ),
      ...Array.from(
        canvasElement.querySelectorAll(".recharts-area-curve, .recharts-line-curve"),
        (mark) => getComputedStyle(mark).stroke,
      ),
    ];
    await expect(seriesPaint.length).toBeGreaterThanOrEqual(3);
    for (const paint of seriesPaint) await expect(paint).toMatch(/^(rgb|color|oklch)\(/);
    await expect(new Set(seriesPaint).size).toBe(2);
    await expectLabelsOnGridlines(canvasElement);
    const chart = c.getByRole("application");
    chart.focus();
    await expectKeyboardOutline(chart);
    await userEvent.keyboard("{ArrowRight}");
    await waitFor(() => expect(c.getByRole("status")).toBeVisible());
    const tooltip = within(c.getByRole("status"));
    await expect(tooltip.getByText("Feb")).toBeVisible();
    await expect(tooltip.getByText("$200")).toBeVisible();
    await expect(tooltip.getByText("50")).toBeVisible();
    await expect(tooltip.queryByText("Total")).not.toBeInTheDocument();
    // On a phone, the active month can put the tooltip right against a different month's marker.
    const region = c.getByRole("region", { name: "Revenue and signups" });
    const previousWidth = region.style.maxWidth;
    try {
      region.style.maxWidth = "272px";
      await waitFor(() => expect(box(chart).width).toBeLessThanOrEqual(273));
      for (const [i, month] of ["Jan", "Feb", "Mar", "Apr"].entries()) {
        await userEvent.keyboard(i === 0 ? "{ArrowLeft}" : "{ArrowRight}");
        await waitFor(() => {
          const status = c.getByRole("status");
          expect(status).toHaveTextContent(month);
          const popup = box(status);
          const legend = within(region).getByText("Signups", { selector: "[data-slot=chart-legend] span" });
          expect(box(chart).bottom - box(legend).bottom).toBeGreaterThanOrEqual(8);
          const plot = box(chart.querySelector(".recharts-cartesian-grid")!);
          expect(plot.bottom - popup.bottom).toBeGreaterThanOrEqual(2);
          const guide = [...chart.querySelectorAll(".recharts-tooltip-cursor, .recharts-reference-line-line")].at(-1)!;
          const surface = surfaceBehind(guide);
          expect(contrast(paint(getComputedStyle(guide).stroke, surface), surface)).toBeGreaterThanOrEqual(3);
          const dots = chart.querySelectorAll(".recharts-area-dot, .recharts-line-dot");
          expect(dots).toHaveLength(4);
          const selected = box(dots[i]!);
          const position = box(guide);
          expect(Math.abs(position.left + position.width / 2 - selected.left - selected.width / 2)).toBeLessThan(1);
          for (const dot of dots) {
            const bounds = paintedMarker(dot, 2);
            const gap = Math.max(
              popup.left - bounds.right,
              bounds.left - popup.right,
              popup.top - bounds.bottom,
              bounds.top - popup.bottom,
            );
            expect(gap).toBeGreaterThanOrEqual(2);
          }
        });
      }
    } finally {
      region.style.maxWidth = previousWidth;
    }
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(c.queryByRole("status")).not.toBeInTheDocument());
    await expectKeyboardOutline(chart);
    await userEvent.tab();
    await expect(chart).not.toHaveFocus();
    await userEvent.tab({ shift: true });
    await expect(chart).toHaveFocus();
    await expectKeyboardOutline(chart);
  },
};

/** The touch legend and tooltip are taller. Leave all four signups markers visible. */
export const TouchComparison: Story = {
  ...Default,
  args: { density: "touch" },
  render: (args) => (
    <div className="w-full max-w-[272px]">
      <AnalyticsChart {...args} />
    </div>
  ),
};

export const MissingMeasurements: Story = {
  args: {
    label: "Sleep duration",
    index: "date",
    data: [
      { date: "2026-10-01", duration: 7.5 },
      { date: "2026-10-02", duration: null },
      { date: "2026-10-03", duration: 8 },
    ],
    series: [{ key: "duration", label: "Sleep duration" }],
    showDots: true,
    valueFormatter: (value) => `${value} hours`,
  },
  play: async ({ canvasElement, userEvent }) => {
    const c = within(canvasElement);
    await waitFor(() => expect(canvasElement.querySelectorAll(".recharts-line-dot")).toHaveLength(2));
    await expect(c.getByText("2026-10-01", { selector: "tspan" })).toBeVisible();
    await expect(c.getByText("2026-10-03", { selector: "tspan" })).toBeVisible();
    const chart = c.getByRole("application");
    chart.focus();
    await userEvent.keyboard("{ArrowLeft}");
    await waitFor(() => expect(c.getByRole("status")).toHaveTextContent("7.5 hours"));
    await userEvent.keyboard("{ArrowRight}");
    await waitFor(() => expect(c.queryByRole("status")).not.toBeInTheDocument());
    await userEvent.keyboard("{ArrowRight}");
    await waitFor(() => expect(c.getByRole("status")).toHaveTextContent("8 hours"));
    await expectTooltipInside(chart, c.getByRole("status"));
    await expectIndexLabelsInside(chart);
    // Leave the marker exposed while keeping its value next to the isolated pair of readings.
    await waitFor(() => {
      const dot = box(chart.querySelector(".recharts-active-dot circle")!);
      const popup = box(c.getByRole("status"));
      expect(popup.top - dot.bottom).toBeGreaterThanOrEqual(2);
      expect(popup.top - dot.bottom).toBeLessThan(32);
    });
    const lastTick = [...chart.querySelectorAll(".recharts-xAxis .recharts-cartesian-axis-tick-line")].at(-1);
    const lastReading = [...chart.querySelectorAll(".recharts-line-dot")].at(-1);
    if (!lastReading || !lastTick) throw new Error("Missing the tick for the final reading");
    const dot = box(lastReading);
    await expect(box(lastTick).x).toBeCloseTo(dot.x + dot.width / 2, 0);
    await expect(box(lastTick).height).toBeGreaterThanOrEqual(4);

    const region = c.getByRole("region", { name: "Sleep duration" });
    const previousWidth = region.style.maxWidth;
    try {
      // At 320px with the page gutters, all three dates still fit. Keep the missing day explicit.
      region.style.maxWidth = "272px";
      await waitFor(() => expect(box(chart).width).toBeLessThanOrEqual(273));
      // Label thinning runs after the chart's resize.
      await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
      await waitFor(() => {
        const dates = [...chart.querySelectorAll(".recharts-xAxis-tick-labels tspan")];
        expect(dates.map((date) => date.textContent)).toEqual(["2026-10-01", "2026-10-02", "2026-10-03"]);
        const [first, middle, last] = dates.map(box);
        expect(last!.right).toBeLessThan(box(chart).right);
        expect(middle!.left - first!.right).toBeGreaterThanOrEqual(4);
        expect(last!.left - middle!.right).toBeGreaterThanOrEqual(4);
      });
      region.style.maxWidth = "240px";
      await waitFor(() => expect(chart.getBoundingClientRect().width).toBeLessThanOrEqual(241));
      await expectTooltipInside(chart, c.getByRole("status"));
      await expect(c.getByRole("status")).toHaveTextContent("8 hours");
      await expectSelectionClear(chart, c.getByRole("status"));
    } finally {
      region.style.maxWidth = previousWidth;
    }
    await waitFor(() =>
      expect(chart.getBoundingClientRect().width).toBeCloseTo(region.getBoundingClientRect().width, 0),
    );
  },
};

export const MissingMeasurementsOnTouch: Story = {
  ...MissingMeasurements,
  args: { ...MissingMeasurements.args, density: "touch" },
  render: (args) => (
    <div className="w-full max-w-[272px]">
      <AnalyticsChart {...args} />
    </div>
  ),
};

async function expectTooltipInside(chart: HTMLElement, tooltip: HTMLElement): Promise<void> {
  await waitFor(() => {
    const area = chart.getBoundingClientRect();
    const bounds = tooltip.getBoundingClientRect();
    expect(bounds.width).toBeGreaterThan(0);
    expect(bounds.left).toBeGreaterThanOrEqual(area.left + 2);
    expect(bounds.right).toBeLessThanOrEqual(area.right - 2);
    expect(tooltip.scrollWidth).toBeLessThanOrEqual(tooltip.clientWidth);
  });
}

/** The guide follows the selected point even when the plot resizes with keyboard focus. */
async function expectSelectionClear(chart: HTMLElement, tooltip: HTMLElement): Promise<void> {
  await waitFor(() => {
    const dot = chart.querySelector(".recharts-active-dot circle")!.getBoundingClientRect();
    const guide = chart
      .querySelector(".recharts-tooltip-cursor, .recharts-reference-line-line")!
      .getBoundingClientRect();
    expect(Math.abs(guide.left + guide.width / 2 - (dot.left + dot.width / 2))).toBeLessThan(1);
    const line = chart.querySelector(".recharts-cartesian-grid-horizontal line")!;
    const background = surfaceBehind(line);
    expect(contrast(paint(getComputedStyle(line).stroke, background), background)).toBeGreaterThanOrEqual(3);
    const left = chart.getBoundingClientRect().left;
    const ticks = chart.querySelectorAll(".recharts-yAxis-tick-labels tspan");
    expect(ticks.length).toBeGreaterThan(0);
    for (const label of ticks) expect(label.getBoundingClientRect().left - left).toBeGreaterThanOrEqual(6);
    const bounds = tooltip.getBoundingClientRect();
    expect(Math.max(dot.top - bounds.bottom, bounds.top - dot.bottom)).toBeGreaterThanOrEqual(2);
    const tick = chart.querySelector(".recharts-xAxis-tick-labels tspan")!.getBoundingClientRect();
    expect(bounds.bottom).toBeLessThan(tick.top);
  });
}

export const SingleMeasurement: Story = {
  args: {
    label: "Temperature deviation",
    index: "date",
    data: [{ date: "2026-10-01", temperature: -0.3 }],
    series: [{ key: "temperature", label: "Temperature deviation" }],
    showDots: true,
    valueFormatter: (value) => `${value} °C`,
  },
  play: async ({ canvasElement, userEvent }) => {
    const c = within(canvasElement);
    await waitFor(() => expect(canvasElement.querySelectorAll(".recharts-line-dot")).toHaveLength(1));
    c.getByRole("application").focus();
    await userEvent.keyboard("{ArrowRight}");
    await waitFor(() => expect(c.getByRole("status")).toHaveTextContent("-0.3 °C"));
    const status = c.getByRole("status");
    await expectTooltipInside(c.getByRole("application"), status);
    await expectSelectionClear(c.getByRole("application"), status);
    // The label can move above the reading. Keep the first word and the reading intact.
    const tooltip = within(status);
    const name = tooltip.getByText("Temperature deviation");
    const value = tooltip.getByText("-0.3 °C");
    const range = document.createRange();
    range.setStart(name.firstChild!, 0);
    range.setEnd(name.firstChild!, "Temperature".length);
    expect(range.getClientRects()).toHaveLength(1);
    const first = range.getBoundingClientRect();
    const mark = status.querySelector("[data-slot=chart-series-mark] > span")!.getBoundingClientRect();
    expect(Math.abs(mark.top + mark.height / 2 - (first.top + first.height / 2))).toBeLessThan(2);
    range.selectNodeContents(value);
    expect(range.getClientRects()).toHaveLength(1);
  },
};

export const NarrowMeasurement: Story = {
  ...SingleMeasurement,
  decorators: [
    (Story) => (
      <div className="w-full max-w-[240px]">
        <Story />
      </div>
    ),
  ],
};

/** 35 nights from 2026-09-24, 420 min for four weeks then 450 min, with the last night unmeasured. */
const nights = Array.from({ length: 35 }, (_, day) => ({
  date: new Date(Date.UTC(2026, 8, 24 + day)).toISOString().slice(0, 10),
  minutes: day === 34 ? null : day < 28 ? 420 : 450,
}));

function box(element: Element): DOMRect {
  return element.getBoundingClientRect();
}

// Firefox includes SVG strokes in the client rectangle. Derive the painted edge from the
// centre and radius so the stroke and optional contrast casing count exactly once.
function paintedMarker(mark: Element, casing = 0): DOMRect {
  const { left, width, top, height } = box(mark);
  const radius = Number(mark.getAttribute("r")) + Number.parseFloat(getComputedStyle(mark).strokeWidth) / 2 + casing;
  return new DOMRect(left + width / 2 - radius, top + height / 2 - radius, radius * 2, radius * 2);
}

/**
 * Measures a dated single-series chart: both endpoint labels visible and dates clear of each other and of
 * the value labels, markers apart, no legend repeating the series, a value axis fitted to the data, and axis text in
 * the muted foreground colour.
 */
async function expectReadableDatedChart(canvasElement: HTMLElement): Promise<void> {
  await waitFor(() => expect(canvasElement.querySelectorAll(".recharts-line-dot")).toHaveLength(34));
  const chart = canvasElement.querySelector("[data-slot=chart]");
  if (!chart) throw new Error("No chart");
  const trace = chart.querySelector(".recharts-line-curve");
  if (!trace) throw new Error("No sleep trace");
  await expect(Number.parseFloat(getComputedStyle(trace).strokeWidth)).toBeGreaterThanOrEqual(2);
  // A single series is named by the chart's title, so it has no legend.
  await expect(chart.querySelector(".recharts-legend-wrapper")).toBeNull();
  const xLabels = [...chart.querySelectorAll(".recharts-xAxis-tick-labels .recharts-cartesian-axis-tick-value")];
  const yLabels = [...chart.querySelectorAll(".recharts-yAxis-tick-labels .recharts-cartesian-axis-tick-value")];
  const dates = xLabels.map((label) => label.textContent ?? "");
  // Both dates defining the range remain legible when intermediary dates are thinned.
  await expect(dates[0]).toBe("2026-09-24");
  await expect(dates.at(-1)).toBe("2026-10-28");
  await expect(dates.length).toBeGreaterThanOrEqual(3);
  // No two date labels touch.
  for (let i = 1; i < xLabels.length; i += 1) {
    const [previous, current] = [xLabels[i - 1], xLabels[i]];
    if (!previous || !current) continue;
    await expect(box(current).left - box(previous).right).toBeGreaterThanOrEqual(4);
  }
  // Adjacent intervals can differ by one day when the sample count isn't divisible by the tick count.
  const distances = xLabels.slice(1).map((label, i) => box(label).left - box(xLabels[i]!).left);
  const day = (box(xLabels.at(-1)!).left - box(xLabels[0]!).left) / (nights.length - 1);
  await expect(Math.max(...distances) - Math.min(...distances)).toBeLessThanOrEqual(day + 1);
  const firstDate = xLabels[0];
  if (!firstDate) throw new Error("No date labels");
  // The lowest value label sits clear above the date labels, so the first date, centred on the first point, never
  // touches it.
  const lowestValueBottom = Math.max(...yLabels.map((label) => box(label).bottom));
  await expect(box(firstDate).top - lowestValueBottom).toBeGreaterThanOrEqual(2);
  // Neighbours keep a two-pixel gap between painted edges.
  const marks = [...chart.querySelectorAll(".recharts-line-dot")];
  const edges = marks.map((mark) => paintedMarker(mark));
  for (let i = 1; i < edges.length; i += 1) {
    const [previous, current] = [edges[i - 1], edges[i]];
    if (!previous || !current) continue;
    await expect(current.left - previous.right).toBeGreaterThanOrEqual(2);
  }
  const dots = marks.map((mark) => box(mark));
  // The value axis fits the data, so the 30 minute step spans a fifth of the plot or more, and zero is not on it.
  await expect(yLabels.map((label) => label.textContent)).not.toContain("0 min");
  const plot = chart.querySelector(".recharts-cartesian-grid");
  const [before, after] = [dots[0], dots[30]];
  if (!plot || !before || !after) throw new Error("No plot or markers");
  await expect(before.top - after.top).toBeGreaterThanOrEqual(box(plot).height / 5);
  // Axis text uses the muted foreground colour, not the library default grey.
  const probe = document.createElement("span");
  probe.className = "text-muted-foreground";
  chart.append(probe);
  const muted = getComputedStyle(probe).color;
  probe.remove();
  for (const label of [...xLabels, ...yLabels]) await expect(getComputedStyle(label).fill).toBe(muted);
}

export const DatedSeries: Story = {
  args: {
    label: "Sleep duration",
    index: "date",
    data: nights,
    series: [{ key: "minutes", label: "Sleep duration" }],
    showDots: true,
    baseline: "data",
    valueFormatter: (value) => `${Math.round(value)} min`,
  },
  render: (args) => (
    <div className="w-full max-w-[448px]">
      <AnalyticsChart {...args} />
    </div>
  ),
  play: async ({ canvasElement }) => {
    await expectReadableDatedChart(canvasElement);
    await expectLabelsOnGridlines(canvasElement);
    await expectIndexLabelsInside(within(canvasElement).getByRole("application"));
  },
};

/** The same chart inside a phone card and its page gutters. */
export const DatedSeriesOnPhone: Story = {
  ...DatedSeries,
  render: (args) => (
    <div className="w-full max-w-[310px]">
      <AnalyticsChart {...args} />
    </div>
  ),
  play: async (context) => {
    await DatedSeries.play?.(context);
    const c = within(context.canvasElement);
    const chart = c.getByRole("application");
    chart.focus();
    await context.userEvent.keyboard("{ArrowLeft}");
    const tooltip = await c.findByRole("status");
    await expect(tooltip).toHaveTextContent("420 min");
    const region = c.getByRole("region", { name: "Sleep duration" });
    const previousWidth = region.style.maxWidth;
    try {
      region.style.maxWidth = "272px";
      await waitFor(() => expect(box(chart).width).toBeLessThanOrEqual(273));
      // The scale updates before the markers and tooltip consume the new coordinates.
      await waitFor(() => {
        const dots = chart.querySelectorAll(".recharts-line-dot");
        expect(box(dots[1]!).left - box(dots[0]!).left).toBeLessThan(5);
      });
      await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
      await waitFor(() => {
        const popup = box(tooltip);
        const dots = [...chart.querySelectorAll(".recharts-line-dot")].map(box);
        const active = chart.querySelector(".recharts-active-dot circle")!;
        const neighbour = chart.querySelectorAll(".recharts-line-dot").item(1);
        const marker = paintedMarker(active);
        expect(marker.width).toBeGreaterThanOrEqual(5);
        expect(paintedMarker(neighbour).left - marker.right).toBeGreaterThanOrEqual(0.5);
        const guide = box(chart.querySelector(".recharts-reference-line-line")!);
        expect(popup.left - guide.right).toBeGreaterThanOrEqual(4);
        const outline = getComputedStyle(active);
        const surface = surfaceBehind(active);
        expect(contrast(paint(outline.stroke, surface), surface)).toBeGreaterThanOrEqual(3);
        expect(Number.parseFloat(outline.strokeWidth)).toBeGreaterThanOrEqual(1);
        expect(popup.top).toBeGreaterThan(Math.max(...dots.map((dot) => dot.bottom)));
        expect(popup.bottom).toBeLessThan(box(chart.querySelector(".recharts-xAxis-tick-labels")!).top);
      });
    } finally {
      region.style.maxWidth = previousWidth;
    }
  },
};
