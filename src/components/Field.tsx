"use client";

import type { IDensityProps } from "../density/types.js";
import type { ComponentProps, ReactElement } from "react";
import { useMemo } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../utils/cn.js";
import { wrapControlText } from "../utils/wrapControlText.js";

import { choiceLabelCardClasses } from "./choiceClasses.js";
import { Label } from "./Label.js";
import { Separator } from "./Separator.js";

type FieldSetProps = ComponentProps<"fieldset"> & IDensityProps;

function FieldSet({ density, className, ...props }: FieldSetProps): ReactElement {
  return (
    <fieldset
      data-density={density}
      data-slot="field-set"
      className={cn(
        "flex flex-col gap-panel has-[>[data-slot=checkbox-group]]:gap-3 has-[>[data-slot=radio-group]]:gap-3",
        className,
      )}
      {...props}
    />
  );
}

type FieldLegendProps = ComponentProps<"legend"> & { variant?: "legend" | "label" } & IDensityProps;

function FieldLegend({ density, className, variant = "legend", ...props }: FieldLegendProps): ReactElement {
  return (
    <legend
      data-density={density}
      data-slot="field-legend"
      data-variant={variant}
      className={cn("mb-1.5 font-medium data-[variant=label]:text-sm data-[variant=legend]:text-base", className)}
      {...props}
    />
  );
}

type FieldGroupProps = ComponentProps<"div"> & IDensityProps & { columns?: 1 | 2 };

function FieldGroup({ density, className, columns = 1, ...props }: FieldGroupProps): ReactElement {
  return (
    <div
      data-density={density}
      data-slot="field-group"
      className={cn(
        "group/field-group @container/field-group w-full gap-field-gap data-[slot=checkbox-group]:gap-3 *:data-[slot=field-group]:gap-panel",
        columns === 2 ? "grid grid-cols-1 sm:grid-cols-2" : "flex flex-col",
        className,
      )}
      {...props}
    />
  );
}

const fieldVariants = cva(
  "group/field flex w-full gap-x-2 gap-y-[min(8px,calc(var(--ag-field-gap)-8px))] data-[invalid=true]:text-destructive",
  {
    variants: {
      orientation: {
        vertical: "flex-col [&>:where(:not([role=checkbox],[role=radio],[role=switch],.sr-only))]:w-full",
        // A choice control's own baseline puts its middle on the capitals of its label's first line.
        horizontal:
          "flex-row items-center not-has-[>:is([role=checkbox],[role=radio],[role=switch])]:has-[>[data-slot=field-content]]:items-start has-[>:is([role=checkbox],[role=radio],[role=switch])]:items-baseline *:data-[slot=field-label]:min-w-min *:data-[slot=field-label]:flex-auto",
        responsive:
          "flex-col [&>:where(:not([role=checkbox],[role=radio],[role=switch],.sr-only))]:w-full @md/field-group:flex-row @md/field-group:items-center @md/field-group:[&>:where(:not([role=checkbox],[role=radio],[role=switch],.sr-only))]:w-auto @md/field-group:not-has-[>:is([role=checkbox],[role=radio],[role=switch])]:has-[>[data-slot=field-content]]:items-start @md/field-group:has-[>:is([role=checkbox],[role=radio],[role=switch])]:items-baseline @md/field-group:*:data-[slot=field-label]:min-w-min @md/field-group:*:data-[slot=field-label]:flex-auto",
      },
    },
    defaultVariants: {
      orientation: "vertical",
    },
  },
);

type FieldProps = ComponentProps<"div"> &
  VariantProps<typeof fieldVariants> &
  IDensityProps & {
    /** Stretch inside a flex container (for example, a fullscreen FormDialog holding a growing picker). */
    grow?: boolean;
  };

function Field({ density, className, orientation = "vertical", grow = false, ...props }: FieldProps): ReactElement {
  return (
    <div
      role="group"
      data-density={density}
      data-slot="field"
      data-orientation={orientation}
      className={cn(fieldVariants({ orientation }), grow && "min-h-0 flex-1", className)}
      {...props}
    />
  );
}

type FieldContentProps = ComponentProps<"div"> & IDensityProps;

function FieldContent({ density, className, ...props }: FieldContentProps): ReactElement {
  return (
    <div
      data-density={density}
      data-slot="field-content"
      className={cn("group/field-content flex flex-1 flex-col gap-0.5 leading-snug", className)}
      {...props}
    />
  );
}

type FieldLabelProps = ComponentProps<typeof Label> &
  IDensityProps & {
    /**
     * Lets people select the label's text, for example to quote or copy an option's description. A click that ends a
     * drag selection inside the label then leaves its control alone; a plain click still activates it.
     */
    selectable?: boolean;
  };

