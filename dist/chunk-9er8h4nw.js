import {
  Badge2
} from "./chunk-zx239exx.js";
import {
  Card2,
  CardContent2
} from "./chunk-a4cm7qay.js";
import {
  EmptyState3
} from "./chunk-7rb1cjs0.js";
import {
  FieldSet2,
  FieldLegend2,
  Field2,
  FieldContent2,
  FieldLabel2,
  FieldDescription2
} from "./chunk-zqrp9r1n.js";
import {
  RadioGroup2,
  RadioGroupItem2
} from "./chunk-qhk9m9d2.js";

// src/components/assistant-ui/elements/ModelPicker.tsx
import { useId } from "react";
import { jsx, jsxs } from "react/jsx-runtime";
function ModelPicker2({ models, selectedId, onSelect, ...props }) {
  const id = useId();
  const families = [...new Set(models.map((model) => model.family))];
  return /* @__PURE__ */ jsx(Card2, {
    "data-testid": "ModelPicker",
    className: "w-full max-w-sm",
    ...props,
    children: /* @__PURE__ */ jsxs(CardContent2, {
      children: [
        models.length === 0 && /* @__PURE__ */ jsx(EmptyState3, {
          title: "No models",
          description: "There are no models to choose from."
        }),
        models.length > 0 && /* @__PURE__ */ jsx(RadioGroup2, {
          "aria-label": "Models",
          className: "gap-section",
          value: selectedId,
          disabled: !onSelect,
          onValueChange: (value) => {
            if (typeof value === "string")
              onSelect?.(value);
          },
          children: families.map((family) => /* @__PURE__ */ jsxs(FieldSet2, {
            children: [
              /* @__PURE__ */ jsx(FieldLegend2, {
                variant: "label",
                children: family
              }),
              models.filter((model) => model.family === family).map((model) => /* @__PURE__ */ jsxs(Field2, {
                orientation: "horizontal",
                children: [
                  /* @__PURE__ */ jsx(RadioGroupItem2, {
                    id: `${id}-${model.id}`,
                    value: model.id,
                    "aria-label": model.name
                  }),
                  /* @__PURE__ */ jsxs(FieldContent2, {
                    children: [
                      /* @__PURE__ */ jsx(FieldLabel2, {
                        htmlFor: `${id}-${model.id}`,
                        children: model.name
                      }),
                      /* @__PURE__ */ jsx("div", {
                        className: "flex flex-wrap gap-control-gap",
                        children: model.capabilities.map((capability) => /* @__PURE__ */ jsx(Badge2, {
                          variant: "secondary",
                          children: capability
                        }, capability))
                      }),
                      /* @__PURE__ */ jsxs(FieldDescription2, {
                        className: "grid grid-cols-[6ch_1fr] gap-x-3 tabular-nums",
                        children: [
                          /* @__PURE__ */ jsx("span", {
                            children: model.context
                          }),
                          /* @__PURE__ */ jsx("span", {
                            children: model.price
                          })
                        ]
                      })
                    ]
                  })
                ]
              }, model.id))
            ]
          }, family))
        })
      ]
    })
  });
}

export { ModelPicker2 };
