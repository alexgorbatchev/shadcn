import type { IAnalyticsProps } from "../analytics/types.js";
import type { IDensityProps } from "../density/types.js";
import type { ReactElement } from "react";
import { Accordion as AccordionPrimitive } from "@base-ui/react/accordion";
import type { IconSlotLine } from "./IconSlot.js";
type AccordionProps = IAnalyticsProps & AccordionPrimitive.Root.Props & IDensityProps;
declare function Accordion({ analytics, density, className, ...props }: AccordionProps): ReactElement;
type AccordionItemProps = AccordionPrimitive.Item.Props & IDensityProps;
declare function AccordionItem({ density, className, ...props }: AccordionItemProps): ReactElement;
type AccordionTriggerProps = AccordionPrimitive.Trigger.Props & IDensityProps & {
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
declare function AccordionTrigger({ density, className, children, chevronPlacement, line, ...props }: AccordionTriggerProps): ReactElement;
type AccordionContentProps = AccordionPrimitive.Panel.Props & IDensityProps;
declare function AccordionContent({ density, className, children, ...props }: AccordionContentProps): ReactElement;
export { Accordion, AccordionItem, AccordionTrigger, AccordionContent };
