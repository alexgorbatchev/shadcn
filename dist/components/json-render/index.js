import"../../chunk-r4m2rwnx.js";
import"../../chunk-sngtcwn2.js";
import {
  cn2
} from "../../chunk-sz57pn6b.js";
import"../../chunk-311evavt.js";
import"../../chunk-rjjwytbx.js";
import"../../chunk-y27kesza.js";
import"../../chunk-jpvw9xqy.js";
import {
  TooltipProvider2,
  Tooltip2,
  TooltipTrigger2,
  TooltipContent2,
  Button2
} from "../../chunk-n55bgxnb.js";
import {
  ButtonLink2,
  Accordion2,
  AccordionItem2,
  AccordionTrigger2,
  AccordionContent2,
  Avatar2,
  AvatarImage2,
  AvatarFallback2,
  Pagination2,
  PaginationContent2,
  PaginationItem2,
  PaginationLink2,
  PaginationPrevious2,
  PaginationNext2,
  PaginationEllipsis2
} from "../../chunk-erwavd92.js";
import"../../chunk-6c9gcx12.js";
import"../../chunk-39ym64ta.js";
import {
  MenuPopup,
  MenuItem2,
  MenuRadioGroup2,
  MenuRadioItem2
} from "../../chunk-hcd2zs2d.js";
import {
  DropdownMenu2,
  DropdownMenuTrigger2
} from "../../chunk-v52w9cpw.js";
import"../../chunk-f87wx7av.js";
import {
  Alert2,
  AlertTitle2,
  AlertDescription2
} from "../../chunk-ytpzqt7t.js";
import {
  Dialog2,
  DialogContent2,
  DialogHeader2,
  DialogTitle2,
  DialogDescription2
} from "../../chunk-19yk085g.js";
import"../../chunk-1cfsr3k6.js";
import {
  Label2
} from "../../chunk-p5gzdj91.js";
import {
  Separator2
} from "../../chunk-ee38q7yp.js";
import {
  Field2,
  FieldLabel2
} from "../../chunk-10dtredj.js";
import"../../chunk-gthhk560.js";
import {
  Textarea2
} from "../../chunk-6sf3hmc9.js";
import {
  Collapsible2,
  CollapsibleTrigger2,
  CollapsibleContent2
} from "../../chunk-1fssn8bp.js";
import {
  Popover2,
  PopoverTrigger2,
  PopoverContent2
} from "../../chunk-jdav8ydc.js";
import {
  Skeleton2
} from "../../chunk-503dszkb.js";
import {
  Input2
} from "../../chunk-egzwdh32.js";
import {
  Slider2
} from "../../chunk-1vcw8a0z.js";
import {
  Switch2
} from "../../chunk-21q5ay5k.js";
import"../../chunk-znpktvzs.js";
import {
  RadioGroup2,
  RadioGroupItem2
} from "../../chunk-r8yfp25w.js";
import {
  Badge2
} from "../../chunk-w325a1hj.js";
import {
  Card2,
  CardHeader2,
  CardTitle2,
  CardDescription2,
  CardContent2
} from "../../chunk-vq4etqzc.js";
import"../../chunk-gvm4k787.js";
import"../../chunk-wxh6g72k.js";
import {
  Tabs2,
  TabsList2,
  TabsTrigger2,
  TabsContent2
} from "../../chunk-nsd3fmt2.js";
import"../../chunk-1n9ja3gc.js";
import"../../chunk-7rb1cjs0.js";
import"../../chunk-fsemjvmp.js";
import"../../chunk-ymm9xgtr.js";
import"../../chunk-4exxd904.js";
import {
  Checkbox2
} from "../../chunk-harvg1sj.js";
import {
  Select2,
  SelectValue2,
  SelectTrigger2,
  SelectContent2,
  SelectItem2
} from "../../chunk-sb2wzpjj.js";
import"../../chunk-6a7mjjx1.js";
import"../../chunk-4hak4t09.js";
import"../../chunk-y53j97k1.js";
import {
  Toggle2,
  ToggleGroup2,
  ToggleGroupItem2
} from "../../chunk-temk6nfq.js";
import"../../chunk-kbnp0a1p.js";
import"../../chunk-5jwakpj0.js";
import {
  Spinner2
} from "../../chunk-57kv1tft.js";
import"../../chunk-qsntnxqv.js";
import {
  Progress2
} from "../../chunk-tk50g5wd.js";
import {
  Table2,
  TableHeader2,
  TableBody2,
  TableRow2,
  TableHead2,
  TableCell2,
  TableCaption2
} from "../../chunk-wrfr2k8z.js";
import"../../chunk-0be540y0.js";
import"../../chunk-fx9a02f4.js";
import"../../chunk-je5nt96k.js";
import"../../chunk-tn996cmh.js";
import {
  Drawer2,
  DrawerContent2,
  DrawerHeader2,
  DrawerTitle2,
  DrawerDescription2
} from "../../chunk-084rxqfn.js";
import"../../chunk-s6e5be4e.js";
import"../../chunk-823emc7r.js";
import"../../chunk-5fcqm47c.js";
import"../../chunk-5w7wpfkt.js";
import"../../chunk-7az8f74p.js";
import"../../chunk-9d5qce15.js";
import"../../chunk-0fhrp6d1.js";
import"../../chunk-ymjxet4d.js";
import"../../chunk-mdjap3sb.js";
import"../../chunk-pgssw44a.js";
import"../../chunk-paeyt5gz.js";
import"../../chunk-2qb0k319.js";
import"../../chunk-1z72hr07.js";
import"../../chunk-3wfpjnga.js";
import {
  Carousel2,
  CarouselContent2,
  CarouselItem2,
  CarouselControls2,
  CarouselPrevious2,
  CarouselNext2
} from "../../chunk-f8hkfbsx.js";
import {
  FramedImage2
} from "../../chunk-4hmzc25a.js";
import {
  componentDefinitions2
} from "../../chunk-px7qn54y.js";
import"../../chunk-7rgee5rs.js";

// src/components/json-render/JsonCard.tsx
import { jsx, jsxs } from "react/jsx-runtime";
var JsonCard = ({ props, children }) => {
  const maxWidthClass = props.maxWidth === "sm" ? "max-w-xs sm:min-w-[280px]" : props.maxWidth === "md" ? "max-w-sm sm:min-w-[320px]" : props.maxWidth === "lg" ? "max-w-md sm:min-w-[360px]" : "w-full";
  const centeredClass = props.centered ? "mx-auto" : "";
  return /* @__PURE__ */ jsxs(Card2, {
    className: cn2(maxWidthClass, centeredClass, props.className),
    children: [
      (props.title || props.description) && /* @__PURE__ */ jsxs(CardHeader2, {
        children: [
          props.title && /* @__PURE__ */ jsx(CardTitle2, {
            size: "lg",
            role: "heading",
            "aria-level": 2,
            children: props.title
          }),
          props.description && /* @__PURE__ */ jsx(CardDescription2, {
            children: props.description
          })
        ]
      }),
      /* @__PURE__ */ jsx(CardContent2, {
        className: "flex flex-col gap-3",
        children
      })
    ]
  });
};

// src/components/json-render/JsonStack.tsx
import { jsx as jsx2 } from "react/jsx-runtime";
var JsonStack = ({ props, children }) => {
  const isHorizontal = props.direction === "horizontal";
  const gapMap = {
    none: "gap-0",
    sm: "gap-2",
    md: "gap-3",
    lg: "gap-4",
    xl: "gap-6"
  };
  const alignMap = {
    start: "items-start",
    center: "items-center",
    end: "items-end",
    stretch: "items-stretch"
  };
  const justifyMap = {
    start: "",
    center: "justify-center",
    end: "justify-end",
    between: "justify-between",
    around: "justify-around"
  };
  const gapClass = gapMap[props.gap ?? "md"] ?? "gap-3";
  const alignClass = alignMap[props.align ?? "start"] ?? "items-start";
  const justifyClass = justifyMap[props.justify ?? ""] ?? "";
  return /* @__PURE__ */ jsx2("div", {
    className: cn2("flex w-full min-w-0", isHorizontal ? "flex-row flex-wrap" : "flex-col", gapClass, alignClass, justifyClass, props.className),
    children
  });
};

