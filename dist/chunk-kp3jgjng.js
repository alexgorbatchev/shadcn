// src/components/assistant-ui/utils/modelSelection.ts
import { createContext } from "react";
var DEFAULT_EFFORT_OPTIONS = [
  { id: "low", name: "Low" },
  { id: "medium", name: "Med" },
  { id: "high", name: "High" }
];
function getModelEfforts(model) {
  if (!model?.efforts)
    return;
  return model.efforts === true ? DEFAULT_EFFORT_OPTIONS : model.efforts;
}
function resolveEffort(efforts, effort) {
  if (effort === undefined)
    return;
  return efforts?.some((e) => e.id === effort) ? effort : undefined;
}
var ModelSelectorContext = createContext(null);

export { getModelEfforts, resolveEffort, ModelSelectorContext };
