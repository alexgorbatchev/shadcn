import { Progress } from "../../Progress.js";
import { Button } from "../../Button.js";
import type { JSX } from "react";
type ReadAloudProps = Omit<
  ComponentProps<"div">,
  "children" | "words" | "spokenIndex" | "playing" | "rate" | "elapsed" | "duration" | "onToggle" | "onRateChange"
> & {
  words: readonly string[];
  spokenIndex: number;
  playing: boolean;
  rate: number;
  elapsed: string;
  duration: string;
  onToggle?: () => void;
  onRateChange?: () => void;
};
import type { ComponentProps } from "react";
import { PauseIcon, PlayIcon, Volume2Icon } from "lucide-react";
import { cn } from "../../../utils/cn.js";
import { card, mono } from "./constants.js";
import { announced, pct } from "../utils/range.js";
export function ReadAloud({
  words,
  spokenIndex,
  playing,
  rate,
  elapsed,
  duration,
  onToggle,
  onRateChange,
  className,
  ...props
}: ReadAloudProps): JSX.Element {
  const progress = pct(spokenIndex, words.length);
  return (
    <div data-testid="ReadAloud" data-slot="read-aloud" className={cn(card, "max-w-sm gap-3", className)} {...props}>
      <p className="text-base leading-relaxed">
        {words.map((word, i) => (
          <span
            key={`${i}-${word}`}
            className={cn(
              "transition-colors duration-200 motion-reduce:transition-none",
              i < spokenIndex
                ? "text-muted-foreground"
                : i === spokenIndex
                  ? "text-foreground rounded bg-primary/15"
                  : "text-muted-foreground",
            )}
          >
            {word}{" "}
          </span>
        ))}
      </p>

      <div className="flex items-center gap-2.5">
        <Button
          type="button"
          aria-label={playing ? "Pause" : "Play"}
          onClick={onToggle}
          disabled={!onToggle}
          variant="secondary"
          size="icon"
        >
          {playing ? <PauseIcon aria-hidden="true" /> : <PlayIcon aria-hidden="true" />}
        </Button>

        <Progress
          aria-label="Read aloud progress"
          value={announced(progress)}
          aria-valuetext={`${elapsed} of ${duration}`}
        />

        <span className={cn(mono, "text-muted-foreground shrink-0 tabular-nums")}>
          {elapsed} / {duration}
        </span>

        <Button
          type="button"
          aria-label={`Playback speed, currently ${rate} times`}
          onClick={onRateChange}
          disabled={!onRateChange}
          variant="secondary"
        >
          {rate}×
        </Button>

        <Volume2Icon aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
      </div>
    </div>
  );
}
