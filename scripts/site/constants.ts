export const THEME_STORAGE_KEY = "shadcn-docs-theme";
export const PRESET_STORAGE_KEY = "shadcn-docs-preset";

export const NAVIGATION = [
  { name: "Docs", path: "docs/" },
  { name: "Components", path: "components/" },
  { name: "For agents", path: "agents/" },
  { name: "Storybook", path: "storybook/" },
];

export const DENSITIES = [
  { value: "compact", label: "Compact" },
  { value: "comfortable", label: "Comfortable" },
  { value: "touch", label: "Touch" },
] as const;
