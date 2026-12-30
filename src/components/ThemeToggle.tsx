import type { ReactElement } from "react";
import { useTheme } from "../hooks/useTheme.js";
import { THEME_MODE_CHOICES as CHOICES } from "./themeModeChoices.js";
import { ToggleGroup, ToggleGroupItem, type ToggleGroupProps } from "./ToggleGroup.js";

type ThemeToggleProps = Pick<
  ToggleGroupProps,
  "analytics" | "density" | "size" | "spacing" | "layout" | "disabled" | "id"
> & {
  /** Show each choice as an icon named for assistive technology (the default), or as its visible label. */
  display?: "icon" | "label";
  /** The group's accessible name. */
  "aria-label"?: string;
  "data-testid"?: string;
};

/** Chooses the light, dark or system color theme of the surrounding `ThemeProvider`. */
function ThemeToggle({
  display = "icon",
  "aria-label": label = "Color theme",
  ...props
}: ThemeToggleProps): ReactElement {
  const { theme, setTheme } = useTheme();
  return (
    <ToggleGroup
      {...props}
      aria-label={label}
      required
      variant="outline"
      value={[theme]}
      onValueChange={(values) => {
        const choice = CHOICES.find(({ mode }) => mode === values[0]);
        if (choice) setTheme(choice.mode);
      }}
    >
      {CHOICES.map(({ mode, label: name, Icon }) => (
        <ToggleGroupItem key={mode} value={mode} aria-label={display === "icon" ? `${name} theme` : undefined}>
          {display === "icon" ? <Icon aria-hidden="true" /> : name}
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  );
}

export { ThemeToggle };
export type { ThemeToggleProps };
