/** Every design preset, in display order. Pass a `value` to `ThemeProvider`, or the whole list to `OptionSelect` for a picker. */
export const THEME_PRESETS = [
  { value: "devhost", label: "Devhost" },
  { value: "shadcn", label: "shadcn (Neutral)" },
  { value: "blueprint", label: "Blueprint" },
  { value: "bottle", label: "Bottle" },
  { value: "aubergine", label: "Aubergine" },
  { value: "walnut", label: "Walnut" },
  { value: "signal", label: "Signal" },
  { value: "tokyo-night", label: "Tokyo Night" },
  { value: "monokai", label: "Monokai" },
  { value: "nord", label: "Nord" },
] as const;
