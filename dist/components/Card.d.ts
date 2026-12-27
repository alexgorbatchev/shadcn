import type { IDensityProps } from "../density/types.js";
import { type ComponentProps, type ReactElement } from "react";
import { type VariantProps } from "class-variance-authority";
declare const cardVariants: (props?: ({
    variant?: "default" | "hero" | null | undefined;
} & import("class-variance-authority/types").ClassProp) | undefined) => string;
type CardProps = ComponentProps<"div"> & VariantProps<typeof cardVariants> & {
    size?: "default" | "sm";
} & IDensityProps;
/**
 * Framed container for grouped content (`CardHeader`, `CardContent`, `CardFooter`). Placing an `Alert` directly as the
 * first or last child renders it as a flush tinted header or footer strip aligned with the card's horizontal padding.
 */
declare function Card({ density, className, size, variant, ...props }: CardProps): ReactElement;
type CardHeaderProps = ComponentProps<"div"> & IDensityProps & {
    /**
     * Moves the action onto its own row under the title and description when they would get less than 14rem beside it,
     * instead of letting a long title and a wide action overflow a narrow card. Pass `CardAction` as a direct child.
     */
    wrap?: boolean;
};
declare function CardHeader({ density, wrap, className, children, ...props }: CardHeaderProps): ReactElement;
type CardTitleProps = ComponentProps<"div"> & IDensityProps & {
    /**
     * `default` titles an app's own card. `lg` is the subheading step, larger and bolder than body text and smaller than
     * a page title, for cards in rendered documents whose title heads the content under it.
     */
    size?: "default" | "lg";
};
declare function CardTitle({ density, size, className, ...props }: CardTitleProps): ReactElement;
type CardDescriptionProps = ComponentProps<"div"> & IDensityProps;
declare function CardDescription({ density, className, ...props }: CardDescriptionProps): ReactElement;
type CardActionProps = ComponentProps<"div"> & IDensityProps;
declare function CardAction({ density, className, ...props }: CardActionProps): ReactElement;
type CardContentProps = ComponentProps<"div"> & IDensityProps;
declare function CardContent({ density, className, ...props }: CardContentProps): ReactElement;
type CardFooterProps = ComponentProps<"div"> & IDensityProps;
declare function CardFooter({ density, className, ...props }: CardFooterProps): ReactElement;
export { Card, CardHeader, CardFooter, CardTitle, CardAction, CardDescription, CardContent };
