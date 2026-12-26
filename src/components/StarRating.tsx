import { AnalyticsButton } from "./analytics/AnalyticsButton.js";
import { useState, type FocusEvent, type KeyboardEvent, type PointerEvent, type ReactElement } from "react";
import { Radio } from "@base-ui/react/radio";
import { RadioGroup } from "./RadioGroup.js";
import { StarIcon, CircleOffIcon } from "lucide-react";
import type { IAnalyticsProps } from "../analytics/types.js";
import type { IDensityProps } from "../density/types.js";
import { useDensity } from "../hooks/useDensity.js";
import { cn } from "../utils/cn.js";

interface IStarRatingProps extends IDensityProps, IAnalyticsProps {
  label: string;
  value: number;
  disabled?: boolean;
  /** Shows the rating without letting it change. Unlike `disabled`, nothing fades. */
  readOnly?: boolean;
  /**
   * Whether the stars take a tab stop. Turn it off where the rating is a pointer affordance of a larger keyboard
   * target, such as a data-grid row that rates its track with its own keys.
   */
  focusable?: boolean;
  /**
   * When a rating is written. `change` (the default) reports every move, including arrow keys. `confirm` lets arrow
   * keys move a draft and reports it once, on Enter, Space, a click or leaving the stars, so a rating that saves on
   * change is never written by the first arrow press.
   */
  commit?: "change" | "confirm";
  /** Whether Unrated is offered; turn it off where clearing a rating is a separate, confirmed action. */
  clearable?: boolean;
  /** A confirmed rating is saving; the stars stay enabled and keep focus, and announce that they are busy. */
  busy?: boolean;
  /** In `confirm` mode, called when the current rating is chosen again, such as a click on the lit last star. */
  onReselect?: (value: number) => void;
  onValueChange: (value: number) => void;
}

const ITEM_SIZES = { comfortable: "size-5", compact: "size-4", desktop: "size-6", touch: "size-control" } as const;
const STAR_SIZES = { comfortable: "size-3.5", compact: "size-3", desktop: "size-4", touch: "size-5" } as const;
const CLEAR_SIZES = { comfortable: "size-3", compact: "size-2.5", desktop: "size-3.5", touch: "size-4" } as const;
const ARROW_STEPS: Readonly<Record<string, number>> = { ArrowLeft: -1, ArrowUp: -1, ArrowRight: 1, ArrowDown: 1 };

// A held or modified Enter belongs to the surrounding shortcuts, never to the rating.
function isForeignEnter(event: KeyboardEvent): boolean {
  return event.repeat || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey;
}

interface IStarState {
  star: number;
  shown: number;
  /** The rating under the pointer, 0 for Unrated, or null when no rating is previewed. */
  preview: number | null;
  disabled: boolean;
  readOnly: boolean;
}

/** A preview lights every star up to the pointer; only stars of the current rating are solid. */
function starColors({ star, shown, preview, disabled, readOnly }: IStarState): string {
  const isRated = star <= shown;
  if (disabled) return isRated ? "fill-muted-foreground" : "";
  if (readOnly) return isRated ? "fill-foreground text-foreground" : "";
  if (star <= (preview ?? shown)) return isRated ? "fill-primary text-primary" : "text-primary";
  return isRated ? "fill-muted-foreground" : "";
}

