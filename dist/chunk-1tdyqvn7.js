import {
  useAnalytics2
} from "./chunk-r4m2rwnx.js";
import {
  cn2
} from "./chunk-hfz4zr92.js";
import {
  wrapControlText
} from "./chunk-311evavt.js";
import {
  DensityContext,
  useDensity
} from "./chunk-e6hk39ev.js";
import {
  usePortalContainer2,
  usePortalNode,
  PortalProvider2
} from "./chunk-y27kesza.js";
import {
  useDirection2
} from "./chunk-jpvw9xqy.js";
import {
  TooltipProvider2,
  Tooltip2,
  TooltipTrigger2,
  TooltipContent2,
  ButtonSizeContext,
  buttonVariants2,
  Button2
} from "./chunk-j96rq7kq.js";
import {
  useCopy2
} from "./chunk-4ke12e9z.js";
import {
  MenuPortal,
  MenuPopup,
  MenuGroup2,
  MenuLabel2,
  MenuItem2,
  MenuSub2,
  MenuSubTrigger2,
  MenuSubContent2,
  MenuRadioGroup2,
  MenuSeparator2,
  MenuShortcut2,
  DropdownMenu2,
  DropdownMenuTrigger2
} from "./chunk-h8a10dyc.js";
import {
  Alert2,
  AlertTitle2,
  AlertDescription2,
  AlertActions2
} from "./chunk-r98z3ds3.js";
import {
  Dialog2,
  DialogClose2,
  DialogContent2,
  DialogHeader2,
  DialogFooter2,
  DialogTitle2,
  DialogDescription2
} from "./chunk-0d4p7et5.js";
import {
  ScrollViewportContext,
  ScrollArea2
} from "./chunk-dgy2ejg8.js";
import {
  Separator2
} from "./chunk-z4kmra1d.js";
import {
  FieldGroup2,
  Field2,
  FieldLabel2,
  FieldDescription2,
  FieldError2
} from "./chunk-dz7fes9e.js";
import {
  Textarea2
} from "./chunk-9zxn45y6.js";
import {
  Skeleton2
} from "./chunk-bvpntrrt.js";
import {
  Input2
} from "./chunk-782zxbeq.js";
import {
  RadioGroup2
} from "./chunk-wnjvxzt1.js";
import {
  Badge2
} from "./chunk-z3sms9kn.js";
import {
  Card2,
  CardHeader2,
  CardTitle2,
  CardDescription2,
  CardContent2,
  CardFooter2
} from "./chunk-7r7g1s26.js";
import {
  Combobox2,
  ComboboxValue2,
  ComboboxContent2,
  ComboboxList2,
  ComboboxItem2,
  ComboboxGroup2,
  ComboboxCollection2,
  ComboboxEmpty2,
  ComboboxChips2,
  ComboboxChip2,
  ComboboxChipsInput2,
  useComboboxAnchor2
} from "./chunk-ynn6sbzb.js";
import {
  Empty2,
  EmptyHeader2,
  EmptyTitle2,
  EmptyDescription2,
  EmptyContent2
} from "./chunk-stx0tj4g.js";
import {
  Checkbox2
} from "./chunk-vea1v20p.js";
import {
  Select2,
  SelectGroup2,
  SelectValue2,
  SelectTrigger2,
  SelectContent2,
  SelectItem2,
  OptionSelect2
} from "./chunk-nzwb0msz.js";
import {
  useMediaQuery2
} from "./chunk-6s5bteaq.js";
import {
  ThemeContext
} from "./chunk-dpedhp0c.js";
import {
  useTheme2
} from "./chunk-3kb1gkke.js";
import {
  ToggleGroup2,
  ToggleGroupItem2
} from "./chunk-6e8myk79.js";
import {
  Avatar2,
  AvatarImage2,
  AvatarFallback2
} from "./chunk-dfkt5n2x.js";
import {
  Collapsible2,
  CollapsibleTrigger2,
  CollapsibleContent2
} from "./chunk-wqn3yppj.js";
import {
  Kbd2
} from "./chunk-ev3xzpr4.js";
import {
  useLinkAnalyticsCallback,
  AnalyticsLink
} from "./chunk-fx9a02f4.js";
import {
  Sheet2,
  SheetTrigger2,
  SheetClose2,
  SheetContent2,
  SheetHeader2,
  SheetTitle2
} from "./chunk-jsdg9dtw.js";
import {
  AnalyticsButton
} from "./chunk-5fcqm47c.js";
import {
  useSidebar2,
  SidebarProvider2,
  Sidebar2,
  SidebarTrigger2,
  SidebarInset2,
  SidebarHeader2,
  SidebarFooter2,
  SidebarContent2,
  SidebarGroup2,
  SidebarGroupLabel2,
  SidebarMenu2,
  SidebarMenuItem2,
  SidebarMenuButton2,
  SidebarMenuBadge2
} from "./chunk-8g3pjcgc.js";
import {
  claimAudioPlayback2,
  isPlaybackBlocked
} from "./chunk-47fy3hsa.js";
import {
  formatMediaDuration
} from "./chunk-paecwede.js";
import {
  useAnalyticsCallback
} from "./chunk-7rgee5rs.js";
// src/components/ButtonLink.tsx
import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
function ButtonLink2({
  analytics,
  density,
  className,
  variant = "default",
  size = "default",
  align = "center",
  truncate = false,
  fullWidth = false,
  render,
  children,
  ...props
}) {
  const onClick = useLinkAnalyticsCallback("ButtonLink", analytics, props.onClick, render !== undefined);
  return useRender({
    defaultTagName: "a",
    props: mergeProps({
      className: cn2(buttonVariants2({ variant, size, align, truncate, fullWidth }), className),
      children: truncate ? wrapControlText(children, { truncate: true }) : size === "inline" ? children : wrapControlText(children)
    }, { ...props, onClick }),
    render,
    state: {
      slot: "button-link",
      density
    }
  });
}
// src/components/CopyButton.tsx
import { CheckIcon, CircleAlertIcon, CopyIcon } from "lucide-react";
import { jsx, jsxs, Fragment } from "react/jsx-runtime";
var STATUS_ICONS = {
  idle: CopyIcon,
  copied: CheckIcon,
  failed: CircleAlertIcon
};
function CopyButton2({
  value,
  label = "Copy",
  copiedLabel = "Copied",
  failedLabel = "Copy failed",
  onCopy,
  variant = "outline",
  size,
  ...props
}) {
  const { status, copy } = useCopy2();
  const Icon = STATUS_ICONS[status];
  const labels = { idle: label, copied: copiedLabel, failed: failedLabel };
  const isIconOnly = size?.startsWith("icon") ?? false;
  const button = /* @__PURE__ */ jsxs(Button2, {
    "data-copy-status": status,
    "aria-label": isIconOnly ? label : undefined,
    ...props,
    variant,
    size,
    onClick: () => {
      copy(typeof value === "function" ? value() : value).then(onCopy);
    },
    children: [
      /* @__PURE__ */ jsx(Icon, {
        "aria-hidden": "true",
        "data-icon": isIconOnly ? undefined : "inline-start"
      }),
      isIconOnly ? null : labels[status]
    ]
  });
  return /* @__PURE__ */ jsxs(Fragment, {
    children: [
      isIconOnly ? /* @__PURE__ */ jsxs(Tooltip2, {
        children: [
          /* @__PURE__ */ jsx(TooltipTrigger2, {
            render: button,
            closeOnClick: false
          }),
          /* @__PURE__ */ jsx(TooltipContent2, {
            children: labels[status]
          })
        ]
      }) : button,
      /* @__PURE__ */ jsx("span", {
        role: "status",
        className: "sr-only",
        children: status === "idle" ? "" : labels[status]
      })
    ]
  });
}
// src/components/ActionsMenu.tsx
import { createContext, use } from "react";
import { EllipsisIcon } from "lucide-react";

// src/components/ContextMenu.tsx
import { useDirection } from "@base-ui/react/direction-provider";
import { ContextMenu as ContextMenuPrimitive } from "@base-ui/react/context-menu";
import { jsx as jsx2 } from "react/jsx-runtime";
function ContextMenu2({ analytics, ...props }) {
  const trackedOnOpenChange = useAnalyticsCallback("ContextMenu", analytics, (open, _details) => ({ name: "ui.open-request", open }), props.onOpenChange);
  return /* @__PURE__ */ jsx2(ContextMenuPrimitive.Root, {
    "data-slot": "context-menu",
    ...props,
    onOpenChange: trackedOnOpenChange
  });
}
function ContextMenuPortal2({ container, ref, children, ...props }) {
  const resolvedContainer = usePortalContainer2(container);
  const portal = usePortalNode(ref);
  return /* @__PURE__ */ jsx2(ContextMenuPrimitive.Portal, {
    "data-slot": "context-menu-portal",
    container: resolvedContainer,
    ref: portal.ref,
    ...props,
    children: /* @__PURE__ */ jsx2(PortalProvider2, {
      container: portal.node,
      children
    })
  });
}
function ContextMenuTrigger2({ density, className, ...props }) {
  return /* @__PURE__ */ jsx2(ContextMenuPrimitive.Trigger, {
    "data-density": density,
    "data-slot": "context-menu-trigger",
    className: (state) => cn2("select-none", typeof className === "function" ? className(state) : className),
    ...props
  });
}
function ContextMenuContent2({
  density,
  className,
  align = "start",
  alignOffset = 4,
  side = "right",
  sideOffset = 0,
  ...props
}) {
  const resolvedDensity = useDensity(density);
  const direction = useDirection();
  return /* @__PURE__ */ jsx2(ContextMenuPortal2, {
    children: /* @__PURE__ */ jsx2(ContextMenuPrimitive.Positioner, {
      dir: direction,
      className: "isolate  outline-none",
      align,
      alignOffset,
      side,
      sideOffset,
      children: /* @__PURE__ */ jsx2(ContextMenuPrimitive.Popup, {
        dir: direction,
        "data-density": resolvedDensity,
        "data-slot": "context-menu-content",
        "data-scroll": "none",
        className: (state) => cn2("   max-h-(--available-height) min-w-36 origin-(--transform-origin) overflow-x-hidden overflow-y-auto rounded-sm bg-popover p-1 text-popover-foreground  border border-frame-edge shadow-frame duration-100 outline-none       data-open:animate-in data-open:fade-in-0  data-closed:animate-out data-closed:fade-out-0 motion-reduce:data-open:animate-none motion-reduce:data-closed:animate-none ", typeof className === "function" ? className(state) : className),
        ...props
      })
    })
  });
}

