import type { ReactElement } from "react";
import { ChevronDownIcon, ChevronUpIcon } from "lucide-react";
import { cn } from "../utils/cn.js";
import type { IconSlotLine } from "./IconSlot.js";

/**
 * The full-width bar that opens and closes the content below it, shared by `AccordionTrigger` and a `section`
 * `CollapsibleTrigger`. One line is as tall as a control, or a touch target at touch density; the padding that gives it
 * that height also surrounds a label of several lines, so the first line and the chevron stay level.
 */
const disclosureHeaderClassName =
  "group/disclosure relative flex w-full min-w-0 flex-1 items-start gap-2 border border-input bg-muted px-control-x py-[calc((max(var(--ag-control-h),var(--ag-target-min))-1cap)/2-1px)] text-start text-sm font-semibold text-foreground wrap-break-word transition-colors outline-none hover:not-data-disabled:underline focus-visible:border-focus focus-visible:ring-(length:--focus-extra) focus-visible:ring-focus focus-visible:ring-inset data-disabled:cursor-not-allowed data-disabled:opacity-50 control-text-trim";

/** The content under a disclosure header starts at the header's label, past the header's 1px border. */
const disclosureContentClassName = "min-w-0 px-[calc(var(--ag-control-x)+1px)] pt-3 pb-4";

interface IDisclosureChevronProps {
  /** At the header's trailing edge (`end`), or directly after its label (`inline`). */
  placement: "end" | "inline";
  /** The height of the label's first line, as on `IconSlot`. */
  line?: IconSlotLine;
}

/** Points down on a closed header and up on an open one, level with the label's first line. */
function DisclosureChevron({ placement, line = "cap" }: IDisclosureChevronProps): ReactElement {
  return (
    <span
      data-slot="accordion-trigger-icon-wrap"
      className={cn(
        "pointer-events-none inline-flex shrink-0 items-center text-muted-foreground",
        line === "cap" ? "h-[1cap]" : "h-[1lh]",
        placement === "end" && "ms-auto",
      )}
    >
      <ChevronDownIcon
        aria-hidden="true"
        data-slot="accordion-trigger-icon"
        className="size-4 shrink-0 group-aria-expanded/disclosure:hidden"
      />
      <ChevronUpIcon
        aria-hidden="true"
        data-slot="accordion-trigger-icon"
        className="hidden size-4 shrink-0 group-aria-expanded/disclosure:inline"
      />
    </span>
  );
}

export { DisclosureChevron, disclosureContentClassName, disclosureHeaderClassName };
