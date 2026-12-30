import type { ReactElement, ReactNode } from "react";
import { ThemeProvider, type IThemeProviderProps } from "../src/components/ThemeProvider";
import { DensityProvider } from "../src/components/DensityProvider";
import { TooltipProvider } from "../src/components/Tooltip";
import type { Density } from "../src/density/types";

interface IPreviewFrameProps {
  children: ReactNode;
  theme: Omit<IThemeProviderProps, "children">;
  density: Density;
  embedded: boolean;
  wide?: boolean;
}

export function PreviewFrame({ children, theme, density, embedded, wide }: IPreviewFrameProps): ReactElement {
  return (
    <ThemeProvider {...theme}>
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
