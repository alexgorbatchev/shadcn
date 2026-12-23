import {
  useDensity
} from "./chunk-e6hk39ev.js";
import {
  usePortalContainer2,
  usePortalNode,
  PortalProvider2
} from "./chunk-y27kesza.js";
import {
  cn2
} from "./chunk-hfz4zr92.js";
import {
  Button2
} from "./chunk-j96rq7kq.js";
import {
  Alert2,
  AlertDescription2
} from "./chunk-r98z3ds3.js";
import {
  ScrollArea2
} from "./chunk-dgy2ejg8.js";
import {
  useAnalyticsCallback
} from "./chunk-7rgee5rs.js";

// src/components/AlertDialog.tsx
import { XIcon } from "lucide-react";
import { AlertDialog as AlertDialogPrimitive } from "@base-ui/react/alert-dialog";
import { useDirection } from "@base-ui/react/direction-provider";
import { jsx, jsxs } from "react/jsx-runtime";
"use client";
function AlertDialog2({
  analytics,
  ...props
}) {
  const trackedOnOpenChange = useAnalyticsCallback("AlertDialog", analytics, (open, _details) => ({ name: "ui.open-request", open }), props.onOpenChange);
  return /* @__PURE__ */ jsx(AlertDialogPrimitive.Root, {
    "data-slot": "alert-dialog",
    ...props,
    onOpenChange: trackedOnOpenChange
  });
}
function AlertDialogTrigger2({ ...props }) {
  return /* @__PURE__ */ jsx(AlertDialogPrimitive.Trigger, {
    "data-slot": "alert-dialog-trigger",
    ...props
  });
}
function AlertDialogPortal2({ container, ref, children, ...props }) {
  const resolvedContainer = usePortalContainer2(container);
  const portal = usePortalNode(ref);
  return /* @__PURE__ */ jsx(AlertDialogPrimitive.Portal, {
    "data-slot": "alert-dialog-portal",
    container: resolvedContainer,
    ref: portal.ref,
    ...props,
    children: /* @__PURE__ */ jsx(PortalProvider2, {
      container: portal.node,
      children
    })
  });
}
function AlertDialogOverlay2({ density, className, ...props }) {
  const resolvedDensity = useDensity(density);
  return /* @__PURE__ */ jsx(AlertDialogPrimitive.Backdrop, {
    "data-density": resolvedDensity,
    "data-slot": "alert-dialog-overlay",
    className: (state) => cn2("fixed inset-0 isolate bg-backdrop duration-120 data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0 motion-reduce:data-open:animate-none motion-reduce:data-closed:animate-none", typeof className === "function" ? className(state) : className),
    ...props
  });
}
function AlertDialogContent2({ density, className, size = "default", ...props }) {
  const resolvedDensity = useDensity(density);
  const direction = useDirection();
  return /* @__PURE__ */ jsxs(AlertDialogPortal2, {
    children: [
      /* @__PURE__ */ jsx(AlertDialogOverlay2, {}),
      /* @__PURE__ */ jsx(AlertDialogPrimitive.Popup, {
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
  return /* @__PURE__ */ jsx("div", {
    "data-density": density,
    "data-slot": "alert-dialog-header",
    className: cn2("grid shrink-0 grid-rows-[auto_1fr] place-items-center gap-control-gap text-center has-data-[slot=alert-dialog-media]:grid-rows-[auto_auto_1fr] has-data-[slot=alert-dialog-media]:gap-x-4 sm:group-data-[size=default]/alert-dialog-content:place-items-start sm:group-data-[size=default]/alert-dialog-content:text-start sm:group-data-[size=default]/alert-dialog-content:has-data-[slot=alert-dialog-media]:grid-rows-[auto_1fr]", className),
    ...props
  });
}
function AlertDialogFooter2({ density, className, ...props }) {
  return /* @__PURE__ */ jsx("div", {
    "data-density": density,
    "data-slot": "alert-dialog-footer",
    className: cn2("-mx-panel -mb-panel flex shrink-0 flex-col-reverse gap-2 rounded-b-md border-t bg-muted/50 p-panel group-data-[size=sm]/alert-dialog-content:grid group-data-[size=sm]/alert-dialog-content:grid-cols-2 sm:flex-row sm:justify-end", className),
    ...props
  });
}
function AlertDialogMedia2({ density, className, ...props }) {
  return /* @__PURE__ */ jsx("div", {
    "data-density": density,
    "data-slot": "alert-dialog-media",
    className: cn2("mb-2 inline-flex size-10 items-center justify-center rounded-md bg-muted sm:group-data-[size=default]/alert-dialog-content:row-span-2 *:[svg:not([class*='size-'])]:size-control-xs", className),
    ...props
  });
}
function AlertDialogTitle2({ density, className, ...props }) {
  return /* @__PURE__ */ jsx(AlertDialogPrimitive.Title, {
    "data-density": density,
    "data-slot": "alert-dialog-title",
    className: (state) => cn2("text-base font-medium sm:group-data-[size=default]/alert-dialog-content:group-has-data-[slot=alert-dialog-media]/alert-dialog-content:col-start-2", typeof className === "function" ? className(state) : className),
    ...props
  });
}
function AlertDialogDescription2({ density, className, ...props }) {
  return /* @__PURE__ */ jsx(AlertDialogPrimitive.Description, {
    "data-density": density,
    "data-slot": "alert-dialog-description",
    className: (state) => cn2("text-sm text-balance text-muted-foreground md:text-pretty *:[a]:underline *:[a]:underline-offset-3 *:[a]:hover:text-foreground", typeof className === "function" ? className(state) : className),
    ...props
  });
}
function AlertDialogAction2({ density, className, ...props }) {
  return /* @__PURE__ */ jsx(Button2, {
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
  return /* @__PURE__ */ jsxs(AlertDialogPrimitive.Close, {
    "data-density": density,
    "data-slot": "alert-dialog-cancel",
    className,
    render: /* @__PURE__ */ jsx(Button2, {
      variant,
      size
    }),
    ...props,
    children: [
      typeof children === "string" && /* @__PURE__ */ jsx(XIcon, {
        "aria-hidden": "true",
        "data-icon": "inline-start"
      }),
      children
    ]
  });
}

// src/components/Spinner.tsx
import { Loader2Icon } from "lucide-react";
import { jsx as jsx2 } from "react/jsx-runtime";
function Spinner2({ density, className, ...props }) {
  return /* @__PURE__ */ jsx2(Loader2Icon, {
    "data-density": density,
    "data-slot": "spinner",
    role: "status",
    "aria-label": "Loading",
    className: cn2("size-4 animate-spin", className),
    ...props
  });
}

// src/components/DescriptionList.tsx
import { createContext, useContext } from "react";
import { jsx as jsx3 } from "react/jsx-runtime";
var DescriptionListOrientationContext = createContext("vertical");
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
  const list = /* @__PURE__ */ jsx3("dl", {
    "data-density": density,
    "data-slot": "description-list",
    "data-orientation": orientation,
    className: cn2("w-full min-w-0 text-sm", LIST_LAYOUTS[orientation], className),
    ...props
  });
  return /* @__PURE__ */ jsx3(DescriptionListOrientationContext.Provider, {
    value: orientation,
    children: orientation === "aligned" ? /* @__PURE__ */ jsx3("div", {
      className: "@container w-full min-w-0",
      children: list
    }) : list
  });
}
function DescriptionListItem2({ density, className, ...props }) {
  const orientation = useContext(DescriptionListOrientationContext);
  return /* @__PURE__ */ jsx3("div", {
    "data-density": density,
    "data-slot": "description-list-item",
    className: cn2("min-w-0", ITEM_LAYOUTS[orientation], className),
    ...props
  });
}
function DescriptionTerm2({ density, tone = "muted", className, ...props }) {
  return /* @__PURE__ */ jsx3("dt", {
    "data-density": density,
    "data-slot": "description-term",
    className: cn2("min-w-0 font-medium break-words", tone === "muted" ? "text-muted-foreground" : "text-foreground", className),
    ...props
  });
}
function DescriptionDetails2({ density, className, ...props }) {
  return /* @__PURE__ */ jsx3("dd", {
    "data-density": density,
    "data-slot": "description-details",
    className: cn2("min-w-0 break-words whitespace-pre-wrap text-foreground", className),
    ...props
  });
}

// src/components/ConfirmationDialog.tsx
import { useState } from "react";
import { CheckIcon, CircleAlertIcon } from "lucide-react";
import { jsx as jsx4, jsxs as jsxs2 } from "react/jsx-runtime";
function ConfirmationDialog2({
  open,
  title,
  description,
  confirmLabel,
  confirmIcon = /* @__PURE__ */ jsx4(CheckIcon, {
    "aria-hidden": "true",
    "data-icon": "inline-start"
  }),
  onOpenChange,
  onConfirm,
  renderError
}) {
  const [isPending, setPending] = useState(false);
  const [error, setError] = useState(null);
  return /* @__PURE__ */ jsx4(AlertDialog2, {
    open,
    onOpenChange: (next, details) => {
      if (isPending)
        details.cancel();
      else {
        setError("");
        onOpenChange(next);
      }
    },
    children: /* @__PURE__ */ jsxs2(AlertDialogContent2, {
      children: [
        /* @__PURE__ */ jsx4(AlertDialogHeader2, {
          children: /* @__PURE__ */ jsx4(AlertDialogTitle2, {
            children: title
          })
        }),
        /* @__PURE__ */ jsxs2(ScrollArea2, {
          children: [
            /* @__PURE__ */ jsx4(AlertDialogDescription2, {
              children: description
            }),
            error && /* @__PURE__ */ jsxs2(Alert2, {
              variant: "destructive",
              className: "mt-panel",
              children: [
                /* @__PURE__ */ jsx4(CircleAlertIcon, {
                  "aria-hidden": "true"
                }),
                /* @__PURE__ */ jsx4(AlertDescription2, {
                  children: error
                })
              ]
            })
          ]
        }),
        /* @__PURE__ */ jsxs2(AlertDialogFooter2, {
          children: [
            /* @__PURE__ */ jsx4(AlertDialogCancel2, {
              disabled: isPending,
              children: "Cancel"
            }),
            /* @__PURE__ */ jsxs2(Button2, {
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
                isPending ? /* @__PURE__ */ jsx4(Spinner2, {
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

export { AlertDialog2, AlertDialogTrigger2, AlertDialogPortal2, AlertDialogOverlay2, AlertDialogContent2, AlertDialogHeader2, AlertDialogFooter2, AlertDialogMedia2, AlertDialogTitle2, AlertDialogDescription2, AlertDialogAction2, AlertDialogCancel2, Spinner2, DescriptionList2, DescriptionListItem2, DescriptionTerm2, DescriptionDetails2, ConfirmationDialog2 };
