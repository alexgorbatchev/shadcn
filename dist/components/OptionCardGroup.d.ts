import type { IAnalyticsProps } from "../analytics/types.js";
import type { IDensityProps } from "../density/types.js";
import { type ReactElement, type ReactNode } from "react";
import { Checkbox as CheckboxPrimitive } from "@base-ui/react/checkbox";
import { CheckboxGroup as CheckboxGroupPrimitive } from "@base-ui/react/checkbox-group";
import { Radio as RadioPrimitive } from "@base-ui/react/radio";
import { RadioGroup as RadioGroupPrimitive } from "@base-ui/react/radio-group";
/**
 * How a group places its cards: `stack` (the default) puts one card per row; `row` puts cards side by side in equal
 * columns at least 14rem wide, as many as the group's width fits, so options with images can be compared at a glance.
 */
type OptionCardGroupLayout = "stack" | "row";
interface IOptionCardGroupLayoutProps {
    layout?: OptionCardGroupLayout;
}
type OptionCardGroupProps = IAnalyticsProps & RadioGroupPrimitive.Props & IDensityProps & IOptionCardGroupLayoutProps;
/**
 * A single-choice group of option cards. Each card is a radio: arrow keys move the selection between cards, Space
 * selects the focused card, and `name`, `required` and `form` take part in native form submission and validation.
 */
declare function OptionCardGroup({ analytics, density, layout, className, ...props }: OptionCardGroupProps): ReactElement;
type OptionCheckboxGroupProps = IAnalyticsProps & CheckboxGroupPrimitive.Props & IDensityProps & IOptionCardGroupLayoutProps;
/**
 * A multiple-choice group of option cards, laid out like `OptionCardGroup`. Each card is a checkbox: Tab moves between
 * cards and Space toggles the focused one. `value` lists the checked cards' values.
 */
declare function OptionCheckboxGroup({ analytics, density, layout, className, ...props }: OptionCheckboxGroupProps): ReactElement;
interface IOptionCardContentProps {
    /** The option's name, shown in bold and used as its accessible name. */
    label: ReactNode;
    /** A short explanation shown below the label, such as the option's trade-off. */
    description?: ReactNode;
    /**
     * Folds the description after this many lines, with a More button that shows the rest for good: once unfolded, the
     * description stays open and the button goes away. The button sits inside the card's border but outside the card's
     * control, so pressing it never changes the choice.
     */
    descriptionLines?: number;
    /** Marks the option the author recommends with a tag after its label and a tinted border. */
    recommended?: boolean;
    /** Text of the recommended tag. */
    recommendedLabel?: ReactNode;
    /** Why the author recommends this option, shown after its description under a "Why" label. */
    reason?: ReactNode;
    /** A picture of the option shown above its label, such as a screenshot of a design choice. */
    image?: ReactNode;
    /**
     * An optional short identifier beside the card's radio mark or checkbox. Cards carry no letter by default: the mark
     * leads the card, and readers took letters for numbering written by the author.
     */
    marker?: ReactNode;
}
interface IOptionCardSpanProps {
    /**
     * How many columns the card occupies in a `layout="row"` group: `auto` (the default) takes one column; `full`
     * spans the entire row, for a trailing text-only option such as "Something else" below image cards.
     */
    span?: "auto" | "full";
}
type OptionCardProps = Omit<RadioPrimitive.Root.Props, "children"> & IDensityProps & IOptionCardContentProps & IOptionCardSpanProps;
/**
 * One option of an `OptionCardGroup`: a bordered card with a leading radio mark and letter, a bold label and a muted
 * description. The radio mark shows the choice by shape as well as colour, and sets single choice apart from an
 * `OptionCheckboxCard`'s checkbox.
 */
declare function OptionCard({ label, description, descriptionLines, recommended, recommendedLabel, reason, image, marker, span, density, className, ...props }: OptionCardProps): ReactElement;
type OptionCheckboxCardProps = Omit<CheckboxPrimitive.Root.Props, "children"> & IDensityProps & IOptionCardContentProps & IOptionCardSpanProps;
/**
 * One option of an `OptionCheckboxGroup`: the same card as `OptionCard`, with a checkbox in the leading column so the
 * group reads as "choose any".
 */
declare function OptionCheckboxCard({ label, description, descriptionLines, recommended, recommendedLabel, reason, image, span, density, className, ...props }: OptionCheckboxCardProps): ReactElement;
export { OptionCardGroup, OptionCard, OptionCheckboxGroup, OptionCheckboxCard };
export type { OptionCardGroupProps, OptionCardProps, OptionCheckboxGroupProps, OptionCheckboxCardProps };