/** Five stars and Unrated as one radio group; compact density draws it to fit a single-line row. */
export function StarRating({
  analytics,
  label,
  value,
  disabled,
  readOnly = false,
  density: densityProp,
  focusable = true,
  commit = "change",
  clearable = true,
  busy = false,
  onReselect,
  onValueChange,
}: IStarRatingProps): ReactElement {
  const density = useDensity(densityProp);
  // A draft belongs to the rating it started from, so a saved or externally changed rating replaces it.
  const [moved, setMoved] = useState<{ from: number; star: number } | null>(null);
  const isConfirm = commit === "confirm";
  const draft = moved?.from === value ? moved.star : null;
  const setDraft = (star: number | null): void => setMoved(star === null ? null : { from: value, star });
  const shown = isConfirm ? (draft ?? value) : value;
  const [hovered, setHovered] = useState<number | null>(null);
  // The group clears the preview, so crossing the gap between two stars does not flicker.
  const onPointerLeave = (): void => setHovered(null);
  const confirm = (star: number): void => {
    setDraft(null);
    if (star === value) onReselect?.(star);
    else onValueChange(star);
  };
  const onBlur = (event: FocusEvent<HTMLDivElement>): void => {
    if (!isConfirm || event.currentTarget.contains(event.relatedTarget)) return;
    if (draft !== null && draft !== value) onValueChange(draft);
    setDraft(null);
  };
  // Let disabling the focused Unrated button deliver the draft through blur. Removing the
  // button first would skip blur and leave the saved stars hidden behind a stale draft.
  const showUnrated = clearable && (!readOnly || (isConfirm && draft === 0));
  const stars = showUnrated ? [1, 2, 3, 4, 5, 0] : [1, 2, 3, 4, 5];
  const rootClassName = cn(
    "inline-flex w-fit shrink-0 items-center gap-0.5",
    readOnly && "rounded-sm bg-muted ring-1 ring-border",
  );
  const starProps = (star: number) => ({
    "aria-label": star === 0 ? "Unrated" : `${star} ${star === 1 ? "star" : "stars"}`,
    title: star === 0 ? "Clear rating" : `${star} stars`,
    disabled: disabled || readOnly,
    onPointerEnter: (event: PointerEvent<HTMLElement>): void => {
      // A tap has no hover, and its preview would outlast the touch.
      if (event.pointerType !== "touch") setHovered(star);
    },
    className: cn(
      "inline-flex shrink-0 items-center justify-center rounded-sm text-muted-foreground outline-none focus-visible:z-1 focus-visible:ring-(length:--focus-line) focus-visible:ring-focus disabled:cursor-not-allowed data-disabled:cursor-not-allowed",
      ITEM_SIZES[density],
      star === 0 && !readOnly && "hover:text-primary",
      readOnly && "disabled:cursor-default data-disabled:cursor-default",
    ),
    children:
      star === 0 ? (
        <CircleOffIcon aria-hidden="true" className={CLEAR_SIZES[density]} />
      ) : (
        <StarIcon
          aria-hidden="true"
          className={cn(
            STAR_SIZES[density],
            starColors({ star, shown, preview: hovered, disabled: Boolean(disabled), readOnly }),
          )}
        />
      ),
  });
  // Outside the tab order a confirming rating is a pointer affordance of a row that owns the keys, mounted once per
  // visible row. Native radio buttons keep click-to-rate and the focused draft keys without registering and measuring a
  // Base UI composite for every row.
  if (!focusable && isConfirm) {
    return (
      <div
        role="radiogroup"
        aria-label={label}
        aria-busy={busy || undefined}
        aria-disabled={disabled || undefined}
        aria-readonly={readOnly || undefined}
        data-density={densityProp}
        className={rootClassName}
        onBlur={onBlur}
        onPointerLeave={onPointerLeave}
      >
        {stars.map((star, index) => (
          <AnalyticsButton
            key={star}
            {...starProps(star)}
            component="StarRating"
            analytics={analytics}
            type="button"
            role="radio"
            tabIndex={-1}
            aria-checked={star === shown}
            onClick={() => confirm(star)}
            onKeyDown={(event) => {
              if (event.key === "Enter") {
                event.preventDefault();
                if (!isForeignEnter(event)) confirm(star);
                return;
              }
              const step = ARROW_STEPS[event.key];
              if (step === undefined || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
              event.preventDefault();
              event.stopPropagation();
              const next = (index + step + stars.length) % stars.length;
              setDraft(stars[next]!);
              const sibling = event.currentTarget.parentElement?.children[next];
              if (sibling instanceof HTMLElement) sibling.focus({ preventScroll: true });
            }}
          />
        ))}
      </div>
    );
  }
  return (
    <RadioGroup
      analytics={analytics}
      aria-label={label}
      aria-busy={busy || undefined}
      value={shown}
      disabled={disabled}
      readOnly={readOnly}
      data-density={densityProp}
      className={rootClassName}
      onValueChange={isConfirm ? (next: number) => setDraft(next) : onValueChange}
      onBlur={onBlur}
      onPointerLeave={onPointerLeave}
    >
      {stars.map((star) => (
        <Radio.Root
          key={star}
          value={star}
          nativeButton
          {...(focusable ? {} : { tabIndex: -1 })}
          {...(isConfirm && {
            // A click or Space confirms the star; Enter, which a radio ignores, confirms the focused draft. The click
            // skips Base UI's own selection, which would report the star as a draft after it was confirmed.
            onClick: (event) => {
              event.preventBaseUIHandler();
              confirm(star);
            },
            onKeyDown: (event) => {
              if (event.key === "Enter" && !isForeignEnter(event)) confirm(star);
            },
          })}
          render={<AnalyticsButton component="StarRating" type="button" />}
          {...starProps(star)}
        />
      ))}
    </RadioGroup>
  );
}
