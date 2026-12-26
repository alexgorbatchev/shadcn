import { IconText } from "../../IconText.js";
import type { JSX } from "react";
import type { ComponentProps } from "react";
import { CheckIcon, MinusIcon } from "lucide-react";
import { Badge } from "../../Badge.js";
import { cn } from "../../../utils/cn.js";
import { card, field } from "./constants.js";
export interface IComparisonOption {
  id: string;
  name: string;
  headline: string;
  traits: readonly (string | false)[];
}
export function ComparisonCard({
  traitLabels,
  options,
  recommendedId,
  reason,
  ...props
}: IComparisonCardProps): JSX.Element {
  return (
    <div
      data-testid="ComparisonCard"
      data-slot="comparison-card"
      data-scroll="none"
      className={cn(card, "max-w-md gap-3")}
      {...props}
    >
      <div className="flex gap-2">
        {options.map((option) => {
          const recommended = option.id === recommendedId;
          return (
            <div
              key={option.id}
              className={cn(
                "flex min-w-0 flex-1 flex-col gap-2 rounded-md p-panel-sm transition-colors",
                recommended ? "border border-primary bg-primary/10" : field,
              )}
            >
              <div className="flex flex-col gap-0.5">
                <span className="flex items-baseline gap-1.5">
                  <span className="truncate text-base font-medium">{option.name}</span>
                  {recommended && (
                    <Badge variant="outline" className="shrink-0">
                      pick
                    </Badge>
                  )}
                </span>
                <span className="text-muted-foreground truncate text-sm">{option.headline}</span>
              </div>

              <div className="flex flex-col gap-1">
                {traitLabels.map((label, i) => {
                  const trait = option.traits[i];
                  const absent = !trait;
                  return (
                    <IconText
                      key={`${i}-${label}`}
                      inline={false}
                      line="text"
                      gap="sm"
                      truncate
                      startEnhancer={
                        absent ? (
                          <MinusIcon aria-hidden="true" className="size-3.5" />
                        ) : (
                          <CheckIcon aria-hidden="true" className="size-3.5 text-success" />
                        )
                      }
                      className="text-sm"
                    >
                      <span className={cn(absent && "text-muted-foreground")}>{absent ? label : trait}</span>
                    </IconText>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      <p className="text-muted-foreground text-sm leading-relaxed">{reason}</p>
    </div>
  );
}
interface IComparisonCardProps extends Omit<
  Omit<ComponentProps<"div">, "children" | "traitLabels" | "options" | "recommendedId" | "reason">,
  "className" | "style"
> {
  traitLabels: readonly string[];
  options: readonly IComparisonOption[];
  recommendedId: string;
  reason: string;
}
