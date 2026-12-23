import {
  Badge2
} from "./chunk-1exqqrbs.js";
import {
  Card2,
  CardContent2
} from "./chunk-xx3czwxj.js";
import {
  FieldSet2,
  FieldLegend2,
  Field2,
  FieldContent2,
  FieldLabel2,
  FieldDescription2
} from "./chunk-xvr1bj9b.js";
import {
  RadioGroup2,
  RadioGroupItem2
} from "./chunk-q57p218z.js";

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
    children: /* @__PURE__ */ jsx(CardContent2, {
      children: /* @__PURE__ */ jsx(RadioGroup2, {
        "aria-label": "Models",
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
                      children: [
                        model.context,
                        " · ",
                        model.price
                      ]
                    })
                  ]
                })
              ]
            }, model.id))
          ]
        }, family))
      })
    })
  });
}

export { ModelPicker2 };
