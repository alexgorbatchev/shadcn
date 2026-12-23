import type { IDensityProps } from "../density/types.js";
import type { ComponentProps, ReactElement } from "react";
import { type VariantProps } from "class-variance-authority";
import { Label } from "./Label.js";
type FieldSetProps = ComponentProps<"fieldset"> & IDensityProps;
declare function FieldSet({ density, className, ...props }: FieldSetProps): ReactElement;
type FieldLegendProps = ComponentProps<"legend"> & {
    variant?: "legend" | "label";
} & IDensityProps;
declare function FieldLegend({ density, className, variant, ...props }: FieldLegendProps): ReactElement;
type FieldGroupProps = ComponentProps<"div"> & IDensityProps & {
    columns?: 1 | 2;
};
declare function FieldGroup({ density, className, columns, ...props }: FieldGroupProps): ReactElement;
declare const fieldVariants: (props?: ({
    orientation?: "horizontal" | "vertical" | "responsive" | null | undefined;
} & import("class-variance-authority/types").ClassProp) | undefined) => string;
type FieldProps = ComponentProps<"div"> & VariantProps<typeof fieldVariants> & IDensityProps & {
    /** Stretch inside a flex container (for example, a fullscreen FormDialog holding a growing picker). */
    grow?: boolean;
};
declare function Field({ density, className, orientation, grow, ...props }: FieldProps): ReactElement;
type FieldContentProps = ComponentProps<"div"> & IDensityProps;
declare function FieldContent({ density, className, ...props }: FieldContentProps): ReactElement;
type FieldLabelProps = ComponentProps<typeof Label> & IDensityProps & {
    /**
     * Lets people select the label's text, for example to quote or copy an option's description. A click that ends a
     * drag selection inside the label then leaves its control alone; a plain click still activates it.
     */
    selectable?: boolean;
};
declare function FieldLabel({ density, className, selectable, onClick, ...props }: FieldLabelProps): ReactElement;
type FieldTitleProps = ComponentProps<"div"> & IDensityProps;
declare function FieldTitle({ density, className, children, ...props }: FieldTitleProps): ReactElement;
type FieldDescriptionProps = ComponentProps<"p"> & IDensityProps & {
    /** Line wrapping for horizontal/responsive fields: `"auto"` balances lines; `"normal"` uses full-width wrapping. */
    wrap?: "auto" | "normal";
};
declare function FieldDescription({ density, wrap, className, ...props }: FieldDescriptionProps): ReactElement;
type FieldSeparatorProps = ComponentProps<"div"> & IDensityProps & {
    /** Accent tone highlights section boundaries such as an unread divider using the primary color. */
    tone?: "default" | "accent";
};
declare function FieldSeparator({ density, tone, children, className, ...props }: FieldSeparatorProps): ReactElement;
type FieldErrorProps = ComponentProps<"div"> & {
    errors?: ReadonlyArray<{
        message?: string;
    } | undefined>;
} & IDensityProps;
declare function FieldError({ density, className, children, errors, ...props }: FieldErrorProps): ReactElement | null;
export { Field, FieldLabel, FieldDescription, FieldError, FieldGroup, FieldLegend, FieldSeparator, FieldSet, FieldContent, FieldTitle, };
