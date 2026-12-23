import {
  cn2
} from "./chunk-wz4271k5.js";
import {
  Switch2
} from "./chunk-m059bct7.js";
import {
  Button2
} from "./chunk-4je1rgy2.js";
import {
  Textarea2
} from "./chunk-42g8t0v2.js";
import {
  Slider2
} from "./chunk-1cqhrxzv.js";
import {
  clamp
} from "./chunk-v8ks0cfq.js";
import {
  paper,
  field,
  mono
} from "./chunk-fgmcbtyt.js";

// src/components/assistant-ui/elements/SettingsPanel.tsx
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
            className: cn2(mono, "text-muted-foreground"),
            children: "model"
          }),
          /* @__PURE__ */ jsx("div", {
            className: cn2(field, "flex gap-0.5 rounded-full p-0.5"),
            children: models.map((option) => {
              const className = cn2("flex-1 rounded-full py-1 text-sm font-medium transition-colors duration-150", option === model ? "bg-background text-foreground" : onModelChange ? "text-muted-foreground hover:text-muted-foreground" : "text-muted-foreground");
              return onModelChange ? /* @__PURE__ */ jsx(Button2, {
                type: "button",
                "aria-pressed": option === model,
                onClick: () => onModelChange(option),
                variant: "ghost",
                children: option
              }, option) : /* @__PURE__ */ jsx("span", {
                "aria-current": option === model ? "true" : undefined,
                className,
                children: option
              }, option);
            })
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
