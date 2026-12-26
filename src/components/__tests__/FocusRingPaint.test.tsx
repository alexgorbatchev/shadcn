import type { ReactElement } from "react";
import { beforeEach, expect, test } from "vitest";
import { render } from "vitest-browser-react";
import { fitViewport, isSameColor, readPaintedPixels, tokenColor } from "../../../.storybook/paintedPixels";
import type { FocusRing } from "../../theme/types";
import { Marker, MarkerContent } from "../Marker";
import { Table, TableBody, TableCell, TableRow } from "../Table";
import { ThemeProvider } from "../ThemeProvider";
import "../../../.storybook/preview.css";

beforeEach(fitViewport);

type Direction = "ltr" | "rtl";
/** How a consumer pins the first column: with a z-index, without one, or with an inline style. */
type Pin = "stacked" | "unstacked" | "inline";

/** The first row, a middle one, and the last, which has no bottom border. */
const rowNames = ["Gateway", "Worker", "Scheduler"] as const;
const directions = ["ltr", "rtl"] as const;
const pins = ["stacked", "unstacked", "inline"] as const;
const modes = [
  { focusRing: "quiet", line: 1 },
  { focusRing: "bold", line: 2 },
] as const;
const pinClasses: Record<Pin, string> = {
  stacked: "sticky start-0 z-10 w-40 bg-background",
  unstacked: "sticky start-0 w-40 bg-background",
  inline: "w-40 bg-background",
};

interface IPinnedRowsProps {
  dir: Direction;
  focusRing: FocusRing;
  pin: Pin;
}

function PinnedRows({ dir, focusRing, pin }: IPinnedRowsProps): ReactElement {
  return (
    <ThemeProvider forcedTheme="light" focusRing={focusRing}>
      <div className="w-96 bg-background p-4 text-foreground">
        <Table
          aria-label="Deployments"
          dir={dir}
          className="w-[690px] table-fixed transition-none [&_tr]:transition-none"
        >
          <TableBody>
            {rowNames.map((name) => (
              <TableRow key={name} tabIndex={0} aria-label={name}>
                <TableCell
                  className={pinClasses[pin]}
                  style={pin === "inline" ? { position: "sticky", insetInlineStart: 0 } : undefined}
                >
                  {name}
                </TableCell>
                <TableCell>Live</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </ThemeProvider>
  );
}

function focusVisibly(element: HTMLElement): void {
  element.focus({ focusVisible: true } as FocusOptions);
  expect(element.matches(":focus-visible")).toBe(true);
}

test.each(
  modes.flatMap((mode) =>
    pins.flatMap((pin) => directions.flatMap((dir) => rowNames.map((name) => ({ ...mode, pin, dir, name })))),
  ),
)(
  "a $focusRing ring runs unbroken over a scrolled $pin pinned column on $name in $dir",
  async ({ focusRing, line, pin, dir, name }) => {
    const screen = await render(<PinnedRows dir={dir} focusRing={focusRing} pin={pin} />);
    const row = screen.getByRole("row", { name }).element() as HTMLTableRowElement;
    const container = row.closest<HTMLElement>("[data-slot=table-container]")!;
    container.scrollLeft = dir === "rtl" ? -95 : 95;
    focusVisibly(row);
    const view = container.getBoundingClientRect();
    const bounds = row.getBoundingClientRect();
    const pixelAt = await readPaintedPixels(container);
    const ring = tokenColor(container, "var(--focus-color)");
    const reach = (offset: number): number => (dir === "rtl" ? view.width - offset : offset);
    // The focus-coloured pixels near the row's top and bottom edges, away from its text.
    const linesAt = (x: number): number[] =>
      Array.from({ length: Math.round(bounds.height) + 2 }, (_, index) => index - 1)
        .filter((y) => (y < 4 || y > bounds.height - 5) && bounds.top + y >= view.top && bounds.top + y < view.bottom)
        .filter((y) => isSameColor(pixelAt(x, Math.round(bounds.top - view.top) + y + 0.5), ring));
    const besidePinned = linesAt(reach(view.width - 20));
    expect(besidePinned).toHaveLength(2 * line);
    expect(linesAt(reach(80))).toEqual(besidePinned);
  },
);

test.each(directions)("a clipping container shows a Marker's whole outline in %s", async (dir) => {
  const screen = await render(
    <ThemeProvider forcedTheme="light">
      <div className="bg-background p-4">
        <div dir={dir} aria-label="Timeline" role="group" className="w-60 overflow-hidden bg-background">
          <Marker render={<button type="button" />}>
            <MarkerContent>Revert change</MarkerContent>
          </Marker>
        </div>
      </div>
    </ThemeProvider>,
  );
  const container = screen.getByRole("group", { name: "Timeline" }).element() as HTMLElement;
  focusVisibly(screen.getByRole("button", { name: "Revert change" }).element() as HTMLElement);
  const pixelAt = await readPaintedPixels(container);
  const ring = tokenColor(container, "var(--focus-color)");
  const { width, height } = container.getBoundingClientRect();
  const isRing = (x: number, y: number): boolean => isSameColor(pixelAt(x, y), ring);
  const middle = dir === "rtl" ? 20 : width - 20;
  expect(isRing(middle, 0.5)).toBe(true);
  expect(isRing(0.5, height / 2)).toBe(true);
  expect(isRing(width - 0.5, height / 2)).toBe(true);
  // A fractional height snaps to either of the last two pixel rows.
  expect([0.5, 1.5].some((depth) => isRing(middle, height - depth))).toBe(true);
});

test("a stretched link still covers the whole row when the row has focus", async () => {
  const screen = await render(
    <ThemeProvider forcedTheme="light">
      <Table aria-label="Deployments" layout="fixed">
        <TableBody>
          <TableRow tabIndex={0} aria-label="Gateway" className="relative">
            <TableCell>
              <a href="#gateway" className="after:absolute after:inset-0">
                Gateway
              </a>
            </TableCell>
            <TableCell>Live</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </ThemeProvider>,
  );
  const row = screen.getByRole("row", { name: "Gateway" }).element() as HTMLTableRowElement;
  const link = screen.getByRole("link", { name: "Gateway" }).element();
  focusVisibly(row);
  const bounds = row.getBoundingClientRect();
  for (const fraction of [0.25, 0.75])
    expect(document.elementFromPoint(bounds.left + bounds.width * fraction, bounds.top + bounds.height / 2)).toBe(link);
});
