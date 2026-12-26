import { IconText } from "../../IconText.js";
import type { ComponentProps, JSX } from "react";
import { CheckIcon } from "lucide-react";
import type { ILabelValue } from "../../../options/types.js";
import { cn } from "../../../utils/cn.js";
import { field } from "./constants.js";
interface IReadOnlySegmentsProps extends Omit<ComponentProps<"div">, "children" | "className" | "style"> {
  segments: readonly ILabelValue[];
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
          className={cn(
            "flex min-w-0 flex-1 items-center justify-center px-control-x text-sm font-medium",
            segment.value === value ? "rounded-sm bg-secondary text-foreground" : "text-muted-foreground",
          )}
        >
          <IconText
            line="text"
            gap="sm"
            truncate
            startEnhancer={segment.value === value && <CheckIcon aria-hidden="true" className="size-3.5" />}
          >
            <span aria-current={segment.value === value ? "true" : undefined}>{segment.label}</span>
          </IconText>
        </span>
      ))}
    </div>
  );
}
