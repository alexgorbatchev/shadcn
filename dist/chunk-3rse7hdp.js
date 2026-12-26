import {
  Button2
} from "./chunk-s38pbnez.js";
import {
  Progress2
} from "./chunk-tk50g5wd.js";
import {
  useReceiptFocus
} from "./chunk-vxvaaptq.js";
import {
  OptionList2
} from "./chunk-pwf253qd.js";

// src/components/assistant-ui/elements/QuestionFlow.tsx
import { useCallback, useId, useLayoutEffect, useRef, useState } from "react";
import { ArrowLeftIcon, ArrowRightIcon } from "lucide-react";
import { jsx, jsxs } from "react/jsx-runtime";
function QuestionFlow2({
  steps,
  defaultValue,
  onComplete,
  completeLabel = "Submit",
  choice,
  ref,
  ...props
}) {
  const [stepIndex, setStepIndex] = useState(0);
  const [answers, setAnswers] = useState(() => Object.fromEntries(Object.entries(defaultValue ?? {}).map(([id, value]) => [id, [...value]])));
  const [confirmedAnswers, setConfirmedAnswers] = useState();
  const [isCompleting, setIsCompleting] = useState(false);
  const questionPrefix = useId();
  const optionListRef = useRef(null);
  const { receiptRef, focusHandlers } = useReceiptFocus(props);
  const setReceiptRef = useCallback((node) => {
    receiptRef.current = node;
    if (typeof ref === "function")
      return ref(node);
    if (ref)
      ref.current = node;
    return;
  }, [ref, receiptRef]);
  const currentIndex = Math.min(stepIndex, Math.max(0, steps.length - 1));
  const currentStep = steps[currentIndex];
  const previousStepId = useRef(currentStep?.id);
  useLayoutEffect(() => {
    if (previousStepId.current === currentStep?.id)
      return;
    previousStepId.current = currentStep?.id;
    optionListRef.current?.querySelector('button:not([disabled]), [role="checkbox"]:not([aria-disabled="true"]), input:not([disabled])')?.focus();
  }, [currentStep?.id]);
  const completedChoice = choice ?? confirmedAnswers;
  async function confirm(ids) {
    if (!currentStep || !onComplete)
      return;
    const nextAnswers = { ...answers, [currentStep.id]: ids };
    if (currentIndex < steps.length - 1) {
      setAnswers(nextAnswers);
      setStepIndex(currentIndex + 1);
      return;
    }
    const stepIds = new Set(steps.map((step) => step.id));
    const completedAnswers = Object.fromEntries(Object.entries(nextAnswers).filter(([id]) => stepIds.has(id)));
    setIsCompleting(true);
    try {
      await onComplete(completedAnswers);
      setAnswers(nextAnswers);
      setConfirmedAnswers(completedAnswers);
    } catch (error) {
      setIsCompleting(false);
      throw error;
    }
  }
  if (completedChoice !== undefined)
    return /* @__PURE__ */ jsx("div", {
      ...props,
      ...focusHandlers,
      ref: setReceiptRef,
      tabIndex: -1,
      "data-testid": "QuestionFlow",
      "data-slot": "question-flow",
      "data-state": "receipt",
      className: "outline-none flex w-full max-w-sm flex-col gap-2 rounded-md border border-frame-edge bg-card p-2 text-card-foreground shadow-frame",
      children: steps.flatMap((step) => {
        const selected = completedChoice[step.id];
        if (!selected?.length)
          return [];
        return /* @__PURE__ */ jsxs("div", {
          className: "flex flex-col gap-0.5",
          children: [
            /* @__PURE__ */ jsx("span", {
              className: "text-base text-muted-foreground",
              children: step.question
            }),
            /* @__PURE__ */ jsx("span", {
              className: "text-lg break-words",
              children: step.options.filter((option) => selected.includes(option.id)).map((option) => option.label).join(", ")
            })
          ]
        }, step.id);
      })
    });
  if (!onComplete)
    return /* @__PURE__ */ jsxs("div", {
      ...props,
      ...focusHandlers,
      ref,
      "data-testid": "QuestionFlow",
      "data-slot": "question-flow",
      "data-state": "open",
      className: "flex w-full max-w-sm flex-col divide-y divide-border rounded-md border border-frame-edge bg-card p-3 text-card-foreground shadow-frame",
      children: [
        /* @__PURE__ */ jsx("p", {
          className: "pb-2 text-sm text-muted-foreground",
          children: "Read only"
        }),
        steps.map((step) => /* @__PURE__ */ jsxs("div", {
          className: "flex flex-col gap-2 py-3 last:pb-0",
          children: [
            /* @__PURE__ */ jsx("p", {
              id: `${questionPrefix}-${step.id}`,
              className: "text-lg font-semibold wrap-anywhere",
              children: step.question
            }),
            step.description ? /* @__PURE__ */ jsx("p", {
              className: "text-base text-muted-foreground",
              children: step.description
            }) : null,
            /* @__PURE__ */ jsx(OptionList2, {
              "aria-labelledby": `${questionPrefix}-${step.id}`,
              options: step.options,
              defaultValue: answers[step.id],
              variant: "embedded"
            })
          ]
        }, step.id))
      ]
    });
  if (!currentStep)
    return /* @__PURE__ */ jsx("div", {
      ...props,
      ref,
      "data-testid": "QuestionFlow",
      "data-slot": "question-flow",
      "data-state": "open"
    });
  return /* @__PURE__ */ jsxs("div", {
    ...props,
    ...focusHandlers,
    ref,
    "data-testid": "QuestionFlow",
    "data-slot": "question-flow",
    "data-state": "open",
    className: "flex w-full max-w-sm flex-col gap-2 rounded-md border border-frame-edge bg-card p-2 text-card-foreground shadow-frame",
    children: [
      /* @__PURE__ */ jsxs("div", {
        className: "flex items-center justify-between gap-2",
        children: [
          /* @__PURE__ */ jsxs("span", {
            className: "text-base text-muted-foreground tabular-nums",
            children: [
              "Question ",
              currentIndex + 1,
              " of ",
              steps.length
            ]
          }),
          currentIndex > 0 ? /* @__PURE__ */ jsxs(Button2, {
            variant: "ghost",
            disabled: isCompleting,
            onClick: () => setStepIndex(currentIndex - 1),
            children: [
              /* @__PURE__ */ jsx(ArrowLeftIcon, {
                "aria-hidden": "true",
                "data-icon": "inline-start",
                className: "rtl:rotate-180"
              }),
              "Back"
            ]
          }) : null
        ]
      }),
      /* @__PURE__ */ jsx(Progress2, {
        value: currentIndex + 1,
        max: steps.length,
        "aria-label": "Question progress",
        "aria-valuetext": `Question ${currentIndex + 1} of ${steps.length}`
      }),
      /* @__PURE__ */ jsx("p", {
        id: `${questionPrefix}-${currentStep.id}`,
        className: "text-lg font-medium",
        children: currentStep.question
      }),
      currentStep.description ? /* @__PURE__ */ jsx("p", {
        className: "text-base text-muted-foreground",
        children: currentStep.description
      }) : null,
      /* @__PURE__ */ jsx(OptionList2, {
        ref: optionListRef,
        "aria-labelledby": `${questionPrefix}-${currentStep.id}`,
        options: currentStep.options,
        selectionMode: currentStep.selectionMode,
        defaultValue: answers[currentStep.id],
        minSelections: currentStep.minSelections,
        maxSelections: currentStep.maxSelections,
        onConfirm: confirm,
        confirmLabel: currentIndex === steps.length - 1 ? completeLabel : "Next",
        retryLabel: currentIndex === steps.length - 1 ? "Retry submission" : undefined,
        confirmIcon: currentIndex === steps.length - 1 ? undefined : /* @__PURE__ */ jsx(ArrowRightIcon, {
          "aria-hidden": "true",
          "data-icon": "inline-start",
          className: "rtl:rotate-180"
        }),
        variant: "embedded"
      }, currentStep.id)
    ]
  });
}

export { QuestionFlow2 };
