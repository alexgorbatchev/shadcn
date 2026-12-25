import type { ComponentProps } from "react";
import type { JSX } from "react";
import { BrainIcon } from "lucide-react";
import { disclosureTrigger } from "./disclosureTrigger.js";
import { TriggerChevron } from "./TriggerChevron.js";
import { RowIcon } from "./RowIcon.js";
import { cn } from "../../../utils/cn.js";
import { CollapsibleTrigger } from "../../Collapsible.js";
type ReasoningTriggerProps = ComponentProps<typeof CollapsibleTrigger> & {
  active?: boolean;
  duration?: number | undefined;
};
export function ReasoningTrigger({ active, duration, className, ...props }: ReasoningTriggerProps): JSX.Element {
  const durationText = duration ? ` (${duration}s)` : "";
  return (
    <CollapsibleTrigger
      data-testid="ReasoningTrigger"
      data-slot="reasoning-trigger"
      {...props}
      className={(state) =>
        cn(
          disclosureTrigger,
          "aui-reasoning-trigger max-w-full items-start data-panel-open:bg-muted",
          typeof className === "function" ? className(state) : className,
        )
      }
    >
      <RowIcon>
        <BrainIcon aria-hidden="true" className="size-4" />
      </RowIcon>
      <span
        data-slot="reasoning-trigger-label"
        className="aui-reasoning-trigger-label-wrapper min-w-0 wrap-anywhere tabular-nums"
      >
        <span className={cn("font-medium text-foreground", active && "shimmer motion-reduce:animate-none")}>
          Reasoning
        </span>
        {durationText}
      </span>
      <RowIcon>
        <TriggerChevron closed="down" />
      </RowIcon>
    </CollapsibleTrigger>
  );
}
