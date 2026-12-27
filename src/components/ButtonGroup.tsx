import type { IDensityProps } from "../density/types.js";
import { use, type ComponentProps, type ReactElement } from "react";
import { ButtonGroupOrientationContext } from "./ButtonGroupOrientationContext.js";
import { ButtonSizeContext } from "./ButtonSizeContext.js";
import type { ButtonSize } from "./buttonSize.js";
import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../utils/cn.js";
import { wrapControlText } from "../utils/wrapControlText.js";

import { Separator } from "./Separator.js";

const buttonGroupVariants = cva(
  [
    "flex w-fit items-stretch [--ag-target-inline:0px] *:focus-visible:relative *:focus-visible:z-10 has-[>[data-slot=button-group]]:gap-2 has-[select[aria-hidden=true]:last-child]:[&>[data-slot=select-trigger]:last-of-type]:rounded-e-sm [&>[data-slot=select-trigger]:not([class*='w-'])]:w-fit [&>input]:flex-1",
    // The outline crosses the shared seam. The background on either side separates it from a filled neighbour.
    "[&>[data-slot]:focus-visible:not([aria-invalid=true])]:outline-(length:--focus-line) [&>[data-slot]:focus-visible:not([aria-invalid=true])]:outline-solid [&>[data-slot]:focus-visible:not([aria-invalid=true])]:outline-focus [&>[data-slot]:focus-visible:not([aria-invalid=true])]:outline-offset-1",
    "[&>[data-slot]:focus-visible:not([aria-invalid=true]):not([data-variant=destructive])]:border-transparent",
    "[&>[data-slot]:focus-visible:not([aria-invalid=true])]:ring-4 [&>[data-slot]:focus-visible:not([aria-invalid=true])]:ring-background [&>[data-slot]:focus-visible:not([aria-invalid=true])]:ring-offset-0",
  ],
  {
    variants: {
      layout: {
        content: "",
        equal: "grid w-full grid-flow-col auto-cols-fr data-[orientation=vertical]:grid-flow-row",
      },
      orientation: {
        horizontal:
          "*:data-slot:rounded-e-none [&>[data-slot]:not(:has(~[data-slot]))]:rounded-e-sm! [&>[data-slot]~[data-slot]]:rounded-s-none [&>[data-slot]~[data-slot]]:border-s-0",
        vertical:
          "flex-col *:data-slot:rounded-b-none [&>[data-slot]:not(:has(~[data-slot]))]:rounded-b-sm! [&>[data-slot]~[data-slot]]:rounded-t-none [&>[data-slot]~[data-slot]]:border-t-0",
      },
    },
    defaultVariants: {
      orientation: "horizontal",
    },
  },
);

type ButtonGroupProps = ComponentProps<"div"> &
  VariantProps<typeof buttonGroupVariants> &
  IDensityProps & {
    /** One size for every Button inside that names none, so the group's buttons share one height. */
    size?: ButtonSize;
  };

function ButtonGroup({
  density,
  className,
  orientation,
  layout = "content",
  size,
  ...props
}: ButtonGroupProps): ReactElement {
  const group = (
    <ButtonGroupOrientationContext value={orientation ?? "horizontal"}>
      <div
        role="group"
        data-density={density}
        data-slot="button-group"
        data-orientation={orientation}
        className={cn(buttonGroupVariants({ orientation, layout }), className)}
        {...props}
      />
    </ButtonGroupOrientationContext>
  );
  return size ? <ButtonSizeContext value={size}>{group}</ButtonSizeContext> : group;
}

type ButtonGroupTextProps = useRender.ComponentProps<"div"> & IDensityProps;

function ButtonGroupText({ density, className, render, children, ...props }: ButtonGroupTextProps): ReactElement {
  return useRender({
    defaultTagName: "div",
    props: mergeProps<"div">(
      {
        className: cn(
          "flex min-h-control items-center justify-center gap-2 rounded-sm border bg-muted px-control-x text-sm font-medium [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 control-text-trim",
          className,
        ),
        children: wrapControlText(children),
      },
      props,
    ),
    render,
    state: {
      density,
      slot: "button-group-text",
    },
  });
}

function ButtonGroupSeparator({
  density,
  className,
  orientation,
  ...props
}: ComponentProps<typeof Separator>): ReactElement {
  const groupOrientation = use(ButtonGroupOrientationContext);
  return (
    <Separator
      data-density={density}
      data-slot="button-group-separator"
      orientation={orientation ?? (groupOrientation === "vertical" ? "horizontal" : "vertical")}
      className={(state) =>
        cn(
          "relative self-stretch bg-input data-[orientation=horizontal]:mx-px data-[orientation=horizontal]:w-auto data-[orientation=vertical]:my-px data-[orientation=vertical]:h-auto",
          typeof className === "function" ? className(state) : className,
        )
      }
      {...props}
    />
  );
}

export { ButtonGroup, ButtonGroupSeparator, ButtonGroupText, buttonGroupVariants };
