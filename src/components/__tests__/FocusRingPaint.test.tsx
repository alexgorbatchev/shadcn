import type { ReactElement } from "react";
import { beforeEach, expect, test } from "vitest";
import { render } from "vitest-browser-react";
import { fitViewport, isSameColor, readPaintedPixels, tokenColor } from "../../../.storybook/paintedPixels";
import type { Density } from "../../density/types";
import type { ThemePreset } from "../../theme/types";
import { DensityProvider } from "../DensityProvider";
import { Marker, MarkerContent } from "../Marker";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../Table";
import { ThemeProvider } from "../ThemeProvider";
import "../../../.storybook/preview.css";

beforeEach(fitViewport);

type Direction = "ltr" | "rtl";

interface IAppearance {
  preset: ThemePreset;
  theme: "light" | "dark";
  density: Density;
}

interface IPinnedRowsProps extends IAppearance {
  dir: Direction;
  width: number;
  isPinned?: boolean;
}

const stripeColor = "rgb(0, 144, 255)";

function PinnedRows({ preset, theme, density, dir, width, isPinned = true }: IPinnedRowsProps): ReactElement {
  const pinned = isPinned ? "sticky start-0 z-10 w-40 bg-background" : "w-40";
  const cellClass = isPinned ? "bg-background" : undefined;
  return (
    <ThemeProvider forcedTheme={theme} preset={preset}>
      <DensityProvider density={density}>
        <div className="bg-background p-4 text-foreground">
          <div style={{ width }}>
            <Table
              aria-label="Deployments"
              dir={dir}
              className="w-[690px] table-fixed transition-none [&_tr]:transition-none"
            >
              <TableBody>
                {["Gateway", "Worker", "Scheduler"].map((name) => (
                  <TableRow key={name} tabIndex={0} aria-label={name}>
                    <TableCell className={pinned}>{name}</TableCell>
                    <TableCell className={cellClass}>Live</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>
      </DensityProvider>
    </ThemeProvider>
  );
}

function focusVisibly(element: HTMLElement): void {
  element.focus({ focusVisible: true } as FocusOptions);
  expect(element.matches(":focus-visible")).toBe(true);
}

/** The pixel rows in one column that are ring-coloured, from a pixel above the row to a pixel below it. */
async function ringRows(row: HTMLElement, container: HTMLElement, x: number): Promise<number[]> {
  const pixelAt = await readPaintedPixels(container);
  const ring = tokenColor(container, "var(--ring)");
  const view = container.getBoundingClientRect();
  const { top, bottom } = row.getBoundingClientRect();
  const first = Math.max(Math.round(top) - 1, Math.ceil(view.top));
  const last = Math.min(Math.round(bottom), Math.ceil(view.bottom) - 1);
  return Array.from({ length: last - first + 1 }, (_, index) => first + index)
    .filter((y) => isSameColor(pixelAt(x, y - view.top + 0.5), ring))
    .map((y) => y - Math.round(top));
}

/**
 * The ring is at least two pixels thick at the row's top and bottom, and lies inside the row. A collapsed border can set
 * a cell's part of it one pixel further in than the row's own.
 */
async function expectWholeRing(row: HTMLElement, container: HTMLElement, x: number): Promise<void> {
  const { top, bottom } = row.getBoundingClientRect();
  const height = Math.round(bottom) - Math.round(top);
  const painted = await ringRows(row, container, x);
  const upper = painted.filter((y) => y >= 0 && y <= 2);
  const lower = painted.filter((y) => y >= height - 3 && y <= height);
  expect(upper.length).toBeGreaterThanOrEqual(2);
  expect(lower.length).toBeGreaterThanOrEqual(2);
  expect([...upper, ...lower]).toEqual(painted);
}

const presets = ["devhost", "shadcn"] as const;
const themes = ["light", "dark"] as const;
const densities = ["compact", "comfortable", "desktop", "touch"] as const;
const directions = ["ltr", "rtl"] as const;
const appearances = presets.flatMap((preset) =>
  themes.flatMap((theme) => densities.map((density) => ({ preset, theme, density }))),
);
const pinnedCases = appearances.flatMap((appearance) =>
  directions.flatMap((dir) => [365, 150].map((width) => ({ ...appearance, dir, width }))),
);
const reference: IAppearance = { preset: "devhost", theme: "light", density: "comfortable" };

test.each(pinnedCases)(
  "the ring paints over a pinned column in $preset $theme $density $dir at $width px",
  async (appearance) => {
    const screen = await render(<PinnedRows {...appearance} />);
    const row = screen.getByRole("row", { name: "Worker" }).element() as HTMLTableRowElement;
    const container = row.closest<HTMLElement>("[data-slot=table-container]")!;
    focusVisibly(row);
    container.scrollLeft = appearance.dir === "rtl" ? -95 : 95;
    const pinnedCell = row.cells[0]!.getBoundingClientRect();
    const view = container.getBoundingClientRect();
    // The pinned cell stays at the reading edge; its middle and, where the viewport is wider, the cell beyond it.
    const middle = (Math.max(pinnedCell.left, view.left) + Math.min(pinnedCell.right, view.right)) / 2 - view.left;
    const farEdge = appearance.dir === "rtl" ? 6 : view.width - 6;
    for (const x of [middle, farEdge]) {
      await expectWholeRing(row, container, x);
    }
  },
);

// The devhost ring is magenta, which no text antialiases to, so the whole table can be searched for it.
test.each([true, false])("no part of the ring leaves the row when the column is pinned: %s", async (isPinned) => {
  const screen = await render(<PinnedRows {...reference} dir="ltr" width={365} isPinned={isPinned} />);
  const row = screen.getByRole("row", { name: "Worker" }).element() as HTMLTableRowElement;
  const container = row.closest<HTMLElement>("[data-slot=table-container]")!;
  focusVisibly(row);
  const pixelAt = await readPaintedPixels(container);
  const ring = tokenColor(container, "var(--ring)");
  const view = container.getBoundingClientRect();
  const { top, bottom } = row.getBoundingClientRect();
  const painted = Array.from({ length: Math.ceil(view.height) }, (_, y) => y).filter((y) =>
    [1, view.width / 4, view.width - 1].some((x) => isSameColor(pixelAt(x, y + 0.5), ring)),
  );
  expect(painted[0]).toBe(Math.round(top - view.top));
  expect(painted.at(-1)).toBe(Math.round(bottom - view.top) - 1);
});

interface IEdgeRowsProps {
  hasHeader: boolean;
  isTruncated: boolean;
}

function EdgeRows({ hasHeader, isTruncated }: IEdgeRowsProps): ReactElement {
  return (
    <ThemeProvider forcedTheme="light">
      <div className="w-64 bg-background p-4">
        <Table aria-label="Deployments" layout="fixed" className="transition-none [&_tr]:transition-none">
          {hasHeader && (
            <TableHeader>
              <TableRow>
                <TableHead>Service</TableHead>
              </TableRow>
            </TableHeader>
          )}
          <TableBody>
            <TableRow tabIndex={0} aria-label="Gateway">
              <TableCell truncate={isTruncated} className="sticky start-0 z-10 bg-background">
                Gateway
              </TableCell>
              <TableCell truncate={isTruncated}>Live</TableCell>
              <TableCell className="hidden">Hidden</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </div>
    </ThemeProvider>
  );
}

test.each([
  { hasHeader: false, isTruncated: false },
  { hasHeader: false, isTruncated: true },
  { hasHeader: true, isTruncated: false },
  { hasHeader: true, isTruncated: true },
])(
  "the ring is whole on a first row beside a hidden last column, header: $hasHeader, truncated: $isTruncated",
  async (props) => {
    const screen = await render(<EdgeRows {...props} />);
    const row = screen.getByRole("row", { name: "Gateway" }).element() as HTMLTableRowElement;
    const container = row.closest<HTMLElement>("[data-slot=table-container]")!;
    focusVisibly(row);
    const view = container.getBoundingClientRect();
    for (const x of [view.width / 4, (view.width * 3) / 4]) await expectWholeRing(row, container, x);
    const pixelAt = await readPaintedPixels(container);
    const ring = tokenColor(container, "var(--ring)");
    const bounds = row.getBoundingClientRect();
    const middle = bounds.top - view.top + bounds.height / 2;
    for (const x of [0.5, 1.5, view.width - 1.5, view.width - 0.5])
      expect(isSameColor(pixelAt(x, middle), ring)).toBe(true);
  },
);

test.each(directions)("a column pinned at the reading end draws the ring's end edge in %s", async (dir) => {
  const screen = await render(
    <ThemeProvider forcedTheme="light">
      <div className="w-64 bg-background p-4">
        <Table aria-label="Deployments" dir={dir} className="w-[690px] table-fixed [&_tr]:transition-none">
          <TableBody>
            <TableRow tabIndex={0} aria-label="Gateway">
              <TableCell>Gateway</TableCell>
              <TableCell className="sticky end-0 z-10 w-20 bg-background">Live</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </div>
    </ThemeProvider>,
  );
  const row = screen.getByRole("row", { name: "Gateway" }).element() as HTMLTableRowElement;
  const container = row.closest<HTMLElement>("[data-slot=table-container]")!;
  focusVisibly(row);
  container.scrollLeft = 0;
  expect(getComputedStyle(row.cells[1]!).position).toBe("sticky");
  const { width } = container.getBoundingClientRect();
  const pixelAt = await readPaintedPixels(container);
  const ring = tokenColor(container, "var(--ring)");
  const middle = row.getBoundingClientRect().height / 2;
  for (const x of dir === "rtl" ? [0.5, 1.5] : [width - 1.5, width - 0.5])
    expect(isSameColor(pixelAt(x, middle), ring)).toBe(true);
  await expectWholeRing(row, container, dir === "rtl" ? 10 : width - 10);
});

test.each([true, false])("focus moves no row or cell when the column is pinned: %s", async (isPinned) => {
  const screen = await render(<PinnedRows {...reference} dir="ltr" width={365} isPinned={isPinned} />);
  const row = screen.getByRole("row", { name: "Worker" }).element() as HTMLTableRowElement;
  const container = row.closest<HTMLElement>("[data-slot=table-container]")!;
  const measure = (): number[] =>
    [container, ...container.querySelectorAll("tr, td")].flatMap((element) => {
      const { left, top, width, height } = element.getBoundingClientRect();
      return [left, top, width, height];
    });
  const before = measure();
  const overflow = [container.scrollWidth, container.scrollHeight];
  focusVisibly(row);
  measure().forEach((value, index) => expect(value).toBeCloseTo(before[index] ?? Number.NaN, 1));
  expect([container.scrollWidth, container.scrollHeight]).toEqual(overflow);
});

test.each(appearances)(
  "a focused striped row keeps its whole stripe beside the ring in $preset $theme $density",
  async ({ preset, theme, density }) => {
    const screen = await render(
      <ThemeProvider forcedTheme={theme} preset={preset}>
        <DensityProvider density={density}>
          <div className="w-64 bg-background p-4">
            <Table aria-label="Deployments">
              <TableBody>
                <TableRow tabIndex={0} aria-label="Striped" stripe={stripeColor}>
                  <TableCell className="ps-8">Striped</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </div>
        </DensityProvider>
      </ThemeProvider>,
    );
    const row = screen.getByRole("row", { name: "Striped" }).element() as HTMLElement;
    const container = row.closest<HTMLElement>("[data-slot=table-container]")!;
    const stripe = tokenColor(container, stripeColor);
    const stripeColumns = async (): Promise<number[]> => {
      const pixelAt = await readPaintedPixels(container);
      const y = row.getBoundingClientRect().height / 2;
      return [0, 1, 2, 3, 4, 5, 6, 7, 8].filter((x) => isSameColor(pixelAt(x + 0.5, y), stripe));
    };
    expect(await stripeColumns()).toEqual([0, 1, 2, 3]);
    focusVisibly(row);
    expect(await stripeColumns()).toEqual([2, 3, 4, 5]);
  },
);

const markerCases = appearances.flatMap((appearance) => directions.map((dir) => ({ ...appearance, dir })));

test.each(markerCases)(
  "a Marker flush with a clipping container shows its whole outline in $preset $theme $density $dir",
  async ({ preset, theme, density, dir }) => {
    const screen = await render(
      <ThemeProvider forcedTheme={theme} preset={preset}>
        <DensityProvider density={density}>
          <div className="bg-background p-4">
            <div dir={dir} aria-label="Timeline" role="group" className="w-60 overflow-hidden bg-background">
              <Marker render={<button type="button" />}>
                <MarkerContent>Revert change</MarkerContent>
              </Marker>
            </div>
          </div>
        </DensityProvider>
      </ThemeProvider>,
    );
    const container = screen.getByRole("group", { name: "Timeline" }).element() as HTMLElement;
    const button = screen.getByRole("button", { name: "Revert change" }).element() as HTMLElement;
    const before = button.getBoundingClientRect();
    focusVisibly(button);
    expect(button.getBoundingClientRect()).toEqual(before);
    const pixelAt = await readPaintedPixels(container);
    const ring = tokenColor(container, "var(--ring)");
    const { width, height } = container.getBoundingClientRect();
    const isRing = (x: number, y: number): boolean => isSameColor(pixelAt(x, y), ring);
    expect(isRing(width / 2, 0.5)).toBe(true);
    expect(isRing(0.5, height / 2)).toBe(true);
    expect(isRing(width - 0.5, height / 2)).toBe(true);
    // A fractional height snaps to either of the last two pixel rows.
    expect([0.5, 1.5].some((depth) => isRing(width / 2, height - depth))).toBe(true);
  },
);
