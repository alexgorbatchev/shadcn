import { type ReactElement, type ReactNode } from "react";
import type { IThemeContextValue, ResolvedTheme, ThemeMode, ThemePreset } from "../theme/types.js";
export interface IThemeProviderProps {
    children: ReactNode;
    preset?: ThemePreset;
    defaultTheme?: ThemeMode;
    storageKey?: string;
    forcedTheme?: ResolvedTheme;
    controlledTheme?: Pick<IThemeContextValue, "theme" | "setTheme">;
}
export declare function ThemeProvider(props: IThemeProviderProps): ReactElement;
