import {
  Popover2
} from "./chunk-7zpqb1sk.js";
import {
  getModelEfforts,
  resolveEffort,
  ModelSelectorContext
} from "./chunk-kp3jgjng.js";

// src/components/assistant-ui/elements/ModelSelectorRoot.tsx
import { useMemo } from "react";

// src/components/assistant-ui/hooks/useControllableState.ts
import { useCallback, useEffect, useRef, useState } from "react";
function useControllableState({
  prop,
  defaultProp,
  onChange
}) {
  const [internal, setInternal] = useState(defaultProp);
  const isControlled = prop !== undefined;
  const value = isControlled ? prop : internal;
  const onChangeRef = useRef(onChange);
  useEffect(() => {
    onChangeRef.current = onChange;
  });
  const setValue = useCallback((next) => {
    if (!isControlled)
      setInternal(next);
    onChangeRef.current?.(next);
  }, [isControlled]);
  return [value, setValue];
}

// src/components/assistant-ui/elements/ModelSelectorRoot.tsx
import { jsx } from "react/jsx-runtime";
function ModelSelectorRoot2({
  models,
  value: controlledValue,
  defaultValue,
  onValueChange,
  effort: controlledEffort,
  defaultEffort,
  onEffortChange,
  open: controlledOpen,
  defaultOpen,
  onOpenChange,
  children
}) {
  const [value, setValue] = useControllableState({
    prop: controlledValue,
    defaultProp: defaultValue ?? models[0]?.id,
    onChange: onValueChange
  });
  const [effort, setEffort] = useControllableState({
    prop: controlledEffort,
    defaultProp: defaultEffort,
    onChange: onEffortChange
  });
  const [open, setOpen] = useControllableState({
    prop: controlledOpen,
    defaultProp: defaultOpen ?? false,
    onChange: onOpenChange
  });
  const selectedModel = models.find((model) => model.id === value);
  const efforts = getModelEfforts(selectedModel);
  const activeEffort = resolveEffort(efforts, effort);
  const context = useMemo(() => ({
    models,
    value,
    setValue,
    selectedModel,
    efforts,
    effort: activeEffort,
    setEffort,
    open: open ?? false,
    setOpen
  }), [models, value, setValue, selectedModel, efforts, activeEffort, setEffort, open, setOpen]);
  return /* @__PURE__ */ jsx(ModelSelectorContext.Provider, {
    value: context,
    children: /* @__PURE__ */ jsx(Popover2, {
      open: open ?? false,
      onOpenChange: setOpen,
      children
    })
  });
}

export { ModelSelectorRoot2 };
