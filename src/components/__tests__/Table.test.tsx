import type { ReactElement } from "react";
import { beforeEach, expect, onTestFinished, test } from "vitest";
import { render } from "vitest-browser-react";
import { commands, userEvent } from "vitest/browser";
import { contrast, minimumBoundaryContrast, paint, surfaceBehind } from "../../../.storybook/controlBoundary";
import { fitViewport, isSameColor, readPaintedPixels, tokenColor } from "../../../.storybook/paintedPixels";
import type { Density } from "../../density/types";
import type { ThemePreset } from "../../theme/types";
import { Button } from "../Button";
import { DensityProvider } from "../DensityProvider";
import { Marker, MarkerContent } from "../Marker";
import { Table, TableBody, TableCell, TableRow } from "../Table";
import { ThemeProvider } from "../ThemeProvider";
import { VirtualDataGridExample, fixture_gridFiles } from "../stories/fixtures";
import "../../../.storybook/preview.css";

beforeEach(fitViewport);

const rowNames = ["Plain", "Selected", "Checked", "Striped"] as const;

interface IFocusableRowsProps {
  theme?: "light" | "dark";
  preset?: ThemePreset;
  density?: Density;
}

function FocusableRows({ theme = "light", preset, density = "comfortable" }: IFocusableRowsProps): ReactElement {
  return (
    <ThemeProvider forcedTheme={theme} preset={preset}>
      <DensityProvider density={density}>
        <div className="bg-background text-foreground">
          <Button>Before</Button>
          <div className="w-64">
            <Table aria-label="Deployments" className="transition-none [&_tr]:transition-none">
              <TableBody>
                <TableRow tabIndex={0}>
                  <TableCell>Plain</TableCell>
                </TableRow>
                <TableRow tabIndex={0} aria-selected>
                  <TableCell>Selected</TableCell>
                </TableRow>
                <TableRow tabIndex={0} data-state="selected">
                  <TableCell>Checked</TableCell>
                </TableRow>
                <TableRow tabIndex={0} stripe="rgb(0, 144, 255)">
                  <TableCell>Striped</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </div>
        </div>
      </DensityProvider>
    </ThemeProvider>
  );
}

function focusedRow(): HTMLTableRowElement {
  const row = document.activeElement;
  if (!(row instanceof HTMLTableRowElement)) throw new Error("Expected a focused table row");
  return row;
}

/** How far the ring reaches outside the row; a scroll container clips anything above zero. */
function ringOutset(row: HTMLElement): number {
  const { outlineOffset, outlineWidth } = getComputedStyle(row);
  return Number.parseFloat(outlineOffset) + Number.parseFloat(outlineWidth);
}

const presets = ["devhost", "shadcn"] as const;
const themes = ["light", "dark"] as const;
const densities = ["compact", "comfortable", "desktop", "touch"] as const;
const appearances = presets.flatMap((preset) =>
  themes.flatMap((theme) => densities.map((density) => ({ preset, theme, density }))),
);

test.each(appearances)(
  "Tab draws a 3:1 focus ring inside each row in the $preset preset, $theme theme and $density density",
  async ({ preset, theme, density }) => {
    const screen = await render(<FocusableRows preset={preset} theme={theme} density={density} />);
    screen.getByRole("button", { name: "Before" }).element().focus();
    for (const name of rowNames) {
      await userEvent.keyboard("{Tab}");
      const row = focusedRow();
      expect(row).toHaveTextContent(name);
      const style = getComputedStyle(row);
      expect(style.outlineStyle).toBe("solid");
      expect(Number.parseFloat(style.outlineWidth)).toBeGreaterThanOrEqual(2);
      expect(ringOutset(row)).toBeLessThanOrEqual(0);
      const surface = paint(style.backgroundColor, surfaceBehind(row));
      expect(contrast(paint(style.outlineColor, surface), surface)).toBeGreaterThanOrEqual(minimumBoundaryContrast);
    }
  },
);

