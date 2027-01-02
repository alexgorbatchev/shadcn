import { DownloadIcon } from "lucide-react";
import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, waitFor, within } from "storybook/test";
import { DashboardLayout } from "../../DashboardLayout";
import { Card, CardHeader, CardTitle, CardContent } from "../../Card";
import { Button } from "../../Button";
import { AnalyticsChart } from "../../chart";
import { BarList } from "../../BarList";
const exportReport = fn();
const FEBRUARY_REVENUE = 24_580;
const formatRevenue = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
}).format;
const meta: Meta<typeof DashboardLayout> = {
  title: "@alexgorbatchev/shadcn/components/layout/DashboardLayout",
  component: DashboardLayout,
  tags: ["autodocs", "test"],
  argTypes: {
    actions: { control: false },
    children: { control: false },
    footer: { control: false },
    header: { control: false },
    sidebar: { control: false },
  },
  parameters: { layout: "padded" },
  args: {
    title: "Overview",
    description: "Your workspace at a glance.",
    actions: (
      <Button onClick={exportReport}>
        <DownloadIcon data-icon="inline-start" />
        Export report
      </Button>
    ),
    stats: [
      {
        id: "revenue",
        label: "Revenue",
        value: formatRevenue(FEBRUARY_REVENUE),
        change: "+12%",
        changeIntent: "positive",
      },
      { id: "customers", label: "Customers", value: "1,240", change: "+8%", changeIntent: "positive" },
      { id: "churn", label: "Churn", value: "2.1%", change: "-0.4%", changeIntent: "positive" },
      { id: "uptime", label: "Uptime", value: "99.99%" },
    ],
    children: (
      <div className="grid min-w-0 gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Revenue</CardTitle>
          </CardHeader>
          <CardContent>
            <AnalyticsChart
              label="Monthly revenue"
              data={[
                { month: "Jan", value: 22_000 },
                { month: "Feb", value: FEBRUARY_REVENUE },
              ]}
              index="month"
              series={[{ key: "value", label: "Revenue", type: "area" }]}
              valueFormatter={formatRevenue}
            />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Top channels</CardTitle>
          </CardHeader>
          <CardContent>
            <BarList
              label="Channels"
              items={[
                { id: "direct", label: "Direct", value: 300 },
                { id: "search", label: "Search", value: 180 },
              ]}
            />
          </CardContent>
        </Card>
      </div>
    ),
    footer: <p className="text-sm text-muted-foreground">Updated just now</p>,
  },
};
export default meta;
type Story = StoryObj<typeof DashboardLayout>;
export const Default: Story = {
  play: async ({ canvasElement, userEvent }) => {
    const c = within(canvasElement);
    await expect(c.getByRole("heading", { name: "Overview" })).toBeVisible();
    await expect(c.getByLabelText("Customers")).toHaveTextContent("1,240");
    // Every value stays inside its card's padding however narrow the layout is.
    for (const text of ["$24,580", "99.99%"]) {
      const value = c.getByText(text);
      const range = document.createRange();
      range.selectNodeContents(value);
      const content = value.closest("[data-slot=card-content]")!;
      const inset = Number.parseFloat(getComputedStyle(content).paddingRight);
      await expect(range.getBoundingClientRect().right).toBeLessThanOrEqual(
        content.getBoundingClientRect().right - inset + 1,
      );
    }
    await userEvent.click(c.getByRole("button", { name: "Export report" }));
    await expect(exportReport).toHaveBeenCalled();
    const chart = c.getByRole("application", { name: "Monthly revenue" });
    chart.focus();
    await userEvent.keyboard("{ArrowLeft}");
    const tooltip = await c.findByRole("status");
    await expect(within(tooltip).getByText("Jan")).toBeVisible();
    await expect(within(tooltip).getByText("$22,000")).toBeVisible();
    await userEvent.keyboard("{ArrowRight}");
    await waitFor(() => expect(within(tooltip).getByText("Feb")).toBeVisible());
    await expect(within(tooltip).getByText("$24,580")).toBeVisible();
    // When a narrow tooltip reflows, its first wider frame must fit before ResizeObserver fires.
    const width = tooltip.style.width;
    const initial = tooltip.getBoundingClientRect();
    try {
      tooltip.style.width = `${initial.width - 48}px`;
      await waitFor(() => expect(tooltip.getBoundingClientRect().left).toBeGreaterThan(initial.left + 24));
    } finally {
      tooltip.style.width = width;
    }
    const restored = tooltip.getBoundingClientRect();
    await expect(restored.width).toBeCloseTo(initial.width, 0);
    await expect(restored.right).toBeLessThan(chart.getBoundingClientRect().right - 2);
    await expect(c.getByText("$0", { selector: "tspan" })).toBeVisible();
    const lastTick = c.getByText("Feb", { selector: "tspan" });
    await expect(chart.getBoundingClientRect().right - lastTick.getBoundingClientRect().right).toBeGreaterThanOrEqual(
      4,
    );
  },
};
export const EmptyStats: Story = {
  args: { stats: [], description: undefined, actions: undefined, footer: undefined },
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByRole("heading", { name: "Overview" })).toBeVisible();
  },
};

export const Split: Story = {
  args: {
    variant: "split",
    title: "Import records",
    actions: undefined,
    description: "Choose a file to import.",
    stats: [],
    children: (
      <section aria-label="Import options" className="border-y border-border py-panel">
        <h2>Import options</h2>
        <p>Review the file before saving its records.</p>
      </section>
    ),
    sidebar: (
      <aside aria-label="Import activity" className="border-y border-border py-panel">
        <h2>Import activity</h2>
        <p>No imports yet.</p>
      </aside>
    ),
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const content = canvas.getByRole("region", { name: "Import options" });
    const activity = canvas.getByRole("complementary", { name: "Import activity" });
    const contentBox = content.getBoundingClientRect();
    const activityBox = activity.getBoundingClientRect();
    const sidebar = activity.closest<HTMLElement>("[data-slot=dashboard-sidebar]")!;
    const wide = window.matchMedia("(min-width: 1024px)").matches;

    await expect(canvas.getByRole("heading", { name: "Import records" })).toBeVisible();
    await expect(activity).toBeVisible();
    await expect(getComputedStyle(sidebar).borderInlineStartWidth).toBe(wide ? "1px" : "0px");
    if (wide) {
      await expect(activityBox.top).toBeCloseTo(contentBox.top, 0);
      await expect(activityBox.left).toBeGreaterThan(contentBox.right);
    } else {
      await expect(activityBox.left).toBeCloseTo(contentBox.left, 0);
      await expect(activityBox.top).toBeGreaterThanOrEqual(contentBox.bottom);
    }
  },
};

export const SplitMobile: Story = {
  ...Split,
  globals: { viewport: { value: "phone", isRotated: false } },
};
