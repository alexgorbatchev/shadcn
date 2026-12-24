import {
  cn2
} from "./chunk-hfz4zr92.js";
import {
  wrapControlText
} from "./chunk-311evavt.js";
import {
  Label2
} from "./chunk-0nf6pg52.js";
import {
  Separator2
} from "./chunk-z4kmra1d.js";

// src/components/Field.tsx
import { useMemo } from "react";
import { cva } from "class-variance-authority";
import { jsx, jsxs } from "react/jsx-runtime";
"use client";
function FieldSet2({ density, className, ...props }) {
  return /* @__PURE__ */ jsx("fieldset", {
    "data-density": density,
    "data-slot": "field-set",
    className: cn2("flex flex-col gap-4 has-[>[data-slot=checkbox-group]]:gap-3 has-[>[data-slot=radio-group]]:gap-3", className),
    ...props
  });
}
function FieldLegend2({ density, className, variant = "legend", ...props }) {
  return /* @__PURE__ */ jsx("legend", {
    "data-density": density,
    "data-slot": "field-legend",
    "data-variant": variant,
    className: cn2("mb-1.5 font-medium data-[variant=label]:text-sm data-[variant=legend]:text-base", className),
    ...props
  });
}
function FieldGroup2({ density, className, columns = 1, ...props }) {
  return /* @__PURE__ */ jsx("div", {
    "data-density": density,
    "data-slot": "field-group",
    className: cn2("group/field-group @container/field-group w-full gap-field-gap data-[slot=checkbox-group]:gap-3 *:data-[slot=field-group]:gap-4", columns === 2 ? "grid grid-cols-1 sm:grid-cols-2" : "flex flex-col", className),
    ...props
  });
}
var fieldVariants = cva("group/field flex w-full gap-2 data-[invalid=true]:text-destructive", {
  variants: {
    orientation: {
      vertical: "flex-col [&>:where(:not([role=checkbox],[role=radio],[role=switch],.sr-only))]:w-full",
      horizontal: "flex-row items-center has-[>[data-slot=field-content]]:items-start *:data-[slot=field-label]:min-w-min *:data-[slot=field-label]:flex-auto has-[>[data-slot=field-content]]:[&>[role=checkbox],[role=radio]]:mt-px has-[>[data-slot=switch][data-size=default]]:*:data-[slot=field-content]:pt-[max(0px,calc((var(--ag-switch-h)-1.375*var(--ag-control-text))/2))]",
      responsive: "flex-col [&>:where(:not([role=checkbox],[role=radio],[role=switch],.sr-only))]:w-full @md/field-group:flex-row @md/field-group:items-center @md/field-group:[&>:where(:not([role=checkbox],[role=radio],[role=switch],.sr-only))]:w-auto @md/field-group:has-[>[data-slot=field-content]]:items-start @md/field-group:*:data-[slot=field-label]:min-w-min @md/field-group:*:data-[slot=field-label]:flex-auto @md/field-group:has-[>[data-slot=field-content]]:[&>[role=checkbox],[role=radio]]:mt-px @md/field-group:has-[>[data-slot=switch][data-size=default]]:*:data-[slot=field-content]:pt-[max(0px,calc((var(--ag-switch-h)-1.375*var(--ag-control-text))/2))]"
    }
  },
  defaultVariants: {
    orientation: "vertical"
  }
});
function Field2({ density, className, orientation = "vertical", grow = false, ...props }) {
  return /* @__PURE__ */ jsx("div", {
    role: "group",
    "data-density": density,
    "data-slot": "field",
    "data-orientation": orientation,
    className: cn2(fieldVariants({ orientation }), grow && "min-h-0 flex-1", className),
    ...props
  });
}
function FieldContent2({ density, className, ...props }) {
  return /* @__PURE__ */ jsx("div", {
    "data-density": density,
    "data-slot": "field-content",
    className: cn2("group/field-content flex flex-1 flex-col gap-0.5 leading-snug", className),
    ...props
  });
}
function hasSelectionWithin(element) {
  const selection = element.ownerDocument.getSelection();
  if (!selection || selection.isCollapsed || selection.rangeCount === 0)
    return false;
  return selection.getRangeAt(0).intersectsNode(element);
}
function FieldLabel2({ density, className, selectable = false, onClick, ...props }) {
  return /* @__PURE__ */ jsx(Label2, {
    "data-density": density,
    "data-slot": "field-label",
    "data-selectable": selectable || undefined,
    className: cn2("group/field-label peer/field-label flex w-fit gap-2 leading-snug group-data-[disabled=true]/field:opacity-50 has-data-checked:border-primary/30 has-data-checked:bg-primary/5 forced-colors:has-data-checked:border-[Highlight] forced-colors:has-data-checked:outline forced-colors:has-data-checked:outline-[Highlight] has-[>[data-slot=field]]:rounded-sm has-[>[data-slot=field]]:border has-[>[data-slot=field]]:not-has-[:disabled,[data-disabled]]:hover:bg-muted/50 has-[>[data-slot=field]]:has-[:focus-visible]:border-ring has-[>[data-slot=field]]:has-[:focus-visible]:ring-1 has-[>[data-slot=field]]:has-[:focus-visible]:ring-ring *:data-[slot=field]:p-2.5", "has-[>[data-slot=field]]:w-full has-[>[data-slot=field]]:flex-col", selectable && "select-text", className),
    onClick: (event) => {
      if (selectable && hasSelectionWithin(event.currentTarget))
        event.preventDefault();
      onClick?.(event);
    },
    ...props
  });
}
function FieldTitle2({ density, className, children, ...props }) {
  return /* @__PURE__ */ jsx("div", {
    "data-density": density,
    "data-slot": "field-label",
    className: cn2("flex w-fit items-center gap-2 text-sm font-medium group-data-[disabled=true]/field:opacity-50 control-text-trim", className),
    ...props,
    children: wrapControlText(children, { onlyWithSiblingElement: true })
  });
}
function FieldDescription2({ density, wrap = "auto", className, ...props }) {
  return /* @__PURE__ */ jsx("p", {
    "data-density": density,
    "data-slot": "field-description",
    className: cn2("text-start text-sm leading-normal font-normal text-muted-foreground [[data-variant=legend]+&]:-mt-1.5", wrap === "auto" && "group-data-[orientation=horizontal]/field:text-balance @md/field-group:group-data-[orientation=responsive]/field:text-balance", "last:mt-0 nth-last-2:-mt-1", "[&>a]:underline [&>a]:underline-offset-4 [&>a:hover]:text-primary", className),
    ...props
  });
}
function FieldSeparator2({
  density,
  tone = "default",
  children,
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxs("div", {
    "data-density": density,
    "data-slot": "field-separator",
    "data-tone": tone === "default" ? undefined : tone,
    "data-content": !!children,
    className: cn2("relative -my-2 h-5 text-sm group-data-[variant=outline]/field-group:-mb-2", className),
    ...props,
    children: [
      /* @__PURE__ */ jsx(Separator2, {
        className: cn2("absolute inset-0 top-1/2", tone === "accent" && "bg-primary/45")
      }),
      children && /* @__PURE__ */ jsx("span", {
        className: cn2("relative mx-auto block w-fit bg-background px-2", tone === "accent" ? "text-xs font-medium text-primary" : "text-muted-foreground"),
        "data-slot": "field-separator-content",
        children
      })
    ]
  });
}
function FieldError2({ density, className, children, errors, ...props }) {
  const content = useMemo(() => {
    if (children) {
      return children;
    }
    if (!errors?.length) {
      return null;
    }
    const uniqueMessages = [
      ...new Set(errors.map((error) => error?.message).filter((message) => typeof message === "string" && message.length > 0))
    ];
    if (!uniqueMessages.length)
      return null;
    if (uniqueMessages.length === 1) {
      return uniqueMessages[0];
    }
    return /* @__PURE__ */ jsx("ul", {
      className: "ms-4 flex list-disc flex-col gap-1",
      children: uniqueMessages.map((message) => /* @__PURE__ */ jsx("li", {
        children: message
      }, message))
    });
  }, [children, errors]);
  if (!content) {
    return null;
  }
  return /* @__PURE__ */ jsx("div", {
    role: "alert",
    "data-density": density,
    "data-slot": "field-error",
    className: cn2("text-sm font-normal text-destructive", className),
    ...props,
    children: content
  });
}

export { FieldSet2, FieldLegend2, FieldGroup2, Field2, FieldContent2, FieldLabel2, FieldTitle2, FieldDescription2, FieldSeparator2, FieldError2 };
