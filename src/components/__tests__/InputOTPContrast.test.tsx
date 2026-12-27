import { expect, test } from "@alexgorbatchev/bun-browser-test/runtime";
import { render } from "@alexgorbatchev/bun-browser-test/react";
import { contrast, paint, surfaceBehind } from "../../../.storybook/controlBoundary";
import { THEME_PRESETS } from "../../theme/constants";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "../input-otp";
import { ThemeProvider } from "../ThemeProvider";
import "../../../.storybook/preview.css";

const appearances = THEME_PRESETS.flatMap(({ value: preset }) =>
  (["light", "dark"] as const).map((theme) => ({ preset, theme })),
);

// axe reports text of one character as incomplete, so the contrast suite cannot fail on a digit that is hard to read.
test.each(appearances)("a digit is readable in the $preset preset and $theme theme", async ({ preset, theme }) => {
  const screen = await render(
    <ThemeProvider forcedTheme={theme} preset={preset}>
      <div className="bg-background">
        <InputOTP maxLength={1} aria-label="Code" defaultValue="7">
          <InputOTPGroup>
            <InputOTPSlot index={0} />
          </InputOTPGroup>
        </InputOTP>
      </div>
    </ThemeProvider>,
  );
  const digit = screen.getByText("7", { exact: true }).element();
  const surface = surfaceBehind(digit);
  expect(contrast(paint(getComputedStyle(digit).color, surface), surface)).toBeGreaterThanOrEqual(4.5);
});
