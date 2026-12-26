import type { ReactElement, ReactNode } from "react";
import { ThemeProvider } from "../src/components/ThemeProvider";
import { DensityProvider } from "../src/components/DensityProvider";
import { TooltipProvider } from "../src/components/Tooltip";
import type { Density } from "../src/density/types";
import type { FocusRing, ThemePreset } from "../src/theme/types";

interface IPreviewFrameProps {
  children: ReactNode;
  theme: "light" | "dark" | "system";
  density: Density;
  preset?: ThemePreset;
  focusRing: FocusRing;
  embedded: boolean;
  wide?: boolean;
}

export function PreviewFrame({
  children,
  theme,
  density,
  preset,
  focusRing,
  embedded,
  wide,
}: IPreviewFrameProps): ReactElement {
  return (
    <ThemeProvider
      preset={preset}
      focusRing={focusRing}
      forcedTheme={theme === "system" ? undefined : theme}
      defaultTheme="system"
      storageKey="shadcn-alexgorbatchev-preview"
    >
      <DensityProvider density={density}>
        <TooltipProvider>
          <div
            data-story-frame=""
            className={
              embedded
                ? "grid min-h-dvh w-full grid-cols-1 content-center p-4 text-foreground *:max-w-full sm:p-6 [&>:is(a,button,span,svg)]:justify-self-center"
                : wide
                  ? "mx-auto w-full max-w-7xl p-4 text-foreground sm:p-6"
                  : "mx-auto w-full max-w-xl p-6 text-foreground"
            }
          >
            {children}
          </div>
        </TooltipProvider>
      </DensityProvider>
    </ThemeProvider>
  );
}
