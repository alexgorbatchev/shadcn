import { useId, useState, type ReactElement } from "react";
import { ScrollArea as ScrollAreaPrimitive } from "@base-ui/react/scroll-area";
import { ScrollBar } from "../ScrollArea.js";
import { TZDate } from "@date-fns/tz";
import { addDays, differenceInCalendarDays, format, startOfDay } from "date-fns";
import type { IDensityProps } from "../../density/types.js";
import { DragDropProvider } from "../DragDropProvider.js";
import { DragSource } from "../DragSource.js";
import { DropTarget } from "../DropTarget.js";
import { Button } from "../Button.js";
import { OptionSelect } from "../OptionSelect.js";
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
  TableColumn,
  TableColumnGroup,
} from "../Table.js";
import { ArrowLeftIcon, ArrowRightIcon } from "lucide-react";
import { cn } from "../../utils/cn.js";
type GanttTask = {
  id: string;
  title: string;
  start: Date;
  end: Date;
  progress?: number;
};
type GanttProps<T extends GanttTask> = IDensityProps & {
  label: string;
  tasks: readonly T[];
  startDate: Date;
  days?: number;
  timeZone?: string;
  onTaskSelect: (task: T) => void;
  onTaskChange?: (task: T) => void;
};
const TASK_COLUMN_WIDTH = "var(--gantt-task-width)";

/** Reveals the whole bar if it fits, or its leading edge if the date viewport is narrower. */
function revealTimelineBar(viewport: HTMLElement, taskColumn: HTMLElement, bar: HTMLElement): void {
  const bounds = viewport.getBoundingClientRect();
  const box = bar.getBoundingClientRect();
  const rtl = getComputedStyle(viewport).direction === "rtl";
  const contentLeft = bounds.left + viewport.clientLeft;
  const contentRight = contentLeft + viewport.clientWidth;
  const taskWidth = taskColumn.getBoundingClientRect().width;
  const start = rtl ? contentRight - taskWidth - box.right : box.left - contentLeft - taskWidth;
  const available = viewport.clientWidth - taskWidth;
  const delta = start < 0 || box.width > available ? start - 2 : Math.max(0, start + box.width + 2 - available);
  if (delta !== 0) viewport.scrollLeft += rtl ? -delta : delta;
}

interface ITimelineScale {
  dayWidth: number;
  /** Days between labelled ticks. */
  tickDays: number;
  /** date-fns format of a tick's label. */
  tickFormat: string;
}

const DAY_SCALE: ITimelineScale = { dayWidth: 56, tickDays: 1, tickFormat: "EEE d" };
const TIMELINE_SCALES: Partial<Record<string, ITimelineScale>> = {
  day: DAY_SCALE,
  week: { dayWidth: 24, tickDays: 1, tickFormat: "d" },
  month: { dayWidth: 12, tickDays: 7, tickFormat: "MMM d" },
};

interface ITickLabelProps {
  date: Date;
  format: string;
}

/** A tick's date. The last week of a month timeline can be too narrow for its date, which then only has a name. */
function TickLabel({ date, format: pattern }: ITickLabelProps): ReactElement {
  return (
    <span className="@container block">
      <abbr title={format(date, "PPP")} className="sr-only no-underline @min-[3rem]:not-sr-only">
        {format(date, pattern)}
      </abbr>
    </span>
  );
}

