import type { IToolbarOverflow } from "./types.js";

/** Layout positions are fractional, so an exact comparison would move a control that fits. */
const TOLERANCE = 0.5;

/** The toolbar's controls and separators in order, with the contents of a group in place of the group. */
function getLeaves(container: Element, menuSlot: Element): Element[] {
  return [...container.children].flatMap((child) => {
    if (child === menuSlot) return [];
    return child.querySelector("[data-overflow-part]") ? getLeaves(child, menuSlot) : [child];
  });
}

function isPart(element: Element, part: string): element is HTMLElement {
  return element.getAttribute("data-overflow-part") === part;
}

function doFit(toolbar: Element, elements: readonly Element[]): boolean {
  const style = getComputedStyle(toolbar);
  const box = toolbar.getBoundingClientRect();
  const left = box.left + parseFloat(style.borderLeftWidth) + parseFloat(style.paddingLeft) - TOLERANCE;
  const right = box.right - parseFloat(style.borderRightWidth) - parseFloat(style.paddingRight) + TOLERANCE;
  return elements.every((element) => {
    const rect = element.getBoundingClientRect();
    if (rect.width === 0 || (rect.left >= left && rect.right <= right)) return true;
    // Text for screen readers and other elements out of the flow take no room.
    const { position } = getComputedStyle(element);
    return position === "absolute" || position === "fixed";
  });
}

/** Hides the groups and separators that the hidden controls leave without content. */
function hideLooseParts(groups: readonly HTMLElement[], leaves: readonly Element[], menuSlot: Element): void {
  for (const group of groups) group.hidden = getLeaves(group, menuSlot).every((leaf) => leaf.hasAttribute("hidden"));
  let hasContent = false;
  let pending: HTMLElement | null = null;
  for (const leaf of leaves) {
    if (isPart(leaf, "separator")) {
      leaf.hidden = true;
      if (hasContent) pending ??= leaf;
    } else if (!leaf.hasAttribute("hidden")) {
      if (pending) pending.hidden = false;
      pending = null;
      hasContent = true;
    }
  }
  // The menu button follows the last control.
  if (pending) pending.hidden = false;
}

function getMoved(leaves: readonly Element[]): IToolbarOverflow["moved"] {
  const moved: { id: string; section: number }[] = [];
  let section = 0;
  let group: Element | null = null;
  for (const leaf of leaves) {
    const leafGroup = leaf.closest('[data-overflow-part="group"]');
    if (isPart(leaf, "separator") || leafGroup !== group) section += 1;
    group = leafGroup;
    if (isPart(leaf, "item") && leaf.hidden) moved.push({ id: leaf.dataset["overflowId"] ?? "", section });
  }
  return moved;
}

/**
 * Finds the controls that have to move into the menu, starting from the last one, by laying the toolbar out with fewer
 * and fewer of them. It leaves the document as it was. Null means that the toolbar is not rendered, so nothing is known.
 */
export function measureToolbarOverflow(toolbar: Element, menuSlot: HTMLElement): IToolbarOverflow | null {
  if (toolbar.getClientRects().length === 0) return null;
  const parts = [...toolbar.querySelectorAll<HTMLElement>("[data-overflow-id]")];
  const previous = [...parts, menuSlot].map((element) => ({ element, hidden: element.hidden }));
  for (const part of parts) part.hidden = false;
  menuSlot.hidden = true;

  const leaves = getLeaves(toolbar, menuSlot);
  const groups = parts.filter((part) => isPart(part, "group") && !leaves.includes(part));
  const remaining = parts.filter((part) => isPart(part, "item"));
  const measured = [...leaves, menuSlot];
  let firstMoved: HTMLElement | undefined;
  if (remaining.length > 0 && !doFit(toolbar, measured)) {
    menuSlot.hidden = false;
    do {
      firstMoved = remaining.pop();
      if (firstMoved) firstMoved.hidden = true;
      hideLooseParts(groups, leaves, menuSlot);
    } while (remaining.length > 0 && !doFit(toolbar, measured));
    if (remaining.length === 0 && !doFit(toolbar, measured)) {
      // Only pinned controls are left, and they need the room more than the lines between them.
      for (const part of parts) if (isPart(part, "separator")) part.hidden = true;
    }
  }

  const overflow: IToolbarOverflow = {
    moved: getMoved(leaves),
    hiddenIds: new Set(parts.filter((part) => part.hidden).map((part) => part.dataset["overflowId"] ?? "")),
    variant: firstMoved?.dataset["variant"] === "ghost" ? "ghost" : "outline",
  };
  for (const { element, hidden } of previous) element.hidden = hidden;
  return overflow;
}
