"use client";
import type { ComponentProps, ReactElement, ReactNode } from "react";
import type { IAnalyticsOptions, IAnalyticsProps } from "../analytics/types.js";
import type { IDensityProps } from "../density/types.js";
import { useTheme } from "../hooks/useTheme.js";
import type { MenuPopupProps } from "../menu/types.js";
import { THEME_PRESETS } from "../theme/constants.js";
import { Button } from "./Button.js";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./DropdownMenu.js";
import { THEME_MODE_CHOICES } from "./themeModeChoices.js";

type ThemeMenuProps = IDensityProps &
  IAnalyticsProps &
  Pick<MenuPopupProps, "side" | "align" | "sideOffset" | "alignOffset"> & {
    /** Adds a second group that chooses the design preset from `THEME_PRESETS`. */
    presets?: boolean;
    /**
     * The element that opens the menu, such as a `Button` or a `SidebarMenuButton`. It receives the menu's
     * trigger props; leave it unset for a ghost icon button.
     */
    trigger?: ComponentProps<typeof DropdownMenuTrigger>["render"];
    /** Visible content after the icon of the chosen color mode, for a labelled button, usually text. It names the trigger. Plain text also pads the icon as a leading icon; any other content, such as one that hides on a phone, leaves the button's padding even. */
    label?: ReactNode;
    /** The trigger's whole content, in place of the mode icon and `label`. */
    children?: ReactNode;
    /** The trigger's accessible name. Defaults to "Color theme" for the bare icon, and to the visible content otherwise. */
    "aria-label"?: string;
    "data-testid"?: string;
  };

/** The same feature name with a suffix, so the open, mode and design events of one menu stay distinguishable. */
function named(
  analytics: IAnalyticsOptions | false | undefined,
  suffix: string,
): IAnalyticsOptions | false | undefined {
  if (!analytics) return analytics;
  return { ...analytics, id: analytics.id === undefined ? undefined : `${analytics.id}.${suffix}` };
}

/**
 * Opens a menu that chooses the light, dark or system color theme of the surrounding `ThemeProvider` and, with
 * `presets`, its design preset. The provider saves both choices.
 */
function ThemeMenu({
  presets = false,
  trigger,
  label,
  children,
  "aria-label": ariaLabel,
  "data-testid": testId,
  density,
  analytics,
  align = "end",
  side,
  sideOffset,
  alignOffset,
}: ThemeMenuProps): ReactElement {
  const { theme, setTheme, preset, setPreset } = useTheme();
  const Current = THEME_MODE_CHOICES.find(({ mode }) => mode === theme)?.Icon ?? THEME_MODE_CHOICES[0].Icon;
  return (
    <DropdownMenu analytics={named(analytics, "open")}>
      <DropdownMenuTrigger
        data-testid={testId}
        aria-label={ariaLabel ?? (children === undefined && label === undefined ? "Color theme" : undefined)}
        render={
          trigger ?? (
            <Button
              variant="ghost"
              size={label === undefined ? "icon" : "default"}
              density={density}
              analytics={false}
            />
          )
        }
      >
        {children ?? (
          <>
            <Current aria-hidden="true" data-icon={typeof label === "string" ? "inline-start" : undefined} />
            {label}
          </>
        )}
      </DropdownMenuTrigger>
      <DropdownMenuContent
        density={density}
        align={align}
        side={side}
        sideOffset={sideOffset}
        alignOffset={alignOffset}
      >
        <DropdownMenuGroup>
          <DropdownMenuLabel>Color theme</DropdownMenuLabel>
          <DropdownMenuRadioGroup
            analytics={named(analytics, "mode")}
            value={theme}
            onValueChange={(value) => {
              const choice = THEME_MODE_CHOICES.find(({ mode }) => mode === value);
              if (choice) setTheme(choice.mode);
            }}
          >
            {THEME_MODE_CHOICES.map(({ mode, label: name, Icon }) => (
              <DropdownMenuRadioItem key={mode} value={mode}>
                <Icon aria-hidden="true" />
                {name}
              </DropdownMenuRadioItem>
            ))}
          </DropdownMenuRadioGroup>
        </DropdownMenuGroup>
        {presets && (
          <>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              <DropdownMenuLabel>Design</DropdownMenuLabel>
              <DropdownMenuRadioGroup
                analytics={named(analytics, "preset")}
                value={preset}
                onValueChange={(value) => {
                  const choice = THEME_PRESETS.find((option) => option.value === value);
                  if (choice) setPreset(choice.value);
                }}
              >
                {THEME_PRESETS.map(({ value, label: name }) => (
                  <DropdownMenuRadioItem key={value} value={value}>
                    {name}
                  </DropdownMenuRadioItem>
                ))}
              </DropdownMenuRadioGroup>
            </DropdownMenuGroup>
          </>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export { ThemeMenu };
export type { ThemeMenuProps };
