import { CopyIcon } from "lucide-react";
import { expect, test } from "@alexgorbatchev/bun-browser-test/runtime";
import { render } from "@alexgorbatchev/bun-browser-test/react";
import type { Density } from "../../density/types";
import { Button } from "../Button";
import { DensityProvider } from "../DensityProvider";
import { ThemeProvider } from "../ThemeProvider";
import { Toggle } from "../Toggle";
import "../../../.storybook/preview.css";

const DENSITIES: readonly Density[] = ["compact", "comfortable", "desktop", "touch"];

test.each(DENSITIES)("a control's icon side keeps up with its text side in %s density", async (density) => {
  const screen = await render(
    <ThemeProvider forcedTheme="light">
      <DensityProvider density={density}>
        <Button variant="outline">
          <CopyIcon data-icon="inline-start" />
          Copy link
        </Button>
        <Button variant="outline" size="sm">
          <CopyIcon data-icon="inline-start" />
          Copy code
        </Button>
        <Button variant="outline">
          Next page
          <CopyIcon data-icon="inline-end" />
        </Button>
        <Toggle variant="outline" size="sm">
          <CopyIcon data-icon="inline-start" />
          Pin panel
        </Toggle>
      </DensityProvider>
    </ThemeProvider>,
  );
  for (const name of ["Copy link", "Copy code", "Next page", "Pin panel"]) {
    const { paddingLeft, paddingRight } = getComputedStyle(screen.getByRole("button", { name }).element());
    expect(Math.abs(parseFloat(paddingLeft) - parseFloat(paddingRight)), name).toBeLessThanOrEqual(4);
  }
});
