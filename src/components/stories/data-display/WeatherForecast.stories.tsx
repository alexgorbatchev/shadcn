import type { Meta, StoryObj } from "storybook-react-rsbuild";
import { expect, waitFor, within } from "storybook/test";
import { WeatherForecast } from "../../WeatherForecast";

const meta: Meta<typeof WeatherForecast> = {
  title: "@alexgorbatchev/shadcn/components/data-display/WeatherForecast",
  component: WeatherForecast,
  tags: ["autodocs", "test"],
  parameters: {
    docs: {
      description: {
        component:
          'WeatherForecast renders several WeatherSummary days as a list named by `label`. Each day takes an `id` plus the WeatherSummary day fields; `unit` and `locale` apply to every day. `variant="strip"` (default) shows compact days side by side and wraps them to the available width; `variant="row"` keeps them on one line that scrolls sideways when it does not fit, for hours; `variant="list"` shows one detailed day per row.',
      },
    },
  },
  args: {
    label: "Three-day forecast",
    locale: "en-US",
    days: [
      { id: "fri", label: "Fri", condition: "clear", high: 21, low: 11, precipitationProbability: 0 },
      { id: "sat", label: "Sat", condition: "drizzle", high: 17, low: 10, precipitationProbability: 45 },
      { id: "sun", label: "Sun", condition: "snow", high: 2, low: -4, precipitationProbability: 80 },
    ],
  },
  argTypes: { variant: { control: "inline-radio", options: ["strip", "row", "list"] } },
};
export default meta;
type Story = StoryObj<typeof WeatherForecast>;

export const Strip: Story = {
  decorators: [
    (Story) => (
      <div className="w-96">
        <Story />
      </div>
    ),
  ],
  play: async ({ canvasElement }) => {
    const list = within(canvasElement).getByRole("list", { name: "Three-day forecast" });
    const days = within(list).getAllByRole("listitem");
    await expect(days).toHaveLength(3);
    await expect(days[2]).toHaveTextContent("SunSnowHigh 2°CLow -4°C80% chance of precipitation");
    await expect(days[0]!.getBoundingClientRect().top).toBeCloseTo(days[2]!.getBoundingClientRect().top, 0);
  },
};

export const List: Story = {
  args: { variant: "list", unit: "fahrenheit" },
  play: async ({ canvasElement }) => {
    const days = within(canvasElement).getAllByRole("listitem");
    await expect(days[1]!.getBoundingClientRect().top).toBeGreaterThan(days[0]!.getBoundingClientRect().bottom - 1);
    await expect(within(days[1]!).getByText("Drizzle")).toBeVisible();
    await expect(days[1]).toHaveTextContent("17°F");
    for (const value of ["High", "Low"]) {
      const positions = days.map((row) => within(row).getByText(value).parentElement!.getBoundingClientRect().left);
      await expect(Math.max(...positions) - Math.min(...positions)).toBeLessThan(1);
    }
    const day = days[1]!;
    const icon = day.querySelector('[data-slot="weather-summary-icon"]')!.getBoundingClientRect();
    const label = within(day).getByText("Sat").getBoundingClientRect();
    await expect(icon.top + icon.height / 2).toBeCloseTo(label.top + label.height / 2);
  },
};

export const NarrowStripWraps: Story = {
  decorators: [
    (Story) => (
      <div className="w-52">
        <Story />
      </div>
    ),
  ],
  play: async ({ canvasElement }) => {
    const list = within(canvasElement).getByRole("list");
    const days = within(list).getAllByRole("listitem");
    await expect(days[2]!.getBoundingClientRect().top).toBeGreaterThan(days[0]!.getBoundingClientRect().top);
    for (const day of days) {
      await expect(day.getBoundingClientRect().right).toBeLessThanOrEqual(list.getBoundingClientRect().right + 1);
    }
  },
};

const HOURS = Array.from({ length: 12 }, (_, index) => ({
  id: String(index),
  label: `${index + 1} PM`,
  condition: index < 6 ? ("cloudy" as const) : ("rain" as const),
  high: 14 - index / 2,
  precipitationProbability: index * 8,
}));

export const HourlyRow: Story = {
  args: { variant: "row", label: "Hourly forecast", days: HOURS },
  decorators: [
    (Story) => (
      <div className="w-80">
        <Story />
      </div>
    ),
  ],
  play: async ({ canvasElement }) => {
    const list = within(canvasElement).getByRole("list", { name: "Hourly forecast" });
    const hours = within(list).getAllByRole("listitem");
    await expect(hours[0]).toHaveTextContent("1 PMCloudy14°C0% chance of precipitation");
    const tops = hours.map((hour) => Math.round(hour.getBoundingClientRect().top));
    await expect(new Set(tops).size).toBe(1);
    const viewport = canvasElement.querySelector<HTMLElement>("[data-slot=scroll-area-viewport]")!;
    await expect(viewport.scrollWidth).toBeGreaterThan(viewport.clientWidth);
    await waitFor(() => expect(viewport).toHaveAttribute("tabindex", "0"));
    viewport.scrollLeft = viewport.scrollWidth;
    await waitFor(() =>
      expect(hours.at(-1)!.getBoundingClientRect().right).toBeLessThanOrEqual(
        viewport.getBoundingClientRect().right + 1,
      ),
    );
  },
};

export const ShortRowFills: Story = {
  args: { variant: "row", label: "Hourly forecast", days: HOURS.slice(0, 3) },
  decorators: HourlyRow.decorators,
  play: async ({ canvasElement }) => {
    const list = within(canvasElement).getByRole("list");
    const hours = within(list).getAllByRole("listitem");
    await expect(list.scrollWidth).toBeLessThanOrEqual(list.clientWidth);
    await expect(hours.at(-1)!.getBoundingClientRect().right).toBeCloseTo(list.getBoundingClientRect().right, 0);
  },
};
