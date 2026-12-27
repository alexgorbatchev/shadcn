import type { Meta, StoryObj } from "storybook-react-rsbuild";
import { expect, fn, within, waitFor } from "storybook/test";
import { EventCalendar } from "../../event-calendar";
import "../../event-calendar/event-calendar.css";
const events = [
  { id: "design", title: "Design review", start: new Date(2026, 9, 22, 10), end: new Date(2026, 9, 22, 11) },
  { id: "launch", title: "Launch", start: new Date(2026, 9, 23), end: new Date(2026, 9, 24), allDay: true },
];
const meta: Meta<typeof EventCalendar> = {
  title: "@alexgorbatchev/shadcn/components/planning/EventCalendar",
  component: EventCalendar,
  tags: ["autodocs", "test"],
  args: {
    label: "Team calendar",
    events,
    defaultDate: new Date(2026, 9, 22),
    defaultView: "month",
    views: ["month", "week", "day", "agenda"],
    onSelectEvent: fn(),
    onView: fn(),
    onNavigate: fn(),
  },
};
export default meta;
type Story = StoryObj<typeof EventCalendar>;
export const Default: Story = {
  play: async ({ canvasElement, userEvent, args }) => {
    const c = within(canvasElement);
    await userEvent.click(c.getByRole("button", { name: "Design review" }));
    await expect(args.onSelectEvent).toHaveBeenCalledWith(events[0], expect.anything());
    await userEvent.click(c.getByRole("button", { name: "Week" }));
    await expect(args.onView).toHaveBeenLastCalledWith("week");
    await expect(c.getByRole("button", { name: "Week" })).toHaveAttribute("aria-pressed", "true");
    await userEvent.click(c.getByRole("button", { name: "Day" }));
    await expect(c.getByRole("button", { name: /Design review/ })).toBeVisible();
    await userEvent.click(c.getByRole("button", { name: "Agenda" }));
    await waitFor(() => expect(c.getByText("Design review")).toBeVisible());
    await userEvent.click(c.getByRole("button", { name: "Month" }));
    await userEvent.click(c.getByRole("button", { name: "Next" }));
    await expect(args.onNavigate).toHaveBeenLastCalledWith(expect.any(Date), "month", "NEXT");
    await userEvent.click(c.getByRole("button", { name: "Back" }));
    await expect(c.getByRole("heading")).toHaveTextContent("October 2026");
    await userEvent.click(c.getByRole("button", { name: "Today" }));
    await expect(args.onNavigate).toHaveBeenLastCalledWith(expect.any(Date), "month", "TODAY");
  },
};
export const KeyboardSelection: Story = {
  play: async ({ canvasElement, userEvent, args }) => {
    const button = within(canvasElement).getByRole("button", { name: "Design review" });
    button.focus();
    await userEvent.keyboard("{Enter}");
    await expect(args.onSelectEvent).toHaveBeenCalledWith(events[0], expect.anything());
    // Selecting an event adds a marker and keeps the fill it shares with the others.
    const selected = getComputedStyle(within(canvasElement).getByRole("button", { name: "Design review" }));
    const other = getComputedStyle(within(canvasElement).getByRole("button", { name: "Launch" }));
    await waitFor(() => expect(selected.boxShadow).not.toBe(other.boxShadow));
    await expect(selected.backgroundColor).toBe(other.backgroundColor);
  },
};
export const CustomMessages: Story = {
  args: {
    messages: {
      previous: "Précédent",
      next: "Suivant",
      today: "Aujourd’hui",
      month: "Mois",
      week: "Semaine",
      day: "Jour",
      agenda: "Agenda",
    },
  },
  play: async ({ canvasElement, userEvent, args }) => {
    const c = within(canvasElement);
    await userEvent.click(c.getByRole("button", { name: "Suivant" }));
    await expect(args.onNavigate).toHaveBeenLastCalledWith(expect.any(Date), "month", "NEXT");
    await userEvent.click(c.getByRole("button", { name: "Précédent" }));
    await expect(c.getByRole("heading")).toHaveTextContent("October 2026");
    await userEvent.click(c.getByRole("button", { name: "Semaine" }));
    await expect(args.onView).toHaveBeenLastCalledWith("week");
  },
};
/** The focus ring of a date in the first week is inside the calendar's frame, which clips what crosses it. */
export const FocusInFirstWeek: Story = {
  play: async ({ canvasElement, userEvent }) => {
    const calendar = within(canvasElement).getByRole("region", { name: "Team calendar" });
    const date = calendar.querySelector<HTMLElement>(".rbc-date-cell .rbc-button-link")!;
    date.focus();
    await userEvent.keyboard("{Shift}");
    const row = date.closest(".rbc-month-row")!.getBoundingClientRect();
    const { left, top } = date.getBoundingClientRect();
    const style = getComputedStyle(date);
    // An outline that starts inside the element has no part outside the row.
    const reach = Math.max(0, parseFloat(style.outlineOffset) + parseFloat(style.outlineWidth));
    await expect(top - reach).toBeGreaterThanOrEqual(row.top);
    await expect(left - reach).toBeGreaterThanOrEqual(row.left);
  },
};
/** On a phone the views share one row, however long their translated names are. */
export const CustomMessagesPhone: Story = {
  args: CustomMessages.args,
  globals: { density: "touch" },
  decorators: [
    (Story) => (
      <div className="w-85">
        <Story />
      </div>
    ),
  ],
  play: async ({ canvasElement }) => {
    const views = within(within(canvasElement).getByRole("group", { name: "Calendar views" })).getAllByRole("button");
    await expect(new Set(views.map((view) => view.getBoundingClientRect().top)).size).toBe(1);
    for (const view of views) await expect(view.scrollWidth).toBeLessThanOrEqual(view.clientWidth);
  },
};
