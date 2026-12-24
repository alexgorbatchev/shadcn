import type { ComponentProps } from "react";
import type { JSX } from "react";
import { BrainIcon } from "lucide-react";
import { disclosureTrigger } from "./disclosureTrigger.js";
import { TriggerChevron } from "./TriggerChevron.js";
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
          "aui-reasoning-trigger max-w-[75%]",
          typeof className === "function" ? className(state) : className,
        )
      }
    >
      <BrainIcon aria-hidden="true" className={cn("size-4")} />
      <span
        data-slot="reasoning-trigger-label"
        className={cn(
          "aui-reasoning-trigger-label-wrapper inline-block leading-none tabular-nums",
          active && "shimmer motion-reduce:animate-none",
        )}
      >
        Reasoning{durationText}
      </span>
      <TriggerChevron closed="down" />
    </CollapsibleTrigger>
  );
}
