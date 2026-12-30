import type { TernaryDarkMode } from "usehooks-ts";
import type { THEME_PRESETS } from "./constants.js";
export type ThemeMode = TernaryDarkMode;
export type ResolvedTheme = "light" | "dark";
export type ThemePreset = (typeof THEME_PRESETS)[number]["value"];
/** `quiet` draws keyboard focus as a thin neutral edge, `bold` as the preset's 2px coloured ring. */
export type FocusRing = "quiet" | "bold";
export interface IThemeContextValue {
    preset: ThemePreset;
    setPreset: (preset: ThemePreset) => void;
    theme: ThemeMode;
    resolvedTheme: ResolvedTheme;
    setTheme: (theme: ThemeMode) => void;
}
