import type { Meta, StoryObj } from "storybook-react-rsbuild";
import { useState, type ComponentProps, type ReactElement } from "react";
import { expect, fn, userEvent, waitFor, within } from "storybook/test";
import { MapPinIcon, Trash2Icon } from "lucide-react";
import { Badge } from "../../../../Badge.js";
import { Button } from "../../../../Button.js";
import { Reorder } from "../../../../Reorder.js";
import { ReorderList } from "../../../../ReorderList.js";
import { Timeline, type ITimelineReveal } from "../../../../assistant-ui/elements/Timeline.js";

const removeStop = fn();
const moveStop = fn();
const selectStop = fn();

const meta: Meta<typeof Timeline> = {
  component: Timeline,
  render: (args) => <Timeline {...args} />,
  title: "@alexgorbatchev/shadcn/components/assistant-ui/elements/data-visualization/Timeline",
  tags: ["autodocs", "test"],
  parameters: {
    docs: {
      description: {
        component:
          "Timeline renders events as an ordered list. Each event has an `id`, a `title`, and optional `time`, `detail`, `meta` (such as badges), `actions` (such as a menu button), and `connector`, an annotation for the segment to the next visible event, such as travel time. `when` marks past, now (announced as the current step), or future progress; omit it for neutral entries. `visibleCount` reveals only the leading events and defaults to all of them. `fullWidth` spans the container instead of the compact card width. On a phone the time sits above the title. The time column is omitted when no visible event has a time. With `onSelect`, an event that has a `selectionLabel` is a toggle covering the whole event, while its own controls keep their action. `selectedId` marks the pressed event, `onFocusedEventChange` reports the one under the pointer or keyboard focus, and `reveal` scrolls an event into view. Inside a `ReorderList`, events whose ids are in the `lists` of the `Reorder` around it get a handle and can be dragged into a new order; other events stay fixed.",
      },
    },
  },
};
export default meta;
type Story = StoryObj<typeof Timeline>;

export const Default: Story = {
  args: {
    events: [
      { id: "one", when: "past", time: "09:00", title: "Analysis started" },
      { id: "two", when: "now", time: "09:01", title: "Reviewing results", detail: "Three files changed" },
      { id: "three", when: "future", time: "09:05", title: "Publish report" },
    ],
    visibleCount: 2,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const list = canvas.getByRole("list");
    await expect(list.localName).toBe("ol");
    await expect(within(list).getAllByRole("listitem")).toHaveLength(2);
    await waitFor(() => expect(canvas.getByText("Analysis started")).toBeVisible());
    await waitFor(() => expect(canvas.getByText("Three files changed")).toBeVisible());
    await expect(canvas.getByText("Reviewing results").closest("li")).toHaveAttribute("aria-current", "step");
    await expect(canvas.queryByText("Publish report")).not.toBeInTheDocument();
  },
};

export const AllEventsByDefault: Story = {
  args: { ...Default.args, visibleCount: undefined },
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getAllByRole("listitem")).toHaveLength(3);
    await waitFor(() => expect(within(canvasElement).getByText("Publish report")).toBeVisible());
  },
};

export const Itinerary: Story = {
  tags: ["wide"],
  args: {
    fullWidth: true,
    "aria-label": "Itinerary",
    events: [
      {
        id: "coffee",
        time: "10:00",
        title: "Coffee at the corner café",
        detail: "45 min · about $12",
        meta: <Badge variant="secondary">Locked</Badge>,
        actions: (
          <Button variant="ghost" size="sm" onClick={() => removeStop("coffee")}>
            <Trash2Icon aria-hidden="true" data-icon="inline-start" />
            Remove
          </Button>
        ),
        connector: "12 min walk · 0.8 km",
      },
      {
        id: "museum",
        time: "11:00",
        title: "Modern art museum",
        detail: "2 h",
        connector: "Unused after the last event",
      },
    ],
  },
  decorators: [
    (Story) => (
      <div className="w-[600px]">
        <Story />
      </div>
    ),
  ],
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const list = canvas.getByRole("list", { name: "Itinerary" });
    await expect(list.getBoundingClientRect().width).toBeCloseTo(600, 0);
    const [first, last] = within(list).getAllByRole("listitem");
    await waitFor(() => expect(within(first!).getByText("Locked")).toBeVisible());
    await waitFor(() => expect(within(first!).getByText("12 min walk · 0.8 km")).toBeVisible());
    await expect(within(last!).queryByText("Unused after the last event")).not.toBeInTheDocument();
    const connector = within(first!).getByText("12 min walk · 0.8 km").getBoundingClientRect();
    await expect(connector.bottom).toBeLessThanOrEqual(
      within(last!).getByText("Modern art museum").getBoundingClientRect().top,
    );
    await userEvent.click(within(first!).getByRole("button", { name: "Remove" }));
    await expect(removeStop).toHaveBeenCalledWith("coffee");
    const remove = within(first!).getByRole("button", { name: "Remove" }).getBoundingClientRect();
    const title = within(first!).getByText("Coffee at the corner café").getBoundingClientRect();
    await expect(remove.left).toBeGreaterThan(title.right);
    await expect(list.getBoundingClientRect().right - remove.right).toBeLessThan(24);
  },
};

