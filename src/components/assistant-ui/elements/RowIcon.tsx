import type { ComponentProps, JSX } from "react";
import { cn } from "../../../utils/cn.js";

type RowIconProps = ComponentProps<"span"> & {
  /** Text size of the first line beside the icon, when the row itself does not set it. */
  text?: "inherit" | "sm" | "base" | "lg";
};

const TEXT_CLASSES = { inherit: "", sm: "text-sm", base: "text-base", lg: "text-lg" } as const;

/**
 * Centres an icon or state marker on the first line of the text beside it, however many lines follow. Place it in a row
 * with `items-start`, or `items-baseline` when the row mixes text sizes.
 */
export function RowIcon({ text = "inherit", className, children, ...props }: RowIconProps): JSX.Element {
  return (
    <span
      data-testid="RowIcon"
      data-slot="row-icon"
      className={cn(
        // The preserved space gives the box a text baseline, which `items-baseline` rows align.
        "inline-flex h-[1lh] w-4 shrink-0 items-center justify-center before:w-0 before:whitespace-pre before:content-['_'] [&_svg]:shrink-0",
        TEXT_CLASSES[text],
        className,
      )}
      {...props}
    >
      {children}
    </span>
  );
}
