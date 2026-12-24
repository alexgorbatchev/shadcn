import type { TernaryDarkMode } from "usehooks-ts";
import type { THEME_PRESETS } from "./constants.js";
export type ThemeMode = TernaryDarkMode;
export type ResolvedTheme = "light" | "dark";
export type ThemePreset = (typeof THEME_PRESETS)[number]["value"];
export interface IThemeContextValue {
    preset: ThemePreset;
    theme: ThemeMode;
    resolvedTheme: ResolvedTheme;
    setTheme: (theme: ThemeMode) => void;
}