// src/components/json-render/JsonGrid.tsx
import { jsx as jsx3 } from "react/jsx-runtime";
var GAP_STEPS = { sm: 2, md: 3, lg: 4, xl: 6 };
var MIN_COLUMN_WIDTHS = { xs: "8rem", sm: "12rem", md: "16rem", lg: "22rem" };
var DEFAULT_MIN_COLUMN_WIDTH = "240px";
var ALIGNMENTS = {
  start: "items-start",
  center: "items-center",
  end: "items-end",
  stretch: "items-stretch",
  baseline: "items-baseline"
};
var JsonGrid = ({ props, children }) => {
  const columns = Math.max(1, Math.min(6, props.columns ?? 1));
  const minWidth = MIN_COLUMN_WIDTHS[props.minColumnWidth ?? ""] ?? DEFAULT_MIN_COLUMN_WIDTH;
  const gap = `calc(var(--spacing) * ${GAP_STEPS[props.gap ?? "md"] ?? 3})`;
  const track = `minmax(min(100%, max(${minWidth}, (100% - ${columns - 1} * ${gap}) / ${columns})), 1fr)`;
  return /* @__PURE__ */ jsx3("div", {
    "data-slot": "json-grid",
    className: cn2("grid w-full min-w-0", props.align && ALIGNMENTS[props.align], props.className),
    style: { gap, gridTemplateColumns: `repeat(auto-fill, ${track})` },
    children
  });
};

// src/components/json-render/JsonSeparator.tsx
import { jsx as jsx4 } from "react/jsx-runtime";
var JsonSeparator = ({ props }) => {
  return /* @__PURE__ */ jsx4(Separator2, {
    orientation: props.orientation ?? "horizontal",
    className: props.orientation === "vertical" ? "h-full mx-2" : "my-3"
  });
};

// src/components/json-render/JsonTabs.tsx
import { useState } from "react";
import { useBoundProp } from "@json-render/react";

// src/components/json-render/JsonForm.tsx
import { createContext, use, useCallback, useId, useMemo } from "react";
import { jsx as jsx5, jsxs as jsxs2, Fragment } from "react/jsx-runtime";
var JsonFormContext = createContext(undefined);
var noErrors = {};
var noDefaults = [];
var noChanged = [];
var noHiddenLabels = [];
function JsonFormProvider({
  mode = "edit",
  errors = noErrors,
  defaults = noDefaults,
  changed = noChanged,
  hiddenLabels = noHiddenLabels,
  children
}) {
  const value = useMemo(() => ({ mode, errors, defaults, changed, hiddenLabels }), [mode, errors, defaults, changed, hiddenLabels]);
  return /* @__PURE__ */ jsx5(JsonFormContext, {
    value,
    children
  });
}
function useJsonForm() {
  return use(JsonFormContext);
}
var JsonRevealContext = createContext(() => {});
function JsonRevealScope({ onReveal, children }) {
  const parent = use(JsonRevealContext);
  const reveal = useCallback(() => {
    parent();
    onReveal();
  }, [parent, onReveal]);
  return /* @__PURE__ */ jsx5(JsonRevealContext, {
    value: reveal,
    children
  });
}
function useJsonReveal() {
  return use(JsonRevealContext);
}
function stripRequiredMark(label) {
  return label.replace(/\s*\*+\s*$/, "");
}
function useJsonField({ path, label, checks, ownErrors = [] }) {
  const form = useJsonForm();
  const messageId = useId();
  const isRequired = (checks ?? []).some((check) => check.type === "required");
  const error = form ? path ? form.errors[path] : undefined : ownErrors[0];
  return {
    label: stripRequiredMark(label ?? ""),
    isRequired,
    isDefault: !!path && !!form?.defaults.includes(path),
    isChanged: !!path && !!form?.changed.includes(path),
    isLabelHidden: !!path && !!form?.hiddenLabels.includes(path),
    error,
    mode: form?.mode ?? "edit",
    messageId,
    controlProps: {
      "aria-required": isRequired ? true : undefined,
      "aria-invalid": error ? true : undefined,
      "aria-describedby": error ? messageId : undefined
    }
  };
}
function JsonFieldTags({ field }) {
  const isRequiredShown = field.isRequired && field.mode !== "values";
  const isChangedShown = field.isChanged && field.mode !== "values";
  if (!isRequiredShown && !field.isDefault && !isChangedShown)
    return null;
  return /* @__PURE__ */ jsxs2(Fragment, {
    children: [
      isRequiredShown && /* @__PURE__ */ jsx5(Badge2, {
        variant: "outline",
        children: "Required"
      }),
      field.isDefault && /* @__PURE__ */ jsx5(Badge2, {
        variant: "outline",
        "data-slot": "json-field-default",
        children: "Default"
      }),
      isChangedShown && /* @__PURE__ */ jsx5(Badge2, {
        variant: "outline",
        "data-slot": "json-field-changed",
        children: "Changed"
      })
    ]
  });
}
function hasTags(field) {
  return field.isRequired && field.mode !== "values" || field.isDefault || field.isChanged && field.mode !== "values";
}
function JsonFieldLabel({ field, id, htmlFor }) {
  const isTagged = hasTags(field);
  if (!field.label && !isTagged)
    return null;
  return /* @__PURE__ */ jsxs2("div", {
    "data-slot": "json-field-label",
    className: field.isLabelHidden && !isTagged ? "sr-only" : "flex min-w-0 flex-wrap items-center gap-2",
    children: [
      field.label && /* @__PURE__ */ jsx5(Label2, {
        id,
        htmlFor,
        className: cn2(field.isLabelHidden && "sr-only", field.mode !== "edit" && "text-muted-foreground"),
        children: field.label
      }),
      /* @__PURE__ */ jsx5(JsonFieldTags, {
        field
      })
    ]
  });
}
var NOT_SET_TEXT = "Not answered";
function JsonFieldMessage({ field }) {
  if (!field.error)
    return null;
  return /* @__PURE__ */ jsx5("p", {
    id: field.messageId,
    "data-slot": "json-field-message",
    className: "text-sm text-destructive",
    children: field.error
  });
}
function JsonFieldValue({
  field,
  text,
  hideLabel: isHideRequested = false
}) {
  const labelId = useId();
  const hideLabel = isHideRequested || field.isLabelHidden;
  return /* @__PURE__ */ jsxs2("div", {
    role: "group",
    "aria-labelledby": !hideLabel && field.label ? labelId : undefined,
    "aria-label": hideLabel && field.label ? field.label : undefined,
    "data-slot": "json-field-value",
    className: "flex w-full min-w-0 flex-col gap-1",
    children: [
      hideLabel ? field.isDefault && /* @__PURE__ */ jsx5("div", {
        "data-slot": "json-field-label",
        className: "flex min-w-0 flex-wrap items-center gap-2",
        children: /* @__PURE__ */ jsx5(JsonFieldTags, {
          field
        })
      }) : /* @__PURE__ */ jsx5(JsonFieldLabel, {
        field,
        id: labelId
      }),
      /* @__PURE__ */ jsx5("p", {
        className: text ? "text-sm wrap-break-word whitespace-pre-wrap" : "text-sm text-muted-foreground italic",
        children: text || "No answer"
      })
    ]
  });
}

