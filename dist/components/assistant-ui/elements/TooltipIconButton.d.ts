import type { ComponentProps, ReactElement, ReactNode } from "react";
import { Button } from "../../Button.js";
interface ITooltipIconButtonProps extends ComponentProps<typeof Button> {
    children: ReactNode;
    tooltip: string;
    side?: "top" | "bottom" | "left" | "right";
}
export declare function TooltipIconButton({ children, tooltip, side, variant, className, ...props }: ITooltipIconButtonProps): ReactElement;
export {};
