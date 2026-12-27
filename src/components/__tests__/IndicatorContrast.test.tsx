import { expect, test } from "@alexgorbatchev/bun-browser-test/runtime";
import { render } from "@alexgorbatchev/bun-browser-test/react";
import {
  boundaryContrast,
  contrast,
  minimumBoundaryContrast,
  paint,
  surfaceBehind,
} from "../../../.storybook/controlBoundary";
import "../../../.storybook/preview.css";
import { THEME_PRESETS } from "../../theme/constants";
import { Button } from "../Button";
import { ColorPicker } from "../color-picker/ColorPicker";
import { Kbd } from "../Kbd";
import { Meter, MeterIndicator, MeterTrack } from "../Meter";
import { Progress } from "../Progress";
import { Slider } from "../Slider";
import { ThemeProvider } from "../ThemeProvider";
import { ContextDisplayRing } from "../assistant-ui/elements/ContextDisplayRing";
import { DiffViewer } from "../assistant-ui/elements/DiffViewer";
import { ShareMeter } from "../assistant-ui/elements/ShareMeter";

const modes = THEME_PRESETS.flatMap(({ value }) =>
  (["light", "dark"] as const).map((theme) => [value, theme] as const),
);
const tones = ["primary", "destructive", "success", "warning", "muted"] as const;

test.each(modes)("the color picker's opacity track has a visible boundary in %s, %s", async (preset, theme) => {
  const screen = await render(
    <ThemeProvider preset={preset} forcedTheme={theme}>
      <div className="bg-background">
        <ColorPicker label="Accent" defaultValue="#ffffff00" alpha />
      </div>
    </ThemeProvider>,
  );
  const track = screen.getByRole("slider", { name: "Alpha" }).element().parentElement!;
  expect(boundaryContrast(track)).toBeGreaterThanOrEqual(minimumBoundaryContrast);
});

test.each(modes)("tracks and their values both stand out in %s, %s", async (preset, theme) => {
  const screen = await render(
    <ThemeProvider preset={preset} forcedTheme={theme}>
      <div className="bg-background" data-testid="indicators">
        <Slider defaultValue={[25, 75]} getAriaLabel={(index) => (index === 0 ? "Minimum" : "Maximum")} />
        {tones.map((tone) => (
          <Progress key={tone} tone={tone} value={56} aria-label={tone} />
        ))}
        {tones.map((tone) => (
          <ShareMeter key={tone} tone={tone} percentage={60} label={tone} />
        ))}
        {(["default", "destructive"] as const).map((tone) => (
          <Meter key={tone} value={50} tone={tone} aria-label={tone}>
            <MeterTrack>
              <MeterIndicator />
            </MeterTrack>
          </Meter>
        ))}
        {[20, 70, 90].map((totalTokens) => (
          <ContextDisplayRing key={totalTokens} modelContextWindow={100} usage={{ totalTokens }} />
        ))}
      </div>
    </ThemeProvider>,
  );
  const container = screen.getByTestId("indicators").element();
  const tracks = container.querySelectorAll(
    "[data-slot=progress-track], [data-slot=meter-track], [data-slot=slider-track]",
  );
  const rings = container.querySelectorAll("svg:has(> circle[stroke-dasharray])");
  expect(tracks).toHaveLength(13);
  expect(rings).toHaveLength(3);
  const failures: string[] = [];
  for (const element of [...tracks, ...rings]) {
    const isRing = element instanceof SVGElement;
    const track = isRing ? element.firstElementChild : element;
    const fill = element.lastElementChild;
    if (!track || !fill) throw new Error("Missing track or value");
    const surface = surfaceBehind(track);
    const property = isRing ? "stroke" : "backgroundColor";
    const empty = paint(getComputedStyle(track)[property], surface);
    const value = paint(getComputedStyle(fill)[property], empty);
    const name = element.closest("[aria-label]")?.getAttribute("aria-label") ?? element.getAttribute("data-slot");
    for (const [part, ratio] of [
      ["track", contrast(empty, surface)],
      ["value", contrast(value, empty)],
    ] as const) {
      if (ratio < minimumBoundaryContrast) failures.push(`${name} ${part}: ${ratio.toFixed(3)}`);
    }
  }
  expect(failures).toEqual([]);
});

// Single characters can be missed by the automated text scan.
test.each(modes)("shortcut keys and diff line numbers are legible in %s, %s", async (preset, theme) => {
  const screen = await render(
    <ThemeProvider preset={preset} forcedTheme={theme}>
      <div className="bg-background" data-testid="labels">
        {(["default", "success", "warning"] as const).map((variant) => (
          <Button key={variant} variant={variant}>
            Post <Kbd>P</Kbd>
          </Button>
        ))}
        {(["default", "muted"] as const).flatMap((variant) =>
          (["unified", "split"] as const).map((viewMode) => (
            <DiffViewer
              key={variant + viewMode}
              viewMode={viewMode}
              variant={variant}
              copyable={false}
              oldFile={{ name: "a.txt", content: "shared\nold\n" }}
              newFile={{ name: "a.txt", content: "shared\nnew\n" }}
            />
          )),
        )}
      </div>
    </ThemeProvider>,
  );
  const container = screen.getByTestId("labels").element();
  const labels = [...container.querySelectorAll("kbd, [data-slot=diff-viewer-line-number]")].filter(
    (label) => label.textContent,
  );
  expect(labels).toHaveLength(17);
  for (const label of labels) {
    const style = getComputedStyle(label);
    const surface = paint(style.backgroundColor, surfaceBehind(label));
    expect(
      contrast(paint(style.color, surface), surface),
      `${label.getAttribute("data-slot")} ${label.textContent}`,
    ).toBeGreaterThanOrEqual(4.5);
  }
});