// src/components/json-render/JsonTabs.tsx
import { jsx as jsx6, jsxs as jsxs3 } from "react/jsx-runtime";
function toChildList(children) {
  if (Array.isArray(children))
    return children;
  return children === undefined || children === null ? [] : [children];
}
var JsonTabs = ({ props, children, bindings, emit }) => {
  const tabs = props.tabs ?? [];
  const [boundValue, setBoundValue] = useBoundProp(props.value ?? undefined, bindings?.value);
  const [localValue, setLocalValue] = useState(props.value ?? props.defaultValue ?? tabs[0]?.value ?? "");
  const isBound = !!bindings?.value;
  const value = isBound ? boundValue ?? tabs[0]?.value ?? "" : localValue;
  const setValue = isBound ? setBoundValue : setLocalValue;
  const childList = toChildList(children);
  const hasPanels = childList.length > 0;
  const extraChildren = childList.slice(tabs.length);
  return /* @__PURE__ */ jsxs3(Tabs2, {
    value,
    onValueChange: (v) => {
      setValue(v);
      emit("change");
    },
    children: [
      /* @__PURE__ */ jsx6("div", {
        "data-slot": "json-tabs-scroller",
        className: "relative -m-1 flex scroll-px-1 overflow-x-auto overscroll-x-contain p-1",
        children: /* @__PURE__ */ jsx6(TabsList2, {
          className: "shrink-0",
          onFocus: (event) => event.target.scrollIntoView({ block: "nearest", inline: "nearest" }),
          children: tabs.map((tab) => /* @__PURE__ */ jsx6(TabsTrigger2, {
            value: tab.value,
            className: "focus-visible:z-10",
            children: tab.label
          }, tab.value))
        })
      }),
      hasPanels && tabs.map((tab, index) => /* @__PURE__ */ jsx6(TabsContent2, {
        value: tab.value,
        keepMounted: true,
        children: /* @__PURE__ */ jsx6(JsonRevealScope, {
          onReveal: () => setValue(tab.value),
          children: childList[index]
        })
      }, tab.value)),
      extraChildren
    ]
  });
};

// src/components/json-render/JsonAccordion.tsx
import { jsx as jsx7, jsxs as jsxs4 } from "react/jsx-runtime";
var JsonAccordion = ({ props }) => {
  const items = props.items ?? [];
  const isMultiple = props.type === "multiple";
  const itemElements = items.map((item, i) => /* @__PURE__ */ jsxs4(AccordionItem2, {
    value: `item-${i}`,
    children: [
      /* @__PURE__ */ jsx7(AccordionTrigger2, {
        children: item.title
      }),
      /* @__PURE__ */ jsx7(AccordionContent2, {
        children: item.content
      })
    ]
  }, i));
  if (isMultiple) {
    return /* @__PURE__ */ jsx7(Accordion2, {
      multiple: true,
      className: "w-full",
      children: itemElements
    });
  }
  return /* @__PURE__ */ jsx7(Accordion2, {
    multiple: false,
    className: "w-full",
    children: itemElements
  });
};

// src/components/json-render/JsonCollapsible.tsx
import { useCallback as useCallback2, useState as useState2 } from "react";
import { jsx as jsx8, jsxs as jsxs5 } from "react/jsx-runtime";
var JsonCollapsible = ({ props, children }) => {
  const [open, setOpen] = useState2(props.defaultOpen ?? false);
  const reveal = useCallback2(() => setOpen(true), []);
  return /* @__PURE__ */ jsxs5(Collapsible2, {
    open,
    onOpenChange: setOpen,
    className: "w-full",
    children: [
      /* @__PURE__ */ jsx8(CollapsibleTrigger2, {
        variant: "section",
        children: props.title
      }),
      /* @__PURE__ */ jsx8(CollapsibleContent2, {
        variant: "section",
        keepMounted: true,
        children: /* @__PURE__ */ jsx8(JsonRevealScope, {
          onReveal: reveal,
          children
        })
      })
    ]
  });
};

// src/components/json-render/JsonDialog.tsx
import { useStateBinding } from "@json-render/react";
import { jsx as jsx9, jsxs as jsxs6 } from "react/jsx-runtime";
var JsonDialog = ({ props, children }) => {
  const [open, setOpen] = useStateBinding(props.openPath ?? "");
  return /* @__PURE__ */ jsx9(Dialog2, {
    open: open ?? false,
    onOpenChange: (v) => setOpen(v),
    children: /* @__PURE__ */ jsxs6(DialogContent2, {
      children: [
        /* @__PURE__ */ jsxs6(DialogHeader2, {
          children: [
            /* @__PURE__ */ jsx9(DialogTitle2, {
              children: props.title
            }),
            props.description && /* @__PURE__ */ jsx9(DialogDescription2, {
              children: props.description
            })
          ]
        }),
        children
      ]
    })
  });
};

// src/components/json-render/JsonDrawer.tsx
import { useStateBinding as useStateBinding2 } from "@json-render/react";
import { jsx as jsx10, jsxs as jsxs7 } from "react/jsx-runtime";
var JsonDrawer = ({ props, children }) => {
  const [open, setOpen] = useStateBinding2(props.openPath ?? "");
  return /* @__PURE__ */ jsx10(Drawer2, {
    open: open ?? false,
    onOpenChange: (v) => setOpen(v),
    children: /* @__PURE__ */ jsxs7(DrawerContent2, {
      children: [
        /* @__PURE__ */ jsxs7(DrawerHeader2, {
          children: [
            /* @__PURE__ */ jsx10(DrawerTitle2, {
              children: props.title
            }),
            props.description && /* @__PURE__ */ jsx10(DrawerDescription2, {
              children: props.description
            })
          ]
        }),
        /* @__PURE__ */ jsx10("div", {
          className: "p-4",
          children
        })
      ]
    })
  });
};

// src/components/json-render/JsonCarousel.tsx
import { jsx as jsx11, jsxs as jsxs8 } from "react/jsx-runtime";
var JsonCarousel = ({ props }) => {
  const items = props.items ?? [];
  return /* @__PURE__ */ jsxs8(Carousel2, {
    className: "w-full",
    children: [
      /* @__PURE__ */ jsx11(CarouselContent2, {
        children: items.map((item, i) => /* @__PURE__ */ jsx11(CarouselItem2, {
          className: "basis-3/4 md:basis-1/2 lg:basis-1/3",
          children: /* @__PURE__ */ jsxs8("div", {
            className: "border border-border rounded-lg p-4 bg-card h-full",
            children: [
              item.title && /* @__PURE__ */ jsx11("h4", {
                className: "font-semibold text-sm mb-1",
                children: item.title
              }),
              item.description && /* @__PURE__ */ jsx11("p", {
                className: "text-xs text-muted-foreground",
                children: item.description
              })
            ]
          })
        }, i))
      }),
      /* @__PURE__ */ jsxs8(CarouselControls2, {
        children: [
          /* @__PURE__ */ jsx11(CarouselPrevious2, {}),
          /* @__PURE__ */ jsx11(CarouselNext2, {})
        ]
      })
    ]
  });
};

// src/components/json-render/JsonTable.tsx
import { jsx as jsx12, jsxs as jsxs9 } from "react/jsx-runtime";
var JsonTable = ({ props }) => {
  const columns = props.columns ?? [];
  const rows = (props.rows ?? []).map((row) => row.map(String));
  return /* @__PURE__ */ jsx12("div", {
    className: "w-full min-w-0 rounded-md border border-border overflow-hidden",
    children: /* @__PURE__ */ jsxs9(Table2, {
      children: [
        props.caption && /* @__PURE__ */ jsx12(TableCaption2, {
          className: "my-panel-sm",
          children: props.caption
        }),
        /* @__PURE__ */ jsx12(TableHeader2, {
          children: /* @__PURE__ */ jsx12(TableRow2, {
            children: columns.map((col) => /* @__PURE__ */ jsx12(TableHead2, {
              children: col
            }, col))
          })
        }),
        /* @__PURE__ */ jsx12(TableBody2, {
          children: rows.map((row, i) => /* @__PURE__ */ jsx12(TableRow2, {
            children: row.map((cell, j) => /* @__PURE__ */ jsx12(TableCell2, {
              children: cell
            }, j))
          }, i))
        })
      ]
    })
  });
};

// src/components/json-render/JsonHeading.tsx
import { jsx as jsx13 } from "react/jsx-runtime";
var JsonHeading = ({ props }) => {
  const level = props.level ?? "h2";
  const headingClass = level === "h1" ? "text-2xl font-bold" : level === "h3" ? "text-base font-semibold" : level === "h4" ? "text-sm font-semibold" : "text-lg font-semibold";
  if (level === "h1")
    return /* @__PURE__ */ jsx13("h1", {
      className: `${headingClass} text-left`,
      children: props.text
    });
  if (level === "h3")
    return /* @__PURE__ */ jsx13("h3", {
      className: `${headingClass} text-left`,
      children: props.text
    });
  if (level === "h4")
    return /* @__PURE__ */ jsx13("h4", {
      className: `${headingClass} text-left`,
      children: props.text
    });
  return /* @__PURE__ */ jsx13("h2", {
    className: `${headingClass} text-left`,
    children: props.text
  });
};

