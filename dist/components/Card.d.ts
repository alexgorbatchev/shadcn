import type { IDensityProps } from "../density/types.js";
import type { ComponentProps, ReactElement } from "react";
import { type VariantProps } from "class-variance-authority";
declare const cardVariants: (props?: ({
    variant?: "default" | "hero" | null | undefined;
} & import("class-variance-authority/types").ClassProp) | undefined) => string;
type CardProps = ComponentProps<"div"> & VariantProps<typeof cardVariants> & {
    size?: "default" | "sm";
} & IDensityProps;
declare function Card({ density, className, size, variant, ...props }: CardProps): ReactElement;
type CardHeaderProps = ComponentProps<"div"> & IDensityProps & {
    /**
     * Moves the action onto its own row under the title when the title would get less than 14rem beside it, instead of
     * letting a long title and a wide action overflow a narrow card. The description then follows them on a row of its
     * own.
     */
    wrap?: boolean;
};
declare function CardHeader({ density, wrap, className, ...props }: CardHeaderProps): ReactElement;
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
