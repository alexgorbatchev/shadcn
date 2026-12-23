import {
  Button2
} from "./chunk-4je1rgy2.js";
import {
  Card2,
  CardHeader2,
  CardTitle2,
  CardDescription2,
  CardContent2,
  CardFooter2
} from "./chunk-xx3czwxj.js";
import {
  Field2,
  FieldLabel2
} from "./chunk-xvr1bj9b.js";
import {
  Textarea2
} from "./chunk-42g8t0v2.js";
import {
  ToggleGroup2,
  ToggleGroupItem2
} from "./chunk-empt07at.js";

// src/components/assistant-ui/elements/FeedbackDialog.tsx
import { useId } from "react";
import { CheckIcon, ThumbsDownIcon } from "lucide-react";
import { jsx, jsxs, Fragment } from "react/jsx-runtime";
function FeedbackDialog2({
  reasons,
  selected,
  note,
  sent,
  onToggleReason,
  onNoteChange,
  onSubmit,
  ...props
}) {
  const noteId = useId();
  return /* @__PURE__ */ jsxs(Card2, {
    "data-testid": "FeedbackDialog",
    className: "w-full max-w-sm",
    ...props,
    children: [
      /* @__PURE__ */ jsx("div", {
        role: "status",
        className: sent ? "flex items-center gap-control-gap px-panel" : "sr-only",
        children: sent && /* @__PURE__ */ jsxs(Fragment, {
          children: [
            /* @__PURE__ */ jsx(CheckIcon, {
              "aria-hidden": "true",
              className: "size-4 text-success"
            }),
            "Thanks. That helps us tune the model."
          ]
        })
      }),
      !sent && /* @__PURE__ */ jsxs(Fragment, {
        children: [
          /* @__PURE__ */ jsxs(CardHeader2, {
            children: [
              /* @__PURE__ */ jsxs(CardTitle2, {
                className: "flex items-center gap-control-gap",
                children: [
                  /* @__PURE__ */ jsx(ThumbsDownIcon, {
                    "aria-hidden": "true",
                    className: "size-4"
                  }),
                  "What went wrong?"
                ]
              }),
              /* @__PURE__ */ jsx(CardDescription2, {
                children: "Optional"
              })
            ]
          }),
          /* @__PURE__ */ jsxs(CardContent2, {
            className: "flex flex-col gap-field-gap",
            children: [
              /* @__PURE__ */ jsx(ToggleGroup2, {
                multiple: true,
                value: [...selected],
                disabled: !onToggleReason,
                "aria-label": "Feedback reasons",
                variant: "outline",
                className: "flex-wrap",
                onValueChange: (next) => {
                  for (const reason of reasons) {
                    if (next.includes(reason) !== selected.includes(reason))
                      onToggleReason?.(reason);
                  }
                },
                children: reasons.map((reason) => /* @__PURE__ */ jsx(ToggleGroupItem2, {
                  value: reason,
                  children: reason
                }, reason))
              }),
              /* @__PURE__ */ jsxs(Field2, {
                children: [
                  /* @__PURE__ */ jsx(FieldLabel2, {
                    htmlFor: noteId,
                    children: "Anything else?"
                  }),
                  /* @__PURE__ */ jsx(Textarea2, {
                    id: noteId,
                    value: note,
                    readOnly: !onNoteChange,
                    onChange: (event) => onNoteChange?.(event.target.value),
                    rows: 2
                  })
                ]
              })
            ]
          }),
          onSubmit && /* @__PURE__ */ jsx(CardFooter2, {
            className: "justify-end",
            children: /* @__PURE__ */ jsx(Button2, {
              onClick: onSubmit,
              children: "Send feedback"
            })
          })
        ]
      })
    ]
  });
}

export { FeedbackDialog2 };