// src/components/json-render/JsonText.tsx
import { jsx as jsx14 } from "react/jsx-runtime";
var JsonText = ({ props }) => {
  const textClass = props.variant === "caption" ? "text-xs" : props.variant === "muted" ? "text-sm leading-(--ag-leading) text-muted-foreground" : props.variant === "lead" ? "text-xl leading-(--ag-leading) text-muted-foreground" : props.variant === "code" ? "font-mono text-sm bg-muted px-1.5 py-0.5 rounded" : "text-sm leading-(--ag-leading)";
  if (props.variant === "code") {
    return /* @__PURE__ */ jsx14("code", {
      className: `${textClass} text-left`,
      children: props.text
    });
  }
  return /* @__PURE__ */ jsx14("p", {
    className: `${textClass} text-left`,
    children: props.text
  });
};

// src/components/json-render/JsonImage.tsx
import { jsx as jsx15 } from "react/jsx-runtime";
var JsonImage = ({ props }) => {
  if (props.src) {
    return /* @__PURE__ */ jsx15(FramedImage2, {
      src: props.src,
      alt: props.alt ?? "",
      width: props.width ?? undefined,
      height: props.height ?? undefined
    });
  }
  return /* @__PURE__ */ jsx15("div", {
    className: "bg-muted border border-border rounded flex items-center justify-center p-2 text-center text-xs text-muted-foreground",
    style: { width: props.width ?? 80, height: props.height ?? 60 },
    children: props.alt || "img"
  });
};

// src/components/json-render/JsonAvatar.tsx
import { jsx as jsx16, jsxs as jsxs10 } from "react/jsx-runtime";
var JsonAvatar = ({ props }) => {
  const name = props.name || "?";
  const initials = name.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase();
  const sizeClass = props.size === "lg" ? "h-12 w-12" : props.size === "sm" ? "h-8 w-8" : "h-10 w-10";
  return /* @__PURE__ */ jsxs10(Avatar2, {
    className: sizeClass,
    children: [
      props.src && /* @__PURE__ */ jsx16(AvatarImage2, {
        src: props.src,
        alt: name
      }),
      /* @__PURE__ */ jsx16(AvatarFallback2, {
        children: initials
      })
    ]
  });
};

// src/components/json-render/JsonBadge.tsx
import { jsx as jsx17 } from "react/jsx-runtime";
var JsonBadge = ({ props }) => {
  return /* @__PURE__ */ jsx17("div", {
    className: "flex min-w-0 max-w-full items-start",
    children: /* @__PURE__ */ jsx17(Badge2, {
      variant: props.variant ?? "default",
      wrap: true,
      children: props.text
    })
  });
};

// src/components/json-render/JsonAlert.tsx
import { jsx as jsx18, jsxs as jsxs11 } from "react/jsx-runtime";
var JsonAlert = ({ props }) => {
  return /* @__PURE__ */ jsxs11(Alert2, {
    variant: props.type === "error" ? "destructive" : props.type ?? "default",
    children: [
      /* @__PURE__ */ jsx18(AlertTitle2, {
        children: props.title
      }),
      props.message && /* @__PURE__ */ jsx18(AlertDescription2, {
        children: props.message
      })
    ]
  });
};

// src/components/json-render/JsonProgress.tsx
import { jsx as jsx19, jsxs as jsxs12 } from "react/jsx-runtime";
var JsonProgress = ({ props }) => {
  const value = Math.min(100, Math.max(0, props.value || 0));
  return /* @__PURE__ */ jsxs12("div", {
    className: "space-y-2",
    children: [
      props.label && /* @__PURE__ */ jsx19(Label2, {
        className: "text-sm text-muted-foreground",
        children: props.label
      }),
      /* @__PURE__ */ jsx19(Progress2, {
        value
      })
    ]
  });
};

// src/components/json-render/JsonSkeleton.tsx
import { jsx as jsx20 } from "react/jsx-runtime";
var JsonSkeleton = ({ props }) => {
  return /* @__PURE__ */ jsx20(Skeleton2, {
    className: props.rounded ? "rounded-full" : "rounded-md",
    style: {
      width: props.width ?? "100%",
      height: props.height ?? "1.25rem"
    }
  });
};

// src/components/json-render/JsonSpinner.tsx
import { jsx as jsx21 } from "react/jsx-runtime";
var JsonSpinner = ({ props }) => {
  return /* @__PURE__ */ jsx21(Spinner2, {
    "aria-label": props.label ?? "Loading",
    className: props.size === "lg" ? "size-8" : props.size === "sm" ? "size-4" : "size-6"
  });
};

// src/components/json-render/JsonTooltip.tsx
import { CircleHelpIcon } from "lucide-react";
import { jsx as jsx22, jsxs as jsxs13 } from "react/jsx-runtime";
var JsonTooltip = ({ props }) => {
  return /* @__PURE__ */ jsx22(TooltipProvider2, {
    children: /* @__PURE__ */ jsxs13(Tooltip2, {
      children: [
        /* @__PURE__ */ jsxs13(TooltipTrigger2, {
          render: /* @__PURE__ */ jsx22(Button2, {
            variant: "outline"
          }),
          children: [
            /* @__PURE__ */ jsx22(CircleHelpIcon, {
              "aria-hidden": "true",
              "data-icon": "inline-start"
            }),
            props.text
          ]
        }),
        /* @__PURE__ */ jsx22(TooltipContent2, {
          children: /* @__PURE__ */ jsx22("p", {
            children: props.content
          })
        })
      ]
    })
  });
};

// src/components/json-render/JsonPopover.tsx
import { ChevronDownIcon, MessageSquareTextIcon } from "lucide-react";
import { jsx as jsx23, jsxs as jsxs14 } from "react/jsx-runtime";
var JsonPopover = ({ props }) => {
  return /* @__PURE__ */ jsxs14(Popover2, {
    children: [
      /* @__PURE__ */ jsxs14(PopoverTrigger2, {
        render: /* @__PURE__ */ jsx23(Button2, {
          variant: "outline"
        }),
        children: [
          /* @__PURE__ */ jsx23(MessageSquareTextIcon, {
            "aria-hidden": "true",
            "data-icon": "inline-start"
          }),
          props.trigger,
          /* @__PURE__ */ jsx23(ChevronDownIcon, {
            "data-icon": "inline-end",
            "aria-hidden": "true"
          })
        ]
      }),
      /* @__PURE__ */ jsx23(PopoverContent2, {
        className: "w-64",
        children: /* @__PURE__ */ jsx23("p", {
          className: "text-sm",
          children: props.content
        })
      })
    ]
  });
};

