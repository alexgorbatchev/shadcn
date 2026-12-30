import { Button } from "../../Button.js";
import type { JSX } from "react";
type OnboardingProps = Omit<ComponentProps<"div">, "children" | "steps" | "index" | "onNext" | "onSkip"> & {
  steps: readonly IOnboardingStep[];
  index: number;
  onNext?: () => void;
  onSkip?: () => void;
};
import type { ComponentProps } from "react";
import { ArrowRightIcon, SkipForwardIcon } from "lucide-react";
import { cn } from "../../../utils/cn.js";
import { card, mono } from "./constants.js";
import { indexIn } from "../utils/range.js";
export interface IOnboardingStep {
  title: string;
  body: string;
  example: string;
}
export function Onboarding({ steps, index, onNext, onSkip, className, ...props }: OnboardingProps): JSX.Element | null {
  const current = indexIn(steps, index);
  const step = steps[current];
  if (!step) return null;
  const last = current >= steps.length - 1;
  return (
    <div
      data-testid="Onboarding"
      data-slot="onboarding"
      className={cn(card, "max-w-sm gap-panel", className)}
      {...props}
    >
      <div key={current} className="fade-in animate-in flex flex-col gap-2 duration-300">
        <span className={"text-sm text-muted-foreground tabular-nums"}>
          {current + 1} of {steps.length}
        </span>
        <span className="text-lg font-medium">{step.title}</span>
        <p className="text-muted-foreground text-base leading-relaxed break-words">{step.body}</p>
        <code
          className={cn(mono, "rounded-sm border border-border bg-secondary p-2 whitespace-pre-wrap wrap-anywhere")}
        >
          {step.example}
        </code>
      </div>

      <div className="flex items-center gap-2">
        <span className="me-auto flex gap-1.5">
          {steps.map((_, i) => (
            <span
              key={i}
              aria-hidden
              className={cn(
                "h-1 rounded-full transition-all duration-300 motion-reduce:transition-none",
                i === current ? "w-4 bg-primary" : "w-1 bg-muted-foreground",
              )}
            />
          ))}
        </span>

        <Button type="button" onClick={onSkip} variant="ghost">
          <SkipForwardIcon aria-hidden="true" data-icon="inline-start" className="rtl:rotate-180" />
          Skip
        </Button>
        <Button type="button" onClick={onNext} variant="default">
          <ArrowRightIcon aria-hidden="true" data-icon="inline-start" className="rtl:rotate-180" />
          {last ? "Start" : "Next"}
        </Button>
      </div>
    </div>
  );
}
