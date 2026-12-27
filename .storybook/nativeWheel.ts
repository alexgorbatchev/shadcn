import type { BrowserCommand } from "@alexgorbatchev/bun-browser-test/commands";

export const nativeWheel: BrowserCommand<[selector: string, deltaY: number]> = async (
  context,
  selector,
  deltaY,
): Promise<void> => {
  const element = context.iframe.locator(selector);
  await element.hover();
  await context.page.mouse.wheel(0, deltaY);
};