// src/components/json-render/JsonInput.tsx
import { useId as useId2, useState as useState3 } from "react";
import { useBoundProp as useBoundProp2 } from "@json-render/react";
import { useFieldValidation } from "@json-render/react";
import { jsx as jsx24, jsxs as jsxs15 } from "react/jsx-runtime";
var JsonInput = ({ props, bindings, emit }) => {
  const id = useId2();
  const form = useJsonForm();
  const [boundValue, setBoundValue] = useBoundProp2(props.value ?? undefined, bindings?.value);
  const [localValue, setLocalValue] = useState3(props.value ?? "");
  const isBound = !!bindings?.value;
  const value = isBound ? boundValue ?? "" : localValue;
  const setValue = isBound ? setBoundValue : setLocalValue;
  const validateOn = props.validateOn ?? "blur";
  const hasValidation = !!(bindings?.value && props.checks?.length) && !form;
  const { errors, validate } = useFieldValidation(bindings?.value ?? "", hasValidation ? { checks: props.checks ?? [], validateOn } : undefined);
  const field = useJsonField({ path: bindings?.value, label: props.label, checks: props.checks, ownErrors: errors });
  if (field.mode === "values")
    return /* @__PURE__ */ jsx24(JsonFieldValue, {
      field,
      text: value
    });
  return /* @__PURE__ */ jsxs15("div", {
    className: "w-full space-y-2",
    children: [
      /* @__PURE__ */ jsx24(JsonFieldLabel, {
        field,
        htmlFor: id
      }),
      /* @__PURE__ */ jsx24(Input2, {
        id,
        name: props.name ?? undefined,
        type: props.type ?? "text",
        placeholder: props.placeholder ?? "",
        value,
        disabled: field.mode === "locked",
        ...field.controlProps,
        onChange: (e) => {
          setValue(e.target.value);
          if (hasValidation && validateOn === "change")
            validate();
        },
        onKeyDown: (e) => {
          if (e.key === "Enter")
            emit("submit");
        },
        onFocus: () => emit("focus"),
        onBlur: () => {
          if (hasValidation && validateOn === "blur")
            validate();
          emit("blur");
        }
      }),
      /* @__PURE__ */ jsx24(JsonFieldMessage, {
        field
      })
    ]
  });
};

// src/components/json-render/JsonTextarea.tsx
import { useId as useId3, useState as useState4 } from "react";
import { useBoundProp as useBoundProp3 } from "@json-render/react";
import { useFieldValidation as useFieldValidation2 } from "@json-render/react";
import { jsx as jsx25, jsxs as jsxs16 } from "react/jsx-runtime";
var JsonTextarea = ({ props, bindings }) => {
  const id = useId3();
  const form = useJsonForm();
  const [boundValue, setBoundValue] = useBoundProp3(props.value ?? undefined, bindings?.value);
  const [localValue, setLocalValue] = useState4(props.value ?? "");
  const isBound = !!bindings?.value;
  const value = isBound ? boundValue ?? "" : localValue;
  const setValue = isBound ? setBoundValue : setLocalValue;
  const validateOn = props.validateOn ?? "blur";
  const hasValidation = !!(bindings?.value && props.checks?.length) && !form;
  const { errors, validate } = useFieldValidation2(bindings?.value ?? "", hasValidation ? { checks: props.checks ?? [], validateOn } : undefined);
  const field = useJsonField({ path: bindings?.value, label: props.label, checks: props.checks, ownErrors: errors });
  if (field.mode === "values")
    return /* @__PURE__ */ jsx25(JsonFieldValue, {
      field,
      text: value
    });
  return /* @__PURE__ */ jsxs16("div", {
    className: "w-full space-y-2",
    children: [
      /* @__PURE__ */ jsx25(JsonFieldLabel, {
        field,
        htmlFor: id
      }),
      /* @__PURE__ */ jsx25(Textarea2, {
        id,
        name: props.name ?? undefined,
        placeholder: props.placeholder ?? "",
        rows: props.rows ?? 3,
        value,
        disabled: field.mode === "locked",
        ...field.controlProps,
        onChange: (e) => {
          setValue(e.target.value);
          if (hasValidation && validateOn === "change")
            validate();
        },
        onBlur: () => {
          if (hasValidation && validateOn === "blur")
            validate();
        }
      }),
      /* @__PURE__ */ jsx25(JsonFieldMessage, {
        field
      })
    ]
  });
};

// src/components/json-render/JsonSelect.tsx
import { useId as useId4, useState as useState5 } from "react";
import { useBoundProp as useBoundProp4 } from "@json-render/react";
import { useFieldValidation as useFieldValidation3 } from "@json-render/react";
import { jsx as jsx26, jsxs as jsxs17 } from "react/jsx-runtime";
var JsonSelect = ({ props, bindings, emit }) => {
  const id = useId4();
  const form = useJsonForm();
  const [boundValue, setBoundValue] = useBoundProp4(props.value ?? undefined, bindings?.value);
  const [localValue, setLocalValue] = useState5(props.value ?? "");
  const isBound = !!bindings?.value;
  const value = isBound ? boundValue ?? "" : localValue;
  const setValue = isBound ? setBoundValue : setLocalValue;
  const rawOptions = props.options ?? [];
  const options = rawOptions.map((opt) => typeof opt === "string" ? opt : String(opt ?? ""));
  const validateOn = props.validateOn ?? "change";
  const hasValidation = !!(bindings?.value && props.checks?.length) && !form;
  const { errors, validate } = useFieldValidation3(bindings?.value ?? "", hasValidation ? { checks: props.checks ?? [], validateOn } : undefined);
  const field = useJsonField({ path: bindings?.value, label: props.label, checks: props.checks, ownErrors: errors });
  if (field.mode === "values")
    return /* @__PURE__ */ jsx26(JsonFieldValue, {
      field,
      text: value
    });
  return /* @__PURE__ */ jsxs17("div", {
    className: "space-y-2",
    children: [
      /* @__PURE__ */ jsx26(JsonFieldLabel, {
        field,
        htmlFor: id
      }),
      /* @__PURE__ */ jsxs17(Select2, {
        value,
        disabled: field.mode === "locked",
        onValueChange: (v) => {
          setValue(v ?? "");
          if (hasValidation && validateOn === "change")
            validate();
          emit("change");
        },
        children: [
          /* @__PURE__ */ jsx26(SelectTrigger2, {
            id,
            className: "w-full",
            ...field.controlProps,
            children: /* @__PURE__ */ jsx26(SelectValue2, {
              placeholder: props.placeholder ?? "Select..."
            })
          }),
          /* @__PURE__ */ jsx26(SelectContent2, {
            children: options.map((opt, idx) => /* @__PURE__ */ jsx26(SelectItem2, {
              value: opt || `option-${idx}`,
              children: opt
            }, `${idx}-${opt}`))
          })
        ]
      }),
      /* @__PURE__ */ jsx26(JsonFieldMessage, {
        field
      })
    ]
  });
};

// src/components/json-render/JsonCheckbox.tsx
import { useId as useId5, useState as useState6 } from "react";
import { useBoundProp as useBoundProp5 } from "@json-render/react";
import { useFieldValidation as useFieldValidation4 } from "@json-render/react";
import { jsx as jsx27, jsxs as jsxs18 } from "react/jsx-runtime";
var JsonCheckbox = ({ props, bindings, emit }) => {
  const id = useId5();
  const form = useJsonForm();
  const [boundChecked, setBoundChecked] = useBoundProp5(props.checked ?? undefined, bindings?.checked);
  const [localChecked, setLocalChecked] = useState6(!!props.checked);
  const isBound = !!bindings?.checked;
  const checked = isBound ? boundChecked ?? false : localChecked;
  const setChecked = isBound ? setBoundChecked : setLocalChecked;
  const validateOn = props.validateOn ?? "change";
  const hasValidation = !!(bindings?.checked && props.checks?.length) && !form;
  const { errors, validate } = useFieldValidation4(bindings?.checked ?? "", hasValidation ? { checks: props.checks ?? [], validateOn } : undefined);
  const field = useJsonField({ path: bindings?.checked, label: props.label, checks: props.checks, ownErrors: errors });
  if (field.mode === "values")
    return /* @__PURE__ */ jsx27(JsonFieldValue, {
      field,
      text: checked ? "Yes" : "No"
    });
  return /* @__PURE__ */ jsxs18("div", {
    className: "space-y-1",
    children: [
      /* @__PURE__ */ jsxs18(Field2, {
        orientation: "horizontal",
        "data-disabled": field.mode === "locked",
        children: [
          /* @__PURE__ */ jsx27(Checkbox2, {
            id,
            checked,
            disabled: field.mode === "locked",
            ...field.controlProps,
            onCheckedChange: (c) => {
              setChecked(c === true);
              if (hasValidation && validateOn === "change")
                validate();
              emit("change");
            }
          }),
          /* @__PURE__ */ jsxs18("div", {
            className: "flex flex-auto flex-wrap items-center gap-2",
            children: [
              /* @__PURE__ */ jsx27(FieldLabel2, {
                htmlFor: id,
                children: field.label
              }),
              /* @__PURE__ */ jsx27(JsonFieldTags, {
                field
              })
            ]
          })
        ]
      }),
      /* @__PURE__ */ jsx27(JsonFieldMessage, {
        field
      })
    ]
  });
};

