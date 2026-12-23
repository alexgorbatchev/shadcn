/** Widths in CSS pixels, as laid out at the current density. */
export interface IToolbarMetrics {
  /** Space inside the toolbar's padding. */
  available: number;
  /** One tool; the overflow button is the same size. */
  tool: number;
  /** Space between neighbours in the toolbar and in its groups. */
  gap: number;
  /** A separator with its margins. */
  separator: number;
}

/**
 * How many leading tools fit on one line. When some do not, room is kept for a separator and the overflow button that
 * lists the rest. At least one tool always stays.
 */
export function getFittingToolCount(groupSizes: readonly number[], metrics: IToolbarMetrics): number {
  const { available, tool, gap, separator } = metrics;
  const total = groupSizes.reduce((sum, size) => sum + size, 0);
  const divider = separator + 2 * gap;

  let width = 0;
  let count = 0;
  let fitting = 1;
  for (const [groupIndex, size] of groupSizes.entries()) {
    if (groupIndex > 0) width += divider;
    for (let index = 0; index < size; index += 1) {
      if (index > 0) width += gap;
      width += tool;
      count += 1;
      const needed = count === total ? width : width + divider + tool;
      // Half a pixel absorbs the rounding of fractional layout widths.
      if (needed <= available + 0.5) fitting = count;
    }
  }
  return fitting;
}
