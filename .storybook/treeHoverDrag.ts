import type { BrowserCommand } from "vitest/node";

interface ITreeHoverDragState {
  /** The hovered row's `aria-expanded` after the hold. */
  expanded: string | null;
  /** The text of the hovered row's accessible description after the hold. */
  description: string;
  /** Whether a drop indicator line was drawn during the hold. */
  hasIndicator: boolean;
}

/**
 * Holds a real HTML drag over the middle of one row for `holdMs`, reports what the row shows, then drops on another row
 * or, with `endName` null, ends the drag over nothing with Escape.
 */
export const treeHoverDrag: BrowserCommand<
  [sourceName: string, hoverName: string, holdMs: number, endName: string | null],
  ITreeHoverDragState
> = async (context, sourceName, hoverName, holdMs, endName): Promise<ITreeHoverDragState> => {
  const row = (name: string) => context.iframe.getByRole("treeitem", { name, exact: true });
  const start = await row(sourceName).boundingBox();
  const hover = await row(hoverName).boundingBox();
  if (!start || !hover) throw new Error("Tree drag requires visible rows.");
  await context.page.mouse.move(start.x + start.width / 2, start.y + start.height / 2);
  await context.page.mouse.down();
  let state: ITreeHoverDragState;
  try {
    await context.page.mouse.move(start.x + start.width / 2 + 8, start.y + start.height / 2, { steps: 2 });
    await context.page.mouse.move(hover.x + hover.width / 2, hover.y + hover.height / 2, { steps: 5 });
    // Chromium sends dragover while the pointer rests, which keeps the target current through the hold.
    const deadline = Date.now() + holdMs;
    while (Date.now() < deadline) {
      await context.page.mouse.move(hover.x + hover.width / 2 + 1, hover.y + hover.height / 2);
      await context.page.mouse.move(hover.x + hover.width / 2, hover.y + hover.height / 2);
      await context.page.waitForTimeout(50);
    }
    const hovered = row(hoverName);
    state = {
      expanded: await hovered.getAttribute("aria-expanded"),
      description: await hovered.evaluate((element) =>
        (element.getAttribute("aria-describedby") ?? "")
          .split(" ")
          .map((id) => element.ownerDocument.getElementById(id)?.textContent ?? "")
          .join(" ")
          .trim(),
      ),
      hasIndicator: (await context.iframe.locator('[data-slot="tree-drop-indicator"]').count()) > 0,
    };
    if (endName) {
      const end = await row(endName).boundingBox();
      if (!end) throw new Error("Tree drag requires a visible drop row.");
      await context.page.mouse.move(end.x + end.width / 2, end.y + end.height / 2, { steps: 5 });
    } else {
      await context.page.keyboard.press("Escape");
    }
  } finally {
    await context.page.mouse.up();
  }
  return state;
};

declare module "vitest/browser" {
  interface BrowserCommands {
    treeHoverDrag: (
      sourceName: string,
      hoverName: string,
      holdMs: number,
      endName: string | null,
    ) => Promise<ITreeHoverDragState>;
  }
}
