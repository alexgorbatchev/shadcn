import type { IAnalyticsProps } from "../analytics/types.js";
import type { Density, IDensityProps } from "../density/types.js";
import type { ReactElement } from "react";
import type { VariantProps } from "class-variance-authority";
import { useRender } from "@base-ui/react/use-render";
import { buttonVariants } from "./Button.js";
type ButtonLinkState = {
    slot: "button-link";
    density?: Density;
};
type ButtonLinkProps = IAnalyticsProps & useRender.ComponentProps<"a", ButtonLinkState> & VariantProps<typeof buttonVariants> & IDensityProps;
declare function ButtonLink({ analytics, density, className, variant, size, align, truncate, fullWidth, render, children, ...props }: ButtonLinkProps): ReactElement;
export { ButtonLink };
