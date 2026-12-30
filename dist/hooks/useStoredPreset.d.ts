import type { ThemePreset } from "../theme/types.js";
export declare function useStoredPreset(key: string | undefined, fallback: ThemePreset): [ThemePreset, (preset: ThemePreset) => void];