test("a pointer focuses a row without drawing the ring", async () => {
  const screen = await render(<FocusableRows />);
  await userEvent.click(screen.getByRole("cell", { name: "Plain" }));
  const row = focusedRow();
  expect(row).toHaveTextContent("Plain");
  expect(getComputedStyle(row).outlineStyle).toBe("none");
  await userEvent.keyboard("{Tab}");
  expect(focusedRow()).toHaveTextContent("Selected");
  expect(getComputedStyle(focusedRow()).outlineStyle).toBe("solid");
});

test("forced colors keep the whole ring inside the row", async () => {
  await commands.emulateForcedColors("active");
  onTestFinished(() => commands.emulateForcedColors(null));
  const screen = await render(<FocusableRows />);
  screen.getByRole("button", { name: "Before" }).element().focus();
  for (const name of rowNames) {
    await userEvent.keyboard("{Tab}");
    const row = focusedRow();
    expect(row).toHaveTextContent(name);
    const style = getComputedStyle(row);
    expect(style.outlineStyle).toBe("solid");
    expect(style.outlineWidth).toBe("2px");
    expect(ringOutset(row)).toBeLessThanOrEqual(0);
    const highlight = document.createElement("span");
    highlight.style.color = "Highlight";
    row.ownerDocument.body.append(highlight);
    expect(style.outlineColor).toBe(getComputedStyle(highlight).color);
    highlight.remove();
  }
});

test("Tab into a scrolled data grid shows the cursor row's whole ring below the sticky header", async () => {
  const screen = await render(
    <ThemeProvider forcedTheme="light">
      <VirtualDataGridExample files={fixture_gridFiles} width={720} cursor={{}} />
    </ThemeProvider>,
  );
  await userEvent.click(screen.getByText("File 3", { exact: true }));
  await userEvent.click(screen.getByRole("button", { name: "After grid" }));
  await commands.nativeWheel('[role="region"][aria-label="Files"]', 2000);
  const viewport = screen.getByRole("region", { name: "Files" }).element();
  await expect.poll(() => viewport.scrollTop).toBeGreaterThan(500);
  await userEvent.keyboard("{Shift>}{Tab}{/Shift}");
  const row = focusedRow();
  expect(row).toHaveTextContent("File 3");
  expect(getComputedStyle(row).outlineStyle).toBe("solid");
  const header = viewport.querySelector("thead");
  if (!header) throw new Error("Expected a sticky header");
  await expect
    .poll(() => row.getBoundingClientRect().top - header.getBoundingClientRect().bottom)
    .toBeGreaterThanOrEqual(-0.5);
  expect(row.getBoundingClientRect().bottom).toBeLessThanOrEqual(viewport.getBoundingClientRect().bottom);
});

/** The columns, counted from the row's leading edge, that show the colour, read at the row's middle. */
async function leadingColumns(row: HTMLElement, color: string): Promise<number[]> {
  const container = row.closest<HTMLElement>("[data-slot=table-container]")!;
  const pixelAt = await readPaintedPixels(container);
  const bounds = row.getBoundingClientRect();
  const y = bounds.top - container.getBoundingClientRect().top + bounds.height / 2;
  const expected = tokenColor(container, color);
  const isRightToLeft = getComputedStyle(row).direction === "rtl";
  return Array.from({ length: 12 }, (_, x) => x).filter((x) =>
    isSameColor(pixelAt(isRightToLeft ? bounds.width - x - 0.5 : x + 0.5, y), expected),
  );
}