export const AlignedTimes: Story = {
  args: {
    events: [
      { id: "early", time: "9:00 AM", title: "Breakfast" },
      { id: "late", time: "10:30 PM", title: "Late show" },
    ],
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const early = canvas.getByText("Breakfast").getBoundingClientRect();
    const late = canvas.getByText("Late show").getBoundingClientRect();
    await expect(early.left).toBeCloseTo(late.left, 0);
    const time = canvas.getByText("10:30 PM");
    await expect(time.scrollWidth).toBeLessThanOrEqual(time.clientWidth);
  },
};

/** On a phone each time sits above its title, so long time ranges leave the events their full width. */
export const Phone: Story = {
  args: {
    fullWidth: true,
    events: [
      { id: "start", title: "Start", connector: "23 min drive" },
      { id: "early", time: "9:45 – 11:00 AM", title: "Slow breakfast", detail: "A longtime local diner" },
      { id: "late", time: "11:15 AM – 12:45 PM", title: "Vintage treasure hunt" },
    ],
  },
  globals: { viewport: { value: "phone", isRotated: false } },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const time = canvas.getByText("11:15 AM – 12:45 PM").getBoundingClientRect();
    const title = canvas.getByText("Vintage treasure hunt").getBoundingClientRect();
    await expect(time.bottom).toBeLessThanOrEqual(title.top);
    await expect(time.left).toBeCloseTo(title.left, 0);
    await expect(canvas.getByText("Start").getBoundingClientRect().left).toBeCloseTo(title.left, 0);
    await expect(title.left - canvas.getByRole("list").getBoundingClientRect().left).toBeLessThan(48);
  },
};

export const WithoutTimes: Story = {
  args: {
    events: [
      { id: "idea", title: "Picnic in the park" },
      { id: "other", title: "Board game café" },
    ],
  },
  play: async ({ canvasElement }) => {
    const list = within(canvasElement).getByRole("list");
    const title = within(list).getByText("Picnic in the park").getBoundingClientRect();
    await expect(title.left - list.getBoundingClientRect().left).toBeLessThan(48);
  },
};

const removeEvent = fn();
const highlightEvent = fn();

function SelectableTimeline(props: ComponentProps<typeof Timeline>): ReactElement {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [reveal, setReveal] = useState<ITimelineReveal | null>(null);
  return (
    <div className="flex w-[480px] max-w-full flex-col gap-3">
      <Button variant="outline" onClick={() => setReveal({ id: "late" })}>
        <MapPinIcon aria-hidden="true" data-icon="inline-start" />
        Find the late show
      </Button>
      <div className="h-56 overflow-auto p-2" role="region" aria-label="Day" tabIndex={0}>
        <Timeline
          {...props}
          selectedId={selectedId}
          highlightedId={reveal?.id}
          onSelect={(id) => setSelectedId(selectedId === id ? null : id)}
          onFocusedEventChange={highlightEvent}
          reveal={reveal}
        />
      </div>
    </div>
  );
}

