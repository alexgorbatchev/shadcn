import type { ComponentProps, ReactElement, ReactNode } from "react";
import { cn } from "../../../utils/cn.js";
import { Button } from "../../Button.js";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "../../Tooltip.js";
interface ITooltipIconButtonProps extends ComponentProps<typeof Button> {
  children: ReactNode;
  tooltip: string;
  side?: "top" | "bottom" | "left" | "right";
}
export function TooltipIconButton({
  children,
  tooltip,
  side = "bottom",
  variant = "ghost",
  className,
  ...props
}: ITooltipIconButtonProps): ReactElement {
  return (
    <TooltipProvider delay={0}>
      <Tooltip>
        <TooltipTrigger
          render={
            <Button
              variant={variant}
              size="icon"
              aria-label={tooltip}
              {...props}
              className={(state) =>
                cn(
                  "[--icon-button-hover:color-mix(in_srgb,var(--foreground)_12%,transparent)] enabled:not-data-disabled:cursor-pointer enabled:not-data-disabled:[&:hover]:bg-[linear-gradient(var(--icon-button-hover),var(--icon-button-hover))] aria-pressed:bg-accent",
                  variant === "ghost" && "data-disabled:border-solid data-disabled:border-transparent",
                  typeof className === "function" ? className(state) : className,
                )
              }
            />
          }
        >
          {children}
        </TooltipTrigger>
        <TooltipContent side={side}>{tooltip}</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
