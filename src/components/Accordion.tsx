import type { IAnalyticsProps } from "../analytics/types.js";
import { useAnalyticsCallback } from "../hooks/useAnalyticsCallback.js";
import type { IDensityProps } from "../density/types.js";
import type { ReactElement } from "react";
import { Accordion as AccordionPrimitive } from "@base-ui/react/accordion";
import { cn } from "../utils/cn.js";
import { wrapControlText } from "../utils/wrapControlText.js";
import { DisclosureChevron, disclosureContentClassName, disclosureHeaderClassName } from "./DisclosureHeader.js";
import type { IconSlotLine } from "./IconSlot.js";

type AccordionProps = IAnalyticsProps & AccordionPrimitive.Root.Props & IDensityProps;

function Accordion({ analytics, density, className, ...props }: AccordionProps): ReactElement {
  const trackedOnValueChange = useAnalyticsCallback(
    "Accordion",
    analytics,
    { name: "ui.change-request" },
    props.onValueChange,
  );

  return (
    <AccordionPrimitive.Root
      data-density={density}
      data-slot="accordion"
      className={(state) => cn("flex w-full flex-col", typeof className === "function" ? className(state) : className)}
      {...props}
      onValueChange={trackedOnValueChange}
    />
  );
}

type AccordionItemProps = AccordionPrimitive.Item.Props & IDensityProps;

function AccordionItem({ density, className, ...props }: AccordionItemProps): ReactElement {
  return (
    <AccordionPrimitive.Item
      data-density={density}
      data-slot="accordion-item"
      className={(state) =>
        cn("min-w-0 not-last:border-b", typeof className === "function" ? className(state) : className)
      }
      {...props}
    />
  );
}

type AccordionTriggerProps = AccordionPrimitive.Trigger.Props &
  IDensityProps & {
    /**
     * Where the chevron sits: at the row's trailing edge (`end`, the default), or directly after the label (`inline`),
     * so on a wide row it stays beside the words it expands instead of hundreds of pixels away.
     */
    chevronPlacement?: "end" | "inline";
    /**
     * The first line of the label: its capitals (`cap`, the default), which suits text, or a whole line of 20px (`text`)
     * for a layout of your own, such as a grid with a title and a date, whose lines keep their full height.
     */
    line?: IconSlotLine;
  };

function AccordionTrigger({
  density,
  className,
  children,
  chevronPlacement = "end",
  line = "cap",
  ...props
}: AccordionTriggerProps): ReactElement {
  return (
    <AccordionPrimitive.Header className="flex min-w-0">
      <AccordionPrimitive.Trigger
        data-density={density}
        data-slot="accordion-trigger"
        data-chevron-placement={chevronPlacement}
        className={(state) =>
          cn(disclosureHeaderClassName, typeof className === "function" ? className(state) : className)
        }
        {...props}
      >
        {wrapControlText(children)}
        <DisclosureChevron placement={chevronPlacement} line={line} />
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  );
}

type AccordionContentProps = AccordionPrimitive.Panel.Props & IDensityProps;

function AccordionContent({ density, className, children, ...props }: AccordionContentProps): ReactElement {
  return (
    <AccordionPrimitive.Panel
      data-density={density}
      data-slot="accordion-content"
      className={(state) =>
        cn(
          "h-(--accordion-panel-height) overflow-hidden text-sm transition-[height] duration-200 ease-out data-ending-style:h-0 data-starting-style:h-0",
          typeof className === "function" ? className(state) : className,
        )
      }
      {...props}
    >
      <div
        className={cn(
          disclosureContentClassName,
          "[&_a]:underline [&_a]:underline-offset-3 [&_a]:hover:text-foreground [&>p:not(:last-child)]:mb-4",
        )}
      >
        {children}
      </div>
    </AccordionPrimitive.Panel>
  );
}

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent };
