import { expect, test } from "@alexgorbatchev/bun-browser-test/runtime";
import { render } from "@alexgorbatchev/bun-browser-test/react";
import { page } from "@alexgorbatchev/bun-browser-test/browser";
import { DensityProvider } from "../DensityProvider";
import { DirectionProvider } from "../DirectionProvider";
import { Sidebar, SidebarContent, SidebarInset, SidebarProvider } from "../Sidebar";
import { ThemeProvider } from "../ThemeProvider";
import "../../../.storybook/preview.css";

const cases = (["ltr", "rtl"] as const).flatMap((direction) =>
  (["left", "right"] as const).flatMap((side) =>
    (["sidebar", "inset"] as const).flatMap((variant) =>
      [true, false].map((isOpen) => ({ direction, side, variant, isOpen })),
    ),
  ),
);

test.each(cases)(
  "the page lies beside a $variant sidebar on the $side in $direction, open: $isOpen",
  async ({ direction, side, variant, isOpen }) => {
    await page.viewport(1280, 600);
    await render(
      <ThemeProvider forcedTheme="light">
        <DensityProvider density="comfortable">
          <DirectionProvider direction={direction}>
            <div dir={direction}>
              <SidebarProvider defaultOpen={isOpen}>
                <Sidebar side={side} variant={variant} aria-label="Projects">
                  <SidebarContent />
                </Sidebar>
                <SidebarInset>Page</SidebarInset>
              </SidebarProvider>
            </div>
          </DirectionProvider>
        </DensityProvider>
      </ThemeProvider>,
    );
    const main = page.getByRole("main").element().getBoundingClientRect();
    const viewport = document.documentElement.clientWidth;
    // The panel leaves the screen when it collapses, and an inset page keeps a margin on every free edge.
    const margin = variant === "inset" ? 8 : 0;
    const panel = isOpen ? 256 : margin;
    expect({ left: main.left, right: viewport - main.right }).toEqual(
      side === "left" ? { left: panel, right: margin } : { left: margin, right: panel },
    );
  },
);
