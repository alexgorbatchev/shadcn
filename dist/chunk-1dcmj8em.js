import {
  cn2
} from "./chunk-sz57pn6b.js";
import {
  Button2
} from "./chunk-4qx0c2jr.js";
import {
  Checkbox2
} from "./chunk-5h0hax4f.js";
import {
  useReceiptFocus
} from "./chunk-vxvaaptq.js";
import {
  OptionText2
} from "./chunk-92sbdsj3.js";
import {
  IconSlot2
} from "./chunk-fsemjvmp.js";
import {
  clamp
} from "./chunk-v8ks0cfq.js";

// src/components/assistant-ui/elements/OptionList.tsx
import { useCallback, useId, useState } from "react";
import { CheckIcon, RotateCcwIcon } from "lucide-react";
import { jsx, jsxs } from "react/jsx-runtime";
function OptionList2({
  options,
  selectionMode = "single",
  defaultValue,
  minSelections = 1,
  maxSelections,
  onConfirm,
  confirmLabel = "Confirm",
  retryLabel,
  confirmIcon = /* @__PURE__ */ jsx(CheckIcon, {
    "aria-hidden": "true",
    "data-icon": "inline-start"
  }),
  choice,
  variant = "surface",
  ref,
  ...props
}) {
  const isMultiple = selectionMode === "multiple";
  const [selected, setSelected] = useState(() => (defaultValue ?? []).filter((id) => options.some((option) => option.id === id)));
  const [pending, setPending] = useState(null);
  const [confirmed, setConfirmed] = useState();
  const [error, setError] = useState(null);
  const errorId = useId();
  const { receiptRef, focusHandlers } = useReceiptFocus(props);
  const setReceiptRef = useCallback((node) => {
    receiptRef.current = node;
    if (typeof ref === "function")
      return ref(node);
    if (ref)
      ref.current = node;
    return;
  }, [ref, receiptRef]);
  const rootClassName = cn2("flex w-full flex-col gap-1 text-foreground", variant === "surface" && "max-w-sm rounded-md border border-frame-edge bg-card p-1 shadow-frame");
  const confirmedChoice = choice ?? confirmed;
  const isLocked = pending !== null;
  const isRetry = isMultiple && retryLabel !== undefined && error !== null;
  const showError = !isLocked && (isRetry || Boolean(error));
  const max = Math.floor(clamp(maxSelections ?? options.length, 0, options.length));
  const min = Math.floor(clamp(minSelections, 0, max));
  const optionIds = new Set(options.map((option) => option.id));
  const selectedIds = selected.filter((id) => optionIds.has(id));
  const canConfirm = !isLocked && selectedIds.length >= min && selectedIds.length <= max;
  async function commit(ids) {
    if (isLocked || !onConfirm)
      return;
    setPending(ids);
    try {
      await onConfirm(ids);
      setConfirmed(ids);
    } catch (error) {
      setPending(null);
      setError(error instanceof Error ? error.message : String(error));
    }
  }
  function toggle(id) {
    if (isLocked)
      return;
    setSelected((current) => {
      const available = current.filter((value) => optionIds.has(value));
      if (available.includes(id))
        return available.filter((value) => value !== id);
      return available.length < max ? [...available, id] : available;
    });
  }
  if (confirmedChoice !== undefined) {
    const chosen = options.filter((option) => confirmedChoice.includes(option.id));
    return /* @__PURE__ */ jsx("div", {
      ...props,
      ...focusHandlers,
      ref: setReceiptRef,
      tabIndex: -1,
      "data-testid": "OptionList",
      "data-slot": "option-list",
      "data-state": "receipt",
      className: cn2(rootClassName, "outline-none"),
      children: chosen.length === 0 ? /* @__PURE__ */ jsx("span", {
        className: "p-2 text-base text-muted-foreground",
        children: "Nothing selected"
      }) : chosen.map((option) => /* @__PURE__ */ jsxs("div", {
        className: "flex items-start gap-2 p-2",
        children: [
          /* @__PURE__ */ jsx(IconSlot2, {
            text: "lg",
            children: /* @__PURE__ */ jsx(CheckIcon, {
              "aria-hidden": "true",
              className: "size-4 text-success"
            })
          }),
          /* @__PURE__ */ jsx("span", {
            className: "sr-only",
            children: "Selected:"
          }),
          /* @__PURE__ */ jsx(OptionText2, {
            option
          })
        ]
      }, option.id))
    });
  }
  if (!onConfirm)
    return /* @__PURE__ */ jsx("div", {
      ...props,
      ...focusHandlers,
      ref,
      "data-testid": "OptionList",
      "data-slot": "option-list",
      className: rootClassName,
      children: /* @__PURE__ */ jsx("ul", {
        role: "list",
        "aria-label": props["aria-label"],
        "aria-labelledby": props["aria-labelledby"],
        className: "flex flex-col gap-2 p-1",
        children: options.map((option) => /* @__PURE__ */ jsxs("li", {
          className: "flex items-start gap-2",
          children: [
            /* @__PURE__ */ jsx(IconSlot2, {
              text: "base",
              children: selectedIds.includes(option.id) && /* @__PURE__ */ jsx(CheckIcon, {
                "aria-hidden": "true",
                className: "size-4 text-success"
              })
            }),
            /* @__PURE__ */ jsx(OptionText2, {
              option,
              isReadOnly: true
            }),
            selectedIds.includes(option.id) && /* @__PURE__ */ jsx("span", {
              className: "text-sm text-muted-foreground",
              children: "Selected"
            })
          ]
        }, option.id))
      })
    });
  return /* @__PURE__ */ jsxs("div", {
    ...props,
    ...focusHandlers,
    ref,
    role: "group",
    "data-testid": "OptionList",
    "data-slot": "option-list",
    "data-state": isLocked ? "pending" : "open",
    "aria-busy": isLocked || undefined,
    className: rootClassName,
    children: [
      options.map((option) => {
        const isSelected = selectedIds.includes(option.id);
        const isUnavailable = option.disabled === true || isLocked || isMultiple && !isSelected && selectedIds.length >= max;
        return isMultiple ? /* @__PURE__ */ jsxs("label", {
          className: cn2("flex items-start gap-2 rounded-sm p-2 text-foreground", isUnavailable && "text-muted-foreground", isSelected && "bg-accent"),
          children: [
            /* @__PURE__ */ jsx(IconSlot2, {
              text: "lg",
              children: /* @__PURE__ */ jsx(Checkbox2, {
                checked: isSelected,
                disabled: isUnavailable,
                onCheckedChange: () => toggle(option.id)
              })
            }),
            /* @__PURE__ */ jsx(OptionText2, {
              option
            })
          ]
        }, option.id) : /* @__PURE__ */ jsx(Button2, {
          variant: "outline",
          size: "content",
          fullWidth: true,
          align: "start",
          disabled: isUnavailable,
          loading: pending?.includes(option.id),
          onClick: () => {
            commit([option.id]);
          },
          children: /* @__PURE__ */ jsx(OptionText2, {
            option
          })
        }, option.id);
      }),
      showError ? /* @__PURE__ */ jsxs("p", {
        id: errorId,
        role: "alert",
        className: cn2("text-base text-destructive", isRetry && "my-1 rounded-sm border border-destructive px-2 py-1", !isRetry && variant === "surface" && (isMultiple ? "px-2" : "border-x border-transparent px-control-x")),
        children: [
          isRetry && /* @__PURE__ */ jsx("span", {
            className: "block font-medium",
            children: "Could not submit."
          }),
          /* @__PURE__ */ jsx("span", {
            className: isRetry ? "text-foreground" : undefined,
            children: error
          })
        ]
      }) : null,
      isMultiple ? /* @__PURE__ */ jsxs("div", {
        className: cn2("flex items-center justify-between gap-2", variant === "surface" ? "p-2" : "pt-1"),
        children: [
          /* @__PURE__ */ jsxs("span", {
            className: "text-base text-muted-foreground tabular-nums",
            children: [
              selectedIds.length,
              " of ",
              max,
              " selected"
            ]
          }),
          /* @__PURE__ */ jsxs(Button2, {
            variant: isRetry ? "outline" : "default",
            "aria-describedby": isRetry && showError ? errorId : undefined,
            disabled: !canConfirm,
            loading: isLocked,
            onClick: () => {
              commit(options.filter((option) => selectedIds.includes(option.id)).map((option) => option.id));
            },
            children: [
              isRetry ? /* @__PURE__ */ jsx(RotateCcwIcon, {
                "aria-hidden": "true",
                "data-icon": "inline-start"
              }) : confirmIcon,
              isRetry ? retryLabel : confirmLabel
            ]
          })
        ]
      }) : null
    ]
  });
}

export { OptionList2 };
