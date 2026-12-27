import type { Meta, ReactRenderer } from "storybook-react-rsbuild";
import type { StoryAnnotations } from "storybook/internal/types";
import { expect, fn, waitFor, within } from "storybook/test";
import { useState } from "react";
import { Gantt, type GanttTask } from "../../gantt";
import { chooseOption } from "../helpers";
const tasks: GanttTask[] = [
  {
    id: "design",
    title: "Design",
    start: new Date("2026-10-20T10:00:00Z"),
    end: new Date("2026-10-23T10:00:00Z"),
    progress: 50,
  },
  { id: "build", title: "Build", start: new Date("2026-10-23T10:00:00Z"), end: new Date("2026-10-28T10:00:00Z") },
];
const select = fn();
function Example({ readOnly = false }: { readOnly?: boolean }) {
  const [value, setValue] = useState(tasks);
  return (
    <Gantt
      label="Delivery plan"
      tasks={value}
      startDate={new Date("2026-10-20T00:00:00Z")}
      days={14}
      timeZone="UTC"
      onTaskSelect={select}
      onTaskChange={
        readOnly
          ? undefined
          : (task) => setValue((current) => current.map((item) => (item.id === task.id ? task : item)))
      }
    />
  );
}
type StoryArgs = Record<string, never>;
const meta: Meta<StoryArgs> = {
  title: "@alexgorbatchev/shadcn/components/planning/Gantt",
  tags: ["autodocs", "test"],
  render: () => <Example />,
};
export default meta;
type Story = StoryAnnotations<ReactRenderer, StoryArgs>;
export const Default: Story = {
  play: async ({ canvasElement, userEvent }) => {
    const c = within(canvasElement);
    await userEvent.click(c.getByRole("button", { name: "Move Design one day later" }));
    await expect(c.getByRole("button", { name: /Design: October 21st, 2026 to October 24th, 2026/ })).toBeVisible();
    await userEvent.click(c.getByRole("button", { name: "Move Design one day earlier" }));
    await userEvent.click(c.getByRole("button", { name: "Design" }));
    await expect(select).toHaveBeenCalled();
    await chooseOption(c.getByRole("combobox", { name: "Timeline zoom" }), "Week scale");
    await expect(c.getByRole("table")).toBeVisible();
    await chooseOption(c.getByRole("combobox"), "Month scale");
    const design = c.getByRole("button", { name: /^Design: October 20th.*50% complete/ });
    await expect(within(design).getByText("Design")).not.toBeVisible();
    // Each weekly label starts on the grid line of its own day.
    for (const [label, date] of [
      ["Oct 20", "2026-10-20"],
      ["Oct 27", "2026-10-27"],
    ]) {
      const heading = c.getByRole("columnheader", { name: label });
      const day = canvasElement.querySelector(`[data-date="${date}"]`)!;
      await expect(heading.getBoundingClientRect().left).toBeCloseTo(day.getBoundingClientRect().left, 0);
      await expect(heading.scrollWidth).toBeLessThanOrEqual(heading.clientWidth);
    }
    // The bar is level with the task's name.
    const middle = (element: Element): number => {
      const { top, height } = element.getBoundingClientRect();
      return top + height / 2;
    };
    const bar = c.getByRole("button", { name: /^Build: / });
    await expect(Math.abs(middle(bar) - middle(c.getByRole("button", { name: "Build" })))).toBeLessThanOrEqual(1);
  },
};
/** A bar's name starts at the bar, and ends in an ellipsis inside it. */
export const LongNames: Story = {
  render: () => (
    <Gantt
      label="Delivery plan"
      tasks={[
        {
          id: "survey",
          title: "Survey every depot and record the condition of its loading ramps",
          start: new Date("2026-10-20T00:00:00Z"),
          end: new Date("2026-10-23T00:00:00Z"),
        },
      ]}
      startDate={new Date("2026-10-20T00:00:00Z")}
      days={14}
      timeZone="UTC"
      onTaskSelect={select}
    />
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const bar = canvas.getByRole("button", { name: /^Survey every depot.*: / });
    const name = within(bar).getByText(/^Survey every depot/);
    await expect(name.scrollWidth).toBeGreaterThan(name.clientWidth);
    await expect(getComputedStyle(name).textOverflow).toBe("ellipsis");
    const box = bar.getBoundingClientRect();
    await expect(name.getBoundingClientRect().right).toBeLessThanOrEqual(box.right);
    await expect(name.getBoundingClientRect().left - box.left).toBeLessThanOrEqual(12);
  },
};
export const ReadOnly: Story = {
  render: () => <Example readOnly />,
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByRole("button", { name: "Move Build one day earlier" })).toBeDisabled();
  },
};
export const KeyboardTimeline: Story = {
  render: () => <Example readOnly />,
  play: async ({ canvasElement, userEvent }) => {
    const c = within(canvasElement);
    const timeline = c.getByRole("region", { name: "Delivery plan timeline" });
    const sticky = c.getByRole("columnheader", { name: "Task" });
    const design = c.getByRole("button", { name: /^Design: / });
    const build = c.getByRole("button", { name: /^Build: / });
    try {
      for (const width of ["240px", "340px", "700px"]) {
        timeline.parentElement!.style.width = width;
        for (const name of ["Design", "Build"]) {
          const label = within(c.getByRole("button", { name })).getByText(name);
          await expect(label.scrollWidth).toBeLessThanOrEqual(label.clientWidth);
        }
        if (width === "340px") {
          await waitFor(() =>
            expect(
              timeline.parentElement!.querySelector(
                '[data-slot="scroll-area-scrollbar"][data-orientation="horizontal"] [data-slot="scroll-area-thumb"]',
              ),
            ).toBeVisible(),
          );
        }
        timeline.scrollLeft = 0;
        c.getByRole("button", { name: "Design" }).focus();
        for (const [key, bar] of [
          ["{Tab}", design],
          ["{Tab}{Tab}", build],
          ["{Shift>}{Tab}{Tab}{/Shift}", design],
        ] as const) {
          await userEvent.keyboard(key);
          await expect(bar).toHaveFocus();
          await waitFor(() => {
            const start = sticky.getBoundingClientRect().right;
            const end = timeline.getBoundingClientRect().right;
            const focus = bar.querySelector<HTMLElement>('[data-slot="gantt-bar-focus"]');
            expect(focus).not.toBeNull();
            const box = focus!.getBoundingClientRect();
            expect(box.width).toBeGreaterThan(0);
            expect(box.left).toBeGreaterThanOrEqual(start - 1);
            expect(box.right).toBeLessThan(end);
            expect(getComputedStyle(focus!).outlineWidth).toBe("1px");
          });
        }
      }
    } finally {
      timeline.parentElement!.style.removeProperty("width");
    }
  },
};
export const Empty: Story = {
  render: () => (
    <Gantt label="Empty plan" tasks={[]} startDate={new Date(2026, 9, 20)} days={7} onTaskSelect={select} />
  ),
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByRole("table")).toHaveTextContent("No tasks scheduled.");
  },
};
export const DaylightSaving: Story = {
  render: () => {
    const [value, setValue] = useState([
      { id: "dst", title: "DST task", start: new Date("2026-03-07T17:00:00Z"), end: new Date("2026-03-08T16:00:00Z") },
    ]);
    return (
      <div className="flex flex-col gap-4">
        <Gantt
          label="DST plan"
          tasks={value}
          startDate={new Date("2026-03-06T08:00:00Z")}
          days={7}
          timeZone="America/Los_Angeles"
          onTaskSelect={select}
          onTaskChange={(task) => setValue([task])}
        />
        <output aria-label="Start instant">{value[0]?.start.toISOString()}</output>
      </div>
    );
  },
  play: async ({ canvasElement, userEvent }) => {
    const c = within(canvasElement);
    await userEvent.click(c.getByRole("button", { name: "Move DST task one day later" }));
    await expect(c.getByLabelText("Start instant")).toHaveTextContent("2026-03-08T16:00:00.000Z");
  },
};
