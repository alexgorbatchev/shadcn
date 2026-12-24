import type { ComponentProps, JSX } from "react";
import type { DataPoint } from "heat-graph";
import { cn } from "../../../utils/cn.js";
import { card } from "./constants.js";
import { HeatGraph } from "./HeatGraph.js";
interface IActivityGraphProps extends Omit<ComponentProps<"div">, "children" | "title" | "className" | "style"> {
  data: readonly DataPoint[];
  start: string | Date;
  end: string | Date;
  title: string;
  total: string;
}
export function ActivityGraph({ data, start, end, title, total, ...props }: IActivityGraphProps): JSX.Element {
  return (
    <div {...props} data-testid="ActivityGraph" data-slot="activity-graph" className={cn(card, "max-w-sm gap-2")}>
      <div className="flex items-baseline justify-between gap-2">
        <span className="text-base font-medium">{title}</span>
        <span className="text-sm text-muted-foreground tabular-nums">{total}</span>
      </div>
      <HeatGraph data={data} start={start} end={end} density="compact" showMonths={false} />
    </div>
  );
}
