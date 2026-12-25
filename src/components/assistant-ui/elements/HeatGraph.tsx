import { useState, type JSX, type KeyboardEvent } from "react";
import {
  Root,
  Grid,
  Cell,
  DayLabels,
  MonthLabels,
  Legend,
  LegendLevel,
  DAY_SHORT,
  MONTH_SHORT,
  type DataPoint,
  type CellData,
} from "heat-graph";
import { HEAT_GRAPH_COLOR_SCALE } from "./constants.js";
import { useDensity } from "../../../hooks/useDensity.js";
import type { IDensityProps } from "../../../density/types.js";
interface IHeatGraphProps extends IDensityProps {
  data: readonly DataPoint[];
  start?: string | Date;
  end?: string | Date;
  showMonths?: boolean;
}

function firstDate(start: string | Date | undefined): Date | undefined {
  if (start === undefined) return undefined;
  // Date-only strings denote calendar days in the same local time zone as the grid.
  const date =
    typeof start === "string" ? new Date(/^\d{4}-\d{2}-\d{2}$/.test(start) ? `${start}T00:00:00` : start) : start;
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

const arrowSteps = new Map([
  ["ArrowLeft", [-1, 0] as const],
  ["ArrowRight", [1, 0] as const],
  ["ArrowUp", [0, -1] as const],
  ["ArrowDown", [0, 1] as const],
]);

function navigateCells(event: KeyboardEvent<HTMLDivElement>): void {
  if (!(event.target instanceof HTMLElement)) return;
  const { row, column } = event.target.dataset;
  const step = arrowSteps.get(event.key);
  if (!step || row === undefined || column === undefined) return;
  const [x, y] = step;
  const horizontal = getComputedStyle(event.currentTarget).direction === "rtl" ? -1 : 1;
  event.preventDefault();
  event.currentTarget
    .querySelector<HTMLElement>(`[data-column="${Number(column) + x * horizontal}"][data-row="${Number(row) + y}"]`)
    ?.focus();
}

function describeDate(date: Date): string {
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

export function HeatGraph({ data, start, end, density, showMonths = true }: IHeatGraphProps): JSX.Element {
  const resolvedDensity = useDensity(density);
  const startDay = firstDate(start);
  const firstRow = startDay === undefined ? 0 : (startDay.getDay() + 6) % 7;
  const [hovered, setHovered] = useState<CellData>();
  const [focused, setFocused] = useState<CellData>();
  const active = hovered ?? focused;
  return (
    <Root
      data-testid="HeatGraph"
      data-slot="assistant-heat-root"
      data-density={resolvedDensity}
      role="group"
      aria-label="Contributions"
      data={[...data]}
      start={start}
      end={end}
      weekStart="monday"
      colorScale={HEAT_GRAPH_COLOR_SCALE}
    >
      <div data-slot="assistant-heat-scroll">
        <div data-slot="assistant-heat-body">
          {showMonths ? (
            <div data-slot="assistant-heat-months">
              <MonthLabels>
                {({ label, totalWeeks }) =>
                  label.column > 0 && totalWeeks - label.column > 1 ? (
                    <span
                      data-slot="assistant-heat-month"
                      style={{ left: String((label.column / totalWeeks) * 100) + "%" }}
                    >
                      {MONTH_SHORT[label.month]}
                    </span>
                  ) : null
                }
              </MonthLabels>
            </div>
          ) : null}
          <div data-slot="assistant-heat-row">
            <div data-slot="assistant-heat-days">
              <DayLabels>
                {({ label }) => (
                  <span data-slot="assistant-heat-day">{label.row % 2 === 0 ? DAY_SHORT[label.dayOfWeek] : ""}</span>
                )}
              </DayLabels>
            </div>
            <Grid data-slot="assistant-heat-grid" onKeyDown={navigateCells}>
              {({ cell }) =>
                (!startDay || cell.date >= startDay) && (
                  <Cell
                    data-slot="assistant-heat-cell"
                    data-level={cell.level}
                    data-row={cell.row}
                    data-column={cell.column}
                    role="img"
                    tabIndex={cell.column === 0 && cell.row === firstRow ? 0 : -1}
                    aria-label={`${cell.count} contributions on ${describeDate(cell.date)}`}
                    onFocus={() => setFocused(cell)}
                    onBlur={() => setFocused(undefined)}
                    onMouseEnter={() => setHovered(cell)}
                    onMouseLeave={() => setHovered(undefined)}
                  />
                )
              }
            </Grid>
          </div>
        </div>
      </div>
      <div data-slot="assistant-heat-legend">
        <span>Less</span>
        <Legend>{({ item }) => <LegendLevel data-slot="assistant-heat-legend-level" data-level={item.level} />}</Legend>
        <span>More</span>
      </div>
      <div data-slot="assistant-heat-readout">
        {active && (
          <span role="tooltip" data-slot="assistant-heat-tooltip">
            <strong>{active.count} contributions</strong> on {describeDate(active.date)}
          </span>
        )}
      </div>
    </Root>
  );
}
