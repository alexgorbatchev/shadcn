import type { IAnalyticsProps } from "../analytics/types.js";
import { useAnalyticsCallback } from "../hooks/useAnalyticsCallback.js";
import type { IDensityProps } from "../density/types.js";
import type { ReactElement } from "react";
import { Accordion as AccordionPrimitive } from "@base-ui/react/accordion";
import { cn } from "../utils/cn.js";
import { wrapControlText } from "../utils/wrapControlText.js";
import { ChevronDownIcon, ChevronUpIcon } from "lucide-react";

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
  };

function AccordionTrigger({
  density,
  className,
  children,
  chevronPlacement = "end",
  ...props
}: AccordionTriggerProps): ReactElement {
  return (
    <AccordionPrimitive.Header className="flex min-w-0">
      <AccordionPrimitive.Trigger
        data-density={density}
        data-slot="accordion-trigger"
        data-chevron-placement={chevronPlacement}
        className={(state) =>
          cn(
            "group/accordion-trigger relative flex min-w-0 flex-1 items-start border border-transparent bg-muted px-control-x py-2.5 text-start text-sm font-semibold text-foreground wrap-break-word transition-colors outline-none hover:not-data-disabled:underline focus-visible:border-ring focus-visible:ring-1 focus-visible:ring-ring focus-visible:ring-inset data-disabled:cursor-not-allowed data-disabled:opacity-50 control-text-trim **:data-[slot=accordion-trigger-icon]:size-4 **:data-[slot=accordion-trigger-icon]:text-muted-foreground",
            chevronPlacement === "end" ? "justify-between" : "justify-start gap-2",
            typeof className === "function" ? className(state) : className,
          )
        }
        {...props}
      >
        {wrapControlText(children)}
        <span
          data-slot="accordion-trigger-icon-wrap"
          className={cn(
            "pointer-events-none inline-flex h-[1cap] shrink-0 items-center",
            chevronPlacement === "end" && "ms-auto",
          )}
        >
          <ChevronDownIcon
            data-slot="accordion-trigger-icon"
            className="pointer-events-none shrink-0 group-aria-expanded/accordion-trigger:hidden"
          />
          <ChevronUpIcon
            data-slot="accordion-trigger-icon"
            className="pointer-events-none hidden shrink-0 group-aria-expanded/accordion-trigger:inline"
          />
        </span>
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
      <div className="min-w-0 px-[calc(var(--ag-control-x)+1px)] pt-3 pb-4 [&_a]:underline [&_a]:underline-offset-3 [&_a]:hover:text-foreground [&>p:not(:last-child)]:mb-4">
        {children}
      </div>
    </AccordionPrimitive.Panel>
  );
}

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent };
