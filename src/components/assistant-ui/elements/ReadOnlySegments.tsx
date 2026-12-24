import type { ComponentProps, JSX } from "react";
import { cn } from "../../../utils/cn.js";
import { field } from "./constants.js";
interface IReadOnlySegment {
  value: string;
  label: string;
}
interface IReadOnlySegmentsProps extends Omit<ComponentProps<"div">, "children" | "className" | "style"> {
  segments: readonly IReadOnlySegment[];
  value: string;
}

/** The choices of a segmented control that the reader can see but not change, with the current one marked. */
export function ReadOnlySegments({ segments, value, ...props }: IReadOnlySegmentsProps): JSX.Element {
  return (
    <div
      data-testid="ReadOnlySegments"
      role="group"
      className={cn(field, "flex min-h-control items-stretch gap-0.5 rounded-sm p-0.5")}
      {...props}
    >
      {segments.map((segment) => (
        <span
          key={segment.value}
          aria-current={segment.value === value ? "true" : undefined}
          className={cn(
            "min-w-0 flex-1 content-center truncate rounded-sm px-control-x text-center text-sm font-medium",
            segment.value === value ? "bg-background text-foreground" : "text-muted-foreground",
          )}
        >
          {segment.label}
        </span>
      ))}
    </div>
  );
}
