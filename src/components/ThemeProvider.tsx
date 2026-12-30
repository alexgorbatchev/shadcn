import { LayoutGuard } from "./LayoutGuard.js";
import { useContext, useMemo, type ReactElement, type ReactNode } from "react";
import { useIsomorphicLayoutEffect, useTernaryDarkMode } from "usehooks-ts";
import { DEFAULT_THEME_PRESET } from "../theme/constants.js";
import { ThemeContext, ThemeRootContext } from "../theme/ThemeContext.js";
import type { FocusRing, IThemeContextValue, ResolvedTheme, ThemeMode, ThemePreset } from "../theme/types.js";
import { useMediaQuery } from "../hooks/useMediaQuery.js";
import { useStoredPreset } from "../hooks/useStoredPreset.js";
import { ScrollGuard } from "./ScrollGuard.js";

const DEFAULT_THEME_STORAGE_KEY = "shadcn-alexgorbatchev-theme";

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

function StoredThemeProvider({
  defaultTheme = "system",
  storageKey = DEFAULT_THEME_STORAGE_KEY,
  forcedTheme,
  ...palette
}: IThemeProviderProps): ReactElement {
  const { isDarkMode, ternaryDarkMode, setTernaryDarkMode } = useTernaryDarkMode({
    defaultValue: defaultTheme,
    localStorageKey: storageKey,
  });
  return (
    <ThemePalette
      {...palette}
      storageKey={storageKey}
      theme={forcedTheme ?? ternaryDarkMode}
      resolvedTheme={forcedTheme ?? (isDarkMode ? "dark" : "light")}
      setTheme={setTernaryDarkMode}
    />
  );
}

function ThemePalette({
  children,
  theme,
  resolvedTheme,
  setTheme,
  preset: fixedPreset,
  focusRing = "quiet",
  storageKey = DEFAULT_THEME_STORAGE_KEY,
  defaultPreset = DEFAULT_THEME_PRESET,
  presetStorageKey = `${storageKey}-preset`,
}: IThemeProviderProps & Pick<IThemeContextValue, "theme" | "resolvedTheme" | "setTheme">): ReactElement {
  const [preset, setPreset] = useStoredPreset(
    fixedPreset === undefined ? presetStorageKey : undefined,
    fixedPreset ?? defaultPreset,
  );
  const root = useContext(ThemeRootContext);
  useIsomorphicLayoutEffect(() => {
    const target = root ?? document.documentElement;
    target.dataset.theme = resolvedTheme;
    target.dataset.themePreset = preset;
    target.dataset.focusRing = focusRing;
    target.style.colorScheme = resolvedTheme;
  }, [resolvedTheme, preset, focusRing, root]);

  const value = useMemo<IThemeContextValue>(
    () => ({ theme, resolvedTheme, setTheme, preset, setPreset }),
    [theme, resolvedTheme, setTheme, preset, setPreset],
  );

  return (
    <ThemeContext.Provider value={value}>
      <ScrollGuard />
      <LayoutGuard />
      {children}
    </ThemeContext.Provider>
  );
}

function ControlledThemeProvider({
  controlledTheme,
  forcedTheme,
  ...palette
}: IThemeProviderProps & Required<Pick<IThemeProviderProps, "controlledTheme">>): ReactElement {
  const isDark = useMediaQuery("(prefers-color-scheme: dark)");
  const { theme, setTheme } = controlledTheme;
  const resolvedTheme = forcedTheme ?? (theme === "system" ? (isDark ? "dark" : "light") : theme);
  return <ThemePalette {...palette} theme={forcedTheme ?? theme} resolvedTheme={resolvedTheme} setTheme={setTheme} />;
}

export function ThemeProvider(props: IThemeProviderProps): ReactElement {
  if (props.controlledTheme) return <ControlledThemeProvider {...props} controlledTheme={props.controlledTheme} />;
  return <StoredThemeProvider {...props} />;
}
