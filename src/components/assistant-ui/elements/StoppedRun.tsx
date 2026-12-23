import { Button } from "../../Button.js";
import type { JSX } from "react";
type StoppedRunProps = Omit<ComponentProps<"div">, "children" | "words" | "reason" | "onContinue" | "onDiscard"> & {
  words: readonly string[];
  reason: string;
  onContinue?: () => void;
  onDiscard?: () => void;
};
import type { ComponentProps } from "react";
import { ArrowRightIcon, SquareIcon, XIcon } from "lucide-react";
import { cn } from "../../../utils/cn.js";
import { mono } from "./constants.js";
import { RowIcon } from "./RowIcon.js";
export function StoppedRun({
  words,
  reason,
  onContinue,
  onDiscard,
  className,
  ...props
}: StoppedRunProps): JSX.Element {
  return (
    <div
      data-testid="StoppedRun"
      data-slot="stopped-run"
      className={cn(cn("flex w-full max-w-sm flex-col gap-3"), className)}
      {...props}
    >
      <p className="text-foreground text-base leading-relaxed">
        {words.join(" ")}
        <span
          aria-hidden
          className="bg-foreground/20 ms-1 inline-block h-[1em] w-[2px] translate-y-[0.15em] rounded-full"
        />
      </p>

      <div className="flex flex-wrap items-center gap-2">
        <span
          className={cn(
            "bg-secondary",
            mono,
            "text-muted-foreground inline-flex max-w-full items-start gap-1.5 rounded-sm px-2 py-1",
          )}
        >
          <RowIcon>
            <SquareIcon aria-hidden="true" className="size-3.5" />
          </RowIcon>
          <span className="min-w-0 wrap-anywhere">{reason}</span>
        </span>

        <div className="flex flex-wrap gap-2">
          <Button type="button" onClick={onContinue} variant="ghost">
            <ArrowRightIcon aria-hidden="true" data-icon="inline-start" className="rtl:rotate-180" />
            Continue
          </Button>
          <Button type="button" onClick={onDiscard} variant="ghost">
            <XIcon aria-hidden="true" data-icon="inline-start" />
            Discard
          </Button>
        </div>
      </div>
    </div>
  );
}