/** Civil-day timeline. End dates are inclusive; shifting preserves wall-clock times across DST. */
function Gantt<T extends GanttTask>({
  label,
  tasks,
  startDate,
  days = 30,
  timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone,
  onTaskSelect,
  onTaskChange,
  density,
}: GanttProps<T>): ReactElement {
  const id = useId();
  const type = `application/x-gantt-${id.replaceAll(":", "").toLowerCase()}`;
  const [zoom, setZoom] = useState("day");
  const { dayWidth: width, tickDays, tickFormat } = TIMELINE_SCALES[zoom] ?? DAY_SCALE;
  const start = startOfDay(new TZDate(startDate, timeZone));
  const dates = Array.from({ length: days }, (_, index) => addDays(start, index));
  const ticks = Array.from({ length: Math.ceil(days / tickDays) }, (_, index) => ({
    date: addDays(start, index * tickDays),
    span: Math.min(tickDays, days - index * tickDays),
  }));
  // Weeks: a last one cut short by the end of the timeline shares its heading with the space after it.
  const hasWeeks = tickDays > 1;
  const isLastTickCut = hasWeeks && days % tickDays !== 0;
  const shift = (task: T, delta: number): void => {
    onTaskChange?.({
      ...task,
      start: new Date(addDays(new TZDate(task.start, timeZone), delta).getTime()),
      end: new Date(addDays(new TZDate(task.end, timeZone), delta).getTime()),
    });
  };
  return (
    <DragDropProvider>
      <section aria-label={label} data-density={density} data-scroll="none" className="grid min-w-0 gap-3">
        <div className="flex items-center justify-between gap-3">
          <h2 className="min-w-0 font-semibold wrap-anywhere">{label}</h2>
          <div className="w-44 max-w-[75%] shrink-0">
            <OptionSelect
              width="full"
              aria-label="Timeline zoom"
              value={zoom}
              onValueChange={setZoom}
              options={[
                { value: "day", label: "Day scale" },
                { value: "week", label: "Week scale" },
                { value: "month", label: "Month scale" },
              ]}
            />
          </div>
        </div>
        <ScrollAreaPrimitive.Root className="group/timeline relative min-w-0">
          <ScrollAreaPrimitive.Viewport
            role="region"
            aria-label={`${label} timeline`}
            data-gantt-timeline=""
            tabIndex={0}
            // Isolated, so the pinned task column stays below menus and dialogs opened over the chart.
            className="@container isolate max-h-[65vh] w-full overflow-auto rounded-sm border border-border group-data-has-overflow-x/timeline:pb-3 group-data-has-overflow-y/timeline:pe-3 focus-visible:-outline-offset-2"
          >
            {/* The day columns keep exact widths, so header, grid and bars share their lines; the last column takes the rest. */}
            <Table
              aria-label={label}
              layout="fixed"
              scrollContainer="parent"
              // Keep header and body rules on the same pixel, including when the task column is a fractional width.
              className="border-separate border-spacing-0 border-border [--gantt-task-width:min(224px,45cqw)] group-data-has-overflow-x/timeline:border-b"
              style={{ minWidth: `calc(${TASK_COLUMN_WIDTH} + ${days * width}px)` }}
            >
              <TableColumnGroup>
                <TableColumn width={TASK_COLUMN_WIDTH} />
                {ticks.map(({ date, span }) => (
                  <TableColumn key={date.toISOString()} width={span * width} />
                ))}
                <TableColumn />
              </TableColumnGroup>
              <TableHeader className="[&_tr>*]:border-b">
                <TableRow>
                  <TableHead scope="col" className="sticky start-0 z-20 border-e border-border bg-card">
                    Task
                  </TableHead>
                  {ticks.map(({ date, span }) => (
                    <TableHead
                      key={date.toISOString()}
                      scope="col"
                      colSpan={span < tickDays ? 2 : undefined}
                      textAlign={hasWeeks ? "start" : "center"}
                      className={cn(
                        "border-border text-xs",
                        span === tickDays && "border-e",
                        hasWeeks ? "px-1" : "px-0",
                      )}
                    >
                      {hasWeeks ? (
                        <TickLabel date={date} format={tickFormat} />
                      ) : (
                        <abbr title={format(date, "PPP")} className="no-underline">
                          {format(date, tickFormat)}
                        </abbr>
                      )}
                    </TableHead>
                  ))}
                  {!isLastTickCut && (
                    <TableCell aria-hidden="true" className="px-1 py-0 text-xs font-medium text-muted-foreground">
                      {/* The date the space after the timeline starts on, so no week line stands without one. */}
                      {hasWeeks && <TickLabel date={addDays(start, days)} format={tickFormat} />}
                    </TableCell>
                  )}
                </TableRow>
              </TableHeader>
              <TableBody className="[&_tr:not(:last-child)>*]:border-b">
                {tasks.map((task) => {
                  const offset = differenceInCalendarDays(new TZDate(task.start, timeZone), start);
                  const duration =
                    differenceInCalendarDays(new TZDate(task.end, timeZone), new TZDate(task.start, timeZone)) + 1;
                  const left = Math.max(0, offset);
                  const right = Math.min(days, offset + duration);
                  return (
                    <TableRow key={task.id}>
                      <TableHead scope="row" className="sticky start-0 z-10 border-e border-border bg-card">
                        <div className="flex items-center gap-1 @max-[25rem]:flex-wrap @max-[25rem]:py-1">
                          <Button
                            type="button"
                            variant="link"
                            size="xs"
                            align="start"
                            truncate
                            title={task.title}
                            className="-ms-1 flex-1 px-[calc(0.25rem-1px)] @max-[25rem]:flex-[0_0_100%]"
                            onClick={() => onTaskSelect(task)}
                          >
                            {task.title}
                          </Button>
                          <Button
                            type="button"
                            variant="outline"
                            size="icon-xs"
                            hitArea="large"
                            aria-label={`Move ${task.title} one day earlier`}
                            disabled={!onTaskChange}
                            onClick={() => shift(task, -1)}
                          >
                            <ArrowLeftIcon className="rtl:rotate-180" />
                          </Button>
                          <Button
                            type="button"
                            variant="outline"
                            size="icon-xs"
                            hitArea="large"
                            aria-label={`Move ${task.title} one day later`}
                            disabled={!onTaskChange}
                            onClick={() => shift(task, 1)}
                          >
                            <ArrowRightIcon className="rtl:rotate-180" />
                          </Button>
                        </div>
                      </TableHead>
                      {/* A cell height sets the row minimum. The grid fills any extra height from wrapped task controls. */}
                      <TableCell colSpan={ticks.length} className="relative h-[calc(var(--ag-control-h)+16px)] p-0">
                        <div
                          className="absolute inset-0 grid"
                          style={{ gridTemplateColumns: `repeat(${days},${width}px)` }}
                        >
                          {dates.map((date, index) => (
                            <DropTarget
                              key={date.toISOString()}
                              data-date={format(date, "yyyy-MM-dd")}
                              accept={[type]}
                              canDrop={(item) =>
                                Boolean(onTaskChange) &&
                                typeof item.data === "string" &&
                                tasks.some((candidate) => candidate.id === item.data)
                              }
                              onDrop={(item) => {
                                const source = tasks.find((candidate) => candidate.id === item.data);
                                if (source)
                                  shift(source, differenceInCalendarDays(date, new TZDate(source.start, timeZone)));
                              }}
                              className={cn(
                                "border-border data-over:bg-accent",
                                (index + 1) % tickDays === 0 && "border-e",
                              )}
                            />
                          ))}
                          {right > left && (
                            <DragSource
                              type={type}
                              data={task.id}
                              labels={[task.title]}
                              disabled={!onTaskChange}
                              render={
                                <Button
                                  type="button"
                                  variant="secondary"
                                  align="start"
                                  title={task.title}
                                  onClick={() => onTaskSelect(task)}
                                />
                              }
                              aria-label={`${task.title}: ${format(new TZDate(task.start, timeZone), "PPP")} to ${format(new TZDate(task.end, timeZone), "PPP")}${task.progress === undefined ? "" : `, ${task.progress}% complete`}`}
                              onFocus={(event) => {
                                const bar = event.currentTarget;
                                const viewport = bar.closest<HTMLElement>("[data-gantt-timeline]");
                                const taskColumn = bar.closest("tr")?.querySelector("th");
                                if (viewport && taskColumn) revealTimelineBar(viewport, taskColumn, bar);
                              }}
                              // The sticky inner surface paints the focus outline within the visible part of a wide bar.
                              className="group/gantt-bar absolute inset-y-0 my-auto min-h-[calc(1lh+12px)] overflow-clip border border-input p-0 text-xs focus-visible:border-input focus-visible:ring-0 data-dragging:opacity-50"
                              style={{ insetInlineStart: left * width + 2, width: (right - left) * width - 4 }}
                            >
                              {task.progress !== undefined && (
                                <span aria-hidden="true" className="absolute inset-x-[3px] bottom-[3px]">
                                  <span
                                    className="block h-[3px] bg-primary forced-colors:bg-[Highlight]"
                                    style={{ width: `${Math.max(0, Math.min(100, task.progress))}%` }}
                                  />
                                </span>
                              )}
                              <span
                                data-slot="gantt-bar-focus"
                                className="@container/gantt-bar sticky start-(--gantt-task-width) flex h-full w-full max-w-[calc(100cqw-var(--gantt-task-width)-4px)] items-center rounded-xs px-1.5 group-focus-visible/gantt-bar:outline-2 group-focus-visible/gantt-bar:-outline-offset-2 group-focus-visible/gantt-bar:outline-ring forced-colors:group-focus-visible/gantt-bar:outline-[Highlight]"
                              >
                                <span
                                  className={cn(
                                    "hidden min-w-0 truncate @min-[3rem]/gantt-bar:block",
                                    task.progress !== undefined && "pb-1",
                                  )}
                                >
                                  {task.title}
                                </span>
                              </span>
                            </DragSource>
                          )}
                        </div>
                      </TableCell>
                      <TableCell aria-hidden="true" className="p-0" />
                    </TableRow>
                  );
                })}
                {!tasks.length && (
                  <TableRow>
                    <TableCell colSpan={ticks.length + 2}>No tasks scheduled.</TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </ScrollAreaPrimitive.Viewport>
          <ScrollBar orientation="horizontal" className="mx-0.5 mb-0.5" />
          <ScrollBar className="me-0.5 my-0.5" />
          <ScrollAreaPrimitive.Corner />
        </ScrollAreaPrimitive.Root>
      </section>
    </DragDropProvider>
  );
}
export { Gantt };
export type { GanttProps, GanttTask };
