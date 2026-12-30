import { type ReactElement, type ReactNode } from "react";
import type { FocusRing, IThemeContextValue, ResolvedTheme, ThemeMode, ThemePreset } from "../theme/types.js";
export interface IThemeProviderProps {
    children: ReactNode;
    /** Overrides the saved design within this provider. */
    preset?: ThemePreset;
    defaultPreset?: ThemePreset;
    /** Defaults to the color mode storage key with a `-preset` suffix. */
    presetStorageKey?: string;
    /** How controls show keyboard focus: a thin neutral edge, or with `bold` the preset's coloured ring. */
    focusRing?: FocusRing;
    defaultTheme?: ThemeMode;
    storageKey?: string;
    forcedTheme?: ResolvedTheme;
    controlledTheme?: Pick<IThemeContextValue, "theme" | "setTheme">;
}
export declare function ThemeProvider(props: IThemeProviderProps): ReactElement;
