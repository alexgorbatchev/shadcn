import type { IDensityProps } from "../density/types.js";
import { type ComponentProps, type ReactElement } from "react";
import type { ButtonSize } from "./buttonSize.js";
import { useRender } from "@base-ui/react/use-render";
import { type VariantProps } from "class-variance-authority";
import { Separator } from "./Separator.js";
declare const buttonGroupVariants: (props?: ({
    layout?: "content" | "equal" | null | undefined;
    orientation?: "horizontal" | "vertical" | null | undefined;
} & import("class-variance-authority/types").ClassProp) | undefined) => string;
type ButtonGroupProps = ComponentProps<"div"> & VariantProps<typeof buttonGroupVariants> & IDensityProps & {
    /** One size for every Button inside that names none, so the group's buttons share one height. */
    size?: ButtonSize;
};
declare function ButtonGroup({ density, className, orientation, layout, size, ...props }: ButtonGroupProps): ReactElement;
type ButtonGroupTextProps = useRender.ComponentProps<"div"> & IDensityProps;
declare function ButtonGroupText({ density, className, render, children, ...props }: ButtonGroupTextProps): ReactElement;
declare function ButtonGroupSeparator({ density, className, orientation, ...props }: ComponentProps<typeof Separator>): ReactElement;
export { ButtonGroup, ButtonGroupSeparator, ButtonGroupText, buttonGroupVariants };
