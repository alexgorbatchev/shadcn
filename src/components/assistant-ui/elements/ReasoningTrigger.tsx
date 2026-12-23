import type { ComponentProps } from "react";
import type { JSX } from "react";
import { BrainIcon } from "lucide-react";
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
          "aui-reasoning-trigger group/trigger flex max-w-[75%] cursor-pointer items-center gap-2 rounded-sm px-1 py-1.5 text-sm text-muted-foreground transition-colors [&:hover]:bg-accent outline-none hover:text-foreground focus-visible:ring-1 focus-visible:ring-ring motion-reduce:transition-none",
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
