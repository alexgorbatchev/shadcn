import type { IDensityProps } from "../density/types.js";
import type { ComponentProps, ReactElement } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { mergeProps } from "@base-ui/react/merge-props";
import { cn } from "../utils/cn.js";
import { wrapControlText } from "../utils/wrapControlText.js";

import { Button } from "./Button.js";
import { Input } from "./Input.js";
import { Textarea } from "./Textarea.js";

type InputGroupProps = ComponentProps<"div"> & IDensityProps;

function InputGroup({ density, className, ...props }: InputGroupProps): ReactElement {
  return (
    <div
      data-density={density}
      data-slot="input-group"
      role="group"
      className={cn(
        "group/input-group relative flex [--inner:max(14px,calc(var(--ag-control-h)-8px))] [--inset:calc((var(--ag-control-h)-2px-var(--inner))/2)] h-control-frame w-full min-w-0 items-center rounded-sm border border-input bg-field transition-colors outline-none in-data-[slot=combobox-content]:focus-within:border-inherit in-data-[slot=combobox-content]:focus-within:ring-0 has-[[data-slot=input-group-control]:disabled]:border-dashed has-[[data-slot=input-group-control]:disabled]:border-muted-foreground has-[[data-slot=input-group-control]:disabled]:bg-transparent has-[[data-slot=input-group-control][readonly]:not(:disabled)]:bg-muted has-[[data-slot=input-group-control][readonly]:not(:disabled,:focus-visible,[aria-invalid=true])]:border-border has-[[data-slot=input-group-control]:focus-visible]:not-has-[[data-slot][aria-invalid=true]]:border-focus has-[[data-slot=input-group-control]:focus-visible]:not-has-[[data-slot][aria-invalid=true]]:ring-(length:--focus-extra) has-[[data-slot=input-group-control]:focus-visible]:ring-focus has-[[data-slot][aria-invalid=true]]:border-destructive has-[[data-slot][aria-invalid=true]]:has-[[data-slot=input-group-control]:focus-visible]:field-error-focus has-[>[data-align=block-end]]:h-auto has-[>[data-align=block-end]]:flex-col has-[>[data-align=block-start]]:h-auto has-[>[data-align=block-start]]:flex-col has-[>textarea]:h-auto has-[>[data-align=block-end]]:[&>input]:pt-3 has-[>[data-align=block-start]]:[&>input]:pb-3 has-[>[data-align=inline-end]]:[&>input]:pe-1.5 has-[>[data-align=inline-start]]:[&>input]:ps-1.5",
        className,
      )}
      {...props}
    />
  );
}

const inputGroupAddonVariants = cva(
  "flex cursor-text items-center justify-center gap-2 text-sm font-medium text-muted-foreground select-none [&>kbd]:rounded-sm [&>svg:not([class*='size-'])]:size-[min(1rem,16px)] control-text-trim [&>a[href]]:[text-box:normal]",
  {
    variants: {
      align: {
        "inline-start":
          "[--button-h:var(--inner)] [--button-radius:var(--ag-radius-xs)] [--button-x:8px] order-first self-stretch ps-control-x has-[>svg:first-child]:ps-control-icon-x has-[>button]:ps-(--inset) has-[>kbd]:ms-[-0.15rem]",
        "inline-end":
          "[--button-h:var(--inner)] [--button-radius:var(--ag-radius-xs)] [--button-x:8px] order-last self-stretch pe-control-x has-[>svg:last-child]:pe-control-icon-x has-[>button]:pe-(--inset) has-[>kbd]:me-[-0.15rem]",
        "block-start":
          "order-first w-full justify-start px-control-x pt-2 pb-1.5 group-has-[>input]/input-group:pt-2 [.border-b]:pb-2",
        "block-end":
          "order-last w-full justify-start px-control-x pt-1.5 pb-2 group-has-[>input]/input-group:pb-2 [.border-t]:pt-2",
      },
    },
    defaultVariants: {
      align: "inline-start",
    },
  },
);

type InputGroupAddonProps = ComponentProps<"div"> & VariantProps<typeof inputGroupAddonVariants> & IDensityProps;

