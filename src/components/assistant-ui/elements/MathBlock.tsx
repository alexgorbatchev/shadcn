import type { JSX } from "react";
import type { ComponentProps } from "react";
import { cn } from "../../../utils/cn.js";
import { EmptyState } from "../../EmptyState.js";
import { card } from "./constants.js";
import { take } from "../utils/range.js";
export interface IMathStep {
  expression: React.ReactNode;
  note?: string;
}
export function MathBlock({ label, steps, visibleSteps, ...props }: IMathBlockProps): JSX.Element {
  const shown = take(steps, visibleSteps);
  return (
    <div data-testid="MathBlock" data-slot="math-block" className={cn(card, "max-w-sm gap-2")} {...props}>
      {label && <span className="text-sm text-muted-foreground">{label}</span>}

      {shown.length === 0 && (
        <EmptyState title="No steps yet" description="Each step appears here as it is worked out." />
      )}

      {shown.map((step, i) => (
        <div
          key={i}
          className="fade-in slide-in-from-bottom-1 animate-in fill-mode-both flex flex-col gap-1 duration-300"
        >
          <span className="text-foreground overflow-x-auto py-1 text-center font-serif text-lg leading-relaxed italic">
            {step.expression}
          </span>
          {step.note && <span className={"text-center text-sm text-muted-foreground"}>{step.note}</span>}
        </div>
      ))}
    </div>
  );
}
interface IMathBlockProps extends Omit<
  ComponentProps<"div">,
  "children" | "label" | "steps" | "visibleSteps" | "className" | "style"
> {
  label?: string;
  steps: readonly IMathStep[];
  visibleSteps: number;
}