// src/components/ActionsMenu.tsx
import { jsx as jsx3, jsxs as jsxs2 } from "react/jsx-runtime";
"use client";
var ActionsMenuContext = createContext(null);
function useActionsMenu() {
  const context = use(ActionsMenuContext);
  if (!context)
    throw new Error("ActionsMenu parts require ActionsMenu.");
  return context;
}
function ActionsMenu2({ children, contextTarget, ...props }) {
  const content = children ?? /* @__PURE__ */ jsx3(ActionsMenuTrigger2, {});
  return /* @__PURE__ */ jsx3(ActionsMenuContext, {
    value: props,
    children: /* @__PURE__ */ jsxs2(ContextMenu2, {
      disabled: props.disabled,
      children: [
        contextTarget ? /* @__PURE__ */ jsx3(ActionsMenuContextTarget2, {
          render: contextTarget,
          children: content
        }) : content,
        contextTarget && /* @__PURE__ */ jsx3(ActionsMenuContextContent2, {})
      ]
    })
  });
}
function ActionsMenuTrigger2({ children, render, ...props }) {
  const menu = useActionsMenu();
  return /* @__PURE__ */ jsxs2(DropdownMenu2, {
    disabled: menu.disabled,
    children: [
      /* @__PURE__ */ jsx3(DropdownMenuTrigger2, {
        "aria-label": menu.label,
        disabled: menu.disabled,
        ...props,
        render: render ?? menu.trigger ?? /* @__PURE__ */ jsx3(Button2, {
          variant: menu.variant ?? "ghost",
          size: menu.size ?? "icon-xs"
        }),
        children: children ?? (menu.size === "sm" ? menu.label : /* @__PURE__ */ jsx3(EllipsisIcon, {}))
      }),
      /* @__PURE__ */ jsx3(MenuPopup, {
        align: "end",
        children: menu.items
      })
    ]
  });
}
function ActionsMenuContextTarget2(props) {
  return /* @__PURE__ */ jsx3(ContextMenuTrigger2, {
    ...props
  });
}
function ActionsMenuContextContent2() {
  const menu = useActionsMenu();
  return /* @__PURE__ */ jsx3(ContextMenuContent2, {
    children: menu.items
  });
}
// src/components/FormDialog.tsx
import { CheckIcon as CheckIcon2, CircleAlertIcon as CircleAlertIcon2, XIcon } from "lucide-react";
import { jsx as jsx4, jsxs as jsxs3, Fragment as Fragment2 } from "react/jsx-runtime";
function FormDialog2({
  open,
  onOpenChange,
  title,
  description,
  size,
  density,
  isBusy = false,
  onSubmit,
  submitLabel,
  submitIcon = /* @__PURE__ */ jsx4(CheckIcon2, {
    "aria-hidden": "true",
    "data-icon": "inline-start"
  }),
  submitVariant,
  submitDisabled = false,
  primaryAction,
  cancelLabel = "Cancel",
  cancelIcon = /* @__PURE__ */ jsx4(XIcon, {
    "aria-hidden": "true",
    "data-icon": "inline-start"
  }),
  error,
  errorAction,
  children
}) {
  const isFullscreen = size === "fullscreen";
  const hasErrorAction = errorAction != null && typeof errorAction !== "boolean";
  const body = /* @__PURE__ */ jsxs3(Fragment2, {
    children: [
      /* @__PURE__ */ jsx4(ScrollArea2, {
        density,
        grow: isFullscreen,
        className: "-mx-1 -mt-1 -mb-2",
        children: /* @__PURE__ */ jsxs3("div", {
          className: cn2("flex flex-col gap-panel px-1 pt-1 pb-2 group-data-has-overflow-y/scroll-area:pe-4.5", isFullscreen && "min-h-full"),
          children: [
            children,
            error && /* @__PURE__ */ jsxs3(Alert2, {
              variant: "destructive",
              density,
              children: [
                /* @__PURE__ */ jsx4(CircleAlertIcon2, {
                  "aria-hidden": "true"
                }),
                /* @__PURE__ */ jsx4(AlertDescription2, {
                  children: error
                }),
                hasErrorAction && /* @__PURE__ */ jsx4(AlertActions2, {
                  children: errorAction
                })
              ]
            })
          ]
        })
      }),
      /* @__PURE__ */ jsxs3(DialogFooter2, {
        density,
        children: [
          /* @__PURE__ */ jsxs3(DialogClose2, {
            render: /* @__PURE__ */ jsx4(Button2, {
              variant: "outline",
              density,
              disabled: isBusy
            }),
            children: [
              cancelIcon,
              cancelLabel
            ]
          }),
          primaryAction ?? (submitLabel && /* @__PURE__ */ jsxs3(Button2, {
            type: "submit",
            variant: submitVariant,
            density,
            disabled: isBusy || submitDisabled,
            children: [
              submitIcon,
              submitLabel
            ]
          }))
        ]
      })
    ]
  });
  return /* @__PURE__ */ jsx4(Dialog2, {
    open,
    onOpenChange: (next, details) => {
      if (isBusy)
        details.cancel();
      else
        onOpenChange(next);
    },
    children: /* @__PURE__ */ jsxs3(DialogContent2, {
      "data-testid": "FormDialog",
      size,
      density,
      showCloseButton: !isBusy,
      children: [
        /* @__PURE__ */ jsxs3(DialogHeader2, {
          density,
          children: [
            /* @__PURE__ */ jsx4(DialogTitle2, {
              children: title
            }),
            description && /* @__PURE__ */ jsx4(DialogDescription2, {
              children: description
            })
          ]
        }),
        onSubmit ? /* @__PURE__ */ jsx4("form", {
          className: cn2("flex min-h-0 flex-col gap-panel", isFullscreen && "flex-1"),
          onSubmit: (event) => {
            if (isBusy)
              event.preventDefault();
            else
              onSubmit(event);
          },
          children: body
        }) : body
      ]
    })
  });
}
// src/components/LinkDialog.tsx
import { useRef, useState } from "react";
import { CheckIcon as CheckIcon3, Share2Icon } from "lucide-react";
import { jsx as jsx5, jsxs as jsxs4, Fragment as Fragment3 } from "react/jsx-runtime";
var PROBLEM_MESSAGES = {
  copy: "The browser refused to copy the link. It is selected above: copy it yourself.",
  share: "The link could not be shared. Copy it instead."
};
function canShareUrl(url) {
  return typeof navigator.share === "function" && (navigator.canShare?.({ url }) ?? true);
}
function LinkDialog2({
  open,
  onOpenChange,
  title,
  description,
  url,
  note,
  density
}) {
  const [problem, setProblem] = useState(null);
  const field = useRef(null);
  const share = async () => {
    setProblem(null);
    try {
      await navigator.share({ title, url });
    } catch (error) {
      if (!(error instanceof DOMException && error.name === "AbortError"))
        setProblem("share");
    }
  };
  return /* @__PURE__ */ jsx5(FormDialog2, {
    open,
    onOpenChange: (next) => {
      setProblem(null);
      onOpenChange(next);
    },
    title,
    description,
    density,
    cancelLabel: "Done",
    cancelIcon: /* @__PURE__ */ jsx5(CheckIcon3, {
      "aria-hidden": "true",
      "data-icon": "inline-start"
    }),
    error: problem === null ? undefined : PROBLEM_MESSAGES[problem],
    primaryAction: /* @__PURE__ */ jsxs4(Fragment3, {
      children: [
        open && canShareUrl(url) ? /* @__PURE__ */ jsxs4(Button2, {
          variant: "outline",
          density,
          onClick: () => void share(),
          children: [
            /* @__PURE__ */ jsx5(Share2Icon, {
              "aria-hidden": "true",
              "data-icon": "inline-start"
            }),
            "Share"
          ]
        }) : null,
        /* @__PURE__ */ jsx5(CopyButton2, {
          variant: "default",
          density,
          value: url,
          label: "Copy link",
          failedLabel: "Try copying again",
          onCopy: (isCopied) => {
            setProblem(isCopied ? null : "copy");
            if (!isCopied)
              field.current?.focus();
          }
        })
      ]
    }),
    children: /* @__PURE__ */ jsxs4(FieldGroup2, {
      density,
      children: [
        /* @__PURE__ */ jsx5(Textarea2, {
          ref: field,
          startHeight: "line",
          "aria-label": "Link",
          readOnly: true,
          density,
          value: url,
          onFocus: (event) => event.currentTarget.select()
        }),
        note != null && /* @__PURE__ */ jsx5(FieldDescription2, {
          children: note
        })
      ]
    })
  });
}
// src/components/Accordion.tsx
import { Accordion as AccordionPrimitive } from "@base-ui/react/accordion";
import { ChevronDownIcon, ChevronUpIcon } from "lucide-react";
import { jsx as jsx6, jsxs as jsxs5 } from "react/jsx-runtime";
function Accordion2({ analytics, density, className, ...props }) {
  const trackedOnValueChange = useAnalyticsCallback("Accordion", analytics, { name: "ui.change-request" }, props.onValueChange);
  return /* @__PURE__ */ jsx6(AccordionPrimitive.Root, {
    "data-density": density,
    "data-slot": "accordion",
    className: (state) => cn2("flex w-full flex-col", typeof className === "function" ? className(state) : className),
    ...props,
    onValueChange: trackedOnValueChange
  });
}
function AccordionItem2({ density, className, ...props }) {
  return /* @__PURE__ */ jsx6(AccordionPrimitive.Item, {
    "data-density": density,
    "data-slot": "accordion-item",
    className: (state) => cn2("min-w-0 not-last:border-b", typeof className === "function" ? className(state) : className),
    ...props
  });
}
function AccordionTrigger2({
  density,
  className,
  children,
  chevronPlacement = "end",
  ...props
}) {
  return /* @__PURE__ */ jsx6(AccordionPrimitive.Header, {
    className: "flex min-w-0",
    children: /* @__PURE__ */ jsxs5(AccordionPrimitive.Trigger, {
      "data-density": density,
      "data-slot": "accordion-trigger",
      "data-chevron-placement": chevronPlacement,
      className: (state) => cn2("group/accordion-trigger relative flex min-w-0 flex-1 items-start border border-transparent bg-muted px-control-x py-2.5 text-start text-sm font-semibold text-foreground wrap-break-word transition-colors outline-none hover:not-data-disabled:underline focus-visible:border-ring focus-visible:ring-1 focus-visible:ring-ring focus-visible:ring-inset data-disabled:cursor-not-allowed data-disabled:opacity-50 control-text-trim **:data-[slot=accordion-trigger-icon]:size-4 **:data-[slot=accordion-trigger-icon]:text-muted-foreground", chevronPlacement === "end" ? "justify-between" : "justify-start gap-2", typeof className === "function" ? className(state) : className),
      ...props,
      children: [
        wrapControlText(children),
        /* @__PURE__ */ jsxs5("span", {
          "data-slot": "accordion-trigger-icon-wrap",
          className: cn2("pointer-events-none inline-flex h-[1cap] shrink-0 items-center", chevronPlacement === "end" && "ms-auto"),
          children: [
            /* @__PURE__ */ jsx6(ChevronDownIcon, {
              "data-slot": "accordion-trigger-icon",
              className: "pointer-events-none shrink-0 group-aria-expanded/accordion-trigger:hidden"
            }),
            /* @__PURE__ */ jsx6(ChevronUpIcon, {
              "data-slot": "accordion-trigger-icon",
              className: "pointer-events-none hidden shrink-0 group-aria-expanded/accordion-trigger:inline"
            })
          ]
        })
      ]
    })
  });
}
function AccordionContent2({ density, className, children, ...props }) {
  return /* @__PURE__ */ jsx6(AccordionPrimitive.Panel, {
    "data-density": density,
    "data-slot": "accordion-content",
    className: (state) => cn2("h-(--accordion-panel-height) overflow-hidden text-sm transition-[height] duration-200 ease-out data-ending-style:h-0 data-starting-style:h-0", typeof className === "function" ? className(state) : className),
    ...props,
    children: /* @__PURE__ */ jsx6("div", {
      className: "min-w-0 px-[calc(var(--ag-control-x)+1px)] pt-3 pb-4 [&_a]:underline [&_a]:underline-offset-3 [&_a]:hover:text-foreground [&>p:not(:last-child)]:mb-4",
      children
    })
  });
}
// src/components/OptionCardGroup.tsx
import { useId, useLayoutEffect, useRef as useRef2, useState as useState2 } from "react";
import { Checkbox as CheckboxPrimitive } from "@base-ui/react/checkbox";
import { CheckboxGroup as CheckboxGroupPrimitive } from "@base-ui/react/checkbox-group";
import { Radio as RadioPrimitive } from "@base-ui/react/radio";
import { RadioGroup as RadioGroupPrimitive } from "@base-ui/react/radio-group";
import { CheckIcon as CheckIcon4, ChevronDownIcon as ChevronDownIcon2 } from "lucide-react";
import { jsx as jsx7, jsxs as jsxs6, Fragment as Fragment4 } from "react/jsx-runtime";
"use client";
function getGroupClass(layout) {
  return layout === "row" ? "flex w-full flex-wrap gap-2 [&>[data-slot=option-card-item]:not([data-span=full])]:min-w-[min(100%,14rem)] [&>[data-slot=option-card-item]:not([data-span=full])]:flex-1 [&>[data-slot=option-card-item][data-span=full]]:basis-full" : "grid w-full gap-2";
}
function OptionCardGroup2({
  analytics,
  density,
  layout = "stack",
  className,
  ...props
}) {
  const trackedOnValueChange = useAnalyticsCallback("OptionCardGroup", analytics, { name: "ui.change-request" }, props.onValueChange);
  return /* @__PURE__ */ jsx7(RadioGroupPrimitive, {
    "data-density": density,
    "data-slot": "option-card-group",
    "data-layout": layout,
    className: (state) => cn2(getGroupClass(layout), typeof className === "function" ? className(state) : className),
    ...props,
    onValueChange: trackedOnValueChange
  });
}
function OptionCheckboxGroup2({
  analytics,
  density,
  layout = "stack",
  className,
  ...props
}) {
  const trackedOnValueChange = useAnalyticsCallback("OptionCheckboxGroup", analytics, { name: "ui.change-request" }, props.onValueChange);
  return /* @__PURE__ */ jsx7(CheckboxGroupPrimitive, {
    "data-density": density,
    "data-slot": "option-checkbox-group",
    "data-layout": layout,
    className: (state) => cn2(getGroupClass(layout), typeof className === "function" ? className(state) : className),
    ...props,
    onValueChange: trackedOnValueChange
  });
}
var CARD_CLASS = "group/option-card grid h-full w-full cursor-pointer grid-cols-[max-content_minmax(0,1fr)] content-start items-start gap-x-2 rounded-md border border-input bg-card p-panel-sm text-start text-sm text-card-foreground transition-colors outline-none hover:bg-muted/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring focus-visible:outline-solid data-checked:border-primary data-checked:ring-1 data-checked:ring-primary forced-colors:data-checked:border-[color:Highlight] aria-invalid:not-data-checked:border-destructive data-disabled:cursor-not-allowed data-disabled:opacity-50 data-disabled:hover:bg-card data-readonly:cursor-default data-folding:pb-10";
var CARD_CONTROL_SELECTOR = '[data-slot="option-card"], [data-slot="option-checkbox-card"]';
function useFold(lines) {
  const ref = useRef2(null);
  const [isOverflowing, setIsOverflowing] = useState2(false);
  const [isOpen, setIsOpen] = useState2(false);
  const [height, setHeight] = useState2();
  useLayoutEffect(() => {
    const element = ref.current;
    if (!element || lines === undefined || isOpen)
      return;
    const measure = () => {
      setHeight(lines * getLineHeight(element));
      setIsOverflowing(element.scrollHeight > element.clientHeight + 1);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => observer.disconnect();
  }, [lines, isOpen]);
  return {
    ref,
    height,
    isFoldable: lines !== undefined && isOverflowing && !isOpen,
    isOpen,
    open: () => setIsOpen(true)
  };
}
function getLineHeight(element) {
  const walker = element.ownerDocument.createTreeWalker(element, NodeFilter.SHOW_TEXT, (node) => node.textContent?.trim() ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP);
  const text = walker.nextNode()?.parentElement ?? element;
  const style = getComputedStyle(text);
  const lineHeight = Number.parseFloat(style.lineHeight);
  return Number.isFinite(lineHeight) ? lineHeight : Number.parseFloat(style.fontSize) * 1.2;
}
function getDescribedBy(ids, props) {
  return props.description === undefined && props.reason === undefined ? undefined : ids.description;
}
function OptionCardContent({
  ids,
  fold,
  marker,
  label,
  description,
  descriptionLines,
  recommended = false,
  recommendedLabel = "Recommended",
  reason,
  image
}) {
  const isFolded = descriptionLines !== undefined && !fold.isOpen;
  return /* @__PURE__ */ jsxs6(Fragment4, {
    children: [
      image !== undefined && /* @__PURE__ */ jsx7("span", {
        "data-slot": "option-card-image",
        className: "col-span-full mb-2 block overflow-hidden rounded-sm border border-border",
        children: image
      }),
      /* @__PURE__ */ jsx7("span", {
        "data-slot": "option-card-marker",
        "aria-hidden": "true",
        className: "font-mono leading-5 text-muted-foreground group-data-checked/option-card:text-primary forced-colors:group-data-checked/option-card:text-[color:Highlight]",
        children: marker
      }),
      /* @__PURE__ */ jsxs6("span", {
        className: "flex min-w-0 flex-col gap-1",
        children: [
          /* @__PURE__ */ jsxs6("span", {
            className: "flex flex-wrap items-center gap-x-2 gap-y-1",
            children: [
              /* @__PURE__ */ jsx7("span", {
                id: ids.label,
                "data-slot": "option-card-label",
                className: "leading-5 font-semibold wrap-break-word",
                children: label
              }),
              recommended && /* @__PURE__ */ jsx7(Badge2, {
                id: ids.tag,
                "data-slot": "option-card-recommended",
                variant: "success",
                className: "uppercase",
                children: recommendedLabel
              })
            ]
          }),
          (description !== undefined || reason !== undefined) && /* @__PURE__ */ jsxs6("span", {
            id: ids.description,
            ref: fold.ref,
            "data-slot": "option-card-description",
            "data-folded": isFolded || undefined,
            className: "flex flex-col gap-1 text-muted-foreground wrap-break-word data-folded:overflow-hidden",
            style: isFolded ? { maxHeight: fold.height === undefined ? `calc(${descriptionLines} * 1lh)` : fold.height } : undefined,
            children: [
              description !== undefined && /* @__PURE__ */ jsx7("span", {
                className: "block",
                children: description
              }),
              reason !== undefined && /* @__PURE__ */ jsxs6("span", {
                "data-slot": "option-card-reason",
                className: "flow-root",
                children: [
                  /* @__PURE__ */ jsx7("span", {
                    className: "float-start me-1 font-semibold",
                    children: "Why:"
                  }),
                  reason
                ]
              })
            ]
          })
        ]
      })
    ]
  });
}
function FoldToggle({ fold, descriptionId }) {
  if (!fold.isFoldable)
    return null;
  return /* @__PURE__ */ jsxs6(Button2, {
    type: "button",
    variant: "outline",
    size: "xs",
    "data-slot": "option-card-fold",
    "aria-expanded": false,
    "aria-controls": descriptionId,
    className: "absolute end-3 bottom-1.5",
    onClick: () => {
      fold.ref.current?.closest(CARD_CONTROL_SELECTOR)?.focus();
      fold.open();
    },
    children: [
      /* @__PURE__ */ jsx7(ChevronDownIcon2, {
        "aria-hidden": "true",
        "data-icon": "inline-start"
      }),
      "More"
    ]
  });
}
function useOptionCardIds() {
  const id = useId();
  return { label: `${id}-label`, tag: `${id}-recommended`, description: `${id}-description` };
}
function OptionCard2({
  label,
  description,
  descriptionLines,
  recommended = false,
  recommendedLabel,
  reason,
  image,
  marker,
  span = "auto",
  density,
  className,
  ...props
}) {
  const ids = useOptionCardIds();
  const fold = useFold(descriptionLines);
  const radioMarker = /* @__PURE__ */ jsxs6("span", {
    className: "flex items-start gap-1.5",
    children: [
      /* @__PURE__ */ jsx7("span", {
        "data-slot": "option-card-radio",
        className: "mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full border border-input group-data-checked/option-card:border-primary",
        children: /* @__PURE__ */ jsx7("span", {
          className: "hidden size-2 rounded-full bg-primary group-data-checked/option-card:block forced-colors:bg-[Highlight]"
        })
      }),
      marker
    ]
  });
  const content = {
    label,
    description,
    descriptionLines,
    recommended,
    recommendedLabel,
    reason,
    image,
    marker: radioMarker
  };
  return /* @__PURE__ */ jsxs6("div", {
    "data-slot": "option-card-item",
    "data-span": span === "full" ? "full" : undefined,
    className: cn2("relative min-w-0", span === "full" && "col-span-full"),
    children: [
      /* @__PURE__ */ jsx7(RadioPrimitive.Root, {
        "data-density": density,
        "data-slot": "option-card",
        "data-recommended": recommended || undefined,
        "data-folding": fold.isFoldable || undefined,
        "aria-labelledby": recommended ? `${ids.label} ${ids.tag}` : ids.label,
        "aria-describedby": getDescribedBy(ids, content),
        className: (state) => cn2(CARD_CLASS, typeof className === "function" ? className(state) : className),
        ...props,
        children: /* @__PURE__ */ jsx7(OptionCardContent, {
          ids,
          fold,
          ...content
        })
      }),
      /* @__PURE__ */ jsx7(FoldToggle, {
        fold,
        descriptionId: ids.description
      })
    ]
  });
}
function OptionCheckboxCard2({
  label,
  description,
  descriptionLines,
  recommended = false,
  recommendedLabel,
  reason,
  image,
  span = "auto",
  density,
  className,
  ...props
}) {
  const ids = useOptionCardIds();
  const fold = useFold(descriptionLines);
  const marker = /* @__PURE__ */ jsx7("span", {
    "data-slot": "option-checkbox-indicator",
    className: "mt-0.5 flex size-4 items-center justify-center rounded-sm border border-input group-data-checked/option-card:border-primary group-data-checked/option-card:bg-primary group-data-checked/option-card:text-primary-foreground [&>svg]:size-3.5",
    children: /* @__PURE__ */ jsx7(CheckIcon4, {
      className: "hidden group-data-checked/option-card:block"
    })
  });
  const content = { label, description, descriptionLines, recommended, recommendedLabel, reason, image, marker };
  return /* @__PURE__ */ jsxs6("div", {
    "data-slot": "option-card-item",
    "data-span": span === "full" ? "full" : undefined,
    className: cn2("relative min-w-0", span === "full" && "col-span-full"),
    children: [
      /* @__PURE__ */ jsx7(CheckboxPrimitive.Root, {
        "data-density": density,
        "data-slot": "option-checkbox-card",
        "data-recommended": recommended || undefined,
        "data-folding": fold.isFoldable || undefined,
        "aria-labelledby": recommended ? `${ids.label} ${ids.tag}` : ids.label,
        "aria-describedby": getDescribedBy(ids, content),
        className: (state) => cn2(CARD_CLASS, typeof className === "function" ? className(state) : className),
        ...props,
        children: /* @__PURE__ */ jsx7(OptionCardContent, {
          ids,
          fold,
          ...content
        })
      }),
      /* @__PURE__ */ jsx7(FoldToggle, {
        fold,
        descriptionId: ids.description
      })
    ]
  });
}
// src/components/EmptyState.tsx
import { jsx as jsx8, jsxs as jsxs7 } from "react/jsx-runtime";
function EmptyState3({ title, description, children }) {
  return /* @__PURE__ */ jsxs7(Empty2, {
    children: [
      /* @__PURE__ */ jsxs7(EmptyHeader2, {
        children: [
          /* @__PURE__ */ jsx8(EmptyTitle2, {
            children: title
          }),
          /* @__PURE__ */ jsx8(EmptyDescription2, {
            children: description
          })
        ]
      }),
      children && /* @__PURE__ */ jsx8(EmptyContent2, {
        children
      })
    ]
  });
}
// src/components/PageMessage.tsx
import { useId as useId2 } from "react";
import { jsx as jsx9, jsxs as jsxs8 } from "react/jsx-runtime";
function PageMessage2({ title, description, children }) {
  const titleId = useId2();
  const descriptionId = useId2();
  return /* @__PURE__ */ jsx9("main", {
    "aria-labelledby": titleId,
    "aria-describedby": description == null ? undefined : descriptionId,
    className: "grid min-h-dvh w-full place-items-center bg-background text-foreground",
    children: /* @__PURE__ */ jsxs8(Empty2, {
      children: [
        /* @__PURE__ */ jsxs8(EmptyHeader2, {
          children: [
            /* @__PURE__ */ jsx9(EmptyTitle2, {
              children: /* @__PURE__ */ jsx9("h1", {
                id: titleId,
                children: title
              })
            }),
            description != null && /* @__PURE__ */ jsx9(EmptyDescription2, {
              id: descriptionId,
              children: description
            })
          ]
        }),
        children != null && /* @__PURE__ */ jsx9(EmptyContent2, {
          children
        })
      ]
    })
  });
}
// src/components/ActionBar.tsx
import { jsx as jsx10, jsxs as jsxs9 } from "react/jsx-runtime";
function ActionBar2({
  sticky = false,
  stuck = false,
  surface = "background",
  progress,
  className,
  children,
  ...props
}) {
  return /* @__PURE__ */ jsxs9("div", {
    "data-slot": "action-bar",
    "data-stuck": stuck || undefined,
    className: cn2("relative flex flex-col border-t border-border", sticky && "sticky bottom-0 z-10", surface === "card" ? "bg-card" : "bg-background", stuck ? "gap-1 py-2" : "gap-2 pt-panel", className),
    ...props,
    children: [
      progress !== undefined && /* @__PURE__ */ jsx10("span", {
        "aria-hidden": "true",
        "data-slot": "action-bar-meter",
        className: "absolute -top-px start-0 h-0.5 bg-primary forced-colors:bg-[CanvasText]",
        style: { width: `${Math.round(Math.min(1, Math.max(0, progress)) * 100)}%` }
      }),
      children
    ]
  });
}
function ActionBarRow2({
  justify = "start",
  align = "center",
  wrap = true,
  className,
  ...props
}) {
  return /* @__PURE__ */ jsx10("div", {
    "data-slot": "action-bar-row",
    className: cn2("flex min-w-0 gap-x-4 gap-y-1 text-xs", wrap ? "flex-wrap" : "flex-nowrap", align === "end" ? "items-end" : align === "start" ? "items-start" : "items-center", justify === "between" ? "justify-between" : justify === "end" ? "justify-end" : "justify-start", className),
    ...props
  });
}
// src/components/ErrorSummary.tsx
import { useId as useId3 } from "react";
import { jsx as jsx11, jsxs as jsxs10 } from "react/jsx-runtime";
function ErrorSummary2({ title, headingLevel = 2, className, children, ...props }) {
  const titleId = useId3();
  const Heading = `h${headingLevel}`;
  return /* @__PURE__ */ jsxs10("section", {
    "aria-labelledby": titleId,
    "data-slot": "error-summary",
    "data-scroll": "none",
    className: cn2("flex flex-col gap-2 rounded-md border border-destructive p-panel text-sm forced-colors:border-[CanvasText]", className),
    ...props,
    children: [
      /* @__PURE__ */ jsx11(Heading, {
        id: titleId,
        className: "font-medium text-destructive",
        children: title
      }),
      /* @__PURE__ */ jsx11("ul", {
        className: "flex flex-col gap-1",
        children
      })
    ]
  });
}
function ErrorSummaryItem2({ onSelect, children }) {
  return /* @__PURE__ */ jsx11("li", {
    "data-slot": "error-summary-item",
    children: /* @__PURE__ */ jsx11(Button2, {
      type: "button",
      variant: "link",
      size: "inline",
      className: "text-start whitespace-normal",
      onClick: onSelect,
      children
    })
  });
}
// src/components/Outline.tsx
import { useId as useId4 } from "react";
import { jsx as jsx12, jsxs as jsxs11 } from "react/jsx-runtime";
function Outline2({ className, ...props }) {
  return /* @__PURE__ */ jsx12("div", {
    "data-slot": "outline",
    className: cn2("flex min-w-0 flex-col gap-3 text-sm", className),
    ...props
  });
}
function OutlineSection2({ title, meta, children }) {
  const titleId = useId4();
  return /* @__PURE__ */ jsxs11("section", {
    "aria-labelledby": titleId,
    "data-slot": "outline-section",
    className: "flex min-w-0 flex-col gap-1",
    children: [
      /* @__PURE__ */ jsxs11("div", {
        className: "flex min-w-0 items-baseline justify-between gap-2",
        children: [
          /* @__PURE__ */ jsx12("p", {
            id: titleId,
            className: "min-w-0 font-medium break-words",
            children: title
          }),
          meta != null && /* @__PURE__ */ jsx12("span", {
            className: "shrink-0 text-xs text-muted-foreground",
            children: meta
          })
        ]
      }),
      /* @__PURE__ */ jsx12("ul", {
        className: "flex flex-col",
        children
      })
    ]
  });
}
function OutlineItem2({ label, state, onSelect }) {
  return /* @__PURE__ */ jsx12("li", {
    "data-slot": "outline-item",
    children: /* @__PURE__ */ jsxs11("button", {
      type: "button",
      className: "flex w-full min-w-0 items-baseline justify-between gap-2 rounded-sm px-1.5 py-1 text-start outline-none hover:bg-accent hover:text-accent-foreground focus-visible:ring-1 focus-visible:ring-ring",
      onClick: onSelect,
      children: [
        /* @__PURE__ */ jsx12("span", {
          className: "min-w-0",
          children: label
        }),
        state != null && /* @__PURE__ */ jsx12("span", {
          className: "shrink-0 text-xs text-muted-foreground",
          children: state
        })
      ]
    })
  });
}
// src/components/TreeDiagram.tsx
import { useId as useId5 } from "react";
import { CheckIcon as CheckIcon5, TriangleAlertIcon } from "lucide-react";
import { jsx as jsx13, jsxs as jsxs12, Fragment as Fragment5 } from "react/jsx-runtime";
var LIST = {
  item: "flex min-w-0 flex-col gap-2",
  children: "ms-3 flex min-w-0 flex-col gap-2 border-s ps-3",
  node: "w-full"
};
var TREE_UP_TO_3 = {
  item: cn2(LIST.item, "@xl/tree:flex-row @xl/tree:items-start @xl/tree:gap-0"),
  children: cn2(LIST.children, "relative @xl/tree:ms-0 @xl/tree:border-s-0 @xl/tree:ps-6", "@xl/tree:before:absolute @xl/tree:before:start-0 @xl/tree:before:top-4 @xl/tree:before:w-3 @xl/tree:before:border-t @xl/tree:before:border-border", "@xl/tree:*:relative @xl/tree:*:before:absolute @xl/tree:*:before:-start-3 @xl/tree:*:before:top-4 @xl/tree:*:before:w-3 @xl/tree:*:before:border-t @xl/tree:*:before:border-border", "@xl/tree:*:after:absolute @xl/tree:*:after:-start-3 @xl/tree:*:after:-top-2 @xl/tree:*:after:bottom-0 @xl/tree:*:after:border-s @xl/tree:*:after:border-border", "@xl/tree:*:first:after:top-4 @xl/tree:*:last:after:bottom-auto @xl/tree:*:last:after:h-6 @xl/tree:*:only:after:hidden"),
  node: "w-full @xl/tree:w-40 @xl/tree:shrink-0"
};
var TREE_OF_4 = {
  item: cn2(LIST.item, "@3xl/tree:flex-row @3xl/tree:items-start @3xl/tree:gap-0"),
  children: cn2(LIST.children, "relative @3xl/tree:ms-0 @3xl/tree:border-s-0 @3xl/tree:ps-6", "@3xl/tree:before:absolute @3xl/tree:before:start-0 @3xl/tree:before:top-4 @3xl/tree:before:w-3 @3xl/tree:before:border-t @3xl/tree:before:border-border", "@3xl/tree:*:relative @3xl/tree:*:before:absolute @3xl/tree:*:before:-start-3 @3xl/tree:*:before:top-4 @3xl/tree:*:before:w-3 @3xl/tree:*:before:border-t @3xl/tree:*:before:border-border", "@3xl/tree:*:after:absolute @3xl/tree:*:after:-start-3 @3xl/tree:*:after:-top-2 @3xl/tree:*:after:bottom-0 @3xl/tree:*:after:border-s @3xl/tree:*:after:border-border", "@3xl/tree:*:first:after:top-4 @3xl/tree:*:last:after:bottom-auto @3xl/tree:*:last:after:h-6 @3xl/tree:*:only:after:hidden"),
  node: "w-full @3xl/tree:w-40 @3xl/tree:shrink-0"
};
function getDepth(nodes) {
  return nodes.length ? 1 + Math.max(...nodes.map((node) => getDepth(node.children ?? []))) : 0;
}
function getLayout(nodes) {
  const depth = getDepth(nodes);
  if (depth <= 3)
    return TREE_UP_TO_3;
  return depth === 4 ? TREE_OF_4 : LIST;
}
var NODE_CLASSES = {
  done: "text-muted-foreground",
  current: "border-foreground font-semibold",
  attention: "border-warning",
  planned: "border-dashed text-muted-foreground"
};
var STATE_ICONS = {
  done: /* @__PURE__ */ jsx13(CheckIcon5, {
    "aria-hidden": true,
    className: "mt-0.5 size-3.5 shrink-0"
  }),
  attention: /* @__PURE__ */ jsx13(TriangleAlertIcon, {
    "aria-hidden": true,
    className: "mt-0.5 size-3.5 shrink-0"
  })
};
function Node2({ node, className }) {
  const { label, state, stateLabel, detail, note, action } = node;
  const actionId = useId5();
  const content = /* @__PURE__ */ jsxs12(Fragment5, {
    children: [
      STATE_ICONS[state],
      /* @__PURE__ */ jsxs12("span", {
        className: "flex min-w-0 flex-1 flex-col gap-0.5",
        children: [
          /* @__PURE__ */ jsx13("span", {
            className: "break-words",
            children: label
          }),
          /* @__PURE__ */ jsxs12("span", {
            className: "line-clamp-3 text-xs font-normal break-words",
            children: [
              /* @__PURE__ */ jsx13("span", {
                className: cn2(state === "done" && detail != null && "sr-only"),
                children: stateLabel
              }),
              detail != null && /* @__PURE__ */ jsxs12(Fragment5, {
                children: [
                  /* @__PURE__ */ jsx13("span", {
                    className: cn2(state === "done" && "sr-only"),
                    children: ": "
                  }),
                  detail
                ]
              })
            ]
          }),
          note != null && /* @__PURE__ */ jsx13("span", {
            className: "text-xs font-normal break-words",
            children: note
          })
        ]
      }),
      action && /* @__PURE__ */ jsxs12(Fragment5, {
        children: [
          /* @__PURE__ */ jsx13("span", {
            id: actionId,
            hidden: true,
            children: action.label
          }),
          /* @__PURE__ */ jsx13("span", {
            "aria-hidden": true,
            className: "mt-0.5 shrink-0 [&_svg]:size-3.5",
            children: action.icon
          })
        ]
      })
    ]
  });
  const classes = cn2("flex min-w-0 items-start gap-1.5 rounded-md border bg-background px-2 py-1.5 text-start text-sm", NODE_CLASSES[state], className);
  if (!action)
    return /* @__PURE__ */ jsx13("div", {
      "data-slot": "tree-diagram-node",
      "data-state": state,
      className: classes,
      children: content
    });
  return /* @__PURE__ */ jsx13("button", {
    type: "button",
    "data-slot": "tree-diagram-node",
    "data-state": state,
    "aria-describedby": actionId,
    className: cn2(classes, "outline-none hover:bg-accent hover:text-accent-foreground focus-visible:ring-1 focus-visible:ring-ring"),
    onClick: action.onSelect,
    children: content
  });
}
function Branch({ nodes, layout }) {
  return nodes.map((node) => /* @__PURE__ */ jsxs12("li", {
    "data-slot": "tree-diagram-item",
    className: layout.item,
    children: [
      /* @__PURE__ */ jsx13(Node2, {
        node,
        className: layout.node
      }),
      node.children?.length ? /* @__PURE__ */ jsx13("ul", {
        className: layout.children,
        children: /* @__PURE__ */ jsx13(Branch, {
          nodes: node.children,
          layout
        })
      }) : null
    ]
  }, node.id));
}
function TreeDiagram2({ label, nodes }) {
  return /* @__PURE__ */ jsx13("div", {
    "data-slot": "tree-diagram",
    className: "@container/tree min-w-0",
    children: /* @__PURE__ */ jsx13("ul", {
      "aria-label": label,
      className: "flex min-w-0 flex-col gap-2",
      children: /* @__PURE__ */ jsx13(Branch, {
        nodes,
        layout: getLayout(nodes)
      })
    })
  });
}
// src/components/DataViewer.tsx
import { Fragment as Fragment6 } from "react";
import { jsx as jsx14, jsxs as jsxs13, Fragment as Fragment7 } from "react/jsx-runtime";
var ACRONYMS = new Map([
  ["api", "API"],
  ["http", "HTTP"],
  ["https", "HTTPS"],
  ["id", "ID"],
  ["ids", "IDs"],
  ["json", "JSON"],
  ["url", "URL"],
  ["urls", "URLs"],
  ["uuid", "UUID"]
]);
function formatDataLabel2(key) {
  const label = key.replace(/([a-z0-9])([A-Z])/g, "$1 $2").split(/[\s_-]+/).filter(Boolean).map((word) => ACRONYMS.get(word.toLowerCase()) ?? word.toLowerCase()).join(" ");
  return label.charAt(0).toUpperCase() + label.slice(1);
}
function isRecord(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
function isNested(value) {
  return Array.isArray(value) || isRecord(value);
}
function Placeholder({ children }) {
  return /* @__PURE__ */ jsx14("span", {
    className: "text-muted-foreground italic",
    children
  });
}
function DataValue({ value, formatLabel }) {
  if (Array.isArray(value)) {
    if (value.length === 0)
      return /* @__PURE__ */ jsx14(Placeholder, {
        children: "None"
      });
    return value.some(isNested) ? /* @__PURE__ */ jsx14("ol", {
      className: "flex list-decimal flex-col gap-2 pl-5 marker:text-muted-foreground",
      children: value.map((item, index) => /* @__PURE__ */ jsx14("li", {
        className: "min-w-0",
        children: /* @__PURE__ */ jsx14(DataValue, {
          value: item,
          formatLabel
        })
      }, index))
    }) : /* @__PURE__ */ jsx14("ul", {
      className: "flex flex-wrap gap-x-3 gap-y-1",
      children: value.map((item, index) => /* @__PURE__ */ jsx14("li", {
        className: "min-w-0 break-words",
        children: /* @__PURE__ */ jsx14(DataValue, {
          value: item,
          formatLabel
        })
      }, index))
    });
  }
  if (isRecord(value)) {
    const entries = Object.entries(value);
    if (entries.length === 0)
      return /* @__PURE__ */ jsx14(Placeholder, {
        children: "None"
      });
    return /* @__PURE__ */ jsx14("dl", {
      className: "grid grid-cols-[minmax(0,max-content)_minmax(0,1fr)] gap-x-4 gap-y-1",
      children: entries.map(([key, item]) => /* @__PURE__ */ jsxs13(Fragment6, {
        children: [
          /* @__PURE__ */ jsx14("dt", {
            className: "min-w-0 break-words text-muted-foreground",
            children: formatLabel(key)
          }),
          /* @__PURE__ */ jsx14("dd", {
            className: cn2("min-w-0 break-words", isRecord(item) && "border-l border-border pl-3"),
            children: /* @__PURE__ */ jsx14(DataValue, {
              value: item,
              formatLabel
            })
          })
        ]
      }, key))
    });
  }
  if (value === null || value === undefined)
    return /* @__PURE__ */ jsx14(Placeholder, {
      children: "None"
    });
  if (typeof value === "boolean")
    return /* @__PURE__ */ jsx14(Fragment7, {
      children: value ? "Yes" : "No"
    });
  if (value === "")
    return /* @__PURE__ */ jsx14(Placeholder, {
      children: "Empty"
    });
  return /* @__PURE__ */ jsx14(Fragment7, {
    children: String(value)
  });
}
function DataViewer2({
  value,
  label = "Data",
  formatLabel = formatDataLabel2,
  density,
  className,
  ...props
}) {
  return /* @__PURE__ */ jsx14("section", {
    "aria-label": label,
    "data-density": density,
    "data-slot": "data-viewer",
    className: cn2("min-w-0 text-sm", className),
    ...props,
    children: /* @__PURE__ */ jsx14(DataValue, {
      value,
      formatLabel
    })
  });
}
// src/components/JsonViewer.tsx
import { jsx as jsx15 } from "react/jsx-runtime";
function JsonViewer2({ value, label = "JSON", rows = 12 }) {
  return /* @__PURE__ */ jsx15(Textarea2, {
    readOnly: true,
    rows,
    "aria-label": label,
    value: JSON.stringify(value ?? null, null, 2) ?? "null"
  });
}
// src/components/AlertDialog.tsx
import { XIcon as XIcon2 } from "lucide-react";
import { AlertDialog as AlertDialogPrimitive } from "@base-ui/react/alert-dialog";
import { useDirection as useDirection3 } from "@base-ui/react/direction-provider";
import { jsx as jsx16, jsxs as jsxs14 } from "react/jsx-runtime";
"use client";
function AlertDialog2({
  analytics,
  ...props
}) {
  const trackedOnOpenChange = useAnalyticsCallback("AlertDialog", analytics, (open, _details) => ({ name: "ui.open-request", open }), props.onOpenChange);
  return /* @__PURE__ */ jsx16(AlertDialogPrimitive.Root, {
    "data-slot": "alert-dialog",
    ...props,
    onOpenChange: trackedOnOpenChange
  });
}
function AlertDialogTrigger2({ ...props }) {
  return /* @__PURE__ */ jsx16(AlertDialogPrimitive.Trigger, {
    "data-slot": "alert-dialog-trigger",
    ...props
  });
}
function AlertDialogPortal2({ container, ref, children, ...props }) {
  const resolvedContainer = usePortalContainer2(container);
  const portal = usePortalNode(ref);
  return /* @__PURE__ */ jsx16(AlertDialogPrimitive.Portal, {
    "data-slot": "alert-dialog-portal",
    container: resolvedContainer,
    ref: portal.ref,
    ...props,
    children: /* @__PURE__ */ jsx16(PortalProvider2, {
      container: portal.node,
      children
    })
  });
}
function AlertDialogOverlay2({ density, className, ...props }) {
  const resolvedDensity = useDensity(density);
  return /* @__PURE__ */ jsx16(AlertDialogPrimitive.Backdrop, {
    "data-density": resolvedDensity,
    "data-slot": "alert-dialog-overlay",
    className: (state) => cn2("fixed inset-0 isolate bg-backdrop duration-120 data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0 motion-reduce:data-open:animate-none motion-reduce:data-closed:animate-none", typeof className === "function" ? className(state) : className),
    ...props
  });
}
function AlertDialogContent2({ density, className, size = "default", ...props }) {
  const resolvedDensity = useDensity(density);
  const direction = useDirection3();
  return /* @__PURE__ */ jsxs14(AlertDialogPortal2, {
    children: [
      /* @__PURE__ */ jsx16(AlertDialogOverlay2, {}),
      /* @__PURE__ */ jsx16(AlertDialogPrimitive.Popup, {
        dir: direction,
        "data-density": resolvedDensity,
        "data-slot": "alert-dialog-content",
        "data-scroll": "none",
        "data-size": size,
        className: (state) => cn2("group/alert-dialog-content fixed top-1/2 left-1/2 flex min-h-0 max-h-[calc(100dvh-2rem)] w-full flex-col -translate-x-1/2 -translate-y-1/2 gap-panel rounded-md bg-popover p-panel text-popover-foreground border border-frame-edge shadow-frame duration-120 outline-none data-[size=default]:max-w-xs data-[size=sm]:max-w-xs data-[size=default]:sm:max-w-sm data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0 motion-reduce:data-open:animate-none motion-reduce:data-closed:animate-none", typeof className === "function" ? className(state) : className),
        ...props
      })
    ]
  });
}
function AlertDialogHeader2({ density, className, ...props }) {
  return /* @__PURE__ */ jsx16("div", {
    "data-density": density,
    "data-slot": "alert-dialog-header",
    className: cn2("grid shrink-0 grid-rows-[auto_1fr] place-items-center gap-control-gap text-center has-data-[slot=alert-dialog-media]:grid-rows-[auto_auto_1fr] has-data-[slot=alert-dialog-media]:gap-x-4 sm:group-data-[size=default]/alert-dialog-content:place-items-start sm:group-data-[size=default]/alert-dialog-content:text-start sm:group-data-[size=default]/alert-dialog-content:has-data-[slot=alert-dialog-media]:grid-rows-[auto_1fr]", className),
    ...props
  });
}
function AlertDialogFooter2({ density, className, ...props }) {
  return /* @__PURE__ */ jsx16("div", {
    "data-density": density,
    "data-slot": "alert-dialog-footer",
    className: cn2("-mx-panel -mb-panel flex shrink-0 flex-col-reverse gap-2 rounded-b-md border-t bg-muted/50 p-panel group-data-[size=sm]/alert-dialog-content:grid group-data-[size=sm]/alert-dialog-content:grid-cols-2 sm:flex-row sm:justify-end", className),
    ...props
  });
}
function AlertDialogMedia2({ density, className, ...props }) {
  return /* @__PURE__ */ jsx16("div", {
    "data-density": density,
    "data-slot": "alert-dialog-media",
    className: cn2("mb-2 inline-flex size-10 items-center justify-center rounded-md bg-muted sm:group-data-[size=default]/alert-dialog-content:row-span-2 *:[svg:not([class*='size-'])]:size-control-xs", className),
    ...props
  });
}
function AlertDialogTitle2({ density, className, ...props }) {
  return /* @__PURE__ */ jsx16(AlertDialogPrimitive.Title, {
    "data-density": density,
    "data-slot": "alert-dialog-title",
    className: (state) => cn2("text-base font-medium sm:group-data-[size=default]/alert-dialog-content:group-has-data-[slot=alert-dialog-media]/alert-dialog-content:col-start-2", typeof className === "function" ? className(state) : className),
    ...props
  });
}
function AlertDialogDescription2({ density, className, ...props }) {
  return /* @__PURE__ */ jsx16(AlertDialogPrimitive.Description, {
    "data-density": density,
    "data-slot": "alert-dialog-description",
    className: (state) => cn2("text-sm text-balance text-muted-foreground md:text-pretty *:[a]:underline *:[a]:underline-offset-3 *:[a]:hover:text-foreground", typeof className === "function" ? className(state) : className),
    ...props
  });
}
function AlertDialogAction2({ density, className, ...props }) {
  return /* @__PURE__ */ jsx16(Button2, {
    "data-density": density,
    "data-slot": "alert-dialog-action",
    className,
    ...props
  });
}
function AlertDialogCancel2({
  density,
  className,
  variant = "outline",
  size = "default",
  children,
  ...props
}) {
  return /* @__PURE__ */ jsxs14(AlertDialogPrimitive.Close, {
    "data-density": density,
    "data-slot": "alert-dialog-cancel",
    className,
    render: /* @__PURE__ */ jsx16(Button2, {
      variant,
      size
    }),
    ...props,
    children: [
      typeof children === "string" && /* @__PURE__ */ jsx16(XIcon2, {
        "aria-hidden": "true",
        "data-icon": "inline-start"
      }),
      children
    ]
  });
}
// src/components/DensityProvider.tsx
import { mergeProps as mergeProps2 } from "@base-ui/react/merge-props";
import { useRender as useRender2 } from "@base-ui/react/use-render";
import { jsx as jsx17 } from "react/jsx-runtime";
var TOUCH_QUERY = "(width < 48rem), (pointer: coarse)";
function DensityProvider2({
  density = "comfortable",
  touchOnMobile = false,
  className,
  render,
  ...props
}) {
  const matchesTouchQuery = useMediaQuery2(TOUCH_QUERY);
  const resolvedDensity = touchOnMobile && matchesTouchQuery ? "touch" : density;
  const element = useRender2({
    defaultTagName: "div",
    props: mergeProps2({ className: cn2("font-sans text-base leading-(--ag-leading)", className) }, props),
    render,
    state: { slot: "density-provider", density: resolvedDensity }
  });
  return /* @__PURE__ */ jsx17(DensityContext.Provider, {
    value: resolvedDensity,
    children: element
  });
}
// src/hooks/useDocumentGuard.ts
import { useEffect } from "react";
var registrations = new WeakMap;
function useDocumentGuard(observe, ownerDocument) {
  useEffect(() => {
    if (process.env.NODE_ENV === "production")
      return;
    const target = ownerDocument ?? document;
    let observers = registrations.get(target);
    if (!observers) {
      observers = new Map;
      registrations.set(target, observers);
    }
    let registration = observers.get(observe);
    if (!registration) {
      registration = { users: 0, disconnect: observe(target) };
      observers.set(observe, registration);
    }
    registration.users++;
    return () => {
      registration.users--;
      if (!registration.users) {
        registration.disconnect();
        observers.delete(observe);
        if (!observers.size)
          registrations.delete(target);
      }
    };
  }, [observe, ownerDocument]);
}

// src/utils/getLayoutAnimations.ts
function getLayoutAnimations(root) {
  const document2 = root.ownerDocument ?? root;
  const view = document2.defaultView;
  if (!view)
    return [];
  const boundaries = [...root.querySelectorAll("[data-layout-boundary]")];
  if (root instanceof view.Element && root.hasAttribute("data-layout-boundary"))
    boundaries.push(root);
  return document2.getAnimations().filter((animation) => {
    if (animation.playState !== "running" || animation.effect?.getComputedTiming().iterations === Infinity)
      return false;
    const target = animation.effect instanceof view.KeyframeEffect ? animation.effect.target : null;
    return target instanceof view.Element && boundaries.some((boundary) => boundary.contains(target) || target.contains(boundary));
  });
}

// src/utils/collectLayoutViolations.ts
function identify(element) {
  const slot = element.getAttribute("data-slot");
  const name = element.getAttribute("aria-label") ?? element.textContent?.trim().slice(0, 60);
  return `${element.localName}${element.id ? `#${element.id}` : slot ? `[data-slot="${slot}"]` : ""}${name ? ` "${name}"` : ""}`;
}
function isHidden(element, view) {
  if (element.closest('[inert], [data-layout-exclude]:not([data-layout-exclude=""])'))
    return true;
  if (!element.checkVisibility({ visibilityProperty: true, opacityProperty: true }))
    return true;
  const style = view.getComputedStyle(element);
  return style.clip === "rect(0px, 0px, 0px, 0px)" || style.clipPath === "inset(50%)";
}
function collectLayoutViolations2(root, tolerance = 1) {
  const document2 = root.nodeType === Node.DOCUMENT_NODE ? root : root.ownerDocument;
  const view = document2.defaultView;
  if (!view)
    return [];
  const boundaries = [...root.querySelectorAll("[data-layout-boundary]")];
  if (root instanceof view.Element && root.hasAttribute("data-layout-boundary"))
    boundaries.unshift(root);
  const violations = [];
  for (const boundary of boundaries) {
    if (isHidden(boundary, view))
      continue;
    const bounds = boundary.getBoundingClientRect();
    const axis = boundary.getAttribute("data-layout-boundary");
    for (const element of [boundary, ...boundary.querySelectorAll("*")]) {
      if (isHidden(element, view) || element.parentElement?.closest("svg"))
        continue;
      let checkX = axis !== "y";
      let checkY = axis !== "x";
      const isControl = element.matches("button, a[href], input, select, textarea, [tabindex], [role=button]");
      const elementBounds = element.getBoundingClientRect();
      const limits = { left: bounds.left, right: bounds.right, top: bounds.top, bottom: bounds.bottom };
      if (isControl) {
        limits.left = Math.max(limits.left, elementBounds.left);
        limits.right = Math.min(limits.right, elementBounds.right);
        limits.top = Math.max(limits.top, elementBounds.top);
        limits.bottom = Math.min(limits.bottom, elementBounds.bottom);
      }
      let ancestor = element === boundary ? null : element.parentElement;
      let hidden = false;
      while (ancestor && ancestor !== boundary) {
        if (isHidden(ancestor, view)) {
          hidden = true;
          break;
        }
        const style = view.getComputedStyle(ancestor);
        if (isControl) {
          const clip = ancestor.getBoundingClientRect();
          if (["hidden", "clip"].includes(style.overflowX)) {
            limits.left = Math.max(limits.left, clip.left);
            limits.right = Math.min(limits.right, clip.right);
          }
          if (["hidden", "clip"].includes(style.overflowY)) {
            limits.top = Math.max(limits.top, clip.top);
            limits.bottom = Math.min(limits.bottom, clip.bottom);
          }
        }
        if (["auto", "scroll"].includes(style.overflowX))
          checkX = false;
        if (["auto", "scroll"].includes(style.overflowY))
          checkY = false;
        ancestor = ancestor.parentElement;
      }
      if (hidden)
        continue;
      const rectangles = [...element.getClientRects()];
      const style = view.getComputedStyle(element);
      if (style.textOverflow !== "ellipsis") {
        for (const child of element.childNodes) {
          if (child.nodeType !== Node.TEXT_NODE || !child.textContent?.trim())
            continue;
          const range = document2.createRange();
          range.selectNodeContents(child);
          rectangles.push(...range.getClientRects());
        }
      }
      for (const edge of ["left", "right", "top", "bottom"]) {
        if (edge === "left" || edge === "right" ? !checkX : !checkY)
          continue;
        const overflow = Math.max(0, ...rectangles.map((rect) => edge === "left" || edge === "top" ? limits[edge] - rect[edge] : rect[edge] - limits[edge]));
        if (overflow <= tolerance)
          continue;
        violations.push({
          boundary,
          element,
          edge,
          overflow,
          message: `${identify(element)} exceeds ${identify(boundary)} ${edge} edge by ${Math.round(overflow * 100) / 100}px`
        });
      }
    }
  }
  return violations;
}

// src/utils/observeLayoutChanges.ts
function observeLayoutChanges(ownerDocument, selector, checkLayout) {
  const view = ownerDocument.defaultView;
  if (!view)
    return () => {};
  let isConnected = true;
  let frame;
  let needsRefresh = true;
  let guarded = [];
  const observed = new Set;
  const schedule = () => {
    if (!isConnected)
      return;
    frame ??= view.requestAnimationFrame(check);
  };
  const resizeObserver = new view.ResizeObserver(schedule);
  const refresh = () => {
    guarded = [...ownerDocument.querySelectorAll(selector)];
    const targets = new Set(guarded.flatMap((element) => [element, ...element.querySelectorAll("*")]));
    for (const element of observed) {
      if (!targets.has(element)) {
        resizeObserver.unobserve(element);
        observed.delete(element);
      }
    }
    for (const element of targets) {
      if (!observed.has(element)) {
        resizeObserver.observe(element);
        observed.add(element);
      }
    }
    needsRefresh = false;
  };
  const check = () => {
    frame = undefined;
    if (needsRefresh)
      refresh();
    checkLayout(guarded, schedule);
  };
  const mutations = new view.MutationObserver((records) => {
    needsRefresh ||= records.some((record) => record.type === "childList" || record.type === "attributes");
    schedule();
  });
  mutations.observe(ownerDocument.documentElement, {
    subtree: true,
    childList: true,
    characterData: true,
    attributes: true
  });
  view.addEventListener("resize", schedule);
  ownerDocument.addEventListener("scroll", schedule, true);
  ownerDocument.addEventListener("load", schedule, true);
  ownerDocument.addEventListener("transitionend", schedule, true);
  ownerDocument.addEventListener("animationend", schedule, true);
  ownerDocument.fonts.addEventListener("loadingdone", schedule);
  schedule();
  return () => {
    isConnected = false;
    mutations.disconnect();
    resizeObserver.disconnect();
    if (frame !== undefined)
      view.cancelAnimationFrame(frame);
    view.removeEventListener("resize", schedule);
    ownerDocument.removeEventListener("scroll", schedule, true);
    ownerDocument.removeEventListener("load", schedule, true);
    ownerDocument.removeEventListener("transitionend", schedule, true);
    ownerDocument.removeEventListener("animationend", schedule, true);
    ownerDocument.fonts.removeEventListener("loadingdone", schedule);
  };
}

// src/utils/observeLayoutGuards.ts
function throwViolation(error) {
  throw error;
}
function observeLayoutGuards(document2, report = throwViolation) {
  const pending = new WeakSet;
  let previous = "";
  return observeLayoutChanges(document2, "[data-layout-boundary]", (_elements, schedule) => {
    const animations = getLayoutAnimations(document2);
    for (const animation of animations) {
      if (pending.has(animation))
        continue;
      pending.add(animation);
      const settled = () => {
        pending.delete(animation);
        schedule();
      };
      animation.finished.then(settled, settled);
    }
    if (animations.length)
      return;
    const message = collectLayoutViolations2(document2).map((violation) => violation.message).join("; ");
    const hasChanged = message !== previous;
    previous = message;
    if (message && hasChanged)
      report(new Error(`[shadcn] Layout containment: ${message}`));
  });
}

// src/components/LayoutGuard.tsx
"use client";
function LayoutGuard2({ ownerDocument }) {
  useDocumentGuard(observeLayoutGuards, ownerDocument);
  return null;
}

// src/components/ThemeProvider.tsx
import { useMemo } from "react";
import { useIsomorphicLayoutEffect, useTernaryDarkMode } from "usehooks-ts";

// src/utils/observeScrollGuards.ts
function throwViolation2(error) {
  throw error;
}
function getViolation(element, view) {
  if (!element.getClientRects().length)
    return;
  const style = view.getComputedStyle(element);
  if (style.visibility !== "visible")
    return;
  const axes = [];
  if (["auto", "scroll"].includes(style.overflowX) && element.scrollWidth > element.clientWidth) {
    axes.push(`horizontal: ${element.scrollWidth}px > ${element.clientWidth}px`);
  }
  if (["auto", "scroll"].includes(style.overflowY) && element.scrollHeight > element.clientHeight) {
    axes.push(`vertical: ${element.scrollHeight}px > ${element.clientHeight}px`);
  }
  if (!axes.length)
    return;
  const slot = element.getAttribute("data-slot");
  const identity = element.id ? ` id="${element.id}"` : slot ? ` data-slot="${slot}"` : "";
  return `<${element.localName}${identity}> (${axes.join(", ")})`;
}
function observeScrollGuards(ownerDocument, reportViolation = throwViolation2) {
  const reported = new WeakSet;
  return observeLayoutChanges(ownerDocument, '[data-scroll="none"]', (guarded) => {
    const view = ownerDocument.defaultView;
    const violations = [];
    for (const element of guarded) {
      const violation = getViolation(element, view);
      if (!violation)
        reported.delete(element);
      else if (!reported.has(element)) {
        reported.add(element);
        violations.push(violation);
      }
    }
    if (violations.length)
      reportViolation(new Error('[shadcn] Scrolling is forbidden by data-scroll="none": ' + violations.join("; ") + ". " + "Move scrolling content into a nested ScrollArea or another explicit scroll viewport."));
  });
}

// src/components/ScrollGuard.tsx
"use client";
function ScrollGuard2({ ownerDocument }) {
  useDocumentGuard(observeScrollGuards, ownerDocument);
  return null;
}

// src/components/ThemeProvider.tsx
import { jsx as jsx18, jsxs as jsxs15 } from "react/jsx-runtime";
function StoredThemeProvider({
  children,
  defaultTheme = "system",
  storageKey = "shadcn-alexgorbatchev-theme",
  forcedTheme,
  preset = "devhost"
}) {
  const { isDarkMode, ternaryDarkMode, setTernaryDarkMode } = useTernaryDarkMode({
    defaultValue: defaultTheme,
    localStorageKey: storageKey
  });
  return /* @__PURE__ */ jsx18(ThemePalette, {
    preset,
    theme: forcedTheme ?? ternaryDarkMode,
    resolvedTheme: forcedTheme ?? (isDarkMode ? "dark" : "light"),
    setTheme: setTernaryDarkMode,
    children
  });
}
function ThemePalette({
  children,
  theme,
  resolvedTheme,
  setTheme,
  preset
}) {
  useIsomorphicLayoutEffect(() => {
    document.documentElement.dataset.theme = resolvedTheme;
    document.documentElement.dataset.themePreset = preset;
    document.documentElement.style.colorScheme = resolvedTheme;
  }, [resolvedTheme, preset]);
  const value = useMemo(() => ({ theme, resolvedTheme, setTheme, preset }), [theme, resolvedTheme, setTheme, preset]);
  return /* @__PURE__ */ jsxs15(ThemeContext.Provider, {
    value,
    children: [
      /* @__PURE__ */ jsx18(ScrollGuard2, {}),
      /* @__PURE__ */ jsx18(LayoutGuard2, {}),
      children
    ]
  });
}
function ControlledThemeProvider({
  children,
  controlledTheme,
  forcedTheme,
  preset = "devhost"
}) {
  const isDark = useMediaQuery2("(prefers-color-scheme: dark)");
  const { theme, setTheme } = controlledTheme;
  const resolvedTheme = forcedTheme ?? (theme === "system" ? isDark ? "dark" : "light" : theme);
  return /* @__PURE__ */ jsx18(ThemePalette, {
    theme: forcedTheme ?? theme,
    resolvedTheme,
    setTheme,
    preset,
    children
  });
}
function ThemeProvider2(props) {
  if (props.controlledTheme)
    return /* @__PURE__ */ jsx18(ControlledThemeProvider, {
      ...props,
      controlledTheme: props.controlledTheme
    });
  return /* @__PURE__ */ jsx18(StoredThemeProvider, {
    ...props
  });
}
// src/hooks/useReducedMotion.ts
function useReducedMotion2() {
  return useMediaQuery2("(prefers-reduced-motion: reduce)");
}
// src/components/ThemeToggle.tsx
import { MonitorIcon, MoonIcon, SunIcon } from "lucide-react";
import { jsx as jsx19 } from "react/jsx-runtime";
var CHOICES = [
  { mode: "light", label: "Light", Icon: SunIcon },
  { mode: "dark", label: "Dark", Icon: MoonIcon },
  { mode: "system", label: "System", Icon: MonitorIcon }
];
function ThemeToggle2({
  display = "icon",
  "aria-label": label = "Color theme",
  ...props
}) {
  const { theme, setTheme } = useTheme2();
  return /* @__PURE__ */ jsx19(ToggleGroup2, {
    ...props,
    "aria-label": label,
    required: true,
    variant: "outline",
    value: [theme],
    onValueChange: (values) => {
      const choice = CHOICES.find(({ mode }) => mode === values[0]);
      if (choice)
        setTheme(choice.mode);
    },
    children: CHOICES.map(({ mode, label: name, Icon }) => /* @__PURE__ */ jsx19(ToggleGroupItem2, {
      value: mode,
      "aria-label": display === "icon" ? `${name} theme` : undefined,
      children: display === "icon" ? /* @__PURE__ */ jsx19(Icon, {
        "aria-hidden": "true"
      }) : name
    }, mode))
  });
}
// src/components/AspectRatio.tsx
import { jsx as jsx20 } from "react/jsx-runtime";
function AspectRatio2({ ratio, className, style, ...props }) {
  return /* @__PURE__ */ jsx20("div", {
    "data-slot": "aspect-ratio",
    className: cn2("relative", className),
    style: { aspectRatio: ratio, ...style },
    ...props
  });
}
// src/components/ErrorAlert.tsx
import { CircleAlertIcon as CircleAlertIcon3, RotateCcwIcon } from "lucide-react";
import { jsx as jsx21, jsxs as jsxs16 } from "react/jsx-runtime";
function ErrorAlert2({
  title,
  children,
  onRetry,
  isRetrying = false,
  retryLabel = "Try again",
  density,
  ...props
}) {
  return /* @__PURE__ */ jsxs16(Alert2, {
    ...props,
    density,
    variant: "destructive",
    children: [
      /* @__PURE__ */ jsx21(CircleAlertIcon3, {
        "aria-hidden": "true"
      }),
      /* @__PURE__ */ jsx21(AlertTitle2, {
        children: title
      }),
      children != null && /* @__PURE__ */ jsx21(AlertDescription2, {
        children
      }),
      onRetry && /* @__PURE__ */ jsx21(AlertActions2, {
        children: /* @__PURE__ */ jsxs16(Button2, {
          variant: "outline",
          size: "sm",
          density,
          loading: isRetrying,
          onClick: onRetry,
          children: [
            /* @__PURE__ */ jsx21(RotateCcwIcon, {
              "aria-hidden": "true",
              "data-icon": "inline-start"
            }),
            retryLabel
          ]
        })
      })
    ]
  });
}
// src/components/Spinner.tsx
import { Loader2Icon } from "lucide-react";
import { jsx as jsx22 } from "react/jsx-runtime";
function Spinner2({ density, className, ...props }) {
  return /* @__PURE__ */ jsx22(Loader2Icon, {
    "data-density": density,
    "data-slot": "spinner",
    role: "status",
    "aria-label": "Loading",
    className: cn2("size-4 animate-spin", className),
    ...props
  });
}

// src/components/LoadState.tsx
import { jsx as jsx23, jsxs as jsxs17, Fragment as Fragment8 } from "react/jsx-runtime";
function LoadState2({ state, label, loading, describeError, children }) {
  const { data, error, isFetching = false, refetch } = state;
  const hasData = data !== undefined;
  const hasError = error != null;
  const alert = hasError ? /* @__PURE__ */ jsx23(ErrorAlert2, {
    title: hasData ? `Could not refresh ${label}` : `Could not load ${label}`,
    isRetrying: isFetching,
    onRetry: refetch && (() => void refetch()),
    children: describeError?.(error)
  }) : null;
  if (hasData) {
    return /* @__PURE__ */ jsxs17("div", {
      "data-slot": "load-state",
      className: hasError ? "flex min-w-0 flex-col gap-panel" : "contents",
      children: [
        alert,
        children(data)
      ]
    });
  }
  if (alert)
    return alert;
  return /* @__PURE__ */ jsx23(Fragment8, {
    children: loading ?? /* @__PURE__ */ jsx23("div", {
      "data-slot": "load-state",
      className: "flex justify-center p-panel",
      children: /* @__PURE__ */ jsx23(Spinner2, {
        "aria-label": `Loading ${label}`
      })
    })
  });
}
// src/components/Breadcrumb.tsx
import { ChevronRightIcon, MoreHorizontalIcon } from "lucide-react";
import { mergeProps as mergeProps3 } from "@base-ui/react/merge-props";
import { useRender as useRender3 } from "@base-ui/react/use-render";
import { jsx as jsx24, jsxs as jsxs18 } from "react/jsx-runtime";
function Breadcrumb2({ density, className, ...props }) {
  return /* @__PURE__ */ jsx24("nav", {
    "aria-label": "breadcrumb",
    "data-density": density,
    "data-slot": "breadcrumb",
    className: cn2(className),
    ...props
  });
}
var LIST_SIZE_CLASSES = {
  sm: "text-sm leading-6",
  base: "text-base leading-6",
  lg: "text-lg leading-7",
  xl: "text-xl leading-7",
  "2xl": "text-2xl leading-8 tracking-tight",
  "3xl": "text-3xl leading-9 tracking-tight"
};
function BreadcrumbList2({
  density,
  size = "sm",
  overflow = "wrap",
  className,
  ...props
}) {
  return /* @__PURE__ */ jsx24("ol", {
    "data-density": density,
    "data-slot": "breadcrumb-list",
    "data-overflow": overflow,
    className: cn2("flex items-center gap-control-gap text-muted-foreground", LIST_SIZE_CLASSES[size], overflow === "wrap" ? "flex-wrap wrap-break-word" : "min-w-0 flex-nowrap overflow-hidden whitespace-nowrap [&>li]:min-w-0 [&>li>*]:min-w-0 [&>li>*]:truncate [&>li[data-slot=breadcrumb-separator]]:shrink-0", className),
    ...props
  });
}
function BreadcrumbItem2({ density, className, ...props }) {
  return /* @__PURE__ */ jsx24("li", {
    "data-density": density,
    "data-slot": "breadcrumb-item",
    className: cn2("inline-flex items-center gap-1", className),
    ...props
  });
}
function BreadcrumbLink2({ analytics, density, className, render, ...props }) {
  const onClick = useLinkAnalyticsCallback("BreadcrumbLink", analytics, props.onClick, render !== undefined);
  return useRender3({
    defaultTagName: "a",
    props: mergeProps3({
      className: cn2("inline-block cursor-pointer rounded-xs px-0.5 -mx-0.5 text-muted-foreground no-underline visited:text-muted-foreground active:text-muted-foreground transition-colors outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring", className)
    }, { ...props, onClick }),
    render,
    state: {
      density,
      slot: "breadcrumb-link"
    }
  });
}
function BreadcrumbPage2({ density, className, render, ...props }) {
  const isCustomRender = render !== undefined;
  return useRender3({
    defaultTagName: "span",
    props: mergeProps3({
      ...isCustomRender ? {} : { role: "link", "aria-disabled": "true" },
      "aria-current": "page",
      className: cn2(isCustomRender ? "inline-block" : "inline-block font-normal text-foreground", className)
    }, props),
    render,
    state: {
      density,
      slot: "breadcrumb-page"
    }
  });
}
function BreadcrumbSeparator2({ density, children, className, ...props }) {
  return /* @__PURE__ */ jsx24("li", {
    "data-density": density,
    "data-slot": "breadcrumb-separator",
    role: "presentation",
    "aria-hidden": "true",
    className: cn2("[&>svg]:size-[0.95em]", className),
    ...props,
    children: children ?? /* @__PURE__ */ jsx24(ChevronRightIcon, {
      className: "rtl:rotate-180"
    })
  });
}
function BreadcrumbEllipsis2({ density, className, ...props }) {
  return /* @__PURE__ */ jsxs18("span", {
    "data-density": density,
    "data-slot": "breadcrumb-ellipsis",
    role: "presentation",
    "aria-hidden": "true",
    className: cn2("flex size-5 items-center justify-center [&>svg]:size-4", className),
    ...props,
    children: [
      /* @__PURE__ */ jsx24(MoreHorizontalIcon, {}),
      /* @__PURE__ */ jsx24("span", {
        className: "sr-only",
        children: "More"
      })
    ]
  });
}
// src/components/ButtonGroup.tsx
import { mergeProps as mergeProps4 } from "@base-ui/react/merge-props";
import { useRender as useRender4 } from "@base-ui/react/use-render";
import { cva } from "class-variance-authority";
import { jsx as jsx25 } from "react/jsx-runtime";
var buttonGroupVariants2 = cva("flex w-fit items-stretch [--ag-target-inline:0px] *:focus-visible:relative *:focus-visible:z-10 has-[>[data-slot=button-group]]:gap-2 has-[select[aria-hidden=true]:last-child]:[&>[data-slot=select-trigger]:last-of-type]:rounded-e-sm [&>[data-slot=select-trigger]:not([class*='w-'])]:w-fit [&>input]:flex-1", {
  variants: {
    layout: {
      content: "",
      equal: "grid w-full grid-flow-col auto-cols-fr data-[orientation=vertical]:grid-flow-row"
    },
    orientation: {
      horizontal: "*:data-slot:rounded-e-none [&>[data-slot]:not(:has(~[data-slot]))]:rounded-e-sm! [&>[data-slot]~[data-slot]]:rounded-s-none [&>[data-slot]~[data-slot]]:border-s-0",
      vertical: "flex-col *:data-slot:rounded-b-none [&>[data-slot]:not(:has(~[data-slot]))]:rounded-b-sm! [&>[data-slot]~[data-slot]]:rounded-t-none [&>[data-slot]~[data-slot]]:border-t-0"
    }
  },
  defaultVariants: {
    orientation: "horizontal"
  }
});
function ButtonGroup2({
  density,
  className,
  orientation,
  layout = "content",
  size,
  ...props
}) {
  const group = /* @__PURE__ */ jsx25("div", {
    role: "group",
    "data-density": density,
    "data-slot": "button-group",
    "data-orientation": orientation,
    className: cn2(buttonGroupVariants2({ orientation, layout }), className),
    ...props
  });
  return size ? /* @__PURE__ */ jsx25(ButtonSizeContext, {
    value: size,
    children: group
  }) : group;
}
function ButtonGroupText2({ density, className, render, children, ...props }) {
  return useRender4({
    defaultTagName: "div",
    props: mergeProps4({
      className: cn2("flex min-h-control items-center justify-center gap-2 rounded-sm border bg-muted px-control-x text-sm font-medium [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 control-text-trim", className),
      children: wrapControlText(children)
    }, props),
    render,
    state: {
      density,
      slot: "button-group-text"
    }
  });
}
function ButtonGroupSeparator2({
  density,
  className,
  orientation = "vertical",
  ...props
}) {
  return /* @__PURE__ */ jsx25(Separator2, {
    "data-density": density,
    "data-slot": "button-group-separator",
    orientation,
    className: (state) => cn2("relative self-stretch bg-input data-[orientation=horizontal]:mx-px data-[orientation=horizontal]:w-auto data-[orientation=vertical]:my-px data-[orientation=vertical]:h-auto", typeof className === "function" ? className(state) : className),
    ...props
  });
}
// src/components/DescriptionList.tsx
import { createContext as createContext2, useContext } from "react";
import { jsx as jsx26 } from "react/jsx-runtime";
var DescriptionListOrientationContext = createContext2("vertical");
var LIST_LAYOUTS = {
  vertical: "flex flex-col gap-panel",
  horizontal: "flex flex-col gap-2",
  aligned: "grid grid-cols-1 gap-x-4 gap-y-2 @xs:grid-cols-[fit-content(40%)_minmax(0,1fr)]"
};
var ITEM_LAYOUTS = {
  vertical: "flex flex-col gap-1",
  horizontal: "flex flex-wrap items-center justify-between gap-x-4 gap-y-1",
  aligned: "col-span-full grid grid-cols-subgrid items-baseline gap-y-0.5"
};
function DescriptionList2({
  density,
  orientation = "vertical",
  className,
  ...props
}) {
  const list = /* @__PURE__ */ jsx26("dl", {
    "data-density": density,
    "data-slot": "description-list",
    "data-orientation": orientation,
    className: cn2("w-full min-w-0 text-sm", LIST_LAYOUTS[orientation], className),
    ...props
  });
  return /* @__PURE__ */ jsx26(DescriptionListOrientationContext.Provider, {
    value: orientation,
    children: orientation === "aligned" ? /* @__PURE__ */ jsx26("div", {
      className: "@container w-full min-w-0",
      children: list
    }) : list
  });
}
function DescriptionListItem2({ density, className, ...props }) {
  const orientation = useContext(DescriptionListOrientationContext);
  return /* @__PURE__ */ jsx26("div", {
    "data-density": density,
    "data-slot": "description-list-item",
    className: cn2("min-w-0", ITEM_LAYOUTS[orientation], className),
    ...props
  });
}
function DescriptionTerm2({ density, tone = "muted", className, ...props }) {
  return /* @__PURE__ */ jsx26("dt", {
    "data-density": density,
    "data-slot": "description-term",
    className: cn2("min-w-0 font-medium break-words", tone === "muted" ? "text-muted-foreground" : "text-foreground", className),
    ...props
  });
}
function DescriptionDetails2({ density, className, ...props }) {
  return /* @__PURE__ */ jsx26("dd", {
    "data-density": density,
    "data-slot": "description-details",
    className: cn2("min-w-0 break-words whitespace-pre-wrap text-foreground", className),
    ...props
  });
}
// src/components/Item.tsx
import { mergeProps as mergeProps5 } from "@base-ui/react/merge-props";
import { useRender as useRender5 } from "@base-ui/react/use-render";
import { cva as cva2 } from "class-variance-authority";
import { jsx as jsx27 } from "react/jsx-runtime";
function ItemGroup2({ density, className, ...props }) {
  return /* @__PURE__ */ jsx27("div", {
    role: "list",
    "data-density": density,
    "data-slot": "item-group",
    className: cn2("group/item-group flex w-full flex-col gap-4 has-data-[size=sm]:gap-2.5 has-data-[size=xs]:gap-2", className),
    ...props
  });
}
function ItemSeparator2({ density, className, ...props }) {
  return /* @__PURE__ */ jsx27(Separator2, {
    "data-density": density,
    "data-slot": "item-separator",
    orientation: "horizontal",
    className: (state) => cn2("my-2", typeof className === "function" ? className(state) : className),
    ...props
  });
}
var itemVariants = cva2("has-data-[slot=item-link]:relative has-[[data-slot=item-link]:hover]:bg-muted has-[[data-slot=item-link]:focus-visible]:border-ring has-[[data-slot=item-link]:focus-visible]:ring-1 has-[[data-slot=item-link]:focus-visible]:ring-ring group/item flex w-full flex-wrap items-center rounded-sm border text-sm transition-colors duration-100 outline-none focus-visible:border-ring focus-visible:ring-1 focus-visible:ring-ring [&:is(a,button)]:cursor-pointer [&:is(a,button)]:text-start [&:is(a,button)]:transition-colors [&:is(a,button)]:hover:bg-muted aria-[current=true]:border-primary aria-[current=true]:bg-muted/60", {
  variants: {
    variant: {
      default: "border-transparent",
      outline: "border-border has-data-[slot=item-link]:border-input [&:is(a,button)]:border-input",
      muted: "border-transparent bg-muted/50"
    },
    size: {
      default: "gap-panel p-panel",
      sm: "gap-panel p-panel",
      xs: "gap-2 px-control-x py-2 in-data-[slot=dropdown-menu-content]:p-0"
    }
  },
  defaultVariants: {
    variant: "default",
    size: "default"
  }
});
function Item2({
  density,
  className,
  variant = "default",
  size = "default",
  render,
  ...props
}) {
  return useRender5({
    defaultTagName: "div",
    props: mergeProps5({
      className: cn2(itemVariants({ variant, size, className }))
    }, props),
    render,
    state: {
      density,
      slot: "item",
      variant,
      size
    }
  });
}
var itemMediaVariants = cva2("flex shrink-0 items-center justify-center gap-2 group-has-data-[slot=item-description]/item:self-start [&:last-child:not(:first-child)]:self-center [&_svg]:pointer-events-none", {
  variants: {
    variant: {
      default: "bg-transparent",
      icon: "[&_svg:not([class*='size-'])]:size-4",
      image: "size-10 overflow-hidden rounded-sm group-data-[size=sm]/item:size-8 group-data-[size=xs]/item:size-6 [&_img]:size-full [&_img]:object-cover"
    }
  },
  defaultVariants: {
    variant: "default"
  }
});
function ItemMedia2({ density, className, variant = "default", ...props }) {
  return /* @__PURE__ */ jsx27("div", {
    "data-density": density,
    "data-slot": "item-media",
    "data-variant": variant,
    className: cn2(itemMediaVariants({ variant }), "group-has-data-[slot=item-link]/item:has-[a,button,input,[role=checkbox]]:relative group-has-data-[slot=item-link]/item:has-[a,button,input,[role=checkbox]]:z-10", className),
    ...props
  });
}
function ItemContent2({ density, className, ...props }) {
  return /* @__PURE__ */ jsx27("div", {
    "data-density": density,
    "data-slot": "item-content",
    className: cn2("flex min-w-0 flex-[1_1_10rem] flex-col gap-1 group-data-[size=xs]/item:gap-0 [&+[data-slot=item-content]]:flex-none", className),
    ...props
  });
}
function ItemTitle2({
  density,
  className,
  wrap = false,
  truncate = false,
  children,
  ...props
}) {
  return /* @__PURE__ */ jsx27("div", {
    "data-density": density,
    "data-slot": "item-title",
    "data-truncated": truncate || undefined,
    className: cn2(truncate ? "block min-w-0 max-w-full truncate text-start text-sm leading-snug font-medium underline-offset-4" : [
      !wrap && "overflow-x-clip overflow-y-visible control-text-trim",
      "flex w-fit items-center gap-2 text-sm leading-snug font-medium underline-offset-4",
      wrap && "min-w-0 max-w-full wrap-anywhere"
    ], className),
    ...props,
    children: truncate || wrap ? children : wrapControlText(children, { onlyWithSiblingElement: true })
  });
}
function ItemDescription2({ density, className, wrap = false, ...props }) {
  return /* @__PURE__ */ jsx27("p", {
    "data-density": density,
    "data-slot": "item-description",
    className: cn2(wrap ? "min-w-0 max-w-full wrap-break-word" : "line-clamp-2", "text-start text-sm leading-normal font-normal text-muted-foreground group-data-[size=xs]/item:text-xs [&>a]:underline [&>a]:underline-offset-4 [&>a:hover]:text-primary", className),
    ...props
  });
}
function ItemActions2({ density, className, ...props }) {
  return /* @__PURE__ */ jsx27("div", {
    "data-density": density,
    "data-slot": "item-actions",
    className: cn2("flex items-center gap-2 group-has-data-[slot=item-link]/item:relative group-has-data-[slot=item-link]/item:z-10", className),
    ...props
  });
}
function ItemLink2({ density, className, render, ...props }) {
  return useRender5({
    defaultTagName: "a",
    props: mergeProps5({
      className: cn2("rounded-xs underline-offset-4 outline-none after:absolute after:inset-0 after:rounded-sm after:content-[''] hover:underline focus-visible:underline", className)
    }, props),
    render,
    state: { slot: "item-link", density }
  });
}
function ItemHeader2({ density, className, ...props }) {
  return /* @__PURE__ */ jsx27("div", {
    "data-density": density,
    "data-slot": "item-header",
    className: cn2("flex basis-full items-center justify-between gap-2", className),
    ...props
  });
}
function ItemFooter2({ density, className, ...props }) {
  return /* @__PURE__ */ jsx27("div", {
    "data-density": density,
    "data-slot": "item-footer",
    className: cn2("flex basis-full items-center justify-between gap-2", className),
    ...props
  });
}
// src/components/Pagination.tsx
import { ChevronLeftIcon, ChevronRightIcon as ChevronRightIcon2, MoreHorizontalIcon as MoreHorizontalIcon2 } from "lucide-react";
import { jsx as jsx28, jsxs as jsxs19 } from "react/jsx-runtime";
function Pagination2({ density, className, ...props }) {
  return /* @__PURE__ */ jsx28("nav", {
    role: "navigation",
    "aria-label": "pagination",
    "data-density": density,
    "data-slot": "pagination",
    className: cn2("mx-auto flex w-full justify-center", className),
    ...props
  });
}
function PaginationContent2({ density, className, ...props }) {
  return /* @__PURE__ */ jsx28("ul", {
    "data-density": density,
    "data-slot": "pagination-content",
    className: cn2("flex items-center gap-0.5", className),
    ...props
  });
}
function PaginationItem2({ className, ...props }) {
  return /* @__PURE__ */ jsx28("li", {
    "data-slot": "pagination-item",
    className: cn2("flex", className),
    ...props
  });
}
function PaginationLink2({
  analytics,
  density,
  className,
  isActive,
  size = "icon",
  children,
  ...props
}) {
  return /* @__PURE__ */ jsx28(AnalyticsLink, {
    component: "PaginationLink",
    analytics,
    "data-density": density,
    className: cn2(buttonVariants2({ variant: isActive ? "outline" : "ghost", size }), className),
    "aria-current": isActive ? "page" : undefined,
    "data-slot": "pagination-link",
    "data-active": isActive,
    ...props,
    children: wrapControlText(children)
  });
}
function PaginationPrevious2({
  density,
  className,
  text = "Previous",
  ...props
}) {
  return /* @__PURE__ */ jsxs19(PaginationLink2, {
    density,
    "aria-label": "Go to previous page",
    size: "default",
    className: cn2("max-sm:w-control max-sm:px-0! sm:ps-1.5!", className),
    ...props,
    children: [
      /* @__PURE__ */ jsx28(ChevronLeftIcon, {
        "data-icon": "inline-start",
        className: "rtl:rotate-180"
      }),
      /* @__PURE__ */ jsx28("span", {
        className: "hidden sm:block",
        children: text
      })
    ]
  });
}
function PaginationNext2({ density, className, text = "Next", ...props }) {
  return /* @__PURE__ */ jsxs19(PaginationLink2, {
    density,
    "aria-label": "Go to next page",
    size: "default",
    className: cn2("max-sm:w-control max-sm:px-0! sm:pe-1.5!", className),
    ...props,
    children: [
      /* @__PURE__ */ jsx28("span", {
        className: "hidden sm:block",
        children: text
      }),
      /* @__PURE__ */ jsx28(ChevronRightIcon2, {
        "data-icon": "inline-end",
        className: "rtl:rotate-180"
      })
    ]
  });
}
function PaginationEllipsis2({ density, className, ...props }) {
  return /* @__PURE__ */ jsxs19("span", {
    "aria-hidden": true,
    "data-density": density,
    "data-slot": "pagination-ellipsis",
    className: cn2("flex size-control items-center justify-center [&_svg:not([class*='size-'])]:size-4", className),
    ...props,
    children: [
      /* @__PURE__ */ jsx28(MoreHorizontalIcon2, {}),
      /* @__PURE__ */ jsx28("span", {
        className: "sr-only",
        children: "More pages"
      })
    ]
  });
}
// src/components/Menubar.tsx
import { CheckIcon as CheckIcon6 } from "lucide-react";
import { Menu as MenuPrimitive } from "@base-ui/react/menu";
import { Menubar as MenubarPrimitive } from "@base-ui/react/menubar";
import { jsx as jsx29, jsxs as jsxs20 } from "react/jsx-runtime";
function Menubar2({ density, className, ...props }) {
  return /* @__PURE__ */ jsx29(MenubarPrimitive, {
    "data-density": density,
    "data-slot": "menubar",
    className: (state) => cn2("flex h-control items-center gap-0.5 rounded-sm border p-px", typeof className === "function" ? className(state) : className),
    ...props
  });
}
function MenubarMenu2({
  analytics,
  ...props
}) {
  const trackedOnOpenChange = useAnalyticsCallback("MenubarMenu", analytics, (open, _details) => ({ name: "ui.open-request", open }), props.onOpenChange);
  return /* @__PURE__ */ jsx29(DropdownMenu2, {
    "data-slot": "menubar-menu",
    ...props,
    onOpenChange: trackedOnOpenChange
  });
}
function MenubarGroup2({ ...props }) {
  return /* @__PURE__ */ jsx29(MenuGroup2, {
    "data-slot": "menubar-group",
    ...props
  });
}
function MenubarPortal2({ ...props }) {
  return /* @__PURE__ */ jsx29(MenuPortal, {
    "data-slot": "menubar-portal",
    ...props
  });
}
function MenubarTrigger2({
  density,
  className,
  children,
  ...props
}) {
  return /* @__PURE__ */ jsx29(DropdownMenuTrigger2, {
    "data-density": density,
    "data-slot": "menubar-trigger",
    className: (state) => cn2("relative touch-target flex h-full items-center gap-control-gap rounded-sm px-control-x text-sm leading-none font-medium outline-hidden select-none hover:bg-muted aria-expanded:bg-muted control-text-trim", typeof className === "function" ? className(state) : className),
    ...props,
    children: wrapControlText(children)
  });
}
function MenubarContent2({
  density,
  className,
  align = "start",
  alignOffset = -4,
  sideOffset = 8,
  ...props
}) {
  return /* @__PURE__ */ jsx29(MenuPopup, {
    density,
    "data-slot": "menubar-content",
    align,
    alignOffset,
    sideOffset,
    className: (state) => cn2("  min-w-36 rounded-sm bg-popover p-1 text-popover-foreground  border border-frame-edge shadow-frame duration-100       data-open:animate-in data-open:fade-in-0 ", typeof className === "function" ? className(state) : className),
    ...props
  });
}
function MenubarItem2({
  analytics,
  density,
  className,
  inset,
  variant = "default",
  ...props
}) {
  const trackedOnClick = useAnalyticsCallback("MenubarItem", analytics, { name: "ui.activate" }, props.onClick);
  return /* @__PURE__ */ jsx29(MenuItem2, {
    density,
    "data-slot": "menubar-item",
    inset,
    variant,
    className: (state) => cn2("group/menubar-item min-h-(--ag-item-min-h) gap-control-gap rounded-md px-1.5 py-1 text-sm focus:bg-accent focus:text-accent-foreground not-data-[variant=destructive]:focus:**:text-accent-foreground data-inset:ps-7 data-[variant=destructive]:text-destructive data-[variant=destructive]:focus:bg-destructive/10 data-[variant=destructive]:focus:text-destructive  data-disabled:opacity-50 [&_svg:not([class*='size-'])]:size-4 data-[variant=destructive]:*:[svg]:text-destructive!", typeof className === "function" ? className(state) : className),
    ...props,
    onClick: trackedOnClick
  });
}
function MenubarCheckboxItem2({
  analytics,
  density,
  className,
  children,
  checked,
  inset,
  ...props
}) {
  const trackedOnCheckedChange = useAnalyticsCallback("MenubarCheckboxItem", analytics, { name: "ui.change-request" }, props.onCheckedChange);
  return /* @__PURE__ */ jsxs20(MenuPrimitive.CheckboxItem, {
    "data-density": density,
    "data-slot": "menubar-checkbox-item",
    "data-inset": inset,
    className: (state) => cn2("relative flex min-h-(--ag-item-min-h) cursor-default items-center gap-control-gap rounded-md py-1 pe-1.5 ps-7 text-sm outline-hidden select-none focus:bg-accent focus:text-accent-foreground focus:**:text-accent-foreground data-inset:ps-7 data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 control-text-trim", typeof className === "function" ? className(state) : className),
    checked,
    ...props,
    onCheckedChange: trackedOnCheckedChange,
    children: [
      /* @__PURE__ */ jsx29("span", {
        "data-slot": "menu-checkbox-item-indicator",
        className: "pointer-events-none absolute start-1.5 flex size-4 items-center justify-center [&_svg:not([class*='size-'])]:size-4",
        children: /* @__PURE__ */ jsx29(MenuPrimitive.CheckboxItemIndicator, {
          children: /* @__PURE__ */ jsx29(CheckIcon6, {})
        })
      }),
      wrapControlText(children)
    ]
  });
}
function MenubarRadioGroup2({ ...props }) {
  return /* @__PURE__ */ jsx29(MenuRadioGroup2, {
    "data-slot": "menubar-radio-group",
    ...props
  });
}
function MenubarRadioItem2({ density, className, children, inset, ...props }) {
  return /* @__PURE__ */ jsxs20(MenuPrimitive.RadioItem, {
    "data-density": density,
    "data-slot": "menubar-radio-item",
    "data-inset": inset,
    className: (state) => cn2("relative flex min-h-(--ag-item-min-h) cursor-default items-center gap-control-gap rounded-md py-1 pe-1.5 ps-7 text-sm outline-hidden select-none focus:bg-accent focus:text-accent-foreground focus:**:text-accent-foreground data-inset:ps-7 data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 control-text-trim", typeof className === "function" ? className(state) : className),
    ...props,
    children: [
      /* @__PURE__ */ jsx29("span", {
        "data-slot": "menu-radio-item-indicator",
        className: "pointer-events-none absolute start-1.5 flex size-4 items-center justify-center [&_svg:not([class*='size-'])]:size-4",
        children: /* @__PURE__ */ jsx29(MenuPrimitive.RadioItemIndicator, {
          children: /* @__PURE__ */ jsx29(CheckIcon6, {})
        })
      }),
      wrapControlText(children)
    ]
  });
}
function MenubarLabel2({ density, className, inset, ...props }) {
  return /* @__PURE__ */ jsx29(MenuLabel2, {
    density,
    "data-slot": "menubar-label",
    inset,
    className: (state) => cn2("px-1.5 py-1 text-sm font-medium data-inset:ps-7", typeof className === "function" ? className(state) : className),
    ...props
  });
}
function MenubarSeparator2({ density, className, ...props }) {
  return /* @__PURE__ */ jsx29(MenuSeparator2, {
    density,
    "data-slot": "menubar-separator",
    className: (state) => cn2("-mx-1 my-1 h-px bg-border", typeof className === "function" ? className(state) : className),
    ...props
  });
}
function MenubarShortcut2({ density, className, ...props }) {
  return /* @__PURE__ */ jsx29(MenuShortcut2, {
    "data-density": density,
    "data-slot": "menubar-shortcut",
    className: cn2("ms-auto text-xs tracking-widest text-muted-foreground group-focus/menubar-item:text-accent-foreground", className),
    ...props
  });
}
function MenubarSub2({ ...props }) {
  return /* @__PURE__ */ jsx29(MenuSub2, {
    "data-slot": "menubar-sub",
    ...props
  });
}
function MenubarSubTrigger2({ density, className, inset, ...props }) {
  return /* @__PURE__ */ jsx29(MenuSubTrigger2, {
    density,
    "data-slot": "menubar-sub-trigger",
    inset,
    className: (state) => cn2("min-h-(--ag-item-min-h) gap-control-gap rounded-md px-1.5 py-1 text-sm focus:bg-accent focus:text-accent-foreground data-inset:ps-7 data-open:bg-accent data-open:text-accent-foreground [&_svg:not([class*='size-'])]:size-4", typeof className === "function" ? className(state) : className),
    ...props
  });
}
function MenubarSubContent2({ density, className, ...props }) {
  return /* @__PURE__ */ jsx29(MenuSubContent2, {
    density,
    "data-slot": "menubar-sub-content",
    className: (state) => cn2("  min-w-32 rounded-sm bg-popover p-1 text-popover-foreground shadow-frame border border-frame-edge border border-frame-edge shadow-frame duration-100     data-open:animate-in data-open:fade-in-0  data-closed:animate-out data-closed:fade-out-0 ", typeof className === "function" ? className(state) : className),
    ...props
  });
}
// src/components/NavigationMenu.tsx
import { ChevronDownIcon as ChevronDownIcon3 } from "lucide-react";
import { NavigationMenu as NavigationMenuPrimitive } from "@base-ui/react/navigation-menu";
import { cva as cva3 } from "class-variance-authority";
import { jsx as jsx30, jsxs as jsxs21 } from "react/jsx-runtime";
function NavigationMenu2({
  analytics,
  density,
  align = "start",
  className,
  children,
  ...props
}) {
  const trackedOnValueChange = useAnalyticsCallback("NavigationMenu", analytics, { name: "ui.change-request" }, props.onValueChange);
  const resolvedDensity = useDensity(density);
  return /* @__PURE__ */ jsxs21(NavigationMenuPrimitive.Root, {
    "data-density": resolvedDensity,
    "data-slot": "navigation-menu",
    className: (state) => cn2("group/navigation-menu relative flex max-w-max flex-1 items-center justify-center", typeof className === "function" ? className(state) : className),
    ...props,
    onValueChange: trackedOnValueChange,
    children: [
      children,
      /* @__PURE__ */ jsx30(NavigationMenuPositioner2, {
        density: resolvedDensity,
        align
      })
    ]
  });
}
function NavigationMenuList2({ density, className, ...props }) {
  return /* @__PURE__ */ jsx30(NavigationMenuPrimitive.List, {
    "data-density": density,
    "data-slot": "navigation-menu-list",
    className: (state) => cn2("group flex flex-1 list-none items-center justify-center gap-0", typeof className === "function" ? className(state) : className),
    ...props
  });
}
function NavigationMenuItem2({ density, className, ...props }) {
  return /* @__PURE__ */ jsx30(NavigationMenuPrimitive.Item, {
    "data-density": density,
    "data-slot": "navigation-menu-item",
    className: (state) => cn2("relative", typeof className === "function" ? className(state) : className),
    ...props
  });
}
var navigationMenuTriggerStyle2 = cva3("group/navigation-menu-trigger relative touch-target inline-flex h-control-lg w-max items-center justify-center rounded-sm px-control-x py-1.5 text-sm font-medium transition-colors outline-none hover:bg-muted focus:bg-muted focus-visible:ring-1 focus-visible:ring-ring focus-visible:outline-1 disabled:pointer-events-none disabled:opacity-50 data-popup-open:bg-muted/50 data-popup-open:hover:bg-muted data-open:bg-muted/50 data-open:hover:bg-muted data-open:focus:bg-muted control-text-trim");
function NavigationMenuTrigger2({ density, className, children, ...props }) {
  return /* @__PURE__ */ jsxs21(NavigationMenuPrimitive.Trigger, {
    "data-density": density,
    "data-slot": "navigation-menu-trigger",
    className: (state) => cn2(navigationMenuTriggerStyle2(), "group", typeof className === "function" ? className(state) : className),
    ...props,
    children: [
      wrapControlText(children),
      " ",
      /* @__PURE__ */ jsx30(NavigationMenuIndicator2, {})
    ]
  });
}
function NavigationMenuContent2({ density, className, ...props }) {
  return /* @__PURE__ */ jsx30(NavigationMenuPrimitive.Content, {
    "data-density": density,
    "data-slot": "navigation-menu-content",
    className: (state) => cn2("data-ending-style:data-activation-direction=left:translate-x-[50%] data-ending-style:data-activation-direction=right:translate-x-[-50%] data-starting-style:data-activation-direction=left:translate-x-[-50%] data-starting-style:data-activation-direction=right:translate-x-[50%] h-full w-auto p-1 transition-[opacity,transform,translate] duration-[0.35s] ease-[cubic-bezier(0.22,1,0.36,1)]        data-ending-style:opacity-0 data-starting-style:opacity-0                ", typeof className === "function" ? className(state) : className),
    ...props
  });
}
function NavigationMenuPositioner2({
  density,
  className,
  side = "bottom",
  sideOffset = 8,
  align = "start",
  alignOffset = 0,
  ...props
}) {
  const resolvedDensity = useDensity(density);
  const direction = useDirection2();
  const container = usePortalContainer2();
  const portal = usePortalNode();
  return /* @__PURE__ */ jsx30(NavigationMenuPrimitive.Portal, {
    container,
    ref: portal.ref,
    children: /* @__PURE__ */ jsx30(PortalProvider2, {
      container: portal.node,
      children: /* @__PURE__ */ jsx30(NavigationMenuPrimitive.Positioner, {
        dir: direction,
        side,
        sideOffset,
        align,
        alignOffset,
        className: (state) => cn2("isolate  h-(--positioner-height) w-(--positioner-width) max-w-(--available-width) transition-[top,left,right,bottom] duration-[0.35s] ease-[cubic-bezier(0.22,1,0.36,1)] data-instant:transition-none data-[side=bottom]:before:top-[-10px] data-[side=bottom]:before:right-0 data-[side=bottom]:before:left-0", typeof className === "function" ? className(state) : className),
        ...props,
        children: /* @__PURE__ */ jsx30(NavigationMenuPrimitive.Popup, {
          "data-density": resolvedDensity,
          "data-slot": "navigation-menu-popup",
          className: "data-[ending-style]:easing-[ease] xs:w-(--popup-width) relative h-(--popup-height) w-(--popup-width) origin-(--transform-origin) rounded-sm bg-popover text-popover-foreground border border-frame-edge shadow-frame transition-[opacity,transform,width,height,translate] duration-[0.35s] ease-[cubic-bezier(0.22,1,0.36,1)] outline-none  data-ending-style:opacity-0 data-ending-style:duration-150  data-starting-style:opacity-0",
          children: /* @__PURE__ */ jsx30(NavigationMenuPrimitive.Viewport, {
            className: "relative size-full overflow-hidden"
          })
        })
      })
    })
  });
}
function NavigationMenuLink2({
  analytics,
  density,
  className,
  children,
  ...props
}) {
  const trackedOnClick = useAnalyticsCallback("NavigationMenuLink", analytics, { name: "ui.activate" }, props.onClick);
  return /* @__PURE__ */ jsx30(NavigationMenuPrimitive.Link, {
    "data-density": density,
    "data-slot": "navigation-menu-link",
    className: (state) => cn2("flex items-center gap-2 rounded-sm p-2 text-sm transition-colors outline-none hover:bg-muted focus:bg-muted focus-visible:ring-1 focus-visible:ring-ring focus-visible:outline-1 in-data-[slot=navigation-menu-content]:rounded-md data-active:bg-muted/50 data-active:hover:bg-muted data-active:focus:bg-muted [&_svg:not([class*='size-'])]:size-4 control-text-trim", typeof className === "function" ? className(state) : className),
    ...props,
    onClick: trackedOnClick,
    children: wrapControlText(children)
  });
}
function NavigationMenuIndicator2({
  density,
  className,
  children,
  ...props
}) {
  return /* @__PURE__ */ jsx30(NavigationMenuPrimitive.Icon, {
    "data-density": density,
    "data-slot": "navigation-menu-indicator",
    className: (state) => cn2("ms-1 inline-flex size-3 shrink-0 items-center justify-center transition-transform duration-120 data-popup-open:rotate-180 [&_svg]:size-full", typeof className === "function" ? className(state) : className),
    ...props,
    children: children ?? /* @__PURE__ */ jsx30(ChevronDownIcon3, {})
  });
}
// src/components/Toast.tsx
import { Toast as ToastPrimitive } from "@base-ui/react/toast";
import { CircleCheckIcon, InfoIcon, TriangleAlertIcon as TriangleAlertIcon2, OctagonXIcon, LoaderCircleIcon, XIcon as XIcon3 } from "lucide-react";
import { jsx as jsx31, jsxs as jsxs22, Fragment as Fragment9 } from "react/jsx-runtime";
function ToastProvider2(props) {
  return /* @__PURE__ */ jsx31(ToastPrimitive.Provider, {
    ...props
  });
}
function ToastPortal2({ container, ref, children, ...props }) {
  const resolvedContainer = usePortalContainer2(container);
  const portal = usePortalNode(ref);
  return /* @__PURE__ */ jsx31(ToastPrimitive.Portal, {
    "data-slot": "toast-portal",
    container: resolvedContainer,
    ref: portal.ref,
    ...props,
    children: /* @__PURE__ */ jsx31(PortalProvider2, {
      container: portal.node,
      children
    })
  });
}
function ToastViewport2({ density, dir, className, ...props }) {
  const resolvedDensity = useDensity(density);
  const inheritedDirection = useDirection2();
  return /* @__PURE__ */ jsx31(ToastPrimitive.Viewport, {
    dir: dir ?? inheritedDirection,
    "data-density": resolvedDensity,
    "data-slot": "toast-viewport",
    className: (state) => cn2("pointer-events-none fixed inset-x-4 bottom-4 isolate mx-auto max-w-sm outline-none sm:right-4 sm:left-auto sm:mx-0 sm:w-full", typeof className === "function" ? className(state) : className),
    ...props
  });
}
function Toast2({ density, className, ...props }) {
  return /* @__PURE__ */ jsx31(ToastPrimitive.Root, {
    "data-density": density,
    "data-slot": "toast",
    className: (state) => cn2("group/toast pointer-events-auto absolute right-0 bottom-0 w-full rounded-md border border-frame-edge bg-popover text-popover-foreground shadow-frame outline-none select-none focus-visible:ring-1 focus-visible:ring-ring [--offset-y:calc(var(--toast-offset-y)*-1-var(--toast-index)*var(--ag-panel-padding))] [transform:translateX(var(--toast-swipe-movement-x))_translateY(calc(var(--offset-y)+var(--toast-swipe-movement-y)))] transition-[transform,opacity] duration-120 ease-out data-limited:opacity-0 data-starting-style:opacity-0 data-ending-style:opacity-0 motion-reduce:transition-none", typeof className === "function" ? className(state) : className),
    ...props
  });
}
function ToastContent2({ className, ...props }) {
  return /* @__PURE__ */ jsx31(ToastPrimitive.Content, {
    "data-slot": "toast-content",
    className: (state) => cn2("flex items-center gap-control-gap p-panel", typeof className === "function" ? className(state) : className),
    ...props
  });
}
function ToastTitle2({ className, ...props }) {
  return /* @__PURE__ */ jsx31(ToastPrimitive.Title, {
    "data-slot": "toast-title",
    className: (state) => cn2("text-sm font-medium text-trim-cap", typeof className === "function" ? className(state) : className),
    ...props
  });
}
function ToastDescription2({ className, ...props }) {
  return /* @__PURE__ */ jsx31(ToastPrimitive.Description, {
    "data-slot": "toast-description",
    className: (state) => cn2("text-sm text-muted-foreground", typeof className === "function" ? className(state) : className),
    ...props
  });
}
function ToastAction2({
  analytics,
  className,
  render = /* @__PURE__ */ jsx31(Button2, {
    variant: "outline",
    size: "sm"
  }),
  ...props
}) {
  const trackedOnClick = useAnalyticsCallback("ToastAction", analytics, { name: "ui.activate" }, props.onClick);
  return /* @__PURE__ */ jsx31(ToastPrimitive.Action, {
    "data-slot": "toast-action",
    render,
    className: (state) => cn2("shrink-0", typeof className === "function" ? className(state) : className),
    ...props,
    onClick: trackedOnClick
  });
}
function ToastClose2({
  analytics,
  className,
  children,
  render = /* @__PURE__ */ jsx31(Button2, {
    variant: "outline",
    size: "icon-sm",
    hitArea: "large"
  }),
  ...props
}) {
  const trackedOnClick = useAnalyticsCallback("ToastClose", analytics, { name: "ui.activate" }, props.onClick);
  return /* @__PURE__ */ jsx31(ToastPrimitive.Close, {
    "data-slot": "toast-close",
    "aria-label": "Close toast",
    render,
    className: (state) => cn2("relative shrink-0 text-muted-foreground hover:text-foreground", typeof className === "function" ? className(state) : className),
    ...props,
    onClick: trackedOnClick,
    children: children ?? /* @__PURE__ */ jsx31(XIcon3, {
      "aria-hidden": "true"
    })
  });
}
function ToastIcon({ type }) {
  switch (type) {
    case "success":
      return /* @__PURE__ */ jsx31(CircleCheckIcon, {
        "aria-hidden": "true"
      });
    case "info":
      return /* @__PURE__ */ jsx31(InfoIcon, {
        "aria-hidden": "true"
      });
    case "warning":
      return /* @__PURE__ */ jsx31(TriangleAlertIcon2, {
        "aria-hidden": "true"
      });
    case "error":
      return /* @__PURE__ */ jsx31(OctagonXIcon, {
        "aria-hidden": "true",
        className: "text-destructive"
      });
    case "loading":
      return /* @__PURE__ */ jsx31(LoaderCircleIcon, {
        "aria-hidden": "true",
        className: "animate-spin motion-reduce:animate-none"
      });
    default:
      return null;
  }
}
function ToastList() {
  const { toasts } = ToastPrimitive.useToastManager();
  return /* @__PURE__ */ jsx31(Fragment9, {
    children: toasts.map((toastItem) => /* @__PURE__ */ jsx31(Toast2, {
      toast: toastItem,
      children: /* @__PURE__ */ jsxs22(ToastContent2, {
        children: [
          /* @__PURE__ */ jsx31("span", {
            "data-slot": "toast-icon",
            className: "shrink-0 empty:hidden [&_svg]:size-4",
            children: /* @__PURE__ */ jsx31(ToastIcon, {
              type: toastItem.type
            })
          }),
          /* @__PURE__ */ jsxs22("div", {
            className: "flex min-w-0 flex-1 flex-col gap-1",
            children: [
              /* @__PURE__ */ jsx31(ToastTitle2, {}),
              /* @__PURE__ */ jsx31(ToastDescription2, {})
            ]
          }),
          /* @__PURE__ */ jsx31(ToastAction2, {}),
          /* @__PURE__ */ jsx31(ToastClose2, {})
        ]
      })
    }, toastItem.id))
  });
}
function ToastToaster2({ children, density, ...props }) {
  return /* @__PURE__ */ jsxs22(ToastProvider2, {
    ...props,
    children: [
      children,
      /* @__PURE__ */ jsx31(ToastPortal2, {
        children: /* @__PURE__ */ jsx31(ToastViewport2, {
          density,
          children: /* @__PURE__ */ jsx31(ToastList, {})
        })
      })
    ]
  });
}
var createToastManager2 = ToastPrimitive.createToastManager;
// src/hooks/useToastManager.ts
import { Toast } from "@base-ui/react/toast";
function useToastManager2() {
  return Toast.useToastManager();
}
// src/components/Marker.tsx
import { mergeProps as mergeProps6 } from "@base-ui/react/merge-props";
import { useRender as useRender6 } from "@base-ui/react/use-render";
import { cva as cva4 } from "class-variance-authority";
import { jsx as jsx32 } from "react/jsx-runtime";
var markerVariants2 = cva4("group/marker relative flex min-h-4 w-full items-center gap-control-gap text-start text-sm text-muted-foreground [&_svg:not([class*='size-'])]:size-4 [a]:underline [a]:underline-offset-3 [a]:hover:text-foreground [&:is(a,button)]:outline-none [&:is(a,button)]:focus-visible:outline-1 [&:is(a,button)]:focus-visible:outline-offset-1 [&:is(a,button)]:focus-visible:outline-ring [&:is(a,button)]:focus-visible:outline-solid", {
  variants: {
    variant: {
      default: "",
      separator: "before:me-1 before:h-px before:min-w-0 before:flex-1 before:bg-border after:ms-1 after:h-px after:min-w-0 after:flex-1 after:bg-border",
      border: "border-b border-border pb-control-gap"
    }
  }
});
function Marker2({ density, className, variant = "default", render, ...props }) {
  return useRender6({
    defaultTagName: "div",
    props: mergeProps6({ className: cn2(markerVariants2({ variant, className })) }, props),
    render,
    state: { slot: "marker", variant, density }
  });
}
function MarkerIcon2({ density, className, ...props }) {
  return /* @__PURE__ */ jsx32("span", {
    "data-density": density,
    "data-slot": "marker-icon",
    "aria-hidden": "true",
    className: cn2("size-4 shrink-0 [&_svg:not([class*='size-'])]:size-4", className),
    ...props
  });
}
function MarkerContent2({ density, className, ...props }) {
  return /* @__PURE__ */ jsx32("span", {
    "data-density": density,
    "data-slot": "marker-content",
    className: cn2("min-w-0 wrap-break-word text-trim-cap group-data-[variant=separator]/marker:text-center [&>a]:underline [&>a]:underline-offset-3 [&>a:hover]:text-foreground", className),
    ...props
  });
}
// src/components/Bubble.tsx
import { mergeProps as mergeProps7 } from "@base-ui/react/merge-props";
import { useRender as useRender7 } from "@base-ui/react/use-render";
import { cva as cva5 } from "class-variance-authority";
import { jsx as jsx33 } from "react/jsx-runtime";
function BubbleGroup2({ density, className, ...props }) {
  return /* @__PURE__ */ jsx33("div", {
    "data-density": density,
    "data-slot": "bubble-group",
    className: cn2("flex min-w-0 flex-col gap-control-gap", className),
    ...props
  });
}
var bubbleVariants = cva5("group/bubble relative flex min-w-0 flex-col gap-1 group-data-[align=end]/message:self-end data-[align=end]:self-end data-[variant=ghost]:max-w-full", {
  variants: {
    maxWidth: {
      default: "max-w-[80%]",
      full: "max-w-full"
    },
    fullWidth: {
      false: "w-fit",
      true: "w-full max-w-full *:data-[slot=bubble-content]:w-full"
    },
    variant: {
      default: "*:data-[slot=bubble-content]:bg-primary *:data-[slot=bubble-content]:text-primary-foreground [&>[data-slot=bubble-content]:is(button,a):hover]:bg-primary/80",
      secondary: "*:data-[slot=bubble-content]:bg-secondary *:data-[slot=bubble-content]:text-secondary-foreground [&>[data-slot=bubble-content]:is(button,a):hover]:bg-[color-mix(in_oklch,var(--secondary),var(--foreground)_5%)]",
      muted: "*:data-[slot=bubble-content]:bg-muted [&>[data-slot=bubble-content]:is(button,a):hover]:bg-[color-mix(in_oklch,var(--muted),var(--foreground)_5%)]",
      tinted: "*:data-[slot=bubble-content]:bg-primary/10 *:data-[slot=bubble-content]:text-foreground [&>[data-slot=bubble-content]:is(button,a):hover]:bg-primary/20",
      outline: "*:data-[slot=bubble-content]:border-border *:data-[slot=bubble-content]:bg-background [&>[data-slot=bubble-content]:is(button,a):hover]:bg-muted [&>[data-slot=bubble-content]:is(button,a):hover]:text-foreground",
      ghost: "border-none *:data-[slot=bubble-content]:rounded-none *:data-[slot=bubble-content]:bg-transparent *:data-[slot=bubble-content]:p-0 [&>[data-slot=bubble-content]:is(button,a):hover]:bg-muted [&>[data-slot=bubble-content]:is(button,a):hover]:text-foreground",
      destructive: "*:data-[slot=bubble-content]:bg-destructive/10 *:data-[slot=bubble-content]:text-destructive [&>[data-slot=bubble-content]:is(button,a):hover]:bg-destructive/20"
    }
  },
  defaultVariants: { variant: "default", maxWidth: "default", fullWidth: false }
});
function Bubble2({
  density,
  variant = "default",
  maxWidth = "default",
  fullWidth = false,
  align = "start",
  className,
  ...props
}) {
  return /* @__PURE__ */ jsx33("div", {
    "data-density": density,
    "data-slot": "bubble",
    "data-variant": variant,
    "data-align": align,
    className: cn2(bubbleVariants({ variant, maxWidth, fullWidth }), className),
    ...props
  });
}
function BubbleContent2({ density, className, render, ...props }) {
  return useRender7({
    defaultTagName: "div",
    props: mergeProps7({
      className: cn2("w-fit max-w-full min-w-0 overflow-hidden rounded-sm border border-transparent px-control-x py-control-gap text-sm leading-relaxed wrap-break-word group-data-[align=end]/bubble:self-end [&:is(button)]:text-start [&:is(button,a)]:transition-colors motion-reduce:transition-none [&:is(button,a)]:outline-none [&:is(button,a)]:focus-visible:border-ring [&:is(button,a)]:focus-visible:ring-1 [&:is(button,a)]:focus-visible:ring-ring", className)
    }, props),
    render,
    state: { slot: "bubble-content", density }
  });
}
var bubbleReactionsVariants = cva5("absolute z-10 flex w-fit shrink-0 items-center justify-center gap-1 rounded-sm border border-border bg-muted px-1.5 py-0.5 text-sm ring-2 ring-card has-[button]:p-0", {
  variants: {
    side: { top: "top-0 -translate-y-3/4", bottom: "bottom-0 translate-y-3/4" },
    align: { start: "start-3", end: "end-3" }
  },
  defaultVariants: { side: "bottom", align: "end" }
});
function BubbleReactions2({
  density,
  side = "bottom",
  align = "end",
  className,
  ...props
}) {
  return /* @__PURE__ */ jsx33("div", {
    "data-density": density,
    "data-slot": "bubble-reactions",
    "data-align": align,
    "data-side": side,
    className: cn2(bubbleReactionsVariants({ side, align }), className),
    ...props
  });
}
// src/components/Message.tsx
import { useContext as useContext2, useLayoutEffect as useLayoutEffect2, useMemo as useMemo2, useRef as useRef3, useState as useState3 } from "react";
import { useRender as useRender8 } from "@base-ui/react/use-render";

// src/message/MessageContext.ts
import { createContext as createContext3 } from "react";
var MessageContext = createContext3(null);

// src/components/Message.tsx
import { ChevronRightIcon as ChevronRightIcon3 } from "lucide-react";
import { jsx as jsx34, jsxs as jsxs23 } from "react/jsx-runtime";
function MessageGroup2({ density, className, ...props }) {
  return /* @__PURE__ */ jsx34("div", {
    "data-density": density,
    "data-slot": "message-group",
    className: cn2("flex min-w-0 flex-col gap-control-gap", className),
    ...props
  });
}
function Message2({ density, className, align = "start", style, ...props }) {
  const [footerOffset, setFooterOffset] = useState3(0);
  const context = useMemo2(() => ({ setFooterOffset }), []);
  const messageStyle = { ...style, "--message-footer-offset": `${footerOffset}px` };
  return /* @__PURE__ */ jsx34(MessageContext.Provider, {
    value: context,
    children: /* @__PURE__ */ jsx34("div", {
      "data-density": density,
      "data-slot": "message",
      "data-align": align,
      style: messageStyle,
      className: cn2("group/message relative flex w-full min-w-0 items-end gap-control-gap text-sm data-[align=end]:flex-row-reverse", className),
      ...props
    })
  });
}
function MessageAvatar2({ density, className, ...props }) {
  return /* @__PURE__ */ jsx34("div", {
    "data-density": density,
    "data-slot": "message-avatar",
    className: cn2("flex w-fit min-w-8 shrink-0 items-center justify-center self-end overflow-hidden rounded-full bg-muted group-has-data-[slot=message-footer]/message:-translate-y-(--message-footer-offset)", className),
    ...props
  });
}
function MessageContent2({ density, className, ...props }) {
  return /* @__PURE__ */ jsx34("div", {
    "data-density": density,
    "data-slot": "message-content",
    className: cn2("flex w-full min-w-0 flex-col gap-control-gap wrap-break-word group-data-[align=end]/message:[&>[data-slot]]:self-end", className),
    ...props
  });
}
function MessageHeader2({ density, className, ...props }) {
  return /* @__PURE__ */ jsx34("div", {
    "data-density": density,
    "data-slot": "message-header",
    className: cn2("flex max-w-full min-w-0 items-center px-control-x text-xs font-medium text-muted-foreground group-has-data-[variant=ghost]/message:px-0", className),
    ...props
  });
}
function MessageFooter2({ density, className, ...props }) {
  const context = useContext2(MessageContext);
  const footerRef = useRef3(null);
  useLayoutEffect2(() => {
    const footer = footerRef.current;
    const content = footer?.parentElement;
    if (!context || !footer || !content)
      return;
    const measure = () => {
      const surface = footer.previousElementSibling;
      context.setFooterOffset(surface ? content.getBoundingClientRect().bottom - surface.getBoundingClientRect().bottom : 0);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(footer, { box: "border-box" });
    observer.observe(content, { box: "border-box" });
    return () => {
      observer.disconnect();
      context.setFooterOffset(0);
    };
  }, [context]);
  return useRender8({
    defaultTagName: "div",
    ref: footerRef,
    state: { slot: "message-footer", density },
    props: {
      ...props,
      className: cn2("flex max-w-full min-w-0 items-center px-control-x text-xs font-medium text-muted-foreground group-has-data-[variant=ghost]/message:px-0 group-data-[align=end]/message:justify-end", className)
    }
  });
}
function MessageThread2({ density, className, ...props }) {
  return /* @__PURE__ */ jsx34(Collapsible2, {
    "data-density": density,
    "data-slot": "message-thread",
    className: cn2("flex min-w-0 flex-col gap-control-gap", className),
    ...props
  });
}
function MessageThreadSummary2({ density, className, children, ...props }) {
  return /* @__PURE__ */ jsxs23(CollapsibleTrigger2, {
    "data-density": density,
    "data-slot": "message-thread-summary",
    className: cn2(buttonVariants2({ variant: "link", size: "inline" }), "group/message-thread-summary w-fit max-w-full justify-start text-xs whitespace-normal text-muted-foreground", className),
    ...props,
    children: [
      /* @__PURE__ */ jsx34(ChevronRightIcon3, {
        "aria-hidden": "true",
        className: "size-3 shrink-0 group-aria-expanded/message-thread-summary:rotate-90 motion-reduce:transition-none"
      }),
      children
    ]
  });
}
function MessageThreadReplies2({ density, className, ...props }) {
  return /* @__PURE__ */ jsx34(CollapsibleContent2, {
    "data-density": density,
    "data-slot": "message-thread-replies",
    className: cn2("min-w-0", className),
    ...props
  });
}
// src/components/Attachment.tsx
import { mergeProps as mergeProps8 } from "@base-ui/react/merge-props";
import { useRender as useRender9 } from "@base-ui/react/use-render";
import { cva as cva6 } from "class-variance-authority";
import { jsx as jsx35 } from "react/jsx-runtime";
var attachmentVariants = cva6("group/attachment relative flex w-fit max-w-full min-w-0 shrink-0 flex-wrap rounded-md border bg-card text-card-foreground transition-colors motion-reduce:transition-none focus-within:ring-1 focus-within:ring-ring has-[>:is(a,button):not(:disabled,[aria-disabled=true])]:hover:bg-muted/50 data-[state=error]:border-destructive data-[state=idle]:border-dashed has-[>[data-slot=attachment-trigger]:is(:disabled,[aria-disabled=true])]:border-dashed has-[>[data-slot=attachment-trigger]:is(:disabled,[aria-disabled=true])]:border-muted-foreground has-[>[data-slot=attachment-trigger]:is(:disabled,[aria-disabled=true])]:text-muted-foreground", {
  variants: {
    size: {
      default: "gap-control-gap text-sm has-data-[slot=attachment-content]:px-control-x has-data-[slot=attachment-content]:py-control-gap has-data-[slot=attachment-media]:p-control-gap",
      sm: "gap-control-gap text-xs has-data-[slot=attachment-content]:px-2 has-data-[slot=attachment-content]:py-1.5 has-data-[slot=attachment-media]:p-1.5",
      xs: "gap-1.5 text-xs has-data-[slot=attachment-content]:px-1.5 has-data-[slot=attachment-content]:py-1 has-data-[slot=attachment-media]:p-1"
    },
    orientation: {
      horizontal: "min-w-40 items-center",
      vertical: "w-24 flex-col has-data-[slot=attachment-content]:w-30"
    }
  }
});
function Attachment2({
  density,
  className,
  state = "done",
  size = "default",
  orientation = "horizontal",
  ...props
}) {
  return /* @__PURE__ */ jsx35("div", {
    "data-slot": "attachment",
    "data-density": density,
    "data-state": state,
    "data-size": size,
    "data-orientation": orientation,
    className: cn2(attachmentVariants({ size, orientation }), className),
    ...props
  });
}
var attachmentMediaVariants = cva6("relative flex aspect-square w-10 shrink-0 items-center justify-center overflow-hidden rounded-sm bg-muted text-foreground group-data-[orientation=vertical]/attachment:w-full group-data-[orientation=horizontal]/attachment:group-data-[size=sm]/attachment:w-8 group-data-[orientation=horizontal]/attachment:group-data-[size=xs]/attachment:w-7 group-data-[state=error]/attachment:bg-destructive/10 group-data-[state=error]/attachment:text-destructive group-data-[orientation=vertical]/attachment:*:data-[slot=spinner]:size-6! group-has-[>[data-slot=attachment-trigger]:is(:disabled,[aria-disabled=true])]/attachment:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 group-data-[orientation=vertical]/attachment:[&_svg:not([class*='size-'])]:size-6 group-data-[size=xs]/attachment:[&_svg:not([class*='size-'])]:size-3.5", {
  variants: {
    variant: {
      icon: "",
      image: "opacity-60 group-data-[state=done]/attachment:opacity-100 group-data-[state=idle]/attachment:opacity-100 *:[img]:aspect-square *:[img]:w-full *:[img]:object-cover"
    }
  },
  defaultVariants: { variant: "icon" }
});
function AttachmentMedia2({ density, className, variant = "icon", ...props }) {
  return /* @__PURE__ */ jsx35("div", {
    "data-slot": "attachment-media",
    "data-density": density,
    "data-variant": variant,
    className: cn2(attachmentMediaVariants({ variant }), className),
    ...props
  });
}
function AttachmentContent2({ density, className, ...props }) {
  return /* @__PURE__ */ jsx35("div", {
    "data-slot": "attachment-content",
    "data-density": density,
    className: cn2("max-w-full min-w-0 flex-1 leading-tight group-data-[orientation=vertical]/attachment:px-1", className),
    ...props
  });
}
function AttachmentTitle2({ density, className, ...props }) {
  return /* @__PURE__ */ jsx35("span", {
    "data-slot": "attachment-title",
    "data-density": density,
    className: cn2("block max-w-full min-w-0 truncate font-medium group-data-[state=processing]/attachment:shimmer group-data-[state=uploading]/attachment:shimmer", className),
    ...props
  });
}
function AttachmentDescription2({ density, className, ...props }) {
  return /* @__PURE__ */ jsx35("span", {
    "data-slot": "attachment-description",
    "data-density": density,
    className: cn2("mt-0.5 block max-w-full min-w-0 truncate text-xs text-muted-foreground group-data-[state=error]/attachment:text-destructive", className),
    ...props
  });
}
function AttachmentActions2({ density, className, ...props }) {
  return /* @__PURE__ */ jsx35("div", {
    "data-slot": "attachment-actions",
    "data-density": density,
    className: cn2("relative z-20 flex shrink-0 items-center group-data-[orientation=vertical]/attachment:absolute group-data-[orientation=vertical]/attachment:top-3 group-data-[orientation=vertical]/attachment:end-3 group-data-[orientation=vertical]/attachment:gap-1", className),
    ...props
  });
}
function AttachmentAction2({
  className,
  variant = "ghost",
  size = "icon-xs",
  ...props
}) {
  return /* @__PURE__ */ jsx35(Button2, {
    "data-slot": "attachment-action",
    variant,
    size,
    className,
    ...props
  });
}
function AttachmentTrigger2({
  analytics,
  density,
  className,
  render,
  type,
  ...props
}) {
  const onClick = useAnalyticsCallback("AttachmentTrigger", analytics, { name: "ui.activate" }, props.onClick);
  return useRender9({
    defaultTagName: "button",
    props: mergeProps8({ type: render ? type : type ?? "button", className: cn2("absolute inset-0 z-10 outline-none", className) }, { ...props, onClick }),
    render,
    state: { slot: "attachment-trigger", density }
  });
}
function AttachmentGroup2({ density, className, ...props }) {
  return /* @__PURE__ */ jsx35("div", {
    "data-slot": "attachment-group",
    "data-density": density,
    className: cn2("flex min-w-0 scroll-fade-x snap-x snap-mandatory scroll-px-1 no-scrollbar gap-3 overflow-x-auto overscroll-x-contain py-1 *:data-[slot=attachment]:flex-none *:data-[slot=attachment]:snap-start", className),
    ...props
  });
}
// src/components/InlineEdit.tsx
import { useEffect as useEffect2, useId as useId6, useRef as useRef4, useState as useState4 } from "react";
import { jsx as jsx36, jsxs as jsxs24 } from "react/jsx-runtime";
function InlineEdit2({
  analytics,
  label,
  value,
  density,
  isDisabled = false,
  shouldSelectOnMount = true,
  hasChanges = true,
  renderError,
  onValueChange,
  onCommit,
  onCancel
}) {
  const track = useAnalytics2("InlineEdit", analytics);
  const triggerId = useId6();
  const errorId = `${triggerId}-error`;
  const input = useRef4(null);
  const isFinished = useRef4(false);
  const shouldCancel = useRef4(false);
  const [isSaving, setSaving] = useState4(false);
  const [error, setError] = useState4(null);
  const [isErrorOpen, setErrorOpen] = useState4(false);
  useEffect2(() => {
    input.current?.focus();
    if (shouldSelectOnMount)
      input.current?.select();
  }, [shouldSelectOnMount]);
  const save = async () => {
    if (isFinished.current || isDisabled)
      return;
    isFinished.current = true;
    if (!hasChanges) {
      onCancel();
      return;
    }
    setSaving(true);
    setError("");
    setErrorOpen(false);
    try {
      await onCommit(value);
      track({ name: "ui.commit" });
    } catch (error) {
      isFinished.current = false;
      setError(renderError ? renderError(error) : "Could not save this edit.");
      setErrorOpen(true);
    } finally {
      setSaving(false);
    }
  };
  return /* @__PURE__ */ jsxs24("form", {
    className: "min-w-0",
    onSubmit: (event) => {
      event.preventDefault();
      save();
    },
    children: [
      /* @__PURE__ */ jsxs24(Tooltip2, {
        open: Boolean(error) && isErrorOpen,
        onOpenChange: setErrorOpen,
        disableHoverablePopup: true,
        triggerId,
        children: [
          /* @__PURE__ */ jsx36(TooltipTrigger2, {
            id: triggerId,
            render: /* @__PURE__ */ jsx36(Input2, {
              analytics: false,
              ref: input,
              density,
              className: "h-[1lh] rounded-none border-0 px-0 py-0 text-[length:inherit] leading-[inherit]",
              "aria-label": label,
              "aria-invalid": Boolean(error),
              "aria-errormessage": error ? errorId : undefined,
              "aria-description": "Enter saves. Escape cancels.",
              value,
              disabled: isDisabled || isSaving,
              onChange: (event) => onValueChange(event.target.value),
              onBlur: () => {
                if (shouldCancel.current && !isFinished.current) {
                  isFinished.current = true;
                  onCancel();
                } else
                  save();
              },
              onKeyDown: (event) => {
                if (event.key === "Escape") {
                  event.preventDefault();
                  event.stopPropagation();
                  shouldCancel.current = true;
                  event.currentTarget.blur();
                } else if (event.key === "Enter") {
                  event.preventDefault();
                  event.currentTarget.blur();
                }
              }
            })
          }),
          error && /* @__PURE__ */ jsx36(TooltipContent2, {
            density,
            side: "bottom",
            align: "start",
            "data-testid": "InlineEdit--error-popup",
            "aria-hidden": true,
            children: /* @__PURE__ */ jsx36("p", {
              className: "text-destructive",
              children: error
            })
          })
        ]
      }),
      error && /* @__PURE__ */ jsx36("p", {
        id: errorId,
        role: "alert",
        className: "sr-only",
        children: error
      })
    ]
  });
}
// src/components/StarRating.tsx
import { useState as useState5 } from "react";
import { Radio } from "@base-ui/react/radio";
import { StarIcon, CircleOffIcon } from "lucide-react";
import { jsx as jsx37 } from "react/jsx-runtime";
var ITEM_SIZES = { comfortable: "size-5", compact: "size-4", desktop: "size-6", touch: "size-control" };
var STAR_SIZES = { comfortable: "size-3.5", compact: "size-3", desktop: "size-4", touch: "size-5" };
var CLEAR_SIZES = { comfortable: "size-3", compact: "size-2.5", desktop: "size-3.5", touch: "size-4" };
var ARROW_STEPS = { ArrowLeft: -1, ArrowUp: -1, ArrowRight: 1, ArrowDown: 1 };
function isForeignEnter(event) {
  return event.repeat || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey;
}
function StarRating2({
  analytics,
  label,
  value,
  disabled,
  readOnly = false,
  density: densityProp,
  focusable = true,
  commit = "change",
  clearable = true,
  busy = false,
  onReselect,
  onValueChange
}) {
  const density = useDensity(densityProp);
  const [moved, setMoved] = useState5(null);
  const isConfirm = commit === "confirm";
  const draft = moved?.from === value ? moved.star : null;
  const setDraft = (star) => setMoved(star === null ? null : { from: value, star });
  const shown = isConfirm ? draft ?? value : value;
  const confirm = (star) => {
    setDraft(null);
    if (star === value)
      onReselect?.(star);
    else
      onValueChange(star);
  };
  const onBlur = (event) => {
    if (!isConfirm || event.currentTarget.contains(event.relatedTarget))
      return;
    if (draft !== null && draft !== value)
      onValueChange(draft);
    setDraft(null);
  };
  const stars = clearable ? [1, 2, 3, 4, 5, 0] : [1, 2, 3, 4, 5];
  const starProps = (star) => ({
    "aria-label": star === 0 ? "Unrated" : `${star} ${star === 1 ? "star" : "stars"}`,
    title: star === 0 ? "Clear rating" : `${star} stars`,
    disabled: disabled || readOnly,
    className: cn2("inline-flex shrink-0 items-center justify-center rounded-sm text-muted-foreground outline-none hover:text-primary focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 data-disabled:cursor-not-allowed data-disabled:opacity-50", ITEM_SIZES[density], readOnly && "hover:text-muted-foreground disabled:cursor-default data-disabled:cursor-default", readOnly && !disabled && "disabled:opacity-100 data-disabled:opacity-100"),
    children: star === 0 ? /* @__PURE__ */ jsx37(CircleOffIcon, {
      "aria-hidden": "true",
      className: CLEAR_SIZES[density]
    }) : /* @__PURE__ */ jsx37(StarIcon, {
      "aria-hidden": "true",
      className: star <= shown ? cn2(STAR_SIZES[density], "fill-primary text-primary") : STAR_SIZES[density]
    })
  });
  if (!focusable && isConfirm) {
    return /* @__PURE__ */ jsx37("div", {
      role: "radiogroup",
      "aria-label": label,
      "aria-busy": busy || undefined,
      "aria-disabled": disabled || undefined,
      "aria-readonly": readOnly || undefined,
      "data-density": densityProp,
      className: "inline-flex w-fit shrink-0 items-center gap-0.5",
      onBlur,
      children: stars.map((star, index) => /* @__PURE__ */ jsx37(AnalyticsButton, {
        ...starProps(star),
        component: "StarRating",
        analytics,
        type: "button",
        role: "radio",
        tabIndex: -1,
        "aria-checked": star === shown,
        onClick: () => confirm(star),
        onKeyDown: (event) => {
          if (event.key === "Enter") {
            event.preventDefault();
            if (!isForeignEnter(event))
              confirm(star);
            return;
          }
          const step = ARROW_STEPS[event.key];
          if (step === undefined || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey)
            return;
          event.preventDefault();
          event.stopPropagation();
          const next = (index + step + stars.length) % stars.length;
          setDraft(stars[next]);
          const sibling = event.currentTarget.parentElement?.children[next];
          if (sibling instanceof HTMLElement)
            sibling.focus({ preventScroll: true });
        }
      }, star))
    });
  }
  return /* @__PURE__ */ jsx37(RadioGroup2, {
    analytics,
    "aria-label": label,
    "aria-busy": busy || undefined,
    value: shown,
    disabled,
    readOnly,
    "data-density": densityProp,
    className: "inline-flex w-fit shrink-0 items-center gap-0.5",
    onValueChange: isConfirm ? (next) => setDraft(next) : onValueChange,
    onBlur,
    children: stars.map((star) => /* @__PURE__ */ jsx37(Radio.Root, {
      value: star,
      nativeButton: true,
      ...focusable ? {} : { tabIndex: -1 },
      ...isConfirm && {
        onClick: (event) => {
          event.preventBaseUIHandler();
          confirm(star);
        },
        onKeyDown: (event) => {
          if (event.key === "Enter" && !isForeignEnter(event))
            confirm(star);
        }
      },
      render: /* @__PURE__ */ jsx37(AnalyticsButton, {
        component: "StarRating",
        type: "button"
      }),
      ...starProps(star)
    }, star))
  });
}
// src/components/ReviewList.tsx
import { useId as useId7, useRef as useRef5, useState as useState6 } from "react";
import { ChevronRightIcon as ChevronRightIcon4 } from "lucide-react";
import { jsx as jsx38, jsxs as jsxs25, Fragment as Fragment10 } from "react/jsx-runtime";
var TOGGLE_KEYS = new Set(["x", "X"]);
function isMod(event) {
  return event.metaKey || event.ctrlKey;
}
function isTextEntry(target) {
  return target instanceof HTMLElement && (target.isContentEditable || target.matches("input:not([type='checkbox']), textarea, select"));
}
function ReviewList2({
  label,
  rows,
  disabledReason,
  onIncludedChange,
  onExpandedChange
}) {
  const reasonId = useId7();
  const isHeld = disabledReason !== undefined;
  const [cursor, setCursor] = useState6({ row: 0, cell: 0 });
  const [anchorId, setAnchorId] = useState6();
  const cellsRef = useRef5(new Map);
  const rowIndex = Math.min(cursor.row, Math.max(0, rows.length - 1));
  const cellCount = (row) => 2 + (row?.cells?.length ?? 0);
  const focusCell = (row, cell) => {
    const target = rows[row];
    if (!target)
      return;
    const column = Math.max(0, Math.min(cell, cellCount(target) - 1));
    setCursor({ row, cell: column });
    const element = cellsRef.current.get(`${target.id}:${column}`);
    const control = element?.querySelector("button, input, select, textarea, [tabindex]");
    (column > 1 && control ? control : element)?.focus();
  };
  const toggle = (row) => {
    if (isHeld)
      return;
    setAnchorId(row.id);
    onIncludedChange([row.id], !row.isIncluded);
  };
  const setRange = (row, fallbackAnchor = 0) => {
    if (isHeld)
      return;
    const found = rows.findIndex((candidate) => candidate.id === anchorId);
    const anchorIndex = found >= 0 ? found : fallbackAnchor;
    const anchor = rows[anchorIndex];
    if (!anchor)
      return;
    const [start, end] = anchorIndex <= row ? [anchorIndex, row] : [row, anchorIndex];
    onIncludedChange(rows.slice(start, end + 1).map((candidate) => candidate.id), anchor.isIncluded);
  };
  const onKeyDown = (event) => {
    if (event.altKey || isTextEntry(event.target))
      return;
    const current = rows[rowIndex];
    if (!current)
      return;
    let handled = true;
    if ((event.key === "ArrowDown" || event.key === "ArrowUp") && event.shiftKey && !isMod(event)) {
      const next = event.key === "ArrowDown" ? Math.min(rows.length - 1, rowIndex + 1) : Math.max(0, rowIndex - 1);
      if (!isHeld && anchorId === undefined)
        setAnchorId(current.id);
      focusCell(next, cursor.cell);
      setRange(next, rowIndex);
    } else if (event.key === "ArrowDown")
      focusCell(Math.min(rows.length - 1, rowIndex + 1), cursor.cell);
    else if (event.key === "ArrowUp")
      focusCell(Math.max(0, rowIndex - 1), cursor.cell);
    else if (event.key === "Home")
      focusCell(0, cursor.cell);
    else if (event.key === "End")
      focusCell(rows.length - 1, cursor.cell);
    else if (event.key === "ArrowRight")
      focusCell(rowIndex, cursor.cell + 1);
    else if (event.key === "ArrowLeft")
      focusCell(rowIndex, cursor.cell - 1);
    else if (TOGGLE_KEYS.has(event.key) && !isMod(event) || event.key === " " && event.shiftKey)
      toggle(current);
    else if (event.key === "Enter" && current.isExpanded !== undefined && onExpandedChange && !isMod(event))
      onExpandedChange(current.id, !current.isExpanded);
    else if (event.key.toLowerCase() === "a" && isMod(event)) {
      if (!isHeld)
        onIncludedChange(rows.map((row) => row.id), true);
    } else
      handled = false;
    if (handled)
      event.preventDefault();
  };
  const onRowClick = (event, row, index, cell) => {
    if (event.shiftKey)
      setRange(index);
    else if (isMod(event))
      toggle(row);
    else if (!isHeld)
      setAnchorId(row.id);
    setCursor({ row: index, cell });
  };
  const isTree = rows.some((row) => row.level !== undefined);
  const grid = /* @__PURE__ */ jsx38("div", {
    "data-slot": "review-list",
    role: isTree ? "treegrid" : "grid",
    "aria-label": label,
    "aria-rowcount": rows.length,
    className: "flex min-w-0 flex-col gap-0.5",
    onKeyDown,
    children: rows.map((row, index) => {
      const isCursorRow = index === rowIndex;
      const cellRef = (cell) => (element) => {
        const key = `${row.id}:${cell}`;
        if (element)
          cellsRef.current.set(key, element);
        else
          cellsRef.current.delete(key);
      };
      const tabIndex = (cell) => isCursorRow && cursor.cell === cell ? 0 : -1;
      return /* @__PURE__ */ jsxs25("div", {
        role: "row",
        "aria-rowindex": index + 1,
        "aria-level": isTree ? row.level ?? 1 : undefined,
        "aria-expanded": row.isExpanded,
        "data-included": row.isIncluded || undefined,
        className: cn2("flex min-w-0 items-start gap-2 rounded-sm px-1 py-0.5 focus-within:bg-accent/50", !row.isIncluded && "text-muted-foreground"),
        children: [
          /* @__PURE__ */ jsx38("div", {
            ref: cellRef(0),
            role: "gridcell",
            tabIndex: tabIndex(0),
            className: "flex shrink-0 items-center pt-0.5 outline-none focus-visible:ring-1 focus-visible:ring-ring",
            onClick: (event) => onRowClick(event, row, index, 0),
            children: /* @__PURE__ */ jsx38(Checkbox2, {
              "aria-label": row.checkboxLabel,
              "aria-describedby": isHeld ? reasonId : undefined,
              disabled: isHeld,
              checked: row.isIncluded,
              indeterminate: row.isIndeterminate,
              tabIndex: -1,
              onCheckedChange: (_checked, details) => {
                const native = details.event;
                if (native instanceof globalThis.MouseEvent && (native.shiftKey || native.metaKey || native.ctrlKey))
                  return;
                toggle(row);
              }
            })
          }),
          /* @__PURE__ */ jsxs25("div", {
            ref: cellRef(1),
            role: "gridcell",
            tabIndex: tabIndex(1),
            className: "flex min-w-0 flex-1 items-start gap-1 outline-none focus-visible:ring-1 focus-visible:ring-ring",
            style: isTree ? { paddingInlineStart: `${((row.level ?? 1) - 1) * 1.25}rem` } : undefined,
            onClick: (event) => onRowClick(event, row, index, 1),
            children: [
              isTree && /* @__PURE__ */ jsx38("span", {
                className: "flex size-5 shrink-0 items-center justify-center",
                children: row.isExpanded !== undefined && /* @__PURE__ */ jsx38("button", {
                  type: "button",
                  tabIndex: -1,
                  "aria-hidden": "true",
                  "data-slot": "review-list-disclosure",
                  className: "flex size-5 items-center justify-center rounded-sm text-muted-foreground hover:bg-accent",
                  onClick: (event) => {
                    event.stopPropagation();
                    setCursor({ row: index, cell: 1 });
                    onExpandedChange?.(row.id, !row.isExpanded);
                  },
                  children: /* @__PURE__ */ jsx38(ChevronRightIcon4, {
                    className: cn2("size-4 transition-transform", row.isExpanded && "rotate-90")
                  })
                })
              }),
              /* @__PURE__ */ jsx38("div", {
                className: "min-w-0 flex-1",
                children: row.content
              })
            ]
          }),
          row.cells?.map((cell, offset) => /* @__PURE__ */ jsx38("div", {
            ref: cellRef(offset + 2),
            role: "gridcell",
            tabIndex: tabIndex(offset + 2),
            className: "shrink-0 outline-none focus-visible:ring-1 focus-visible:ring-ring",
            onClick: (event) => onRowClick(event, row, index, offset + 2),
            children: cell
          }, offset))
        ]
      }, row.id);
    })
  });
  return /* @__PURE__ */ jsxs25(Fragment10, {
    children: [
      grid,
      isHeld && /* @__PURE__ */ jsx38(FieldDescription2, {
        id: reasonId,
        className: "pt-1",
        children: disabledReason
      })
    ]
  });
}
// src/components/ChoiceTable.tsx
import {
  useId as useId8,
  useRef as useRef6
} from "react";
import { jsx as jsx39, jsxs as jsxs26 } from "react/jsx-runtime";
function isModified(event) {
  return event.altKey || event.metaKey || event.ctrlKey || event.shiftKey;
}
function ChoiceTable2({
  label,
  columns,
  rows,
  value,
  onValueChange,
  onConfirm,
  ref
}) {
  const baseId = useId8();
  const rowsRef = useRef6(new Map);
  const chosenIndex = rows.findIndex((row) => row.id === value);
  const rowId = (id) => `${baseId}-${id}`;
  const template = {
    gridTemplateColumns: columns.map((column) => column.width ?? "minmax(0, 1fr)").join(" ")
  };
  const choose = (index) => {
    const row = rows[index];
    if (!row)
      return;
    onValueChange(row.id);
    rowsRef.current.get(row.id)?.scrollIntoView({ block: "nearest" });
  };
  const onKeyDown = (event) => {
    if (event.target !== event.currentTarget || isModified(event) || rows.length === 0)
      return;
    let handled = true;
    if (event.key === "ArrowDown")
      choose(chosenIndex < 0 ? 0 : Math.min(rows.length - 1, chosenIndex + 1));
    else if (event.key === "ArrowUp")
      choose(chosenIndex < 0 ? 0 : Math.max(0, chosenIndex - 1));
    else if (event.key === "Home")
      choose(0);
    else if (event.key === "End")
      choose(rows.length - 1);
    else if (event.key === "Enter" && value !== undefined && chosenIndex >= 0)
      onConfirm?.(value);
    else
      handled = false;
    if (handled)
      event.preventDefault();
  };
  const onRowClick = (event, row) => {
    if (event.target instanceof Element && event.target.closest("[data-slot='choice-table-detail']"))
      return;
    onValueChange(row.id);
    event.currentTarget.closest("[role='grid']")?.focus({ preventScroll: true });
  };
  return /* @__PURE__ */ jsxs26("div", {
    ref,
    "data-slot": "choice-table",
    role: "grid",
    "aria-label": label,
    "aria-rowcount": rows.length + 1,
    "aria-multiselectable": false,
    "aria-activedescendant": chosenIndex >= 0 ? rowId(rows[chosenIndex].id) : undefined,
    tabIndex: 0,
    className: "group/choice flex min-w-0 flex-col rounded-md text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring",
    onKeyDown,
    children: [
      /* @__PURE__ */ jsx39("div", {
        role: "row",
        "aria-rowindex": 1,
        style: template,
        className: "grid items-end gap-x-3 border-b px-3 py-1.5 text-xs text-muted-foreground",
        children: columns.map((column) => /* @__PURE__ */ jsx39("div", {
          role: "columnheader",
          className: cn2("min-w-0", column.isEnd && "text-end"),
          children: column.header
        }, column.id))
      }),
      rows.map((row, index) => {
        const isChosen = index === chosenIndex;
        return /* @__PURE__ */ jsxs26("div", {
          id: rowId(row.id),
          ref: (element) => {
            if (element)
              rowsRef.current.set(row.id, element);
            else
              rowsRef.current.delete(row.id);
          },
          role: "row",
          "aria-rowindex": index + 2,
          "aria-selected": isChosen,
          "aria-label": row.label,
          "data-chosen": isChosen || undefined,
          style: template,
          className: cn2("grid cursor-default items-start gap-x-3 gap-y-2 border-b border-l-2 border-l-transparent px-3 py-2", isChosen && "border-l-primary bg-accent/60 group-focus-visible/choice:bg-accent"),
          onClick: (event) => onRowClick(event, row),
          children: [
            row.cells.map((cell, cellIndex) => /* @__PURE__ */ jsx39("div", {
              role: "gridcell",
              className: cn2("min-w-0 break-words", columns[cellIndex]?.isEnd && "text-end"),
              children: cell
            }, cellIndex)),
            row.detail !== undefined && /* @__PURE__ */ jsx39("div", {
              "data-slot": "choice-table-detail",
              role: "gridcell",
              className: "col-span-full min-w-0",
              children: row.detail
            })
          ]
        }, row.id);
      })
    ]
  });
}
// src/components/ConfirmationDialog.tsx
import { useState as useState7 } from "react";
import { CheckIcon as CheckIcon7, CircleAlertIcon as CircleAlertIcon4 } from "lucide-react";
import { jsx as jsx40, jsxs as jsxs27 } from "react/jsx-runtime";
function ConfirmationDialog2({
  open,
  title,
  description,
  confirmLabel,
  confirmIcon = /* @__PURE__ */ jsx40(CheckIcon7, {
    "aria-hidden": "true",
    "data-icon": "inline-start"
  }),
  onOpenChange,
  onConfirm,
  renderError
}) {
  const [isPending, setPending] = useState7(false);
  const [error, setError] = useState7(null);
  return /* @__PURE__ */ jsx40(AlertDialog2, {
    open,
    onOpenChange: (next, details) => {
      if (isPending)
        details.cancel();
      else {
        setError("");
        onOpenChange(next);
      }
    },
    children: /* @__PURE__ */ jsxs27(AlertDialogContent2, {
      children: [
        /* @__PURE__ */ jsx40(AlertDialogHeader2, {
          children: /* @__PURE__ */ jsx40(AlertDialogTitle2, {
            children: title
          })
        }),
        /* @__PURE__ */ jsxs27(ScrollArea2, {
          children: [
            /* @__PURE__ */ jsx40(AlertDialogDescription2, {
              children: description
            }),
            error && /* @__PURE__ */ jsxs27(Alert2, {
              variant: "destructive",
              children: [
                /* @__PURE__ */ jsx40(CircleAlertIcon4, {
                  "aria-hidden": "true"
                }),
                /* @__PURE__ */ jsx40(AlertDescription2, {
                  children: error
                })
              ]
            })
          ]
        }),
        /* @__PURE__ */ jsxs27(AlertDialogFooter2, {
          children: [
            /* @__PURE__ */ jsx40(AlertDialogCancel2, {
              disabled: isPending,
              children: "Cancel"
            }),
            /* @__PURE__ */ jsxs27(Button2, {
              variant: "destructive",
              disabled: isPending,
              onClick: async () => {
                setPending(true);
                setError("");
                try {
                  await onConfirm();
                  onOpenChange(false);
                } catch (error) {
                  setError(renderError ? renderError(error) : "The action could not be completed.");
                } finally {
                  setPending(false);
                }
              },
              children: [
                isPending ? /* @__PURE__ */ jsx40(Spinner2, {
                  "aria-hidden": "true",
                  "data-icon": "inline-start"
                }) : confirmIcon,
                isPending ? "Working…" : confirmLabel
              ]
            })
          ]
        })
      ]
    })
  });
}
// src/components/ImagePicker.tsx
import { useRef as useRef7 } from "react";
import { ImageIcon, UploadIcon, XIcon as XIcon4 } from "lucide-react";

// src/hooks/useObjectURL.ts
import { useEffect as useEffect3, useState as useState8 } from "react";
function useObjectURL(file) {
  const [url, setURL] = useState8();
  useEffect3(() => {
    if (!file) {
      setURL(undefined);
      return;
    }
    const next = URL.createObjectURL(file);
    setURL(next);
    return () => URL.revokeObjectURL(next);
  }, [file]);
  return url;
}

// src/components/ImagePicker.tsx
import { jsx as jsx41, jsxs as jsxs28 } from "react/jsx-runtime";
function ImagePicker2({
  analytics,
  src,
  file,
  label,
  disabled,
  onFileChange,
  onClear
}) {
  const track = useAnalytics2("ImagePicker", analytics);
  const input = useRef7(null);
  const preview = useObjectURL(file);
  const image = file === null ? undefined : preview ?? src;
  return /* @__PURE__ */ jsxs28("figure", {
    className: "flex min-w-0 flex-col items-center gap-3",
    "aria-label": label,
    children: [
      /* @__PURE__ */ jsxs28(Avatar2, {
        size: "preview",
        shape: "square",
        children: [
          /* @__PURE__ */ jsx41(AvatarImage2, {
            src: image,
            alt: label
          }),
          /* @__PURE__ */ jsx41(AvatarFallback2, {
            children: /* @__PURE__ */ jsx41(ImageIcon, {
              className: "size-12",
              "aria-hidden": "true"
            })
          })
        ]
      }),
      /* @__PURE__ */ jsx41("input", {
        ref: input,
        hidden: true,
        type: "file",
        accept: "image/png,image/jpeg,image/gif",
        "aria-label": "Choose image file",
        disabled,
        onChange: (event) => {
          const selected = event.currentTarget.files?.[0];
          if (selected) {
            onFileChange(selected);
            track({ name: "ui.commit" }, event.nativeEvent);
          }
          event.currentTarget.value = "";
        }
      }),
      /* @__PURE__ */ jsxs28("div", {
        className: "flex flex-wrap justify-center gap-2",
        children: [
          /* @__PURE__ */ jsxs28(Button2, {
            type: "button",
            variant: "outline",
            disabled,
            onClick: () => input.current?.click(),
            children: [
              /* @__PURE__ */ jsx41(UploadIcon, {
                "data-icon": "inline-start"
              }),
              "Upload image"
            ]
          }),
          /* @__PURE__ */ jsxs28(Button2, {
            type: "button",
            variant: "outline",
            disabled: disabled || !image,
            onClick: onClear,
            children: [
              /* @__PURE__ */ jsx41(XIcon4, {
                "aria-hidden": "true",
                "data-icon": "inline-start"
              }),
              "Unset image"
            ]
          })
        ]
      })
    ]
  });
}
// src/components/Meter.tsx
import { Meter as MeterPrimitive } from "@base-ui/react/meter";
import { jsx as jsx42 } from "react/jsx-runtime";
function Meter2({ density, className, tone = "default", ...props }) {
  return /* @__PURE__ */ jsx42(MeterPrimitive.Root, {
    "data-density": density,
    "data-slot": "meter",
    "data-tone": tone === "default" ? undefined : tone,
    className: (state) => cn2("group/meter flex min-w-0 flex-wrap items-center gap-x-field-gap gap-y-2", typeof className === "function" ? className(state) : className),
    ...props
  });
}
function MeterLabel2({ density, className, ...props }) {
  return /* @__PURE__ */ jsx42(MeterPrimitive.Label, {
    "data-density": density,
    "data-slot": "meter-label",
    className: (state) => cn2("text-sm font-medium", typeof className === "function" ? className(state) : className),
    ...props
  });
}
function MeterValue2({ density, className, ...props }) {
  return /* @__PURE__ */ jsx42(MeterPrimitive.Value, {
    "data-density": density,
    "data-slot": "meter-value",
    className: (state) => cn2("ms-auto text-sm text-muted-foreground tabular-nums", typeof className === "function" ? className(state) : className),
    ...props
  });
}
function MeterTrack2({ density, className, ...props }) {
  return /* @__PURE__ */ jsx42(MeterPrimitive.Track, {
    "data-density": density,
    "data-slot": "meter-track",
    className: (state) => cn2("h-1 w-full overflow-hidden rounded-sm bg-muted", typeof className === "function" ? className(state) : className),
    ...props
  });
}
function MeterIndicator2({
  density,
  className,
  ...props
}) {
  return /* @__PURE__ */ jsx42(MeterPrimitive.Indicator, {
    "data-density": density,
    "data-slot": "meter-indicator",
    className: (state) => cn2("h-full bg-primary transition-[width] motion-reduce:transition-none group-data-[tone=destructive]/meter:bg-destructive", typeof className === "function" ? className(state) : className),
    ...props
  });
}
// src/components/ToolbarToggleChip.tsx
import { useId as useId9 } from "react";
import { Toolbar as ToolbarPrimitive } from "@base-ui/react/toolbar";
import { CheckIcon as CheckIcon8, MinusIcon } from "lucide-react";
import { jsx as jsx43, jsxs as jsxs29, Fragment as Fragment11 } from "react/jsx-runtime";
function pressedLabel(pressed) {
  if (pressed === "mixed")
    return "mixed";
  return pressed ? "true" : "false";
}
function ToolbarToggleChip2({
  analytics,
  density,
  children,
  pressed,
  onPressedChange,
  shortcut,
  detail,
  swatch,
  hideLabel = false,
  disabledReason,
  focusOnPointer = true,
  spaceActivates = true,
  className
}) {
  const reasonId = useId9();
  const trackedChange = useAnalyticsCallback("ToolbarToggleChip", analytics, { name: "ui.change-request" }, onPressedChange);
  const isDisabled = Boolean(disabledReason);
  const onMouseDown = (event) => {
    if (!focusOnPointer)
      event.preventDefault();
  };
  const onKeyDown = (event) => {
    if (spaceActivates || event.key !== " ")
      return;
    event.preventBaseUIHandler?.();
  };
  const onKeyUp = (event) => {
    if (!spaceActivates && event.key === " ")
      event.preventDefault();
  };
  const swatchMark = swatch && /* @__PURE__ */ jsx43("span", {
    "aria-hidden": "true",
    className: cn2("inline-block size-3 shrink-0 overflow-hidden", !hideLabel && "me-1.5 align-[calc(0.5cap-0.375rem)]"),
    children: /* @__PURE__ */ jsxs29("span", {
      "data-slot": "toolbar-toggle-chip-swatch",
      className: "relative block size-full rounded-sm border border-media-edge",
      style: { backgroundColor: swatch },
      children: [
        pressed === true && /* @__PURE__ */ jsxs29("span", {
          "data-slot": "toolbar-toggle-chip-check",
          className: "absolute -inset-px grid place-items-center",
          children: [
            /* @__PURE__ */ jsx43(CheckIcon8, {
              strokeWidth: 6,
              className: "col-start-1 row-start-1 size-3 text-background"
            }),
            /* @__PURE__ */ jsx43(CheckIcon8, {
              strokeWidth: 3,
              className: "col-start-1 row-start-1 size-3 text-foreground"
            })
          ]
        }),
        pressed === "mixed" && /* @__PURE__ */ jsxs29("span", {
          "data-slot": "toolbar-toggle-chip-mixed",
          className: "absolute -inset-px grid place-items-center",
          children: [
            /* @__PURE__ */ jsx43(MinusIcon, {
              strokeWidth: 6,
              className: "col-start-1 row-start-1 size-3 text-background"
            }),
            /* @__PURE__ */ jsx43(MinusIcon, {
              strokeWidth: 3,
              className: "col-start-1 row-start-1 size-3 text-foreground"
            })
          ]
        })
      ]
    })
  });
  const button = /* @__PURE__ */ jsxs29(ToolbarPrimitive.Button, {
    "data-density": density,
    "data-slot": "toolbar-toggle-chip",
    "data-pressed": pressedLabel(pressed),
    "data-space-activates": spaceActivates ? undefined : "false",
    "aria-pressed": pressedLabel(pressed),
    ...shortcut && { "aria-keyshortcuts": shortcut.toUpperCase() },
    "aria-describedby": disabledReason ? reasonId : undefined,
    disabled: isDisabled,
    focusableWhenDisabled: true,
    className: cn2(buttonVariants2({ variant: "outline", size: hideLabel ? "icon-sm" : "sm" }), "bg-secondary/70 text-muted-foreground hover:text-foreground", !hideLabel && "gap-1.5 ps-2.5 pe-3", "data-[pressed=true]:border-primary data-[pressed=true]:bg-primary/15 data-[pressed=true]:text-foreground", "data-[pressed=mixed]:border-dashed data-[pressed=mixed]:border-primary data-[pressed=mixed]:bg-primary/5 data-[pressed=mixed]:text-foreground", className),
    onMouseDown,
    onKeyDown,
    onKeyUp,
    onClick: () => {
      if (!isDisabled)
        trackedChange(pressed !== true);
    },
    children: [
      hideLabel && swatchMark,
      /* @__PURE__ */ jsxs29("span", {
        className: hideLabel ? "sr-only" : "min-w-0 truncate",
        children: [
          !hideLabel && swatchMark,
          !swatch && !hideLabel && /* @__PURE__ */ jsx43("span", {
            "aria-hidden": "true",
            "data-slot": "toolbar-toggle-chip-state",
            className: "me-1.5 inline-block size-3.5 overflow-hidden align-[calc(0.5cap-0.4375rem)]",
            children: /* @__PURE__ */ jsxs29("span", {
              className: "grid size-full place-items-center",
              children: [
                pressed === true && /* @__PURE__ */ jsx43(CheckIcon8, {
                  "data-slot": "toolbar-toggle-chip-check",
                  className: "size-3.5"
                }),
                pressed === "mixed" && /* @__PURE__ */ jsx43(MinusIcon, {
                  "data-slot": "toolbar-toggle-chip-mixed",
                  className: "size-3.5"
                }),
                pressed === false && /* @__PURE__ */ jsx43("span", {
                  "data-slot": "toolbar-toggle-chip-indicator",
                  className: "size-2.5 rounded-full border border-current/70"
                })
              ]
            })
          }),
          children
        ]
      }),
      detail !== undefined && /* @__PURE__ */ jsxs29("span", {
        "data-slot": "toolbar-toggle-chip-detail",
        className: "text-xs text-muted-foreground",
        children: [
          " · ",
          detail
        ]
      }),
      shortcut && !hideLabel && /* @__PURE__ */ jsx43(Kbd2, {
        "aria-hidden": "true",
        className: "ms-1",
        children: shortcut.toUpperCase()
      })
    ]
  });
  return /* @__PURE__ */ jsxs29(Fragment11, {
    children: [
      disabledReason && /* @__PURE__ */ jsx43("span", {
        id: reasonId,
        className: "sr-only",
        children: disabledReason
      }),
      /* @__PURE__ */ jsxs29(Tooltip2, {
        disabled: !disabledReason && !hideLabel,
        children: [
          /* @__PURE__ */ jsx43(TooltipTrigger2, {
            render: button,
            closeOnClick: false
          }),
          (disabledReason || hideLabel) && /* @__PURE__ */ jsxs29(TooltipContent2, {
            children: [
              hideLabel ? children : null,
              hideLabel && shortcut ? ` · ${shortcut.toUpperCase()}` : null,
              hideLabel && disabledReason ? " · " : null,
              disabledReason
            ]
          })
        ]
      })
    ]
  });
}
// src/components/Stepper.tsx
import { Tabs as TabsPrimitive } from "@base-ui/react/tabs";
import { CheckIcon as CheckIcon9 } from "lucide-react";
import { jsx as jsx44 } from "react/jsx-runtime";
function Stepper2({ density, className, ...props }) {
  return /* @__PURE__ */ jsx44(TabsPrimitive.Root, {
    "data-density": density,
    "data-slot": "stepper",
    className: (state) => cn2("group/stepper flex min-w-0 flex-col gap-panel data-[orientation=vertical]:flex-row", typeof className === "function" ? className(state) : className),
    ...props
  });
}
function StepperList2({
  density,
  className,
  activateOnFocus = false,
  ...props
}) {
  return /* @__PURE__ */ jsx44(TabsPrimitive.List, {
    "data-density": density,
    "data-slot": "stepper-list",
    activateOnFocus,
    className: (state) => cn2("flex min-w-0 flex-wrap gap-panel group-data-[orientation=vertical]/stepper:flex-col", typeof className === "function" ? className(state) : className),
    ...props
  });
}
function StepperTrigger2({
  density,
  className,
  children,
  ...props
}) {
  return /* @__PURE__ */ jsx44(TabsPrimitive.Tab, {
    "data-density": density,
    "data-slot": "stepper-trigger",
    className: (state) => cn2("group/step relative touch-target flex min-h-control items-center gap-control-gap rounded-sm text-sm text-muted-foreground outline-none focus-visible:ring-1 focus-visible:ring-ring data-active:text-foreground disabled:pointer-events-none disabled:opacity-50 aria-disabled:opacity-50 control-text-trim", typeof className === "function" ? className(state) : className),
    ...props,
    children: wrapControlText(children)
  });
}
function StepperIndicator2({ completed = false, children, className, ...props }) {
  return /* @__PURE__ */ jsx44("span", {
    "aria-hidden": "true",
    "data-slot": "stepper-indicator",
    "data-completed": completed || undefined,
    className: cn2("flex size-control shrink-0 items-center justify-center rounded-sm border border-input bg-secondary text-sm tabular-nums group-data-active/step:border-primary group-data-active/step:bg-primary group-data-active/step:text-primary-foreground data-completed:border-primary data-completed:text-primary group-data-active/step:data-completed:text-primary-foreground [&_svg]:size-3.5", className),
    ...props,
    children: completed ? /* @__PURE__ */ jsx44(CheckIcon9, {}) : children
  });
}
function StepperContent2({ density, className, ...props }) {
  return /* @__PURE__ */ jsx44(TabsPrimitive.Panel, {
    "data-density": density,
    "data-slot": "stepper-content",
    className: (state) => cn2("min-w-0 flex-1 outline-none focus-visible:ring-1 focus-visible:ring-ring", typeof className === "function" ? className(state) : className),
    ...props
  });
}
// src/components/AppShell.tsx
import {
  useEffect as useEffect5,
  useRef as useRef8,
  useState as useState9
} from "react";
import { useMergedRefs } from "@base-ui/utils/useMergedRefs";
import { ChevronRightIcon as ChevronRightIcon5, EllipsisIcon as EllipsisIcon2, XIcon as XIcon5 } from "lucide-react";

// src/hooks/useScrollRestoration.ts
import { useEffect as useEffect4 } from "react";
var MAX_STORED_ENTRIES = 200;
var RESTORE_TIMEOUT_MS = 2000;
var USER_CANCEL_EVENTS = ["wheel", "touchstart", "pointerdown", "keydown"];
var scrollPositions = new Map;
var listeners = new Set;
var originalPushState = null;
var originalReplaceState = null;
function notify(kind) {
  for (const listener of listeners) {
    listener(kind);
  }
}
function handleWindowPopState() {
  notify("pop");
}
function subscribeHistory(listener) {
  if (listeners.size === 0) {
    originalPushState = window.history.pushState;
    originalReplaceState = window.history.replaceState;
    window.history.pushState = function patchedPushState(...args) {
      originalPushState?.apply(this, args);
      notify("push");
    };
    window.history.replaceState = function patchedReplaceState(...args) {
      originalReplaceState?.apply(this, args);
      notify("replace");
    };
    window.addEventListener("popstate", handleWindowPopState);
  }
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) {
      if (originalPushState !== null) {
        window.history.pushState = originalPushState;
        originalPushState = null;
      }
      if (originalReplaceState !== null) {
        window.history.replaceState = originalReplaceState;
        originalReplaceState = null;
      }
      window.removeEventListener("popstate", handleWindowPopState);
    }
  };
}
function locationKey() {
  return `${window.location.pathname}${window.location.search}`;
}
function savePosition(key, scrollTop) {
  scrollPositions.delete(key);
  scrollPositions.set(key, Math.max(0, Math.round(scrollTop)));
  if (scrollPositions.size > MAX_STORED_ENTRIES) {
    const oldest = scrollPositions.keys().next().value;
    if (oldest !== undefined) {
      scrollPositions.delete(oldest);
    }
  }
}
function resolveViewport(root) {
  if (root === null) {
    return null;
  }
  return root.querySelector('[data-slot="scroll-area-viewport"]') ?? root;
}
function useScrollRestoration2(containerRef, enabled = true) {
  useEffect4(() => {
    if (!enabled) {
      return;
    }
    const viewport = resolveViewport(containerRef.current);
    if (viewport === null) {
      return;
    }
    let activeKey = locationKey();
    let isRestoring = false;
    let rafId = null;
    let timerId = null;
    let observer = null;
    const cleanupRestore = () => {
      isRestoring = false;
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      if (timerId !== null) {
        clearTimeout(timerId);
        timerId = null;
      }
      if (observer !== null) {
        observer.disconnect();
        observer = null;
      }
      for (const eventName of USER_CANCEL_EVENTS) {
        viewport.removeEventListener(eventName, cleanupRestore);
      }
    };
    const handleScroll = () => {
      if (!isRestoring) {
        savePosition(activeKey, viewport.scrollTop);
      }
    };
    const startRestore = (target) => {
      cleanupRestore();
      isRestoring = true;
      for (const eventName of USER_CANCEL_EVENTS) {
        viewport.addEventListener(eventName, cleanupRestore, { passive: true, once: true });
      }
      const applyTarget = () => {
        viewport.scrollTop = target;
        const reached = Math.abs(viewport.scrollTop - target) <= 2;
        if (reached) {
          cleanupRestore();
        }
        return reached;
      };
      rafId = window.requestAnimationFrame(() => {
        rafId = null;
        if (applyTarget()) {
          return;
        }
        observer = new ResizeObserver(() => {
          applyTarget();
        });
        if (viewport.firstElementChild !== null) {
          observer.observe(viewport.firstElementChild);
        }
        observer.observe(viewport);
        timerId = setTimeout(cleanupRestore, RESTORE_TIMEOUT_MS);
      });
    };
    const handleNavigation = (kind) => {
      const nextKey = locationKey();
      if (nextKey === activeKey) {
        return;
      }
      if (kind === "push") {
        if (!isRestoring) {
          savePosition(activeKey, viewport.scrollTop);
        }
        cleanupRestore();
        activeKey = nextKey;
        if (window.location.hash === "") {
          viewport.scrollTop = 0;
        }
        return;
      }
      if (kind === "replace") {
        cleanupRestore();
        activeKey = nextKey;
        return;
      }
      activeKey = nextKey;
      const target = scrollPositions.get(nextKey) ?? 0;
      startRestore(target);
    };
    viewport.addEventListener("scroll", handleScroll, { passive: true });
    const unsubscribe = subscribeHistory(handleNavigation);
    return () => {
      cleanupRestore();
      unsubscribe();
      viewport.removeEventListener("scroll", handleScroll);
    };
  }, [containerRef, enabled]);
}

// src/hooks/useScrollViewport.ts
import { useContext as useContext3 } from "react";
function useScrollViewport2() {
  return useContext3(ScrollViewportContext);
}

// src/components/AppShell.tsx
import { jsx as jsx45, jsxs as jsxs30 } from "react/jsx-runtime";
function isGroup(entry) {
  return "items" in entry;
}
function groupsOf(navigation) {
  const groups = [];
  const loose = [];
  for (const entry of navigation) {
    if (isGroup(entry))
      groups.push(entry);
    else
      loose.push(entry);
  }
  return loose.length > 0 ? [{ id: "", label: "", items: loose }, ...groups] : groups;
}
function linkPropsOf(item) {
  return {
    render: item.render,
    ...item.href === undefined ? {} : { href: item.href },
    ...item.active ? { "aria-current": "page" } : {}
  };
}
function hasBadge(count) {
  return count !== undefined && count > 0;
}
function isPlainClick(event) {
  return !event.altKey && !event.ctrlKey && !event.metaKey && !event.shiftKey;
}
var TAB_CLASS_NAME = "relative flex min-h-14 min-w-0 flex-col items-center justify-center gap-1 px-0.5 py-1.5 text-xs text-muted-foreground outline-hidden transition-colors ring-inset ring-ring hover:text-foreground focus-visible:ring-1 data-active:font-medium data-active:text-primary [&_svg]:size-5 [&_svg]:shrink-0";
function TabBadge({ count }) {
  return /* @__PURE__ */ jsx45(Badge2, {
    "data-slot": "app-shell-tab-badge",
    className: "absolute top-1 start-[calc(50%+0.5rem)] min-w-5 px-1",
    children: count
  });
}
function PhoneTabs({ items, tabs, moreLabel, moreContent }) {
  const [isMoreOpen, setMoreOpen] = useState9(false);
  const { isMobile } = useSidebar2();
  if (isMoreOpen && !isMobile) {
    setMoreOpen(false);
  }
  const tabItems = tabs.flatMap((id) => items.filter((item) => item.id === id));
  const moreItems = items.filter((item) => !tabs.includes(item.id));
  const moreBadge = moreItems.reduce((sum, item) => sum + (hasBadge(item.badge) ? item.badge : 0), 0);
  const isMoreActive = isMoreOpen || moreItems.some((item) => item.active);
  return /* @__PURE__ */ jsxs30("nav", {
    "aria-label": "Primary navigation",
    "data-slot": "app-shell-tabs",
    "data-scroll": "none",
    className: "grid shrink-0 auto-cols-[minmax(0,1fr)] grid-flow-col border-t border-border bg-background pb-[env(safe-area-inset-bottom)] md:hidden",
    children: [
      tabItems.map((item) => /* @__PURE__ */ jsxs30(AnalyticsLink, {
        component: "AppShell",
        ...linkPropsOf(item),
        "data-active": item.active ? "" : undefined,
        className: TAB_CLASS_NAME,
        children: [
          item.icon,
          /* @__PURE__ */ jsx45("span", {
            className: "max-w-full truncate",
            children: item.label
          }),
          hasBadge(item.badge) && /* @__PURE__ */ jsx45(TabBadge, {
            count: item.badge
          })
        ]
      }, item.id)),
      /* @__PURE__ */ jsxs30(Sheet2, {
        open: isMoreOpen,
        onOpenChange: setMoreOpen,
        children: [
          /* @__PURE__ */ jsxs30(SheetTrigger2, {
            render: /* @__PURE__ */ jsx45("button", {
              type: "button"
            }),
            "data-active": isMoreActive ? "" : undefined,
            className: TAB_CLASS_NAME,
            children: [
              /* @__PURE__ */ jsx45(EllipsisIcon2, {
                "aria-hidden": "true"
              }),
              /* @__PURE__ */ jsx45("span", {
                className: "max-w-full truncate",
                children: moreLabel
              }),
              moreBadge > 0 && /* @__PURE__ */ jsx45(TabBadge, {
                count: moreBadge
              })
            ]
          }),
          /* @__PURE__ */ jsxs30(SheetContent2, {
            side: "bottom",
            density: "touch",
            showCloseButton: false,
            className: "max-h-[85dvh] gap-0",
            children: [
              /* @__PURE__ */ jsxs30(SheetHeader2, {
                className: "flex-row items-center justify-between gap-control-gap py-panel-sm",
                children: [
                  /* @__PURE__ */ jsx45(SheetTitle2, {
                    children: moreLabel
                  }),
                  /* @__PURE__ */ jsxs30(SheetClose2, {
                    render: /* @__PURE__ */ jsx45(Button2, {
                      variant: "outline",
                      size: "icon",
                      hitArea: "large"
                    }),
                    children: [
                      /* @__PURE__ */ jsx45(XIcon5, {}),
                      /* @__PURE__ */ jsx45("span", {
                        className: "sr-only",
                        children: "Close"
                      })
                    ]
                  })
                ]
              }),
              /* @__PURE__ */ jsx45(ScrollArea2, {
                className: "min-h-0 flex-1",
                children: /* @__PURE__ */ jsxs30("div", {
                  className: "flex flex-col gap-panel px-panel pb-[max(var(--ag-panel-padding),env(safe-area-inset-bottom))]",
                  children: [
                    /* @__PURE__ */ jsx45("nav", {
                      "aria-label": moreLabel,
                      children: /* @__PURE__ */ jsx45("ul", {
                        className: "flex flex-col",
                        children: moreItems.map((item) => /* @__PURE__ */ jsx45("li", {
                          children: /* @__PURE__ */ jsxs30(Item2, {
                            size: "xs",
                            className: "min-h-12",
                            render: /* @__PURE__ */ jsx45(AnalyticsLink, {
                              component: "AppShell",
                              ...linkPropsOf(item),
                              onClick: (event) => {
                                if (isPlainClick(event))
                                  setMoreOpen(false);
                              }
                            }),
                            children: [
                              item.icon !== undefined && /* @__PURE__ */ jsx45(ItemMedia2, {
                                variant: "icon",
                                children: item.icon
                              }),
                              /* @__PURE__ */ jsxs30(ItemContent2, {
                                children: [
                                  /* @__PURE__ */ jsx45(ItemTitle2, {
                                    children: item.label
                                  }),
                                  item.description !== undefined && /* @__PURE__ */ jsx45(ItemDescription2, {
                                    children: item.description
                                  })
                                ]
                              }),
                              /* @__PURE__ */ jsxs30(ItemActions2, {
                                children: [
                                  hasBadge(item.badge) && /* @__PURE__ */ jsx45(Badge2, {
                                    children: item.badge
                                  }),
                                  /* @__PURE__ */ jsx45(ChevronRightIcon5, {
                                    "aria-hidden": "true",
                                    className: "size-4 text-muted-foreground"
                                  })
                                ]
                              })
                            ]
                          })
                        }, item.id))
                      })
                    }),
                    moreContent
                  ]
                })
              })
            ]
          })
        ]
      })
    ]
  });
}
function SidebarNavigation({ groups }) {
  const { setOpenMobile } = useSidebar2();
  return /* @__PURE__ */ jsx45("nav", {
    "aria-label": "Primary navigation",
    children: groups.map((group) => /* @__PURE__ */ jsxs30(SidebarGroup2, {
      children: [
        group.label !== "" && /* @__PURE__ */ jsx45(SidebarGroupLabel2, {
          children: group.label
        }),
        /* @__PURE__ */ jsx45(SidebarMenu2, {
          children: group.items.map((item) => /* @__PURE__ */ jsxs30(SidebarMenuItem2, {
            children: [
              /* @__PURE__ */ jsxs30(SidebarMenuButton2, {
                render: /* @__PURE__ */ jsx45(AnalyticsLink, {
                  component: "AppShell",
                  ...linkPropsOf(item),
                  onClick: (event) => {
                    if (isPlainClick(event))
                      setOpenMobile(false);
                  }
                }),
                isActive: item.active,
                tooltip: item.label,
                children: [
                  item.icon,
                  /* @__PURE__ */ jsx45("span", {
                    children: item.label
                  })
                ]
              }),
              hasBadge(item.badge) && /* @__PURE__ */ jsx45(SidebarMenuBadge2, {
                children: /* @__PURE__ */ jsx45(Badge2, {
                  children: item.badge
                })
              })
            ]
          }, item.id))
        })
      ]
    }, group.id))
  });
}
var DOCK_HEIGHT = "--app-shell-dock-height";
function AppShellDock2({ children, ref, ...props }) {
  const viewport = useScrollViewport2();
  const dockRef = useRef8(null);
  const mergedRef = useMergedRefs(ref, dockRef);
  useEffect5(() => {
    const dock = dockRef.current;
    if (dock === null || viewport === null)
      return;
    const reserve = () => {
      const height = `${dock.offsetHeight}px`;
      viewport.style.scrollPaddingBottom = height;
      viewport.style.setProperty(DOCK_HEIGHT, height);
    };
    const resize = new ResizeObserver(reserve);
    resize.observe(dock);
    reserve();
    return () => {
      resize.disconnect();
      viewport.style.removeProperty("scroll-padding-bottom");
      viewport.style.removeProperty(DOCK_HEIGHT);
    };
  }, [viewport]);
  return /* @__PURE__ */ jsx45("section", {
    ref: mergedRef,
    "data-slot": "app-shell-dock",
    "data-scroll": "none",
    className: "sticky bottom-0 z-20 mt-auto shrink-0 border-t border-border bg-background py-2",
    ...props,
    children
  });
}
function AppShellStickyColumn2({ children, ref, ...props }) {
  const viewport = useScrollViewport2();
  const [column, setColumn] = useState9(null);
  const mergedRef = useMergedRefs(ref, setColumn);
  useEffect5(() => {
    if (column === null || viewport === null)
      return;
    const fit = () => {
      column.style.maxHeight = `calc(${viewport.clientHeight}px - var(${DOCK_HEIGHT}, 0px))`;
    };
    const resize = new ResizeObserver(fit);
    resize.observe(viewport);
    fit();
    return () => resize.disconnect();
  }, [column, viewport]);
  return /* @__PURE__ */ jsx45("div", {
    ref: mergedRef,
    "data-slot": "app-shell-sticky-column",
    className: "sticky top-0 min-w-0 overflow-y-auto overscroll-contain",
    ...props,
    children: /* @__PURE__ */ jsx45(ScrollViewportContext, {
      value: column,
      children
    })
  });
}
function AppShell2({
  navigation,
  brand,
  children,
  header,
  sidebarFooter,
  footer,
  height = "100dvh",
  defaultSidebarOpen = true,
  label = "Application",
  content = "scroll",
  topBar = true,
  tabs,
  moreLabel = "More",
  moreContent,
  restoreScroll = true,
  density
}) {
  const groups = groupsOf(navigation);
  const hasTabs = tabs !== undefined;
  const scrollAreaRef = useRef8(null);
  useScrollRestoration2(scrollAreaRef, content === "scroll" && restoreScroll);
  return /* @__PURE__ */ jsxs30(SidebarProvider2, {
    density,
    defaultOpen: defaultSidebarOpen,
    className: "relative min-h-0",
    style: { height },
    "data-scroll": "none",
    children: [
      /* @__PURE__ */ jsxs30(Sidebar2, {
        collapsible: "icon",
        position: "container",
        children: [
          /* @__PURE__ */ jsx45(SidebarHeader2, {
            children: brand
          }),
          /* @__PURE__ */ jsx45(SidebarContent2, {
            children: /* @__PURE__ */ jsx45(SidebarNavigation, {
              groups
            })
          }),
          topBar ? sidebarFooter && /* @__PURE__ */ jsx45(SidebarFooter2, {
            children: sidebarFooter
          }) : /* @__PURE__ */ jsx45(SidebarFooter2, {
            children: /* @__PURE__ */ jsxs30("div", {
              "data-slot": "app-shell-sidebar-footer",
              className: "flex min-w-0 items-center gap-control-gap group-data-[collapsible=icon]:flex-col group-data-[collapsible=icon]:items-stretch",
              children: [
                sidebarFooter && /* @__PURE__ */ jsx45("div", {
                  className: "flex min-w-0 items-center",
                  children: sidebarFooter
                }),
                /* @__PURE__ */ jsx45(SidebarTrigger2, {
                  className: "ms-auto group-data-[collapsible=icon]:ms-0 max-md:hidden"
                })
              ]
            })
          })
        ]
      }),
      /* @__PURE__ */ jsxs30(SidebarInset2, {
        "aria-label": label,
        className: "min-h-0 min-w-0",
        "data-scroll": "none",
        children: [
          /* @__PURE__ */ jsxs30("header", {
            "data-scroll": "none",
            className: cn2("flex shrink-0 items-center gap-control-gap border-b border-border p-panel", !topBar && "md:hidden", hasTabs && header === undefined && "max-md:hidden"),
            children: [
              /* @__PURE__ */ jsx45(SidebarTrigger2, {
                size: "icon",
                className: cn2(hasTabs && "max-md:hidden")
              }),
              header
            ]
          }),
          content === "fill" ? /* @__PURE__ */ jsx45("div", {
            "data-slot": "app-shell-content",
            "data-scroll": "none",
            className: "flex min-h-0 min-w-0 flex-1 flex-col",
            children
          }) : /* @__PURE__ */ jsx45(ScrollArea2, {
            ref: scrollAreaRef,
            className: "min-h-0 flex-1",
            children: /* @__PURE__ */ jsx45("div", {
              className: "flex min-h-full min-w-0 flex-col gap-panel p-panel has-[[data-slot=app-shell-dock]]:pb-0",
              children
            })
          }),
          footer && /* @__PURE__ */ jsx45("footer", {
            className: "shrink-0 border-t border-border p-panel",
            "data-scroll": "none",
            children: footer
          }),
          hasTabs && /* @__PURE__ */ jsx45(PhoneTabs, {
            items: groups.flatMap((group) => group.items),
            tabs,
            moreLabel,
            moreContent
          })
        ]
      })
    ]
  });
}
// src/components/Stack.tsx
import { mergeProps as mergeProps9 } from "@base-ui/react/merge-props";
import { useRender as useRender10 } from "@base-ui/react/use-render";

// src/layout/constants.ts
var GAP_CLASSES = {
  none: "gap-0",
  control: "gap-control-gap",
  "panel-sm": "gap-panel-sm",
  panel: "gap-panel",
  field: "gap-field-gap",
  section: "gap-section"
};
var PADDING_CLASSES = {
  none: "p-0",
  control: "p-control-gap",
  "panel-sm": "p-panel-sm",
  panel: "p-panel",
  field: "p-field-gap",
  section: "p-section"
};
var HEIGHT_CLASSES = {
  auto: "",
  full: "h-full min-h-0",
  viewport: "h-dvh min-h-0",
  "min-viewport": "min-h-dvh"
};
var GROW_CLASSES = "min-h-0 min-w-0 flex-1";
var STACK_DIRECTION_CLASSES = {
  base: { vertical: "flex-col", horizontal: "flex-row" },
  sm: { vertical: "sm:flex-col", horizontal: "sm:flex-row" },
  md: { vertical: "md:flex-col", horizontal: "md:flex-row" },
  lg: { vertical: "lg:flex-col", horizontal: "lg:flex-row" },
  xl: { vertical: "xl:flex-col", horizontal: "xl:flex-row" }
};
var STACK_ALIGN_CLASSES = {
  start: "items-start",
  center: "items-center",
  end: "items-end",
  stretch: "items-stretch",
  baseline: "items-baseline"
};
var STACK_JUSTIFY_CLASSES = {
  start: "justify-start",
  center: "justify-center",
  end: "justify-end",
  between: "justify-between"
};
var GRID_COLUMN_CLASSES = {
  base: {
    1: "grid-cols-1",
    2: "grid-cols-2",
    3: "grid-cols-3",
    4: "grid-cols-4",
    5: "grid-cols-5",
    6: "grid-cols-6",
    12: "grid-cols-12"
  },
  sm: {
    1: "sm:grid-cols-1",
    2: "sm:grid-cols-2",
    3: "sm:grid-cols-3",
    4: "sm:grid-cols-4",
    5: "sm:grid-cols-5",
    6: "sm:grid-cols-6",
    12: "sm:grid-cols-12"
  },
  md: {
    1: "md:grid-cols-1",
    2: "md:grid-cols-2",
    3: "md:grid-cols-3",
    4: "md:grid-cols-4",
    5: "md:grid-cols-5",
    6: "md:grid-cols-6",
    12: "md:grid-cols-12"
  },
  lg: {
    1: "lg:grid-cols-1",
    2: "lg:grid-cols-2",
    3: "lg:grid-cols-3",
    4: "lg:grid-cols-4",
    5: "lg:grid-cols-5",
    6: "lg:grid-cols-6",
    12: "lg:grid-cols-12"
  },
  xl: {
    1: "xl:grid-cols-1",
    2: "xl:grid-cols-2",
    3: "xl:grid-cols-3",
    4: "xl:grid-cols-4",
    5: "xl:grid-cols-5",
    6: "xl:grid-cols-6",
    12: "xl:grid-cols-12"
  }
};
var GRID_MIN_COLUMN_WIDTH_CLASSES = {
  xs: "grid-cols-[repeat(auto-fill,minmax(min(100%,8rem),1fr))]",
  sm: "grid-cols-[repeat(auto-fill,minmax(min(100%,12rem),1fr))]",
  md: "grid-cols-[repeat(auto-fill,minmax(min(100%,16rem),1fr))]",
  lg: "grid-cols-[repeat(auto-fill,minmax(min(100%,22rem),1fr))]"
};
var GRID_ALIGN_CLASSES = {
  start: "items-start",
  center: "items-center",
  end: "items-end",
  stretch: "items-stretch"
};
var GRID_SPAN_CLASSES = {
  base: {
    1: "col-span-1",
    2: "col-span-2",
    3: "col-span-3",
    4: "col-span-4",
    5: "col-span-5",
    6: "col-span-6",
    full: "col-span-full"
  },
  sm: {
    1: "sm:col-span-1",
    2: "sm:col-span-2",
    3: "sm:col-span-3",
    4: "sm:col-span-4",
    5: "sm:col-span-5",
    6: "sm:col-span-6",
    full: "sm:col-span-full"
  },
  md: {
    1: "md:col-span-1",
    2: "md:col-span-2",
    3: "md:col-span-3",
    4: "md:col-span-4",
    5: "md:col-span-5",
    6: "md:col-span-6",
    full: "md:col-span-full"
  },
  lg: {
    1: "lg:col-span-1",
    2: "lg:col-span-2",
    3: "lg:col-span-3",
    4: "lg:col-span-4",
    5: "lg:col-span-5",
    6: "lg:col-span-6",
    full: "lg:col-span-full"
  },
  xl: {
    1: "xl:col-span-1",
    2: "xl:col-span-2",
    3: "xl:col-span-3",
    4: "xl:col-span-4",
    5: "xl:col-span-5",
    6: "xl:col-span-6",
    full: "xl:col-span-full"
  }
};
var CONTAINER_WIDTH_CLASSES = {
  xs: "max-w-xs",
  sm: "max-w-sm",
  md: "max-w-2xl",
  lg: "max-w-5xl",
  xl: "max-w-7xl",
  full: "max-w-none"
};
var LAYOUT_BREAKPOINTS = ["base", "sm", "md", "lg", "xl"];

// src/layout/responsiveClassNames.ts
function isBreakpointMap(value) {
  return typeof value === "object";
}
function responsiveClassNames(value, classes) {
  if (value === undefined)
    return "";
  if (!isBreakpointMap(value))
    return classes.base[value];
  return LAYOUT_BREAKPOINTS.flatMap((breakpoint) => {
    const breakpointValue = value[breakpoint];
    return breakpointValue === undefined ? [] : [classes[breakpoint][breakpointValue]];
  }).join(" ");
}

// src/components/Stack.tsx
function Stack2({
  direction = "vertical",
  gap = "none",
  padding = "none",
  align,
  justify,
  wrap = false,
  grow = false,
  height = "auto",
  density,
  className,
  render,
  ...props
}) {
  return useRender10({
    defaultTagName: "div",
    props: mergeProps9({
      className: cn2("flex", responsiveClassNames(direction, STACK_DIRECTION_CLASSES), GAP_CLASSES[gap], PADDING_CLASSES[padding], align && STACK_ALIGN_CLASSES[align], justify && STACK_JUSTIFY_CLASSES[justify], wrap && "flex-wrap", grow && GROW_CLASSES, HEIGHT_CLASSES[height], className)
    }, props),
    render,
    state: { slot: "stack", density }
  });
}
// src/components/Grid.tsx
import { mergeProps as mergeProps10 } from "@base-ui/react/merge-props";
import { useRender as useRender11 } from "@base-ui/react/use-render";
function Grid2({
  columns = 1,
  minColumnWidth,
  gap = "panel",
  padding = "none",
  align,
  grow = false,
  height = "auto",
  density,
  className,
  render,
  ...props
}) {
  return useRender11({
    defaultTagName: "div",
    props: mergeProps10({
      className: cn2("grid min-w-0", minColumnWidth === undefined ? responsiveClassNames(columns, GRID_COLUMN_CLASSES) : GRID_MIN_COLUMN_WIDTH_CLASSES[minColumnWidth], GAP_CLASSES[gap], PADDING_CLASSES[padding], align && GRID_ALIGN_CLASSES[align], grow && GROW_CLASSES, HEIGHT_CLASSES[height], className)
    }, props),
    render,
    state: { slot: "grid", density }
  });
}
function GridItem2({ span, density, className, render, ...props }) {
  return useRender11({
    defaultTagName: "div",
    props: mergeProps10({ className: cn2("min-w-0", responsiveClassNames(span, GRID_SPAN_CLASSES), className) }, props),
    render,
    state: { slot: "grid-item", density }
  });
}
// src/components/Container.tsx
import { mergeProps as mergeProps11 } from "@base-ui/react/merge-props";
import { useRender as useRender12 } from "@base-ui/react/use-render";
function Container2({
  width = "lg",
  padding = "none",
  density,
  className,
  render,
  ...props
}) {
  return useRender12({
    defaultTagName: "div",
    props: mergeProps11({
      className: cn2("mx-auto w-full min-w-0", CONTAINER_WIDTH_CLASSES[width], PADDING_CLASSES[padding], className)
    }, props),
    render,
    state: { slot: "container", density }
  });
}
// src/components/Text.tsx
import { mergeProps as mergeProps12 } from "@base-ui/react/merge-props";
import { useRender as useRender13 } from "@base-ui/react/use-render";
import { jsx as jsx46, jsxs as jsxs31, Fragment as Fragment12 } from "react/jsx-runtime";
var SIZE_CLASSES = {
  xs: "text-xs",
  sm: "text-sm",
  base: "text-base",
  lg: "text-lg"
};
var TONE_CLASSES = {
  default: "text-foreground",
  muted: "text-muted-foreground",
  faint: "text-faint-foreground",
  primary: "text-primary",
  success: "text-success",
  warning: "text-warning",
  destructive: "text-destructive"
};
var WEIGHT_CLASSES = {
  normal: "font-normal",
  medium: "font-medium",
  semibold: "font-semibold"
};
var ALIGN_CLASSES = {
  start: "text-start",
  center: "text-center",
  end: "text-end"
};
var LINES_CLASSES = {
  2: "line-clamp-2",
  3: "line-clamp-3",
  4: "line-clamp-4",
  5: "line-clamp-5",
  6: "line-clamp-6"
};
function hasEnhancer(node) {
  return node !== undefined && node !== null && typeof node !== "boolean";
}
function Text2({
  size = "base",
  tone = "default",
  weight = "normal",
  align = "start",
  truncate = false,
  lines,
  tabular = false,
  startEnhancer,
  endEnhancer,
  iconAlign = "first-line",
  density,
  className,
  render,
  children,
  ...props
}) {
  const withEnhancers = hasEnhancer(startEnhancer) || hasEnhancer(endEnhancer);
  const iconClassName = cn2("inline-flex shrink-0 items-center justify-center [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-[1em]", iconAlign === "first-line" && "h-[1cap]");
  return useRender13({
    defaultTagName: "p",
    props: mergeProps12({
      className: cn2("min-w-0", SIZE_CLASSES[size], TONE_CLASSES[tone], WEIGHT_CLASSES[weight], ALIGN_CLASSES[align], tabular && "tabular-nums", withEnhancers ? [
        "flex gap-control-gap",
        iconAlign === "first-line" ? "items-start" : "items-center",
        align === "center" && "justify-center",
        align === "end" && "justify-end"
      ] : [truncate ? "truncate" : "break-words", !truncate && lines !== undefined && LINES_CLASSES[lines]], className),
      children: withEnhancers ? /* @__PURE__ */ jsxs31(Fragment12, {
        children: [
          hasEnhancer(startEnhancer) && /* @__PURE__ */ jsx46("span", {
            "data-slot": "icon-text-icon",
            className: iconClassName,
            children: startEnhancer
          }),
          /* @__PURE__ */ jsx46("span", {
            "data-slot": "icon-text-content",
            className: cn2("min-w-0 flex-1 text-trim-cap", truncate ? "truncate" : "break-words", !truncate && lines !== undefined && LINES_CLASSES[lines]),
            children
          }),
          hasEnhancer(endEnhancer) && /* @__PURE__ */ jsx46("span", {
            "data-slot": "icon-text-icon",
            className: iconClassName,
            children: endEnhancer
          })
        ]
      }) : children
    }, props),
    render,
    state: { slot: "text", density, clamp: truncate || lines !== undefined }
  });
}
// src/components/Heading.tsx
import { mergeProps as mergeProps13 } from "@base-ui/react/merge-props";
import { useRender as useRender14 } from "@base-ui/react/use-render";
var HEADING_TAGS = { 1: "h1", 2: "h2", 3: "h3", 4: "h4", 5: "h5", 6: "h6" };
var DEFAULT_SIZES = { 1: "xl", 2: "lg", 3: "base", 4: "sm", 5: "sm", 6: "sm" };
var SIZE_CLASSES2 = {
  sm: "text-sm",
  base: "text-base",
  lg: "text-lg",
  xl: "text-xl",
  "2xl": "text-2xl tracking-tight",
  "3xl": "text-3xl tracking-tight"
};
var TONE_CLASSES2 = {
  default: "text-foreground",
  destructive: "text-destructive"
};
function Heading2({
  level,
  size,
  tone = "default",
  truncate = false,
  density,
  className,
  render,
  ...props
}) {
  return useRender14({
    defaultTagName: HEADING_TAGS[level],
    props: mergeProps13({
      className: cn2("min-w-0 rounded-sm font-semibold outline-none focus-visible:ring-1 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background", TONE_CLASSES2[tone], SIZE_CLASSES2[size ?? DEFAULT_SIZES[level]], truncate ? "truncate" : "break-words", className)
    }, props),
    render,
    state: { slot: "heading", level, tone, density }
  });
}
// src/components/HighlightedText.tsx
import { jsx as jsx47 } from "react/jsx-runtime";
var WORD_CHARACTER = String.raw`[\p{L}\p{N}\p{M}_]`;
function escapeRegExp(value) {
  return value.replaceAll(/[.*+?^${}()|[\]\\]/g, String.raw`\$&`);
}
function highlightRunsOf(text, terms) {
  const patterns = terms.map((term) => typeof term === "string" ? { text: term.trim(), prefix: false } : { ...term, text: term.text.trim() }).filter((term) => term.text !== "").toSorted((left, right) => right.text.length - left.text.length).map((term) => `${escapeRegExp(term.text)}${term.prefix === true ? `${WORD_CHARACTER}*` : ""}`);
  if (text === "") {
    return [];
  }
  if (patterns.length === 0) {
    return [{ text, start: 0, isMatch: false }];
  }
  const expression = new RegExp(`(?<!${WORD_CHARACTER})(?:${patterns.join("|")})(?!${WORD_CHARACTER})`, "giu");
  const runs = [];
  let last = 0;
  for (const match of text.matchAll(expression)) {
    if (match.index > last) {
      runs.push({ text: text.slice(last, match.index), start: last, isMatch: false });
    }
    runs.push({ text: match[0], start: match.index, isMatch: true });
    last = match.index + match[0].length;
  }
  if (last < text.length) {
    runs.push({ text: text.slice(last), start: last, isMatch: false });
  }
  return runs;
}
function HighlightedText2({ text, terms, className, ...props }) {
  return /* @__PURE__ */ jsx47("span", {
    "data-slot": "highlighted-text",
    className: cn2("break-words", className),
    ...props,
    children: highlightRunsOf(text, terms).map((run) => run.isMatch ? /* @__PURE__ */ jsx47("mark", {
      "data-slot": "highlighted-text-match",
      className: "rounded-sm bg-warning/35 px-0.5 text-foreground",
      children: run.text
    }, run.start) : /* @__PURE__ */ jsx47("span", {
      children: run.text
    }, run.start))
  });
}
// src/components/Quote.tsx
import { cva as cva7 } from "class-variance-authority";
import { jsx as jsx48 } from "react/jsx-runtime";
var quoteVariants2 = cva7("block min-w-0 border-s-2 border-border break-words text-muted-foreground", {
  variants: {
    size: {
      default: "ps-3 text-sm",
      compact: "ps-2 text-xs"
    },
    clamp: {
      true: "line-clamp-2",
      false: ""
    }
  },
  defaultVariants: { size: "default", clamp: false }
});
function Quote2({ size, clamp, density, className, ...props }) {
  return /* @__PURE__ */ jsx48("blockquote", {
    "data-density": density,
    "data-slot": "quote",
    "data-size": size ?? "default",
    className: cn2(quoteVariants2({ size, clamp }), className),
    ...props
  });
}
// src/components/ReadMore.tsx
import { useId as useId10, useLayoutEffect as useLayoutEffect3, useRef as useRef9, useState as useState10 } from "react";
import { ChevronDownIcon as ChevronDownIcon4 } from "lucide-react";
import { jsx as jsx49, jsxs as jsxs32 } from "react/jsx-runtime";
"use client";
function ReadMore2({ maxHeight, density, className, style, children, ...props }) {
  const id = useId10();
  const ref = useRef9(null);
  const [isOverflowing, setIsOverflowing] = useState10(false);
  const [isOpen, setIsOpen] = useState10(false);
  const shouldFocusContent = useRef9(false);
  useLayoutEffect3(() => {
    if (!isOpen || !shouldFocusContent.current)
      return;
    shouldFocusContent.current = false;
    ref.current?.focus();
  }, [isOpen]);
  useLayoutEffect3(() => {
    const element = ref.current;
    if (!element || isOpen)
      return;
    const measure = () => setIsOverflowing(element.scrollHeight > element.clientHeight + 1);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => observer.disconnect();
  }, [isOpen, maxHeight]);
  const isFolded = !isOpen;
  return /* @__PURE__ */ jsxs32("div", {
    "data-density": density,
    "data-slot": "read-more",
    className: "flex min-w-0 flex-col items-start gap-1",
    children: [
      /* @__PURE__ */ jsx49("div", {
        id: `${id}-content`,
        ref,
        "data-slot": "read-more-content",
        "data-folded": isFolded && isOverflowing || undefined,
        tabIndex: isOpen ? -1 : undefined,
        className: cn2("w-full min-w-0 outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring focus-visible:outline-solid data-folded:mask-b-from-[calc(100%-2rem)] data-folded:mask-b-to-100%", isFolded && "overflow-hidden", className),
        style: isFolded ? { ...style, maxHeight } : style,
        ...props,
        children
      }),
      isOverflowing && isFolded && /* @__PURE__ */ jsxs32(Button2, {
        type: "button",
        variant: "outline",
        size: "xs",
        "data-slot": "read-more-toggle",
        "aria-expanded": false,
        "aria-controls": `${id}-content`,
        onClick: () => {
          shouldFocusContent.current = true;
          setIsOpen(true);
        },
        children: [
          /* @__PURE__ */ jsx49(ChevronDownIcon4, {
            "aria-hidden": "true",
            "data-icon": "inline-start"
          }),
          "More"
        ]
      })
    ]
  });
}
// src/components/SkipLink.tsx
import { jsx as jsx50 } from "react/jsx-runtime";
function SkipLink2({ targetId, className, children = "Skip to content", ...props }) {
  return /* @__PURE__ */ jsx50(ButtonLink2, {
    "data-slot": "skip-link",
    variant: "outline",
    size: "sm",
    href: `#${targetId}`,
    className: cn2("fixed start-2 top-2 z-50 not-focus-visible:-translate-y-[calc(100%+1rem)] motion-safe:transition-transform", className),
    ...props,
    children
  });
}
// src/components/ConnectionStatus.tsx
import { RotateCcwIcon as RotateCcwIcon2 } from "lucide-react";
import { jsx as jsx51, jsxs as jsxs33 } from "react/jsx-runtime";
var DEFAULT_LABELS = {
  idle: "Not connected",
  connecting: "Connecting",
  open: "Connected",
  reconnecting: "Reconnecting",
  ended: "Disconnected"
};
var BADGE_VARIANTS = {
  idle: "secondary",
  connecting: "secondary",
  open: "success",
  reconnecting: "warning",
  ended: "secondary"
};
function ConnectionStatus2({ state, labels, onRetry, density, ...props }) {
  const isDown = state === "reconnecting" || state === "ended";
  return /* @__PURE__ */ jsxs33("span", {
    ...props,
    "data-slot": "connection-status",
    "data-state": state,
    "data-density": density,
    className: "inline-flex items-center gap-2",
    children: [
      /* @__PURE__ */ jsx51("span", {
        role: "status",
        children: /* @__PURE__ */ jsx51(Badge2, {
          variant: BADGE_VARIANTS[state],
          density,
          children: labels?.[state] ?? DEFAULT_LABELS[state]
        })
      }),
      onRetry && isDown ? /* @__PURE__ */ jsxs33(Button2, {
        type: "button",
        variant: "ghost",
        size: "sm",
        density,
        onClick: onRetry,
        children: [
          /* @__PURE__ */ jsx51(RotateCcwIcon2, {
            "aria-hidden": "true",
            "data-icon": "inline-start"
          }),
          "Retry now"
        ]
      }) : null
    ]
  });
}
// src/components/AudioClipButton.tsx
import { useEffectEvent, useLayoutEffect as useLayoutEffect4, useRef as useRef10, useState as useState11 } from "react";
import { PlayIcon, SquareIcon } from "lucide-react";
import { jsx as jsx52, jsxs as jsxs34 } from "react/jsx-runtime";
var BLOCKED_MESSAGE = "The browser blocked playback. Press play again.";
var DEFAULT_ERROR_MESSAGE = "Couldn't load the audio. Press play to try again.";
function AudioClipButton2({
  src,
  label,
  text,
  startMs,
  durationMs,
  showDuration = false,
  captions,
  errorMessage = DEFAULT_ERROR_MESSAGE,
  variant = "outline",
  size,
  ...props
}) {
  const ownUrl = typeof src === "string" ? src : null;
  const [status, setStatus] = useState11({ url: ownUrl, phase: "idle" });
  const [loaded, setLoaded] = useState11(null);
  const loadedUrl = useObjectURL(loaded instanceof Blob ? loaded : null);
  const pressCountRef = useRef10(0);
  const { phase, error } = status.url === ownUrl ? status : { phase: "idle", error: undefined };
  const isActive = phase === "loading" || phase === "playing";
  const url = ownUrl ?? (typeof loaded === "string" ? loaded : loadedUrl);
  const enter = (next, cause) => setStatus({ url: ownUrl, phase: next, error: cause });
  const load = async (getClip) => {
    const press = pressCountRef.current;
    try {
      setLoaded(await getClip());
    } catch (cause) {
      if (press === pressCountRef.current)
        enter("failed", cause);
    }
  };
  const press = () => {
    pressCountRef.current += 1;
    if (isActive) {
      enter("idle");
      return;
    }
    enter("loading");
    if (typeof src === "function" && loaded === null)
      load(src);
  };
  const action = isActive ? "Stop" : "Play";
  const iconPosition = text === undefined ? undefined : "inline-start";
  return /* @__PURE__ */ jsxs34("span", {
    "data-slot": "audio-clip-button",
    "data-testid": "AudioClipButton",
    className: "inline-flex max-w-full flex-wrap items-center gap-2",
    children: [
      /* @__PURE__ */ jsxs34(Button2, {
        type: "button",
        variant,
        size: size ?? (text === undefined ? "icon" : "default"),
        "aria-label": `${action} ${label}`,
        "aria-busy": phase === "loading" || undefined,
        onClick: press,
        ...props,
        children: [
          phase === "loading" ? /* @__PURE__ */ jsx52(Spinner2, {
            "aria-hidden": "true",
            "data-icon": iconPosition
          }) : null,
          phase === "playing" ? /* @__PURE__ */ jsx52(SquareIcon, {
            "aria-hidden": "true",
            "data-icon": iconPosition
          }) : null,
          isActive ? null : /* @__PURE__ */ jsx52(PlayIcon, {
            "aria-hidden": "true",
            "data-icon": iconPosition
          }),
          text === undefined ? null : `${action} ${text}`
        ]
      }),
      showDuration && durationMs !== undefined ? /* @__PURE__ */ jsx52(Text2, {
        size: "sm",
        tone: "muted",
        tabular: true,
        render: /* @__PURE__ */ jsx52("span", {}),
        children: formatMediaDuration(durationMs / 1000)
      }) : null,
      phase === "blocked" ? /* @__PURE__ */ jsx52(Text2, {
        size: "sm",
        tone: "muted",
        render: /* @__PURE__ */ jsx52("span", {
          role: "alert"
        }),
        children: BLOCKED_MESSAGE
      }) : null,
      phase === "failed" ? /* @__PURE__ */ jsx52(Text2, {
        size: "sm",
        tone: "destructive",
        render: /* @__PURE__ */ jsx52("span", {
          role: "alert"
        }),
        children: typeof errorMessage === "function" ? errorMessage(error) : errorMessage
      }) : null,
      isActive && url !== undefined ? /* @__PURE__ */ jsx52(AudioClip, {
        url,
        startMs,
        durationMs,
        captions,
        onPlaying: () => enter("playing"),
        onStop: () => enter("idle"),
        onBlocked: () => enter("blocked"),
        onFail: (cause) => enter("failed", cause)
      }, url) : null
    ]
  });
}
function AudioClip({
  url,
  startMs,
  durationMs,
  captions,
  onPlaying,
  onStop,
  onBlocked,
  onFail
}) {
  const audioRef = useRef10(null);
  const start = useEffectEvent((audio) => {
    if (startMs !== undefined)
      audio.currentTime = startMs / 1000;
    return audio.play();
  });
  const refuse = useEffectEvent((error) => {
    if (isPlaybackBlocked(error))
      onBlocked();
    else if (!(error instanceof DOMException && error.name === "AbortError"))
      onFail(error);
  });
  useLayoutEffect4(() => {
    const audio = audioRef.current;
    if (audio === null)
      return;
    let isUnmounted = false;
    start(audio).catch((error) => {
      if (!isUnmounted)
        refuse(error);
    });
    return () => {
      isUnmounted = true;
      audio.pause();
    };
  }, []);
  const endMs = startMs === undefined || durationMs === undefined ? undefined : startMs + durationMs;
  return /* @__PURE__ */ jsx52("audio", {
    ref: audioRef,
    src: url,
    hidden: true,
    "data-testid": "AudioClip",
    onPlay: (event) => claimAudioPlayback2(event.currentTarget),
    onPlaying,
    onTimeUpdate: (event) => {
      if (endMs !== undefined && event.currentTarget.currentTime * 1000 >= endMs)
        event.currentTarget.pause();
    },
    onPause: (event) => {
      if (event.currentTarget.paused)
        onStop();
    },
    onError: (event) => onFail(event.currentTarget.error),
    children: captions === undefined ? null : /* @__PURE__ */ jsx52("track", {
      kind: "captions",
      default: true,
      src: captions
    })
  });
}
// src/components/WeatherSummary.tsx
import { mergeProps as mergeProps14 } from "@base-ui/react/merge-props";
import { useRender as useRender15 } from "@base-ui/react/use-render";
import {
  CloudDrizzleIcon,
  CloudFogIcon,
  CloudIcon,
  CloudLightningIcon,
  CloudRainIcon,
  CloudSnowIcon,
  CloudSunIcon,
  DropletIcon,
  SunIcon as SunIcon2
} from "lucide-react";
import { jsx as jsx53, jsxs as jsxs35, Fragment as Fragment13 } from "react/jsx-runtime";
var CONDITION_ICONS = {
  clear: SunIcon2,
  "partly-cloudy": CloudSunIcon,
  cloudy: CloudIcon,
  fog: CloudFogIcon,
  drizzle: CloudDrizzleIcon,
  rain: CloudRainIcon,
  snow: CloudSnowIcon,
  thunderstorm: CloudLightningIcon
};
var CONDITION_LABELS = {
  clear: "Clear",
  "partly-cloudy": "Partly cloudy",
  cloudy: "Cloudy",
  fog: "Fog",
  drizzle: "Drizzle",
  rain: "Rain",
  snow: "Snow",
  thunderstorm: "Thunderstorm"
};
function formatTemperature(value, unit, locale) {
  return new Intl.NumberFormat(locale, { style: "unit", unit, maximumFractionDigits: 0 }).format(value);
}
function formatProbability(value, locale) {
  const share = Math.min(100, Math.max(0, value)) / 100;
  return new Intl.NumberFormat(locale, { style: "percent", maximumFractionDigits: 0 }).format(share);
}
function WeatherSummary2({
  label,
  condition,
  conditionLabel = CONDITION_LABELS[condition],
  high,
  low,
  precipitationProbability,
  unit = "celsius",
  locale,
  variant = "default",
  density,
  className,
  render,
  ...props
}) {
  const ConditionIcon = CONDITION_ICONS[condition];
  const highText = formatTemperature(high, unit, locale);
  const lowText = formatTemperature(low, unit, locale);
  const probabilityText = precipitationProbability === undefined ? undefined : formatProbability(precipitationProbability, locale);
  const isCompact = variant === "compact";
  return useRender15({
    defaultTagName: "div",
    props: mergeProps14({
      className: cn2("flex min-w-0 text-foreground", isCompact ? "flex-col items-center gap-1 text-center" : "items-center gap-panel-sm", className),
      children: /* @__PURE__ */ jsxs35(Fragment13, {
        children: [
          /* @__PURE__ */ jsx53(ConditionIcon, {
            "aria-hidden": "true",
            "data-slot": "weather-summary-icon",
            className: cn2("shrink-0 text-muted-foreground", isCompact ? "size-6" : "size-8")
          }),
          /* @__PURE__ */ jsxs35("div", {
            className: cn2("flex min-w-0 flex-col gap-0.5", isCompact && "items-center"),
            children: [
              /* @__PURE__ */ jsx53("div", {
                className: "text-sm font-medium break-words",
                children: label
              }),
              /* @__PURE__ */ jsx53("div", {
                className: cn2("text-sm text-muted-foreground", isCompact && "sr-only"),
                children: conditionLabel
              }),
              /* @__PURE__ */ jsxs35("div", {
                className: "flex flex-wrap items-baseline gap-x-2 text-sm tabular-nums",
                children: [
                  /* @__PURE__ */ jsxs35("span", {
                    children: [
                      /* @__PURE__ */ jsx53("span", {
                        className: "sr-only",
                        children: "High "
                      }),
                      /* @__PURE__ */ jsx53("span", {
                        className: "font-medium",
                        children: highText
                      })
                    ]
                  }),
                  /* @__PURE__ */ jsxs35("span", {
                    className: "text-muted-foreground",
                    children: [
                      /* @__PURE__ */ jsx53("span", {
                        className: "sr-only",
                        children: "Low "
                      }),
                      lowText
                    ]
                  })
                ]
              }),
              probabilityText !== undefined && /* @__PURE__ */ jsxs35("div", {
                className: "flex items-center gap-1 text-xs text-muted-foreground tabular-nums",
                children: [
                  /* @__PURE__ */ jsx53(DropletIcon, {
                    "aria-hidden": "true",
                    className: "size-3 shrink-0"
                  }),
                  /* @__PURE__ */ jsxs35("span", {
                    children: [
                      probabilityText,
                      /* @__PURE__ */ jsx53("span", {
                        className: "sr-only",
                        children: " chance of precipitation"
                      })
                    ]
                  })
                ]
              })
            ]
          })
        ]
      })
    }, props),
    render,
    state: { slot: "weather-summary", condition, density }
  });
}
// src/components/WeatherForecast.tsx
import { jsx as jsx54 } from "react/jsx-runtime";
function WeatherForecast2({
  days,
  label,
  unit,
  locale,
  variant = "strip",
  density,
  className,
  ...props
}) {
  return /* @__PURE__ */ jsx54("ul", {
    "aria-label": label,
    "data-slot": "weather-forecast",
    "data-density": density,
    className: cn2("grid min-w-0 gap-panel-sm", variant === "strip" && "grid-cols-[repeat(auto-fill,minmax(6rem,1fr))]", className),
    ...props,
    children: days.map(({ id, ...day }) => /* @__PURE__ */ jsx54(WeatherSummary2, {
      ...day,
      unit,
      locale,
      variant: variant === "strip" ? "compact" : "default",
      render: /* @__PURE__ */ jsx54("li", {})
    }, id))
  });
}
// src/components/PageHeader.tsx
import { jsx as jsx55, jsxs as jsxs36 } from "react/jsx-runtime";
function PageHeader2({
  title,
  titleSize = "xl",
  headingProps,
  eyebrow,
  description,
  breadcrumbs,
  actions,
  density
}) {
  const hasSeparateTitle = title !== undefined;
  return /* @__PURE__ */ jsxs36("header", {
    "data-density": density,
    "data-slot": "page-header",
    "data-scroll": "none",
    className: "flex min-w-0 flex-col gap-field-gap",
    children: [
      hasSeparateTitle && breadcrumbs,
      /* @__PURE__ */ jsxs36("div", {
        className: "flex min-w-0 flex-wrap items-start justify-between gap-panel",
        children: [
          /* @__PURE__ */ jsxs36("div", {
            className: "min-w-0",
            children: [
              eyebrow != null && /* @__PURE__ */ jsx55("div", {
                className: "mb-2 text-xs font-medium tracking-widest text-muted-foreground",
                children: eyebrow
              }),
              hasSeparateTitle ? /* @__PURE__ */ jsx55(Heading2, {
                level: 1,
                size: titleSize,
                ...headingProps,
                className: cn2("outline-none", headingProps?.className),
                children: title
              }) : breadcrumbs,
              description && /* @__PURE__ */ jsx55("div", {
                className: "mt-1 text-sm text-muted-foreground",
                children: description
              })
            ]
          }),
          actions && /* @__PURE__ */ jsx55("div", {
            className: "flex min-w-0 max-w-full flex-wrap items-center gap-control-gap wrap-anywhere",
            children: actions
          })
        ]
      })
    ]
  });
}
// src/components/PanelHeader.tsx
import { jsx as jsx56, jsxs as jsxs37, Fragment as Fragment14 } from "react/jsx-runtime";
function PanelHeader3({
  title,
  count,
  headingLevel = 2,
  headingProps,
  actions,
  toolbar,
  density,
  className,
  ...props
}) {
  const Heading = headingLevel === 2 ? "h2" : "h3";
  return /* @__PURE__ */ jsxs37("header", {
    "data-density": density,
    "data-slot": "panel-header",
    "data-scroll": "none",
    className: cn2("flex min-w-0 flex-col gap-panel-sm", className),
    ...props,
    children: [
      /* @__PURE__ */ jsxs37("div", {
        "data-slot": "panel-header-title-row",
        className: "flex min-h-control min-w-0 items-center justify-between gap-2",
        children: [
          /* @__PURE__ */ jsxs37(Heading, {
            "data-slot": "panel-header-title",
            ...headingProps,
            className: cn2("min-w-0 truncate text-lg font-semibold text-foreground outline-none", headingProps?.className),
            children: [
              title,
              count != null && /* @__PURE__ */ jsxs37(Fragment14, {
                children: [
                  " ",
                  /* @__PURE__ */ jsx56("span", {
                    "data-slot": "panel-header-count",
                    className: "ms-1 font-normal text-muted-foreground tabular-nums",
                    children: count
                  })
                ]
              })
            ]
          }),
          actions != null && /* @__PURE__ */ jsx56("div", {
            "data-slot": "panel-header-actions",
            className: "flex shrink-0 items-center gap-1",
            children: actions
          })
        ]
      }),
      toolbar != null && /* @__PURE__ */ jsx56("div", {
        "data-slot": "panel-header-toolbar",
        className: "flex min-w-0 flex-wrap items-center gap-control-gap",
        children: toolbar
      })
    ]
  });
}
// src/components/PageIntro.tsx
import { jsx as jsx57, jsxs as jsxs38 } from "react/jsx-runtime";
function PageIntro2({
  title,
  titleSize = "2xl",
  headingProps,
  description,
  eyebrow,
  icon,
  actions,
  highlights,
  density
}) {
  return /* @__PURE__ */ jsx57("header", {
    "data-density": density,
    "data-slot": "page-intro",
    "data-scroll": "none",
    className: "@container/page-intro min-w-0",
    children: /* @__PURE__ */ jsxs38(Card2, {
      variant: "hero",
      className: "gap-0 py-0",
      children: [
        /* @__PURE__ */ jsx57("div", {
          "aria-hidden": "true",
          "data-slot": "page-intro-wash",
          className: "pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_90%_140%_at_100%_0%,color-mix(in_oklab,var(--primary)_16%,transparent),transparent_65%)]"
        }),
        /* @__PURE__ */ jsxs38("div", {
          className: "flex min-w-0 flex-col gap-panel p-(--card-spacing) @2xl/page-intro:flex-row @2xl/page-intro:items-start @2xl/page-intro:justify-between",
          children: [
            /* @__PURE__ */ jsxs38("div", {
              className: "flex min-w-0 gap-panel",
              children: [
                icon != null && /* @__PURE__ */ jsx57("div", {
                  "aria-hidden": "true",
                  "data-slot": "page-intro-icon",
                  className: "flex size-12 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary [&_svg]:size-6",
                  children: icon
                }),
                /* @__PURE__ */ jsxs38("div", {
                  className: "min-w-0",
                  children: [
                    eyebrow != null && /* @__PURE__ */ jsx57("div", {
                      className: "mb-1 text-xs font-medium tracking-widest text-muted-foreground",
                      children: eyebrow
                    }),
                    /* @__PURE__ */ jsx57(Heading2, {
                      level: 1,
                      size: titleSize,
                      ...headingProps,
                      className: cn2("outline-none", headingProps?.className),
                      children: title
                    }),
                    /* @__PURE__ */ jsx57("div", {
                      className: "mt-2 max-w-prose text-base text-pretty text-muted-foreground",
                      children: description
                    })
                  ]
                })
              ]
            }),
            actions != null && /* @__PURE__ */ jsx57("div", {
              className: "flex min-w-0 max-w-full shrink-0 flex-wrap items-center gap-control-gap wrap-anywhere",
              children: actions
            })
          ]
        }),
        highlights != null && highlights.length > 0 && /* @__PURE__ */ jsx57("ul", {
          "aria-label": `What you can do in ${title}`,
          "data-slot": "page-intro-highlights",
          className: "grid grid-cols-[repeat(auto-fit,minmax(min(100%,13rem),1fr))] gap-panel border-t border-border p-(--card-spacing)",
          children: highlights.map((highlight) => /* @__PURE__ */ jsxs38("li", {
            "data-slot": "page-intro-highlight",
            className: "flex min-w-0 gap-2",
            children: [
              highlight.icon != null && /* @__PURE__ */ jsx57("span", {
                "aria-hidden": "true",
                className: "mt-0.5 shrink-0 text-primary [&_svg]:size-4",
                children: highlight.icon
              }),
              /* @__PURE__ */ jsxs38("div", {
                className: "min-w-0",
                children: [
                  /* @__PURE__ */ jsx57("div", {
                    className: "text-sm font-medium text-foreground",
                    children: highlight.title
                  }),
                  /* @__PURE__ */ jsx57("div", {
                    className: "mt-0.5 text-sm text-muted-foreground",
                    children: highlight.description
                  })
                ]
              })
            ]
          }, highlight.title))
        })
      ]
    })
  });
}
// src/components/WorkspaceSwitcher.tsx
import { jsx as jsx58, jsxs as jsxs39 } from "react/jsx-runtime";
function WorkspaceSwitcher2({
  workspaces,
  value,
  defaultValue,
  onValueChange,
  disabled,
  label = "Workspace",
  density
}) {
  return /* @__PURE__ */ jsxs39(Select2, {
    items: workspaces,
    value,
    defaultValue: defaultValue ?? workspaces[0]?.value,
    onValueChange: (next) => {
      if (next !== null)
        onValueChange?.(next);
    },
    disabled,
    children: [
      /* @__PURE__ */ jsx58(SelectTrigger2, {
        "aria-label": label,
        density,
        children: /* @__PURE__ */ jsx58(SelectValue2, {})
      }),
      /* @__PURE__ */ jsx58(SelectContent2, {
        density,
        children: /* @__PURE__ */ jsx58(SelectGroup2, {
          children: workspaces.map((workspace) => /* @__PURE__ */ jsx58(SelectItem2, {
            value: workspace.value,
            children: workspace.label
          }, workspace.value))
        })
      })
    ]
  });
}
// src/components/AccountMenu.tsx
import { jsx as jsx59, jsxs as jsxs40 } from "react/jsx-runtime";
function AccountMenu2({ name, email, image, onAction, density }) {
  return /* @__PURE__ */ jsxs40(DropdownMenu2, {
    children: [
      /* @__PURE__ */ jsxs40(DropdownMenuTrigger2, {
        render: /* @__PURE__ */ jsx59(Button2, {
          variant: "ghost",
          density
        }),
        "aria-label": `Account menu for ${name}`,
        children: [
          /* @__PURE__ */ jsxs40(Avatar2, {
            className: "size-control",
            children: [
              /* @__PURE__ */ jsx59(AvatarImage2, {
                src: image,
                alt: ""
              }),
              /* @__PURE__ */ jsx59(AvatarFallback2, {
                children: name.slice(0, 2).toUpperCase()
              })
            ]
          }),
          /* @__PURE__ */ jsx59("span", {
            children: name
          })
        ]
      }),
      /* @__PURE__ */ jsx59(MenuPopup, {
        density,
        align: "end",
        children: /* @__PURE__ */ jsxs40(MenuGroup2, {
          children: [
            /* @__PURE__ */ jsx59(MenuLabel2, {
              children: email ?? name
            }),
            /* @__PURE__ */ jsx59(MenuItem2, {
              onClick: () => onAction("profile"),
              children: "Profile"
            }),
            /* @__PURE__ */ jsx59(MenuItem2, {
              onClick: () => onAction("settings"),
              children: "Settings"
            }),
            /* @__PURE__ */ jsx59(MenuSeparator2, {}),
            /* @__PURE__ */ jsx59(MenuItem2, {
              onClick: () => onAction("sign-out"),
              children: "Sign out"
            })
          ]
        })
      })
    ]
  });
}
// src/components/StatCard.tsx
import { jsx as jsx60, jsxs as jsxs41 } from "react/jsx-runtime";
function StatCard2({
  label,
  value,
  change,
  changeIntent = "neutral",
  description,
  children,
  loading = false,
  density
}) {
  return /* @__PURE__ */ jsxs41(Card2, {
    density,
    "aria-label": label,
    "aria-busy": loading,
    children: [
      /* @__PURE__ */ jsxs41(CardHeader2, {
        children: [
          /* @__PURE__ */ jsx60(CardTitle2, {
            children: label
          }),
          description && /* @__PURE__ */ jsx60(CardDescription2, {
            children: description
          })
        ]
      }),
      /* @__PURE__ */ jsx60(CardContent2, {
        children: /* @__PURE__ */ jsxs41("div", {
          className: "flex flex-wrap items-center justify-between gap-control-gap",
          children: [
            loading ? /* @__PURE__ */ jsx60(Skeleton2, {
              className: "h-8 w-24",
              "aria-label": `Loading ${label}`
            }) : /* @__PURE__ */ jsx60("div", {
              className: "min-w-0 text-2xl font-semibold wrap-break-word tabular-nums",
              children: value
            }),
            change && /* @__PURE__ */ jsx60(Badge2, {
              variant: changeIntent === "positive" ? "success" : changeIntent === "negative" ? "destructive" : "secondary",
              children: change
            })
          ]
        })
      }),
      children && /* @__PURE__ */ jsx60(CardFooter2, {
        children
      })
    ]
  });
}
// src/components/AuthForm.tsx
import { useState as useState12 } from "react";
import { LogInIcon, MailIcon, UserPlusIcon } from "lucide-react";

// src/utils/passwordRules.ts
function passwordRules(minLength, maxLength) {
  const rules = [`minlength: ${minLength};`];
  if (maxLength !== undefined)
    rules.push(`maxlength: ${maxLength};`);
  return { passwordrules: rules.join(" ") };
}

// src/components/AuthForm.tsx
import { jsx as jsx61, jsxs as jsxs42 } from "react/jsx-runtime";
var SUBMIT_ICONS = {
  "sign-in": LogInIcon,
  "sign-up": UserPlusIcon,
  "reset-password": MailIcon
};
function AuthForm2({
  mode = "sign-in",
  onSubmit,
  footer,
  alternativeActions,
  disabled = false,
  passwordMinLength = 8,
  passwordMaxLength,
  idPrefix = "auth-form",
  density
}) {
  const id = `${idPrefix}-${mode}`;
  const names = { name: `${id}-name`, email: `${id}-email`, password: `${id}-password` };
  const isSignUp = mode === "sign-up";
  const [pending, setPending] = useState12(false);
  const [error, setError] = useState12("");
  const SubmitIcon = SUBMIT_ICONS[mode];
  const title = mode === "sign-up" ? "Create an account" : mode === "reset-password" ? "Reset your password" : "Sign in";
  async function submit(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setError("");
    setPending(true);
    try {
      await onSubmit({
        email: String(data.get(names.email) ?? ""),
        password: String(data.get(names.password) ?? ""),
        name: String(data.get(names.name) ?? "")
      });
    } catch (error) {
      setError(error instanceof Error ? error.message : "Unable to submit. Please try again.");
    } finally {
      setPending(false);
    }
  }
  return /* @__PURE__ */ jsxs42(Card2, {
    density,
    children: [
      /* @__PURE__ */ jsxs42(CardHeader2, {
        children: [
          /* @__PURE__ */ jsx61(CardTitle2, {
            children: title
          }),
          /* @__PURE__ */ jsx61(CardDescription2, {
            children: mode === "reset-password" ? "Enter your email to request a password reset." : "Enter your details to continue."
          })
        ]
      }),
      /* @__PURE__ */ jsx61(CardContent2, {
        children: /* @__PURE__ */ jsx61("form", {
          id,
          name: id,
          method: "post",
          onSubmit: submit,
          "aria-label": title,
          "aria-busy": pending,
          children: /* @__PURE__ */ jsxs42(FieldGroup2, {
            children: [
              isSignUp && /* @__PURE__ */ jsxs42(Field2, {
                children: [
                  /* @__PURE__ */ jsx61(FieldLabel2, {
                    htmlFor: names.name,
                    children: "Name"
                  }),
                  /* @__PURE__ */ jsx61(Input2, {
                    id: names.name,
                    name: names.name,
                    autoComplete: "name",
                    required: true,
                    disabled: disabled || pending
                  })
                ]
              }),
              /* @__PURE__ */ jsxs42(Field2, {
                children: [
                  /* @__PURE__ */ jsx61(FieldLabel2, {
                    htmlFor: names.email,
                    children: "Email"
                  }),
                  /* @__PURE__ */ jsx61(Input2, {
                    id: names.email,
                    name: names.email,
                    type: "email",
                    autoComplete: "username",
                    required: true,
                    disabled: disabled || pending
                  })
                ]
              }),
              mode !== "reset-password" && /* @__PURE__ */ jsxs42(Field2, {
                children: [
                  /* @__PURE__ */ jsx61(FieldLabel2, {
                    htmlFor: names.password,
                    children: "Password"
                  }),
                  /* @__PURE__ */ jsx61(Input2, {
                    id: names.password,
                    name: names.password,
                    type: "password",
                    autoComplete: isSignUp ? "new-password" : "current-password",
                    minLength: isSignUp ? passwordMinLength : undefined,
                    maxLength: isSignUp ? passwordMaxLength : undefined,
                    required: true,
                    disabled: disabled || pending,
                    ...isSignUp ? passwordRules(passwordMinLength, passwordMaxLength) : {}
                  }),
                  isSignUp && /* @__PURE__ */ jsxs42(FieldDescription2, {
                    children: [
                      "Use at least ",
                      passwordMinLength,
                      " characters."
                    ]
                  })
                ]
              }),
              error && /* @__PURE__ */ jsxs42(Alert2, {
                variant: "destructive",
                children: [
                  /* @__PURE__ */ jsx61(AlertTitle2, {
                    children: "Request failed"
                  }),
                  /* @__PURE__ */ jsx61(AlertDescription2, {
                    children: error
                  })
                ]
              }),
              /* @__PURE__ */ jsxs42(Button2, {
                type: "submit",
                disabled,
                loading: pending,
                children: [
                  /* @__PURE__ */ jsx61(SubmitIcon, {
                    "aria-hidden": "true",
                    "data-icon": "inline-start"
                  }),
                  mode === "reset-password" ? "Send reset link" : title
                ]
              }),
              alternativeActions
            ]
          })
        })
      }),
      footer && /* @__PURE__ */ jsx61(CardFooter2, {
        children: footer
      })
    ]
  });
}
// src/components/NewPasswordForm.tsx
import { useState as useState13 } from "react";
import { CheckIcon as CheckIcon10 } from "lucide-react";
import { jsx as jsx62, jsxs as jsxs43 } from "react/jsx-runtime";
function NewPasswordForm2({
  username,
  requireCurrentPassword = false,
  minLength = 8,
  maxLength,
  label,
  submitLabel,
  onSubmit,
  idPrefix = "new-password-form",
  disabled = false,
  density
}) {
  const [pending, setPending] = useState13(false);
  const [error, setError] = useState13("");
  const [isMismatched, setIsMismatched] = useState13(false);
  const formLabel = label ?? (requireCurrentPassword ? "Change password" : "Set password");
  const isBusy = disabled || pending;
  const ids = {
    username: `${idPrefix}-username`,
    currentPassword: `${idPrefix}-current-password`,
    password: `${idPrefix}-new-password`,
    confirmation: `${idPrefix}-confirm-password`,
    hint: `${idPrefix}-new-password-hint`,
    mismatch: `${idPrefix}-confirm-password-error`
  };
  async function submit(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const password = String(data.get(ids.password) ?? "");
    setError("");
    if (password !== String(data.get(ids.confirmation) ?? "")) {
      setIsMismatched(true);
      return;
    }
    setIsMismatched(false);
    setPending(true);
    try {
      await onSubmit({ currentPassword: String(data.get(ids.currentPassword) ?? ""), password });
    } catch (error) {
      setError(error instanceof Error ? error.message : "Unable to submit. Please try again.");
    } finally {
      setPending(false);
    }
  }
  const newPasswordProps = {
    type: "password",
    autoComplete: "new-password",
    minLength,
    maxLength,
    required: true,
    disabled: isBusy,
    onChange: () => setIsMismatched(false),
    ...passwordRules(minLength, maxLength)
  };
  return /* @__PURE__ */ jsx62("form", {
    id: idPrefix,
    name: idPrefix,
    method: "post",
    onSubmit: submit,
    "aria-label": formLabel,
    "aria-busy": pending,
    children: /* @__PURE__ */ jsxs43(FieldGroup2, {
      density,
      children: [
        /* @__PURE__ */ jsxs43(Field2, {
          children: [
            /* @__PURE__ */ jsx62(FieldLabel2, {
              htmlFor: ids.username,
              children: "Email"
            }),
            /* @__PURE__ */ jsx62(Input2, {
              id: ids.username,
              name: "username",
              type: "email",
              autoComplete: "username",
              value: username,
              readOnly: true,
              disabled: isBusy
            })
          ]
        }),
        requireCurrentPassword && /* @__PURE__ */ jsxs43(Field2, {
          children: [
            /* @__PURE__ */ jsx62(FieldLabel2, {
              htmlFor: ids.currentPassword,
              children: "Current password"
            }),
            /* @__PURE__ */ jsx62(Input2, {
              id: ids.currentPassword,
              name: ids.currentPassword,
              type: "password",
              autoComplete: "current-password",
              required: true,
              disabled: isBusy
            })
          ]
        }),
        /* @__PURE__ */ jsxs43(Field2, {
          children: [
            /* @__PURE__ */ jsx62(FieldLabel2, {
              htmlFor: ids.password,
              children: "New password"
            }),
            /* @__PURE__ */ jsx62(Input2, {
              id: ids.password,
              name: ids.password,
              "aria-describedby": ids.hint,
              ...newPasswordProps
            }),
            /* @__PURE__ */ jsxs43(FieldDescription2, {
              id: ids.hint,
              children: [
                "Use at least ",
                minLength,
                " characters."
              ]
            })
          ]
        }),
        /* @__PURE__ */ jsxs43(Field2, {
          "data-invalid": isMismatched || undefined,
          children: [
            /* @__PURE__ */ jsx62(FieldLabel2, {
              htmlFor: ids.confirmation,
              children: "Repeat the password"
            }),
            /* @__PURE__ */ jsx62(Input2, {
              id: ids.confirmation,
              name: ids.confirmation,
              "aria-invalid": isMismatched || undefined,
              "aria-describedby": isMismatched ? ids.mismatch : undefined,
              ...newPasswordProps
            }),
            isMismatched && /* @__PURE__ */ jsx62(FieldError2, {
              id: ids.mismatch,
              children: "The passwords do not match"
            })
          ]
        }),
        error && /* @__PURE__ */ jsxs43(Alert2, {
          variant: "destructive",
          children: [
            /* @__PURE__ */ jsx62(AlertTitle2, {
              children: "Request failed"
            }),
            /* @__PURE__ */ jsx62(AlertDescription2, {
              children: error
            })
          ]
        }),
        /* @__PURE__ */ jsxs43(Button2, {
          type: "submit",
          disabled,
          loading: pending,
          children: [
            /* @__PURE__ */ jsx62(CheckIcon10, {
              "aria-hidden": "true",
              "data-icon": "inline-start"
            }),
            submitLabel ?? formLabel
          ]
        })
      ]
    })
  });
}
// src/components/SettingsSection.tsx
import { CheckIcon as CheckIcon11, Trash2Icon } from "lucide-react";
import { jsx as jsx63, jsxs as jsxs44 } from "react/jsx-runtime";
function SettingsSection2({
  title,
  description,
  children,
  onSubmit,
  saveLabel = "Save changes",
  pending = false,
  disabled = false,
  footer,
  destructive = false,
  density
}) {
  return /* @__PURE__ */ jsx63("form", {
    "aria-label": title,
    onSubmit,
    "aria-busy": pending,
    children: /* @__PURE__ */ jsxs44(Card2, {
      density,
      children: [
        /* @__PURE__ */ jsxs44(CardHeader2, {
          children: [
            /* @__PURE__ */ jsx63(CardTitle2, {
              children: title
            }),
            description && /* @__PURE__ */ jsx63(CardDescription2, {
              children: description
            })
          ]
        }),
        /* @__PURE__ */ jsx63(CardContent2, {
          children: /* @__PURE__ */ jsxs44("fieldset", {
            disabled: disabled || pending,
            className: "min-w-0 border-0 p-0",
            children: [
              /* @__PURE__ */ jsx63("legend", {
                className: "sr-only",
                children: title
              }),
              /* @__PURE__ */ jsx63(FieldGroup2, {
                children
              })
            ]
          })
        }),
        /* @__PURE__ */ jsxs44(CardFooter2, {
          className: "flex flex-wrap items-center justify-between gap-control-gap",
          children: [
            footer,
            /* @__PURE__ */ jsxs44(Button2, {
              type: "submit",
              variant: destructive ? "destructive" : "default",
              disabled,
              loading: pending,
              children: [
                destructive ? /* @__PURE__ */ jsx63(Trash2Icon, {
                  "aria-hidden": "true",
                  "data-icon": "inline-start"
                }) : /* @__PURE__ */ jsx63(CheckIcon11, {
                  "aria-hidden": "true",
                  "data-icon": "inline-start"
                }),
                saveLabel
              ]
            })
          ]
        })
      ]
    })
  });
}
// src/components/TagInput.tsx
import { jsx as jsx64, jsxs as jsxs45 } from "react/jsx-runtime";
function TagInput2({
  label,
  options,
  value,
  defaultValue,
  onValueChange,
  disabled,
  name,
  placeholder = "Add tags",
  density
}) {
  const anchor = useComboboxAnchor2();
  return /* @__PURE__ */ jsxs45(Combobox2, {
    items: options,
    multiple: true,
    value,
    defaultValue,
    onValueChange,
    disabled,
    name,
    children: [
      /* @__PURE__ */ jsxs45(ComboboxChips2, {
        ref: anchor,
        density,
        children: [
          /* @__PURE__ */ jsx64(ComboboxValue2, {
            children: (values) => values.map((item) => /* @__PURE__ */ jsx64(ComboboxChip2, {
              removeLabel: `Remove ${item}`,
              children: item
            }, item))
          }),
          /* @__PURE__ */ jsx64(ComboboxChipsInput2, {
            "aria-label": label,
            placeholder
          })
        ]
      }),
      /* @__PURE__ */ jsxs45(ComboboxContent2, {
        anchor,
        density,
        children: [
          /* @__PURE__ */ jsx64(ComboboxEmpty2, {
            children: "No matching tags."
          }),
          /* @__PURE__ */ jsx64(ComboboxList2, {
            children: /* @__PURE__ */ jsx64(ComboboxGroup2, {
              children: /* @__PURE__ */ jsx64(ComboboxCollection2, {
                children: (item) => /* @__PURE__ */ jsx64(ComboboxItem2, {
                  value: item,
                  children: item
                }, item)
              })
            })
          })
        ]
      })
    ]
  });
}
// src/components/FilterChip.tsx
import { useId as useId11 } from "react";
import { XIcon as XIcon6 } from "lucide-react";
import { jsx as jsx65, jsxs as jsxs46 } from "react/jsx-runtime";
function FilterChip2({
  density,
  className,
  children,
  clearLabel = "Show all",
  onClear,
  onKeyDown,
  ...props
}) {
  const labelId = useId11();
  return /* @__PURE__ */ jsxs46("div", {
    role: "group",
    "aria-labelledby": labelId,
    "data-density": density,
    "data-slot": "filter-chip",
    className: cn2("inline-flex max-w-full min-w-0 items-center gap-2 rounded-sm border border-border bg-muted py-0.5 ps-2.5 pe-1 text-xs text-foreground", className),
    onKeyDown: (event) => {
      onKeyDown?.(event);
      if (event.defaultPrevented || event.key !== "Escape")
        return;
      event.preventDefault();
      event.stopPropagation();
      onClear();
    },
    ...props,
    children: [
      /* @__PURE__ */ jsx65("span", {
        id: labelId,
        "data-slot": "filter-chip-label",
        className: "min-w-0 py-1 break-words",
        children
      }),
      /* @__PURE__ */ jsxs46(Button2, {
        type: "button",
        variant: "ghost",
        size: "xs",
        "aria-keyshortcuts": "Escape",
        onClick: onClear,
        children: [
          /* @__PURE__ */ jsx65(XIcon6, {
            "aria-hidden": "true",
            "data-icon": "inline-start"
          }),
          clearLabel
        ]
      })
    ]
  });
}
// src/components/FilterBar.tsx
import { XIcon as XIcon7 } from "lucide-react";
import { jsx as jsx66, jsxs as jsxs47 } from "react/jsx-runtime";
function FilterBar2({
  label,
  search,
  onSearchChange,
  filters,
  value,
  onValueChange,
  disabled,
  density
}) {
  return /* @__PURE__ */ jsxs47("fieldset", {
    "aria-label": label,
    disabled,
    "data-density": density,
    className: "flex min-w-0 flex-wrap items-center gap-2",
    children: [
      /* @__PURE__ */ jsx66(Input2, {
        "aria-label": `Search ${label}`,
        type: "search",
        value: search,
        onChange: (event) => onSearchChange(event.target.value),
        className: "min-w-40 flex-1"
      }),
      filters.map((filter) => /* @__PURE__ */ jsx66(OptionSelect2, {
        "aria-label": filter.label,
        value: value[filter.id] ?? "",
        onValueChange: (next) => onValueChange({ ...value, [filter.id]: next }),
        options: [{ value: "", label: filter.allLabel ?? `All ${filter.label.toLowerCase()}` }, ...filter.options]
      }, filter.id)),
      /* @__PURE__ */ jsxs47(Button2, {
        type: "button",
        variant: "ghost",
        disabled: !search && !Object.values(value).some(Boolean),
        onClick: () => {
          onSearchChange("");
          onValueChange({});
        },
        children: [
          /* @__PURE__ */ jsx66(XIcon7, {
            "aria-hidden": "true",
            "data-icon": "inline-start"
          }),
          "Clear filters"
        ]
      })
    ]
  });
}
// src/components/BarList.tsx
import { jsx as jsx67, jsxs as jsxs48 } from "react/jsx-runtime";
function BarList2({
  label,
  items,
  onItemSelect,
  valueFormatter = (value) => value.toLocaleString(),
  density
}) {
  const max = Math.max(1, ...items.map((item) => item.value));
  return /* @__PURE__ */ jsxs48("section", {
    "aria-label": label,
    "data-density": density,
    children: [
      /* @__PURE__ */ jsx67("ul", {
        className: "grid gap-3",
        children: items.map((item) => /* @__PURE__ */ jsx67("li", {
          children: /* @__PURE__ */ jsxs48(Meter2, {
            min: 0,
            max,
            value: item.value,
            "aria-label": item.label,
            format: { maximumFractionDigits: 2 },
            className: "gap-y-1",
            children: [
              /* @__PURE__ */ jsxs48("div", {
                className: "flex w-full items-center justify-between gap-3 text-sm",
                children: [
                  /* @__PURE__ */ jsx67(MeterLabel2, {
                    children: onItemSelect ? /* @__PURE__ */ jsx67(Button2, {
                      type: "button",
                      variant: "link",
                      className: "h-auto p-0",
                      onClick: () => onItemSelect(item),
                      children: item.label
                    }) : item.label
                  }),
                  /* @__PURE__ */ jsx67(MeterValue2, {
                    children: () => valueFormatter(item.value)
                  })
                ]
              }),
              /* @__PURE__ */ jsx67(MeterTrack2, {
                children: /* @__PURE__ */ jsx67(MeterIndicator2, {})
              })
            ]
          })
        }, item.id))
      }),
      !items.length && /* @__PURE__ */ jsx67("p", {
        role: "status",
        className: "text-sm text-muted-foreground",
        children: "No data available."
      })
    ]
  });
}
// src/components/StatusTracker.tsx
import { jsx as jsx68, jsxs as jsxs49 } from "react/jsx-runtime";
var statusClasses = {
  success: "bg-success",
  warning: "bg-warning",
  error: "bg-destructive",
  unknown: "border border-input bg-muted"
};
function StatusTracker2({ label, items, onItemSelect, density }) {
  return /* @__PURE__ */ jsx68(TooltipProvider2, {
    children: /* @__PURE__ */ jsx68("div", {
      role: "group",
      "aria-label": label,
      "data-density": density,
      className: "flex min-w-0 gap-1",
      children: items.map((item) => /* @__PURE__ */ jsxs49(Tooltip2, {
        children: [
          /* @__PURE__ */ jsx68(TooltipTrigger2, {
            "aria-label": `${item.label}: ${item.status}`,
            onClick: () => onItemSelect?.(item),
            className: cn2("h-8 min-w-2 flex-1 rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-ring", statusClasses[item.status])
          }),
          /* @__PURE__ */ jsxs49(TooltipContent2, {
            children: [
              item.label,
              ": ",
              item.description ?? item.status
            ]
          })
        ]
      }, item.id))
    })
  });
}
// src/components/DashboardLayout.tsx
import { jsx as jsx69, jsxs as jsxs50 } from "react/jsx-runtime";
function DashboardLayout2({
  title,
  description,
  actions,
  filters,
  stats,
  children,
  footer,
  density
}) {
  return /* @__PURE__ */ jsxs50("div", {
    "data-density": density,
    "data-scroll": "none",
    className: "grid min-w-0 gap-6",
    children: [
      /* @__PURE__ */ jsx69(PageHeader2, {
        title,
        description,
        actions
      }),
      filters,
      stats.length > 0 && /* @__PURE__ */ jsx69("div", {
        className: "@container min-w-0",
        children: /* @__PURE__ */ jsx69("div", {
          className: "grid gap-4 @sm:grid-cols-2 @3xl:grid-cols-4",
          children: stats.map(({ id, ...stat }) => /* @__PURE__ */ jsx69(StatCard2, {
            ...stat
          }, id))
        })
      }),
      /* @__PURE__ */ jsx69("div", {
        className: "grid min-w-0 gap-4",
        children
      }),
      footer
    ]
  });
}
// src/components/BillingUsage.tsx
import { CreditCardIcon } from "lucide-react";
import { jsx as jsx70, jsxs as jsxs51 } from "react/jsx-runtime";
function BillingUsage2({ plan, price, period, metrics, onManage, pending, density }) {
  return /* @__PURE__ */ jsxs51(Card2, {
    density,
    "aria-label": "Billing and usage",
    children: [
      /* @__PURE__ */ jsxs51(CardHeader2, {
        children: [
          /* @__PURE__ */ jsx70(CardTitle2, {
            children: plan
          }),
          /* @__PURE__ */ jsxs51(CardDescription2, {
            children: [
              price,
              " · ",
              period
            ]
          })
        ]
      }),
      /* @__PURE__ */ jsx70(CardContent2, {
        className: "grid gap-4",
        children: metrics.map((metric) => /* @__PURE__ */ jsxs51(Meter2, {
          value: metric.used,
          max: metric.limit,
          "aria-label": metric.label,
          children: [
            /* @__PURE__ */ jsxs51("div", {
              className: "flex w-full items-center justify-between gap-3 text-sm",
              children: [
                /* @__PURE__ */ jsx70(MeterLabel2, {
                  children: metric.label
                }),
                /* @__PURE__ */ jsx70(MeterValue2, {
                  children: () => `${metric.used.toLocaleString()} / ${metric.limit.toLocaleString()}${metric.unit ? ` ${metric.unit}` : ""}`
                })
              ]
            }),
            /* @__PURE__ */ jsx70(MeterTrack2, {
              children: /* @__PURE__ */ jsx70(MeterIndicator2, {})
            })
          ]
        }, metric.id))
      }),
      /* @__PURE__ */ jsx70(CardFooter2, {
        children: /* @__PURE__ */ jsxs51(Button2, {
          type: "button",
          variant: "outline",
          onClick: onManage,
          disabled: pending,
          children: [
            /* @__PURE__ */ jsx70(CreditCardIcon, {
              "aria-hidden": "true",
              "data-icon": "inline-start"
            }),
            "Manage billing"
          ]
        })
      })
    ]
  });
}
// src/components/RelativeTime.tsx
import { useEffect as useEffect6, useState as useState14 } from "react";

// src/format/describeRelativeTime.ts
var SECOND = 1000;
var MINUTE = 60 * SECOND;
var HOUR = 60 * MINUTE;
var DAY = 24 * HOUR;
var UNITS = [
  { from: 365 * DAY, size: 365 * DAY, one: "yr", many: "yr" },
  { from: 60 * DAY, size: 30 * DAY, one: "mo", many: "mo" },
  { from: 14 * DAY, size: 7 * DAY, one: "wk", many: "wk" },
  { from: DAY, size: DAY, one: "day", many: "days" },
  { from: HOUR, size: HOUR, one: "hr", many: "hr" },
  { from: MINUTE, size: MINUTE, one: "min", many: "min" }
];
function describeRelativeTime(time, now) {
  const elapsed = now - time;
  const distance = Math.abs(elapsed);
  const isPast = elapsed >= 0;
  const unit = UNITS.find((candidate) => distance >= candidate.from);
  if (!unit)
    return { text: "just now", changesIn: isPast ? MINUTE - distance : distance + MINUTE };
  const count = Math.floor(distance / unit.size);
  const label = `${count} ${count === 1 ? unit.one : unit.many}`;
  if (!isPast)
    return { text: `in ${label}`, changesIn: Math.max(1, distance - Math.max(unit.from, count * unit.size) + 1) };
  const larger = UNITS[UNITS.indexOf(unit) - 1];
  const nextCount = (count + 1) * unit.size;
  return { text: `${label} ago`, changesIn: Math.min(nextCount, larger?.from ?? nextCount) - distance };
}

// src/format/parseTime.ts
function parseTime(value) {
  if (value === null || value === undefined)
    return;
  const time = new Date(value).getTime();
  return Number.isNaN(time) ? undefined : time;
}

// src/components/RelativeTime.tsx
import { jsx as jsx71, Fragment as Fragment15 } from "react/jsx-runtime";
var LONGEST_TIMER = 2 ** 31 - 1;
var formatExactTime = (date) => date.toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" });
function useRelativeText({ time, fixedNow }) {
  const [currentTime, setCurrentTime] = useState14(Date.now);
  const { text, changesIn } = describeRelativeTime(time, fixedNow ?? currentTime);
  useEffect6(() => {
    if (fixedNow !== undefined)
      return;
    const delay = currentTime + changesIn - Date.now();
    const timer = setTimeout(() => setCurrentTime(Date.now()), Math.min(delay, LONGEST_TIMER));
    return () => clearTimeout(timer);
  }, [changesIn, currentTime, fixedNow]);
  return text;
}
function RelativeTimeText({ time, fixedNow, ...props }) {
  return /* @__PURE__ */ jsx71("time", {
    "data-slot": "relative-time",
    ...props,
    dateTime: new Date(time).toISOString(),
    children: useRelativeText({ time, fixedNow })
  });
}
function RelativeTime2({
  value,
  fallback = "never",
  now,
  formatTitle = formatExactTime,
  ...props
}) {
  const time = parseTime(value);
  if (time === undefined)
    return /* @__PURE__ */ jsx71(Fragment15, {
      children: fallback
    });
  return /* @__PURE__ */ jsx71(RelativeTimeText, {
    ...props,
    time,
    fixedNow: parseTime(now),
    title: formatTitle(new Date(time))
  }, time);
}
// src/format/formatRelativeTime.ts
function formatRelativeTime2(value, { now = Date.now() } = {}) {
  const time = parseTime(value);
  const reference = parseTime(now);
  return time === undefined || reference === undefined ? "" : describeRelativeTime(time, reference).text;
}
// src/format/formatDuration.ts
var UNIT_LABELS = {
  short: { day: " d", hour: " hr", minute: " min", second: " sec" },
  narrow: { day: "d", hour: "h", minute: "m", second: "s" }
};
function formatClock(totalSeconds) {
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor(totalSeconds % 3600 / 60);
  const seconds = String(totalSeconds % 60).padStart(2, "0");
  return hours > 0 ? `${hours}:${String(minutes).padStart(2, "0")}:${seconds}` : `${minutes}:${seconds}`;
}
function formatDuration2(milliseconds, { style = "short", smallestUnit = "second" } = {}) {
  if (!Number.isFinite(milliseconds))
    return "";
  const totalSeconds = Math.floor(Math.max(0, milliseconds) / 1000);
  if (style === "clock")
    return formatClock(totalSeconds);
  const labels = UNIT_LABELS[style];
  const units = [
    ["day", Math.floor(totalSeconds / 86400)],
    ["hour", Math.floor(totalSeconds % 86400 / 3600)],
    ["minute", Math.floor(totalSeconds % 3600 / 60)]
  ];
  if (smallestUnit === "second")
    units.push(["second", totalSeconds % 60]);
  const first = units.findIndex(([, count]) => count > 0);
  if (first === -1)
    return milliseconds > 0 ? `< 1${labels[smallestUnit]}` : `0${labels[smallestUnit]}`;
  return units.slice(first, first + 2).filter(([, count]) => count > 0).map(([unit, count]) => `${count}${labels[unit]}`).join(" ");
}
// src/format/formatBytes.ts
var BYTE_SYSTEMS = {
  decimal: { base: 1000, units: ["B", "kB", "MB", "GB", "TB", "PB"] },
  binary: { base: 1024, units: ["B", "KiB", "MiB", "GiB", "TiB", "PiB"] }
};
var wholeNumber = new Intl.NumberFormat("en", { maximumFractionDigits: 0 });
var oneDecimal = new Intl.NumberFormat("en", { maximumFractionDigits: 1 });
function formatBytes2(bytes, { system = "decimal" } = {}) {
  if (!Number.isFinite(bytes))
    return "";
  const { base, units } = BYTE_SYSTEMS[system];
  let value = Math.max(0, bytes);
  let unit = 0;
  while (unit < units.length - 1 && Math.round(value * 10) / 10 >= base) {
    value /= base;
    unit += 1;
  }
  return `${(unit === 0 ? wholeNumber : oneDecimal).format(value)} ${units[unit]}`;
}
// src/components/SelectionAction.tsx
import { useLayoutEffect as useLayoutEffect5, useState as useState15 } from "react";
import { createPortal } from "react-dom";
var GAP = 6;
var MARGIN = 8;
function clamp(value, low, high) {
  return Math.max(low, Math.min(value, high));
}
function SelectionAction2({
  anchor,
  isInsideAnchor,
  attributes,
  children
}) {
  const [host, setHost] = useState15();
  useLayoutEffect5(() => {
    const element = anchor.ownerDocument.createElement("div");
    element.dataset.slot = "selection-action";
    element.dataset.scroll = "none";
    element.className = "fixed z-50 flex max-w-[calc(100vw-1rem)] flex-wrap items-center gap-2";
    element.style.inset = "0 auto auto 0";
    element.style.visibility = "hidden";
    for (const [name, value] of Object.entries(attributes ?? {}))
      element.setAttribute(name, value);
    if (isInsideAnchor)
      anchor.append(element);
    else
      anchor.after(element);
    setHost(element);
    return () => element.remove();
  }, [anchor, isInsideAnchor, attributes]);
  useLayoutEffect5(() => {
    const doc = anchor.ownerDocument;
    const view = doc.defaultView;
    if (!host || !view)
      return;
    let frame = 0;
    let left = 0;
    let top = 0;
    const place = () => {
      frame = view.requestAnimationFrame(place);
      const selection = doc.getSelection();
      const range = selection?.rangeCount === 1 && !selection.isCollapsed ? selection.getRangeAt(0) : undefined;
      const viewport = view.visualViewport;
      const minX = (viewport?.offsetLeft ?? 0) + MARGIN;
      const minY = (viewport?.offsetTop ?? 0) + MARGIN;
      const maxX = minX + (viewport?.width ?? view.innerWidth) - 2 * MARGIN;
      const maxY = minY + (viewport?.height ?? view.innerHeight) - 2 * MARGIN;
      const lines = Array.from(range?.getClientRects() ?? []).filter((rect) => rect.width > 0 && rect.height > 0 && rect.bottom > minY && rect.top < maxY);
      const first = lines[0];
      const last = lines.at(-1);
      if (!first || !last || !range || !anchor.contains(range.endContainer)) {
        host.style.visibility = "hidden";
        return;
      }
      const block = anchor.getBoundingClientRect();
      const box = host.getBoundingClientRect();
      const { width, height } = box;
      const belowBlock = block.bottom + GAP;
      const aboveBlock = block.top - GAP - height;
      const besideBlock = block.right + GAP;
      const sideGap = besideBlock - last.right;
      const nearAbove = first.top - GAP - height;
      const nearBelow = last.bottom + GAP;
      let x = last.left;
      let y = nearBelow;
      if (belowBlock >= nearBelow && belowBlock <= nearBelow + height && belowBlock + height <= maxY) {
        y = belowBlock;
      } else if (block.width > 0 && sideGap >= GAP && sideGap <= height && besideBlock + width <= maxX) {
        x = besideBlock;
        y = last.top + (last.height - height) / 2;
      } else if (aboveBlock >= minY && aboveBlock <= nearAbove && aboveBlock >= nearAbove - height) {
        x = first.left;
        y = aboveBlock;
      } else if (nearBelow + height > maxY && nearAbove >= minY) {
        x = first.left;
        y = nearAbove;
      }
      const nextLeft = left + clamp(x, minX, maxX - width) - box.left;
      const nextTop = top + clamp(y, minY, maxY - height) - box.top;
      if (Math.abs(nextLeft - left) >= 0.5) {
        left = nextLeft;
        host.style.left = `${left}px`;
      }
      if (Math.abs(nextTop - top) >= 0.5) {
        top = nextTop;
        host.style.top = `${top}px`;
      }
      host.style.visibility = "";
    };
    place();
    return () => view.cancelAnimationFrame(frame);
  }, [anchor, host]);
  return host ? createPortal(children, host) : null;
}
export { ButtonLink2, CopyButton2, ContextMenu2, ContextMenuPortal2, ContextMenuTrigger2, ContextMenuContent2, ActionsMenu2, ActionsMenuTrigger2, ActionsMenuContextTarget2, ActionsMenuContextContent2, FormDialog2, LinkDialog2, Accordion2, AccordionItem2, AccordionTrigger2, AccordionContent2, OptionCardGroup2, OptionCheckboxGroup2, OptionCard2, OptionCheckboxCard2, EmptyState3, PageMessage2, ActionBar2, ActionBarRow2, ErrorSummary2, ErrorSummaryItem2, Outline2, OutlineSection2, OutlineItem2, TreeDiagram2, formatDataLabel2, DataViewer2, JsonViewer2, AlertDialog2, AlertDialogTrigger2, AlertDialogPortal2, AlertDialogOverlay2, AlertDialogContent2, AlertDialogHeader2, AlertDialogFooter2, AlertDialogMedia2, AlertDialogTitle2, AlertDialogDescription2, AlertDialogAction2, AlertDialogCancel2, DensityProvider2, collectLayoutViolations2, LayoutGuard2, ScrollGuard2, ThemeProvider2, useReducedMotion2, ThemeToggle2, AspectRatio2, ErrorAlert2, Spinner2, LoadState2, Breadcrumb2, BreadcrumbList2, BreadcrumbItem2, BreadcrumbLink2, BreadcrumbPage2, BreadcrumbSeparator2, BreadcrumbEllipsis2, buttonGroupVariants2, ButtonGroup2, ButtonGroupText2, ButtonGroupSeparator2, DescriptionList2, DescriptionListItem2, DescriptionTerm2, DescriptionDetails2, ItemGroup2, ItemSeparator2, Item2, ItemMedia2, ItemContent2, ItemTitle2, ItemDescription2, ItemActions2, ItemLink2, ItemHeader2, ItemFooter2, Pagination2, PaginationContent2, PaginationItem2, PaginationLink2, PaginationPrevious2, PaginationNext2, PaginationEllipsis2, Menubar2, MenubarMenu2, MenubarGroup2, MenubarPortal2, MenubarTrigger2, MenubarContent2, MenubarItem2, MenubarCheckboxItem2, MenubarRadioGroup2, MenubarRadioItem2, MenubarLabel2, MenubarSeparator2, MenubarShortcut2, MenubarSub2, MenubarSubTrigger2, MenubarSubContent2, NavigationMenu2, NavigationMenuList2, NavigationMenuItem2, navigationMenuTriggerStyle2, NavigationMenuTrigger2, NavigationMenuContent2, NavigationMenuPositioner2, NavigationMenuLink2, NavigationMenuIndicator2, ToastProvider2, ToastPortal2, ToastViewport2, Toast2, ToastContent2, ToastTitle2, ToastDescription2, ToastAction2, ToastClose2, ToastToaster2, createToastManager2, useToastManager2, markerVariants2, Marker2, MarkerIcon2, MarkerContent2, BubbleGroup2, Bubble2, BubbleContent2, BubbleReactions2, MessageGroup2, Message2, MessageAvatar2, MessageContent2, MessageHeader2, MessageFooter2, MessageThread2, MessageThreadSummary2, MessageThreadReplies2, Attachment2, AttachmentMedia2, AttachmentContent2, AttachmentTitle2, AttachmentDescription2, AttachmentActions2, AttachmentAction2, AttachmentTrigger2, AttachmentGroup2, InlineEdit2, StarRating2, ReviewList2, ChoiceTable2, ConfirmationDialog2, ImagePicker2, Meter2, MeterLabel2, MeterValue2, MeterTrack2, MeterIndicator2, ToolbarToggleChip2, Stepper2, StepperList2, StepperTrigger2, StepperIndicator2, StepperContent2, useScrollRestoration2, useScrollViewport2, AppShellDock2, AppShellStickyColumn2, AppShell2, Stack2, Grid2, GridItem2, Container2, Text2, Heading2, HighlightedText2, quoteVariants2, Quote2, ReadMore2, SkipLink2, ConnectionStatus2, AudioClipButton2, WeatherSummary2, WeatherForecast2, PageHeader2, PanelHeader3, PageIntro2, WorkspaceSwitcher2, AccountMenu2, StatCard2, AuthForm2, NewPasswordForm2, SettingsSection2, TagInput2, FilterChip2, FilterBar2, BarList2, StatusTracker2, DashboardLayout2, BillingUsage2, RelativeTime2, formatRelativeTime2, formatDuration2, formatBytes2, SelectionAction2 };