// src/components/json-render/JsonRadio.tsx
import { useId as useId6, useState as useState7 } from "react";
import { useBoundProp as useBoundProp6 } from "@json-render/react";
import { useFieldValidation as useFieldValidation5 } from "@json-render/react";
import { jsx as jsx28, jsxs as jsxs19 } from "react/jsx-runtime";
var JsonRadio = ({ props, bindings, emit }) => {
  const id = useId6();
  const form = useJsonForm();
  const rawOptions = props.options ?? [];
  const options = rawOptions.map((opt) => typeof opt === "string" ? opt : String(opt ?? ""));
  const [boundValue, setBoundValue] = useBoundProp6(props.value ?? undefined, bindings?.value);
  const [localValue, setLocalValue] = useState7(props.value ?? options[0] ?? "");
  const isBound = !!bindings?.value;
  const value = isBound ? boundValue ?? "" : localValue;
  const setValue = isBound ? setBoundValue : setLocalValue;
  const validateOn = props.validateOn ?? "change";
  const hasValidation = !!(bindings?.value && props.checks?.length) && !form;
  const { errors, validate } = useFieldValidation5(bindings?.value ?? "", hasValidation ? { checks: props.checks ?? [], validateOn } : undefined);
  const field = useJsonField({ path: bindings?.value, label: props.label, checks: props.checks, ownErrors: errors });
  if (field.mode === "values")
    return /* @__PURE__ */ jsx28(JsonFieldValue, {
      field,
      text: value
    });
  return /* @__PURE__ */ jsxs19("div", {
    className: "space-y-2",
    children: [
      /* @__PURE__ */ jsx28(JsonFieldLabel, {
        field,
        id
      }),
      /* @__PURE__ */ jsx28(RadioGroup2, {
        "aria-labelledby": field.label ? id : undefined,
        tabIndex: -1,
        value,
        disabled: field.mode === "locked",
        ...field.controlProps,
        onValueChange: (v) => {
          setValue(v);
          if (hasValidation && validateOn === "change")
            validate();
          emit("change");
        },
        children: options.map((opt, idx) => /* @__PURE__ */ jsxs19(Field2, {
          orientation: "horizontal",
          "data-disabled": field.mode === "locked",
          children: [
            /* @__PURE__ */ jsx28(RadioGroupItem2, {
              value: opt || `option-${idx}`,
              id: `${id}-${idx}`
            }),
            /* @__PURE__ */ jsx28(FieldLabel2, {
              htmlFor: `${id}-${idx}`,
              children: opt
            })
          ]
        }, `${idx}-${opt}`))
      }),
      /* @__PURE__ */ jsx28(JsonFieldMessage, {
        field
      })
    ]
  });
};

// src/components/json-render/JsonSwitch.tsx
import { useId as useId7, useState as useState8 } from "react";
import { useBoundProp as useBoundProp7 } from "@json-render/react";
import { useFieldValidation as useFieldValidation6 } from "@json-render/react";
import { jsx as jsx29, jsxs as jsxs20 } from "react/jsx-runtime";
var JsonSwitch = ({ props, bindings, emit }) => {
  const id = useId7();
  const notSetId = useId7();
  const form = useJsonForm();
  const [boundChecked, setBoundChecked] = useBoundProp7(props.checked ?? undefined, bindings?.checked);
  const [localChecked, setLocalChecked] = useState8(!!props.checked);
  const isBound = !!bindings?.checked;
  const checked = isBound ? boundChecked ?? false : localChecked;
  const isNotSet = isBound && (boundChecked === null || boundChecked === undefined);
  const setChecked = isBound ? setBoundChecked : setLocalChecked;
  const validateOn = props.validateOn ?? "change";
  const hasValidation = !!(bindings?.checked && props.checks?.length) && !form;
  const { errors, validate } = useFieldValidation6(bindings?.checked ?? "", hasValidation ? { checks: props.checks ?? [], validateOn } : undefined);
  const field = useJsonField({ path: bindings?.checked, label: props.label, checks: props.checks, ownErrors: errors });
  if (field.mode === "values")
    return /* @__PURE__ */ jsx29(JsonFieldValue, {
      field,
      text: isNotSet ? NOT_SET_TEXT : checked ? "On" : "Off"
    });
  const describedBy = [field.controlProps["aria-describedby"], isNotSet ? notSetId : undefined].filter(Boolean).join(" ") || undefined;
  return /* @__PURE__ */ jsxs20("div", {
    className: "space-y-1",
    children: [
      /* @__PURE__ */ jsxs20(Field2, {
        orientation: "horizontal",
        "data-disabled": field.mode === "locked",
        children: [
          /* @__PURE__ */ jsx29(Switch2, {
            id,
            checked,
            indeterminate: isNotSet,
            disabled: field.mode === "locked",
            ...field.controlProps,
            "aria-describedby": describedBy,
            onCheckedChange: (c) => {
              setChecked(c);
              if (hasValidation && validateOn === "change")
                validate();
              emit("change");
            }
          }),
          /* @__PURE__ */ jsxs20("div", {
            className: "flex flex-auto flex-wrap items-center gap-2",
            children: [
              /* @__PURE__ */ jsx29(FieldLabel2, {
                htmlFor: id,
                children: field.label
              }),
              /* @__PURE__ */ jsx29(JsonFieldTags, {
                field
              }),
              isNotSet && /* @__PURE__ */ jsx29(Badge2, {
                id: notSetId,
                variant: "outline",
                "data-slot": "json-field-not-set",
                children: NOT_SET_TEXT
              })
            ]
          })
        ]
      }),
      /* @__PURE__ */ jsx29(JsonFieldMessage, {
        field
      })
    ]
  });
};

// src/components/json-render/JsonSlider.tsx
import { useId as useId8, useState as useState9 } from "react";
import { useBoundProp as useBoundProp8 } from "@json-render/react";
import { jsx as jsx30, jsxs as jsxs21 } from "react/jsx-runtime";
var JsonSlider = ({ props, bindings, emit }) => {
  const id = useId8();
  const [boundValue, setBoundValue] = useBoundProp8(props.value ?? undefined, bindings?.value);
  const [localValue, setLocalValue] = useState9(props.value ?? props.min ?? 0);
  const isBound = !!bindings?.value;
  const isNotSet = isBound && (boundValue === null || boundValue === undefined);
  const value = isBound ? boundValue ?? props.min ?? 0 : localValue;
  const setValue = isBound ? setBoundValue : setLocalValue;
  const field = useJsonField({ path: bindings?.value, label: props.label });
  const valueText = isNotSet ? NOT_SET_TEXT : String(value);
  if (field.mode === "values")
    return /* @__PURE__ */ jsx30(JsonFieldValue, {
      field,
      text: valueText
    });
  return /* @__PURE__ */ jsxs21("div", {
    className: "w-full max-w-sm space-y-2",
    children: [
      (field.label || isNotSet) && /* @__PURE__ */ jsxs21("div", {
        className: "flex flex-wrap items-center justify-between gap-2",
        children: [
          /* @__PURE__ */ jsxs21("div", {
            className: "flex flex-wrap items-center gap-2",
            children: [
              field.label && /* @__PURE__ */ jsx30(Label2, {
                id,
                className: cn2("text-sm", field.mode === "locked" && "text-muted-foreground"),
                children: field.label
              }),
              /* @__PURE__ */ jsx30(JsonFieldTags, {
                field
              })
            ]
          }),
          /* @__PURE__ */ jsx30("span", {
            "data-slot": isNotSet ? "json-field-not-set" : undefined,
            className: "shrink-0 text-sm whitespace-nowrap text-muted-foreground",
            children: valueText
          })
        ]
      }),
      /* @__PURE__ */ jsx30(Slider2, {
        indeterminate: isNotSet,
        getAriaLabel: () => field.label || "Value",
        getAriaValueText: isNotSet ? () => NOT_SET_TEXT : undefined,
        value: [value],
        min: props.min ?? 0,
        max: props.max ?? 100,
        step: props.step ?? 1,
        disabled: field.mode === "locked",
        onValueChange: (v) => {
          setValue(v[0] ?? 0);
          emit("change");
        }
      })
    ]
  });
};

