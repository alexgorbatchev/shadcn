import { MonitorIcon, MoonIcon, SunIcon } from "lucide-react";
import type { ThemeMode } from "../theme/types.js";

/** The color modes a person can choose, with the icon each one wears wherever the package offers the choice. */
export const THEME_MODE_CHOICES = [
  { mode: "light", label: "Light", Icon: SunIcon },
  { mode: "dark", label: "Dark", Icon: MoonIcon },
  { mode: "system", label: "System", Icon: MonitorIcon },
] as const satisfies ReadonlyArray<{ mode: ThemeMode; label: string; Icon: typeof SunIcon }>;