function InputGroupAddon({
  density,
  className,
  align = "inline-start",
  children,
  ...props
}: InputGroupAddonProps): ReactElement {
  return (
    <div
      role="group"
      data-density={density}
      data-slot="input-group-addon"
      data-align={align}
      className={cn(inputGroupAddonVariants({ align }), className)}
      {...mergeProps<"div">(
        {
          onClick(event) {
            if (
              event.defaultPrevented ||
              !(event.target instanceof Node) ||
              !event.currentTarget.contains(event.target) ||
              (event.target instanceof Element && event.target.closest("button, a[href], input, textarea, select"))
            ) {
              return;
            }
            event.currentTarget.parentElement
              ?.querySelector<HTMLInputElement | HTMLTextAreaElement>(
                "input[data-slot=input-group-control], textarea[data-slot=input-group-control]",
              )
              ?.focus();
          },
        },
        props,
      )}
    >
      {wrapControlText(children)}
    </div>
  );
}

// Beside a one-line field a button keeps the same small gap to the field's frame on every side. The addon sizes it
// through variables, so a height or radius in the button's own className still wins.
const inputGroupButtonVariants = cva(
  "flex items-center gap-2 text-sm shadow-none rounded-[var(--button-radius,var(--ag-radius-sm))] [&>svg:not([class*='size-'])]:max-h-[calc(var(--button-h,24px)-4px)] [&>svg:not([class*='size-'])]:max-w-[calc(var(--button-h,24px)-4px)]",
  {
    variants: {
      size: {
        xs: "h-[var(--button-h,calc(var(--ag-control-h)-4px))] gap-1 px-1.5 [&>svg:not([class*='size-'])]:size-[min(0.875rem,14px)]",
        sm: "h-[var(--button-h,calc(var(--ag-control-h)-2px))] px-[var(--button-x,var(--ag-control-x))]",
        "icon-xs": "size-[var(--button-h,calc(var(--ag-control-h)-4px))] p-0 has-[>svg]:p-0",
        "icon-sm": "size-[var(--button-h,calc(var(--ag-control-h)-2px))] p-0 has-[>svg]:p-0",
      },
    },
    defaultVariants: {
      size: "xs",
    },
  },
);

type InputGroupButtonProps = Omit<ComponentProps<typeof Button>, "size" | "type"> &
  VariantProps<typeof inputGroupButtonVariants> & {
    type?: "button" | "submit" | "reset";
  } & IDensityProps;

function InputGroupButton({
  density,
  className,
  type = "button",
  variant = "ghost",
  size = "xs",
  ...props
}: InputGroupButtonProps): ReactElement {
  return (
    <Button
      density={density}
      type={type}
      size={size}
      variant={variant}
      className={(state) =>
        cn(
          inputGroupButtonVariants({ size }),
          // The addon's muted text would make a usable text button look disabled.
          variant === "ghost" && !size?.startsWith("icon") && "text-foreground",
          typeof className === "function" ? className(state) : className,
        )
      }
      {...props}
    />
  );
}

type InputGroupTextProps = ComponentProps<"span"> & IDensityProps;

function InputGroupText({ density, className, children, ...props }: InputGroupTextProps): ReactElement {
  return (
    <span
      data-density={density}
      className={cn(
        "flex items-center gap-2 text-sm text-muted-foreground [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-[min(1rem,16px)] control-text-trim",
        className,
      )}
      {...props}
    >
      {wrapControlText(children)}
    </span>
  );
}

type InputGroupInputProps = ComponentProps<typeof Input>;

function InputGroupInput({ density, className, ...props }: InputGroupInputProps): ReactElement {
  return (
    <Input
      density={density}
      data-slot="input-group-control"
      className={(state) =>
        cn(
          // Browser spinners would be a second, foreign kind of button inside the group.
          "flex-1 [appearance:textfield] rounded-none border-0 bg-transparent shadow-none [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none ring-0 focus-visible:not-aria-invalid:ring-0 [&[readonly]:not(:disabled)]:bg-transparent",
          typeof className === "function" ? className(state) : className,
        )
      }
      {...props}
    />
  );
}

type InputGroupTextareaProps = ComponentProps<typeof Textarea>;

function InputGroupTextarea({ density, className, ...props }: InputGroupTextareaProps): ReactElement {
  return (
    <Textarea
      density={density}
      data-slot="input-group-control"
      className={cn(
        "flex-1 resize-none rounded-none border-0 bg-transparent py-2 shadow-none ring-0 focus-visible:not-aria-invalid:ring-0 [&[readonly]:not(:disabled)]:bg-transparent",
        className,
      )}
      {...props}
    />
  );
}

export { InputGroup, InputGroupAddon, InputGroupButton, InputGroupText, InputGroupInput, InputGroupTextarea };
