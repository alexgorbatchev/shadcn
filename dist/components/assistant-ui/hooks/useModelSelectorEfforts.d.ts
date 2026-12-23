import { type ModelSelectorEffortOption } from "../utils/modelSelection.js";
type UseModelSelectorEffortsResult = {
    efforts: readonly ModelSelectorEffortOption[] | undefined;
    effort: string | undefined;
    setEffort: (effort: string) => void;
};
export declare function useModelSelectorEfforts(): UseModelSelectorEffortsResult;
export {};