/** Whether the document holds a non-empty text selection that touches the given element. */
function hasSelectionWithin(element: HTMLElement): boolean {
  const selection = element.ownerDocument.getSelection();
  if (!selection || selection.isCollapsed || selection.rangeCount === 0) return false;
  return selection.getRangeAt(0).intersectsNode(element);
}

function FieldLabel({ density, className, selectable = false, onClick, ...props }: FieldLabelProps): ReactElement {
  return (
    <Label
      data-density={density}
      data-slot="field-label"
      data-selectable={selectable || undefined}
      className={cn(
        "group/field-label peer/field-label flex w-fit gap-2 leading-snug group-data-[disabled=true]/field:text-muted-foreground",
        choiceLabelCardClasses,
        selectable && "select-text",
        className,
      )}
      onClick={(event) => {
        // A click that ends a drag selection belongs to the selection, so it must not pick the labelled control.
        if (selectable && hasSelectionWithin(event.currentTarget)) event.preventDefault();
        onClick?.(event);
      }}
      {...props}
    />
  );
}

type FieldTitleProps = ComponentProps<"div"> & IDensityProps;

function FieldTitle({ density, className, children, ...props }: FieldTitleProps): ReactElement {
  return (
    <div
      data-density={density}
      data-slot="field-label"
      className={cn(
        "flex w-fit items-center gap-2 text-sm font-medium group-data-[disabled=true]/field:text-muted-foreground control-text-trim",
        className,
      )}
      {...props}
    >
      {wrapControlText(children, { onlyWithSiblingElement: true })}
    </div>
  );
}

type FieldDescriptionProps = ComponentProps<"p"> &
  IDensityProps & {
    /** Line wrapping for horizontal/responsive fields: `"auto"` balances lines; `"normal"` uses full-width wrapping. */
    wrap?: "auto" | "normal";
  };

function FieldDescription({ density, wrap = "auto", className, ...props }: FieldDescriptionProps): ReactElement {
  return (
    <p
      data-density={density}
      data-slot="field-description"
      className={cn(
        "text-start text-sm leading-normal font-normal text-muted-foreground [[data-variant=legend]+&]:-mt-1.5",
        wrap === "auto" &&
          "group-data-[orientation=horizontal]/field:text-balance @md/field-group:group-data-[orientation=responsive]/field:text-balance",
        "last:mt-0 nth-last-2:-mt-1",
        "[&>a]:underline [&>a]:underline-offset-4 [&>a:hover]:text-primary",
        className,
      )}
      {...props}
    />
  );
}

type FieldSeparatorProps = ComponentProps<"div"> &
  IDensityProps & {
    /** Accent tone highlights section boundaries such as an unread divider using the primary color. */
    tone?: "default" | "accent";
  };

function FieldSeparator({
  density,
  tone = "default",
  children,
  className,
  ...props
}: FieldSeparatorProps): ReactElement {
  return (
    <div
      data-density={density}
      data-slot="field-separator"
      data-tone={tone === "default" ? undefined : tone}
      data-content={!!children}
      className={cn(
        "relative -my-2 flex h-5 items-center justify-center text-sm group-data-[variant=outline]/field-group:-mb-2",
        className,
      )}
      {...props}
    >
      <Separator className={cn("absolute inset-x-0 top-1/2 -translate-y-1/2", tone === "accent" && "bg-primary/45")} />
      {children && (
        <span
          className={cn(
            "relative bg-background px-2 text-trim-cap",
            tone === "accent" ? "text-xs font-medium text-primary" : "text-muted-foreground",
          )}
          data-slot="field-separator-content"
        >
          {children}
        </span>
      )}
    </div>
  );
}

type FieldErrorProps = ComponentProps<"div"> & {
  errors?: ReadonlyArray<{ message?: string } | undefined>;
} & IDensityProps;

function FieldError({ density, className, children, errors, ...props }: FieldErrorProps): ReactElement | null {
  const content = useMemo(() => {
    if (children) {
      return children;
    }

    if (!errors?.length) {
      return null;
    }

    const uniqueMessages = [
      ...new Set(
        errors
          .map((error) => error?.message)
          .filter((message): message is string => typeof message === "string" && message.length > 0),
      ),
    ];

    if (!uniqueMessages.length) return null;

    if (uniqueMessages.length === 1) {
      return uniqueMessages[0];
    }

    return (
      <ul className="ms-4 flex list-disc flex-col gap-1">
        {uniqueMessages.map((message) => (
          <li key={message}>{message}</li>
        ))}
      </ul>
    );
  }, [children, errors]);

  if (!content) {
    return null;
  }

  return (
    <div
      role="alert"
      data-density={density}
      data-slot="field-error"
      className={cn("text-sm font-normal text-destructive", className)}
      {...props}
    >
      {content}
    </div>
  );
}

export {
  Field,
  FieldLabel,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLegend,
  FieldSeparator,
  FieldSet,
  FieldContent,
  FieldTitle,
};