// src/components/json-render/JsonActionIcon.tsx
import { PanelBottomIcon, PanelTopIcon, PinIcon, RefreshCwIcon, TrashIcon } from "lucide-react";
import { jsx as jsx31 } from "react/jsx-runtime";
var ACTION_ICONS = {
  "panel-top": PanelTopIcon,
  "panel-bottom": PanelBottomIcon,
  trash: TrashIcon,
  pin: PinIcon,
  "refresh-cw": RefreshCwIcon
};
function JsonActionIcon({ name }) {
  if (!name || !Object.hasOwn(ACTION_ICONS, name))
    return null;
  const Icon = ACTION_ICONS[name];
  return /* @__PURE__ */ jsx31(Icon, {
    "aria-hidden": "true",
    "data-icon": "inline-start"
  });
}

// src/components/json-render/JsonButton.tsx
import { jsx as jsx32, jsxs as jsxs22 } from "react/jsx-runtime";
var JsonButton = ({ props, emit }) => {
  const variant = props.variant === "danger" ? "destructive" : props.variant === "secondary" ? "secondary" : "default";
  return /* @__PURE__ */ jsxs22(Button2, {
    variant,
    disabled: props.disabled ?? false,
    onClick: () => emit("press"),
    children: [
      /* @__PURE__ */ jsx32(JsonActionIcon, {
        name: props.icon
      }),
      props.label
    ]
  });
};

// src/components/json-render/JsonLink.tsx
import { jsx as jsx33 } from "react/jsx-runtime";
var JsonLink = ({ props, on }) => {
  return /* @__PURE__ */ jsx33(ButtonLink2, {
    variant: "link",
    size: "inline",
    href: props.href ?? "#",
    onClick: (e) => {
      const press = on("press");
      if (press.shouldPreventDefault)
        e.preventDefault();
      press.emit();
    },
    children: props.label
  });
};

// src/components/json-render/JsonDropdownMenu.tsx
import { useId as useId9 } from "react";
import { useBoundProp as useBoundProp9 } from "@json-render/react";
import { ChevronDownIcon as ChevronDownIcon2, MenuIcon } from "lucide-react";
import { jsx as jsx34, jsxs as jsxs23 } from "react/jsx-runtime";
var JsonDropdownMenu = ({ props, bindings, emit }) => {
  const labelId = useId9();
  const items = props.items ?? [];
  const [boundValue, setBoundValue] = useBoundProp9(props.value ?? undefined, bindings?.value);
  const field = useJsonField({ path: bindings?.value, label: props.label });
  if (!bindings?.value)
    return /* @__PURE__ */ jsxs23(DropdownMenu2, {
      children: [
        /* @__PURE__ */ jsxs23(DropdownMenuTrigger2, {
          render: /* @__PURE__ */ jsx34(Button2, {
            variant: "outline"
          }),
          children: [
            /* @__PURE__ */ jsx34(MenuIcon, {
              "aria-hidden": "true",
              "data-icon": "inline-start"
            }),
            props.label,
            /* @__PURE__ */ jsx34(ChevronDownIcon2, {
              "data-icon": "inline-end",
              "aria-hidden": "true"
            })
          ]
        }),
        /* @__PURE__ */ jsx34(MenuPopup, {
          children: items.map((item) => /* @__PURE__ */ jsx34(MenuItem2, {
            onClick: () => {
              setBoundValue(item.value);
              emit("select");
            },
            children: item.label
          }, item.value))
        })
      ]
    });
  const chosen = items.find((item) => item.value === boundValue);
  if (field.mode === "values")
    return /* @__PURE__ */ jsx34(JsonFieldValue, {
      field,
      text: chosen?.label ?? ""
    });
  return /* @__PURE__ */ jsxs23("div", {
    className: "space-y-2",
    children: [
      /* @__PURE__ */ jsx34(JsonFieldLabel, {
        field,
        id: labelId
      }),
      /* @__PURE__ */ jsxs23(DropdownMenu2, {
        children: [
          /* @__PURE__ */ jsxs23(DropdownMenuTrigger2, {
            render: /* @__PURE__ */ jsx34(Button2, {
              variant: "outline"
            }),
            disabled: field.mode === "locked",
            "aria-labelledby": field.label ? `${labelId} ${labelId}-value` : undefined,
            children: [
              /* @__PURE__ */ jsx34("span", {
                id: `${labelId}-value`,
                children: chosen?.label ?? "Choose…"
              }),
              /* @__PURE__ */ jsx34(ChevronDownIcon2, {
                "data-icon": "inline-end",
                "aria-hidden": "true"
              })
            ]
          }),
          /* @__PURE__ */ jsx34(MenuPopup, {
            children: /* @__PURE__ */ jsx34(MenuRadioGroup2, {
              value: chosen?.value ?? "",
              onValueChange: (value) => {
                setBoundValue(value);
                emit("select");
              },
              children: items.map((item) => /* @__PURE__ */ jsx34(MenuRadioItem2, {
                value: item.value,
                closeOnClick: true,
                children: item.label
              }, item.value))
            })
          })
        ]
      })
    ]
  });
};

// src/components/json-render/JsonToggle.tsx
import { useState as useState10 } from "react";
import { useBoundProp as useBoundProp10 } from "@json-render/react";
import { jsx as jsx35, jsxs as jsxs24 } from "react/jsx-runtime";
var JsonToggle = ({ props, bindings, emit }) => {
  const [boundPressed, setBoundPressed] = useBoundProp10(props.pressed ?? undefined, bindings?.pressed);
  const [localPressed, setLocalPressed] = useState10(props.pressed ?? false);
  const isBound = !!bindings?.pressed;
  const pressed = isBound ? boundPressed ?? false : localPressed;
  const setPressed = isBound ? setBoundPressed : setLocalPressed;
  const field = useJsonField({ path: bindings?.pressed, label: props.label });
  const mode = isBound ? field.mode : "edit";
  if (mode === "values")
    return /* @__PURE__ */ jsx35(JsonFieldValue, {
      field,
      text: pressed ? "On" : "Off"
    });
  const toggle = /* @__PURE__ */ jsx35(Toggle2, {
    variant: props.variant ?? "outline",
    pressed,
    disabled: mode === "locked",
    onPressedChange: (v) => {
      setPressed(v);
      emit("change");
    },
    children: props.label
  });
  return isBound && (field.isRequired || field.isDefault) ? /* @__PURE__ */ jsxs24("div", {
    className: "flex flex-wrap items-center gap-2",
    children: [
      toggle,
      /* @__PURE__ */ jsx35(JsonFieldTags, {
        field
      })
    ]
  }) : toggle;
};

