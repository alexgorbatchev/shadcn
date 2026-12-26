import type { ComponentProps, ReactElement } from "react";
import type { IDensityProps } from "../density/types.js";
import { cn } from "../utils/cn.js";

type IconSlotLine = "text" | "cap";
type IconSlotTextSize = "inherit" | "sm" | "base" | "lg";

type IconSlotProps = ComponentProps<"span"> &
  IDensityProps & {
    /** Text size of the first line beside the icon, when the row itself does not set it. */
    text?: IconSlotTextSize;
    /**
     * The height of the slot, which matches the box of the text beside it: a whole line (`text`, the default), or the
     * capitals of one line (`cap`) beside text with `text-trim-cap` or `control-text-trim`.
     */
    line?: IconSlotLine;
    /** As wide as the icon. By default a slot of a whole line is 16px wide, so icons of different sizes form a column. */
    fit?: boolean;
    /** Fades the icon in and out while work it stands for runs, such as saving. With reduced motion it stays dimmed. */
    pulse?: boolean;
  };

const TEXT_CLASSES: Record<IconSlotTextSize, string> = {
  inherit: "",
  sm: "text-sm",
  base: "text-base",
  lg: "text-lg",
};

const LINE_CLASSES: Record<IconSlotLine, string> = {
  // The preserved space gives the box a text baseline, which `items-baseline` rows and running text align.
  text: "h-[1lh] before:w-0 before:whitespace-pre before:content-['_']",
  cap: "h-[1cap]",
};

/**
 * Centres an icon or state marker on the first line of the text beside it, however many lines follow. `IconText` places
 * its icons with it. Use it directly in a row or grid with more columns than an icon and a text, with `items-start`, or
 * `items-baseline` when the row mixes text sizes.
 */
function IconSlot({
  text = "inherit",
  line = "text",
  fit = false,
  pulse = false,
  density,
  className,
  ...props
}: IconSlotProps): ReactElement {
  return (
    <span
      data-slot="icon-slot"
      data-density={density}
      data-pulse={pulse ? "" : undefined}
      className={cn(
        "inline-flex shrink-0 items-center justify-center [&_svg]:shrink-0",
        LINE_CLASSES[line],
        line === "text" && !fit && "w-4",
        pulse && "animate-pulse motion-reduce:animate-none motion-reduce:opacity-50",
        TEXT_CLASSES[text],
        className,
      )}
      {...props}
    />
  );
}

export { IconSlot };
export type { IconSlotLine, IconSlotProps, IconSlotTextSize };
