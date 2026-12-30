import {
  cn2
} from "./chunk-0crpymmr.js";
import {
  Switch2
} from "./chunk-1ndzncnd.js";
import {
  ToggleGroup2,
  ToggleGroupItem2
} from "./chunk-afaz928y.js";
import {
  Textarea2
} from "./chunk-yesgb9c1.js";
import {
  Slider2
} from "./chunk-bm14cbks.js";
import {
  Label2
} from "./chunk-ah9xxbrf.js";
import {
  ReadOnlySegments
} from "./chunk-dd3dws65.js";
import {
  clamp
} from "./chunk-v8ks0cfq.js";
import {
  card,
  mono
} from "./chunk-fw9zexth.js";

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
  const systemPromptId = useId();
  return /* @__PURE__ */ jsxs("div", {
    "data-testid": "SettingsPanel",
    "data-slot": "settings-panel",
    "data-scroll": "none",
    className: cn2(card, "max-w-sm gap-panel", className),
    ...props,
    children: [
      /* @__PURE__ */ jsxs("div", {
        className: "flex flex-col gap-1.5",
        children: [
          /* @__PURE__ */ jsx("span", {
            id: modelLabelId,
            className: "text-sm text-muted-foreground",
            children: "Model"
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
          }) : /* @__PURE__ */ jsx(ReadOnlySegments, {
            "aria-labelledby": modelLabelId,
            segments: models.map((option) => ({ value: option, label: option })),
            value: model
          })
        ]
      }),
      /* @__PURE__ */ jsxs("div", {
        className: "flex flex-col gap-1.5",
        children: [
          /* @__PURE__ */ jsxs("div", {
            className: "flex flex-wrap items-baseline justify-between gap-x-2",
            children: [
              /* @__PURE__ */ jsx(Label2, {
                htmlFor: systemPromptId,
                className: "text-sm text-muted-foreground",
                children: "System prompt"
              }),
              !onSystemPromptChange && /* @__PURE__ */ jsx("span", {
                className: "text-sm text-muted-foreground",
                children: "Read only"
              })
            ]
          }),
          /* @__PURE__ */ jsx(Textarea2, {
            id: systemPromptId,
            className: "[&[readonly]:not(:disabled)]:not-focus-visible:not-aria-invalid:border-input",
            value: systemPrompt,
            readOnly: !onSystemPromptChange,
            onChange: (event) => onSystemPromptChange?.(event.target.value),
            rows: 3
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
                className: "text-sm text-muted-foreground",
                children: "Temperature"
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