// src/components/json-render/JsonToggleGroup.tsx
import { useId as useId10, useState as useState11 } from "react";
import { CheckIcon } from "lucide-react";
import { useBoundProp as useBoundProp11 } from "@json-render/react";
import { useFieldValidation as useFieldValidation7 } from "@json-render/react";
import { jsx as jsx36, jsxs as jsxs25 } from "react/jsx-runtime";
var JsonToggleGroup = ({ props, bindings, emit }) => {
  const labelId = useId10();
  const descriptionId = useId10();
  const form = useJsonForm();
  const type = props.type ?? "single";
  const items = props.items ?? [];
  const [boundValue, setBoundValue] = useBoundProp11(props.value ?? undefined, bindings?.value);
  const [localValue, setLocalValue] = useState11(props.value ?? items[0]?.value ?? "");
  const isBound = !!bindings?.value;
  const value = isBound ? boundValue ?? "" : localValue;
  const setValue = isBound ? setBoundValue : setLocalValue;
  const hasValidation = isBound && !!props.checks?.length && !form;
  const { errors, validate } = useFieldValidation7(bindings?.value ?? "", hasValidation ? { checks: props.checks ?? [], validateOn: "change" } : undefined);
  const field = useJsonField({ path: bindings?.value, label: props.label, checks: props.checks, ownErrors: errors });
  const mode = isBound ? field.mode : "edit";
  const selected = value ? value.split(",") : [];
  if (mode === "values")
    return /* @__PURE__ */ jsx36(JsonFieldValue, {
      field,
      text: items.filter((item) => selected.includes(item.value)).map((item) => item.label).join(", ")
    });
  const describedBy = [props.description ? descriptionId : undefined, field.controlProps["aria-describedby"]].filter(Boolean).join(" ") || undefined;
  return /* @__PURE__ */ jsxs25("div", {
    className: "space-y-2",
    children: [
      /* @__PURE__ */ jsx36(JsonFieldLabel, {
        field,
        id: labelId
      }),
      props.description && /* @__PURE__ */ jsx36("p", {
        id: descriptionId,
        className: "text-sm text-muted-foreground",
        children: props.description
      }),
      /* @__PURE__ */ jsx36(ToggleGroup2, {
        variant: "outline",
        multiple: type === "multiple",
        disabled: mode === "locked",
        value: selected,
        "aria-labelledby": field.label ? labelId : undefined,
        "aria-required": field.controlProps["aria-required"],
        "aria-invalid": field.controlProps["aria-invalid"],
        "aria-describedby": describedBy,
        onValueChange: (values) => {
          setValue(values.join(","));
          if (hasValidation)
            validate();
          emit("change");
        },
        children: items.map((item) => /* @__PURE__ */ jsxs25(ToggleGroupItem2, {
          value: item.value,
          children: [
            selected.includes(item.value) ? /* @__PURE__ */ jsx36(CheckIcon, {
              "aria-hidden": "true",
              "data-slot": "toggle-group-item-check"
            }) : /* @__PURE__ */ jsx36(JsonActionIcon, {
              name: item.icon
            }),
            item.label
          ]
        }, item.value))
      }),
      /* @__PURE__ */ jsx36(JsonFieldMessage, {
        field
      })
    ]
  });
};

// src/components/json-render/JsonButtonGroup.tsx
import { useState as useState12 } from "react";
import { useBoundProp as useBoundProp12 } from "@json-render/react";
import { jsx as jsx37 } from "react/jsx-runtime";
var JsonButtonGroup = ({ props, bindings, emit }) => {
  const buttons = props.buttons ?? [];
  const [boundSelected, setBoundSelected] = useBoundProp12(props.selected ?? undefined, bindings?.selected);
  const [localValue, setLocalValue] = useState12(props.selected ?? buttons[0]?.value ?? "");
  const isBound = !!bindings?.selected;
  const value = isBound ? boundSelected ?? "" : localValue;
  const setValue = isBound ? setBoundSelected : setLocalValue;
  const field = useJsonField({ path: bindings?.selected });
  const mode = isBound ? field.mode : "edit";
  if (mode === "values")
    return /* @__PURE__ */ jsx37(JsonFieldValue, {
      field,
      text: buttons.find((button) => button.value === value)?.label ?? ""
    });
  return /* @__PURE__ */ jsx37(ToggleGroup2, {
    variant: "outline",
    spacing: 0,
    disabled: mode === "locked",
    value: value ? [value] : [],
    onValueChange: (values) => {
      setValue(values[0] ?? "");
      emit("change");
    },
    children: buttons.map((button) => /* @__PURE__ */ jsx37(ToggleGroupItem2, {
      value: button.value,
      children: button.label
    }, button.value))
  });
};

// src/components/json-render/JsonPagination.tsx
import { useState as useState13 } from "react";
import { useBoundProp as useBoundProp13 } from "@json-render/react";

// src/components/json-render/getPaginationRange.ts
function getPaginationRange(current, total) {
  if (total <= 7) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }
  const pages = [];
  pages.push(1);
  if (current > 3) {
    pages.push("ellipsis");
  }
  const start = Math.max(2, current - 1);
  const end = Math.min(total - 1, current + 1);
  for (let i = start;i <= end; i++) {
    pages.push(i);
  }
  if (current < total - 2) {
    pages.push("ellipsis");
  }
  pages.push(total);
  return pages;
}

// src/components/json-render/JsonPagination.tsx
import { jsx as jsx38, jsxs as jsxs26 } from "react/jsx-runtime";
var JsonPagination = ({ props, bindings, emit }) => {
  const [boundPage, setBoundPage] = useBoundProp13(props.page ?? undefined, bindings?.page);
  const [localPage, setLocalPage] = useState13(props.page ?? 1);
  const currentPage = bindings?.page ? boundPage ?? 1 : localPage;
  const setPage = bindings?.page ? setBoundPage : setLocalPage;
  const totalPages = props.totalPages ?? 1;
  const pages = getPaginationRange(currentPage, totalPages);
  return /* @__PURE__ */ jsx38(Pagination2, {
    children: /* @__PURE__ */ jsxs26(PaginationContent2, {
      children: [
        /* @__PURE__ */ jsx38(PaginationItem2, {
          children: /* @__PURE__ */ jsx38(PaginationPrevious2, {
            href: "#",
            "aria-disabled": currentPage <= 1,
            "data-disabled": currentPage <= 1 ? "" : undefined,
            tabIndex: currentPage <= 1 ? -1 : undefined,
            onClick: (e) => {
              e.preventDefault();
              if (currentPage > 1) {
                setPage(currentPage - 1);
                emit("change");
              }
            }
          })
        }),
        pages.map((page, idx) => page === "ellipsis" ? /* @__PURE__ */ jsx38(PaginationItem2, {
          children: /* @__PURE__ */ jsx38(PaginationEllipsis2, {})
        }, `ellipsis-${idx}`) : /* @__PURE__ */ jsx38(PaginationItem2, {
          children: /* @__PURE__ */ jsx38(PaginationLink2, {
            href: "#",
            isActive: page === currentPage,
            onClick: (e) => {
              e.preventDefault();
              setPage(page);
              emit("change");
            },
            children: page
          })
        }, page)),
        /* @__PURE__ */ jsx38(PaginationItem2, {
          children: /* @__PURE__ */ jsx38(PaginationNext2, {
            href: "#",
            "aria-disabled": currentPage >= totalPages,
            "data-disabled": currentPage >= totalPages ? "" : undefined,
            tabIndex: currentPage >= totalPages ? -1 : undefined,
            onClick: (e) => {
              e.preventDefault();
              if (currentPage < totalPages) {
                setPage(currentPage + 1);
                emit("change");
              }
            }
          })
        })
      ]
    })
  });
};

// src/components/json-render/index.ts
var components = {
  Card: JsonCard,
  Stack: JsonStack,
  Grid: JsonGrid,
  Separator: JsonSeparator,
  Tabs: JsonTabs,
  Accordion: JsonAccordion,
  Collapsible: JsonCollapsible,
  Dialog: JsonDialog,
  Drawer: JsonDrawer,
  Carousel: JsonCarousel,
  Table: JsonTable,
  Heading: JsonHeading,
  Text: JsonText,
  Image: JsonImage,
  Avatar: JsonAvatar,
  Badge: JsonBadge,
  Alert: JsonAlert,
  Progress: JsonProgress,
  Skeleton: JsonSkeleton,
  Spinner: JsonSpinner,
  Tooltip: JsonTooltip,
  Popover: JsonPopover,
  Input: JsonInput,
  Textarea: JsonTextarea,
  Select: JsonSelect,
  Checkbox: JsonCheckbox,
  Radio: JsonRadio,
  Switch: JsonSwitch,
  Slider: JsonSlider,
  Button: JsonButton,
  Link: JsonLink,
  DropdownMenu: JsonDropdownMenu,
  Toggle: JsonToggle,
  ToggleGroup: JsonToggleGroup,
  ButtonGroup: JsonButtonGroup,
  Pagination: JsonPagination
};
export {
  JsonFieldLabel,
  JsonFieldMessage,
  JsonFieldValue,
  JsonFormProvider,
  JsonRevealScope,
  componentDefinitions2 as componentDefinitions,
  components,
  stripRequiredMark,
  useJsonField,
  useJsonForm,
  useJsonReveal
};
