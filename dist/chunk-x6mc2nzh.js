import {
  cn2
} from "./chunk-hfz4zr92.js";
import {
  Switch2
} from "./chunk-33sq1a50.js";
import {
  ToggleGroup2,
  ToggleGroupItem2
} from "./chunk-9pbm58wx.js";
import {
  Textarea2
} from "./chunk-0fgmwcsr.js";
import {
  Slider2
} from "./chunk-xyz683t8.js";
import {
  clamp
} from "./chunk-v8ks0cfq.js";
import {
  paper,
  field,
  mono
} from "./chunk-4yssm9ne.js";

// src/components/assistant-ui/elements/SettingsPanel.tsx
import { useId } from "react";
import { jsx, jsxs } from "react/jsx-runtime";
function SettingsPanel2({
  model,
  models,
  systemPrompt,
  temperature,
  toggles,
  onModelChange,
  onSystemPromptChange,
  onTemperatureChange,
  onToggle,
  className,
  ...props
}) {
  const modelLabelId = useId();
  return /* @__PURE__ */ jsxs("div", {
    "data-testid": "SettingsPanel",
    "data-slot": "settings-panel",
    "data-scroll": "none",
    className: cn2(cn2(paper, "flex w-full max-w-sm flex-col gap-4 rounded-md p-4"), className),
    ...props,
    children: [
      /* @__PURE__ */ jsxs("div", {
        className: "flex flex-col gap-1.5",
        children: [
          /* @__PURE__ */ jsx("span", {
            id: modelLabelId,
            className: cn2(mono, "text-muted-foreground"),
            children: "model"
          }),
          onModelChange ? /* @__PURE__ */ jsx(ToggleGroup2, {
            required: true,
            value: [model],
            onValueChange: (next) => {
              const [selected] = next;
              if (selected !== undefined)
                onModelChange(selected);
            },
            "aria-labelledby": modelLabelId,
            variant: "outline",
            layout: "fill",
            spacing: 0,
            children: models.map((option) => /* @__PURE__ */ jsx(ToggleGroupItem2, {
              value: option,
              children: option
            }, option))
          }) : /* @__PURE__ */ jsx("div", {
            role: "group",
            "aria-labelledby": modelLabelId,
            className: cn2(field, "flex gap-0.5 rounded-sm p-0.5"),
            children: models.map((option) => /* @__PURE__ */ jsx("span", {
              "aria-current": option === model ? "true" : undefined,
              className: cn2("min-w-0 flex-1 truncate rounded-sm px-control-x py-1 text-center text-sm font-medium", option === model ? "bg-background text-foreground" : "text-muted-foreground"),
              children: option
            }, option))
          })
        ]
      }),
      /* @__PURE__ */ jsxs("div", {
        className: "flex flex-col gap-1.5",
        children: [
          /* @__PURE__ */ jsx("span", {
            className: cn2(mono, "text-muted-foreground"),
            children: "system prompt"
          }),
          /* @__PURE__ */ jsx(Textarea2, {
            value: systemPrompt,
            readOnly: !onSystemPromptChange,
            onChange: (event) => onSystemPromptChange?.(event.target.value),
            rows: 3,
            "aria-label": "System prompt"
          })
        ]
      }),
      /* @__PURE__ */ jsxs("div", {
        className: "flex flex-col gap-1.5",
        children: [
          /* @__PURE__ */ jsxs("span", {
            className: "flex items-baseline justify-between",
            children: [
              /* @__PURE__ */ jsx("span", {
                className: cn2(mono, "text-muted-foreground"),
                children: "temperature"
              }),
              /* @__PURE__ */ jsx("span", {
                className: cn2(mono, "text-muted-foreground tabular-nums"),
                children: clamp(temperature, 0, 2).toFixed(1)
              })
            ]
          }),
          /* @__PURE__ */ jsx(Slider2, {
            min: 0,
            max: 2,
            step: 0.1,
            value: clamp(temperature, 0, 2),
            disabled: !onTemperatureChange,
            getAriaLabel: () => "Temperature",
            onValueChange: (next) => onTemperatureChange?.(next)
          })
        ]
      }),
      /* @__PURE__ */ jsx("div", {
        className: "flex flex-col gap-2.5",
        children: toggles.map((toggle) => /* @__PURE__ */ jsxs("div", {
          className: "flex items-center gap-3",
          children: [
            /* @__PURE__ */ jsxs("span", {
              className: "flex min-w-0 flex-1 flex-col",
              children: [
                /* @__PURE__ */ jsx("span", {
                  className: "truncate text-base",
                  children: toggle.label
                }),
                /* @__PURE__ */ jsx("span", {
                  className: "text-muted-foreground truncate text-sm",
                  children: toggle.detail
                })
              ]
            }),
            /* @__PURE__ */ jsx(Switch2, {
              checked: toggle.on,
              disabled: !onToggle,
              "aria-label": toggle.label,
              onCheckedChange: () => onToggle?.(toggle.key)
            })
          ]
        }, toggle.key))
      })
    ]
  });
}

export { SettingsPanel2 };
