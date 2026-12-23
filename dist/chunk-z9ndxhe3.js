import {
  cn2
} from "./chunk-en44w1pn.js";
import {
  Button2
} from "./chunk-3bh94gze.js";
import {
  Input2
} from "./chunk-r3fy6t6k.js";
import {
  FieldSet2,
  FieldLegend2,
  FieldGroup2,
  Field2,
  FieldLabel2
} from "./chunk-snnr6c91.js";
import {
  RadioGroup2,
  RadioGroupItem2
} from "./chunk-afz40kxy.js";
import {
  Card2,
  CardHeader2,
  CardTitle2,
  CardDescription2,
  CardContent2,
  CardFooter2
} from "./chunk-veybysb9.js";
import {
  Switch2
} from "./chunk-gzftvtrb.js";
import {
  useReceiptFocus
} from "./chunk-vxvaaptq.js";

// src/components/assistant-ui/elements/ElicitationForm.tsx
import { useId } from "react";
import { CheckIcon, PlugIcon, XIcon } from "lucide-react";
import { jsx, jsxs, Fragment } from "react/jsx-runtime";
function ElicitationForm2({
  server,
  message,
  fields,
  state,
  onFieldChange,
  onAccept,
  onDecline,
  ...props
}) {
  const prefix = useId();
  const { receiptRef, focusHandlers } = useReceiptFocus(props);
  const interactive = state === "request" && onFieldChange !== undefined;
  const missingRequired = fields.some((item) => item.kind !== "toggle" && item.required === true && !item.value.trim());
  return /* @__PURE__ */ jsxs(Card2, {
    "data-testid": "ElicitationForm",
    className: "w-full max-w-sm",
    ...props,
    ...focusHandlers,
    children: [
      /* @__PURE__ */ jsxs(CardHeader2, {
        children: [
          /* @__PURE__ */ jsxs(CardTitle2, {
            className: "flex items-center gap-control-gap",
            children: [
              /* @__PURE__ */ jsx(PlugIcon, {
                "aria-hidden": "true",
                className: "size-4"
              }),
              server
            ]
          }),
          /* @__PURE__ */ jsxs(CardDescription2, {
            children: [
              "needs input · ",
              message
            ]
          })
        ]
      }),
      /* @__PURE__ */ jsx(CardContent2, {
        children: /* @__PURE__ */ jsx(FieldGroup2, {
          children: fields.map((item, index) => {
            const inputId = `${prefix}-${index}`;
            if (item.kind === "choice")
              return /* @__PURE__ */ jsxs(FieldSet2, {
                children: [
                  /* @__PURE__ */ jsxs(FieldLegend2, {
                    variant: "label",
                    children: [
                      item.label,
                      item.required ? " *" : ""
                    ]
                  }),
                  /* @__PURE__ */ jsx(RadioGroup2, {
                    "aria-label": item.label,
                    name: `${prefix}-${item.name}`,
                    value: item.value,
                    disabled: !interactive,
                    required: item.required,
                    onValueChange: (value) => {
                      if (typeof value === "string")
                        onFieldChange?.(item.name, value);
                    },
                    children: item.options?.map((option, optionIndex) => /* @__PURE__ */ jsxs(Field2, {
                      orientation: "horizontal",
                      children: [
                        /* @__PURE__ */ jsx(RadioGroupItem2, {
                          id: `${inputId}-${optionIndex}`,
                          value: option
                        }),
                        /* @__PURE__ */ jsx(FieldLabel2, {
                          htmlFor: `${inputId}-${optionIndex}`,
                          children: option
                        })
                      ]
                    }, option))
                  })
                ]
              }, item.name);
            return /* @__PURE__ */ jsxs(Field2, {
              children: [
                /* @__PURE__ */ jsxs(FieldLabel2, {
                  htmlFor: inputId,
                  children: [
                    item.label,
                    item.required ? " *" : ""
                  ]
                }),
                item.kind === "toggle" ? /* @__PURE__ */ jsx(Switch2, {
                  id: inputId,
                  checked: item.value === "true",
                  disabled: !interactive,
                  onCheckedChange: (checked) => onFieldChange?.(item.name, String(checked))
                }) : /* @__PURE__ */ jsx(Input2, {
                  id: inputId,
                  value: item.value,
                  required: item.required,
                  readOnly: !interactive,
                  onChange: (event) => onFieldChange?.(item.name, event.currentTarget.value)
                })
              ]
            }, item.name);
          })
        })
      }),
      /* @__PURE__ */ jsx(CardFooter2, {
        className: "justify-end gap-control-gap",
        children: state === "request" ? /* @__PURE__ */ jsxs(Fragment, {
          children: [
            /* @__PURE__ */ jsx(Button2, {
              variant: "ghost",
              onClick: onDecline,
              disabled: !onDecline,
              children: "Decline"
            }),
            /* @__PURE__ */ jsx(Button2, {
              variant: "default",
              onClick: onAccept,
              disabled: missingRequired || !onAccept,
              children: "Send"
            })
          ]
        }) : /* @__PURE__ */ jsxs("span", {
          ref: receiptRef,
          role: "status",
          tabIndex: -1,
          className: "flex items-center gap-1 text-sm text-muted-foreground",
          children: [
            state === "accepted" ? /* @__PURE__ */ jsx(CheckIcon, {
              "aria-hidden": "true",
              className: cn2("size-4")
            }) : /* @__PURE__ */ jsx(XIcon, {
              "aria-hidden": "true",
              className: cn2("size-4")
            }),
            state === "accepted" ? `Sent to ${server}` : "Declined"
          ]
        })
      })
    ]
  });
}

export { ElicitationForm2 };
