import type { JSX } from "react";
import { ChevronDownIcon, ChevronRightIcon } from "lucide-react";
import { cn } from "../../../utils/cn.js";

interface ITriggerChevronProps {
  /** Where the chevron points while its panel is closed: `end` turns down when open, `down` turns up. */
  closed?: "end" | "down";
}

/** Shows whether the enclosing `group/trigger` button's panel is open, from that button's `aria-expanded`. */
export function TriggerChevron({ closed = "end" }: ITriggerChevronProps): JSX.Element {
  const Glyph = closed === "end" ? ChevronRightIcon : ChevronDownIcon;
  return (
    <Glyph
      data-testid="TriggerChevron"
      data-slot="trigger-chevron"
      aria-hidden="true"
      className={cn(
        "size-4 shrink-0 transition-transform motion-reduce:transition-none",
        closed === "end"
          ? "rtl:rotate-180 group-aria-expanded/trigger:rotate-90 rtl:group-aria-expanded/trigger:rotate-90"
          : "group-aria-expanded/trigger:rotate-180",
      )}
    />
  );
}
