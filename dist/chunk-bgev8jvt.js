import {
  CommandItem2
} from "./chunk-dxsszpfq.js";
import {
  useModelSelectorContext
} from "./chunk-ydfx8r6d.js";
import {
  IconSlot2
} from "./chunk-hf8tp1xr.js";

// src/components/assistant-ui/elements/ModelSelectorItem.tsx
import { jsx, jsxs } from "react/jsx-runtime";
function ModelSelectorItem2({ model, children, onSelect, ...props }) {
  const { value, setValue, setOpen } = useModelSelectorContext();
  return /* @__PURE__ */ jsx(CommandItem2, {
    ...props,
    "data-slot": "model-selector-item",
    value: model.id,
    "data-checked": value === model.id,
    keywords: [model.name, ...model.keywords ?? []],
    disabled: model.disabled,
    onSelect: (selectedValue) => {
      setValue(model.id);
      setOpen(false);
      onSelect?.(selectedValue);
    },
    children: children ?? /* @__PURE__ */ jsxs("span", {
      className: "flex min-w-0 flex-1 items-start gap-control-gap",
      children: [
        model.icon ? /* @__PURE__ */ jsx(IconSlot2, {
          text: "sm",
          children: model.icon
        }) : null,
        /* @__PURE__ */ jsxs("span", {
          className: "flex min-w-0 flex-col",
          children: [
            /* @__PURE__ */ jsx("span", {
              className: "truncate font-medium text-foreground",
              children: model.name
            }),
            model.description && /* @__PURE__ */ jsx("span", {
              className: "truncate text-xs text-muted-foreground",
              children: model.description
            })
          ]
        })
      ]
    })
  });
}

export { ModelSelectorItem2 };
