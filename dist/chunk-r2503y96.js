import {
  DensityContext,
  useDensity
} from "./chunk-rjjwytbx.js";
import {
  usePortalContainer2,
  usePortalNode,
  PortalProvider2
} from "./chunk-y27kesza.js";
import {
  cn2
} from "./chunk-0crpymmr.js";
import {
  Button2
} from "./chunk-9b8pb1x0.js";
import {
  Alert2,
  AlertDescription2
} from "./chunk-h8abahaf.js";
import {
  ScrollArea2
} from "./chunk-7wk38yar.js";
import {
  Spinner2
} from "./chunk-zy0f3xeb.js";
import {
  keepAboveKeyboard
} from "./chunk-anr3tr55.js";
import {
  useAnalyticsCallback
} from "./chunk-7rgee5rs.js";

// src/components/AlertDialog.tsx
import { XIcon } from "lucide-react";
import { AlertDialog as AlertDialogPrimitive } from "@base-ui/react/alert-dialog";
import { useDirection } from "@base-ui/react/direction-provider";
import { useMergedRefs } from "@base-ui/utils/useMergedRefs";
import { jsx, jsxs } from "react/jsx-runtime";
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
    forceRender: true,
    "data-density": resolvedDensity,
    "data-slot": "alert-dialog-overlay",
    className: (state) => cn2("fixed inset-0 isolate bg-backdrop duration-120 data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0 motion-reduce:data-open:animate-none motion-reduce:data-closed:animate-none", typeof className === "function" ? className(state) : className),
    ...props
  });
}
function AlertDialogContent2({
  density,
  className,
  size = "default",
  ref,
  ...props
}) {
  const resolvedDensity = useDensity(density);
  const direction = useDirection();
  const popupRef = useMergedRefs(ref, keepAboveKeyboard);
  return /* @__PURE__ */ jsx(DensityContext.Provider, {
    value: resolvedDensity,
    children: /* @__PURE__ */ jsxs(AlertDialogPortal2, {
      children: [
        /* @__PURE__ */ jsx(AlertDialogOverlay2, {}),
        /* @__PURE__ */ jsx(AlertDialogPrimitive.Popup, {
          ref: popupRef,
          dir: direction,
          "data-density": resolvedDensity,
          "data-slot": "alert-dialog-content",
          "data-scroll": "none",
          "data-size": size,
          className: (state) => cn2("group/alert-dialog-content fixed inset-x-0 top-(--visible-top,0px) bottom-(--visible-bottom,0px) m-auto flex h-fit min-h-0 max-h-[calc(var(--visible-height,100dvh)-2rem)] w-[calc(100%-2rem)] flex-col gap-panel rounded-md bg-popover p-panel text-sm text-popover-foreground border border-frame-edge shadow-frame transition-none duration-120 outline-none data-[size=default]:max-w-xs data-[size=sm]:max-w-xs data-[size=default]:sm:max-w-sm data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0 motion-reduce:data-open:animate-none motion-reduce:data-closed:animate-none", typeof className === "function" ? className(state) : className),
          ...props
        })
      ]
    })
  });
}
function AlertDialogHeader2({ density, className, ...props }) {
  return /* @__PURE__ */ jsx("div", {
    "data-density": density,
    "data-slot": "alert-dialog-header",
    className: cn2("grid shrink-0 grid-rows-[auto_1fr] place-items-start gap-control-gap text-start has-data-[slot=alert-dialog-media]:grid-rows-[auto_auto_1fr] has-data-[slot=alert-dialog-media]:gap-x-4 sm:group-data-[size=default]/alert-dialog-content:has-data-[slot=alert-dialog-media]:grid-cols-[auto_1fr] sm:group-data-[size=default]/alert-dialog-content:has-data-[slot=alert-dialog-media]:grid-rows-[auto_1fr]", className),
    ...props
  });
}
function AlertDialogFooter2({ density, className, ...props }) {
  return /* @__PURE__ */ jsx("div", {
    "data-density": density,
    "data-slot": "alert-dialog-footer",
    className: cn2("-mx-panel -mb-panel flex shrink-0 flex-wrap justify-end gap-2 rounded-b-md border-t bg-muted/50 p-panel group-data-[size=sm]/alert-dialog-content:grid group-data-[size=sm]/alert-dialog-content:grid-cols-2", className),
    ...props
  });
}
function AlertDialogMedia2({ density, className, ...props }) {
  return /* @__PURE__ */ jsx("div", {
    "data-density": density,
    "data-slot": "alert-dialog-media",
    className: cn2("mb-2 inline-flex size-10 items-center justify-center rounded-md bg-muted sm:group-data-[size=default]/alert-dialog-content:row-span-2 sm:group-data-[size=default]/alert-dialog-content:mb-0 *:[svg:not([class*='size-'])]:size-control-xs", className),
    ...props
  });
}
function AlertDialogTitle2({ density, className, ...props }) {
  return /* @__PURE__ */ jsx(AlertDialogPrimitive.Title, {
    "data-density": density,
    "data-slot": "alert-dialog-title",
    className: (state) => cn2("text-base leading-snug font-medium sm:group-data-[size=default]/alert-dialog-content:group-has-data-[slot=alert-dialog-media]/alert-dialog-content:col-start-2", typeof className === "function" ? className(state) : className),
    ...props
  });
}
function AlertDialogDescription2({ density, className, ...props }) {
  return /* @__PURE__ */ jsx(AlertDialogPrimitive.Description, {
    "data-density": density,
    "data-slot": "alert-dialog-description",
    className: (state) => cn2("text-sm text-pretty text-muted-foreground *:[a]:underline *:[a]:underline-offset-3 *:[a]:hover:text-foreground", typeof className === "function" ? className(state) : className),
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

// src/components/ConfirmationDialog.tsx
import { useState } from "react";
import { CheckIcon, CircleAlertIcon } from "lucide-react";
import { jsx as jsx2, jsxs as jsxs2 } from "react/jsx-runtime";
function ConfirmationDialog2({
  open,
  title,
  description,
  confirmLabel,
  confirmIcon = /* @__PURE__ */ jsx2(CheckIcon, {
    "aria-hidden": "true",
    "data-icon": "inline-start"
  }),
  onOpenChange,
  onConfirm,
  renderError
}) {
  const [isPending, setPending] = useState(false);
  const [error, setError] = useState(null);
  return /* @__PURE__ */ jsx2(AlertDialog2, {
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
        /* @__PURE__ */ jsx2(AlertDialogHeader2, {
          children: /* @__PURE__ */ jsx2(AlertDialogTitle2, {
            children: title
          })
        }),
        /* @__PURE__ */ jsxs2(ScrollArea2, {
          children: [
            /* @__PURE__ */ jsx2(AlertDialogDescription2, {
              children: description
            }),
            error && /* @__PURE__ */ jsxs2(Alert2, {
              variant: "destructive",
              className: "mt-panel",
              children: [
                /* @__PURE__ */ jsx2(CircleAlertIcon, {
                  "aria-hidden": "true"
                }),
                /* @__PURE__ */ jsx2(AlertDescription2, {
                  children: error
                })
              ]
            })
          ]
        }),
        /* @__PURE__ */ jsxs2(AlertDialogFooter2, {
          children: [
            /* @__PURE__ */ jsx2(AlertDialogCancel2, {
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
                isPending ? /* @__PURE__ */ jsx2(Spinner2, {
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

export { AlertDialog2, AlertDialogTrigger2, AlertDialogPortal2, AlertDialogOverlay2, AlertDialogContent2, AlertDialogHeader2, AlertDialogFooter2, AlertDialogMedia2, AlertDialogTitle2, AlertDialogDescription2, AlertDialogAction2, AlertDialogCancel2, ConfirmationDialog2 };
