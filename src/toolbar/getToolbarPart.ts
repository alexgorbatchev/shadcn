export function getToolbarPart(toolbar: Element | null | undefined, id: string): HTMLElement | null {
  return toolbar?.querySelector<HTMLElement>(`[data-overflow-id="${CSS.escape(id)}"]`) ?? null;
}