// The Neutral dark preset gives the ring and the selection edge different colours, so each can be counted alone.
test.each(["ltr", "rtl"])(
  "a focused selected row keeps its selection edge and stripe beside the ring in %s",
  async (dir) => {
    const screen = await render(
      <ThemeProvider forcedTheme="dark" preset="shadcn">
        <div className="w-64 bg-background p-4 text-foreground">
          <Button>Before</Button>
          <Table aria-label="Deployments" dir={dir} className="transition-none [&_tr]:transition-none">
            <TableBody>
              <TableRow tabIndex={0} aria-selected>
                <TableCell className="ps-10">Selected</TableCell>
                <TableCell />
              </TableRow>
              <TableRow tabIndex={0} aria-selected stripe="rgb(0, 144, 255)">
                <TableCell className="ps-10">Both</TableCell>
                <TableCell />
              </TableRow>
            </TableBody>
          </Table>
        </div>
      </ThemeProvider>,
    );
    const selected = screen.getByRole("row", { name: "Selected" }).element() as HTMLElement;
    const both = screen.getByRole("row", { name: "Both" }).element() as HTMLElement;
    expect(await leadingColumns(selected, "var(--primary)")).toEqual([0, 1, 2]);
    expect(await leadingColumns(both, "rgb(0, 144, 255)")).toEqual([3, 4, 5, 6]);
    screen.getByRole("button", { name: "Before" }).element().focus();
    await userEvent.keyboard("{Tab}");
    expect(focusedRow()).toBe(selected);
    expect(await leadingColumns(selected, "var(--primary)")).toEqual([2, 3, 4]);
    await userEvent.keyboard("{Tab}");
    expect(focusedRow()).toBe(both);
    // Both cues stay visible in the space they take without the ring, so neither reaches further under the text.
    expect(await leadingColumns(both, "var(--primary)")).toEqual([2, 3]);
    expect(await leadingColumns(both, "rgb(0, 144, 255)")).toEqual([4, 5, 6]);
  },
);

test("forced colors paint the ring over a pinned column and a whole outline on a flush Marker", async () => {
  await commands.emulateForcedColors("active");
  onTestFinished(() => commands.emulateForcedColors(null));
  const screen = await render(
    <ThemeProvider forcedTheme="light">
      <div className="w-64 bg-background p-4">
        <Button>Before</Button>
        <Table aria-label="Deployments" className="w-[690px] table-fixed [&_tr]:transition-none">
          <TableBody>
            <TableRow tabIndex={0}>
              <TableCell className="sticky start-0 w-40 bg-background">Pinned</TableCell>
              <TableCell className="bg-background">Live</TableCell>
            </TableRow>
          </TableBody>
        </Table>
        <div role="group" aria-label="Timeline" className="overflow-hidden">
          <Marker render={<button type="button" />}>
            <MarkerContent>Revert change</MarkerContent>
          </Marker>
        </div>
      </div>
    </ThemeProvider>,
  );
  screen.getByRole("button", { name: "Before" }).element().focus();
  await userEvent.keyboard("{Tab}");
  const row = focusedRow();
  const container = row.closest<HTMLElement>("[data-slot=table-container]")!;
  container.scrollLeft = 95;
  const rowPixels = await readPaintedPixels(container);
  const highlight = tokenColor(container, "Highlight");
  const bottom = row.getBoundingClientRect().bottom - container.getBoundingClientRect().top;
  const depths = [0.5, 1.5, 2.5];
  // The pinned cell and the ordinary one beyond it.
  for (const x of [100, 200]) {
    expect(depths.some((depth) => isSameColor(rowPixels(x, depth), highlight))).toBe(true);
    expect(depths.some((depth) => isSameColor(rowPixels(x, bottom - depth), highlight))).toBe(true);
  }
  await userEvent.keyboard("{Tab}");
  const button = screen.getByRole("button", { name: "Revert change" }).element();
  expect(document.activeElement).toBe(button);
  const group = screen.getByRole("group", { name: "Timeline" }).element() as HTMLElement;
  const markerPixels = await readPaintedPixels(group);
  const { width, height } = group.getBoundingClientRect();
  const isRing = (x: number, y: number): boolean => isSameColor(markerPixels(x, y), highlight);
  expect(depths.some((depth) => isRing(width / 2, depth))).toBe(true);
  expect(depths.some((depth) => isRing(width / 2, height - depth))).toBe(true);
  // Highlight may be translucent, so the sides are read above the text.
  expect(depths.some((depth) => isRing(depth, 3.5))).toBe(true);
  expect(depths.some((depth) => isRing(width - depth, 3.5))).toBe(true);
});
