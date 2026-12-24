import type { JSX } from "react";
import type { ComponentProps } from "react";
import { cn } from "../../../utils/cn.js";
import { card, mono } from "./constants.js";
import { announced, pct } from "../utils/range.js";
import { formatTokenCount } from "../utils/tokens.js";
import { ShareMeter } from "./ShareMeter.js";
export interface ICostLine {
  model: string;
  inputTokens: number;
  outputTokens: number;
  cost: string;
  share: number;
}
export function CostMeter({ runCost, sessionCost, lines, ...props }: ICostMeterProps): JSX.Element {
  return (
    <div data-testid="CostMeter" data-slot="cost-meter" className={cn(card, "max-w-sm gap-2")} {...props}>
      <div className="flex items-baseline gap-2">
        <span className="text-2xl font-medium tracking-tight tabular-nums">{runCost}</span>
        <span className="text-sm text-muted-foreground">this run</span>
        <span className={"ms-auto text-sm text-muted-foreground tabular-nums"}>{sessionCost} session</span>
      </div>

      {lines.length > 0 && (
        <div className="flex flex-col gap-2">
          {lines.map((line) => (
            <div key={line.model} className="flex flex-col gap-1">
              <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                <span className="min-w-0 grow truncate text-base">{line.model}</span>
                <span className="ms-auto flex min-w-0 items-baseline gap-2">
                  <span className={cn(mono, "text-muted-foreground truncate tabular-nums")}>
                    {formatTokenCount(line.inputTokens)} in · {formatTokenCount(line.outputTokens)} out
                  </span>
                  <span className={cn(mono, "shrink-0 tabular-nums")}>{line.cost}</span>
                </span>
              </div>
              <ShareMeter
                label={`${line.model} cost share`}
                percentage={pct(line.share, 1)}
                valueText={`${announced(pct(line.share, 1))}% of run cost`}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
interface ICostMeterProps extends Omit<
  ComponentProps<"div">,
  "children" | "runCost" | "sessionCost" | "lines" | "className" | "style"
> {
  runCost: string;
  sessionCost: string;
  lines: readonly ICostLine[];
}