/** The whole event selects it, by pointer and keyboard, while the event's own controls keep their action. */
export const Selectable: Story = {
  args: {
    fullWidth: true,
    events: [
      { id: "start", title: "Start", connector: "10 min walk" },
      {
        id: "museum",
        time: "11:00",
        title: "Modern art museum",
        detail: "Ground floor only",
        selectionLabel: "Modern art museum",
        meta: (
          <>
            <Button variant="outline" size="sm" onClick={() => removeEvent("museum")}>
              <Trash2Icon aria-hidden="true" data-icon="inline-start" />
              Remove
            </Button>
            <Button variant="outline" size="sm" disabled>
              <MapPinIcon aria-hidden="true" data-icon="inline-start" />
              Move
            </Button>
          </>
        ),
        connector: "12 min walk",
      },
      { id: "lunch", time: "13:00", title: "Lunch by the river", selectionLabel: "Lunch by the river" },
      { id: "late", time: "22:30", title: "Late show", detail: "Doors at ten", selectionLabel: "Late show" },
    ],
  },
  render: (args) => <SelectableTimeline {...args} />,
  play: async ({ canvasElement }) => {
    removeEvent.mockClear();
    highlightEvent.mockClear();
    const canvas = within(canvasElement);
    const museum = canvas.getByRole("button", { name: "Modern art museum" });
    await expect(museum).toHaveAttribute("aria-pressed", "false");
    // An event that names no selection stays plain.
    await expect(canvas.queryByRole("button", { name: "Start" })).not.toBeInTheDocument();

    // The control covers the event's text, where a press lands on it.
    const detail = canvas.getByText("Ground floor only").getBoundingClientRect();
    const hit = document.elementFromPoint(detail.left + 4, detail.top + detail.height / 2);
    await expect(hit).toBe(museum);
    await userEvent.hover(museum);
    await expect(highlightEvent).toHaveBeenLastCalledWith("museum");
    await userEvent.click(museum);
    await expect(museum).toHaveAttribute("aria-pressed", "true");

    const remove = canvas.getByRole("button", { name: "Remove" });
    await userEvent.click(remove);
    await expect(removeEvent).toHaveBeenCalledWith("museum");
    await expect(museum).toHaveAttribute("aria-pressed", "true");
    // A disabled control takes the press instead of handing it to the event.
    const move = canvas.getByRole("button", { name: "Move" });
    const box = move.getBoundingClientRect();
    const disabledHit = document.elementFromPoint(box.left + box.width / 2, box.top + box.height / 2);
    await expect(move.contains(disabledHit)).toBe(true);

    await userEvent.unhover(museum);
    museum.focus();
    await userEvent.keyboard("{Enter}");
    await expect(museum).toHaveAttribute("aria-pressed", "false");
    await userEvent.keyboard(" ");
    await expect(museum).toHaveAttribute("aria-pressed", "true");
    // Focus inside the event keeps it pointed out; leaving it ends that.
    await userEvent.tab();
    await expect(remove).toHaveFocus();
    await expect(highlightEvent).toHaveBeenLastCalledWith("museum");
    await userEvent.tab();
    await expect(canvas.getByRole("button", { name: "Lunch by the river" })).toHaveFocus();
    await expect(highlightEvent).toHaveBeenLastCalledWith("lunch");
    canvas.getByRole("button", { name: "Find the late show" }).focus();
    await expect(highlightEvent).toHaveBeenLastCalledWith(null);

    const day = canvas.getByRole("region", { name: "Day" });
    await userEvent.click(canvas.getByRole("button", { name: "Find the late show" }));
    await waitFor(() => {
      const late = canvas.getByText("Doors at ten").getBoundingClientRect();
      expect(late.bottom).toBeLessThanOrEqual(day.getBoundingClientRect().bottom);
    });
  },
};

export const LightTheme: Story = { ...Default, globals: { theme: "light" }, play: Default.play };
export const DarkTheme: Story = { ...Default, globals: { theme: "dark" }, play: Default.play };

export const Reorderable: Story = {
  tags: ["wide"],
  args: {
    fullWidth: true,
    "aria-label": "Saturday",
    events: [
      { id: "home", title: "Start", detail: "Home", connector: "8 min walk" },
      { id: "coffee", time: "10:00", title: "Coffee at the corner café", connector: "12 min walk · 0.8 km" },
      { id: "museum", time: "11:00", title: "Modern art museum", detail: "2 h" },
    ],
  },
  render: (args) => (
    <Reorder
      lists={[
        {
          id: "saturday",
          label: "Saturday",
          items: [
            { id: "coffee", label: "Coffee at the corner café" },
            { id: "museum", label: "Modern art museum" },
          ],
        },
      ]}
      onMove={moveStop}
    >
      <ReorderList listId="saturday">
        <Timeline {...args} />
      </ReorderList>
    </Reorder>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    moveStop.mockClear();
    await expect(canvas.getAllByRole("button").map((button) => button.getAttribute("aria-label"))).toEqual([
      "Reorder Coffee at the corner café",
      "Reorder Modern art museum",
    ]);
    canvas.getByRole("button", { name: "Reorder Modern art museum" }).focus();
    await userEvent.keyboard(" {ArrowUp} ");
    await expect(moveStop).toHaveBeenCalledWith({
      itemId: "museum",
      fromListId: "saturday",
      listId: "saturday",
      position: 0,
    });
  },
};

/** An event's handle moves it, and the rest of the event selects it. */
export const SelectableAndReorderable: Story = {
  ...Reorderable,
  args: {
    ...Reorderable.args,
    selectedId: "coffee",
    onSelect: selectStop,
    events: Reorderable.args?.events?.map((event) =>
      event.id === "home" ? event : { ...event, selectionLabel: `Select ${event.id}` },
    ),
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    moveStop.mockClear();
    selectStop.mockClear();
    const handle = canvas.getByRole("button", { name: "Reorder Modern art museum" });
    const box = handle.getBoundingClientRect();
    const hit = document.elementFromPoint(box.left + box.width / 2, box.top + box.height / 2);
    await expect(handle.contains(hit)).toBe(true);
    await userEvent.click(handle);
    handle.focus();
    await userEvent.keyboard(" {ArrowUp} ");
    await expect(moveStop).toHaveBeenCalledOnce();
    await expect(selectStop).not.toHaveBeenCalled();

    await userEvent.click(canvas.getByRole("button", { name: "Select museum" }));
    await expect(selectStop).toHaveBeenCalledWith("museum");
  },
};
